import { routeToLanguage, type Language, type RouteLanguage } from '@/i18n/locales';
import { getStoreByCode, storeDirectory } from '@/modules/destination-search/store-directory';
import type { StoreLocationSnapshot } from '@/modules/destination-search/types';
import { buildDepotStoreInfo } from '@/modules/rate-details/domain/depot-info';

const MARKET_ZONES: Record<string, string> = {
  JP: 'Asia/Tokyo',
  TW: 'Asia/Taipei',
  TH: 'Asia/Bangkok',
  MY: 'Asia/Kuala_Lumpur',
  US: 'America/Los_Angeles',
};

function localizedText(
  lang: Language,
  zh: string,
  ja: string,
  en: string,
  es: string,
  ko: string
) {
  return { ZH: zh, JA: ja, EN: en, ES: es, KO: ko }[lang] ?? en;
}

function formatJapaneseNationalNumber(national: string) {
  if (/^\d{9}$/.test(national)) return national.replace(/^(\d)(\d{4})(\d{4})$/, '$1 $2 $3');
  if (/^\d{10}$/.test(national)) return national.replace(/^(\d{2})(\d{4})(\d{4})$/, '$1 $2 $3');
  return national.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
}

function formatPhoneContact(phone?: string) {
  if (!phone?.trim()) return undefined;
  const compact = phone.trim().replace(/[\s()]/g, '');
  const intl = /^(81|886|60|66)-0?(\d+)$/.exec(compact);
  if (!intl) {
    const display = phone.trim();
    return { display, href: `tel:${display.replace(/[^0-9+]/g, '')}` };
  }
  const [, country, national] = intl;
  const formattedNational =
    country === '81'
      ? formatJapaneseNationalNumber(national)
      : national.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
  const display = `+${country} ${formattedNational}`;
  return { display, href: `tel:${display.replace(/[^0-9+]/g, '')}` };
}

function findStore(location: string, storeCode?: string): StoreLocationSnapshot | undefined {
  if (storeCode) {
    const byCode = getStoreByCode(storeCode);
    if (byCode) return byCode;
  }
  const normalized = location.trim().toLowerCase();
  if (!normalized) return undefined;
  return storeDirectory.find(
    (candidate) =>
      candidate.storeCode.toLowerCase() === normalized ||
      Object.values(candidate.localizedNames).some((name) => name.toLowerCase() === normalized)
  );
}

function buildHandoverDirections(params: {
  language: Language;
  pickup: boolean;
  isAirport: boolean;
  accessType?: StoreLocationSnapshot['accessType'];
  accessGuide?: string;
  phoneDisplay?: string;
}): string[] {
  const { language, pickup, isAirport, accessType, accessGuide, phoneDisplay } = params;
  const lines: string[] = [];

  if (accessGuide?.trim()) {
    lines.push(accessGuide.trim());
  }

  if (pickup) {
    if (isAirport && accessType === 'shuttle') {
      lines.push(
        localizedText(
          language,
          phoneDisplay
            ? `提取行李並通過海關後，請致電門店 ${phoneDisplay} 安排免費接駁車前往門店。`
            : '提取行李並通過海關後，請依航廈指示前往免費接駁車乘車點前往門店。',
          phoneDisplay
            ? `手荷物受取・税関通過後、店舗（${phoneDisplay}）へご連絡のうえ無料送迎をご利用ください。`
            : '手荷物受取・税関通過後、空港内の案内表示に従い無料送迎乗り場へお越しください。',
          phoneDisplay
            ? `After collecting your luggage and clearing customs, call the branch at ${phoneDisplay} to arrange the free shuttle.`
            : 'After collecting your luggage and clearing customs, proceed to the designated free shuttle pick-up point.',
          phoneDisplay
            ? `Tras recoger el equipaje y pasar la aduana, llama a la oficina al ${phoneDisplay} para coordinar la lanzadera gratuita.`
            : 'Tras recoger el equipaje y pasar la aduana, dirígete al punto de recogida de la lanzadera gratuita.',
          phoneDisplay
            ? `수하물 수취 및 세관 통과 후 지점(${phoneDisplay})으로 연락해 무료 셔틀을 이용해 주세요.`
            : '수하물 수취 및 세관 통과 후 공항 안내에 따라 무료 셔틀 탑승장으로 이동해 주세요.'
        )
      );
    } else if (isAirport) {
      lines.push(
        localizedText(
          language,
          '提取行李後請前往航廈內的租車櫃檯辦理取車手續。',
          '手荷物受取後、ターミナル内のレンタカーカウンターにてお手続きください。',
          'After collecting your luggage, proceed to the in-terminal rental counter for pick-up.',
          'Tras recoger tu equipaje, dirígete al mostrador de alquiler dentro de la terminal.',
          '수하물을 찾은 후 터미널 내 렌터카 카운터로 이동해 인수 절차를 진행해 주세요.'
        )
      );
    }

    lines.push(
      localizedText(
        language,
        '請在櫃檯出示此取車憑證、有效護照／身份證件、駕照原件（及適用之 IDP／官方翻譯件）與主駕駛人名下實體信用卡。',
        'カウンターにて本確認書、有効なパスポート・身分証明書、運転免許証原本（該当する場合はIDPまたは公式翻訳文）、主運転者名義の実物クレジットカードをご提示ください。',
        'Present this voucher, valid passport/ID, original driving licence (plus IDP or official translation if required), and the main driver’s physical credit card at the counter.',
        'Presenta este bono, pasaporte o documento de identidad válido, licencia original (y el IDP o traducción oficial si aplica) y la tarjeta de crédito física del conductor principal.',
        '카운터에서 이 바우처, 유효한 여권/신분증, 실물 운전면허증 원본(필요 시 IDP 또는 공식 번역문)과 주 운전자 명의 실물 신용카드를 제시해 주세요.'
      ),
      localizedText(
        language,
        '離開門店前請與工作人員一同檢查車身外觀、油量／電量及車內設備，並確認記錄於交車單。',
        '出発前にスタッフと一緒に車体の傷・燃料または充電残量・装備を確認し、貸出票に記録してください。',
        'Inspect the vehicle condition, fuel/battery level, and equipment with staff before departure and ensure existing marks are noted.',
        'Inspecciona el estado del vehículo, el nivel de combustible o batería y el equipamiento con el personal antes de salir.',
        '출발 전 직원과 함께 차량 외관, 연료/배터리 잔량 및 장비를 확인하고 기존 흠집을 기록해 주세요.'
      )
    );
  } else {
    lines.push(
      localizedText(
        language,
        '請依本憑證標示之燃油／能源政策加滿油或維持約定電量後歸還車輛，並保留最後一次加油收據備查。',
        '本確認書に記載の燃料・充電ポリシーに従い、満タンまたは所定残量でご返却ください（直前の給油レシートの保管を推奨します）。',
        'Return the vehicle according to the fuel/energy policy shown on this voucher and keep your final refueling receipt for verification.',
        'Devuelve el vehículo conforme a la política de combustible/energía indicada en este bono y conserva el último recibo de repostaje.',
        '이 바우처에 표시된 연료/충전 정책에 따라 반납해 주시고 마지막 주유 영수증을 보관해 주세요.'
      ),
      localizedText(
        language,
        '歸還時請與工作人員共同確認車況與油量／電量，並檢查車內是否遺留個人物品。',
        '返却時はスタッフと車体・燃料または充電残量を確認し、車内に忘れ物がないかご確認ください。',
        'Complete the return inspection with staff and check the cabin and trunk for any personal belongings.',
        'Realiza la inspección de devolución con el personal y comprueba que no queden objetos personales en el vehículo.',
        '반납 시 직원과 함께 차량 상태와 연료/배터리 잔량을 확인하고 소지품을 빠짐없이 챙겨 주세요.'
      )
    );
    if (isAirport) {
      lines.push(
        localizedText(
          language,
          '若需搭乘航班，建議至少提前 45–60 分鐘抵達還車門店，以預留驗車及前往航廈的時間。',
          'ご搭乗予定がある場合は、車両確認とターミナル移動のため出発の45〜60分前までのご返却をおすすめします。',
          'If catching a flight, allow at least 45–60 minutes before check-in for return inspection and terminal transfer.',
          'Si tienes un vuelo, llega al menos 45–60 minutos antes para la inspección y el traslado a la terminal.',
          '항공편 탑승 예정이라면 차량 점검과 터미널 이동을 위해 최소 45~60분 여유 있게 반납 지점에 도착해 주세요.'
        )
      );
    }
  }

  return lines;
}

export interface VoucherBranchDetail {
  label: string;
  value: string;
  href?: string;
}

export interface VoucherBranchResult {
  name: string;
  details: VoucherBranchDetail[];
  directions: string[];
  zone?: string;
  marketCode?: string;
}

export function resolveVoucherBranch(params: {
  location: string;
  storeCode?: string;
  supplierName: string;
  locationType?: string;
  pickup: boolean;
  lang: RouteLanguage;
  t: (key: string) => string;
}): VoucherBranchResult {
  const { location, storeCode, supplierName, locationType, pickup, lang, t } = params;
  const language = routeToLanguage(lang);
  const store = findStore(location, storeCode);
  const depot = buildDepotStoreInfo(supplierName, location, locationType, storeCode);

  const name = store?.localizedNames[language] || depot.name || location;
  const address = store?.address || depot.address || undefined;
  const hours = store?.hours || depot.hours || undefined;
  const phone = formatPhoneContact(store?.phone || depot.phone);
  const isAirport =
    store?.storeType === 'airport' ||
    /airport|機場|空港|aeropuerto|공항|LAX|NRT|HND|KIX|CTS|OKA|FUK/i.test(name);

  const details: VoucherBranchDetail[] = [];
  if (address) details.push({ label: t('voucher_address'), value: address });
  if (hours) details.push({ label: t('voucher_hours'), value: hours });
  if (phone) details.push({ label: t('voucher_phone'), value: phone.display, href: phone.href });
  if (isAirport && store?.accessGuide?.[language]) {
    details.push({ label: t('voucher_airport'), value: store.accessGuide[language] });
  }

  const directions = buildHandoverDirections({
    language,
    pickup,
    isAirport,
    accessType: store?.accessType,
    accessGuide: store?.accessGuide?.[language],
    phoneDisplay: phone?.display,
  });

  if (!address || !hours || !phone) {
    directions.push(t('voucher_branch_contact'));
  }

  const marketCode = store?.marketCode ?? (storeCode?.startsWith('US-') ? 'US' : undefined);
  const zone = marketCode ? MARKET_ZONES[marketCode] : undefined;

  return {
    name,
    details,
    directions: [...new Set(directions)],
    zone,
    marketCode,
  };
}
