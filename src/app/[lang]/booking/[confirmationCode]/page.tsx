import React from 'react';
import { notFound } from 'next/navigation';
import { isRouteLanguage } from '@/i18n/locales';
import { readPageBooking } from '@/modules/booking-management/application/read-page-booking';
import { BookingDetailsView } from './BookingDetailsView';
import { getTranslation } from '@/i18n/translation';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: isRouteLanguage(lang) ? `${getTranslation('bm_view_details', lang)} | TrustGo` : 'TrustGo',
    robots: { index: false, follow: false },
    alternates: { canonical: null, languages: {} },
  };
}

export default async function BookingDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string; confirmationCode: string }>;
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const [resolvedParams, resolvedSearch] = await Promise.all([params, searchParams]);
  if (!isRouteLanguage(resolvedParams.lang)) notFound();
  const lang = resolvedParams.lang;
  const confirmationCode = resolvedParams.confirmationCode;
  const rawView = Array.isArray(resolvedSearch.view) ? resolvedSearch.view[0] : resolvedSearch.view;
  const returnPath =
    rawView === 'voucher'
      ? `/${lang}/booking/${encodeURIComponent(confirmationCode)}?view=voucher`
      : `/${lang}/booking/${encodeURIComponent(confirmationCode)}`;

  const booking = await readPageBooking(confirmationCode, lang, returnPath);

  return (
    <div className="py-8 bg-muted min-h-dvh print:py-0 print:bg-background">
      <BookingDetailsView
        initialBooking={booking!}
        confirmationCode={confirmationCode}
        lang={lang}
        initialView={rawView}
      />
    </div>
  );
}
