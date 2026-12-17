import type { Language } from '@/i18n/locales';
import type { Coupon, DealCampaign } from './types';

/**
 * Marketing configuration layer (SPEC §4.2). Every template must map to a live
 * FE promotional rate; `promotionCode` is the binding key used at quote time.
 * Localized copy is reviewed Type 1/Type 4 content, keyed like depot names.
 */

const openClaim = { start: '2026-10-01T00:00:00Z', end: '2027-03-31T23:59:59Z' };
const openUse = { start: '2026-10-01T00:00:00Z', end: '2027-09-30T23:59:59Z' };

function copy<T>(text: Record<Language, T>) {
  return text;
}

export const COUPON_CATALOG: Coupon[] = [
  {
    couponId: 'cpn-welcome-12',
    distribution: 'claim',
    benefitType: 'discount',
    benefit: { percentOff: 12 },
    promotionCode: 'WELCOME12',
    autoGrant: 'new_customer',
    claimWindow: openClaim,
    useByPickup: openUse,
    scope: { minRentalDays: 2 },
    claimQuota: 1,
    names: copy({
      EN: 'New Member Welcome Offer', ZH: '新會員見面禮',
      JA: '新規メンバー特典', ES: 'Oferta de bienvenida', KO: '신규 회원 혜택',
    }),
    benefitLabels: copy({
      EN: '12% off rental rate', ZH: '租金 88 折',
      JA: 'レンタル料金12%OFF', ES: '12% de descuento en la tarifa', KO: '대여 요금 12% 할인',
    }),
    summary: copy({
      EN: 'All depots · rentals of 2+ days', ZH: '全門店適用 · 租期滿 2 天',
      JA: '全店舗・2日以上のレンタル', ES: 'Todas las oficinas · alquileres de 2+ días', KO: '전 지점 · 2일 이상 대여',
    }),
    terms: copy({
      EN: [
        'Applies to the rental rate only; protection packages, optional equipment, one-way fees and counter charges are not discounted.',
        'Pick-up must fall within the coupon validity window shown on this card.',
        'Cannot be combined with another coupon. One coupon per reservation.',
        'If you cancel within the allowed window, the coupon returns to your wallet.',
      ],
      ZH: [
        '僅適用於租金；保障套餐、附加設備、單程費及門店自付項目不參與折扣。',
        '取車時間需在券面所示有效期內。',
        '不可與其他優惠券疊加；每次預訂最多使用一張券。',
        '在允許期限內取消預訂，券將退回券夾。',
      ],
      JA: [
        '割引はレンタル料金のみに適用されます。補償パッケージ、オプション装備、ワンウェイ料金、店頭支払い項目は対象外です。',
        '受取日時が本クーポンの有効期間内である必要があります。',
        '他のクーポンとの併用はできません。1予約につき1枚まで。',
        '期限内にキャンセルした場合、クーポンはウォレットに戻ります。',
      ],
      ES: [
        'Se aplica solo a la tarifa de alquiler; paquetes de protección, equipamiento opcional, tasas de solo ida y cargos en mostrador quedan fuera.',
        'La recogida debe estar dentro de la ventana de validez indicada.',
        'No combinable con otros cupones. Un cupón por reserva.',
        'Si cancelas dentro del plazo permitido, el cupón vuelve a tu cartera.',
      ],
      KO: [
        '대여 요금에만 적용되며, 보장 패키지·선택 장비·편도 요금·지점 결제 항목은 할인 대상이 아닙니다.',
        '차량 인수 시각이 쿠폰 유효 기간 안에 있어야 합니다.',
        '다른 쿠폰과 중복 사용할 수 없으며 예약당 쿠폰 1장만 적용됩니다.',
        '허용 기간 내 취소 시 쿠폰이 지갑으로 복원됩니다.',
      ],
    }),
  },
  {
    couponId: 'cpn-spring-15',
    distribution: 'deal',
    benefitType: 'discount',
    benefit: { percentOff: 15 },
    promotionCode: 'SPRING15',
    rateCode: 'TGGO',
    claimWindow: openClaim,
    useByPickup: openUse,
    scope: { minRentalDays: 3 },
    claimQuota: 1,
    names: copy({
      EN: 'Spring Road Trip Sale', ZH: '春季自駕優惠',
      JA: '春のロードトリップセール', ES: 'Oferta de primavera', KO: '봄맞이 로드트립 세일',
    }),
    benefitLabels: copy({
      EN: '15% off rental rate', ZH: '租金 85 折',
      JA: 'レンタル料金15%OFF', ES: '15% de descuento en la tarifa', KO: '대여 요금 15% 할인',
    }),
    summary: copy({
      EN: 'All depots · rentals of 3+ days', ZH: '全門店適用 · 租期滿 3 天',
      JA: '全店舗・3日以上', ES: 'Todas las oficinas · 3+ días', KO: '전 지점 · 3일 이상',
    }),
    terms: copy({
      EN: [
        'Public offer: no sign-in or claim needed — the discount applies automatically at search.',
        'Discount applies to the rental rate for rentals of 3 days or more.',
        'Cannot be combined with a wallet coupon in the same reservation.',
        'TrustGo may end the campaign early; quotes issued before the end date keep their price while valid.',
      ],
      ZH: [
        '公開優惠：無需登入或領取，搜尋時自動生效。',
        '租期滿 3 天可享租金折扣。',
        '不可與券夾優惠券疊加使用。',
        '活動可能提前結束；結束前已開出的報價在有效期內維持優惠價。',
      ],
      JA: [
        '公開キャンペーン：ログイン・受取不要。検索時に自動で割引が適用されます。',
        '3日以上のレンタルの料金が割引対象です。',
        'ウォレット内のクーポンとの併用はできません。',
        'キャンペーンは早期終了する場合があります。終了前の見積りは有効期間内は維持されます。',
      ],
      ES: [
        'Oferta pública: sin registro ni canje — el descuento se aplica automáticamente al buscar.',
        'El descuento se aplica a la tarifa en alquileres de 3 días o más.',
        'No combinable con un cupón de cartera en la misma reserva.',
        'La campaña puede terminar antes; los presupuestos emitidos mantienen el precio mientras sigan vigentes.',
      ],
      KO: [
        '공개 프로모션: 로그인·수령 없이 검색 시 자동 적용됩니다.',
        '3일 이상 대여 시 대여 요금이 할인됩니다.',
        '지갑 쿠폰과는 중복 적용되지 않습니다.',
        '캠페인은 조기 종료될 수 있으며, 종료 전 발급된 견적은 유효 기간 동안 유지됩니다.',
      ],
    }),
  },
  {
    couponId: 'cpn-travel-20',
    distribution: 'redeem',
    benefitType: 'discount',
    benefit: { amountOff: 20 },
    promotionCode: 'TG20',
    allowGuest: true,
    claimWindow: openClaim,
    useByPickup: openUse,
    scope: { minRentalDays: 4 },
    claimQuota: 1,
    stock: 5000,
    names: copy({
      EN: '$20 Travel Credit', ZH: '$20 旅遊金',
      JA: '$20 トラベルクレジット', ES: 'Crédito de viaje de $20', KO: '$20 트래블 크레딧',
    }),
    teaserTitles: copy({
      EN: 'Travel credit', ZH: '旅遊金抵租金', JA: 'トラベルクレジット',
      ES: 'Crédito de viaje', KO: '트래블 크레딧',
    }),
    benefitLabels: copy({
      EN: '$20 off rentals of 4+ days', ZH: '租滿 4 天減 $20',
      JA: '4日以上で$20引き', ES: '$20 de descuento en 4+ días', KO: '4일 이상 대여 시 $20 할인',
    }),
    summary: copy({
      EN: 'By invitation or promo code · 4+ days', ZH: '邀請或優惠碼限定 · 租期滿 4 天',
      JA: '招待またはコード限定・4日以上', ES: 'Con invitación o código · 4+ días', KO: '초대 또는 코드 전용 · 4일 이상',
    }),
    terms: copy({
      EN: [
        'Claim from your invitation or enter a promo code before you book.',
        'Signed-in members save it to the wallet; guests apply it to the current search session.',
        'Applies once to the rental subtotal for rentals of 4 days or more.',
        'Cannot be combined with another coupon.',
      ],
      ZH: [
        '可透過邀請領取，或在預訂前輸入優惠碼。',
        '登入會員兌換後存入券夾；訪客僅對當前搜尋生效。',
        '租期滿 4 天於租金小計扣減一次。',
        '不可與其他優惠券疊加。',
      ],
      JA: [
        '招待から受け取るか、予約前にコードを入力してください。',
        'ログイン中はウォレットに保存、ゲストは現在の検索セッションにのみ適用されます。',
        '4日以上のレンタルでレンタル小計から一度だけ割引。',
        '他のクーポンとの併用はできません。',
      ],
      ES: [
        'Usa tu invitación o introduce un código antes de reservar.',
        'Con sesión iniciada se guarda en la cartera; como invitado se aplica solo a la búsqueda actual.',
        'Se aplica una vez al subtotal del alquiler de 4+ días.',
        'No combinable con otros cupones.',
      ],
      KO: [
        '초대로 받거나 예약 전에 코드를 입력하세요.',
        '로그인 시 지갑에 저장되고, 게스트는 현재 검색 세션에만 적용됩니다.',
        '4일 이상 대여 시 대여 소계에서 1회 차감됩니다.',
        '다른 쿠폰과 중복 사용할 수 없습니다.',
      ],
    }),
  },
  {
    couponId: 'cpn-lax-suv-15',
    distribution: 'claim',
    benefitType: 'discount',
    benefit: { percentOff: 15 },
    promotionCode: 'LAXSUV15',
    allowGuest: true,
    claimWindow: openClaim,
    useByPickup: openUse,
    scope: { storeCodes: ['US-LAX-01'], vehicleSegments: ['suv', 'premium'], minRentalDays: 3 },
    claimQuota: 1,
    stock: 800,
    names: copy({
      EN: 'LAX Airport Hub SUV Deal', ZH: '洛杉磯機場店 SUV 專享',
      JA: 'LAX空港店SUV限定', ES: 'Oferta SUV en LAX', KO: 'LAX 공항점 SUV 특가',
    }),
    teaserTitles: copy({
      EN: 'SUV & Premium at LAX', ZH: '洛杉磯機場店 SUV／豪華車',
      JA: 'LAX空港店のSUV・プレミアム', ES: 'SUV y premium en LAX', KO: 'LAX 공항점 SUV·프리미엄',
    }),
    benefitLabels: copy({
      EN: '15% off SUV & premium at LAX Airport Hub', ZH: '洛杉磯機場店 SUV/豪華車型 85 折',
      JA: 'LAX空港店のSUV・プレミアム15%OFF', ES: '15% en SUV y premium en LAX', KO: 'LAX 공항점 SUV·프리미엄 15% 할인',
    }),
    summary: copy({
      EN: 'TrustGo LAX Airport Hub · SUV/Premium · 3+ days', ZH: '洛杉磯機場旗艦店 · SUV/豪華 · 滿 3 天',
      JA: 'TrustGo LAX空港店・SUV/プレミアム・3日以上', ES: 'TrustGo LAX Airport Hub · SUV/Premium · 3+ días', KO: 'TrustGo LAX 공항점 · SUV/프리미엄 · 3일 이상',
    }),
    terms: copy({
      EN: [
        'Valid at TrustGo LAX Airport Hub for SUV and Premium vehicle groups.',
        'Rentals of 3 days or more; pick-up within the coupon validity window.',
        'Applies to the rental rate only and cannot be combined with another coupon.',
      ],
      ZH: [
        '適用於洛杉磯機場旗艦店 SUV 及豪華車型組。',
        '租期滿 3 天，取車時間需在券面有效期內。',
        '僅適用於租金，不可與其他優惠券疊加。',
      ],
      JA: [
        'TrustGo LAX空港店のSUV・プレミアム車種に有効。',
        '3日以上のレンタルで、受取が有効期間内であること。',
        'レンタル料金のみ適用、他のクーポンと併用不可。',
      ],
      ES: [
        'Válido en TrustGo LAX Airport Hub para grupos SUV y Premium.',
        'Alquileres de 3+ días con recogida dentro de la ventana de validez.',
        'Solo sobre la tarifa de alquiler; no combinable con otros cupones.',
      ],
      KO: [
        'TrustGo LAX 공항점 SUV·프리미엄 차종에 적용됩니다.',
        '3일 이상 대여, 인수 시각이 유효 기간 내여야 합니다.',
        '대여 요금에만 적용되며 다른 쿠폰과 중복 사용 불가.',
      ],
    }),
  },
  {
    couponId: 'cpn-free-gps',
    distribution: 'claim',
    benefitType: 'benefit',
    benefit: { perk: 'gps' },
    promotionCode: 'FREEGPS',
    claimWindow: openClaim,
    useByPickup: openUse,
    scope: {},
    claimQuota: 1,
    names: copy({
      EN: 'Free GPS Upgrade', ZH: '免費 GPS 升級',
      JA: 'GPS無料アップグレード', ES: 'GPS gratis', KO: '무료 GPS 업그레이드',
    }),
    benefitLabels: copy({
      EN: 'Free GPS included in your rate', ZH: '租金內含免費 GPS',
      JA: '料金にGPS無料付帯', ES: 'GPS incluido en la tarifa', KO: '요금에 무료 GPS 포함',
    }),
    summary: copy({
      EN: 'All depots · shown as an included extra', ZH: '全門店適用 · 以含贈項目呈現',
      JA: '全店舗・含まれるサービスとして表示', ES: 'Todas las oficinas · extra incluido', KO: '전 지점 · 포함 서비스로 표시',
    }),
    terms: copy({
      EN: [
        'Adds a GPS unit to the rate at no extra charge, shown as an included extra on eligible offers.',
        'Pick-up must fall within the coupon validity window.',
        'Cannot be combined with a discount coupon in the same reservation.',
      ],
      ZH: [
        '於適用報價以免費附贈項目提供 GPS 一台。',
        '取車時間需在券面有效期內。',
        '不可與折扣券疊加使用。',
      ],
      JA: [
        '対象レートにGPSを無料の付帯サービスとして追加します。',
        '受取日時が有効期間内である必要があります。',
        '割引クーポンとの併用はできません。',
      ],
      ES: [
        'Añade un GPS a la tarifa sin cargo, mostrado como extra incluido en las ofertas elegibles.',
        'La recogida debe estar dentro de la ventana de validez.',
        'No combinable con un cupón de descuento.',
      ],
      KO: [
        '적용 요금에 GPS를 무료 포함 서비스로 추가합니다.',
        '인수 시각이 유효 기간 내여야 합니다.',
        '할인 쿠폰과는 중복 적용되지 않습니다.',
      ],
    }),
  },
  {
    couponId: 'cpn-ev-8',
    distribution: 'deal',
    benefitType: 'discount',
    benefit: { percentOff: 8 },
    promotionCode: 'EVGO8',
    rateCode: 'TGEV',
    claimWindow: openClaim,
    useByPickup: openUse,
    scope: { vehicleSegments: ['premium'] },
    claimQuota: 1,
    names: copy({
      EN: 'Electric Getaway Deal', ZH: '電動車出遊優惠',
      JA: 'EV旅セール', ES: 'Oferta eléctrica', KO: 'EV 여행 세일',
    }),
    benefitLabels: copy({
      EN: '8% off premium EV rentals', ZH: '豪華電動車 92 折',
      JA: 'プレミアムEV 8%OFF', ES: '8% en alquileres EV premium', KO: '프리미엄 EV 8% 할인',
    }),
    summary: copy({
      EN: 'Premium electric vehicle group', ZH: '豪華電動車型組適用',
      JA: 'プレミアム電動車種', ES: 'Grupo EV premium', KO: '프리미엄 전기차 차종',
    }),
    terms: copy({
      EN: [
        'Public offer applied automatically at search on Premium vehicle group rates.',
        'Discount applies to the rental rate only.',
        'Cannot be combined with a wallet coupon.',
      ],
      ZH: [
        '公開優惠：搜尋時於豪華車型組自動生效。',
        '僅適用於租金折扣。',
        '不可與券夾優惠券疊加。',
      ],
      JA: [
        '公開キャンペーン：プレミアム車種の検索時に自動適用。',
        'レンタル料金のみが割引対象です。',
        'ウォレットクーポンとの併用はできません。',
      ],
      ES: [
        'Oferta pública aplicada automáticamente en tarifas del grupo Premium.',
        'El descuento se aplica solo a la tarifa de alquiler.',
        'No combinable con un cupón de cartera.',
      ],
      KO: [
        '공개 프로모션: 프리미엄 차종 검색 시 자동 적용.',
        '대여 요금에만 할인이 적용됩니다.',
        '지갑 쿠폰과 중복 사용 불가.',
      ],
    }),
  },
];

export const DEAL_CAMPAIGNS: DealCampaign[] = [
  {
    slug: 'spring-road-trip',
    kind: 'deal',
    couponIds: ['cpn-spring-15'],
    featured: true,
    heroImage: '/images/articles/japan-spring-fukuoka-karatsu.jpg',
    highlightLabels: copy({
      EN: '15% off', ZH: '立享 85 折',
      JA: '15% OFF', ES: '15% dto.', KO: '15% 할인',
    }),
    titles: copy({
      EN: 'Spring Road Trip Sale', ZH: '春季自駕優惠',
      JA: '春のロードトリップセール', ES: 'Oferta de primavera', KO: '봄맞이 로드트립 세일',
    }),
    subtitles: copy({
      EN: 'Save 15% on rentals of 3 days or more — no code needed.',
      ZH: '租滿 3 天立享 85 折，無需券碼。',
      JA: '3日以上のレンタルで15%OFF。コード不要。',
      ES: 'Ahorra un 15% en alquileres de 3+ días, sin código.',
      KO: '3일 이상 대여 시 15% 할인. 코드 불필요.',
    }),
    summaries: copy({
      EN: 'All depots · pick-up within the campaign window · rental rate only',
      ZH: '全門店 · 取車需在活動期內 · 僅租金折扣',
      JA: '全店舗・受取は期間内・料金のみ割引',
      ES: 'Todas las oficinas · recogida en la ventana · solo tarifa',
      KO: '전 지점 · 기간 내 인수 · 요금만 할인',
    }),
    terms: copy({
      EN: [
        'Discount is calculated against the standard rental rate shown at search, before protection, equipment, taxes and counter charges.',
        'Applies to rentals of 3 days or more with pick-up inside the campaign window.',
        'One coupon-layer discount per reservation; cannot be combined with a wallet coupon.',
        'TrustGo may end the campaign early; issued quotes keep the discounted price until expiry.',
      ],
      ZH: [
        '折扣以搜尋頁標準租金為基準，不含保障、附加設備、稅費與門店自付項目。',
        '租期滿 3 天且取車在活動期內適用。',
        '每次預訂券層折扣僅一張，不可與券夾優惠券疊加。',
        '活動可能提前結束；已開出報價在有效期內維持優惠價。',
      ],
      JA: [
        '割引は検索時の標準レンタル料金を基準に計算され、補償・装備・税・店頭料金は含みません。',
        '3日以上のレンタルで受取がキャンペーン期間内の場合に適用。',
        '1予約につきクーポン層の割引は1つ。ウォレットクーポンとの併用不可。',
        '早期終了の場合あり。発行済み見積りは有効期限まで割引価格を維持。',
      ],
      ES: [
        'El descuento se calcula sobre la tarifa estándar mostrada en la búsqueda, antes de protección, equipamiento, tasas y cargos en mostrador.',
        'Aplica a alquileres de 3+ días con recogida dentro de la ventana de campaña.',
        'Un descuento de cupón por reserva; no combinable con cupones de cartera.',
        'La campaña puede terminar antes; los presupuestos emitidos mantienen el precio hasta su vencimiento.',
      ],
      KO: [
        '할인은 검색 시 표시되는 표준 대여 요금 기준으로 계산되며 보장·장비·세금·지점 요금은 제외됩니다.',
        '3일 이상 대여, 캠페인 기간 내 인수 시 적용됩니다.',
        '예약당 쿠폰층 할인은 1개이며 지갑 쿠폰과 중복되지 않습니다.',
        '조기 종료 가능. 발급된 견적은 만료 전까지 할인가를 유지합니다.',
      ],
    }),
  },
  {
    slug: 'member-perks',
    kind: 'claim',
    couponIds: ['cpn-free-gps'],
    featured: true,
    heroImage: '/images/destinations/japan-roadtrip.jpg',
    highlightLabels: copy({
      EN: 'Free GPS', ZH: '免費 GPS', JA: 'GPS無料', ES: 'GPS gratis', KO: '무료 GPS',
    }),
    titles: copy({
      EN: 'Member Exclusives', ZH: '會員專屬禮遇', JA: 'メンバー限定特典', ES: 'Exclusivas para miembros', KO: '회원 전용 혜택',
    }),
    subtitles: copy({
      EN: 'Sign in to claim a free GPS for your rental.', ZH: '登入領取免費 GPS 租用優惠。',
      JA: 'ログインして無料GPS特典を受け取れます。', ES: 'Inicia sesión para obtener un GPS gratis.', KO: '로그인하고 무료 GPS 혜택을 받으세요.',
    }),
    summaries: copy({
      EN: 'One per member', ZH: '每位會員限領一次', JA: '会員お一人様1回', ES: 'Uno por miembro', KO: '회원당 1회',
    }),
    terms: copy({
      EN: [
        'Coupons are credited to your wallet after sign-in and apply automatically when the trip matches.',
        'Each member may hold one of each coupon unless otherwise stated.',
        'Member coupons cannot be combined with each other or with public deals.',
      ],
      ZH: [
        '登入領取後券存入券夾，行程符合時自動生效。',
        '每張券每人限領一次（另有標註除外）。',
        '會員券之間及與公開活動均不可疊加。',
      ],
      JA: [
        'クーポンはログイン後ウォレットに入り、条件に合う行程で自動適用されます。',
        '各クーポンはお一人様1枚まで（別途記載を除く）。',
        'メンバークーポン同士、公開キャンペーンとの併用はできません。',
      ],
      ES: [
        'Los cupones se guardan en tu cartera tras iniciar sesión y se aplican cuando el viaje coincide.',
        'Cada miembro puede tener uno de cada cupón salvo indicación.',
        'Los cupones de miembro no se combinan entre sí ni con ofertas públicas.',
      ],
      KO: [
        '로그인 후 지갑에 저장되며 조건이 맞는 여정에 자동 적용됩니다.',
        '각 쿠폰은 1인 1매(별도 안내 제외).',
        '회원 쿠폰 간 또는 공개 프로모션과 중복 적용 불가.',
      ],
    }),
  },
  {
    slug: 'electric-getaway',
    kind: 'deal',
    couponIds: ['cpn-ev-8'],
    heroImage: '/images/vehicles/electric-sedan.jpg',
    highlightLabels: copy({
      EN: '8% off EV', ZH: '電動車 92 折',
      JA: 'EV 8% OFF', ES: '8% dto. EV', KO: 'EV 8% 할인',
    }),
    titles: copy({
      EN: 'Electric Getaway Deal', ZH: '電動車出遊優惠',
      JA: 'EV旅セール', ES: 'Oferta eléctrica', KO: 'EV 여행 세일',
    }),
    subtitles: copy({
      EN: '8% off Premium EV rentals, applied automatically at search.',
      ZH: '豪華電動車租金 92 折，搜尋自動生效。',
      JA: 'プレミアムEVが8%OFF。検索時に自動適用。',
      ES: '8% de descuento en EV premium, aplicado al buscar.',
      KO: '프리미엄 EV 8% 할인, 검색 시 자동 적용.',
    }),
    summaries: copy({
      EN: 'Premium vehicle group · pick-up within the campaign window',
      ZH: '豪華車型組 · 取車需在活動期內',
      JA: 'プレミアム車種・期間内の受取',
      ES: 'Grupo Premium · recogida en la ventana',
      KO: '프리미엄 차종 · 기간 내 인수',
    }),
    terms: copy({
      EN: [
        'Applies automatically to Premium vehicle group rates at search.',
        'Discount applies to the rental rate only; cannot be combined with a wallet coupon.',
      ],
      ZH: [
        '搜尋時於豪華車型組報價自動生效。',
        '僅適用於租金折扣，不可與券夾優惠券疊加。',
      ],
      JA: [
        'プレミアム車種の検索レートに自動適用。',
        '料金のみ割引。ウォレットクーポンとの併用不可。',
      ],
      ES: [
        'Se aplica automáticamente a las tarifas del grupo Premium en la búsqueda.',
        'Solo sobre la tarifa de alquiler; no combinable con cupones de cartera.',
      ],
      KO: [
        '프리미엄 차종 요금에 검색 시 자동 적용.',
        '대여 요금에만 적용되며 지갑 쿠폰과 중복 불가.',
      ],
    }),
  },
];

export function getCouponById(couponId: string | undefined): Coupon | undefined {
  return couponId ? COUPON_CATALOG.find((coupon) => coupon.couponId === couponId) : undefined;
}

/** Resolves a user-typed code or URL promo param to a published template (BR-011/BR-013). */
export function findCouponByCode(code: string | undefined): Coupon | undefined {
  const normalized = code?.trim().toUpperCase();
  if (!normalized) return undefined;
  return COUPON_CATALOG.find(
    (coupon) =>
      coupon.promotionCode.toUpperCase() === normalized
  );
}

export function getCampaign(slug: string | undefined): DealCampaign | undefined {
  return slug ? DEAL_CAMPAIGNS.find((campaign) => campaign.slug === slug) : undefined;
}

/** Resolves the landing campaign slug for a coupon's "Book now" entry (falls back to member-perks). */
export function getCampaignSlugForCoupon(couponId: string): string {
  const match = DEAL_CAMPAIGNS.find((campaign) => campaign.couponIds.includes(couponId));
  return match ? match.slug : 'member-perks';
}

export function runningCampaigns(now = Date.now()) {
  return DEAL_CAMPAIGNS.filter(campaign => campaign.couponIds.some(id => {
    const coupon = getCouponById(id);
    return coupon && !coupon.withdrawn && Date.parse(coupon.claimWindow.start) <= now
      && now <= Math.min(Date.parse(coupon.claimWindow.end), Date.parse(coupon.useByPickup.end));
  }));
}
