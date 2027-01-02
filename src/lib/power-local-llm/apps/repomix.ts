// Local AI App Directory — Repomix (layer: command-line tool that packs a code repository into one file for a language model).
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from the yamadashy/repomix README, package.json, releases, security advisories and issues,
// repomix.com/guide (privacy, security, MCP server, code compression, installation) and the npm registry.
// HQ flag: JP — the maintainer's own GitHub profile states "Tokyo/Japan"; the privacy page names no country and no impressum exists.
// Last upstream update: commit 2026-12-31 (release v1.20.0 2026-12-29), read 2027-01-01 -> NOT stale.
// Category compare: dev-tools-testing-docs and mcp-servers-skills have no compare segment, so no `compare` block.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'repomix',
  name: 'Repomix',
  categories: ['dev-tools-testing-docs', 'mcp-servers-skills'],
  interfaces: ['cli', 'web'],
  locality: 'local', // CLI works offline after installation per the privacy page; the optional website processes uploads on the maker's servers
  platforms: ['mac', 'win', 'linux', 'web'], // Node.js package, Homebrew (macOS/Linux), Docker, repomix.com
  worksWith: null,
  engine: 'external', // runs no model; the output is handed to one
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 30262,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'build'],
  url: 'repomix.com',
  storeLinks: {
    web: 'https://repomix.com',
    github: 'https://github.com/yamadashy/repomix',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start: `npx repomix@latest`, `npm install -g repomix`, `brew install repomix`; npm engines node >=22; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Command-line tool that packs a code repository into one AI-readable file with token counts, also usable as an MCP server',
    de: 'Kommandozeilenwerkzeug, das ein Code-Repository mit Token-Zahlen in eine KI-lesbare Datei packt, auch als MCP-Server',
    fr: 'Outil en ligne de commande qui regroupe un dépôt de code en un fichier lisible par une IA, avec tokens, aussi en serveur MCP',
    es: 'Herramienta de línea de comandos que empaqueta un repositorio en un archivo legible por IA con tokens, también como servidor MCP',
    pt: 'Ferramenta de linha de comando que junta um repositório em um arquivo legível por IA com tokens, também como servidor MCP',
    ja: 'コードのリポジトリをトークン数付きのAI向け1ファイルにまとめるコマンドラインツール。MCPサーバーにも対応',
    zh: '把代码仓库打包成带 token 计数的 AI 可读文件的命令行工具，也可作为 MCP 服务器',
    ar: 'أداة سطر أوامر تجمع مستودع الشيفرة في ملف يقرؤه الذكاء الاصطناعي مع عدد الرموز، وتعمل كخادم MCP أيضًا',
    ko: '코드 저장소를 토큰 수가 포함된 AI용 파일 하나로 묶는 명령줄 도구. MCP 서버로도 사용 가능',
  },
  reviewSlug: 'repomix-review',
  pqReview: { date: '2026-12-25', version: '1.20.0', versionSourceUrl: 'https://github.com/yamadashy/repomix/releases/tag/v1.20.0' },
  verdict: 'Best for developers who want a whole codebase in one file for a chat or local model; limited by no built-in model, an MCP server that reads any user-readable path without --sandbox, a website that processes uploads on the maker\'s servers and token savings PromptQuorum did not measure.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, cliTool: true, codeContext: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-31', // last commit to main
  lastUpstreamUpdateSource: 'https://github.com/yamadashy/repomix/commits/main',
}
