// Local AI App Directory — Vigil SOC (layer: self-hosted agentic security operations platform)
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: vigilsoc.org (home, privacy effective 2026-11-15, terms effective 2026-11-16, docs/bifrost,
// docs/deployment), GitHub Vigil-SOC/vigil (README, Apache-2.0, release v1.4.1 of 2026-12-18, commits), deeptempo.ai/privacy-policy.
// Last upstream update: 2026-12-24 = latest non-bot commit (GitHub API); latest release v1.4.1 2026-12-18 -> NOT stale. Not installed or run.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vigil-soc',
  name: 'Vigil SOC',
  categories: ['autonomous-agents', 'multi-agent-orchestration'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // local Ollama model works; cloud providers are also supported and are the user's choice
  platforms: ['linux', 'mac', 'selfhosted'], // README: start.sh on Linux/macOS, Docker Compose, Helm; Windows via WSL2 is stated as untested
  worksWith: ['Ollama', 'Anthropic', 'OpenAI API', 'Google Vertex'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free', // no licence key or registration; DeepTempo sells optional support (Vigil Assured)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // docs/deployment minimum for a single VM; a local model needs more
  stars: 855, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  mcpSupport: true, // README: MCP integrations and its own MCP server at /mcp
  url: 'vigilsoc.org',
  storeLinks: {
    web: 'https://vigilsoc.org',
    github: 'https://github.com/Vigil-SOC/vigil',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start: git clone, cd, ./start.sh; needs Docker, Node.js 20+ and Git. Release v1.4.1 assets are only vigil-support tarballs; desktop DMG/AppImage is built by the user. Checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://vigilsoc.org/terms', // governing law: California, USA; maintainer DeepTempo.AI (Skidaway Inc, San Francisco per deeptempo.ai/privacy-policy)
  tagline: {
    en: 'Self-hosted, Apache 2.0 AI security operations center: agents triage and investigate findings, people approve actions; works with a local Ollama model',
    de: 'Selbst gehostetes KI-Security-Operations-Center unter Apache 2.0: Agenten sichten Funde, Menschen geben Aktionen frei; läuft auch mit lokalem Ollama-Modell',
    fr: 'Centre d’opérations de sécurité IA auto-hébergé sous Apache 2.0 : des agents trient les alertes, des humains approuvent les actions ; compatible Ollama local',
    ja: 'Apache 2.0の自己ホスト型AIセキュリティ運用基盤。エージェントが検出結果を調査し、操作は人が承認。ローカルのOllamaモデルにも対応',
    zh: 'Apache 2.0 许可的自托管 AI 安全运营中心：智能体分诊和调查告警，操作由人批准，支持本地 Ollama 模型',
    es: 'Centro de operaciones de seguridad con IA, autoalojado y Apache 2.0: agentes investigan hallazgos y personas aprueban acciones; admite Ollama local',
    pt: 'Centro de operações de segurança com IA, auto-hospedado e Apache 2.0: agentes investigam achados e pessoas aprovam ações; aceita Ollama local',
    ar: 'مركز عمليات أمنية بالذكاء الاصطناعي تستضيفه بنفسك برخصة Apache 2.0: وكلاء يحققون في النتائج وبشر يوافقون على الإجراءات، مع دعم Ollama المحلي',
    ko: 'Apache 2.0 자체 호스팅 AI 보안 관제 플랫폼: 에이전트가 탐지 결과를 조사하고 사람이 조치를 승인하며 로컬 Ollama 모델 지원',
  },
  reviewSlug: 'vigil-soc-review',
  pqReview: { date: '2026-12-25', version: 'v1.4.1', versionSourceUrl: 'https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1' },
  // Only explicitly documented attributes; a missing key = not stated or not checked, never false.
  compare: { localLlm: true, ollama: true, memory: true, mcp: true, webUi: true, cliTool: true, approvals: true },
  verdict: 'Best for teams that already run security tools, can operate containers and want agent help on their own infrastructure; limited by developer-style setup, a model you must choose yourself and integrations the project says were not all run against a live instance.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24', // latest non-bot commit on main (GitHub API 2026-12-25); latest release v1.4.1 2026-12-18
  lastUpstreamUpdateSource: 'https://github.com/Vigil-SOC/vigil/commits/main',
}
