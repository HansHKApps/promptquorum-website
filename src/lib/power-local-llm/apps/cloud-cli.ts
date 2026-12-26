// Local AI App Directory — CloudCLI, aka Claude Code UI (layer: self-hosted web + desktop UI for coding agent CLIs; ships no model)
// Added 2026-12-25 from the owner's request. No maker outreach; no founder-review badge; not hands-on tested. Review: cloud-cli-review.
// Facts read 2026-12-25 from cloudcli.ai (home, download, open-source, privacy, terms, docs) and github.com/siteboon/claudecodeui
// (README, package.json, .env.example, server/index.ts, electron/localServer.js, releases, security advisories, GitHub API).
// Version 1.37.14 = latest GitHub release and npm "latest" (2026-12-21). Desktop installers are attached to v1.37.9 (2026-11-16).
// Honest AI angle: no model of its own; agents use the user's own subscription or API key. Server runs on the user's machine -> locality 'hybrid' (T3 Code precedent).
// HQ: NL. Privacy policy and terms name Siteboon AI B.V., Hilversum, the Netherlands (no impressum page: cloudcli.ai/impressum is 404).
// Last upstream update: 2026-12-22 (last substantive commit, shell paste fix; release v1.37.14 on 2026-12-21) -> NOT stale (3-month rule).
// compare (coding-assistants segment): agentMode (runs coding agents), mcp (MCP management). localLlm not stated, left unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cloud-cli',
  name: 'CloudCLI',
  categories: ['multi-agent-orchestration', 'terminal-coding-agents'],
  interfaces: ['web', 'desktop', 'cli'],
  locality: 'hybrid', // UI server runs on your machine; the agent CLIs send prompts to whichever provider they are configured for
  platforms: ['mac', 'win', 'linux'], // desktop installers: macOS arm64 DMG, Windows x64 EXE, Linux amd64 DEB; phones use the browser
  worksWith: ['Claude Code', 'Codex', 'Cursor CLI', 'OpenCode', 'MCP'],
  engine: 'external',
  license: 'AGPL-3.0-or-later', // LICENSE + package.json, additional terms under Section 7
  price: 'freemium', // self-hosted UI free; hosted CloudCLI Cloud from EUR 7/month (cloudcli.ai, 2026-12-25)
  hardware: null, // no model runs through CloudCLI itself
  stars: 15124, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'cloudcli.ai',
  storeLinks: { web: 'https://cloudcli.ai', github: 'https://github.com/siteboon/claudecodeui' },
  installEffort: 'installer',
  installEvidence: 'cloudcli.ai/download and GitHub release v1.37.9, checked 2026-12-25: cloudcli-desktop-1.37.9-mac-arm64.dmg, -win-x64.exe, -linux-amd64.deb (newer releases up to v1.37.14 carry no desktop assets); also "npx @cloudcli-ai/cloudcli" (Node.js 22+). The coding-agent CLIs are installed separately.',
  hqCountry: 'NL',
  hqCountrySource: 'https://cloudcli.ai/privacy',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/siteboon/claudecodeui',
  mcpSupport: true, // README: MCP configuration synced with ~/.claude; not tested
  pqReview: { date: '2026-12-25', version: '1.37.14', versionSourceUrl: 'https://github.com/siteboon/claudecodeui/releases/tag/v1.37.14' },
  compare: { agentMode: true, mcp: true, desktopApp: true, webUi: true, cliTool: true },
  verdict: 'Best for people who already use Claude Code, Codex, Cursor CLI or OpenCode and want a browser or desktop front end on their own machine; limited by an npm server that listens on all network interfaces unless HOST is set, desktop installers that trail the latest release, and no model of its own.',
  tagline: {
    en: 'Open-source (AGPL-3.0) web and desktop UI for Claude Code, Codex, Cursor CLI and OpenCode that you can run on your own machine; no model of its own, with a paid hosted cloud as an option',
    de: 'Open-Source-Web- und Desktop-Oberfläche (AGPL-3.0) für Claude Code, Codex, Cursor CLI und OpenCode, die auf Ihrem eigenen Rechner laufen kann; kein eigenes Modell, optional eine kostenpflichtige Cloud',
    fr: 'Interface web et de bureau open source (AGPL-3.0) pour Claude Code, Codex, Cursor CLI et OpenCode, exécutable sur votre propre machine ; aucun modèle propre, avec un cloud hébergé payant en option',
    ja: 'Claude Code、Codex、Cursor CLI、OpenCode向けのオープンソース（AGPL-3.0）Web／デスクトップUI。自分のマシンで実行でき、独自モデルはなく、有料クラウド版も選べる',
    zh: '面向 Claude Code、Codex、Cursor CLI 和 OpenCode 的开源（AGPL-3.0）网页与桌面界面，可在自己的电脑上运行；自身不带模型，另有付费托管云服务可选',
    es: 'Interfaz web y de escritorio de código abierto (AGPL-3.0) para Claude Code, Codex, Cursor CLI y OpenCode que puedes ejecutar en tu propio equipo; sin modelo propio, con una nube alojada de pago como opción',
    pt: 'Interface web e de desktop de código aberto (AGPL-3.0) para Claude Code, Codex, Cursor CLI e OpenCode que você pode rodar no próprio computador; sem modelo próprio, com nuvem hospedada paga como opção',
    ar: 'واجهة ويب وسطح مكتب مفتوحة المصدر (AGPL-3.0) لـ Claude Code وCodex وCursor CLI وOpenCode يمكنك تشغيلها على جهازك؛ دون نموذج خاص بها، مع خدمة سحابية مستضافة مدفوعة اختيارية',
    ko: 'Claude Code, Codex, Cursor CLI, OpenCode용 오픈소스(AGPL-3.0) 웹·데스크톱 UI. 내 컴퓨터에서 실행할 수 있고 자체 모델은 없으며, 유료 호스팅 클라우드도 선택 가능',
  },
  reviewSlug: 'cloud-cli-review',
  lastVerifiedDate: '2026-12-25',
}
