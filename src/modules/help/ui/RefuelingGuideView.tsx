'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronRight, Fuel } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { Button } from '@/shared/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { cn } from '@/shared/ui/utils';
import {
  getRefuelingGuide,
  type FuelTypeLegendItem,
  type RefuelingStepItem,
} from '../domain/guides/refuelingGuide';
import FuelGuideGraphic from './FuelGuideGraphic';

const container = 'mx-auto w-full max-w-default px-4 md:px-8 lg:px-10';

const NOZZLE_HEX: Record<string, string> = {
  red: '#D92D20',
  yellow: '#F7C927',
  green: '#16A34A',
};

const PHRASE_HEX: Record<'regular' | 'high' | 'diesel', string> = {
  regular: '#D92D20',
  high: '#F7C927',
  diesel: '#16A34A',
};

function ColorSwatch({ hex }: { hex: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <circle cx="7" cy="7" r="6" fill={hex} stroke="#2B2B2B" strokeWidth="1.2" />
    </svg>
  );
}

function StepList({
  steps,
  lang,
}: {
  steps: RefuelingStepItem[];
  lang: RouteLanguage;
}) {
  return (
    <ol className="space-y-6">
      {steps.map((step, index) => (
        <li
          key={step.id}
          id={step.id}
          className="scroll-mt-24 rounded-card border border-border bg-background p-5 sm:p-6 lg:p-8"
        >
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              className={cn(
                'overflow-hidden rounded-card border border-border bg-muted lg:col-span-6',
                index % 2 === 1 && 'lg:order-last'
              )}
            >
              {step.photoSrc ? (
                <div className="relative aspect-4/3">
                  <Image
                    src={step.photoSrc}
                    alt={step.diagramAlt}
                    fill
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <FuelGuideGraphic
                  diagram={step.diagram}
                  lang={lang}
                  label={step.diagramAlt}
                  className="block h-auto w-full"
                />
              )}
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-control bg-muted text-caption font-semibold tabular-nums text-foreground-secondary">
                  {step.stepNumber}
                </span>
                <h3 className="text-h3 font-semibold text-foreground lg:text-h3-desktop">
                  {step.title}
                </h3>
              </div>

              <p className="mt-3 max-w-reading text-body text-foreground-secondary">
                {step.summary}
              </p>

              {step.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-border pt-4">
                  {step.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-body text-foreground-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {step.phraseCards && step.phraseCards.length > 0 && (
                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {step.phraseCards.map((card) => (
                    <div
                      key={card.jp}
                      className="rounded-control border border-border bg-muted/40 p-3"
                    >
                      <div className="flex items-center gap-2">
                        <ColorSwatch hex={PHRASE_HEX[card.tone]} />
                        <span className="text-body font-bold text-foreground">{card.jp}</span>
                      </div>
                      <p className="mt-1 text-caption font-medium text-muted-foreground">
                        {card.romaji}
                      </p>
                      <p className="mt-0.5 text-caption text-foreground-secondary">
                        {card.meaning}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function FuelTypeCard({ item }: { item: FuelTypeLegendItem }) {
  return (
    <div className="rounded-card border border-border bg-background p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <ColorSwatch hex={NOZZLE_HEX[item.nozzleColor] ?? '#2B2B2B'} />
        <span className="text-title font-bold text-foreground">{item.jpLabel}</span>
      </div>
      <p className="mt-1 text-body font-semibold text-foreground">{item.name}</p>
      <p className="mt-1 text-caption text-foreground-secondary">{item.note}</p>
    </div>
  );
}

export default function RefuelingGuideView({ lang }: { lang: RouteLanguage }) {
  const guide = getRefuelingGuide(lang);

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
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="font-medium text-foreground">{guide.title}</li>
            </ol>
          </nav>

          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-border bg-muted text-foreground">
              <Fuel className="h-5 w-5" aria-hidden="true" />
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

          <p className="mt-4 max-w-reading text-caption text-muted-foreground">
            {guide.disclaimerNote}
          </p>
        </div>
      </header>

      <div className={`${container} space-y-10 py-8 lg:space-y-12 lg:py-10`}>
        {/* 1. Fuel Type Quick Reference */}
        <section aria-labelledby="fuel-types-title">
          <h2
            id="fuel-types-title"
            className="text-h2 font-semibold text-foreground lg:text-h2-desktop"
          >
            {guide.legendTitle}
          </h2>
          <p className="mt-1 max-w-reading text-body text-foreground-secondary">
            {guide.legendIntro}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {guide.fuelTypes.map((item) => (
              <FuelTypeCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* 2. Mode Tabs: Self-service vs Full-service */}
        <section aria-labelledby="refueling-modes-title">
          <Tabs defaultValue="self-service" className="w-full">
            <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <TabsList
                id="refueling-modes-title"
                className="inline-flex w-full flex-wrap gap-2 sm:w-auto"
              >
                <TabsTrigger
                  value="self-service"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-border-strong bg-background px-5 py-2 text-body font-medium text-foreground transition-colors hover:border-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=active]:border-primary data-[state=active]:bg-brand-light data-[state=active]:font-semibold data-[state=active]:text-primary sm:flex-initial"
                >
                  {guide.tabs.selfService}
                </TabsTrigger>
                <TabsTrigger
                  value="full-service"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-border-strong bg-background px-5 py-2 text-body font-medium text-foreground transition-colors hover:border-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=active]:border-primary data-[state=active]:bg-brand-light data-[state=active]:font-semibold data-[state=active]:text-primary sm:flex-initial"
                >
                  {guide.tabs.fullService}
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="self-service" className="mt-6 space-y-6 focus-visible:outline-none">
              <p className="max-w-reading text-body text-foreground-secondary">
                {guide.selfServiceIntro}
              </p>
              <StepList steps={guide.selfServiceSteps} lang={lang} />
            </TabsContent>

            <TabsContent value="full-service" className="mt-6 space-y-6 focus-visible:outline-none">
              <p className="max-w-reading text-body text-foreground-secondary">
                {guide.fullServiceIntro}
              </p>
              <StepList steps={guide.fullServiceSteps} lang={lang} />
            </TabsContent>
          </Tabs>
        </section>

        {/* 3. Wrong Fuel Emergency */}
        <section
          aria-labelledby="wrong-fuel-title"
          className="rounded-card border border-border bg-background p-5 sm:p-6 lg:p-8"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <h2
                  id="wrong-fuel-title"
                  className="text-h2 font-semibold text-foreground lg:text-h2-desktop"
                >
                  {guide.wrongFuelTitle}
                </h2>
              </div>
              <p className="mt-3 max-w-reading text-body text-foreground-secondary">
                {guide.wrongFuelBody}
              </p>
              <ol className="mt-4 space-y-2 border-t border-border pt-4">
                {guide.wrongFuelSteps.map((stepText, idx) => (
                  <li
                    key={stepText}
                    className="flex items-start gap-2.5 text-body text-foreground-secondary"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-semibold tabular-nums text-foreground">
                      {idx + 1}
                    </span>
                    <span className="min-w-0">{stepText}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  asChild
                  variant="secondary"
                  className="min-h-11 rounded-control px-4 text-body font-semibold"
                >
                  <Link href={`/${lang}/help/faq/fuel-mileage-and-travel`}>
                    <span>{guide.faqLinkLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  className="min-h-11 rounded-control px-4 text-body font-semibold"
                >
                  <Link href={`/${lang}/help/driving-guides/japan`}>
                    <span>{guide.drivingGuideLinkLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-card border border-border bg-muted lg:col-span-6">
              <div className="relative aspect-4/3">
                <Image
                  src={guide.wrongFuelPhotoSrc}
                  alt={guide.wrongFuelAlt}
                  fill
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
