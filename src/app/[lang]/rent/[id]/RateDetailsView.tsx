'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Star } from 'lucide-react';
import { FleetVehicle } from '@/modules/rental-search/domain/fleet-data';
import {
  RentalTripDetails,
  CancellationPolicy,
  InsurancePackageId,
  SpecialEquipmentSelection,
  getDefaultEquipmentSelection,
  calculateEquipmentCost,
  calculateRatePricing,
  VehicleSnapshot,
  InsuranceComparison,
  EquipmentSelector,
  ThingsToKnowSection,
  RateSummarySidebar,
  VehiclePolicySection,
} from '@/modules/rate-details/public-api';
import {
  useSearchExpiry,
  SearchRefreshSkeleton,
} from '@/modules/rental-search/ui/SearchExpiryDialog';
import { useI18n } from '@/i18n/useI18n';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';

interface RateDetailsViewProps {
  vehicle: FleetVehicle;
  trip: RentalTripDetails;
  cancellationPolicy: CancellationPolicy;
  initialInsurance: InsurancePackageId;
  initialEquipment?: SpecialEquipmentSelection;
  refreshHref: string;
  backToSearchHref?: string;
  isRefreshed?: boolean;
  lang: RouteLanguage;
  licenseCountry?: string;
  memberPreview?: { originalTotal: number; memberTotal: number; discountTotal: number };
}

export function RateDetailsView({
  vehicle,
  trip,
  cancellationPolicy,
  initialInsurance,
  initialEquipment,
  refreshHref,
  backToSearchHref,
  isRefreshed,
  lang,
  licenseCountry,
  memberPreview,
}: RateDetailsViewProps) {
  const { t } = useI18n(lang as RouteLanguage);
  const [selectedInsurance, setSelectedInsurance] = useState<InsurancePackageId>(initialInsurance);
  const [equipment, setEquipment] = useState<SpecialEquipmentSelection>(
    () => initialEquipment ?? getDefaultEquipmentSelection(),
  );

  // Keep only public selections in the current entry, including the original quote TTL.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (trip.rateDetailsId) url.searchParams.set('rateDetailsId', trip.rateDetailsId);
    url.searchParams.set('insurance', selectedInsurance);
    url.searchParams.set('equipment', JSON.stringify(equipment));
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }, [trip.rateDetailsId, selectedInsurance, equipment]);

  // Refresh expired rate details using the original search.
  const handleRefreshRate = async () => {
    // Refresh the selected depot rate from the original search
    if (typeof window !== 'undefined') {
      const destination = new URL(refreshHref, window.location.origin);
      destination.searchParams.set('insurance', selectedInsurance);
      destination.searchParams.set('equipment', JSON.stringify(equipment));
      destination.searchParams.set('refreshed', '1');
      window.location.assign(destination.href);
    }
  };

  const { searchExpiryDialog, isSearchRefreshing } = useSearchExpiry({
    isActive: true,
    resetKey: trip.rateDetailsId,
    expiresAt: trip.rateExpiresAt,
    checkedAt: trip.rateCheckedAt,
    onRefresh: handleRefreshRate,
    lang,
    variant: 'rate',
    backHref: backToSearchHref,
  });

  // Recalculate equipment cost and overall rate pricing in real-time
  const equipmentCost = calculateEquipmentCost(equipment, trip.rentalDays);
  const pricing = calculateRatePricing(vehicle, trip, selectedInsurance, equipmentCost);

  if (isSearchRefreshing) {
    return (
      <div className="py-8">
        <SearchRefreshSkeleton variant="booking" label={t('search_refresh_booking')} />
      </div>
    );
  }

  return (
    <>
      {searchExpiryDialog}

      <div className="pb-28 lg:pb-0">
        {isRefreshed && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-control border border-border bg-muted p-4 text-xs sm:text-sm text-foreground"
          >
            <Info className="size-5 shrink-0 text-foreground-secondary mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-foreground">{t('rd_rate_refreshed_title')}</p>
              <p className="mt-0.5 text-foreground-secondary">{t('rd_rate_refreshed_desc')}</p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="min-w-0 lg:col-span-8 space-y-8 md:space-y-10">
            {trip.coupon && (() => {
              const language = routeToLanguage(lang);
              const isMember = trip.coupon.distribution === 'deal';
              const offerName = trip.coupon.names[language] ?? trip.coupon.names.EN;
              const offerBenefit = trip.coupon.benefitLabels[language] ?? trip.coupon.benefitLabels.EN;
              return (
                <div
                  role="status"
                  className={
                    isMember
                      ? 'flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-brand-light px-4 py-2.5 lg:hidden'
                      : 'flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-muted px-4 py-2.5 lg:hidden'
                  }
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    {isMember ? (
                      <span className="inline-flex items-center gap-1 rounded-tag bg-brand-deep px-2 py-0.5 text-caption font-semibold text-white">
                        <Star className="h-3 w-3 shrink-0 fill-current text-warm" aria-hidden="true" />
                        <span>{offerName}</span>
                      </span>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5 text-body font-semibold text-primary">
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{t('coupon_applied_banner')}</span>
                        </span>
                        <span className="text-body font-semibold text-foreground">{offerName}</span>
                      </>
                    )}
                    <span className="text-caption font-medium text-foreground-secondary">
                      {offerBenefit}
                    </span>
                  </div>
                  {(pricing.couponDiscount ?? 0) > 0 && (
                    <span className={
                      isMember
                        ? 'shrink-0 text-caption font-semibold tabular-nums text-success'
                        : 'inline-flex shrink-0 items-center rounded-tag bg-warm-light px-2 py-0.5 text-caption font-semibold tabular-nums text-warm-strong'
                    }>
                      {t('coupon_you_save').replace('{amount}', `${pricing.currency}${pricing.couponDiscount}`)}
                    </span>
                  )}
                </div>
              );
            })()}
            <VehicleSnapshot vehicle={vehicle} trip={trip} lang={lang} />

            <InsuranceComparison
              selectedId={selectedInsurance}
              onSelect={setSelectedInsurance}
              currency={vehicle.currency}
              depositAmount={vehicle.depositAmount}
              supplierName={vehicle.supplier.name}
              lang={lang}
            />

            <EquipmentSelector
              selection={equipment}
              onChange={setEquipment}
              currency={vehicle.currency}
              rentalDays={trip.rentalDays}
            />

            <VehiclePolicySection
              vehicle={vehicle}
              policy={cancellationPolicy}
              trip={trip}
              lang={lang}
            />
          </div>

          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-40">
            <RateSummarySidebar
              vehicle={vehicle}
              trip={trip}
              pricing={pricing}
              equipment={equipment}
              rateReturnHref={`${refreshHref}&insurance=${selectedInsurance}&equipment=${encodeURIComponent(JSON.stringify(equipment))}`}
              couponRepriceHref={`${refreshHref}&insurance=${selectedInsurance}&equipment=${encodeURIComponent(JSON.stringify(equipment))}`}
              memberPreview={memberPreview}
              lang={lang}
            />
          </div>
        </div>
        <ThingsToKnowSection
          depositAmount={vehicle.depositAmount}
          currency={vehicle.currency}
          lang={lang}
          licenseCountry={licenseCountry}
          trip={trip}
          vehicle={vehicle}
        />
      </div>
    </>
  );
}
