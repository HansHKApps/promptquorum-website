// Local AI App Directory — Devo by 7df-lab (layer: terminal/desktop coding agent)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: devo.7df.ai + /docs (permissions, providers), github.com/7df-lab/devo (README, LICENSE, GitHub API),
// release v0.2.26 (published 2026-12-23, dmg/exe/AppImage/deb/rpm + terminal archives), docs/workspace-trust.md, docs/local-models.zh-CN.md,
// release.yml (CSC_IDENTITY_AUTO_DISCOVERY: false) and electron-builder.yml (notarize commented out), open issue 159.
// HQ: no privacy policy or imprint found and the website names no company or country -> no flag.
// Last upstream update: 2026-12-23 = release v0.2.26 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'devo',
  name: 'Devo',
  categories: ['terminal-coding-agents'],
  interfaces: ['cli', 'desktop'],
  locality: 'hybrid', // local Rust runtime; prompts go to the configured provider (cloud, local endpoint or private gateway)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API'],
  engine: 'external', // no bundled model or inference engine
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 347, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'devo.7df.ai',
  storeLinks: {
    web: 'https://devo.7df.ai',
    github: 'https://github.com/7df-lab/devo',
  },
  mcpSupport: true,
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.2.26 assets devo-desktop-0.2.26-mac-arm64.dmg, -win-x64.exe, -linux-x86_64.AppImage (also deb/rpm); README one-line install scripts for the terminal tool; macOS build configuration shows no notarization; checked 2026-12-25 (not downloaded or run)',
  tagline: {
    en: 'MIT-licensed agent with a persistent Python workspace and child agents; bring a cloud model or a local endpoint',
    de: 'MIT-lizenzierter Agent mit dauerhafter Python-Umgebung und Unter-Agenten; Cloud-Modell oder lokaler Endpunkt nach Wahl',
    fr: "Agent sous licence MIT avec espace Python persistant et agents enfants ; modèle cloud ou point d'accès local au choix",
    ja: '永続Python環境と子エージェントを備えたMITライセンスのエージェント。クラウドでもローカルの接続先でも利用可能',
    zh: 'MIT 许可的智能体，带持久 Python 工作区和子智能体，可接云端模型或本地接口',
    es: 'Agente con licencia MIT, espacio Python persistente y agentes hijos; modelo en la nube o endpoint local',
    pt: 'Agente sob licença MIT com ambiente Python persistente e agentes filhos; modelo na nuvem ou endpoint local',
    ar: 'وكيل برخصة MIT بمساحة Python دائمة ووكلاء أبناء، مع نموذج سحابي أو نقطة وصول محلية',
    ko: '지속 Python 작업 공간과 자식 에이전트를 갖춘 MIT 라이선스 에이전트. 클라우드 모델 또는 로컬 엔드포인트 연결',
  },
  reviewSlug: 'devo-review',
  pqReview: { date: '2026-12-25', version: 'v0.2.26', versionSourceUrl: 'https://github.com/7df-lab/devo/releases/tag/v0.2.26' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true },
  verdict: 'Best for developers who want an inspectable MIT agent with child agents and can configure their own model endpoint; limited by pre-1.0 status, Python kernels without OS isolation, a folder trust prompt that the docs limit to the terminal UI, and no privacy policy found on the website. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // GitHub release v0.2.26, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/7df-lab/devo/releases/tag/v0.2.26',
}
