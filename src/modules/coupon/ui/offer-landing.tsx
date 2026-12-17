import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ChevronDown, CircleCheck, TicketX } from 'lucide-react';
import { htmlLangMap, routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { SearchBar } from '@/modules/rental-search/ui/search-bar';
import type { Coupon } from '../domain/types';
import { ClaimCouponButton } from './claim-coupon-button';
import { OfferTicket, OfferValue } from './offer-ticket';

interface Offer {
  coupon: Coupon;
  ready: boolean;
  invitation: boolean;
  requiresLogin: boolean;
}

function OfferHeading({ coupon, lang }: { coupon: Coupon; lang: RouteLanguage }) {
  const language = routeToLanguage(lang);
  const end = new Date(coupon.useByPickup.end);
  const expiry = new Intl.DateTimeFormat(htmlLangMap[lang], {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(end);
  const summary = coupon.scope.storeCodes && coupon.scope.minRentalDays && coupon.teaserTitles
    ? getTranslation('coupon_home_min_days', lang).replace('{days}', String(coupon.scope.minRentalDays))
    : coupon.summary[language];

  return (
    <OfferTicket large className="overflow-hidden rounded-t-sheet bg-warm-light">
      <OfferValue coupon={coupon} lang={lang} large />
      <div className="min-w-0 break-words px-3 py-4 sm:px-5 sm:py-5">
        <h1 className="text-h3 font-bold leading-tight tracking-tight text-foreground sm:text-h1">
          {coupon.teaserTitles?.[language] ?? coupon.names[language]}
        </h1>
        <p className="sr-only">{coupon.benefitLabels[language]}</p>
        <p className="mt-1.5 text-body font-medium text-foreground">{summary}</p>
        <p className="mt-1 flex items-start gap-1.5 text-caption text-foreground-secondary">
          <CalendarDays aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          <time dateTime={coupon.useByPickup.end}>
            {getTranslation('coupon_use_by', lang).replace('{date}', expiry)}
          </time>
        </p>
      </div>
    </OfferTicket>
  );
}

function OfferLinks({ coupon, lang }: { coupon?: Coupon; lang: RouteLanguage }) {
  const terms = coupon?.terms[routeToLanguage(lang)];
  return (
    <div className="mt-2 grid grid-cols-2 items-start gap-x-3 text-body">
      {terms?.length ? (
        <details className="group col-span-full row-start-1">
          <summary className="flex min-h-11 w-fit max-w-1/2 cursor-pointer list-none items-center gap-1 font-medium text-foreground-secondary hover:underline [&::-webkit-details-marker]:hidden">
            {getTranslation('coupon_view_terms', lang)}
            <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden />
          </summary>
          <ul className="mt-2 list-disc space-y-2 border-t border-border py-4 pl-4 text-body leading-relaxed text-foreground-secondary">
            {terms.map(term => <li key={term}>{term}</li>)}
          </ul>
        </details>
      ) : null}
      <Link
        href={'/' + lang + '/deals'}
        className="relative col-start-2 row-start-1 inline-flex min-h-11 items-center justify-end gap-1 text-right font-medium text-primary hover:underline"
      >
        {getTranslation('coupon_all_deals', lang)}
        <ArrowRight className="size-4 shrink-0" aria-hidden />
      </Link>
    </div>
  );
}

export function OfferLanding({ offer, lang }: { offer?: Offer; lang: RouteLanguage }) {
  const coupon = offer?.coupon;
  const t = (key: string) => getTranslation(key, lang);
  const image = coupon && !coupon.scope.storeCodes
    ? '/images/destinations/thailand-roadtrip.jpg'
    : '/images/home/coastal-road.webp';

  return (
    <section className="mx-auto w-full max-w-2xl pb-6 sm:px-6 sm:py-6 lg:max-w-default lg:px-8 lg:py-10">
      <div className="relative lg:p-8 xl:p-10">
        <div className="relative h-44 overflow-hidden bg-muted sm:h-64 sm:rounded-sheet lg:absolute lg:inset-0 lg:h-auto">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="(min-width: 1200px) 1136px, (min-width: 1024px) 95vw, (min-width: 672px) 624px, 100vw"
            className="object-cover object-right-bottom lg:object-right"
          />
        </div>
        <div className="relative mx-3 -mt-6 rounded-sheet bg-background shadow-overlay sm:mx-6 sm:-mt-10 lg:m-0 lg:w-120 xl:w-128">
          {coupon ? (
            <OfferHeading coupon={coupon} lang={lang} />
          ) : (
            <h1 className="flex items-center gap-3 px-4 pt-5 text-h2 font-semibold text-foreground sm:px-6">
              <TicketX className="size-6 shrink-0" aria-hidden />
              {t('coupon_unavailable')}
            </h1>
          )}
          <div className="px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3">
            {offer && (
              <div className="mb-4">
                {offer.ready ? (
                  <p role="status" className="flex items-start gap-2 text-body text-foreground-secondary">
                    <CircleCheck aria-hidden className="mt-0.5 size-4.5 shrink-0 text-success" />
                    {t('coupon_campaign_applied_detail')}
                  </p>
                ) : (
                  <ClaimCouponButton
                    coupon={offer.coupon}
                    lang={lang}
                    invitation={offer.invitation}
                    requiresLogin={offer.requiresLogin}
                    inlineSearch
                  />
                )}
              </div>
            )}
            <SearchBar
              lang={lang}
              variant="deal"
              defaultRentalDays={coupon?.scope.minRentalDays}
              querySuffix={offer?.ready ? 'promo=' + offer.coupon.promotionCode : undefined}
            />
            <OfferLinks coupon={coupon} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
