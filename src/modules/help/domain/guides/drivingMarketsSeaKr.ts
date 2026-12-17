import { L, type LocalizedMarketDef } from './drivingMarketsCore';

export const THAILAND_MARKET_DEF: LocalizedMarketDef = {
  country: 'thailand',
  countryName: L('Thailand', '泰國', 'タイ', 'Tailandia', '태국'),
  title: L(
    'Thailand Driving Rules & Traffic Signs',
    '泰國自駕交規與交通標誌指南',
    'タイの交通ルールと道路標識ガイド',
    'Normas y señales de tráfico en Tailandia',
    '태국 운전 규칙 및 교통 표지판 안내'
  ),
  metaTitle: L(
    'Thailand Traffic Signs & Driving Rules | TrustGo',
    '泰國交通標誌與自駕交規（靠左行駛・M-Flow・หยุด 停牌）| TrustGo',
    'タイの道路標識と運転ルール（左側通行・M-Flow・หยุด）| TrustGo',
    'Señales de tráfico y normas de conducción en Tailandia | TrustGo',
    '태국 교통 표지판 및 운전 규칙 (좌측통행·M-Flow·정지 표지) | TrustGo'
  ),
  metaDescription: L(
    'Thailand self-drive essentials: left-hand traffic, M-Flow barrier-free tolls, motorcycle safety, and Thai/English traffic signs (หยุด Stop, ให้ทาง Yield, No U-turn).',
    '泰國自駕必備指南：靠左行駛重點、曼谷 M-Flow 無閘道收費、摩托車防禦駕駛，以及泰文原字「หยุด」「ให้ทาง」「禁止迴轉」標誌解析。',
    'タイでの運転に必要な左側通行、M-Flow高速料金、バイクへの配慮、タイ語表記の「หยุด」「ให้ทาง」など主要標識を解説します。',
    'Guía para conducir en Tailandia: sentido izquierdo, peajes M-Flow, motos y señales locales (หยุด Stop, ให้ทาง Ceda).',
    '태국 렌터카 필수 안내: 좌측 통행, 방콕 M-Flow 통행료, 오토바이 주의 및 태국어 원문 교통 표지판을 확인하세요.'
  ),
  intro: L(
    'Keep left, stay alert for motorcycles weaving on both sides, and check M-Flow highway lanes carefully around Bangkok.',
    '泰國採靠左行駛，道路常有摩托車穿梭；行經曼谷高速務必注意 M-Flow 無閘道車道與紅白路緣禁止停車標線。',
    'タイは左側通行です。バイクのすり抜けや、バンコク周辺のゲートレス高速「M-Flow」の車線選択に注意してください。',
    'Circula por la izquierda, presta atención a las motos por ambos lados y verifica los carriles de peaje M-Flow cerca de Bangkok.',
    '태국은 좌측 통행입니다. 오토바이 통행이 매우 많으므로 주의를 기울이고, 방콕 인근 M-Flow 무정차 차로 이용 시 정산 방법을 꼭 확인하세요.'
  ),
  summaryTag: L('Left-hand · M-Flow · หยุด', '靠左行駛 · M-Flow · หยุด', '左側通行・M-Flow', 'Izquierda · M-Flow', '좌측 통행 · M-Flow'),
  quickFacts: {
    drivingSide: L('Keep left (Right-hand drive)', '靠左行駛（右舵）', '左側通行（右ハンドル）', 'Por la izquierda (volante dcha.)', '좌측 통행 (우핸들)'),
    speedUnit: L(
      'Urban 60–80 · Motorway 90–120 km/h',
      '市區 60–80 · 高速 90–120 km/h',
      '市街地 60–80・高速 90–120 km/h',
      'Ciudad 60–80 · Autopista 90–120 km/h',
      '시내 60–80 · 고속도로 90–120 km/h'
    ),
    tollSystem: L('M-Flow / Easy Pass / Cash', 'M-Flow / Easy Pass / 現金', 'M-Flow / Easy Pass / 現金', 'M-Flow / Easy Pass / Efectivo', 'M-Flow / Easy Pass / 현금'),
    emergencyNumbers: L('Police 191 · Tourist Police 1155 · EMS 1669', '報警 191 · 旅遊警察 1155 · 急救 1669', '警察 191 · 観光警察 1155 · 救急 1669', 'Policía 191 · Turística 1155 · EMS 1669', '경찰 191 · 관광경찰 1155 · 응급 1669'),
  },
  coreRules: [
    {
      id: 'th-mflow',
      title: L('Check M-Flow toll lane compatibility before entering', '進入曼谷 M-Flow 無閘道車道前先向門市確認', 'M-Flow（ゲートレスETC）レーンの確認', 'Verifica la compatibilidad con el peaje M-Flow', 'M-Flow 무정차 차로 이용 전 차량 등록 확인'),
      summary: L(
        'M-Flow lanes have no barriers and bill the vehicle plate electronically. Driving through without pre-registration or timely settlement triggers 10x penalty fees.',
        '曼谷部分高速設有藍色 M-Flow 無閘道車道，若租賃車輛未綁定或未於期限內補繳，將產生 10 倍高額罰金；未確認時請走現金或 Easy Pass 車道。',
        'M-Flowレーンは車両登録がないまま通過して未払いになると高額な追徴金が発生します。受取時に店舗で対応状況を確認してください。',
        'Los carriles M-Flow cobran por matrícula sin barreras; si el vehículo no está registrado, usa los carriles de pago en efectivo.',
        'M-Flow 차로는 차단기 없이 번호판을 인식합니다. 차량 등록 여부를 지점에서 확인하지 않았다면 현금/일반 차로를 이용하세요.'
      ),
      severity: 'warning',
    },
    {
      id: 'th-kerb',
      title: L('Red-white vs. yellow-white kerb markings', '紅白相間路緣禁停、黃白路緣僅限臨停', '縁石の紅白・黄白ペイント', 'Marcas rojas/blancas y amarillas/blancas', '도로 경계석 적백색·황백색 표시'),
      summary: L(
        'Red-and-white kerbs strictly prohibit stopping or parking (wheel clamps are common). Yellow-and-white allows short passenger drop-offs only.',
        '泰國路邊「紅白相間」處全天候嚴禁停車（極易被鎖輪罰款）；「黃白相間」僅供短暫上下客，「黑白相間」通常可依規定停放。',
        '赤白の縁石は駐停車禁止（ロック罰金あり）、黄白は一時的な乗降のみ可能です。',
        'Los bordillos rojo/blanco prohíben parar o aparcar (se usan cepos); amarillo/blanco permite paradas breves.',
        '적백색 경계석은 주정차 전면 금지(바퀴 잠금 단속 빈번), 황백색은 짧은 승하차만 허용됩니다.'
      ),
      severity: 'warning',
    },
    {
      id: 'th-moto',
      title: L('Allow extra space for motorcycles & U-turns', '預留摩托車空間並留意大型 U-Turn 迴轉道', 'バイクへの配慮とUターン専用車線', 'Margen para motos y carriles de cambio de sentido', '오토바이 안전거리 및 유턴 전용 차로 주의'),
      summary: L(
        'Main Thai highways use dedicated right-lane U-turn bridges or median gaps instead of left/right traffic-light turns. Merge gradually and watch both mirrors.',
        '泰國多數幹道依賴右側專用迴轉道進行折返；變換車道與進入迴轉道前務必確認兩側摩托車動向。',
        '幹線道路では右車線からのUターンレーンが多用されます。車線変更時はバイクの巻き込みに十分注意してください。',
        'Muchas avenidas usan carriles derechos dedicados para cambios de sentido (U-turn). Vigila siempre las motos al cambiar de carril.',
        '태국 주요 도로는 우측 전용 유턴 차로를 자주 사용합니다. 차로 변경 시 양옆 오토바이를 반드시 확인하세요.'
      ),
      severity: 'info',
    },
  ],
  signs: [
    {
      id: 'th-stop',
      signCode: 'th-stop',
      category: 'regulatory',
      localText: 'หยุด / STOP',
      title: L('Stop', '停車再開（หยุด）', '一時停止（หยุด）', 'Stop / Pare', '일시정지 (หยุด)'),
      description: L(
        'Red octagon displaying Thai “หยุด” (and often English STOP). Come to a complete stop and yield to main-road traffic.',
        '紅色八角形標誌，印有泰文「หยุด」（部分附英文 STOP）。必須在路口完全停車確認安全後再起步。',
        '赤い八角形にタイ語で「หยุด」（STOP）。交差点手前で完全に一時停止してください。',
        'Octágono rojo con «หยุด». Detente por completo antes de incorporarte.',
        '태국어 「หยุด」(STOP)이 표기된 붉은 팔각형 표지판입니다. 교차로 앞에서 완전히 정지하세요.'
      ),
      keywords: {
        en: ['stop', 'thailand', 'octagon'],
        zh: ['หยุด', '停車', '八角形'],
        ja: ['หยุด', '一時停止'],
        es: ['stop', 'pare'],
        ko: ['일시정지', '정지'],
      },
    },
    {
      id: 'th-yield',
      signCode: 'th-yield',
      category: 'regulatory',
      localText: 'ให้ทาง',
      title: L('Give way / Yield', '讓路（ให้ทาง）', '譲れ（ให้ทาง）', 'Ceda el paso', '양보 (ให้ทาง)'),
      description: L(
        'Red-bordered inverted white triangle with “ให้ทาง”. Slow down and yield when merging onto highways or roundabouts.',
        '紅框白底倒三角，印有「ให้ทาง」，常見於圓環與高速公路匯入口，須減速禮讓主線車輛。',
        '赤い逆三角形に「ให้ทาง」。ロータリーや合流地点で優先車両に進路を譲ります。',
        'Triángulo invertido con «ให้ทาง». Cede el paso en rotondas e incorporaciones.',
        '회전교차로나 합류 구간에서 주도로 차량에 양보해야 하는 표지판입니다.'
      ),
      keywords: {
        en: ['yield', 'give way', 'roundabout'],
        zh: ['ให้ทาง', '讓路', '圓環'],
        ja: ['ให้ทาง', '譲れ'],
        es: ['ceda el paso'],
        ko: ['양보'],
      },
    },
    {
      id: 'th-no-entry',
      signCode: 'th-no-entry',
      category: 'regulatory',
      localText: 'ห้ามเข้า',
      title: L('Do not enter', '禁止進入（ห้ามเข้า）', '進入禁止（ห้ามเข้า）', 'Prohibido entrar', '진입 금지 (ห้ามเข้า)'),
      description: L(
        'Red circle with horizontal white bar. Entry is prohibited from this direction.',
        '紅底白橫槓圓牌（ห้ามเข้า），表示禁止從此方向駛入單行道或管制路口。',
        '赤い丸に白い横棒。この方向からの進入は禁止されています。',
        'Círculo rojo con barra blanca horizontal. Dirección prohibida.',
        '일방통행 출구 등 이 방향에서의 진입을 금지합니다.'
      ),
      keywords: {
        en: ['no entry', 'do not enter'],
        zh: ['ห้ามเข้า', '禁止進入'],
        ja: ['進入禁止'],
        es: ['prohibido entrar'],
        ko: ['진입금지'],
      },
    },
    {
      id: 'th-no-uturn',
      signCode: 'th-no-uturn',
      category: 'regulatory',
      localText: 'ห้ามกลับรถ',
      title: L('No U-turn', '禁止迴轉（ห้ามกลับรถ）', 'Uターン禁止（ห้ามกลับรถ）', 'Prohibido cambiar de sentido', '유턴 금지 (ห้ามกลับรถ)'),
      description: L(
        'White circle with red border, U-turn arrow, and red slash. Continue ahead to the next legal U-turn bridge or gap.',
        '白底紅框帶斜線迴轉箭頭（ห้ามกลับรถ），表示該路口嚴禁 U-Turn，請往前至下一個合法迴轉處折返。',
        'Uターン矢印に赤い斜線。この場所での転回は禁止されており、先のUターン専用区間まで進む必要があります。',
        'Prohibido hacer cambio de sentido aquí; continúa hasta el siguiente punto habilitado.',
        '이 지점에서의 유턴이 금지됩니다. 다음 유턴 허용 구간까지 직진하세요.'
      ),
      highViolationTip: L(
        'Frequently enforced in Bangkok and Phuket.',
        '高頻取締：曼谷與普吉島幹道切勿在禁迴轉路口折返。',
        'バンコクやプーケットの幹線道路で取締りが多い標識です。',
        'Muy vigilado en Bangkok y Phuket.',
        '방콕 및 푸켓 주요 도로에서 단속이 잦은 표지판입니다.'
      ),
      keywords: {
        en: ['no u-turn', 'uturn', 'turn around'],
        zh: ['禁止迴轉', 'U-Turn', 'ห้ามกลับรถ'],
        ja: ['Uターン禁止', '転回禁止'],
        es: ['cambio de sentido'],
        ko: ['유턴금지'],
      },
    },
    {
      id: 'th-no-stopping',
      signCode: 'th-no-stopping',
      category: 'regulatory',
      localText: 'ห้ามหยุดรถ',
      title: L('No stopping', '禁止停車與臨停', '駐停車禁止', 'Prohibido parar', '주정차 금지'),
      description: L(
        'Blue circle with red border and red X. Stopping even briefly is prohibited.',
        '藍底紅叉圓牌，禁止任何停車及短暫臨停上下客。',
        '青地に赤いバツ印。乗降のための短時間停車も禁止です。',
        'Círculo azul con aspa roja. Prohibido detenerse.',
        '잠시 멈추는 정차까지 모두 금지되는 표지판입니다.'
      ),
      keywords: {
        en: ['no stopping'],
        zh: ['禁止臨停', '紅叉'],
        ja: ['駐停車禁止'],
        es: ['prohibido parar'],
        ko: ['주정차금지'],
      },
    },
    {
      id: 'th-no-parking',
      signCode: 'th-no-parking',
      category: 'regulatory',
      localText: 'ห้ามจอดรถ',
      title: L('No parking', '禁止停車', '駐車禁止', 'Prohibido estacionar', '주차 금지'),
      description: L(
        'Blue circle with red border and single red slash. Do not leave the vehicle parked here.',
        '藍底單斜線圓牌，嚴禁停放車輛。部分路段附有時間限制小牌，未看懂時建議另覓停車場。',
        '青地に赤い斜線1本。時間帯指定の補助標識が付くことも多いためご注意ください。',
        'Círculo azul con barra roja. Prohibido estacionar.',
        '주차가 금지된 구간입니다. 보조 시간 표지가 함께 붙는 경우가 많으니 주의하세요.'
      ),
      keywords: {
        en: ['no parking'],
        zh: ['禁止停車'],
        ja: ['駐車禁止'],
        es: ['prohibido estacionar'],
        ko: ['주차금지'],
      },
    },
    {
      id: 'th-speed-limit',
      signCode: 'th-speed-limit',
      category: 'regulatory',
      localText: '80 (จำกัดความเร็ว)',
      title: L('Speed limit', '最高速限', '制限速度', 'Límite de velocidad', '제한 속도'),
      description: L(
        'Red-bordered white circle showing limit in km/h. Urban zones typically limit cars to 50–80 km/h and motorways up to 90–120 km/h.',
        '白底紅框限速數字（km/h）。市區多為 50–80 km/h，高速公路多為 90–120 km/h。',
        '制限速度（km/h）を示します。市街地は概ね50〜80km/h、高速道路は90〜120km/hです。',
        'Límite máximo en km/h (50–80 km/h en ciudad, hasta 90–120 km/h en autopista).',
        '제한 속도(km/h) 표지입니다. 도심은 보통 50~80km/h, 고속도로는 90~120km/h입니다.'
      ),
      keywords: {
        en: ['speed limit', 'km/h'],
        zh: ['限速', '最高速限'],
        ja: ['制限速度'],
        es: ['velocidad'],
        ko: ['제한속도'],
      },
    },
    {
      id: 'th-pedestrian',
      signCode: 'th-pedestrian',
      category: 'warning',
      localText: 'ระวังคนข้าม',
      title: L('Pedestrian crossing ahead', '前方行人穿越道', '横断歩道注意', 'Paso de peatones', '보행자 횡단 주의'),
      description: L(
        'Yellow diamond warning sign. Slow down near markets, schools, and tourist areas.',
        '黃底黑框菱形行人警告牌，行經夜市、學校與觀光區路口請務必減速禮讓行人。',
        '黄色のひし形標識。市場や学校・観光地周辺では特に減速して歩行者に注意してください。',
        'Rombo amarillo de advertencia. Reduce la velocidad cerca de mercados y zonas turísticas.',
        '노란 마름모꼴 보행자 주의 표지판입니다. 시장, 학교, 관광지 주변에서는 감속하세요.'
      ),
      keywords: {
        en: ['pedestrian', 'crosswalk'],
        zh: ['行人', '斑馬線'],
        ja: ['歩行者', '横断歩道'],
        es: ['peatones'],
        ko: ['보행자'],
      },
    },
    {
      id: 'th-railroad',
      signCode: 'th-railroad',
      category: 'warning',
      localText: 'ทางรถไฟ',
      title: L('Railroad crossing', '前方鐵路平交道', '踏切あり', 'Paso a nivel', '철도 건널목'),
      description: L(
        'Yellow diamond warning sign with train symbol. Slow down and check both directions carefully—some rural crossings have no gates.',
        '黃底火車警告牌。部分郊區平交道沒有自動柵欄，務必先減速停車確認左右無火車再通過。',
        '地方部では遮断機のない踏切もあるため、必ず減速・一時停止して左右を確認してください。',
        'Algunos pasos a nivel rurales carecen de barrera; reduce y comprueba ambos lados.',
        '지방 도로에는 차단기가 없는 건널목도 있으므로 반드시 감속 및 정지 후 확인하세요.'
      ),
      keywords: {
        en: ['railroad', 'train'],
        zh: ['平交道', '火車'],
        ja: ['踏切'],
        es: ['paso a nivel', 'tren'],
        ko: ['철도건널목'],
      },
    },
    {
      id: 'th-slippery',
      signCode: 'th-slippery',
      category: 'warning',
      localText: 'ทางลื่น',
      title: L('Slippery road', '路面濕滑', 'スリップ注意', 'Calzada deslizante', '미끄러운 도로'),
      description: L(
        'Yellow diamond warning sign. Tropical downpours can cause sudden aquaplaning—increase following distance immediately.',
        '黃色菱形路面打滑警告牌。泰國午後驟雨易造成路面積水打滑，行經時請降低車速並避免急煞。',
        'スコールなどの大雨時はハイドロプレーニング現象が起きやすいため、車間距離を広げて減速してください。',
        'Las lluvias tropicales intensas reducen la adherencia; reduce la velocidad y aumenta la distancia.',
        '스콜 등 폭우 시 수막 현상이 발생하기 쉬우므로 감속하고 안전거리를 충분히 확보하세요.'
      ),
      keywords: {
        en: ['slippery', 'rain'],
        zh: ['濕滑', '下雨'],
        ja: ['スリップ'],
        es: ['resbaladizo'],
        ko: ['미끄러운도로'],
      },
    },
  ],
};

export const KOREA_MARKET_DEF: LocalizedMarketDef = {
  country: 'korea',
  countryName: L('South Korea', '韓國', '韓国', 'Corea del Sur', '한국'),
  title: L(
    'South Korea Driving Rules & Traffic Signs',
    '韓國自駕交規與交通標誌指南',
    '韓国の交通ルールと道路標識ガイド',
    'Normas y señales de tráfico en Corea del Sur',
    '한국 운전 규칙 및 교통 표지판 안내'
  ),
  metaTitle: L(
    'South Korea Traffic Signs & Driving Rules | TrustGo',
    '韓國交通標誌與自駕交規（兒童保護區 30・Hi-pass・右轉規定）| TrustGo',
    '韓国の道路標識と運転ルール（スクールゾーン30・Hi-pass・右折ルール）| TrustGo',
    'Señales de tráfico y normas de conducción en Corea del Sur | TrustGo',
    '한국 교통 표지판 및 운전 규칙 (어린이보호구역·하이패스·우회전) | TrustGo'
  ),
  metaDescription: L(
    'South Korea driving guide: right-hand traffic, Children Protection Zone (30 km/h), strict right-turn stop rules, Hi-pass expressway lanes, and Korean road signs.',
    '韓國自駕指南（含濟州島與首爾周邊）：靠右行駛、兒童保護區限速 30 取締、紅燈右轉新制停讓規則、Hi-pass 電子收費與韓文交通標誌圖鑑。',
    '韓国（済州島含む）でのドライブガイド：右側通行、スクールゾーン時速30km制限、赤信号右折時の一時停止ルール、Hi-pass、韓国語標識一覧。',
    'Guía para conducir en Corea del Sur: sentido derecho, zonas escolares (30 km/h), giro a la derecha, Hi-pass y señales.',
    '한국(제주 포함) 렌터카 가이드: 우측 통행, 어린이보호구역 30km/h 단속, 우회전 일시정지 의무, 하이패스 및 주요 표지판 안내.'
  ),
  intro: L(
    'Drive on the right, observe strict 30 km/h School Zone limits and right-turn full stops, and use blue Hi-pass lanes carefully.',
    '韓國採靠右行駛；務必嚴格遵守「兒童保護區 30 km/h」及「紅燈右轉先完全停車再確認行人」法規，行駛濟州與高速路段請留意測速提醒。',
    '韓国は右側通行です。「子供保護区域（時速30km）」の厳守、赤信号右折時の一時停止、高速の青いHi-passレーンに注意してください。',
    'Circula por la derecha, respeta el límite de 30 km/h en zonas escolares, detente antes de girar a la derecha en rojo y presta atención al Hi-pass.',
    '한국은 우측 통행입니다. 어린이보호구역 시속 30km 제한, 교차로 우회전 시 일시정지 의무 및 고속도로 하이패스 차로를 숙지하세요.'
  ),
  summaryTag: L('Right-hand · Hi-pass · 30 Zone', '靠右行駛 · Hi-pass · 兒童區30', '右側通行・Hi-pass・30km', 'Derecha · Hi-pass', '우측 통행 · 하이패스'),
  quickFacts: {
    drivingSide: L('Keep right (Left-hand drive)', '靠右行駛（左舵）', '右側通行（左ハンドル）', 'Por la derecha (volante izda.)', '우측 통행 (좌핸들)'),
    speedUnit: L(
      'Urban 50 (School 30) · Expressway 100–110 km/h',
      '市區 50（學區 30）· 高速 100–110 km/h',
      '市街地 50（学区30）・高速 100–110 km/h',
      'Ciudad 50 (escolar 30) · Autopista 100–110 km/h',
      '시내 50 (보호구역 30) · 고속 100–110 km/h'
    ),
    tollSystem: L('Hi-pass (blue) / Ticket lanes', 'Hi-pass（藍色車道）／一般車道', 'Hi-pass（青色レーン）／一般', 'Hi-pass (azul) / Efectivo', '하이패스(파란 차로) / 일반'),
    emergencyNumbers: L('Police 112 · Fire / Ambulance 119', '報警 112 · 消防／救護 119', '警察 112 · 救急・消防 119', 'Policía 112 · Emergencias 119', '경찰 112 · 구급/화재 119'),
  },
  coreRules: [
    {
      id: 'kr-school-zone',
      title: L('Children Protection Zones (30 km/h strict camera enforcement)', '兒童保護區（어린이보호구역）嚴格限速 30 km/h', '子供保護区域（時速30km制限・厳格取締）', 'Zonas escolares (límite estricto de 30 km/h)', '어린이보호구역(스쿨존) 시속 30km 엄격 단속'),
      summary: L(
        'Marked with red road surface and yellow “30” shields (very common in Jeju and cities). Speeding or illegal parking here carries doubled fines.',
        '常見紅色鋪面與黃底「30」標誌（濟州島尤為密集），區內全天候限速 30 km/h 且禁停，違規罰則加倍。',
        '赤い路面舗装や黄色の「30」標識が目印です（済州島でも多数）。速度違反や駐車は罰則が重くなります。',
        'Señalizadas con asfalto rojo y carteles amarillos de «30». Las multas por exceso de velocidad o estacionamiento se duplican.',
        '붉은색 노면 포장과 노란색 「30」 표지로 구분되며(제주 지역 다수), 속도위반 및 주정차 시 과태료가 가중 부과됩니다.'
      ),
      severity: 'warning',
    },
    {
      id: 'kr-right-turn',
      title: L('Mandatory full stop before turning right on red', '紅燈右轉必須先在停止線前完全停車', '赤信号での右折時一時停止義務', 'Detención obligatoria antes de girar a la derecha en rojo', '적색 신호 우회전 시 정지선 일시정지 의무'),
      summary: L(
        'Right turns on red are permitted only after coming to a complete stop at the crosswalk/stop line and confirming no pedestrians are crossing or waiting.',
        '韓國雖允許無禁轉牌時紅燈右轉，但法規規定「必須先完全停車」，確認前方及轉彎後斑馬線均無行人，才可緩慢右轉。',
        '韓国では赤信号でも右折が可能ですが、停止線や横断歩道の手前で必ず「一時停止」し、歩行者がいないことを確認する必要があります。',
        'Solo se permite girar a la derecha en rojo tras detenerse por completo y verificar que no hay peatones en el cruce.',
        '전방 신호가 적색일 때 우회전하려면 반드시 정지선 앞에서 일시정지 후 보행자 유무를 확인하고 서행해야 합니다.'
      ),
      severity: 'warning',
    },
    {
      id: 'kr-hipass',
      title: L('Hi-pass lanes & unprotected left-turn (“비보호”) signals', '藍色 Hi-pass 車道與「비보호（非保護左轉）」號誌', 'Hi-passレーンと「非保護（비보호）」左折', 'Carriles Hi-pass y giros a la izquierda «비보호»', '하이패스 차로 및 비보호 좌회전 신호'),
      summary: L(
        'Enter blue Hi-pass lanes only if your rental car has an active Hi-pass unit. At “비보호” signs, you may turn left on a standard green light when oncoming traffic is clear.',
        '僅在車內裝有正常運作的 Hi-pass 裝置時才駛入藍色車道（濟州島無收費高速公路）。遇「비보호」標牌時，綠燈亮起且對向無來車即可左轉。',
        'Hi-pass端末搭載車のみ青いレーンを通行できます。「비보호（非保護）」表示のある交差点では青信号時に対向車がなければ左折可能です。',
        'Usa los carriles azules Hi-pass solo si el coche tiene dispositivo activo. «비보호» permite girar a la izquierda en verde si no vienen coches de frente.',
        '단말기가 장착·활성화된 차량만 파란색 하이패스 차로를 이용하세요. 「비보호」 표지가 있으면 녹색 직진 신호 시 반대편 차량이 없을 때 좌회전이 가능합니다.'
      ),
      severity: 'info',
    },
  ],
  signs: [
    {
      id: 'kr-stop',
      signCode: 'kr-stop',
      category: 'regulatory',
      localText: '정지 / STOP',
      title: L('Stop', '停車再開（정지）', '一時停止（정지）', 'Stop / Pare', '일시정지 (정지)'),
      description: L(
        'Red octagon with “정지” and “STOP”. Come to a full standstill before proceeding.',
        '紅色八角形標誌，寫有韓文「정지」與英文 STOP，須於停止線前完全剎停再行駛。',
        '赤い八角形に「정지 / STOP」。停止線手前で完全に一時停止してください。',
        'Octágono rojo con «정지 / STOP». Detente por completo antes de avanzar.',
        '정지선 앞에서 바퀴가 완전히 멈추도록 일시정지한 뒤 안전을 확인하고 출발하세요.'
      ),
      keywords: {
        en: ['stop', 'korea'],
        zh: ['정지', '停車', '八角形'],
        ja: ['정지', '一時停止'],
        es: ['stop', 'pare'],
        ko: ['정지', '일시정지'],
      },
    },
    {
      id: 'kr-yield',
      signCode: 'kr-yield',
      category: 'regulatory',
      localText: '양보',
      title: L('Yield', '讓路（양보）', '譲れ（양보）', 'Ceda el paso', '양보'),
      description: L(
        'Red-bordered inverted white triangle with “양보”. Yield right-of-way to main road or roundabout traffic.',
        '紅框白底倒三角「양보」標誌，提醒匯入主線或圓環時讓幹道車輛優先通行。',
        '赤い逆三角形に「양보」。合流時やロータリーで優先車両に進路を譲ります。',
        'Triángulo invertido con «양보». Cede el paso al tráfico principal.',
        '교차로 및 회전교차로 진입 시 통행 우선권이 있는 차량에 양보해야 합니다.'
      ),
      keywords: {
        en: ['yield', 'give way'],
        zh: ['양보', '讓路'],
        ja: ['양보', '譲れ'],
        es: ['ceda el paso'],
        ko: ['양보'],
      },
    },
    {
      id: 'kr-school-zone',
      signCode: 'kr-school-zone',
      category: 'regulatory',
      localText: '어린이보호구역 30',
      title: L('Children Protection Zone (30 km/h)', '兒童保護區（限速 30）', '子供保護区域（30km/h）', 'Zona escolar (30 km/h)', '어린이보호구역 (30 km/h)'),
      description: L(
        'Yellow/red speed shield marking a School Zone. Strictly enforced 30 km/h speed limit and zero-tolerance no-parking rules.',
        '黃底紅框「30」與兒童圖示，表示進入兒童保護區，必須降速至 30 km/h 以下並禮讓學童。',
        '黄色と赤枠の「30」標識。スクールゾーン内で時速30km以下が厳守されます。',
        'Límite máximo obligatorio de 30 km/h en entorno escolar; sanciones agravadas.',
        '스쿨존 내 시속 30km 이하 서행 및 주정차 전면 금지 구간을 알리는 표지판입니다.'
      ),
      highViolationTip: L(
        'Doubled fines & strict cameras in Jeju and cities.',
        '高頻取締：濟州島與首爾市區幾乎每個學校路段皆設測速照相。',
        '済州島や市街地では監視カメラによる取締りが非常に厳格です。',
        'Cámaras activas y multas duplicadas en Seúl y Jeju.',
        '제주 및 도심 학교 앞 무인 단속 카메라가 상시 작동하며 범칙금이 2배입니다.'
      ),
      keywords: {
        en: ['school zone', '30', 'children', 'jeju'],
        zh: ['兒童保護區', '30', '濟州島', '어린이보호구역'],
        ja: ['スクールゾーン', '30', '子供保護区域'],
        es: ['zona escolar', '30'],
        ko: ['어린이보호구역', '스쿨존', '30'],
      },
    },
    {
      id: 'kr-no-entry',
      signCode: 'kr-no-entry',
      category: 'regulatory',
      localText: '진입금지',
      title: L('Do not enter', '禁止進入（진입금지）', '進入禁止（진입금지）', 'Prohibido entrar', '진입 금지'),
      description: L(
        'Red circle with horizontal white bar. Do not enter from this direction.',
        '紅底白橫槓標誌，禁止車輛從此方向駛入。',
        '赤い丸に白い横棒。この方向からの進入禁止を示します。',
        'Círculo rojo con barra blanca horizontal. Dirección prohibida.',
        '일방통행 출구 등 이 방향으로의 차량 진입을 금지합니다.'
      ),
      keywords: {
        en: ['no entry'],
        zh: ['禁止進入', '진입금지'],
        ja: ['進入禁止'],
        es: ['prohibido entrar'],
        ko: ['진입금지'],
      },
    },
    {
      id: 'kr-no-stopping',
      signCode: 'kr-no-stopping',
      category: 'regulatory',
      localText: '주·정차 금지',
      title: L('No stopping or parking', '禁止臨停與停車', '駐停車禁止', 'Prohibido parar', '주·정차 금지'),
      description: L(
        'Blue circle with red border and red X. Neither stopping nor parking is allowed.',
        '藍底紅叉圓牌，不可停車亦不可短暫臨停（韓國市區攝影檢舉頻繁）。',
        '青地に赤いバツ印。短時間の停車も禁止です。',
        'Círculo azul con aspa roja. Prohibido detenerse o estacionar.',
        '주차와 정차가 모두 금지되는 구간입니다(CCTV 단속 주의).'
      ),
      keywords: {
        en: ['no stopping', 'no parking'],
        zh: ['禁止臨停', '주정차금지'],
        ja: ['駐停車禁止'],
        es: ['prohibido parar'],
        ko: ['주정차금지'],
      },
    },
    {
      id: 'kr-no-parking',
      signCode: 'kr-no-parking',
      category: 'regulatory',
      localText: '주차금지',
      title: L('No parking', '禁止停車', '駐車禁止', 'Prohibido estacionar', '주차 금지'),
      description: L(
        'Blue circle with red border and single red slash. Unattended parking is prohibited.',
        '藍底單斜線標誌，禁止長時間停放車輛。',
        '青地に赤い斜線1本。駐車が禁止されています。',
        'Círculo azul con barra roja diagonal. Prohibido estacionar.',
        '차량을 세워두고 주차하는 행위가 금지됩니다.'
      ),
      keywords: {
        en: ['no parking'],
        zh: ['禁止停車', '주차금지'],
        ja: ['駐車禁止'],
        es: ['prohibido estacionar'],
        ko: ['주차금지'],
      },
    },
    {
      id: 'kr-speed-limit',
      signCode: 'kr-speed-limit',
      category: 'regulatory',
      localText: '50 (최고속도)',
      title: L('Maximum speed limit', '最高速限', '最高速度', 'Velocidad máxima', '최고 속도 제한'),
      description: L(
        'Red-bordered white circle in km/h. Urban roads follow the “Safe Speed 5030” rule (50 km/h on main streets, 30 km/h on side streets).',
        '白底紅框限速數字（km/h）。韓國市區推行「安全速度 5030」，一般幹道多限速 50 km/h、巷道 30 km/h。',
        '都市部は「安全速度5030」により一般幹線が50km/h、生活道路が30km/h制限となっている区間が多いです。',
        'Límite en km/h. Las ciudades aplican «5030» (50 km/h en avenidas, 30 km/h en calles secundarias).',
        '안전속도 5030 정책에 따라 도심 일반도로 50km/h, 이면도로 30km/h 제한이 적용됩니다.'
      ),
      keywords: {
        en: ['speed limit', '5030'],
        zh: ['限速', '5030'],
        ja: ['最高速度', '5030'],
        es: ['velocidad máxima'],
        ko: ['최고속도', '안전속도 5030'],
      },
    },
    {
      id: 'kr-one-way',
      signCode: 'kr-one-way',
      category: 'instruction',
      localText: '일방통행',
      title: L('One-way street', '單行道（일방통행）', '一方通行（일방통행）', 'Sentido único', '일방통행'),
      description: L(
        'Blue circle/rectangle with white arrow indicating mandatory one-way flow.',
        '藍底白色箭頭標誌，車輛須依箭頭單向行駛。',
        '青地に白い矢印。矢印の方向にのみ通行できる一方通行です。',
        'Flecha blanca sobre fondo azul indicando sentido único.',
        '화살표 방향으로만 주행해야 하는 일방통행 도로입니다.'
      ),
      keywords: {
        en: ['one way'],
        zh: ['單行道', '일방통행'],
        ja: ['一方通行'],
        es: ['sentido único'],
        ko: ['일방통행'],
      },
    },
    {
      id: 'kr-pedestrian',
      signCode: 'kr-pedestrian',
      category: 'instruction',
      localText: '횡단보도',
      title: L('Pedestrian crossing', '行人穿越道（횡단보도）', '横断歩道（횡단보도）', 'Paso de peatones', '횡단보도'),
      description: L(
        'Blue pentagon sign indicating a pedestrian crosswalk ahead. Stop if pedestrians are crossing or about to cross.',
        '藍底五角形行人穿越道標誌。依韓國道路交通法，行人正在通行或「準備通行」時皆須暫停禮讓。',
        '青色の五角形標識。歩行者が渡っている、または渡ろうとしている場合は一時停止が義務付けられています。',
        'Señal azul pentagonal de paso de peatones; detente si hay peatones cruzando o esperando.',
        '보행자가 횡단보도를 건너거나 건너려고 할 때 반드시 일시정지해야 합니다.'
      ),
      keywords: {
        en: ['pedestrian', 'crosswalk'],
        zh: ['斑馬線', '行人', '횡단보도'],
        ja: ['横断歩道'],
        es: ['peatones'],
        ko: ['횡단보도', '보행자'],
      },
    },
    {
      id: 'kr-slippery',
      signCode: 'kr-slippery',
      category: 'warning',
      localText: '미끄러운 도로',
      title: L('Slippery road', '路面濕滑（미끄러운 도로）', 'スリップ注意', 'Calzada deslizante', '미끄러운 도로'),
      description: L(
        'Yellow triangle with red border warning of wet, icy, or snowy road conditions.',
        '黃底紅框三角形警告標誌，提醒前方易打滑，冬季行駛山區或海風強勁路段請放慢車速。',
        '黄地に赤枠の三角形。雨天時や冬季の凍結路面に注意し、車間距離を保ってください。',
        'Triángulo amarillo con borde rojo que advierte de calzada deslizante.',
        '비, 눈 또는 결빙으로 인해 노면이 미끄러운 구간임을 알리는 주의 표지판입니다.'
      ),
      keywords: {
        en: ['slippery', 'ice', 'snow'],
        zh: ['濕滑', '結冰'],
        ja: ['スリップ'],
        es: ['resbaladizo'],
        ko: ['미끄러운도로'],
      },
    },
  ],
};
