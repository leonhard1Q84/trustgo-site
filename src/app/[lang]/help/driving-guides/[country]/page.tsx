import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
  DrivingGuideView,
  drivingCountryCodes,
  getDrivingGuideCopy,
  getDrivingGuideMarket,
  isDrivingCountryCode,
} from '@/modules/help/public-api';
import { StructuredData } from '@/shared/ui/structured-data';
import { htmlLangMap, isRouteLanguage, routeLanguages, type RouteLanguage } from '@/i18n/locales';
import { buildPageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ lang: string; country: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return routeLanguages.flatMap((lang) =>
    drivingCountryCodes.map((country) => ({ lang, country }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, country } = await params;
  if (!isRouteLanguage(lang) || !isDrivingCountryCode(country)) return {};
  const market = getDrivingGuideMarket(lang, country);
  const metadata = buildPageMetadata({
    lang,
    path: `help/driving-guides/${country}`,
    title: market.metaTitle,
    description: market.metaDescription,
  });
  return {
    ...metadata,
    openGraph: {
      ...(metadata.openGraph ?? {}),
      type: 'article',
      title: market.metaTitle,
      description: market.metaDescription,
    },
  };
}

function getStructuredData(lang: RouteLanguage, country: (typeof drivingCountryCodes)[number]) {
  const copy = getDrivingGuideCopy(lang);
  const market = getDrivingGuideMarket(lang, country);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';
  const url = `${siteUrl}/${lang}/help/driving-guides/${country}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: market.title,
      description: market.metaDescription,
      inLanguage: htmlLangMap[lang] ?? 'en',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      publisher: { '@type': 'Organization', name: 'TrustGo', url: siteUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TrustGo', item: `${siteUrl}/${lang}` },
        { '@type': 'ListItem', position: 2, name: copy.breadcrumbHelp, item: `${siteUrl}/${lang}/help` },
        {
          '@type': 'ListItem',
          position: 3,
          name: copy.breadcrumbHub,
          item: `${siteUrl}/${lang}/help/driving-guides`,
        },
        { '@type': 'ListItem', position: 4, name: market.countryName, item: url },
      ],
    },
  ];
}

export default async function DrivingGuideCountryRoute({ params }: PageProps) {
  const { lang, country } = await params;
  if (!isRouteLanguage(lang) || !isDrivingCountryCode(country)) notFound();

  return (
    <>
      <StructuredData data={getStructuredData(lang, country)} />
      <DrivingGuideView lang={lang} country={country} />
    </>
  );
}
