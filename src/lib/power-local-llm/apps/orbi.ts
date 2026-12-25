// Local AI App Directory — Orbi by Low Code, LLC (layer: autonomous coding runner that turns GitHub Issues into merged pull requests)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: github.com/orbi-build/orbi (README, releases, docs/), orbi.build (/, /trust, /about, /privacy, /terms).
// Notes:
// - HQ country US: the about page says Low Code, LLC is registered in the United States.
// - The trust page states there is no network sandbox or command whitelist (compare.sandbox = false).
// - ollama not set: docs/ollama-pro.mdx covers Ollama's hosted cloud models only; the local template targets a llama.cpp-style server.
// - Latest release 0.7.94 (2026-12-22) -> NOT stale on 2026-12-25 (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'orbi',
  name: 'Orbi',
  categories: ['autonomous-agents'],
  interfaces: ['cli'],
  locality: 'hybrid', // runner on the user's machine; GitHub is the state store; the model is hosted or a local OpenAI-compatible server
  platforms: ['linux', 'mac'], // systemd or launchd; README: launchd path not yet verified on real hardware
  worksWith: ['llama.cpp', 'OpenAI-compatible API', 'DeepSeek', 'Gemini', 'OpenRouter', 'GitHub'],
  engine: 'external',
  license: 'AGPL-3.0 or Sustainable Use License 1.0',
  price: 'freemium', // self-hosting free; Orbi Cloud is a paid subscription
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // orbi.build: no GPU required, the model can be a hosted API
  stars: 275, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'orbi.build',
  storeLinks: {
    github: 'https://github.com/orbi-build/orbi',
    web: 'https://orbi.build',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README and getting-started docs on 2026-12-25: installer script or git clone plus `uv tool install`, then `gh auth login`, a model provider, an edited orbi.toml and `orbi setup`; no graphical installer.',
  tagline: {
    en: 'Open-source runner that turns labelled GitHub Issues into reviewed, merged pull requests; its maker says agent runs are not sandboxed.',
    de: 'Quelloffener Runner, der markierte GitHub-Issues zu geprüften, gemergten Pull Requests macht; laut Anbieter ohne Sandbox für Agenten.',
    fr: 'Outil open source qui transforme des Issues GitHub étiquetées en pull requests relues et fusionnées ; sans bac à sable, selon l’éditeur.',
    ja: 'ラベル付きのGitHub Issueを、レビュー済みでマージされたプルリクエストにするオープンソースのツール。開発元によるとエージェントは隔離されません。',
    zh: '开源运行器，把打标签的 GitHub Issue 变成经评审并合并的拉取请求；开发方称智能体运行没有沙箱。',
    es: 'Herramienta abierta que convierte Issues de GitHub etiquetados en pull requests revisados y fusionados; sin sandbox, según el fabricante.',
    pt: 'Ferramenta aberta que transforma Issues rotuladas do GitHub em pull requests revisados e mesclados; sem sandbox, segundo o fabricante.',
    ar: 'أداة مفتوحة المصدر تحوّل مهام GitHub الموسومة إلى طلبات سحب مُراجَعة ومدموجة، ويقول المطوّر إن الوكيل غير معزول.',
    ko: '라벨을 붙인 GitHub Issue를 검토·병합된 풀 리퀘스트로 만드는 오픈소스 러너입니다. 개발사에 따르면 에이전트는 샌드박스가 아닙니다.',
  },
  reviewSlug: 'orbi-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.7.94',
    versionSourceUrl: 'https://github.com/orbi-build/orbi/releases/tag/v0.7.94',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://orbi.build/about',
  // Comparison attributes: verified against the project's README, docs and trust page on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, codeExecution: true, sandbox: false },
  verdict: 'Best for developers with tested repositories who want Issues delivered unattended; run it isolated, because the maker says agent sessions are not sandboxed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // latest commit on main; release 0.7.94 on 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/orbi-build/orbi',
}
