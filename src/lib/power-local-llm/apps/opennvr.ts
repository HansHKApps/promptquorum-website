// Local AI App Directory — OpenNVR (layer: self-hosted network video recorder with AI apps)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from github.com/open-nvr/open-nvr only; opennvr.org is linked, not used as a source (its robots.txt bars automated Anthropic agents).
// Price: AGPL-3.0 core; some first-party catalog apps are licensed with trials.
// HQ: unset (no primary source read states a country).
// Last upstream update: 2026-12-25 (release v0.1.14 and commits) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opennvr',
  name: 'OpenNVR',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'Home Assistant'],
  engine: 'both',
  license: 'AGPL-3.0 (some first-party apps proprietary)',
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: 308,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'serve'],
  url: 'opennvr.org',
  storeLinks: {
    web: 'https://opennvr.org',
    github: 'https://github.com/open-nvr/open-nvr',
  },
  installEffort: 'terminal-setup',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'github.com/open-nvr/open-nvr README: clone, then ./start.sh or .\\start.ps1 with Docker installed; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted camera recorder with add-on AI apps; AGPL core, some first-party apps are paid',
    de: 'Selbst gehosteter Kamerarekorder mit KI-Apps; Kern unter AGPL, einige Apps kostenpflichtig',
    fr: 'Enregistreur de caméras auto-hébergé avec apps d’IA ; cœur AGPL, certaines apps payantes',
    ja: 'AIアプリを追加できる自己ホスト型録画ソフト。本体はAGPL、一部の公式アプリは有料',
    zh: '可扩展 AI 应用的自托管摄像头录像软件;核心为 AGPL,部分官方应用收费',
    es: 'Grabador de cámaras autoalojado con apps de IA; núcleo AGPL, algunas apps de pago',
    pt: 'Gravador de câmeras auto-hospedado com apps de IA; núcleo AGPL, alguns apps pagos',
    ar: 'مسجل كاميرات تستضيفه بنفسك مع تطبيقات ذكاء اصطناعي؛ النواة AGPL وبعض التطبيقات مدفوعة',
    ko: 'AI 앱을 더하는 자체 호스팅 카메라 녹화 소프트웨어. 코어는 AGPL, 일부 공식 앱은 유료',
  },
  reviewSlug: 'opennvr-review',
  pqReview: { date: '2026-12-25', version: '0.1.14', versionSourceUrl: 'https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14' },
  compare: { objectDetection: true, recording: true, localLlm: true, homeAssistant: true },
  verdict: 'For people who want an open camera recorder they can extend with AI apps and accept a young project with some paid first-party apps.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/open-nvr/open-nvr/releases/tag/v0.1.14',
}
