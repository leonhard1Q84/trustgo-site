'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { RouteLanguage } from '@/i18n/locales';
import { SearchBar } from '@/modules/rental-search/ui/search-bar';
import { cn } from '@/shared/ui/utils';
import {
  getArticlesHubCopy,
  getPromotionalArticles,
} from '../domain/articles-catalog';
import type { PromotionalArticle } from '../domain/types';

interface ArticleDetailViewProps {
  lang: RouteLanguage;
  article: PromotionalArticle;
}

/**
 * Renders inline markdown links `[label](url)` inside paragraph text as accessible links.
 */
function renderParagraphWithInlineLinks(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [, label, url] = match;
    parts.push(
      <a
        key={`${url}-${match.index}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors rounded-tag focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {label}
      </a>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}

export function ArticleDetailView({ lang, article }: ArticleDetailViewProps) {
  const copy = getArticlesHubCopy(lang);
  const allArticles = getPromotionalArticles(lang);
  const relatedArticles = useMemo(
    () => allArticles.filter((item) => item.slug !== article.slug),
    [allArticles, article.slug]
  );

  const tocItems = useMemo(
    () =>
      article.blocks
        .filter((block): block is Extract<typeof block, { type: 'section' }> => block.type === 'section')
        .map((block) => ({
          id: block.id,
          label: block.tocLabel,
        })),
    [article.blocks]
  );

  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id ?? '');

  useEffect(() => {
    if (typeof window === 'undefined' || tocItems.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          const topEntry = visible.reduce((prev, curr) =>
            curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
          );
          setActiveId(topEntry.target.id);
        }
      },
      {
        rootMargin: '-96px 0px -60% 0px',
        threshold: [0, 0.2, 0.5],
      }
    );

    for (const item of tocItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [tocItems]);

  return (
    <article className="min-h-screen bg-background text-foreground pb-16 lg:pb-24">
      {/* Clean Header: Breadcrumb + H1 + Author & Update Time */}
      <header className="border-b border-border bg-background py-6 lg:py-8">
        <div className="mx-auto max-w-default px-4 md:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1.5 text-caption text-muted-foreground">
              <li>
                <Link href={`/${lang}`} className="hover:text-foreground transition-colors">
                  {copy.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border-strong">
                /
              </li>
              <li>
                <Link href={`/${lang}/article`} className="hover:text-foreground transition-colors">
                  {copy.breadcrumbArticles}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border-strong">
                /
              </li>
              <li className="font-medium text-foreground truncate max-w-64 sm:max-w-none">
                {article.title}
              </li>
            </ol>
          </nav>

          <h1 className="text-h1 font-bold tracking-tight text-foreground lg:text-h1-desktop">
            {article.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-muted-foreground">
            <span>{article.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.updatedAt}>{article.updatedAtLabel}</time>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Horizontal Section Jump Bar */}
      <div className="sticky top-14 z-30 border-b border-border bg-background/95 backdrop-blur-md lg:hidden">
        <div className="mx-auto max-w-default px-4 md:px-8">
          <nav
            aria-label={copy.tocHeading}
            className="flex items-center gap-2 overflow-x-auto py-2.5 scrollbar-none"
          >
            {tocItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'inline-flex min-h-9 shrink-0 items-center rounded-full border px-3.5 py-1.5 text-caption font-medium transition-colors',
                    active
                      ? 'border-primary bg-brand-light text-primary font-semibold'
                      : 'border-border bg-background text-foreground-secondary hover:text-foreground'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main 2-Column Layout: Left Article Content + Right Sticky TOC (Trip.com Guide Style) */}
      <div className="mx-auto max-w-default px-4 pt-8 md:px-8 lg:px-10 lg:pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-12">
          {/* Left Column: Hero Photo + Article Blocks (including Embedded Search Box) */}
          <div className="min-w-0 space-y-8">
            <div className="relative aspect-3/2 w-full overflow-hidden rounded-card bg-muted">
              <Image
                src={article.heroImage}
                alt={article.title}
                fill
                priority
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-8">
              {article.blocks.map((block) => {
                if (block.type === 'section') {
                  return (
                    <section
                      key={block.id}
                      id={block.id}
                      aria-labelledby={`heading-${block.id}`}
                      className="scroll-mt-28 space-y-3"
                    >
                      <h2
                        id={`heading-${block.id}`}
                        className="text-h2 font-bold text-foreground lg:text-h2-desktop"
                      >
                        {block.title}
                      </h2>
                      <div className="max-w-reading space-y-4">
                        {block.paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-body-large text-foreground-secondary"
                          >
                            {renderParagraphWithInlineLinks(paragraph)}
                          </p>
                        ))}
                      </div>
                    </section>
                  );
                }

                return (
                  <div key={block.id} id={block.id} className="py-2">
                    <SearchBar
                      lang={lang}
                      variant="article"
                      defaultPickup={{
                        label: block.config.pickupLabels[lang] ?? block.config.pickupLabels.en,
                        poiId: block.config.pickupPoiId,
                        storeCode: block.config.pickupStoreCode,
                      }}
                      defaultRentalDays={block.config.defaultRentalDays}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:sticky lg:top-24">
            <nav
              aria-label={copy.tocHeading}
              className="rounded-card border border-border bg-background p-5"
            >
              <p className="pb-3 text-caption font-semibold text-muted-foreground border-b border-border">
                {copy.tocHeading}
              </p>
              <ol className="divide-y divide-border">
                {tocItems.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setActiveId(item.id)}
                        aria-current={active ? 'location' : undefined}
                        className={cn(
                          'flex min-h-11 items-center py-2.5 text-body transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-control',
                          active
                            ? 'font-semibold text-primary'
                            : 'text-foreground-secondary hover:text-foreground'
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>
        </div>

        {/* Related Seasonal Guides Section */}
        <section
          aria-labelledby="related-articles-heading"
          className="mt-16 border-t border-border pt-12 lg:mt-20 lg:pt-16"
        >
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="related-articles-heading"
              className="text-h2 font-bold text-foreground lg:text-h2-desktop"
            >
              {copy.relatedArticlesHeading}
            </h2>
            <Link
              href={`/${lang}/article`}
              className="inline-flex min-h-11 items-center gap-1.5 text-body font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-control self-start sm:self-auto"
            >
              <span>{copy.exploreAllCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/${lang}/article/${item.slug}`}
                className="group flex flex-col rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-card bg-muted">
                  <Image
                    src={item.heroImage}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-102"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex h-6 items-center rounded-full bg-background/95 px-3 text-caption font-medium text-foreground shadow-raised">
                      {item.seasonBadge}
                    </span>
                  </div>
                </div>
                <div className="pt-3.5 space-y-1">
                  <p className="text-caption text-muted-foreground truncate">
                    {item.cardLocation}
                  </p>
                  <h3 className="text-title font-semibold text-foreground group-hover:underline">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
