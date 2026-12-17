'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Plus, Tag } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { cn } from '@/shared/ui/utils';
import { useAuth } from '@/modules/customer-account/public-api';
import { getRecommendation, type HomeOffer } from '@/modules/coupon/application/coupon-service';
import { ApplyDiscountDialog } from '@/modules/coupon/ui/apply-discount-dialog';
import { getRentalDays, type SearchFormState } from '@/modules/rental-search/domain/search-form';

const HomeOffers = createContext<{
  data: HomeOffer;
  update: (params: string) => void;
  reload: () => void;
} | null>(null);

export function HomeOfferProvider({ initial, children }: { initial: HomeOffer; children: ReactNode }) {
  const { user } = useAuth();
  const customer = user?.customer_id;
  const [params, update] = useState('');
  const [revision, refresh] = useState(0);
  const [result, setResult] = useState<{ data: HomeOffer; customer?: string }>();
  useEffect(() => {
    if (!params) return;
    let active = true;
    const timer = setTimeout(() => {
      getRecommendation(params).then(data => {
        if (active) setResult({data, customer});
      }).catch(() => { if (active) setResult({data: {offer: null}, customer}); });
    }, 120);
    return () => { active = false; clearTimeout(timer); };
  }, [params, customer, revision]);
  const data = result && result.customer === customer ? result.data : initial;
  return <HomeOffers.Provider value={{data, update, reload: () => refresh(v => v + 1)}}>{children}</HomeOffers.Provider>;
}

export function useHomeOffer() {
  return useContext(HomeOffers)?.data;
}

export function HomeDiscount({ form, lang }: { form: SearchFormState; lang: RouteLanguage }) {
  const context = useContext(HomeOffers);
  const { pickupDate, pickupTime } = form;
  const storeCode = form.pickup.storeCode ?? (form.pickup.poiId === 'poi-lax-airport' ? 'US-LAX-01' : undefined);
  const rentalDays = getRentalDays(pickupDate, form.returnDate, pickupTime, form.returnTime);
  const update = context?.update;
  useEffect(() => {
    const params = new URLSearchParams({ pickupDate, pickupTime, rentalDays: String(rentalDays) });
    if (storeCode) params.set('storeCode', storeCode);
    update?.(params.toString());
  }, [pickupDate, pickupTime, rentalDays, storeCode, update]);
  if (!context) return null;
  const selected = context.data.selected;
  const label = selected?.names[routeToLanguage(lang)] ?? getTranslation('coupon_add_discount', lang);
  return (
    <ApplyDiscountDialog lang={lang} appliedName={selected?.names[routeToLanguage(lang)]} onApplied={context.reload}
      trip={{pickupDate, pickupTime, rentalDays, storeCode}}
      trigger={
        <button
          type="button"
          className={cn(
            'inline-flex min-h-11 items-center gap-1.5 text-left text-body hover:text-foreground hover:underline focus-visible:text-foreground',
            selected ? 'font-medium text-foreground' : 'font-normal text-muted-foreground'
          )}
        >
          {selected ? <Tag size={16} aria-hidden /> : <Plus size={16} aria-hidden />}
          <span>{label}</span>
        </button>
      }
    />
  );
}
