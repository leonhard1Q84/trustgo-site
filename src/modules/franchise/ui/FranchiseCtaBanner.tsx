'use client';

import { ArrowRight } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { useI18n } from '@/i18n/useI18n';
import { Button } from '@/shared/ui/button';
import { PartnershipDialog } from './PartnershipDialog';

export function FranchiseCtaBanner({ lang }: { lang: RouteLanguage }) {
  const { t } = useI18n(lang);

  return (
    <section className="bg-background px-4 py-12 text-center md:px-8">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-h2 font-bold tracking-tight text-balance lg:text-h2-desktop">
          {t('franchise_cta_banner_title')}
        </h2>
        <p className="mt-3 text-body text-foreground-secondary">{t('franchise_cta_banner_desc')}</p>
        <PartnershipDialog lang={lang}>
          <Button className="mt-5 h-auto gap-2 rounded-full whitespace-normal">
            {t('franchise_apply')}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Button>
        </PartnershipDialog>
      </div>
    </section>
  );
}
