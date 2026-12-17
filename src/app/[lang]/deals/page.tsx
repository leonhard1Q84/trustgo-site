import Image from 'next/image';
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, TicketPercent } from 'lucide-react';
import { htmlLangMap, isRouteLanguage, routeLanguages, routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { buildPageMetadata } from '@/lib/seo';
import { StructuredData } from '@/shared/ui/structured-data';
import { COUPON_CATALOG, runningCampaigns } from '@/modules/coupon/domain/catalog';
import { claimWindowOpen, couponStillUsable } from '@/modules/coupon/domain/evaluation';
import { CouponCard } from '@/modules/coupon/ui/coupon-card';
import { ClaimCouponButton } from '@/modules/coupon/ui/claim-coupon-button';

export const dynamic = 'force-static';
export const revalidate = 300;
export const dynamicParams = false;

type PageProps = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return routeLanguages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) return {};
  return buildPageMetadata({
    lang,
    path: 'deals',
    title: `${getTranslation('coupon_deals_meta_title', lang)} | TrustGo Car Rental`,
    description: getTranslation('coupon_deals_meta_description', lang),
  });
}

function getStructuredData(lang: RouteLanguage) {
  const t = (key: string) => getTranslation(key, lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('coupon_deals_title'),
    description: t('coupon_deals_meta_description'),
    inLanguage: htmlLangMap[lang] ?? 'en',
    url: `${siteUrl}/${lang}/deals`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: runningCampaigns().map((campaign, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: campaign.titles[routeToLanguage(lang)],
        url: `${siteUrl}/${lang}/deals/${campaign.slug}`,
      })),
    },
    publisher: { '@type': 'Organization', name: 'TrustGo', url: siteUrl },
  };
}

export default async function DealsPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) notFound();
  const t = (key: string) => getTranslation(key, lang);
  const language = routeToLanguage(lang);
  const guestCoupons = COUPON_CATALOG.filter(
    (coupon) => coupon.distribution === 'claim' && !coupon.autoGrant && coupon.allowGuest && claimWindowOpen(coupon) && couponStillUsable(coupon),
  );
  const heroCampaign = runningCampaigns()[0];

  return (
    <>
      <StructuredData data={getStructuredData(lang)} />
      <div className="mx-auto w-full max-w-default px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Photo-first editorial hero banner */}
        <section className="relative overflow-hidden rounded-sheet bg-foreground">
          <Image width={1440} height={720} sizes="100vw" priority
            src="/images/home/coastal-road.webp"
            alt={t('coupon_deals_title')}
            className="h-72 w-full object-cover object-center sm:h-80 lg:h-96"
          />
          <div
            className="absolute inset-0 bg-foreground/60"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:justify-center lg:p-12">
            <div className="max-w-xl">
              <h1 className="text-h1 font-bold tracking-tight text-white lg:text-h1-desktop">
                {t('coupon_deals_title')}
              </h1>
              <p className="mt-2.5 text-body leading-relaxed text-white/90 sm:text-body-large">
                {t('coupon_deals_subtitle')}
              </p>
              {heroCampaign && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/${lang}/deals/${heroCampaign.slug}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-control bg-primary px-5 py-3 text-body font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span>
                      {heroCampaign.highlightLabels[language] ?? heroCampaign.highlightLabels.EN}
                      {' · '}
                      {heroCampaign.titles[language] ?? heroCampaign.titles.EN}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Featured campaigns — 3:2 photography cards with prominent warm discount badges */}
        <section aria-label={t('coupon_deals_public')} className="mt-10 lg:mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-h2 font-bold tracking-tight text-foreground lg:text-h2-desktop">
              {t('coupon_deals_public')}
            </h2>
          </div>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {!runningCampaigns().length && <Link href={'/' + lang} className="text-primary">{t('coupon_campaign_cta')}</Link>}
            {runningCampaigns().map((campaign) => {
              const title = campaign.titles[language] ?? campaign.titles.EN;
              const highlight = campaign.highlightLabels[language] ?? campaign.highlightLabels.EN;
              return (
                <Link
                  key={campaign.slug}
                  href={`/${lang}/deals/${campaign.slug}`}
                  className="group block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-background">
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
                      <Image fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        src={campaign.heroImage}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 ease-enter group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 left-3 inline-flex items-center rounded-tag bg-warm-strong px-3 py-1 text-body font-bold text-white shadow-raised">
                        {highlight}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-h3 font-bold leading-snug text-foreground">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-body leading-relaxed text-foreground-secondary">
                        {campaign.subtitles[language] ?? campaign.subtitles.EN}
                      </p>
                      <p className="mt-2 text-caption text-muted-foreground">
                        {campaign.summaries[language] ?? campaign.summaries.EN}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-body font-semibold text-primary">
                        <span>{t('coupon_view_offer')}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Open guest offers */}
        {guestCoupons.length > 0 && (
          <section aria-label={t('coupon_deals_member')} className="mt-12 border-t border-border pt-10 lg:mt-14 lg:pt-12">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="flex items-center gap-2.5 text-h2 font-bold tracking-tight text-foreground lg:text-h2-desktop">
                <TicketPercent className="h-6 w-6 text-foreground" aria-hidden="true" />
                {t('coupon_deals_member')}
              </h2>
              <p className="text-caption text-muted-foreground">{t('coupon_one_per_booking')}</p>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              {guestCoupons.map((coupon) => (
                <CouponCard
                  key={coupon.couponId}
                  coupon={coupon}
                  lang={lang}
                  action={<ClaimCouponButton coupon={coupon} lang={lang} />}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
