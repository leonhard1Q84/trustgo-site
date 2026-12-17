'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Loader2, Tag } from 'lucide-react';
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
import type { Coupon } from '../domain/types';
import {
  applySessionDiscount,
  claimCouponById,
  clearSessionDiscount,
  CouponServiceError,
  getEligibleCoupons,
  redeemCouponCode,
  type EligiblePayload,
} from '../application/coupon-service';
import { CouponCard } from './coupon-card';

interface ApplyDiscountDialogProps {
  lang: RouteLanguage;
  /** Trip context used to list coupons that can actually apply (BR-003/004). */
  trip: {
    rentalDays: number;
    pickupDate?: string;
    pickupTime?: string;
    storeCode?: string;
    segment?: string;
  };
  /** Offer name currently applied, if any. */
  appliedName?: string;
  trigger: ReactNode;
  /** After the session discount changed — parent reloads repriced content. */
  onApplied: () => void;
}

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
 * "Apply Discount" surface (SPEC §3.4 SC-004): typed code + wallet coupons +
 * claimable member coupons, all ending in a session-level discount that the
 * next quote render picks up.
 */
export function ApplyDiscountDialog({ lang, trip, appliedName, trigger, onApplied }: ApplyDiscountDialogProps) {
  const t = useCallback((k: string) => getTranslation(k, lang), [lang]);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState<'code' | 'claim' | 'use' | 'remove' | null>(null);
  const [error, setError] = useState('');
  const [payload, setPayload] = useState<EligiblePayload>({ applicable: [], claimable: [] });
  const { isAuthenticated } = useAuth();
  const { openAuthModal } = useAuthModal();
  const signedIn = isAuthenticated;

  const { rentalDays, pickupDate, pickupTime, storeCode, segment } = trip;
  useEffect(() => {
    if (!open) return;
    let active = true;
    getEligibleCoupons({ rentalDays, pickupDate, pickupTime, storeCode, segment })
      .then(data => { if (active) setPayload(data); })
      .catch(() => { if (active) setError(t('coupon_error_generic')); });
    return () => { active = false; };
  }, [open, rentalDays, pickupDate, pickupTime, storeCode, segment, signedIn, t]);

  const finish = useCallback(() => {
    setOpen(false);
    setBusy(null);
    setCode('');
    onApplied();
  }, [onApplied]);

  const fail = useCallback((cause: unknown) => {
    setBusy(null);
    setError(t(errorKey(cause)));
  }, [t]);

  const run = async (kind: NonNullable<typeof busy>, work: () => Promise<unknown>) => {
    setBusy(kind);
    setError('');
    try { await work(); finish(); } catch (cause) { fail(cause); }
  };

  const submitCode = () => {
    const trimmed = code.trim();
    if (!trimmed || busy) return;
    run('code', async () => {
      // Signed-in redeem also saves the coupon to the wallet (BR-011).
      await redeemCouponCode(trimmed);
      setCode('');
    });
  };

  const applyHeld = (coupon: Coupon) => run('use', () => applySessionDiscount(coupon.promotionCode));
  const claimAndUse = (coupon: Coupon) => run('claim', async () => {
    await claimCouponById(coupon.couponId, true);
  });
  const remove = () => run('remove', () => clearSessionDiscount());

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (busy) return;
      setOpen(next);
      setError('');
      setPayload({ applicable: [], claimable: [] });
    }}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent variant="sheet" sheetBreakpoint="md">
        <DialogHeader>
          <DialogTitle>{t('coupon_apply_title')}</DialogTitle>
          <DialogDescription>{t('coupon_apply_subtitle')}</DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="flex gap-2">
            <input
              value={code}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              aria-label={t('coupon_redeem_placeholder')}
              maxLength={64}
              onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); submitCode(); } }}
              placeholder={t('coupon_redeem_placeholder')}
              autoComplete="off"
              className="h-11 min-w-0 flex-1 rounded-control border border-border-strong bg-background px-3 text-sm tracking-wide focus:border-foreground focus:outline-none"
            />
            <Button type="button" onClick={submitCode} disabled={busy !== null || !code.trim()}>
              {busy === 'code' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : t('coupon_apply_button')}
            </Button>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {appliedName && (
            <div className="flex items-center justify-between rounded-control bg-muted px-3 py-2.5">
              <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
                <Tag className="h-4 w-4 shrink-0 text-warm-strong" aria-hidden="true" />
                <span className="truncate">{appliedName}</span>
              </span>
              <Button type="button" variant="text" size="sm" onClick={remove} disabled={busy !== null}>
                {busy === 'remove' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : t('coupon_apply_remove')}
              </Button>
            </div>
          )}

          {payload.applicable.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">{t('coupon_your_coupons')}</h3>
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

          {payload.claimable.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">{t('coupon_wallet_claimable')}</h3>
              {payload.claimable.map((coupon) => (
                <CouponCard
                  key={coupon.couponId}
                  coupon={coupon}
                  lang={lang}
                  variant="compact"
                  action={
                    signedIn || coupon.allowGuest ? (
                      <Button type="button" size="sm" onClick={() => claimAndUse(coupon)} disabled={busy !== null}>
                        {t('coupon_claim_cta')}
                      </Button>
                    ) : (
                      <Button type="button" variant="secondary" size="sm" onClick={() => openAuthModal({ onSuccess: () => void claimAndUse(coupon) })}>
                        {t('coupon_claim_sign_in')}
                      </Button>
                    )
                  }
                />
              ))}
            </section>
          )}

          {!signedIn && payload.applicable.length === 0 && (
            <p className="text-sm text-foreground-secondary">
              <button type="button" className="font-medium text-primary underline underline-offset-4" onClick={() => openAuthModal()}>
                {t('coupon_claim_sign_in')}
              </button>{' '}
              · {t('coupon_sign_in_hint')}
            </p>
          )}

          <p className="text-xs text-muted-foreground">{t('coupon_one_per_booking')}</p>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

export function localizedCouponName(coupon: Coupon, lang: RouteLanguage) {
  const language = routeToLanguage(lang);
  return coupon.names[language] ?? coupon.names.EN;
}
