// Local AI App Directory — DogNugget: document Q&A for small property management, contractor and accounting offices (layer: desktop, document chat)
// Added 2027-01-01 after an email from the maker (product address). No hands-on test. No founder badge. The maker's 50% partner programme is NOT joined; no affiliate link.
// Facts read 2027-01-01 from dognugget.app (home, docs, privacy updated 2026-12-29, terms updated 2026-12-31, demo showing version 1.1.0). Fact file: docs/name-search-facts/dognugget.md.
// Locality 'local': the maker says the model ships inside the installer and documents, questions and answers stay on the computer. Network: download, licence check (shop.dognugget.app), optional web search.
// Model and runtime are not named on the pages read.
// Last upstream update: the maker publishes no release date. The setup docs "For version 1.1" are dated 2026-12-31 and the site's app recordings 2026-12-29.
// HQ US: XP Ecosystem LLC, Sheridan, Wyoming (about, privacy and terms pages).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dognugget',
  name: 'DogNugget',
  categories: ['document-pdf-chat'],
  interfaces: ['desktop'],
  locality: 'local', // maker: documents stay on the computer; licence check and optional web search use the internet
  platforms: ['mac', 'win'],
  worksWith: [],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'paid', // $199 once per office pack, up to 10 computers
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // 8 GB; maker's recordings on a laptop without a graphics card
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['docs'],
  url: 'dognugget.app',
  storeLinks: {
    web: 'https://dognugget.app',
  },
  installEffort: 'installer',
  installEvidence: 'On 2027-01-01 dognugget.app/docs said to run the installer sent by email after purchase (Windows .exe, DogNugget-Setup; Mac app), Windows 10/11 and macOS 14 or later.',
  tagline: {
    en: 'Closed-source Windows and Mac app for property, contractor and accounting offices that answers from your own files with AI on your computer and shows the page behind the answer',
    de: 'Closed-Source-App für Windows und Mac für Hausverwaltung, Bau und Buchhaltung, die mit KI auf Ihrem Computer aus eigenen Dateien antwortet und die Seite dazu zeigt',
    fr: 'Application propriétaire Windows et Mac pour la gestion immobilière, les travaux et la comptabilité, qui répond depuis vos fichiers avec une IA sur votre ordinateur et montre la page',
    es: 'App de código cerrado para Windows y Mac para fincas, contratistas y contabilidad, que responde desde tus archivos con IA en tu equipo y muestra la página',
    ja: '不動産管理・工事・会計事務所向けのWindows・Macアプリ。自分のコンピューター上のAIがファイルから回答し、根拠ページを表示します（非公開ソース）',
    zh: '面向物业、工程和会计事务所的闭源 Windows 与 Mac 应用，用您电脑上的 AI 根据自有文件作答并显示依据页面',
    pt: 'App de código fechado para Windows e Mac para imóveis, obras e contabilidade, que responde a partir dos seus arquivos com IA no seu computador e mostra a página',
    ar: 'تطبيق مغلق المصدر لنظامي Windows وMac لمكاتب العقارات والمقاولات والمحاسبة، يجيب من ملفاتك بذكاء اصطناعي على حاسوبك ويعرض الصفحة',
    ko: '부동산 관리, 시공, 회계 사무실용 비공개 소스 Windows·Mac 앱. 내 컴퓨터의 AI가 파일을 바탕으로 답하고 근거 페이지를 보여 줍니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://dognugget.app/privacy', // XP Ecosystem LLC, 75 E 3rd St, Sheridan, WY 82801
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true },
  reviewSlug: 'dognugget-review',
  verdict: 'Best for small property management, contractor or accounting offices that want answers from their own files, with the page to check, for a one-time price; limited by closed source, an online licence check, no trial copy and a model the maker does not name. Not tested by PromptQuorum.',
  pqReview: { date: '2027-01-01', version: '1.1.0', versionSourceUrl: 'https://dognugget.app/play/property/desk' },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31', // setup docs for version 1.1 dated 31 December 2026; no release date published
  lastUpstreamUpdateSource: 'https://dognugget.app/docs',
}
