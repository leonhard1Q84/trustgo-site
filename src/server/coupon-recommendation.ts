import type { RentalAccess } from '@/integrations/fleetedge/local-rental-adapter';
import { hasCompletedRental } from '@/integrations/fleetedge/local-rental-adapter';
import { COUPON_CATALOG, DEAL_CAMPAIGNS } from '@/modules/coupon/domain/catalog';
import { claimWindowOpen, couponStillUsable, pickupInUseWindow } from '@/modules/coupon/domain/evaluation';
import type { Coupon } from '@/modules/coupon/domain/types';
import { currentInvitation } from './campaign-links';
import { activeHeldCoupons, findHolding, hasCouponStock, isPublicClaim, readSessionDiscount, sessionKeyFor } from './coupon-store';

export function recommendOffer(access: RentalAccess | null, days: number, pickup: number, store?: string) {
  const owner = access && sessionKeyFor(access);
  const selected = owner ? readSessionDiscount(owner) : undefined;
  const invitation = access && currentInvitation(access);
  const fits = (c: Coupon) => couponStillUsable(c)
    && (!pickup || pickupInUseWindow(c, pickup))
    && (!days || (c.scope.minRentalDays ?? 0) <= days)
    && (!c.scope.storeCodes || (!!store && c.scope.storeCodes.includes(store)));
  const available = COUPON_CATALOG.filter(c => fits(c) && claimWindowOpen(c) && hasCouponStock(c));
  const held = (owner ? activeHeldCoupons(owner).map(h => h.coupon) : [])
    .filter(fits).sort((a,b) => Date.parse(a.useByPickup.end) - Date.parse(b.useByPickup.end));
  const local = available.find(c => isPublicClaim(c) && c.allowGuest && c.scope.storeCodes
    && (!owner || !findHolding(owner, c.couponId)));
  const returning = access?.accountId && hasCompletedRental(access)
    && !findHolding(access.accountId, 'cpn-travel-20') && available.find(c => c.couponId === 'cpn-travel-20');
  const offer = (selected && fits(selected) && selected)
    || (invitation && fits(invitation.coupon) && invitation.coupon)
    || local || held[0] || returning
    || available.find(c => c.distribution === 'deal' && !c.scope.vehicleSegments);
  const destination = offer && invitation && invitation.coupon === offer ? 'offer'
    : offer && returning && offer.couponId === 'cpn-travel-20' ? 's/return' : undefined;
  const campaign = offer ? DEAL_CAMPAIGNS.find(c => c.couponIds.includes(offer.couponId)) : undefined;
  return { selected, offer: offer || null,
    destination: campaign && offer?.distribution === 'deal' ? 'deals/' + campaign.slug : destination };
}
