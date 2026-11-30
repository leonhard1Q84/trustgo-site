import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/i18n/locales';
import { Dictionary } from '@/i18n/dictionaries';
import {
  getArticlesHubCopy,
  getPromotionalArticles,
} from '@/modules/articles/public-api';
import { ArrowRight, MapPin } from 'lucide-react';

interface RoadTripInspirationsProps {
  lang: Locale;
  dict?: Dictionary;
}

export function RoadTripInspirations({ lang }: RoadTripInspirationsProps) {
  const copy = getArticlesHubCopy(lang);
  const articles = getPromotionalArticles(lang);

  return (
    <section className="w-full py-16 lg:py-20 bg-background">
      <div className="max-w-default mx-auto px-4 md:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-h2 lg:text-h2-desktop font-bold text-foreground tracking-tight">
              {copy.homeSectionTitle}
            </h2>
            <p className="text-body text-foreground-secondary mt-2 max-w-reading">
              {copy.homeSectionSubtitle}
            </p>
          </div>

          <Link
            href={`/${lang}/article`}
            className="inline-flex min-h-11 items-center gap-1.5 text-body font-semibold text-primary hover:underline transition-colors shrink-0 group rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring self-start sm:self-auto"
          >
            <span>{copy.exploreAllCta}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        {/* 4 Seasonal Promotional Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/${lang}/article/${article.slug}`}
              className="group relative rounded-card overflow-hidden bg-foreground aspect-4/3 sm:aspect-3/4 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {/* Background Image */}
              <Image
                src={article.heroImage}
                alt={article.title}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                className="object-cover group-hover:scale-102 transition-transform duration-300"
              />

              {/* Local Gradient Scrim for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />

              {/* Season Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex h-6 items-center px-3 rounded-full text-caption font-medium bg-background/95 text-foreground shadow-raised">
                  {article.seasonBadge}
                </span>
              </div>

              {/* Card Footer Content */}
              <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                <div className="flex items-center gap-1 text-caption text-white/85 mb-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-white/85" aria-hidden="true" />
                  <span className="line-clamp-1">{article.cardLocation}</span>
                </div>
                <h3 className="text-h3 font-bold tracking-tight text-white group-hover:underline">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
