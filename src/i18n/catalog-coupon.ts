import type { Language } from './locales';

/**
 * Coupon feature copy (SPEC 2026-12-coupon-promotion §7). Keys use the
 * coupon_<scope>_<name> convention; template names/benefits/terms live in
 * the coupon catalog itself.
 */
export const couponTranslations: Record<string, Record<Language, string>> = {
  coupon_add_discount: {
    EN: 'Add discount',
    ZH: '新增優惠',
    JA: '割引を追加',
    ES: 'Añadir descuento',
    KO: '할인 추가',
  },
  coupon_guest_ready: {
    EN: 'Saved for this session',
    ZH: '已為本次瀏覽保留',
    JA: 'このセッションに保存しました',
    ES: 'Guardado para esta sesión',
    KO: '이번 방문에만 저장됐어요',
  },
  coupon_save_login: {
    EN: 'Sign in to save',
    ZH: '登入並存入券夾',
    JA: 'ログインして保存',
    ES: 'Inicia sesión para guardar',
    KO: '로그인하고 저장',
  },
  coupon_unavailable: {
    EN: 'This offer is unavailable',
    ZH: '此優惠目前無法使用',
    JA: 'この特典は利用できません',
    ES: 'Esta oferta no está disponible',
    KO: '현재 이용할 수 없는 혜택입니다',
  },
  coupon_not_applicable: {
    EN: 'Your selected offer does not apply to this trip. Check the rates below.',
    ZH: '所選優惠不適用於此行程，請查看下方費率。',
    JA: '選択した特典はこの旅程には適用されません。下記の料金をご確認ください。',
    ES: 'La oferta elegida no se aplica a este viaje. Consulta las tarifas.',
    KO: '선택한 혜택은 이 일정에 적용되지 않습니다. 아래 요금을 확인하세요.',
  },
  nav_deals: {
    EN: 'Deals', ZH: '優惠', JA: 'お得なプラン', ES: 'Ofertas', KO: '프로모션',
  },
  coupon_wallet_title: {
    EN: 'My Coupons', ZH: '我的券夾', JA: 'クーポンウォレット', ES: 'Mis cupones', KO: '내 쿠폰',
  },
  coupon_wallet_subtitle: {
    EN: 'Coupons in your wallet apply automatically when your trip matches — one per booking.',
    ZH: '券夾中的優惠券會在行程符合時自動生效，每次預訂限用一張。',
    JA: 'ウォレット内のクーポンは条件に合う予約に自動適用されます。1予約につき1枚。',
    ES: 'Los cupones de tu cartera se aplican automáticamente cuando el viaje coincide: uno por reserva.',
    KO: '지갑의 쿠폰은 조건이 맞는 여정에 자동 적용되며 예약당 1장만 사용됩니다.',
  },
  coupon_wallet_empty: {
    EN: 'No coupons yet. Claim a member offer or redeem a code below.',
    ZH: '暫無優惠券。可在下方領取會員券或兌換券碼。',
    JA: 'クーポンはまだありません。下でメンバークーポンの受取やコード入力ができます。',
    ES: 'Aún no tienes cupones. Reclama una oferta de miembro o canjea un código abajo.',
    KO: '아직 쿠폰이 없어요. 아래에서 회원 쿠폰을 수령하거나 코드를 입력하세요.',
  },
  coupon_wallet_held: {
    EN: 'In your wallet', ZH: '已存入券夾', JA: 'ウォレット内', ES: 'En tu cartera', KO: '내 지갑',
  },
  coupon_wallet_claimable: {
    EN: 'Available to claim', ZH: '可領取的券', JA: '受け取れるクーポン', ES: 'Disponibles para reclamar', KO: '수령 가능한 쿠폰',
  },
  coupon_redeem_title: {
    EN: 'Redeem a code', ZH: '兌換券碼', JA: 'コードを入力', ES: 'Canjear un código', KO: '코드 사용',
  },
  coupon_redeem_placeholder: {
    EN: 'Enter coupon code', ZH: '輸入券碼', JA: 'クーポンコードを入力', ES: 'Introduce el código', KO: '쿠폰 코드 입력',
  },
  coupon_redeem_cta: {
    EN: 'Redeem', ZH: '兌換', JA: '適用', ES: 'Canjear', KO: '적용',
  },
  coupon_redeem_success: {
    EN: 'Coupon saved to your wallet.', ZH: '券已存入券夾。', JA: 'クーポンをウォレットに保存しました。', ES: 'Cupón guardado en tu cartera.', KO: '쿠폰이 지갑에 저장됐어요.',
  },
  coupon_redeem_applied: {
    EN: 'Discount applied to this search.', ZH: '已對本次搜尋生效。', JA: 'この検索に割引を適用しました。', ES: 'Descuento aplicado a esta búsqueda.', KO: '이 검색에 할인이 적용됐어요.',
  },
  coupon_claim_cta: {
    EN: 'Claim', ZH: '領取', JA: '受け取る', ES: 'Reclamar', KO: '받기',
  },
  coupon_claimed: {
    EN: 'In your wallet', ZH: '已在券夾', JA: 'ウォレットに保存済み', ES: 'En tu cartera', KO: '지갑에 있음',
  },
  coupon_sold_out: {
    EN: 'Fully claimed', ZH: '已領完', JA: '配布終了', ES: 'Agotado', KO: '모두 소진',
  },
  coupon_closed: {
    EN: 'Ended', ZH: '已結束', JA: '終了', ES: 'Finalizada', KO: '종료됨',
  },
  coupon_claim_sign_in: {
    EN: 'Sign in to claim', ZH: '登入後領取', JA: 'ログインして受け取る', ES: 'Inicia sesión para reclamar', KO: '로그인 후 받기',
  },
  coupon_status_active: {
    EN: 'Ready to use', ZH: '可使用', JA: '利用可能', ES: 'Lista para usar', KO: '사용 가능',
  },
  coupon_status_in_use: {
    EN: 'In use', ZH: '使用中', JA: '使用中', ES: 'En uso', KO: '사용 중',
  },
  coupon_status_used: {
    EN: 'Used', ZH: '已使用', JA: '使用済み', ES: 'Usado', KO: '사용 완료',
  },
  coupon_status_expired: {
    EN: 'Expired', ZH: '已過期', JA: '期限切れ', ES: 'Caducado', KO: '만료됨',
  },
  coupon_status_invalid: {
    EN: 'Unavailable', ZH: '已失效', JA: '無効', ES: 'No disponible', KO: '사용 불가',
  },
  coupon_use_by: {
    EN: 'Pick up by {date}', ZH: '{date} 前取車', JA: '{date}までに受取', ES: 'Recoge antes del {date}', KO: '{date}까지 인수',
  },
  coupon_use_now: {
    EN: 'Book now', ZH: '立即預訂', JA: '今すぐ予約', ES: 'Reservar ahora', KO: '지금 예약',
  },
  coupon_view_terms: {
    EN: 'Terms & conditions', ZH: '條款與細則', JA: '利用規約', ES: 'Términos y condiciones', KO: '이용 약관',
  },
  coupon_apply_title: {
    EN: 'Apply Discount', ZH: '使用優惠', JA: '割引を適用', ES: 'Aplicar descuento', KO: '할인 적용',
  },
  coupon_apply_subtitle: {
    EN: 'Enter a promo code or choose an offer. Conditions apply.',
    ZH: '輸入優惠碼或選擇優惠，須符合適用條件。',
    JA: 'プロモコードを入力するか、特典を選択してください。適用条件があります。',
    ES: 'Introduce un código o elige una oferta. Se aplican condiciones.',
    KO: '프로모션 코드를 입력하거나 혜택을 선택하세요. 이용 조건이 적용됩니다.',
  },
  coupon_apply_button: {
    EN: 'Apply', ZH: '使用', JA: '適用', ES: 'Aplicar', KO: '적용',
  },
  coupon_apply_remove: {
    EN: 'Remove', ZH: '移除', JA: '解除', ES: 'Quitar', KO: '해제',
  },
  coupon_applied_banner: {
    EN: 'Discounts applied', ZH: '優惠已生效', JA: '割引適用中', ES: 'Descuentos aplicados', KO: '할인 적용됨',
  },
  coupon_edit: {
    EN: 'Edit', ZH: '編輯', JA: '編集', ES: 'Editar', KO: '편집',
  },
  coupon_applied_tag: {
    EN: 'Coupon applied', ZH: '已用券', JA: 'クーポン適用済み', ES: 'Cupón aplicado', KO: '쿠폰 적용됨',
  },
  coupon_your_coupons: {
    EN: 'Your coupons', ZH: '我的券', JA: 'お持ちのクーポン', ES: 'Tus cupones', KO: '내 쿠폰',
  },
  coupon_not_for_trip: {
    EN: 'Not eligible for this trip', ZH: '不適用於本行程', JA: 'この旅程には利用できません', ES: 'No válido para este viaje', KO: '이 여정에는 적용되지 않아요',
  },
  coupon_sign_in_hint: {
    EN: 'Sign in to use your wallet coupons', ZH: '登入後可使用券夾優惠', JA: 'ログインするとウォレットのクーポンが使えます', ES: 'Inicia sesión para usar tus cupones', KO: '로그인하면 지갑 쿠폰을 사용할 수 있어요',
  },
  coupon_error_invalid: {
    EN: "This code isn't valid.", ZH: '券碼無效。', JA: 'このコードは無効です。', ES: 'Este código no es válido.', KO: '유효하지 않은 코드예요.',
  },
  coupon_error_closed: {
    EN: 'This coupon is no longer available.', ZH: '該優惠已結束。', JA: 'このクーポンは終了しました。', ES: 'Este cupón ya no está disponible.', KO: '종료된 쿠폰이에요.',
  },
  coupon_error_soldout: {
    EN: 'This coupon has been fully claimed.', ZH: '該券已領完。', JA: 'このクーポンは配布終了です。', ES: 'Este cupón está agotado.', KO: '모두 소진된 쿠폰이에요.',
  },
  coupon_error_quota: {
    EN: 'You already hold this coupon.', ZH: '你已持有該券。', JA: 'このクーポンはすでに保有しています。', ES: 'Ya tienes este cupón.', KO: '이미 보유한 쿠폰이에요.',
  },
  coupon_error_auth: {
    EN: 'Sign in to use coupons.', ZH: '請先登入再使用券。', JA: 'クーポンの利用にはログインが必要です。', ES: 'Inicia sesión para usar cupones.', KO: '로그인 후 쿠폰을 사용할 수 있어요.',
  },
  coupon_error_generic: {
    EN: "Couldn't apply the coupon. Please try again.", ZH: '未能使用優惠券，請重試。', JA: 'クーポンを適用できませんでした。もう一度お試しください。', ES: 'No se pudo aplicar el cupón. Inténtalo de nuevo.', KO: '쿠폰을 적용하지 못했어요. 다시 시도해 주세요.',
  },
  coupon_line_label: {
    EN: 'Coupon discount', ZH: '優惠券折扣', JA: 'クーポン割引', ES: 'Descuento de cupón', KO: '쿠폰 할인',
  },
  coupon_you_save: {
    EN: 'You save {amount}', ZH: '已省 {amount}', JA: '{amount}お得', ES: 'Ahorras {amount}', KO: '{amount} 절약',
  },
  coupon_perk_included: {
    EN: 'Included with your coupon', ZH: '含券贈項目', JA: 'クーポン特典付き', ES: 'Incluido con tu cupón', KO: '쿠폰 포함 혜택',
  },
  coupon_claim_hint_title: {
    EN: 'Save more with coupons', ZH: '用券更划算', JA: 'クーポンでもっとお得に', ES: 'Ahorra más con cupones', KO: '쿠폰으로 더 저렴하게',
  },
  coupon_claim_hint_body: {
    EN: 'Sign in to claim member coupons — eligible coupons apply automatically.',
    ZH: '登入領取會員券，符合條件時自動生效。',
    JA: 'ログインしてメンバークーポンを受け取ると、条件に合う予約に自動適用されます。',
    ES: 'Inicia sesión para reclamar cupones; los elegibles se aplican automáticamente.',
    KO: '로그인해 회원 쿠폰을 받으면 조건에 맞을 때 자동 적용돼요.',
  },
  coupon_deals_title: {
    EN: 'Deals & Coupons', ZH: '優惠與券', JA: 'お得なプラン・クーポン', ES: 'Ofertas y cupones', KO: '프로모션 & 쿠폰',
  },
  coupon_deals_subtitle: {
    EN: 'Seasonal offers and member coupons — savings apply automatically on eligible trips.',
    ZH: '季節優惠與會員券，符合條件的行程自動生效。',
    JA: '期間限定オファーとメンバークーポン。条件に合う予約に自動適用されます。',
    ES: 'Ofertas de temporada y cupones de miembro: el ahorro se aplica solo en viajes elegibles.',
    KO: '시즌 프로모션과 회원 쿠폰 — 조건이 맞는 여정에 자동 적용됩니다.',
  },
  coupon_deals_member: {
    EN: 'Coupons to claim',
    ZH: '可領取的優惠券',
    JA: '受け取れるクーポン',
    ES: 'Cupones disponibles',
    KO: '받을 수 있는 쿠폰',
  },
  coupon_deals_public: {
    EN: 'Current offers', ZH: '當前優惠', JA: '現在のキャンペーン', ES: 'Ofertas actuales', KO: '진행 중 프로모션',
  },
  coupon_view_offer: {
    EN: 'View offer', ZH: '查看優惠', JA: '詳細を見る', ES: 'Ver oferta', KO: '자세히 보기',
  },
  coupon_campaign_cta: {
    EN: 'Search rentals', ZH: '搜尋租車', JA: 'レンタカーを検索', ES: 'Buscar coches', KO: '렌터카 검색',
  },
  coupon_terms_title: {
    EN: 'Terms & Conditions', ZH: '條款與細則', JA: '利用規約', ES: 'Términos y condiciones', KO: '이용 약관',
  },
  coupon_booking_line: {
    EN: 'Coupon applied', ZH: '已用優惠券', JA: 'クーポン適用済み', ES: 'Cupón aplicado', KO: '쿠폰 적용됨',
  },
  coupon_switch: {
    EN: 'Change coupon', ZH: '更換優惠券', JA: 'クーポンを変更', ES: 'Cambiar cupón', KO: '쿠폰 변경',
  },
  coupon_switch_to: {
    EN: 'Use this coupon', ZH: '使用此券', JA: 'このクーポンを使う', ES: 'Usar este cupón', KO: '이 쿠폰 사용',
  },
  coupon_one_per_booking: {
    EN: 'One coupon per booking', ZH: '每次預訂限用一張券', JA: '1予約につきクーポン1枚', ES: 'Un cupón por reserva', KO: '예약당 쿠폰 1장',
  },
  coupon_home_teaser_title: {
    EN: 'Featured offer',
    ZH: '精選優惠',
    JA: 'おすすめの特典',
    ES: 'Oferta destacada',
    KO: '추천 혜택',
  },
  coupon_home_min_days: {
    EN: 'Rentals of {days}+ days', ZH: '租期滿 {days} 天', JA: '{days}日以上のレンタル',
    ES: 'Alquileres de {days} días o más', KO: '{days}일 이상 대여',
  },
  coupon_home_dismiss: {
    EN: 'Dismiss featured offer', ZH: '關閉精選優惠', JA: 'おすすめの特典を閉じる',
    ES: 'Cerrar oferta destacada', KO: '추천 혜택 닫기',
  },
  coupon_home_teaser_cta: {
    EN: 'Browse deals', ZH: '瀏覽優惠', JA: 'お得なプランを見る', ES: 'Ver ofertas', KO: '프로모션 보기',
  },
  coupon_deals_meta_description: {
    EN: 'Current TrustGo car rental deals and member coupons — seasonal discounts and perks applied automatically on eligible rentals.',
    ZH: '查看 TrustGo 當前租車優惠與會員券——季節折扣與禮遇在符合條件的預訂自動生效。',
    JA: 'TrustGoの最新レンタカー割引とメンバークーポン。対象のレンタルに自動適用される季節割引や特典。',
    ES: 'Ofertas actuales de alquiler y cupones de miembro de TrustGo: descuentos de temporada y ventajas aplicadas automáticamente.',
    KO: 'TrustGo 최신 렌터카 프로모션과 회원 쿠폰 — 조건에 맞는 예약에 자동 적용되는 시즌 할인과 혜택.',
  },
  coupon_deals_meta_title: {
    EN: 'Car Rental Deals & Coupons', ZH: '租車優惠與券', JA: 'レンタカー割引・クーポン', ES: 'Ofertas y cupones de alquiler', KO: '렌터카 프로모션 & 쿠폰',
  },
  coupon_code_label: {
    EN: 'Code', ZH: '券碼', JA: 'コード', ES: 'Código', KO: '코드',
  },
  coupon_perk_badge: {
    EN: 'Free perk', ZH: '免費禮遇', JA: '無料特典', ES: 'Extra gratis', KO: '무료 혜택',
  },
  coupon_rental_rate: {
    EN: 'Rental rate', ZH: '租金優惠', JA: 'レンタル料金', ES: 'Tarifa base', KO: '대여 요금',
  },
  coupon_rate_value: {
    EN: '{value}%', ZH: '{value} 折', JA: '{value}%', ES: '{value}%', KO: '{value}%',
  },
  coupon_off_caption: {
    EN: 'off', ZH: '租金優惠', JA: '割引', ES: 'dto.', KO: '할인',
  },
  coupon_rate_off_caption: {
    EN: 'Rental rate', ZH: '租金直減', JA: 'レンタル料金', ES: 'En la tarifa', KO: '대여 요금',
  },
  coupon_deals_hero_cta: {
    EN: 'Explore offers', ZH: '查看全部優惠', JA: 'キャンペーンを見る', ES: 'Ver ofertas', KO: '혜택 둘러보기',
  },
  coupon_campaign_applied_detail: {
    EN: 'Offer selected. Search to see eligible rates.',
    ZH: '已選取優惠，搜尋後即可查看適用費率。',
    JA: '特典を選択しました。検索して対象料金をご確認ください。',
    ES: 'Oferta seleccionada. Busca para ver las tarifas aplicables.',
    KO: '혜택을 선택했어요. 검색해서 적용 요금을 확인하세요.',
  },
  coupon_how_it_works: {
    EN: 'How to use this offer', ZH: '如何享此優惠', JA: 'ご利用ステップ', ES: 'Cómo usar esta oferta', KO: '혜택 이용 방법',
  },
  coupon_step_1_title: {
    EN: 'Choose location & dates', ZH: '選擇門市與取還車日期', JA: '店舗と日程を選択', ES: 'Elige oficina y fechas', KO: '지점과 일정 선택',
  },
  coupon_step_1_body: {
    EN: 'Pick your pick-up location and rental dates that meet the offer conditions.',
    ZH: '輸入符合活動門檻的取還車地點與租期，無需額外輸入券碼。',
    JA: '条件に合う受取店舗と利用期間を選んで検索します。コード入力は不要です。',
    ES: 'Selecciona tu oficina y fechas que cumplan las condiciones, sin código adicional.',
    KO: '조건에 맞는 인수 지점과 대여 기간을 선택하세요. 별도 코드 입력이 필요 없습니다.',
  },
  coupon_step_2_title: {
    EN: 'See savings automatically', ZH: '搜尋結果自動顯示折後價', JA: '検索結果で割引を自動確認', ES: 'Descuento visible al buscar', KO: '검색 결과에 할인가 자동 표시',
  },
  coupon_step_2_body: {
    EN: 'Eligible vehicles show the discounted rate and savings upfront.',
    ZH: '符合資格的車型會直接標示原價與優惠價，省下金額一目了然。',
    JA: '対象車両には割引前後の料金と節約額が分かりやすく表示されます。',
    ES: 'Los vehículos elegibles muestran el precio original y el ahorro de inmediato.',
    KO: '대상 차량은 원래 요금과 할인 금액이 한눈에 표시됩니다.',
  },
  coupon_step_3_title: {
    EN: 'Lock in your booking', ZH: '確認預訂立即鎖定優惠', JA: '予約確定で割引をキープ', ES: 'Confirma y asegura tu ahorro', KO: '예약 확정으로 혜택 고정',
  },
  coupon_step_3_body: {
    EN: 'Complete your reservation to lock in the promotional rate.',
    ZH: '完成預訂即可鎖定活動優惠價，免費取消規則依所選費率為準。',
    JA: '予約を完了すると割引料金が確定します。キャンセル条件はプランに準じます。',
    ES: 'Completa tu reserva para asegurar la tarifa promocional.',
    KO: '예약을 완료하면 프로모션 요금이 확정됩니다.',
  },
  coupon_all_deals: {
    EN: 'All deals', ZH: '全部優惠', JA: 'すべてのキャンペーン', ES: 'Todas las ofertas', KO: '모든 프로모션',
  },
};
