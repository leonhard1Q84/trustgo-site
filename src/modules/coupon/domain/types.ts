import type { Language } from '@/i18n/locales';
import type { OfferInclusion } from '@/modules/rental-search/domain/store-offers';

/**
 * Coupon: a website-channel marketing wrapper around an FE promotional rate.
 * The rate itself stays in FE (`rateQualifier.promotionCode`); the coupon is the
 * claim/hold/redemption credential on the TrustGo channel (SPEC §2.2).
 */
export type CouponDistribution = 'deal' | 'claim' | 'redeem';
export type CouponBenefitType = 'discount' | 'benefit';
export type CouponPerk = Extract<OfferInclusion, 'additional_driver' | 'gps' | 'winter_tyres'>;

export interface CouponBenefit {
  /** Percentage off the rental rate, e.g. 15 = 15% off. */
  percentOff?: number;
  /** Flat amount off the whole rental subtotal, e.g. 20 = $20 off. */
  amountOff?: number;
  /** Non-price benefit carried by the bound rate plan. */
  perk?: CouponPerk;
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
  /** Inclusive ISO instants; evaluated on the service clock. */
  start: string;
  end: string;
}

export interface Coupon {
  couponId: string;
  distribution: CouponDistribution;
  benefitType: CouponBenefitType;
  benefit: CouponBenefit;
  /** FE rateQualifier.promotionCode this coupon injects into pricing. */
  promotionCode: string;
  allowGuest?: boolean;
  /** Rate-layer code shown alongside the coupon layer for deal campaigns (BR-006). */
  rateCode?: string;
  /** Automatic grant hook: currently only the new-customer welcome pack. */
  autoGrant?: 'new_customer';
  claimWindow: CouponWindow;
  /** The scheduled pick-up instant must fall inside this window (BR-003). */
  useByPickup: CouponWindow;
  scope: CouponScope;
  /** Max holdings per account (BR-002, default 1). */
  claimQuota: number;
  /** Total claimable inventory; undefined = unlimited. */
  stock?: number;
  /** Operational withdrawal: untouched holds turn invalid (BR-010). */
  withdrawn?: boolean;
  names: Record<Language, string>;
  /** Short title beside the separately displayed discount on the home ticket. */
  teaserTitles?: Record<Language, string>;
  benefitLabels: Record<Language, string>;
  /** One-line key-condition summary shown on the card. */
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
  expires?: number;
  /** Reservation the coupon is locked to (in_use / used). */
  bookingCode?: string;
  invalidReason?: 'withdrawn' | 'window_closed';
}

/** Public wallet entry: holding joined with its template. */
export interface WalletEntry {
  holding: UserCoupon;
  coupon: Coupon;
}

export type ClaimState = 'claimable' | 'claimed' | 'sold_out' | 'closed';

export interface ClaimableEntry {
  coupon: Coupon;
  state: ClaimState;
  /** How many times this account already holds the template. */
  heldCount: number;
}

/** A coupon reference carried by a rate quote and a reservation. */
export interface CouponQuoteRef {
  channel?: string;
  couponId: string;
  promotionCode: string;
  names: Record<Language, string>;
  benefitLabels: Record<Language, string>;
  /** Undiscounted daily rate before this coupon, for the strikethrough/negative line. */
  originalPricePerDay: number;
  benefitType: CouponBenefitType;
  perk?: CouponPerk;
}

/** Booking-level coupon record (SPEC §5 报价券引用). */
export interface BookingCouponRef extends CouponQuoteRef {
  userCouponId?: string;
  /** Rate-subtotal discount applied to this reservation (excl. tax). */
  discountAmount: number;
}

/** Search-level discount context produced by the server for the current trip. */
export interface AppliedCouponContext {
  coupon: Coupon;
  source: 'explicit' | 'session' | 'held' | 'public';
  userCouponId?: string;
}

/** Offer-level applicability input for coupon evaluation. */
export interface OfferCouponInput {
  offerId: string;
  storeCode: string;
  vehicleId: string;
}

/** A running campaign on the /deals hub (SPEC §3.2–§3.3). */
export interface DealCampaign {
  slug: string;
  /** deal = auto-applied public promo; claim = claim-to-wallet cards. */
  kind: 'deal' | 'claim';
  couponIds: string[];
  titles: Record<Language, string>;
  subtitles: Record<Language, string>;
  /** One-line conditions summary under the headline. */
  summaries: Record<Language, string>;
  terms: Record<Language, string[]>;
  /** Local hero/card photography path under /public/images. */
  heroImage: string;
  /** Short high-impact offer callout for card badges & hero highlight (e.g. "15% OFF"). */
  highlightLabels: Record<Language, string>;
  /** Optional destination anchor for hub grouping. */
  featured?: boolean;
}
