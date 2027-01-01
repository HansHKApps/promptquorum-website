// Local AI App Directory — Verdict by PyModel LLC (layer: run-serve — macOS menu bar app that runs a decision model locally and serves a Decisions API)
// Added 2026-12-25 in the 158-app intake (batch b20). No maker outreach: independent PromptQuorum entry, no founder badge.
// Facts verified 2026-12-25 against: verdict.pymodel.com (home page only; robots.txt read first, /v1/ and /download not requested),
// github.com/PyModel/verdict (README, REFERENCE.md, LICENSE = MIT, roadmap), release v0.17.0 published 2026-12-12; github.com/PyModel/verdict-mcp (separate npm package, Node.js 22+).
// No privacy policy or impressum naming a country (footer names PyModel LLC only), so no HQ flag.
// Install tier: signed and notarized disk image per site and docs (maker statement), macOS 14+ on Apple silicon; model downloaded in the app from Hugging Face.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'verdict',
  name: 'Verdict',
  categories: ['runtimes-managers', 'mcp-servers-skills'],
  interfaces: ['desktop', 'library'],
  exposesApi: true, // README: Decisions API at http://127.0.0.1:8012 (/v1/decisions, /v1/systemone), Jev-compatible; not an OpenAI chat endpoint — checked 2026-12-25
  locality: 'local',
  platforms: ['mac'], // macOS 14+, Apple silicon only
  worksWith: ['Claude Code', 'Codex CLI', 'Cursor', 'Gemini CLI'], // README / site: agents that connect through the verdict-mcp package
  engine: 'builtin', // bundled patched llama-server runs the downloaded model
  license: 'MIT', // LICENSE file; model weights carry their own Apache-2.0 licenses (Perplexity AI, Cloudflare)
  price: 'free', // free and open source
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false, variesByModel: true }, // Flash: about 6 GB disk, 16 GB memory recommended; 27B: 32 GB+; Clef 2: 48 GB
  stars: 219, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'agent'],
  url: 'verdict.pymodel.com',
  storeLinks: {
    github: 'https://github.com/PyModel/verdict',
    web: 'https://verdict.pymodel.com',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: release v0.17.0 lists a disk image of about 9 MB with a SHA-256 file; the site and README describe drag-to-Applications install, then a model download inside the app; agents connect through the separate verdict-mcp npm package (Node.js 22+).',
  tagline: {
    en: 'Free Mac menu bar app that runs a decision model on Apple silicon and serves a local Decisions API; needs macOS 14, recommends 16 GB, and the benchmark table comes from the model maker',
    de: 'Kostenlose Mac-Menüleisten-App, die ein Entscheidungsmodell auf Apple Silicon ausführt und eine lokale Decisions API bereitstellt; braucht macOS 14, empfiehlt 16 GB, die Benchmarks stammen vom Modellhersteller',
    fr: 'Appli gratuite dans la barre des menus du Mac qui exécute un modèle de décision sur Apple silicon et expose une API Decisions locale ; exige macOS 14, 16 Go recommandés, benchmarks du créateur du modèle',
    ja: 'Apple silicon上で意思決定モデルを実行し、ローカルのDecisions APIを提供する無料のMacメニューバーアプリ。macOS 14が必要で16 GBを推奨、、ベンチマーク表はモデル開発元のもの',
    zh: '免费的 Mac 菜单栏应用，在 Apple silicon 上运行决策模型并提供本地 Decisions API；需要 macOS 14，建议 16 GB，基准测试表来自模型开发方',
    es: 'App gratuita en la barra de menús del Mac que ejecuta un modelo de decisión en Apple silicon y ofrece una API Decisions local; requiere macOS 14, recomienda 16 GB, y los benchmarks son del autor del modelo',
    pt: 'App gratuito na barra de menus do Mac que executa um modelo de decisão no Apple silicon e oferece uma API Decisions local; exige macOS 14, recomenda 16 GB, e os benchmarks são do autor do modelo',
    ar: 'تطبيق مجاني في شريط قوائم Mac يشغّل نموذج قرارات على Apple silicon ويقدّم واجهة Decisions API محلية؛ يتطلب macOS 14 ويوصى بـ16 غيغابايت، وجدول المقاييس من صانع النموذج',
    ko: 'Apple silicon에서 의사결정 모델을 실행하고 로컬 Decisions API를 제공하는 무료 Mac 메뉴 막대 앱이며 macOS 14가 필요하고 16 GB를 권장하며 벤치마크 표는 모델 개발사의 것입니다',
  },
  reviewSlug: 'verdict-review',
  // Comparison attributes (runtimes-managers segment): only desktopApp is set; openaiApi left unset because the Decisions API is not an OpenAI chat endpoint, modelLibrary and headless not stated.
  compare: { desktopApp: true },
  pqReview: {
    date: '2026-12-25',
    version: '0.17.0',
    versionSourceUrl: 'https://github.com/PyModel/verdict/releases/tag/v0.17.0',
  },
  verdict: 'Best for Mac owners with 16 GB or more (recommended) who want a local decision model behind a Decisions API or agent tools; limited by Apple silicon and macOS 14 only, no chat interface, network sharing that defaults to no sign-in over plain HTTP, and benchmark figures that come from the model maker.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-12', // v0.17.0 release published 2026-12-12 (GitHub API)
  lastUpstreamUpdateSource: 'https://github.com/PyModel/verdict/releases/tag/v0.17.0',
}
