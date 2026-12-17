import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { getTranslation } from '@/i18n/translation';
import type { RouteLanguage } from '@/i18n/locales';
import { PRIVACY_POLICY_DOCS } from '../domain/privacy-policy';
import { TERMS_OF_SERVICE_DOCS } from '../domain/terms-of-service';
import { COOKIE_POLICY_DOCS } from '../domain/cookie-policy';
import type { LegalBlock, LegalDocType, LocalizedLegalDocuments } from '../domain/legal-types';
import { LegalTableOfContents } from './LegalTableOfContents';
import { LegalCookieSettingsButton } from './LegalCookieSettingsButton';

const LEGAL_DOC_MAP: Record<LegalDocType, LocalizedLegalDocuments> = {
  privacy: PRIVACY_POLICY_DOCS,
  terms: TERMS_OF_SERVICE_DOCS,
  cookies: COOKIE_POLICY_DOCS,
};

interface LegalDocumentViewProps {
  docType: LegalDocType;
  lang: RouteLanguage;
}

function renderBlock(block: LegalBlock, lang: RouteLanguage, index: number) {
  switch (block.type) {
    case 'paragraph':
      return <p key={index}>{block.text}</p>;
    case 'bullets': {
      const colon = lang === 'zh' || lang === 'ja' ? '：' : ': ';
      return (
        <ul key={index} className="list-disc pl-5 space-y-2">
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>
              {item.label ? (
                <>
                  <strong className="font-semibold text-foreground">
                    {item.label}
                    {colon}
                  </strong>
                  {item.text}
                </>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
      );
    }
    case 'ordered':
      return (
        <ol key={index} className="list-decimal pl-5 space-y-2">
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>{item}</li>
          ))}
        </ol>
      );
    case 'cookieActions':
      return (
        <p key={index}>
          {block.textBefore}
          <LegalCookieSettingsButton label={block.settingsLabel} />
          {block.policyLabel && (
            <>
              {block.textMiddle}
              <Link
                href={`/${lang}/cookies`}
                className="text-primary font-medium hover:underline underline-offset-4"
              >
                {block.policyLabel}
              </Link>
            </>
          )}
          {block.textAfter}
        </p>
      );
    case 'contactCard':
      return (
        <div key={index} className="space-y-3 pt-1">
          {block.note && <p>{block.note}</p>}
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-border">
            <div>
              <dt className="text-caption text-muted-foreground">{block.operatorLabel}</dt>
              <dd className="text-body font-medium text-foreground mt-1">{block.operatorValue}</dd>
            </div>
            <div>
              <dt className="text-caption text-muted-foreground">{block.emailLabel}</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${block.email}`}
                  className="inline-flex items-center min-h-11 max-w-full gap-1.5 text-body font-medium text-primary hover:underline underline-offset-4"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{block.email}</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
      );
  }
}

export function LegalDocumentView({ docType, lang }: LegalDocumentViewProps) {
  const docs = LEGAL_DOC_MAP[docType];
  const doc = docs[lang] ?? docs.en;
  const crossHref = docType === 'privacy' ? `/${lang}/terms` : `/${lang}/privacy`;

  const [beforeBrand, afterBrand] = getTranslation('legal_brand_overview', lang).split('{brand}');
  const items = doc.sections.map(({ id, heading }) => ({ id, heading }));
  if (doc.appendix) items.push({ id: 'appendix', heading: doc.appendix.heading });

  const headingClass =
    'scroll-mt-32 text-h3 font-semibold text-foreground lg:scroll-mt-24 lg:text-h3-desktop';

  return (
    <article className="mx-auto max-w-default px-4 pt-6 pb-12 text-foreground wrap-anywhere md:px-8 lg:px-10 lg:pt-8 lg:pb-16">
      <header className="mx-auto max-w-reading pb-5 lg:flex lg:max-w-none lg:items-center lg:justify-between lg:gap-6 lg:border-b lg:border-border lg:pb-6">
        <h1 className="text-h1 font-semibold tracking-tight text-balance lg:text-h1-desktop">
          {doc.title}
        </h1>
        <p className="mt-2 shrink-0 text-caption text-muted-foreground lg:mt-0">
          {doc.lastUpdatedLabel}: <time dateTime="2026-12-17">{doc.lastUpdatedDate}</time>
        </p>
      </header>

      <div className="mx-auto flex max-w-reading flex-col lg:grid lg:max-w-none lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12 lg:pt-8 xl:gap-16">
        <LegalTableOfContents
          label={doc.tocLabel}
          closeLabel={getTranslation('common_close', lang)}
          items={items}
        />
        <div className="min-w-0 max-w-reading text-body-large text-foreground-secondary">
          <div className="space-y-3 pt-6 lg:pt-0">
            {docType !== 'cookies' && (
              <p className="text-pretty">
                {beforeBrand}
                <strong className="font-semibold text-foreground">
                  {getTranslation('brand_name', lang)}
                </strong>
                {afterBrand}
              </p>
            )}
            <p>{doc.intro}</p>
          </div>
          {doc.sections.map((section) => (
            <section
              key={section.id}
              className="mt-6 space-y-4 border-t border-border pt-6 lg:mt-8 lg:pt-8"
            >
              <h2 id={section.id} tabIndex={-1} className={headingClass}>
                {section.heading}
              </h2>
              <div className="space-y-3">
                {section.blocks.map((block, idx) => renderBlock(block, lang, idx))}
              </div>
            </section>
          ))}

          {doc.appendix && (
            <section className="mt-6 space-y-4 border-t border-border pt-6 lg:mt-8 lg:pt-8">
              <h2 id="appendix" tabIndex={-1} className={headingClass}>
                {doc.appendix.heading}
              </h2>
              <dl className="divide-y divide-border rounded-card border border-border bg-muted px-5 py-4">
                {doc.appendix.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-1 py-3 first:pt-0 last:pb-0 md:grid-cols-3 md:gap-4"
                  >
                    <dt className="text-caption font-medium text-foreground">{row.label}</dt>
                    <dd className="text-body md:col-span-2">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border pt-4">
            <span className="text-caption text-muted-foreground">{doc.crossLinkLabel}</span>
            <Link
              href={crossHref}
              className="inline-flex min-h-11 items-center gap-1.5 text-body font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>{doc.crossLinkText}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </footer>
        </div>
      </div>
    </article>
  );
}
