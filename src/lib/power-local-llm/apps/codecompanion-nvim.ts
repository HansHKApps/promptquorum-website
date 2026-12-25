// Local AI App Directory — CodeCompanion.nvim (AI coding assistant plugin for Neovim; Apache-2.0).
// Added 2026-12-25 (not hands-on tested). Review: codecompanion-nvim-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: github.com/olimorris/codecompanion.nvim (README, releases, doc/installation.md, config.lua),
// codecompanion.olimorris.dev (getting started, running local models, tool approvals).
// Notes:
// - Locality 'hybrid': default adapter is GitHub Copilot (cloud); Ollama adapter built in, other local servers via openai_compatible.
// - platforms mac/win/linux = where Neovim runs; the plugin docs do not list operating systems.
// - HQ: no privacy policy or impressum found. UNSET.
// Last upstream update: 2026-12-22 (release v20.7.0) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'codecompanion-nvim',
  name: 'CodeCompanion.nvim',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Neovim', 'Ollama', 'llama.cpp', 'LM Studio', 'vLLM', 'GitHub Copilot', 'OpenAI', 'Anthropic', 'Claude Code', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // the plugin; model providers and agents bill separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 6998, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'codecompanion.olimorris.dev',
  storeLinks: {
    web: 'https://codecompanion.olimorris.dev',
    github: 'https://github.com/olimorris/codecompanion.nvim',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Installation guide: added with a Neovim plugin manager (vim.pack, lazy.nvim, packer) and configured in Lua; needs Neovim 0.12+, curl and plenary.nvim. Checked 2026-12-25.',
  compare: { localLlm: true, ollama: true, vscode: false, jetbrains: false, agentMode: true, mcp: true }, // autocomplete left unset: no inline completion documented
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.7.0',
  pqReview: { date: '2026-12-25', version: '20.7.0', versionSourceUrl: 'https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.7.0' },
  tagline: {
    en: 'Apache-2.0 Neovim plugin for chat, inline edits and agent tools with cloud models or local ones via Ollama and OpenAI-compatible servers',
    de: 'Neovim-Plugin (Apache-2.0) für Chat, Inline-Änderungen und Agentenwerkzeuge mit Cloud-Modellen oder lokalen Modellen über Ollama und OpenAI-kompatible Server',
    fr: 'Extension Neovim (Apache-2.0) pour le chat, les modifications en ligne et les outils d’agent, avec modèles cloud ou locaux via Ollama et serveurs compatibles OpenAI',
    ja: 'チャット、インライン編集、エージェント用ツールを備えたNeovimプラグイン（Apache-2.0）。クラウドモデルのほかOllamaやOpenAI互換サーバーのローカルモデルに対応',
    zh: 'Apache-2.0 的 Neovim 插件，支持聊天、行内编辑和代理工具，可用云端模型，或通过 Ollama 与兼容 OpenAI 的服务器使用本地模型',
    es: 'Plugin de Neovim (Apache-2.0) para chat, ediciones en línea y herramientas de agente con modelos en la nube o locales mediante Ollama y servidores compatibles con OpenAI',
    pt: 'Plugin de Neovim (Apache-2.0) para chat, edições no código e ferramentas de agente com modelos na nuvem ou locais via Ollama e servidores compatíveis com OpenAI',
    ar: 'إضافة Neovim برخصة Apache-2.0 للمحادثة والتعديل المباشر وأدوات الوكيل بنماذج سحابية أو محلية عبر Ollama وخوادم متوافقة مع OpenAI',
    ko: '채팅, 인라인 편집, 에이전트 도구를 제공하는 Apache-2.0 Neovim 플러그인. 클라우드 모델 또는 Ollama·OpenAI 호환 서버의 로컬 모델 지원',
  },
  reviewSlug: 'codecompanion-nvim-review',
  lastVerifiedDate: '2026-12-25',
}
