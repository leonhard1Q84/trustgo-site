'use client';

import React, { useCallback, useMemo, useState } from 'react';
import {
  FilterX,
  RotateCcw,
  ShieldAlert,
  Star,
  Tag,
  X,
} from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import { FilterChip } from '@/shared/ui/filter-chip';
import { FleetVehicle } from '@/modules/rental-search/domain/fleet-data';
import {
  CATEGORY_OPTIONS, EMPTY_FILTERS, FEATURE_GROUPS, countActiveFilters, isFilterSelected, matchesCategoryOption, toggleFilter, withOnly,
  type CategoryOption, type FilterOption, type ResultFilters,
} from '@/modules/rental-search/domain/result-filters';
import { useSearchExpiry, SearchRefreshSkeleton } from '@/modules/rental-search/ui/SearchExpiryDialog';
import type { StoreOffer } from '@/modules/rental-search/domain/store-offers';
import {
  aggregateVehicleGroups, filterVehicleGroups, type VehicleGroup,
} from '@/modules/rental-search/application/vehicle-group-aggregator';
import { TravelVehicleIllustration } from '@/shared/ui/illustrations/TravelVehicleIllustration';
import { SkylineHorizon } from '@/shared/ui/illustrations/SkylineHorizon';
import { VehicleGroupCard } from './vehicle-group-card';
import { useSearchNavigation } from './SearchNavigationProvider';
import { ResultFiltersDialog } from './result-filters-dialog';
import { ResultFilterPanel } from './result-filter-panel';
import { CategoryChipsRow } from './category-tiles';
import { FILTER_LABEL_KEYS } from './result-filter-labels';
import { ApplyDiscountDialog } from '@/modules/coupon/ui/apply-discount-dialog';
import type { CouponDistribution, MemberRateHint } from '@/modules/coupon/domain/types';
import { useAuth, useAuthModal } from '@/modules/customer-account/public-api';
import type { Language } from '@/i18n/locales';

type SortKey = 'recommended' | 'price_low' | 'size';

/** High-frequency filters kept outside the Filters dialog (Design Guidelines §9). */
const QUICK_FILTERS: FilterOption[] = [
  { facet: 'features', value: 'free_cancellation' },
  { facet: 'features', value: 'unlimited_mileage' },
  { facet: 'features', value: 'deposit_free' },
  { facet: 'transmission', value: 'Automatic' },
];

const SORTERS: Record<SortKey, (a: VehicleGroup, b: VehicleGroup) => number> = {
  recommended: () => 0,
  price_low: (a, b) => a.fromTotal - b.fromTotal,
  size: (a, b) => b.vehicle.seats - a.vehicle.seats || b.vehicle.bags - a.vehicle.bags,
};

/** Public-safe coupon context resolved server-side for this trip. */
export interface SearchCouponContext {
  couponId: string;
  names: Record<Language, string>;
  benefitLabels: Record<Language, string>;
  distribution: CouponDistribution;
  promotionCode: string;
  summary: Record<Language, string>;
  terms: Record<Language, string[]>;
  chips: { layer: 'coupon'; label: string }[];
  signedIn?: boolean;
}

interface RentalResultsViewProps {
  offers: StoreOffer[];
  vehicles: FleetVehicle[];
  lang: RouteLanguage;
  pickupLocation: string;
  licenseCountry: string;
  rentalDays: number;
  searchParams: Record<string, string | string[] | undefined>;
  docNotice?: { isWarning: boolean; text: string } | null;
  onEditSearch?: () => void;
  resultsCheckedAt?: string;
  resultsExpiresAt?: string;
  couponContext?: SearchCouponContext;
  couponMismatch?: boolean;
  couponMismatchInfo?: { names: Record<Language, string>; summary: Record<Language, string> };
  memberRateHint?: MemberRateHint | null;
}

export function RentalResultsView({
  vehicles, offers, lang, pickupLocation, licenseCountry, rentalDays, searchParams, docNotice,
  resultsCheckedAt, resultsExpiresAt, couponContext, couponMismatch, couponMismatchInfo, memberRateHint,
}: RentalResultsViewProps) {
  const t = (k: string) => getTranslation(k, lang);
  const { isAuthenticated } = useAuth();
  const { openAuthModal } = useAuthModal();
  const [filters, setFilters] = useState<ResultFilters>(EMPTY_FILTERS);
  const [sortBy, setSortBy] = useState<SortKey>('recommended');
  const [noticeOpen, setNoticeOpen] = useState(true);
  const { refresh, search } = useSearchNavigation();

  // A leftover ?promo= would re-win over the session discount the dialog just set.
  const onCouponApplied = useCallback(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has('promo')) {
      url.searchParams.delete('promo');
      search(url.pathname + url.search);
    } else {
      refresh();
    }
  }, [refresh, search]);

  const { searchExpiryDialog, isSearchRefreshing } = useSearchExpiry({
    isActive: offers.length > 0,
    resetKey: `${pickupLocation}-${licenseCountry}-${rentalDays}`,
    onRefresh: refresh,
    checkedAt: resultsCheckedAt,
    expiresAt: resultsExpiresAt,
    lang,
  });

  const allGroups = useMemo(
    () => aggregateVehicleGroups(vehicles, offers, rentalDays),
    [vehicles, offers, rentalDays]
  );

  const countFor = useCallback(
    (candidate: ResultFilters) => filterVehicleGroups(vehicles, offers, rentalDays, candidate).length,
    [vehicles, offers, rentalDays]
  );

  const availableFeatures = useMemo(
    () => new Set<string>(FEATURE_GROUPS.flatMap((g) => g.options).filter((f) => countFor({ ...EMPTY_FILTERS, features: [f] }) > 0)),
    [countFor]
  );

  /** Category is picked in the tiles row, so sidebar / sheet actions only touch the other facets. */
  const sheetFacetsCount = countActiveFilters({ ...filters, category: [] });
  const clearSheetFacets = (f: ResultFilters): ResultFilters => ({ ...EMPTY_FILTERS, category: f.category });

  const categoryStats = useMemo(() => {
    const base = filterVehicleGroups(vehicles, offers, rentalDays, { ...filters, category: [] });
    return CATEGORY_OPTIONS.map((option) => {
      const inCategory = base.filter((group) => matchesCategoryOption(group.vehicle, option));
      return { option, count: inCategory.length };
    });
  }, [vehicles, offers, rentalDays, filters]);

  const visible = useMemo(
    () => filterVehicleGroups(vehicles, offers, rentalDays, filters).sort(SORTERS[sortBy]),
    [vehicles, offers, rentalDays, filters, sortBy]
  );

  const quickFilters = QUICK_FILTERS.filter((option) => option.facet !== 'features' || availableFeatures.has(option.value));

  const detailQuery = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
      if (typeof value === 'string') params.set(key, value);
    });
    params.delete('promo');
    params.set('days', String(rentalDays));
    params.set('licenseCountry', licenseCountry);
    params.set('pickup', pickupLocation);
    return params.toString();
  }, [searchParams, rentalDays, licenseCountry, pickupLocation]);

  if (isSearchRefreshing) {
    return (
      <div className="py-6">
        <SearchRefreshSkeleton variant="results" label={t('search_refresh_results')} />
      </div>
    );
  }

  return (
    <>
      {searchExpiryDialog}
      <h1 className="sr-only">{t('rent_page_title')}</h1>

      {/* 1. 全程无可用车辆（Genuine 0-inventory state for trip criteria） */}
      {allGroups.length === 0 ? (
        <div className="relative flex-1 flex flex-col justify-between w-full">
          {/* Single, dismissible document requirement notice */}
          {docNotice && noticeOpen && (
            <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-4">
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-control px-4 py-3 text-sm ${
                  docNotice.isWarning ? 'bg-warning-light text-warning' : 'bg-brand-light text-primary-hover'
                }`}
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p className="flex-1 leading-relaxed">{docNotice.text}</p>
                <button
                  type="button"
                  onClick={() => setNoticeOpen(false)}
                  aria-label={t('common_close')}
                  className="-m-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-background/60 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* 核心主视觉：无边框、无多余卡片，留白居中，与 404 页面设计语言统一 */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-16">
            <div className="w-full max-w-lg mx-auto text-center space-y-6 sm:space-y-7">
              <div className="w-full px-2">
                <TravelVehicleIllustration variant="empty-search" className="w-full max-w-sm sm:max-w-md mx-auto" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {t('results_empty_title')}
              </h2>
            </div>
          </div>

          {/* 底部通栏手绘都市天际线地平线 (与 404 同款自然底衬) */}
          <div className="relative w-full z-0 pointer-events-none mt-auto">
            <SkylineHorizon className="w-full h-24 sm:h-36 -mb-1" opacity={0.28} />
          </div>
        </div>
      ) : (
        /* 2. 有可用库存车辆 */
        <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8 flex-1">
          {/* Single, dismissible document requirement notice */}
          {docNotice && noticeOpen && (
            <div
              role="status"
              className={`mb-4 flex items-start gap-2.5 rounded-control px-4 py-3 text-sm ${
                docNotice.isWarning ? 'bg-warning-light text-warning' : 'bg-brand-light text-primary-hover'
              }`}
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="flex-1 leading-relaxed">{docNotice.text}</p>
              <button
                type="button"
                onClick={() => setNoticeOpen(false)}
                aria-label={t('common_close')}
                className="-m-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-background/60 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-8">
            {/* PC: always-visible checkbox filters; H5 / Tablet use the sheet below */}
            <aside
              aria-label={t('rs_filters')}
              className="hidden lg:sticky lg:top-40 lg:block lg:max-h-[calc(100dvh-11rem)] lg:overflow-y-auto lg:rounded-card lg:border lg:border-border lg:px-4"
            >
              <div className="flex items-center justify-between border-b border-border py-3">
                <h2 className="text-base font-semibold text-foreground">{t('rs_filters')}</h2>
                {sheetFacetsCount > 0 && (
                  <Button variant="text" size="sm" className="h-8 px-1 text-sm" onClick={() => setFilters((f) => clearSheetFacets(f))}>
                    {t('rs_filter_clear_all')}
                  </Button>
                )}
              </div>
              <ResultFilterPanel
                filters={filters}
                onChange={setFilters}
                countFor={countFor}
                availableFeatures={availableFeatures}
                t={t}
                idPrefix="filter-side"
              />
            </aside>

            <div className="min-w-0">
              {/* Filters & sort */}
              <div className="flex items-center gap-2 overflow-x-auto -mx-4 px-4 py-0.5 sm:-mx-6 sm:px-6 lg:hidden scrollbar-none">
                <ResultFiltersDialog
                  filters={filters}
                  onApply={setFilters}
                  countFor={countFor}
                  availableFeatures={availableFeatures}
                  t={t}
                />
                {quickFilters.map((option) => {
                  const selected = isFilterSelected(filters, option);
                  return (
                    <FilterChip
                      key={option.value}
                      selected={selected}
                      disabled={!selected && countFor(withOnly(filters, option)) === 0}
                      onClick={() => setFilters((f) => toggleFilter(f, option))}
                    >
                      {t(FILTER_LABEL_KEYS[option.value])}
                    </FilterChip>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-col gap-3 lg:mt-0 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <CategoryChipsRow
                    stats={categoryStats}
                    selected={filters.category.length === 1 ? (filters.category[0] as CategoryOption) : null}
                    onSelect={(option) => setFilters((f) => ({ ...f, category: option ? [option] : [] }))}
                    t={t}
                  />
                </div>
                <div className="flex shrink-0 items-center justify-between gap-3 lg:justify-end">
                  <p className="text-sm text-foreground-secondary lg:hidden">
                    {t('results_count').replace('{count}', String(visible.length))}
                  </p>
                  <label className="flex shrink-0 items-center gap-2 text-sm text-foreground-secondary">
                    <span>{t('results_sort_label')}</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortKey)}
                      className="h-9 rounded-full border border-border-strong bg-background px-3 text-sm font-medium text-foreground focus:border-foreground focus:outline-none cursor-pointer"
                    >
                      <option value="recommended">{t('results_sort_recommended')}</option>
                      <option value="price_low">{t('results_sort_price')}</option>
                      <option value="size">{t('results_sort_size')}</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 lg:mt-3">
                <p className="hidden text-body text-foreground-secondary lg:block">
                  {t('results_count').replace('{count}', String(visible.length))}
                </p>
                {!couponContext && (
                  <ApplyDiscountDialog
                    lang={lang}
                    trip={{
                      rentalDays,
                      pickupDate: typeof searchParams.pickupDate === 'string' ? searchParams.pickupDate : undefined,
                      pickupTime: typeof searchParams.pickupDate === 'string' ? searchParams.pickupDate.split('T')[1] : undefined,
                      storeCode: typeof searchParams.pickupStoreCode === 'string' ? searchParams.pickupStoreCode : offers[0]?.storeCode,
                    }}
                    onApplied={onCouponApplied}
                    trigger={
                      <button
                        type="button"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-control px-2 text-body font-semibold text-primary hover:bg-brand-light hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:ml-auto cursor-pointer"
                      >
                        <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t('coupon_enter_code_cta')}</span>
                      </button>
                    }
                  />
                )}
              </div>

              {couponMismatch && (
                <p role="status" className="py-2 text-body text-foreground-secondary">
                  {couponMismatchInfo
                    ? t('coupon_not_applicable_detail')
                      .replace('{name}', couponMismatchInfo.names[routeToLanguage(lang)] ?? couponMismatchInfo.names.EN)
                      .replace('{summary}', couponMismatchInfo.summary[routeToLanguage(lang)] ?? couponMismatchInfo.summary.EN)
                    : t('coupon_not_applicable')}
                </p>
              )}

              {couponContext ? (() => {
                const language = routeToLanguage(lang);
                const isMember = couponContext.distribution === 'deal';
                const offerName = couponContext.names[language] ?? couponContext.names.EN;
                const offerBenefit = couponContext.benefitLabels[language] ?? couponContext.benefitLabels.EN;
                const offerSummary = couponContext.summary[language] ?? couponContext.summary.EN;
                const offerTerms = couponContext.terms[language] ?? couponContext.terms.EN;
                const trip = {
                  rentalDays,
                  pickupDate: typeof searchParams.pickupDate === 'string' ? searchParams.pickupDate : undefined,
                  pickupTime: typeof searchParams.pickupDate === 'string' ? searchParams.pickupDate.split('T')[1] : undefined,
                  storeCode: typeof searchParams.pickupStoreCode === 'string' ? searchParams.pickupStoreCode : offers[0]?.storeCode,
                };
                return (
                  <div
                    role="status"
                    className={
                      isMember
                        ? 'mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-card border border-primary/25 bg-brand-light px-4 py-3'
                        : 'mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-card bg-warm px-4 py-3 text-white'
                    }
                  >
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1">
                      {isMember ? (
                        <>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-deep px-2.5 py-0.5 text-caption font-semibold text-white">
                            <Star className="h-3 w-3 shrink-0 fill-current text-warm" aria-hidden="true" />
                            <span>{offerName}</span>
                          </span>
                          <span className="text-body font-bold text-foreground">{offerBenefit}</span>
                        </>
                      ) : (
                        <>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-tag bg-background px-2 py-0.5 text-caption font-bold text-warm-strong">
                            <Tag className="h-3 w-3 shrink-0 text-warm" aria-hidden="true" />
                            <span>{t('coupon_applied_banner')}</span>
                          </span>
                          <span className="text-title font-bold text-white">{offerName}</span>
                        </>
                      )}
                    </div>
                    <ApplyDiscountDialog
                      lang={lang}
                      trip={trip}
                      appliedOffer={{
                        couponId: couponContext.couponId,
                        name: offerName,
                        benefitLabel: offerBenefit,
                        distribution: couponContext.distribution,
                        summary: offerSummary,
                        terms: offerTerms,
                      }}
                      onApplied={onCouponApplied}
                      trigger={
                        <button
                          type="button"
                          className={
                            isMember
                              ? 'inline-flex min-h-8 shrink-0 items-center justify-center rounded-full bg-background px-4 py-1.5 text-caption font-semibold text-primary shadow-raised transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] cursor-pointer'
                              : 'inline-flex min-h-8 shrink-0 items-center justify-center rounded-full bg-background px-4 py-1.5 text-caption font-semibold text-warm-strong shadow-raised transition-colors hover:bg-warm-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] cursor-pointer'
                          }
                        >
                          {isMember ? t('coupon_enter_code_cta') : t('coupon_switch')}
                        </button>
                      }
                    />
                  </div>
                );
              })() : !isAuthenticated && memberRateHint ? (
                <div
                  role="status"
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-card bg-brand-deep px-4 py-3 text-white"
                >
                  <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-body font-bold">
                      <Star className="h-4 w-4 shrink-0 fill-current text-warm" aria-hidden="true" />
                      <span>
                        {t('coupon_member_badge')}
                        {memberRateHint.discountLabel ? ` · ${memberRateHint.discountLabel}` : ''}
                      </span>
                    </span>
                    <span className="text-body text-white/85">{t('coupon_member_banner_pitch')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openAuthModal({ onSuccess: () => refresh() })}
                    className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full bg-background px-4 py-1.5 text-body font-semibold text-foreground shadow-raised transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] cursor-pointer"
                  >
                    {t('coupon_member_sign_in')}
                  </button>
                </div>
              ) : null}

              {/* 3. 筛选无匹配分支（Filtered to 0） */}
              {visible.length === 0 ? (
                <section
                  aria-label={t('results_filter_empty_title')}
                  className="mx-auto my-8 max-w-lg rounded-card border border-border/80 bg-background px-6 py-8 text-center"
                >
                  <FilterX className="mx-auto h-10 w-10 text-foreground-secondary" aria-hidden="true" />
                  <h2 className="mt-4 text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    {t('results_filter_empty_title')}
                  </h2>
                  <p className="mt-2 text-sm text-foreground-secondary leading-relaxed">
                    {t('results_filter_empty_desc').replace('{count}', String(allGroups.length))}
                  </p>
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setFilters(EMPTY_FILTERS)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-control bg-primary hover:bg-primary-hover text-white font-medium text-sm transition-all shadow-raised hover:shadow-overlay focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 active:scale-[0.99] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      {t('results_clear_filters')}
                    </button>
                  </div>
                </section>
              ) : (
                /* 4. 正常车辆列表卡片 */
                <div className="mt-4 space-y-6">
                  {visible.map((group) => (
                    <VehicleGroupCard
                      key={group.vehicle.id}
                      group={group}
                      lang={lang}
                      rentalDays={rentalDays}
                      appliedKind={couponContext ? (couponContext.distribution === 'deal' ? 'member' : 'promo') : undefined}
                      onUnlockMemberRate={!isAuthenticated ? () => openAuthModal({ onSuccess: () => refresh() }) : undefined}
                      buildHref={(offer) =>
                        `/${lang}/rent/${group.vehicle.id}?${detailQuery}&offer=${encodeURIComponent(offer.offerId)}&promo=${offer.couponApplied ? couponContext?.promotionCode : 'none'}`
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
