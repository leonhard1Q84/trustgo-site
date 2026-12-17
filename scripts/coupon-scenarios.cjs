/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');

module.exports = function couponScenarios({ test, rejects, rental, access, form, input, key, vehicles, offers }) {
  const store = require('../src/server/coupon-store.ts');
  const links = require('../src/server/campaign-links.ts');
  const { recommendOffer } = require('../src/server/coupon-recommendation.ts');
  const { resolveSearchCoupon, resolveRatePromotionCode } = require('../src/server/coupon-context.ts');
  const { addDays } = require('../src/modules/rental-search/domain/search-form.ts');
  const { createHash } = require('node:crypto');
  const originalNow = Date.now;
  const previous = process.env.TRUSTGO_CAMPAIGN_LINKS;
  const digest = code => createHash('sha256').update(code).digest('hex');
  Date.now = () => Date.parse('2026-12-17T00:00:00Z');
  const config = { couponId: 'cpn-travel-20', channel: 'email', audience: 'public', single: true };
  process.env.TRUSTGO_CAMPAIGN_LINKS = JSON.stringify({
    [digest('personal')]: config,
    [digest('disabled')]: { ...config, disabled: true },
    [digest('old')]: { ...config, ends: '2026-12-01T00:00:00Z' },
  });
  const trip = { rentalDays: 4, pickupAtMs: Date.now() + 5 * 86400000 };
  const search = (actor, promoParam, rentalDays = 4) => resolveSearchCoupon({
    access: actor, offers: offers(form()), vehicles, trip: {...trip, rentalDays}, promoParam,
  });
  try {
    test('homepage recommends a single eligible offer, with no fallback outside its window', () => {
      assert.equal(recommendOffer(null, 3, trip.pickupAtMs).offer.promotionCode, 'SPRING15');
      assert.equal(recommendOffer(null, 4, trip.pickupAtMs, 'US-LAX-01').offer.promotionCode, 'LAXSUV15');
      assert.equal(recommendOffer(null, 1, trip.pickupAtMs).offer, null);
      assert.equal(recommendOffer(null, 3, Date.parse('2028-01-01')).offer, null);
    });
    test('guest eligibility, welcome issuance and confidential code redemption are independent', () => {
      const guest = store.sessionKeyFor(access());
      const member = key();
      rejects(() => store.claimCoupon(guest, 'cpn-free-gps'), 'auth_required');
      rejects(() => store.claimCoupon(member, 'cpn-welcome-12'), 'coupon_not_found');
      rejects(() => store.claimCoupon(member, 'cpn-travel-20'), 'coupon_not_found');
      for (const code of ['WELCOME12', 'TG20', 'FREEGPS']) {
        rejects(() => store.redeemCouponCode(code, guest), 'invalid_code');
        rejects(() => store.applySessionDiscount(guest, code), 'invalid_code');
      }
      store.grantWelcomePack(member);
      store.grantWelcomePack(member);
      assert.equal(store.listWallet(member).held.length, 1);
      assert.equal(store.listWallet(member).claimable.some(e => e.coupon.distribution === 'redeem' || e.coupon.autoGrant), false);
      assert.equal(recommendOffer({accountId: member, sessionId: key()}, 2, trip.pickupAtMs).offer.promotionCode, 'WELCOME12');
    });
    test('anonymous claim survives sign-in once without double issuance', () => {
      const actor = access();
      const owner = store.sessionKeyFor(actor);
      const member = key();
      const claim = store.claimCoupon(owner, 'cpn-lax-suv-15');
      store.applySessionDiscount(owner, claim.coupon.promotionCode);
      assert.equal(search(actor).context.coupon.promotionCode, 'LAXSUV15');
      assert.ok(search(actor).offers.some(o => !o.couponApplied));
      store.saveGuestCoupons(actor.sessionId, member);
      store.saveGuestCoupons(actor.sessionId, member);
      assert.equal(store.activeHeldCoupons(owner).length, 0);
      assert.equal(store.activeHeldCoupons(member)[0].holding.userCouponId, claim.holding.userCouponId);
      assert.equal(store.readSessionDiscount(member).promotionCode, 'LAXSUV15');
    });
    test('public direct and campaign searches agree, cash beats GPS, removal persists', () => {
      const actor = { ...access(), accountId: key() };
      store.claimCoupon(actor.accountId, 'cpn-free-gps');
      assert.equal(search(actor).context.coupon.promotionCode, 'SPRING15');
      assert.equal(search(null).offers[0].pricePerDay, search(null, 'SPRING15').offers[0].pricePerDay);
      assert.notEqual(search(null, 'TG20').context.coupon.promotionCode, 'TG20');
      store.applySessionDiscount(actor.accountId, 'FREEGPS');
      assert.equal(search(actor).context.coupon.promotionCode, 'FREEGPS');
      store.clearSessionDiscount(actor.accountId);
      assert.equal(search(actor), undefined);
      assert.equal(resolveRatePromotionCode({access: actor, vehicle: vehicles[0], offer: offers(form())[0], trip, promoParam: 'none'}), undefined);
    });
    test('expired, disabled, member-only and returning-only links respect eligibility', () => {
      const actor = access();
      for (const code of ['old','disabled','unknown']) assert.equal(links.visitLink(code, actor), undefined);
      links.visitLink('club', actor);
      rejects(() => links.claimInvitation(actor, 'cpn-free-gps'), 'auth_required');
      links.visitLink('return', actor);
      rejects(() => links.claimInvitation({...actor, accountId: key()}, 'cpn-travel-20'), 'invalid_code');
      links.visitLink('road', actor);
      assert.equal(store.couponChannel(actor, 'SPRING15'), 'partner');
      assert.equal(store.couponChannel(actor, 'EVGO8'), undefined);
    });
    test('preview does not redeem a single invitation, repeated claim is idempotent, other sessions cannot claim', () => {
      const preview = access(), guest = access();
      links.visitLink('personal', preview);
      links.visitLink('personal', guest);
      const issued = links.claimInvitation(guest, config.couponId);
      assert.equal(links.claimInvitation(guest, config.couponId).holding.userCouponId, issued.holding.userCouponId);
      rejects(() => links.claimInvitation(preview, config.couponId), 'invalid_code');
      assert.equal(links.currentInvitation(preview), undefined);
      assert.equal(store.couponChannel(guest, 'TG20'), 'email');
    });
    test('checkout timeout returns the held coupon before the next search', () => {
      const actor = access(), owner = store.sessionKeyFor(actor);
      store.claimCoupon(owner, 'cpn-lax-suv-15');
      const quote = rental.createRateDetails(form(), 'toyota-rav4-suv@US-LAX-01', 'en', 'LAXSUV15');
      const order = rental.createReservation(input(quote), actor);
      const now = Date.now;
      Date.now = () => Date.parse(order.paymentDeadline) + 1;
      try {
        rental.reconcileCouponBookings(actor);
        assert.equal(store.activeHeldCoupons(owner).length, 1);
      } finally { Date.now = now; }
    });
    test('guest quote, reservation, payment and cancellation preserve discount and lock ownership', () => {
      const actor = access(), owner = store.sessionKeyFor(actor);
      const {coupon, holding} = store.redeemCouponCode(' gotravel20 ', owner);
      store.applySessionDiscount(owner, coupon.promotionCode);
      assert.equal(search(actor).context.coupon.promotionCode, 'TG20');
      assert.equal(search(actor, undefined, 3).context.coupon.promotionCode, 'SPRING15');
      const f = form();
      f.returnDate = addDays(f.pickupDate, 4);
      const quote = rental.createRateDetails(f, 'toyota-rav4-suv@US-LAX-01', 'en', 'TG20', 'email');
      const request = input(quote);
      rejects(() => rental.createReservation(request, access()), 'rate_expired');
      const order = rental.createReservation(request, actor);
      assert.equal(order.coupon.discountAmount, 20);
      assert.equal(order.coupon.channel, 'email');
      assert.equal(order.coupon.userCouponId, holding.userCouponId);
      assert.equal(rental.createReservation(request, actor).confirmationCode, order.confirmationCode);
      assert.equal(store.markCouponInUse(owner, coupon.couponId, 'another'), undefined);
      assert.equal(store.readSessionDiscount(owner), undefined);
      rental.payBooking(order.confirmationCode, key(), actor);
      assert.equal(store.findHolding(owner, coupon.couponId).status, 'used');
      const {version} = rental.previewCancellation(order.confirmationCode, actor);
      rental.cancelReservation(order.confirmationCode, {reason: 'bm_reason_plans', version, idempotencyKey: key()}, actor);
      assert.equal(store.findHolding(owner, coupon.couponId).status, 'active');
      store.markCouponInUse(owner, coupon.couponId, 'another');
      rental.readBooking(order.confirmationCode, actor);
      assert.equal(store.findHolding(owner, coupon.couponId).status, 'in_use');
    });
  } finally {
    Date.now = originalNow;
    if (previous === undefined) delete process.env.TRUSTGO_CAMPAIGN_LINKS;
    else process.env.TRUSTGO_CAMPAIGN_LINKS = previous;
  }
};
