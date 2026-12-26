// Local AI App Directory — Headroom (context compression for AI agents, Headroom Labs, Inc.)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge.
// Verified 2026-12-25: GitHub repo headroomlabs-ai/headroom (formerly chopratejas/headroom; homepage field docs.headroomlabs.ai), README, docs, headroomlabs.ai terms/privacy, release v0.46.0 (2026-12-09), commits to 2026-12-24.
// HQ US: privacy policy gives a Fremont, CA address; terms: Delaware corporation. Last upstream update 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'headroom',
  name: 'Headroom',
  categories: ['routers-gateways', 'mcp-servers-skills'],
  interfaces: ['cli', 'library', 'plugin'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'Aider', 'MCP', 'Ollama', 'vLLM', 'LM Studio'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 82575,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent', 'build'],
  url: 'headroomlabs.ai',
  storeLinks: { web: 'https://headroomlabs.ai', github: 'https://github.com/headroomlabs-ai/headroom' },
  installEffort: 'one-command',
  installEvidence: 'README: uv tool install --python 3.13 "headroom-ai[all]" or pip install "headroom-ai[all]"; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://headroomlabs.ai/privacy',
  tagline: {
    en: 'Shortens what AI agents send to a model, on your machine; anonymous usage beacon on by default',
    de: 'Kürzt auf Ihrem Rechner, was KI-Agenten an ein Modell senden; anonyme Nutzungsmeldung ab Werk aktiv',
    fr: 'Raccourcit sur votre machine ce que les agents IA envoient au modèle ; balise anonyme activée par défaut',
    es: 'Acorta en tu equipo lo que los agentes de IA envían al modelo; baliza anónima activada de serie',
    pt: 'Encurta no seu computador o que agentes de IA enviam ao modelo; envio anônimo ligado por padrão',
    ja: 'AIエージェントがモデルに送る内容を手元で短縮。匿名の利用データ送信は初期設定でオン',
    zh: '在本机压缩 AI 智能体发给模型的内容；匿名数据上报默认开启',
    ar: 'يختصر على جهازك ما يرسله وكلاء الذكاء الاصطناعي إلى النموذج؛ الإرسال المجهول مفعّل افتراضيًا',
    ko: 'AI 에이전트가 모델에 보내는 내용을 내 컴퓨터에서 줄여 주는 도구. 익명 데이터 전송이 기본 설정',
  },
  reviewSlug: 'headroom-review',
  pqReview: { date: '2026-12-25', version: '0.46.0', versionSourceUrl: 'https://github.com/headroomlabs-ai/headroom/releases' },
  compare: { openaiApi: true, localModels: true, ollama: true, cliTool: true, dockerDeploy: true },
  verdict: 'Best for agents that read large tool outputs and logs, with hosted or local models; limited by little effect on code and short chats and by an anonymous beacon that is on by default. Savings figures are the maker’s; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/headroomlabs-ai/headroom/commits/main',
}
