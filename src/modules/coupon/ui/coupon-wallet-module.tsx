'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Tag } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import type { UserCouponStatus, WalletEntry } from '../domain/types';
import {
  applySessionDiscount,
  CouponServiceError,
  getWallet,
  redeemCouponCode,
  type WalletPayload,
} from '../application/coupon-service';
import { CouponCard } from './coupon-card';

const STATUS_KEYS: Record<UserCouponStatus, string> = {
  active: 'coupon_status_active',
  in_use: 'coupon_status_in_use',
  used: 'coupon_status_used',
  expired: 'coupon_status_expired',
  invalid: 'coupon_status_invalid',
};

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

/** "My Coupons" account module: redeemed promotion codes + redemption input (member rates auto-apply at search). */
export function CouponWalletModule({ lang }: { lang: RouteLanguage }) {
  const router = useRouter();
  const t = (k: string) => getTranslation(k, lang);
  const [wallet, setWallet] = useState<WalletPayload | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState<'redeem' | string | null>(null);
  const [notice, setNotice] = useState<{ tone: 'error' | 'ok'; text: string } | null>(null);

  const reload = useCallback(() => {
    getWallet()
      .then(({ held }) => setWallet({ held }))
      .catch(() => setLoadFailed(true));
  }, []);

  useEffect(reload, [reload]);

  const redeem = async () => {
    const trimmed = code.trim();
    if (!trimmed || busy) return;
    setBusy('redeem');
    setNotice(null);
    try {
      await redeemCouponCode(trimmed);
      setCode('');
      setNotice({ tone: 'ok', text: t('coupon_redeem_success') });
      reload();
    } catch (cause) {
      setNotice({ tone: 'error', text: t(errorKey(cause)) });
    }
    setBusy(null);
  };

  const applyAndSearch = async (entry: WalletEntry) => {
    if (busy) return;
    setBusy(entry.holding.userCouponId);
    setNotice(null);
    try {
      await applySessionDiscount(entry.coupon.promotionCode);
      router.push(`/${lang}#rental-search`);
    } catch (cause) {
      setNotice({ tone: 'error', text: t(errorKey(cause)) });
      setBusy(null);
    }
  };

  const cardTone = (status: UserCouponStatus) => (
    status === 'active' ? 'active' as const : status === 'in_use' ? 'in_use' as const : 'muted' as const
  );

  const statusOrder = (status: UserCouponStatus) => (
    status === 'active' ? 0 : status === 'in_use' ? 1 : 2
  );

  const statusBadge = (entry: WalletEntry) => {
    if (entry.holding.status === 'active') return undefined;
    return {
      label: t(STATUS_KEYS[entry.holding.status]),
      tone: entry.holding.status === 'in_use' ? 'info' as const : 'muted' as const,
    };
  };

  const sortedHeld = wallet
    ? [...wallet.held].sort((a, b) => statusOrder(a.holding.status) - statusOrder(b.holding.status))
    : [];

  if (loadFailed) {
    return <p role="alert" className="text-body text-foreground-secondary">{t('coupon_error_generic')}</p>;
  }

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-h3 font-bold text-foreground">{t('coupon_wallet_title')}</h2>
        <p className="mt-1 text-body text-foreground-secondary">{t('coupon_wallet_subtitle')}</p>
      </header>

      <section aria-label={t('coupon_redeem_title')} className="rounded-card border border-border bg-background p-4 sm:p-5">
        <h3 className="text-body font-semibold text-foreground">{t('coupon_redeem_title')}</h3>
        <div className="mt-3 flex gap-2">
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            onKeyDown={(event) => { if (event.key === 'Enter') void redeem(); }}
            placeholder={t('coupon_redeem_placeholder')}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 rounded-control border border-border-strong bg-background px-3 text-body tracking-wide focus:border-foreground focus:outline-none"
          />
          <Button type="button" onClick={() => void redeem()} disabled={busy !== null || !code.trim()}>
            {busy === 'redeem' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : t('coupon_redeem_cta')}
          </Button>
        </div>
        {notice && (
          <p role="status" className={`mt-2 text-body ${notice.tone === 'error' ? 'text-destructive' : 'text-success'}`}>
            {notice.text}
          </p>
        )}
      </section>

      <section aria-label={t('coupon_wallet_held')} className="space-y-3">
        <h3 className="text-body font-semibold text-foreground">{t('coupon_wallet_held')}</h3>
        {!wallet ? (
          <div className="flex items-center gap-2 py-6 text-body text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          </div>
        ) : sortedHeld.length === 0 ? (
          <p className="rounded-card border border-border bg-muted px-4 py-5 text-body text-foreground-secondary">
            {t('coupon_wallet_empty')}
          </p>
        ) : (
          sortedHeld.map((entry) => (
            <CouponCard
              key={entry.holding.userCouponId}
              coupon={entry.coupon}
              lang={lang}
              tone={cardTone(entry.holding.status)}
              expiresAtMs={entry.holding.expires}
              badge={statusBadge(entry)}
              action={entry.holding.status === 'active' ? (
                <Button
                  type="button"
                  size="sm"
                  className="min-h-11 rounded-control px-4 text-body"
                  disabled={busy !== null}
                  onClick={() => void applyAndSearch(entry)}
                >
                  {busy === entry.holding.userCouponId
                    ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    : t('coupon_use_now')}
                </Button>
              ) : undefined}
            />
          ))
        )}
      </section>

      <p className="flex items-center gap-1.5 text-caption text-muted-foreground">
        <Tag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {t('coupon_one_per_booking')}
      </p>
    </div>
  );
}
