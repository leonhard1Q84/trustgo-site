import type { RouteLanguage } from '@/i18n/locales';
import type {
  DrivingCountryCode,
  GuideLocaleText,
  RentalFlowGuide,
  RentalFlowMarketNote,
  RentalFlowStep,
} from './types';

const L = (en: string, zh: string, ja: string, es: string, ko: string): GuideLocaleText => ({
  en,
  zh,
  ja,
  es,
  ko,
});

const pick = (text: GuideLocaleText, lang: RouteLanguage): string => text[lang] ?? text.en;

interface LocalizedMarketNoteDef {
  country: DrivingCountryCode;
  countryName: GuideLocaleText;
  drivingSide: GuideLocaleText;
  requiredDocuments: GuideLocaleText[];
  tollAndFuelNote: GuideLocaleText;
}

const MARKET_NOTES: LocalizedMarketNoteDef[] = [
  {
    country: 'japan',
    countryName: L('Japan', '日本', '日本', 'Japón', '일본'),
    drivingSide: L(
      'Drive on the left · Steering wheel on the right',
      '靠左行駛 · 右舵駕駛',
      '左側通行・右ハンドル',
      'Conducción por la izquierda · Volante a la derecha',
      '좌측 통행 · 우핸들'
    ),
    requiredDocuments: [
      L(
        'Original physical driving licence + Passport + 1949 Geneva Convention paper IDP (no cards or digital copies).',
        '有效實體駕照正本 + 護照正本 + 1949 年日內瓦公約紙本國際駕照（IDP）。',
        '有効な運転免許証原本＋パスポート＋1949年ジュネーブ条約に基づく紙の国際運転免許証（IDP）。',
        'Permiso de conducir físico original + Pasaporte + IDP en papel del Convenio de Ginebra de 1949.',
        '유효한 실물 운전면허증 원본 + 여권 원본 + 1949년 제네바 협약 종이 국제운전면허증(IDP).'
      ),
      L(
        'Taiwan / Switzerland / Germany / France / Belgium / Monaco licence holders: bring original licence + official Japanese translation + passport.',
        '台灣、瑞士、德國、法國、比利時、摩納哥駕照持有人：須攜帶實體駕照正本 + 官方日文譯本 + 護照正本。',
        '台湾・スイス・ドイツ・フランス・ベルギー・モナコの免許証をお持ちの方：免許証原本＋公式日本語翻訳文＋パスポート。',
        'Titulares de permiso de Taiwán, Suiza, Alemania, Francia, Bélgica o Mónaco: permiso original + traducción oficial al japonés + pasaporte.',
        '대만·스위스·독일·프랑스·벨기에·모나코 면허 소지자: 실물 면허증 원본 + 공식 일본어 번역문 + 여권.'
      ),
    ],
    tollAndFuelNote: L(
      'Expressways use ETC cards (insert at pick-up and settle toll fees at drop-off). Refuel to full before return and keep the petrol station receipt.',
      '高速公路主要使用 ETC 卡（取車時插入，還車時依實際紀錄現場結算）。還車前請加滿對應油種並保留加油收據。',
      '高速道路ではETCカードを利用し、返却時に精算します。返却前に指定油種で満タンにし、給油レシートをご提示ください。',
      'Las autopistas usan tarjeta ETC (se liquida al devolver el vehículo). Reposta el depósito lleno antes de entregar y guarda el ticket.',
      '고속도로는 ETC 카드를 사용하며 반납 시 정산합니다. 반납 전 지정 유종으로 주유를 가득 채우고 영수증을 보관하세요.'
    ),
  },
  {
    country: 'taiwan',
    countryName: L('Taiwan', '台灣', '台湾', 'Taiwán', '대만'),
    drivingSide: L(
      'Drive on the right · Steering wheel on the left',
      '靠右行駛 · 左舵駕駛',
      '右側通行・左ハンドル',
      'Conducción por la derecha · Volante a la izquierda',
      '우측 통행 · 좌핸들'
    ),
    requiredDocuments: [
      L(
        'Domestic renters: valid physical Taiwan ID card or ARC + Taiwan physical driving licence.',
        '本國籍／居留證駕駛人：有效中華民國身分證或居留證正本 + 有效台灣汽車駕照正本。',
        '台湾国内居住者：有効な身分証明書または居留証＋台湾の自動車運転免許証原本。',
        'Residentes: documento de identidad o ARC vigente + permiso de conducir físico de Taiwán.',
        '내국인/거주자: 유효한 신분증 또는 거류증 + 대만 실물 운전면허증 원본.'
      ),
      L(
        'International visitors: valid passport + original physical home driving licence + reciprocal paper IDP (check eligibility with the pick-up location beforehand).',
        '海外旅客：護照正本 + 原發照國實體駕照正本 + 互惠有效紙本國際駕照（IDP），取車前請確認門市可受理國別。',
        '海外からの旅行者：パスポート原本＋自国の運転免許証原本＋有効な国際運転免許証（IDP）。',
        'Visitantes internacionales: pasaporte original + permiso nacional físico + IDP vigente aceptado por la oficina de recogida.',
        '해외 방문객: 여권 원본 + 자국 실물 운전면허증 원본 + 상호 인정 종이 국제운전면허증(IDP).'
      ),
    ],
    tollAndFuelNote: L(
      'Freeways use distance-based eTag electronic tolling, usually settled at drop-off. Keep the fuel gauge at full unless a different fuel policy applies.',
      '國道採 eTag 計程電子收費，還車時由門市依紀錄結算過路費與停車代墊款。除非方案另有規定，請滿油取還。',
      '高速道路はeTagによる距離制電子料金で、返却時に店舗で精算されます。原則として満タン返しです。',
      'Las autopistas utilizan peaje electrónico eTag por distancia, liquidado en la devolución. Devuelve el depósito lleno salvo indicación contraria.',
      '고속도로는 eTag 거리 비례 전자 요금제로 반납 시 매장에서 정산됩니다. 별도 규정이 없다면 만충 반납이 원칙입니다.'
    ),
  },
  {
    country: 'thailand',
    countryName: L('Thailand', '泰國', 'タイ', 'Tailandia', '태국'),
    drivingSide: L(
      'Drive on the left · Steering wheel on the right',
      '靠左行駛 · 右舵駕駛',
      '左側通行・右ハンドル',
      'Conducción por la izquierda · Volante a la derecha',
      '좌측 통행 · 우핸들'
    ),
    requiredDocuments: [
      L(
        'Passport + original physical driving licence (held for at least 1 year) + valid 1949 or 1968 paper IDP in English.',
        '護照正本 + 持有滿 1 年以上之實體駕照正本 + 有效英文版國際駕照（IDP，1949 或 1968 公約視原發照國而定）。',
        'パスポート原本＋取得後1年以上の運転免許証原本＋有効な国際運転免許証（IDP）。',
        'Pasaporte + permiso físico original (mínimo 1 año de antigüedad) + IDP en papel vigente.',
        '여권 원본 + 취득 1년 이상 실물 운전면허증 원본 + 유효한 영문 국제운전면허증(IDP).'
      ),
      L(
        'Main driver physical credit card matching the reservation name is required at counter for the security deposit hold.',
        '取車櫃檯須出示主駕駛人本人名下實體信用卡辦理押金預授權。',
        '店舗でのデポジット確保のため、主運転者ご本人名義のクレジットカード原本が必要です。',
        'Se requiere tarjeta de crédito física a nombre del conductor principal para la retención del depósito.',
        '보증금 사전 승인을 위해 주 운전자 본인 명의의 실물 신용카드가 필요합니다.'
      ),
    ],
    tollAndFuelNote: L(
      'Bangkok motorways use M-Flow (barrier-free) or Easy Pass / cash lanes. Unpaid M-Flow charges incur heavy fines if missed—confirm how your rental vehicle settles M-Flow at pick-up.',
      '曼谷周邊高速設有 M-Flow 無閘道車道與 Easy Pass / 現金車道。取車時務必向門市確認車上是否已綁定 M-Flow，以免漏繳產生高額罰金。',
      'バンコク周辺の高速道路ではM-Flow（ゲートレス）やEasy Passが使われます。未払い罰金を防ぐため、受取時に精算方法を確認してください。',
      'Las autopistas de Bangkok usan M-Flow (sin barreras) o Easy Pass. Confirma en la recogida cómo se abona M-Flow para evitar multas.',
      '방콕 고속도로는 무정차 M-Flow 및 Easy Pass를 사용합니다. 미납 과태료 방지를 위해 픽업 시 정산 방식을 꼭 확인하세요.'
    ),
  },
  {
    country: 'korea',
    countryName: L('South Korea', '韓國', '韓国', 'Corea del Sur', '한국'),
    drivingSide: L(
      'Drive on the right · Steering wheel on the left',
      '靠右行駛 · 左舵駕駛',
      '右側通行・左ハンドル',
      'Conducción por la derecha · Volante a la izquierda',
      '우측 통행 · 좌핸들'
    ),
    requiredDocuments: [
      L(
        'Passport + original physical driving licence + 1949 Geneva Convention paper IDP (1968 Vienna Convention permits are generally not accepted in South Korea).',
        '護照正本 + 實體駕照正本 + 1949 年日內瓦公約紙本國際駕照（IDP；韓國原則上不受理 1968 年維也納公約版本）。',
        'パスポート原本＋運転免許証原本＋1949年ジュネーブ条約に基づく国際運転免許証（IDP）（1968年条約版は原則不可）。',
        'Pasaporte + permiso físico original + IDP en papel del Convenio de Ginebra de 1949 (el de 1968 no suele aceptarse).',
        '여권 원본 + 실물 운전면허증 원본 + 1949년 제네바 협약 종이 국제운전면허증(IDP) (1968년 협약본은 원칙적으로 불가).'
      ),
      L(
        'Check minimum age and driving experience rules on your rate details (often 21+ and 1+ year licence held).',
        '請在費率詳情確認最低駕駛年齡與駕齡限制（多數車型要求年滿 21 歲且持照滿 1 年）。',
        '料金詳細で最低運転年齢と免許取得年数（多くは21歳以上・取得1年以上）をご確認ください。',
        'Verifica la edad mínima y la antigüedad del permiso en los detalles de tu tarifa (normalmente ≥ 21 años y 1 año de carné).',
        '요금 상세에서 최소 운전 연령 및 면허 경력 요건(보통 만 21세 이상, 경력 1년 이상)을 확인하세요.'
      ),
    ],
    tollAndFuelNote: L(
      'Expressways use Hi-pass electronic lanes (blue overhead signs) or ticket/card lanes. Settle Hi-pass usage at drop-off and verify petrol vs. diesel/EV charging rules before leaving.',
      '高速公路設藍色 Hi-pass 電子車道與一般現金／刷卡車道。若使用 Hi-pass 將於還車時結算；出發前請務必確認汽油、柴油或電動車充電規範。',
      '高速道路では青いHi-passレーンまたは一般レーンを利用します。返却時に利用分を精算し、出発前に油種またはEV充電ルールを確認してください。',
      'Las autopistas cuentan con carriles electrónicos Hi-pass (señal azul). Liquida los peajes al devolver el coche y confirma el tipo de combustible o carga EV.',
      '고속도로는 파란색 하이패스(Hi-pass) 전용 차로 또는 일반 차로를 이용합니다. 반납 시 이용 요금을 정산하며 출발 전 유종 또는 EV 충전 규정을 확인하세요.'
    ),
  },
];

interface LocalizedStepDef {
  id: RentalFlowStep['id'];
  stepNumber: string;
  shortLabel: GuideLocaleText;
  title: GuideLocaleText;
  summary: GuideLocaleText;
  illustrationSrc: string;
  illustrationAlt: GuideLocaleText;
  checklist: GuideLocaleText[];
  tip?: {
    title: GuideLocaleText;
    body: GuideLocaleText;
  };
}

const BOOKING_FLOW_NODES = [
  {
    step: '01',
    title: L('Search & filter', '搜尋與篩選車型', '条件を入力して検索', 'Busca y filtra', '차량 검색 및 필터'),
    detail: L(
      'Pick location, dates, and driver age.',
      '選擇取還門市、日期時間與駕駛人年齡。',
      '受取店舗・日時・運転者年齢を選択。',
      'Elige oficina, fechas y edad del conductor.',
      '지점, 일정, 운전자 연령을 입력하세요.'
    ),
  },
  {
    step: '02',
    title: L('Check rate rules', '核對費率與規則', '料金・補償を確認', 'Revisa condiciones', '요금 및 규정 확인'),
    detail: L(
      'Verify total price, deposit & free cancellation.',
      '確認含稅總價、押金與免費取消截止時間。',
      '税込総額・デポジット・無料キャンセル期限を確認。',
      'Verifica total, depósito y cancelación gratuita.',
      '총액, 보증금, 무료 취소 마감일을 확인하세요.'
    ),
  },
  {
    step: '03',
    title: L('Driver & extras', '填寫駕駛與設備', '運転者情報・追加装備', 'Conductor y extras', '운전자 및 추가 장비'),
    detail: L(
      'Add passport name, flight no. & child seat.',
      '填寫護照拼音姓名、航班號與兒童座椅等設備。',
      'パスポート氏名・便名・チャイルドシートを入力。',
      'Añade nombre, nº de vuelo y sillas infantiles.',
      '여권 영문명, 항공편명, 카시트 등을 추가하세요.'
    ),
  },
  {
    step: '04',
    title: L('Confirm booking', '完成線上預訂', '予約確定・番号受取', 'Confirma reserva', '예약 확정 완료'),
    detail: L(
      'Receive your confirmation code by email.',
      '取得預訂確認號，取車時直接出示核驗。',
      '予約確認番号を受領し、当日カウンターで提示。',
      'Recibe tu código de confirmación al instante.',
      '예약 확인 번호를 받아 픽업 시 제시하세요.'
    ),
  },
];

const STEP_DEFS: LocalizedStepDef[] = [
  {
    id: 'sec01',
    stepNumber: '01',
    shortLabel: L('Documents & rules', '準備證件與規則', '書類・ルール確認', 'Documentos y normas', '서류 및 규칙 준비'),
    title: L(
      'Prepare driving documents and check local road rules',
      '出發前準備證件並確認當地交通規則',
      '出発前に必要書類と現地の交通ルールを確認する',
      'Prepara tu documentación y revisa las normas locales',
      '출발 전 필수 서류와 현지 교통 규칙 확인하기'
    ),
    summary: L(
      'Accepted driving licences, international permits (IDP) or official translations depend on both where your licence was issued and your destination.',
      '可受理的駕照、國際駕照（IDP）或官方譯本取決於您的駕照簽發國與目的地市場，請在出發前備妥紙本正本。',
      '有効な運転免許証・国際運転免許証（IDP）・公式翻訳文の条件は、発行国と渡航先によって異なります。',
      'Los permisos aceptados, el IDP o las traducciones oficiales dependen tanto del país emisor como del destino.',
      '인정되는 운전면허증, 국제운전면허증(IDP) 또는 공식 번역문 기준은 면허 발급국과 방문 국가에 따라 다릅니다.'
    ),
    illustrationSrc: '/images/help/rental-flow/01-documents-prep.jpg',
    illustrationAlt: L(
      'Illustration of passport, physical driving licence, international driving permit booklet and credit card',
      '護照、實體駕照、紙本國際駕照與信用卡準備插畫',
      'パスポート・運転免許証・国際免許証・クレジットカードの準備イラスト',
      'Ilustración de pasaporte, permiso de conducir, IDP en papel y tarjeta de crédito',
      '여권, 실물 운전면허증, 국제운전면허증, 신용카드 준비 일러스트'
    ),
    checklist: [
      L(
        'Bring your original physical driving licence and passport—digital photos or scans are not accepted at the counter.',
        '攜帶有效期內的實體駕照正本與護照正本，手機照片、影本或電子證件一律無法取車。',
        '有効期限内の運転免許証原本とパスポート原本を持参してください（画像やコピーは不可）。',
        'Lleva tu permiso físico original y pasaporte; no se aceptan fotos digitales ni fotocopias.',
        '유효한 실물 운전면허증 원본과 여권 원본을 지참하세요. 사진이나 사본은 인정되지 않습니다.'
      ),
      L(
        'Prepare a physical credit card in the main driver’s name for the security deposit hold (unless your rate is marked deposit-free).',
        '準備主駕駛人本人名下的實體信用卡辦理取車押金預授權（標註免押金方案除外）。',
        'デポジット（保証金）の事前承認用に、主運転者名義のクレジットカード原本をご用意ください。',
        'Prepara una tarjeta de crédito física a nombre del conductor principal para el depósito (salvo tarifas sin depósito).',
        '보증금 사전 승인을 위해 주 운전자 명의의 실물 신용카드를 준비하세요(무보증금 상품 제외).'
      ),
      L(
        'Review left- vs. right-hand driving, local stop signs, speed limits, and highway toll rules for your destination.',
        '提前了解目的地的靠左／靠右行駛習慣、停車再開標誌、限速與高速公路收費方式。',
        '渡航先の左側・右側通行、一時停止標識、制限速度、高速料金の支払い方法を事前に確認しましょう。',
        'Revisa si se conduce por la izquierda o derecha, las señales de stop, límites de velocidad y peajes.',
        '방문 국가의 좌/우측 통행, 일시정지 표지판, 제한 속도 및 고속도로 통행료 결제 방식을 확인하세요.'
      ),
    ],
    tip: {
      title: L(
        'Name match is mandatory',
        '證件與預訂姓名須完全一致',
        '予約者と運転者の氏名は一致させてください',
        'Los nombres deben coincidir exactamente',
        '예약자와 운전자 성명이 정확히 일치해야 합니다'
      ),
      body: L(
        'Ensure the main driver’s first and last name on your booking match the passport and credit card.',
        '填寫駕駛人資訊時，請務必使用與護照拼音完全一致的姓名，避免櫃檯核驗受阻。',
        '予約時の運転者氏名（ローマ字）はパスポートおよびクレジットカード表記と完全に一致させてください。',
        'Asegúrate de que el nombre y apellido del conductor principal coincidan con el pasaporte y la tarjeta.',
        '예약 시 입력한 주 운전자의 영문 성명은 여권 및 신용카드 표기와 완전히 일치해야 합니다.'
      ),
    },
  },
  {
    id: 'sec02',
    stepNumber: '02',
    shortLabel: L('Book online', '線上搜尋預訂', 'オンライン予約', 'Reserva online', '온라인 검색 및 예약'),
    title: L(
      'Search cars, compare rate rules and reserve online',
      '搜尋可用車型、確認費率規則並完成預訂',
      '車両を検索し、料金・補償条件を確認して予約する',
      'Busca vehículos, compara tarifas y reserva en línea',
      '차량 검색, 요금 규정 확인 및 온라인 예약하기'
    ),
    summary: L(
      'Filter by pick-up location, trip dates, insurance package and extra equipment so your vehicle and price rules are locked in before arrival.',
      '依取還車地點、時間與駕駛人年齡搜尋車輛，並在費率詳情頁逐項確認取消政策、押金與保障方案。',
      '受取・返却店舗、日時、運転者年齢を入力して検索し、キャンセル規定や補償プラン・オプションを確認して予約を確定します。',
      'Filtra por oficina, fechas, cobertura y equipamiento adicional para asegurar tu tarifa y condiciones antes de viajar.',
      '픽업·반납 지점, 일정, 보험 플랜 및 추가 장비를 선택하고 취소 규정과 보증금 조건을 확인한 뒤 예약을 완료하세요.'
    ),
    illustrationSrc: '/images/help/rental-flow/02-online-booking.jpg',
    illustrationAlt: L(
      'Illustration of online car rental booking on a laptop with trip calendar and confirmation check',
      '透過電腦線上搜尋車型、選擇日期並完成預訂插畫',
      'オンラインで車種検索・日程選択・予約確定を行うイラスト',
      'Ilustración de reserva de coche en línea con calendario y confirmación',
      '온라인으로 차량을 검색하고 일정을 선택해 예약하는 일러스트'
    ),
    checklist: [
      L(
        'Check pick-up and return branch opening hours and service type (in-terminal counter vs. airport shuttle).',
        '確認取還車門市的營業時間與服務型態（機場航廈櫃檯、機場接駁或市區門市）。',
        '店舗の営業時間と受取形態（空港カウンター・無料送迎シャトル・市街地店舗）を確認してください。',
        'Comprueba el horario de la oficina y el tipo de entrega (en terminal o lanzadera).',
        '지점 운영 시간과 픽업 방식(공항 내 카운터 또는 셔틀 이동)을 확인하세요.'
      ),
      L(
        'Review total price, taxes, cancellation deadline (shown in branch local time), deposit amount, and mileage policy.',
        '核對總價含稅明細、免費取消截止時間（以門市當地時間為準）、取車押金與里程政策。',
        '税込総額、無料キャンセル期限（店舗現地時間）、デポジット額、走行距離規定を確認しましょう。',
        'Revisa el precio total con impuestos, fecha límite de cancelación gratuita (hora local), depósito y kilometraje.',
        '세금 포함 총액, 무료 취소 마감일(지점 현지 시간 기준), 보증금, 주행거리 규정을 확인하세요.'
      ),
      L(
        'Add flight number and special equipment (child seat, snow tyres, ETC/toll pass) during driver details entry.',
        '在駕駛人資訊頁填寫航班號（方便門市因應航班延誤保留車輛）與兒童座椅、雪胎等附加設備。',
        '運転者情報入力時に便名やチャイルドシート・スタッドレスタイヤ等のオプションを追加できます。',
        'Añade tu número de vuelo y equipamiento especial (silla infantil, neumáticos de invierno) al introducir los datos.',
        '운전자 정보 입력 시 항공편명과 카시트, 스노우 타이어 등 추가 옵션을 선택하세요.'
      ),
    ],
    tip: {
      title: L(
        'Need to adjust your trip later?',
        '行程變更處理方式',
        '予約内容を変更したい場合',
        '¿Necesitas ajustar tu reserva?',
        '예약 일정을 변경해야 하나요?'
      ),
      body: L(
        'Online reservation modification is not supported. Cancel within the free cancellation window and place a new booking with your updated dates or vehicle.',
        '官網暫不支援線上直接修改訂單；若需調整取還時間、門市或車型，請於免費取消期限內取消原預訂並重新下單。',
        'オンラインでの予約変更には対応していません。日時や車種を変更する場合は、無料キャンセル期間内に一度キャンセルし、再予約してください。',
        'No admitimos modificaciones en línea. Cancela dentro del plazo gratuito y realiza una nueva reserva.',
        '온라인 예약 직접 변경은 지원되지 않습니다. 일정이나 차종 변경이 필요하면 무료 취소 기한 내 취소 후 새로 예약해 주세요.'
      ),
    },
  },
  {
    id: 'sec03',
    stepNumber: '03',
    shortLabel: L('Pick-up counter', '抵達門市取車', '店舗での受取手続', 'Recogida en oficina', '지점 방문 및 픽업'),
    title: L(
      'Check in at the branch and complete the rental agreement',
      '攜帶預訂確認號前往門市核對證件與合約',
      '店舗へ来店し、書類確認と貸渡契約の手続きを行う',
      'Preséntate en la oficina y completa el contrato de alquiler',
      '지점 방문 후 서류 확인 및 대여 계약 완료하기'
    ),
    summary: L(
      'Present your confirmation code and physical documents at the counter, verify coverage and toll options, and complete the deposit hold.',
      '於約定取車時間抵達門市並出示預訂確認號與實體證件，與人員確認保障方案、過路費計算方式與押金預授權。',
      '予約確認番号と原本書類を提示し、補償内容・高速道路カード・デポジット手続きを確認して契約を結びます。',
      'Muestra tu código de confirmación y documentos físicos, verifica la cobertura y autoriza el depósito.',
      '카운터에서 예약 확인 번호와 실물 서류를 제시하고 보험, 통행료 결제 방식, 보증금 사전 승인을 진행하세요.'
    ),
    illustrationSrc: '/images/help/rental-flow/03-counter-pickup.jpg',
    illustrationAlt: L(
      'Illustration of branch staff handing a car key to a traveler at the rental counter with a parked blue car outside',
      '門市人員於櫃檯核對證件並交付車鑰匙插畫',
      '店舗カウンターでスタッフが旅行者に車の鍵を手渡すイラスト',
      'Ilustración de entrega de llaves en el mostrador de la oficina de alquiler',
      '지점 카운터에서 직원이 여행객에게 차량 키를 전달하는 일러스트'
    ),
    checklist: [
      L(
        'Arrive on time. If your flight is delayed, contact the pick-up location promptly to avoid a no-show cancellation.',
        '按預訂時間準時取車；如遇航班延誤，請第一時間聯絡取車門市保留車輛，避免被判定為未取車（No-show）。',
        '予約時間通りに来店してください。飛行機が遅延する場合は、無断キャンセル扱いにならないよう早めに店舗へご連絡ください。',
        'Llega a tiempo. Si tu vuelo se retrasa, avisa a la oficina para evitar un cargo por no presentación (no-show).',
        '예약 시간에 맞춰 방문하세요. 항공편 지연 시 노쇼(No-show) 처리를 막기 위해 지점에 즉시 연락해 주세요.'
      ),
      L(
        'Confirm the required fuel type (regular petrol, premium, diesel, or EV charging standard) before signing.',
        '簽署合約前再次確認車輛指定油種（一般汽油、高級汽油或柴油）或純電車充電介面與規範。',
        '契約前に指定燃料（レギュラー・ハイオク・軽油またはEV充電規格）を必ずご確認ください。',
        'Confirma el tipo de combustible exacto (gasolina, diésel o carga eléctrica) antes de firmar.',
        '계약 서명 전 차량 지정 유종(일반 휘발유·고급 휘발유·경유 또는 전기차 충전 규격)을 꼭 확인하세요.'
      ),
      L(
        'Save the 24/7 roadside assistance number and branch emergency contact printed on your rental agreement.',
        '記下租賃合約上的道路救援電話與門市緊急聯絡方式，以備旅途中突發狀況使用。',
        '貸渡契約書に記載されている24時間ロードサービスと店舗の緊急連絡先を控えておきましょう。',
        'Guarda el teléfono de asistencia en carretera y el contacto de emergencia indicados en el contrato.',
        '대여 계약서에 기재된 긴급출동 서비스 번호와 지점 비상 연락처를 저장해 두세요.'
      ),
    ],
  },
  {
    id: 'sec04',
    stepNumber: '04',
    shortLabel: L('Inspect & drive', '驗車與安全出發', '車両点検・出発', 'Inspección y conducción', '차량 점검 및 출발'),
    title: L(
      'Inspect the vehicle condition together and start your journey',
      '共同檢查車身外觀並調整設定後安心出發',
      'スタッフと車両の傷を確認し、設備を調整して出発する',
      'Revisa el estado del vehículo y comienza tu viaje',
      '차량 상태 공동 점검 후 안전하게 출발하기'
    ),
    summary: L(
      'Walk around the car with branch staff, record any existing marks with photos, adjust mirrors and navigation, and follow local driving rules.',
      '出發前與門店人員共同檢查外觀刮痕並拍照存證，確認導航語言、後視鏡與油箱蓋開關位置。',
      '出発前に車体の傷や凹みをスタッフと一緒に確認・撮影し、ナビの言語設定やミラーを調整してから出発しましょう。',
      'Inspecciona el coche con el personal, fotografía marcas previas, ajusta espejos y GPS, y respeta las normas locales.',
      '직원들과 함께 외관 상태를 확인하고 기존 스크래치를 촬영한 뒤 내비게이션·미러를 조정하고 출발하세요.'
    ),
    illustrationSrc: '/images/help/rental-flow/04-inspect-drive.jpg',
    illustrationAlt: L(
      'Illustration of traveler and staff inspecting a blue rental car together with a checklist and smartphone',
      '取車出發前與門市人員共同驗車並拍照記錄插畫',
      '出発前にスタッフと一緒に車両の傷を確認・撮影するイラスト',
      'Ilustración de inspección conjunta del vehículo antes de iniciar el viaje',
      '출발 전 직원과 함께 차량 외관을 점검하고 촬영하는 일러스트'
    ),
    checklist: [
      L(
        'Check bumpers, doors, wheels, and windshield; verify all pre-existing scratches are noted on the check-out sheet.',
        '檢查前後保桿、車門、輪圈與擋風玻璃；確認原有刮傷皆已登記於交車檢查單並拍照留存。',
        'バンパー・ドア・ホイール・フロントガラスを確認し、既存の傷がチェックシートに記録されているか確認してください。',
        'Revisa parachoques, puertas, llantas y parabrisas; asegúrate de anotar cualquier daño previo.',
        '범퍼, 도어, 휠, 앞유리를 점검하고 기존 손상이 체크리스트에 모두 기록되었는지 확인하세요.'
      ),
      L(
        'Verify child seats, snow chains/winter tyres, and toll cards (ETC / eTag / Hi-pass) are properly installed.',
        '確認加購的兒童座椅安裝穩固，並核對 ETC、eTag 或 Hi-pass 感應卡已正確放置或啟用。',
        'チャイルドシートやETCカード・車載器が正しく装着されていることを確認してください。',
        'Comprueba la correcta instalación de sillas infantiles y dispositivos de peaje (ETC / eTag / Hi-pass).',
        '카시트 장착 상태와 하이패스·ETC 등 통행료 단말기 작동 여부를 확인하세요.'
      ),
      L(
        'If an accident or breakdown happens, prioritize safety, call local police first, and contact the branch immediately.',
        '行車途中若遇事故或故障，請先確保人員安全並移至路邊，立即報警取得報案紀錄並通知門市（切勿私下和解）。',
        '万が一事故や故障が発生した場合は、安全確保後に警察へ通報し、速やかに店舗へ連絡してください。',
        'En caso de accidente o avería, prioriza la seguridad, llama a la policía local y contacta con la oficina de inmediato.',
        '사고나 고장 발생 시 안전을 확보한 뒤 즉시 현지 경찰에 신고하고 지점에 연락하세요(임의 합의 금지).'
      ),
    ],
  },
  {
    id: 'sec05',
    stepNumber: '05',
    shortLabel: L('Refuel & return', '加滿油與還車', '給油・返却手続き', 'Repostar y devolver', '주유 및 차량 반납'),
    title: L(
      'Refuel near the branch, check belongings and complete return',
      '還車前加滿油箱、清點隨身物品並現場結算',
      '返却前に満タン給油し、忘れ物を確認して精算する',
      'Reposta cerca de la oficina, revisa tus pertenencias y devuelve el coche',
      '반납 전 주유, 소지품 확인 및 최종 정산 완료하기'
    ),
    summary: L(
      'Follow your booking’s fuel policy near the return location, inspect the car with staff, and settle any extra toll or extension charges.',
      '於指定還車時間前在門市附近加滿油箱並保留收據，由門市人員驗車後確認無新增損壞，即完成還車與押金解凍流程。',
      '返却時間までに店舗付近で満タン給油してレシートを保管し、スタッフの車両確認と追加料金の精算をもって返却完了となります。',
      'Cumple la política de combustible cerca de la oficina, revisa el coche con el personal y liquida posibles peajes o extras.',
      '반납 시간 전 지점 인근 주유소에서 연료를 가득 채우고 영수증을 보관하세요. 차량 점검 및 추가 요금 정산 후 보증금이 해제됩니다.'
    ),
    illustrationSrc: '/images/help/rental-flow/05-refuel-return.jpg',
    illustrationAlt: L(
      'Illustration of refueling a blue rental car to a full tank with a receipt before drop-off',
      '還車前加滿油箱並保留收據插畫',
      '返却前に満タン給油してレシートを保管するイラスト',
      'Ilustración de repostaje con depósito lleno y recibo antes de devolver el coche',
      '반납 전 연료를 가득 주유하고 영수증을 보관하는 일러스트'
    ),
    checklist: [
      L(
        'Under a full-to-full fuel policy, refuel within 5–10 km of the return branch and keep the paper receipt for counter verification.',
        '若方案為「滿油取還」，請在距離還車門市 5–10 公里內的加油站加滿油並保留收據供門市核對。',
        '満タン返しの場合は返却店舗の近くで満タン給油し、レシートをスタッフへご提示ください。',
        'Con política lleno/lleno, reposta a menos de 5–10 km de la oficina y conserva el comprobante.',
        '만충 반납 규정인 경우 반납 지점 인근 주유소에서 주유 후 영수증을 직원에게 제시하세요.'
      ),
      L(
        'Double-check glovebox, door pockets, boot, and phone mounts; remove personal toll cards or ETC cards if self-provided.',
        '檢查手套箱、車門置物格、後備廂與手機架，取走個人物品及自備的過路費感應卡。',
        '車内のポケット・トランク・シガーソケットに忘れ物や私物のETCカードが残っていないか確認してください。',
        'Revisa guantera, puertas y maletero para no olvidar objetos personales ni tarjetas.',
        '글로브박스, 도어 포켓, 트렁크에 두고 내린 소지품이나 개인 카드가 없는지 확인하세요.'
      ),
      L(
        'Review final toll usage (ETC / eTag / M-Flow / Hi-pass) and obtain your return check-in confirmation before leaving.',
        '核對高速過路費或停車紀錄，完成簽收還車檢查單；信用卡預授權押金將依發卡行作業時間自動退還／解凍。',
        'ETC等の利用料金や追加精算を確認し、返却完了の案内を受け取って手続き終了です。',
        'Revisa los cargos finales de peajes y solicita el comprobante de devolución antes de marcharte.',
        '통행료 정산 내역을 확인하고 반납 확인서를 수령하세요. 사전 승인된 보증금은 카드사 일정에 따라 자동 해제됩니다.'
      ),
    ],
  },
];

const COPY_TEXT = {
  title: L(
    'Complete Car Rental Flow Guide',
    '租車使用全流程指南',
    'レンタカーご利用の流れ',
    'Guía completa del proceso de alquiler',
    '렌터카 이용 전체 절차 안내'
  ),
  metaTitle: L(
    'Car Rental Flow Guide: Booking, Pick-up & Return',
    '租車使用全流程指南：證件、取車、行駛與還車步驟',
    'レンタカーご利用の流れ｜予約から受取・返却まで',
    'Proceso de alquiler de coches paso a paso',
    '렌터카 이용 절차 안내: 서류 준비, 픽업 및 반납'
  ),
  metaDescription: L(
    'Step-by-step TrustGo car rental guide covering required driver documents, online reservation, counter pick-up inspection, local toll rules, and full-tank return.',
    '完整圖解 TrustGo 租車 5 大步驟：出發前證件與國際駕照準備、線上預訂確認、門市取車驗車、旅途中注意與滿油還車結算。',
    'TrustGoのレンタカー利用5ステップを解説。必要書類、オンライン予約、店舗での受取・傷確認、給油・返却手続きまで事前に確認できます。',
    'Guía paso a paso para alquilar con TrustGo: documentación, reserva, recogida, inspección, peajes y devolución.',
    '서류 및 국제운전면허증 준비, 온라인 예약, 지점 픽업 점검, 통행료 정산 및 만충 반납까지 TrustGo 렌터카 5단계를 안내합니다.'
  ),
  intro: L(
    'Follow these five clear steps from preparing your documents to returning the vehicle smoothly across our destinations.',
    '從出發前準備證件到順利還車，按以下 5 個清晰步驟做好準備，讓每趟自駕旅程都從容順暢。',
    '書類の準備から返却精算まで、初めての方でも迷わず安心して出発できるよう5つのステップでまとめました。',
    'Sigue estos cinco pasos claros desde la preparación de documentos hasta la devolución sin contratiempos.',
    '출발 전 서류 준비부터 원활한 차량 반납까지 5단계 절차로 쉽고 편안하게 준비하세요.'
  ),
  breadcrumbHelp: L('Help Center', '幫助中心', 'ヘルプセンター', 'Centro de ayuda', '고객센터'),
  onThisPage: L('Rental steps', '流程步驟總覽', 'ご利用ステップ', 'Pasos del alquiler', '이용 단계 목차'),
  stepPrefix: L('Step', '步驟', 'STEP', 'Paso', 'STEP'),
  marketSelectorTitle: L(
    'Check documents & toll rules by destination',
    '依駕駛目的地查看證件與高速收費規定',
    '渡航先別の必要書類・高速道路ルール',
    'Consulta documentos y peajes por destino',
    '방문 국가별 필수 서류 및 통행료 규정 확인'
  ),
  marketSelectorBody: L(
    'Select where you will drive to view local licence rules and expressway payment methods.',
    '選擇您的自駕目的地，查看對應的實體駕照／國際駕照要求與高速收費機制。',
    '運転する国・地域を選択して、必要な免許書類と高速道路の精算方法をご確認ください。',
    'Selecciona el destino donde vas a conducir para ver los documentos y peajes locales.',
    '운전할 국가를 선택해 현지 면허 조건과 고속도로 결제 방식을 확인하세요.'
  ),
  documentsHeading: L(
    'Required driving documents',
    '必備駕駛證件',
    '必要な運転書類',
    'Documentación obligatoria',
    '필수 운전 서류'
  ),
  tollHeading: L(
    'Expressway tolls & refuelling',
    '高速收費與燃油提醒',
    '高速道路・給油の注意点',
    'Peajes y combustible',
    '고속도로 통행료 및 주유'
  ),
  drivingGuideLinkLabel: L(
    'View traffic signs & road rules',
    '查看當地交通標誌與自駕交規',
    '現地の交通標識・ルールを見る',
    'Ver señales y normas de tráfico',
    '현지 교통 표지판 및 운전 규칙 보기'
  ),
  refuelingGuideLinkLabel: L(
    'View Japan refuelling guide',
    '查看日本加油指南（油種與自助步驟）',
    '日本の給油ガイドを見る',
    'Ver guía de repostaje en Japón',
    '일본 주유 가이드 보기'
  ),
  bottomCtaTitle: L(
    'Ready to plan your trip?',
    '準備好出發了嗎？',
    '出発の準備は整いましたか？',
    '¿Listo para tu viaje?',
    '여행을 떠날 준비가 되셨나요?'
  ),
  bottomCtaBody: L(
    'Compare transparent rates with clear deposit and cancellation terms, or manage an existing reservation.',
    '立即搜尋各目的地透明報價並確認保障與取消規則，或前往查詢現有預訂。',
    '明確な補償・キャンセル条件で車を検索するか、既存のご予約を確認できます。',
    'Compara tarifas transparentes con reglas claras o consulta una reserva existente.',
    '투명한 요금과 명확한 보증금·취소 조건으로 차량을 검색하거나 기존 예약을 조회하세요.'
  ),
  searchCarsCta: L('Search available cars', '搜尋可用車輛', '車両を検索する', 'Buscar vehículos', '예약 가능한 차량 검색'),
  manageBookingCta: L('Manage my booking', '管理我的預訂', '予約を確認・管理', 'Gestionar mi reserva', '내 예약 관리'),
};

export function getRentalFlowGuide(lang: RouteLanguage): RentalFlowGuide {
  const marketNotes: RentalFlowMarketNote[] = MARKET_NOTES.map((item) => ({
    country: item.country,
    countryName: pick(item.countryName, lang),
    drivingSide: pick(item.drivingSide, lang),
    requiredDocuments: item.requiredDocuments.map((doc) => pick(doc, lang)),
    tollAndFuelNote: pick(item.tollAndFuelNote, lang),
  }));

  const steps: RentalFlowStep[] = STEP_DEFS.map((step) => ({
    id: step.id,
    stepNumber: step.stepNumber,
    shortLabel: pick(step.shortLabel, lang),
    title: pick(step.title, lang),
    summary: pick(step.summary, lang),
    illustration: {
      src: step.illustrationSrc,
      alt: pick(step.illustrationAlt, lang),
    },
    checklist: step.checklist.map((item) => pick(item, lang)),
    tip: step.tip
      ? {
          title: pick(step.tip.title, lang),
          body: pick(step.tip.body, lang),
        }
      : undefined,
  }));

  return {
    title: pick(COPY_TEXT.title, lang),
    metaTitle: pick(COPY_TEXT.metaTitle, lang),
    metaDescription: pick(COPY_TEXT.metaDescription, lang),
    intro: pick(COPY_TEXT.intro, lang),
    breadcrumbHelp: pick(COPY_TEXT.breadcrumbHelp, lang),
    onThisPage: pick(COPY_TEXT.onThisPage, lang),
    stepPrefix: pick(COPY_TEXT.stepPrefix, lang),
    marketSelectorTitle: pick(COPY_TEXT.marketSelectorTitle, lang),
    marketSelectorBody: pick(COPY_TEXT.marketSelectorBody, lang),
    documentsHeading: pick(COPY_TEXT.documentsHeading, lang),
    tollHeading: pick(COPY_TEXT.tollHeading, lang),
    drivingGuideLinkLabel: pick(COPY_TEXT.drivingGuideLinkLabel, lang),
    refuelingGuideLinkLabel: pick(COPY_TEXT.refuelingGuideLinkLabel, lang),
    bookingFlowNodes: BOOKING_FLOW_NODES.map((node) => ({
      step: node.step,
      title: pick(node.title, lang),
      detail: pick(node.detail, lang),
    })),
    marketNotes,
    steps,
    bottomCtaTitle: pick(COPY_TEXT.bottomCtaTitle, lang),
    bottomCtaBody: pick(COPY_TEXT.bottomCtaBody, lang),
    searchCarsCta: pick(COPY_TEXT.searchCarsCta, lang),
    manageBookingCta: pick(COPY_TEXT.manageBookingCta, lang),
  };
}
