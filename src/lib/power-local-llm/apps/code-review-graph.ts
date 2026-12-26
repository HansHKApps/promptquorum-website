// Local AI App Directory — Code Review Graph (layer: local code knowledge graph / context provider for AI coding tools, MCP server)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: code-review-graph.com (home, benchmarks, privacy), GitHub tirth8205/code-review-graph (homepage field =
// code-review-graph.com; README at v2.4.0.1, LICENSE MIT, docs FAQ/LEGAL/REPRODUCING/USAGE, releases, commits, issues), PyPI.
// Latest release v2.4.0.1 (2026-12-15); newest commits on the default branch 2026-12-16 -> NOT stale.
// locality 'local': graph build, review, search and MCP server run locally; cloud embeddings are opt-in.
// No impressum and no operator address on the privacy page, so no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'code-review-graph',
  name: 'Code Review Graph',
  categories: ['code-review', 'mcp-servers-skills'],
  interfaces: ['cli', 'plugin'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Claude Code', 'Codex', 'Cursor', 'GitHub Copilot', 'MCP', 'GitHub Actions'],
  engine: 'external', // no model of its own for review; an AI client does the reviewing (optional local embeddings model)
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 33295, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent', 'build'],
  mcpSupport: true,
  url: 'code-review-graph.com',
  storeLinks: {
    web: 'https://code-review-graph.com',
    github: 'https://github.com/tirth8205/code-review-graph',
  },
  installEffort: 'one-command',
  installEvidence: 'README at v2.4.0.1: `uv tool install code-review-graph` (or pipx / pip), then `code-review-graph install` and `build`; wheel on PyPI 2.4.0.1; checked 2026-12-25',
  tagline: {
    en: 'Local code graph that gives AI coding tools the files a change can reach; the maker’s 63x token figure is against reading everything',
    de: 'Lokaler Code-Graph, der KI-Tools die von einer Änderung berührten Dateien nennt; die 63x des Herstellers messen gegen alles Lesen',
    fr: 'Graphe de code local qui indique aux outils IA les fichiers touchés ; les 63x annoncés se comparent à tout relire',
    es: 'Grafo de código local que indica a las herramientas de IA qué toca un cambio; el 63x del autor compara con leerlo todo',
    pt: 'Grafo de código local que mostra às ferramentas de IA o que uma mudança afeta; o 63x do autor compara com ler tudo',
    ja: '変更の影響範囲をAIツールに伝えるローカルなコードグラフ。開発者の「63倍」は全部読む場合との比較',
    zh: '本地代码图谱，告诉 AI 工具改动波及哪些文件；作者的“63 倍”是与全部读取相比',
    ar: 'رسم بياني محلي للشيفرة يدل أدوات الذكاء الاصطناعي على ما يمسه التغيير؛ رقم 63 ضعفًا يقارن بقراءة كل شيء',
    ko: '변경이 닿는 파일을 AI 도구에 알려 주는 로컬 코드 그래프. 개발자의 63배는 전체 읽기와의 비교',
  },
  reviewSlug: 'code-review-graph-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.4.0.1',
    versionSourceUrl: 'https://github.com/tirth8205/code-review-graph/releases',
  },
  // No compare block: neither code-review nor mcp-servers-skills has a comparison segment in compare-schema.ts.
  verdict: 'Best for developers who review changes in medium or large repositories with an AI assistant; limited by small gains on tiny edits and small projects, by a headline saving measured against reading everything (6.65x median against grep-and-read, per the maker), and by results PromptQuorum did not test.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { mcp: true, cliTool: true, ciPipeline: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16', // newest commits on the default branch; latest release v2.4.0.1 published 2026-12-15
  lastUpstreamUpdateSource: 'https://github.com/tirth8205/code-review-graph/commits',
}
