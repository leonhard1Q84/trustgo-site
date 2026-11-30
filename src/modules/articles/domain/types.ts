import type { RouteLanguage } from '@/i18n/locales';

export const ARTICLE_SLUGS = [
  'spring-fukuoka-itoshima-karatsu',
  'summer-atami-izu-fireworks',
  'autumn-osaka-kii-peninsula',
  'winter-east-hokkaido-snow',
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export interface ArticleSearchBoxConfig {
  pickupPoiId: string;
  pickupStoreCode: string;
  pickupLabels: Record<RouteLanguage, string>;
  defaultRentalDays: number;
  heading: string;
  subtext: string;
}

export type ArticleContentBlock =
  | {
      type: 'section';
      id: string;
      tocLabel: string;
      title: string;
      paragraphs: string[];
    }
  | {
      type: 'search-box';
      id: string;
      tocLabel?: string;
      config: ArticleSearchBoxConfig;
    };

export interface PromotionalArticle {
  slug: ArticleSlug;
  seasonBadge: string;
  cardLocation: string;
  title: string;
  summary: string;
  author: string;
  updatedAt: string;
  updatedAtLabel: string;
  heroImage: string;
  days: string;
  travelers: string;
  routeSummary: string;
  blocks: ArticleContentBlock[];
}

export interface ArticlesHubCopy {
  hubTitle: string;
  hubSubtitle: string;
  homeSectionTitle: string;
  homeSectionSubtitle: string;
  exploreAllCta: string;
  readArticleCta: string;
  tocHeading: string;
  breadcrumbHome: string;
  breadcrumbArticles: string;
  relatedArticlesHeading: string;
  hubSearchHeading: string;
  hubSearchSubtext: string;
  authorLabel: string;
  tableHeaders: {
    season: string;
    days: string;
    travelers: string;
    route: string;
    action: string;
  };
}
