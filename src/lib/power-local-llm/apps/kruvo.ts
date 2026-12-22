// Local AI App Directory — Kruvo (categories: autonomous-agents; layer: desktop AI coworker for Windows, macOS and Linux)
// Added 2026-10-24 on the owner's request. No maker outreach — independent PromptQuorum entry, no hands-on testing.
// Re-read on 2026-12-22 against: kruvo.ai (home, /download, /changelog, /pricing, /privacy, /terms, /docs, /security, /extension,
// /evolution, /use-cases; maker line "Part of BexoCORP"), the official release repository github.com/pvaz/kruvo-releases (GitHub
// API: releases, tags, README, license field) and its latest.json updater manifest; bexocorp.com (parent site) for the company line.
// VERSION: kruvo.ai/download, the changelog, the home page, GitHub's "Latest" release and latest.json all list 0.3.16 (release
// published_at 2026-11-13T09:43:28Z; Linux x86_64 packages added 2026-11-14, latest.json pub_date 2026-11-14T14:17:31Z). Earlier
// releases: 0.3.13 (2026-10-11, remote conversations, iPhone/iPad TestFlight compatibility), 0.3.6 (2026-10-07), 0.3.0 (2026-09-18).
// "0.3.4" on the site is the app version the interface screenshots and the computer-use docs refer to ("compatible Kruvo 0.3.4
// app"), not a download. The release repo README is stale (Windows and macOS only, macOS 12+); the download page is followed.
// HQ: the Kruvo privacy policy and terms (both last updated 2026-10-03) name no legal entity, address, country or governing law;
// bexocorp.com says its team is in Porto, Portugal but names no entity, so hqCountry stays unset (owner decision needed).
// LOCALITY = hybrid: local-first (conversations, audit records, credentials and deliverables stay in the user profile; no Kruvo
// account needed) but there is no bundled model — it needs a provider API key (OpenAI, Anthropic, Gemini, Mistral, DeepSeek,
// Kimi, Qwen, xAI) or Ollama, and hosted models and connected services receive the data needed for their requests.
// The product source is in a private repository (release repo README), so the licence is closed source.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kruvo',
  name: 'Kruvo',
  categories: ['autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local-first app, but the model is your own provider API key or Ollama; hosted models and connectors receive request data
  platforms: ['win', 'mac', 'linux'], // Windows 10 22H2 / 11 (64-bit), macOS 13.5+ for full functionality (Apple Silicon and Intel builds), Linux x86_64 (glibc 2.35+, WebKitGTK 4.1) since 0.3.16
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Gemini', 'Mistral', 'DeepSeek', 'Kimi', 'Qwen', 'xAI', 'MCP', 'Telegram', 'Slack', 'GitHub', 'Gmail'],
  engine: 'external', // no bundled model: your provider API key or Ollama
  license: 'Closed source', // source kept in a private repository per the release repo README; terms say the software is provided as is
  price: 'freemium', // Free plan EUR 0 "forever" with the full local app; Pro EUR 15/month, Team EUR 29/user/month, Enterprise custom — service tiers, model costs separate
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no figure stated; depends on the Ollama model, none for provider APIs
  stars: null, // release repository only (no source repo), no star count used
  addedDate: '2026-10-24',
  status: 'listed',
  uses: ['agent', 'chat', 'code'],
  url: 'kruvo.ai',
  storeLinks: {
    web: 'https://kruvo.ai',
    github: 'https://github.com/pvaz/kruvo-releases',
  },
  installEffort: 'installer',
  installEvidence:
    'kruvo.ai/download and GitHub Releases read 2026-12-22, v0.3.16: Windows .exe (96.5 MB) and .msi (124.3 MB), macOS .dmg for Apple Silicon (157.6 MB) and Intel (161.6 MB), Linux x86_64 AppImage (224.4 MB), .deb (160.3 MB) and .rpm (160.5 MB); not code-signed (Windows), not notarised (macOS), not GPG-signed (Linux), SHA-256 checksums published; a model needs a separate API key or Ollama.',
  tagline: {
    en: 'Local-first desktop AI coworker for Windows, macOS and Linux that works in a chosen folder with your own API key or Ollama and asks before it acts',
    de: 'Local-first-KI-Kollege für Windows, macOS und Linux, der in einem gewählten Ordner mit Ihrem eigenen API-Schlüssel oder Ollama arbeitet und vor dem Handeln nachfragt',
    fr: 'Collègue IA de bureau local-first pour Windows, macOS et Linux, qui travaille dans un dossier choisi avec votre propre clé API ou Ollama et demande avant d’agir',
    ja: 'Windows・macOS・Linux向けのローカルファーストなデスクトップAIコワーカー。選んだフォルダで自分のAPIキーまたはOllamaを使って作業し、実行前に確認を求める',
    zh: '适用于 Windows、macOS 和 Linux 的本地优先桌面 AI 同事，使用自己的 API 密钥或 Ollama 在选定文件夹中工作，行动前先征求同意',
    es: 'Compañero de IA de escritorio local-first para Windows, macOS y Linux que trabaja en una carpeta elegida con tu propia clave de API u Ollama y pregunta antes de actuar',
    pt: 'Colega de IA de desktop local-first para Windows, macOS e Linux que trabalha em uma pasta escolhida com sua própria chave de API ou Ollama e pergunta antes de agir',
    ar: 'زميل ذكاء اصطناعي مكتبي يضع العمل المحلي أولاً لأنظمة Windows وmacOS وLinux، يعمل في مجلد تختاره بمفتاح API الخاص بك أو Ollama ويستأذن قبل التنفيذ',
    ko: 'Windows·macOS·Linux용 로컬 우선 데스크톱 AI 동료. 선택한 폴더에서 직접 마련한 API 키 또는 Ollama로 작업하며, 실행 전에 먼저 확인을 요청',
  },
  // Each value read from kruvo.ai (home, pricing, docs, use cases, security) on 2026-10-24 and re-read on 2026-12-22; a missing key = not stated, never false.
  // localLlm/ollama: Ollama is a documented model option. webBrowsing: supervised Chrome/Edge work (compatible app and setup, off by default).
  // memory: "Projects and local memory". codeExecution and sandbox stay unset: terminal access follows the permission policy, no sandbox is claimed.
  compare: { localLlm: true, ollama: true, webBrowsing: true, memory: true },
  mcpSupport: true, // "Manual connectors and MCP" on the pricing page; MCP permissions with per-tool trust since 0.3.0
  reviewSlug: 'kruvo-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.3.16',
    versionSourceUrl: 'https://kruvo.ai/download',
  },
  verdict:
    'Worth a look for Windows, macOS and Linux users who want an approval-first desktop agent on their own API key or Ollama and accept unsigned installers, a closed-source app and a young release history (GitHub releases start on 18 September 2026).',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-11-14', // v0.3.16 published_at 2026-11-13T09:43:28Z, Linux packages and latest.json pub_date 2026-11-14T14:17:31Z; 38 days before 2026-12-22, no stale warning
  lastUpstreamUpdateSource: 'https://github.com/pvaz/kruvo-releases/releases',
}
