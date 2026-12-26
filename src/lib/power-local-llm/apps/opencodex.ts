// Local AI App Directory — opencodex (open-source community project, maintainer GitHub account lidge-jun) (layer: local gateway that routes AI coding tools to the providers the user configures)
// Added 2026-12-25 in intake round b22 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: github.com/lidge-jun/opencodex (README, GitHub API repo + release v2.100.35 + asset list), opencodex.me (home, /getting-started/installation/,
// /guides/providers/, /guides/telemetry/), npm registry (@bitkyc08/opencodex 2.100.35).
// Notes:
// - License: MIT (GitHub API spdx). Free; model usage is billed by whichever provider the user adds.
// - locality 'hybrid': gateway runs on the user's machine (127.0.0.1:10100); requests go to the provider the user configures (cloud, or a local server such as Ollama / LM Studio / vLLM).
// - engine 'external': no model of its own; local models only through a separate local OpenAI-compatible server.
// - Install: one npm command (Node 18+); desktop app (.dmg / .msi / AppImage / .deb) is labelled beta, so the one-command route counts as the install path. Windows .msi not code-signed (SignPath rollout, README).
// - README has an optional ChatGPT account pool under "Advanced usage" with a provider-policy note; secondary feature, not the headline. Mentioned neutrally in the review.
// - HQ country: NOT set. opencodex.me has no privacy policy, imprint, terms or about page (/privacy, /privacy-policy, /terms, /imprint return 404); the site calls itself an independent community project.
// - Stars: GitHub API 19214 on 2026-12-25.
// - Version 2.100.35: latest GitHub release (published 2026-12-23, not a prerelease). Last upstream update 2026-12-23 → NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opencodex',
  name: 'opencodex',
  categories: ['routers-gateways'],
  interfaces: ['cli', 'desktop', 'web'],
  exposesApi: true, // README: local proxy on localhost:10100 speaking Responses, Chat Completions and Anthropic Messages
  locality: 'hybrid', // gateway on the user's machine; requests go to the provider the user configures (README, providers guide)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Codex', 'Claude Code', 'Claude Desktop', 'Grok Build', 'Ollama', 'LM Studio', 'vLLM'], // README + providers guide
  engine: 'external', // no model of its own
  license: 'MIT', // GitHub API spdx
  price: 'free', // README/site: free and open source; provider usage is paid to the provider
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated for the gateway itself; local models bring their own
  stars: 19214, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'serve'],
  url: 'opencodex.me',
  storeLinks: {
    web: 'https://opencodex.me/',
    github: 'https://github.com/lidge-jun/opencodex',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: the installation guide gives one npm command (npm install -g --allow-scripts=bun @bitkyc08/opencodex, then ocx start) and needs Node 18 or newer; GitHub release v2.100.35 also lists OpenCodex-2.100.35-macos.dmg, -windows-x64.msi, -linux-x86_64.AppImage and -linux-amd64.deb, labelled beta in the README. A provider account, API key or local model server is needed. Installers not run.',
  tagline: {
    en: 'Free, open-source local gateway that lets Codex, Claude Code and other AI coding tools use models from 40+ providers or a local server such as Ollama, with a web dashboard; it runs no model itself.',
    de: 'Kostenloses, quelloffenes lokales Gateway, über das Codex, Claude Code und andere KI-Coding-Tools Modelle von über 40 Anbietern oder einem lokalen Server wie Ollama nutzen, mit Web-Dashboard; es führt selbst kein Modell aus.',
    fr: 'Passerelle locale gratuite et open source qui permet à Codex, Claude Code et à d\'autres outils de codage IA d\'utiliser les modèles de plus de 40 fournisseurs ou d\'un serveur local comme Ollama, avec tableau de bord web ; elle n\'exécute aucun modèle.',
    ja: 'Codex、Claude Codeなどの AIコーディングツールが、40以上のプロバイダーやOllamaなどのローカルサーバーのモデルを使えるようにする、無料のオープンソース・ローカルゲートウェイ。Webダッシュボード付きで、モデル自体は実行しません。',
    zh: '免费开源的本地网关，让 Codex、Claude Code 等 AI 编程工具使用 40 多个服务商或 Ollama 等本地服务器的模型，带网页仪表板；它自身不运行模型。',
    es: 'Pasarela local gratuita y de código abierto que permite a Codex, Claude Code y otras herramientas de programación con IA usar modelos de más de 40 proveedores o de un servidor local como Ollama, con panel web; no ejecuta ningún modelo.',
    pt: 'Gateway local gratuito e de código aberto que permite ao Codex, Claude Code e outras ferramentas de programação com IA usar modelos de mais de 40 provedores ou de um servidor local como o Ollama, com painel web; ele não executa nenhum modelo.',
    ar: 'بوابة محلية مجانية ومفتوحة المصدر تتيح لـ Codex وClaude Code وغيرهما من أدوات البرمجة بالذكاء الاصطناعي استخدام نماذج أكثر من 40 مزوّدًا أو خادم محلي مثل Ollama، مع لوحة ويب؛ ولا تشغّل أي نموذج بنفسها.',
    ko: 'Codex, Claude Code 등 AI 코딩 도구가 40개 이상의 제공업체나 Ollama 같은 로컬 서버의 모델을 쓰게 해 주는 무료 오픈소스 로컬 게이트웨이로, 웹 대시보드를 제공하며 모델 자체는 실행하지 않습니다.',
  },
  compare: { openaiApi: true, localModels: true, fallback: true, },
  reviewSlug: 'opencodex-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.100.35',
    versionSourceUrl: 'https://github.com/lidge-jun/opencodex/releases/tag/v2.100.35',
  },
  verdict: 'Best for developers who already use Codex or Claude Code and want one local gateway to reach several providers or a local server; it runs no model itself, reports anonymous usage after a notice unless you opt out, the Windows installer is unsigned, no HQ country or privacy policy was found, and PromptQuorum has not tested it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // GitHub API 2026-12-25: latest release v2.100.35 published 2026-12-23T12:09Z
  lastUpstreamUpdateSource: 'https://github.com/lidge-jun/opencodex (latest release v2.100.35, 2026-12-23)',
}
