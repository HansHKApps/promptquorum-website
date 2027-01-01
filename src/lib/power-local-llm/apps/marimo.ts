// Local AI App Directory — marimo (layer: reactive Python notebook with local-model AI assistance)
// Added 2026-12-25 (batch 13). Independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: marimo.io, marimo.io/about, marimo.io/blog/joining-coreweave, marimo.io/pages/legal/terms, the repository
// (README, LICENSE, docs: ai_completion, llm_providers, installation, security, mcp) and GitHub releases/commits.
// Freshness: release 0.26.1 (2026-12-03); last substantive commit 2026-12-23 -> not stale.
// Re-checked 2027-01-01: commits to 2026-12-30, release still 0.26.1.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'marimo',
  name: 'marimo',
  categories: ['ai-code-editors', 'dev-tools-testing-docs'],
  interfaces: ['web', 'cli', 'library', 'plugin'],
  locality: 'hybrid', // runs on the user's machine; AI features use whichever hosted or local provider is configured
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI-compatible endpoints'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 24056,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'build'],
  url: 'marimo.io',
  storeLinks: { web: 'https://marimo.io', github: 'https://github.com/marimo-team/marimo' },
  installEffort: 'one-command',
  installEvidence: 'docs/getting_started/installation.md: "pip install marimo" (also uv, Pixi, conda); no installer assets on the 0.26.1 release; checked 2026-12-25',
  tagline: {
    en: 'Open-source reactive Python notebook whose built-in AI chat and completion can use local models through Ollama or LM Studio',
    de: 'Quelloffenes reaktives Python-Notebook, dessen KI-Chat und Code-Vervollständigung lokale Modelle über Ollama oder LM Studio nutzen können',
    fr: 'Notebook Python réactif open source dont le chat et la complétion IA peuvent utiliser des modèles locaux via Ollama ou LM Studio',
    es: 'Cuaderno de Python reactivo y de código abierto cuyo chat y autocompletado con IA pueden usar modelos locales con Ollama o LM Studio',
    pt: 'Notebook Python reativo e de código aberto cujo chat e autocompletar com IA podem usar modelos locais via Ollama ou LM Studio',
    ja: '内蔵のAIチャットと補完でOllamaやLM Studioのローカルモデルを使える、オープンソースのリアクティブなPythonノートブック',
    zh: '开源响应式 Python 笔记本，内置 AI 对话和代码补全可通过 Ollama 或 LM Studio 使用本地模型',
    ar: 'دفتر Python تفاعلي مفتوح المصدر يمكن لمحادثة الذكاء الاصطناعي والإكمال فيه استخدام نماذج محلية عبر Ollama أو LM Studio',
    ko: '내장 AI 채팅과 코드 완성에서 Ollama나 LM Studio의 로컬 모델을 쓸 수 있는 오픈소스 반응형 Python 노트북',
  },
  reviewSlug: 'marimo-review',
  pqReview: { date: '2026-12-25', version: '0.26.1', versionSourceUrl: 'https://github.com/marimo-team/marimo/releases/tag/0.26.1' },
  mcpSupport: true, // documented as experimental (docs/guides/editor_features/mcp.md), so left out of the compare table
  compare: { localLlm: true, ollama: true, vscode: true, jetbrains: true, agentMode: true, autocomplete: true, mcp: true, webUi: true, cliTool: true }, // docs: ai_completion, llm_providers, installation (VS Code and PyCharm extensions)
  verdict: 'Best for Python data work where you want notebooks stored as plain .py files and AI help from a local model; limited by AI features that need setup, and a Full access chat mode that can run code on your machine without review.',
  hqCountry: 'US',
  hqCountrySource: 'https://marimo.io/pages/legal/terms', // Marimo Inc., governing law State of New York
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-30', // GitHub API read 2027-01-01: commits to 2026-12-30, latest release 0.26.1 on 2026-12-03; stale warning off
  lastUpstreamUpdateSource: 'https://github.com/marimo-team/marimo/commits/main',
}
