'use client';

import React from 'react';
import { Tag } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { SearchBar } from '@/modules/rental-search/ui/search-bar';
import type { Coupon, DealCampaign } from '../domain/types';

interface DealCampaignCardProps {
  lang: RouteLanguage;
  campaign: DealCampaign;
  defaultDealCoupon?: Coupon;
}

export function DealCampaignCard({ lang, campaign, defaultDealCoupon }: DealCampaignCardProps) {
  const t = (key: string) => getTranslation(key, lang);
  const language = routeToLanguage(lang);
  const activeCoupon = defaultDealCoupon;
  const highlight = campaign.highlightLabels[language];
  const title = campaign.titles[language];
  const subtitle = campaign.subtitles[language];
  const summary = campaign.summaries[language];

  return (
    <div className="relative z-10 -mt-8 mx-2 rounded-sheet border border-border bg-background p-5 shadow-overlay sm:mx-4 sm:p-6 lg:col-start-1 lg:col-end-6 lg:row-start-1 lg:m-0 lg:p-7">
      <p className="text-h2 font-bold leading-tight tracking-tight text-warm-strong">
        {highlight}
      </p>
      <h1 className="mt-1 text-h1 font-bold tracking-tight text-foreground lg:text-h1-desktop">
        {title}
      </h1>
      <p className="mt-2 text-body leading-relaxed text-foreground-secondary">
        {subtitle}
      </p>
      {summary && (
        <p className="mt-1 text-caption text-muted-foreground">
          {summary}
        </p>
      )}

      {/* Clear applied-discount confirmation bar */}
      {activeCoupon && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-control border border-border bg-muted px-3.5 py-2.5 text-caption font-semibold text-foreground"
        >
          <Tag className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('coupon_campaign_applied_detail')}</span>
        </div>
      )}

      {/* Embedded vertical booking search */}
      <div className="mt-5 border-t border-border pt-4">
        <SearchBar
          key={activeCoupon?.couponId ?? 'default'}
          lang={lang}
          variant="deal"
          defaultRentalDays={activeCoupon?.scope.minRentalDays}
          querySuffix={activeCoupon ? `promo=${activeCoupon.promotionCode}` : undefined}
        />
      </div>
    </div>
  );
}
