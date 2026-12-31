import type { Language } from '@/i18n/locales';
import type { Coupon } from './types';

/**
 * Marketing configuration layer aligned with FleetEdge marketing spec (v3.0/v3.1).
 * Only two offer types are supported:
 * 1. Member rate (`distribution: 'deal'`, `audience: 'member'`) — auto-applied for signed-in members.
 * 2. Promotion code (`distribution: 'redeem'`) — customer enters a redemption code to hold & apply.
 */

const openStart = '2026-10-01T00:00:00Z';
const openClaim = { start: openStart, end: '2027-03-31T23:59:59Z' };
const openUse = { start: openStart, end: '2027-09-30T23:59:59Z' };

function copy<T>(text: Record<Language, T>) {
  return text;
}

export const COUPON_CATALOG: Coupon[] = [
  {
    couponId: 'cpn-member-rate-10',
    distribution: 'deal',
    audience: 'member',
    benefit: { percentOff: 10 },
    promotionCode: 'MBR10',
    allowGuest: false,
    claimWindow: { start: openStart },
    useByPickup: { start: openStart },
    usageValidity: { type: 'unlimited' },
    scope: {},
    claimQuota: 1,
    names: copy({
      EN: 'Member Rate',
      ZH: '會員價',
      JA: '会員料金',
      ES: 'Tarifa para socios',
      KO: '회원 요금',
    }),
    searchHint: copy({
      EN: 'No code needed',
      ZH: '免領券直接省',
      JA: 'コード不要でお得',
      ES: 'Sin códigos',
      KO: '코드 없이 바로 할인',
    }),
    benefitLabels: copy({
      EN: '10% off rental rate',
      ZH: '租金 9 折',
      JA: 'レンタル料金10%OFF',
      ES: '10% de descuento en la tarifa',
      KO: '대여 요금 10% 할인',
    }),
    summary: copy({
      EN: 'Signed-in members · all depots · rental rate only',
      ZH: '僅限登入會員 · 全門店適用 · 僅限租金',
      JA: 'ログイン会員限定・全店舗・料金のみ割引',
      ES: 'Solo socios registrados · todas las oficinas',
      KO: '로그인 회원 전용 · 전 지점 · 대여 요금만 할인',
    }),
    terms: copy({
      EN: [
        'Available exclusively to signed-in TrustGo members; applied automatically on eligible rentals.',
        'Applies to the base rental rate only. Protection packages, equipment, one-way fees and counter charges are excluded.',
        'Cannot be combined with a promotion code in the same reservation.',
        'Final savings are confirmed by the live quote for your selected itinerary.',
      ],
      ZH: [
        '僅限已登入的 TrustGo 會員，符合條件的行程搜尋時自動套用。',
        '僅適用於基礎租金；保障套餐、附加設備、單程費與門店自付項目不參與折扣。',
        '不可與折扣碼在同一筆預訂中疊加使用。',
        '實際優惠金額以所選行程的即時報價為準。',
      ],
      JA: [
        'ログイン済みの TrustGo 会員限定です。対象の予約検索時に自動で適用されます。',
        '割引は基本レンタル料金のみが対象です。補償・装備・ワンウェイ料金・店頭支払いは対象外です。',
        '同一予約でプロモーションコードとの併用はできません。',
        '最終的な割引額は選択した旅程のリアルタイム見積りで確定します。',
      ],
      ES: [
        'Exclusivo para socios de TrustGo con sesión iniciada; se aplica automáticamente en alquileres elegibles.',
        'Aplica solo a la tarifa base. Quedan excluidos protección, equipamiento, tasas de solo ida y cargos en mostrador.',
        'No combinable con un código promocional en la misma reserva.',
        'El ahorro final se confirma en el presupuesto en tiempo real para tu itinerario.',
      ],
      KO: [
        '로그인한 TrustGo 회원 전용이며 대상 여정 검색 시 자동 적용됩니다.',
        '기본 대여 요금에만 적용되며 보장 패키지·장비·편도 요금·지점 결제 항목은 제외됩니다.',
        '동일 예약에서 프로모션 코드와 중복 사용할 수 없습니다.',
        '최종 할인 금액은 선택한 여정의 실시간 견적으로 확정됩니다.',
      ],
    }),
  },
  {
    couponId: 'cpn-travel-20',
    distribution: 'redeem',
    audience: 'public',
    benefit: { amountOff: 20 },
    promotionCode: 'TG20',
    allowGuest: true,
    claimWindow: openClaim,
    useByPickup: openUse,
    usageValidity: { type: 'fixed', start: openUse.start, end: openUse.end },
    scope: { minRentalDays: 4 },
    claimQuota: 1,
    stock: 5000,
    names: copy({
      EN: '$20 Travel Credit',
      ZH: '$20 旅遊金',
      JA: '$20 トラベルクレジット',
      ES: 'Crédito de viaje de $20',
      KO: '$20 트래블 크레딧',
    }),
    benefitLabels: copy({
      EN: '$20 off rentals of 4+ days',
      ZH: '租滿 4 天減 $20',
      JA: '4日以上で$20引き',
      ES: '$20 de descuento en 4+ días',
      KO: '4일 이상 대여 시 $20 할인',
    }),
    summary: copy({
      EN: 'Promotion code · rentals of 4+ days · all depots',
      ZH: '折扣碼 · 租期滿 4 天 · 全門店適用',
      JA: 'プロモーションコード・4日以上・全店舗',
      ES: 'Código promocional · 4+ días · todas las oficinas',
      KO: '프로모션 코드 · 4일 이상 · 전 지점',
    }),
    terms: copy({
      EN: [
        'Redeem this promotion code before booking. Signed-in members keep it in My Coupons; guests hold it for the current session.',
        'Applies once to the rental subtotal for eligible bookings of 4 days or more.',
        'Protection packages, optional equipment, one-way fees and counter charges are excluded.',
        'One promotion code or member rate per reservation; discounts cannot be combined.',
        'If you cancel within the allowed window while still valid, the code returns to available status without extending its expiry date.',
      ],
      ZH: [
        '請於預訂前兌換此折扣碼。登入會員會存入「我的券夾」；訪客僅保留於本次租車工作階段。',
        '符合條件且租期滿 4 天的預訂可於租金小計扣減一次。',
        '保障套餐、附加設備、單程費及門店自付項目不參與折扣。',
        '每筆預訂限用一項優惠，不可與會員價或其他折扣碼疊加。',
        '於允許期間內取消訂單且仍在有效期內，折扣碼將退回可使用狀態（原有效期不順延）。',
      ],
      JA: [
        '予約前にコードを引き換えてください。会員はウォレットに保存、ゲストは現在のセッションのみ保持します。',
        '4日以上の対象予約でレンタル小計から1回限り割引されます。',
        '補償・装備・ワンウェイ料金・店頭支払い項目は対象外です。',
        '1予約につき1つの特典のみ利用でき、会員料金や他のコードとは併用できません。',
        '有効期間内にキャンセルした場合、コードは利用可能に戻ります（有効期限は延長されません）。',
      ],
      ES: [
        'Canjea este código antes de reservar. Los socios lo guardan en Mis cupones; los invitados lo conservan en la sesión actual.',
        'Se aplica una vez al subtotal del alquiler en reservas elegibles de 4 días o más.',
        'Quedan excluidos paquetes de protección, equipamiento, tasas de solo ida y cargos en mostrador.',
        'Una sola oferta por reserva; no acumulable con tarifa para socios ni otros códigos.',
        'Si cancelas dentro del plazo permitido y sigue vigente, el código vuelve a estar disponible sin ampliar su fecha de caducidad.',
      ],
      KO: [
        '예약 전에 코드를 사용하세요. 회원은 내 쿠폰에 저장되며 게스트는 현재 세션에서만 유지됩니다.',
        '4일 이상 대상 예약에서 대여 소계에 1회 차감됩니다.',
        '보장 패키지·장비·편도 요금·지점 결제 항목은 제외됩니다.',
        '예약당 혜택 1개만 적용되며 회원 요금이나 다른 코드와 중복되지 않습니다.',
        '허용 기간 내 취소 시 유효 기간 내라면 사용 가능 상태로 복원됩니다(유효 기간은 연장되지 않음).',
      ],
    }),
  },
  {
    couponId: 'cpn-member-save-15',
    distribution: 'redeem',
    audience: 'member',
    benefit: { percentOff: 15 },
    promotionCode: 'MBR15',
    allowGuest: false,
    claimWindow: openClaim,
    useByPickup: openUse,
    usageValidity: { type: 'relative', days: 30 },
    scope: { minRentalDays: 3 },
    claimQuota: 1,
    stock: 2000,
    names: copy({
      EN: 'Member 15% Promo Code',
      ZH: '會員專屬 85 折碼',
      JA: '会員限定15%OFFコード',
      ES: 'Código 15% socios',
      KO: '회원 전용 15% 할인 코드',
    }),
    benefitLabels: copy({
      EN: '15% off rentals of 3+ days',
      ZH: '租滿 3 天享租金 85 折',
      JA: '3日以上でレンタル料金15%OFF',
      ES: '15% en alquileres de 3+ días',
      KO: '3일 이상 대여 시 15% 할인',
    }),
    summary: copy({
      EN: 'Members only · 3+ days · valid 30 days after redemption',
      ZH: '僅限登入會員 · 租滿 3 天 · 兌換後 30 天內有效',
      JA: '会員限定・3日以上・引換後30日間有効',
      ES: 'Solo socios · 3+ días · válido 30 días tras canjearlo',
      KO: '회원 전용 · 3일 이상 · 등록 후 30일 유효',
    }),
    terms: copy({
      EN: [
        'Members only. Sign in to redeem and save this promotion code to My Coupons.',
        'Valid for 30 days after redemption and for pick-ups within the eligible travel window.',
        'Applies to the rental rate only on bookings of 3 days or more.',
        'Cannot be combined with the Member Rate or another promotion code.',
        'Cancellation within the allowed window restores the code with its original expiry date.',
      ],
      ZH: [
        '僅限登入會員使用，請先登入後兌換並存入「我的券夾」。',
        '自兌換起 30 天內有效，且取車時間須落於可適用期間內。',
        '僅適用於租滿 3 天以上之基礎租金折扣。',
        '不可與會員價或其他折扣碼疊加使用。',
        '允許期間內取消訂單將退回原折扣碼，原到期日不順延。',
      ],
      JA: [
        'ログイン会員限定です。サインインしてウォレットに保存してください。',
        '引換から30日間、かつ受取期間内のご予約に有効です。',
        '3日以上の基本レンタル料金のみが割引対象です。',
        '会員料金や他のプロモーションコードとの併用はできません。',
        '期限内キャンセル時は元の有効期限のまま復元されます。',
      ],
      ES: [
        'Solo para socios. Inicia sesión para canjear y guardar este código en Mis cupones.',
        'Válido durante 30 días tras el canje para recogidas dentro de la ventana elegible.',
        'Aplica solo a la tarifa base en alquileres de 3 días o más.',
        'No combinable con la Tarifa para socios ni otro código promocional.',
        'La cancelación dentro del plazo restaura el código manteniendo su vencimiento original.',
      ],
      KO: [
        '로그인 회원 전용입니다. 로그인 후 코드를 등록해 내 쿠폰에 저장하세요.',
        '등록 후 30일간 및 대상 인수 기간 내 예약에 유효합니다.',
        '3일 이상 기본 대여 요금에만 적용됩니다.',
        '회원 요금 또는 다른 프로모션 코드와 중복 사용할 수 없습니다.',
        '허용 기간 내 취소 시 기존 만료일을 유지한 채 복원됩니다.',
      ],
    }),
  },
];

/**
 * Server-side customer-facing redemption code map.
 * Internal `promotionCode` / FE strategy codes are intentionally NOT accepted here.
 */
const REDEMPTION_CODE_MAP: Record<string, string> = {
  GOTRAVEL20: 'cpn-travel-20',
  MEMBER15: 'cpn-member-save-15',
};

export function getCouponById(couponId: string | undefined): Coupon | undefined {
  return couponId ? COUPON_CATALOG.find((coupon) => coupon.couponId === couponId) : undefined;
}

/** Resolves an internal promotion/strategy code to a catalog template (never for customer input). */
export function findCouponByCode(code: string | undefined): Coupon | undefined {
  const normalized = code?.trim().toUpperCase();
  if (!normalized) return undefined;
  return COUPON_CATALOG.find((coupon) => coupon.promotionCode.toUpperCase() === normalized);
}

/** Resolves a customer-typed redemption code to its coupon template. */
export function findCouponByRedemptionCode(code: string | undefined): Coupon | undefined {
  const normalized = code?.trim().toUpperCase();
  if (!normalized) return undefined;
  const couponId = REDEMPTION_CODE_MAP[normalized];
  return couponId ? getCouponById(couponId) : undefined;
}

/** Collects all customer redemption codes linked to a coupon id (used for leak prevention). */
export function getRedemptionCodesForCoupon(couponId: string): string[] {
  return Object.entries(REDEMPTION_CODE_MAP)
    .filter(([, id]) => id === couponId)
    .map(([code]) => code);
}
