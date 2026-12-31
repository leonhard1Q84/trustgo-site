'use client';

import { useState } from 'react';
import { ArrowRight, ChevronDown, Globe, MessageSquare, ShieldCheck, Zap } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { useI18n } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import { FleetEdgeOverview } from './FleetEdgeOverview';
import { FleetEdgeRadialDiagram } from './FleetEdgeRadialDiagram';
import { FloatingContactWidget } from './FloatingContactWidget';
import { FranchiseCtaBanner } from './FranchiseCtaBanner';
import { PartnershipDialog } from './PartnershipDialog';

const container = 'mx-auto max-w-default px-4 md:px-8 lg:px-10';
const heading = 'text-h2 font-bold tracking-tight text-foreground lg:text-h2-desktop';

export function FranchiseContent({ lang }: { lang: RouteLanguage }) {
  const { t } = useI18n(lang);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const valueProps = [
    {
      icon: Globe,
      keyTitle: 'franchise_why_channels_title',
      keyDesc: 'franchise_why_channels_desc',
    },
    {
      icon: Zap,
      keyTitle: 'franchise_why_saas_title',
      keyDesc: 'franchise_why_saas_desc',
    },
    {
      icon: ShieldCheck,
      keyTitle: 'franchise_why_security_title',
      keyDesc: 'franchise_why_security_desc',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-b from-brand-light via-background to-background">
        <div
          className={`${container} grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-10 lg:py-20`}
        >
          <div className="min-w-0">
            <h1 className="text-h1 font-bold tracking-tight text-foreground text-balance lg:text-h1-desktop">
              <span className="block">{t('franchise_hero_title_prefix')} </span>
              <span className="block">{t('franchise_hero_title_accent')}</span>
            </h1>
            <p className="mt-4 max-w-xl text-body-large text-foreground-secondary">
              {t('franchise_hero_desc')}
            </p>
            <PartnershipDialog lang={lang}>
              <Button className="mt-7 h-auto gap-2 rounded-full whitespace-normal">
                {t('franchise_apply')}
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Button>
            </PartnershipDialog>
          </div>
          <FleetEdgeOverview lang={lang} />
        </div>
      </section>

      <section id="fleetedge" className="scroll-mt-24 bg-background py-12 lg:py-20">
        <div className={container}>
          <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-12">
            <h2 className={heading}>{t('franchise_ecosystem_title')}</h2>
            <p className="mt-3 text-body text-foreground-secondary">
              {t('franchise_ecosystem_desc')}
            </p>
          </div>
          <FleetEdgeRadialDiagram lang={lang} />
        </div>
      </section>

      <section className="bg-muted py-12 lg:py-16">
        <div className={container}>
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className={heading}>{t('franchise_why_title')}</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {valueProps.map((prop) => {
              const Icon = prop.icon;
              return (
                <div
                  key={prop.keyTitle}
                  className="rounded-card border border-brand/10 bg-background p-6"
                >
                  <Icon className="size-8 text-primary" aria-hidden="true" />
                  <h3 className="mt-5 text-title font-semibold text-foreground">
                    {t(prop.keyTitle)}
                  </h3>
                  <p className="mt-2 text-body text-foreground-secondary">{t(prop.keyDesc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-12 lg:py-16">
        <div className={container}>
          <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
            <h2 className={heading}>{t('franchise_process_heading')}</h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[12%] right-[12%] top-6 hidden h-px bg-border lg:block"
            />
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {[1, 2, 3, 4].map((step) => (
                <li
                  key={step}
                  className="grid grid-cols-[auto_1fr] items-start gap-x-4 sm:flex sm:flex-col lg:items-center lg:text-center"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary bg-background font-mono text-body font-semibold text-primary"
                    aria-hidden="true"
                  >
                    0{step}
                  </span>
                  <div className="sm:mt-4">
                    <h3 className="text-title font-semibold text-foreground">
                      {t(`franchise_step_${step}_title`)}
                    </h3>
                    <p className="mt-1.5 text-body text-foreground-secondary">
                      {t(`franchise_step_${step}_body`)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-muted py-12 lg:py-16">
        <div className={container}>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h2 className={heading}>{t('franchise_faq_title')}</h2>
              <p className="mt-3 text-body text-foreground-secondary">
                {t('franchise_faq_support_desc')}
              </p>

              <div className="mt-6 rounded-card border border-border bg-background p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-8 shrink-0 items-center justify-center text-primary">
                    <MessageSquare className="size-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-title font-semibold text-foreground">
                      {t('franchise_faq_support_title')}
                    </h3>
                  </div>
                </div>
                <PartnershipDialog lang={lang}>
                  <Button
                    variant="secondary"
                    className="mt-5 h-auto w-full rounded-full border-primary whitespace-normal text-primary hover:bg-brand-light hover:text-primary-hover"
                  >
                    {t('franchise_faq_demo')}
                  </Button>
                </PartnershipDialog>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-border overflow-hidden rounded-card border border-brand/10 bg-background">
                {[1, 2, 3, 4].map((index) => {
                  const itemIndex = index - 1;
                  const isOpen = openFaqIndex === itemIndex;
                  const panelId = `franchise-faq-panel-${index}`;
                  return (
                    <div key={index}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : itemIndex)}
                        className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6"
                      >
                        <span
                          className={`text-body font-semibold ${
                            isOpen ? 'text-primary' : 'text-foreground'
                          }`}
                        >
                          {t(`franchise_faq_${index}_q`)}
                        </span>
                        <span
                          className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 bg-brand-light text-primary'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          <ChevronDown className="size-4" aria-hidden="true" />
                        </span>
                      </button>
                      <p
                        id={panelId}
                        hidden={!isOpen}
                        className="px-5 pb-5 text-body text-foreground-secondary sm:px-6"
                      >
                        {t(`franchise_faq_${index}_a`)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FranchiseCtaBanner lang={lang} />

      <FloatingContactWidget lang={lang} />
    </div>
  );
}
