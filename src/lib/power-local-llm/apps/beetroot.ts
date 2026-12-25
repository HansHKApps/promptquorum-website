// Local AI App Directory — Beetroot by Max Nardit (layer: clipboard manager with AI transforms)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Facts read 2026-12-25: max.nardit.com/beetroot, GitHub README, PRIVACY.md, AI_SETUP.md, releases API (v1.6.8, 2026-12-17).
// HQ: neither the app privacy policy nor the site privacy page names a country, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'beetroot',
  name: 'Beetroot',
  categories: ['hotkey-menubar-assistants', 'writing-email'],
  interfaces: ['desktop'],
  locality: 'hybrid', // history is local; AI transforms use either a cloud key or a loopback server (Ollama, LM Studio)
  platforms: ['win'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: null,
  stars: 338, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'max.nardit.com/beetroot',
  storeLinks: {
    web: 'https://max.nardit.com/beetroot',
    github: 'https://github.com/mnardit/beetroot-releases',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.6.8 assets Beetroot_1.6.8_x64-setup.exe and .msi (GitHub releases, 2026-12-25); also Microsoft Store',
  installOn: ['win'],
  tagline: {
    en: 'Free, open-source Windows clipboard manager with search, tags and optional AI through a local model or your own key',
    de: 'Kostenloser Open-Source-Zwischenablage-Manager für Windows mit Suche, Tags und optionaler KI über lokales Modell oder eigenen Schlüssel',
    fr: 'Gestionnaire de presse-papiers gratuit et open source pour Windows, avec recherche, étiquettes et IA facultative en local ou avec votre clé',
    ja: '検索とタグを備え、ローカルモデルか自分のキーで任意のAIを使えるWindows向け無料オープンソースのクリップボード管理',
    zh: '免费开源的Windows剪贴板管理器，支持搜索和标签，AI可用本地模型或自己的密钥',
    es: 'Gestor de portapapeles gratuito y de código abierto para Windows con búsqueda, etiquetas e IA opcional local o con tu clave',
    pt: 'Gerenciador de área de transferência gratuito e de código aberto para Windows, com busca, tags e IA opcional local ou com sua chave',
    ar: 'مدير حافظة مجاني مفتوح المصدر لـ Windows مع بحث ووسوم وذكاء اصطناعي اختياري بنموذج محلي أو بمفتاحك',
    ko: '검색과 태그를 갖추고 로컬 모델이나 내 키로 AI를 선택해 쓰는 Windows용 무료 오픈소스 클립보드 관리자',
  },
  reviewSlug: 'beetroot-review',
  pqReview: { version: '1.6.8', date: '2026-12-25', versionSourceUrl: 'https://github.com/mnardit/beetroot-releases/releases' },
  verdict: 'Best for Windows users who want a searchable clipboard history with optional local AI actions; the history database is not encrypted, and search and AI quality were not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/mnardit/beetroot-releases/releases',
}
