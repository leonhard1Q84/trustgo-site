'use client';

import { ArrowRight, Star } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { useAuth, useAuthModal } from '@/modules/customer-account/public-api';
import { cn } from '@/shared/ui/utils';
import type { MemberRateHint } from '../domain/types';

interface MemberRateBannerProps {
  lang: RouteLanguage;
  hint: MemberRateHint | null;
  className?: string;
}

/**
 * Balanced member rate bar above the home search submit button:
 * light sky-blue surface with crisp deep-navy badge & raised white action pill,
 * keeping visual parity with the search results cards without competing with Search.
 */
export function MemberRateBanner({ lang, hint, className }: MemberRateBannerProps) {
  const { isAuthenticated } = useAuth();
  const { openAuthModal } = useAuthModal();
  if (!hint) return null;

  const t = (key: string) => getTranslation(key, lang);
  const message = hint.headline
    || t(isAuthenticated ? 'coupon_member_hint_signed_in' : 'coupon_member_banner_pitch');

  return (
    <div
      role="status"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 rounded-control border border-primary/20 bg-brand-light px-3 py-2 text-caption leading-snug text-foreground',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-tag bg-brand-deep px-2 py-0.5 font-bold text-white">
          <Star className="h-3 w-3 shrink-0 fill-current text-warm" aria-hidden="true" />
          <span>{t('coupon_member_badge')}</span>
        </span>
        {hint.discountLabel && (
          <span className="shrink-0 font-bold text-primary">{hint.discountLabel}</span>
        )}
        <span className="min-w-0 break-words text-foreground-secondary">{message}</span>
      </div>

      {isAuthenticated ? (
        <span className="ml-auto shrink-0 whitespace-nowrap font-semibold text-primary">
          {t('coupon_member_auto_applied')}
        </span>
      ) : (
        <button
          type="button"
          onClick={() => openAuthModal()}
          className="ml-auto inline-flex min-h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-control bg-background px-3 py-1 text-caption font-semibold text-primary shadow-raised transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] cursor-pointer"
        >
          <span>{t('coupon_member_sign_in')}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
