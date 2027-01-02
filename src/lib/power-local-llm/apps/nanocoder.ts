// Local AI App Directory — Nanocoder by the Nano Collective (open-source terminal coding agent with VS Code extension).
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: nanocollective.org (nanocoder page, privacy), github.com/Nano-Collective/nanocoder (README, LICENSE MIT, docs, releases), npm.
// HQ: unset (privacy policy names no country; /imprint, /terms, /legal are 404).
// Last upstream update: 2027-01-01 (commit on main; latest release v1.33.0 of 2026-12-29) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nanocoder',
  name: 'Nanocoder',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli', 'plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'vLLM', 'LocalAI', 'OpenRouter', 'Anthropic', 'MCP', 'VS Code'],
  engine: 'external',
  license: 'MIT', // LICENSE file is MIT text with a heading; GitHub API shows NOASSERTION
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 2633, // GitHub API, 2027-01-01
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'docs.nanocollective.org/nanocoder',
  storeLinks: {
    web: 'https://docs.nanocollective.org/nanocoder',
    github: 'https://github.com/Nano-Collective/nanocoder',
  },
  installEffort: 'one-command',
  installEvidence: 'README and installation docs (read 2026-12-25): npm install -g @nanocollective/nanocoder (Node.js 22.19+), also Homebrew tap and Nix flakes',
  tagline: {
    en: 'Free MIT terminal coding agent for local models via Ollama, llama.cpp or LM Studio, or cloud providers, with approval modes and a VS Code extension',
    de: 'Kostenloser MIT-Coding-Agent fürs Terminal mit lokalen Modellen über Ollama, llama.cpp oder LM Studio oder Cloud-Anbietern, Freigabemodi und VS-Code-Erweiterung',
    fr: 'Agent de code MIT gratuit pour le terminal : modèles locaux via Ollama, llama.cpp ou LM Studio, ou cloud, modes d’approbation et extension VS Code',
    es: 'Agente de programación MIT gratuito para la terminal con modelos locales vía Ollama, llama.cpp o LM Studio, o en la nube, modos de aprobación y extensión para VS Code',
    pt: 'Agente de programação MIT gratuito para o terminal com modelos locais via Ollama, llama.cpp ou LM Studio, ou em nuvem, modos de aprovação e extensão para VS Code',
    ja: 'Ollama、llama.cpp、LM Studioのローカルモデルやクラウドに対応する無料のMITターミナルコーディングエージェント。承認モードとVS Code拡張付き',
    zh: '免费的 MIT 终端编程智能体，支持 Ollama、llama.cpp、LM Studio 本地模型或云端服务商，提供审批模式和 VS Code 扩展',
    ar: 'وكيل برمجة مجاني برخصة MIT للطرفية، بنماذج محلية عبر Ollama أو llama.cpp أو LM Studio أو سحابية، مع أوضاع موافقة وإضافة VS Code',
    ko: 'Ollama, llama.cpp, LM Studio의 로컬 모델이나 클라우드를 쓰는 무료 MIT 터미널 코딩 에이전트. 승인 모드와 VS Code 확장 제공',
  },
  compare: { localLlm: true, ollama: true, vscode: true, agentMode: true, mcp: true }, // README and docs; missing key = not stated
  mcpSupport: true,
  reviewSlug: 'nanocoder-review',
  pqReview: { date: '2027-01-01', version: '1.33.0', versionSourceUrl: 'https://github.com/Nano-Collective/nanocoder/releases/tag/v1.33.0' },
  verdict: 'Best for developers who want an open-source terminal agent with local models; the shell sandbox is off by default and unsupported on Windows.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/Nano-Collective/nanocoder/commits/main',
}
