import { reconcileCouponBookings } from '@/integrations/fleetedge/local-rental-adapter';
import { hasDemoIdentity } from '@/server/demo-identity';
import { claimInvitation } from '@/server/campaign-links';
import { recommendOffer } from '@/server/coupon-recommendation';
import { depotDateTime } from '@/modules/rental-search/domain/depot-time';
import { FLEET_STORE_OFFERS } from '@/modules/rental-search/domain/store-offers';
import { NextResponse } from 'next/server';
import { attachRentalCookie, checkRentalRequest, rentalAccess } from '@/server/rental-access';
import { withDemoState } from '@/server/demo-state';
import { RentalError } from '@/modules/reservation/domain/validation';
import {
  applySessionDiscount,
  claimCoupon,
  clearSessionDiscount,
  CouponError,
  listWallet,
  readSessionDiscount,
  redeemCouponCode,
  sessionKeyFor,
} from '@/server/coupon-store';
import { COUPON_CATALOG } from '@/modules/coupon/domain/catalog';
import {
  claimWindowOpen,
  pickupInUseWindow,
  couponStillUsable,
} from '@/modules/coupon/domain/evaluation';
import type { Coupon } from '@/modules/coupon/domain/types';
import { activeHeldCoupons, hasCouponStock, isPublicClaim } from '@/server/coupon-store';
import { localAdaptersEnabled } from '@/server/demo-mode';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Coupon data service (SPEC §8 券数据服务). All reads/writes run server-side;
 * the browser only receives public views of templates and holdings.
 */

const ERROR_STATUS: Record<CouponError['code'], number> = {
  coupon_not_found: 404,
  claim_closed: 410,
  sold_out: 409,
  quota_reached: 409,
  invalid_code: 400,
  auth_required: 401,
};

function couponError(error: unknown) {
  const known = error instanceof CouponError;
  const rental = error instanceof RentalError;
  return NextResponse.json(
    { success: false, code: known ? error.code : rental ? error.code : 'service_unavailable' },
    {
      status: known ? ERROR_STATUS[error.code] : rental ? error.status : 503,
      headers: { 'Cache-Control': 'private, no-store' },
    },
  );
}

function ok(request: Request, result: unknown, access?: Awaited<ReturnType<typeof rentalAccess>>) {
  const response = NextResponse.json(result, { headers: { 'Cache-Control': 'private, no-store' } });
  if (access?.sessionId) attachRentalCookie(response, access);
  return response;
}

async function parseBody(request: Request): Promise<Record<string, unknown>> {
  if (Number(request.headers.get('content-length')) > 20_000) throw new RentalError('invalid_request', 413);
  const text = await request.clone().text();
  if (text.length > 20_000) throw new RentalError('invalid_request', 413);
  let body: Record<string, unknown> = {};
  try { body = text ? JSON.parse(text) : {}; } catch { throw new RentalError('invalid_request', 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new RentalError('invalid_request', 400);
  return body;
}

async function handle(request: Request, context: { params: Promise<{ action: string[] }> }) {
  if (!localAdaptersEnabled()) throw new RentalError('service_unavailable', 503);
  const { action } = await context.params;
  const [resource] = action;
  if (request.method === 'GET') checkRentalRequest(request, `coupons-${resource}`);
  const run = async () => {
    if (request.method !== 'GET') checkRentalRequest(request, `coupons-${resource}`);
    const current = await rentalAccess();
    if (current) reconcileCouponBookings(current);
    const accountId = current?.accountId;

    if (request.method === 'GET' && resource === 'wallet' && action.length === 1) {
      if (!accountId) throw new CouponError('auth_required');
      return ok(request, { success: true, ...listWallet(accountId) });
    }

    // Trip-scoped eligibility for the Apply Discount dialog / rate-details panel.
    if (request.method === 'GET' && ['eligible','recommendation'].includes(resource) && action.length === 1) {
      const access = current;
      const owner = access && sessionKeyFor(access);
      const url = new URL(request.url);
      const rentalDays = Math.max(1, Number(url.searchParams.get('rentalDays')) || 1);
      const pickupDate = url.searchParams.get('pickupDate') ?? '';
      const pickupTime = url.searchParams.get('pickupTime') ?? '10:00';
      const storeCode = url.searchParams.get('storeCode') ?? undefined;
      const segment = url.searchParams.get('segment') ?? undefined;
      const zone = FLEET_STORE_OFFERS.find(o => o.storeCode === storeCode)?.timeZone ?? 'UTC';
      const pickupAtMs = pickupDate ? Date.parse(depotDateTime(pickupDate.slice(0,10), pickupTime, zone)) : 0;
      if (resource === 'recommendation') {
        return ok(request, { success: true, ...recommendOffer(access, rentalDays, pickupAtMs, storeCode) });
      }
      // Trip-window/days always checked; store/segment scope only when offered
      // (unknown → the offer list may still contain a matching line).
      const fits = (coupon: Coupon) => {
        if (coupon.withdrawn || (pickupAtMs && !pickupInUseWindow(coupon, pickupAtMs))) return false;
        const { storeCodes, vehicleSegments, minRentalDays } = coupon.scope;
        if (minRentalDays && rentalDays < minRentalDays) return false;
        if (storeCode && storeCodes && !storeCodes.includes(storeCode)) return false;
        if (segment && vehicleSegments && !vehicleSegments.includes(segment)) return false;
        return true;
      };
      const applicable = owner
        ? activeHeldCoupons(owner)
            .filter((entry) => fits(entry.coupon))
            .map((entry) => ({ coupon: entry.coupon }))
        : [];
      const heldIds = new Set(
        owner ? listWallet(owner).held.map((entry) => entry.coupon.couponId) : [],
      );
      const claimable = COUPON_CATALOG.filter((coupon) => isPublicClaim(coupon) && hasCouponStock(coupon)
        && (!coupon.scope.storeCodes || storeCode)
        && claimWindowOpen(coupon) && couponStillUsable(coupon)
        && !heldIds.has(coupon.couponId)
        && fits(coupon));
      return ok(request, { success: true, applicable, claimable });
    }

    if (resource === 'session-discount' && action.length === 1) {
      const access = request.method === 'GET' ? current : await rentalAccess(true);
      if (!access) throw new CouponError('auth_required');
      const key = sessionKeyFor(access);
      if (request.method === 'GET') {
        const coupon = readSessionDiscount(key);
        return ok(request, { success: true, discount: coupon ?? null }, access);
      }
      if (request.method === 'DELETE') {
        clearSessionDiscount(key);
        return ok(request, { success: true }, access);
      }
      if (request.method === 'POST') {
        const body = await parseBody(request);
        if (typeof body.code !== 'string' || !body.code.trim() || body.code.length > 64) {
          throw new RentalError('invalid_request', 400);
        }
        const coupon = applySessionDiscount(key, body.code);
        return ok(request, { success: true, coupon, promotionCode: coupon.promotionCode }, access);
      }
    }

    if (request.method === 'POST' && ['claim','invitation'].includes(resource) && action.length === 1) {
      const access = await rentalAccess(true);
      if (!access) throw new CouponError('auth_required');
      const body = await parseBody(request);
      if (typeof body.couponId !== 'string' || body.couponId.length > 64) throw new RentalError('invalid_request', 400);
      const owner = sessionKeyFor(access);
      const entry = resource === 'invitation' ? claimInvitation(access, body.couponId) : claimCoupon(owner, body.couponId);
      if (resource === 'claim' && body.select === true) applySessionDiscount(owner, entry.coupon.promotionCode);
      return ok(request, { success: true, coupon: entry.coupon }, access);
    }

    // Typed-code entry point for wallet redeem (signed-in) and session apply (guest).
    if (request.method === 'POST' && ['redeem', 'apply'].includes(resource) && action.length === 1) {
      const body = await parseBody(request);
      if (typeof body.code !== 'string' || !body.code.trim() || body.code.length > 64) {
        throw new RentalError('invalid_request', 400);
      }
      const access = await rentalAccess(true);
      if (!access) throw new CouponError('auth_required');
      const { coupon } = redeemCouponCode(body.code, sessionKeyFor(access));
      // The code also becomes this session's discount context so the next quote reprices.
      applySessionDiscount(sessionKeyFor(access), coupon.promotionCode);
      return ok(request, { success: true, coupon, promotionCode: coupon.promotionCode }, access);
    }

    throw new RentalError('invalid_request', 404);
  };
  if (request.method === 'GET' && !await hasDemoIdentity()) return run();
  return withDemoState(run, { readOnly: request.method === 'GET' });
}

export async function GET(request: Request, context: { params: Promise<{ action: string[] }> }) {
  try { return await handle(request, context); } catch (error) { return couponError(error); }
}
export async function POST(request: Request, context: { params: Promise<{ action: string[] }> }) {
  try { return await handle(request, context); } catch (error) { return couponError(error); }
}
export async function DELETE(request: Request, context: { params: Promise<{ action: string[] }> }) {
  try { return await handle(request, context); } catch (error) { return couponError(error); }
}
