/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');

module.exports = function couponScenarios({ test, rejects, rental, access, form, input, key, vehicles, offers }) {
  const store = require('../src/server/coupon-store.ts');
  const { attachMemberPricePreview, resolveRateMemberPreview, resolveSearchCoupon, resolveRatePromotionCode } = require('../src/server/coupon-context.ts');
  const { getSearchMemberRateHint } = require('../src/modules/coupon/domain/member-rate.ts');
  const { COUPON_CATALOG } = require('../src/modules/coupon/domain/catalog.ts');
  const { addDays } = require('../src/modules/rental-search/domain/search-form.ts');
  const originalNow = Date.now;
  Date.now = () => Date.parse('2026-12-17T00:00:00Z');
  const trip = { rentalDays: 4, pickupAtMs: Date.now() + 5 * 86_400_000 };
  const search = (actor, promoParam, rentalDays = 4) => resolveSearchCoupon({
    access: actor,
    offers: offers(form()),
    vehicles,
    trip: { ...trip, rentalDays },
    promoParam,
  });

  try {
    test('member rate search hint filters leaks, missing locales, and falls back when multiple are active', () => {
      const hint = getSearchMemberRateHint('zh');
      assert.ok(hint && hint.headline && !hint.isFallback);
      assert.equal(hint.headline.includes('MBR10'), false);
      assert.ok(hint.discountLabel);

      const leakedCatalog = [{
        ...COUPON_CATALOG[0],
        searchHint: { ZH: 'Use MBR10 for savings', EN: 'Use MBR10 for savings' },
      }];
      const leaked = getSearchMemberRateHint('zh', Date.now(), leakedCatalog);
      assert.equal(leaked.headline, '');
      assert.equal(leaked.isFallback, true);

      const missingLocaleCatalog = [{
        ...COUPON_CATALOG[0],
        searchHint: { EN: 'Members save more' },
      }];
      assert.equal(getSearchMemberRateHint('zh', Date.now(), missingLocaleCatalog), null);

      const multiCatalog = [
        COUPON_CATALOG[0],
        { ...COUPON_CATALOG[0], couponId: 'cpn-member-rate-extra', promotionCode: 'MBRX' },
      ];
      const multi = getSearchMemberRateHint('zh', Date.now(), multiCatalog);
      assert.equal(multi.isFallback, true);
      assert.equal(multi.headline, '');
      assert.equal(multi.discountLabel, undefined);
    });

    test('guests cannot access member rate or member-only codes, and internal strategy codes are rejected', () => {
      const guestActor = access();
      const guestOwner = store.sessionKeyFor(guestActor);
      const memberId = key();

      // Guests never receive member rate automatically or via ?promo=MBR10
      assert.equal(search(null), undefined);
      assert.equal(search(guestActor), undefined);
      assert.equal(search(guestActor, 'MBR10'), undefined);

      // Internal strategy codes are never accepted as customer redemption codes
      for (const internal of ['TG20', 'MBR10', 'MBR15']) {
        rejects(() => store.redeemCouponCode(internal, guestOwner), 'invalid_code');
        rejects(() => store.redeemCouponCode(internal, memberId), 'invalid_code');
      }

      // Member-only promotion code requires sign-in for guests
      rejects(() => store.redeemCouponCode('MEMBER15', guestOwner), 'auth_required');
      const memberRedeem = store.redeemCouponCode(' member15 ', memberId);
      assert.equal(memberRedeem.coupon.promotionCode, 'MBR15');
      assert.ok(memberRedeem.holding.expires > Date.now());
      assert.equal(store.listWallet(memberId).held.length, 1);
      assert.equal(store.listWallet(memberId).claimable, undefined);
    });

    test('guest promotion code survives sign-in once without double issuance', () => {
      const actor = access();
      const owner = store.sessionKeyFor(actor);
      const member = key();
      const redeemed = store.redeemCouponCode('gotravel20', owner);
      store.applySessionDiscount(owner, redeemed.coupon.promotionCode);
      assert.equal(search(actor).context.coupon.promotionCode, 'TG20');
      assert.equal(search(actor, undefined, 2), undefined);

      store.saveGuestCoupons(actor.sessionId, member);
      store.saveGuestCoupons(actor.sessionId, member);
      assert.equal(store.activeHeldCoupons(owner).length, 0);
      assert.equal(store.activeHeldCoupons(member)[0].holding.userCouponId, redeemed.holding.userCouponId);
      assert.equal(store.readSessionDiscount(member).promotionCode, 'TG20');
    });

    test('removing a promotion code restores the member rate for signed-in members', () => {
      const actor = { ...access(), accountId: key() };
      // Signed-in member gets member rate automatically
      assert.equal(search(actor).context.coupon.promotionCode, 'MBR10');
      assert.equal(search(actor).context.source, 'member');

      // Explicit promotion code overrides member rate even if member rate saves more
      const redeemed = store.redeemCouponCode('GOTRAVEL20', actor.accountId);
      store.applySessionDiscount(actor.accountId, redeemed.coupon.promotionCode);
      assert.equal(search(actor).context.coupon.promotionCode, 'TG20');
      assert.equal(search(actor).context.source, 'session');

      // Removing the promotion code suppresses held codes but restores member rate
      store.clearSessionDiscount(actor.accountId);
      assert.equal(search(actor).context.coupon.promotionCode, 'MBR10');
      assert.equal(search(actor).context.source, 'member');

      // Explicit promo=none on rate-details disables auto-apply for that lookup
      assert.equal(
        resolveRatePromotionCode({ access: actor, vehicle: vehicles[0], offer: offers(form())[0], trip, promoParam: 'none' }),
        undefined,
      );
    });

    test('member rate booking re-verifies auth at reservation time and creates no holding', () => {
      const memberActor = { ...access(), accountId: key() };
      const guestActor = access();
      const f = form();
      f.returnDate = addDays(f.pickupDate, 3);
      const quote = rental.createRateDetails(f, 'toyota-rav4-suv@US-LAX-01', 'en', 'MBR10');
      assert.equal(quote.trip.coupon.distribution, 'deal');
      assert.equal(quote.trip.coupon.audience, 'member');

      // Guest cannot create a reservation with a member-rate quote
      rejects(() => rental.createReservation(input(quote), guestActor), 'rate_expired');

      // Signed-in member creates reservation with no userCouponId
      const order = rental.createReservation(input(quote), memberActor);
      assert.equal(order.coupon.distribution, 'deal');
      assert.equal(order.coupon.userCouponId, undefined);
      assert.ok(order.coupon.discountAmount > 0);
      assert.equal(store.listWallet(memberActor.accountId).held.length, 0);
    });

    test('guest promo code quote, lock, payment and cancellation preserve expiry and ownership', () => {
      const actor = access();
      const owner = store.sessionKeyFor(actor);
      const { coupon, holding } = store.redeemCouponCode(' gotravel20 ', owner);
      store.applySessionDiscount(owner, coupon.promotionCode);
      assert.equal(search(actor).context.coupon.promotionCode, 'TG20');

      const f = form();
      f.returnDate = addDays(f.pickupDate, 4);
      const quote = rental.createRateDetails(f, 'toyota-rav4-suv@US-LAX-01', 'en', 'TG20');
      const request = input(quote);
      rejects(() => rental.createReservation(request, access()), 'rate_expired');

      const order = rental.createReservation(request, actor);
      assert.equal(order.coupon.discountAmount, 20);
      assert.equal(order.coupon.userCouponId, holding.userCouponId);
      assert.equal(rental.createReservation(request, actor).confirmationCode, order.confirmationCode);
      assert.equal(store.markCouponInUse(owner, coupon.couponId, 'another'), undefined);
      assert.equal(store.readSessionDiscount(owner), undefined);

      rental.payBooking(order.confirmationCode, key(), actor);
      assert.equal(store.findHolding(owner, coupon.couponId).status, 'used');

      const originalExpiry = store.findHolding(owner, coupon.couponId).expires;
      const { version } = rental.previewCancellation(order.confirmationCode, actor);
      rental.cancelReservation(order.confirmationCode, { reason: 'bm_reason_plans', version, idempotencyKey: key() }, actor);
      assert.equal(store.findHolding(owner, coupon.couponId).status, 'active');
      assert.equal(store.findHolding(owner, coupon.couponId).expires, originalExpiry);
    });

    test('member rate preview attaches read-only discount without mutating guest price or leaking codes', () => {
      const baseOffers = offers(form());
      const previewOffers = attachMemberPricePreview(baseOffers, vehicles, { ...trip, rentalDays: 3 });
      assert.ok(previewOffers.some(o => o.memberPreview && o.memberPreview.discountTotal > 0));
      for (let i = 0; i < baseOffers.length; i += 1) {
        assert.equal(previewOffers[i].pricePerDay, baseOffers[i].pricePerDay);
        assert.equal(previewOffers[i].couponApplied, undefined);
        assert.equal(JSON.stringify(previewOffers[i].memberPreview ?? '').includes('MBR10'), false);
      }

      const detailPreview = resolveRateMemberPreview({
        offer: baseOffers[0],
        vehicle: vehicles.find(v => v.id === baseOffers[0].vehicleId),
        trip: { ...trip, rentalDays: 3 },
      });
      assert.ok(detailPreview && detailPreview.memberTotal < detailPreview.originalTotal);
      assert.equal(JSON.stringify(detailPreview).includes('MBR10'), false);
    });

    test('checkout timeout releases the locked promo code back to active', () => {
      const actor = access();
      const owner = store.sessionKeyFor(actor);
      store.redeemCouponCode('GOTRAVEL20', owner);
      const f = form();
      f.returnDate = addDays(f.pickupDate, 4);
      const quote = rental.createRateDetails(f, 'toyota-rav4-suv@US-LAX-01', 'en', 'TG20');
      const order = rental.createReservation(input(quote), actor);
      const savedNow = Date.now;
      Date.now = () => Date.parse(order.paymentDeadline) + 1;
      try {
        rental.reconcileCouponBookings(actor);
        assert.equal(store.activeHeldCoupons(owner).length, 1);
      } finally {
        Date.now = savedNow;
      }
    });
  } finally {
    Date.now = originalNow;
  }
};
