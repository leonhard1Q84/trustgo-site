import { createHash, randomBytes } from 'node:crypto';
import { demoState } from './demo-state';
import {
  findCouponByCode,
  findCouponByRedemptionCode,
  getCouponById,
} from '@/modules/coupon/domain/catalog';
import {
  claimWindowOpen,
  computeHoldingExpiryMs,
  couponStillUsable,
} from '@/modules/coupon/domain/evaluation';
import { isMemberRate, memberRateActive } from '@/modules/coupon/domain/member-rate';
import type {
  Coupon,
  UserCoupon,
  WalletEntry,
} from '@/modules/coupon/domain/types';
import type { RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import { localAdaptersEnabled } from './demo-mode';

/**
 * Promotion code data service: redeemed holdings, state machine, idempotent redeem,
 * and session-level discount selection. Member rates are never stored as holdings.
 * Browser code never touches this store directly — Route Handlers only.
 */

interface CouponState {
  holdings: Map<string, UserCoupon>;
  /** account:ID or guest:HASH → selected promotion code context (empty code = suppress auto-held). */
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

function refreshHoldings(now = Date.now()) {
  for (const holding of state.holdings.values()) {
    const coupon = getCouponById(holding.couponId);
    if (!coupon) continue;
    if (['used', 'in_use'].includes(holding.status)) continue;
    if (holding.expires !== undefined && holding.expires <= now) {
      if (holding.accountId.startsWith('guest:')) {
        state.holdings.delete(holdingKey(holding.accountId, holding.couponId));
      } else {
        holding.status = 'expired';
        holding.invalidReason = 'window_closed';
      }
    } else if (coupon.withdrawn) {
      holding.status = 'invalid';
      holding.invalidReason = 'withdrawn';
    } else if (coupon.useByPickup.end && Date.parse(coupon.useByPickup.end) <= now) {
      holding.status = 'expired';
      holding.invalidReason = 'window_closed';
    }
  }
}

export function listWallet(accountId: string): { held: WalletEntry[] } {
  assertEnabled();
  refreshHoldings();
  const held = [...state.holdings.values()]
    .filter((holding) => holding.accountId === accountId)
    .flatMap((holding) => {
      const coupon = getCouponById(holding.couponId);
      return coupon && coupon.distribution === 'redeem' ? [{ holding: structuredClone(holding), coupon }] : [];
    })
    .sort((a, b) => b.holding.claimedAt.localeCompare(a.holding.claimedAt));

  return { held };
}

export function hasCouponStock(coupon: Coupon) {
  return coupon.stock === undefined || (state.claimTotals.get(coupon.couponId) ?? 0) < coupon.stock;
}

export function sessionKeyFor(access: RentalAccess) {
  if (access.accountId) return access.accountId;
  if (!access.sessionId) throw new CouponError('auth_required');
  return 'guest:' + createHash('sha256').update(access.sessionId).digest('hex');
}

function isGuestOwner(owner: string | undefined): boolean {
  return !owner || owner.startsWith('guest:');
}

function issue(owner: string, coupon: Coupon, channel?: string): WalletEntry {
  assertEnabled();
  const now = Date.now();
  refreshHoldings(now);
  if (coupon.distribution !== 'redeem') throw new CouponError('invalid_code');
  if (isGuestOwner(owner) && (coupon.audience !== 'public' || !coupon.allowGuest)) {
    throw new CouponError('auth_required');
  }
  const key = holdingKey(owner, coupon.couponId);
  const existing = state.holdings.get(key);
  if (existing) {
    if (existing.status !== 'active') throw new CouponError('quota_reached');
    return { holding: structuredClone(existing), coupon };
  }
  if (!claimWindowOpen(coupon, now) || !couponStillUsable(coupon, now)) {
    throw new CouponError('claim_closed');
  }
  if (!hasCouponStock(coupon)) throw new CouponError('sold_out');

  const usageExpiry = computeHoldingExpiryMs(coupon, now);
  const guestCap = isGuestOwner(owner) ? now + 86_400_000 : undefined;
  const expires = usageExpiry !== undefined && guestCap !== undefined
    ? Math.min(usageExpiry, guestCap)
    : (usageExpiry ?? guestCap);

  const holding: UserCoupon = {
    userCouponId: 'uc_' + randomBytes(10).toString('hex'),
    accountId: owner,
    couponId: coupon.couponId,
    status: 'active',
    claimedAt: new Date(now).toISOString(),
    channel,
    expires,
  };
  state.holdings.set(key, holding);
  state.claimTotals.set(coupon.couponId, (state.claimTotals.get(coupon.couponId) ?? 0) + 1);
  return { holding: structuredClone(holding), coupon };
}

/**
 * Customer-facing promotion code redemption.
 * Internal `promotionCode` / FE strategy codes are rejected here.
 * Member-only codes ask guests to sign in; all other invalid states share `invalid_code`.
 */
export function redeemCouponCode(code: string, owner: string): WalletEntry {
  assertEnabled();
  const normalized = code.trim().toUpperCase();
  const coupon = findCouponByRedemptionCode(normalized);
  if (!coupon || coupon.distribution !== 'redeem' || !couponStillUsable(coupon) || !claimWindowOpen(coupon)) {
    throw new CouponError('invalid_code');
  }
  if (isGuestOwner(owner) && (coupon.audience !== 'public' || !coupon.allowGuest)) {
    throw new CouponError('auth_required');
  }
  try {
    return issue(owner, coupon);
  } catch (error) {
    if (error instanceof CouponError && error.code === 'auth_required') throw error;
    throw new CouponError('invalid_code');
  }
}

export function canSelect(owner: string | undefined, coupon: Coupon, now = Date.now()) {
  if (!couponStillUsable(coupon, now)) return false;
  if (isMemberRate(coupon)) {
    return !isGuestOwner(owner) && memberRateActive(coupon, now);
  }
  if (coupon.distribution !== 'redeem') return false;
  const held = owner ? findHolding(owner, coupon.couponId) : undefined;
  return held?.status === 'active' && (held.expires ?? Number.POSITIVE_INFINITY) > now;
}

export function applySessionDiscount(key: string, code: string, channel?: string): Coupon {
  const coupon = findCouponByCode(code);
  if (!coupon || coupon.distribution !== 'redeem' || !canSelect(key, coupon)) {
    throw new CouponError('invalid_code');
  }
  state.sessionDiscounts.set(key, {
    promotionCode: coupon.promotionCode,
    channel,
    appliedAt: new Date().toISOString(),
    expires: Date.now() + 86_400_000,
  });
  return coupon;
}

function selection(key: string) {
  const entry = state.sessionDiscounts.get(key);
  return entry && (entry.expires ?? 0) > Date.now() ? entry : undefined;
}

export function readSessionDiscount(key: string) {
  const coupon = findCouponByCode(selection(key)?.promotionCode);
  return coupon && coupon.distribution === 'redeem' && canSelect(key, coupon) ? coupon : undefined;
}

export function couponChannel(access: RentalAccess | null, code?: string) {
  const coupon = findCouponByCode(code);
  if (!access || !coupon) return;
  const owner = sessionKeyFor(access);
  const chosen = selection(owner);
  return findHolding(owner, coupon.couponId)?.channel
    ?? (chosen && chosen.promotionCode === code ? chosen.channel : undefined);
}

export function discountRemoved(key: string) {
  return selection(key)?.promotionCode === '';
}

/** Clears the selected promotion code and suppresses auto-held codes (member rates stay active when signed in). */
export function clearSessionDiscount(key: string) {
  state.sessionDiscounts.set(key, {
    promotionCode: '',
    appliedAt: new Date().toISOString(),
    expires: Date.now() + 86_400_000,
  });
}

export function saveGuestCoupons(sessionId: string, accountId: string) {
  if (!sessionId) return;
  const guest = sessionKeyFor({ sessionId });
  const selected = selection(guest);
  for (const { holding, coupon } of activeHeldCoupons(guest)) {
    const target = holdingKey(accountId, holding.couponId);
    state.holdings.delete(holdingKey(guest, holding.couponId));
    if (!state.holdings.has(target)) {
      const accountExpiry = computeHoldingExpiryMs(coupon, Date.parse(holding.claimedAt));
      state.holdings.set(target, { ...holding, accountId, expires: accountExpiry });
    }
  }
  if (selected) state.sessionDiscounts.set(accountId, selected);
  state.sessionDiscounts.delete(guest);
}

/** Active held promotion codes usable for auto-apply evaluation. */
export function activeHeldCoupons(accountId: string): { coupon: Coupon; holding: UserCoupon }[] {
  assertEnabled();
  refreshHoldings();
  return [...state.holdings.values()]
    .filter((holding) => holding.accountId === accountId && holding.status === 'active')
    .flatMap((holding) => {
      const coupon = getCouponById(holding.couponId);
      return coupon && coupon.distribution === 'redeem' && couponStillUsable(coupon) ? [{ coupon, holding }] : [];
    });
}

/** Lock a held promotion code onto a reservation at Reserve time. */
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

/** Release an in-use or confirmed hold back to active while still valid, else expire it (original expiry preserved). */
export function releaseCouponFromBooking(userCouponId: string | undefined, bookingCode: string, now = Date.now()) {
  if (!userCouponId) return;
  const holding = [...state.holdings.values()].find((entry) => entry.userCouponId === userCouponId);
  if (!holding || holding.bookingCode !== bookingCode || !['in_use', 'used'].includes(holding.status)) return;
  const coupon = getCouponById(holding.couponId);
  delete holding.bookingCode;
  const stillBeforeHoldingExpiry = holding.expires === undefined || holding.expires > now;
  if (coupon && couponStillUsable(coupon, now) && stillBeforeHoldingExpiry) {
    holding.status = 'active';
  } else {
    holding.status = 'expired';
    holding.invalidReason = 'window_closed';
  }
}

export function findHolding(accountId: string, couponId: string): UserCoupon | undefined {
  return state.holdings.get(holdingKey(accountId, couponId));
}
