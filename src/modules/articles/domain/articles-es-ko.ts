import type { ArticlesHubCopy, PromotionalArticle } from './types';
import {
  FUKUOKA_PICKUP_LABELS,
  HOKKAIDO_PICKUP_LABELS,
  OSAKA_PICKUP_LABELS,
  TOKYO_PICKUP_LABELS,
} from './articles-zh-en';

export const hubCopyEsKo: Record<'es' | 'ko', ArticlesHubCopy> = {
  es: {
    hubTitle: 'Guías de ruta e inspiración en coche',
    hubSubtitle:
      'Explore rutas seleccionadas, consejos para elegir vehículo y guías prácticas para su próximo viaje por carretera.',
    homeSectionTitle: 'Inspiración y guías prácticas en coche',
    homeSectionSubtitle:
      'Desde rutas escénicas y planificación de equipaje hasta consejos de recogida y devolución.',
    exploreAllCta: 'Ver todas las guías',
    readArticleCta: 'Leer guía',
    tocHeading: 'En esta página',
    breadcrumbHome: 'Inicio',
    breadcrumbArticles: 'Guías de ruta',
    relatedArticlesHeading: 'Más guías en coche',
    hubSearchHeading: 'Buscar coches de alquiler',
    hubSearchSubtext:
      'Compare tarifas desglosadas, coberturas y cancelación gratuita antes de reservar.',
    authorLabel: 'Por',
    tableHeaders: {
      season: 'Tema',
      days: 'Días',
      travelers: 'Viajeros',
      route: 'Ruta',
      action: 'Guía',
    },
  },
  ko: {
    hubTitle: '드라이브 실용 가이드 & 여행 영감',
    hubSubtitle:
      '엄선된 드라이브 코스, 차종 및 수하물 선택 팁, 목적지별 실용 가이드를 확인해 보세요.',
    homeSectionTitle: '드라이브 영감 · 추천 실용 가이드',
    homeSectionSubtitle:
      '대표 드라이브 코스부터 트렁크 공간 계획, 현지 인수·반납 팁까지 출발 전에 확인하세요.',
    exploreAllCta: '전체 가이드 보기',
    readArticleCta: '가이드 읽기',
    tocHeading: '목차',
    breadcrumbHome: '홈',
    breadcrumbArticles: '드라이브 가이드',
    relatedArticlesHeading: '더 많은 드라이브 가이드',
    hubSearchHeading: '렌터카 바로 검색',
    hubSearchSubtext: '인수·반납 지점과 일정을 선택하고 투명한 요금과 보험 조건을 미리 확인하세요.',
    authorLabel: '작성',
    tableHeaders: {
      season: '테마',
      days: '일수',
      travelers: '동행 인원',
      route: '코스',
      action: '상세 보기',
    },
  },
};

export const articlesEs: PromotionalArticle[] = [
  {
    slug: 'spring-fukuoka-itoshima-karatsu',
    seasonBadge: 'Primavera · Cerezos',
    cardLocation: 'Japón · Fukuoka / Saga | Primavera · 3 días · 2 viajeros',
    title: 'Bordeando el mar hacia Karatsu en busca de la primavera',
    summary:
      'Ideal para dos viajeros con equipaje ligero. Recogida y devolución en Fukuoka conectando la costa de Itoshima con los cerezos del castillo de Karatsu en 3 días.',
    author: 'Equipo Editorial de TrustGo',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Actualizado el 30 nov 2026',
    heroImage: '/images/articles/japan-spring-fukuoka-karatsu.jpg',
    days: '3 días',
    travelers: '2 viajeros de hostal',
    routeSummary: 'Fukuoka — Itoshima — Karatsu / Yobuko — Fukuoka',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Cómo organizar la ruta',
        title: 'Cómo organizar la ruta primero',
        paragraphs: [
          'Pensado para dos viajeros que se alojan en hostales con mochilas o maletas de cabina. Recoja y devuelva el coche en Fukuoka, durmiendo la primera noche en [Itoshima](https://www.japan.travel/en/spot/778/) o el oeste de Fukuoka y la segunda en Karatsu (Fukuoka → Itoshima → [Karatsu / Yobuko](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/) → Fukuoka). La clave de un alquiler corto de 3 días es cambiar poco de alojamiento y evitar desvíos innecesarios.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-airport-fuk',
          pickupStoreCode: 'KLFUK01',
          pickupLabels: FUKUOKA_PICKUP_LABELS,
          defaultRentalDays: 3,
          heading: 'Salida desde Fukuoka · Buscar coche para 3 días por la costa',
          subtext:
            'Con recogida preseleccionada en el Aeropuerto de Fukuoka para comparar vehículos compactos y maletero.',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. Día 1 | Recogida y costa de Itoshima',
        title: 'Día 1 | Recogida del vehículo y costa de Itoshima',
        paragraphs: [
          'Recoja el coche el día que salga de la ciudad de Fukuoka. Verifique antes de reservar el espacio del maletero para dos maletas, el aparcamiento del hostal y el horario de devolución. Por la tarde elija solo dos paradas en [Itoshima](https://www.japan.travel/en/spot/778/): Sakurai Futamigaura y una cafetería o playa con aparcamiento oficial.',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. Día 2 | Cerezos en Karatsu y Yobuko',
        title: 'Día 2 | Cerezos en el castillo de Karatsu y opción a Yobuko',
        paragraphs: [
          'Conduzca por la costa hacia Karatsu después del desayuno para pasear junto al [castillo de Karatsu](https://www.japan.travel/en/spot/762/) y el mar. Almuerce marisco local y decida por la tarde según el clima si acercarse al puerto de [Yobuko](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/) o quedarse en el casco histórico de Karatsu antes del atardecer.',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. Día 3 | Regreso con margen a Fukuoka',
        title: 'Día 3 | Dejar margen suficiente para la devolución',
        paragraphs: [
          'Regrese de Karatsu a Fukuoka dejando tiempo adicional para repostar, revisar el vehículo y trasladarse a la estación o aeropuerto. Compare siempre el precio total de los 3 días incluyendo cobertura, peajes y aparcamiento.',
        ],
      },
      {
        type: 'section',
        id: 'checklist',
        tocLabel: '5. Lista previa al viaje',
        title: 'Lista previa al viaje',
        paragraphs: [
          'Verifique los [requisitos y permisos para conducir en Japón](https://www.japan.travel/en/plan/getting-around/cars/), lleve soporte para móvil, cortavientos ligero y paraguas plegable, y limite el equipaje a dos bultos para mayor comodidad.',
        ],
      },
    ],
  },
  {
    slug: 'summer-atami-izu-fireworks',
    seasonBadge: 'Verano · Fuegos artificiales',
    cardLocation: 'Japón · Desde Tokio / Atami e Izu | Verano · 5 días · 4 viajeros',
    title: 'El mar de Izu de día y los fuegos artificiales de Atami de noche',
    summary:
      'Confirme primero la fecha oficial de los fuegos artificiales marinos de Atami y recorra Ito, la costa de Jogasaki, las playas de Shimoda y Shuzenji en 5 días.',
    author: 'Equipo Editorial de TrustGo',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Actualizado el 30 nov 2026',
    heroImage: '/images/articles/japan-summer-atami-izu.jpg',
    days: '5 días',
    travelers: '2 parejas (4 viajeros)',
    routeSummary: 'Salida de Tokio; recogida en Atami — Península de Izu — devolución en Atami',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Reservar primero la noche de fuegos',
        title: 'Asegure la noche de fuegos artificiales antes de ordenar la ruta',
        paragraphs: [
          'Confirme el calendario oficial de los [fuegos artificiales de Atami](https://www.ataminews.gr.jp/event/8) antes de reservar alojamiento. Durante 5 días recorra Atami → Ito → [Shimoda](https://www.japan.travel/en/spot/2036/) → [Shuzenji](https://www.japan.travel/en/spot/2040/) → Atami durmiendo una noche en cada localidad y dejando el coche aparcado en el hotel la tarde del espectáculo.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-tokyo-station',
          pickupStoreCode: 'KLDJ01',
          pickupLabels: TOKYO_PICKUP_LABELS,
          defaultRentalDays: 5,
          heading: 'Salida desde Tokio · Buscar SUV o monovolumen para 4 viajeros',
          subtext:
            'Para cuatro adultos con cuatro maletas, elija un SUV o familiar con maletero amplio sin bloquear la luneta trasera.',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. Día 1 | Recogida y costa hacia Ito',
        title: 'Día 1 | Recogida y recorrido costero hasta Ito',
        paragraphs: [
          'Para cuatro personas y cuatro maletas, revise la capacidad del maletero y priorice bolsas flexibles o maletas medianas. Conduzca de día por la costa este hasta Ito o la [costa de Jogasaki](https://www.japan.travel/en/spot/163/) y confirme el aparcamiento del alojamiento.',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. Día 2 | Costa de Jogasaki y Shimoda',
        title: 'Día 2 | Costa de Jogasaki y playas de Shimoda',
        paragraphs: [
          'Camine por el sendero de la [costa de Jogasaki](https://www.japan.travel/en/spot/163/) y el puente colgante Kadowaki con calzado antideslizante por la mañana, y dedique la tarde a las playas de arena blanca de [Shimoda](https://www.japan.travel/en/spot/2036/) o al paseo histórico de [Perry Road](https://www.japan.travel/en/spot/164/).',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. Día 3 | De la costa a Shuzenji',
        title: 'Día 3 | Hacia el pueblo termal de Shuzenji',
        paragraphs: [
          'Suba desde Shimoda hacia [Shuzenji](https://www.japan.travel/en/spot/2040/) haciendo pausas en ruta. Una vez aparcado el vehículo, recorra a pie el bosque de bambú y las calles termales.',
        ],
      },
      {
        type: 'section',
        id: 'day-4',
        tocLabel: '5. Día 4 | Fuegos artificiales en Atami',
        title: 'Día 4 | Regreso a Atami y noche de fuegos artificiales',
        paragraphs: [
          'Regrese a Atami por la tarde, aparque en su alojamiento y consulte la [información oficial de Atami](https://www.ataminews.gr.jp/event/8) antes de desplazarse a pie hasta la zona de observación junto al mar.',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '6. Día 5 | Repostaje y devolución',
        title: 'Día 5 | Repostaje y devolución puntual',
        paragraphs: [
          'Reposte según el contrato, fotografíe el estado del vehículo y devuélvalo dentro del horario de la oficina antes de regresar en tren a Tokio.',
        ],
      },
    ],
  },
  {
    slug: 'autumn-osaka-kii-peninsula',
    seasonBadge: 'Otoño · Hojas rojas',
    cardLocation: 'Japón · Desde Osaka / Península de Kii | Otoño · 7 días · 6 viajeros',
    title: 'Seis viajeros llevando los colores de otoño de Koyasan hasta el mar',
    summary:
      'Diseñado para una familia de seis miembros de tres generaciones: salida desde Osaka hacia Koyasan, Kumano Hongu, Nachi-Katsuura y Shirahama en 7 días.',
    author: 'Equipo Editorial de TrustGo',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Actualizado el 30 nov 2026',
    heroImage: '/images/articles/japan-autumn-osaka-kii.jpg',
    days: '7 días',
    travelers: 'Familia de 6 (3 generaciones)',
    routeSummary: 'Osaka — Koyasan — Kumano — Nachi — Shirahama — Osaka',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Elegir coche y alojamiento para seis',
        title: 'Reserve primero el vehículo familiar y las estancias dobles',
        paragraphs: [
          'Pensado para dos abuelos, dos padres y dos niños saliendo de Osaka (Koyasan → [Kumano Hongu](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/) → Nachi / Katsuura → Shirahama). Para seis personas con equipaje y sillas infantiles, revise las [normas de alquiler en Japón](https://www.japan.travel/en/plan/getting-around/cars/) y valore un monovolumen de 8 plazas con estancias de dos noches por etapa.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-airport-kix',
          pickupStoreCode: 'KIX02',
          pickupLabels: OSAKA_PICKUP_LABELS,
          defaultRentalDays: 5,
          heading: 'Salida desde Osaka · Buscar monovolúmenes familiares de 7/8 plazas',
          subtext:
            'Con recogida preseleccionada en el Aeropuerto Internacional de Kansai (KIX) y opción de añadir sillas infantiles.',
        },
      },
      {
        type: 'section',
        id: 'day-1-2',
        tocLabel: '2. Días 1–2 | Osaka a Koyasan',
        title: 'Días 1–2 | Subida diurna a Koyasan y templos en otoño',
        paragraphs: [
          'Suba a Koyasan con luz diurna el primer día y alójese dos noches en un shukubo o ryokan con aparcamiento. El segundo día elija solo dos recintos entre Kongobuji, Danjo Garan y Okunoin para disfrutar de las [hojas de otoño en Koyasan](https://visitwakayama.jp/en/stories/detail_224.html) sin prisas.',
        ],
      },
      {
        type: 'section',
        id: 'day-3-4',
        tocLabel: '3. Días 3–4 | Kumano Hongu',
        title: 'Días 3–4 | Traslado a Kumano Hongu y día tranquilo',
        paragraphs: [
          'Conduzca hacia [Kumano Hongu](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/) o Kawayu Onsen con paradas de descanso y quédese dos noches para recorrer Kumano Hongu Taisha sin tener que hacer las maletas a diario.',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '4. Día 5 | Cascada de Nachi y Katsuura',
        title: 'Día 5 | Nachi y Katsuura adaptando el recorrido a pie',
        paragraphs: [
          'En la [ruta de Nachi Taisha y la cascada de Nachi](https://visitwakayama.jp/en/itineraries/detail_34.html), aparque cerca de los accesos superiores para evitar tramos largos de escaleras de piedra, y pase la noche junto al mar en Katsuura.',
        ],
      },
      {
        type: 'section',
        id: 'day-6-7',
        tocLabel: '5. Días 6–7 | Shirahama y regreso a Osaka',
        title: 'Días 6–7 | Paseo costero en Shirahama y vuelta a Osaka',
        paragraphs: [
          'Recorra la costa hacia Shirahama el sexto día y regrese a Osaka el séptimo con margen suficiente para descansos, repostaje y devolución del vehículo.',
        ],
      },
    ],
  },
  {
    slug: 'winter-east-hokkaido-snow',
    seasonBadge: 'Invierno · Nieve',
    cardLocation: 'Japón · Este de Hokkaido | Invierno · 15 días · 3 viajeros',
    title: 'Quince días para dejar que la nieve del este de Hokkaido entre en cuadro',
    summary:
      'Para conductores con experiencia en nieve. Bases de 3 noches en Kushiro, Akan, Kawayu y Utoro más 2 noches en Abashiri con días de margen meteorológico.',
    author: 'Equipo Editorial de TrustGo',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Actualizado el 30 nov 2026',
    heroImage: '/images/articles/japan-winter-east-hokkaido.jpg',
    days: '15 días',
    travelers: '3 compañeros de fotografía',
    routeSummary: 'Kushiro — Akan — Mashu / Kawayu — Shiretoko — Abashiri — Memanbetsu',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Ruta y perfil de conductor',
        title: 'Ruta y a quién va dirigida esta guía',
        paragraphs: [
          'Exclusivo para conductores con [experiencia en conducción invernal](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/) dispuestos a ajustar planes según el clima. Con estancias de 3 noches en Kushiro, [Akan](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/), Kawayu y [Utoro](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/) y 2 noches en [Abashiri](https://www.japan.travel/en/spot/2148/), cada base combina un día de fotografía y un día de margen.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-airport-cts',
          pickupStoreCode: 'CTS02',
          pickupLabels: HOKKAIDO_PICKUP_LABELS,
          defaultRentalDays: 5,
          heading: 'Salida en Hokkaido · Buscar SUV con neumáticos de invierno',
          subtext:
            'Preseleccionado en el Nuevo Aeropuerto de Chitose (CTS). Filtre vehículos con neumáticos de nieve y amplio maletero.',
        },
      },
      {
        type: 'section',
        id: 'day-1-3',
        tocLabel: '2. Días 1–3 | Base en Kushiro',
        title: 'Días 1–3 | Kushiro y humedales',
        paragraphs: [
          'Dedique el primer día a organizar trípodes y equipaje sin bloquear la visión trasera y visite los miradores autorizados del humedal de Kushiro el segundo día.',
        ],
      },
      {
        type: 'section',
        id: 'day-4-6',
        tocLabel: '3. Días 4–6 | Lago Akan',
        title: 'Días 4–6 | Tres noches en el lago Akan',
        paragraphs: [
          'Desplácese de día hacia [Akan Onsen](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/) y alterne fotografía invernal junto al lago con descanso termal y margen meteorológico.',
        ],
      },
      {
        type: 'section',
        id: 'day-7-9',
        tocLabel: '4. Días 7–9 | Mashu, Kussharo y Kawayu',
        title: 'Días 7–9 | Lagos Mashu y Kussharo desde Kawayu',
        paragraphs: [
          'Divida las visitas a los [lagos Mashu y Kussharo](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/) en días distintos y proteja las cámaras de la condensación con bolsas herméticas al entrar en interiores cálidos.',
        ],
      },
      {
        type: 'section',
        id: 'day-10-12',
        tocLabel: '5. Días 10–12 | Utoro y Shiretoko',
        title: 'Días 10–12 | Utoro y costa de Shiretoko',
        paragraphs: [
          'Utilice solo las carreteras principales abiertas en invierno hacia [Utoro y Shiretoko](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/) (el paso de Shiretoko permanece cerrado) y reserve actividades guiadas confirmadas.',
        ],
      },
      {
        type: 'section',
        id: 'day-13-15',
        tocLabel: '6. Días 13–15 | Abashiri y devolución',
        title: 'Días 13–15 | Abashiri y devolución en Memanbetsu',
        paragraphs: [
          'Alójese dos noches en [Abashiri](https://www.japan.travel/en/spot/2148/) para evitar enlazar un vuelo tras un trayecto largo con nieve y devuelva el coche con antelación el día 15.',
        ],
      },
      {
        type: 'section',
        id: 'winter-tips',
        tocLabel: '7. Conducción en nieve y equipaje',
        title: 'Seguridad en nieve y ropa térmica por capas',
        paragraphs: [
          'Retire la nieve del techo, cristales y faros cada mañana, aumente la distancia de seguridad en [carreteras heladas](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/) y lleve botas impermeables antideslizantes, guantes térmicos y baterías de repuesto.',
        ],
      },
    ],
  },
];

export const articlesKo: PromotionalArticle[] = [
  {
    slug: 'spring-fukuoka-itoshima-karatsu',
    seasonBadge: '봄 · 벚꽃',
    cardLocation: '일본 · 후쿠오카／사가｜봄 · 3일 · 2인',
    title: '바다를 따라 가라쓰로, 봄을 기다리는 3일 드라이브',
    summary:
      '백팩이나 기내용 캐리어만 챙긴 게스트하우스 여행자 2인에게 알맞은 코스. 후쿠오카 인수·반납으로 이토시마 해안과 가라쓰성 벚꽃을 여유롭게 잇습니다.',
    author: 'TrustGo 드라이브 에디토리얼 팀',
    updatedAt: '2026-11-30',
    updatedAtLabel: '최종 업데이트: 2026. 11. 30.',
    heroImage: '/images/articles/japan-spring-fukuoka-karatsu.jpg',
    days: '3일',
    travelers: '게스트하우스 여행자 2인',
    routeSummary: '후쿠오카―이토시마―가라쓰／요부코―후쿠오카',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 전체 일정 구성 팁',
        title: '먼저 이렇게 일정을 잡아보세요',
        paragraphs: [
          '게스트하우스에 머물며 배낭이나 기내용 캐리어만 휴대하는 2인 여행자에게 적합합니다. 후쿠오카에서 차량을 인수·반납하며 1박은 [이토시마](https://www.japan.travel/en/spot/778/) 또는 후쿠오카 서쪽, 2박은 가라쓰에 머무는 후쿠오카→이토시마→[가라쓰·요부코](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/)→후쿠오카 코스입니다. 벚꽃 개화 시기에 맞춰 [가라쓰성](https://www.japan.travel/en/spot/762/) 방문일을 정하고, 숙소 이동과 우회를 줄이는 것이 3일 단기 렌트의 핵심입니다.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-airport-fuk',
          pickupStoreCode: 'KLFUK01',
          pickupLabels: FUKUOKA_PICKUP_LABELS,
          defaultRentalDays: 3,
          heading: '후쿠오카 출발 · 3일 해안 드라이브 차량 검색',
          subtext: '후쿠오카 공항 인수·반납이 미리 설정되어 있어 캐리어 2개가 넉넉히 들어가는 차량을 바로 비교할 수 있습니다.',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. 1일차｜차량 인수 및 이토시마 해안',
        title: '1일차｜차량 인수 후 이토시마 해안으로',
        paragraphs: [
          '후쿠오카 시내 관광을 마치고 교외로 나가는 날 차량을 인수하면 더욱 경제적입니다. 예약 전 트렁크 크기와 숙소 주차장, 반납 영업시간을 확인하세요. 오후에는 [이토시마](https://www.japan.travel/en/spot/778/)의 사쿠라이 후타미가우라 부부바위와 공식 주차장이 있는 해변 카페 두 곳만 여유롭게 둘러봅니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. 2일차｜가라쓰 벚꽃과 요부코',
        title: '2일차｜가라쓰성 벚꽃 산책, 날씨에 따라 요부코 연장',
        paragraphs: [
          '아침 식사 후 해안을 따라 [가라쓰성](https://www.japan.travel/en/spot/762/) 주변을 산책하며 벚꽃과 바다 풍경을 즐깁니다. 점심 후에는 날씨와 체력에 따라 [요부코](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/) 항구까지 다녀오거나 가라쓰 성하마을에서 여유롭게 사진을 남기고 일몰 전에 체크인하세요.',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. 3일차｜여유 있는 차량 반납',
        title: '3일차｜충분한 반납 시간을 두고 후쿠오카로 복귀',
        paragraphs: [
          '가라쓰에서 후쿠오카로 돌아올 때는 주유, 차량 내부 정리, 반납 점검 및 공항·역 이동 시간을 넉넉히 확보하세요. 단기 렌트는 보험·유류비·통행료·주차비를 포함한 3일 총액으로 비교하는 것이 정확합니다.',
        ],
      },
      {
        type: 'section',
        id: 'checklist',
        tocLabel: '5. 출발 전 체크리스트',
        title: '출발 전 체크리스트',
        paragraphs: [
          '일본 내 [유효한 운전면허 및 국제운전면허증 요건](https://www.japan.travel/en/plan/getting-around/cars/)을 먼저 확인하고, 스마트폰 거치대·충전 케이블·바람막이·접이식 우산을 챙기세요.',
        ],
      },
    ],
  },
  {
    slug: 'summer-atami-izu-fireworks',
    seasonBadge: '여름 · 불꽃놀이',
    cardLocation: '일본 · 도쿄 출발／아타미·이즈｜여름 · 5일 · 4인',
    title: '이즈의 바다는 낮에, 아타미의 불꽃은 밤에 담는 5일',
    summary:
      '아타미 해상 불꽃놀이 공식 일정을 먼저 확인한 뒤 이토·조가사키 해안·시모다 해변·슈젠지 온천을 5일간 도는 4인 커플 드라이브 코스.',
    author: 'TrustGo 드라이브 에디토리얼 팀',
    updatedAt: '2026-11-30',
    updatedAtLabel: '최종 업데이트: 2026. 11. 30.',
    heroImage: '/images/articles/japan-summer-atami-izu.jpg',
    days: '5일',
    travelers: '두 커플 (4인)',
    routeSummary: '도쿄 출발; 아타미 인수―이즈 반도―아타미 반납',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 불꽃놀이 일정부터 확정하기',
        title: '불꽃놀이 밤 숙소를 먼저 예약한 뒤 동선 짜기',
        paragraphs: [
          '4인이 함께 [아타미 해상 불꽃놀이](https://www.ataminews.gr.jp/event/8) 공식 일정을 먼저 확인하고 그날의 아타미 숙소를 예약하세요. 5일간 아타미→이토→[시모다](https://www.japan.travel/en/spot/2036/)→[슈젠지](https://www.japan.travel/en/spot/2040/)→아타미 순으로 1박씩 머물며, 불꽃놀이 당일에는 차량을 숙소 주차장에 두고 도보로 관람 구역까지 이동하는 것이 가장 편리합니다.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-tokyo-station',
          pickupStoreCode: 'KLDJ01',
          pickupLabels: TOKYO_PICKUP_LABELS,
          defaultRentalDays: 5,
          heading: '도쿄·간토 출발｜4인 및 수하물 4개에 여유로운 SUV 검색',
          subtext: '성인 4명과 캐리어 4개가 후방 시야를 가리지 않도록 트렁크가 넉넉한 SUV·미니밴을 비교해 보세요.',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. 1일차｜아타미 인수 및 이토 이동',
        title: '1일차｜차량 인수 후 동해안을 따라 이토로',
        paragraphs: [
          '4인 탑승 시 단순 5인승 표기만 보지 말고 트렁크 용량을 반드시 확인하세요. 첫날은 무리해서 시모다까지 내려가지 않고 이토나 [조가사키 해안](https://www.japan.travel/en/spot/163/) 주변에서 해변 산책과 생선 요리를 즐기며 1박합니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. 2일차｜조가사키 해안과 시모다 해변',
        title: '2일차｜조가사키 해안 산책로와 시모다 백사장',
        paragraphs: [
          '오전에는 미끄럼 방지 신발을 신고 [조가사키 해안](https://www.japan.travel/en/spot/163/)과 가도와키 현수교를 걷고, 오후에는 [시모다](https://www.japan.travel/en/spot/2036/) 해수욕 또는 [페리 로드](https://www.japan.travel/en/spot/164/) 산책 중 하나를 선택해 여유롭게 보냅니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. 3일차｜해안에서 슈젠지 온천으로',
        title: '3일차｜해안에서 슈젠지 온천 마을로 이동',
        paragraphs: [
          '시모다에서 내륙 [슈젠지](https://www.japan.travel/en/spot/2040/)로 이동하며 산길 구간에서는 휴게소마다 충분히 쉬어 갑니다. 슈젠지에 주차한 뒤 대나무 숲길과 온천 거리를 걸으며 휴식을 취하세요.',
        ],
      },
      {
        type: 'section',
        id: 'day-4',
        tocLabel: '5. 4일차｜아타미 불꽃놀이 데이',
        title: '4일차｜불꽃놀이 당일, 오후에는 여유롭게 체크인',
        paragraphs: [
          '낮에 아타미로 돌아와 일찍 체크인하고 주차를 마친 뒤 도보로 이동합니다. [아타미시 관광협회 공식 안내](https://www.ataminews.gr.jp/event/8)에서 관람 구역과 교통 통제를 미리 확인하고 밤바다 불꽃놀이를 감상하세요.',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '6. 5일차｜주유 및 차량 반납',
        title: '5일차｜주유 및 반납 후 도쿄 복귀',
        paragraphs: [
          '아침 식사 후 짐을 정리하고 주유 및 차량 상태 촬영을 마친 뒤 영업시간 내에 반납합니다.',
        ],
      },
    ],
  },
  {
    slug: 'autumn-osaka-kii-peninsula',
    seasonBadge: '가을 · 단풍',
    cardLocation: '일본 · 오사카 출발／기이 반도｜가을 · 7일 · 6인',
    title: '여섯 가족이 고야산의 가을빛을 천천히 바다까지 이어가는 길',
    summary:
      '조부모·부모·아이 2명까지 3대 6인 가족을 위한 오사카 출발 7일 코스. 고야산·구마노 본궁·나치 카쓰우라·시라하마를 연박 위주로 편안하게 여행합니다.',
    author: 'TrustGo 드라이브 에디토리얼 팀',
    updatedAt: '2026-11-30',
    updatedAtLabel: '최종 업데이트: 2026. 11. 30.',
    heroImage: '/images/articles/japan-autumn-osaka-kii.jpg',
    days: '7일',
    travelers: '3대 가족 6인',
    routeSummary: '오사카―고야산―구마노―나치―시라하마―오사카',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 6인 가족 차량과 숙소 준비',
        title: '먼저 6인 탑승 차량과 연박 숙소부터 맞추기',
        paragraphs: [
          '어르신 2명, 부모 2명, 아이 2명이 오사카에서 출발해 고야산→[구마노 본궁](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/)→나치·카쓰우라→시라하마를 도는 7일 일정입니다. 7인승 차량에 6명이 모두 타면 대형 캐리어 6개를 싣기 어려울 수 있으므로 [일본 렌터카 이용 안내](https://www.japan.travel/en/plan/getting-around/cars/)와 8인승 미니밴, 카시트 규정을 미리 확인하세요.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-airport-kix',
          pickupStoreCode: 'KIX02',
          pickupLabels: OSAKA_PICKUP_LABELS,
          defaultRentalDays: 5,
          heading: '오사카 출발 · 가족 여행용 7/8인승 미니밴 & SUV 검색',
          subtext: '간사이 국제공항(KIX) 인수가 미리 설정되어 있으며 다음 단계에서 어린이 카시트를 추가할 수 있습니다.',
        },
      },
      {
        type: 'section',
        id: 'day-1-2',
        tocLabel: '2. 1~2일차｜오사카에서 고야산 단풍',
        title: '1~2일차｜오사카에서 고야산으로, 여유로운 단풍 산책',
        paragraphs: [
          '첫날 낮 시간대에 산길을 올라 고야산에서 2박합니다. 둘째 날에는 곤고부지·단조가란·오쿠노인 중 두 곳만 골라 어르신과 아이의 보폭에 맞춰 [고야산의 단풍](https://visitwakayama.jp/en/stories/detail_224.html)을 천천히 둘러보세요.',
        ],
      },
      {
        type: 'section',
        id: 'day-3-4',
        tocLabel: '3. 3~4일차｜구마노 본궁 연박',
        title: '3~4일차｜구마노 본궁 이동 및 휴식일 확보',
        paragraphs: [
          '3일차에는 휴게소를 들르며 [구마노 본궁](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/) 또는 가와유 온천으로 이동해 2박합니다. 연박을 통해 6인 가족이 매일 짐을 싸는 번거로움을 줄일 수 있습니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '4. 5일차｜나치 폭포와 카쓰우라',
        title: '5일차｜나치와 카쓰우라, 체력에 맞춘 산책 구간 선택',
        paragraphs: [
          '[나치 대사와 나치 폭포 도보 코스](https://visitwakayama.jp/en/itineraries/detail_34.html) 방문 시 다이몬자카 돌계단 전체를 오르기보다 상부 주차장을 활용해 완만한 구간을 걷고, 저녁에는 카쓰우라에서 신선한 참치 요리를 즐기세요.',
        ],
      },
      {
        type: 'section',
        id: 'day-6-7',
        tocLabel: '5. 6~7일차｜시라하마 해변과 오사카 복귀',
        title: '6~7일차｜시라하마에서 바다를 보고 오사카로 복귀',
        paragraphs: [
          '6일차에는 난키 해안을 따라 시라하마로 이동해 바닷가를 산책하고, 7일차 아침 식사 후 여유 있게 오사카로 돌아와 주유 및 반납을 마칩니다.',
        ],
      },
    ],
  },
  {
    slug: 'winter-east-hokkaido-snow',
    seasonBadge: '겨울 · 설경',
    cardLocation: '일본 · 홋카이도 도동｜겨울 · 15일 · 3인',
    title: '열닷새를 비워 두고, 도동의 눈 풍경이 렌즈에 들어오길 기다리다',
    summary:
      '눈길 운전 경험이 있고 기상 변화에 맞춰 일정을 조정할 수 있는 촬영 여행자 3인을 위한 코스. 구시로·아칸·가와유·우토로·아바시리를 거점으로 촬영일과 예비일을 확보합니다.',
    author: 'TrustGo 드라이브 에디토리얼 팀',
    updatedAt: '2026-11-30',
    updatedAtLabel: '최종 업데이트: 2026. 11. 30.',
    heroImage: '/images/articles/japan-winter-east-hokkaido.jpg',
    days: '15일',
    travelers: '사진 촬영 동료 3인',
    routeSummary: '구시로―아칸―마슈／가와유―시레토코―아바시리―메만베쓰',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 코스 및 권장 대상',
        title: '코스 개요 및 적합한 여행자',
        paragraphs: [
          '[겨울철 눈길 운전 경험](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/)이 풍부하고 날씨에 따른 일정 변경을 수용할 수 있는 분들에게만 적합한 15일 장기 렌트 코스입니다. 구시로 3박, [아칸호](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/) 3박, 가와유·데시카가 3박, [우토로](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/) 3박, [아바시리](https://www.japan.travel/en/spot/2148/) 2박으로 각 거점마다 촬영일과 기상 예비일을 둡니다.',
        ],
      },
      {
        type: 'search-box',
        id: 'search-cars',
        config: {
          pickupPoiId: 'poi-airport-cts',
          pickupStoreCode: 'CTS02',
          pickupLabels: HOKKAIDO_PICKUP_LABELS,
          defaultRentalDays: 5,
          heading: '홋카이도 출발 · 스노우 타이어 장착 SUV 검색',
          subtext: '신치토세 공항(CTS) 인수가 미리 설정되어 있으며 겨울용 타이어와 넓은 적재 공간을 갖춘 SUV를 고를 수 있습니다.',
        },
      },
      {
        type: 'section',
        id: 'day-1-3',
        tocLabel: '2. 1~3일차｜구시로 거점',
        title: '1~3일차｜구시로를 베이스로 장비 점검 및 습원 촬영',
        paragraphs: [
          '첫날은 카메라 가방과 삼각대가 후방 시야를 가리지 않도록 적재하고 차량에 익숙해지는 시간으로 씁니다. 이튿날 구시로 습원 전망대를 방문하고 3일차는 기상 예비일로 남겨 둡니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-4-6',
        tocLabel: '3. 4~6일차｜아칸호 3박',
        title: '4~6일차｜아칸호 온천에서 3박 연박',
        paragraphs: [
          '낮 시간대에 [아칸호](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)로 이동해 3박 동안 맑은 날 설경 촬영, 온천 휴식, 기상 예비일을 여유 있게 배분합니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-7-9',
        tocLabel: '4. 7~9일차｜마슈·굿샤로·가와유',
        title: '7~9일차｜마슈호·굿샤로호 및 가와유 온천',
        paragraphs: [
          '가와유 또는 데시카가에 3박하며 [마슈호와 굿샤로호](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)를 서로 다른 날에 촬영합니다. 실내 진입 전 렌즈 결로 방지용 지퍼백과 예비 배터리를 꼭 챙기세요.',
        ],
      },
      {
        type: 'section',
        id: 'day-10-12',
        tocLabel: '5. 10~12일차｜우토로와 시레토코',
        title: '10~12일차｜우토로 및 시레토코 해안',
        paragraphs: [
          '겨울철 통행이 금지되는 시레토코 고개는 피하고 [개방된 간선도로로 우토로](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/)에 진입하며, 사전 확인된 현지 가이드 투어를 활용합니다.',
        ],
      },
      {
        type: 'section',
        id: 'day-13-15',
        tocLabel: '6. 13~15일차｜아바시리 및 반납',
        title: '13~15일차｜아바시리 체류 및 메만베쓰 반납',
        paragraphs: [
          '13일차 낮에 [아바시리](https://www.japan.travel/en/spot/2148/)로 이동해 2박하며 유빙 체험이나 박물관을 둘러보고, 15일차에 여유 있게 주유 및 차량 반납을 마칩니다.',
        ],
      },
      {
        type: 'section',
        id: 'winter-tips',
        tocLabel: '7. 눈길 운전 및 방한 패킹',
        title: '눈길 안전 운전 수칙과 겨울 촬영 장비',
        paragraphs: [
          '매일 출발 전 차량 지붕과 유리창, 라이트의 눈을 치우고 [빙판길 및 눈길](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/)에서는 충분한 차간 거리를 유지하세요. 방수 방활 부츠, 보온 장갑, 터치 이너 장갑, 스노우 브러시를 준비하는 것이 중요합니다.',
        ],
      },
    ],
  },
];
