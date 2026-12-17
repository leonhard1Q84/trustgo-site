import type { RouteLanguage } from '@/i18n/locales';

export type LegalDocType = 'privacy' | 'terms' | 'cookies';

export interface LegalListItem {
  label?: string;
  text: string;
}

export type LegalBlock =
  | { type: 'paragraph'; text: string; emphasize?: boolean }
  | { type: 'bullets'; items: LegalListItem[] }
  | { type: 'ordered'; items: string[] }
  | {
      type: 'cookieActions';
      textBefore: string;
      settingsLabel: string;
      textMiddle?: string;
      policyLabel?: string;
      textAfter: string;
    }
  | {
      type: 'contactCard';
      operatorLabel: string;
      operatorValue: string;
      emailLabel: string;
      email: string;
      note?: string;
    };

export interface LegalSection {
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalAppendixRow {
  label: string;
  value: string;
}

export interface LegalAppendix {
  heading: string;
  rows: LegalAppendixRow[];
}

export interface LegalDocument {
  title: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  tocLabel: string;
  intro: string;
  sections: LegalSection[];
  appendix?: LegalAppendix;
  crossLinkLabel: string;
  crossLinkText: string;
}

export type LocalizedLegalDocuments = Record<RouteLanguage, LegalDocument>;
