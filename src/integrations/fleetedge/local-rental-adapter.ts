import { randomInt, randomUUID, createHash } from 'node:crypto';
import { getVehicleById } from '@/modules/rental-search/domain/fleet-data';
import { applyOfferToVehicle, getStoreOffer } from '@/modules/rental-search/domain/store-offers';
import { getAvailableStoreOffers, validateSearch } from '@/modules/rental-search/domain/availability';
import { depotDateTime } from '@/modules/rental-search/domain/depot-time';
import { getRentalDays, type SearchFormState } from '@/modules/rental-search/domain/search-form';
import { calculateRatePricing, STANDARD_INSURANCE_PACKAGES } from '@/modules/rate-details/application/rate-service';
import { calculateEquipmentCost, type SpecialEquipmentSelection } from '@/modules/rate-details/domain/equipment';
import type { InsurancePackageId, RentalTripDetails } from '@/modules/rate-details/domain/types';
import type { DriverDetails } from '@/modules/reservation/domain/types';
import type { BookingRecord } from '@/modules/booking-management/domain/types';
import { canPayBooking, estimateCancellation } from '@/modules/booking-management/domain/lifecycle';
import { RentalError, normalizeLicenseCountry, validateDriver, validateEquipment } from '@/modules/reservation/domain/validation';
import { routeToLanguage, type RouteLanguage } from '@/i18n/locales';
import type {AccountCreationConsent, CheckoutAccountSelection} from '@/modules/customer-account/domain/account.types';
import {checkoutAccountConsent} from '@/modules/customer-account/domain/checkout-account';
import { readLocalPaymentScenario } from '@/modules/checkout/domain/local-payment-scenario';
import { confirmLocalPayment, localPaymentResult } from './local-payment';
import { throwLocalBookingFault } from './local-booking-faults';
import { localAdaptersEnabled, localQuoteLifetimeMs } from '@/server/demo-mode';
import { demoState } from '@/server/demo-state';
import { poiCatalog } from '@/modules/destination-search/poi-catalog';
import { getStoreByCode } from '@/modules/destination-search/store-directory';
import { readDemoQuote, signDemoQuote, type DemoQuote } from './demo-quote';
import { findCouponByCode } from '@/modules/coupon/domain/catalog';
import { couponAppliesToOffer, couponDailyRate, couponDiscountTotal } from '@/modules/coupon/domain/evaluation';
import { isMemberRate, memberRateActive } from '@/modules/coupon/domain/member-rate';
import type { CouponQuoteRef } from '@/modules/coupon/domain/types';
import { sessionKeyFor, markCouponInUse, markCouponUsed, releaseCouponFromBooking } from '@/server/coupon-store';

const CONFIRMATION_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

function generateConfirmationCode(existing: Map<string, unknown>): string {
  for (let attempt = 0; attempt < 64; attempt += 1) {
    let letters = '';
    for (let i = 0; i < 3; i += 1) {
      letters += CONFIRMATION_LETTERS[randomInt(CONFIRMATION_LETTERS.length)];
    }
    const digits = String(randomInt(10_000)).padStart(4, '0');
    const code = `${letters}${digits}`;
    if (!existing.has(code)) return code;
  }
  throw new RentalError('service_unavailable', 503);
}

export interface RentalAccess { sessionId: string; accountId?: string }
export interface CreateReservationInput {
  rateDetailsId: string;
  insuranceId: InsurancePackageId;
  equipment: SpecialEquipmentSelection;
  driver: DriverDetails;
  idempotencyKey: string;
  accountCreation?: CheckoutAccountSelection;
}
type RateDetails = { vehicle: NonNullable<ReturnType<typeof getVehicleById>>; trip: RentalTripDetails; search: SearchFormState };
type StoredBooking = { booking: BookingRecord; owner: RentalAccess; authorized: Set<string>; expires: number;
  accountConsent?: AccountCreationConsent; localPaymentSettlesAt?: number };
interface RentalState {
  rates: Map<string, { details: RateDetails; expires: number }>;
  bookings: Map<string, StoredBooking>;
  operations: Map<string, { fingerprint: string; bookingId: string; expires: number; errorCode?: string; errorStatus?: number }>;
}
const globalState = globalThis as typeof globalThis & { __trustgoRentalState?: RentalState };
const state = demoState('rental', globalState.__trustgoRentalState ??= {
  rates: new Map(), bookings: new Map(), operations: new Map(),
}, (): RentalState => ({ rates: new Map(), bookings: new Map(), operations: new Map() }));
const HOLD_TTL = 15 * 60_000;
const RETENTION = 7 * 86_400_000;

export function assertLocalRentalEnabled() {
  if (!localAdaptersEnabled() && process.env.TRUSTGO_RENTAL_MODE !== 'local') {
    throw new RentalError('service_unavailable', 503);
  }
}

function prune(now = Date.now()) {
  for (const [key, value] of state.rates) if (value.expires + 86_400_000 <= now) state.rates.delete(key);
  for (const [key, value] of state.bookings) if (value.expires <= now) state.bookings.delete(key);
  for (const [key, value] of state.operations) if (value.expires <= now) state.operations.delete(key);
}

function buildRateDetails(form: SearchFormState, offerId: string, lang: RouteLanguage, issued = Date.now(), expires = issued + localQuoteLifetimeMs(), promotionCode?: string): RateDetails {
  assertLocalRentalEnabled();
  validateSearch(form);
  form = { ...form, licenseCountry: normalizeLicenseCountry(form.licenseCountry) };
  const offer = getAvailableStoreOffers(form, issued).find(o => o.offerId === offerId);
  const base = offer && getVehicleById(offer.vehicleId);
  if (!offer || !base) throw new RentalError('rate_unavailable', 404);
  // Use the selected depot's IANA zone; FE owns real rental-day billing.
  const pickup = depotDateTime(form.pickupDate, form.pickupTime, offer.timeZone);
  const dropoff = depotDateTime(form.returnDate, form.returnTime, offer.timeZone);
  if (Date.parse(pickup) <= issued || Date.parse(dropoff) <= Date.parse(pickup)) {
    throw new RentalError('invalid_search', 400);
  }
  const checkedAt = issued;
  // Use catalog names, not the user's search text, in the portable public quote.
  const canonicalLocation = (location: SearchFormState['pickup']) => {
    const poi = poiCatalog.find(p => p.poiId === location.poiId);
    const store = location.storeCode ? getStoreByCode(location.storeCode) : undefined;
    const names = poi?.localizedNames ?? store?.localizedNames;
    const labels = Object.values(names ?? offer.storeNames).flatMap(name => [name, name.replace(/^TrustGo-/, '')]);
    return { ...location, label: labels.includes(location.label) ? location.label
      : (names ?? offer.storeNames)[routeToLanguage(lang)] };
  };
  form = { ...form, pickup: canonicalLocation(form.pickup),
    dropoff: form.differentReturn ? canonicalLocation(form.dropoff) : { label: '' } };
  const trip: RentalTripDetails = {
    pickupLocation: offer.storeNames[routeToLanguage(lang)], returnLocation: offer.storeNames[routeToLanguage(lang)],
    pickupDateTime: pickup, returnDateTime: dropoff,
    rentalDays: getRentalDays(form.pickupDate, form.returnDate, form.pickupTime, form.returnTime),
    driverAge: form.driverAge, licenseCountry: form.licenseCountry,
    pickupStoreCode: offer.storeCode, returnStoreCode: offer.storeCode,
    timeZone: offer.timeZone, offerId, rateExpiresAt: new Date(expires).toISOString(),
    rateCheckedAt: new Date(checkedAt).toISOString(),
  };
  const vehicle = applyOfferToVehicle(base, offer, routeToLanguage(lang));
  // Single channel-control strategy code: reprice this offer line only when strictly cheaper.
  const coupon = findCouponByCode(promotionCode);
  if (coupon && couponAppliesToOffer(coupon,
    { offerId: offer.offerId, storeCode: offer.storeCode, vehicleId: offer.vehicleId, segment: base.segment },
    { pickupAtMs: Date.parse(pickup), rentalDays: trip.rentalDays })) {
    const discountedPrice = coupon.benefit.amountOff
      ? Math.round(Math.max(0, vehicle.pricePerDay - coupon.benefit.amountOff / trip.rentalDays) * 100) / 100
      : couponDailyRate(coupon, vehicle.pricePerDay);
    if (discountedPrice < vehicle.pricePerDay) {
      const ref: CouponQuoteRef = {
        couponId: coupon.couponId,
        distribution: coupon.distribution,
        audience: coupon.audience,
        benefit: coupon.benefit,
        promotionCode: coupon.promotionCode,
        names: coupon.names,
        benefitLabels: coupon.benefitLabels,
        summary: coupon.summary,
        terms: coupon.terms,
        originalPricePerDay: vehicle.pricePerDay,
      };
      vehicle.pricePerDay = discountedPrice;
      trip.coupon = ref;
    }
  }
  return { vehicle, trip, search: form };
}

function catalogVersion(details: RateDetails) {
  return createHash('sha256').update(JSON.stringify(details.vehicle)).digest('base64url');
}

export function createRateDetails(form: SearchFormState, offerId: string, lang: RouteLanguage, promotionCode?: string, channel?: string): RateDetails {
  const details = buildRateDetails(form, offerId, lang, undefined, undefined, promotionCode);
  if (details.trip.coupon) details.trip.coupon.channel = channel;
  details.trip.rateDetailsId = signDemoQuote({ form: details.search, offerId, lang,
    issued: Date.parse(details.trip.rateCheckedAt!), expires: Date.parse(details.trip.rateExpiresAt!),
    catalog: catalogVersion(details), promotionCode, channel });
  return details;
}

function portableRate(id: string): { details: RateDetails; expires: number } | undefined {
  if (typeof id !== 'string' || !id.startsWith('dq1.')) return undefined;
  const quote: DemoQuote = readDemoQuote(id);
  let details: RateDetails;
  try { details = buildRateDetails(quote.form, quote.offerId, quote.lang, quote.issued, quote.expires, quote.promotionCode); }
  catch { throw new RentalError('rate_expired', 410); }
  if (details.trip.coupon) details.trip.coupon.channel = quote.channel;
  // A catalog change invalidates an old quote rather than changing its agreed price.
  if (catalogVersion(details) !== quote.catalog) throw new RentalError('rate_expired', 410);
  details.trip.rateDetailsId = id;
  return { details, expires: quote.expires };
}

export function getRateDetails(id: string): RateDetails {
  assertLocalRentalEnabled();
  const rate = portableRate(id) ?? state.rates.get(id);
  if (!rate || rate.expires <= Date.now()) throw new RentalError('rate_expired', 410);
  return structuredClone(rate.details);
}

/** Expired public snapshots are display-only: the existing expiry dialog can requery them. */
export function getRateDetailsForDisplay(id: string, lang?: RouteLanguage): RateDetails {
  assertLocalRentalEnabled();
  const rate = portableRate(id) ?? state.rates.get(id);
  if (!rate) throw new RentalError('rate_expired', 410);
  const details = structuredClone(rate.details);
  details.trip.rateCheckedAt = new Date(Date.now()).toISOString();
  const offer = lang && getStoreOffer(details.trip.offerId);
  if (offer && lang) {
    const name = offer.storeNames[routeToLanguage(lang)];
    details.vehicle.supplier.name = name;
    details.trip.pickupLocation = name;
    if (details.trip.returnStoreCode === offer.storeCode) details.trip.returnLocation = name;
  }
  return details;
}

function authorized(record: StoredBooking, access: RentalAccess) {
  return record.owner.sessionId === access.sessionId || record.authorized.has(access.sessionId)
    || Boolean(access.accountId && record.owner.accountId === access.accountId);
}

/** SPEC SC-006/BR-007: keep the held coupon's state in step with its booking. */
function syncCouponLifecycle(record: StoredBooking) {
  const coupon = record.booking.coupon;
  if (!coupon?.userCouponId) return;
  if (record.booking.status === 'CONFIRMED' && record.booking.paymentStatus === 'paid') {
    markCouponUsed(coupon.userCouponId);
  } else if (record.booking.status === 'CANCELLED') {
    releaseCouponFromBooking(coupon.userCouponId, record.booking.confirmationCode);
  }
}

function reconcile(record: StoredBooking, now = Date.now()): BookingRecord {
  const booking = record.booking;
  if (record.localPaymentSettlesAt !== undefined && record.localPaymentSettlesAt <= now
    && booking.status === 'PENDING_PAYMENT' && ['processing', 'unknown'].includes(booking.paymentStatus ?? '')) {
    confirmLocalPayment(booking);
    delete record.localPaymentSettlesAt;
  }
  if (booking.status === 'PENDING_PAYMENT' && Date.parse(booking.paymentDeadline ?? '') <= now
    && !['paid', 'processing', 'unknown'].includes(booking.paymentStatus ?? 'unpaid')) {
    booking.status = 'CANCELLED';
    booking.closureReason = 'payment_timeout';
    booking.refundStatus = 'not_required';
  }
  // Only the local adapter simulates refunds. Production must reconcile the
  // payment provider callback instead of inferring settlement from elapsed time.
  if (booking.refundStatus === 'processing' && booking.cancellation
    && Date.parse(booking.cancellation.cancelledAt) + 5_000 <= now) booking.refundStatus = 'refunded';
  syncCouponLifecycle(record);
  return booking;
}

function findAuthorized(id: string, access: RentalAccess): StoredBooking {
  assertLocalRentalEnabled();
  throwLocalBookingFault(id);
  prune();
  const record = state.bookings.get(id.trim().toUpperCase());
  if (!record || !authorized(record, access)) throw new RentalError('booking_not_found', 404);
  reconcile(record);
  return record;
}

export function readBooking(id: string, access: RentalAccess): BookingRecord {
  return structuredClone(findAuthorized(id, access).booking);
}

export function reconcileCouponBookings(access: RentalAccess) {
  for (const record of state.bookings.values()) {
    if (record.booking.coupon?.userCouponId && record.booking.status === 'PENDING_PAYMENT'
      && authorized(record, access)) reconcile(record);
  }
}

export function hasCompletedRental(access: RentalAccess) {
  return !!access.accountId && [...state.bookings.values()].some(record =>
    record.owner.accountId === access.accountId && record.expires > Date.now() && record.booking.status === 'COMPLETED');
}

export function listBookings(access: RentalAccess): BookingRecord[] {
  assertLocalRentalEnabled();
  prune();
  return [...state.bookings.values()].filter(r => authorized(r, access))
    .map(r => structuredClone(reconcile(r))).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Guest lookup lists only grants held by this session, never account-wide access. */
export function listSessionBookings(access: RentalAccess): BookingRecord[] {
  if (!access.sessionId) return [];
  return listBookings({ sessionId: access.sessionId });
}

export function lookupBooking(id: string, surname: string, access: RentalAccess): BookingRecord {
  assertLocalRentalEnabled();
  if (surname.trim()) throwLocalBookingFault(id);
  prune();
  const record = state.bookings.get(id.trim().toUpperCase());
  if (!record || !surname.trim() || record.booking.driver.lastName.normalize('NFKC').toLocaleLowerCase()
    !== surname.trim().normalize('NFKC').toLocaleLowerCase()) throw new RentalError('booking_not_found', 404);
  record.authorized.add(access.sessionId);
  // Linking to an account requires the same surname verification as guest access.
  if (access.accountId && !record.owner.accountId) record.owner.accountId = access.accountId;
  return structuredClone(reconcile(record));
}

function operationKey(action: string, access: RentalAccess, key: string) {
  if (typeof key !== 'string' || !/^[\w-]{16,100}$/.test(key)) throw new RentalError('invalid_request', 400);
  return `${access.accountId ?? access.sessionId}:${action}:${key}`;
}
function fingerprint(value: unknown) { return createHash('sha256').update(JSON.stringify(value)).digest('hex'); }

export function createReservation(input: CreateReservationInput, access: RentalAccess): BookingRecord {
  assertLocalRentalEnabled();
  prune();
  const driver = validateDriver(input.driver);
  let accountConsent: AccountCreationConsent | undefined;
  try { accountConsent = access.accountId ? undefined : checkoutAccountConsent(input.accountCreation); }
  catch { throw new RentalError('invalid_request', 400); }
  const equipment = validateEquipment(input.equipment);
  const insurance = STANDARD_INSURANCE_PACKAGES.find(p => p.id === input.insuranceId);
  if (!insurance) throw new RentalError('invalid_request', 400);
  const key = operationKey('reserve', access, input.idempotencyKey);
  const hash = fingerprint({ ...input, driver, equipment });
  const previous = state.operations.get(key);
  if (previous) {
    if (previous.fingerprint !== hash) throw new RentalError('submission_changed');
    return readBooking(previous.bookingId, access);
  }
  const { vehicle, trip, search } = getRateDetails(input.rateDetailsId);
  // Recheck time and sellability at Reserve, even while the quote TTL is valid.
  if (Date.parse(trip.pickupDateTime) <= Date.now()) throw new RentalError('rate_unavailable', 409);
  if (!getAvailableStoreOffers(search).some(offer => offer.offerId === trip.offerId)) {
    throw new RentalError('rate_unavailable', 409);
  }
  if (driver.licenseCountry !== trip.licenseCountry) throw new RentalError('driver_changed');
  for (const booking of listBookings(access)) {
    if (['CONFIRMED', 'PENDING_PAYMENT', 'ACTIVE_RENTAL'].includes(booking.status)
      && Date.parse(booking.trip.pickupDateTime) < Date.parse(trip.returnDateTime)
      && Date.parse(booking.trip.returnDateTime) > Date.parse(trip.pickupDateTime)) {
      throw new RentalError('booking_conflict');
    }
  }
  const pricing = calculateRatePricing(vehicle, trip, input.insuranceId, calculateEquipmentCost(equipment, trip.rentalDays));
  const confirmationCode = generateConfirmationCode(state.bookings);
  const bookingOrderNumber = `TG-${new Date().getUTCFullYear()}-${randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`;
  const booking: BookingRecord = { confirmationCode, bookingOrderNumber, status: 'PENDING_PAYMENT', vehicle, trip, driver,
    insurance, equipment, pricing, paymentTransactionId: '', paymentStatus: 'unpaid', paidAmount: 0,
    createdAt: new Date().toISOString(), paymentDeadline: new Date(Math.min(Date.now() + HOLD_TTL, Date.parse(trip.pickupDateTime))).toISOString(),
    accountCreationStatus: accountConsent ? 'pending' : 'not_requested' };
  // The quote's offer rides into the reservation; member rates re-verify session, promo codes lock holdings.
  if (trip.coupon) {
    const template = findCouponByCode(trip.coupon.promotionCode);
    if (!template) throw new RentalError('rate_expired', 410);
    if (isMemberRate(template)) {
      if (!access.accountId || !memberRateActive(template)) {
        throw new RentalError('rate_expired', 410);
      }
      booking.coupon = {
        ...trip.coupon,
        discountAmount: couponDiscountTotal(template, trip.coupon.originalPricePerDay, trip.rentalDays),
      };
    } else {
      const held = markCouponInUse(sessionKeyFor(access), template.couponId, confirmationCode);
      if (!held) throw new RentalError('rate_expired', 410);
      booking.coupon = {
        ...trip.coupon,
        userCouponId: held.userCouponId,
        discountAmount: couponDiscountTotal(template, trip.coupon.originalPricePerDay, trip.rentalDays),
      };
    }
  }
  const expires = Date.now() + RETENTION;
  state.bookings.set(confirmationCode, { booking, owner: { ...access }, authorized: new Set(), expires, accountConsent });
  state.operations.set(key, { fingerprint: hash, bookingId: confirmationCode, expires });
  return structuredClone(booking);
}

export function checkoutAccountContext(id: string, access: RentalAccess) {
  const record = findAuthorized(id, access);
  if (!record.accountConsent || record.booking.paymentStatus !== 'paid'
    || record.booking.accountCreationStatus === 'created' || record.booking.accountCreationStatus === 'not_requested') return null;
  return {email: record.booking.driver.email, consent: record.accountConsent,
    requestId: `checkout:${record.booking.confirmationCode}`};
}

export function recordCheckoutAccountResult(id: string, access: RentalAccess, status: BookingRecord['accountCreationStatus']) {
  findAuthorized(id, access).booking.accountCreationStatus = status;
}

export function payBooking(id: string, key: string, access: RentalAccess, scenarioInput?: unknown): BookingRecord {
  const record = findAuthorized(id, access);
  const scenario = readLocalPaymentScenario(scenarioInput);
  const operation = operationKey(`payment:${record.booking.confirmationCode}`, access, key);
  const hash = fingerprint({ id: record.booking.confirmationCode, scenario });
  const previous = state.operations.get(operation);
  if (previous) {
    if (previous.fingerprint !== hash) throw new RentalError('submission_changed');
    if (previous.errorCode) throw new RentalError(previous.errorCode, previous.errorStatus);
    return structuredClone(record.booking);
  }
  if (record.booking.paymentStatus === 'paid' && record.booking.status === 'CONFIRMED') return structuredClone(record.booking);
  if (!canPayBooking(record.booking)) throw new RentalError('order_not_payable');
  const result = localPaymentResult(scenario);
  record.booking.paymentStatus = result.paymentStatus;
  if (result.paymentStatus === 'paid') confirmLocalPayment(record.booking);
  syncCouponLifecycle(record);
  if (['processing', 'unknown'].includes(result.paymentStatus)) record.localPaymentSettlesAt = Date.now() + 10_000;
  state.operations.set(operation, { fingerprint: hash, bookingId: record.booking.confirmationCode,
    expires: record.expires, errorCode: result.errorCode, errorStatus: result.errorStatus });
  if (result.errorCode) throw new RentalError(result.errorCode, result.errorStatus);
  return structuredClone(record.booking);
}

export function previewCancellation(id: string, access: RentalAccess) {
  return estimateCancellation(findAuthorized(id, access).booking);
}

export function cancelReservation(id: string, input: { reason: string; version: string; idempotencyKey: string }, access: RentalAccess) {
  const record = findAuthorized(id, access);
  const operation = operationKey(`cancel:${id}`, access, input.idempotencyKey);
  const hash = fingerprint(input);
  const previous = state.operations.get(operation);
  if (previous) {
    if (previous.fingerprint !== hash) throw new RentalError('submission_changed');
    return structuredClone(record.booking);
  }
  if (!['bm_reason_plans', 'bm_reason_price', 'bm_reason_transport', 'bm_reason_mistake',
    'bm_reason_emergency', 'bm_reason_other'].includes(input.reason)) throw new RentalError('invalid_request', 400);
  const estimate = previewCancellation(id, access);
  if (input.version !== estimate.version) throw new RentalError('cancellation_changed');
  record.booking.status = 'CANCELLED';
  record.booking.closureReason = 'customer_cancelled';
  record.booking.refundStatus = estimate.refundAmount > 0 ? 'processing' : 'not_required';
  record.booking.cancellation = { cancelledAt: new Date().toISOString(), reason: input.reason,
    refundAmount: estimate.refundAmount, penaltyAmount: estimate.penaltyAmount };
  syncCouponLifecycle(record);
  state.operations.set(operation, { fingerprint: hash, bookingId: id, expires: record.expires });
  return structuredClone(record.booking);
}
