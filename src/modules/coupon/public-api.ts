export type {
  AppliedCouponContext,
  BookingCouponRef,
  Coupon,
  CouponAudience,
  CouponBenefit,
  CouponDistribution,
  CouponQuoteRef,
  CouponScope,
  CouponUsageValidity,
  CouponWindow,
  MemberRateHint,
  OfferCouponInput,
  UserCoupon,
  UserCouponStatus,
  WalletEntry,
} from './domain/types';
export {
  COUPON_CATALOG,
  findCouponByCode,
  findCouponByRedemptionCode,
  getCouponById,
  getRedemptionCodesForCoupon,
} from './domain/catalog';
export {
  applyCouponToOffers,
  chooseBestCoupon,
  claimWindowOpen,
  computeHoldingExpiryMs,
  couponAppliesToOffer,
  couponDailyRate,
  couponDiscountTotal,
  couponStillUsable,
  isUnlimitedOffer,
  pickupInUseWindow,
} from './domain/evaluation';
export {
  activeMemberRates,
  getSearchMemberRateHint,
  isMemberRate,
  memberRateActive,
} from './domain/member-rate';
