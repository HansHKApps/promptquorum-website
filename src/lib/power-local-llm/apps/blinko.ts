// Local AI App Directory — Blinko (layer: notes)
// Added 2026-09-18 per the queued Friday batch from the 2026-09-14 cross-check.
// Canonical repo is github.com/blinkospace/blinko (org renamed from
// blinko-space) — verified 2026-09-18.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'blinko',
  name: 'Blinko',
  categories: ['notes-integrations'],
  interfaces: ['web', 'mobile'],
  locality: 'hybrid', // self-hosted notes store with local LibSQL vector storage, but AI is off until the user configures a provider, which can be a cloud API or a local Ollama, verified 2026-12-14
  platforms: ['mac', 'win', 'linux', 'android', 'selfhosted'], // researched 2026-11-01 — README (github.com/blinkospace/blinko): Tauri builds for macOS, Windows, Android, Linux + documented Docker deployment; iOS/web not stated
  worksWith: ['OpenAI API', 'Ollama'],
  engine: 'external',
  license: 'GPL-3.0',
  price: 'free', // self-hosted edition is fully free; Blinko Cloud is a separate paid managed offering, verified 2026-09-18
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 11299, // github.com/blinkospace/blinko, verified 2026-12-14
  addedDate: '2026-09-18',
  status: 'listed',
  uses: ['docs'],
  url: 'blinko.space',
  tagline: {
    en: 'Open-source, self-hosted note-taking app with RAG-powered natural-language search over your own notes',
    de: 'Open-Source-, selbst gehostete Notiz-App mit RAG-gestützter Suche in natürlicher Sprache über die eigenen Notizen',
    fr: "Application de prise de notes open source et auto-hébergée avec recherche en langage naturel propulsée par le RAG sur vos propres notes",
    ja: 'RAGによる自然言語検索を備えた、オープンソースのセルフホスト型メモアプリ',
    zh: '开源自托管笔记应用，支持基于RAG的自然语言笔记搜索',
    es: 'Aplicación de notas de código abierto y autoalojada con búsqueda en lenguaje natural potenciada por RAG sobre tus propias notas',
    pt: 'Aplicativo de notas de código aberto e auto-hospedado com busca em linguagem natural com tecnologia RAG sobre suas próprias notas',
    ar: 'تطبيق ملاحظات مفتوح المصدر ومستضاف ذاتيًا، يوفر بحثًا باللغة الطبيعية مدعومًا بتقنية RAG عبر ملاحظاتك الخاصة',
    ko: 'RAG 기반 자연어 검색으로 자신의 메모를 탐색할 수 있는 오픈소스 셀프호스팅 메모 앱',
  },
  reviewSlug: 'blinko-review', // dedicated PromptQuorum review — added 2026-09-19
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { noteApp: 'Blinko' },
  installEffort: 'one-command', // server install; the desktop and Android apps are clients for it or for Blinko Cloud
  installEvidence: 'README one-line install.sh (Docker) and docker-compose files; release 1.8.9 assets DMG/EXE/MSI/AppImage/DEB/RPM/APK are client apps; iOS "coming soon" on blinko.space/en/download, read 2026-12-14',
  pqReview: { date: '2026-12-14', version: '1.8.9', versionSourceUrl: 'https://github.com/blinkospace/blinko/releases/tag/1.8.9' },
  lastVerifiedDate: '2026-12-14',
  lastUpstreamUpdate: '2026-12-08', // GitHub API (latest release or push, whichever is newer), read 2026-12-14
  lastUpstreamUpdateSource: 'https://github.com/blinkospace/blinko',
}
