import type { RouteLanguage } from '@/i18n/locales';
import type { RefuelingDiagramId } from '../guides/refuelingGuide';

export type HelpFaqLinkTarget = 'rent' | 'manage' | 'locations' | 'support' | 'important';
export type LocaleText = Record<RouteLanguage, string>;

export type HelpFaqExternalLink = {
  href: string;
  label: string;
};

export type HelpFaqExternalLinkDefinition = {
  href: string;
  label: LocaleText;
};

export type HelpFaqReferenceLink = {
  href: string;
  label: string;
};

export type HelpFaqReferenceLinkDefinition = {
  href: string;
  label: LocaleText;
};

export type HelpFaqIllustration =
  | {
      kind: 'image';
      src: string;
      alt: string;
    }
  | {
      kind: 'fuel-diagram';
      diagram: RefuelingDiagramId;
      alt: string;
    };

export type HelpFaqIllustrationDefinition =
  | {
      kind: 'image';
      src: string;
      alt: LocaleText;
    }
  | {
      kind: 'fuel-diagram';
      diagram: RefuelingDiagramId;
      alt: LocaleText;
    };

export type HelpFaqQuestion = {
  id: string;
  question: string;
  answer: string[];
  relatedLinks: HelpFaqLinkTarget[];
  externalLinks: HelpFaqExternalLink[];
  referenceLinks: HelpFaqReferenceLink[];
  illustration?: HelpFaqIllustration;
};

export type HelpFaqQuestionDefinition = {
  id: string;
  question: LocaleText;
  answer: LocaleText;
  relatedLinks: HelpFaqLinkTarget[];
  externalLinks?: HelpFaqExternalLinkDefinition[];
  referenceLinks?: HelpFaqReferenceLinkDefinition[];
};

export function answerPlainText(answer: string[]): string {
  return answer.join('\n\n').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

export function localizeQuestions(
  definitions: HelpFaqQuestionDefinition[],
  lang: RouteLanguage,
  illustrations: Partial<Record<string, HelpFaqIllustrationDefinition>> = {},
): HelpFaqQuestion[] {
  return definitions.map((definition) => {
    const ill = illustrations[definition.id];
    const illustration: HelpFaqIllustration | undefined = ill
      ? ill.kind === 'fuel-diagram'
        ? { kind: 'fuel-diagram', diagram: ill.diagram, alt: ill.alt[lang] }
        : { kind: 'image', src: ill.src, alt: ill.alt[lang] }
      : undefined;

    return {
      illustration,
    id: definition.id,
    question: definition.question[lang],
    answer: [definition.answer[lang]],
    relatedLinks: definition.relatedLinks,
    externalLinks: (definition.externalLinks ?? []).map((link) => ({
      href: link.href,
      label: link.label[lang],
    })),
    referenceLinks: (definition.referenceLinks ?? []).map((link) => ({
      href: link.href.replace('{lang}', lang),
      label: link.label[lang],
    })),
    };
  });
}
