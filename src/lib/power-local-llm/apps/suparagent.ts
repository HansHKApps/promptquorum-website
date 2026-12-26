// Local AI App Directory — Suparagent (layer: workspace for named AI agent teams with approvals; desktop app or self-hosted server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: suparagent.ai (home, /privacy, /terms; robots.txt allows crawling), github.com/Anil-matcha/suparagent
// (README, docs/ENGINES.md, docs/CAPABILITIES.md, docs/SETUP.md, docs/LOCALIZATION.md, CHANGELOG.md, release v0.8.17 assets, commits).
// The brief called it "Duet"; the product and repo are named Suparagent (repo description: open-source alternative to Claude Duet and similar).
// Local-model support: OpenAI-compatible engine (Ollama, LM Studio, vLLM) is chat only, no tools, no teams (docs/CAPABILITIES.md).
// Operator: Vadoo Internet Services Private Limited (terms); governing law India, courts in Bengaluru (terms) -> HQ flag IN.
// Last upstream update: release v0.8.17 published 2026-12-24 (GitHub marks it pre-release); commits to main 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'suparagent',
  name: 'Suparagent',
  categories: ['multi-agent-orchestration'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // app and data on your machine or server; the engine you pick (Claude/Codex CLI, API, or local Ollama/LM Studio chat) decides where prompts go; hosted service is separate
  platforms: ['mac', 'win', 'linux'], // v0.8.17 assets: Apple silicon .dmg and Windows Setup .exe; Linux is the self-hosted server target
  worksWith: ['Claude Code', 'Codex', 'Ollama', 'LM Studio', 'OpenRouter'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // open source free; hosted plans US$15 / 49 / 99 a month per README; model usage billed by your provider
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 7416, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'suparagent.ai',
  storeLinks: {
    web: 'https://suparagent.ai',
    github: 'https://github.com/Anil-matcha/suparagent',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Checked 2026-12-25: GitHub release v0.8.17 (pre-release, 2026-12-24) ships Suparagent-0.8.17-arm64.dmg (~341 MB) and Suparagent-Setup-0.8.17.exe (~302 MB); README says installers are experimental and unsigned; needs at least one ready engine',
  hqCountry: 'IN', // terms of service: operated by Vadoo Internet Services Private Limited, governed by the laws of India, courts in Bengaluru
  hqCountrySource: 'https://suparagent.ai/terms',
  pqReview: { date: '2026-12-25', version: '0.8.17', versionSourceUrl: 'https://github.com/Anil-matcha/suparagent/releases/tag/v0.8.17' },
  // No compare block: multi-agent-orchestration is not part of a comparison segment in compare-schema.ts.
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, desktopApp: true, webUi: true, approvals: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/Anil-matcha/suparagent/commits/main',
  tagline: {
    en: 'Open-source (Apache-2.0) workspace for named AI agents with approvals and routines; a local Ollama or LM Studio model can only chat',
    de: 'Quelloffener Arbeitsbereich (Apache 2.0) für benannte KI-Agenten mit Freigaben und Routinen; ein lokales Ollama- oder LM-Studio-Modell kann nur chatten',
    fr: 'Espace de travail open source (Apache 2.0) pour agents IA nommés avec validations et routines ; un modèle local Ollama ou LM Studio ne peut que discuter',
    ja: '承認とルーティンを備えた名前付きAIエージェントのオープンソース作業スペース（Apache 2.0）。OllamaやLM Studioのローカルモデルは会話のみ',
    zh: '带审批和例行任务的有名字 AI 智能体开源工作区（Apache 2.0）；Ollama 或 LM Studio 本地模型只能聊天',
    es: 'Espacio de trabajo de código abierto (Apache 2.0) para agentes de IA con nombre, aprobaciones y rutinas; un modelo local de Ollama o LM Studio solo chatea',
    pt: 'Espaço de trabalho de código aberto (Apache 2.0) para agentes de IA nomeados, com aprovações e rotinas; um modelo local do Ollama ou LM Studio só conversa',
    ar: 'مساحة عمل مفتوحة المصدر (Apache 2.0) لوكلاء ذكاء اصطناعي بأسماء مع موافقات وروتينات؛ نموذج Ollama أو LM Studio المحلي يدردش فقط',
    ko: '승인과 루틴을 갖춘 이름 있는 AI 에이전트용 오픈소스 작업 공간(Apache 2.0). Ollama·LM Studio 로컬 모델은 대화만 가능',
  },
  reviewSlug: 'suparagent-review',
  verdict: 'Best for people who already use Claude or Codex and want named agents with approval cards on their own computer or server; limited by chat-only local models, unsigned pre-release installers and an experimental self-hosted server.',
}
