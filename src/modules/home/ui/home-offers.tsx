'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Plus, Tag } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { cn } from '@/shared/ui/utils';
import { useAuth } from '@/modules/customer-account/public-api';
import { getHomeCouponContext, type HomeCouponContext } from '@/modules/coupon/application/coupon-service';
import { ApplyDiscountDialog } from '@/modules/coupon/ui/apply-discount-dialog';
import { MemberRateBanner } from '@/modules/coupon/ui/member-rate-banner';
import type { MemberRateHint } from '@/modules/coupon/domain/types';
import { getRentalDays, type SearchFormState } from '@/modules/rental-search/domain/search-form';

const HomeOffers = createContext<{
  data: HomeCouponContext;
  reload: () => void;
} | null>(null);

export function HomeOfferProvider({
  lang,
  initialMemberRateHint,
  children,
}: {
  lang: RouteLanguage;
  initialMemberRateHint: MemberRateHint | null;
  children: ReactNode;
}) {
  const { user } = useAuth();
  const customer = user?.customer_id;
  const [revision, refresh] = useState(0);
  const [result, setResult] = useState<{ data: HomeCouponContext; customer?: string; lang: RouteLanguage }>();

  useEffect(() => {
    let active = true;
    getHomeCouponContext(lang)
      .then((data) => {
        if (active) setResult({ data: { selected: data.selected, memberRateHint: data.memberRateHint }, customer, lang });
      })
      .catch(() => {
        if (active) setResult({ data: { selected: null, memberRateHint: initialMemberRateHint }, customer, lang });
      });
    return () => { active = false; };
  }, [lang, customer, revision, initialMemberRateHint]);

  const data: HomeCouponContext = result && result.customer === customer && result.lang === lang
    ? result.data
    : { selected: null, memberRateHint: initialMemberRateHint };

  return (
    <HomeOffers.Provider value={{ data, reload: () => refresh((v) => v + 1) }}>
      {children}
    </HomeOffers.Provider>
  );
}

export function HomeMemberRateBanner({ lang, className }: { lang: RouteLanguage; className?: string }) {
  const context = useContext(HomeOffers);
  if (!context || context.data.selected) return null;
  return <MemberRateBanner lang={lang} hint={context.data.memberRateHint} className={className} />;
}

export function HomeDiscount({ form, lang }: { form: SearchFormState; lang: RouteLanguage }) {
  const context = useContext(HomeOffers);
  if (!context) return null;
  const { pickupDate, pickupTime } = form;
  const storeCode = form.pickup.storeCode ?? (form.pickup.poiId === 'poi-lax-airport' ? 'US-LAX-01' : undefined);
  const rentalDays = getRentalDays(pickupDate, form.returnDate, pickupTime, form.returnTime);
  const selected = context.data.selected;
  const language = routeToLanguage(lang);
  const label = selected?.names[language] ?? getTranslation('coupon_add_discount', lang);

  return (
    <ApplyDiscountDialog
      lang={lang}
      appliedOffer={selected ? {
        couponId: selected.couponId,
        name: selected.names[language] ?? selected.names.EN,
        benefitLabel: selected.benefitLabels[language] ?? selected.benefitLabels.EN,
        distribution: selected.distribution,
        summary: selected.summary[language] ?? selected.summary.EN,
        terms: selected.terms[language] ?? selected.terms.EN,
      } : undefined}
      onApplied={context.reload}
      trip={{ pickupDate, pickupTime, rentalDays, storeCode }}
      trigger={
        <button
          type="button"
          className={cn(
            'inline-flex min-h-11 items-center gap-1.5 text-left text-body hover:text-foreground hover:underline focus-visible:text-foreground',
            selected ? 'font-medium text-foreground' : 'font-normal text-muted-foreground',
          )}
        >
          {selected ? <Tag size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
          <span>{label}</span>
        </button>
      }
    />
  );
}
