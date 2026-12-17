import type { RouteLanguage } from '@/i18n/locales';
import { L, pick } from './drivingMarketsCore';
import type { GuideLocaleText } from './types';

export type RefuelingDiagramId =
  | 'park-engine-off'
  | 'self-payment'
  | 'fuel-match'
  | 'fill-and-receipt'
  | 'full-service-pull-in'
  | 'full-service-order'
  | 'full-tank'
  | 'wrong-fuel';

export interface FuelDiagramLabels {
  flapTitle: string;
  matchLabel: string;
  regularLabel: string;
  highOctaneLabel: string;
  dieselLabel: string;
  nozzleCaution: string;
  stopStep: string;
  noStartStep: string;
  callStep: string;
  engineOff: string;
  fuelSideHint: string;
  cashLabel: string;
  cardLabel: string;
  fullPresetLabel: string;
  payStepHint: string;
  autoStopLabel: string;
  noTopUpLabel: string;
  receiptLabel: string;
  pullInHint: string;
  sayPhraseLabel: string;
  fullLabel: string;
  keepReceiptLabel: string;
}

export interface RefuelingStepItem {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  bullets: string[];
  note?: string;
  diagram: RefuelingDiagramId;
  photoSrc?: string;
  diagramAlt: string;
  phraseCards?: Array<{ jp: string; romaji: string; meaning: string; tone: 'regular' | 'high' | 'diesel' }>;
}

export interface FuelTypeLegendItem {
  id: 'regular' | 'high-octane' | 'diesel';
  jpLabel: string;
  name: string;
  nozzleColor: string;
  note: string;
}

export interface RefuelingGuideData {
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  breadcrumbHelp: string;
  disclaimerNote: string;
  legendTitle: string;
  legendIntro: string;
  fuelTypes: FuelTypeLegendItem[];
  tabs: {
    selfService: string;
    fullService: string;
  };
  selfServiceIntro: string;
  selfServiceSteps: RefuelingStepItem[];
  fullServiceIntro: string;
  fullServiceSteps: RefuelingStepItem[];
  wrongFuelTitle: string;
  wrongFuelBody: string;
  wrongFuelSteps: string[];
  wrongFuelPhotoSrc: string;
  wrongFuelAlt: string;
  faqLinkLabel: string;
  drivingGuideLinkLabel: string;
}

export function getFuelDiagramLabels(lang: RouteLanguage): FuelDiagramLabels {
  return {
    flapTitle: pick(L('Fuel flap', '油箱蓋內貼紙', '給油口ラベル', 'Tapa depósito', '주유구 라벨'), lang),
    matchLabel: pick(L('MATCH', '核對一致', '一致を確認', 'COINCIDIR', '일치 확인'), lang),
    regularLabel: pick(L('Regular', '一般汽油', 'レギュラー', 'Normal', '일반 휘발유'), lang),
    highOctaneLabel: pick(L('High-octane', '高級汽油', 'ハイオク', '98 octanos', '고급 휘발유'), lang),
    dieselLabel: pick(L('Diesel', '柴油', '軽油', 'Diésel', '경유'), lang),
    nozzleCaution: pick(
      L('Always match the Japanese text — colours can vary', '顏色僅作輔助，請務必核對日文字樣', '色は目安です。必ず文字を確認', 'Comprueba siempre el texto japonés', '색은 참고용, 일본어 표기 필수 확인'),
      lang
    ),
    stopStep: pick(L('1. Stop & remove', '1. 立即停手拔槍', '1. 給油を止める', '1. Para y saca', '1. 즉시 중단'), lang),
    noStartStep: pick(L('2. Do NOT start', '2. 嚴禁啟動引擎', '2. エンジン始動禁止', '2. NO arranques', '2. 시동 절대 금지'), lang),
    callStep: pick(L('3. Call for help', '3. 聯絡門市/救援', '3. 店舗・救援へ電話', '3. Llama a ayuda', '3. 지점·긴급출동'), lang),
    engineOff: pick(L('ENGINE OFF', '熄火', 'エンジン停止', 'MOTOR APAGADO', '시동 끄기'), lang),
    fuelSideHint: pick(L('Check gauge arrow', '看油表箭頭找加油側', '給油口側を確認', 'Mira la flecha', '주유구 방향 화살표'), lang),
    cashLabel: pick(L('Cash', '現金', '現金', 'Efectivo', '현금'), lang),
    cardLabel: pick(L('Card', '信用卡', 'カード', 'Tarjeta', '카드'), lang),
    fullPresetLabel: pick(L('Full', '加滿', '満タン', 'Lleno', '가득'), lang),
    payStepHint: pick(L('Touchscreen payment & quantity', '選擇付款方式與油量', '支払い方法・数量を選択', 'Pago y cantidad', '결제 수단 및 주유량 선택'), lang),
    autoStopLabel: pick(L('AUTO-STOP', '跳停即止', '自動停止', 'PARADA AUTO', '자동 정지'), lang),
    noTopUpLabel: pick(L('Do not top up', '跳停勿再補加', '継ぎ足し禁止', 'No añadir más', '추가 주유 금지'), lang),
    receiptLabel: pick(L('Receipt', '收據 / 找零', '領収書・お釣り', 'Recibo', '영수증 / 잔돈'), lang),
    pullInHint: pick(L('Follow staff & engine off', '依指引停車並熄火', '誘導に従い停止', 'Sigue al personal', '직원 안내 후 정차'), lang),
    sayPhraseLabel: pick(L('Show or say', '直接說或指這句', 'このまま伝える', 'Muestra o di', '말하거나 보여주기'), lang),
    fullLabel: pick(L('FULL', '加滿 (F)', '満タン (F)', 'LLENO (F)', '가득 (F)'), lang),
    keepReceiptLabel: pick(L('Keep receipt', '保留收據備查', '領収書を保管', 'Guarda recibo', '영수증 보관'), lang),
  };
}

export function getRefuelingGuide(lang: RouteLanguage): RefuelingGuideData {
  const p = (t: GuideLocaleText) => pick(t, lang);

  return {
    title: p(L(
      'How to refuel in Japan',
      '日本加油站圖解指南',
      '日本での給油方法ガイド',
      'Cómo repostar en Japón',
      '일본 주유소 이용 가이드'
    )),
    metaTitle: p(L(
      'How to Refuel a Rental Car in Japan (Self-Service & Full-Service)',
      '日本租車加油圖解：自助加油、油槍顏色與滿油還車指南',
      '日本レンタカー給油ガイド（セルフ・フルサービス・油種確認）',
      'Cómo repostar en Japón: guía visual de autoservicio y servicio completo',
      '일본 렌터카 주유 가이드 (셀프·풀서비스 및 유종 구분)'
    )),
    metaDescription: p(L(
      'Step-by-step illustrated guide to Japanese gas stations: matching Regular, High-Octane and Diesel nozzles, self-service kiosk payments, full-service phrases and full-tank return.',
      '看圖學會日本加油：紅黃綠油槍與日文對照、自助機台付款、人工加油常用日語、跳停取收據及加錯油應變步驟。',
      '日本のガソリンスタンドでの給油手順を図解。レギュラー・ハイオク・軽油の色分け、セルフ端末の操作、フルサービスでの注文、誤給油時の対応までご案内します。',
      'Guía ilustrada paso a paso para repostar en Japón: colores de boquereles, pago en autoservicio, frases en servicio atendido y devolución con depósito lleno.',
      '일본 주유소 단계별 그림 안내: 레귤러·하이옥·경유 주유건 구분, 셀프 단말기 결제, 직원 주유 회화 및 오주유 대처법.'
    )),
    intro: p(L(
      'Japanese petrol stations operate as either self-service or full-service. Match the fuel label inside your fuel flap before picking up a nozzle, and keep your final receipt before returning the car.',
      '日本加油站分為「自助式」與「全程服務式」兩種。拿油槍前請務必先核對油箱蓋內的日文標示；還車前加滿油後，記得保留最後一張加油收據。',
      '日本のガソリンスタンドには「セルフ」と「フルサービス」があります。給油口内側のラベルで油種を必ず確認し、返却前の給油後は領収書を保管してください。',
      'Las gasolineras japonesas funcionan en modo autoservicio o atendido. Comprueba la etiqueta de la tapa del depósito antes de elegir manguera y guarda el último recibo para la devolución.',
      '일본 주유소는 셀프와 풀서비스 두 가지로 운영됩니다. 주유건을 들기 전에 주유구 덮개 안쪽 라벨을 반드시 확인하고, 반납 전 주유 후 영수증을 보관하세요.'
    )),
    breadcrumbHelp: p(L('Help Center', '幫助中心', 'ヘルプセンター', 'Centro de ayuda', '고객센터')),
    disclaimerNote: p(L(
      'Screen layout and nozzle colours may vary slightly by station chain. Always follow the on-site machine prompts and your rental agreement.',
      '實際機台畫面與油槍配色可能因油站品牌略有差異，請以現場機台指示及租賃協議所列燃油為準。',
      '端末画面やノズルの色は店舗により異なる場合があります。現地の案内表示および貸渡契約書に記載された油種に従ってください。',
      'Las pantallas y los colores pueden variar según la estación. Sigue siempre las indicaciones del surtidor y de tu contrato.',
      '실제 단말기 화면과 주유건 색상은 주유소 브랜드마다 다를 수 있으므로 현장 안내와 대여 계약서의 유종을 기준으로 확인하세요.'
    )),
    legendTitle: p(L(
      'First: know the 3 fuel types & nozzle colours',
      '第一步先看懂：日本 3 種油品與油槍顏色',
      'まず確認：日本の3つの油種とノズル色',
      'Primero: los 3 tipos de combustible y colores',
      '먼저 확인하기: 일본 3가지 유종과 주유건 색상'
    )),
    legendIntro: p(L(
      'Nozzle colours are a helpful reminder, but always confirm the Japanese name on both the fuel flap sticker and the pump.',
      '油槍顏色只是第一眼提示；取槍前一定要把「油箱蓋貼紙」與「油槍／螢幕字樣」對起來。',
      'ノズルの色は目安です。給油口のステッカーと給油機・画面の文字が一致していることを必ず確認してください。',
      'El color es una ayuda visual; confirma siempre que el texto japonés de la tapa coincida con el del surtidor.',
      '주유건 색상은 참고용이므로 주유구 스티커와 주유기·화면의 일본어 글자가 일치하는지 꼭 확인하세요.'
    )),
    fuelTypes: [
      {
        id: 'regular',
        jpLabel: 'レギュラー',
        name: p(L('Regular unleaded', '一般無鉛汽油', 'レギュラー（無鉛ガソリン）', 'Gasolina normal', '일반 무연 휘발유')),
        nozzleColor: 'red',
        note: p(L('Most compact & standard rental cars', '多數小型車與一般乘用車使用', '多くのコンパクト・標準車', 'Mayoría de coches estándar', '대부분의 소형·일반 렌터카')),
      },
      {
        id: 'high-octane',
        jpLabel: 'ハイオク',
        name: p(L('High-octane / Premium', '高級汽油', 'ハイオク', 'Gasolina 98 / Premium', '고급 휘발유')),
        nozzleColor: 'yellow',
        note: p(L('Required for some performance or imported models', '部分進口車或特定高性能車款使用', '一部の輸入車・スポーツ車等', 'Algunos modelos de gama alta', '일부 수입차 및 고성능 차량')),
      },
      {
        id: 'diesel',
        jpLabel: '軽油',
        name: p(L('Diesel', '柴油', '軽油（ディーゼル）', 'Diésel', '경유 (디젤)')),
        nozzleColor: 'green',
        note: p(L('Only for diesel vehicles — never mix with petrol', '僅限柴油車；誤加進汽油車會導致引擎故障', 'ディーゼル車専用（ガソリン車に厳禁）', 'Solo vehículos diésel', '디젤 차량 전용 (휘발유 혼유 엄금)')),
      },
    ],
    tabs: {
      selfService: p(L('Self-service (セルフ)', '自助式加油 (セルフ)', 'セルフ給油', 'Autoservicio (セルフ)', '셀프 주유 (セルフ)')),
      fullService: p(L('Full-service (Attendant)', '全程服務式（專人加油）', 'フルサービス（スタッフ給油）', 'Servicio atendido', '풀서비스 (직원 주유)')),
    },
    selfServiceIntro: p(L(
      'Look for stations marked セルフ (Self). Follow these 4 steps from pulling in to picking up your receipt.',
      '看到油站招牌寫著「セルフ」即為自助加油站。依序完成以下 4 步即可：',
      '「セルフ」表示の店舗ではお客様ご自身で給油します。次の4ステップで進めてください。',
      'Busca carteles con セルフ. Sigue estos 4 pasos desde que aparcas hasta recoger el recibo.',
      '간판에 「セルフ」가 적힌 곳은 셀프 주유소입니다. 아래 4단계 순서로 진행하세요.'
    )),
    selfServiceSteps: [
      {
        id: 'self-step-1',
        stepNumber: '01',
        title: p(L(
          'Align the fuel flap side and turn off the engine',
          '對準油箱蓋那一側停好，並完全熄火',
          '給油口側を給油機に寄せ、エンジンを停止する',
          'Coloca el coche por el lado del depósito y apaga el motor',
          '주유구 쪽을 주유기에 맞춰 정차하고 시동 끄기'
        )),
        summary: p(L(
          'Check the small triangle next to the fuel pump icon on your dashboard — it points to the side of your fuel flap. Pull up neatly, shift to P, pull the handbrake and switch off the engine.',
          '不確定油箱蓋在左還是右時，看儀表板油表旁的小三角形箭頭即可。將車靠向加油機停妥，排入 P 檔拉緊手煞車並關閉引擎。',
          '給油口の左右はメーター内の燃料計アイコン横の三角形で確認できます。給油機に横付けし、Pレンジ・パーキングブレーキの上でエンジンを切ります。',
          'La flecha junto al icono del surtidor en el cuadro indica en qué lado está la tapa. Aparca junto al surtidor, pon P, freno de mano y apaga el motor.',
          '주유구 위치가 헷갈릴 때는 계기판 주유기 아이콘 옆의 작은 화살표를 보세요. 주유기 옆에 정차한 뒤 P단, 주차 브레이크를 걸고 시동을 끕니다.'
        )),
        bullets: [
          p(L('Open the fuel flap lever inside the cabin before stepping out (usually near the driver’s floor or lower dash).', '下車前先在駕駛座旁拉開油箱蓋開關（常見於右座腳邊或方向盤下方）。', '車から降りる前に車内の給油口オープナーを引いておきます。', 'Abre la palanca interior de la tapa antes de salir del coche.', '차에서 내리기 전에 운전석 쪽 주유구 열림 레버를 먼저 당겨두세요.')),
          p(L('No smoking or open flames near the pump island.', '油島區域嚴禁吸煙或使用打火機。', '給油エリアでは火気・喫煙厳禁です。', 'Prohibido fumar o usar llamas cerca del surtidor.', '주유 구역 내에서는 흡연 및 화기 사용이 금지됩니다.')),
        ],
        diagram: 'park-engine-off',
        photoSrc: '/images/help/refueling/01-park-engine-off.jpg',
        diagramAlt: p(L(
          'Silver compact rental car parked neatly inside the white bay lines beside a Japanese self-service petrol pump island',
          '銀色小客車停妥於日本自助加油機旁白色停車格線內，準備加油',
          '日本のセルフ給油機の白線枠内に正しく停車した銀色のコンパクトカー',
          'Coche compacto plateado aparcado dentro de las líneas blancas junto al surtidor japonés',
          '일본 셀프 주유기 옆 흰색 주차선 안에 반듯하게 정차한 은색 소형차'
        )),
      },
      {
        id: 'self-step-2',
        stepNumber: '02',
        title: p(L(
          'Select payment method and quantity on the screen',
          '在觸控螢幕選擇付款方式與加油量',
          'タッチパネルで支払い方法と給油量を選ぶ',
          'Elige el método de pago y la cantidad en la pantalla',
          '터치스크린에서 결제 수단과 주유량 선택하기'
        )),
        summary: p(L(
          'Tap Credit Card (クレジットカード) or Cash (現金), then insert your card or banknotes. Most screens also offer a language toggle and a Full (満タン) preset.',
          '先點選信用卡或現金付款，再依指示插卡或投入紙鈔；多數機台左上或右上可切換語言。要加滿歸還時，油量選「満タン」（加滿）最省事。',
          '画面でクレジットカードまたは現金を選び、カードまたは紙幣を投入します。返却前の給油は「満タン」を選択すると便利です。',
          'Toca Tarjeta o Efectivo e introduce la tarjeta o billetes. Muchas máquinas permiten cambiar de idioma; para devolver lleno, elige «満タン» (Lleno).',
          '화면에서 신용카드 또는 현금을 선택한 뒤 카드나 지폐를 넣으세요. 반납 전 주유라면 주유량에서 「満タン」(가득)을 선택하면 됩니다.'
        )),
        bullets: [
          p(L('Cash: insert bills for roughly the amount you need — leftover change is refunded automatically at the end.', '現金付款：投入預計金額的紙鈔，加滿後剩餘零錢會自動退還（部分老站須拿找零券到旁邊精算機領取）。', '現金の場合：多めに入れても、給油後にお釣りが出ます（精算機で受け取る店舗もあります）。', 'Efectivo: introduce billetes; el cambio sobrante se devuelve al terminar.', '현금 결제: 예상 금액만큼 지폐를 넣으면 주유 후 거스름돈이 자동 반환됩니다(별도 정산기 수령 매장 포함).')),
          p(L('Some rural stations accept cash only or ask you to pay at the counter inside by quoting your pump number.', '部分鄉郊油站只收現金，或須記下加油機編號到屋內櫃檯結帳。', '一部の店舗では現金のみ、または給油後に店内レジで機番を伝えて精算します。', 'Algunas estaciones rurales solo aceptan efectivo o pago en caja indicando el número de surtidor.', '일부 지방 주유소는 현금만 가능하거나 주유 후 매장 카운터에서 주유기 번호로 결제해야 합니다.')),
        ],
        diagram: 'self-payment',
        photoSrc: '/images/help/refueling/02-self-payment.jpg',
        diagramAlt: p(L(
          'Hand inserting a credit card into the illuminated slot of a Japanese self-service payment kiosk beside a cash bill slot',
          '手持信用卡插入日本自助加油機綠色指示燈插卡口，一旁為紙鈔投入口與圖示觸控螢幕',
          '日本のセルフ給油機の光るカード挿入口へカードを差し込む手元と紙幣挿入口',
          'Mano introduciendo una tarjeta en la ranura iluminada del terminal japonés junto a la ranura de billetes',
          '일본 셀프 주유기 결제 단말기의 불이 들어온 카드 투입구에 카드를 넣는 손과 지폐 투입구'
        )),
      },
      {
        id: 'self-step-3',
        stepNumber: '03',
        title: p(L(
          'Verify the fuel type on the flap, tap it on screen and lift the matching nozzle',
          '核對油箱蓋貼紙與日文字樣，再取對應油槍',
          '給油口の文字と画面・ノズルを一致させて取る',
          'Comprueba la etiqueta de la tapa y elige la manguera correcta',
          '주유구 라벨과 일본어 표기 확인 후 맞는 주유건 들기'
        )),
        summary: p(L(
          'Before squeezing the trigger, confirm the Japanese label inside your fuel flap matches both your touchscreen selection and the nozzle label: レギュラー (Red), ハイオク (Yellow) or 軽油 (Green).',
          '取槍前請做三方核對：油箱蓋內側貼紙 ＝ 螢幕選的油品 ＝ 油槍座上的日文字樣。切勿僅憑顏色或他車經驗猜測，汽油車誤加「軽油」（柴油）會立即造成故障。',
          'ノズルを取る前に「給油口ラベル・画面の選択・ノズル表示」の3つが同じ油種（レギュラー／ハイオク／軽油）であることを必ず確認してください。',
          'Antes de pulsar el gatillo, confirma que coinciden la tapa del coche, la pantalla y la manguera: レギュラー (rojo), ハイオク (amarillo) o 軽油 (verde).',
          '주유건을 잡기 전 주유구 안쪽 라벨, 화면 선택, 주유건 표기 3가지가 모두 일치하는지 확인하세요. 휘발유 차량에 경유(軽油)를 넣으면 즉시 고장이 납니다.'
        )),
        bullets: [
          p(L('Touch the metal anti-static pad on the pump (静電気除去シート) before unscrewing the fuel cap.', '轉開油箱蓋前，先輕觸加油機上的「靜電消除貼片」（手掌圖示）。', 'キャップを開ける前に給油機の「静電気除去シート」に必ず触れてください。', 'Toca la almohadilla antiestática del surtidor antes de abrir el tapón.', '주유구 캡을 열기 전에 주유기의 정전기 방지 패드를 먼저 터치하세요.')),
        ],
        diagram: 'fuel-match',
        photoSrc: '/images/help/refueling/03-fuel-nozzles.jpg',
        diagramAlt: p(L(
          'Close-up of Japanese petrol pump nozzles: yellow ハイオク (High-octane), red レギュラー (Regular) and green 軽油 (Diesel)',
          '日本加油機三色油槍特寫：黃色「ハイオク」（高級汽油）、紅色「レギュラー」（一般汽油）、綠色「軽油」（柴油）',
          '日本の給油ノズル実写：黄色「ハイオク」、赤色「レギュラー」、緑色「軽油」',
          'Primer plano de mangueras japonesas: amarillo ハイオク, rojo レギュラー y verde 軽油',
          '일본 주유기 노즐 실물 사진: 노랑 ハイオク, 빨강 レギュラー, 초록 軽油'
        )),
      },
      {
        id: 'self-step-4',
        stepNumber: '04',
        title: p(L(
          'Insert fully until auto-stop clicks, cap tight, and take your receipt',
          '插到底加到自動跳停，鎖緊蓋子並拿走收據',
          '奥まで差し込んで自動停止まで給油し、領収書を取る',
          'Inserta hasta que salte la parada automática y recoge el recibo',
          '끝까지 넣어 자동 정지까지 주유한 뒤 캡을 잠그고 영수증 챙기기'
        )),
        summary: p(L(
          'Push the nozzle all the way into the filler neck and pull the trigger. When the tank is full, the nozzle clicks and stops automatically — do not squeeze more fuel after it stops. Return the nozzle, close the cap until it clicks, and take your receipt and any change.',
          '將油槍插進加油孔底部再扣下板機。油滿或達到預定金額時會「喀」一聲自動跳停，**跳停後請勿再硬補**以免溢出。掛回油槍、轉緊油箱內蓋聽到喀噠聲、關上外蓋，最後取出收據（領収書）與找零。',
          'ノズルを奥まで差し込んでレバーを引きます。満タンになると自動でカチッと止まりますので、**継ぎ足し給油はしないでください**。ノズルを戻し、キャップとフタを閉め、領収書とお釣りを受け取ります。',
          'Introduce bien el boquerel y aprieta el gatillo. Se detendrá automáticamente al llenarse: no sigas añadiendo combustible. Cuelga la manguera, cierra el tapón y recoge el recibo y el cambio.',
          '주유건을 깊숙이 넣고 레버를 당기세요. 가득 차면 딸깍 소리와 함께 자동 정지되므로 **추가로 더 넣지 마세요**. 주유건을 제자리에 걸고 캡을 딸깍 소리가 날 때까지 잠근 뒤 영수증과 거스름돈을 챙기세요.'
        )),
        bullets: [
          p(L('Keep the receipt and snap a photo of the full fuel gauge for smooth drop-off inspection.', '留好這張收據，並可順手拍下油表滿格照片，還車核對最省時。', '返却時の確認のため、領収書と満タンの燃料計を保管・撮影しておくと安心です。', 'Guarda el recibo y haz una foto al indicador lleno para agilizar la devolución.', '원활한 반납 확인을 위해 영수증을 보관하고 가득 찬 연료 게이지 사진을 찍어두세요.')),
        ],
        diagram: 'fill-and-receipt',
        photoSrc: '/images/help/refueling/04-insert-nozzle.jpg',
        diagramAlt: p(L(
          'Hand holding a red petrol nozzle inserted firmly into the open fuel filler neck of a silver car',
          '手握紅色油槍穩固插入銀色車輛加油孔內進行加油的特寫',
          '銀色の車の給油口奥まで赤い給油ノズルを差し込んで給油する様子',
          'Mano sujetando el boquerel rojo insertado en la boca del depósito de un coche plateado',
          '은색 차량 주유구에 빨간색 주유건을 깊숙이 넣고 주유하는 모습'
        )),
      },
    ],
    fullServiceIntro: p(L(
      'At full-service stations, an attendant fills the tank, often cleans the windscreen and handles payment from your window. Stay seated unless asked to pop the fuel flap.',
      '全程服務式油站由工作人員為你加油、抹拭擋風玻璃並於車窗旁結帳；通常不必下車，依指示打開油箱蓋即可。',
      'フルサービス店ではスタッフが給油から精算（場合により窓拭きも）まで行います。車内で給油口を開けてお待ちください。',
      'En estaciones atendidas el personal reposta por ti y cobra desde la ventanilla. Quédate en el coche y abre la tapa desde dentro.',
      '풀서비스 주유소에서는 직원이 주유부터 결제까지 대신 진행합니다. 차 안에서 주유구 덮개만 열어두고 기다리세요.'
    )),
    fullServiceSteps: [
      {
        id: 'full-step-1',
        stepNumber: '01',
        title: p(L(
          'Follow staff guidance into the bay and switch off the engine',
          '依人員手勢停進車道，熄火並打開油箱蓋',
          'スタッフの誘導で停車し、エンジン停止・給油口を開く',
          'Sigue las indicaciones del personal y apaga el motor',
          '직원 안내에 따라 정차 후 시동을 끄고 주유구 열기'
        )),
        summary: p(L(
          'Attendants will wave you to an open pump. Shift to P, turn off the engine, pull the interior fuel-flap release and lower the driver’s window.',
          '進站後會有工作人員引導停車位置。停好後排入 P 檔熄火，拉開油箱蓋開關，再搖下車窗。',
          'スタッフの誘導に従って停車し、エンジンを停止して車内の給油口オープナーを引いたうえで運転席の窓を開けます。',
          'El personal te indicará el surtidor. Pon P, apaga el motor, abre la tapa del depósito y baja la ventanilla.',
          '직원의 수신호에 맞춰 정차한 뒤 P단으로 두고 시동을 끄고, 주유구 레버를 당긴 다음 운전석 창문을 내리세요.'
        )),
        bullets: [],
        diagram: 'full-service-pull-in',
        photoSrc: '/images/help/refueling/07-full-service-attendant.jpg',
        diagramAlt: p(L(
          'Uniformed Japanese petrol station attendant smiling and guiding a silver compact rental car into the pump bay',
          '身穿深藍灰色制服的日本加油站人員微笑引導銀色兩廂租車停進加油車道',
          '紺とグレーの制服を着た給油所スタッフが笑顔で銀色の車を誘導する様子',
          'Empleado japonés uniformado guiando con una sonrisa el coche compacto plateado al surtidor',
          '남색·회색 유니폼을 입은 일본 주유소 직원이 미소 지으며 은색 렌터카를 안내하는 모습'
        )),
      },
      {
        id: 'full-step-2',
        stepNumber: '02',
        title: p(L(
          'Tell the attendant your fuel type and “Full tank” (満タン)',
          '向店員說明油品並說「加滿」（満タン）',
          '油種と「満タン」を伝える',
          'Indica al empleado el combustible y «lleno» (満タン)',
          '직원에게 유종과 “가득(만땅)” 말하기'
        )),
        summary: p(L(
          'Say the Japanese fuel name plus “Mantan” (満タン, full tank), or simply point to the phrase below or your rental agreement / key tag.',
          '直接講「油品名＋満タン（Mantan）」，或直接把手機螢幕這張卡片／鑰匙牌指給店員看即可，不用擔心語言不通。',
          '下記のフレーズ、または車検証・キータグの表記をそのまま見せて伝えます。',
          'Di el nombre del combustible seguido de «Mantan» (満タン) o señala la tarjeta inferior o la etiqueta de la llave.',
          '아래 일본어 문구 또는 차량 키 태그·계약서 표시를 손가락으로 가리켜 보여주면 언어 걱정 없이 정확하게 전달됩니다.'
        )),
        bullets: [],
        diagram: 'full-service-order',
        photoSrc: '/images/help/refueling/08-full-service-window.jpg',
        diagramAlt: p(L(
          'Right-hand-drive driver seated with the window rolled down speaking with a uniformed Japanese station attendant',
          '右舵駕駛人搖下車窗，與車窗外身穿制服的日本加油站人員溝通油品與加油量',
          '右ハンドル車の運転席窓を開け、制服を着た給油所スタッフに油種を伝える様子',
          'Conductor con volante a la derecha y ventanilla bajada hablando con el empleado de la estación',
          '우핸들 차량 운전석 창문을 내리고 유니폼을 입은 주유소 직원과 대화하는 모습'
        )),
        phraseCards: [
          {
            jp: 'レギュラー・満タン',
            romaji: 'Regyurā · Mantan',
            meaning: p(L('Regular, full tank', '一般汽油，加滿', 'レギュラー満タン', 'Normal, lleno', '일반 휘발유, 가득')),
            tone: 'regular',
          },
          {
            jp: 'ハイオク・満タン',
            romaji: 'Haioku · Mantan',
            meaning: p(L('High-octane, full tank', '高級汽油，加滿', 'ハイオク満タン', '98 octanos, lleno', '고급 휘발유, 가득')),
            tone: 'high',
          },
          {
            jp: '軽油・満タン',
            romaji: 'Keiyu · Mantan',
            meaning: p(L('Diesel, full tank', '柴油，加滿', '軽油満タン', 'Diésel, lleno', '경유, 가득')),
            tone: 'diesel',
          },
        ],
      },
      {
        id: 'full-step-3',
        stepNumber: '03',
        title: p(L(
          'Pay at the window, verify the gauge reaches Full and keep the receipt',
          '車窗旁付款，確認油表滿格並留存收據',
          '車内で精算し、燃料計のFと領収書を確認する',
          'Paga desde la ventanilla, comprueba la aguja en F y guarda el recibo',
          '차 안에서 결제하고 연료 게이지 F와 영수증 확인하기'
        )),
        summary: p(L(
          'Pay by credit card or cash without leaving your seat. Check that the fuel gauge needle reaches F before pulling away, and keep the receipt for your branch return.',
          '在車上刷卡或付現結帳即可。開走前瞄一眼儀表板確認油表針指在 F（滿格），並把收據收好備查。',
          'クレジットカードまたは現金で精算します。発進前に燃料計がFまで上がっているか確認し、領収書を保管してください。',
          'Paga con tarjeta o efectivo sin bajar. Comprueba que la aguja llega a F antes de salir y guarda el recibo para la entrega.',
          '좌석에서 카드나 현금으로 결제하세요. 출발 전 계기판 바늘이 F까지 올라갔는지 확인하고 반납 시 제시할 영수증을 보관하세요.'
        )),
        bullets: [],
        diagram: 'full-tank',
        photoSrc: '/images/help/refueling/05-full-tank-receipt.jpg',
        diagramAlt: p(L(
          'Car dashboard fuel gauge needle pointing to F (Full) with a hand holding a white paper fuel receipt',
          '車內儀表板油表指針指在 F 滿格位置，手邊拿著白色紙本加油收據',
          '車の燃料計の針がF（満タン）を指し、手元に白い紙の領収書を持っている様子',
          'Aguja del indicador de combustible apuntando a F (Lleno) junto a un recibo de papel',
          '차량 계기판 연료 게이지 바늘이 F(가득)를 가리키고 손에 흰색 종이 영수증을 든 모습'
        )),
      },
    ],
    wrongFuelTitle: p(L(
      'Put in the wrong fuel by mistake?',
      '如果不小心加錯油怎麼辦？',
      '誤って違う燃料を入れてしまったら？',
      '¿Te equivocaste de combustible?',
      '실수로 다른 연료를 넣었다면?'
    )),
    wrongFuelBody: p(L(
      'Stop immediately, hang up the nozzle, and DO NOT turn the key or start the engine — starting pumps wrong fuel through the engine and turns a quick tank drain into major damage. Call the pickup branch or roadside assistance from a safe spot beside the car.',
      '請立刻鬆手掛回油槍，千萬不要轉動鑰匙或啟動引擎（一發動就會把錯油抽進油路與引擎，造成嚴重損壞）。熄火狀態下離開車內至安全位置，立即致電取車門市或道路救援。',
      '直ちに給油を止めてノズルを戻し、絶対にエンジンをかけないでください（始動すると誤燃料がエンジン内部に回り重大な故障につながります）。安全な場所から店舗またはロードサービスへお電話ください。',
      'Para de inmediato, cuelga la manguera y NO gires la llave ni arranques el motor. Llama desde un lugar seguro a la oficina o a asistencia en carretera.',
      '즉시 주유를 멈추고 주유건을 걸어둔 뒤 절대 키를 돌리거나 시동을 걸지 마세요(시동을 걸면 엔진 내부로 혼유가 유입되어 큰 고장이 납니다). 안전한 곳에서 지점 또는 긴급출동에 연락하세요.'
    )),
    wrongFuelSteps: [
      p(L('Stop fuelling at once and return the nozzle to the pump.', '立即鬆手停止加油，並將油槍掛回加油機。', '直ちに給油を止め、ノズルを給油機に戻す。', 'Detén el repostaje de inmediato y cuelga la manguera.', '즉시 주유를 중단하고 주유건을 주유기에 걸어두세요.')),
      p(L('Keep the car key out — do NOT turn on ignition or move the vehicle.', '拔出或拿好車鑰匙，嚴禁通電、發動引擎或移動車輛。', 'キーを抜いたまま、絶対に電源オン・エンジン始動・移動をしない。', 'Mantén la llave fuera: NO pongas el contacto ni muevas el coche.', '차 키를 뺀 상태를 유지하고 절대 시동을 걸거나 차를 움직이지 마세요.')),
      p(L('Step outside safely and call the branch or roadside assistance.', '退到車外安全位置，立即致電取車門市或道路救援。', '車外の安全な場所から店舗またはロードサービスへ電話する。', 'Sal a un lugar seguro y llama a la oficina o a asistencia en carretera.', '차 밖 안전한 곳으로 나와 지점이나 긴급출동에 전화하세요.')),
    ],
    wrongFuelPhotoSrc: '/images/help/refueling/06-wrong-fuel-call.jpg',
    wrongFuelAlt: p(L(
      'Driver standing safely beside the parked rental car with the unplugged key in one hand, calling for assistance',
      '租車熄火停妥於油島旁，駕駛人手持拔下的車鑰匙站在安全處打電話求助',
      '給油機横にエンジンを止めて停車し、車のキーを手に安全な場所で電話連絡する運転者',
      'Conductor junto al coche apagado con la llave en la mano llamando a asistencia',
      '주유기 옆에 시동을 끄고 정차한 채 차 키를 손에 쥐고 안전한 곳에서 전화로 도움을 요청하는 운전자'
    )),
    faqLinkLabel: p(L(
      'View fuel, mileage & toll FAQs',
      '查看燃油、里程與過路費常見問題',
      '燃料・走行距離・通行料のFAQを見る',
      'Ver preguntas sobre combustible y peajes',
      '연료, 주행거리 및 통행료 FAQ 보기'
    )),
    drivingGuideLinkLabel: p(L(
      'Japan traffic signs & driving rules',
      '日本交通標誌與自駕規則',
      '日本の交通標識・運転ルール',
      'Señales y normas de tráfico en Japón',
      '일본 교통 표지판 및 운전 규칙'
    )),
  };
}
