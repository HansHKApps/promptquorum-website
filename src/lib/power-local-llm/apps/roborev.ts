// Local AI App Directory — roborev by the kenn-io organisation (layer: background AI code review of Git commits; MIT).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on testing.
// Facts read 2026-12-25 from github.com/kenn-io/roborev (README, docs/, releases, issues) and docs.ollama.com/cloud.
// roborev.io is the official site (repo homepage and README); its robots.txt disallows ClaudeBot, so facts come from the repo.
// Last upstream update: 2026-12-23 (release v0.80.0; commits on main 2026-12-25) -> NOT stale.
// HQ unset: no privacy policy, impressum or company page was read that names a country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'roborev',
  name: 'roborev',
  categories: ['code-review'],
  interfaces: ['cli', 'web'],
  locality: 'hybrid', // runs locally; the agent may use a hosted model or, via Claude Code, a local endpoint
  platforms: ['mac', 'linux', 'win'],
  worksWith: ['Claude Code', 'Codex', 'Ollama', 'LM Studio'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: null,
  stars: 1883, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code'],
  url: 'roborev.io',
  storeLinks: { web: 'https://roborev.io', github: 'https://github.com/kenn-io/roborev' },
  installEffort: 'one-command',
  installEvidence: 'README: "brew install roborev", "pip install roborev", install scripts; release v0.80.0 ships tar.gz, zip, deb and rpm, no graphical installer; checked 2026-12-25',
  tagline: {
    en: 'Open-source background reviewer that checks every Git commit with the coding agent you already use',
    de: 'Quelloffener Hintergrund-Prüfer, der jeden Git-Commit mit Ihrem vorhandenen Coding-Agenten prüft',
    fr: 'Relecteur open source en arrière-plan qui vérifie chaque commit Git avec votre agent de code',
    ja: '普段のコーディングエージェントでGitの各コミットを確認するオープンソースのバックグラウンドレビュー',
    zh: '用你现有的编程智能体审查每次 Git 提交的开源后台工具',
    es: 'Revisor de código abierto en segundo plano que comprueba cada commit de Git con tu agente',
    pt: 'Revisor de código aberto em segundo plano que confere cada commit do Git com o seu agente',
    ar: 'مراجع مفتوح المصدر في الخلفية يفحص كل commit في Git بوكيل البرمجة لديك',
    ko: '기존 코딩 에이전트로 모든 Git 커밋을 확인하는 오픈소스 백그라운드 검토 도구',
  },
  reviewSlug: 'roborev-review',
  pqReview: { date: '2026-12-25', version: '0.80.0', versionSourceUrl: 'https://github.com/kenn-io/roborev/releases' },
  verdict: 'Best for developers whose AI agents commit often and want each commit checked; a local setup needs a model really stored on the machine (the README example uses a :cloud model), and it is meant for trusted codebases.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, localDiffReview: true, securityScan: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/kenn-io/roborev/releases',
}
