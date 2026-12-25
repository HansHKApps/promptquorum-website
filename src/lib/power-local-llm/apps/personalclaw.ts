// Local AI App Directory — PersonalClaw (layer: self-hosted single-user agent)
// Added 2026-12-25. Facts read 2026-12-25 from personalclaw.dev and github.com/PersonalClaw/PersonalClaw
// (README, docs/guides/when-not-to-use-personalclaw.md, releases). No privacy policy, terms or imprint page (404).
// Last upstream update: release v0.4.7 on 2026-12-25 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'personalclaw',
  name: 'PersonalClaw',
  categories: ['personal-assistants', 'autonomous-agents', 'agent-memory'],
  interfaces: ['web', 'cli', 'desktop'],
  locality: 'hybrid', // README: self-hosted; model is a local Ollama or a hosted provider app
  platforms: ['mac', 'win', 'linux'], // Windows only via WSL2 or Docker Desktop
  worksWith: ['Ollama'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 13, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'personalclaw.dev',
  storeLinks: {
    web: 'https://personalclaw.dev',
    github: 'https://github.com/PersonalClaw/PersonalClaw',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'README and personalclaw.dev/install: uv tool install, curl install script, pip, pipx, Homebrew tap, Nix, Docker; desktop builds experimental; read 2026-12-25',
  tagline: {
    en: 'Self-hosted personal agent for one user, with memory, goal loops and automations, on a local or hosted model',
    de: 'Selbst gehosteter persönlicher Agent für eine Person, mit Gedächtnis, Zielschleifen und Automationen, mit lokalem oder gehostetem Modell',
    fr: "Agent personnel auto-hébergé pour une personne, avec mémoire, boucles d'objectifs et automatisations, sur un modèle local ou hébergé",
    ja: '1人用のセルフホスト型パーソナルエージェント。記憶、目標ループ、自動化を備え、ローカルまたはホスト型モデルで動作',
    zh: '单用户自托管个人智能体，带记忆、目标循环和自动化，可用本地或托管模型',
    es: 'Agente personal autoalojado para una persona, con memoria, bucles de objetivos y automatizaciones, sobre un modelo local o alojado',
    pt: 'Agente pessoal auto-hospedado para uma pessoa, com memória, ciclos de metas e automações, em modelo local ou hospedado',
    ar: 'وكيل شخصي مستضاف ذاتيًا لشخص واحد، بذاكرة وحلقات أهداف وأتمتة، على نموذج محلي أو مستضاف',
    ko: '메모리, 목표 루프, 자동화를 갖춘 1인용 자체 호스팅 개인 에이전트, 로컬 또는 호스팅 모델 사용',
  },
  reviewSlug: 'personalclaw-review',
  pqReview: { date: '2026-12-25', version: 'v0.4.7', versionSourceUrl: 'https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7' },
  compare: { localLlm: true, ollama: true, memory: true, toolUse: true, codeExecution: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/PersonalClaw/PersonalClaw/releases/tag/v0.4.7',
}
