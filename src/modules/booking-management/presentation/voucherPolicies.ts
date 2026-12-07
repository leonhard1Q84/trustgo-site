import { routeToLanguage, type Language, type RouteLanguage } from '@/i18n/locales';

function text(lang: Language, zh: string, ja: string, en: string, es: string, ko: string) {
  return { ZH: zh, JA: ja, EN: en, ES: es, KO: ko }[lang] ?? en;
}

function parseWallClock(value?: string): number | undefined {
  const match = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d):(\d\d)/.exec(value?.trim() ?? '');
  if (!match) return undefined;
  const [, y, m, d, h, min] = match;
  return Date.UTC(+y, +m - 1, +d, +h, +min);
}

function formatUtcWallClock(ts: number, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(ts));
}

function normalizeCountryCode(raw?: string): string {
  const value = raw?.trim().toUpperCase() ?? '';
  if (!value) return '';
  if (['JP', 'JPN', 'JAPAN', '日本'].includes(value)) return 'JP';
  if (['TW', 'TWN', 'TAIWAN', '台灣', '臺灣'].includes(value)) return 'TW';
  if (['US', 'USA', 'UNITED STATES', '美國'].includes(value)) return 'US';
  if (['TH', 'THA', 'THAILAND', '泰國'].includes(value)) return 'TH';
  if (['MY', 'MYS', 'MALAYSIA', '馬來西亞'].includes(value)) return 'MY';
  return value;
}

export function cancellationPolicyLines(
  pickupDateTime: string | undefined,
  freeHours: number,
  lang: RouteLanguage,
  locale: string
): string[] {
  const language = routeToLanguage(lang);
  const pickup = parseWallClock(pickupDateTime);
  if (!pickup) {
    return [
      text(
        language,
        '取消規則請於取車前向 TrustGo 核實。',
        'キャンセル規定は受取前に TrustGo へご確認ください。',
        'Contact TrustGo before pick-up to confirm the cancellation rules.',
        'Confirma las reglas de cancelación con TrustGo antes de la recogida.',
        '차량 인수 전 TrustGo에 취소 규정을 확인해 주세요.'
      ),
    ];
  }

  if (freeHours <= 0) {
    return [
      text(
        language,
        '此費率為不可退款方案，取消或未取車（No-show）將收取預付金額 100%。',
        'この料金は返金不可プランです。キャンセルまたはノーショーの場合、前払金額の100%が申し受けられます。',
        'This is a non-refundable rate. Cancellation or no-show incurs 100% of the prepaid amount.',
        'Esta tarifa no es reembolsable. La cancelación o no presentarse conlleva un cargo del 100% del prepago.',
        '환불 불가 요금입니다. 취소 또는 노쇼 시 선결제 금액의 100%가 부과됩니다.'
      ),
      text(
        language,
        '所有時間均為取車門店當地時間。',
        '日時はすべて受取店舗の現地時間です。',
        'All times are in the pick-up branch local time.',
        'Todas las horas corresponden a la hora local de la oficina de recogida.',
        '모든 시간은 픽업 지점 현지 시간 기준입니다.'
      ),
    ];
  }

  const partialHours = Math.min(12, Math.max(2, Math.floor(freeHours / 4)));
  const free = formatUtcWallClock(pickup - freeHours * 3_600_000, locale);
  const partial = formatUtcWallClock(pickup - partialHours * 3_600_000, locale);

  return [
    text(
      language,
      `可免費取消：${free} 前（當地時間）`,
      `無料キャンセル：${free}まで（現地時間）`,
      `Free cancellation: before ${free} (local time)`,
      `Cancelación gratuita: antes de ${free} (hora local)`,
      `무료 취소: ${free}까지(현지 시간)`
    ),
    text(
      language,
      `取消收取預付金額 50%：${free} 起至 ${partial} 前`,
      `キャンセル料50%：${free}から${partial}まで`,
      `50% of the prepaid amount: from ${free} until before ${partial}`,
      `Cargo del 50% del prepago: desde ${free} hasta antes de ${partial}`,
      `선결제 금액의 50%: ${free}부터 ${partial} 전까지`
    ),
    text(
      language,
      `取消收取預付金額 100%：${partial} 後（含 No-show）`,
      `キャンセル料100%：${partial}以降（ノーショーを含む）`,
      `100% of the prepaid amount: after ${partial}, including no-show`,
      `Cargo del 100% del prepago: después de ${partial}, incluido no presentarse`,
      `선결제 금액의 100%: ${partial} 이후(노쇼 포함)`
    ),
    text(
      language,
      '所有時間均為取車門店當地時間。',
      '日時はすべて受取店舗の現地時間です。',
      'All times are in the pick-up branch local time.',
      'Todas las horas corresponden a la hora local de la oficina de recogida.',
      '모든 시간은 픽업 지점 현지 시간 기준입니다.'
    ),
  ];
}

export function depositPolicyLines(
  depositAmount: number | undefined,
  amountText: string | undefined,
  lang: RouteLanguage
): string[] {
  const language = routeToLanguage(lang);

  if (depositAmount === 0) {
    return [
      text(
        language,
        '此預訂為免押金方案（預授權金額為 0），取車時仍須出示主駕駛人名下有效實體信用卡作身份與費用擔保。',
        'この予約はデポジット不要プラン（仮押さえ額 0）です。受取時は本人確認および付帯費用保証のため主運転者名義の実物クレジットカードをご提示ください。',
        'This booking qualifies for zero security deposit (0 pre-authorization). Please still bring the main driver’s physical credit card for verification and incidental charges.',
        'Esta reserva tiene depósito cero (preautorización de 0). Lleva igualmente la tarjeta de crédito física del conductor principal para verificación y posibles cargos adicionales.',
        '이 예약은 보증금 면제(가승인 0) 상품입니다. 신원 확인 및 부대 비용 보증을 위해 주 운전자 명의 실물 신용카드를 지참해 주세요.'
      ),
      text(
        language,
        '信用卡有效期須至少 6 個月；不接受借記卡、預付卡或現金。',
        'カード有効期限は6か月以上必要です。デビットカード・プリペイドカード・現金は利用できません。',
        'The card must be valid for at least 6 months. Debit cards, prepaid cards, and cash are not accepted.',
        'La tarjeta debe tener al menos 6 meses de vigencia. No se aceptan tarjetas de débito, prepago ni efectivo.',
        '카드 유효기간은 6개월 이상이어야 하며 체크카드·선불카드·현금은 사용할 수 없습니다.'
      ),
    ];
  }

  const amount =
    amountText ??
    text(
      language,
      '門店公告金額',
      '店舗指定金額',
      'the branch-specified amount',
      'el importe indicado por la oficina',
      '지점 고지 금액'
    );

  return [
    text(
      language,
      `取車時門店將以主駕駛人名下實體信用卡預授權押金約 ${amount}。`,
      `受取時に主運転者名義の実物クレジットカードで約 ${amount} を仮押さえします。`,
      `At pick-up, the branch pre-authorizes approximately ${amount} on the main driver’s physical credit card.`,
      `En la recogida, la oficina preautoriza aproximadamente ${amount} en la tarjeta de crédito física del conductor principal.`,
      `픽업 시 주 운전자 명의 실물 신용카드로 약 ${amount}을 가승인합니다.`
    ),
    text(
      language,
      '信用卡有效期須至少 6 個月；押金不接受借記卡、預付卡或現金。',
      'カード有効期限は6か月以上必要です。デビットカード・プリペイドカード・現金は利用できません。',
      'The card must be valid for at least 6 months. Debit cards, prepaid cards, and cash are not accepted for the deposit.',
      'La tarjeta debe tener al menos 6 meses de vigencia. No se aceptan tarjetas de débito, prepago ni efectivo para el depósito.',
      '카드 유효기간은 6개월 이상이어야 하며 체크카드·선불카드·현금은 보증금에 사용할 수 없습니다.'
    ),
    text(
      language,
      '還車確認無車損、盜竊、未付通行費或罰款後，押金預授權將解除；實際恢復可用額度時間依發卡行處理。',
      '返却時に車損・盗難・未払い通行料金や罰金がなければ解除されます。利用可能枠の回復時期はカード会社によります。',
      'The hold is released after return when there is no damage, theft, unpaid toll, or fine; the card issuer controls when available credit is restored.',
      'La retención se libera tras la devolución si no hay daños, robo, peajes ni multas pendientes; el emisor controla cuándo se restaura el crédito.',
      '반납 시 파손, 도난, 미납 통행료나 범칙금이 없으면 가승인이 해제되며 이용 한도 복구 시점은 카드사에 따릅니다.'
    ),
  ];
}

export function documentRequirementLines(
  licenseRegion: string | undefined,
  pickupCountryCode: string | undefined,
  lang: RouteLanguage
): string[] {
  const language = routeToLanguage(lang);
  const isJapanPickup = pickupCountryCode === 'JP';
  const normalizedLicense = normalizeCountryCode(licenseRegion);
  const isLocal = Boolean(
    normalizedLicense && pickupCountryCode && normalizedLicense === pickupCountryCode
  );

  if (isJapanPickup && isLocal) {
    return [
      text(
        language,
        '當地居民身份：日本政府簽發的有效實體身份證件（如駕照、在留卡或個人番號卡）。',
        '国内在住者：日本の有効な実物身分証明書（免許証、在留カード、マイナンバーカード等）。',
        'Local resident: a valid physical government-issued Japanese ID, such as a driving licence, residence card, or My Number card.',
        'Residente local: documento físico válido emitido en Japón, como licencia, tarjeta de residencia o My Number.',
        '현지 거주자: 일본 정부 발행 유효 실물 신분증(운전면허, 재류카드, 마이넘버 카드 등).'
      ),
      text(
        language,
        '日本有效實體駕照原件，且領照時間滿 1 年以上。',
        '有効な日本の運転免許証原本で、取得後1年以上経過していること。',
        'Original valid Japanese driving licence held for at least 1 year.',
        'Licencia japonesa original válida con al menos 1 año de antigüedad.',
        '취득 후 1년 이상 경과한 유효한 일본 실물 운전면허증 원본.'
      ),
    ];
  }

  if (isJapanPickup) {
    return [
      text(
        language,
        '非當地旅客：有效護照原件。',
        '国外からの旅行者：有効なパスポート原本。',
        'Non-local visitor: valid original passport.',
        'Visitante no local: pasaporte original válido.',
        '비현지 방문객: 유효한 여권 원본.'
      ),
      text(
        language,
        '護照資訊相符的本國實體駕照原件，以及 1949 年日內瓦公約紙質國際駕照（IDP）原件。',
        'パスポートと一致する自国の免許証原本、および1949年ジュネーブ条約に基づく冊子型国際運転免許証（IDP）原本。',
        'Original physical home-country driving licence matching the passport, plus the original paper 1949 Geneva Convention IDP booklet.',
        'Licencia nacional física original coincidente con el pasaporte y el cuadernillo original IDP de Ginebra de 1949.',
        '여권 정보와 일치하는 자국 실물 운전면허증 원본 및 1949년 제네바 협약 종이 책자형 국제운전면허증(IDP) 원본.'
      ),
      text(
        language,
        '瑞士、德國、法國、台灣、比利時或摩納哥駕照，可改用駕照原件加 JAF 或駐日使館簽發的官方日文翻譯件。',
        'スイス・ドイツ・フランス・台湾・ベルギー・モナコの免許証は、原本およびJAFまたは駐日大使館発行の公式日本語翻訳文でも可。',
        'Licences from Switzerland, Germany, France, Taiwan, Belgium, or Monaco may instead use the original licence plus an official Japanese translation issued by JAF or the relevant embassy in Japan.',
        'Las licencias de Suiza, Alemania, Francia, Taiwán, Bélgica o Mónaco pueden usar la licencia original más una traducción oficial japonesa de JAF o la embajada correspondiente.',
        '스위스·독일·프랑스·대만·벨기에·모나코 면허는 원본과 JAF 또는 주일 대사관 발행 공식 일본어 번역문으로 대체할 수 있습니다.'
      ),
      text(
        language,
        '中國內地駕照不能在日本取車；駕照翻譯件不能替代 IDP。',
        '中国本土の免許証では日本で車両を受け取れません。免許翻訳文はIDPの代わりになりません。',
        'Mainland Chinese licences cannot be used for pick-up in Japan; licence translations do not replace an IDP.',
        'Las licencias de China continental no sirven para recoger en Japón; las traducciones no sustituyen un IDP.',
        '중국 본토 면허증으로는 일본에서 차량을 인수할 수 없으며 번역문은 IDP를 대체할 수 없습니다.'
      ),
    ];
  }

  return [
    text(
      language,
      '有效護照或政府簽發之帶照片身份證件原件。',
      '有効なパスポートまたは政府発行の写真付き身分証明書原本。',
      'Valid original passport or government-issued photo ID.',
      'Pasaporte original válido o documento oficial de identidad con foto.',
      '유효한 여권 원본 또는 정부 발행 사진 부착 신분증.'
    ),
    text(
      language,
      '主駕駛人名下有效實體駕照原件；如駕照非當地官方語言或非拉丁字母，須同時攜帶有效國際駕照（IDP）原件。',
      '主運転者名義の有効な実物運転免許証原本（現地公用語またはアルファベット表記でない場合は国際運転免許証原本も必要）。',
      'Main driver’s valid physical driving licence; an International Driving Permit (IDP) is also required if the licence is not in the local language or Roman alphabet.',
      'Licencia de conducir física original del conductor principal; se requiere también permiso internacional (IDP) si no está en el idioma local o alfabeto latino.',
      '주 운전자 명의 유효한 실물 운전면허증 원본(현지 공용어 또는 영문 표기가 아닌 경우 국제운전면허증 원본 함께 지참).'
    ),
    text(
      language,
      '主駕駛人名下有效實體信用卡，供門店辦理押金預授權或費用擔保。',
      'デポジット仮押さえまたは保証用の主運転者名義の実物クレジットカード。',
      'Main driver’s physical credit card for security deposit pre-authorization.',
      'Tarjeta de crédito física del conductor principal para la preautorización del depósito.',
      '보증금 가승인용 주 운전자 명의 실물 신용카드.'
    ),
  ];
}
