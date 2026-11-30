import type { ArticlesHubCopy, PromotionalArticle } from './types';

export const FUKUOKA_PICKUP_LABELS = {
  zh: '福岡機場 (FUK)',
  en: 'Fukuoka Airport (FUK)',
  ja: '福岡空港 (FUK)',
  es: 'Aeropuerto de Fukuoka (FUK)',
  ko: '후쿠오카 공항 (FUK)',
} as const;

export const TOKYO_PICKUP_LABELS = {
  zh: '東京站',
  en: 'Tokyo Station',
  ja: '東京駅',
  es: 'Estación de Tokio',
  ko: '도쿄역',
} as const;

export const OSAKA_PICKUP_LABELS = {
  zh: '關西國際機場 (KIX)',
  en: 'Kansai International Airport (KIX)',
  ja: '関西国際空港 (KIX)',
  es: 'Aeropuerto Internacional de Kansai (KIX)',
  ko: '간사이 국제공항 (KIX)',
} as const;

export const HOKKAIDO_PICKUP_LABELS = {
  zh: '新千歲機場 (CTS)',
  en: 'New Chitose Airport (CTS)',
  ja: '新千歳空港 (CTS)',
  es: 'Nuevo Aeropuerto de Chitose (CTS)',
  ko: '신치토세 공항 (CTS)',
} as const;

export const hubCopyZhEn: Record<'zh' | 'en', ArticlesHubCopy> = {
  zh: {
    hubTitle: '自駕靈感與實用攻略',
    hubSubtitle: '探索精選自駕路線、選車打包與目的地實用指南，輕鬆規劃下一段公路旅行。',
    homeSectionTitle: '自駕靈感 · 精選實用攻略',
    homeSectionSubtitle: '從經典風景路線、車型行李規劃到當地取還車貼士，助您安心啟程。',
    exploreAllCta: '查看全部攻略',
    readArticleCta: '閱讀攻略',
    tocHeading: '本篇目錄',
    breadcrumbHome: '首頁',
    breadcrumbArticles: '自駕攻略',
    relatedArticlesHeading: '更多自駕實用攻略',
    hubSearchHeading: '立即搜尋自駕車輛',
    hubSearchSubtext: '選擇取還車地點與日期，預訂前清楚查看價格明細、保障範圍與免費取消期限。',
    authorLabel: '作者',
    tableHeaders: {
      season: '主題',
      days: '天數',
      travelers: '參與者',
      route: '路線',
      action: '攻略詳情',
    },
  },
  en: {
    hubTitle: 'Road Trip Guides & Inspiration',
    hubSubtitle:
      'Explore curated self-drive routes, vehicle sizing tips, and practical destination guides for your next journey.',
    homeSectionTitle: 'Road Trip Inspiration & Practical Guides',
    homeSectionSubtitle:
      'From scenic routes and luggage planning to local pick-up tips, everything you need before hitting the road.',
    exploreAllCta: 'View All Guides',
    readArticleCta: 'Read Guide',
    tocHeading: 'On this page',
    breadcrumbHome: 'Home',
    breadcrumbArticles: 'Road Trip Guides',
    relatedArticlesHeading: 'More Road Trip Guides',
    hubSearchHeading: 'Search Rental Cars',
    hubSearchSubtext:
      'Compare itemized rates, coverage options, and free cancellation deadlines before you book.',
    authorLabel: 'By',
    tableHeaders: {
      season: 'Topic',
      days: 'Days',
      travelers: 'Travelers',
      route: 'Route',
      action: 'Guide',
    },
  },
};

export const articlesZh: PromotionalArticle[] = [
  {
    slug: 'spring-fukuoka-itoshima-karatsu',
    seasonBadge: '春・賞櫻',
    cardLocation: '日本・福岡／佐賀｜春季・3天・2人',
    title: '沿著海走，去唐津等一場春天',
    summary:
      '適合兩位住青年旅舍、只帶背包或登機箱的旅客。福岡取還車，串聯糸島海岸與唐津城賞櫻，三天短租少換住宿、少繞路。',
    author: 'TrustGo 自駕編輯部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最後更新：2026年11月30日',
    heroImage: '/images/articles/japan-spring-fukuoka-karatsu.jpg',
    days: '3天',
    travelers: '青旅旅客2人',
    routeSummary: '福岡―糸島―唐津／呼子―福岡',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 先這樣安排',
        title: '先這樣安排',
        paragraphs: [
          '適合兩位住青年旅舍、只帶背包或登機箱的旅客。福岡取還車，第一晚住[糸島](https://www.japan.travel/en/spot/778/)或福岡西側，第二晚住唐津；路線是福岡→糸島→[唐津、呼子](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/)→福岡。賞櫻以[唐津城](https://www.japan.travel/en/spot/762/)周邊為重點，糸島則看海。櫻花每年開得早晚不同，先看花況，再決定哪一天把時間留給唐津。三天短租的重點是少換住宿、少繞路，不必把每個海灘都排進去。',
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
          heading: '從福岡出發・搜尋 3 天沿海自駕車輛',
          subtext: '已預填福岡機場取還車，可按出發日期查詢後車廂空間合適的車型。',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. 第1天｜取車、糸島海岸',
        title: '第1天｜取車、糸島海岸',
        paragraphs: [
          '如果抵達福岡後還要逛市區，等真正出城那天再取車，租期才划算。訂車前先確認兩件行李能否放進後車廂、青旅是否有停車位，以及還車門店的營業時間。取車時拍車身與油量、設定導航，再往[糸島](https://www.japan.travel/en/spot/778/)走。午後只選兩站：[櫻井二見浦](https://www.japan.travel/en/spot/778/)看海與夫婦岩，另選一處有正式停車位的海岸或咖啡店；每站預留走路和拍照時間。晚餐可選糸島海鮮，住宿選糸島或福岡西側，訂房時把停車費一起算進總預算。海邊風大，薄外套放在副駕附近，比塞在行李箱底更實用。',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. 第2天｜唐津賞櫻，再看要不要去呼子',
        title: '第2天｜唐津賞櫻，再看要不要去呼子',
        paragraphs: [
          '早餐後沿海往唐津，先去[唐津城](https://www.japan.travel/en/spot/762/)周邊散步；若櫻花正盛，就把上午留給城邊和海景，別急著上車。中午在唐津吃海鮮，下午視天氣與體力選擇：想吃活烏賊、看港口就延伸至[呼子](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/)；更想輕鬆拍照，就留在唐津城下町和海邊。呼子不是必到站，日落前回到唐津入住，比摸黑找青旅停車位舒服。拍照可選淺色襯衫或長裙配薄針織，與櫻花和海水的顏色相襯；鞋子以能走坡道的平底鞋為主，拍照鞋另帶即可。',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. 第3天｜留足還車時間',
        title: '第3天｜留足還車時間',
        paragraphs: [
          '從唐津回福岡，上午只排一個輕鬆停靠；若航班較早，直接返程。導航時間之外，另留加油、整理車內、還車檢查和前往機場或車站的時間。短租比價要看三天合計，而非單日標價：保障、油費、過路費、住宿停車費都會影響結果。這條線租車的價值，是糸島海岸站點分散時仍能自由調整停留時間；若只看唐津城，公共交通也值得比較。',
        ],
      },
      {
        type: 'section',
        id: 'checklist',
        tocLabel: '5. 出發前清單',
        title: '出發前清單',
        paragraphs: [
          '先查駕照在日本是否具備[合法駕駛資格](https://www.japan.travel/en/plan/getting-around/cars/)，再核對取還車點、保險與道路費用。隨身帶手機支架或離線地圖、充電線、薄外套、防曬和可裝濕物的袋子；春季可能下雨，折傘也要放在車上。青旅旅客最好把行李精簡到兩件，因為小車的後車廂空間比座位數更影響舒適度。櫻花與海景都受天氣影響，把賞花當作加分項，行程才不會被花況綁住。',
        ],
      },
    ],
  },
  {
    slug: 'summer-atami-izu-fireworks',
    seasonBadge: '夏・花火',
    cardLocation: '日本・東京出發／熱海・伊豆｜夏季・5天・4人',
    title: '把伊豆的海留給白天，把花火留給夜晚',
    summary:
      '四人同行先確認熱海海上花火日期，再串聯伊東、城崎海岸、下田白沙海灘與修善寺溫泉，白天看海、夜晚看花火。',
    author: 'TrustGo 自駕編輯部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最後更新：2026年11月30日',
    heroImage: '/images/articles/japan-summer-atami-izu.jpg',
    days: '5天',
    travelers: '兩對情侶4人',
    routeSummary: '東京出發；熱海取車―伊豆半島―熱海還車',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 先訂花火夜，再排公路線',
        title: '先訂花火夜，再排公路線',
        paragraphs: [
          '四人先確認[熱海海上花火](https://www.ataminews.gr.jp/event/8)的官方日期，再訂熱海那一晚的住宿；若場次臨時變動，[伊豆段](https://www.japan.travel/national-parks/parks/fuji-hakone-izu/how-to-get-there/)的順序也要跟著調整。從東京乘鐵路到熱海，在熱海取還車，可省去東京市區開車與停車。五天走熱海→伊東→[下田](https://www.japan.travel/en/spot/2036/)→[修善寺](https://www.japan.travel/en/spot/2040/)→熱海，建議伊東一晚、下田一晚、修善寺一晚、熱海一晚。花火夜住在步行可到觀賞區、或交通方便的地方，車當晚停在住宿或已確認的停車場。',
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
          heading: '東京・關東出發｜搜尋 5 天 4 人寬敞車型',
          subtext: '四人加四件行李建議選擇後車廂充裕的 SUV 或休旅車型，預訂前可核對行李容量。',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. 第1天｜熱海取車，先到伊東',
        title: '第1天｜熱海取車，先到伊東',
        paragraphs: [
          '四人加四件行李，選車不能只看「五座」兩字；訂車前核對行李廂尺寸，盡量用軟包或中型箱，避免大箱把後窗遮住。取車時確認駕駛人資格、保障、停車及還車規則。第一天沿東海岸去伊東，不用急著直奔下田。午後可在海邊散步，晚餐吃當地魚料理；住伊東或[城崎海岸](https://www.japan.travel/en/spot/163/)周邊，先確認住宿停車位。夏天把長車程放在白天，遇到海景也只在合法停車處停靠。',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. 第2天｜城崎海岸、下田海灘',
        title: '第2天｜城崎海岸、下田海灘',
        paragraphs: [
          '早上走[城崎海岸](https://www.japan.travel/en/spot/163/)適合自己的短段步道，想看門脇吊橋要穿防滑鞋，別穿拖鞋走岩地。午前往[下田](https://www.japan.travel/en/spot/2036/)，下午在白沙海灘和[佩里路](https://www.japan.travel/en/spot/164/)之間二選一：想玩水就把換衣、沖洗和停車時間算進去；想拍街景就留在下田市區。海鮮可留到晚餐吃，避免午餐後又趕長途。住下田或附近海岸，提前查住宿是否供應停車、是否能洗曬泳衣。海邊拍照可用淺色亞麻、藍白配色或簡單洋裝；真正下水要換防曬泳衣和好走的涼鞋。',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. 第3天｜從海岸轉進修善寺',
        title: '第3天｜從海岸轉進修善寺',
        paragraphs: [
          '從下田往[修善寺](https://www.japan.travel/en/spot/2040/)走，這天以移動和溫泉小鎮為主，不再加一圈西伊豆。途中每隔一段時間找服務區或便利店休息，山路轉彎多，容易暈車的人坐前排並準備暈車用品。到修善寺後停好車，用步行看竹林小徑、溫泉街，晚餐選旅館料理或在鎮上用餐；住宿選修善寺溫泉區或出入方便的周邊，核對入住時間與停車。拍照可換柔和大地色或透氣長裙，車內留一套乾爽衣服，從海邊轉到溫泉不會手忙腳亂。',
        ],
      },
      {
        type: 'section',
        id: 'day-4',
        tocLabel: '5. 第4天｜花火日，下午不再追景點',
        title: '第4天｜花火日，下午不再追景點',
        paragraphs: [
          '白天返回熱海，盡量在下午完成入住，車停妥後改用步行。先在[熱海市觀光協會官方網站](https://www.ataminews.gr.jp/event/8)看當晚觀賞區、管制和天氣資訊，再決定出門時間；不要把「開到海邊再找車位」當備案。四人可以提早吃晚餐、帶水和輕薄坐墊，夜晚看完花火走回住宿。夏天選透氣衣服，夜間海邊仍可帶薄罩衫；若穿浴衣，步行距離與鞋子舒適度比造型更重要。花火可能因天氣調整，備一個溫泉或海邊晚餐方案即可。',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '6. 第5天｜熱海還車',
        title: '第5天｜熱海還車',
        paragraphs: [
          '早餐後先收拾四人的行李，依租約加油、拍照留存車況，再按營業時間還車，回東京搭車不必與自駕塞車綁在一起。五天費用按四人分攤，但要先商量誰能合法駕駛、誰負責導航、過路費和停車如何記帳。隨車帶防曬、遮陽帽、飲水、泳衣、毛巾、濕物袋、充電線和暈車用品。花火日期、會場動線及停車規定，以當年官方公告為準。',
        ],
      },
    ],
  },
  {
    slug: 'autumn-osaka-kii-peninsula',
    seasonBadge: '秋・紅葉',
    cardLocation: '日本・大阪出發／紀伊半島｜秋季・7天・6人',
    title: '六個人，把高野山的秋色慢慢帶到海邊',
    summary:
      '專為三代六口之家設計：大阪取還車，走高野山、熊野本宮、那智勝浦到白濱海岸，山區連住、每天少換點，兼顧長輩與孩子節奏。',
    author: 'TrustGo 自駕編輯部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最後更新：2026年11月30日',
    heroImage: '/images/articles/japan-autumn-osaka-kii.jpg',
    days: '7天',
    travelers: '三代六口之家',
    routeSummary: '大阪―高野山―熊野―那智―白濱―大阪',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 先把六人的車與住宿訂對',
        title: '先把六人的車與住宿訂對',
        paragraphs: [
          '這條路線按兩位長輩、兩位家長、兩名孩子設計：大阪取還車，走高野山→[熊野本宮](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/)→那智、勝浦→白濱。七天的重點是山區連住、每天少換點。六人坐滿一輛七座車，後車廂未必還能裝六只箱；預訂前把行李尺寸和兒童座椅需求告訴租車公司，必要時考慮八座車或精簡行李。先查[日本租車須知](https://www.japan.travel/en/plan/getting-around/cars/)與孩子的實際年齡、身高和座椅規則，再訂座椅；每晚住宿都要確認停車位、房間配置和上下樓梯情況。',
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
          heading: '從大阪出發・搜尋適合家庭同行的 MPV 與休旅車',
          subtext: '已預填關西國際機場取還車，可在選車後添加兒童安全座椅並確認保障方案。',
        },
      },
      {
        type: 'section',
        id: 'day-1-2',
        tocLabel: '2. 第1―2天｜大阪到高野山，紅葉慢慢看',
        title: '第1―2天｜大阪到高野山，紅葉慢慢看',
        paragraphs: [
          '第一天在大阪取車後，安排白天上山；山路彎多，別在晚餐前又塞進遠方景點。高野山住兩晚，可選寺院宿坊或有停車位的旅館，訂房時問清楚晚餐時間和六人能否同住。第二天只排金剛峯寺、壇上伽藍或奧之院中的兩處，先停車再步行，長輩與孩子走累便回住宿休息。[高野山紅葉](https://visitwakayama.jp/en/stories/detail_224.html)常是全篇最有季節感的畫面，但實際見頃要看當年天氣；若葉色未到，寺院與杉木林仍值得看。晚餐可試宿坊精進料理，也可按孩子口味事先確認其他選擇。',
        ],
      },
      {
        type: 'section',
        id: 'day-3-4',
        tocLabel: '3. 第3―4天｜移往熊野本宮，保留休息日',
        title: '第3―4天｜移往熊野本宮，保留休息日',
        paragraphs: [
          '第三天是主要移動日：早餐後出發，山區路段預留比導航更寬鬆的時間，中途至少停一次洗手間與伸展。抵達[熊野本宮](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/)或川湯溫泉一帶便入住，晚上不再追景點。第四天以熊野本宮大社及附近可承受的步行段為主；一家人可以約好集合點，走得快的人多看一段，想休息的人先坐下喝茶。住宿連住兩晚，可少一次六人收拾行李。這兩天可試當地簡餐或溫泉旅館晚餐，孩子的飲食限制要在預訂時先說明。',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '4. 第5天｜那智與勝浦，按腳力選路',
        title: '第5天｜那智與勝浦，按腳力選路',
        paragraphs: [
          '那智大社、青岸渡寺、那智瀑布適合排成一天，但不要假設每個人都能走完整段大門坂。[官方那智步行路線](https://visitwakayama.jp/en/itineraries/detail_34.html)包含大量上坡石階，三代同行可以把車停在合適的停車處，選較短、較平緩的一段；先確認停車場到入口的階梯數和洗手間。下午去勝浦住一晚，晚餐可選當地海鮮或鮪魚料理。這天穿抓地力好的鞋，拍全家照可用米白、焦糖和深棕同色系外套，別為了紅葉照穿不適合走石階的鞋。',
        ],
      },
      {
        type: 'section',
        id: 'day-6-7',
        tocLabel: '5. 第6―7天｜白濱放慢，再回大阪',
        title: '第6―7天｜白濱放慢，再回大阪',
        paragraphs: [
          '第六天沿南紀海岸到白濱，山路之後換成海邊散步；只選一處海景和一段輕鬆步行，晚上住白濱。第七天早餐後返大阪，路上預留休息、加油、還車和接續交通的時間。大車七天的總費用要連同兒童座椅、保障、過路費、油費及每晚停車一起算。行李可備薄羽絨或防風外套、可增減的中層、雨具、藥品、兒童零食與水；山上比海邊冷，衣服按高野山氣溫準備，再分層脫穿。[和歌山紅葉](https://visitwakayama.jp/en/stories/detail_224.html)與沿海葉色未必同步，出發前分地區查看花況。',
        ],
      },
    ],
  },
  {
    slug: 'winter-east-hokkaido-snow',
    seasonBadge: '冬・賞雪',
    cardLocation: '日本・北海道道東｜冬季・15天・3人',
    title: '留十五天，等道東的雪慢慢入鏡',
    summary:
      '適合具雪地駕駛經驗、能接受因天氣改行程的攝影旅人。以釧路、阿寒、川湯、宇登呂與網走為基地，每個據點預留拍攝日與天氣機動日。',
    author: 'TrustGo 自駕編輯部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最後更新：2026年11月30日',
    heroImage: '/images/articles/japan-winter-east-hokkaido.jpg',
    days: '15天',
    travelers: '攝影同事3人',
    routeSummary: '釧路―阿寒―摩周／川湯―知床―網走―女滿別',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 路線與適用人群',
        title: '路線與適用人群',
        paragraphs: [
          '這篇只適合具[雪地駕駛經驗](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/)、能接受因天氣改行程的人群。釧路取車，依序住釧路3晚、[阿寒](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)3晚、川湯或弟子屈3晚、[宇登呂](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/)3晚、[網走](https://www.japan.travel/en/spot/2148/)2晚，第15天在女滿別一帶還車。長租的目的不是每天跑更遠，而是在每個基地有一個拍攝日、一個機動日。預訂前確認三人駕照資格、冬胎及冬季配備、保障範圍、器材能否安全放進後車廂，以及女滿別異地還車是否可訂、費用多少。',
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
          heading: '北海道出發・搜尋配備雪地胎的 SUV 車型',
          subtext: '已預填北海道新千歲機場取還車，冬季行車建議優先篩選含雪地胎與充裕行李空間的車型。',
        },
      },
      {
        type: 'section',
        id: 'day-1-3',
        tocLabel: '2. 第1―3天｜釧路當基地',
        title: '第1―3天｜釧路當基地',
        paragraphs: [
          '第一天取車後只做採買與熟悉車況：把相機包、腳架和行李實際裝車，腳架固定好，別擋住後窗或放在會滑動的座位上。第二天安排釧路濕原一處觀景點，第三天留給市區、天氣機動或補拍；拍鳥與野生動物只在允許區域觀察，不為追鏡頭在道路上急停。住宿選釧路站周邊或有停車位的市區飯店，早晚出入與用餐方便。可吃和商市場的海鮮丼、爐端燒，也可到便利店備些熱飲與車上零食。清晨光線好，但若結冰或能見度差，寧可放棄日出車程。',
        ],
      },
      {
        type: 'section',
        id: 'day-4-6',
        tocLabel: '3. 第4―6天｜阿寒湖連住三晚',
        title: '第4―6天｜阿寒湖連住三晚',
        paragraphs: [
          '從釧路往[阿寒湖](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)的移動放在白天，出發前查當日預報、道路管制和加油點；到阿寒後先入住，再沿湖畔活動。三晚中選一晚泡溫泉、一個天氣好日到開放區域拍雪景，另一天當備用，不把車每天開到很遠。住阿寒湖溫泉街能少一段夜間往返；晚餐可選溫泉旅館套餐或鎮上的熱食。雪景出片適合酒紅、深綠或奶白色外套，但內層仍要以排汗、保暖和防風為主；手套與帽子不能只為照片好看。',
        ],
      },
      {
        type: 'section',
        id: 'day-7-9',
        tocLabel: '4. 第7―9天｜摩周、屈斜路、川湯',
        title: '第7―9天｜摩周、屈斜路、川湯',
        paragraphs: [
          '住川湯或弟子屈三晚，將[摩周湖、屈斜路湖](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)與周邊觀景點分成不同天；每天只選一個主要拍攝區，再按道路狀況加一個近點。冬季湖面、霧和能見度變化大，看不到遠景也不要硬趕下一處。住宿選可停車且晚餐便利的區域，部分偏遠餐廳可能提早關門，最好在白天確認用餐選擇。這一段的車上備水、食物、充電寶、保溫杯與紙本住宿地址；鏡頭由室外進室內可先放入密封袋減少結露，相機電池保暖放在貼身口袋。',
        ],
      },
      {
        type: 'section',
        id: 'day-10-12',
        tocLabel: '5. 第10―12天｜宇登呂與知床',
        title: '第10―12天｜宇登呂與知床',
        paragraphs: [
          '往宇登呂走[知床西側可通行的主要道路](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/)，冬季封閉的知床峠不列入導航，也不要因為地圖顯示近就試走。三晚安排一個已確認營運的當地導覽或觀景活動，其餘保留天氣備案；冬季景點可能需跟團或受管制，先向官方遊客中心和業者確認。流冰能否靠岸、野生動物是否出現都不保證。住宇登呂的好處是活動集合和晚餐集中，惡劣天氣能留在住宿而不必每天遠行；可吃當地海鮮或熱食。清晨拍照前先看路況，夜間不安排跨區移動。',
        ],
      },
      {
        type: 'section',
        id: 'day-13-15',
        tocLabel: '6. 第13―15天｜網走、女滿別還車',
        title: '第13―15天｜網走、女滿別還車',
        paragraphs: [
          '第13天白天往[網走](https://www.japan.travel/en/spot/2148/)，第14天視海況選流冰相關體驗、博物館或市區散步；把其中一天留給天氣變動，不要把航班接在長距離雪地駕駛後。網走住兩晚，選附停車位、去女滿別機場順路的住宿。第15天按租約補油、清理車內、提早到門店還車。十五天的預算要算完整：冬季車型與配備、保障、油費、住宿停車、可能的活動預約與異地還車費，三人分攤前先說清楚誰是登記駕駛。',
        ],
      },
      {
        type: 'section',
        id: 'winter-tips',
        tocLabel: '7. 雪地開車與穿搭打包',
        title: '雪地開車與穿搭打包',
        paragraphs: [
          '每天開車前清除車頂、車窗和燈具積雪，確認視線；[冰雪路面](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/)放慢速度、拉大車距、避免急煞與急轉，遇到暴雪或封路就取消當日長程。絕不在不安全路肩停車拍照，車外活動也要看風寒和步道開放情況。衣物採排汗內層、保暖中層、防風防水外層，配防滑防水靴、厚襪、保暖手套和備用手套；攝影者可帶觸控內手套、鏡頭布、備用電池、記憶卡、保溫杯與小型雪刷。拍照服裝在安全保暖之後再選顏色，這比單純「穿得像雪地大片」重要。',
        ],
      },
    ],
  },
];

export const articlesEn: PromotionalArticle[] = [
  {
    slug: 'spring-fukuoka-itoshima-karatsu',
    seasonBadge: 'Spring · Cherry Blossoms',
    cardLocation: 'Japan · Fukuoka / Saga | Spring · 3 Days · 2 Travelers',
    title: 'Follow the Coast to Karatsu and Wait for Spring',
    summary:
      'Designed for two hostel travelers with light carry-ons. Pick up and return in Fukuoka, linking the Itoshima coastline with cherry blossoms around Karatsu Castle.',
    author: 'TrustGo Editorial Team',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Updated Nov 30, 2026',
    heroImage: '/images/articles/japan-spring-fukuoka-karatsu.jpg',
    days: '3 Days',
    travelers: '2 Hostel Travelers',
    routeSummary: 'Fukuoka — Itoshima — Karatsu / Yobuko — Fukuoka',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Route Overview',
        title: 'Plan It This Way First',
        paragraphs: [
          'Ideal for two hostel travelers carrying only backpacks or cabin-size suitcases. Pick up and return your car in Fukuoka, spending Night 1 in [Itoshima](https://www.japan.travel/en/spot/778/) or western Fukuoka and Night 2 in Karatsu along the Fukuoka → Itoshima → [Karatsu / Yobuko](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/) → Fukuoka route. Focus on [Karatsu Castle](https://www.japan.travel/en/spot/762/) for cherry blossoms and Itoshima for coastal scenery. Since bloom dates shift each year, check the forecast first before deciding which day to dedicate to Karatsu. The key to a smooth 3-day short rental is fewer hotel changes and fewer detours — no need to cram every beach into the schedule.',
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
          heading: 'Start in Fukuoka · Search 3-Day Coastal Rental Cars',
          subtext:
            'Pre-filled with Fukuoka Airport pick-up so you can compare compact vehicles and trunk space for a 3-day drive.',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. Day 1 | Pick-up & Itoshima Coast',
        title: 'Day 1 | Pick-up & Itoshima Coast',
        paragraphs: [
          'If you plan to explore downtown Fukuoka after landing, wait until the day you actually leave the city to pick up the car for better value. Before booking, confirm that two bags fit inside the trunk, whether your hostel offers parking, and the return depot opening hours. At pick-up, photograph the car body and fuel level, set your navigation, and head toward [Itoshima](https://www.japan.travel/en/spot/778/). Pick just two afternoon stops: [Sakurai Futamigaura](https://www.japan.travel/en/spot/778/) for ocean views and the Wedded Rocks, plus one coastal spot or café with official parking. Leave time for walking and photos at each stop. Enjoy Itoshima seafood for dinner, stay in Itoshima or western Fukuoka, and include overnight parking fees in your budget. Keep a light windbreaker near the front seat for the coastal breeze.',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. Day 2 | Karatsu Blossoms & Optional Yobuko',
        title: 'Day 2 | Karatsu Blossoms & Optional Yobuko',
        paragraphs: [
          'Drive along the coast toward Karatsu after breakfast and start with a walk around [Karatsu Castle](https://www.japan.travel/en/spot/762/). If the cherry blossoms are in full bloom, give the morning to the castle grounds and sea views without rushing back into the car. Have seafood lunch in Karatsu, then decide your afternoon based on weather and energy: extend to [Yobuko](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/) for fresh squid and harbor views, or stay around Karatsu castle town and the beach for a relaxed afternoon. Yobuko is optional — checking into your Karatsu stay before sunset is far more comfortable than searching for hostel parking after dark. Light-colored shirts or long skirts with a thin knit pair well with cherry blossoms and ocean blues; wear flat shoes for sloped paths.',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. Day 3 | Leave Buffer Time for Return',
        title: 'Day 3 | Leave Buffer Time for Return',
        paragraphs: [
          'Head back from Karatsu to Fukuoka with at most one relaxed morning stop, or drive straight back if catching an early flight. Beyond driving time, reserve buffer time for refueling, tidying the cabin, return inspection, and transferring to the airport or station. Compare 3-day total charges rather than daily base rates alone — coverage, fuel, tolls, and overnight parking all affect the real total. Renting a car shines on this route because Itoshima stops are spread out along the coast; if you only plan to visit Karatsu Castle, public transit is also worth comparing.',
        ],
      },
      {
        type: 'section',
        id: 'checklist',
        tocLabel: '5. Pre-Trip Checklist',
        title: 'Pre-Trip Checklist',
        paragraphs: [
          'Verify your [driving eligibility and required permits in Japan](https://www.japan.travel/en/plan/getting-around/cars/) first, then double-check pick-up/return depots, insurance coverage, and toll rules. Pack a phone mount or offline maps, charging cables, a light jacket, sunscreen, a wet bag, and a folding umbrella for spring showers. Hostel travelers should keep luggage to two compact bags, as trunk space affects comfort more than seat count in compact cars. Treat cherry blossoms as a bonus so changing weather never derails your trip.',
        ],
      },
    ],
  },
  {
    slug: 'summer-atami-izu-fireworks',
    seasonBadge: 'Summer · Fireworks',
    cardLocation: 'Japan · From Tokyo / Atami & Izu | Summer · 5 Days · 4 Travelers',
    title: 'Save Izu’s Ocean for the Day and Atami’s Fireworks for the Night',
    summary:
      'Confirm the official Atami Marine Fireworks date first, then loop through Ito, Jogasaki Coast, Shimoda beaches, and Shuzenji Onsen over 5 days for four travelers.',
    author: 'TrustGo Editorial Team',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Updated Nov 30, 2026',
    heroImage: '/images/articles/japan-summer-atami-izu.jpg',
    days: '5 Days',
    travelers: '2 Couples (4 Travelers)',
    routeSummary: 'From Tokyo; Atami Pick-up — Izu Peninsula — Atami Return',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Lock In Fireworks Night First',
        title: 'Lock In Fireworks Night Before Ordering the Route',
        paragraphs: [
          'Confirm the official [Atami Marine Fireworks](https://www.ataminews.gr.jp/event/8) schedule first and book your Atami stay for that night; if the event date shifts, adjust the [Izu Peninsula](https://www.japan.travel/national-parks/parks/fuji-hakone-izu/how-to-get-there/) loop order accordingly. Taking the train from Tokyo to pick up and return the car in Atami saves you from central Tokyo traffic and parking. Over 5 days, follow Atami → Ito → [Shimoda](https://www.japan.travel/en/spot/2036/) → [Shuzenji](https://www.japan.travel/en/spot/2040/) → Atami with one night each in Ito, Shimoda, Shuzenji, and Atami. On fireworks night, stay within walking distance or easy transit of the viewing waterfront and leave the car parked at your hotel or a confirmed lot.',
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
          heading: 'Tokyo & Kanto Departure · Search 5-Day SUVs & MPVs for 4',
          subtext:
            'For four adults with four bags, compare SUVs or MPVs with generous cargo space so luggage never blocks the rear window.',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. Day 1 | Pick-up & East Coast to Ito',
        title: 'Day 1 | Pick-up & East Coast to Ito',
        paragraphs: [
          'With four adults and four pieces of luggage, do not rely on a “5-seater” label alone; check trunk capacity before booking and favor soft duffels or medium suitcases so the rear view stays clear. At pick-up, review driver eligibility, coverage, parking, and return rules. Drive down the east coast to Ito on Day 1 rather than rushing all the way to Shimoda. Stroll by the sea in the afternoon, enjoy local fish for dinner, and confirm hotel parking around Ito or [Jogasaki Coast](https://www.japan.travel/en/spot/163/). Keep longer drives in daylight and only pull over at legal viewpoints.',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. Day 2 | Jogasaki Coast & Shimoda Beaches',
        title: 'Day 2 | Jogasaki Coast & Shimoda Beaches',
        paragraphs: [
          'Walk a comfortable section of the [Jogasaki Coast](https://www.japan.travel/en/spot/163/) trail in the morning — wear non-slip shoes rather than flip-flops on the rocky path to Kadowaki Suspension Bridge. Head to [Shimoda](https://www.japan.travel/en/spot/2036/) around midday and choose between the white-sand beaches or [Perry Road](https://www.japan.travel/en/spot/164/) in the afternoon: if swimming, factor in changing, showers, and parking time; if photographing historic streets, stay in town. Save your big seafood meal for dinner and check ahead that your Shimoda accommodation provides parking and space to dry swimwear.',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. Day 3 | Coastline to Shuzenji Onsen',
        title: 'Day 3 | Coastline to Shuzenji Onsen',
        paragraphs: [
          'Drive inland from Shimoda to [Shuzenji](https://www.japan.travel/en/spot/2040/), dedicating the day to the mountain transfer and hot-spring town rather than tacking on a West Izu detour. Take regular breaks at rest stops along winding mountain roads, and let anyone prone to motion sickness sit up front. Once parked in Shuzenji, explore the bamboo grove path and onsen streets on foot, then enjoy ryokan dining or local restaurants. Keep a fresh change of clothes in the cabin for an easy transition from beach to hot-spring town.',
        ],
      },
      {
        type: 'section',
        id: 'day-4',
        tocLabel: '5. Day 4 | Fireworks Day in Atami',
        title: 'Day 4 | Fireworks Day — Slow Down the Afternoon',
        paragraphs: [
          'Return to Atami during the day and check in by mid-afternoon so you can park the car and explore on foot. Check the [official Atami fireworks page](https://www.ataminews.gr.jp/event/8) for viewing zones, traffic controls, and weather updates before heading out — never count on finding last-minute seaside parking at dusk. Have an early dinner, bring water and light seat mats, and walk back to your hotel after the display. If wearing yukata, prioritize walking distance and comfortable footwear over styling.',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '6. Day 5 | Refuel & Return',
        title: 'Day 5 | Refuel & Return',
        paragraphs: [
          'Pack all four travelers’ bags after breakfast, refuel according to your rental agreement, photograph the vehicle condition, and return within depot hours. Agree in advance on registered drivers, navigation duties, and how to split 5-day rental, toll, fuel, and parking costs among the four of you. Always verify the current year’s official Atami fireworks dates and traffic rules before departure.',
        ],
      },
    ],
  },
  {
    slug: 'autumn-osaka-kii-peninsula',
    seasonBadge: 'Autumn · Foliage',
    cardLocation: 'Japan · From Osaka / Kii Peninsula | Autumn · 7 Days · 6 Travelers',
    title: 'Six Travelers, Bringing Koyasan’s Autumn Colors Down to the Sea',
    summary:
      'Crafted for a three-generation family of six: pick up and return in Osaka, linking Koyasan, Kumano Hongu, Nachi-Katsuura, and Shirahama with multi-night stays.',
    author: 'TrustGo Editorial Team',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Updated Nov 30, 2026',
    heroImage: '/images/articles/japan-autumn-osaka-kii.jpg',
    days: '7 Days',
    travelers: 'Family of 6 (3 Generations)',
    routeSummary: 'Osaka — Koyasan — Kumano — Nachi — Shirahama — Osaka',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Size the Vehicle & Stays for Six',
        title: 'Get the Vehicle and Lodging Right for Six First',
        paragraphs: [
          'Designed for two grandparents, two parents, and two children: pick up and return in Osaka, following Koyasan → [Kumano Hongu](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/) → Nachi / Katsuura → Shirahama. The secret to a comfortable 7-day family trip is two-night mountain stays and fewer daily hotel changes. Six people filling a 7-seat vehicle rarely leaves room for six large suitcases — check [Japan car rental rules](https://www.japan.travel/en/plan/getting-around/cars/), luggage capacity, and child seat requirements before booking, and consider an 8-seater or lighter bags. Verify each child’s age and height for child seats, and confirm parking, room layout, and stairs at every accommodation.',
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
          heading: 'Start in Osaka · Search Family MPVs & 7/8-Seat Vehicles',
          subtext:
            'Pre-filled with Kansai International Airport (KIX). Add child seats and review full coverage details on the next step.',
        },
      },
      {
        type: 'section',
        id: 'day-1-2',
        tocLabel: '2. Days 1–2 | Osaka to Koyasan Foliage',
        title: 'Days 1–2 | Osaka to Koyasan — Unhurried Autumn Leaves',
        paragraphs: [
          'Pick up your vehicle in Osaka on Day 1 and drive up the mountain in daylight; winding mountain roads mean you should avoid squeezing in distant stops before dinner. Stay two nights in Koyasan at a temple lodging (shukubo) or hotel with parking, confirming dinner times and family room arrangements in advance. On Day 2, pick just two highlights among Kongobuji, Danjo Garan, and Okunoin — park first, walk at an easy pace, and let grandparents and kids rest whenever needed. [Koyasan’s autumn foliage](https://visitwakayama.jp/en/stories/detail_224.html) is often the most atmospheric sight of the trip, and even if peak colors shift with the weather, the cedar forests and temple precincts remain unforgettable.',
        ],
      },
      {
        type: 'section',
        id: 'day-3-4',
        tocLabel: '3. Days 3–4 | Kumano Hongu & Rest Day',
        title: 'Days 3–4 | Transfer to Kumano Hongu with a Restful Pace',
        paragraphs: [
          'Day 3 is your main mountain transfer: leave after breakfast, allow extra time beyond GPS estimates, and stop at least once for restrooms and stretching. Check into [Kumano Hongu](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/) or Kawayu Onsen and skip evening sightseeing. Spend Day 4 around Kumano Hongu Taisha and gentle walking sections nearby; set a family meeting point so faster walkers can explore a bit further while others enjoy tea. Staying two consecutive nights saves a full round of packing for six people.',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '4. Day 5 | Nachi Falls & Katsuura Coast',
        title: 'Day 5 | Nachi & Katsuura — Choose Paths by Stamina',
        paragraphs: [
          'Nachi Taisha, Seiganto-ji, and Nachi Falls fit well into one day, but do not assume everyone should climb the full Daimonzaka stone staircase. The [official Nachi walking route](https://visitwakayama.jp/en/itineraries/detail_34.html) includes long uphill stone steps, so with three generations, park closer to the upper access points and choose shorter, gentler walking segments after checking step counts and restrooms. Drive to Katsuura in the afternoon for an overnight stay and fresh local tuna dinner. Wear grippy walking shoes rather than stiff dress shoes on stone steps.',
        ],
      },
      {
        type: 'section',
        id: 'day-6-7',
        tocLabel: '5. Days 6–7 | Shirahama Coast & Return to Osaka',
        title: 'Days 6–7 | Slow Down in Shirahama, Then Return to Osaka',
        paragraphs: [
          'Follow the Nanki coastline to Shirahama on Day 6, trading mountain roads for a gentle seaside stroll and one scenic viewpoint before an overnight stay. Return to Osaka after breakfast on Day 7 with ample buffer for rest areas, refueling, vehicle inspection, and onward transit. Budget for the full 7-day large-vehicle total including child seats, coverage, tolls, fuel, and nightly parking, and pack layered warm clothing since Koyasan is noticeably cooler than the coast.',
        ],
      },
    ],
  },
  {
    slug: 'winter-east-hokkaido-snow',
    seasonBadge: 'Winter · Snowscapes',
    cardLocation: 'Japan · East Hokkaido | Winter · 15 Days · 3 Travelers',
    title: 'Set Aside Fifteen Days and Let East Hokkaido’s Snow Enter the Frame',
    summary:
      'For drivers experienced in snow who build weather flexibility into their schedule. Base yourself in Kushiro, Akan, Kawayu, Utoro, and Abashiri with dedicated shooting and buffer days.',
    author: 'TrustGo Editorial Team',
    updatedAt: '2026-11-30',
    updatedAtLabel: 'Updated Nov 30, 2026',
    heroImage: '/images/articles/japan-winter-east-hokkaido.jpg',
    days: '15 Days',
    travelers: '3 Photography Colleagues',
    routeSummary: 'Kushiro — Akan — Mashu / Kawayu — Shiretoko — Abashiri — Memanbetsu',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. Route & Who This Is For',
        title: 'Route Overview & Who This Trip Is For',
        paragraphs: [
          'This itinerary is strictly for travelers with [winter snow-driving experience](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/) who are ready to adapt plans around changing weather. Pick up in Kushiro and stay 3 nights in Kushiro, 3 nights in [Lake Akan](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/), 3 nights in Kawayu or Teshikaga, 3 nights in [Utoro](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/), and 2 nights in [Abashiri](https://www.japan.travel/en/spot/2148/), returning near Memanbetsu on Day 15. The goal of a long rental is not driving farther each day, but having one shooting day and one weather-buffer day at every base. Before booking, verify driver permits for all three travelers, winter tires and snow equipment, coverage terms, trunk space for tripods and camera bags, and one-way return availability.',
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
          heading: 'Hokkaido Departure · Search Winter-Ready SUVs',
          subtext:
            'Pre-filled with New Chitose Airport (CTS). Filter for winter tires and generous cargo space for photography gear.',
        },
      },
      {
        type: 'section',
        id: 'day-1-3',
        tocLabel: '2. Days 1–3 | Kushiro Base',
        title: 'Days 1–3 | Kushiro as Your First Base',
        paragraphs: [
          'Use Day 1 solely for stocking supplies and getting familiar with the vehicle: load camera bags, tripods, and luggage properly so nothing blocks the rear window or slides on seats. Visit one Kushiro Marsh viewpoint on Day 2 and keep Day 3 flexible for town, weather adjustments, or reshoots. Observe cranes and wildlife only from designated areas and never brake suddenly on icy roads for a photo. If black ice or poor visibility hits at dawn, skip the sunrise drive.',
        ],
      },
      {
        type: 'section',
        id: 'day-4-6',
        tocLabel: '3. Days 4–6 | Three Nights at Lake Akan',
        title: 'Days 4–6 | Three Nights at Lake Akan',
        paragraphs: [
          'Drive from Kushiro to [Lake Akan](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/) during daylight after checking forecasts, road closures, and fuel stops. Over three nights, dedicate one evening to hot springs, one clear day to lakeside snow photography, and one day as a weather buffer. Staying in Akan Onsen town minimizes night driving; layer moisture-wicking base layers, warm mid-layers, and windproof shells beneath burgundy, forest green, or cream outerwear.',
        ],
      },
      {
        type: 'section',
        id: 'day-7-9',
        tocLabel: '4. Days 7–9 | Mashu, Kussharo & Kawayu',
        title: 'Days 7–9 | Lake Mashu, Lake Kussharo & Kawayu',
        paragraphs: [
          'Base yourself in Kawayu or Teshikaga for three nights, splitting [Lake Mashu and Lake Kussharo](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/) across separate days. Winter lake fog and visibility change rapidly — never rush to the next spot if views close in. Keep water, snacks, power banks, a thermos, and printed hotel addresses in the car; place cold lenses inside a sealed bag before entering warm rooms to prevent condensation, and keep spare camera batteries in an inner pocket.',
        ],
      },
      {
        type: 'section',
        id: 'day-10-12',
        tocLabel: '5. Days 10–12 | Utoro & Shiretoko',
        title: 'Days 10–12 | Utoro & Shiretoko Coast',
        paragraphs: [
          'Take only open main highways along [western Shiretoko](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/) to Utoro — Shiretoko Pass is closed in winter and must never be attempted even if a map suggests a shortcut. Book one confirmed local guided tour or viewing activity across your three nights and keep the remaining time as weather backup. Check road conditions before any dawn shoot and avoid cross-region driving after dark.',
        ],
      },
      {
        type: 'section',
        id: 'day-13-15',
        tocLabel: '6. Days 13–15 | Abashiri & Return',
        title: 'Days 13–15 | Abashiri & Return at Memanbetsu',
        paragraphs: [
          'Drive to [Abashiri](https://www.japan.travel/en/spot/2148/) in daylight on Day 13 and choose between drift-ice experiences, museums, or town walks on Day 14 depending on sea conditions; never schedule a flight immediately after a long winter drive. Stay two nights in Abashiri with easy access toward Memanbetsu Airport, then refuel, clear snow and cabin gear, and return the vehicle early on Day 15.',
        ],
      },
      {
        type: 'section',
        id: 'winter-tips',
        tocLabel: '7. Snow Driving & Packing Gear',
        title: 'Snow Driving Discipline & Winter Packing',
        paragraphs: [
          'Clear snow from the roof, windows, and lights before every drive; on [snow and ice roads](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/), increase following distance, avoid sudden braking or steering, and cancel long drives during blizzards or road closures. Never park on unsafe road shoulders for photos. Pack waterproof non-slip boots, thermal gloves, touch-screen liner gloves, lens cloths, spare batteries, a thermos, and a compact snow brush.',
        ],
      },
    ],
  },
];
