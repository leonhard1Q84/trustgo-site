import {
  BarChart3,
  CalendarRange,
  Car,
  DollarSign,
  Globe2,
  Network,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/translation';

const capabilityGroups = [
  [
    { id: 'channels', Icon: Network },
    { id: 'pricing', Icon: TrendingUp },
    { id: 'yield', Icon: DollarSign },
  ],
  [
    { id: 'fleet', Icon: Car },
    { id: 'dispatch', Icon: CalendarRange },
    { id: 'mobile', Icon: Smartphone },
  ],
] as const;

export function FleetEdgeRadialDiagram({ lang }: { lang: RouteLanguage }) {
  const t = (key: string) => getTranslation(key, lang);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid items-center gap-4 lg:grid-cols-3">
        <div className="flex flex-col items-center justify-center pb-4 lg:col-start-2 lg:row-start-1 lg:pb-0">
          <div className="grid size-48 place-items-center rounded-full bg-brand-light sm:size-56">
            <div className="grid size-40 place-items-center rounded-full bg-primary/15 sm:size-48">
              <div className="flex size-32 flex-col items-center justify-center rounded-full bg-primary p-3 text-center text-primary-foreground sm:size-40">
                <Globe2 className="mb-2 size-6" aria-hidden="true" />
                <p className="text-title font-bold">FleetEdge</p>
                <p className="mt-1 text-caption">{t('franchise_core_hub')}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-body text-foreground-secondary">
            {t('franchise_diagram_center_desc')}
          </p>
        </div>

        {capabilityGroups.map((group, index) => (
          <ul
            key={group[0].id}
            className={`grid gap-3 md:grid-cols-3 lg:grid-cols-1 lg:row-start-1 ${index === 0 ? 'lg:col-start-1' : 'lg:col-start-3'}`}
          >
            {group.map(({ id, Icon }) => (
              <li
                key={id}
                className="flex min-w-0 items-start gap-3 rounded-card border border-brand/15 bg-muted p-4"
              >
                <Icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-body font-semibold">{t(`franchise_cap_${id}_title`)}</h3>
                  <p className="mt-1 text-body text-foreground-secondary lg:text-caption">
                    {t(`franchise_cap_${id}_desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-4 rounded-card border border-border bg-muted p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <BarChart3 className="size-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h3 className="text-body font-semibold">{t('franchise_cap_reports_title')}</h3>
            <p className="mt-1 text-body text-foreground-secondary lg:text-caption">
              {t('franchise_cap_reports_desc')}
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 pl-9 text-caption font-semibold text-foreground-secondary md:shrink-0 md:pl-0">
          {['stores', 'vehicles', 'channels'].map((dimension) => (
            <li key={dimension}>{t(`franchise_bi_dimension_${dimension}`)}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
