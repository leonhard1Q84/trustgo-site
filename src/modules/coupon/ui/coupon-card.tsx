'use client';

import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { cn } from '@/shared/ui/utils';
import type { Coupon } from '../domain/types';
import { isUnlimitedOffer } from '../domain/evaluation';
import { couponFaceValue } from './coupon-face-value';

interface CouponCardProps {
  coupon: Coupon;
  lang: RouteLanguage;
  /** ticket: 3-column horizontal white card for account wallet; compact: card for dialogs. */
  variant?: 'ticket' | 'compact';
  /** Visual emphasis tier; backend keeps 5 statuses while UI renders 3 tones. */
  tone?: 'active' | 'in_use' | 'muted';
  /** Optional explicit holding expiry in UTC ms. */
  expiresAtMs?: number;
  /** Status badge rendered for non-active states (active state uses coral emphasis + CTA). */
  badge?: { label: string; tone?: 'default' | 'info' | 'muted' };
  /** Action control (Book now / Use this code). */
  action?: ReactNode;
  /** Extra content under the summary. */
  children?: ReactNode;
}

const BADGE_TONES = {
  default: 'bg-muted text-foreground-secondary',
  info: 'bg-brand-light text-primary',
  muted: 'bg-muted text-muted-foreground',
} as const;

const CARD_TONES = {
  active: 'border-warm/40 bg-background transition-colors hover:border-warm',
  in_use: 'border-border bg-background',
  muted: 'border-border bg-muted/40 opacity-75',
} as const;

const VALUE_TONES = {
  active: 'bg-warm text-white',
  in_use: 'bg-brand-light text-primary',
  muted: 'bg-muted text-muted-foreground',
} as const;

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
 * Clean, modern promotion code list card (Airbnb / Uber style):
 * neutral white surface, crisp charcoal value, inline status tag, and optional collapsible Terms.
 */
export function CouponCard({
  coupon,
  lang,
  variant = 'ticket',
  tone = 'active',
  expiresAtMs,
  badge,
  action,
  children,
}: CouponCardProps) {
  const t = (k: string) => getTranslation(k, lang);
  const language = routeToLanguage(lang);
  const name = coupon.names[language] ?? coupon.names.EN;
  const summary = coupon.summary[language] ?? coupon.summary.EN;
  const terms = coupon.terms[language] ?? coupon.terms.EN;
  const validityLabel = formatValidity(coupon, lang, expiresAtMs);
  const faceValue = couponFaceValue(coupon, lang);

  if (variant === 'compact') {
    return (
      <article className="rounded-card border border-border bg-background p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {faceValue && (
                <span className="inline-flex shrink-0 items-center rounded-tag bg-warm px-2 py-0.5 text-caption font-semibold tabular-nums text-white">
                  {faceValue}
                </span>
              )}
              <h3 className="text-title font-bold leading-snug text-foreground">{name}</h3>
              {badge && (
                <span className={cn('rounded-tag px-2 py-0.5 text-caption font-semibold', BADGE_TONES[badge.tone ?? 'default'])}>
                  {badge.label}
                </span>
              )}
            </div>
            <p className="mt-1 text-caption text-foreground-secondary">
              {summary} · {validityLabel}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
        {terms.length > 0 && (
          <details className="group mt-3 border-t border-border pt-2">
            <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-2 text-caption font-medium text-foreground-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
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

  return (
    <article className={cn('rounded-card border', CARD_TONES[tone])}>
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
        <div className="flex shrink-0 items-center justify-between gap-2 sm:w-28 sm:justify-center sm:border-r sm:border-border sm:pr-5">
          {faceValue && (
            <span className={cn('inline-flex items-center justify-center rounded-control px-3 py-1.5 text-h3 font-bold leading-none tabular-nums', VALUE_TONES[tone])}>
              {faceValue}
            </span>
          )}
          {badge && (
            <span className={cn('rounded-tag px-2 py-0.5 text-caption font-semibold sm:hidden', BADGE_TONES[badge.tone ?? 'default'])}>
              {badge.label}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-title font-bold leading-snug text-foreground">{name}</h3>
            {badge && (
              <span className={cn('hidden rounded-tag px-2 py-0.5 text-caption font-semibold sm:inline-flex', BADGE_TONES[badge.tone ?? 'default'])}>
                {badge.label}
              </span>
            )}
          </div>
          <p className="text-caption text-foreground-secondary">
            {summary} · {validityLabel}
          </p>
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>

      {children && <div className="px-4 pb-3 sm:px-5">{children}</div>}

      {terms.length > 0 && (
        <details className="group border-t border-border px-4 py-2 sm:px-5">
          <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-2 text-caption font-medium text-foreground-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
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
    </article>
  );
}
