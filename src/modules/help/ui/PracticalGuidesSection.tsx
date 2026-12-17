import React from 'react';
import Link from 'next/link';
import { ChevronRight, ClipboardCheck, Compass, Fuel } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/translation';
import { getAllDrivingGuideMarkets } from '../domain/guides/drivingGuides';

export default function PracticalGuidesSection({
  lang,
  layout = 'sidebar',
}: {
  lang: RouteLanguage;
  layout?: 'sidebar' | 'stacked';
}) {
  const t = (key: string) => getTranslation(key, lang);
  const markets = getAllDrivingGuideMarkets(lang);

  return (
    <section aria-label={t('help_center_practical_guides')}>
      <h3 className="text-caption font-semibold text-muted-foreground">
        {t('help_center_practical_guides')}
      </h3>

      <div
        className={
          layout === 'sidebar'
            ? 'mt-3 space-y-2.5'
            : 'mt-4 grid gap-4 md:grid-cols-3'
        }
      >
        {/* Guide 1: Rental Flow */}
        <Link
          href={`/${lang}/help/rental-flow`}
          className="group flex min-h-12 items-start justify-between gap-3 rounded-card border border-border bg-background p-3.5 transition-colors hover:border-border-strong hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div className="flex min-w-0 items-start gap-3">
            <ClipboardCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-foreground-secondary"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-body font-semibold text-foreground group-hover:underline underline-offset-4">
                {t('help_center_rental_flow_title')}
              </p>
              <p className="mt-0.5 text-caption text-foreground-secondary">
                {t('help_center_rental_flow_desc')}
              </p>
            </div>
          </div>
          <ChevronRight
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </Link>

        {/* Guide 2: Multi-market Driving & Traffic Signs */}
        <div className="rounded-card border border-border bg-background p-3.5">
          <Link
            href={`/${lang}/help/driving-guides`}
            className="group flex min-h-11 items-start justify-between gap-3 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <div className="flex min-w-0 items-start gap-3">
              <Compass
                className="mt-0.5 h-5 w-5 shrink-0 text-foreground-secondary"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-body font-semibold text-foreground group-hover:underline underline-offset-4">
                  {t('help_center_driving_guides_title')}
                </p>
                <p className="mt-0.5 text-caption text-foreground-secondary">
                  {t('help_center_driving_guides_desc')}
                </p>
              </div>
            </div>
            <ChevronRight
              className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </Link>

          <ul className="mt-3 flex flex-wrap gap-1.5 border-t border-border pt-3 pl-8">
            {markets.map((market) => (
              <li key={market.country}>
                <Link
                  href={`/${lang}/help/driving-guides/${market.country}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-caption font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {market.countryName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Guide 3: Japan Refueling Visual Guide */}
        <Link
          href={`/${lang}/help/refueling`}
          className="group flex min-h-12 items-start justify-between gap-3 rounded-card border border-border bg-background p-3.5 transition-colors hover:border-border-strong hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div className="flex min-w-0 items-start gap-3">
            <Fuel
              className="mt-0.5 h-5 w-5 shrink-0 text-foreground-secondary"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-body font-semibold text-foreground group-hover:underline underline-offset-4">
                {t('help_center_refueling_title')}
              </p>
              <p className="mt-0.5 text-caption text-foreground-secondary">
                {t('help_center_refueling_desc')}
              </p>
            </div>
          </div>
          <ChevronRight
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
