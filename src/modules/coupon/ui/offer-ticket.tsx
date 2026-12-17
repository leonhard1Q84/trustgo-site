import type { ReactNode } from 'react';
import { Gift } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { cn } from '@/shared/ui/utils';
import type { Coupon } from '../domain/types';
import { couponFaceValue } from './coupon-face-value';
import styles from './offer-ticket.module.css';

export function OfferTicket({ children, large, className }: {
  children: ReactNode;
  large?: boolean;
  className?: string;
}) {
  return <div className={cn(styles.ticket, large && styles.large, 'flex', className)}>{children}</div>;
}

export function OfferValue({ coupon, lang, large }: {
  coupon: Coupon;
  lang: RouteLanguage;
  large?: boolean;
}) {
  const showMinus = Boolean(coupon.benefit.amountOff) || lang !== 'zh';
  return (
    <span
      aria-hidden
      className={cn(
        styles.stub,
        'relative flex shrink-0 items-center justify-center self-stretch border-r border-dashed border-warm-strong/60 bg-warm text-foreground',
        !large && 'rounded-l-card',
      )}
    >
      <svg viewBox="0 0 88 56" preserveAspectRatio="none" className="absolute inset-0 size-full fill-warm-light">
        <path d="M12 4Q13 11 20 12Q13 13 12 20Q11 13 4 12Q11 11 12 4ZM74 36Q75 42 81 43Q75 44 74 50Q73 44 67 43Q73 42 74 36Z" />
        <path d="M66 6l2 5-5 2-2-5zM22 43l5 1-1 5-5-1z" />
      </svg>
      {coupon.benefitType === 'benefit' ? (
        <Gift className={large ? 'size-9' : 'size-6'} />
      ) : (
        <span className={cn(
          'relative -rotate-6 whitespace-nowrap font-bold leading-none tracking-tight',
          large ? 'text-center text-xl sm:text-3xl' : 'text-lg sm:text-2xl',
        )}>
          {showMinus ? '−' : ''}{couponFaceValue(coupon, lang)}
          {large && (
            <span className="mt-1 block text-caption font-semibold tracking-normal">
              {getTranslation('coupon_rental_rate', lang)}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
