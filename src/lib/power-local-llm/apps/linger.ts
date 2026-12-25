// Local AI App Directory — Linger by SimplexAI (layer: local personal agent / workspace)
// Added 2026-12-25 (app intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts read 2026-12-25 from heylinger.com (home, download, privacy, terms, docs: security, hardware, install), the
// simplexai-labs/linger README, LICENSE and release desktop-v0.2.8 (2026-12-24; DMG, Windows setup.exe + portable zip, Linux tar.gz).
// HQ SG: privacy policy and terms name SIMPLEX AI TECHNOLOGIES PTE. LTD. and Singapore governing law.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'linger',
  name: 'Linger',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'mobile', 'web'],
  locality: 'hybrid', // local models possible; cloud runtimes (Claude Code, Codex) and connectors are optional
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'selfhosted'], // phone apps are companions of the desktop app
  worksWith: ['llama.cpp', 'Claude Code', 'Codex', 'Pi'],
  engine: 'both',
  license: 'Linger Open Source License (modified Apache 2.0)',
  price: 'free',
  hardware: { ramGb: 16, vramGb: 8, cpuOnly: false }, // automatic local-model plan: Apple Silicon 16 GiB+ or NVIDIA 8 GiB+ VRAM
  stars: 7148, // github.com/simplexai-labs/linger, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'heylinger.com',
  storeLinks: {
    web: 'https://heylinger.com',
    github: 'https://github.com/simplexai-labs/linger',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Release desktop-v0.2.8 assets Linger-0.2.8-macos-arm64.dmg, -windows-x64-setup.exe, -windows-x64-portable.zip, -linux-x64.tar.gz; read 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Personal agent on your own computer with memory and agent teams; agents act with your access, not inside a sandbox',
    de: 'Persönlicher Agent auf dem eigenen Rechner mit Gedächtnis und Agententeams; die Agenten handeln mit Ihren Rechten, ohne Sandbox',
    fr: 'Agent personnel sur votre ordinateur avec mémoire et équipes d’agents ; les agents agissent avec vos droits, sans bac à sable',
    ja: '記憶とエージェントチームを備え自分のPCで動く個人エージェント。サンドボックスはなく、利用者の権限で動作',
    zh: '在自己电脑上运行、带记忆和智能体团队的个人智能体；智能体以你的权限行事，没有沙箱',
    es: 'Agente personal en tu equipo con memoria y equipos de agentes; actúan con tus permisos, sin sandbox',
    pt: 'Agente pessoal no seu computador com memória e equipes de agentes; eles agem com o seu acesso, sem sandbox',
    ar: 'وكيل شخصي على حاسوبك بذاكرة وفرق وكلاء؛ يعمل الوكلاء بصلاحياتك دون بيئة معزولة',
    ko: '기억과 에이전트 팀을 갖추고 내 컴퓨터에서 실행되는 개인 에이전트. 샌드박스 없이 사용자 권한으로 동작',
  },
  hqCountry: 'SG',
  hqCountrySource: 'https://heylinger.com/terms',
  reviewSlug: 'linger-review',
  pqReview: { date: '2026-12-25', version: '0.2.8', versionSourceUrl: 'https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8' },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true },
  verdict: 'Best for owners of an Apple Silicon Mac or NVIDIA PC who want a local agent with long-term memory and will set its boundaries; limited by a Beta desktop app, an unsigned Windows build, no sandbox and a license with added conditions.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/simplexai-labs/linger/releases/tag/desktop-v0.2.8',
}
