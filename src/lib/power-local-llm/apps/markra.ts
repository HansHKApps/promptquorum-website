// Local AI App Directory — Markra (WYSIWYG Markdown editor with AI). Added 2026-12-25 (batch intake). Independent entry, no maker outreach, not tested.
// Sources: markra.app, GitHub markrahq/markra (README, docs/privacy.md, releases, commits), read 2026-12-25. No privacy page on markra.app (/privacy 404); no company or country stated -> no HQ flag.
// Last substantive commit 2026-12-25 (editor performance), release v2.14.15 2026-12-22.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'markra',
  name: 'Markra',
  categories: ['notes-integrations', 'writing-email'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama'],
  engine: 'external',
  license: 'AGPL-3.0',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 1035,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'markra.app',
  storeLinks: {
    web: 'https://markra.app',
    github: 'https://github.com/markrahq/markra',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v2.14.15 (2026-12-22) ships macOS DMG (arm64/x64), Windows installer and portable, Linux AppImage/DEB/RPM/pacman; README also lists a Homebrew cask and the web editor; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free open-source Markdown editor with AI edits you approve, using Ollama or a cloud provider; desktop usage statistics are on by default',
    de: 'Kostenloser Open-Source-Markdown-Editor mit freizugebenden KI-Änderungen über Ollama oder Cloud; Nutzungsstatistik am Desktop ab Werk aktiv',
    fr: 'Éditeur Markdown gratuit et open source avec modifications IA à valider, via Ollama ou le cloud ; statistiques d’usage activées par défaut sur ordinateur',
    ja: '承認してから反映するAI編集を備えた無料オープンソースMarkdownエディタ。Ollamaかクラウドを利用。デスクトップ版の利用統計は既定でオン',
    zh: '免费开源 Markdown 编辑器，AI 修改经你确认后生效，可用 Ollama 或云服务；桌面版使用统计默认开启',
    es: 'Editor Markdown gratuito y de código abierto con cambios de IA que apruebas, con Ollama o la nube; estadísticas de uso activadas por defecto en escritorio',
    pt: 'Editor Markdown gratuito e de código aberto com mudanças de IA que você aprova, via Ollama ou nuvem; estatísticas de uso ativadas por padrão no desktop',
    ar: 'محرّر Markdown مجاني ومفتوح المصدر بتعديلات ذكاء اصطناعي توافق عليها عبر Ollama أو السحابة؛ إحصاءات الاستخدام مفعّلة افتراضيًا على سطح المكتب',
    ko: 'Ollama나 클라우드로 승인형 AI 수정을 지원하는 무료 오픈소스 Markdown 편집기. 데스크톱 사용 통계는 기본으로 켜져 있음',
  },
  reviewSlug: 'markra-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.14.15',
    versionSourceUrl: 'https://github.com/markrahq/markra/releases/tag/v2.14.15',
  },
  compare: { noteApp: 'Markra', localLlm: true, summarize: true, ollama: true, customEndpoint: true, },
  verdict: 'Best for writers who want a free Markdown editor with AI edits they approve and can connect it to Ollama; turn off the desktop usage statistics first, which are on by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/markrahq/markra/commits/main',
}
