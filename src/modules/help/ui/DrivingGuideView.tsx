'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Fuel,
  Info,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { Button } from '@/shared/ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { FilterChip } from '@/shared/ui/filter-chip';
import { cn } from '@/shared/ui/utils';
import { getTranslation } from '@/i18n/translation';
import {
  getAllDrivingGuideMarkets,
  getDrivingGuideCopy,
  getDrivingGuideMarket,
} from '../domain/guides/drivingGuides';
import type {
  DrivingCountryCode,
  TrafficSignCategory,
  TrafficSignItem,
} from '../domain/guides/types';
import { CountryFlagIcon, DrivingFactBadge } from './DrivingGuideBadges';
import TrafficSignGraphic from './TrafficSignGraphic';

const container = 'mx-auto w-full max-w-default px-4 md:px-8 lg:px-10';

const SIGN_CATEGORIES: TrafficSignCategory[] = ['regulatory', 'warning', 'instruction'];
const SECTION_IDS = ['facts', 'rules', 'signs'] as const;

export default function DrivingGuideView({
  lang,
  country,
}: {
  lang: RouteLanguage;
  country: DrivingCountryCode;
}) {
  const copy = getDrivingGuideCopy(lang);
  const market = getDrivingGuideMarket(lang, country);
  const allMarkets = useMemo(() => getAllDrivingGuideMarkets(lang), [lang]);

  const [activeSection, setActiveSection] = useState<(typeof SECTION_IDS)[number]>('facts');
  const [ruleFilter, setRuleFilter] = useState<'all' | 'warning'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | TrafficSignCategory>('all');
  const [highViolationOnly, setHighViolationOnly] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [activeSignIndex, setActiveSignIndex] = useState<number | null>(null);
  const [copiedEmergency, setCopiedEmergency] = useState(false);

  const hasRuleIllustrations = useMemo(
    () => market.coreRules.some((rule) => Boolean(rule.illustration)),
    [market.coreRules]
  );

  const warningRulesCount = useMemo(
    () => market.coreRules.filter((rule) => rule.severity === 'warning').length,
    [market.coreRules]
  );

  const visibleRules = useMemo(
    () =>
      ruleFilter === 'warning'
        ? market.coreRules.filter((rule) => rule.severity === 'warning')
        : market.coreRules,
    [market.coreRules, ruleFilter]
  );

  const highViolationSignCount = useMemo(
    () => market.signs.filter((sign) => Boolean(sign.highViolationTip)).length,
    [market.signs]
  );

  const filteredSigns = useMemo(() => {
    const query = filterText.normalize('NFKC').trim().toLocaleLowerCase(lang);
    return market.signs.filter((sign) => {
      if (selectedCategory !== 'all' && sign.category !== selectedCategory) return false;
      if (highViolationOnly && !sign.highViolationTip) return false;
      if (!query) return true;
      const haystack = [
        sign.localText,
        sign.title,
        sign.description,
        sign.highViolationTip ?? '',
        ...sign.keywords,
      ]
        .join(' ')
        .normalize('NFKC')
        .toLocaleLowerCase(lang);
      return haystack.includes(query);
    });
  }, [filterText, highViolationOnly, lang, market.signs, selectedCategory]);

  const groupedSigns = useMemo(() => {
    if (selectedCategory !== 'all' || highViolationOnly || filterText.trim().length > 0) {
      return null;
    }
    return SIGN_CATEGORIES.map((category) => ({
      category,
      label: copy.categoryLabels[category],
      items: filteredSigns.filter((sign) => sign.category === category),
    })).filter((group) => group.items.length > 0);
  }, [copy.categoryLabels, filterText, filteredSigns, highViolationOnly, selectedCategory]);

  const activeSign =
    activeSignIndex !== null && activeSignIndex >= 0 && activeSignIndex < filteredSigns.length
      ? filteredSigns[activeSignIndex]
      : null;

  const openSignModal = useCallback(
    (signId: string) => {
      const idx = filteredSigns.findIndex((item) => item.id === signId);
      if (idx >= 0) setActiveSignIndex(idx);
    },
    [filteredSigns]
  );

  const stepSign = useCallback(
    (delta: -1 | 1) => {
      setActiveSignIndex((prev) => {
        if (prev === null || filteredSigns.length === 0) return prev;
        return (prev + delta + filteredSigns.length) % filteredSigns.length;
      });
    },
    [filteredSigns.length]
  );

  // Keyboard arrow navigation inside sign flashcard modal
  useEffect(() => {
    if (activeSignIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepSign(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepSign(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSignIndex, stepSign]);

  // Scroll-spy for sticky section jump bar
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const topEntry = visible.reduce((prev, curr) =>
            curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
          );
          const id = topEntry.target.id as (typeof SECTION_IDS)[number];
          if (SECTION_IDS.includes(id)) setActiveSection(id);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: [0, 0.2] }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleCopyEmergency = async () => {
    try {
      await navigator.clipboard.writeText(market.quickFacts.emergencyNumbers);
      setCopiedEmergency(true);
      window.setTimeout(() => setCopiedEmergency(false), 2000);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  const renderSignGrid = (signs: TrafficSignItem[]) => (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
      {signs.map((sign) => (
        <li key={sign.id} id={sign.id} className="scroll-mt-28">
          <button
            type="button"
            onClick={() => openSignModal(sign.id)}
            className="group relative flex h-full w-full flex-col items-center rounded-card border border-border bg-background px-3.5 pb-4 pt-5 text-center transition-colors hover:border-border-strong hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
          >
            {sign.highViolationTip && (
              <span
                className="absolute right-2.5 top-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-warning-light text-warning"
                title={sign.highViolationTip}
                aria-hidden="true"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
              </span>
            )}

            <div className="flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <TrafficSignGraphic
                signCode={sign.signCode}
                label={`${sign.title} (${sign.localText})`}
                className="h-24 w-24 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-28 sm:w-28"
              />
            </div>

            <h3 className="mt-3 text-body font-semibold text-foreground">{sign.title}</h3>

            <span className="mt-1 inline-block rounded-tag bg-muted px-2 py-0.5 text-caption font-medium text-foreground-secondary">
              {sign.localText}
            </span>

            <p className="mt-2 line-clamp-2 text-caption text-muted-foreground">
              {sign.description}
            </p>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <article className="min-h-screen bg-muted/30 pb-16 text-foreground">
      {/* Header */}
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
              <li>
                <Link
                  href={`/${lang}/help/driving-guides`}
                  className="transition-colors hover:text-foreground"
                >
                  {copy.breadcrumbHub}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border-strong">
                /
              </li>
              <li className="font-medium text-foreground">{market.countryName}</li>
            </ol>
          </nav>

          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-border bg-muted/60">
              <CountryFlagIcon
                country={country}
                className="h-6 w-9 shrink-0 rounded-tag border border-border/80"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-h1 font-semibold text-foreground lg:text-h1-desktop">
                {market.title}
              </h1>
              <p className="mt-1 max-w-reading text-body text-foreground-secondary">
                {market.intro}
              </p>
            </div>
          </div>

          {/* Destination Switcher with Flags */}
          <nav
            aria-label={copy.marketSwitcherLabel}
            className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none md:mx-0 md:px-0"
          >
            {allMarkets.map((item) => {
              const isCurrent = item.country === country;
              return (
                <Link
                  key={item.country}
                  href={`/${lang}/help/driving-guides/${item.country}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                    isCurrent
                      ? 'border-primary bg-brand-light font-semibold text-primary'
                      : 'border-border-strong bg-background text-foreground hover:border-foreground hover:bg-muted'
                  )}
                >
                  <CountryFlagIcon
                    country={item.country}
                    className="h-4 w-6 shrink-0 rounded-tag border border-border/80"
                  />
                  <span>{item.countryName}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Sticky Section Quick-Jump Bar */}
      <div className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-xs">
        <div className={container}>
          <nav
            aria-label={market.title}
            className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 py-2.5 scrollbar-none md:mx-0 md:px-0"
          >
            <a
              href="#facts"
              className={cn(
                'inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-control px-3.5 py-1.5 text-body font-medium transition-colors',
                activeSection === 'facts'
                  ? 'bg-muted font-semibold text-foreground'
                  : 'text-foreground-secondary hover:bg-muted/60 hover:text-foreground'
              )}
            >
              {copy.quickFactsTitle}
            </a>
            <a
              href="#rules"
              className={cn(
                'inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control px-3.5 py-1.5 text-body font-medium transition-colors',
                activeSection === 'rules'
                  ? 'bg-muted font-semibold text-foreground'
                  : 'text-foreground-secondary hover:bg-muted/60 hover:text-foreground'
              )}
            >
              <span>{copy.coreRulesTitle}</span>
              <span className="text-caption tabular-nums text-muted-foreground">
                ({market.coreRules.length})
              </span>
            </a>
            <a
              href="#signs"
              className={cn(
                'inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control px-3.5 py-1.5 text-body font-medium transition-colors',
                activeSection === 'signs'
                  ? 'bg-muted font-semibold text-foreground'
                  : 'text-foreground-secondary hover:bg-muted/60 hover:text-foreground'
              )}
            >
              <span>{copy.signsSectionTitle}</span>
              <span className="text-caption tabular-nums text-muted-foreground">
                ({market.signs.length})
              </span>
            </a>
            {country === 'japan' && (
              <Link
                href={`/${lang}/help/refueling`}
                className="ml-auto inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control px-3.5 py-1.5 text-body font-semibold text-primary hover:bg-brand-light"
              >
                <Fuel className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{getTranslation('help_center_refueling_title', lang)}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </div>

      <div className={`${container} space-y-10 py-8 lg:space-y-12 lg:py-10`}>
        {/* Essential Driving Facts Cards with Visual Icons & Concrete Speed Limits */}
        <section id="facts" aria-labelledby="driving-facts-title" className="scroll-mt-24">
          <h2
            id="driving-facts-title"
            className="mb-4 text-h2 font-semibold text-foreground lg:text-h2-desktop"
          >
            {copy.quickFactsTitle}
          </h2>
          <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            <div className="flex items-start gap-3.5 rounded-card border border-border bg-background p-4 sm:p-5">
              <DrivingFactBadge kind="drivingSide" country={country} />
              <div className="min-w-0">
                <dt className="text-caption font-medium text-muted-foreground">
                  {copy.drivingSideLabel}
                </dt>
                <dd className="mt-1 text-title font-semibold text-foreground">
                  {market.quickFacts.drivingSide}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-card border border-border bg-background p-4 sm:p-5">
              <DrivingFactBadge kind="speedLimit" country={country} />
              <div className="min-w-0">
                <dt className="text-caption font-medium text-muted-foreground">
                  {copy.speedUnitLabel}
                </dt>
                <dd className="mt-1 text-title font-semibold tabular-nums text-foreground">
                  {market.quickFacts.speedUnit}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-card border border-border bg-background p-4 sm:p-5">
              <DrivingFactBadge kind="tollSystem" country={country} />
              <div className="min-w-0">
                <dt className="text-caption font-medium text-muted-foreground">
                  {copy.tollSystemLabel}
                </dt>
                <dd className="mt-1 text-title font-semibold text-foreground">
                  {market.quickFacts.tollSystem}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-card border border-border bg-background p-4 sm:p-5">
              <DrivingFactBadge kind="emergency" country={country} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-caption font-medium text-muted-foreground">
                    {copy.emergencyLabel}
                  </dt>
                  <button
                    type="button"
                    onClick={handleCopyEmergency}
                    className="inline-flex items-center gap-1 rounded-tag px-1.5 py-0.5 text-caption font-medium text-primary transition-colors hover:bg-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    {copiedEmergency ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                        <span className="text-success">{copy.copiedEmergencyLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.copyEmergencyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
                <dd className="mt-1 text-title font-semibold tabular-nums text-foreground">
                  {market.quickFacts.emergencyNumbers}
                </dd>
              </div>
            </div>
          </dl>
        </section>

        {/* Key Road Rules: Compact 2-Column Visual Grid with Severity Filter */}
        <section id="rules" aria-labelledby="core-rules-title" className="scroll-mt-24">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2
              id="core-rules-title"
              className="text-h2 font-semibold text-foreground lg:text-h2-desktop"
            >
              {copy.coreRulesTitle}
            </h2>

            {warningRulesCount > 0 && warningRulesCount < market.coreRules.length && (
              <div className="flex flex-wrap items-center gap-2">
                <FilterChip
                  selected={ruleFilter === 'all'}
                  onClick={() => setRuleFilter('all')}
                  className="min-h-10"
                >
                  {copy.allRulesLabel} ({market.coreRules.length})
                </FilterChip>
                <FilterChip
                  selected={ruleFilter === 'warning'}
                  onClick={() => setRuleFilter('warning')}
                  className="min-h-10"
                >
                  <AlertTriangle className="mr-1.5 h-3.5 w-3.5 text-warning" aria-hidden="true" />
                  {copy.highViolationFilterLabel} ({warningRulesCount})
                </FilterChip>
              </div>
            )}
          </div>

          <ol
            className={cn(
              'grid grid-cols-1 gap-4 md:grid-cols-2',
              hasRuleIllustrations ? 'lg:gap-6' : 'lg:gap-5'
            )}
          >
            {visibleRules.map((rule, index) => {
              const ruleNumber = String(index + 1).padStart(2, '0');
              return (
                <li
                  key={rule.id}
                  className="flex flex-col overflow-hidden rounded-card border border-border bg-background"
                >
                  {rule.illustration && (
                    <div className="relative aspect-4/3 w-full overflow-hidden border-b border-border bg-muted">
                      <Image
                        src={rule.illustration.src}
                        alt={rule.illustration.alt}
                        fill
                        sizes="(min-width: 1024px) 560px, (min-width: 768px) 48vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control text-caption font-semibold tabular-nums',
                          rule.severity === 'warning'
                            ? 'bg-warning-light text-warning'
                            : 'bg-brand-light text-primary'
                        )}
                      >
                        {ruleNumber}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-title font-semibold text-foreground">{rule.title}</h3>
                          {rule.severity === 'warning' ? (
                            <AlertTriangle
                              className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                              aria-hidden="true"
                            />
                          ) : (
                            <Info
                              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="mt-2 text-body text-foreground-secondary">{rule.summary}</p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Common Traffic Signs Visual Gallery */}
        <section id="signs" aria-labelledby="traffic-signs-title" className="scroll-mt-24">
          <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="traffic-signs-title"
                className="text-h2 font-semibold text-foreground lg:text-h2-desktop"
              >
                {copy.signsSectionTitle}
              </h2>
              <p className="mt-1 max-w-reading text-body text-foreground-secondary">
                {copy.signsSectionIntro}
              </p>
            </div>

            {/* Filter Input */}
            <div className="flex min-h-11 w-full items-center gap-2 rounded-control border border-border-strong bg-background px-3 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring lg:w-72">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={filterText}
                onChange={(event) => {
                  setFilterText(event.target.value);
                  setActiveSignIndex(null);
                }}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="min-h-10 min-w-0 flex-1 bg-transparent text-body text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:appearance-none"
              />
              {filterText && (
                <button
                  type="button"
                  onClick={() => setFilterText('')}
                  aria-label={copy.emptySignsReset}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-control text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Category + High-Violation Filter Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <FilterChip
              selected={selectedCategory === 'all' && !highViolationOnly}
              onClick={() => {
                setSelectedCategory('all');
                setHighViolationOnly(false);
                setActiveSignIndex(null);
              }}
              className="min-h-11"
            >
              {copy.categoryAll}
            </FilterChip>
            {SIGN_CATEGORIES.map((cat) => (
              <FilterChip
                key={cat}
                selected={selectedCategory === cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveSignIndex(null);
                }}
                className="min-h-11"
              >
                {copy.categoryLabels[cat]}
              </FilterChip>
            ))}
            {highViolationSignCount > 0 && (
              <FilterChip
                selected={highViolationOnly}
                onClick={() => {
                  setHighViolationOnly((prev) => !prev);
                  setActiveSignIndex(null);
                }}
                className="min-h-11"
              >
                <AlertTriangle className="mr-1.5 h-3.5 w-3.5 text-warning" aria-hidden="true" />
                {copy.highViolationFilterLabel} ({highViolationSignCount})
              </FilterChip>
            )}
          </div>

          {filteredSigns.length > 0 ? (
            groupedSigns ? (
              <div className="mt-6 space-y-8">
                {groupedSigns.map((group) => (
                  <div key={group.category}>
                    <div className="mb-3 flex items-baseline gap-2 border-b border-border pb-2">
                      <h3 className="text-h3 font-semibold text-foreground">{group.label}</h3>
                      <span className="text-caption font-medium tabular-nums text-muted-foreground">
                        ({group.items.length})
                      </span>
                    </div>
                    {renderSignGrid(group.items)}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6">{renderSignGrid(filteredSigns)}</div>
            )
          ) : (
            <div className="mt-6 rounded-card border border-border bg-background px-6 py-12 text-center">
              <Search
                className="mx-auto mb-3 h-10 w-10 text-muted-foreground"
                aria-hidden="true"
              />
              <h3 className="text-h3 font-semibold text-foreground">{copy.emptySignsTitle}</h3>
              <Button
                type="button"
                variant="secondary"
                className="mt-4 min-h-11"
                onClick={() => {
                  setSelectedCategory('all');
                  setHighViolationOnly(false);
                  setFilterText('');
                }}
              >
                {copy.emptySignsReset}
              </Button>
            </div>
          )}
        </section>

        {/* Cross-Link to Rental Flow Guide */}
        <section className="rounded-card border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck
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
            <div className="flex flex-wrap gap-3">
              <Button asChild className="min-h-11 rounded-control px-5 text-body font-semibold">
                <Link href={`/${lang}/rent`}>
                  <span>{copy.findCarCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="min-h-11 rounded-control px-5 text-body font-semibold"
              >
                <Link href={`/${lang}/help/rental-flow`}>{copy.flowCrossLinkCta}</Link>
              </Button>
              {country === 'japan' && (
                <Button
                  asChild
                  variant="secondary"
                  className="min-h-11 rounded-control px-5 text-body font-semibold"
                >
                  <Link href={`/${lang}/help/refueling`}>
                    {getTranslation('help_center_refueling_title', lang)}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Flashcard Traffic Sign Detail Dialog (PC centered modal / H5 bottom sheet) */}
      <Dialog
        open={Boolean(activeSign)}
        onOpenChange={(open) => !open && setActiveSignIndex(null)}
      >
        <DialogContent variant="sheet">
          {activeSign && activeSignIndex !== null && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 pr-8">
                  <DialogTitle>{activeSign.title}</DialogTitle>
                  <span className="rounded-tag bg-muted px-2 py-0.5 text-caption font-medium text-foreground-secondary">
                    {activeSign.localText}
                  </span>
                </div>
                <DialogDescription>{copy.categoryLabels[activeSign.category]}</DialogDescription>
              </DialogHeader>
              <DialogBody className="space-y-4 pb-5">
                <div className="flex items-center justify-center rounded-card bg-muted/60 py-6">
                  <TrafficSignGraphic
                    signCode={activeSign.signCode}
                    label={`${activeSign.title} (${activeSign.localText})`}
                    className="h-36 w-36 shrink-0 sm:h-40 sm:w-40"
                  />
                </div>
                <p className="text-body text-foreground">{activeSign.description}</p>
                {activeSign.highViolationTip && (
                  <div className="flex items-start gap-2.5 rounded-control bg-warning-light px-4 py-3 text-warning">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p className="text-body font-medium">{activeSign.highViolationTip}</p>
                  </div>
                )}
              </DialogBody>
              {filteredSigns.length > 1 && (
                <DialogFooter className="justify-between">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => stepSign(-1)}
                    className="min-h-10 gap-1"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.prevSignLabel}</span>
                  </Button>
                  <span className="text-caption font-medium tabular-nums text-muted-foreground">
                    {activeSignIndex + 1} / {filteredSigns.length}
                  </span>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => stepSign(1)}
                    className="min-h-10 gap-1"
                  >
                    <span>{copy.nextSignLabel}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </DialogFooter>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
}
