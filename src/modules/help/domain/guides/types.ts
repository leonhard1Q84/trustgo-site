import type { RouteLanguage } from '@/i18n/locales';

export type GuideLocaleText = Record<RouteLanguage, string>;

export const drivingCountryCodes = ['japan', 'taiwan', 'thailand', 'korea'] as const;
export type DrivingCountryCode = (typeof drivingCountryCodes)[number];

export type TrafficSignCategory = 'regulatory' | 'warning' | 'instruction';

export type TrafficSignCode =
  | 'jp-stop'
  | 'jp-slow'
  | 'jp-no-entry'
  | 'jp-road-closed'
  | 'jp-speed-limit'
  | 'jp-railroad'
  | 'jp-no-parking'
  | 'jp-no-stopping'
  | 'jp-one-way'
  | 'jp-pedestrian-crossing'
  | 'jp-slippery'
  | 'jp-falling-rocks'
  | 'tw-stop'
  | 'tw-yield'
  | 'tw-no-entry'
  | 'tw-no-parking'
  | 'tw-no-stopping'
  | 'tw-speed-limit'
  | 'tw-pedestrian'
  | 'tw-railroad'
  | 'tw-one-way'
  | 'tw-slippery'
  | 'th-stop'
  | 'th-yield'
  | 'th-no-entry'
  | 'th-no-parking'
  | 'th-no-stopping'
  | 'th-speed-limit'
  | 'th-pedestrian'
  | 'th-railroad'
  | 'th-no-uturn'
  | 'th-slippery'
  | 'kr-stop'
  | 'kr-yield'
  | 'kr-no-entry'
  | 'kr-no-parking'
  | 'kr-no-stopping'
  | 'kr-speed-limit'
  | 'kr-school-zone'
  | 'kr-pedestrian'
  | 'kr-one-way'
  | 'kr-slippery';

export interface TrafficSignItem {
  id: string;
  signCode: TrafficSignCode;
  category: TrafficSignCategory;
  localText: string;
  title: string;
  description: string;
  highViolationTip?: string;
  keywords: string[];
}

export interface DrivingQuickFacts {
  drivingSide: string;
  speedUnit: string;
  tollSystem: string;
  emergencyNumbers: string;
}

export interface DrivingRuleIllustration {
  src: string;
  alt: string;
}

export interface DrivingRuleItem {
  id: string;
  title: string;
  summary: string;
  severity: 'warning' | 'info';
  illustration?: DrivingRuleIllustration;
}

export interface DrivingMarketGuide {
  country: DrivingCountryCode;
  countryName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  summaryTag: string;
  quickFacts: DrivingQuickFacts;
  coreRules: DrivingRuleItem[];
  signs: TrafficSignItem[];
}

export interface DrivingGuideUiCopy {
  breadcrumbHelp: string;
  breadcrumbHub: string;
  hubTitle: string;
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubIntro: string;
  marketSwitcherLabel: string;
  quickFactsTitle: string;
  drivingSideLabel: string;
  speedUnitLabel: string;
  tollSystemLabel: string;
  emergencyLabel: string;
  coreRulesTitle: string;
  signsSectionTitle: string;
  signsSectionIntro: string;
  categoryAll: string;
  categoryLabels: Record<TrafficSignCategory, string>;
  highViolationFilterLabel: string;
  allRulesLabel: string;
  prevSignLabel: string;
  nextSignLabel: string;
  copyEmergencyLabel: string;
  copiedEmergencyLabel: string;
  signCountLabel: string;
  localLabelPrefix: string;
  viewGuideLabel: string;
  flowCrossLinkTitle: string;
  flowCrossLinkBody: string;
  flowCrossLinkCta: string;
  searchPlaceholder: string;
  emptySignsTitle: string;
  emptySignsReset: string;
  findCarCta: string;
}

export interface RentalFlowMarketNote {
  country: DrivingCountryCode;
  countryName: string;
  drivingSide: string;
  requiredDocuments: string[];
  tollAndFuelNote: string;
}

export interface RentalFlowBookingNode {
  step: string;
  title: string;
  detail: string;
}

export interface RentalFlowStep {
  id: 'sec01' | 'sec02' | 'sec03' | 'sec04' | 'sec05';
  stepNumber: string;
  shortLabel: string;
  title: string;
  summary: string;
  illustration: {
    src: string;
    alt: string;
  };
  checklist: string[];
  tip?: {
    title: string;
    body: string;
  };
}

export interface RentalFlowGuide {
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  breadcrumbHelp: string;
  onThisPage: string;
  stepPrefix: string;
  marketSelectorTitle: string;
  marketSelectorBody: string;
  documentsHeading: string;
  tollHeading: string;
  drivingGuideLinkLabel: string;
  refuelingGuideLinkLabel: string;
  bookingFlowNodes: RentalFlowBookingNode[];
  marketNotes: RentalFlowMarketNote[];
  steps: RentalFlowStep[];
  bottomCtaTitle: string;
  bottomCtaBody: string;
  searchCarsCta: string;
  manageBookingCta: string;
}

export interface GuideSearchEntry {
  id: string;
  categoryLabel: string;
  title: string;
  excerpt: string;
  href: string;
  keywords: string[];
  localBadge?: string;
}
