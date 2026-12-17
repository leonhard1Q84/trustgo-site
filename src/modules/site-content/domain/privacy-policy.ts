import type { LocalizedLegalDocuments } from './legal-types';

const SUPPORT_EMAIL = 'support@trustgo.tech';

export const PRIVACY_POLICY_DOCS: LocalizedLegalDocuments = {
  en: {
    title: 'TrustGo Privacy Policy',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: 'December 17, 2026',
    tocLabel: 'On this page',
    intro:
      'We respect your privacy and explain below how we handle your personal information when you use our website, create an account, book a rental vehicle, or contact us.',
    sections: [
      {
        id: 'information-we-collect',
        heading: '1. Information We Collect',
        blocks: [
          {
            type: 'paragraph',
            text: 'We collect only the information necessary to provide our services, including:',
          },
          {
            type: 'bullets',
            items: [
              {
                label: 'Contact & Account Details',
                text: 'Name, email address, phone number, language preference, account credentials, and saved traveler details.',
              },
              {
                label: 'Booking & Trip Details',
                text: 'Pick-up and drop-off locations, dates and times, driver age, license issuing country, optional flight number, and booking or cancellation records.',
              },
              {
                label: 'Verification Documents',
                text: 'Driving license, passport, International Driving Permit, or certified translations where online check-in or manual review applies.',
              },
              {
                label: 'Payment & Billing Records',
                text: 'Payment and refund statuses, amounts, currencies, and transaction references. TrustGo does not store full card numbers or CVC/CVV codes.',
              },
              {
                label: 'Support & Communications',
                text: 'Inquiries, complaints, incident records, or dispute materials you submit.',
              },
              {
                label: 'Usage & Preference Data',
                text: 'IP address, device/browser details, and cookies/analytics data where you have consented.',
              },
              {
                label: 'Partnership Inquiries',
                text: 'Business contact details submitted through our partnership forms.',
              },
            ],
          },
        ],
      },
      {
        id: 'how-we-use',
        heading: '2. How We Use Information',
        blocks: [
          { type: 'paragraph', text: 'We use your information to:' },
          {
            type: 'bullets',
            items: [
              { text: 'Provide vehicle search, quotes, booking confirmation, order management, cancellations, and refunds.' },
              { text: 'Verify driver eligibility and pick-up requirements.' },
              { text: 'Send essential service notices (such as booking confirmations, pick-up reminders, and cancellation updates).' },
              { text: 'Provide customer support and handle incidents or billing disputes.' },
              { text: 'Maintain platform security, prevent fraud, and comply with tax, accounting, traffic-violation, and legal obligations.' },
              { text: 'Improve our website or send marketing offers where you have consented (you may opt out at any time).' },
            ],
          },
        ],
      },
      {
        id: 'sharing',
        heading: '3. Sharing Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'We do not sell your personal information. We share it only as needed with:',
          },
          {
            type: 'bullets',
            items: [
              {
                label: 'TrustGo depots and local partner depots',
                text: 'To complete pick-up, return, deposits, insurance, and on-site service.',
              },
              {
                label: 'Service providers',
                text: 'Payment, notification, support, insurance, roadside assistance, and technology service providers.',
              },
              {
                label: 'Advisers and authorities',
                text: 'Professional advisers and government or law-enforcement authorities where required by law or to protect legal rights.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'When you sign a rental agreement at pick-up, the local depot’s own privacy policy and local laws also apply.',
          },
        ],
      },
      {
        id: 'cookies',
        heading: '4. Cookies & Analytics',
        blocks: [
          {
            type: 'paragraph',
            text: 'Only cookies strictly necessary for website operation are enabled by default. Analytics and marketing cookies are off by default and activate only with your consent.',
          },
          {
            type: 'cookieActions',
            textBefore: 'You can change or withdraw your preferences anytime via ',
            settingsLabel: 'Cookie Settings',
            textMiddle: '. For details, please review our ',
            policyLabel: 'Cookie Policy',
            textAfter: '.',
          },
        ],
      },
      {
        id: 'retention-transfers',
        heading: '5. Retention & International Transfers',
        blocks: [
          {
            type: 'paragraph',
            text: 'We retain personal information only as long as needed for service delivery and legal, tax, accounting, or dispute obligations, then delete or anonymize it.',
          },
          {
            type: 'paragraph',
            text: 'Because car rentals involve cross-border travel, your information may be transferred outside your region (including to your rental destination) with appropriate safeguards required by applicable law.',
          },
        ],
      },
      {
        id: 'security',
        heading: '6. Security',
        blocks: [
          {
            type: 'paragraph',
            text: 'We use reasonable technical and organizational measures, such as encrypted transmission and access controls, to protect your information.',
          },
          {
            type: 'paragraph',
            text: 'TrustGo will never ask for your full card number, CVC, or password via text or direct message. Please verify our domain (trustgorental.com) and official email (support@trustgo.tech).',
          },
        ],
      },
      {
        id: 'your-rights',
        heading: '7. Your Rights',
        blocks: [
          {
            type: 'paragraph',
            text: 'Under Hong Kong’s Personal Data (Privacy) Ordinance (PDPO) and other applicable laws in your jurisdiction, you may request access to, correction of, or deletion of your personal information, and withdraw consent for optional cookies or marketing. We may verify your identity before completing a request.',
          },
        ],
      },
      {
        id: 'minors',
        heading: '8. Minors',
        blocks: [
          {
            type: 'paragraph',
            text: 'Our services are intended for adults legally eligible to rent vehicles. We do not knowingly collect personal information from minors.',
          },
        ],
      },
      {
        id: 'updates-language',
        heading: '9. Updates & Prevailing Language',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may update this policy from time to time and revise the “Last updated” date above. Where this policy is provided in multiple languages, the English version prevails in case of conflict, unless mandatory local law requires otherwise.',
          },
        ],
      },
      {
        id: 'contact',
        heading: '10. Contact Us',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: 'Operator',
            operatorValue: 'Easytrip Car Rental Limited (Hong Kong)',
            emailLabel: 'Official Email',
            email: SUPPORT_EMAIL,
            note: 'For privacy inquiries, rights requests, or statutory details (including our registered office address), please email us.',
          },
        ],
      },
    ],
    crossLinkLabel: 'Related document',
    crossLinkText: 'Read our Terms of Service',
  },

  zh: {
    title: 'TrustGo 隱私政策',
    lastUpdatedLabel: '最後更新日期',
    lastUpdatedDate: '2026年12月17日',
    tocLabel: '本頁目錄',
    intro:
      '我們重視您的隱私，本政策說明您在瀏覽網站、註冊帳號、預訂租車及聯繫客服時，我們如何處理您的個人資料。',
    sections: [
      {
        id: 'information-we-collect',
        heading: '1. 我們收集的資訊',
        blocks: [
          { type: 'paragraph', text: '僅在提供服務所需的必要範圍內，我們可能收集以下類別的資訊：' },
          {
            type: 'bullets',
            items: [
              { label: '身分與聯繫資訊', text: '姓名、電子郵件、電話、語言偏好、帳號資訊及您儲存的常用駕駛人／聯絡人資訊。' },
              { label: '預訂與行程資訊', text: '取還車門店、日期時間、駕駛人年齡、駕照簽發國家／地區、航班號（如填寫）、訂單及取消紀錄。' },
              { label: '證件資訊', text: '在啟用線上身分核驗或人工審核時，所需的駕照、護照、國際駕照或官方翻譯件。' },
              { label: '支付與費用紀錄', text: '支付與退款狀態、金額、幣種及交易流水號。TrustGo 不保存您的完整銀行卡號或安全碼（CVC/CVV）。' },
              { label: '客服與溝通紀錄', text: '諮詢、申訴、事故或費用爭議中提交的資訊與材料。' },
              { label: '存取與偏好資訊', text: 'IP 位址、裝置與瀏覽器資訊，以及您同意開啟的 Cookie 與分析資料。' },
              { label: '合作諮詢資訊', text: '您在加盟或商業合作頁面主動提交的聯絡與業務資訊。' },
            ],
          },
        ],
      },
      {
        id: 'how-we-use',
        heading: '2. 資訊的使用目的',
        blocks: [
          { type: 'paragraph', text: '我們將您的資訊用於：' },
          {
            type: 'bullets',
            items: [
              { text: '提供車輛查詢、報價、預訂確認、訂單管理、取消及退款服務。' },
              { text: '核驗駕駛人資格及門店取車要求。' },
              { text: '發送訂單確認、取車提醒、取消結果等必要服務通知。' },
              { text: '提供客戶支援、處理事故或費用爭議。' },
              { text: '保障網站安全、防範詐欺及履行稅務、會計、交通違規協查等法定義務。' },
              { text: '在獲得您同意後，優化網站體驗或發送行銷優惠資訊（您可隨時取消訂閱）。' },
            ],
          },
        ],
      },
      {
        id: 'sharing',
        heading: '3. 向第三方提供資訊',
        blocks: [
          { type: 'paragraph', text: '我們不出售您的個人資料。僅在履約或法律要求時，我們會向以下類別的第三方在必要範圍內提供資訊：' },
          {
            type: 'bullets',
            items: [
              { label: 'TrustGo 門店及當地合作門店', text: '用於辦理取還車、押金、保險及現場服務。' },
              { label: '服務供應商', text: '支付、通知、客服、保險、道路救援及技術支援服務商。' },
              { label: '專業顧問與主管機關', text: '法律、審計顧問及政府／司法／執法機構（如法律要求或為維護合法權益）。' },
            ],
          },
          { type: 'paragraph', text: '您在取車時與當地門店簽署的租賃協議，將同時受該門店隱私政策及當地法律約束。' },
        ],
      },
      {
        id: 'cookies',
        heading: '4. Cookie 與分析工具',
        blocks: [
          { type: 'paragraph', text: '我們僅預設啟用保障網站正常運作所必需的 Cookie。分析與行銷類 Cookie 預設關閉，僅在您明確同意後開啟。' },
          {
            type: 'cookieActions',
            textBefore: '您可隨時透過 ',
            settingsLabel: 'Cookie 設定',
            textMiddle: ' 修改或撤回選擇。詳情請參閱 ',
            policyLabel: 'Cookie 政策',
            textAfter: '。',
          },
        ],
      },
      {
        id: 'retention-transfers',
        heading: '5. 資訊留存與跨境傳輸',
        blocks: [
          { type: 'paragraph', text: '我們僅在實現服務目的及滿足法律、稅務、會計與爭議解決所需期限內保留個人資料，期滿後予以刪除或匿名化。' },
          { type: 'paragraph', text: '因涉及跨境租車與國際服務，您的資訊可能會被傳輸至您居住地以外的地區（如取車目的地門店所在國家／地區）；我們將按適用法律採取合理保護措施。' },
        ],
      },
      {
        id: 'security',
        heading: '6. 資訊安全',
        blocks: [
          { type: 'paragraph', text: '我們採取加密傳輸、存取控制等合理的技術與管理措施保護您的資訊。' },
          { type: 'paragraph', text: '請注意，TrustGo 絕不會透過簡訊或私訊索要您的完整卡號、安全碼或密碼；如有疑問，請核對官網網域（trustgorental.com）及官方信箱（support@trustgo.tech）。' },
        ],
      },
      {
        id: 'your-rights',
        heading: '7. 您的權利',
        blocks: [
          { type: 'paragraph', text: '依據香港《個人資料（私隱）條例》（PDPO）及您所在地區的適用法律，您有權查詢、更正、刪除您的個人資料，或撤回對非必要 Cookie 與行銷通訊的同意。為保障安全，我們在處理請求前可能會核驗您的身分。' },
        ],
      },
      {
        id: 'minors',
        heading: '8. 未成年人保護',
        blocks: [
          { type: 'paragraph', text: '本服務僅面向符合法定駕齡及完全民事行為能力的成年人，我們不會故意收集未成年人的個人資料。' },
        ],
      },
      {
        id: 'updates-language',
        heading: '9. 政策更新與語言版本',
        blocks: [
          { type: 'paragraph', text: '我們可能不時更新本政策並在頁面頂部標註更新日期。本政策提供多語言版本；如有歧義，除當地強制法律另有規定外，以英文版為準。' },
        ],
      },
      {
        id: 'contact',
        heading: '10. 聯繫我們',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: '營運主體',
            operatorValue: 'Easytrip Car Rental Limited（香港）',
            emailLabel: '官方信箱',
            email: SUPPORT_EMAIL,
            note: '如對本政策有疑問、需行使隱私權利或查詢公司註冊地址等法定資料，請來信聯繫。',
          },
        ],
      },
    ],
    crossLinkLabel: '相關文件',
    crossLinkText: '查看服務條款',
  },

  ja: {
    title: 'TrustGo プライバシーポリシー',
    lastUpdatedLabel: '最終更新日',
    lastUpdatedDate: '2026年12月17日',
    tocLabel: '目次',
    intro:
      '当社はお客様のプライバシーを尊重し、ウェブサイトのご利用、アカウント登録、レンタカーのご予約、お問い合わせに伴う個人情報の取り扱いについて以下に定めます。',
    sections: [
      {
        id: 'information-we-collect',
        heading: '1. 収集する情報',
        blocks: [
          { type: 'paragraph', text: '当社は、サービス提供に必要な範囲に限り、以下の情報を収集する場合があります。' },
          {
            type: 'bullets',
            items: [
              { label: '連絡先・アカウント情報', text: '氏名、メールアドレス、電話番号、言語設定、アカウント認証情報、登録済みの運転者・連絡先情報。' },
              { label: '予約・旅程情報', text: '貸渡・返却店舗、日時、運転者の年齢、免許証発行国、便名（任意）、予約およびキャンセル履歴。' },
              { label: '本人確認書類', text: 'オンラインチェックインや事前確認を利用される場合の運転免許証、パスポート、国際運転免許証または公式翻訳文。' },
              { label: '決済・請求記録', text: '決済・返金状況、金額、通貨、取引参照番号。なお、TrustGo はカード番号全体およびセキュリティコード（CVC/CVV）を保存しません。' },
              { label: 'サポート履歴', text: 'お問い合わせ、ご意見、事故や料金に関するご申告内容および提出資料。' },
              { label: '利用・環境情報', text: 'IP アドレス、端末・ブラウザ情報、ならびにお客様の同意を得た Cookie・アクセス解析データ。' },
              { label: 'パートナー提携に関する情報', text: '加盟・法人提携フォームからご送信いただいたご担当者様情報。' },
            ],
          },
        ],
      },
      {
        id: 'how-we-use',
        heading: '2. 利用目的',
        blocks: [
          { type: 'paragraph', text: '収集した情報は、以下の目的で利用します。' },
          {
            type: 'bullets',
            items: [
              { text: '車両検索、見積り、予約確定、予約管理、キャンセルおよび返金手続きの提供。' },
              { text: '運転資格および店舗での貸渡条件の確認。' },
              { text: '予約確認、貸渡リマインド、キャンセル結果など、サービス提供に必須の通知送信。' },
              { text: 'カスタマーサポートの提供、事故・料金トラブルへの対応。' },
              { text: 'セキュリティ維持、不正防止、税務・会計・交通違反照会その他法令上の義務の履行。' },
              { text: 'お客様の同意を得た上でのサイト改善およびプロモーション情報の配信（いつでも配信停止可能）。' },
            ],
          },
        ],
      },
      {
        id: 'sharing',
        heading: '3. 第三者への提供',
        blocks: [
          { type: 'paragraph', text: '当社はお客様の個人情報を販売しません。サービス履行または法令上必要な場合に限り、以下の区分に該当する第三者へ提供します。' },
          {
            type: 'bullets',
            items: [
              { label: 'TrustGo 店舗および現地提携店舗', text: '車両の貸渡・返却、デポジット、保険および現地対応のため。' },
              { label: '業務委託先・サービス提供者', text: '決済、通知配信、サポート、保険、ロードサービス、技術基盤を提供する事業者。' },
              { label: '専門家および公的機関', text: '法令に基づく場合や権利保護のために必要な法律・会計専門家、行政・司法・警察機関。' },
            ],
          },
          { type: 'paragraph', text: '現地店舗で貸渡契約を締結される場合、当該店舗のプライバシーポリシーおよび現地法令も併せて適用されます。' },
        ],
      },
      {
        id: 'cookies',
        heading: '4. Cookie および解析ツール',
        blocks: [
          { type: 'paragraph', text: '初期設定では、サイトの正常な動作に必須の Cookie のみを有効にしています。解析およびマーケティング用の Cookie は初期設定でオフとなっており、お客様の明確な同意を得た場合にのみ有効化されます。' },
          {
            type: 'cookieActions',
            textBefore: '設定はいつでも ',
            settingsLabel: 'Cookie 設定',
            textMiddle: ' から変更・撤回できます。詳細は ',
            policyLabel: 'Cookie ポリシー',
            textAfter: ' をご覧ください。',
          },
        ],
      },
      {
        id: 'retention-transfers',
        heading: '5. 保存期間と越境移転',
        blocks: [
          { type: 'paragraph', text: '個人情報は、利用目的の達成および法令・税務・会計・紛争解決に必要な期間のみ保存し、期間満了後は削除または匿名化します。' },
          { type: 'paragraph', text: '越境でのレンタカー手配に伴い、お客様のお住まいの国・地域外（貸渡店舗の所在地など）へ情報が移転される場合があります。当社は適用法令に基づき適切な保護措置を講じます。' },
        ],
      },
      {
        id: 'security',
        heading: '6. 安全管理',
        blocks: [
          { type: 'paragraph', text: '当社は、通信の暗号化やアクセス制限など、合理的な技術的・組織的安全管理措置を講じます。' },
          { type: 'paragraph', text: 'TrustGo が SMS や SNS のダイレクトメッセージでカード番号全体、セキュリティコード、パスワードをお尋ねすることはありません。公式サイト（trustgorental.com）および公式メール（support@trustgo.tech）をご確認ください。' },
        ],
      },
      {
        id: 'your-rights',
        heading: '7. お客様の権利',
        blocks: [
          { type: 'paragraph', text: '香港の個人データ（プライバシー）条例（PDPO）およびお客様に適用される各地域の法令に基づき、個人情報の開示・訂正・削除、ならびに任意の Cookie やマーケティング配信への同意撤回を請求できます。対応にあたりご本人確認をお願いする場合があります。' },
        ],
      },
      {
        id: 'minors',
        heading: '8. 未成年者について',
        blocks: [
          { type: 'paragraph', text: '当サービスは、法的にレンタカーを契約可能な成人を対象としており、未成年者の個人情報を意図的に収集することはありません。' },
        ],
      },
      {
        id: 'updates-language',
        heading: '9. 改定および優先言語',
        blocks: [
          { type: 'paragraph', text: '本ポリシーは必要に応じて改定することがあり、改定時は上部の最終更新日を更新します。他言語版と内容に相違がある場合は、現地の強行法規に別段の定めがない限り英語版を優先します。' },
        ],
      },
      {
        id: 'contact',
        heading: '10. お問い合わせ',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: '運営事業者',
            operatorValue: 'Easytrip Car Rental Limited（香港）',
            emailLabel: '公式メール',
            email: SUPPORT_EMAIL,
            note: '本ポリシーに関するご質問、各種ご請求、または登記住所等の法定情報の照会は、上記メールまでご連絡ください。',
          },
        ],
      },
    ],
    crossLinkLabel: '関連規約',
    crossLinkText: '利用規約を読む',
  },

  es: {
    title: 'Política de Privacidad de TrustGo',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: '17 de diciembre de 2026',
    tocLabel: 'En esta página',
    intro:
      'Respetamos tu privacidad y a continuación explicamos cómo tratamos tus datos personales cuando visitas nuestro sitio web, creas una cuenta, reservas un vehículo o te pones en contacto con nosotros.',
    sections: [
      {
        id: 'information-we-collect',
        heading: '1. Información que recopilamos',
        blocks: [
          { type: 'paragraph', text: 'Solo recopilamos la información necesaria para prestar nuestros servicios, incluyendo:' },
          {
            type: 'bullets',
            items: [
              { label: 'Datos de contacto y cuenta', text: 'Nombre, correo electrónico, teléfono, idioma preferido, credenciales de cuenta y viajeros guardados.' },
              { label: 'Datos de reserva y viaje', text: 'Oficinas de recogida y devolución, fechas y horas, edad del conductor, país de emisión del permiso, número de vuelo (opcional) y registros de reserva o cancelación.' },
              { label: 'Documentos de verificación', text: 'Permiso de conducir, pasaporte, Permiso Internacional de Conducción o traducciones oficiales cuando aplique el registro en línea o la revisión manual.' },
              { label: 'Registros de pago y facturación', text: 'Estado de pagos y reembolsos, importes, divisas y referencias de transacción. TrustGo no almacena números completos de tarjeta ni códigos CVC/CVV.' },
              { label: 'Soporte y comunicaciones', text: 'Consultas, reclamaciones, informes de incidentes o documentación de disputas que envíes.' },
              { label: 'Datos de uso y preferencias', text: 'Dirección IP, información del dispositivo/navegador y cookies o analítica únicamente cuando hayas dado tu consentimiento.' },
              { label: 'Consultas de colaboración', text: 'Datos comerciales enviados a través de nuestros formularios de franquicia o colaboración.' },
            ],
          },
        ],
      },
      {
        id: 'how-we-use',
        heading: '2. Cómo utilizamos la información',
        blocks: [
          { type: 'paragraph', text: 'Utilizamos tus datos para:' },
          {
            type: 'bullets',
            items: [
              { text: 'Ofrecer búsqueda de vehículos, presupuestos, confirmación de reservas, gestión de pedidos, cancelaciones y reembolsos.' },
              { text: 'Verificar la elegibilidad del conductor y los requisitos de recogida.' },
              { text: 'Enviar notificaciones esenciales del servicio (confirmaciones, recordatorios de recogida y avisos de cancelación).' },
              { text: 'Prestar atención al cliente y gestionar incidencias o disputas de cobro.' },
              { text: 'Mantener la seguridad, prevenir el fraude y cumplir obligaciones fiscales, contables, de tráfico y legales.' },
              { text: 'Mejorar el sitio web o enviar comunicaciones promocionales si has dado tu consentimiento (puedes darte de baja en cualquier momento).' },
            ],
          },
        ],
      },
      {
        id: 'sharing',
        heading: '3. Cómo compartimos la información',
        blocks: [
          { type: 'paragraph', text: 'No vendemos tus datos personales. Solo los compartimos cuando es necesario con:' },
          {
            type: 'bullets',
            items: [
              { label: 'Oficinas de TrustGo y proveedores locales asociados', text: 'Para gestionar la recogida, devolución, depósito, seguro y atención en destino.' },
              { label: 'Proveedores de servicios', text: 'Servicios de pago, notificaciones, soporte, seguros, asistencia en carretera e infraestructura tecnológica.' },
              { label: 'Asesores y autoridades', text: 'Asesores profesionales y autoridades gubernamentales o policiales cuando lo exija la ley o para proteger derechos legales.' },
            ],
          },
          { type: 'paragraph', text: 'Al firmar un contrato de alquiler en la recogida, también aplicarán la política de privacidad de la oficina local y las leyes locales.' },
        ],
      },
      {
        id: 'cookies',
        heading: '4. Cookies y analítica',
        blocks: [
          { type: 'paragraph', text: 'Solo las cookies estrictamente necesarias para el funcionamiento del sitio están activas por defecto. Las cookies de analítica y marketing permanecen desactivadas salvo que otorgues tu consentimiento.' },
          {
            type: 'cookieActions',
            textBefore: 'Puedes modificar o retirar tu consentimiento en cualquier momento desde ',
            settingsLabel: 'Configuración de cookies',
            textMiddle: '. Para más información, consulta nuestra ',
            policyLabel: 'Política de cookies',
            textAfter: '.',
          },
        ],
      },
      {
        id: 'retention-transfers',
        heading: '5. Conservación y transferencias internacionales',
        blocks: [
          { type: 'paragraph', text: 'Conservamos los datos personales únicamente durante el tiempo necesario para prestar el servicio y cumplir obligaciones legales, fiscales, contables o de resolución de disputas; después los eliminamos o anonimizamos.' },
          { type: 'paragraph', text: 'Dado que los viajes pueden ser internacionales, tus datos podrán transferirse fuera de tu región (incluido el destino del alquiler) aplicando las garantías exigidas por la normativa aplicable.' },
        ],
      },
      {
        id: 'security',
        heading: '6. Seguridad',
        blocks: [
          { type: 'paragraph', text: 'Aplicamos medidas técnicas y organizativas razonables, como transmisión cifrada y controles de acceso, para proteger tu información.' },
          { type: 'paragraph', text: 'TrustGo nunca te pedirá el número completo de tu tarjeta, código CVC ni contraseña por mensaje de texto o mensaje directo. Verifica siempre nuestro dominio (trustgorental.com) y correo oficial (support@trustgo.tech).' },
        ],
      },
      {
        id: 'your-rights',
        heading: '7. Tus derechos',
        blocks: [
          { type: 'paragraph', text: 'De conformidad con la Ordenanza de Datos Personales (Privacidad) de Hong Kong (PDPO) y demás leyes aplicables en tu jurisdicción, puedes solicitar el acceso, corrección o eliminación de tus datos, así como retirar tu consentimiento para cookies opcionales o marketing. Podremos verificar tu identidad antes de atender la solicitud.' },
        ],
      },
      {
        id: 'minors',
        heading: '8. Menores de edad',
        blocks: [
          { type: 'paragraph', text: 'Nuestros servicios están dirigidos a adultos legalmente habilitados para alquilar vehículos. No recopilamos deliberadamente datos personales de menores.' },
        ],
      },
      {
        id: 'updates-language',
        heading: '9. Actualizaciones e idioma prevaleciente',
        blocks: [
          { type: 'paragraph', text: 'Podemos actualizar esta política periódicamente indicando la nueva fecha en la parte superior. En caso de discrepancia entre traducciones, prevalecerá la versión en inglés, salvo que la ley local imperativa disponga lo contrario.' },
        ],
      },
      {
        id: 'contact',
        heading: '10. Contacto',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: 'Operador',
            operatorValue: 'Easytrip Car Rental Limited (Hong Kong)',
            emailLabel: 'Correo oficial',
            email: SUPPORT_EMAIL,
            note: 'Para consultas sobre privacidad, ejercicio de derechos o datos societarios (incluido nuestro domicilio social), escríbenos por correo electrónico.',
          },
        ],
      },
    ],
    crossLinkLabel: 'Documento relacionado',
    crossLinkText: 'Leer los Términos del Servicio',
  },

  ko: {
    title: 'TrustGo 개인정보 처리방침',
    lastUpdatedLabel: '최종 업데이트',
    lastUpdatedDate: '2026년 12월 17일',
    tocLabel: '목차',
    intro:
      '당사는 고객의 개인정보를 소중히 여기며, 웹사이트 이용, 계정 등록, 차량 예약 및 고객 문의 시 개인정보를 어떻게 처리하는지 아래와 같이 안내합니다.',
    sections: [
      {
        id: 'information-we-collect',
        heading: '1. 수집하는 정보',
        blocks: [
          { type: 'paragraph', text: '당사는 서비스 제공에 필요한 최소한의 범위에서 다음 정보를 수집할 수 있습니다.' },
          {
            type: 'bullets',
            items: [
              { label: '연락처 및 계정 정보', text: '성명, 이메일, 전화번호, 언어 설정, 계정 로그인 정보 및 저장된 운전자/연락처 정보.' },
              { label: '예약 및 여행 정보', text: '인수·반납 지점, 날짜 및 시간, 운전자 연령, 면허 발급 국가, 항공편명(선택), 예약 및 취소 기록.' },
              { label: '본인 확인 서류', text: '온라인 체크인 또는 수동 검토가 적용되는 경우의 운전면허증, 여권, 국제운전면허증 또는 공증 번역본.' },
              { label: '결제 및 청구 기록', text: '결제 및 환불 상태, 금액, 통화 및 거래 참조 번호. TrustGo는 전체 카드 번호나 CVC/CVV 코드를 저장하지 않습니다.' },
              { label: '고객지원 및 소통 기록', text: '문의, 민원, 사고 또는 요금 분쟁과 관련하여 제출한 내용 및 자료.' },
              { label: '이용 및 환경 설정 정보', text: 'IP 주소, 기기·브라우저 정보 및 고객이 동의한 쿠키·분석 데이터.' },
              { label: '제휴 문의 정보', text: '제휴 또는 파트너십 양식을 통해 제출한 담당자 및 사업 정보.' },
            ],
          },
        ],
      },
      {
        id: 'how-we-use',
        heading: '2. 정보의 이용 목적',
        blocks: [
          { type: 'paragraph', text: '수집한 정보는 다음 목적을 위해 사용됩니다.' },
          {
            type: 'bullets',
            items: [
              { text: '차량 검색, 견적, 예약 확정, 예약 관리, 취소 및 환불 서비스 제공.' },
              { text: '운전자 자격 및 지점 인수 요건 확인.' },
              { text: '예약 확정, 인수 알림, 취소 결과 등 필수 서비스 안내 발송.' },
              { text: '고객 지원 제공, 사고 및 요금 분쟁 처리.' },
              { text: '보안 유지, 부정 이용 방지 및 세무·회계·교통법규 위반 협조 등 법적 의무 이행.' },
              { text: '고객 동의 시 웹사이트 개선 및 마케팅 혜택 안내(언제든 수신 거부 가능).' },
            ],
          },
        ],
      },
      {
        id: 'sharing',
        heading: '3. 제3자 제공',
        blocks: [
          { type: 'paragraph', text: '당사는 고객의 개인정보를 판매하지 않습니다. 서비스 이행 또는 법적 요구가 있는 경우에 한해 필요한 범위 내에서 다음 제3자와 공유합니다.' },
          {
            type: 'bullets',
            items: [
              { label: 'TrustGo 지점 및 현지 제휴 지점', text: '차량 인수·반납, 보증금, 보험 및 현장 서비스 제공.' },
              { label: '서비스 제공업체', text: '결제, 알림, 고객지원, 보험, 긴급출동 및 기술 인프라 제공업체.' },
              { label: '전문 자문 및 공공기관', text: '법률·회계 자문 및 법령상 요구되거나 권리 보호를 위해 필요한 정부·사법·수사기관.' },
            ],
          },
          { type: 'paragraph', text: '현장 인수 시 체결하는 임대차 계약에는 해당 지점의 개인정보 처리방침 및 현지 법령이 함께 적용됩니다.' },
        ],
      },
      {
        id: 'cookies',
        heading: '4. 쿠키 및 분석 도구',
        blocks: [
          { type: 'paragraph', text: '기본적으로 웹사이트 정상 작동에 필수적인 쿠키만 활성화됩니다. 분석 및 마케팅 쿠키는 기본 비활성화되어 있으며 고객의 명시적 동의가 있을 때만 사용됩니다.' },
          {
            type: 'cookieActions',
            textBefore: '언제든지 ',
            settingsLabel: '쿠키 설정',
            textMiddle: '에서 동의를 변경하거나 철회할 수 있습니다. 자세한 내용은 ',
            policyLabel: '쿠키 정책',
            textAfter: '을 참고하세요.',
          },
        ],
      },
      {
        id: 'retention-transfers',
        heading: '5. 보관 기간 및 국외 이전',
        blocks: [
          { type: 'paragraph', text: '개인정보는 서비스 제공 및 법령·세무·회계·분쟁 해결에 필요한 기간 동안만 보관한 뒤 삭제하거나 익명화합니다.' },
          { type: 'paragraph', text: '해외 렌터카 특성상 개인정보가 거주 국가/지역 외부(차량 인수 목적지 등)로 이전될 수 있으며, 당사는 관련 법령에 따른 적절한 보호 조치를 취합니다.' },
        ],
      },
      {
        id: 'security',
        heading: '6. 보안',
        blocks: [
          { type: 'paragraph', text: '당사는 암호화 전송 및 접근 통제 등 합리적인 기술적·관리적 보호 조치를 시행합니다.' },
          { type: 'paragraph', text: 'TrustGo는 문자나 소셜 미디어 메시지로 전체 카드 번호, CVC 또는 비밀번호를 절대 요구하지 않습니다. 공식 도메인(trustgorental.com)과 공식 이메일(support@trustgo.tech)을 확인해 주세요.' },
        ],
      },
      {
        id: 'your-rights',
        heading: '7. 고객의 권리',
        blocks: [
          { type: 'paragraph', text: '홍콩 개인정보(프라이버시) 조례(PDPO) 및 거주 지역의 관련 법령에 따라 개인정보 열람·정정·삭제를 요청하고, 선택적 쿠키 및 마케팅 동의를 철회할 수 있습니다. 안전한 처리를 위해 본인 확인 절차를 거칠 수 있습니다.' },
        ],
      },
      {
        id: 'minors',
        heading: '8. 미성년자 보호',
        blocks: [
          { type: 'paragraph', text: '본 서비스는 법적으로 차량을 대여할 수 있는 성인을 대상으로 하며, 미성년자의 개인정보를 고의로 수집하지 않습니다.' },
        ],
      },
      {
        id: 'updates-language',
        heading: '9. 개정 및 우선 언어',
        blocks: [
          { type: 'paragraph', text: '당사는 본 방침을 수시로 업데이트할 수 있으며 상단의 최종 업데이트 날짜를 수정합니다. 다국어 번역본 간에 차이가 있는 경우, 현지 강행 법규에 별도 규정이 없는 한 영문본이 우선합니다.' },
        ],
      },
      {
        id: 'contact',
        heading: '10. 문의처',
        blocks: [
          {
            type: 'contactCard',
            operatorLabel: '운영 주체',
            operatorValue: 'Easytrip Car Rental Limited (홍콩)',
            emailLabel: '공식 이메일',
            email: SUPPORT_EMAIL,
            note: '개인정보 문의, 권리 행사 요청 또는 등록 주소 등 법정 정보 확인은 위 이메일로 연락해 주세요.',
          },
        ],
      },
    ],
    crossLinkLabel: '관련 문서',
    crossLinkText: '서비스 이용약관 보기',
  },
};
