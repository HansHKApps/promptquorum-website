// Local AI App Directory — digiKam (open-source photo manager, KDE)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against digikam.org (9.2.0 announcement, download, features), docs.digikam.org installation manual and
// invent.kde.org/graphics/digikam (default-branch commits dated 2026-12-25; SPDX GPL-2.0-or-later). Community project: no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'digikam',
  name: 'digiKam',
  categories: ['photo-libraries', 'vision-ocr'],
  interfaces: ['desktop'],
  locality: 'local', // feature list: deep learning models run only on the user's computer; export plugins and remote databases are opt-in
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Immich'], // 9.2.0 export/import plugin
  engine: 'builtin',
  license: 'GPL-2.0-or-later',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // manual: 4GB standard, 16GB for AI; OpenCL GPU recommended, not required
  stars: null, // primary repository is KDE Invent; the GitHub copy is an outdated mirror
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'digikam.org',
  storeLinks: { web: 'https://digikam.org' },
  installEffort: 'installer',
  installEvidence: 'digikam.org/download lists 9.2.0 Windows installer, macOS Silicon/Intel packages and Linux AppImage; checked 2026-12-25',
  tagline: {
    en: 'Free open-source photo manager with local AI face recognition, auto-tags and natural language search',
    de: 'Kostenlose Open-Source-Fotoverwaltung mit lokaler KI für Gesichtserkennung, Auto-Tags und Suche in normaler Sprache',
    fr: 'Gestionnaire de photos libre et gratuit avec IA locale : visages, mots-clés automatiques et recherche en langage naturel',
    es: 'Gestor de fotos libre y gratuito con IA local: reconocimiento de caras, etiquetas automáticas y búsqueda en lenguaje natural',
    pt: 'Gerenciador de fotos livre e grátis com IA local: rostos, marcadores automáticos e busca em linguagem natural',
    ja: '顔認識・自動タグ・自然言語検索にローカルAIを使える無料のオープンソース写真管理ソフト',
    zh: '免费开源照片管理软件，用本地 AI 做人脸识别、自动标签和自然语言搜索',
    ar: 'مدير صور مجاني مفتوح المصدر بذكاء اصطناعي محلي للتعرف على الوجوه والوسوم التلقائية والبحث بلغة طبيعية',
    ko: '얼굴 인식, 자동 태그, 자연어 검색에 로컬 AI를 쓰는 무료 오픈소스 사진 관리 프로그램',
  },
  reviewSlug: 'digikam-review',
  pqReview: { date: '2026-12-25', version: '9.2.0', versionSourceUrl: 'https://www.digikam.org/news/2026-11-29-9.2.0_release_announcement/' },
  // No compare block: the vision-ocr segment's attributes (OCR, multiple images per prompt, local API) are not stated in the pages read.
  verdict: 'Best for people who want a free desktop photo catalogue and editor with AI tagging on their own hardware; limited by the 16 GB RAM the manual lists for AI, packages the manual describes as unsigned and no phone-first backup.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commits on the default branch; latest release 9.2.0 announced 2026-11-29
  lastUpstreamUpdateSource: 'https://invent.kde.org/graphics/digikam/-/commits/master',
}
