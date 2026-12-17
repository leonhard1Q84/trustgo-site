import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
  DrivingGuidesHubView,
  getAllDrivingGuideMarkets,
  getDrivingGuideCopy,
} from '@/modules/help/public-api';
import { StructuredData } from '@/shared/ui/structured-data';
import { htmlLangMap, isRouteLanguage, routeLanguages, type RouteLanguage } from '@/i18n/locales';
import { buildPageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ lang: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return routeLanguages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) return {};
  const copy = getDrivingGuideCopy(lang);
  return buildPageMetadata({
    lang,
    path: 'help/driving-guides',
    title: copy.hubMetaTitle,
    description: copy.hubMetaDescription,
  });
}

function getStructuredData(lang: RouteLanguage) {
  const copy = getDrivingGuideCopy(lang);
  const markets = getAllDrivingGuideMarkets(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';
  const url = `${siteUrl}/${lang}/help/driving-guides`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: copy.hubTitle,
      description: copy.hubMetaDescription,
      inLanguage: htmlLangMap[lang] ?? 'en',
      url,
      mainEntity: markets.map((market) => ({
        '@type': 'Article',
        name: market.title,
        url: `${url}/${market.country}`,
      })),
      publisher: { '@type': 'Organization', name: 'TrustGo', url: siteUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TrustGo', item: `${siteUrl}/${lang}` },
        { '@type': 'ListItem', position: 2, name: copy.breadcrumbHelp, item: `${siteUrl}/${lang}/help` },
        { '@type': 'ListItem', position: 3, name: copy.breadcrumbHub, item: url },
      ],
    },
  ];
}

export default async function DrivingGuidesHubRoute({ params }: PageProps) {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) notFound();

  return (
    <>
      <StructuredData data={getStructuredData(lang)} />
      <DrivingGuidesHubView lang={lang} />
    </>
  );
}
