import type { RouteLanguage } from '@/i18n/locales';
import type {
  DrivingCountryCode,
  DrivingGuideUiCopy,
  DrivingMarketGuide,
  GuideLocaleText,
  TrafficSignCategory,
  TrafficSignCode,
} from './types';

export const L = (en: string, zh: string, ja: string, es: string, ko: string): GuideLocaleText => ({
  en,
  zh,
  ja,
  es,
  ko,
});

export const pick = (text: GuideLocaleText, lang: RouteLanguage): string => text[lang] ?? text.en;

export interface LocalizedSignDef {
  id: string;
  signCode: TrafficSignCode;
  category: TrafficSignCategory;
  localText: string;
  title: GuideLocaleText;
  description: GuideLocaleText;
  highViolationTip?: GuideLocaleText;
  keywords: Record<RouteLanguage, string[]>;
}

export interface LocalizedMarketDef {
  country: DrivingCountryCode;
  countryName: GuideLocaleText;
  title: GuideLocaleText;
  metaTitle: GuideLocaleText;
  metaDescription: GuideLocaleText;
  intro: GuideLocaleText;
  summaryTag: GuideLocaleText;
  quickFacts: {
    drivingSide: GuideLocaleText;
    speedUnit: GuideLocaleText;
    tollSystem: GuideLocaleText;
    emergencyNumbers: GuideLocaleText;
  };
  coreRules: Array<{
    id: string;
    title: GuideLocaleText;
    summary: GuideLocaleText;
    severity: 'warning' | 'info';
    illustration?: { src: string; alt: GuideLocaleText };
  }>;
  signs: LocalizedSignDef[];
}

export function localizeMarket(def: LocalizedMarketDef, lang: RouteLanguage): DrivingMarketGuide {
  return {
    country: def.country,
    countryName: pick(def.countryName, lang),
    title: pick(def.title, lang),
    metaTitle: pick(def.metaTitle, lang),
    metaDescription: pick(def.metaDescription, lang),
    intro: pick(def.intro, lang),
    summaryTag: pick(def.summaryTag, lang),
    quickFacts: {
      drivingSide: pick(def.quickFacts.drivingSide, lang),
      speedUnit: pick(def.quickFacts.speedUnit, lang),
      tollSystem: pick(def.quickFacts.tollSystem, lang),
      emergencyNumbers: pick(def.quickFacts.emergencyNumbers, lang),
    },
    coreRules: def.coreRules.map((rule) => ({
      id: rule.id,
      title: pick(rule.title, lang),
      summary: pick(rule.summary, lang),
      severity: rule.severity,
      illustration: rule.illustration
        ? { src: rule.illustration.src, alt: pick(rule.illustration.alt, lang) }
        : undefined,
    })),
    signs: def.signs.map((sign) => ({
      id: sign.id,
      signCode: sign.signCode,
      category: sign.category,
      localText: sign.localText,
      title: pick(sign.title, lang),
      description: pick(sign.description, lang),
      highViolationTip: sign.highViolationTip ? pick(sign.highViolationTip, lang) : undefined,
      keywords: sign.keywords[lang] ?? sign.keywords.en,
    })),
  };
}

const UI_COPY_TEXT = {
  breadcrumbHelp: L('Help Center', '幫助中心', 'ヘルプセンター', 'Centro de ayuda', '고객센터'),
  breadcrumbHub: L(
    'Driving & Traffic Signs',
    '各市場自駕交規與標誌',
    '国・地域別 運転ルール・標識',
    'Normas y señales de tráfico',
    '국가별 운전 규칙 및 표지판'
  ),
  hubTitle: L(
    'Driving Rules & Traffic Signs by Destination',
    '各市場交通標誌與自駕交規指南',
    '渡航先別 交通標識・運転ルールガイド',
    'Guía de normas de tráfico y señales por destino',
    '국가별 교통 표지판 및 안전 운전 가이드'
  ),
  hubMetaTitle: L(
    'Driving Rules & Traffic Signs by Country | TrustGo Help Center',
    '各市場交通標誌與自駕交規指南 | TrustGo 幫助中心',
    '国・地域別 交通標識・運転ルール | TrustGo ヘルプセンター',
    'Normas y señales de tráfico por país | TrustGo',
    '국가별 교통 표지판 및 운전 규칙 | TrustGo 고객센터'
  ),
  hubMetaDescription: L(
    'Compare left- vs. right-hand traffic, highway toll systems, emergency numbers, and key local road signs across Japan, Taiwan, Thailand, and South Korea.',
    '出發前快速掌握日本、台灣、泰國與韓國的靠左／靠右行駛、高速收費、緊急聯絡與現地原文字交通標誌圖鑑。',
    '日本・台湾・タイ・韓国の通行区分、高速料金システム、緊急連絡先、現地の重要な道路標識を一覧で確認できます。',
    'Consulta sentido de circulación, peajes, emergencias y señales locales en Japón, Taiwán, Tailandia y Corea del Sur.',
    '일본, 대만, 태국, 한국의 통행 방향, 고속도로 통행료, 긴급 전화 및 현지 도로 표지판을 한눈에 확인하세요.'
  ),
  hubIntro: L(
    'Select your driving destination to review authentic local traffic signs, highway toll systems, and essential road rules.',
    '選擇您的自駕目的地，查看保留當地原文字的路標圖鑑、靠左／靠右行駛要點與高頻違規提醒。',
    '運転する目的地を選び、現地表記の道路標識や基本ルール、高速道路の仕組みを出発前に確認しましょう。',
    'Elige tu destino para consultar las señales locales reales, peajes y normas esenciales de conducción.',
    '운전할 여행지를 선택해 현지 원문 표지판, 통행 방향 및 필수 교통 규칙을 확인하세요.'
  ),
  marketSwitcherLabel: L('Destination', '選擇自駕市場', '目的地を選択', 'Destino', '여행지 선택'),
  quickFactsTitle: L('Essential driving facts', '當地駕駛速覽', '基本運転データ', 'Datos clave de conducción', '현지 운전 핵심 정보'),
  drivingSideLabel: L('Driving side', '行駛方向', '通行区分', 'Sentido', '통행 방향'),
  speedUnitLabel: L(
    'Speed limits',
    '常見法定限速',
    '制限速度の目安',
    'Límites de velocidad',
    '주요 제한 속도'
  ),
  tollSystemLabel: L('Highway tolls', '高速收費', '高速道路', 'Peajes', '고속도로 요금'),
  emergencyLabel: L('Emergency', '緊急電話', '緊急連絡先', 'Emergencias', '긴급 연락처'),
  coreRulesTitle: L('Key road rules to remember', '當地核心行車鐵則', '必ず守るべき基本ルール', 'Normas esenciales en carretera', '반드시 알아야 할 핵심 규칙'),
  signsSectionTitle: L('Common traffic signs', '現地常見交通標誌圖鑑', '主な道路標識一覧', 'Señales de tráfico habituales', '주요 현지 교통 표지판'),
  signsSectionIntro: L(
    'Graphics preserve authentic local wording so you can recognise them immediately on the road.',
    '圖示保留當地實際路牌原文字樣，方便您上路時第一時間對照辨識。',
    '実際の道路ですぐに見分けられるよう、標識内の現地表記をそのまま掲載しています。',
    'Los gráficos conservan el texto local original para facilitar su reconocimiento en carretera.',
    '실제 도로에서 즉시 알아볼 수 있도록 표지판 내 현지 원문 표기를 그대로 유지했습니다.'
  ),
  categoryAll: L('All signs', '全部標誌', 'すべて', 'Todas', '전체'),
  categoryRegulatory: L('Regulatory', '管制標誌', '規制標識', 'Reglamentarias', '규제 표지'),
  categoryWarning: L('Warning', '警告標誌', '警戒標識', 'Advertencia', '주의 표지'),
  categoryInstruction: L('Instruction', '指示標誌', '指示標識', 'Indicación', '지시 표지'),
  highViolationFilterLabel: L(
    'High-violation',
    '高頻違規必看',
    '違反注意のみ',
    'Infracciones frecuentes',
    '단속 빈번 주의'
  ),
  allRulesLabel: L('All rules', '全部規則', 'すべて', 'Todas', '전체 규칙'),
  prevSignLabel: L('Previous', '上一個', '前へ', 'Anterior', '이전'),
  nextSignLabel: L('Next', '下一個', '次へ', 'Siguiente', '다음'),
  copyEmergencyLabel: L('Copy', '複製號碼', 'コピー', 'Copiar', '복사'),
  copiedEmergencyLabel: L('Copied', '已複製', 'コピー済', 'Copiado', '복사됨'),
  signCountLabel: L('{count} signs', '{count} 項標誌', '{count}件の標識', '{count} señales', '{count}개 표지판'),
  localLabelPrefix: L('On road', '路牌原文', '現地表記', 'En vía', '현지 표기'),
  viewGuideLabel: L('Open driving guide', '查看交規與標誌', 'ガイドを見る', 'Ver guía de conducción', '운전 가이드 보기'),
  flowCrossLinkTitle: L(
    'First time renting in this region?',
    '還想了解從預訂到還車的完整流程？',
    '予約から返却までの流れを確認したい方へ',
    '¿Primera vez alquilando en este destino?',
    '예약부터 반납까지 전체 절차가 궁금하신가요?'
  ),
  flowCrossLinkBody: L(
    'Review our 5-step rental flow guide for document checklists, counter pick-up, and full-tank return tips.',
    '查看 5 步驟租車全流程指南，快速掌握證件要求、門市驗車與滿油還車細節。',
    '必要書類、受取時の確認事項、満タン返却のポイントを5ステップで確認できます。',
    'Consulta nuestra guía en 5 pasos sobre documentos, recogida y devolución.',
    '필수 서류, 지점 픽업 점검, 주유 반납 요령을 5단계 이용 안내에서 확인해 보세요.'
  ),
  flowCrossLinkCta: L('View rental flow guide', '查看租車全流程指南', 'ご利用の流れを見る', 'Ver proceso de alquiler', '이용 절차 안내 보기'),
  searchPlaceholder: L(
    'Filter signs by keyword or local text…',
    '輸入關鍵字或路牌原文篩選…',
    'キーワード・現地表記で絞り込む…',
    'Filtrar señales por palabra clave…',
    '키워드 또는 현지 표기로 검색…'
  ),
  emptySignsTitle: L('No matching traffic signs', '找不到符合條件的交通標誌', '該当する標識が見つかりません', 'No hay señales que coincidan', '일치하는 표지판이 없습니다'),
  emptySignsReset: L('Reset filters', '重置篩選', 'フィルターをリセット', 'Restablecer filtros', '필터 초기화'),
  findCarCta: L('Find a rental car', '搜尋可租車輛', 'レンタカーを検索', 'Buscar vehículo', '렌터카 검색하기'),
};

export function getDrivingGuideUiCopy(lang: RouteLanguage): DrivingGuideUiCopy {
  return {
    breadcrumbHelp: pick(UI_COPY_TEXT.breadcrumbHelp, lang),
    breadcrumbHub: pick(UI_COPY_TEXT.breadcrumbHub, lang),
    hubTitle: pick(UI_COPY_TEXT.hubTitle, lang),
    hubMetaTitle: pick(UI_COPY_TEXT.hubMetaTitle, lang),
    hubMetaDescription: pick(UI_COPY_TEXT.hubMetaDescription, lang),
    hubIntro: pick(UI_COPY_TEXT.hubIntro, lang),
    marketSwitcherLabel: pick(UI_COPY_TEXT.marketSwitcherLabel, lang),
    quickFactsTitle: pick(UI_COPY_TEXT.quickFactsTitle, lang),
    drivingSideLabel: pick(UI_COPY_TEXT.drivingSideLabel, lang),
    speedUnitLabel: pick(UI_COPY_TEXT.speedUnitLabel, lang),
    tollSystemLabel: pick(UI_COPY_TEXT.tollSystemLabel, lang),
    emergencyLabel: pick(UI_COPY_TEXT.emergencyLabel, lang),
    coreRulesTitle: pick(UI_COPY_TEXT.coreRulesTitle, lang),
    signsSectionTitle: pick(UI_COPY_TEXT.signsSectionTitle, lang),
    signsSectionIntro: pick(UI_COPY_TEXT.signsSectionIntro, lang),
    categoryAll: pick(UI_COPY_TEXT.categoryAll, lang),
    categoryLabels: {
      regulatory: pick(UI_COPY_TEXT.categoryRegulatory, lang),
      warning: pick(UI_COPY_TEXT.categoryWarning, lang),
      instruction: pick(UI_COPY_TEXT.categoryInstruction, lang),
    },
    highViolationFilterLabel: pick(UI_COPY_TEXT.highViolationFilterLabel, lang),
    allRulesLabel: pick(UI_COPY_TEXT.allRulesLabel, lang),
    prevSignLabel: pick(UI_COPY_TEXT.prevSignLabel, lang),
    nextSignLabel: pick(UI_COPY_TEXT.nextSignLabel, lang),
    copyEmergencyLabel: pick(UI_COPY_TEXT.copyEmergencyLabel, lang),
    copiedEmergencyLabel: pick(UI_COPY_TEXT.copiedEmergencyLabel, lang),
    signCountLabel: pick(UI_COPY_TEXT.signCountLabel, lang),
    localLabelPrefix: pick(UI_COPY_TEXT.localLabelPrefix, lang),
    viewGuideLabel: pick(UI_COPY_TEXT.viewGuideLabel, lang),
    flowCrossLinkTitle: pick(UI_COPY_TEXT.flowCrossLinkTitle, lang),
    flowCrossLinkBody: pick(UI_COPY_TEXT.flowCrossLinkBody, lang),
    flowCrossLinkCta: pick(UI_COPY_TEXT.flowCrossLinkCta, lang),
    searchPlaceholder: pick(UI_COPY_TEXT.searchPlaceholder, lang),
    emptySignsTitle: pick(UI_COPY_TEXT.emptySignsTitle, lang),
    emptySignsReset: pick(UI_COPY_TEXT.emptySignsReset, lang),
    findCarCta: pick(UI_COPY_TEXT.findCarCta, lang),
  };
}

const jpIllustration = (file: string, alt: GuideLocaleText) => ({
  src: `/images/help/driving-guides/japan/${file}.jpg`,
  alt,
});

export const JAPAN_MARKET_DEF: LocalizedMarketDef = {
  country: 'japan',
  countryName: L('Japan', '日本', '日本', 'Japón', '일본'),
  title: L(
    'Japan Driving Rules & Traffic Signs',
    '日本自駕交規與交通標誌指南',
    '日本の交通ルールと道路標識ガイド',
    'Normas y señales de tráfico en Japón',
    '일본 운전 규칙 및 교통 표지판 안내'
  ),
  metaTitle: L(
    'Japan Traffic Signs & Driving Rules | TrustGo',
    '日本交通標誌與自駕交規（止まれ・平交道・靠左行駛）| TrustGo',
    '日本の道路標識と運転ルール（止まれ・踏切・左側通行）| TrustGo',
    'Señales de tráfico y normas de conducción en Japón | TrustGo',
    '일본 교통 표지판 및 운전 규칙 (일시정지·철도건널목·좌측통행) | TrustGo'
  ),
  metaDescription: L(
    'Essential Japan road signs (止まれ Stop, 徐行 Slow, speed limits, railroad crossings) and key self-drive rules including left-hand traffic and ETC tolls.',
    '日本自駕必備圖鑑：解析「止まれ」停車再開、徐行、禁止進入、限速與鐵路平交道標誌，以及靠左行駛、紅燈禁止轉彎與 ETC 收費規定。',
    '「止まれ」「徐行」「車両進入禁止」「踏切あり」など日本の主要道路標識と、左側通行・歩行者優先・ETC利用の基本ルールを解説します。',
    'Señales clave en Japón (止まれ Stop, 徐行 Despacio, pasos a nivel) y reglas básicas: conducción por la izquierda y peajes ETC.',
    '일본 렌터카 필수 안내: 토마레(止まれ) 일시정지, 서행, 진입금지, 철도 건널목 표지판과 좌측 통행 및 ETC 요금 규정을 확인하세요.'
  ),
  intro: L(
    'Keep left, come to a complete stop at red inverted triangles (“止まれ”) and railroad crossings, and always yield to pedestrians.',
    '日本採靠左行駛，遇紅色倒三角「止まれ」及鐵路平交道必須完全靜止停車，轉彎時行人擁有絕對路權。',
    '日本は左側通行です。「止まれ」や踏切での完全一時停止、横断歩道での歩行者優先を徹底しましょう。',
    'Circula por la izquierda, detente por completo ante «止まれ» y pasos a nivel, y cede siempre el paso a los peatones.',
    '일본은 좌측 통행입니다. 붉은 역삼각형 「止まれ」와 철도 건널목에서는 반드시 완전 정지하고 보행자에게 양보하세요.'
  ),
  summaryTag: L('Left-hand · ETC · 止まれ', '靠左行駛 · ETC · 止まれ', '左側通行・ETC・止まれ', 'Izquierda · ETC', '좌측 통행 · ETC'),
  quickFacts: {
    drivingSide: L('Keep left (Right-hand drive)', '靠左行駛（右舵）', '左側通行（右ハンドル）', 'Por la izquierda (volante dcha.)', '좌측 통행 (우핸들)'),
    speedUnit: L(
      'Urban 40–60 · Expressway 80–100 km/h',
      '市區 40–60 · 高速 80–100 km/h',
      '一般道 40–60・高速 80–100 km/h',
      'Ciudad 40–60 · Autopista 80–100 km/h',
      '시내 40–60 · 고속 80–100 km/h'
    ),
    tollSystem: L('ETC card / Cash lanes', 'ETC 電子收費／一般車道', 'ETCカード／一般レーン', 'Tarjeta ETC / Efectivo', 'ETC 카드 / 일반 차로'),
    emergencyNumbers: L('Police 110 · Ambulance 119', '報警 110 · 救護車 119', '警察 110 · 救急・消防 119', 'Policía 110 · Ambulancia 119', '경찰 110 · 구급/화재 119'),
  },
  coreRules: [
    {
      id: 'jp-left',
      illustration: jpIllustration(
        '01-keep-left',
        L(
          'A car driving in the left lane and turning left close to the kerb',
          '車輛沿左側車道行駛，貼近路緣左轉',
          '左車線を走り、路肩に沿って左折する車',
          'Un coche circulando por el carril izquierdo y girando a la izquierda pegado al bordillo',
          '좌측 차로로 주행하며 연석 쪽으로 좌회전하는 차량'
        )
      ),
      title: L('Keep left at all times', '全程靠左行駛，轉彎注意反向車道', '左側通行の徹底', 'Circula siempre por la izquierda', '항상 좌측 차로 주행'),
      summary: L(
        'Left turns are tight along the kerb; right turns cross oncoming traffic. Right-hand-drive wiper and indicator stalks are reversed compared to LHD cars.',
        '左轉貼近路緣、右轉須跨過對向車道。右舵車的方向燈撥桿多在方向盤右側，雨刷在左側，請先適應再上路。',
        '左折は小回り、右折は対向車線に注意して大回りします。ウインカーレバーの位置も事前に確認してください。',
        'Los giros a la izquierda son cerrados y a la derecha cruzan el sentido contrario. Recuerda que palancas e intermitentes van invertidos.',
        '좌회전은 안쪽으로 작게, 우회전은 맞은편 차로를 확인하며 크게 돕니다. 우핸들 차량은 방향지시등 위치가 반대인 점에 유의하세요.'
      ),
      severity: 'info',
    },
    {
      id: 'jp-red-light',
      illustration: jpIllustration(
        '02-no-turn-on-red',
        L(
          'A car waiting behind the stop line at a red light with the turn arrow unlit',
          '紅燈時車輛停在停止線前，轉向箭頭燈未亮',
          '赤信号で停止線の手前に止まる車。矢印信号は消灯',
          'Un coche detenido tras la línea de parada con el semáforo en rojo y la flecha apagada',
          '적색 신호에 정지선 앞에 멈춘 차량, 화살표 신호는 꺼져 있음'
        )
      ),
      title: L('No turning on red unless a green arrow lights up', '紅燈禁止左轉或右轉（除非亮起綠色箭頭燈）', '赤信号での左折不可（青矢印を除く）', 'Prohibido girar en rojo sin flecha verde', '적색 신호 시 회전 금지 (화살표 신호 제외)'),
      summary: L(
        'Unlike North America, you must stop completely on red—even for left turns—unless a dedicated green arrow signal is illuminated.',
        '與北美不同，日本紅燈時連左轉都不可通行，必須完全停在停止線前，僅在專用綠色箭頭亮起時才可依箭頭方向轉彎。',
        '赤信号では左折もできません。青の矢印信号が点灯している場合のみ矢印方向へ進行できます。',
        'No se permite girar en rojo ni siquiera a la izquierda, salvo que se encienda una flecha verde específica.',
        '일본에서는 적색 신호 시 좌회전도 허용되지 않습니다. 별도의 녹색 화살표 신호가 켜진 경우에만 진행하세요.'
      ),
      severity: 'warning',
    },
    {
      id: 'jp-stop-sign',
      illustration: jpIllustration(
        '04-stop-sign',
        L(
          'A car fully stopped at the stop line beside a red inverted-triangle stop sign',
          '車輛在紅色倒三角停車標誌旁的停止線前完全停下',
          '赤い逆三角の「止まれ」標識の前で、停止線に完全に止まる車',
          'Un coche totalmente detenido en la línea junto a la señal de triángulo rojo invertido',
          '붉은 역삼각형 정지 표지 옆 정지선에 완전히 멈춘 차량'
        )
      ),
      title: L(
        '「止まれ」 means a complete stop',
        '「止まれ」＝車輪完全停止',
        '「止まれ」は完全停止',
        '«止まれ» significa detención total',
        '「止まれ」는 완전 정지'
      ),
      summary: L(
        'At the red inverted triangle, stop behind the white line until the wheels stop turning, then check both ways. Rolling slowly through counts as a violation and is a common police checkpoint.',
        '看到紅色倒三角標誌，須在白色停止線前停到車輪完全不動，確認左右後再起步；減速滑行通過即屬違規，也是警方常見取締點。',
        '赤い逆三角の標識では、停止線の手前でタイヤが完全に止まるまで停止し、左右を確認してから発進します。徐行での通過は違反となり、取り締まりも多い場所です。',
        'Ante el triángulo rojo invertido, detente tras la línea blanca hasta que las ruedas dejen de girar y mira a ambos lados. Pasar despacio sin parar es una infracción habitual en los controles.',
        '붉은 역삼각형 표지에서는 정지선 앞에서 바퀴가 완전히 멈출 때까지 정지한 뒤 좌우를 확인하고 출발하세요. 서행 통과는 위반이며 단속이 잦은 곳입니다.'
      ),
      severity: 'warning',
    },
    {
      id: 'jp-railroad',
      illustration: jpIllustration(
        '03-railroad-stop',
        L(
          'A car stopped before a level crossing with the window open to look and listen',
          '車輛停在鐵路平交道前，打開車窗左右察看聆聽',
          '踏切の手前で停止し、窓を開けて左右を確認する車',
          'Un coche detenido ante un paso a nivel con la ventanilla bajada para mirar y escuchar',
          '철도 건널목 앞에 멈춰 창문을 열고 좌우를 확인하는 차량'
        )
      ),
      title: L('Full stop before every railroad crossing', '通過鐵路平交道前必須完全停車', '踏切手前での一時停止義務', 'Detención total en pasos a nivel', '철도 건널목 앞 무조건 완전 정지'),
      summary: L(
        'Even if barriers are up and lights are off, you must come to a full stop behind the stop line, open a window to listen/look both ways, then proceed.',
        '即使柵欄升起且警鈴未響，所有車輛通過平交道前仍必須在停止線前完全剎停，確認左右無列車再通過（警方高頻取締項目）。',
        '遮断機が上がっていても、踏切の停止線手前で必ず一時停止し、左右の安全を目と耳で確認してから通過してください。',
        'Incluso con barreras levantadas, debes detenerte por completo antes de las vías, comprobar ambos lados y cruzar.',
        '차단기가 올라가 있더라도 건널목 정지선 앞에서 반드시 완전 정지 후 좌우 안전을 확인하고 통과해야 합니다.'
      ),
      severity: 'warning',
    },
    {
      id: 'jp-pedestrian',
      illustration: jpIllustration(
        '05-yield-pedestrians',
        L(
          'Cars waiting before a zebra crossing while a pedestrian crosses',
          '行人通過斑馬線時，車輛在前方停車等候',
          '歩行者が横断歩道を渡る間、手前で待つ車',
          'Coches esperando ante un paso de cebra mientras cruza un peatón',
          '보행자가 횡단보도를 건너는 동안 앞에서 기다리는 차량'
        )
      ),
      title: L('Unconditional yield to pedestrians at crossings', '斑馬線與轉彎時絕對禮讓行人', '横断歩道での歩行者優先', 'Prioridad absoluta al peatón', '횡단보도 보행자 절대 우선'),
      summary: L(
        'Stopping for waiting pedestrians at un-signalised crosswalks is strictly enforced. Do not overtake vehicles stopped ahead of a crosswalk.',
        '無紅綠燈的斑馬線有人等待過馬路時必須停車禮讓，且嚴禁超越停在斑馬線前的車輛。',
        '信号のない横断歩道でも歩行者が渡ろうとしている場合は必ず一時停止が必要です。',
        'Es obligatorio detenerse si hay peatones esperando en un paso de cebra, aunque no haya semáforo.',
        '신호등 없는 횡단보도라도 건너려는 보행자가 있으면 반드시 일시정지해야 합니다.'
      ),
      severity: 'info',
    },
    {
      id: 'jp-no-drink-driving',
      illustration: jpIllustration(
        '06-no-drink-driving',
        L(
          'A beer glass crossed out next to a car key',
          '車鑰匙旁的啤酒杯被畫上禁止符號',
          '車のキーの横に、禁止マークが付いたビールグラス',
          'Un vaso de cerveza tachado junto a la llave del coche',
          '자동차 키 옆에 금지 표시가 된 맥주잔'
        )
      ),
      title: L(
        'Zero tolerance for drink-driving',
        '酒駕零容忍：一杯也不行',
        '飲酒運転は一杯でも厳禁',
        'Tolerancia cero con el alcohol',
        '음주운전 무관용: 한 잔도 안 됩니다'
      ),
      summary: L(
        'Japan’s breath-alcohol limit is very low (0.15 mg/L), so even one drink can put you over. Passengers who ride knowingly and anyone who supplies the car or the alcohol can also be penalised. Plan a driver who isn’t drinking, or use public transport.',
        '日本呼氣酒精標準極低（0.15 mg/L），一杯就可能超標；明知駕駛人飲酒仍同乘的乘客、提供車輛或酒類的人也會受罰。喝酒當天請安排不喝酒的駕駛人，或改搭大眾運輸。',
        '呼気中アルコール濃度の基準は0.15mg/Lと低く、一杯でも超える可能性があります。飲酒を知りながら同乗した人や、車・酒を提供した人も罰せられます。飲む日は運転しない人を決めるか、公共交通機関をご利用ください。',
        'El límite de alcohol en aire espirado es muy bajo (0,15 mg/L): una sola copa puede superarlo. También se sanciona a los pasajeros que lo saben y a quien presta el coche o sirve el alcohol. Organiza un conductor que no beba o usa el transporte público.',
        '일본의 호흡 알코올 기준은 0.15mg/L로 매우 낮아 한 잔만 마셔도 초과할 수 있습니다. 음주 사실을 알고 동승한 사람이나 차량·술을 제공한 사람도 처벌받습니다. 술을 마시는 날에는 운전하지 않는 사람을 정하거나 대중교통을 이용하세요.'
      ),
      severity: 'warning',
    },
    {
      id: 'jp-no-phone',
      illustration: jpIllustration(
        '07-no-phone',
        L(
          'A hand holding a phone at the wheel of a right-hand-drive car, crossed out',
          '右舵車駕駛手持手機，畫上禁止符號',
          '右ハンドル車の運転席でスマホを持つ手に禁止マーク',
          'Una mano con el móvil al volante de un coche con volante a la derecha, tachada',
          '우핸들 차량 운전석에서 휴대전화를 든 손에 금지 표시'
        )
      ),
      title: L(
        'Hands off your phone while driving',
        '駕駛中不可手持手機',
        '運転中のスマホ操作は禁止',
        'Nada de móvil en la mano al volante',
        '운전 중 휴대전화 사용 금지'
      ),
      summary: L(
        'Holding a phone to talk, or looking at its screen while the car is moving, is prohibited and heavily penalised. Set the navigation before you leave, use a mount or hands-free, and pull over somewhere safe to make calls.',
        '行車中手持手機通話或注視螢幕均屬違規，罰則嚴格。請在出發前設定好導航，使用手機架或免持裝置；需要通話時，先在安全地點停車。',
        '走行中にスマホを手に持って通話したり、画面を注視したりすることは禁止されており、罰則も重くなっています。ナビは出発前に設定し、ホルダーやハンズフリーを使い、通話は安全な場所に停車してから行ってください。',
        'Hablar con el móvil en la mano o mirar la pantalla con el coche en marcha está prohibido y se sanciona con dureza. Configura la navegación antes de salir, usa un soporte o manos libres y detente en un lugar seguro para llamar.',
        '주행 중 휴대전화를 손에 들고 통화하거나 화면을 주시하는 것은 금지되며 처벌이 무겁습니다. 내비게이션은 출발 전에 설정하고 거치대나 핸즈프리를 사용하며, 통화는 안전한 곳에 정차한 뒤 하세요.'
      ),
      severity: 'warning',
    },
    {
      id: 'jp-seatbelt-child-seat',
      illustration: jpIllustration(
        '08-seatbelt-child-seat',
        L(
          'Driver and passengers wearing seatbelts, with a child in a child seat',
          '駕駛與乘客都繫上安全帶，兒童坐在安全座椅上',
          'シートベルトを着用した運転者と同乗者、チャイルドシートに座る子ども',
          'Conductor y pasajeros con el cinturón puesto y un niño en su silla infantil',
          '안전벨트를 맨 운전자와 동승자, 카시트에 앉은 어린이'
        )
      ),
      title: L(
        'Seatbelts for everyone, child seats under 6',
        '全車繫安全帶，未滿 6 歲須用兒童座椅',
        '全席シートベルト、6歳未満はチャイルドシート',
        'Cinturón para todos y silla infantil para menores de 6 años',
        '전 좌석 안전벨트, 만 6세 미만은 카시트'
      ),
      summary: L(
        'Every occupant, front and rear, must wear a seatbelt. Children under 6 must ride in a suitable child seat; add one to your booking so it is ready at pick-up.',
        '前後座所有乘客都必須繫安全帶；未滿 6 歲的兒童須使用合適的兒童安全座椅，建議預訂時一併加選，取車時即可備妥。',
        '前席・後席を問わず、全員がシートベルトを着用する必要があります。6歳未満の子どもはチャイルドシートの使用が義務です。予約時に追加しておけば、受け取り時に準備されています。',
        'Todos los ocupantes, delante y detrás, deben llevar el cinturón. Los menores de 6 años deben ir en una silla infantil adecuada; añádela al reservar para tenerla lista en la recogida.',
        '앞좌석과 뒷좌석 모두 전원 안전벨트를 착용해야 합니다. 만 6세 미만 어린이는 적합한 카시트를 사용해야 하며, 예약 시 함께 추가하면 픽업 때 준비됩니다.'
      ),
      severity: 'info',
    },
  ],
  signs: [
    {
      id: 'jp-stop',
      signCode: 'jp-stop',
      category: 'regulatory',
      localText: '止まれ / STOP',
      title: L('Stop', '停車再開', '一時停止', 'Stop / Pare', '일시정지'),
      description: L(
        'Inverted red triangle with “止まれ”. Bring wheels to a complete standstill at the stop line and check both directions.',
        '紅色倒三角標誌。無論有無來車，必須在停止線前讓車輪完全靜止，確認左右安全後再行駛。',
        '赤い逆三角形の標識です。停止線（ない場合は標識の直前）で完全に車両を止め、左右の安全を確認します。',
        'Triángulo rojo invertido. Detén completamente las ruedas en la línea de detención y comprueba ambos lados.',
        '붉은 역삼각형 표지판입니다. 정지선 앞에서 차량을 완전히 멈추고 좌우를 확인한 뒤 출발하세요.'
      ),
      highViolationTip: L(
        'Top violation for visitors: rolling stops are fined.',
        '高頻違規提醒：未完全靜止即滑行通過會被直接開罰。',
        '取締り最頻出：徐行通過（ローリングストップ）は違反になります。',
        'Infracción frecuente: no detenerse al 100 % conlleva multa.',
        '단속 1순위: 완전히 멈추지 않고 서행 통과하면 단속 대상입니다.'
      ),
      keywords: {
        en: ['stop', 'tomare', 'triangle', 'regulatory'],
        zh: ['止まれ', '停車再開', '倒三角', '停止', '違規'],
        ja: ['止まれ', '一時停止', 'ストップ'],
        es: ['stop', 'pare', 'tomare', 'detención'],
        ko: ['정지', '일시정지', '토마레', '止まれ'],
      },
    },
    {
      id: 'jp-slow',
      signCode: 'jp-slow',
      category: 'regulatory',
      localText: '徐行',
      title: L('Slow down', '減速慢行', '徐行', 'Despacio / Reducir velocidad', '서행'),
      description: L(
        'Red-bordered inverted white triangle. Reduce speed to a crawl where you can stop immediately (approx. ≤ 10 km/h).',
        '紅框白底倒三角。將車速降至隨時可立即剎停的狀態（通常約 10 km/h 以下）。',
        '車両が直ちに停止できるような速度（概ね時速10km以下）まで減速してください。',
        'Reduce la velocidad al mínimo para poder detenerte en el acto ante cualquier imprevisto.',
        '언제든 즉시 정지할 수 있는 속도(약 시속 10km 이하)로 감속하세요.'
      ),
      keywords: {
        en: ['slow', 'joko', 'caution'],
        zh: ['徐行', '減速', '慢行'],
        ja: ['徐行', '減速'],
        es: ['despacio', 'lento', 'precaución'],
        ko: ['서행', '감속'],
      },
    },
    {
      id: 'jp-no-entry',
      signCode: 'jp-no-entry',
      category: 'regulatory',
      localText: '車両進入禁止',
      title: L('Do not enter', '禁止車輛進入', '車両進入禁止', 'Prohibido el paso / Dirección prohibida', '차량 진입 금지'),
      description: L(
        'Red circle with a horizontal white bar. Commonly placed at one-way exits—never enter from this side.',
        '紅底白色橫槓圓牌。常見於單行道出口端，表示嚴禁從此方向駛入。',
        '赤い丸に白い横棒。一方通行の出口側などに設置されており、この方向からは進入できません。',
        'Círculo rojo con barra blanca horizontal. Habitual en salidas de sentido único.',
        '붉은 원 안에 흰 가로줄이 있는 표지판으로 일방통행 출구 등에 설치됩니다.'
      ),
      highViolationTip: L(
        'Watch carefully when turning onto narrow city streets.',
        '市區單行道密集，轉彎進入巷道前請先確認此標誌。',
        '市街地の一方通行の逆走に注意してください。',
        'Presta atención en calles estrechas de sentido único.',
        '도심 일방통행 도로 역주행에 주의하세요.'
      ),
      keywords: {
        en: ['no entry', 'do not enter', 'one way'],
        zh: ['禁止進入', '逆行', '單行道'],
        ja: ['車両進入禁止', '進入禁止', '逆走'],
        es: ['dirección prohibida', 'no entrar'],
        ko: ['진입금지', '역주행'],
      },
    },
    {
      id: 'jp-road-closed',
      signCode: 'jp-road-closed',
      category: 'regulatory',
      localText: '通行止め',
      title: L('Road closed to vehicles', '禁止通行', '車両通行止め', 'Calzada cerrada', '통행 금지'),
      description: L(
        'White circle with red border and diagonal red slash (or solid red X for complete closure). No vehicles permitted beyond this sign.',
        '白底紅框斜線圓牌，表示所有車輛均禁止通行此路段（常見於步行街或施工管制）。',
        '白地に赤い枠と斜線。歩行者天国や工事などで、車両は通行できません。',
        'Prohibida la circulación de cualquier vehículo en este tramo.',
        '보행자 전용 도로나 공사 구간 등에서 모든 차량의 통행을 금지합니다.'
      ),
      keywords: {
        en: ['closed', 'no vehicles', 'prohibited'],
        zh: ['通行止め', '禁止通行', '封閉'],
        ja: ['通行止め', '車両通行止め'],
        es: ['calzada cerrada', 'prohibido pasar'],
        ko: ['통행금지', '차량통행금지'],
      },
    },
    {
      id: 'jp-speed-limit',
      signCode: 'jp-speed-limit',
      category: 'regulatory',
      localText: '50 (最高速度)',
      title: L('Maximum speed limit', '最高速限', '最高速度', 'Velocidad máxima', '최고 속도 제한'),
      description: L(
        'Red-bordered white circle showing the maximum speed in km/h. Where unsigned, general roads default to 60 km/h and expressways to 100 km/h.',
        '白底紅框數字標誌，表示該路段最高時速限制（km/h）。無標誌之一般道路預設 60 km/h、高速道路多為 80–100 km/h。',
        '表示された数値（km/h）を超えて走行してはいけません。標識がない一般道の法定速度は60km/hです。',
        'Límite máximo en km/h. Sin señal, el límite general urbano/interurbano es 60 km/h y autopistas 100 km/h.',
        '표시된 숫자(km/h) 이하로 주행해야 합니다. 표지가 없는 일반도로 법정 최고속도는 60km/h입니다.'
      ),
      keywords: {
        en: ['speed limit', 'km/h', 'maximum speed'],
        zh: ['最高速度', '限速', '超速'],
        ja: ['最高速度', '制限速度'],
        es: ['límite de velocidad', 'velocidad máxima'],
        ko: ['최고속도', '제한속도'],
      },
    },
    {
      id: 'jp-no-stopping',
      signCode: 'jp-no-stopping',
      category: 'regulatory',
      localText: '駐停車禁止',
      title: L('No parking or stopping', '禁止臨時停車與停車', '駐停車禁止', 'Prohibido parar y estacionar', '주·정차 금지'),
      description: L(
        'Blue circle with red border and red X. Neither parking nor brief drop-off/pick-up stops are allowed.',
        '藍底紅叉標誌。不僅不可停車，連人員上下車或卸貨的短暫臨停都嚴格禁止。',
        '青地に赤いバツ印。駐車だけでなく、荷物の積み下ろしや乗降のための短時間の停車も禁止です。',
        'Prohibido tanto estacionar como detenerse brevemente para subir o bajar pasajeros.',
        '주차는 물론 승하차를 위한 짧은 정차도 전면 금지됩니다.'
      ),
      keywords: {
        en: ['no stopping', 'no parking', 'x'],
        zh: ['駐停車禁止', '禁止臨停', '紅叉'],
        ja: ['駐停車禁止', '停車禁止'],
        es: ['prohibido parar', 'prohibido detenerse'],
        ko: ['주정차금지', '정차금지'],
      },
    },
    {
      id: 'jp-no-parking',
      signCode: 'jp-no-parking',
      category: 'regulatory',
      localText: '駐車禁止',
      title: L('No parking', '禁止停車', '駐車禁止', 'Prohibido estacionar', '주차 금지'),
      description: L(
        'Blue circle with red border and single red slash. Leaving the vehicle unattended or stopping over 5 minutes is prohibited.',
        '藍底單條紅斜線。不可停放車輛或超過 5 分鐘離車；請使用收費停車場（Coin Parking）。',
        '青地に赤い斜線1本。車両から離れての駐車が禁止されています。コインパーキングをご利用ください。',
        'Prohibido estacionar o dejar el vehículo sin conductor; utiliza aparcamientos de pago.',
        '차량을 비우고 주차하는 것이 금지됩니다. 유료 주차장(코인 파킹)을 이용하세요.'
      ),
      keywords: {
        en: ['no parking', 'parking'],
        zh: ['駐車禁止', '禁止停車', '停車場'],
        ja: ['駐車禁止', 'コインパーキング'],
        es: ['prohibido estacionar', 'aparcamiento'],
        ko: ['주차금지'],
      },
    },
    {
      id: 'jp-one-way',
      signCode: 'jp-one-way',
      category: 'instruction',
      localText: '一方通行',
      title: L('One-way street', '單行道', '一方通行', 'Sentido único', '일방통행'),
      description: L(
        'Blue rectangle with a white arrow. Traffic moves strictly in the direction of the arrow.',
        '藍底白色長方形箭頭，表示該車道僅限依箭頭方向單向行駛。',
        '青い四角に白い矢印。矢印の方向にのみ進行できます。',
        'Rectángulo azul con flecha blanca. Solo se puede circular en el sentido de la flecha.',
        '화살표 방향으로만 주행할 수 있는 일방통행 도로입니다.'
      ),
      keywords: {
        en: ['one way', 'arrow', 'instruction'],
        zh: ['一方通行', '單行道', '指示'],
        ja: ['一方通行', '矢印'],
        es: ['sentido único'],
        ko: ['일방통행'],
      },
    },
    {
      id: 'jp-pedestrian-crossing',
      signCode: 'jp-pedestrian-crossing',
      category: 'instruction',
      localText: '横断歩道',
      title: L('Pedestrian crossing', '行人穿越道', '横断歩道', 'Paso de peatones', '횡단보도'),
      description: L(
        'Blue pentagon sign marking a crosswalk. Prepare to stop if any pedestrian intends to cross.',
        '藍底五角形標誌，前方為行人穿越道，有行人欲通過時必須完全停車禮讓。',
        '青色の五角形標識。横断歩道があり、歩行者がいる場合は手前で一時停止が必要です。',
        'Señal azul pentagonal que indica paso de peatones; cede siempre el paso.',
        '전방 횡단보도 안내 표지로, 건너려는 보행자가 있으면 반드시 일시정지해야 합니다.'
      ),
      keywords: {
        en: ['crosswalk', 'pedestrian', 'yield'],
        zh: ['横断歩道', '斑馬線', '行人'],
        ja: ['横断歩道', '歩行者'],
        es: ['paso de peatones'],
        ko: ['횡단보도', '보행자'],
      },
    },
    {
      id: 'jp-railroad',
      signCode: 'jp-railroad',
      category: 'warning',
      localText: '踏切あり',
      title: L('Railroad crossing ahead', '前方有鐵路平交道', '踏切あり', 'Paso a nivel adelante', '철도 건널목 주의'),
      description: L(
        'Yellow diamond warning sign with a train symbol. Slow down and make a mandatory full stop before crossing the tracks.',
        '黃底黑框菱形火車警告牌。靠近時應減速並在平交道停止線前完全停車，確認無來車再通過。',
        '黄色のひし形に電車の絵柄。踏切が近いことを示し、手前での一時停止が義務付けられています。',
        'Rombo amarillo con símbolo de tren. Detente por completo antes de las vías.',
        '노란 마름모꼴 기차 표지판입니다. 건널목 직전 정지선에서 반드시 완전 정지하세요.'
      ),
      highViolationTip: L(
        'Full stop is mandatory even with barriers raised.',
        '高頻違規：就算平交道無柵欄放下也必須完全停車！',
        '重要：警報機が鳴っていなくても必ず一時停止してください。',
        'Obligatorio detenerse aunque las barreras estén abiertas.',
        '필수: 차단기가 열려 있어도 무조건 완전 정지해야 합니다.'
      ),
      keywords: {
        en: ['railroad', 'train', 'level crossing'],
        zh: ['踏切', '平交道', '火車'],
        ja: ['踏切あり', '踏切', '電車'],
        es: ['paso a nivel', 'tren'],
        ko: ['철도건널목', '기차'],
      },
    },
    {
      id: 'jp-slippery',
      signCode: 'jp-slippery',
      category: 'warning',
      localText: '滑りやすい',
      title: L('Slippery road', '路面濕滑小心打滑', 'すべりやすい', 'Pavimento deslizante', '미끄러운 도로'),
      description: L(
        'Yellow diamond warning sign. Reduce speed on rain-slicked curves, mountain passes, or snowy roads (Hokkaido/Nagano).',
        '黃色菱形警告標誌。提醒前方路面易打滑，雨天、冬季積雪或山區彎道請提前降速並拉長車距。',
        '雨や雪・凍結などでスリップしやすい路面です。急ブレーキを避け、車間距離を十分にとってください。',
        'Calzada resbaladiza por lluvia o nieve. Reduce la velocidad y evita frenazos bruscos.',
        '비나 눈으로 노면이 미끄러운 구간입니다. 감속하고 급제동을 피하세요.'
      ),
      keywords: {
        en: ['slippery', 'snow', 'skid', 'warning'],
        zh: ['打滑', '濕滑', '雪地'],
        ja: ['すべりやすい', 'スリップ', '雪道'],
        es: ['resbaladizo', 'deslizante', 'nieve'],
        ko: ['미끄러운도로', '눈길'],
      },
    },
    {
      id: 'jp-falling-rocks',
      signCode: 'jp-falling-rocks',
      category: 'warning',
      localText: '落石のおそれ',
      title: L('Falling rocks hazard', '小心落石', '落石のおそれあり', 'Desprendimientos', '낙석 주의'),
      description: L(
        'Yellow diamond warning sign common along coastal and mountain highways. Stay alert for debris after heavy rain.',
        '常見於日本山區與海岸公路，提醒注意上方落石或路面碎石，雨後行經更須保持警覺。',
        '山間部や海岸線に多く見られます。特に大雨の後は路面の落石に注意してください。',
        'Posibles desprendimientos de rocas en tramos de montaña o costa.',
        '산간 및 해안 도로에서 낙석 위험을 알리는 표지판입니다. 우천 후 특히 주의하세요.'
      ),
      keywords: {
        en: ['falling rocks', 'mountain', 'warning'],
        zh: ['落石', '山區'],
        ja: ['落石', '山道'],
        es: ['desprendimientos', 'rocas'],
        ko: ['낙석주의'],
      },
    },
  ],
};

export const TAIWAN_MARKET_DEF: LocalizedMarketDef = {
  country: 'taiwan',
  countryName: L('Taiwan', '台灣', '台湾', 'Taiwán', '대만'),
  title: L(
    'Taiwan Driving Rules & Traffic Signs',
    '台灣自駕交規與交通標誌指南',
    '台湾の交通ルールと道路標識ガイド',
    'Normas y señales de tráfico en Taiwán',
    '대만 운전 규칙 및 교통 표지판 안내'
  ),
  metaTitle: L(
    'Taiwan Traffic Signs & Driving Rules | TrustGo',
    '台灣交通標誌與自駕交規（停讓・行人・eTag・右駕行駛）| TrustGo',
    '台湾の道路標識と運転ルール（右側通行・eTag・歩行者優先）| TrustGo',
    'Señales de tráfico y normas de conducción en Taiwán | TrustGo',
    '대만 교통 표지판 및 운전 규칙 (우측통행·eTag·보행자 우선) | TrustGo'
  ),
  metaDescription: L(
    'Essential Taiwan driving guide: right-hand traffic, STOP (“停”) & YIELD (“讓”) signs, scooter awareness, crosswalk priority, and eTag freeway tolls.',
    '台灣自駕指南：靠右行駛、認識「停」「讓」「禁止臨時停車」標誌、禮讓行人取締重點、機車共用道路提醒與國道 eTag 收費說明。',
    '台湾でのドライブに必要な右側通行ルール、eTag高速料金、バイクへの注意、「停」「讓」などの主要標識をまとめました。',
    'Guía para conducir en Taiwán: circulación por la derecha, señales «停» y «讓», motos, peatones y peaje eTag.',
    '대만 렌터카 필수 안내: 우측 통행, 「停(정지)」·「讓(양보)」 표지판, 오토바이 주의 및 eTag 고속도로 통행료 안내.'
  ),
  intro: L(
    'Drive on the right, watch mirrors carefully for scooters when turning or opening doors, and always yield at pedestrian crossings.',
    '台灣採靠右行駛；市區道路機車密集，轉彎與開門務必確認盲點，並嚴格遵守斑馬線禮讓行人規定。',
    '台湾は右側通行です。バイク（スクーター）が多いため右左折時やドア開放時の確認、横断歩道での歩行者優先を徹底しましょう。',
    'Circula por la derecha, vigila los ángulos muertos por la alta presencia de scooters y cede siempre el paso en los pasos de peatones.',
    '대만은 우측 통행입니다. 도심 내 오토바이 통행이 많으므로 회전 및 하차 시 사각지대를 확인하고 횡단보도 보행자 우선 규정을 준수하세요.'
  ),
  summaryTag: L('Right-hand · eTag · 停 / 讓', '靠右行駛 · eTag · 停/讓', '右側通行・eTag・停/讓', 'Derecha · eTag', '우측 통행 · eTag'),
  quickFacts: {
    drivingSide: L('Keep right (Left-hand drive)', '靠右行駛（左舵）', '右側通行（左ハンドル）', 'Por la derecha (volante izda.)', '우측 통행 (좌핸들)'),
    speedUnit: L(
      'Urban 50 · Freeway 100–110 km/h',
      '市區 50 · 國道 100–110 km/h',
      '市街地 50・高速 100–110 km/h',
      'Ciudad 50 · Autopista 100–110 km/h',
      '시내 50 · 고속도로 100–110 km/h'
    ),
    tollSystem: L('eTag electronic tolling', '國道 eTag 電子計程收費', 'eTag 電子料金（距離制）', 'Peaje electrónico eTag', 'eTag 전자 통행료'),
    emergencyNumbers: L('Police 110 · Ambulance 119', '報警 110 · 救護／火警 119', '警察 110 · 救急・消防 119', 'Policía 110 · Ambulancia 119', '경찰 110 · 구급/화재 119'),
  },
  coreRules: [
    {
      id: 'tw-scooter',
      title: L('Watch for scooters & use two-step door opening', '注意右側機車並落實「兩段式開門」', 'バイクへの注意と2段階ドア開放', 'Atención a los scooters al girar y abrir puertas', '오토바이 주의 및 2단계 도어 개방'),
      summary: L(
        'Scooters frequently travel along the rightmost lane. Signal early before right turns, check mirrors and blind spots, and open doors with your far hand.',
        '台灣市區右側常有大量機車行駛，右轉前請提早打方向燈並緊盯右後照鏡；停車開門請務必兩段式回頭確認後方來車。',
        '都市部では右側車線を多くのバイクが走行します。右折時や駐車後のドア開放時は必ず後方を確認してください。',
        'Las motos circulan con frecuencia por el carril derecho. Señaliza con antelación y comprueba el ángulo muerto antes de abrir la puerta.',
        '도심 우측 차로에 오토바이가 많습니다. 우회전 전 미리 방향지시등을 켜고 하차 시 반드시 뒤를 확인 후 문을 여세요.'
      ),
      severity: 'warning',
    },
    {
      id: 'tw-pedestrian',
      title: L('Strict fines for not yielding to pedestrians', '未禮讓行人為重點高額取締項目', '横断歩道での歩行者優先（高額罰金対象）', 'Multas elevadas por no ceder el paso a peatones', '횡단보도 보행자 미양보 시 고액 과태료'),
      summary: L(
        'Keep at least a 3-metre buffer when pedestrians are on a crosswalk—even when turning on a green light.',
        '綠燈轉彎通過斑馬線時，若行人已進入斑馬線，車輛須完全停下保持 3 公尺以上距離禮讓。',
        '青信号での右左折時でも、横断歩道上に歩行者がいる場合は必ず停止して3m以上の間隔を空ける必要があります。',
        'Detente dejando al menos 3 metros si hay peatones en el paso de cebra, incluso al girar en verde.',
        '녹색 신호 회전 시에도 횡단보도 위 보행자가 있으면 반드시 정지하여 충분한 거리를 유지해야 합니다.'
      ),
      severity: 'warning',
    },
    {
      id: 'tw-red-lines',
      title: L('Red vs. yellow kerb lines', '路面紅線禁臨停、黃線僅限臨停 3 分鐘', '路肩の赤線・黄線ルール', 'Líneas rojas y amarillas en el bordillo', '노면 적색선·황색선 주정차 규정'),
      summary: L(
        'A solid red kerb line bans both parking and stopping at any time; a yellow line allows temporary stops under 3 minutes with the engine running and driver inside.',
        '路邊「紅線」全天候禁止臨停與停車（違者易遭檢舉或拖吊）；「黃線」僅允許駕駛人在座保持可立即駛離狀態臨停 3 分鐘內。',
        '縁石の赤い実線は終日駐停車禁止、黄色い実線は運転者が乗車した状態での3分以内の停車のみ可能です。',
        'La línea roja prohíbe parar y estacionar; la amarilla solo permite paradas breves (< 3 min) con conductor a bordo.',
        '도로변 적색 실선은 주정차 전면 금지, 황색 실선은 운전자가 탑승한 상태에서 3분 이내 정차만 허용됩니다.'
      ),
      severity: 'info',
    },
  ],
  signs: [
    {
      id: 'tw-stop',
      signCode: 'tw-stop',
      category: 'regulatory',
      localText: '停',
      title: L('Stop', '停車再開（停）', '一時停止（停）', 'Stop / Pare', '일시정지 (停)'),
      description: L(
        'Red octagon with “停”. Come to a full stop before the stop line and yield to crossing traffic before moving.',
        '紅底白字八角形「停」字標誌。行至路口停止線前必須完全停車確認安全後再開。',
        '赤い八角形に「停」。停止線の手前で完全に一時停止し、安全を確認してから発進します。',
        'Octágono rojo con «停». Detente por completo antes de la línea y cede el paso.',
        '붉은 팔각형 「停」 표지판입니다. 정지선 앞에서 완전 정지 후 안전을 확인하고 출발하세요.'
      ),
      highViolationTip: L(
        'Failure to stop at “停” intersections carries demerit points and fines.',
        '支道未停讓幹道或未在「停」字前完全靜止皆屬違規。',
        '交差点での一時不停止は反則金の対象となります。',
        'No detenerse por completo conlleva multa.',
        '완전 정지 미이행 시 범칙금 부과 대상입니다.'
      ),
      keywords: {
        en: ['stop', 'octagon', 'taiwan'],
        zh: ['停', '停車再開', '八角形'],
        ja: ['停', '一時停止'],
        es: ['stop', 'pare'],
        ko: ['정지', '일시정지'],
      },
    },
    {
      id: 'tw-yield',
      signCode: 'tw-yield',
      category: 'regulatory',
      localText: '讓',
      title: L('Yield / Give way', '讓路標誌（讓）', '前方優先道路・譲れ（讓）', 'Ceda el paso', '양보 (讓)'),
      description: L(
        'Red-bordered inverted white triangle with “讓”. Slow down and yield to vehicles on the main road.',
        '白底紅框倒三角「讓」字標誌。表示支線道須減速禮讓幹線道來車先行。',
        '赤い逆三角形に「讓」。優先道路を通行する車両に進路を譲る必要があります。',
        'Triángulo invertido con «讓». Reduce la velocidad y cede el paso a la vía principal.',
        '교차하는 주도로 차량에게 진로를 양보해야 하는 표지판입니다.'
      ),
      keywords: {
        en: ['yield', 'give way', 'taiwan'],
        zh: ['讓', '禮讓', '倒三角'],
        ja: ['讓', '譲れ'],
        es: ['ceda el paso'],
        ko: ['양보'],
      },
    },
    {
      id: 'tw-no-entry',
      signCode: 'tw-no-entry',
      category: 'regulatory',
      localText: '禁止進入',
      title: L('Do not enter', '禁止進入', '進入禁止', 'Prohibido entrar', '진입 금지'),
      description: L(
        'Red circle with horizontal white bar. Do not enter one-way streets or freeway exit ramps from this end.',
        '紅底白橫槓圓牌。嚴禁駛入單行道逆向端或高速公路交流道出口匝道。',
        '赤い丸に白い横棒。一方通行の逆走や高速道路出口への逆進入を禁止します。',
        'Círculo rojo con barra blanca. Prohibido acceder en sentido contrario.',
        '일방통행 역주행 및 고속도로 출구 역진입을 금지합니다.'
      ),
      keywords: {
        en: ['no entry', 'one way'],
        zh: ['禁止進入', '逆向'],
        ja: ['進入禁止'],
        es: ['prohibido entrar'],
        ko: ['진입금지'],
      },
    },
    {
      id: 'tw-no-stopping',
      signCode: 'tw-no-stopping',
      category: 'regulatory',
      localText: '禁止臨時停車',
      title: L('No stopping or parking', '禁止臨時停車', '駐停車禁止', 'Prohibido parar', '주정차 금지'),
      description: L(
        'Blue circle with red border and red X. Stopping even briefly to pick up or drop off passengers is forbidden.',
        '藍底紅叉標誌（通常搭配地面紅線），嚴禁任何停車與短暫臨停。',
        '青地に赤いバツ印。駐停車が全面的に禁止されています（赤線と併用）。',
        'Círculo azul con aspa roja. Prohibido detenerse incluso unos segundos.',
        '적색 실선과 함께 설치되며 잠시 멈추는 정차도 금지됩니다.'
      ),
      keywords: {
        en: ['no stopping', 'red line'],
        zh: ['禁止臨時停車', '紅線', '紅叉'],
        ja: ['駐停車禁止'],
        es: ['prohibido parar'],
        ko: ['주정차금지'],
      },
    },
    {
      id: 'tw-no-parking',
      signCode: 'tw-no-parking',
      category: 'regulatory',
      localText: '禁止停車',
      title: L('No parking', '禁止停車', '駐車禁止', 'Prohibido estacionar', '주차 금지'),
      description: L(
        'Blue circle with red border and single red slash. Unattended parking is prohibited (usually paired with yellow kerb lines).',
        '藍底單斜線標誌（常搭配黃線），禁止停放車輛離車。',
        '青地に赤い斜線1本。無人での駐車が禁止されています。',
        'Círculo azul con barra diagonal roja. Prohibido estacionar sin conductor.',
        '차량을 세워두고 자리를 비우는 주차가 금지됩니다.'
      ),
      keywords: {
        en: ['no parking', 'yellow line'],
        zh: ['禁止停車', '黃線'],
        ja: ['駐車禁止'],
        es: ['prohibido estacionar'],
        ko: ['주차금지'],
      },
    },
    {
      id: 'tw-speed-limit',
      signCode: 'tw-speed-limit',
      category: 'regulatory',
      localText: '50 (最高速限)',
      title: L('Maximum speed limit', '最高速限', '最高速度', 'Velocidad máxima', '최고 속도 제한'),
      description: L(
        'Red-bordered white circle in km/h. Speed cameras are widespread on both urban boulevards and expressways.',
        '白底紅框數字（km/h）。台灣市區幹道與國道固定／區間測速照相密集，請依標誌行駛。',
        '白地に赤枠の数字（km/h）。都市部や高速道路には速度取締機（オービス）が多く設置されています。',
        'Límite máximo en km/h. Hay abundantes radares de velocidad en ciudad y autopista.',
        '최고 속도(km/h) 표지입니다. 도심 및 고속도로 단속 카메라가 많으므로 규정을 준수하세요.'
      ),
      keywords: {
        en: ['speed limit', 'camera', 'km/h'],
        zh: ['速限', '測速', '最高速限'],
        ja: ['最高速度', '制限速度'],
        es: ['velocidad máxima', 'radar'],
        ko: ['제한속도', '과속카메라'],
      },
    },
    {
      id: 'tw-one-way',
      signCode: 'tw-one-way',
      category: 'instruction',
      localText: '單行道',
      title: L('One-way street', '單行道', '一方通行', 'Sentido único', '일방통행'),
      description: L(
        'Blue square/rectangle with white arrow indicating mandatory one-way traffic flow.',
        '藍底白箭頭標誌，車輛僅能依箭頭指示方向單向行駛。',
        '青地に白矢印。矢印の方向へのみ進行できる一方通行です。',
        'Flecha blanca sobre fondo azul que indica sentido único obligatorio.',
        '화살표 방향으로만 진입 가능한 일방통행 표지판입니다.'
      ),
      keywords: {
        en: ['one way', 'arrow'],
        zh: ['單行道'],
        ja: ['一方通行'],
        es: ['sentido único'],
        ko: ['일방통행'],
      },
    },
    {
      id: 'tw-pedestrian',
      signCode: 'tw-pedestrian',
      category: 'warning',
      localText: '當心行人',
      title: L('Pedestrian crossing ahead', '當心行人', '歩行者注意', 'Precaución peatones', '보행자 주의'),
      description: L(
        'Red-bordered white triangle warning of a pedestrian crossing ahead. Slow down and prepare to stop.',
        '白底紅框三角形警告標誌，提醒前方有行人穿越道，請減速並禮讓行人。',
        '白地に赤枠の三角形。前方に横断歩道があるため減速して歩行者に注意してください。',
        'Triángulo blanco con borde rojo que advierte de paso de peatones próximo.',
        '전방 횡단보도 및 보행자 횡단 주의 표지판입니다.'
      ),
      keywords: {
        en: ['pedestrian', 'crosswalk', 'warning'],
        zh: ['當心行人', '斑馬線'],
        ja: ['歩行者注意'],
        es: ['peatones'],
        ko: ['보행자주의'],
      },
    },
    {
      id: 'tw-railroad',
      signCode: 'tw-railroad',
      category: 'warning',
      localText: '鐵路平交道',
      title: L('Railroad crossing', '注意鐵路平交道', '踏切注意', 'Paso a nivel', '철도 건널목'),
      description: L(
        'Red-bordered white triangle warning of railway tracks ahead. Never enter the crossing if traffic ahead blocks your exit.',
        '提醒前方有平交道；通過時務必「淨空」平交道區域，若對向塞車切勿停留在鐵軌範圍內。',
        '前方に踏切があります。警報が鳴り始めたら絶対に進入せず、踏切内で停車しないでください。',
        'Advierte de un paso a nivel. Nunca te detengas sobre las vías.',
        '전방 철도 건널목 표지입니다. 앞차가 막혀 있다면 절대 건널목 안에 진입하지 마세요.'
      ),
      keywords: {
        en: ['railroad', 'train'],
        zh: ['鐵路平交道', '火車'],
        ja: ['踏切'],
        es: ['paso a nivel'],
        ko: ['철도건널목'],
      },
    },
    {
      id: 'tw-slippery',
      signCode: 'tw-slippery',
      category: 'warning',
      localText: '路面濕滑',
      title: L('Slippery road', '注意路面濕滑', 'スリップ注意', 'Calzada resbaladiza', '노면 미끄럼 주의'),
      description: L(
        'Red-bordered white triangle indicating slippery pavement, common on mountain roads such as Alishan or Taroko.',
        '白底紅框三角形，提醒山區（如阿里山、太魯閣、清境）或雨天路面容易打滑，請提前減速。',
        '雨天時や山岳道路でスリップしやすい区間を示します。減速して走行してください。',
        'Advierte de pavimento deslizante, habitual en carreteras de montaña y con lluvia.',
        '비 또는 산간 도로에서 미끄러지기 쉬운 구간임을 알립니다.'
      ),
      keywords: {
        en: ['slippery', 'mountain', 'rain'],
        zh: ['路面濕滑', '山路'],
        ja: ['スリップ注意'],
        es: ['resbaladizo'],
        ko: ['미끄럼주의'],
      },
    },
  ],
};
