import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { RouteLanguage } from '@/i18n/locales';
import { SearchBar } from '@/modules/rental-search/ui/search-bar';
import {
  getArticlesHubCopy,
  getPromotionalArticles,
} from '../domain/articles-catalog';

interface ArticleListViewProps {
  lang: RouteLanguage;
}

export function ArticleListView({ lang }: ArticleListViewProps) {
  const copy = getArticlesHubCopy(lang);
  const articles = getPromotionalArticles(lang);

  return (
    <div className="min-h-screen bg-background text-foreground pb-16 lg:pb-24">
      {/* 1. Top Full-Width Scenic Hero + Search Bar (Aligned with Destination Pages like Taiwan) */}
      <section className="relative z-30 w-full overflow-visible bg-foreground text-white pt-10 lg:pt-14 pb-6 sm:pb-8 border-b border-border">
        <Image
          src="/images/home/coastal-road.webp"
          alt={copy.hubTitle}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/50 to-foreground/25" />

        <div className="relative z-10 mx-auto max-w-default px-4 md:px-8 lg:px-10">
          <div className="max-w-reading mb-4 sm:mb-5">
            <h1 className="text-h1 font-bold tracking-tight text-white lg:text-h1-desktop">
              {copy.hubTitle}
            </h1>
            <p className="mt-1.5 text-body text-white/85">
              {copy.hubSubtitle}
            </p>
          </div>

          <SearchBar lang={lang} variant="hero" />
        </div>
      </section>

      {/* 2. Airbnb-Style Photo-First Articles Feed */}
      <main className="mx-auto max-w-default px-4 pt-8 md:px-8 lg:px-10 lg:pt-12">
        <section className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/${lang}/article/${article.slug}`}
              className="group flex flex-col rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-card bg-muted">
                <Image
                  src={article.heroImage}
                  alt={article.title}
                  fill
                  priority={idx < 4}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-102"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex h-6 items-center rounded-full bg-background/95 px-3 text-caption font-medium text-foreground shadow-raised">
                    {article.seasonBadge}
                  </span>
                </div>
              </div>

              <div className="pt-3 space-y-1">
                <p className="text-caption text-muted-foreground truncate">
                  {article.cardLocation}
                </p>
                <h2 className="text-title font-semibold text-foreground group-hover:underline">
                  {article.title}
                </h2>
              </div>
            </Link>
          ))}
        </section>
      </main>
    </div>
  );
}
