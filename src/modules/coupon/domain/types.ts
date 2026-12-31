import type { Language } from '@/i18n/locales';

/**
 * Promotion code & Member rate domain types.
 * Pricing rules stay in FleetEdge channel control (`strategyCode`);
 * the website only keeps the channel-level marketing wrapper and reference.
 */
export type CouponDistribution = 'deal' | 'redeem';
export type CouponAudience = 'public' | 'member' | 'returning';

export type CouponUsageValidity =
  | { type: 'fixed'; start: string; end: string }
  | { type: 'relative'; days: number }
  | { type: 'unlimited' };

export interface CouponBenefit {
  /** Percentage off the rental rate, e.g. 15 = 15% off. */
  percentOff?: number;
  /** Flat amount off the whole rental subtotal, e.g. 20 = $20 off. */
  amountOff?: number;
}

export interface CouponScope {
  /** Pick-up depot restriction (store codes). Missing = all depots. */
  storeCodes?: string[];
  /** Vehicle group restriction (FleetVehicle.segment). Missing = all groups. */
  vehicleSegments?: string[];
  /** Minimum rental length in rental days. */
  minRentalDays?: number;
}

export interface CouponWindow {
  /** Inclusive ISO start instant; evaluated on the service clock. */
  start: string;
  /** Inclusive ISO end instant; omitted for open-ended deals. */
  end?: string;
}

export interface Coupon {
  couponId: string;
  distribution: CouponDistribution;
  audience: CouponAudience;
  benefit: CouponBenefit;
  /** Internal FE strategy / promotion code mapped at quote time. Never expose publicly. */
  promotionCode: string;
  /** Whether guests may redeem/hold this promotion code in session. Always false for member-only offers. */
  allowGuest?: boolean;
  /** Redemption / deal active window. */
  claimWindow: CouponWindow;
  /** Pick-up instant eligibility window; omitted end = open-ended. */
  useByPickup: CouponWindow;
  /** Optional independent usage validity (fixed / relative N days / unlimited). */
  usageValidity?: CouponUsageValidity;
  scope: CouponScope;
  /** Max holdings per account or guest session (default 1). */
  claimQuota: number;
  /** Total redeemable inventory for promotion codes; undefined = unlimited or deal. */
  stock?: number;
  /** Operational pause / withdrawal flag. */
  withdrawn?: boolean;
  names: Record<Language, string>;
  /** Short search-box hint (<=40 chars) for member rates only. Never include internal/redemption codes. */
  searchHint?: Partial<Record<Language, string>>;
  benefitLabels: Record<Language, string>;
  /** One-line key-condition summary shown on cards and status bars. */
  summary: Record<Language, string>;
  /** Full Terms & Conditions lines (Type 4 copy, per language). */
  terms: Record<Language, string[]>;
}

export type UserCouponStatus = 'active' | 'in_use' | 'used' | 'expired' | 'invalid';

export interface UserCoupon {
  userCouponId: string;
  accountId: string;
  couponId: string;
  status: UserCouponStatus;
  claimedAt: string;
  channel?: string;
  /** Holding expiry in UTC ms (guest session cap, fixed end, or claimedAt + N days). */
  expires?: number;
  /** Reservation the promotion code is locked to (in_use / used). */
  bookingCode?: string;
  invalidReason?: 'withdrawn' | 'window_closed';
}

/** Public wallet entry: redeemed holding joined with its template. */
export interface WalletEntry {
  holding: UserCoupon;
  coupon: Coupon;
}

/** Public-safe search-box member rate hint (contains zero internal codes or names). */
export interface MemberRateHint {
  headline: string;
  discountLabel?: string;
  isFallback: boolean;
}

/** Offer reference carried by a rate quote. */
export interface CouponQuoteRef {
  channel?: string;
  couponId: string;
  distribution: CouponDistribution;
  audience: CouponAudience;
  benefit?: CouponBenefit;
  promotionCode: string;
  names: Record<Language, string>;
  benefitLabels: Record<Language, string>;
  summary: Record<Language, string>;
  terms: Record<Language, string[]>;
  /** Undiscounted daily rate before this offer, for strikethrough and savings display. */
  originalPricePerDay: number;
}

/** Booking-level offer record. */
export interface BookingCouponRef extends CouponQuoteRef {
  userCouponId?: string;
  /** Rate-subtotal discount applied to this reservation (excl. tax). */
  discountAmount: number;
}

/** Search-level discount context produced by the server for the current trip. */
export interface AppliedCouponContext {
  coupon: Coupon;
  source: 'explicit' | 'session' | 'held' | 'member';
  userCouponId?: string;
}

/** Offer-level applicability input for evaluation. */
export interface OfferCouponInput {
  offerId: string;
  storeCode: string;
  vehicleId: string;
}
