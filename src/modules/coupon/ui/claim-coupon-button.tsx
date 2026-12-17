'use client';

import { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import { useAuth, useAuthModal } from '@/modules/customer-account/public-api';
import { claimCouponById } from '../application/coupon-service';
import type { Coupon } from '../domain/types';

interface ClaimCouponButtonProps {
  coupon: Coupon;
  invitation?: boolean;
  requiresLogin?: boolean;
  /** When search is on this page, keep the filled form and use the selected session discount. */
  inlineSearch?: boolean;
  lang: RouteLanguage;
}

/** Only member-restricted offers require authentication before claiming. */
export function ClaimCouponButton({ coupon, lang, invitation, requiresLogin, inlineSearch }: ClaimCouponButtonProps) {
  const t = (k: string) => getTranslation(k, lang);
  const { isAuthenticated } = useAuth();
  const { openAuthModal } = useAuthModal();
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

  const claim = async () => {
    setState('busy');
    try {
      await claimCouponById(coupon.couponId, true, invitation);
      setState('done');
    } catch {
      setState('error');
    }
  };

  if (!isAuthenticated && (requiresLogin || !coupon.allowGuest)) {
    return (
      <Button
        type="button"
        variant={inlineSearch ? 'secondary' : 'primary'}
        size="sm"
        className="min-h-11 w-full gap-1.5 rounded-control px-4 text-body sm:w-auto"
        onClick={() => openAuthModal({ onSuccess: () => void claim() })}
      >
        <span>{t('coupon_claim_sign_in')}</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Button>
    );
  }

  if (state === 'done') {
    return (
      <span role="status" className="inline-flex flex-wrap items-center gap-x-2 text-body font-medium text-foreground">
        <Check className="h-4 w-4" aria-hidden="true" />
        {t(isAuthenticated ? 'coupon_claimed' : 'coupon_guest_ready')}
        {!isAuthenticated && <Button variant="text" type="button" onClick={() => openAuthModal()}>{t('coupon_save_login')}</Button>}
        {!inlineSearch && (
          <a className="inline-flex min-h-11 items-center text-primary hover:underline" href={'/' + lang + '/offer?id=' + coupon.couponId}>
            {t('coupon_campaign_cta')}
          </a>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex w-full flex-col items-stretch gap-1 sm:w-auto sm:items-end">
      <Button
        type="button"
        variant={inlineSearch ? 'secondary' : 'primary'}
        size="sm"
        className="min-h-11 w-full gap-1.5 rounded-control px-5 text-body sm:w-auto"
        onClick={() => void claim()}
        disabled={state === 'busy'}
      >
        {state === 'busy' ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <>
            <span>{t('coupon_claim_cta')}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </>
        )}
      </Button>
      {state === 'error' && <span className="text-caption text-destructive">{t('coupon_error_generic')}</span>}
    </span>
  );
}
