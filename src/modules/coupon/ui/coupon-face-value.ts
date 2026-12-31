import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import type { Coupon } from '../domain/types';

/** Chinese tickets show the share paid (e.g. "85 折"). Other locales show the saving (e.g. "-$20", "-15%"). */
export function couponFaceValue({ benefit }: Coupon, lang: RouteLanguage) {
  if (benefit.amountOff) return `-$${benefit.amountOff}`;
  if (benefit.percentOff) {
    if (lang === 'zh') {
      const paid = 100 - benefit.percentOff;
      const value = paid % 10 === 0 ? paid / 10 : paid;
      return getTranslation('coupon_rate_value', lang).replace('{value}', String(value));
    }
    return `-${benefit.percentOff}%`;
  }
  return '';
}
