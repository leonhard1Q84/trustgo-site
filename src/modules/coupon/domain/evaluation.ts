import type { FleetVehicle } from '@/modules/rental-search/domain/fleet-data';
import type { StoreOffer } from '@/modules/rental-search/domain/store-offers';
import type { Coupon, OfferCouponInput } from './types';

/**
 * Trip/offer suitability and benefit math (SPEC §4 BR-003/004/005).
 * All checks run on the service clock; nothing here trusts the client.
 */

export interface TripCouponInput {
  /** Scheduled pick-up instant in milliseconds. */
  pickupAtMs: number;
  rentalDays: number;
}

export function claimWindowOpen(coupon: Coupon, now = Date.now()): boolean {
  return !coupon.withdrawn
    && Date.parse(coupon.claimWindow.start) <= now
    && now <= Date.parse(coupon.claimWindow.end);
}

export function pickupInUseWindow(coupon: Coupon, pickupAtMs: number): boolean {
  return Date.parse(coupon.useByPickup.start) <= pickupAtMs
    && pickupAtMs <= Date.parse(coupon.useByPickup.end);
}

/** Whether the coupon may still apply to a *future* booking (release test, BR-007). */
export function couponStillUsable(coupon: Coupon, now = Date.now()): boolean {
  return !coupon.withdrawn && now <= Date.parse(coupon.useByPickup.end);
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

/** Discounted daily rate for a discount coupon; benefit-type coupons keep the rate. */
export function couponDailyRate(coupon: Coupon, basePricePerDay: number): number {
  if (coupon.benefit.percentOff) {
    return round2(Math.max(0, basePricePerDay * (1 - coupon.benefit.percentOff / 100)));
  }
  if (coupon.benefit.amountOff) {
    return basePricePerDay; // flat amount is subtracted at subtotal level, not daily
  }
  return basePricePerDay;
}

/** Total rate-subtotal discount for a trip, e.g. $20 flat or 15% of the rate. */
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

/**
 * Benefit estimate used to pick "the most valuable single coupon" (BR-005):
 * price coupons score their subtotal saving; perks have no implied cash value. Ties go to the coupon
 * whose use window ends first.
 */
export function couponBenefitScore(coupon: Coupon, basePricePerDay: number, rentalDays: number): number {
  if (coupon.benefitType === 'benefit') return 0;
  return couponDiscountTotal(coupon, basePricePerDay, rentalDays);
}

export interface CouponOfferMatch {
  offerId: string;
  originalPricePerDay: number;
  pricePerDay: number;
  discountTotal: number;
  perk?: Coupon['benefit']['perk'];
}

/** Evaluate one coupon against every offer line; only in-scope offers match. */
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
    const pricePerDay = coupon.benefit.amountOff
      ? Math.max(0, base - coupon.benefit.amountOff / Math.max(1, trip.rentalDays))
      : couponDailyRate(coupon, base);
    return [{
      offerId: offer.offerId,
      originalPricePerDay: base,
      pricePerDay,
      discountTotal: couponDiscountTotal(coupon, base, trip.rentalDays),
      perk: coupon.benefit.perk,
    }];
  });
}

/** BR-005: at most one coupon per pricing context; best benefit wins, earliest expiry on ties. */
export function chooseBestCoupon(
  coupons: Coupon[],
  offers: OfferCouponScopeInput[],
  basePrices: Map<string, number>,
  trip: TripCouponInput,
  now = Date.now(),
): { coupon: Coupon; matches: CouponOfferMatch[] } | undefined {
  let best: { coupon: Coupon; matches: CouponOfferMatch[]; score: number } | undefined;
  for (const coupon of coupons) {
    const matches = matchCouponToOffers(coupon, offers, basePrices, trip, now);
    if (!matches.length) continue;
    const score = Math.max(...matches.map((m) =>
      m.discountTotal > 0 ? m.discountTotal : couponBenefitScore(coupon, m.originalPricePerDay, trip.rentalDays)));
    if (!best || score > best.score
      || (score === best.score && Date.parse(coupon.useByPickup.end) < Date.parse(best.coupon.useByPickup.end))) {
      best = { coupon, matches, score };
    }
  }
  return best && { coupon: best.coupon, matches: best.matches };
}

/**
 * Produce the priced offer list for a resolved coupon: matching offers get a
 * discounted `pricePerDay`, an `originalPricePerDay` marker for the
 * strikethrough, and any perk as an included extra. Non-matching offers stay
 * at the base rate (AC-COUPON-003).
 */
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
      offers.map((offer) => ({ offerId: offer.offerId, storeCode: offer.storeCode, vehicleId: offer.vehicleId, segment: segments.get(offer.vehicleId) ?? '' })),
      basePrices,
      trip,
      now,
    ).map((match) => [match.offerId, match]),
  );
  return offers.map((offer) => {
    const match = matches.get(offer.offerId);
    if (!match) return offer;
    const discounted: StoreOffer = {
      ...offer,
      pricePerDay: match.pricePerDay,
      couponApplied: { originalPricePerDay: match.originalPricePerDay },
    };
    if (match.perk && !discounted.inclusions.includes(match.perk)) {
      discounted.inclusions = [...discounted.inclusions, match.perk];
    }
    return discounted;
  });
}
