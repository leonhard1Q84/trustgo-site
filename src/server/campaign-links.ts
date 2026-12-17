import { createHash } from 'node:crypto';
import type { RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import { hasCompletedRental } from '@/integrations/fleetedge/local-rental-adapter';
import { getCouponById } from '@/modules/coupon/domain/catalog';
import { claimWindowOpen, couponStillUsable } from '@/modules/coupon/domain/evaluation';
import { demoState } from './demo-state';
import { applySessionDiscount, CouponError, findHolding, hasCouponStock, issueInvitation, sessionKeyFor } from './coupon-store';

interface LinkConfig {
  couponId: string;
  channel: string;
  audience: 'public' | 'member' | 'returning';
  single?: boolean;
  ends?: string;
  disabled?: boolean;
}

const examples: Record<string, LinkConfig> = {
  spring: { couponId: 'cpn-spring-15', channel: 'website', audience: 'public' },
  road: { couponId: 'cpn-spring-15', channel: 'partner', audience: 'public' },
  lax: { couponId: 'cpn-lax-suv-15', channel: 'airport', audience: 'public' },
  club: { couponId: 'cpn-free-gps', channel: 'club', audience: 'member' },
  return: { couponId: 'cpn-travel-20', channel: 'retention', audience: 'returning' },
  ...(process.env.NODE_ENV !== 'production' ? {
    invite: { couponId: 'cpn-travel-20', channel: 'invitation', audience: 'public' as const, single: true },
  } : {}),
};

const digest = (key: string) => createHash('sha256').update(key).digest('hex');
function configuredLinks() {
  const links = new Map(Object.entries(examples).map(([key, config]) => [digest(key), config]));
  const extra = process.env.TRUSTGO_CAMPAIGN_LINKS;
  if (extra) {
    for (const [hash, config] of Object.entries(JSON.parse(extra) as Record<string, LinkConfig>)) {
      if (/^[a-f0-9]{64}$/.test(hash)) links.set(hash, config);
    }
  }
  return links;
}

const empty = () => ({
  visits: new Map<string, { hash: string; expires: number }>(),
  grants: new Map<string, { holdingId: string; expires: number }>(),
});
const globals = globalThis as typeof globalThis & { __tgLinks?: ReturnType<typeof empty> };
const state = demoState('campaign-links', globals.__tgLinks ??= empty(), empty);

function lookup(hash: string) {
  const config = configuredLinks().get(hash);
  if (!config || config.disabled || !/^[a-z0-9_-]{1,40}$/.test(config.channel)
    || !['public', 'member', 'returning'].includes(config.audience)
    || (config.ends && !(Date.parse(config.ends) > Date.now()))) return;
  const coupon = getCouponById(config.couponId);
  if (!coupon || coupon.autoGrant || !claimWindowOpen(coupon) || !couponStillUsable(coupon)) return;
  if (coupon.distribution === 'deal' && (config.single || config.audience !== 'public')) return;
  return { coupon, config, hash };
}

export function visitLink(key: string, access: RentalAccess) {
  const link = lookup(digest(key));
  if (!link || !access.sessionId) return;
  const { coupon, config, hash } = link;
  state.visits.set(digest(access.sessionId), { hash, expires: Date.now() + 86400000 });
  if (coupon.distribution === 'deal') applySessionDiscount(sessionKeyFor(access), coupon.promotionCode, config.channel);
  return coupon;
}

export function currentInvitation(access: RentalAccess) {
  const visit = state.visits.get(digest(access.sessionId));
  if (!visit || visit.expires <= Date.now()) return;
  const link = lookup(visit.hash);
  if (!link) return;
  const held = findHolding(sessionKeyFor(access), link.coupon.couponId);
  const grant = state.grants.get(visit.hash);
  if (grant && grant.holdingId !== held?.userCouponId) return;
  if (held && held.status !== 'active') return;
  if (!held && !hasCouponStock(link.coupon)) return;
  if (link.config.audience === 'returning' && access.accountId && !hasCompletedRental(access)) return;
  return link;
}

export function claimInvitation(access: RentalAccess, couponId: string) {
  const link = currentInvitation(access);
  if (!link || link.coupon.couponId !== couponId) throw new CouponError('invalid_code');
  const { coupon, config, hash } = link;
  if (config.audience !== 'public' && !access.accountId) throw new CouponError('auth_required');
  if (config.audience === 'returning' && !hasCompletedRental(access)) throw new CouponError('invalid_code');
  const owner = sessionKeyFor(access);
  const existing = findHolding(owner, couponId);
  if (config.single && existing && !state.grants.has(hash)) throw new CouponError('quota_reached');
  const result = issueInvitation(owner, coupon, config.channel);
  if (config.single) state.grants.set(hash, {
    holdingId: result.holding.userCouponId, expires: Date.parse(coupon.useByPickup.end),
  });
  applySessionDiscount(owner, coupon.promotionCode, config.channel);
  return result;
}
