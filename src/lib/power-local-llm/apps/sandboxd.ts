// Local AI App Directory — sandboxd (tastyeffectco/sandboxd), self-hosted AI agents and prompt-to-app builder.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: README, releases, docs (desktop, model-providers, telemetry, production-safety), sandboxd.io, sandboxd.io/privacy.
// HQ: privacy page names no country; maintainer's own GitHub profile (Abdelouahed El Kasri) says Zürich, Switzerland.
// Last upstream update: release 0.3.30 (2026-12-23), commits to 2026-12-30 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sandboxd',
  name: 'sandboxd',
  categories: ['prompt-to-app-builders', 'autonomous-agents', 'sandboxing'],
  interfaces: ['web', 'desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['linux', 'mac', 'win', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI-compatible APIs', 'Anthropic-compatible APIs'],
  engine: 'external',
  license: 'MIT',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1020,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['agent', 'code', 'build'],
  url: 'sandboxd.io',
  storeLinks: {
    web: 'https://sandboxd.io',
    github: 'https://github.com/tastyeffectco/sandboxd',
  },
  installEffort: 'one-command',
  installOn: ['linux', 'mac'],
  installEvidence: 'README: curl -fsSL .../install.sh | bash (Docker + Compose, git); desktop-preview-v0.3.30.1 has mac-x64 .dmg and win .exe, described as unsigned; checked 2027-01-02 (not run)',
  exposesApi: false,
  tagline: {
    en: 'Self-hosted AI agents and app builder: each job and each app in its own container on your machine',
    de: 'Selbst gehostete KI-Agenten und App-Baukasten: jede Aufgabe und App im eigenen Container',
    fr: 'Agents IA et créateur d’apps auto-hébergés : chaque tâche et chaque app dans son conteneur',
    es: 'Agentes de IA y creador de apps autoalojado: cada tarea y cada app en su propio contenedor',
    pt: 'Agentes de IA e criador de apps auto-hospedado: cada tarefa e app no próprio contêiner',
    ja: 'セルフホスト型のAIエージェントとアプリ生成。作業もアプリも専用コンテナで実行',
    zh: '自托管 AI 智能体与应用生成器：每项任务和每个应用都在独立容器中',
    ar: 'وكلاء ذكاء اصطناعي وبنّاء تطبيقات ذاتي الاستضافة: لكل مهمة وتطبيق حاويته',
    ko: '셀프 호스팅 AI 에이전트와 앱 빌더: 작업과 앱마다 별도 컨테이너',
  },
  reviewSlug: 'sandboxd-review',
  pqReview: { date: '2027-01-02', version: '0.3.30', versionSourceUrl: 'https://github.com/tastyeffectco/sandboxd/releases/tag/v0.3.30' },
  compare: { ollama: true, customEndpoint: true, desktopApp: true, webUi: true, livePreview: true, localLlm: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true },
  verdict: 'Best for Docker users who want agents and small apps on their own hardware; API authentication is off by default, so harden it before others can reach it.',
  processingLanguages: [{ kind: 'speech', codes: ['en', 'fr', 'de', 'es', 'it', 'nl', 'pl'], sourceUrl: 'https://github.com/tastyeffectco/sandboxd', readDate: '2027-01-02' }],
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'LM Studio'], sourceUrl: 'https://github.com/tastyeffectco/sandboxd/blob/main/docs/model-providers.md', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://github.com/tastyeffectco/sandboxd/commits/main',
  hqCountry: 'CH',
  hqCountrySource: 'https://github.com/tastyeffectco',
}
