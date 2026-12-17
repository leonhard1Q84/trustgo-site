import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronRight, Compass } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { Button } from '@/shared/ui/button';
import {
  getAllDrivingGuideMarkets,
  getDrivingGuideCopy,
} from '../domain/guides/drivingGuides';
import { CountryFlagIcon } from './DrivingGuideBadges';
import TrafficSignGraphic from './TrafficSignGraphic';

const container = 'mx-auto w-full max-w-default px-4 md:px-8 lg:px-10';

export default function DrivingGuidesHubView({ lang }: { lang: RouteLanguage }) {
  const copy = getDrivingGuideCopy(lang);
  const markets = getAllDrivingGuideMarkets(lang);

  return (
    <article className="min-h-screen bg-muted/30 pb-16 text-foreground">
      <header className="border-b border-border bg-background py-6 lg:py-8">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-caption text-muted-foreground">
              <li>
                <Link href={`/${lang}/help`} className="transition-colors hover:text-foreground">
                  {copy.breadcrumbHelp}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border-strong">
                /
              </li>
              <li className="font-medium text-foreground">{copy.breadcrumbHub}</li>
            </ol>
          </nav>

          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-border bg-muted text-foreground">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-h1 font-semibold text-foreground lg:text-h1-desktop">
                {copy.hubTitle}
              </h1>
              <p className="mt-1 max-w-reading text-body text-foreground-secondary">
                {copy.hubIntro}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className={`${container} space-y-10 py-8 lg:py-12`}>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {markets.map((market) => {
            const previewSigns = market.signs.slice(0, 4);
            return (
              <li key={market.country} className="min-w-0">
                <Link
                  href={`/${lang}/help/driving-guides/${market.country}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-card border border-border bg-background transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {/* Visual Sign Strip Showcase */}
                  <div className="flex items-center justify-around gap-3 border-b border-border bg-muted/60 px-5 py-5">
                    {previewSigns.map((sign) => (
                      <div
                        key={sign.id}
                        className="flex flex-col items-center gap-1.5"
                      >
                        <TrafficSignGraphic
                          signCode={sign.signCode}
                          label={`${sign.title} (${sign.localText})`}
                          className="h-14 w-14 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-16 sm:w-16"
                        />
                        <span className="max-w-18 truncate text-caption font-medium text-foreground-secondary">
                          {sign.localText.split('/')[0]?.trim() || sign.title}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <CountryFlagIcon
                            country={market.country}
                            className="h-5 w-7 shrink-0 rounded-tag border border-border"
                          />
                          <h2 className="text-h3 font-semibold text-foreground underline-offset-4 group-hover:underline lg:text-h3-desktop">
                            {market.countryName}
                          </h2>
                        </div>
                        <span className="rounded-tag bg-muted px-2.5 py-1 text-caption font-medium tabular-nums text-foreground-secondary">
                          {copy.signCountLabel.replace(
                            '{count}',
                            new Intl.NumberFormat(lang).format(market.signs.length)
                          )}
                        </span>
                      </div>

                      <p className="mt-2.5 max-w-reading text-body text-foreground-secondary">
                        {market.intro}
                      </p>

                      <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-4 text-body sm:grid-cols-3">
                        <div>
                          <dt className="text-caption text-muted-foreground">
                            {copy.drivingSideLabel}
                          </dt>
                          <dd className="mt-0.5 font-medium text-foreground">
                            {market.quickFacts.drivingSide}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-caption text-muted-foreground">
                            {copy.speedUnitLabel}
                          </dt>
                          <dd className="mt-0.5 font-medium tabular-nums text-foreground">
                            {market.quickFacts.speedUnit}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-caption text-muted-foreground">
                            {copy.tollSystemLabel}
                          </dt>
                          <dd className="mt-0.5 font-medium text-foreground">
                            {market.quickFacts.tollSystem}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <span className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-body font-semibold text-primary">
                      <span>{copy.viewGuideLabel}</span>
                      <ChevronRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="rounded-card border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <BookOpen
                className="mt-0.5 h-5 w-5 shrink-0 text-foreground-secondary"
                aria-hidden="true"
              />
              <div className="max-w-reading">
                <h2 className="text-h3 font-semibold text-foreground lg:text-h3-desktop">
                  {copy.flowCrossLinkTitle}
                </h2>
                <p className="mt-1 text-body text-foreground-secondary">
                  {copy.flowCrossLinkBody}
                </p>
              </div>
            </div>
            <Button asChild className="min-h-11 rounded-control px-5 text-body font-semibold">
              <Link href={`/${lang}/help/rental-flow`}>
                <span>{copy.flowCrossLinkCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </article>
  );
}
