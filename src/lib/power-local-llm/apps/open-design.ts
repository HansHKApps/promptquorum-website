// Local AI App Directory — OpenDesign (layer: design agent workspace, maintainer Powerformer, Inc.; repo nexu-io/open-design)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: open-design.ai (home, download, pricing, privacy policy of 2026-09-02, about), github.com/nexu-io/open-design
// (README, PRIVACY.md, releases, open issues, apps/daemon/src/connectionTest.ts). The website links the repo and the repo's homepage field is
// open-design.ai. Not installed or tested.
// Last upstream update: commit on main 2026-12-25; latest stable release 0.27.4 on 2026-12-09 (GitHub API) -> NOT stale.
// HQ: privacy policy, terms and about page name Powerformer, Inc. but state no country, no impressum page -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-design',
  name: 'OpenDesign',
  categories: ['prompt-to-app-builders', 'presentation-generation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // projects stay local; the model is a local or cloud provider or a coding agent the user connects, or OpenDesign Cloud
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Linux from source or Docker Compose only (README)
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'OpenAI', 'Anthropic'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // free desktop app with own agent/key; hosted OpenDesign Cloud plans from $10/month after an $8 first month (pricing page, read 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 113496, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent', 'image'],
  url: 'open-design.ai',
  storeLinks: { web: 'https://open-design.ai', github: 'https://github.com/nexu-io/open-design' },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4, checked 2026-12-25: mac arm64 and x64 .dmg (signed and notarized per release notes) and Windows x64 setup .exe (not signed); no Linux artifact.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, desktopApp: true, livePreview: true, customEndpoint: true },
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/nexu-io/open-design/commits/main',
  mcpSupport: true, // README: stdio MCP server; not tested
  pqReview: { date: '2026-12-25', version: '0.27.4', versionSourceUrl: 'https://github.com/nexu-io/open-design/releases/tag/open-design-v0.27.4' },
  tagline: {
    en: 'Free, open-source (Apache-2.0) design agent workspace for Mac and Windows that works with your coding agent or a local model; optional telemetry starts on',
    de: 'Kostenloser Open-Source-Arbeitsplatz (Apache-2.0) für Design-Agenten auf Mac und Windows, mit Coding-Agent oder lokalem Modell; Telemetrie ist anfangs an',
    fr: 'Espace de design open source gratuit (Apache-2.0) pour Mac et Windows, avec votre agent de code ou un modèle local ; la télémétrie facultative est activée',
    ja: 'Mac・Windows向けの無料オープンソース（Apache-2.0）デザインエージェント環境。コーディングエージェントやローカルモデルに対応。任意の分析は初期状態で有効',
    zh: '面向 Mac 和 Windows 的免费开源（Apache-2.0）设计智能体工作区，可搭配编程智能体或本地模型；可选遥测初始为开启',
    es: 'Espacio de diseño gratuito y de código abierto (Apache-2.0) para Mac y Windows, con tu agente de código o un modelo local; la telemetría opcional viene activada',
    pt: 'Ambiente de design gratuito e de código aberto (Apache-2.0) para Mac e Windows, com seu agente de código ou modelo local; a telemetria opcional vem ligada',
    ar: 'بيئة تصميم مجانية مفتوحة المصدر (Apache-2.0) لنظامي Mac وWindows تعمل مع وكيل برمجة أو نموذج محلي، والقياس الاختياري مفعّل ابتداءً',
    ko: 'Mac·Windows용 무료 오픈 소스(Apache-2.0) 디자인 에이전트 환경. 코딩 에이전트나 로컬 모델과 연동하며 선택 텔레메트리는 처음부터 켜져 있음',
  },
  reviewSlug: 'open-design-review',
  verdict: 'Best for designers and developers on Mac or Windows who want a design interface around their own coding agent or local model; optional telemetry starts on, there is no prebuilt Linux app, the Windows installer is unsigned, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
}
