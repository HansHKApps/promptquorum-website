// Local AI App Directory — Sillage (free MIT workspace that runs coding agents such as Claude Code, Codex and OpenCode side by side; local models through OpenCode only).
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: usesillage.dev (home, docs, security; robots.txt allows all), github.com/MarlBurroW/sillage (README, docs/OPENCODE.md, docs/accounts.md, releases, commits).
// HQ: no flag (not clear). Security page and README name no company or country; no privacy policy or impressum found beyond the security page.
// Last upstream update: 2026-12-22 (release v0.63.1) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'sillage',
  name: 'Sillage',
  categories: ['multi-agent-orchestration', 'code-assistants-ide-plugins'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // local models only via OpenCode custom endpoints (Ollama, LM Studio, vLLM per docs/OPENCODE.md); the other agents use their vendors' services
  platforms: ['win', 'mac', 'linux'], // desktop: Windows x64, macOS Apple Silicon, Linux x64/arm64; server: Linux, macOS Apple Silicon, Windows via WSL2
  worksWith: ['OpenCode', 'Ollama', 'LM Studio', 'vLLM', 'Claude Code', 'Codex', 'GitHub Copilot CLI', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free', // no Sillage subscription; agent accounts or API keys are the user's own
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 80, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'usesillage.dev',
  storeLinks: {
    web: 'https://usesillage.dev/',
    github: 'https://github.com/MarlBurroW/sillage',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: README lists desktop downloads (Windows x64 installer, macOS Apple Silicon DMG, Linux .deb and AppImage) and says the app is not yet signed on Windows or notarized on macOS; server install via curl script, Docker or Kubernetes; release v0.63.1 published 2026-12-22',
  tagline: {
    en: 'Free MIT workspace that runs Claude Code, Codex, OpenCode and more side by side; local models only through OpenCode with Ollama, LM Studio or vLLM',
    de: 'Kostenloser MIT-Arbeitsbereich, der Claude Code, Codex, OpenCode und weitere nebeneinander ausführt; lokale Modelle nur über OpenCode mit Ollama, LM Studio oder vLLM',
    fr: 'Espace de travail MIT gratuit qui exécute Claude Code, Codex, OpenCode et d’autres côte à côte ; modèles locaux uniquement via OpenCode avec Ollama, LM Studio ou vLLM',
    es: 'Espacio de trabajo MIT gratuito que ejecuta Claude Code, Codex, OpenCode y más en paralelo; modelos locales solo con OpenCode y Ollama, LM Studio o vLLM',
    pt: 'Espaço de trabalho MIT gratuito que executa Claude Code, Codex, OpenCode e outros lado a lado; modelos locais só pelo OpenCode com Ollama, LM Studio ou vLLM',
    ja: 'Claude Code、Codex、OpenCodeなどを並べて動かす無料のMITワークスペース。ローカルモデルはOpenCode経由でOllama・LM Studio・vLLMのみ対応',
    zh: '免费的 MIT 工作区，可并排运行 Claude Code、Codex、OpenCode 等；本地模型仅限 OpenCode，配合 Ollama、LM Studio 或 vLLM',
    ar: 'مساحة عمل MIT مجانية تشغّل Claude Code وCodex وOpenCode وغيرها جنبًا إلى جنب؛ النماذج المحلية عبر OpenCode فقط مع Ollama أو LM Studio أو vLLM',
    ko: 'Claude Code, Codex, OpenCode 등을 나란히 실행하는 무료 MIT 워크스페이스. 로컬 모델은 OpenCode와 Ollama·LM Studio·vLLM 조합으로만 가능',
  },
  compare: { localLlm: true, ollama: true, agentMode: true, desktopApp: true, webUi: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'sillage-review',
  pqReview: { date: '2026-12-25', version: '0.63.1', versionSourceUrl: 'https://github.com/MarlBurroW/sillage/releases/tag/v0.63.1' },
  verdict: 'Best for developers who already run several coding agents and want one workspace without telemetry; local models work only through OpenCode, installers are unsigned and agents can reach the host\'s files.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/MarlBurroW/sillage/releases/tag/v0.63.1',
}
