import type { FleetVehicle } from '@/modules/rental-search/domain/fleet-data';
import type { StoreOffer } from '@/modules/rental-search/domain/store-offers';
import { COUPON_CATALOG, findCouponByCode } from '@/modules/coupon/domain/catalog';
import { applyCouponToOffers, chooseBestCoupon, couponAppliesToOffer, type TripCouponInput } from '@/modules/coupon/domain/evaluation';
import type { AppliedCouponContext } from '@/modules/coupon/domain/types';
import type { RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import { activeHeldCoupons, canSelect, discountRemoved, readSessionDiscount, sessionKeyFor } from './coupon-store';

export interface ResolvedSearchCoupon {
  context: AppliedCouponContext;
  offers: StoreOffer[];
  chips: { layer: 'rate' | 'coupon'; label: string }[];
}

interface SearchInput {
  promoParam?: string;
  access: RentalAccess | null;
  offers: StoreOffer[];
  vehicles: FleetVehicle[];
  trip: TripCouponInput;
}

export function resolveSearchCoupon({promoParam, access, offers, vehicles, trip}: SearchInput): ResolvedSearchCoupon | undefined {
  const owner = access ? sessionKeyFor(access) : undefined;
  const explicit = findCouponByCode(promoParam);
  const session = owner ? readSessionDiscount(owner) : undefined;
  if (!explicit && owner && discountRemoved(owner)) return;
  const segments = new Map(vehicles.map(v => [v.id, v.segment]));
  const lines = offers.map(o => ({...o, segment: segments.get(o.vehicleId) ?? ''}));
  const held = owner ? activeHeldCoupons(owner) : [];
  const selected = [explicit, session].find(c => c && canSelect(owner, c)
    && lines.some(line => couponAppliesToOffer(c, line, trip)));
  const automatic = [
    ...COUPON_CATALOG.filter(c => c.distribution === 'deal' && canSelect(owner, c)),
    ...held.map(h => h.coupon),
  ];
  const coupon = selected ?? chooseBestCoupon(automatic, lines,
    new Map(offers.map(o => [o.offerId, o.pricePerDay])), trip)?.coupon;
  if (!coupon) return;
  const userCouponId = held.find(h => h.coupon.couponId === coupon.couponId)?.holding.userCouponId;
  return {
    context: { coupon, userCouponId, source: selected ? (selected === explicit ? 'explicit' : 'session') : userCouponId ? 'held' : 'public' },
    offers: applyCouponToOffers(offers, vehicles, coupon, trip),
    chips: [
      ...(coupon.rateCode ? [{ layer: 'rate' as const, label: coupon.rateCode }] : []),
      { layer: 'coupon', label: coupon.promotionCode },
    ],
  };
}

export function resolveRatePromotionCode(input: Omit<SearchInput, 'offers' | 'vehicles'> & {
  offer: StoreOffer; vehicle: FleetVehicle;
}) {
  if (input.promoParam === 'none') return undefined;
  return resolveSearchCoupon({...input, offers: [input.offer], vehicles: [input.vehicle]})?.context.coupon.promotionCode;
}
