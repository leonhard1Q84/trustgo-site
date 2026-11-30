import type { RouteLanguage } from '@/i18n/locales';
import {
  ARTICLE_SLUGS,
  type ArticleSlug,
  type ArticlesHubCopy,
  type PromotionalArticle,
} from './types';
import { articlesEn, articlesZh, hubCopyZhEn } from './articles-zh-en';
import { articlesJa, hubCopyJa } from './articles-ja';
import { articlesEs, articlesKo, hubCopyEsKo } from './articles-es-ko';

const articlesByLocale: Record<RouteLanguage, PromotionalArticle[]> = {
  zh: articlesZh,
  en: articlesEn,
  ja: articlesJa,
  es: articlesEs,
  ko: articlesKo,
};

const hubCopyByLocale: Record<RouteLanguage, ArticlesHubCopy> = {
  zh: hubCopyZhEn.zh,
  en: hubCopyZhEn.en,
  ja: hubCopyJa,
  es: hubCopyEsKo.es,
  ko: hubCopyEsKo.ko,
};

export function isArticleSlug(slug: string): slug is ArticleSlug {
  return (ARTICLE_SLUGS as readonly string[]).includes(slug);
}

export function getAllArticleSlugs(): readonly ArticleSlug[] {
  return ARTICLE_SLUGS;
}

export function getArticlesHubCopy(lang: RouteLanguage): ArticlesHubCopy {
  return hubCopyByLocale[lang] ?? hubCopyByLocale.en;
}

export function getPromotionalArticles(lang: RouteLanguage): PromotionalArticle[] {
  return articlesByLocale[lang] ?? articlesByLocale.en;
}

export function getPromotionalArticleBySlug(
  lang: RouteLanguage,
  slug: string
): PromotionalArticle | undefined {
  if (!isArticleSlug(slug)) return undefined;
  const list = getPromotionalArticles(lang);
  return list.find((item) => item.slug === slug);
}
