import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { htmlLangMap, isRouteLanguage, routeLanguages, type RouteLanguage } from '@/i18n/locales';
import { buildPageMetadata } from '@/lib/seo';
import {
  ArticleDetailView,
  getAllArticleSlugs,
  getArticlesHubCopy,
  getPromotionalArticleBySlug,
} from '@/modules/articles/public-api';
import { FloatingContactWidget } from '@/modules/franchise/public-api';
import { StructuredData } from '@/shared/ui/structured-data';

type PageProps = {
  params: Promise<{ lang: string; slug: string }>;
};

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getAllArticleSlugs();
  return routeLanguages.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isRouteLanguage(lang)) return {};
  const article = getPromotionalArticleBySlug(lang, slug);
  if (!article) return {};

  return buildPageMetadata({
    lang,
    path: `article/${article.slug}`,
    title: `${article.title} | TrustGo`,
    description: article.summary,
  });
}

function getStructuredData(lang: RouteLanguage, slug: string) {
  const article = getPromotionalArticleBySlug(lang, slug);
  if (!article) return null;
  const copy = getArticlesHubCopy(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';
  const url = `${siteUrl}/${lang}/article/${article.slug}/`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.summary,
      image: [`${siteUrl}${article.heroImage}`],
      dateModified: article.updatedAt,
      author: { '@type': 'Organization', name: article.author },
      inLanguage: htmlLangMap[lang] ?? 'en',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      publisher: { '@type': 'Organization', name: 'TrustGo', url: siteUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${siteUrl}/${lang}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: copy.breadcrumbArticles,
          item: `${siteUrl}/${lang}/article/`,
        },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ];
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  if (!isRouteLanguage(lang)) notFound();
  const article = getPromotionalArticleBySlug(lang, slug);
  if (!article) notFound();

  const structuredData = getStructuredData(lang, slug);

  return (
    <>
      {structuredData && <StructuredData data={structuredData} />}
      <ArticleDetailView lang={lang} article={article} />
      <FloatingContactWidget lang={lang} />
    </>
  );
}
