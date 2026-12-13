// Local AI App Directory — Atomic Agent (layer: agent)
// Added from apps-to-add.md Section A (approved 2026-09-05).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'atomic-agent',
  name: 'Atomic Agent',
  categories: ['computer-browser-agents', 'autonomous-agents', 'agent-frameworks'],
  interfaces: ['desktop', 'cli'],
  locality: 'local',
  platforms: ['mac', 'linux', 'win'], // desktop: macOS Apple Silicon + Intel (Intel: local models via Ollama/LM Studio), Windows x64/ARM64, Linux x64/arm64; verified 2026-12-13
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // per github.com/AtomicBot-ai/atomic-agent README: "runs on everyday consumer GPUs and CPUs, no datacenter needed", "falls back to CPU when no GPU driver is available" — no fixed RAM/VRAM number stated, depends on the local model chosen via llama-server; verified 2026-09-13
  stars: 3638, // github.com/AtomicBot-ai/atomic-agent, verified via GitHub API 2026-12-13
  addedDate: '2026-09-05',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'atomicagent.io',
  tagline: {
    en: 'Local-first AI agent that browses, edits files, and runs shell commands via llama.cpp',
    de: 'Lokal-first-KI-Agent, der über llama.cpp browst, Dateien bearbeitet und Shell-Befehle ausführt',
    fr: 'Agent IA local par défaut qui navigue, modifie des fichiers et exécute des commandes shell via llama.cpp',
    ja: 'llama.cpp経由でブラウジング、ファイル編集、シェルコマンド実行を行うローカルファーストAIエージェント',
    zh: '通过llama.cpp进行浏览、编辑文件和运行Shell命令的本地优先AI代理',
    es: 'Agente de IA local que navega, edita archivos y ejecuta comandos de shell mediante llama.cpp',
    pt: 'Agente de IA local que navega, edita arquivos e executa comandos de shell via llama.cpp',
    ar: 'وكيل ذكاء اصطناعي محلي أولاً يتصفح ويحرر الملفات وينفذ أوامر الطرفية عبر llama.cpp',
    ko: 'llama.cpp를 통해 탐색하고 파일을 편집하며 셸 명령을 실행하는 로컬 우선 AI 에이전트',
  },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-21; a missing key = not stated there, never false.
  compare: { localLlm: true, mcp: true, memory: true, toolCalling: true },
  lastVerifiedDate: null, // TODO: not yet founder-verified
  lastUpstreamUpdate: '2026-12-09', // GitHub API (latest release or push, whichever is newer), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/AtomicBot-ai/atomic-agent',
  reviewSlug: 'atomic-agent-review',
}
