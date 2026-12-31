import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/translation';
import { COUPON_CATALOG, getRedemptionCodesForCoupon } from './catalog';
import { claimWindowOpen, couponStillUsable } from './evaluation';
import type { Coupon, MemberRateHint } from './types';

/**
 * Member rate rules aligned with FleetEdge `src/modules/marketing/services/member-rate.ts`.
 * - Member rates are `distribution === 'deal' && audience === 'member'`.
 * - Only active member rates with a localized search hint participate.
 * - Single active member rate: show custom headline (<=40 chars, stripped if it leaks any code)
 *   and optional single-tier discount label.
 * - Multiple active member rates: fall back to generic system hint without showing a single discount.
 */

export function isMemberRate(coupon: Coupon): boolean {
  return coupon.distribution === 'deal' && coupon.audience === 'member';
}

export function memberRateActive(coupon: Coupon, now = Date.now()): boolean {
  return isMemberRate(coupon) && !coupon.withdrawn && claimWindowOpen(coupon, now) && couponStillUsable(coupon, now);
}

function safeMemberHeadline(coupon: Coupon, lang: RouteLanguage): string {
  const language = routeToLanguage(lang);
  const raw = coupon.searchHint?.[language]?.trim() ?? '';
  if (!raw || raw.length > 40) return '';
  const upper = raw.toUpperCase();
  const forbidden = [
    coupon.promotionCode,
    ...getRedemptionCodesForCoupon(coupon.couponId),
  ]
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean);
  return forbidden.some((code) => upper.includes(code)) ? '' : raw;
}

function formatDiscountLabel(coupon: Coupon, lang: RouteLanguage): string | undefined {
  if (coupon.benefit.percentOff) {
    if (lang === 'zh') {
      const paid = 100 - coupon.benefit.percentOff;
      const value = paid % 10 === 0 ? paid / 10 : paid;
      return getTranslation('coupon_rate_value', lang).replace('{value}', String(value));
    }
    return getTranslation('coupon_member_discount_percent', lang).replace('{value}', String(coupon.benefit.percentOff));
  }
  if (coupon.benefit.amountOff) {
    return getTranslation('coupon_member_discount_amount', lang).replace('{value}', `$${coupon.benefit.amountOff}`);
  }
  return undefined;
}

/**
 * Returns the public-safe member rate search-box hint for the requested locale,
 * or `null` when no eligible member rate is active for that language.
 */
export function getSearchMemberRateHint(
  lang: RouteLanguage,
  now = Date.now(),
  catalog: Coupon[] = COUPON_CATALOG,
): MemberRateHint | null {
  const language = routeToLanguage(lang);
  const eligible = catalog.filter(
    (coupon) => memberRateActive(coupon, now) && Boolean(coupon.searchHint?.[language]?.trim()),
  );
  if (!eligible.length) return null;
  if (eligible.length > 1) {
    return { headline: '', discountLabel: undefined, isFallback: true };
  }
  const single = eligible[0];
  const headline = safeMemberHeadline(single, lang);
  return {
    headline,
    discountLabel: formatDiscountLabel(single, lang),
    isFallback: !headline,
  };
}

/** Active member rates usable during pricing for signed-in members. */
export function activeMemberRates(now = Date.now(), catalog: Coupon[] = COUPON_CATALOG): Coupon[] {
  return catalog.filter((coupon) => memberRateActive(coupon, now));
}
