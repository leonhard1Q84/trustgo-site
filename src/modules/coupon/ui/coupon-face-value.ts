import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import type { Coupon } from '../domain/types';

/** Chinese tickets show the share paid. Other locales show the percentage saved. */
export function couponFaceValue({ benefit }: Coupon, lang: RouteLanguage) {
  if (benefit.percentOff) {
    const paid = 100 - benefit.percentOff;
    const value = lang === 'zh' ? (paid % 10 === 0 ? paid / 10 : paid) : benefit.percentOff;
    return getTranslation('coupon_rate_value', lang).replace('{value}', String(value));
  }
  if (benefit.amountOff) return `$${benefit.amountOff}`;
  return getTranslation('coupon_perk_badge', lang);
}
