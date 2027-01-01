// Local AI App Directory — Codex CLI by OpenAI (layer: terminal coding agent)
// Added 2026-12-25. Facts read 2026-12-25 from github.com/openai/codex (README, docs/install.md, provider source code, releases, API),
// learn.chatgpt.com (CLI page, pricing, advanced configuration; developers.openai.com/codex/cli redirects there), the Ollama Codex docs and
// OpenAI's privacy policy. Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codex-cli',
  name: 'Codex CLI',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli'],
  locality: 'hybrid', // OpenAI models by default; --oss sends model requests to a local Ollama or LM Studio server; telemetry on by default
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // the CLI is open source; OpenAI models need a paid ChatGPT plan or API billing, local models do not add a fee
  hardware: { ramGb: 4, vramGb: null, cpuOnly: null, variesByModel: true }, // docs/install.md: 4 GB minimum, 8 GB recommended (program only)
  stars: 140032, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'developers.openai.com/codex/cli',
  storeLinks: {
    web: 'https://developers.openai.com/codex/cli',
    github: 'https://github.com/openai/codex',
  },
  installEffort: 'one-command',
  installEvidence: 'README (read 2026-12-25): "curl -fsSL https://chatgpt.com/codex/install.sh | sh", a PowerShell installer, "npm install -g @openai/codex" and "brew install --cask codex"; releases carry plain binaries.',
  tagline: {
    en: 'OpenAI’s open-source terminal coding agent; can run against local Ollama or LM Studio models with --oss',
    de: 'OpenAIs quelloffener Coding-Agent fürs Terminal; nutzt mit --oss auch lokale Modelle über Ollama oder LM Studio',
    fr: 'Agent de code open source d’OpenAI pour le terminal ; fonctionne aussi avec des modèles locaux Ollama ou LM Studio via --oss',
    ja: 'OpenAIのオープンソースのターミナル向けコーディングエージェント。--ossでOllamaやLM Studioのローカルモデルも使えます',
    zh: 'OpenAI 开源的终端编程智能体，可用 --oss 连接本机 Ollama 或 LM Studio 模型',
    es: 'Agente de programación de código abierto de OpenAI para la terminal; con --oss usa modelos locales de Ollama o LM Studio',
    pt: 'Agente de programação de código aberto da OpenAI para o terminal; com --oss usa modelos locais do Ollama ou LM Studio',
    ar: 'وكيل برمجة مفتوح المصدر من OpenAI للطرفية، ويعمل مع نماذج محلية من Ollama أو LM Studio بالخيار --oss',
    ko: 'OpenAI의 오픈소스 터미널 코딩 에이전트. --oss로 Ollama나 LM Studio의 로컬 모델도 사용',
  },
  reviewSlug: 'codex-cli-review',
  hqCountry: 'US', // privacy policy: OpenAI OpCo, LLC, San Francisco (no impressum published)
  hqCountrySource: 'https://openai.com/policies/row-privacy-policy/',
  pqReview: { date: '2026-12-25', version: '0.180.0', versionSourceUrl: 'https://github.com/openai/codex/releases/tag/rust-v0.180.0' },
  mcpSupport: true, // `codex mcp` on the CLI page
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true }, // verified 2026-12-25
  verdict: 'Best for developers who already pay for ChatGPT or the API and want the option of a local model; limited for local-first use because a custom server must support the Responses API and telemetry is on by default.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-28', // last commit on main, GitHub API (read 2027-01-01)
  lastUpstreamUpdateSource: 'https://github.com/openai/codex/commits/main',
}
