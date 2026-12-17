import { runningCampaigns } from '@/modules/coupon/domain/catalog';
import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { htmlLangMap, isRouteLanguage, routeLanguages, routeToLanguage } from '@/i18n/locales';
import { getTranslation } from '@/i18n/useI18n';
import { buildPageMetadata } from '@/lib/seo';
import { StructuredData } from '@/shared/ui/structured-data';
import { DEAL_CAMPAIGNS, getCampaign, getCouponById } from '@/modules/coupon/public-api';
import { CouponCard } from '@/modules/coupon/ui/coupon-card';
import { ClaimCouponButton } from '@/modules/coupon/ui/claim-coupon-button';
import { DealCampaignCard } from '@/modules/coupon/ui/deal-campaign-card';

export const dynamic = 'force-static';
export const revalidate = 300;
export const dynamicParams = false;

type PageProps = { params: Promise<{ lang: string; campaign: string }> };

export function generateStaticParams() {
  return routeLanguages.flatMap((lang) =>
    DEAL_CAMPAIGNS.map((campaign) => ({ lang, campaign: campaign.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, campaign: slug } = await params;
  if (!isRouteLanguage(lang)) return {};
  const campaign = getCampaign(slug);
  if (!campaign) return {};
  const language = routeToLanguage(lang);
  return buildPageMetadata({
    lang,
    path: `deals/${slug}`,
    title: `${campaign.titles[language] ?? campaign.titles.EN} | TrustGo Car Rental`,
    description: campaign.subtitles[language] ?? campaign.subtitles.EN,
  });
}

export default async function DealCampaignPage({ params }: PageProps) {
  const { lang, campaign: slug } = await params;
  if (!isRouteLanguage(lang)) notFound();
  const campaign = getCampaign(slug);
  if (!campaign) notFound();

  const t = (key: string) => getTranslation(key, lang);
  if (!runningCampaigns().includes(campaign)) {
    return <section className="mx-auto space-y-4 px-4 py-12">
      <h1 className="text-h1 font-semibold">{t('coupon_closed')}</h1>
      <Link href={'/' + lang + '/deals'} className="text-primary">{t('coupon_all_deals')}</Link>
    </section>;
  }
  const language = routeToLanguage(lang);
  const coupons = campaign.couponIds.map((id) => getCouponById(id)).filter((c) => c !== undefined);
  const dealCoupon = coupons.find((coupon) => coupon.distribution === 'deal');
  const claimCoupons = coupons.filter((coupon) => coupon.distribution !== 'deal');
  const title = campaign.titles[language] ?? campaign.titles.EN;
  const subtitle = campaign.subtitles[language] ?? campaign.subtitles.EN;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description: subtitle,
      inLanguage: htmlLangMap[lang] ?? 'en',
      url: `${siteUrl}/${lang}/deals/${campaign.slug}`,
      publisher: { '@type': 'Organization', name: 'TrustGo', url: siteUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('coupon_all_deals'), item: `${siteUrl}/${lang}/deals` },
        { '@type': 'ListItem', position: 2, name: title, item: `${siteUrl}/${lang}/deals/${campaign.slug}` },
      ],
    },
  ];

  const steps = [
    { num: '1', title: t('coupon_step_1_title'), body: t('coupon_step_1_body') },
    { num: '2', title: t('coupon_step_2_title'), body: t('coupon_step_2_body') },
    { num: '3', title: t('coupon_step_3_title'), body: t('coupon_step_3_body') },
  ];

  return (
    <>
      <StructuredData data={structuredData} />
      <div className="mx-auto w-full max-w-default px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Compact breadcrumb back to /deals hub */}
        <nav aria-label={t('coupon_all_deals')} className="mb-5 flex items-center gap-1.5 text-caption text-muted-foreground">
          <Link
            href={`/${lang}/deals`}
            className="font-medium text-foreground-secondary transition-colors hover:text-primary hover:underline"
          >
            {t('coupon_all_deals')}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate text-foreground" aria-current="page">
            {title}
          </span>
        </nav>

        {/* Overlapping Hero: floating booking card (left) + large destination photography (right) */}
        <section
          aria-label={title}
          className="relative lg:grid lg:grid-cols-12 lg:items-center"
        >
          {/* Photography canvas (top on H5, right 9 columns on PC) */}
          <div className="relative overflow-hidden rounded-sheet bg-muted lg:col-start-4 lg:col-end-13 lg:row-start-1">
            <Image
              width={1280} height={800} sizes="(min-width: 1024px) 75vw, 100vw" priority
              src={campaign.heroImage}
              alt={title}
              className="aspect-[16/10] w-full object-cover object-center lg:aspect-auto lg:h-144"
            />
          </div>

          <DealCampaignCard lang={lang} campaign={campaign} defaultDealCoupon={dealCoupon} />
        </section>

        {/* Claimable member coupons for claim-type campaigns */}
        {claimCoupons.length > 0 && (
          <section aria-label={t('coupon_deals_member')} className="mt-12 border-t border-border pt-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-h2 font-bold tracking-tight text-foreground lg:text-h2-desktop">
                {t('coupon_deals_member')}
              </h2>
              <p className="text-caption text-muted-foreground">{t('coupon_one_per_booking')}</p>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              {claimCoupons.map((coupon) => (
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

        {/* 3-step How it works strip — numbered steps, whitespace grouping */}
        <section aria-label={t('coupon_how_it_works')} className="mt-12 border-t border-border pt-10">
          <h2 className="text-h2 font-bold tracking-tight text-foreground lg:text-h2-desktop">
            {t('coupon_how_it_works')}
          </h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <li key={step.num} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-body font-bold text-foreground"
                >
                  {step.num}
                </span>
                <div className="min-w-0">
                  <h3 className="text-title font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-body leading-relaxed text-foreground-secondary">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Terms & Conditions */}
        <section aria-label={t('coupon_terms_title')} className="mt-12 border-t border-border pt-8 pb-4">
          <h2 className="text-title font-semibold text-foreground">{t('coupon_terms_title')}</h2>
          <ul className="mt-3 max-w-reading list-disc space-y-2 pl-5 text-body leading-relaxed text-foreground-secondary">
            {(campaign.terms[language] ?? campaign.terms.EN).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
