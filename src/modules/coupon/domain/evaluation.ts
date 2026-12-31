import type { FleetVehicle } from '@/modules/rental-search/domain/fleet-data';
import type { StoreOffer } from '@/modules/rental-search/domain/store-offers';
import type { Coupon, CouponWindow, OfferCouponInput } from './types';

/**
 * Trip/offer suitability and benefit math.
 * Supports both finite windows and open-ended (`unlimited`) member rates.
 * All checks run on the service clock; nothing here trusts the client.
 */

export interface TripCouponInput {
  /** Scheduled pick-up instant in milliseconds. */
  pickupAtMs: number;
  rentalDays: number;
}

function inWindow(window: CouponWindow, instantMs: number): boolean {
  const start = Date.parse(window.start);
  if (!Number.isFinite(start) || instantMs < start) return false;
  if (!window.end) return true;
  const end = Date.parse(window.end);
  return Number.isFinite(end) && instantMs <= end;
}

export function isUnlimitedOffer(coupon: Coupon): boolean {
  return coupon.usageValidity?.type === 'unlimited' || !coupon.useByPickup.end;
}

export function claimWindowOpen(coupon: Coupon, now = Date.now()): boolean {
  return !coupon.withdrawn && inWindow(coupon.claimWindow, now);
}

export function pickupInUseWindow(coupon: Coupon, pickupAtMs: number): boolean {
  if (coupon.usageValidity?.type === 'fixed') {
    const start = Date.parse(coupon.usageValidity.start);
    const end = Date.parse(coupon.usageValidity.end);
    if (!Number.isFinite(start) || !Number.isFinite(end)) return false;
    return start <= pickupAtMs && pickupAtMs <= end && inWindow(coupon.useByPickup, pickupAtMs);
  }
  return inWindow(coupon.useByPickup, pickupAtMs);
}

/** Whether the coupon may still apply to a future booking (release check). */
export function couponStillUsable(coupon: Coupon, now = Date.now()): boolean {
  if (coupon.withdrawn) return false;
  if (coupon.usageValidity?.type === 'unlimited') {
    return !coupon.useByPickup.end || now <= Date.parse(coupon.useByPickup.end);
  }
  if (!coupon.useByPickup.end) return true;
  return now <= Date.parse(coupon.useByPickup.end);
}

/** Computes holding expiry timestamp (ms) when a promotion code is redeemed. */
export function computeHoldingExpiryMs(coupon: Coupon, claimedAtMs: number): number | undefined {
  const validity = coupon.usageValidity;
  if (validity?.type === 'unlimited') return undefined;
  if (validity?.type === 'relative') {
    return claimedAtMs + Math.max(1, validity.days) * 86_400_000;
  }
  if (validity?.type === 'fixed') {
    const end = Date.parse(validity.end);
    return Number.isFinite(end) ? end : undefined;
  }
  return coupon.useByPickup.end ? Date.parse(coupon.useByPickup.end) : undefined;
}

export interface OfferCouponScopeInput extends OfferCouponInput {
  segment: string;
}

/** Scope match for one sellable offer line (depot / vehicle group / rental length / window). */
export function couponAppliesToOffer(
  coupon: Coupon,
  offer: OfferCouponScopeInput,
  trip: TripCouponInput,
): boolean {
  if (coupon.withdrawn) return false;
  if (!pickupInUseWindow(coupon, trip.pickupAtMs)) return false;
  const { storeCodes, vehicleSegments, minRentalDays } = coupon.scope;
  if (storeCodes && !storeCodes.includes(offer.storeCode)) return false;
  if (vehicleSegments && !vehicleSegments.includes(offer.segment)) return false;
  if (minRentalDays && trip.rentalDays < minRentalDays) return false;
  return true;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

/** Discounted daily rate for percentage coupons; flat amounts apply at subtotal level. */
export function couponDailyRate(coupon: Coupon, basePricePerDay: number): number {
  if (coupon.benefit.percentOff) {
    return round2(Math.max(0, basePricePerDay * (1 - coupon.benefit.percentOff / 100)));
  }
  return basePricePerDay;
}

/** Total rate-subtotal discount for a trip, e.g. $20 flat or 10% of the rate. */
export function couponDiscountTotal(
  coupon: Coupon,
  basePricePerDay: number,
  rentalDays: number,
): number {
  if (coupon.benefit.percentOff) {
    return round2((basePricePerDay - couponDailyRate(coupon, basePricePerDay)) * Math.max(1, rentalDays));
  }
  if (coupon.benefit.amountOff) {
    return round2(Math.min(coupon.benefit.amountOff, basePricePerDay * Math.max(1, rentalDays)));
  }
  return 0;
}

export interface CouponOfferMatch {
  offerId: string;
  originalPricePerDay: number;
  pricePerDay: number;
  discountTotal: number;
}

/** Evaluate one coupon against every offer line; only strictly cheaper offers match. */
export function matchCouponToOffers(
  coupon: Coupon,
  offers: OfferCouponScopeInput[],
  basePrices: Map<string, number>,
  trip: TripCouponInput,
  now = Date.now(),
): CouponOfferMatch[] {
  if (!couponStillUsable(coupon, now)) return [];
  return offers.flatMap((offer) => {
    const base = basePrices.get(offer.offerId);
    if (base === undefined || !couponAppliesToOffer(coupon, offer, trip)) return [];
    const discountTotal = couponDiscountTotal(coupon, base, trip.rentalDays);
    if (discountTotal <= 0) return [];
    const pricePerDay = coupon.benefit.amountOff
      ? round2(Math.max(0, base - coupon.benefit.amountOff / Math.max(1, trip.rentalDays)))
      : couponDailyRate(coupon, base);
    if (pricePerDay >= base) return [];
    return [{
      offerId: offer.offerId,
      originalPricePerDay: base,
      pricePerDay,
      discountTotal,
    }];
  });
}

function expiryRank(coupon: Coupon): number {
  if (coupon.usageValidity?.type === 'unlimited' || !coupon.useByPickup.end) {
    return Number.POSITIVE_INFINITY;
  }
  const end = Date.parse(coupon.useByPickup.end);
  return Number.isFinite(end) ? end : Number.POSITIVE_INFINITY;
}

/** At most one offer per pricing context; highest saving wins, earliest expiry breaks ties. */
export function chooseBestCoupon(
  coupons: Coupon[],
  offers: OfferCouponScopeInput[],
  basePrices: Map<string, number>,
  trip: TripCouponInput,
  now = Date.now(),
): { coupon: Coupon; matches: CouponOfferMatch[] } | undefined {
  let best: { coupon: Coupon; matches: CouponOfferMatch[]; score: number; rank: number } | undefined;
  for (const coupon of coupons) {
    const matches = matchCouponToOffers(coupon, offers, basePrices, trip, now);
    if (!matches.length) continue;
    const score = Math.max(...matches.map((m) => m.discountTotal));
    const rank = expiryRank(coupon);
    if (!best || score > best.score || (score === best.score && rank < best.rank)) {
      best = { coupon, matches, score, rank };
    }
  }
  return best && { coupon: best.coupon, matches: best.matches };
}

/** Apply a resolved offer to sellable offer lines with strikethrough markers. */
export function applyCouponToOffers(
  offers: StoreOffer[],
  vehicles: FleetVehicle[],
  coupon: Coupon,
  trip: TripCouponInput,
  now = Date.now(),
): StoreOffer[] {
  const segments = new Map(vehicles.map((vehicle) => [vehicle.id, vehicle.segment]));
  const basePrices = new Map(offers.map((offer) => [offer.offerId, offer.pricePerDay]));
  const matches = new Map(
    matchCouponToOffers(
      coupon,
      offers.map((offer) => ({
        offerId: offer.offerId,
        storeCode: offer.storeCode,
        vehicleId: offer.vehicleId,
        segment: segments.get(offer.vehicleId) ?? '',
      })),
      basePrices,
      trip,
      now,
    ).map((match) => [match.offerId, match]),
  );
  return offers.map((offer) => {
    const match = matches.get(offer.offerId);
    if (!match) return offer;
    return {
      ...offer,
      pricePerDay: match.pricePerDay,
      couponApplied: { originalPricePerDay: match.originalPricePerDay },
    };
  });
}
