import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { htmlLangMap, isRouteLanguage, routeLanguages, type RouteLanguage } from '@/i18n/locales';
import { buildPageMetadata } from '@/lib/seo';
import {
  ArticleListView,
  getArticlesHubCopy,
  getPromotionalArticles,
} from '@/modules/articles/public-api';
import { FloatingContactWidget } from '@/modules/franchise/public-api';
import { StructuredData } from '@/shared/ui/structured-data';

type PageProps = { params: Promise<{ lang: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return routeLanguages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) return {};
  const copy = getArticlesHubCopy(lang);
  return buildPageMetadata({
    lang,
    path: 'article',
    title: `${copy.hubTitle} | TrustGo`,
    description: copy.hubSubtitle,
  });
}

function getStructuredData(lang: RouteLanguage) {
  const copy = getArticlesHubCopy(lang);
  const articles = getPromotionalArticles(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';
  const url = `${siteUrl}/${lang}/article/`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: copy.hubTitle,
      description: copy.hubSubtitle,
      url,
      inLanguage: htmlLangMap[lang] ?? 'en',
      hasPart: articles.map((article) => ({
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        url: `${siteUrl}/${lang}/article/${article.slug}/`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${siteUrl}/${lang}/` },
        { '@type': 'ListItem', position: 2, name: copy.breadcrumbArticles, item: url },
      ],
    },
  ];
}

export default async function ArticlesIndexPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) notFound();

  return (
    <>
      <StructuredData data={getStructuredData(lang)} />
      <ArticleListView lang={lang} />
      <FloatingContactWidget lang={lang} />
    </>
  );
}
