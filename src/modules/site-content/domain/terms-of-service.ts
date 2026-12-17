import type { LocalizedLegalDocuments } from './legal-types';

const SUPPORT_EMAIL = 'support@trustgo.tech';

export const TERMS_OF_SERVICE_DOCS: LocalizedLegalDocuments = {
  en: {
    title: 'TrustGo Terms of Service',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: 'December 17, 2026',
    tocLabel: 'On this page',
    intro:
      'By using this website or placing a booking, you agree to these Terms, the rate and cancellation rules shown during booking, our Privacy Policy, and the local rental agreement signed at pick-up.',
    sections: [
      {
        id: 'our-role',
        heading: '1. Our Role & Order of Precedence',
        blocks: [
          {
            type: 'paragraph',
            text: 'TrustGo provides online car rental search, booking, payment, and support services. Actual vehicle handoff, document checks, deposits, return inspections, and local fulfillment are carried out by TrustGo depots or our local partner depots.',
          },
          { type: 'paragraph', text: 'If documents conflict, the following order applies:' },
          {
            type: 'ordered',
            items: [
              'Mandatory local laws and regulations;',
              'The local rental agreement signed at pick-up;',
              'The booking, price, and rules confirmed when you placed your order;',
              'These Terms of Service.',
            ],
          },
        ],
      },
      {
        id: 'bookings-vehicles',
        heading: '2. Bookings & Vehicles',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: 'You must provide accurate details (locations, dates, driver age, contact info, and main driver name exactly matching your ID/license).' },
              { text: 'Vehicle photos and models represent a vehicle category (“or similar”), unless a specific model is expressly guaranteed.' },
              { text: 'If the booked category is unavailable, an equivalent or upgraded substitute, rebooking assistance, or a refund will be arranged under the booking rules.' },
            ],
          },
        ],
      },
      {
        id: 'prices-deposits',
        heading: '3. Prices & Deposits',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: 'Pricing',
                text: 'Online payment, pay-at-counter amounts, and estimated totals are shown before checkout. Fuel, EV charging, tolls/ETC, parking, traffic fines, late returns, and cleaning or damage charges are excluded unless stated otherwise.',
              },
              {
                label: 'Deposits',
                text: 'Unless marked “Deposit-Free,” a credit card in the main driver’s name is typically required at pick-up for a deposit pre-authorization. Deposits are not rent; release timing depends on the depot and card issuer.',
              },
            ],
          },
        ],
      },
      {
        id: 'payment-confirmation',
        heading: '4. Payment & Confirmation',
        blocks: [
          {
            type: 'paragraph',
            text: 'A booking is confirmed once you receive your Confirmation Code. Specific payment methods, timing, and live booking status are shown on your booking page and confirmation email.',
          },
        ],
      },
      {
        id: 'modifications-cancellations',
        heading: '5. Modifications, Cancellations & No-Shows',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: 'No Online Modifications',
                text: 'Confirmed bookings cannot be modified online. To change dates, locations, vehicle, or driver details, cancel your existing booking within the allowed window and place a new booking (subject to live availability and rates).',
              },
              {
                label: 'Cancellations & Refunds',
                text: 'Free cancellation deadlines and fees follow the rules confirmed at booking. Actual refund arrival times depend on the payment provider and card issuer.',
              },
              {
                label: 'No-Shows',
                text: 'Failing to arrive on time, present valid documents, or provide an accepted payment card may be treated as a no-show and result in fees or no refund.',
              },
            ],
          },
        ],
      },
      {
        id: 'driver-requirements',
        heading: '6. Driver Requirements',
        blocks: [
          {
            type: 'paragraph',
            text: 'Drivers must meet all destination and depot rules (age, valid driving license, passport/ID, required International Driving Permit or certified translation, and accepted payment card). Website guidance is for reference only; final approval rests with local law and the depot.',
          },
        ],
      },
      {
        id: 'protection-liability',
        heading: '7. Protection & Liability',
        blocks: [
          {
            type: 'paragraph',
            text: 'Coverage, excess/deductibles, and exclusions (such as tires, glass, underbody, lost keys, or loss-of-use fees) are governed by your booking rules and local rental agreement. Unless expressly stated, no protection guarantees unconditional release of liability. Violating laws or rental terms may void protection.',
          },
        ],
      },
      {
        id: 'vehicle-use',
        heading: '8. Vehicle Use & Return',
        blocks: [
          {
            type: 'paragraph',
            text: 'Drive safely and legally, and return the vehicle and all supplied items on time to the agreed depot. Unless permitted in writing, do not allow unauthorized drivers, sublease, use commercially, drive off-road, cross borders, or smoke in the vehicle.',
          },
        ],
      },
      {
        id: 'incidents',
        heading: '9. Incidents & Breakdowns',
        blocks: [
          {
            type: 'paragraph',
            text: 'In case of an accident, damage, breakdown, theft, or violation, prioritize safety, report to police as required by local law, keep official reports, and notify the depot, roadside assistance, and TrustGo support. Do not admit liability or settle privately without authorization.',
          },
        ],
      },
      {
        id: 'intellectual-property',
        heading: '10. Intellectual Property & Acceptable Use',
        blocks: [
          {
            type: 'paragraph',
            text: 'All website trademarks, content, and designs are legally protected. Unauthorized scraping, impersonation, or disruption of the site is prohibited.',
          },
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '11. Force Majeure & Limitation of Liability',
        blocks: [
          {
            type: 'paragraph',
            text: 'We are not liable beyond applicable law for delays or cancellations caused by events outside our reasonable control (such as severe weather, government action, outages, or third-party issues). To the extent permitted by law, we are not responsible for inaccurate user details, failed pick-up eligibility, traffic violations, or indirect/consequential losses.',
          },
        ],
      },
      {
        id: 'governing-law',
        heading: '12. Governing Law, Updates & Prevailing Language',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: 'These Terms are governed by the laws of the Hong Kong Special Administrative Region, with disputes submitted to the courts of Hong Kong (without affecting mandatory consumer protection laws in your jurisdiction).' },
              { text: 'We may update these Terms from time to time; confirmed bookings remain governed by the rules confirmed at booking.' },
              { text: 'Where provided in multiple languages, the English version prevails in case of conflict, unless mandatory local law requires otherwise.' },
            ],
          },
        ],
      },
      {
        id: 'contact',
        heading: '13. Contact Us',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: 'Operator',
            operatorValue: 'Easytrip Car Rental Limited (Hong Kong)',
            emailLabel: 'Official Email',
            email: SUPPORT_EMAIL,
            note: 'For support or statutory details (including our registered office address), please email us.',
          },
        ],
      },
    ],
    crossLinkLabel: 'Related document',
    crossLinkText: 'Read our Privacy Policy',
  },

  zh: {
    title: 'TrustGo 服務條款',
    lastUpdatedLabel: '最後更新日期',
    lastUpdatedDate: '2026年12月17日',
    tocLabel: '本頁目錄',
    intro:
      '使用本網站或提交預訂，即表示您同意本條款、預訂頁面顯示的費率與取消規則、我們的《隱私政策》以及取車時簽署的當地《租賃協議》。',
    sections: [
      {
        id: 'our-role',
        heading: '1. 服務角色與條款優先級',
        blocks: [
          {
            type: 'paragraph',
            text: 'TrustGo 提供線上租車搜尋、預訂、支付及客戶支援服務。實際交車、證件核驗、押金預授權、還車檢查及當地履約事項由 TrustGo 門店或當地合作門店負責。',
          },
          { type: 'paragraph', text: '如文件之間存在衝突，按以下順序適用：' },
          {
            type: 'ordered',
            items: [
              '目的地強制性法律法規；',
              '取車時簽署的當地正式《租賃協議》；',
              '您下單時確認的訂單、價格與規則；',
              '本《服務條款》。',
            ],
          },
        ],
      },
      {
        id: 'bookings-vehicles',
        heading: '2. 預訂與車型說明',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: '請確保填寫的取還時間、門店、主駕駛人姓名、年齡及聯繫方式真實準確；主駕駛人姓名須與取車證件完全一致。' },
              { text: '網站顯示的圖片與車型通常代表車型組（或同級車型），除非頁面明確標註「保證指定車型」，否則不保證特定品牌、顏色或配置。' },
              { text: '如門店因故無法提供所訂車型組，將按規則提供同級或升級替代車輛，或協助重新預訂／取消退款。' },
            ],
          },
        ],
      },
      {
        id: 'prices-deposits',
        heading: '3. 價格與押金',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: '費用構成', text: '下單頁面會明確顯示線上支付金額、到店支付金額及估算總價。燃油、充電、路橋／ETC、停車費、交通違規罰款、逾時還車及清潔／車損等租期產生費用不包含在基礎租金內，除非另有說明。' },
              { label: '押金', text: '除非標明「免押金」，取車時門店通常需要主駕駛人名下信用卡進行押金預授權。押金並非租金，釋放時間取決於門店及發卡行。' },
            ],
          },
        ],
      },
      {
        id: 'payment-confirmation',
        heading: '4. 支付與預訂確認',
        blocks: [
          {
            type: 'paragraph',
            text: '預訂在向您發出預訂確認號（Confirmation Code）後正式成立。具體支付方式、付款時機及即時訂單狀態，以您的訂單頁面和確認郵件為準。',
          },
        ],
      },
      {
        id: 'modifications-cancellations',
        heading: '5. 修改、取消與未取車（No-show）',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: '不支援線上修改', text: '目前不支援線上修改已確認的預訂。如需變更時間、門店、車型或駕駛人資訊，請在允許期限內取消原預訂後重新下單（按即時價格與庫存計算）。' },
              { label: '取消與退款', text: '免費取消截止時間及取消費用因訂單規則而異，以下單時確認的規則為準。訂單取消後，實際退款入帳時間取決於支付機構及發卡行。' },
              { label: '未取車（No-show）', text: '如未按時取車、無法出示有效證件或符合要求的支付卡，訂單可能被視為未取車並按規則扣費或不予退款。' },
            ],
          },
        ],
      },
      {
        id: 'driver-requirements',
        heading: '6. 駕駛人要求',
        blocks: [
          {
            type: 'paragraph',
            text: '駕駛人須符合目的地法律及門店要求，包括法定年齡與駕齡，並在取車時出示有效駕照正本、護照／身分證件、所需的國際駕照（IDP）或官方翻譯件，以及門店認可的支付卡。官網提示僅供參考，最終以當地法律及門店審核為準。',
          },
        ],
      },
      {
        id: 'protection-liability',
        heading: '7. 保障與責任',
        blocks: [
          {
            type: 'paragraph',
            text: '保障範圍、碰撞／盜竊免賠額及免責項（如輪胎、玻璃、底盤、鑰匙遺失、停運損失費等）以訂單規則及當地租賃協議為準。除非明確說明，任何保障均不等於無條件免責。違法駕駛或違反租賃協議可能導致保障失效。',
          },
        ],
      },
      {
        id: 'vehicle-use',
        heading: '8. 車輛使用與歸還',
        blocks: [
          {
            type: 'paragraph',
            text: '您須合法、安全駕駛，並按約定時間與門店歸還車輛及全部隨車物品。未經許可，不得交由未登記人員駕駛、轉租、商用、越野、跨境行駛或在車內吸菸。',
          },
        ],
      },
      {
        id: 'incidents',
        heading: '9. 事故與故障處理',
        blocks: [
          {
            type: 'paragraph',
            text: '租期內如發生事故、損壞、故障、失竊或違規，請立即確保安全、按當地法律報警並保留警方報告，同時聯繫門店、道路救援及 TrustGo 客服。未經指引，切勿私自承認責任或和解。',
          },
        ],
      },
      {
        id: 'intellectual-property',
        heading: '10. 智慧財產權與合理使用',
        blocks: [
          {
            type: 'paragraph',
            text: '本網站商標、內容與設計歸相關權利人所有。未經許可，禁止抓取網站資料、冒用品牌或干擾網站正常運作。',
          },
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '11. 不可抗力與責任限制',
        blocks: [
          {
            type: 'paragraph',
            text: '因天災、極端天氣、政府管制、系統／支付故障或第三方原因等超出我們合理控制範圍的事件導致的延誤或取消，我們在法律允許範圍內不承擔額外賠償責任。除適用強制法律另有規定外，我們不對因資訊填寫錯誤、未滿足取車條件、違反交通法規或任何間接／後果性損失承擔責任。',
          },
        ],
      },
      {
        id: 'governing-law',
        heading: '12. 準據法、變更與語言版本',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: '本條款受香港特別行政區法律管轄，並由香港有管轄權的法院處理爭議（不影響您依居住地強制消費者保護法享有的權利）。' },
              { text: '我們可能不時更新本條款；已確認訂單適用下單時的規則。' },
              { text: '本條款提供多語言版本；如有衝突，除當地強制法律另有規定外，以英文版為準。' },
            ],
          },
        ],
      },
      {
        id: 'contact',
        heading: '13. 聯繫我們',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: '營運主體',
            operatorValue: 'Easytrip Car Rental Limited（香港）',
            emailLabel: '官方信箱',
            email: SUPPORT_EMAIL,
            note: '如需查詢註冊地址或回饋訂單問題，請來信聯繫。',
          },
        ],
      },
    ],
    crossLinkLabel: '相關文件',
    crossLinkText: '查看隱私政策',
  },

  ja: {
    title: 'TrustGo 利用規約',
    lastUpdatedLabel: '最終更新日',
    lastUpdatedDate: '2026年12月17日',
    tocLabel: '目次',
    intro:
      '本サイトのご利用またはご予約の申込により、お客様は本規約、予約画面に表示される料金・キャンセル条件、プライバシーポリシー、および貸渡時に締結する現地の貸渡契約に同意したものとみなされます。',
    sections: [
      {
        id: 'our-role',
        heading: '1. 当社の役割と優先順位',
        blocks: [
          {
            type: 'paragraph',
            text: 'TrustGo はオンラインでのレンタカー検索、予約、決済およびカスタマーサポートを提供します。実際の車両の貸渡、書類確認、デポジットの仮押さえ、返却確認および現地対応は、TrustGo 店舗または現地提携店舗が行います。',
          },
          { type: 'paragraph', text: '各文書の内容に相違がある場合は、以下の順で優先適用されます。' },
          {
            type: 'ordered',
            items: [
              '現地の強行法規および法令',
              '貸渡時に締結する現地の正式な貸渡契約',
              'ご予約申込時に確定した予約内容・料金・条件',
              '本利用規約',
            ],
          },
        ],
      },
      {
        id: 'bookings-vehicles',
        heading: '2. 予約および車両について',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: '貸渡・返却日時、店舗、主運転者の氏名、年齢、連絡先は正確にご入力ください。主運転者の氏名は貸渡時に提示する書類と完全に一致している必要があります。' },
              { text: '掲載されている画像や車種は「車種確約」と明記されている場合を除き、車両クラス（同等クラスを含む）の例示であり、特定の車種・色・装備を保証するものではありません。' },
              { text: '予約されたクラスをご用意できない場合は、予約条件に基づき同等または上位クラスの代替車両の提供、再予約の支援、または返金を行います。' },
            ],
          },
        ],
      },
      {
        id: 'prices-deposits',
        heading: '3. 料金およびデポジット',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: '料金', text: '事前決済額、現地支払額、および見積合計額は決済前に表示されます。別段の記載がない限り、燃料代、EV 充電代、高速道路／ETC 料金、駐車料金、交通反則金、超過料金、清掃費・修理費等は含まれません。' },
              { label: 'デポジット', text: '「デポジット不要」と明記されている場合を除き、貸渡時に主運転者名義のクレジットカードによる仮押さえが必要となる場合があります。デポジットは賃料ではなく、解除時期は店舗およびカード会社により異なります。' },
            ],
          },
        ],
      },
      {
        id: 'payment-confirmation',
        heading: '4. お支払いと予約の成立',
        blocks: [
          {
            type: 'paragraph',
            text: '予約は、予約確認番号（Confirmation Code）が発行された時点で正式に成立します。具体的な支払方法、支払時期および最新の予約状況は、予約詳細画面および確認メールをご確認ください。',
          },
        ],
      },
      {
        id: 'modifications-cancellations',
        heading: '5. 変更・キャンセル・ノーショー',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: 'オンライン変更不可', text: '現在、確定済み予約のオンライン変更には対応していません。日時・店舗・車両・運転者情報を変更したい場合は、所定の期限内に元の予約をキャンセルの上、改めてご予約ください（最新の料金・空車状況が適用されます）。' },
              { label: 'キャンセルと返金', text: '無料キャンセル期限およびキャンセル料は予約時に確定した条件に従います。返金の着金時期は決済事業者およびカード会社により異なります。' },
              { label: 'ノーショー（無断キャンセル）', text: '所定の貸渡時刻にご来店されない場合や、有効な書類・所定の決済カードを提示できない場合は、ノーショーとして所定のキャンセル料が発生するか返金不可となる場合があります。' },
            ],
          },
        ],
      },
      {
        id: 'driver-requirements',
        heading: '6. 運転者の要件',
        blocks: [
          {
            type: 'paragraph',
            text: '運転者は現地の法令および店舗の基準（年齢・運転歴等）を満たし、貸渡時に有効な運転免許証原本、パスポート・本人確認書類、必要な国際運転免許証（IDP）または公式翻訳文、および所定の決済カードを提示する必要があります。サイト上の案内は参考情報であり、最終判断は現地法令および店舗の審査によります。',
          },
        ],
      },
      {
        id: 'protection-liability',
        heading: '7. 補償および責任',
        blocks: [
          {
            type: 'paragraph',
            text: '補償内容、免責額および免責対象外（タイヤ、ガラス、車体下部、鍵の紛失、ノン・オペレーション・チャージ（NOC）等）は、予約条件および現地貸渡契約に従います。明示的な記載がない限り、すべての責任を無条件に免除するものではありません。法令違反や契約違反があった場合、補償が無効となることがあります。',
          },
        ],
      },
      {
        id: 'vehicle-use',
        heading: '8. 車両の利用と返却',
        blocks: [
          {
            type: 'paragraph',
            text: '交通法規を遵守して安全に運転し、約定の日時・店舗へ車両およびすべての付属品を返却してください。事前の書面による許可なく、未登録者への運転、転貸、商業利用、オフロード走行、越境走行、車内での喫煙を行うことは禁止されています。',
          },
        ],
      },
      {
        id: 'incidents',
        heading: '9. 事故・故障時の対応',
        blocks: [
          {
            type: 'paragraph',
            text: '利用中に事故、破損、故障、盗難、違反等が発生した場合は、直ちに安全を確保し、現地法令に従って警察へ届け出た上で事故証明書を保管してください。併せて店舗、ロードサービスおよび TrustGo サポートへご連絡ください。許可なく自己判断で責任を認めたり示談したりしないでください。',
          },
        ],
      },
      {
        id: 'intellectual-property',
        heading: '10. 知的財産権および禁止事項',
        blocks: [
          {
            type: 'paragraph',
            text: '本サイトの商標、コンテンツおよびデザインは法的に保護されています。無断でのデータ収集（スクレイピング）、なりすまし、サイト運営を妨害する行為を禁止します。',
          },
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '11. 不可抗力および責任の制限',
        blocks: [
          {
            type: 'paragraph',
            text: '天災、悪天候、政府の規制、システム障害その他当社の合理的支配を超える事由による遅延・キャンセルについて、当社は適用法令の範囲を超えて追加の賠償責任を負いません。法令で認められる範囲において、入力誤り、貸渡要件未達、交通違反、または間接・結果的損害について責任を負いません。',
          },
        ],
      },
      {
        id: 'governing-law',
        heading: '12. 準拠法・改定・優先言語',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: '本規約は香港特別行政区法に準拠し、紛争については香港の管轄裁判所に委ねるものとします（お客様の居住地における強行的な消費者保護法上の権利を妨げるものではありません）。' },
              { text: '当社は必要に応じて本規約を改定することがありますが、確定済みの予約には申込時の条件が適用されます。' },
              { text: '他言語版と内容に相違がある場合は、現地の強行法規に別段の定めがない限り英語版を優先します。' },
            ],
          },
        ],
      },
      {
        id: 'contact',
        heading: '13. お問い合わせ',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: '運営事業者',
            operatorValue: 'Easytrip Car Rental Limited（香港）',
            emailLabel: '公式メール',
            email: SUPPORT_EMAIL,
            note: 'ご予約に関するお問い合わせや登記住所等の法定情報の照会は、上記メールまでご連絡ください。',
          },
        ],
      },
    ],
    appendix: {
      heading: '特定商取引法に基づく表記',
      rows: [
        { label: '運営事業者', value: 'Easytrip Car Rental Limited（香港法人）' },
        { label: '所在地・電話番号・運営責任者', value: 'ご請求時に遅滞なく開示いたします' },
        { label: '連絡先', value: SUPPORT_EMAIL },
        { label: '販売価格・支払方法・キャンセル条件', value: '各予約画面および確認内容のとおり（オンライン変更不可）' },
      ],
    },
    crossLinkLabel: '関連規約',
    crossLinkText: 'プライバシーポリシーを読む',
  },

  es: {
    title: 'Términos del Servicio de TrustGo',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: '17 de diciembre de 2026',
    tocLabel: 'En esta página',
    intro:
      'Al utilizar el sitio o realizar una reserva, aceptas estos Términos, las condiciones de tarifa y cancelación mostradas durante la reserva, nuestra Política de Privacidad y el contrato de alquiler local firmado en la recogida.',
    sections: [
      {
        id: 'our-role',
        heading: '1. Nuestro papel y orden de prelación',
        blocks: [
          {
            type: 'paragraph',
            text: 'TrustGo ofrece servicios en línea de búsqueda, reserva, pago y atención al cliente para el alquiler de vehículos. La entrega del vehículo, verificación de documentos, depósitos, inspección de devolución y ejecución local son realizadas por oficinas de TrustGo o por nuestros proveedores locales asociados.',
          },
          { type: 'paragraph', text: 'En caso de conflicto entre documentos, regirá el siguiente orden:' },
          {
            type: 'ordered',
            items: [
              'Leyes y normativas locales imperativas;',
              'El contrato de alquiler local firmado al recoger el vehículo;',
              'La reserva, el precio y las condiciones confirmadas al realizar el pedido;',
              'Estos Términos del Servicio.',
            ],
          },
        ],
      },
      {
        id: 'bookings-vehicles',
        heading: '2. Reservas y vehículos',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: 'Debes facilitar datos exactos (oficinas, fechas, edad del conductor, contacto y nombre del conductor principal exactamente igual al de tu documento de identidad y permiso de conducir).' },
              { text: 'Las imágenes y modelos mostrados representan una categoría de vehículo (“o similar”), salvo que se garantice expresamente un modelo específico.' },
              { text: 'Si la categoría reservada no estuviera disponible, se ofrecerá un vehículo equivalente o superior, ayuda para volver a reservar o un reembolso según las condiciones de la reserva.' },
            ],
          },
        ],
      },
      {
        id: 'prices-deposits',
        heading: '3. Precios y depósitos',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: 'Precios', text: 'El pago en línea, el importe a pagar en oficina y el total estimado se muestran antes de finalizar la compra. Salvo indicación en contrario, no se incluyen combustible, carga eléctrica, peajes/ETC, aparcamiento, multas de tráfico, devolución tardía ni cargos por limpieza o daños.' },
              { label: 'Depósitos', text: 'Salvo que se indique “Sin depósito”, normalmente se requiere una tarjeta de crédito a nombre del conductor principal al recoger el vehículo para una preautorización. El depósito no es alquiler; el plazo de liberación depende de la oficina y del banco emisor.' },
            ],
          },
        ],
      },
      {
        id: 'payment-confirmation',
        heading: '4. Pago y confirmación',
        blocks: [
          {
            type: 'paragraph',
            text: 'La reserva queda confirmada una vez que recibes tu Código de confirmación (Confirmation Code). Los métodos de pago, plazos y el estado actualizado de la reserva figuran en tu página de reserva y en el correo de confirmación.',
          },
        ],
      },
      {
        id: 'modifications-cancellations',
        heading: '5. Modificaciones, cancelaciones y no presentación',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: 'Sin modificaciones en línea', text: 'Actualmente las reservas confirmadas no pueden modificarse en línea. Para cambiar fechas, oficinas, vehículo o datos del conductor, cancela tu reserva dentro del plazo permitido y realiza una nueva (sujeta a disponibilidad y tarifas vigentes).' },
              { label: 'Cancelaciones y reembolsos', text: 'Los plazos de cancelación gratuita y penalizaciones siguen las condiciones confirmadas al reservar. El tiempo de abono del reembolso depende del proveedor de pagos y del banco emisor.' },
              { label: 'No presentación (No-show)', text: 'No acudir a la hora acordada, no presentar documentación válida o no aportar una tarjeta aceptada puede considerarse no presentación y conllevar cargos o pérdida del reembolso.' },
            ],
          },
        ],
      },
      {
        id: 'driver-requirements',
        heading: '6. Requisitos del conductor',
        blocks: [
          {
            type: 'paragraph',
            text: 'Los conductores deben cumplir todos los requisitos del destino y de la oficina (edad, permiso de conducir vigente, pasaporte/DNI, Permiso Internacional de Conducción o traducción oficial cuando corresponda, y tarjeta aceptada). La orientación del sitio es meramente informativa; la aprobación final corresponde a la ley local y a la oficina.',
          },
        ],
      },
      {
        id: 'protection-liability',
        heading: '7. Protección y responsabilidad',
        blocks: [
          {
            type: 'paragraph',
            text: 'La cobertura, franquicias y exclusiones (como neumáticos, cristales, bajos, pérdida de llaves o lucro cesante) se rigen por las condiciones de la reserva y el contrato local. Salvo indicación expresa, ninguna protección implica exención incondicional de responsabilidad. Incumplir la ley o el contrato puede anular la cobertura.',
          },
        ],
      },
      {
        id: 'vehicle-use',
        heading: '8. Uso y devolución del vehículo',
        blocks: [
          {
            type: 'paragraph',
            text: 'Conduce de forma segura y legal, y devuelve el vehículo junto con todos los accesorios entregados a tiempo y en la oficina acordada. Salvo autorización por escrito, no permitas conducir a personas no registradas ni subarriendes, utilices el vehículo con fines comerciales, conduzcas fuera de carretera, cruces fronteras o fumes en su interior.',
          },
        ],
      },
      {
        id: 'incidents',
        heading: '9. Incidentes y averías',
        blocks: [
          {
            type: 'paragraph',
            text: 'En caso de accidente, daños, avería, robo o infracción, prioriza la seguridad, avisa a la policía según exija la ley local, conserva el parte oficial y notifica a la oficina, asistencia en carretera y soporte de TrustGo. No admitas responsabilidad ni llegues a acuerdos privados sin autorización.',
          },
        ],
      },
      {
        id: 'intellectual-property',
        heading: '10. Propiedad intelectual y uso aceptable',
        blocks: [
          {
            type: 'paragraph',
            text: 'Todas las marcas, contenidos y diseños del sitio web están protegidos legalmente. Se prohíbe la extracción no autorizada de datos, la suplantación o la interferencia con el funcionamiento del sitio.',
          },
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '11. Fuerza mayor y limitación de responsabilidad',
        blocks: [
          {
            type: 'paragraph',
            text: 'No somos responsables más allá de la ley aplicable por retrasos o cancelaciones causados por eventos fuera de nuestro control razonable (como clima extremo, medidas gubernamentales, fallos técnicos o terceros). En la medida permitida por la ley, no respondemos por datos inexactos del usuario, incumplimiento de requisitos de recogida, infracciones de tráfico o daños indirectos.',
          },
        ],
      },
      {
        id: 'governing-law',
        heading: '12. Ley aplicable, cambios e idioma prevaleciente',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: 'Estos Términos se rigen por las leyes de la Región Administrativa Especial de Hong Kong, sometiéndose las disputas a sus tribunales competentes (sin perjuicio de las normas imperativas de protección al consumidor de tu jurisdicción).' },
              { text: 'Podemos actualizar estos Términos periódicamente; las reservas confirmadas siguen rigiéndose por las condiciones confirmadas al reservar.' },
              { text: 'En caso de conflicto entre traducciones, prevalecerá la versión en inglés, salvo que la ley local imperativa exija lo contrario.' },
            ],
          },
        ],
      },
      {
        id: 'contact',
        heading: '13. Contacto',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: 'Operador',
            operatorValue: 'Easytrip Car Rental Limited (Hong Kong)',
            emailLabel: 'Correo oficial',
            email: SUPPORT_EMAIL,
            note: 'Para soporte o datos societarios (incluido nuestro domicilio social), escríbenos por correo electrónico.',
          },
        ],
      },
    ],
    crossLinkLabel: 'Documento relacionado',
    crossLinkText: 'Leer la Política de Privacidad',
  },

  ko: {
    title: 'TrustGo 서비스 이용약관',
    lastUpdatedLabel: '최종 업데이트',
    lastUpdatedDate: '2026년 12월 17일',
    tocLabel: '목차',
    intro:
      '웹사이트를 이용하거나 예약을 진행하면 본 약관, 예약 과정에서 안내되는 요금 및 취소 규정, 개인정보 처리방침 및 차량 인수 시 체결하는 현지 임대차 계약에 동의하는 것으로 간주됩니다.',
    sections: [
      {
        id: 'our-role',
        heading: '1. 당사의 역할 및 적용 우선순위',
        blocks: [
          {
            type: 'paragraph',
            text: 'TrustGo는 온라인 렌터카 검색, 예약, 결제 및 고객 지원 서비스를 제공합니다. 실제 차량 인수, 서류 확인, 보증금 사전 승인, 반납 점검 및 현지 이행은 TrustGo 지점 또는 현지 제휴 지점에서 수행합니다.',
          },
          { type: 'paragraph', text: '문서 간 내용이 상충할 경우 다음 순서로 적용됩니다.' },
          {
            type: 'ordered',
            items: [
              '현지의 강행 법규 및 법령',
              '인수 시 체결한 현지 정식 임대차 계약',
              '예약 시 확정된 예약 내용, 요금 및 규정',
              '본 서비스 이용약관',
            ],
          },
        ],
      },
      {
        id: 'bookings-vehicles',
        heading: '2. 예약 및 차량 안내',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: '지점, 날짜, 운전자 연령, 연락처 등 정확한 정보를 입력해야 하며, 주 운전자 성명은 인수 시 제시하는 신분증 및 면허증과 정확히 일치해야 합니다.' },
              { text: '특정 모델이 명시적으로 보장되지 않는 한, 표시된 사진과 모델은 차량 등급(또는 동급)을 의미합니다.' },
              { text: '예약한 등급의 차량을 제공할 수 없는 경우, 예약 규정에 따라 동급 또는 상위 등급의 대체 차량 제공, 재예약 지원 또는 환불이 진행됩니다.' },
            ],
          },
        ],
      },
      {
        id: 'prices-deposits',
        heading: '3. 요금 및 보증금',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: '요금', text: '온라인 결제 금액, 현장 결제 금액 및 예상 총액은 결제 전에 안내됩니다. 별도 명시가 없는 한 연료비, 전기차 충전비, 통행료/ETC, 주차비, 교통 범칙금, 반납 지연료 및 세차/파손 비용은 포함되지 않습니다.' },
              { label: '보증금', text: '‘보증금 면제’로 표시된 경우를 제외하고, 인수 시 주 운전자 명의의 신용카드로 보증금 사전 승인이 필요할 수 있습니다. 보증금은 대여료가 아니며, 해제 시점은 지점 및 카드사에 따라 다릅니다.' },
            ],
          },
        ],
      },
      {
        id: 'payment-confirmation',
        heading: '4. 결제 및 예약 확정',
        blocks: [
          {
            type: 'paragraph',
            text: '예약은 예약 확인 번호(Confirmation Code)가 발급되면 정식으로 확정됩니다. 구체적인 결제 수단, 결제 시점 및 실시간 예약 상태는 예약 상세 페이지와 확인 이메일에서 확인할 수 있습니다.',
          },
        ],
      },
      {
        id: 'modifications-cancellations',
        heading: '5. 변경, 취소 및 노쇼(No-show)',
        blocks: [
          {
            type: 'bullets',
            items: [
              { label: '온라인 변경 불가', text: '현재 확정된 예약은 온라인으로 변경할 수 없습니다. 일정, 지점, 차량 또는 운전자 정보를 변경하려면 허용 기간 내에 기존 예약을 취소한 후 새로 예약해야 합니다(실시간 요금 및 재고 적용).' },
              { label: '취소 및 환불', text: '무료 취소 마감 시간 및 취소 수수료는 예약 시 확정된 규정을 따릅니다. 실제 환불 입금 시점은 결제 대행사 및 카드사에 따라 달라집니다.' },
              { label: '노쇼(미수령)', text: '약속된 시간에 도착하지 않거나 유효한 서류 또는 승인된 결제 카드를 제시하지 못하는 경우 노쇼로 처리되어 수수료가 부과되거나 환불이 불가할 수 있습니다.' },
            ],
          },
        ],
      },
      {
        id: 'driver-requirements',
        heading: '6. 운전자 요건',
        blocks: [
          {
            type: 'paragraph',
            text: '운전자는 목적지 및 지점의 모든 요건(연령, 유효한 운전면허증 원본, 여권/신분증, 필요한 국제운전면허증(IDP) 또는 공증 번역본, 승인된 결제 카드)을 충족해야 합니다. 웹사이트 안내는 참고용이며, 최종 승인 여부는 현지 법령 및 지점 심사에 따릅니다.',
          },
        ],
      },
      {
        id: 'protection-liability',
        heading: '7. 보험 보상 및 책임',
        blocks: [
          {
            type: 'paragraph',
            text: '보상 범위, 면책금 및 제외 항목(타이어, 유리, 하부, 열쇠 분실, 휴차 보상료 등)은 예약 규정과 현지 임대차 계약에 따릅니다. 명시적으로 기재되지 않는 한 어떠한 보험도 무조건적인 면책을 보장하지 않으며, 법령 또는 약관 위반 시 보상이 무효화될 수 있습니다.',
          },
        ],
      },
      {
        id: 'vehicle-use',
        heading: '8. 차량 이용 및 반납',
        blocks: [
          {
            type: 'paragraph',
            text: '안전하고 합법적으로 운전하며, 약속된 시간과 지점에 차량 및 모든 제공 물품을 반납해야 합니다. 사전 서면 허가 없이 미등록자의 운전, 전대, 상업적 이용, 오프로드 주행, 국경 통과 또는 차내 흡연을 금지합니다.',
          },
        ],
      },
      {
        id: 'incidents',
        heading: '9. 사고 및 고장 대응',
        blocks: [
          {
            type: 'paragraph',
            text: '대여 중 사고, 파손, 고장, 도난 또는 법규 위반이 발생한 경우 즉시 안전을 확보하고 현지 법령에 따라 경찰에 신고하여 공식 보고서를 보관하세요. 동시에 지점, 긴급출동 서비스 및 TrustGo 고객지원에 연락하며, 승인 없이 임의로 책임을 인정하거나 합의하지 마세요.',
          },
        ],
      },
      {
        id: 'intellectual-property',
        heading: '10. 지식재산권 및 적정 이용',
        blocks: [
          {
            type: 'paragraph',
            text: '웹사이트의 모든 상표, 콘텐츠 및 디자인은 법적으로 보호됩니다. 무단 데이터 수집(스크래핑), 사칭 또는 사이트 운영 방해 행위는 금지됩니다.',
          },
        ],
      },
      {
        id: 'limitation-of-liability',
        heading: '11. 불가항력 및 책임 제한',
        blocks: [
          {
            type: 'paragraph',
            text: '당사는 악천후, 정부 조치, 시스템 장애 또는 제3자 사유 등 합리적 통제를 벗어난 사건으로 인한 지연이나 취소에 대해 관련 법령의 범위를 넘어 추가 배상 책임을 지지 않습니다. 법이 허용하는 범위 내에서 부정확한 정보 입력, 인수 요건 미충족, 교통법규 위반 또는 간접·결과적 손해에 대해 책임을 지지 않습니다.',
          },
        ],
      },
      {
        id: 'governing-law',
        heading: '12. 준거법, 개정 및 우선 언어',
        blocks: [
          {
            type: 'bullets',
            items: [
              { text: '본 약관은 홍콩 특별행정구 법률에 따르며, 분쟁은 홍콩 관할 법원에 제기합니다(거주 지역의 강행적 소비자 보호법상 권리에는 영향을 미치지 않습니다).' },
              { text: '당사는 본 약관을 수시로 개정할 수 있으며, 확정된 예약에는 예약 당시의 규정이 적용됩니다.' },
              { text: '다국어 번역본 간에 차이가 있는 경우, 현지 강행 법규에 별도 규정이 없는 한 영문본이 우선합니다.' },
            ],
          },
        ],
      },
      {
        id: 'contact',
        heading: '13. 문의처',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: '운영 주체',
            operatorValue: 'Easytrip Car Rental Limited (홍콩)',
            emailLabel: '공식 이메일',
            email: SUPPORT_EMAIL,
            note: '고객 지원 또는 등록 주소 등 법정 정보 확인은 위 이메일로 연락해 주세요.',
          },
        ],
      },
    ],
    crossLinkLabel: '관련 문서',
    crossLinkText: '개인정보 처리방침 보기',
  },
};
