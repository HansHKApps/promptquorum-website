// Local AI App Directory — ReMe (file-based memory toolkit for AI agents, agentscope-ai)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: reme-review.
// Facts read 2026-12-25 from reme.agentscope.io, github.com/agentscope-ai/ReMe and pypi.org/project/reme-ai.
// No HQ flag: the site has no privacy policy or imprint.
// Last upstream update: 2026-12-18 (commit on main) -> NOT stale. No compare segment for agent-memory / MCP tools.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'reme',
  name: 'ReMe',
  categories: ['agent-memory', 'mcp-servers-skills'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ["Claude Code", "Codex", "OpenClaw", "Gemini CLI", "Ollama"],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: {"ramGb": null, "vramGb": null, "cpuOnly": null},
  stars: 3958,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ["code", "build"],
  url: 'reme.agentscope.io',
  storeLinks: {"web": "https://reme.agentscope.io", "github": "https://github.com/agentscope-ai/ReMe"},
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: "Checked 2026-12-25: README install: pip install \"reme-ai[core]\", then reme start (Python 3.11+); Docker Compose as an alternative.",
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, ollama: true, webUi: true, cliTool: true, dockerDeploy: true },
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/agentscope-ai/ReMe/commits/main',
  pqReview: {"date": "2026-12-25", "version": "0.4.2.3", "versionSourceUrl": "https://github.com/agentscope-ai/ReMe/releases/tag/v0.4.2.3"},
  mcpSupport: true,
  verdict: 'Best for agent users who want memory as editable Markdown files; limited by documentation that describes a version 5 not yet on PyPI and by automatic features that need a configured model.',
  reviewSlug: 'reme-review',
  lastVerifiedDate: '2026-12-25',
  tagline: {
    en: 'Agent memory kept as editable Markdown files with search; automatic features need a model, cloud or local',
    de: 'Agentengedächtnis als bearbeitbare Markdown-Dateien mit Suche; automatische Funktionen brauchen ein Modell, Cloud oder lokal',
    fr: 'Mémoire d’agent en fichiers Markdown modifiables avec recherche ; les fonctions automatiques exigent un modèle, en ligne ou local',
    es: 'Memoria de agentes en archivos Markdown editables con búsqueda; las funciones automáticas piden un modelo, en la nube o local',
    pt: 'Memória de agentes em arquivos Markdown editáveis com busca; as funções automáticas pedem um modelo, em nuvem ou local',
    ja: 'エージェントの記憶を編集可能なMarkdownで保持し検索。自動機能にはクラウドかローカルのモデルが必要',
    zh: '把智能体记忆存为可编辑、可检索的 Markdown 文件；自动功能需要云端或本地模型',
    ar: 'ذاكرة وكلاء في ملفات Markdown قابلة للتعديل مع بحث؛ الميزات التلقائية تحتاج إلى نموذج سحابي أو محلي',
    ko: '에이전트 기억을 수정 가능한 Markdown 파일로 보관하고 검색. 자동 기능에는 클라우드 또는 로컬 모델이 필요',
  },
}
