'use client';

import type { ReactNode } from 'react';
import { ChevronDown, Tag } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { cn } from '@/shared/ui/utils';
import type { Coupon } from '../domain/types';
import { isUnlimitedOffer } from '../domain/evaluation';
import { couponFaceValue } from './coupon-face-value';

interface CouponCardProps {
  coupon: Coupon;
  lang: RouteLanguage;
  /** ticket: split voucher stub for wallet; compact: single-column card for dialogs. */
  variant?: 'ticket' | 'compact';
  /** Optional explicit holding expiry in UTC ms. */
  expiresAtMs?: number;
  /** Status chip, e.g. "Ready to use" / "Used". */
  badge?: { label: string; tone?: 'default' | 'promo' | 'muted' };
  /** Action control (Use button). */
  action?: ReactNode;
  /** Extra content under the summary. */
  children?: ReactNode;
}

const BADGE_TONES = {
  default: 'bg-muted text-foreground-secondary',
  promo: 'bg-warm-light text-warm-strong',
  muted: 'bg-muted text-muted-foreground',
} as const;

function getStubDisplay(coupon: Coupon, lang: RouteLanguage): { value: string; caption: string } {
  const t = (k: string) => getTranslation(k, lang);
  const value = couponFaceValue(coupon, lang);
  if (coupon.benefit.percentOff && lang !== 'zh') {
    return { value, caption: t('coupon_off_caption') };
  }
  return { value, caption: t('coupon_rate_off_caption') };
}

function formatValidity(coupon: Coupon, lang: RouteLanguage, expiresAtMs?: number): string {
  const t = (k: string) => getTranslation(k, lang);
  if (isUnlimitedOffer(coupon) && !expiresAtMs) {
    return t('coupon_valid_unlimited');
  }
  const formatter = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-Hant' : lang, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  });
  if (expiresAtMs) {
    return t('coupon_use_by').replace('{date}', formatter.format(new Date(expiresAtMs)));
  }
  if (coupon.usageValidity?.type === 'relative') {
    return t('coupon_valid_relative_days').replace('{days}', String(coupon.usageValidity.days));
  }
  const end = coupon.usageValidity?.type === 'fixed' ? coupon.usageValidity.end : coupon.useByPickup.end;
  if (!end) return t('coupon_valid_unlimited');
  return t('coupon_use_by').replace('{date}', formatter.format(new Date(end)));
}

/**
 * Voucher-style promotion code card with collapsible Terms & Conditions.
 */
export function CouponCard({
  coupon,
  lang,
  variant = 'ticket',
  expiresAtMs,
  badge,
  action,
  children,
}: CouponCardProps) {
  const t = (k: string) => getTranslation(k, lang);
  const language = routeToLanguage(lang);
  const name = coupon.names[language] ?? coupon.names.EN;
  const benefit = coupon.benefitLabels[language] ?? coupon.benefitLabels.EN;
  const summary = coupon.summary[language] ?? coupon.summary.EN;
  const terms = coupon.terms[language] ?? coupon.terms.EN;
  const validityLabel = formatValidity(coupon, lang, expiresAtMs);

  if (variant === 'compact') {
    return (
      <article className="rounded-card border border-border bg-background p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Tag className="h-4 w-4 shrink-0 text-warm-strong" aria-hidden="true" />
              <p className="text-title font-bold leading-snug text-warm-strong">{benefit}</p>
            </div>
            <h3 className="mt-1 text-body font-semibold text-foreground">{name}</h3>
            <p className="mt-1 text-caption text-foreground-secondary">{summary}</p>
            <p className="mt-0.5 text-caption text-muted-foreground">{validityLabel}</p>
          </div>
          <div className="flex max-w-full flex-col items-start gap-2 sm:items-end">
            {badge && (
              <span className={cn('rounded-tag px-2 py-0.5 text-caption font-semibold', BADGE_TONES[badge.tone ?? 'default'])}>
                {badge.label}
              </span>
            )}
            {action}
          </div>
        </div>
        {children}
        {terms.length > 0 && (
          <details className="group mt-3 border-t border-border pt-2">
            <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 text-caption font-medium text-foreground-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              {t('coupon_view_terms')}
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="list-disc space-y-1 pb-1 pl-5 text-caption text-foreground-secondary">
              {terms.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        )}
      </article>
    );
  }

  const stub = getStubDisplay(coupon, lang);

  return (
    <article className="relative overflow-hidden rounded-card border border-border bg-background transition-colors hover:border-border-strong">
      <div className="flex flex-col sm:flex-row">
        <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-dashed border-warm/40 bg-warm-light px-5 py-4 sm:w-40 sm:flex-col sm:justify-center sm:border-b-0 sm:border-r sm:px-4 sm:py-5 sm:text-center">
          <span
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -right-2 -top-2 h-4 w-4 rounded-full border border-border bg-background"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -bottom-2 -right-2 h-4 w-4 rounded-full border border-border bg-background"
          />
          <div className="flex items-center gap-2.5 sm:flex-col sm:gap-1.5">
            <span className="text-h1 font-bold leading-none tracking-tight text-foreground">
              {stub.value}
            </span>
            {stub.caption && (
              <span className="inline-flex items-center rounded-tag bg-warm-strong px-2 py-0.5 text-caption font-bold text-white">
                {stub.caption}
              </span>
            )}
          </div>
          {badge && (
            <span className={cn('rounded-tag px-2 py-0.5 text-caption font-semibold sm:mt-2', BADGE_TONES[badge.tone ?? 'default'])}>
              {badge.label}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <h3 className="text-title font-bold leading-snug text-foreground">{name}</h3>
              <p className="mt-1 text-body font-medium text-foreground-secondary">{benefit}</p>
              <p className="mt-1.5 text-caption text-muted-foreground">{summary}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-muted-foreground">
                <span>{validityLabel}</span>
              </div>
            </div>
            {action && <div className="min-w-0 sm:pt-0.5">{action}</div>}
          </div>

          {children}

          {terms.length > 0 && (
            <details className="group mt-4 border-t border-border pt-2.5">
              <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 text-caption font-medium text-foreground-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {t('coupon_view_terms')}
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="mt-1 list-disc space-y-1 pb-1 pl-5 text-caption text-foreground-secondary">
                {terms.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </article>
  );
}
