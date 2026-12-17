'use client';

import React, { useEffect, useState } from 'react';
import { HomeDiscount } from '@/modules/home/ui/home-offers';
import { Loader2, Search } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { useI18n } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/ui/utils';
import { getDefaultLicenseCountry } from '../domain/countries';
import { getAvailableStoreOffers } from '../domain/availability';
import { RentalError } from '@/modules/reservation/domain/validation';
import {
  addDays, buildSearchQuery, createDefaultSearchForm, hasLocation, toDateInput, type SearchFormState, type SearchLocation,
} from '../domain/search-form';
import { LocationField } from './search/location-field';
import { DateRangeField } from './search/date-range-field';
import { DriverAgeSelect, LicenseCountrySelect } from './search/inline-selects';
import { useSearchNavigation } from './SearchNavigationProvider';

const LICENSE_COOKIE = 'tg_license_country';

type OpenField = 'pickup' | 'return' | 'dates' | null;

interface SearchBarProps {
  lang: RouteLanguage;
  /** card: home hero (stacked). bar: results page (single row). hero: full-width hero (1 row on PC, stacked on mobile). article: embedded inline search box in promotional articles. deal: borderless compact vertical form inside campaign floating card. */
  variant?: 'card' | 'bar' | 'hero' | 'article' | 'deal';
  initial?: SearchFormState;
  defaultPickup?: SearchLocation;
  defaultRentalDays?: number;
  /** Extra `a=b&c=d` appended to the results query (e.g. a campaign promo code). */
  querySuffix?: string;
  onSubmitted?: () => void;
  className?: string;
}

export function SearchBar({
  lang,
  variant = 'card',
  initial,
  defaultPickup,
  defaultRentalDays,
  querySuffix,
  onSubmitted,
  className,
}: SearchBarProps) {
  const { search, searching: submitting } = useSearchNavigation();
  const { t } = useI18n(lang);
  const [form, setForm] = useState<SearchFormState>(() => {
    if (initial) return initial;
    const base = createDefaultSearchForm(getDefaultLicenseCountry(lang));
    const returnDate = defaultRentalDays ? addDays(base.pickupDate, defaultRentalDays) : base.returnDate;
    return defaultPickup ? { ...base, pickup: defaultPickup, returnDate } : { ...base, returnDate };
  });
  const [openField, setOpenField] = useState<OpenField>(null);
  const [errors, setErrors] = useState<{ pickup?: string; return?: string }>({});

  // Restore the saved license country and roll statically rendered default dates forward.
  useEffect(() => {
    const saved = document.cookie.match(new RegExp(`${LICENSE_COOKIE}=([A-Z]{2})`, 'i'))?.[1];
    const today = toDateInput(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- external system sync (cookie, client clock)
    setForm((prev) => {
      const next = !initial && saved ? { ...prev, licenseCountry: saved.toUpperCase() } : prev;
      if (next.pickupDate >= today) return next;
      const fresh = createDefaultSearchForm(next.licenseCountry);
      const returnDate = defaultRentalDays ? addDays(fresh.pickupDate, defaultRentalDays) : fresh.returnDate;
      return {
        ...fresh,
        returnDate,
        pickup: next.pickup,
        dropoff: next.dropoff,
        differentReturn: next.differentReturn,
        driverAge: next.driverAge,
      };
    });
  }, [initial, defaultRentalDays]);

  const update = (patch: Partial<SearchFormState>) => setForm((prev) => ({ ...prev, ...patch }));

  const setLicenseCountry = (code: string) => {
    update({ licenseCountry: code });
    document.cookie = `${LICENSE_COOKIE}=${code}; path=/; max-age=31536000; SameSite=Lax`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!hasLocation(form.pickup)) {
      setErrors({ pickup: t('search_error_pickup') });
      setOpenField('pickup');
      return;
    }
    if (form.differentReturn && !hasLocation(form.dropoff)) {
      setErrors({ return: t('search_error_return') });
      setOpenField('return');
      return;
    }
    try { getAvailableStoreOffers(form); }
    catch (error) {
      if (!(error instanceof RentalError)) throw error;
      if (error.code === 'invalid_search') {
        setOpenField('dates');
        return;
      }
      // Let the results page explain an invalid restored driver selection.
      if (error.code !== 'invalid_driver') throw error;
    }
    setErrors({});
    onSubmitted?.();
    search(`/${lang}/rent?${buildSearchQuery(form)}${querySuffix ? `&${querySuffix}` : ''}`);
  };

  const fieldOpen = (field: Exclude<OpenField, null>) => ({
    open: openField === field,
    onOpenChange: (open: boolean) => setOpenField(open ? field : null),
  });

  const locationFields = (
    <>
      <LocationField
        lang={lang}
        fieldId="pickup"
        label={t('search_pickup_location')}
        placeholder={t('search_pickup_placeholder')}
        value={form.pickup}
        onChange={(pickup) => {
          update({ pickup });
          setErrors((prev) => ({ ...prev, pickup: undefined }));
        }}
        error={errors.pickup}
        className="min-w-0 flex-1"
        {...fieldOpen('pickup')}
      />
      {form.differentReturn && (
        <LocationField
          lang={lang}
          fieldId="return"
          label={t('search_return_location')}
          placeholder={t('search_return_placeholder')}
          value={form.dropoff}
          onChange={(dropoff) => {
            update({ dropoff });
            setErrors((prev) => ({ ...prev, return: undefined }));
          }}
          error={errors.return}
          className="min-w-0 flex-1"
          {...fieldOpen('return')}
        />
      )}
    </>
  );

  const dateField = (
    <DateRangeField
      lang={lang}
      compact={variant === 'deal'}
      value={form}
      onChange={(range) => update(range)}
      className={
        variant === 'bar'
          ? 'min-w-0 lg:w-104 shrink-0'
          : variant === 'hero' || variant === 'article' || variant === 'deal'
            ? 'w-full'
            : undefined
      }
      {...fieldOpen('dates')}
    />
  );

  const options = (
    <div className="flex flex-wrap items-center gap-x-5">
      <label className="inline-flex h-11 items-center gap-2 text-sm text-foreground cursor-pointer select-none">
        <input
          type="checkbox"
          checked={form.differentReturn}
          onChange={(e) => update({ differentReturn: e.target.checked })}
          className="h-4 w-4 rounded-tag border-input accent-primary cursor-pointer"
        />
        <span>{t('search_different_location')}</span>
      </label>
      <DriverAgeSelect lang={lang} value={form.driverAge} onChange={(driverAge) => update({ driverAge })} />
      <LicenseCountrySelect lang={lang} value={form.licenseCountry} onChange={setLicenseCountry} />
      {variant === 'card' && <HomeDiscount form={form} lang={lang} />}
    </div>
  );

  if (variant === 'hero') {
    const carRentalTab =
      lang === 'zh'
        ? '租車'
        : lang === 'ja'
        ? 'レンタカー'
        : lang === 'es'
        ? 'Alquiler de coches'
        : lang === 'ko'
        ? '렌터카'
        : 'Car rental';

    return (
      <form
        onSubmit={handleSubmit}
        noValidate
        className={cn(
          'w-full rounded-card bg-background p-4 sm:p-5 shadow-overlay border border-border/80 text-foreground',
          className
        )}
      >
        {/* Top Header Row: Tab + Different Return Checkbox */}
        <div className="mb-3 flex items-center gap-4 sm:gap-6">
          <span className="relative block pb-1 text-sm font-bold text-foreground after:absolute after:left-0 after:-bottom-px after:h-[2px] after:w-full after:bg-primary select-none">
            {carRentalTab}
          </span>
          <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground-secondary hover:text-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.differentReturn}
              onChange={(e) => update({ differentReturn: e.target.checked })}
              className="h-4 w-4 rounded-tag border-input accent-primary cursor-pointer"
            />
            <span>{t('search_different_location')}</span>
          </label>
        </div>

        {/* Main Input Row: Single Line on PC (lg:), Stacks on Mobile */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
          {/* Location field(s) */}
          <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            {locationFields}
          </div>

          {/* Date range picker */}
          <div className="min-w-0 flex-1 lg:w-[460px] lg:flex-none">
            {dateField}
          </div>

          {/* Search Button: Square on PC (h-14 w-14), Full-width on Mobile */}
          <Button
            type="submit"
            disabled={submitting}
            className="h-12 w-full gap-2 text-base font-semibold lg:h-14 lg:w-14 lg:shrink-0 lg:p-0"
            aria-label={t(submitting ? 'search_loading_vehicles' : 'search_submit')}
            aria-busy={submitting}
          >
            {submitting ? <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
            <span className="lg:sr-only">
              {submitting ? t('search_loading_vehicles') : t('search_submit')}
            </span>
          </Button>
        </div>

        {/* Bottom Options Row */}
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 pt-2.5 border-t border-border text-xs text-foreground-secondary">
          <LicenseCountrySelect lang={lang} value={form.licenseCountry} onChange={setLicenseCountry} />
          <DriverAgeSelect lang={lang} value={form.driverAge} onChange={(driverAge) => update({ driverAge })} />
        </div>
      </form>
    );
  }

  if (variant === 'article') {
    return (
      <form
        onSubmit={handleSubmit}
        noValidate
        className={cn(
          'w-full rounded-card border border-border bg-background p-4 sm:p-5 text-foreground',
          className
        )}
      >
        {/* Top Return Mode Row */}
        <div className="mb-3 flex flex-wrap items-center gap-4 text-body">
          <label className="inline-flex min-h-11 items-center gap-2 cursor-pointer select-none">
            <input
              type="radio"
              name="article-return-mode"
              checked={!form.differentReturn}
              onChange={() => update({ differentReturn: false })}
              className="h-4 w-4 accent-primary cursor-pointer"
            />
            <span className="font-medium text-foreground">{t('search_same_location')}</span>
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 cursor-pointer select-none">
            <input
              type="radio"
              name="article-return-mode"
              checked={form.differentReturn}
              onChange={() => update({ differentReturn: true })}
              className="h-4 w-4 accent-primary cursor-pointer"
            />
            <span className="font-medium text-foreground-secondary hover:text-foreground">
              {t('search_different_location')}
            </span>
          </label>
        </div>

        {/* Middle Inputs Row: Location(s) + Date Range */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row">{locationFields}</div>
          <div className="min-w-0">{dateField}</div>
        </div>

        {/* Bottom Driver Options + Search Submit */}
        <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-caption text-foreground-secondary">
            <DriverAgeSelect lang={lang} value={form.driverAge} onChange={(driverAge) => update({ driverAge })} />
            <LicenseCountrySelect lang={lang} value={form.licenseCountry} onChange={setLicenseCountry} />
          </div>
          <Button
            type="submit"
            disabled={submitting}
            className="h-12 w-full gap-2 px-6 text-sm font-semibold text-white sm:w-auto sm:min-w-40 shrink-0"
            aria-busy={submitting}
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none text-white" aria-hidden="true" />
            ) : (
              <Search className="h-4 w-4 text-white" aria-hidden="true" />
            )}
            <span className="text-white">{submitting ? t('search_loading_vehicles') : t('search_submit')}</span>
          </Button>
        </div>
      </form>
    );
  }

  if (variant === 'deal') {
    return (
      <form onSubmit={handleSubmit} noValidate className={cn('w-full text-foreground', className)}>
        <div className="space-y-3">
          {locationFields}
          <label className="inline-flex min-h-9 items-center gap-2 text-body font-medium text-foreground-secondary hover:text-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.differentReturn}
              onChange={(e) => update({ differentReturn: e.target.checked })}
              className="h-4 w-4 rounded-tag border-input accent-primary cursor-pointer"
            />
            <span>{t('search_different_location')}</span>
          </label>
          {dateField}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-caption text-foreground-secondary">
          <DriverAgeSelect lang={lang} value={form.driverAge} onChange={(driverAge) => update({ driverAge })} />
          <LicenseCountrySelect lang={lang} value={form.licenseCountry} onChange={setLicenseCountry} />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="mt-4 h-12 w-full gap-2 rounded-control text-body-large font-semibold"
          aria-busy={submitting}
        >
          {submitting ? (
            <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            <Search className="h-5 w-5" aria-hidden="true" />
          )}
          <span>{submitting ? t('search_loading_vehicles') : t('search_submit')}</span>
        </Button>
      </form>
    );
  }

  if (variant === 'bar') {
    return (
      <form onSubmit={handleSubmit} noValidate className={cn('w-full', className)}>
        <div className="flex flex-col gap-2 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row">{locationFields}</div>
          {dateField}
          <Button type="submit" disabled={submitting} className="h-14 shrink-0 gap-2 lg:w-14 lg:px-0" aria-label={t(submitting ? 'search_loading_vehicles' : 'search_submit')} aria-busy={submitting}>
            {submitting ? <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
            <span className="lg:sr-only">{t(submitting ? 'search_loading_vehicles' : 'search_submit')}</span>
          </Button>
        </div>
        <div className="mt-1">{options}</div>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn('w-full rounded-card bg-background p-5 sm:p-6 shadow-overlay', className)}
    >
      <div className="space-y-2">
        {locationFields}
        {dateField}
      </div>
      <div className="mt-1">{options}</div>
      <Button type="submit" disabled={submitting} className="mt-3 w-full gap-2 text-base" aria-busy={submitting}>
        {submitting ? <Loader2 className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Search className="h-5 w-5" aria-hidden="true" />}
        <span>{submitting ? t('search_loading_vehicles') : t('search_submit')}</span>
      </Button>
    </form>
  );
}
