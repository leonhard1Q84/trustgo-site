'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Fuel,
  MapPin,
} from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { GuestBookingLink } from '@/modules/booking-management/public-api';
import { Button } from '@/shared/ui/button';
import { FilterChip } from '@/shared/ui/filter-chip';
import { cn } from '@/shared/ui/utils';
import { getRentalFlowGuide } from '../domain/guides/rentalFlowGuide';
import type { DrivingCountryCode } from '../domain/guides/types';

const container = 'mx-auto w-full max-w-default px-4 md:px-8 lg:px-10';

export default function RentalFlowGuideView({ lang }: { lang: RouteLanguage }) {
  const guide = getRentalFlowGuide(lang);
  const [activeStepId, setActiveStepId] = useState<string>(guide.steps[0]?.id ?? 'sec01');
  const [selectedMarket, setSelectedMarket] = useState<DrivingCountryCode>('japan');

  useEffect(() => {
    if (typeof window === 'undefined' || !guide.steps.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const topEntry = visible.reduce((prev, curr) =>
            curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
          );
          setActiveStepId(topEntry.target.id);
        }
      },
      {
        rootMargin: '-120px 0px -55% 0px',
        threshold: [0, 0.2, 0.5],
      }
    );

    for (const step of guide.steps) {
      const el = document.getElementById(step.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [guide.steps]);

  const activeMarketNote =
    guide.marketNotes.find((item) => item.country === selectedMarket) ?? guide.marketNotes[0];

  return (
    <article className="min-h-screen bg-muted/30 pb-16 text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background py-6 lg:py-8">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-caption text-muted-foreground">
              <li>
                <Link href={`/${lang}/help`} className="transition-colors hover:text-foreground">
                  {guide.breadcrumbHelp}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border-strong">
                /
              </li>
              <li className="font-medium text-foreground">{guide.title}</li>
            </ol>
          </nav>

          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-border bg-muted text-foreground">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-h1 font-semibold text-foreground lg:text-h1-desktop">
                {guide.title}
              </h1>
              <p className="mt-1 max-w-reading text-body text-foreground-secondary">
                {guide.intro}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Single Step Anchor Rail */}
      <div className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-xs">
        <div className={container}>
          <nav
            aria-label={guide.onThisPage}
            className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 py-3 scrollbar-none md:mx-0 md:px-0"
          >
            {guide.steps.map((step, index) => {
              const isActive = activeStepId === step.id;
              return (
                <React.Fragment key={step.id}>
                  <a
                    href={`#${step.id}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={cn(
                      'inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                      isActive
                        ? 'border-primary bg-brand-light font-semibold text-primary'
                        : 'border-border-strong bg-background text-foreground hover:border-foreground hover:bg-muted'
                    )}
                  >
                    <span className="tabular-nums text-caption font-semibold">
                      {step.stepNumber}
                    </span>
                    <span>{step.shortLabel}</span>
                  </a>
                  {index < guide.steps.length - 1 && (
                    <ChevronRight
                      className="hidden h-4 w-4 shrink-0 text-border-strong lg:block"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Visual Steps Stream */}
      <div className={`${container} space-y-8 py-8 lg:space-y-10 lg:py-10`}>
        {guide.steps.map((step, index) => (
          <section
            key={step.id}
            id={step.id}
            className="scroll-mt-24 rounded-card border border-border bg-background p-5 sm:p-8 lg:p-10"
          >
            {/* Primary Editorial Row: Scene Illustration + Step Content */}
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              <div
                className={cn(
                  'relative aspect-4/3 w-full overflow-hidden rounded-card border border-border bg-muted lg:col-span-5',
                  index % 2 === 1 && 'lg:order-last'
                )}
              >
                <Image
                  src={step.illustration.src}
                  alt={step.illustration.alt}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-control bg-muted px-2.5 text-caption font-semibold tabular-nums text-foreground">
                    {guide.stepPrefix} {step.stepNumber}
                  </span>
                  <span className="text-caption font-medium text-muted-foreground">
                    {step.shortLabel}
                  </span>
                </div>

                <h2 className="mt-3 text-h2 font-semibold text-foreground lg:text-h2-desktop">
                  {step.title}
                </h2>

                <p className="mt-2.5 max-w-reading text-body text-foreground-secondary">
                  {step.summary}
                </p>

                <ul className="mt-5 divide-y divide-border border-t border-border">
                  {step.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3 first:pt-4 last:pb-0">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span className="max-w-reading text-body text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                {step.tip && (
                  <div className="mt-5 flex items-start gap-3 rounded-control bg-brand-light px-4 py-3 text-primary">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-body font-semibold">{step.tip.title}</p>
                      <p className="mt-0.5 text-body text-foreground">{step.tip.body}</p>
                    </div>
                  </div>
                )}

                {step.id === 'sec05' && (
                  <div className="mt-5">
                    <Button
                      asChild
                      variant="secondary"
                      className="min-h-11 rounded-control px-4 text-body font-semibold"
                    >
                      <Link href={`/${lang}/help/refueling`}>
                        <Fuel className="h-4 w-4" aria-hidden="true" />
                        <span>{guide.refuelingGuideLinkLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Step 01: Destination-Specific Document & Toll Panel */}
            {step.id === 'sec01' && activeMarketNote && (
              <div className="mt-8 border-t border-border pt-7">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <h3 className="text-h3 font-semibold text-foreground">
                      {guide.marketSelectorTitle}
                    </h3>
                    <p className="mt-1 max-w-reading text-body text-foreground-secondary">
                      {guide.marketSelectorBody}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {guide.marketNotes.map((market) => (
                      <FilterChip
                        key={market.country}
                        selected={selectedMarket === market.country}
                        onClick={() => setSelectedMarket(market.country)}
                        className="min-h-11"
                      >
                        {market.countryName}
                      </FilterChip>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2 md:gap-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <FileCheck2
                        className="h-4 w-4 shrink-0 text-foreground-secondary"
                        aria-hidden="true"
                      />
                      <p className="text-title font-semibold text-foreground">
                        {guide.documentsHeading}
                      </p>
                      <span className="rounded-tag bg-muted px-2 py-0.5 text-caption font-medium text-foreground-secondary">
                        {activeMarketNote.drivingSide}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {activeMarketNote.requiredDocuments.map((doc) => (
                        <li
                          key={doc}
                          className="flex items-start gap-2.5 text-body text-foreground-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground-secondary"
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-border pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-foreground-secondary"
                          aria-hidden="true"
                        />
                        <p className="text-title font-semibold text-foreground">
                          {guide.tollHeading}
                        </p>
                      </div>
                      <p className="mt-2.5 text-body text-foreground-secondary">
                        {activeMarketNote.tollAndFuelNote}
                      </p>
                    </div>

                    <div>
                      <Button
                        asChild
                        variant="secondary"
                        className="min-h-11 rounded-control px-4 text-body font-semibold"
                      >
                        <Link href={`/${lang}/help/driving-guides/${activeMarketNote.country}`}>
                          <span>
                            {activeMarketNote.countryName} · {guide.drivingGuideLinkLabel}
                          </span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 02: 4-Step Horizontal Booking Flow Diagram */}
            {step.id === 'sec02' && guide.bookingFlowNodes.length > 0 && (
              <div className="mt-8 border-t border-border pt-7">
                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                  {guide.bookingFlowNodes.map((node, nodeIndex) => (
                    <li key={node.step} className="relative flex items-stretch">
                      <div className="flex flex-1 flex-col rounded-control border border-border bg-muted/40 p-4">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground text-caption font-semibold tabular-nums text-background">
                            {node.step}
                          </span>
                          <h3 className="text-body font-semibold text-foreground">{node.title}</h3>
                        </div>
                        <p className="mt-2 text-caption text-foreground-secondary">{node.detail}</p>
                      </div>
                      {nodeIndex < guide.bookingFlowNodes.length - 1 && (
                        <ChevronRight
                          className="hidden h-5 w-5 shrink-0 self-center text-muted-foreground lg:-mr-2.5 lg:ml-1.5 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        ))}

        {/* Bottom CTA */}
        <section className="rounded-card border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-reading">
              <h2 className="text-h3 font-semibold text-foreground lg:text-h3-desktop">
                {guide.bottomCtaTitle}
              </h2>
              <p className="mt-1 text-body text-foreground-secondary">{guide.bottomCtaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="min-h-11 rounded-control px-5 text-body font-semibold">
                <Link href={`/${lang}/rent`}>
                  <span>{guide.searchCarsCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="min-h-11 rounded-control px-5 text-body font-semibold"
              >
                <GuestBookingLink href={`/${lang}/manage-booking`}>
                  {guide.manageBookingCta}
                </GuestBookingLink>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
