import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isRouteLanguage } from '@/i18n/locales';
import { getCouponById, claimWindowOpen } from '@/modules/coupon/public-api';
import { OfferLanding } from '@/modules/coupon/ui/offer-landing';
import { currentInvitation } from '@/server/campaign-links';
import { canSelect, isPublicClaim, sessionKeyFor } from '@/server/coupon-store';
import { withDemoState } from '@/server/demo-state';
import { rentalAccess } from '@/server/rental-access';
import { localAdaptersEnabled } from '@/server/demo-mode';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { robots: { index: false, follow: false } };

async function readOffer(id?: string) {
  if (!localAdaptersEnabled()) return;
  const access = await rentalAccess();
  const invitation = !id && access ? currentInvitation(access) : undefined;
  const coupon = id ? getCouponById(id) : invitation?.coupon;
  if (!coupon) return;
  const ready = canSelect(access ? sessionKeyFor(access) : undefined, coupon);
  if (!ready && !(invitation || (isPublicClaim(coupon) && claimWindowOpen(coupon)))) return;
  return { coupon, ready, invitation: !!invitation, requiresLogin: !!invitation && invitation.config.audience !== 'public' };
}

export default async function OfferPage({ params, searchParams }: {
  params: Promise<{lang: string}>;
  searchParams: Promise<{id?: string; unavailable?: string}>;
}) {
  const { lang } = await params;
  if (!isRouteLanguage(lang)) notFound();
  const query = await searchParams;
  const offer = query.unavailable ? undefined
    : await withDemoState(() => readOffer(query.id), {readOnly: true}).catch(() => undefined);
  return <OfferLanding lang={lang} offer={offer} />;
}
