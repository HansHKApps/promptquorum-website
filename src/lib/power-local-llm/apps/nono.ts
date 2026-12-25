// Local AI App Directory — nono (layer: kernel-enforced sandbox for AI agents and their tools)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 (no hands-on test) from the nolabs-ai/nono repository (README, SECURITY.md, docs/cli: installation,
// quickstart, networking, flags, audit, rollback, security model, WSL2; crates/nono-cli/src/update_check.rs; releases, commits).
// No HQ flag: nono.sh links no privacy policy or imprint; nolabs.ai/robots.txt bars ClaudeBot, so it is not a source.
// Last upstream update: release v0.84.0 on 2026-12-16 (later commits on 2026-12-21 are filed as dependency work) -> NOT stale.
// No compare block: the 'sandboxing' category has no compare segment.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nono',
  name: 'nono',
  categories: ['sandboxing'],
  interfaces: ['cli', 'library'],
  locality: 'local', // the sandbox runs on the user's machine; a daily update check is on by default
  platforms: ['mac', 'linux'], // Windows only inside WSL2
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'llama.cpp', 'Ollama', 'Docker'],
  engine: 'external', // no language model is bundled
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // no requirement stated in the installation docs
  stars: 5607, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'nono.sh',
  storeLinks: {
    web: 'https://nono.sh',
    github: 'https://github.com/nolabs-ai/nono',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'linux'],
  installEvidence: 'Installation docs: brew install nono (macOS, Linux); README also gives a curl install script; checked 2026-12-25',
  tagline: {
    en: 'Kernel-enforced sandbox for AI agents on macOS and Linux; network stays open unless you restrict it',
    de: 'Sandbox auf Kernel-Ebene für KI-Agenten unter macOS und Linux; das Netz bleibt ohne Regel offen',
    fr: 'Bac à sable au niveau du noyau pour agents d’IA sous macOS et Linux ; réseau ouvert sans règle',
    es: 'Sandbox a nivel de núcleo para agentes de IA en macOS y Linux; la red queda abierta sin reglas',
    pt: 'Sandbox no nível do kernel para agentes de IA no macOS e Linux; a rede fica aberta sem regras',
    ja: 'macOSとLinux向けのAIエージェント用カーネルサンドボックス。規則がなければ通信は開いたまま',
    zh: '面向 macOS 与 Linux 的内核级 AI 智能体沙箱;不加规则时网络保持开放',
    ar: 'صندوق عزل على مستوى النواة لوكلاء الذكاء الاصطناعي على macOS وLinux؛ الشبكة مفتوحة دون قاعدة',
    ko: 'macOS·Linux용 커널 수준 AI 에이전트 샌드박스. 규칙이 없으면 네트워크는 열려 있음',
  },
  reviewSlug: 'nono-review',
  pqReview: { date: '2026-12-25', version: '0.84.0', versionSourceUrl: 'https://github.com/nolabs-ai/nono/releases/tag/v0.84.0' },
  verdict: 'Fits people who run coding agents locally and want file, network and credential limits without a VM; network access is open until you add a rule.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-16',
  lastUpstreamUpdateSource: 'https://github.com/nolabs-ai/nono/releases/tag/v0.84.0',
}
