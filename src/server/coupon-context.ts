import type { FleetVehicle } from '@/modules/rental-search/domain/fleet-data';
import type { StoreOffer } from '@/modules/rental-search/domain/store-offers';
import { findCouponByCode } from '@/modules/coupon/domain/catalog';
import {
  applyCouponToOffers,
  chooseBestCoupon,
  couponAppliesToOffer,
  matchCouponToOffers,
  type TripCouponInput,
} from '@/modules/coupon/domain/evaluation';
import { activeMemberRates, isMemberRate } from '@/modules/coupon/domain/member-rate';
import type { AppliedCouponContext, Coupon } from '@/modules/coupon/domain/types';
import type { RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import {
  activeHeldCoupons,
  canSelect,
  discountRemoved,
  readSessionDiscount,
  sessionKeyFor,
} from './coupon-store';

export interface ResolvedSearchCoupon {
  context: AppliedCouponContext;
  offers: StoreOffer[];
  chips: { layer: 'coupon'; label: string }[];
}

interface SearchInput {
  promoParam?: string;
  access: RentalAccess | null;
  offers: StoreOffer[];
  vehicles: FleetVehicle[];
  trip: TripCouponInput;
}

/**
 * Resolves the single best applicable offer (mutually exclusive: member rate vs. promotion code).
 * Priority:
 * 1. Explicit `promoParam` or session-selected promotion code (if eligible & fits trip).
 * 2. Best saving between active member rate (signed-in members only) and held promotion codes
 *    (held codes suppressed only when the user explicitly clicked Remove).
 * Removing a promotion code never removes the member rate for a signed-in member.
 */
export function resolveSearchCoupon({
  promoParam,
  access,
  offers,
  vehicles,
  trip,
}: SearchInput): ResolvedSearchCoupon | undefined {
  const owner = access ? sessionKeyFor(access) : undefined;
  const isSignedIn = Boolean(access?.accountId);
  const explicit = findCouponByCode(promoParam);
  const session = owner ? readSessionDiscount(owner) : undefined;
  const segments = new Map(vehicles.map((v) => [v.id, v.segment]));
  const lines = offers.map((o) => ({ ...o, segment: segments.get(o.vehicleId) ?? '' }));
  const basePrices = new Map(offers.map((o) => [o.offerId, o.pricePerDay]));
  const held = owner ? activeHeldCoupons(owner) : [];

  const fitsTrip = (coupon: Coupon) =>
    lines.some((line) => couponAppliesToOffer(coupon, line, trip));

  const selected = [explicit, session].find(
    (coupon): coupon is Coupon => Boolean(coupon && canSelect(owner, coupon) && fitsTrip(coupon)),
  );

  const memberRates = isSignedIn ? activeMemberRates() : [];
  const suppressHeld = Boolean(owner && discountRemoved(owner));
  const automatic: Coupon[] = [
    ...memberRates,
    ...(suppressHeld ? [] : held.map((entry) => entry.coupon)),
  ];

  const chosen = selected ?? chooseBestCoupon(automatic, lines, basePrices, trip)?.coupon;
  if (!chosen) return undefined;

  const userCouponId = chosen.distribution === 'redeem'
    ? held.find((entry) => entry.coupon.couponId === chosen.couponId)?.holding.userCouponId
    : undefined;

  const pricedOffers = applyCouponToOffers(offers, vehicles, chosen, trip);
  if (!pricedOffers.some((offer) => Boolean(offer.couponApplied))) return undefined;

  const source: AppliedCouponContext['source'] = isMemberRate(chosen)
    ? 'member'
    : selected === explicit
      ? 'explicit'
      : selected === session
        ? 'session'
        : 'held';

  return {
    context: { coupon: chosen, userCouponId, source },
    offers: pricedOffers,
    chips: [{ layer: 'coupon', label: chosen.promotionCode }],
  };
}

export function resolveRatePromotionCode(input: Omit<SearchInput, 'offers' | 'vehicles'> & {
  offer: StoreOffer;
  vehicle: FleetVehicle;
}) {
  if (input.promoParam === 'none') return undefined;
  return resolveSearchCoupon({
    ...input,
    offers: [input.offer],
    vehicles: [input.vehicle],
  })?.context.coupon.promotionCode;
}

/**
 * Attaches a read-only member rate preview for signed-out guests.
 * NEVER modifies `offer.pricePerDay` or exposes internal strategy codes.
 */
export function attachMemberPricePreview(
  offers: StoreOffer[],
  vehicles: FleetVehicle[],
  trip: TripCouponInput,
  now = Date.now(),
): StoreOffer[] {
  const memberRates = activeMemberRates(now);
  if (!memberRates.length || !offers.length) return offers;
  const segments = new Map(vehicles.map((v) => [v.id, v.segment]));
  const lines = offers.map((o) => ({
    offerId: o.offerId,
    storeCode: o.storeCode,
    vehicleId: o.vehicleId,
    segment: segments.get(o.vehicleId) ?? '',
  }));
  const basePrices = new Map(offers.map((o) => [o.offerId, o.pricePerDay]));
  const previewMap = new Map<string, { pricePerDay: number; discountTotal: number }>();

  for (const offer of offers) {
    const line = lines.find((l) => l.offerId === offer.offerId);
    if (!line) continue;
    const best = chooseBestCoupon(memberRates, [line], basePrices, trip, now);
    const match = best?.matches[0];
    if (match && match.discountTotal > 0 && match.pricePerDay < offer.pricePerDay) {
      previewMap.set(offer.offerId, {
        pricePerDay: match.pricePerDay,
        discountTotal: match.discountTotal,
      });
    }
  }

  return offers.map((offer) => {
    const memberPreview = previewMap.get(offer.offerId);
    return memberPreview ? { ...offer, memberPreview } : offer;
  });
}

/** Read-only single-vehicle member rate preview for signed-out rate-details visitors. */
export function resolveRateMemberPreview(input: {
  offer: StoreOffer;
  vehicle: FleetVehicle;
  trip: TripCouponInput;
  now?: number;
}): { originalTotal: number; memberTotal: number; discountTotal: number } | undefined {
  const now = input.now ?? Date.now();
  const memberRates = activeMemberRates(now);
  if (!memberRates.length) return undefined;
  const line = {
    offerId: input.offer.offerId,
    storeCode: input.offer.storeCode,
    vehicleId: input.offer.vehicleId,
    segment: input.vehicle.segment,
  };
  const basePrices = new Map([[input.offer.offerId, input.offer.pricePerDay]]);
  const best = chooseBestCoupon(memberRates, [line], basePrices, input.trip, now);
  if (!best) return undefined;
  const match = matchCouponToOffers(best.coupon, [line], basePrices, input.trip, now)[0];
  if (!match || match.discountTotal <= 0) return undefined;
  const originalTotal = Math.round(input.offer.pricePerDay * Math.max(1, input.trip.rentalDays) * 100) / 100;
  const memberTotal = Math.round(Math.max(0, originalTotal - match.discountTotal) * 100) / 100;
  if (memberTotal >= originalTotal) return undefined;
  return { originalTotal, memberTotal, discountTotal: match.discountTotal };
}
