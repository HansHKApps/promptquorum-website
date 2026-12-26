// Local AI App Directory — Keystone by Colin Armstrong (layer: virtual UniFi Protect AI Key and AI Port; local search, descriptions and detections)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against keystone.armstr.ng (robots.txt allows crawling; home FAQ, docs: install, macOS, hardware sizing, event descriptions,
// languages, find-anything, architecture and security) and seeARMS/keystone (README, GitHub API: Apache-2.0, release v0.1.15 2026-12-16, commits to main 2026-12-24).
// Unofficial community project, not affiliated with or endorsed by Ubiquiti (README). It presents itself to UniFi Protect as an AI Key / AI Port at protocol level
// (architecture page); no vendor firmware, binaries or model weights are included (README). Owner call: interoperability emulation, not a licence-key bypass.
// Locality = hybrid: search, detections, faces, plates and speech run locally; event descriptions need a vision model (local Ollama / OpenVINO or a hosted API).
// HQ unset: a personal project of an individual; the site has no privacy policy, terms or imprint page (checked 2026-12-25).
// Last upstream update: release v0.1.15 2026-12-16; commits to main 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'keystone',
  name: 'Keystone',
  categories: ['security-cameras-nvr'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // everything runs on your own network; descriptions need a vision model: local (Ollama, OpenVINO, LM Studio) or a hosted API (OpenAI, Anthropic, Gemini)
  platforms: ['linux', 'mac', 'selfhosted'], // Home Assistant OS app, Docker Compose, Proxmox LXC, Debian/Ubuntu, Unraid, macOS 15+ via Homebrew
  worksWith: ['UniFi Protect', 'Home Assistant', 'Ollama', 'LM Studio', 'OpenVINO', 'Scrypted', 'ONVIF cameras'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // free, every feature included; optional tips via Ko-fi and GitHub Sponsors
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: true }, // docs: search and detections on CPU in about 4 GB RAM, about 8 GB with all features; a GPU only helps local event descriptions
  stars: 1731, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'keystone.armstr.ng',
  storeLinks: {
    web: 'https://keystone.armstr.ng',
    github: 'https://github.com/seeARMS/keystone',
  },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'linux'],
  installEvidence: 'Checked 2026-12-25: install is a terminal setup (Docker Compose script, Proxmox or Debian command, or Homebrew tap plus setup and daemon commands on macOS 15+), then you adopt it in UniFi Protect; a Home Assistant OS app and Unraid Community Apps entry also exist; release v0.1.15 (2026-12-16) has no downloadable assets',
  pqReview: { date: '2026-12-25', version: '0.1.15', versionSourceUrl: 'https://github.com/seeARMS/keystone/releases/tag/v0.1.15' },
  compare: { objectDetection: true, aiSummaries: true, localLlm: true, homeAssistant: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/seeARMS/keystone/commits/main',
  tagline: {
    en: 'Free virtual AI Key and AI Port for UniFi Protect: plain-English event search and local detections on your own network; descriptions need a vision model',
    de: 'Kostenloser virtueller AI Key und AI Port für UniFi Protect: Ereignissuche in Alltagssprache und lokale Erkennung im eigenen Netz; Beschreibungen brauchen ein Vision-Modell',
    fr: 'AI Key et AI Port virtuels et gratuits pour UniFi Protect : recherche d’événements en langage courant et détections locales sur votre réseau ; les descriptions exigent un modèle de vision',
    ja: 'UniFi Protect向けの無料の仮想AI KeyとAI Port。自然な言葉でのイベント検索と自宅ネットワーク内の検出に対応。説明文にはビジョンモデルが必要',
    zh: '面向 UniFi Protect 的免费虚拟 AI Key 与 AI Port：在自家网络内用自然语言搜索事件并做本地检测；事件描述需要视觉模型',
    es: 'AI Key y AI Port virtuales y gratuitos para UniFi Protect: búsqueda de eventos en lenguaje natural y detecciones locales en tu red; las descripciones requieren un modelo de visión',
    pt: 'AI Key e AI Port virtuais e gratuitos para o UniFi Protect: busca de eventos em linguagem natural e detecções locais na sua rede; as descrições exigem um modelo de visão',
    ar: 'AI Key وAI Port افتراضيان ومجانيان لـ UniFi Protect: بحث عن الأحداث بلغة طبيعية وكشف محلي داخل شبكتك؛ الأوصاف تحتاج نموذج رؤية',
    ko: 'UniFi Protect용 무료 가상 AI Key 및 AI Port. 자연어 이벤트 검색과 내부망 로컬 감지를 제공하며, 설명문에는 비전 모델이 필요',
  },
  reviewSlug: 'keystone-review',
  verdict: 'Best for UniFi Protect owners who want plain-English search and detections without buying Ubiquiti AI hardware and can set up a host on the camera network; limited by Protect 7.3 and later, English-first search and the need for a vision model for event descriptions.',
}
