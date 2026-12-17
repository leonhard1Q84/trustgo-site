import type { RouteLanguage } from '@/i18n/locales';
import { getAllDrivingGuideMarkets, getDrivingGuideCopy } from './drivingGuides';
import { getRefuelingGuide } from './refuelingGuide';
import { getRentalFlowGuide } from './rentalFlowGuide';
import type { GuideSearchEntry } from './types';

export function getGuideSearchEntries(lang: RouteLanguage): GuideSearchEntry[] {
  const flowGuide = getRentalFlowGuide(lang);
  const drivingCopy = getDrivingGuideCopy(lang);
  const markets = getAllDrivingGuideMarkets(lang);
  const refuelingGuide = getRefuelingGuide(lang);

  const refuelingEntry: GuideSearchEntry = {
    id: 'guide-refueling-japan',
    categoryLabel: refuelingGuide.title,
    title: refuelingGuide.metaTitle,
    excerpt: refuelingGuide.intro,
    href: `/${lang}/help/refueling`,
    keywords: [
      refuelingGuide.title,
      refuelingGuide.intro,
      ...refuelingGuide.fuelTypes.flatMap((fuel) => [fuel.jpLabel, fuel.name, fuel.note]),
      ...refuelingGuide.selfServiceSteps.flatMap((step) => [step.title, step.summary]),
      ...refuelingGuide.fullServiceSteps.flatMap((step) => [step.title, step.summary]),
      'レギュラー',
      'ハイオク',
      '軽油',
      'セルフ',
      '満タン',
    ],
  };

  const flowEntries: GuideSearchEntry[] = flowGuide.steps.map((step) => ({
    id: `flow-${step.id}`,
    categoryLabel: `${flowGuide.title} · ${flowGuide.stepPrefix} ${step.stepNumber}`,
    title: step.title,
    excerpt: step.summary,
    href: `/${lang}/help/rental-flow#${step.id}`,
    keywords: [
      flowGuide.title,
      step.shortLabel,
      step.title,
      step.summary,
      ...step.checklist,
      ...(step.tip ? [step.tip.title, step.tip.body] : []),
    ],
  }));

  const marketEntries: GuideSearchEntry[] = markets.flatMap((market) => {
    const overviewEntry: GuideSearchEntry = {
      id: `driving-${market.country}`,
      categoryLabel: `${drivingCopy.breadcrumbHub} · ${market.countryName}`,
      title: market.title,
      excerpt: market.intro,
      href: `/${lang}/help/driving-guides/${market.country}`,
      keywords: [
        market.countryName,
        market.title,
        market.intro,
        market.quickFacts.drivingSide,
        market.quickFacts.tollSystem,
        ...market.coreRules.flatMap((rule) => [rule.title, rule.summary]),
      ],
    };

    const signEntries: GuideSearchEntry[] = market.signs.map((sign) => ({
      id: `sign-${market.country}-${sign.id}`,
      categoryLabel: `${market.countryName} · ${drivingCopy.categoryLabels[sign.category]}`,
      title: sign.title,
      excerpt: sign.description,
      href: `/${lang}/help/driving-guides/${market.country}#${sign.id}`,
      localBadge: sign.localText,
      keywords: [
        market.countryName,
        sign.localText,
        sign.title,
        sign.description,
        ...(sign.highViolationTip ? [sign.highViolationTip] : []),
        ...sign.keywords,
      ],
    }));

    return [overviewEntry, ...signEntries];
  });

  return [refuelingEntry, ...flowEntries, ...marketEntries];
}
