export type {
  BookingCouponRef,
  ClaimableEntry,
  ClaimState,
  Coupon,
  CouponBenefit,
  CouponQuoteRef,
  CouponScope,
  DealCampaign,
  UserCoupon,
  UserCouponStatus,
  WalletEntry,
} from './domain/types';
export { COUPON_CATALOG, DEAL_CAMPAIGNS, findCouponByCode, getCampaign, getCampaignSlugForCoupon, getCouponById } from './domain/catalog';
export {
  claimWindowOpen,
  couponAppliesToOffer,
  couponDailyRate,
  couponDiscountTotal,
  pickupInUseWindow,
  couponStillUsable,
} from './domain/evaluation';
