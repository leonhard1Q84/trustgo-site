'use client';

import { useCallback, useEffect, useState } from 'react';
import { ChevronDown, Loader2, Star, Tag } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog';
import { useAuth, useAuthModal } from '@/modules/customer-account/public-api';
import type { Coupon, CouponDistribution } from '../domain/types';
import {
  applySessionDiscount,
  clearSessionDiscount,
  CouponServiceError,
  getEligibleCoupons,
  redeemCouponCode,
  type EligiblePayload,
} from '../application/coupon-service';
import { CouponCard } from './coupon-card';

export interface AppliedOfferInfo {
  name: string;
  distribution: CouponDistribution;
  summary?: string;
  terms?: string[];
}

interface ApplyDiscountDialogProps {
  lang: RouteLanguage;
  /** Trip context used to list redeemed promotion codes that apply to this trip. */
  trip: {
    rentalDays: number;
    pickupDate?: string;
    pickupTime?: string;
    storeCode?: string;
    segment?: string;
  };
  /** Currently active offer (promotion code or member rate), if any. */
  appliedOffer?: AppliedOfferInfo;
  trigger: ReactNodeLike;
  /** After the promotion code selection changed — parent reloads repriced content. */
  onApplied: () => void;
}

type ReactNodeLike = React.ReactNode;

function errorKey(error: unknown) {
  if (error instanceof CouponServiceError) {
    switch (error.code) {
      case 'invalid_code': return 'coupon_error_invalid';
      case 'claim_closed': return 'coupon_error_closed';
      case 'sold_out': return 'coupon_error_soldout';
      case 'quota_reached': return 'coupon_error_quota';
      case 'auth_required': return 'coupon_error_auth';
      default: return 'coupon_error_generic';
    }
  }
  return 'coupon_error_generic';
}

/**
 * Promotion code dialog / sheet:
 * - Enter a redemption code (shows generic one-line rule before redeem).
 * - Shows currently applied offer with summary & collapsible Terms (only promotion codes can be removed).
 * - Lists redeemed promotion codes eligible for this trip.
 * - Never includes public claimable catalog cards.
 */
export function ApplyDiscountDialog({
  lang,
  trip,
  appliedOffer,
  trigger,
  onApplied,
}: ApplyDiscountDialogProps) {
  const t = useCallback((k: string) => getTranslation(k, lang), [lang]);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState<'code' | 'use' | 'remove' | null>(null);
  const [error, setError] = useState('');
  const [needsAuthForCode, setNeedsAuthForCode] = useState(false);
  const [payload, setPayload] = useState<EligiblePayload>({ applicable: [], memberRateActive: false });
  const { isAuthenticated } = useAuth();
  const { openAuthModal } = useAuthModal();
  const signedIn = isAuthenticated;

  const { rentalDays, pickupDate, pickupTime, storeCode, segment } = trip;
  useEffect(() => {
    if (!open) return;
    let active = true;
    getEligibleCoupons({ rentalDays, pickupDate, pickupTime, storeCode, segment })
      .then((data) => { if (active) setPayload(data); })
      .catch(() => { if (active) setError(t('coupon_error_generic')); });
    return () => { active = false; };
  }, [open, rentalDays, pickupDate, pickupTime, storeCode, segment, signedIn, t]);

  const finish = useCallback(() => {
    setOpen(false);
    setBusy(null);
    setCode('');
    setNeedsAuthForCode(false);
    onApplied();
  }, [onApplied]);

  const fail = useCallback((cause: unknown) => {
    setBusy(null);
    setNeedsAuthForCode(cause instanceof CouponServiceError && cause.code === 'auth_required');
    setError(t(errorKey(cause)));
  }, [t]);

  const run = async (kind: NonNullable<typeof busy>, work: () => Promise<unknown>) => {
    setBusy(kind);
    setError('');
    setNeedsAuthForCode(false);
    try { await work(); finish(); } catch (cause) { fail(cause); }
  };

  const submitCode = () => {
    const trimmed = code.trim();
    if (!trimmed || busy) return;
    run('code', async () => {
      await redeemCouponCode(trimmed);
      setCode('');
    });
  };

  const applyHeld = (coupon: Coupon) => run('use', () => applySessionDiscount(coupon.promotionCode));
  const remove = () => run('remove', () => clearSessionDiscount());

  const isMemberApplied = appliedOffer?.distribution === 'deal';

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (busy) return;
      setOpen(next);
      setError('');
      setNeedsAuthForCode(false);
      setPayload({ applicable: [], memberRateActive: false });
    }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent variant="sheet" sheetBreakpoint="md">
        <DialogHeader>
          <DialogTitle>{t('coupon_apply_title')}</DialogTitle>
          <DialogDescription>{t('coupon_apply_subtitle')}</DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                aria-label={t('coupon_redeem_placeholder')}
                maxLength={64}
                onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); submitCode(); } }}
                placeholder={t('coupon_redeem_placeholder')}
                autoComplete="off"
                className="h-11 min-w-0 flex-1 rounded-control border border-border-strong bg-background px-3 text-body tracking-wide focus:border-foreground focus:outline-none"
              />
              <Button type="button" onClick={submitCode} disabled={busy !== null || !code.trim()}>
                {busy === 'code' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : t('coupon_apply_button')}
              </Button>
            </div>
            {error && (
              <div className="space-y-1.5">
                <p role="alert" className="text-body text-destructive">{error}</p>
                {needsAuthForCode && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openAuthModal({ onSuccess: () => submitCode() })}
                  >
                    {t('coupon_member_sign_in')}
                  </Button>
                )}
              </div>
            )}
          </div>

          {appliedOffer && (
            <section className="rounded-card border border-border bg-muted p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-body font-semibold text-foreground">
                    {isMemberApplied
                      ? <Star className="h-4 w-4 shrink-0 fill-current text-warm-strong" aria-hidden="true" />
                      : <Tag className="h-4 w-4 shrink-0 text-warm-strong" aria-hidden="true" />}
                    <span className="truncate">{appliedOffer.name}</span>
                  </div>
                  {appliedOffer.summary && (
                    <p className="mt-1 text-caption text-foreground-secondary">{appliedOffer.summary}</p>
                  )}
                  <p className="mt-1 text-caption text-muted-foreground">
                    {isMemberApplied ? t('coupon_member_replace_hint') : (payload.memberRateActive ? t('coupon_remove_fallback_member') : '')}
                  </p>
                </div>
                {!isMemberApplied && (
                  <Button type="button" variant="text" size="sm" onClick={remove} disabled={busy !== null}>
                    {busy === 'remove' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : t('coupon_apply_remove')}
                  </Button>
                )}
              </div>
              {appliedOffer.terms && appliedOffer.terms.length > 0 && (
                <details className="group mt-3 border-t border-border pt-2">
                  <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 text-caption font-medium text-foreground-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    {t('coupon_view_terms')}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="list-disc space-y-1 pb-1 pl-5 text-caption text-foreground-secondary">
                    {appliedOffer.terms.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          )}

          {payload.applicable.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-body font-semibold text-foreground">{t('coupon_your_coupons')}</h3>
              {payload.applicable.map(({ coupon }) => (
                <CouponCard
                  key={coupon.couponId}
                  coupon={coupon}
                  lang={lang}
                  variant="compact"
                  action={
                    <Button type="button" size="sm" onClick={() => applyHeld(coupon)} disabled={busy !== null}>
                      {t('coupon_switch_to')}
                    </Button>
                  }
                />
              ))}
            </section>
          )}

          {!signedIn && (
            <p className="text-body text-foreground-secondary">
              <button
                type="button"
                className="font-medium text-primary underline underline-offset-4"
                onClick={() => openAuthModal()}
              >
                {t('coupon_member_sign_in')}
              </button>{' '}
              · {t('coupon_sign_in_hint')}
            </p>
          )}

          <p className="text-caption text-muted-foreground">{t('coupon_one_per_booking')}</p>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

export function localizedCouponName(coupon: Coupon, lang: RouteLanguage) {
  const language = routeToLanguage(lang);
  return coupon.names[language] ?? coupon.names.EN;
}
