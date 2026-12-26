// Local AI App Directory — LeanCTX (local context layer for AI coding tools, Thinkery AG)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: lean-ctx-review.
// Facts read 2026-12-25 from leanctx.com (home, imprint, privacy, docs) and github.com/yvgude/lean-ctx.
// HQ CH: imprint and privacy policy give Thinkery AG, Waedenswil, Switzerland.
// Last upstream update: 2026-12-24 (release v3.12.28) -> NOT stale. No compare segment for agent-memory / MCP tools.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lean-ctx',
  name: 'LeanCTX',
  categories: ['mcp-servers-skills', 'dev-tools-testing-docs', 'agent-memory'],
  interfaces: ["cli"],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ["Claude Code", "Codex", "Cursor", "VS Code", "Gemini CLI", "OpenCode"],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: {"ramGb": null, "vramGb": null, "cpuOnly": null},
  stars: 4064,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ["code", "build"],
  url: 'leanctx.com',
  storeLinks: {"web": "https://leanctx.com", "github": "https://github.com/yvgude/lean-ctx"},
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: "Checked 2026-12-25: README \"Get started\": curl -fsSL https://leanctx.com/install.sh | sh (macOS, Linux); brew; npm install -g lean-ctx-bin (also Windows); cargo.",
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, mcpServer: true, codeContext: true },
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/yvgude/lean-ctx/releases/tag/v3.12.28',
  pqReview: {"date": "2026-12-25", "version": "3.12.28", "versionSourceUrl": "https://github.com/yvgude/lean-ctx/releases/tag/v3.12.28"},
  mcpSupport: true,
  verdict: 'Best for daily coding-agent users who want file reads trimmed and access rules on their own machine; limited by usage telemetry that is on until switched off and by broad default read access below the home folder.',
  reviewSlug: 'lean-ctx-review',
  lastVerifiedDate: '2026-12-25',
  hqCountry: 'CH',
  hqCountrySource: 'https://leanctx.com/imprint',
  tagline: {
    en: 'Local layer that trims what AI coding tools read and limits file access; open-source engine, telemetry on by default',
    de: 'Lokale Schicht, die kürzt, was KI-Coding-Tools lesen, und den Dateizugriff begrenzt; Open-Source-Engine, Telemetrie ab Werk aktiv',
    fr: 'Couche locale qui réduit ce que lisent les outils de code IA et limite l’accès aux fichiers ; moteur open source, télémétrie active par défaut',
    es: 'Capa local que recorta lo que leen las herramientas de código con IA y limita el acceso a archivos; motor abierto, telemetría activada por defecto',
    pt: 'Camada local que reduz o que ferramentas de código com IA leem e limita o acesso a arquivos; motor aberto, telemetria ligada por padrão',
    ja: 'AIコーディングツールが読む内容を絞り、ファイル参照を制限するローカル層。エンジンはOSSで、テレメトリは初期状態で有効',
    zh: '在本机精简 AI 编程工具读取的内容并限制文件访问；引擎开源，遥测默认开启',
    ar: 'طبقة محلية تقلّص ما تقرأه أدوات البرمجة بالذكاء الاصطناعي وتقيّد الوصول إلى الملفات؛ محرك مفتوح المصدر وإرسال البيانات مفعّل افتراضيًا',
    ko: 'AI 코딩 도구가 읽는 내용을 줄이고 파일 접근을 제한하는 로컬 계층. 오픈 소스 엔진이며 텔레메트리는 기본 켜짐',
  },
}
