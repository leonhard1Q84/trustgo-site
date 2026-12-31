import type { RouteLanguage } from '@/i18n/locales';
import type { Coupon, MemberRateHint, WalletEntry } from '../domain/types';

/**
 * Browser-side promotion code & member rate client.
 * Mirrors the /api/coupons catch-all; the server stays the source of truth.
 */

export type CouponErrorCode =
  | 'coupon_not_found'
  | 'claim_closed'
  | 'sold_out'
  | 'quota_reached'
  | 'invalid_code'
  | 'auth_required'
  | 'try_later'
  | 'service_unavailable'
  | 'invalid_request';

export class CouponServiceError extends Error {
  constructor(
    public code: CouponErrorCode,
    public status: number,
  ) {
    super(code);
  }
}

async function couponRequest<T>(
  path: string,
  method: 'GET' | 'POST' | 'DELETE' = 'GET',
  body?: unknown,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api/coupons/${path}`, {
      method,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: method === 'GET' ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new CouponServiceError('service_unavailable', 503);
  }
  let data: { success?: boolean; code?: string } & Record<string, unknown> = {};
  try { data = await response.json(); } catch { /* empty body */ }
  if (!response.ok || data.success === false) {
    const code = (typeof data?.code === 'string' ? data.code
      : response.status === 429 ? 'try_later' : 'service_unavailable') as CouponErrorCode;
    throw new CouponServiceError(code, response.status >= 400 ? response.status : 503);
  }
  return data as T;
}

export interface WalletPayload {
  held: WalletEntry[];
}

/** 401 when signed out — callers treat it as "wallet unavailable". */
export function getWallet() {
  return couponRequest<WalletPayload & { success: boolean }>('wallet');
}

export interface EligiblePayload {
  applicable: { coupon: Coupon }[];
  memberRateActive: boolean;
}

export function getEligibleCoupons(input: {
  rentalDays: number;
  pickupDate?: string;
  pickupTime?: string;
  storeCode?: string;
  segment?: string;
}) {
  const params = new URLSearchParams({ rentalDays: String(input.rentalDays) });
  if (input.pickupDate) params.set('pickupDate', input.pickupDate);
  if (input.pickupTime) params.set('pickupTime', input.pickupTime);
  if (input.storeCode) params.set('storeCode', input.storeCode);
  if (input.segment) params.set('segment', input.segment);
  return couponRequest<EligiblePayload & { success: boolean }>(`eligible?${params}`);
}

/** Redeem a customer-facing promotion code — saves to wallet when signed in, else session-only. */
export function redeemCouponCode(code: string) {
  return couponRequest<{ success: boolean; coupon: Coupon }>('redeem', 'POST', { code });
}

/** Select a previously redeemed promotion code for the current search context. */
export function applySessionDiscount(code: string) {
  return couponRequest<{ success: boolean; coupon: Coupon }>('session-discount', 'POST', { code });
}

export function clearSessionDiscount() {
  return couponRequest<{ success: boolean }>('session-discount', 'DELETE');
}

export function getSessionDiscount() {
  return couponRequest<{ success: boolean; discount: Coupon | null }>('session-discount');
}

export interface HomeCouponContext {
  selected: Coupon | null;
  memberRateHint: MemberRateHint | null;
}

export function getHomeCouponContext(lang: RouteLanguage) {
  return couponRequest<HomeCouponContext & { success: boolean }>(`home-context?lang=${encodeURIComponent(lang)}`);
}
