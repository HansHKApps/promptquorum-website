// Local AI App Directory — apfel (layer: cli; UNIX command, chat REPL and OpenAI-compatible local server over Apple's on-device Foundation Models, macOS only).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: apfel-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/Arthur-Ficial/apfel (README, docs/install.md, docs/server-security.md, GitHub API: MIT licence, latest release v1.20.0 of 2026-11-24,
// last push 2026-12-13 which was a docs-only commit), apfel.franzai.com (maker, "apfel sends no telemetry"), formulae.brew.sh (homebrew-core stable 1.20.0, MIT).
// HQ flag AT: the apfel site names Franz Enzenhofer as maker and "a franzai project"; franzai.com is "a FullStackOptimization project" and links the imprint
// https://www.fullstackoptimization.com/l/imprint ("Franz Enzenhofer FullStackOptimization", A-1160 Vienna, Austria). apfel itself has no privacy policy or imprint page.
// Stale-project warning is OFF (release 2026-11-24, push 2026-12-13).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'apfel',
  name: 'apfel',
  categories: ['inference-engines', 'terminal-chat-clients'],
  interfaces: ['cli'],
  exposesApi: true, // OpenAI-compatible server (`apfel --serve`, /v1/chat/completions) documented — README read 2026-12-22
  locality: 'local',
  platforms: ['mac'], // macOS 26 Tahoe or later, Apple silicon only — README and docs/install.md read 2026-12-22
  worksWith: ['Apple Foundation Models', 'Apple Intelligence', 'OpenAI API clients', 'MCP servers'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: false }, // uses the single ~3B model that macOS ships with Apple Intelligence; no model download, Apple silicon required; no RAM figure published except 12 GB+ for the larger macOS 27 model — README read 2026-12-22
  stars: 6678, // github.com/Arthur-Ficial/apfel, verified via GitHub API 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'serve'],
  url: 'apfel.franzai.com',
  storeLinks: [
    { kind: 'web', url: 'https://apfel.franzai.com' },
    { kind: 'github', url: 'https://github.com/Arthur-Ficial/apfel' },
  ],
  installEffort: 'one-command', // `brew install apfel` (homebrew-core), README read 2026-12-22
  installOn: ['mac'],
  installEvidence: 'README "Requirements & Install": brew install apfel (homebrew-core, stable 1.20.0 per formulae.brew.sh/formula/apfel); macOS 26+, Apple silicon, Apple Intelligence enabled; no model download. Read 2026-12-22.',
  tagline: {
    en: 'Command-line tool and OpenAI-compatible local server for the on-device AI model that ships with macOS',
    de: 'Kommandozeilenwerkzeug und OpenAI-kompatibler lokaler Server für das KI-Modell, das mit macOS auf dem Gerät mitgeliefert wird',
    fr: 'Outil en ligne de commande et serveur local compatible OpenAI pour le modèle d’IA sur l’appareil fourni avec macOS',
    ja: 'macOSに組み込まれたオンデバイスAIモデルを使う、コマンドラインツール兼OpenAI互換ローカルサーバー',
    zh: '面向 macOS 内置设备端 AI 模型的命令行工具与 OpenAI 兼容本地服务器',
    es: 'Herramienta de línea de comandos y servidor local compatible con OpenAI para el modelo de IA en el dispositivo que incluye macOS',
    pt: 'Ferramenta de linha de comando e servidor local compatível com OpenAI para o modelo de IA no dispositivo que acompanha o macOS',
    ar: 'أداة سطر أوامر وخادم محلي متوافق مع OpenAI لنموذج الذكاء الاصطناعي على الجهاز المضمّن مع macOS',
    ko: 'macOS에 내장된 온디바이스 AI 모델용 명령줄 도구이자 OpenAI 호환 로컬 서버',
  },
  hqCountry: 'AT',
  hqCountrySource: 'https://www.fullstackoptimization.com/l/imprint',
  mcpSupport: true,
  reviewSlug: 'apfel-review',
  pqReview: { date: '2026-12-22', version: 'v1.20.0', versionSourceUrl: 'https://github.com/Arthur-Ficial/apfel/releases/tag/v1.20.0' },
  // Comparison attributes: each value verified against the project's README on 2026-12-22; a missing key = not stated there, never false.
  compare: { openaiApi: true, appleSilicon: true },
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-13', // GitHub API: latest release v1.20.0 of 2026-11-24, last push 2026-12-13 (docs-only), newer of the two, read 2026-12-22
  lastUpstreamUpdateSource: 'https://github.com/Arthur-Ficial/apfel',
}
