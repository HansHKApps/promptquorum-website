// Local AI App Directory — Hob by Frigade (layer: desktop assistant)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Facts read 2026-12-25: hob.chat, GitHub README, docs/README.md, connector docs, releases API (v0.2.6, 2026-10-30).
// HQ: hob.chat has no privacy policy or impressum; the maker's privacy policy (frigade.com, for its Assistant product)
// gives Frigade Inc., San Francisco.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hob',
  name: 'Hob',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'local', // docs: models run through llama.cpp; web search, package installs and connectors go online while enabled
  platforms: ['mac', 'win', 'linux'], // mac: Apple silicon only
  worksWith: ['llama.cpp', 'Gemma 4', 'gpt-oss'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // website: at least 8 GB of memory
  stars: 675, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  url: 'hob.chat',
  storeLinks: {
    web: 'https://hob.chat',
    github: 'https://github.com/FrigadeHQ/wainscot',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.2.6 assets Hob-mac-arm64.dmg, Hob-windows-x64.exe, Hob-linux-x86_64.AppImage (GitHub releases, 2026-12-25)',
  installOn: ['mac', 'win', 'linux'],
  hqCountry: 'US',
  hqCountrySource: 'https://frigade.com/legal/assistant/privacy-policy',
  mcpSupport: true,
  tagline: {
    en: 'Free, open-source desktop assistant that works on your files with open-weight models on your own computer',
    de: 'Kostenloser Open-Source-Desktop-Assistent, der mit offenen Modellen auf dem eigenen Rechner an Ihren Dateien arbeitet',
    fr: 'Assistant de bureau gratuit et open source qui travaille sur vos fichiers avec des modèles ouverts, sur votre ordinateur',
    ja: 'オープンモデルを使い、手元のPCでファイル作業を行う無料のオープンソース・デスクトップアシスタント',
    zh: '免费开源的桌面助手，用开放模型在你自己的电脑上处理文件',
    es: 'Asistente de escritorio gratuito y de código abierto que trabaja con tus archivos usando modelos abiertos en tu ordenador',
    pt: 'Assistente de desktop gratuito e de código aberto que trabalha com seus arquivos usando modelos abertos no seu computador',
    ar: 'مساعد سطح مكتب مجاني مفتوح المصدر يعمل على ملفاتك بنماذج مفتوحة على حاسوبك',
    ko: '오픈 모델로 내 컴퓨터에서 파일 작업을 처리하는 무료 오픈소스 데스크톱 비서',
  },
  reviewSlug: 'hob-review',
  pqReview: { version: '0.2.6', date: '2027-01-01', versionSourceUrl: 'https://github.com/FrigadeHQ/wainscot/releases' },
  // desktop-chat keys stated by the project; a missing key = not stated, never false. voice = on-device dictation (input).
  compare: { builtInEngine: true, mcp: true, fileChat: true, voice: true },
  verdict: 'Renamed Wainscot by its maker on 30 December 2026. Best for people who want a local assistant that works on their files without choosing models; added MCP servers are not sandboxed, and answer quality was not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/FrigadeHQ/wainscot/commits/main',
}
