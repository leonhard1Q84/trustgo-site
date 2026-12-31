'use client';

import { ArrowRight, CheckCircle2, Globe2, TrendingUp } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { useI18n } from '@/i18n/useI18n';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';

const tabTrigger =
  'min-h-11 min-w-0 rounded-control px-3 py-2 text-caption font-semibold text-foreground-secondary data-[state=active]:bg-background data-[state=active]:text-primary focus-visible:outline-2 focus-visible:outline-ring';

export function FleetEdgeOverview({ lang }: { lang: RouteLanguage }) {
  const { t } = useI18n(lang);

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none lg:pt-10">
      <div className="mb-3 flex w-fit max-w-full items-start gap-2 rounded-card border border-border bg-background p-3 lg:absolute lg:right-2 lg:top-0">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
        <div>
          <p className="text-caption font-semibold">{t('franchise_dashboard_sync_title')}</p>
          <p className="mt-0.5 text-caption text-foreground-secondary">
            {t('franchise_dashboard_sync_desc')}
          </p>
        </div>
      </div>

      <Tabs
        defaultValue="operations"
        className="rounded-card border border-border bg-background p-4 sm:p-6"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
            <span className="size-2.5 rounded-full bg-border-strong" />
          </div>
          <TabsList
            aria-label={t('franchise_console_title')}
            className="grid max-w-full grid-cols-2 rounded-control bg-muted p-1 sm:ml-auto"
          >
            <TabsTrigger value="operations" className={tabTrigger}>
              {t('franchise_dashboard_tab_operations')}
            </TabsTrigger>
            <TabsTrigger value="distribution" className={tabTrigger}>
              {t('franchise_dashboard_tab_distribution')}
            </TabsTrigger>
          </TabsList>
        </div>

        {(['operations', 'distribution'] as const).map((tab) => {
          const isOperations = tab === 'operations';
          const Icon = isOperations ? Globe2 : TrendingUp;

          return (
            <TabsContent
              key={tab}
              value={tab}
              className="focus-visible:outline-2 focus-visible:outline-ring"
            >
              <div className="grid gap-3 sm:grid-cols-5">
                <div className="min-w-0 rounded-control bg-muted p-4 sm:col-span-2">
          <Icon className="mb-3 size-6 text-primary" aria-hidden="true" />
                  <p className="break-words text-title font-semibold">
                    {isOperations ? 'Trip.com / Booking.com' : t('franchise_dashboard_pricing')}
                  </p>
                  <p className="mt-1 text-caption text-foreground-secondary">
                    {t(
                      isOperations ? 'franchise_dashboard_channels' : 'franchise_cap_pricing_badge'
                    )}
                  </p>
                </div>
                <div className="min-w-0 rounded-control bg-brand-light/65 p-4 sm:col-span-3">
                  <p className="text-body font-semibold">
                    {t(isOperations ? 'franchise_dashboard_bookings' : 'franchise_module_channels')}
                  </p>
                  <p className="mt-2 text-body text-foreground-secondary">
                    {t(
                      isOperations
                        ? 'franchise_dashboard_visual_caption'
                        : 'franchise_cap_pricing_desc'
                    )}
                  </p>
                </div>
              </div>
            </TabsContent>
          );
        })}

        <div className="mt-3 rounded-control bg-primary p-4 text-primary-foreground sm:p-5">
          <p className="text-body font-semibold">{t('franchise_dashboard_dispatch')}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-caption">
            <span>{t('franchise_ota_channel')}</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            <span className="font-semibold">FleetEdge</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            <span>{t('franchise_ops_label')}</span>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
