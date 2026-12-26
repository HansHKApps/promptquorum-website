// Local AI App Directory — SpecStory (layer: saves AI coding-agent sessions as Markdown in the project; CLI plus Cursor/VS Code extensions;
// optional SpecStory Cloud; ships NO AI model of its own). Added 2026-12-25. NOT hands-on tested. Review: specstory-review.
// Facts read 2026-12-25: specstory.com (product, CLI, terms, privacy), docs.specstory.com/llms.txt, github.com/specstoryai/getspecstory
// (README, specstory-cli/README.md, docs/POSTHOG.md, release v2.17.0).
// License: CLI Apache-2.0; editor extensions closed source (README table). Price 'freemium': CLI/extensions free, Cloud free plan, a Pro plan is
//   required for some features (CLI README); no Pro price found.
// locality 'hybrid': history is written locally; usage analytics on by default; optional cloud sync.
// HQ: US — terms of service give SpecStory, Inc., Scituate, Massachusetts (privacy policy and terms read).
// Last upstream update: 2026-11-06 (release v2.17.0; later commits are dependency bumps) -> NOT stale.
// No compare segment (agent-memory is in none).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'specstory',
  name: 'SpecStory',
  categories: ['agent-memory'],
  interfaces: ['cli', 'plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'GitHub Copilot', 'Gemini CLI', 'OpenCode', 'Qwen Code'],
  engine: 'external',
  license: 'Apache-2.0 (CLI); editor extensions closed source',
  price: 'freemium',
  hardware: null,
  stars: 1402, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'specstory.com',
  storeLinks: { web: 'https://specstory.com/specstory', github: 'https://github.com/specstoryai/getspecstory' },
  hqCountry: 'US',
  hqCountrySource: 'https://specstory.com/terms',
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'specstory.com/specstory-cli and repository README, checked 2026-12-25: `brew install specstory` or `curl -fsSL https://specstory.com/install.sh | sh` on macOS/Linux (incl. WSL); Windows uses binaries from GitHub releases; Cursor/VS Code install the extension from the editor.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { managedCloud: true },
  lastUpstreamUpdate: '2026-11-06',
  lastUpstreamUpdateSource: 'https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0',
  pqReview: { date: '2026-12-25', version: '2.17.0', versionSourceUrl: 'https://github.com/specstoryai/getspecstory/releases/tag/v2.17.0' },
  tagline: {
    en: 'Saves AI coding-agent sessions (Claude Code, Codex, Cursor, Copilot and more) as searchable Markdown in your project; open-source CLI, optional cloud, usage analytics on by default; no AI model of its own',
    de: 'Speichert Sitzungen von KI-Coding-Agenten (Claude Code, Codex, Cursor, Copilot u. a.) als durchsuchbares Markdown im Projekt; Open-Source-CLI, Cloud optional, Nutzungsanalyse ab Werk an; kein eigenes KI-Modell',
    fr: 'Enregistre les sessions d’agents de code (Claude Code, Codex, Cursor, Copilot et autres) en Markdown consultable dans le projet ; CLI open source, cloud facultatif, statistiques d’usage activées par défaut ; aucun modèle d’IA propre',
    es: 'Guarda las sesiones de agentes de programación (Claude Code, Codex, Cursor, Copilot y más) como Markdown con búsqueda en el proyecto; CLI de código abierto, nube opcional, analítica de uso activada por defecto; sin modelo de IA propio',
    pt: 'Salva sessões de agentes de programação (Claude Code, Codex, Cursor, Copilot e outros) como Markdown pesquisável no projeto; CLI de código aberto, nuvem opcional, análise de uso ligada por padrão; sem modelo de IA próprio',
    ja: 'コーディングエージェント（Claude Code、Codex、Cursor、Copilotなど）のセッションを、検索できるMarkdownとしてプロジェクトに保存する。CLIはオープンソース、クラウドは任意、利用分析は初期状態で有効。独自のAIモデルは持たない',
    zh: '把编程智能体（Claude Code、Codex、Cursor、Copilot 等）的会话保存为项目内可搜索的 Markdown；命令行工具开源，云端可选，使用统计默认开启；自身不带 AI 模型',
    ar: 'يحفظ جلسات وكلاء البرمجة (Claude Code وCodex وCursor وCopilot وغيرها) بصيغة Markdown قابلة للبحث داخل المشروع؛ أداة أوامر مفتوحة المصدر وسحابة اختيارية وإحصاءات استخدام مفعّلة افتراضياً؛ دون نموذج ذكاء اصطناعي خاص',
    ko: '코딩 에이전트(Claude Code, Codex, Cursor, Copilot 등)의 세션을 프로젝트 안에 검색 가능한 Markdown으로 저장함. CLI는 오픈소스, 클라우드는 선택, 사용 통계는 기본 켜짐. 자체 AI 모델은 없음',
  },
  reviewSlug: 'specstory-review',
  verdict: 'Best for developers who want coding-agent sessions kept as Markdown next to the code; limited by usage analytics that are on by default and include project path and command line, closed-source editor extensions, a Pro plan for some features and broad license terms for cloud session data. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
}
