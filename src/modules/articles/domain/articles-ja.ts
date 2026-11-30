import type { ArticlesHubCopy, PromotionalArticle } from './types';
import {
  FUKUOKA_PICKUP_LABELS,
  HOKKAIDO_PICKUP_LABELS,
  OSAKA_PICKUP_LABELS,
  TOKYO_PICKUP_LABELS,
} from './articles-zh-en';

export const hubCopyJa: ArticlesHubCopy = {
  hubTitle: 'ドライブ実用ガイド＆旅のヒント',
  hubSubtitle:
    '厳選したドライブルート、車種・荷物の選び方、目的地の現地情報をまとめてチェック。',
  homeSectionTitle: 'ドライブのヒント・厳選ガイド',
  homeSectionSubtitle:
    '定番の絶景ルートから荷室選び、現地の受取・返却のコツまで出発前にわかりやすく案内します。',
  exploreAllCta: 'すべてのガイドを見る',
  readArticleCta: 'ガイドを読む',
  tocHeading: '目次',
  breadcrumbHome: 'ホーム',
  breadcrumbArticles: 'ドライブガイド',
  relatedArticlesHeading: 'その他のドライブガイド',
  hubSearchHeading: 'レンタカーを検索',
  hubSearchSubtext: '出発地と日程を選択し、料金内訳・補償内容・無料キャンセル期限を事前に確認できます。',
  authorLabel: '著者',
  tableHeaders: {
    season: 'テーマ',
    days: '日数',
    travelers: '参加人数',
    route: 'ルート',
    action: '詳細',
  },
};

export const articlesJa: PromotionalArticle[] = [
  {
    slug: 'spring-fukuoka-itoshima-karatsu',
    seasonBadge: '春・桜',
    cardLocation: '日本・福岡／佐賀｜春・3日間・2名',
    title: '海沿いを走り、唐津で春を待つ3日間',
    summary:
      'バックパックや機内持ち込みスーツケースで旅する2名向け。福岡発着で糸島の海と唐津城の桜を巡る、宿替えの少ない3日間ショートドライブ。',
    author: 'TrustGo ドライブ編集部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最終更新日：2026年11月30日',
    heroImage: '/images/articles/japan-spring-fukuoka-karatsu.jpg',
    days: '3日間',
    travelers: 'ゲストハウス旅行者2名',
    routeSummary: '福岡―糸島―唐津／呼子―福岡',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. ルートと宿泊の組み立て方',
        title: 'まずはこう組み立てる',
        paragraphs: [
          'ゲストハウスに泊まり、バックパックや機内持ち込みサイズのスーツケースだけで旅する2名に最適なプランです。福岡で借りて福岡で返却し、1泊目は[糸島](https://www.japan.travel/en/spot/778/)または福岡西側、2泊目は唐津に宿泊。ルートは福岡→糸島→[唐津・呼子](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/)→福岡です。お花見は[唐津城](https://www.japan.travel/en/spot/762/)周辺を中心に、糸島では海景色を楽しみます。桜の開花時期は毎年変わるため、開花状況を見てから唐津に時間を割く日を決めましょう。3日間の短期レンタルでは宿替えと遠回りを減らし、すべてのビーチを詰め込まないのがコツです。',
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
          heading: '福岡出発・3日間の海沿いドライブ車両を検索',
          subtext: '福岡空港発着を事前設定済み。荷物2個がすっきり収まるコンパクトカーやSUVを比較できます。',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. 1日目｜受取・糸島海岸',
        title: '1日目｜レンタカー受取、糸島海岸へ',
        paragraphs: [
          '福岡到着後に市内観光をするなら、実際に郊外へ出る日に借りる方が無駄がありません。予約前にスーツケース2個がトランクに入るか、宿に駐車場があるか、返却店舗の営業時間を必ず確認しましょう。出発時は車体と燃料計を撮影し、ナビを設定してから[糸島](https://www.japan.travel/en/spot/778/)へ。午後は桜井二見ヶ浦の夫婦岩と、公式駐車場のあるビーチまたはカフェの2か所だけに絞り、散策と撮影の時間を確保します。海辺は風が強いため、薄手の上着は助手席近くに置いておくと便利です。',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. 2日目｜唐津の桜と呼子',
        title: '2日目｜唐津城でお花見、天候次第で呼子へ',
        paragraphs: [
          '朝食後に海沿いを唐津へ走り、まずは[唐津城](https://www.japan.travel/en/spot/762/)周辺を散策します。桜が見頃なら午前中は城と海の景色をゆっくり楽しみましょう。昼は唐津で海鮮を味わい、午後は天気と体力に合わせて選択：活きイカや港町を見たいなら[呼子](https://www.japan.travel/en/destinations/kyushu/saga/karatsu-and-yobuko-area/)へ足を延ばし、ゆったり写真を撮りたいなら唐津城下町と海辺で過ごします。日没前に唐津の宿へチェックインする方が安心です。',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. 3日目｜余裕を持った返却',
        title: '3日目｜返却時間を十分に確保して福岡へ',
        paragraphs: [
          '唐津から福岡へ戻る午前中は立ち寄りを1か所にとどめ、早い便なら直行します。走行時間に加え、給油・車内整理・返却点検・空港や駅への移動時間を確保してください。3日間の総額（補償・燃料・高速代・駐車料金込み）で比較するのがポイントです。',
        ],
      },
      {
        type: 'section',
        id: 'checklist',
        tocLabel: '5. 出発前チェックリスト',
        title: '出発前チェックリスト',
        paragraphs: [
          '日本での[有効な運転資格・免許証](https://www.japan.travel/en/plan/getting-around/cars/)を事前に確認し、貸出・返却店舗、保険補償、有料道路の条件をチェックしましょう。スマホホルダー、充電ケーブル、防風ジャケット、日焼け止め、折りたたみ傘を車内に用意し、荷物は2個にまとめるのが快適さの秘訣です。',
        ],
      },
    ],
  },
  {
    slug: 'summer-atami-izu-fireworks',
    seasonBadge: '夏・花火',
    cardLocation: '日本・東京出発／熱海・伊豆｜夏・5日間・4名',
    title: '伊豆の海は昼に、熱海の花火は夜に楽しむ5日間',
    summary:
      '熱海海上花火大会の公式日程を先に押さえ、伊東・城ヶ崎海岸・下田の白砂ビーチ・修善寺温泉を5日間で巡る4名向けサマードライブ。',
    author: 'TrustGo ドライブ編集部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最終更新日：2026年11月30日',
    heroImage: '/images/articles/japan-summer-atami-izu.jpg',
    days: '5日間',
    travelers: 'カップル2組（4名）',
    routeSummary: '東京出発；熱海受取―伊豆半島―熱海返却',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 花火の日程を先に確定する',
        title: 'まず花火の夜を押さえてからルートを組む',
        paragraphs: [
          '4人で[熱海海上花火大会](https://www.ataminews.gr.jp/event/8)の公式開催日を確認し、まず熱海の宿を確保します。東京から鉄道で熱海へ移動してレンタカーを借りれば、都内の渋滞や駐車場探しを省けます。5日間で熱海→伊東→[下田](https://www.japan.travel/en/spot/2036/)→[修善寺](https://www.japan.travel/en/spot/2040/)→熱海と巡り、伊東・下田・修善寺・熱海に各1泊するのがおすすめです。花火当日は会場まで徒歩または公共交通で行ける宿を選び、車は宿または事前確認済みの駐車場に停めておきましょう。',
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
          heading: '東京・関東エリア発｜4名＋荷物にゆとりあるSUV・ミニバンを検索',
          subtext: '大人4名と荷物4個でも後方視界を妨げない、荷室に余裕のある車種を事前に選べます。',
        },
      },
      {
        type: 'section',
        id: 'day-1',
        tocLabel: '2. 1日目｜熱海受取・伊東へ',
        title: '1日目｜熱海で受け取り、東海岸を伊東へ',
        paragraphs: [
          '大人4名＋スーツケース4個の場合、「5人乗り」表記だけで選ばず荷室寸法を確認し、ソフトバッグや中型ケースを活用しましょう。初日は無理に下田まで走らず伊東または[城ヶ崎海岸](https://www.japan.travel/en/spot/163/)周辺に宿泊し、夕方は海辺の散策と地魚料理を楽しみます。',
        ],
      },
      {
        type: 'section',
        id: 'day-2',
        tocLabel: '3. 2日目｜城ヶ崎海岸・下田ビーチ',
        title: '2日目｜城ヶ崎海岸と下田の白砂ビーチ',
        paragraphs: [
          '午前中は[城ヶ崎海岸](https://www.japan.travel/en/spot/163/)の門脇吊橋周辺を歩きやすい靴で散策し、昼前に[下田](https://www.japan.travel/en/spot/2036/)へ移動。午後は白砂のビーチでの海水浴か[ペリーロード](https://www.japan.travel/en/spot/164/)散策のどちらかに絞ります。水着の洗濯・乾燥設備と駐車場の有無を事前に宿へ確認しておくと快適です。',
        ],
      },
      {
        type: 'section',
        id: 'day-3',
        tocLabel: '4. 3日目｜海岸から修善寺温泉へ',
        title: '3日目｜海辺から修善寺温泉へ移動',
        paragraphs: [
          '下田から内陸の[修善寺](https://www.japan.travel/en/spot/2040/)へ移動し、西伊豆まで欲張らずに温泉街でゆっくり過ごします。山道はカーブが多いためこまめに休憩を取り、修善寺到着後は車を停めて竹林の小径や温泉街を散策しましょう。',
        ],
      },
      {
        type: 'section',
        id: 'day-4',
        tocLabel: '5. 4日目｜熱海花火の日',
        title: '4日目｜花火当日は午後の観光を控えめに',
        paragraphs: [
          '日中のうちに熱海へ戻り、午後は早めにチェックインして徒歩移動に切り替えます。[熱海市観光協会の公式案内](https://www.ataminews.gr.jp/event/8)で観覧エリア・交通規制・天候情報を確認してから出かけ、夕食を早めに済ませて夜の花火を満喫しましょう。',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '6. 5日目｜給油と返却',
        title: '5日目｜余裕を持って返却し東京へ',
        paragraphs: [
          '朝食後に荷物を整理し、契約通り給油・車体撮影を行って営業時間内に返却します。運転分担、ナビ係、高速代や駐車場代の精算方法を4人で事前に決めておくとスムーズです。',
        ],
      },
    ],
  },
  {
    slug: 'autumn-osaka-kii-peninsula',
    seasonBadge: '秋・紅葉',
    cardLocation: '日本・大阪出発／紀伊半島｜秋・7日間・6名',
    title: '三世代6人で、高野山の紅葉をゆっくり海辺へつなぐ旅',
    summary:
      '祖父母・両親・子ども2名の三世代6名向け。大阪発着で高野山・熊野本宮・那智勝浦・白浜を巡り、連泊中心で無理なく紅葉と温泉を楽しめます。',
    author: 'TrustGo ドライブ編集部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最終更新日：2026年11月30日',
    heroImage: '/images/articles/japan-autumn-osaka-kii.jpg',
    days: '7日間',
    travelers: '三世代家族6名',
    routeSummary: '大阪―高野山―熊野―那智―白浜―大阪',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. 6名分の車と宿を先に決める',
        title: 'まずは6名で乗れる車種と宿を確保する',
        paragraphs: [
          'シニア2名・親2名・子ども2名の計6名を想定した大阪発着ルート（高野山→[熊野本宮](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/)→那智・勝浦→白浜）。7日間のポイントは山間部での連泊を増やし、毎日の宿替えを減らすことです。7人乗り車両に6名乗車すると大型スーツケース6個は載らない場合があるため、[日本のレンタカー利用ルール](https://www.japan.travel/en/plan/getting-around/cars/)や8人乗りミニバン、チャイルドシートの事前予約を必ず確認しましょう。',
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
          heading: '大阪出発・ファミリー向け7/8人乗りミニバンを検索',
          subtext: '関西国際空港発着を事前設定済み。チャイルドシート追加や補償プランも明確に確認できます。',
        },
      },
      {
        type: 'section',
        id: 'day-1-2',
        tocLabel: '2. 1〜2日目｜高野山の紅葉',
        title: '1〜2日目｜大阪から高野山へ、紅葉をゆっくり鑑賞',
        paragraphs: [
          '初日は大阪で車を受け取り、明るい時間帯に高野山へ登ります。高野山では駐車場付きの宿坊または旅館に2連泊し、2日目は金剛峯寺・壇上伽藍・奥之院から2か所に絞って無理なく[高野山の紅葉](https://visitwakayama.jp/en/stories/detail_224.html)を散策しましょう。',
        ],
      },
      {
        type: 'section',
        id: 'day-3-4',
        tocLabel: '3. 3〜4日目｜熊野本宮で連泊',
        title: '3〜4日目｜熊野本宮へ移動し、休息日を確保',
        paragraphs: [
          '3日目は山道の移動日として時間に余裕を持ち、[熊野本宮](https://www.japan.travel/national-parks/parks/yoshino-kumano/how-to-get-there/)または川湯温泉で2連泊します。4日目は熊野本宮大社周辺の平坦で歩きやすい区間を中心に散策し、家族それぞれのペースに合わせます。',
        ],
      },
      {
        type: 'section',
        id: 'day-5',
        tocLabel: '4. 5日目｜那智の滝と勝浦',
        title: '5日目｜那智と勝浦、体力に合わせてルートを選択',
        paragraphs: [
          '[那智大社・青岸渡寺・那智の滝](https://visitwakayama.jp/en/itineraries/detail_34.html)を巡る際は、大門坂の石段を全員で登り切ろうとせず、入口近くの駐車場を活用して短い歩行区間を選びます。夕方は勝浦の温泉宿でまぐろ料理や海の幸を味わいましょう。',
        ],
      },
      {
        type: 'section',
        id: 'day-6-7',
        tocLabel: '5. 6〜7日目｜白浜から大阪へ',
        title: '6〜7日目｜白浜で海辺を散歩し、大阪へ帰着',
        paragraphs: [
          '6日目は南紀の海沿いを白浜へ走り、海景色の散策を楽しんで1泊。7日目は朝食後、休憩・給油・返却点検の時間を十分に取って大阪へ戻ります。高野山と海辺では気温差が大きいため、重ね着できる防寒着を用意しましょう。',
        ],
      },
    ],
  },
  {
    slug: 'winter-east-hokkaido-snow',
    seasonBadge: '冬・雪景色',
    cardLocation: '日本・道東（北海道）｜冬・15日間・3名',
    title: '15日間かけて、道東の雪景色をじっくりレンズに収める',
    summary:
      '雪道運転の経験があり、天候に合わせて予定を調整できる撮影旅3名向け。釧路・阿寒・川湯・ウトロ・網走を拠点に撮影日と予備日を確保。',
    author: 'TrustGo ドライブ編集部',
    updatedAt: '2026-11-30',
    updatedAtLabel: '最終更新日：2026年11月30日',
    heroImage: '/images/articles/japan-winter-east-hokkaido.jpg',
    days: '15日間',
    travelers: '撮影仲間3名',
    routeSummary: '釧路―阿寒―摩周／川湯―知床―網走―女満別',
    blocks: [
      {
        type: 'section',
        id: 'overview',
        tocLabel: '1. ルートと対象ドライバー',
        title: 'ルート概要と対象となる旅行者',
        paragraphs: [
          'このプランは[雪道運転の経験](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/)があり、天候による予定変更を受け入れられる方向けです。釧路3泊・[阿寒湖](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)3泊・川湯または弟子屈3泊・[ウトロ](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/)3泊・[網走](https://www.japan.travel/en/spot/2148/)2泊の計15日間で、各拠点に「撮影日」と「天候予備日」を設けます。予約前に冬用タイヤ・補償範囲・三脚や機材が安全に収まる荷室・乗り捨て条件を確認しましょう。',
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
          heading: '北海道出発・冬用タイヤ装備のSUVを検索',
          subtext: '新千歳空港発着を事前設定済み。冬タイヤ標準装備や広い荷室を備えたSUVを選べます。',
        },
      },
      {
        type: 'section',
        id: 'day-1-3',
        tocLabel: '2. 1〜3日目｜釧路拠点',
        title: '1〜3日目｜釧路をベースに機材整理と湿原撮影',
        paragraphs: [
          '初日は買い出しと車両確認に充て、三脚やカメラバッグが後方視界を遮らないよう固定します。2日目は釧路湿原の展望地を巡り、3日目は天候予備日に。指定エリア外での駐停車は厳禁です。',
        ],
      },
      {
        type: 'section',
        id: 'day-4-6',
        tocLabel: '3. 4〜6日目｜阿寒湖3連泊',
        title: '4〜6日目｜阿寒湖温泉に3連泊',
        paragraphs: [
          '日中のうちに釧路から[阿寒湖](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)へ移動し、3泊のうち1日は晴天時の雪景撮影、1日は温泉と休息、もう1日は予備日としてゆとりを持たせます。',
        ],
      },
      {
        type: 'section',
        id: 'day-7-9',
        tocLabel: '4. 7〜9日目｜摩周・屈斜路・川湯',
        title: '7〜9日目｜摩周湖・屈斜路湖・川湯温泉',
        paragraphs: [
          '川湯または弟子屈に3連泊し、[摩周湖と屈斜路湖](https://www.japan.travel/national-parks/parks/akan-mashu/how-to-get-there/)を別々の日に分けて撮影します。寒冷地では結露防止用の密閉袋や予備バッテリーの保温対策を忘れずに。',
        ],
      },
      {
        type: 'section',
        id: 'day-10-12',
        tocLabel: '5. 10〜12日目｜ウトロ・知床',
        title: '10〜12日目｜ウトロと知床海岸',
        paragraphs: [
          '冬季通行止めの知床峠は避け、[通行可能な幹線道路でウトロ](https://www.japan.travel/national-parks/parks/shiretoko/how-to-get-there/)へ入ります。営業確認済みの現地ガイドツアーを1つ組み込み、悪天候時は宿で待機できる日程にします。',
        ],
      },
      {
        type: 'section',
        id: 'day-13-15',
        tocLabel: '6. 13〜15日目｜網走・女満別返却',
        title: '13〜15日目｜網走滞在と女満別での返却',
        paragraphs: [
          '13日目の日中に[網走](https://www.japan.travel/en/spot/2148/)へ移動して2泊し、流氷観光や博物館を楽しみます。長距離の雪道走行直後にフライトを入れず、15日目は早めに給油・返却を行いましょう。',
        ],
      },
      {
        type: 'section',
        id: 'winter-tips',
        tocLabel: '7. 雪道運転と防寒パッキング',
        title: '雪道運転の鉄則と防寒・撮影装備',
        paragraphs: [
          '出発前に屋根・窓・ライトの雪を完全に落とし、[凍結・積雪路面](https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/)では十分な車間距離を保って急ブレーキ・急ハンドルを避けます。吹雪や通行止め時は長距離移動を中止してください。防滑防水ブーツ・保温手袋・予備バッテリー・スノーブラシを携行しましょう。',
        ],
      },
    ],
  },
];
