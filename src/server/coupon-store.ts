import { createHash, randomBytes } from 'node:crypto';
import { demoState } from './demo-state';
import {
  COUPON_CATALOG,
  findCouponByCode,
  getCouponById,
} from '@/modules/coupon/domain/catalog';
import {
  claimWindowOpen,
  couponStillUsable,
} from '@/modules/coupon/domain/evaluation';
import type {
  ClaimableEntry,
  Coupon,
  UserCoupon,
  WalletEntry,
} from '@/modules/coupon/domain/types';
import type { RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import { localAdaptersEnabled } from './demo-mode';

/**
 * Coupon data service: holdings, state machine, idempotent claim/redeem and
 * the session-level discount context (SPEC §3.8, §4.3, BR-008).
 * Browser code never touches this store directly — Route Handlers only.
 */

interface CouponState {
  holdings: Map<string, UserCoupon>;
  /** account:ID or session:ID → session-level discount context (BR-012). */
  sessionDiscounts: Map<string, { promotionCode: string; appliedAt: string; channel?: string; expires?: number }>;
  /** couponId → total issued holdings, enforcing `stock`. */
  claimTotals: Map<string, number>;
}

const emptyState = (): CouponState => ({
  holdings: new Map(),
  sessionDiscounts: new Map(),
  claimTotals: new Map(),
});

const globals = globalThis as typeof globalThis & { __tgCouponState?: CouponState };
const state = demoState('coupons', globals.__tgCouponState ??= emptyState(), emptyState);

export class CouponError extends Error {
  constructor(
    public code:
      | 'coupon_not_found'
      | 'claim_closed'
      | 'sold_out'
      | 'quota_reached'
      | 'invalid_code'
      | 'auth_required',
  ) {
    super(code);
  }
}

function assertEnabled() {
  if (!localAdaptersEnabled()) throw new Error('COUPON_SERVICE_UNAVAILABLE');
}

function holdingKey(accountId: string, couponId: string) {
  return `${accountId}:${couponId}`;
}

/** BR-010/状态机: refresh derived statuses before any read. */
function refreshHoldings(now = Date.now()) {
  for (const holding of state.holdings.values()) {
    const coupon = getCouponById(holding.couponId);
    if (!coupon) continue;
    if (['used', 'in_use'].includes(holding.status)) continue;
    if (holding.expires !== undefined && holding.expires <= now) {
      state.holdings.delete(holdingKey(holding.accountId, holding.couponId));
    } else if (coupon.withdrawn) {
      holding.status = 'invalid';
      holding.invalidReason = 'withdrawn';
    } else if (Date.parse(coupon.useByPickup.end) <= now) {
      holding.status = 'expired';
      holding.invalidReason = 'window_closed';
    }
  }
}

export function listWallet(accountId: string): { held: WalletEntry[]; claimable: ClaimableEntry[] } {
  assertEnabled();
  refreshHoldings();
  const held = [...state.holdings.values()]
    .filter((holding) => holding.accountId === accountId)
    .flatMap((holding) => {
      const coupon = getCouponById(holding.couponId);
      return coupon ? [{ holding: structuredClone(holding), coupon }] : [];
    })
    .sort((a, b) => b.holding.claimedAt.localeCompare(a.holding.claimedAt));

  const claimable = COUPON_CATALOG.filter(isPublicClaim).map((coupon) =>
    claimableEntry(accountId, coupon));
  return { held, claimable };
}

function claimableEntry(accountId: string, coupon: Coupon): ClaimableEntry {
  const heldCount = [...state.holdings.values()].filter(
    (holding) => holding.accountId === accountId && holding.couponId === coupon.couponId,
  ).length;
  if (!claimWindowOpen(coupon)) return { coupon, state: 'closed', heldCount };
  if (!hasCouponStock(coupon)) return { coupon, state: 'sold_out', heldCount };
  if (heldCount >= coupon.claimQuota) return { coupon, state: 'claimed', heldCount };
  return { coupon, state: 'claimable', heldCount };
}

export function hasCouponStock(coupon: Coupon) {
  return coupon.stock === undefined || (state.claimTotals.get(coupon.couponId) ?? 0) < coupon.stock;
}

export function isPublicClaim(coupon: Coupon) {
  return coupon.distribution === 'claim' && !coupon.autoGrant;
}

export function sessionKeyFor(access: RentalAccess) {
  if (access.accountId) return access.accountId;
  if (!access.sessionId) throw new CouponError('auth_required');
  return 'guest:' + createHash('sha256').update(access.sessionId).digest('hex');
}

function issue(owner: string, coupon: Coupon, channel?: string): WalletEntry {
  assertEnabled();
  refreshHoldings();
  if (owner.startsWith('guest:') && !coupon.allowGuest) throw new CouponError('auth_required');
  const key = holdingKey(owner, coupon.couponId);
  const existing = state.holdings.get(key);
  if (existing) {
    if (existing.status !== 'active') throw new CouponError('quota_reached');
    return { holding: structuredClone(existing), coupon };
  }
  const entry = claimableEntry(owner, coupon);
  if (entry.state === 'closed' || !couponStillUsable(coupon)) throw new CouponError('claim_closed');
  if (entry.state === 'sold_out') throw new CouponError('sold_out');
  if (entry.state === 'claimed') throw new CouponError('quota_reached');
  const holding: UserCoupon = {
    userCouponId: 'uc_' + randomBytes(10).toString('hex'),
    accountId: owner, couponId: coupon.couponId, status: 'active',
    claimedAt: new Date().toISOString(), channel,
    expires: owner.startsWith('guest:') ? Date.now() + 86400000 : undefined,
  };
  state.holdings.set(key, holding);
  state.claimTotals.set(coupon.couponId, (state.claimTotals.get(coupon.couponId) ?? 0) + 1);
  return { holding: structuredClone(holding), coupon };
}

export function claimCoupon(owner: string, couponId: string): WalletEntry {
  const coupon = getCouponById(couponId);
  if (!coupon || !isPublicClaim(coupon)) throw new CouponError('coupon_not_found');
  return issue(owner, coupon);
}

export function issueInvitation(owner: string, coupon: Coupon, channel: string) {
  if (coupon.autoGrant || coupon.distribution === 'deal') throw new CouponError('invalid_code');
  return issue(owner, coupon, channel);
}

export function grantWelcomePack(accountId: string) {
  for (const coupon of COUPON_CATALOG.filter((c) => c.autoGrant === 'new_customer')) {
    try { issue(accountId, coupon); } catch { /* registration can still succeed */ }
  }
}

// Customer-facing codes stay on the server. Internal rate identifiers are not redemption codes.
export function redeemCouponCode(code: string, owner: string) {
  const normalized = code.trim().toUpperCase();
  const coupon = normalized === 'GOTRAVEL20' ? getCouponById('cpn-travel-20') : findCouponByCode(normalized);
  if (!coupon || !couponStillUsable(coupon) || !claimWindowOpen(coupon)) throw new CouponError('invalid_code');
  if (coupon.distribution === 'deal') return { coupon, holding: undefined };
  if (normalized !== 'GOTRAVEL20') throw new CouponError('invalid_code');
  try { return issue(owner, coupon); } catch { throw new CouponError('invalid_code'); }
}

export function canSelect(owner: string | undefined, coupon: Coupon) {
  if (!couponStillUsable(coupon)) return false;
  if (coupon.distribution === 'deal') return claimWindowOpen(coupon);
  const held = owner ? findHolding(owner, coupon.couponId) : undefined;
  return held?.status === 'active' && (held.expires ?? Infinity) > Date.now();
}

export function applySessionDiscount(key: string, code: string, channel?: string): Coupon {
  const coupon = findCouponByCode(code);
  if (!coupon || !canSelect(key, coupon)) throw new CouponError('invalid_code');
  state.sessionDiscounts.set(key, { promotionCode: coupon.promotionCode, channel,
    appliedAt: new Date().toISOString(), expires: Date.now() + 86400000 });
  return coupon;
}

function selection(key: string) {
  const entry = state.sessionDiscounts.get(key);
  return entry && (entry.expires ?? 0) > Date.now() ? entry : undefined;
}

export function readSessionDiscount(key: string) {
  const coupon = findCouponByCode(selection(key)?.promotionCode);
  return coupon && canSelect(key, coupon) ? coupon : undefined;
}

export function couponChannel(access: RentalAccess | null, code?: string) {
  const coupon = findCouponByCode(code);
  if (!access || !coupon) return;
  const owner = sessionKeyFor(access);
  const chosen = selection(owner);
  return findHolding(owner, coupon.couponId)?.channel ??
    (chosen && chosen.promotionCode === code ? chosen.channel : undefined);
}

export function discountRemoved(key: string) {
  return selection(key)?.promotionCode === '';
}

export function clearSessionDiscount(key: string) {
  state.sessionDiscounts.set(key, { promotionCode: '', appliedAt: new Date().toISOString(), expires: Date.now() + 86400000 });
}

export function saveGuestCoupons(sessionId: string, accountId: string) {
  if (!sessionId) return;
  const guest = sessionKeyFor({ sessionId });
  const selected = selection(guest);
  for (const { holding } of activeHeldCoupons(guest)) {
    const target = holdingKey(accountId, holding.couponId);
    state.holdings.delete(holdingKey(guest, holding.couponId));
    if (!state.holdings.has(target)) {
      state.holdings.set(target, { ...holding, accountId, expires: undefined });
    }
  }
  if (selected) state.sessionDiscounts.set(accountId, selected);
  state.sessionDiscounts.delete(guest);
}

/** Active held coupons usable for auto-apply evaluation (BR-004/005). */
export function activeHeldCoupons(accountId: string): { coupon: Coupon; holding: UserCoupon }[] {
  assertEnabled();
  refreshHoldings();
  return [...state.holdings.values()]
    .filter((holding) => holding.accountId === accountId && holding.status === 'active')
    .flatMap((holding) => {
      const coupon = getCouponById(holding.couponId);
      return coupon && couponStillUsable(coupon) ? [{ coupon, holding }] : [];
    });
}

/** Lock a held coupon onto a reservation at Reserve time (SC-005). */
export function markCouponInUse(accountId: string, couponId: string, bookingCode: string): UserCoupon | undefined {
  refreshHoldings();
  const key = holdingKey(accountId, couponId);
  const holding = state.holdings.get(key);
  if (!holding || holding.status !== 'active') return undefined;
  holding.status = 'in_use';
  holding.bookingCode = bookingCode;
  return holding;
}

export function markCouponUsed(userCouponId: string | undefined) {
  if (!userCouponId) return;
  const holding = [...state.holdings.values()].find((entry) => entry.userCouponId === userCouponId);
  if (holding && holding.status === 'in_use') holding.status = 'used';
}

/** SC-006: release an in-use hold back to active while the use window is open, else expire it. */
export function releaseCouponFromBooking(userCouponId: string | undefined, bookingCode: string, now = Date.now()) {
  if (!userCouponId) return;
  const holding = [...state.holdings.values()].find((entry) => entry.userCouponId === userCouponId);
  if (!holding || holding.bookingCode !== bookingCode || !['in_use', 'used'].includes(holding.status)) return;
  const coupon = getCouponById(holding.couponId);
  delete holding.bookingCode;
  if (coupon && couponStillUsable(coupon, now)) {
    holding.status = 'active';
  } else {
    holding.status = 'expired';
    holding.invalidReason = 'window_closed';
  }
}

export function findHolding(accountId: string, couponId: string): UserCoupon | undefined {
  return state.holdings.get(holdingKey(accountId, couponId));
}
