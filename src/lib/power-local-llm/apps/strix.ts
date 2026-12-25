// Local AI App Directory — Strix by OmniSecure, Inc. (layer: AI agents for authorised penetration testing of your own applications)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against www.strix.ai (robots.txt allows Anthropic agents), its privacy policy and terms (OmniSecure, Inc.,
// Delaware corporation, New York address), usestrix/strix (README, docs/llm-providers/local.mdx, docs/advanced/configuration.mdx,
// strix/telemetry/README.md, pyproject.toml, release v1.8.1, issue 1439).
// Authorised use (README): only systems you own or have explicit written permission to test.
// Last upstream update: commit 2026-12-24 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'strix',
  name: 'Strix',
  categories: ['autonomous-agents'],
  interfaces: ['cli'],
  locality: 'hybrid', // runs on your machine in Docker; the model is local (Ollama, LM Studio) or a hosted API; a paid cloud platform also exists
  platforms: ['mac', 'win', 'linux'], // release builds v1.8.1
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'OpenRouter'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'freemium', // open-source CLI free; Strix Cloud / Enterprise paid
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 82147, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  url: 'strix.ai',
  storeLinks: {
    web: 'https://strix.ai',
    github: 'https://github.com/usestrix/strix',
  },
  installEffort: 'one-command',
  installEvidence: 'README: install script (curl) or pipx install strix-agent; release v1.8.1 ships macOS, Linux and Windows builds; needs a running Docker; checked 2026-12-25',
  hqCountry: 'US', // privacy policy: OmniSecure, Inc., a Delaware corporation, New York address; terms under California law
  hqCountrySource: 'https://www.strix.ai/privacy-policy',
  pqReview: { date: '2026-12-25', version: '1.8.1', versionSourceUrl: 'https://github.com/usestrix/strix/releases/tag/v1.8.1' },
  // Comparison attributes: README and docs, 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, sandbox: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/usestrix/strix/commits/main',
  tagline: {
    en: 'Apache-2.0 command-line agents that test your own applications for security flaws, with a cloud or local model',
    de: 'Agenten für die Kommandozeile (Apache 2.0), die eigene Anwendungen mit Cloud- oder lokalem Modell auf Sicherheitslücken prüfen',
    es: 'Agentes de línea de comandos (Apache 2.0) que buscan fallos en tus propias aplicaciones, con modelo en la nube o local',
    fr: 'Agents en ligne de commande (Apache 2.0) qui testent la sécurité de vos applications, avec un modèle cloud ou local',
    ja: '自分のアプリの脆弱性を、クラウドまたはローカルのモデルで調べるコマンドラインエージェント（Apache 2.0）',
    pt: 'Agentes de linha de comando (Apache 2.0) que testam falhas nas suas aplicações, com modelo na nuvem ou local',
    ar: 'وكلاء سطر أوامر (Apache 2.0) يفحصون تطبيقاتك بحثا عن ثغرات باستخدام نموذج سحابي أو محلي',
    zh: '用云端或本地模型检测自有应用安全漏洞的命令行智能体（Apache 2.0）',
    ko: '클라우드 또는 로컬 모델로 자체 애플리케이션의 보안 결함을 점검하는 명령줄 에이전트(Apache 2.0)',
  },
  reviewSlug: 'strix-review',
  verdict: 'Best for developers who want agent-driven testing of applications they are authorised to test and can supply a capable model; the project says many local models struggle.',
}
