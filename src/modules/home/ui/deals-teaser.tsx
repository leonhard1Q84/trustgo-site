'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, X } from 'lucide-react';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { OfferTicket, OfferValue } from '@/modules/coupon/ui/offer-ticket';
import { Button } from '@/shared/ui/button';
import { useHomeOffer } from './home-offers';
import styles from './deals-teaser.module.css';

const dismissalKey = 'tg_home_offer_dismissed';

export function DealsTeaser({ lang }: { lang: RouteLanguage }) {
  const data = useHomeOffer();
  const coupon = data?.offer;
  const [dismissed, setDismissed] = useState(false);
  const [hasRoom, setHasRoom] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    try {
      if (sessionStorage.getItem(dismissalKey)) return;
    } catch {
      // The close button still works for this page when storage is blocked.
    }

    const form = document.querySelector('#rental-search form');
    const footer = document.querySelector('main + footer');
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      const searchBottom = form?.getBoundingClientRect().bottom ?? 0;
      const footerTop = footer?.getBoundingClientRect().top ?? window.innerHeight;
      setHasRoom(searchBottom <= bounds.top && footerTop >= bounds.bottom);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (form) observer.observe(form);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [coupon, dismissed]);

  if (!coupon || dismissed) return null;
  const language = routeToLanguage(lang);
  const t = (key: string) => getTranslation(key, lang);
  const href = '/' + lang + '/' + (data.destination ?? 'offer?id=' + encodeURIComponent(coupon.couponId));
  const minimum = coupon.scope.minRentalDays;
  const title = coupon.teaserTitles?.[language] ?? coupon.names[language];

  function dismiss() {
    setDismissed(true);
    try {
      sessionStorage.setItem(dismissalKey, '1');
    } catch {
      // No persistent fallback for a tab-only preference.
    }
  }

  return (
    <aside
      ref={bar}
      aria-label={t('coupon_home_teaser_title')}
      data-visible={hasRoom}
      className={styles.bar + ' fixed inset-x-0 bottom-0 z-20 pointer-events-none pb-[env(safe-area-inset-bottom)]'}
    >
      <div className="mb-3 ml-3 mr-20 flex justify-center sm:mx-24 md:mb-5 lg:mx-64">
        <div className="pointer-events-auto min-w-0 max-w-xl rounded-card shadow-overlay">
          <OfferTicket className="items-center rounded-card bg-background pr-0.5 sm:pr-1">
            <Link
              href={href}
              prefetch={false}
              className="group flex min-h-14 min-w-0 items-center gap-1.5 rounded-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:gap-3"
            >
              <OfferValue coupon={coupon} lang={lang} />
              <span className="min-w-0 break-words py-1.5 pl-0.5 text-body font-semibold leading-tight text-foreground">
                {title}
                <span className="sr-only"> {coupon.benefitLabels[language]}</span>
                {minimum ? (
                  <span className="block text-caption font-normal text-foreground-secondary">
                    {t('coupon_home_min_days').replace('{days}', String(minimum))}
                  </span>
                ) : null}
              </span>
              <span className="sr-only sm:not-sr-only sm:shrink-0 sm:px-2 sm:text-body sm:font-semibold sm:text-primary sm:group-hover:underline">
                {t('coupon_view_offer')}
              </span>
              <ChevronRight className="size-4 shrink-0 sm:hidden" aria-hidden />
            </Link>
            <Button type="button" variant="ghost" size="icon" aria-label={t('coupon_home_dismiss')} onClick={dismiss}>
              <X className="size-4" aria-hidden />
            </Button>
          </OfferTicket>
        </div>
      </div>
    </aside>
  );
}
