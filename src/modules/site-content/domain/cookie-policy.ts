import type { LocalizedLegalDocuments } from './legal-types';

const SUPPORT_EMAIL = 'support@trustgo.tech';

export const COOKIE_POLICY_DOCS: LocalizedLegalDocuments = {
  en: {
    title: 'Cookie Policy',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: 'December 17, 2026',
    tocLabel: 'On this page',
    intro:
      'This policy explains how TrustGo (operated by Easytrip Car Rental Limited) uses cookies and similar technologies when you visit our website, and how you can manage your preferences.',
    sections: [
      {
        id: 'what-are-cookies',
        heading: '1. What Are Cookies',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cookies are small text files stored in your browser when you visit a website. They help keep the site working properly, remember your language preferences, and—with your consent—help us understand how visitors use the site.',
          },
        ],
      },
      {
        id: 'types-of-cookies',
        heading: '2. Types of Cookies We Use',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: 'Necessary Cookies (Always Active)',
                text: 'Required for page loading, language switching, sign-in sessions, booking flows, and site security. These cannot be turned off.',
              },
              {
                label: 'Analytics Cookies (Off by Default)',
                text: 'Help us understand how pages are used so we can improve your experience. Enabled only with your consent.',
              },
              {
                label: 'Marketing Cookies (Off by Default)',
                text: 'Used to measure campaign effectiveness or show more relevant offers. Enabled only with your consent.',
              },
            ],
          },
        ],
      },
      {
        id: 'third-party-cookies',
        heading: '3. Third-Party Cookies',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you use third-party services such as payments or maps, or consent to analytics or marketing features, those third parties (such as Google Analytics) may set cookies under their own privacy policies.',
          },
        ],
      },
      {
        id: 'manage-cookies',
        heading: '4. How to Manage or Disable Cookies',
        blocks: [
          {
            type: 'cookieActions',
            textBefore: 'You can update or withdraw your consent at any time via ',
            settingsLabel: 'Cookie Settings',
            textAfter: ' (also available in the website footer).',
          },
          {
            type: 'paragraph',
            text: 'You can also delete or block cookies in your browser settings. Please note that disabling necessary cookies may prevent parts of the website from working properly.',
          },
        ],
      },
      {
        id: 'updates-contact',
        heading: '5. Updates & Contact Us',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may update this policy from time to time and revise the “Last updated” date above. In case of discrepancy between translations, the English version prevails.',
          },
          {
            type: 'contactCard',
            operatorLabel: 'Operator',
            operatorValue: 'Easytrip Car Rental Limited (Hong Kong)',
            emailLabel: 'Official Email',
            email: SUPPORT_EMAIL,
          },
        ],
      },
    ],
    crossLinkLabel: 'Related document',
    crossLinkText: 'Read our Privacy Policy',
  },

  zh: {
    title: 'Cookie 政策',
    lastUpdatedLabel: '最後更新日期',
    lastUpdatedDate: '2026年12月17日',
    tocLabel: '本頁目錄',
    intro:
      '本政策說明 TrustGo（由 Easytrip Car Rental Limited 營運）在您瀏覽本網站時如何使用 Cookie 及類似技術，以及您如何管理偏好設定。',
    sections: [
      {
        id: 'what-are-cookies',
        heading: '1. 什麼是 Cookie',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cookie 是您瀏覽網站時儲存在瀏覽器中的小型文字檔案，用於保障網站正常運作、記住語言偏好，或在您同意後協助我們了解網站使用情況。',
          },
        ],
      },
      {
        id: 'types-of-cookies',
        heading: '2. 我們使用的 Cookie 類型',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: '必要 Cookie（始終啟用）',
                text: '保障頁面正常載入、語言切換、登入狀態、預訂流程及網站安全，無法關閉。',
              },
              {
                label: '分析 Cookie（預設關閉）',
                text: '協助我們了解頁面瀏覽情況以優化體驗，僅在您明確同意後開啟。',
              },
              {
                label: '行銷 Cookie（預設關閉）',
                text: '用於衡量推廣成效或顯示更相關的優惠資訊，僅在您明確同意後開啟。',
              },
            ],
          },
        ],
      },
      {
        id: 'third-party-cookies',
        heading: '3. 第三方 Cookie',
        blocks: [
          {
            type: 'paragraph',
            text: '當您使用支付、地圖等第三方服務，或同意開啟分析／行銷功能時，相關第三方（如 Google Analytics 等）可能會依其自身隱私政策設定 Cookie。',
          },
        ],
      },
      {
        id: 'manage-cookies',
        heading: '4. 如何管理或關閉 Cookie',
        blocks: [
          {
            type: 'cookieActions',
            textBefore: '您可隨時點擊 ',
            settingsLabel: 'Cookie 設定',
            textAfter: '（或網站頁尾入口）調整或撤回同意。',
          },
          {
            type: 'paragraph',
            text: '您也可以在瀏覽器設定中刪除或封鎖 Cookie，但停用必要 Cookie 可能導致部分功能無法正常使用。',
          },
        ],
      },
      {
        id: 'updates-contact',
        heading: '5. 政策更新與聯繫我們',
        blocks: [
          {
            type: 'paragraph',
            text: '我們可能不時更新本政策並在頂部標註更新日期。如不同語言版本之間存在歧義，以英文版為準。',
          },
          {
            type: 'contactCard',
            operatorLabel: '營運主體',
            operatorValue: 'Easytrip Car Rental Limited（香港）',
            emailLabel: '官方信箱',
            email: SUPPORT_EMAIL,
          },
        ],
      },
    ],
    crossLinkLabel: '相關文件',
    crossLinkText: '查看隱私政策',
  },

  ja: {
    title: 'Cookie ポリシー',
    lastUpdatedLabel: '最終更新日',
    lastUpdatedDate: '2026年12月17日',
    tocLabel: '目次',
    intro:
      '本ポリシーは、TrustGo（運営：Easytrip Car Rental Limited）が本サイトにおいて Cookie および類似技術をどのように使用するか、またお客様が設定を管理する方法について説明します。',
    sections: [
      {
        id: 'what-are-cookies',
        heading: '1. Cookie とは',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cookie とは、ウェブサイトを閲覧した際にブラウザに保存される小さなテキストファイルです。サイトの正常な動作や言語設定の保持、ならびにお客様の同意を得た上での利用状況の把握に使用されます。',
          },
        ],
      },
      {
        id: 'types-of-cookies',
        heading: '2. 使用する Cookie の種類',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: '必須 Cookie（常時有効）',
                text: 'ページの表示、言語切替、ログイン状態、予約手続き、セキュリティ維持に不可欠なため無効化できません。',
              },
              {
                label: '分析 Cookie（初期設定オフ）',
                text: 'サイトの利用状況を把握し体験を改善するために使用します。お客様の明確な同意がある場合にのみ有効になります。',
              },
              {
                label: 'マーケティング Cookie（初期設定オフ）',
                text: 'プロモーション効果の測定や関連性の高いキャンペーン案内のために使用します。お客様の明確な同意がある場合にのみ有効になります。',
              },
            ],
          },
        ],
      },
      {
        id: 'third-party-cookies',
        heading: '3. 第三者の Cookie',
        blocks: [
          {
            type: 'paragraph',
            text: '決済や地図などの外部サービスを利用される場合、または分析・マーケティング機能に同意された場合、当該第三者（Google Analytics 等）が独自のプライバシーポリシーに基づき Cookie を設定することがあります。',
          },
        ],
      },
      {
        id: 'manage-cookies',
        heading: '4. Cookie の管理・無効化',
        blocks: [
          {
            type: 'cookieActions',
            textBefore: 'いつでも ',
            settingsLabel: 'Cookie 設定',
            textAfter: '（またはページフッターのリンク）から同意内容を変更・撤回できます。',
          },
          {
            type: 'paragraph',
            text: 'ブラウザの設定から Cookie を削除・ブロックすることも可能ですが、必須 Cookie を無効にすると一部機能が正常に動作しない場合があります。',
          },
        ],
      },
      {
        id: 'updates-contact',
        heading: '5. 改定およびお問い合わせ',
        blocks: [
          {
            type: 'paragraph',
            text: '本ポリシーは必要に応じて改定することがあります。他言語版と相違がある場合は英語版を優先します。',
          },
          {
            type: 'contactCard',
            operatorLabel: '運営事業者',
            operatorValue: 'Easytrip Car Rental Limited（香港）',
            emailLabel: '公式メール',
            email: SUPPORT_EMAIL,
          },
        ],
      },
    ],
    crossLinkLabel: '関連規約',
    crossLinkText: 'プライバシーポリシーを読む',
  },

  es: {
    title: 'Política de Cookies',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: '17 de diciembre de 2026',
    tocLabel: 'En esta página',
    intro:
      'Esta política explica cómo TrustGo (operado por Easytrip Car Rental Limited) utiliza cookies y tecnologías similares cuando visitas nuestro sitio web, y cómo puedes gestionar tus preferencias.',
    sections: [
      {
        id: 'what-are-cookies',
        heading: '1. ¿Qué son las cookies?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Las cookies son pequeños archivos de texto que se guardan en tu navegador al visitar un sitio web. Sirven para que el sitio funcione correctamente, recordar tus preferencias de idioma y, con tu consentimiento, ayudarnos a entender cómo se utiliza.',
          },
        ],
      },
      {
        id: 'types-of-cookies',
        heading: '2. Tipos de cookies que utilizamos',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: 'Cookies necesarias (siempre activas)',
                text: 'Indispensables para la carga de páginas, selección de idioma, inicio de sesión, proceso de reserva y seguridad. No pueden desactivarse.',
              },
              {
                label: 'Cookies de analítica (desactivadas por defecto)',
                text: 'Nos ayudan a comprender el uso del sitio para mejorar tu experiencia. Solo se activan con tu consentimiento.',
              },
              {
                label: 'Cookies de marketing (desactivadas por defecto)',
                text: 'Se utilizan para medir el rendimiento de campañas o mostrar ofertas más relevantes. Solo se activan con tu consentimiento.',
              },
            ],
          },
        ],
      },
      {
        id: 'third-party-cookies',
        heading: '3. Cookies de terceros',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cuando utilizas servicios de terceros (como pagos o mapas) o aceptas las funciones de analítica o marketing, dichos terceros (como Google Analytics) pueden establecer cookies conforme a sus propias políticas de privacidad.',
          },
        ],
      },
      {
        id: 'manage-cookies',
        heading: '4. Cómo gestionar o desactivar las cookies',
        blocks: [
          {
            type: 'cookieActions',
            textBefore: 'Puedes modificar o retirar tu consentimiento en cualquier momento desde ',
            settingsLabel: 'Configuración de cookies',
            textAfter: ' (también disponible en el pie de página).',
          },
          {
            type: 'paragraph',
            text: 'También puedes eliminar o bloquear cookies desde la configuración de tu navegador; no obstante, desactivar las cookies necesarias puede afectar al correcto funcionamiento de algunas funciones.',
          },
        ],
      },
      {
        id: 'updates-contact',
        heading: '5. Actualizaciones y contacto',
        blocks: [
          {
            type: 'paragraph',
            text: 'Podemos actualizar esta política periódicamente indicando la nueva fecha en la parte superior. En caso de discrepancia entre traducciones, prevalecerá la versión en inglés.',
          },
          {
            type: 'contactCard',
            operatorLabel: 'Operador',
            operatorValue: 'Easytrip Car Rental Limited (Hong Kong)',
            emailLabel: 'Correo oficial',
            email: SUPPORT_EMAIL,
          },
        ],
      },
    ],
    crossLinkLabel: 'Documento relacionado',
    crossLinkText: 'Leer la Política de Privacidad',
  },

  ko: {
    title: '쿠키 정책',
    lastUpdatedLabel: '최종 업데이트',
    lastUpdatedDate: '2026년 12월 17일',
    tocLabel: '목차',
    intro:
      '본 정책은 TrustGo(운영: Easytrip Car Rental Limited)가 웹사이트 방문 시 쿠키 및 유사 기술을 어떻게 사용하는지와 고객이 설정을 관리하는 방법을 설명합니다.',
    sections: [
      {
        id: 'what-are-cookies',
        heading: '1. 쿠키란 무엇인가요?',
        blocks: [
          {
            type: 'paragraph',
            text: '쿠키는 웹사이트 방문 시 브라우저에 저장되는 작은 텍스트 파일로, 사이트의 정상 작동과 언어 설정 유지에 사용되며 고객이 동의한 경우 이용 현황을 파악하는 데 도움을 줍니다.',
          },
        ],
      },
      {
        id: 'types-of-cookies',
        heading: '2. 사용하는 쿠키 유형',
        blocks: [
          {
            type: 'bullets',
            items: [
              {
                label: '필수 쿠키 (항상 활성)',
                text: '페이지 로딩, 언어 전환, 로그인 상태, 예약 절차 및 보안을 위해 필요하며 끌 수 없습니다.',
              },
              {
                label: '분석 쿠키 (기본 비활성)',
                text: '페이지 이용 현황을 파악해 사용자 경험을 개선하는 데 사용되며, 명시적 동의 시에만 활성화됩니다.',
              },
              {
                label: '마케팅 쿠키 (기본 비활성)',
                text: '캠페인 효과를 측정하거나 관련성 높은 혜택을 안내하는 데 사용되며, 명시적 동의 시에만 활성화됩니다.',
              },
            ],
          },
        ],
      },
      {
        id: 'third-party-cookies',
        heading: '3. 제3자 쿠키',
        blocks: [
          {
            type: 'paragraph',
            text: '결제·지도 등 외부 서비스를 이용하거나 분석/마케팅 기능에 동의한 경우, 해당 제3자(Google Analytics 등)가 자체 개인정보 처리방침에 따라 쿠키를 설정할 수 있습니다.',
          },
        ],
      },
      {
        id: 'manage-cookies',
        heading: '4. 쿠키 관리 및 차단 방법',
        blocks: [
          {
            type: 'cookieActions',
            textBefore: '언제든지 ',
            settingsLabel: '쿠키 설정',
            textAfter: '(또는 웹사이트 하단 링크)에서 동의를 변경하거나 철회할 수 있습니다.',
          },
          {
            type: 'paragraph',
            text: '브라우저 설정에서 쿠키를 삭제하거나 차단할 수도 있으나, 필수 쿠키를 비활성화하면 일부 기능이 정상적으로 작동하지 않을 수 있습니다.',
          },
        ],
      },
      {
        id: 'updates-contact',
        heading: '5. 개정 및 문의처',
        blocks: [
          {
            type: 'paragraph',
            text: '당사는 본 정책을 수시로 업데이트할 수 있습니다. 번역본 간 차이가 있는 경우 영문본이 우선합니다.',
          },
          {
            type: 'contactCard',
            operatorLabel: '운영 주체',
            operatorValue: 'Easytrip Car Rental Limited (홍콩)',
            emailLabel: '공식 이메일',
            email: SUPPORT_EMAIL,
          },
        ],
      },
    ],
    crossLinkLabel: '관련 문서',
    crossLinkText: '개인정보 처리방침 보기',
  },
};
