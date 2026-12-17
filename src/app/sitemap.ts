import type { MetadataRoute } from 'next';
import { htmlLangMap, routeLanguages, type RouteLanguage } from '@/i18n/locales';
import { getAllArticleSlugs } from '@/modules/articles/public-api';
import { runningCampaigns } from '@/modules/coupon/domain/catalog';
import {
  getAllLandingCityPaths,
  getAllLandingMarketSlugs,
  getAllLandingStorePaths,
} from '@/modules/destinations/public-api';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trustgo.rentals';
const publicSections = [
  '',
  'article',
  'locations',
  'car-rental',
  'franchise',
  'about',
  'deals',
  'help',
  'help/customer-service',
  'help/rental-flow',
  'help/driving-guides',
  'help/driving-guides/japan',
  'help/driving-guides/taiwan',
  'help/driving-guides/thailand',
  'help/driving-guides/korea',
  'help/refueling',
  'help/sipp-codes',
  'help/pet-travel',
];

function localizedEntry(lang: RouteLanguage, path: string): MetadataRoute.Sitemap[number] {
  const suffix = path ? `${path}/` : '';
  return {
    url: `${siteUrl}/${lang}/${suffix}`,
    lastModified: new Date(),
    alternates: {
      languages: Object.fromEntries([
        ...routeLanguages.map((routeLang) => [htmlLangMap[routeLang], `${siteUrl}/${routeLang}/${suffix}`]),
        ['x-default', `${siteUrl}/en/${suffix}`],
      ]),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routeLanguages.flatMap((lang) => publicSections.map((path) => localizedEntry(lang, path)));

  // Level 1: Market landing pages
  const markets = routeLanguages.flatMap((lang) =>
    getAllLandingMarketSlugs().map((market) => localizedEntry(lang, `car-rental/${market}`))
  );

  // Level 2: City landing pages
  const cities = routeLanguages.flatMap((lang) =>
    getAllLandingCityPaths().map((p) => localizedEntry(lang, `car-rental/${p.market}/${p.city}`))
  );

  // Level 3: Nested Store landing pages (Canonical store URLs)
  const stores = routeLanguages.flatMap((lang) =>
    getAllLandingStorePaths().map((p) => localizedEntry(lang, `car-rental/${p.market}/${p.city}/${p.store}`))
  );

  // Promotional road-trip guide articles
  const articles = routeLanguages.flatMap((lang) =>
    getAllArticleSlugs().map((slug) => localizedEntry(lang, `article/${slug}`))
  );

  // Coupon marketing campaign landing pages
  const deals = routeLanguages.flatMap((lang) =>
    runningCampaigns().map((campaign) => localizedEntry(lang, `deals/${campaign.slug}`))
  );

  return [...pages, ...markets, ...cities, ...stores, ...articles, ...deals];
}
