// Local AI App Directory — Dreamshift (layer: self-hosted background agent manager)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: dreamshift.dev (home, download, privacy, legal notice), github.com/dreamshiftdev/dreamshift
// (README, MIT LICENSE, docs/security-model.md, release v0.6.4 of 2026-12-22, release feed with desktop 0.6.5 of 2026-12-25).
// Formerly Taskdesk (same app, new name; `taskdesk` commands, folders and settings keep working).
// HQ: privacy policy + legal notice — Sauerbier & Gutberlet GmbH, Buchenweg 1, 69221 Dossenheim, Germany.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dreamshift',
  name: 'Dreamshift',
  categories: ['autonomous-agents'],
  interfaces: ['desktop', 'web'], // phone apps are shown as coming soon on the download page, so not listed
  locality: 'hybrid', // runs on your own computer or server; engines are cloud accounts or a local model through Ollama or LM Studio
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external', // bundles no model: Claude Code, Codex, Antigravity, OpenRouter, Ollama, LM Studio or an Anthropic-compatible endpoint
  license: 'MIT',
  price: 'free', // open source; model accounts and a rented server are paid to those providers
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README: 4 vCPU and 8 GB RAM server is "a good start"; no GPU requirement stated
  stars: 453, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent'],
  url: 'dreamshift.dev',
  storeLinks: {
    web: 'https://dreamshift.dev',
    github: 'https://github.com/dreamshiftdev/dreamshift',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: dreamshift.dev/download offers a macOS .dmg, a Windows DreamshiftSetup.exe and Linux apt, dnf or AppImage installers; the agents then need a server or the same computer, set up by the app or a root script on Ubuntu',
  hqCountry: 'DE',
  hqCountrySource: 'https://dreamshift.dev/privacy',
  tagline: {
    en: 'Free app that runs background AI agents on your own server; its docs say agents run without permission prompts and normal chats are not sandboxed',
    de: 'Kostenlose App für KI-Agenten im Hintergrund auf dem eigenen Server; laut Doku laufen Agenten ohne Berechtigungsabfrage, normale Chats sind nicht abgeschottet',
    fr: 'Application gratuite pour agents d’IA en arrière-plan sur votre serveur ; selon sa doc, les agents tournent sans demande de permission, chats non isolés',
    es: 'App gratuita de agentes de IA en segundo plano en tu servidor; según sus documentos, los agentes corren sin pedir permisos y los chats no están aislados',
    pt: 'App gratuito de agentes de IA em segundo plano no seu servidor; segundo seus docs, agentes rodam sem pedir permissões e os chats não são isolados',
    ja: '自分のサーバーでバックグラウンドのAIエージェントを動かす無料アプリ。公式文書では権限確認なしで動き、通常のチャットは隔離されません',
    zh: '在自己的服务器上运行后台 AI 智能体的免费应用；其文档称智能体无需权限确认即可运行，普通聊天不做隔离',
    ar: 'تطبيق مجاني لوكلاء ذكاء اصطناعي في الخلفية على خادمك؛ وتقول وثائقه إن الوكلاء يعملون دون طلب أذونات وإن المحادثات العادية غير معزولة',
    ko: '내 서버에서 백그라운드 AI 에이전트를 돌리는 무료 앱. 문서상 에이전트는 권한 확인 없이 실행되고 일반 채팅은 격리되지 않습니다',
  },
  reviewSlug: 'dreamshift-review',
  pqReview: { date: '2026-12-25', version: '0.6.4', versionSourceUrl: 'https://github.com/dreamshiftdev/dreamshift/releases/tag/v0.6.4' },
  // Comparison attributes from the README and security model on 2026-12-25; a missing key = not set, never false.
  // memory is left out (not stated); sandbox is left out: the security model says normal chats are not sandboxed.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true },
  verdict: 'Best for developers who can dedicate a machine and accounts they can afford to lose; its docs say agents run in bypass-permissions mode with normal chats not sandboxed, and the phone apps are shown as coming soon.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // desktop 0.6.5 (build 423) in the release feed; stable release v0.6.4 of 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/dreamshiftdev/dreamshift/releases/tag/desktop-v0.6.423',
}
