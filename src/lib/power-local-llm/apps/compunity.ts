// Local AI App Directory — Compunity by Servist Software GmbH (layer: desktop app that answers questions over your own files)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from compunity.ai (home DE/EN, /en/news/, /en/news/install/, /en/files/, /en/privacy/ dated 2026-12-23,
// impressum), api.compunity.ai/konto/agb (terms for Pro, dated 2026-12-20). Not hands-on tested.
// Version note: the download files are named 1.6.0, while the latest dated news entry is 1.5.3 (2026-12-20).
// No software licence text for the app and no public source repository found (the terms cover the Pro subscription).
// Owner decision 2026-12-25: list as LOCAL. An optional own AI service (off by default) sends questions and passages to that provider.
// Last upstream update: 2026-12-20 (news entry 1.5.3) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'compunity',
  name: 'Compunity',
  categories: ['document-pdf-chat', 'local-search'],
  interfaces: ['desktop'],
  locality: 'local', // maker: the AI runs on the computer; an optional own AI service is off by default
  platforms: ['win', 'mac', 'linux'], // Windows 10/11, macOS 14+ Apple silicon only, 64-bit Linux (Ubuntu 22.04+)
  worksWith: ['Qwen3-VL', 'Qwen3-Embedding'],
  engine: 'builtin',
  license: 'Not stated (no source repository found)',
  price: 'freemium', // Free €0; Pro €23.80 a month incl. 19% German VAT (€20 in CH, NO, US, CA, AU); compunity.ai 2026-12-25
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // 16 GB recommended, 8 GB with the Small model; no graphics card needed
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'compunity.ai',
  storeLinks: { web: 'https://compunity.ai' },
  installEffort: 'installer',
  installEvidence: 'compunity.ai/en/news/install/: compunity-1.6.0-setup-de.exe (Windows, not digitally signed), compunity-1.6.0-mac.dmg, compunity-1.6.0-linux.run (run with sh in a terminal); checked 2026-12-25',
  tagline: {
    en: 'Desktop app that answers questions about your own files with sources, using open-weight models on your computer; German and English',
    de: 'Desktop-App, die Fragen zu eigenen Dateien mit Quellenangabe beantwortet, mit Open-Weight-Modellen auf dem Rechner; Deutsch und Englisch',
    fr: 'Application de bureau qui répond aux questions sur vos fichiers en citant la source, avec des modèles locaux ; allemand et anglais',
    es: 'App de escritorio que responde preguntas sobre tus archivos citando la fuente, con modelos en tu equipo; alemán e inglés',
    pt: 'App de desktop que responde perguntas sobre seus arquivos citando a fonte, com modelos no seu computador; alemão e inglês',
    ja: '自分のファイルへの質問に出典付きで答えるデスクトップアプリ。モデルはPC上で動作、対応言語はドイツ語と英語',
    zh: '针对自己的文件提问并附来源回答的桌面应用，模型在本机运行，支持德语和英语',
    ar: 'تطبيق سطح مكتب يجيب عن أسئلتك حول ملفاتك مع ذكر المصدر بنماذج تعمل على جهازك؛ بالألمانية والإنجليزية',
    ko: '내 파일에 대한 질문에 출처와 함께 답하는 데스크톱 앱. 모델은 내 컴퓨터에서 실행되며 독일어·영어 지원',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://compunity.ai/impressum/',
  reviewSlug: 'compunity-review',
  pqReview: { date: '2026-12-25', version: '1.6.0', versionSourceUrl: 'https://compunity.ai/en/news/install/' },
  // Comparison attributes from compunity.ai on 2026-12-25; a missing key = not stated there, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true, privateDocs: true },
  verdict: 'Best for people who want questions about their own documents answered on their own computer in German or English; limited by an unsigned Windows installer, about 17 GB of disk use, fewer features on macOS and Linux, and no published licence text for the app.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-20',
  lastUpstreamUpdateSource: 'https://compunity.ai/en/news/',
}
