// Local AI App Directory — Outlier: native Mac app (Apple silicon) for chat, coding agent and research with local MLX models (layer: desktop)
// Added 2026-12-10 after the maker's email. Facts verified 2026-12-10 against outlier.host (home, /privacy.html, /terms.html, /about/, /help/, /developers/) and github.com/Outlier-host/outlier-app-releases/releases.
// Inference runs on-device via MLX per the privacy page. Optional: web search, Research, and cloud models with the user's own API key -> locality 'hybrid'.
// The app also contacts servers for update checks, licence re-checks (licence key, install id) and model downloads from Hugging Face.
// Price: Free tier (Nano, Lite; 8K context); Pro 39 USD one-time, up to 3 Macs (homepage). Closed source ("the app's source is not public").
// HQ: privacy page and terms name Kerr & Company LLC, Grand Rapids, MI; terms governed by Michigan law -> US.
// Not checked: app binary, network traffic, speed. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'outlier',
  name: 'Outlier',
  categories: ['general-chat-clients', 'runtimes-managers'],
  interfaces: ['desktop'],
  exposesApi: true, // Pro: OpenAI-compatible API at 127.0.0.1:8766/v1 and /v1/messages — outlier.host/developers/, 2026-12-10
  locality: 'hybrid', // local MLX inference; web search and bring-your-own-key cloud models are opt-in
  platforms: ['mac'], // Apple silicon M1 or newer, macOS 15+
  worksWith: [],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium',
  hardware: { ramGb: 6, vramGb: null, cpuOnly: false, variesByModel: true }, // smallest tier (Nano) lists 6 GB RAM
  stars: null, // releases-only repository, no public source
  addedDate: '2026-12-10',
  status: 'listed',
  uses: ['chat', 'code'],
  url: 'outlier.host',
  storeLinks: { web: 'https://outlier.host/' },
  installEffort: 'installer',
  installEvidence: 'outlier.host checked 2026-12-10: notarized Apple-silicon DMG (277 MB); Homebrew cask also documented on outlier.host/help/',
  tagline: {
    en: 'Native Mac app that runs open AI models on your own Mac for chat, coding tasks and research; free tier, one-time Pro licence',
    de: 'Native Mac-App, die offene KI-Modelle auf dem eigenen Mac für Chat, Coding und Recherche ausführt; Gratis-Stufe, Pro als Einmalkauf',
    fr: 'Application Mac native qui exécute des modèles d’IA ouverts sur votre Mac pour le chat, le code et la recherche ; offre gratuite, Pro en achat unique',
    ja: 'オープンなAIモデルを自分のMacで動かし、チャット・コーディング・調査に使えるネイティブアプリ。無料版あり、Proは買い切り',
    zh: '在你自己的 Mac 上运行开放 AI 模型的原生应用，用于聊天、编程和研究；提供免费版，Pro 版一次性购买',
    es: 'App nativa para Mac que ejecuta modelos de IA abiertos en tu equipo para chat, código e investigación; plan gratis y Pro de pago único',
    pt: 'App nativo para Mac que roda modelos de IA abertos no seu computador para chat, código e pesquisa; plano grátis e Pro com pagamento único',
    ar: 'تطبيق Mac أصلي يشغّل نماذج ذكاء اصطناعي مفتوحة على جهازك للمحادثة والبرمجة والبحث، مع خطة مجانية ونسخة Pro بدفعة واحدة',
    ko: '내 Mac에서 공개 AI 모델을 실행해 채팅, 코딩, 리서치에 쓰는 네이티브 앱. 무료 버전과 1회 구매 Pro 제공',
  },
  reviewSlug: 'outlier-review',
  pqReview: {
    date: '2026-12-10',
    version: '1.11.1020',
    versionSourceUrl: 'https://github.com/Outlier-host/outlier-app-releases/releases',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://outlier.host/privacy.html',
  compare: { desktopApp: true, builtInEngine: true, openaiApi: true },
  verdict: 'Best for Apple-silicon Mac users who want local chat and a coding agent in one native app; limited by closed source, Mac-only support and larger models, long context and the local API being paid.',
  lastVerifiedDate: '2026-12-10',
  lastUpstreamUpdate: '2026-11-22', // GitHub release 1.11.1020
  lastUpstreamUpdateSource: 'https://github.com/Outlier-host/outlier-app-releases/releases',
}
