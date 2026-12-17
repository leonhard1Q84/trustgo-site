import { NextResponse } from 'next/server';
import { isRouteLanguage } from '@/i18n/locales';
import { getCampaignSlugForCoupon } from '@/modules/coupon/domain/catalog';
import { attachRentalCookie, checkRentalRequest, rentalAccess } from '@/server/rental-access';
import { visitLink } from '@/server/campaign-links';
import { withDemoState } from '@/server/demo-state';
import { localAdaptersEnabled } from '@/server/demo-mode';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: Promise<{lang: string; key: string}> }) {
  const { lang, key } = await params;
  if (!isRouteLanguage(lang)) return new NextResponse(null, {status: 404});
  function redirect(path: string) {
    const response = NextResponse.redirect(new URL('/' + lang + '/' + path, request.url), 303);
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Referrer-Policy', 'no-referrer');
    response.headers.set('X-Robots-Tag', 'noindex');
    return response;
  }
  const unavailable = () => redirect('offer?unavailable=1');
  if (!localAdaptersEnabled() || !/^[A-Za-z0-9_-]{1,64}$/.test(key)) return unavailable();
  try {
    return await withDemoState(async () => {
      checkRentalRequest(request, 'campaign');
      const access = await rentalAccess(true);
      const coupon = access && visitLink(key, access);
      if (!coupon || !access) return unavailable();
      const response = redirect(coupon.distribution === 'deal'
        ? 'deals/' + getCampaignSlugForCoupon(coupon.couponId) : 'offer');
      attachRentalCookie(response, access);
      return response;
    });
  } catch { return unavailable(); }
}
