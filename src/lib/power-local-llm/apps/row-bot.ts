// Local AI App Directory — Row-Bot (formerly Thoth) (layer: local-first desktop AI assistant with memory, workflows and approvals).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: row-bot-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/siddsachar/row-bot (README, LICENSE, GitHub API, Releases v5.5.1, commits), row-bot.ai (home, docs,
// privacy-and-safety page, contact page).
// Notes:
// - Apache-2.0, free. Models: local servers (Ollama, LM Studio, vLLM, llama.cpp) or a model Row-Bot downloads, or a ChatGPT/Claude/Grok plan, API key,
//   OpenRouter free models -> locality 'hybrid' (local-first app, models local or hosted). Voice: Whisper/Kokoro on the computer or cloud speech.
// - Telemetry per README: only first-party telemetry is install stats (random ID, version, system, once a day), on by default, switchable off.
// - Releases: v5.5.1 (2026-12-16) has Row-Bot-5.5.1-Windows-x64.exe, -macOS-arm64.dmg, -Linux-x86_64.tar.gz; Docker image ghcr.io/siddsachar/row-bot.
// - HQ: individual maker (GitHub user siddsachar); no company address, imprint or privacy policy naming a country on row-bot.ai (docs privacy page,
//   contact page, README read) -> hqCountry left UNSET.
// Last upstream update: 2026-12-22 (last commit on main, merge of PR #1674; release v5.5.1 on 2026-12-16) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'row-bot',
  name: 'Row-Bot',
  categories: ['personal-assistants', 'agent-memory'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenRouter', 'OpenAI-compatible APIs', 'MCP clients', 'Telegram', 'Slack'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1701, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'row-bot.ai',
  storeLinks: {
    web: 'https://row-bot.ai',
    github: 'https://github.com/siddsachar/row-bot',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub Releases v5.5.1 (2026-12-16, latest) attaches Row-Bot-5.5.1-Windows-x64.exe, Row-Bot-5.5.1-macOS-arm64.dmg and Row-Bot-5.5.1-Linux-x86_64.tar.gz; the README also gives a one-line Linux installer, a Docker image and a hosted Railway option. Checked 2026-12-22.',
  // Comparison attributes: each value verified against the project's README (raw, 2026-12-22); a missing key = not stated there, never false.
  // localLlm: "models on your own computer (Ollama, LM Studio, vLLM or llama.cpp, or one Row-Bot downloads for you)"; voice: "Talk like a person ... Whisper ... Kokoro";
  // memory: "remembers what matters in a local knowledge graph"; toolUse: "Tools - web search, files, shell, Row-Bot's own browser".
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, mcp: true, ollama: true },
  mcpSupport: true,
  tagline: {
    en: 'Open-source local-first desktop AI assistant (formerly Thoth) with memory, workflows and approvals; use Ollama or another local server, or a hosted model',
    de: 'Quelloffener Local-First-Desktop-KI-Assistent (früher Thoth) mit Gedächtnis, Workflows und Freigaben; mit Ollama oder anderem lokalem Server oder gehostetem Modell nutzbar',
    fr: 'Assistant IA de bureau open source, local d’abord (anciennement Thoth), avec mémoire, workflows et validations ; Ollama ou autre serveur local, ou modèle hébergé',
    ja: 'メモリ・ワークフロー・承認機能を備えたオープンソースのローカルファーストなデスクトップAIアシスタント（旧Thoth）。Ollamaなどのローカルサーバーまたはホスト型モデルを利用できます',
    zh: '开源、本地优先的桌面 AI 助手（原 Thoth），具备记忆、工作流和审批；可用 Ollama 等本地服务器或托管模型',
    es: 'Asistente de IA de escritorio de código abierto y local primero (antes Thoth) con memoria, flujos de trabajo y aprobaciones; usa Ollama u otro servidor local, o un modelo alojado',
    pt: 'Assistente de IA de desktop de código aberto e local primeiro (antes Thoth) com memória, fluxos de trabalho e aprovações; use Ollama ou outro servidor local, ou um modelo hospedado',
    ar: 'مساعد ذكاء اصطناعي مكتبي مفتوح المصدر ومحلي أولًا (سابقًا Thoth) بذاكرة وسير عمل وموافقات؛ يعمل مع Ollama أو خادم محلي آخر أو نموذج مستضاف',
    ko: '기억, 워크플로, 승인 기능을 갖춘 오픈소스 로컬 우선 데스크톱 AI 어시스턴트(구 Thoth). Ollama 등 로컬 서버나 호스팅 모델을 쓸 수 있습니다',
  },
  reviewSlug: 'row-bot-review',
  pqReview: { date: '2026-12-22', version: '5.5.1', versionSourceUrl: 'https://github.com/siddsachar/row-bot/releases/tag/v5.5.1' },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/siddsachar/row-bot/commits/main',
}
