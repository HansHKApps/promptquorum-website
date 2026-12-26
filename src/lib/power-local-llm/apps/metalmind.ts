// Local AI App Directory — MetalMind (layer: Mac chat and LoRA training app, MLX)
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: metalmind.app (home, llms.txt, /privacy "Last updated 2026-12-25", /terms "last updated 2026-12-05", /support; robots.txt read first),
// the Mac App Store listing id6811072766 (iTunes lookup API: v1.4, currentVersionReleaseDate 2026-12-06T06:34:52Z, first release 2026-09-29, 17.2 MB, macOS 26.0, Apple silicon, free, English, privacy label "Data not collected").
// Conflict stated in the review, not resolved: the store description says "The server listens only on this Mac"; the privacy policy says v1.4 accepts connections from other devices on the network without a key and v1.5 (not released) limits it.
// HQ: the privacy policy names an individual developer in the Czech Republic as publisher (terms: Czech law) -> CZ.
// Last upstream update: 1.4 on 2026-12-06 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'metalmind',
  name: 'MetalMind',
  categories: ['general-chat-clients', 'fine-tuning-lora'],
  interfaces: ['desktop'],
  exposesApi: true, // OpenAI-compatible local server, port 8080 by default (support page, llms.txt)
  locality: 'local', // privacy policy: conversations, weights, adapters and training run on the Mac; Hugging Face downloads and a daily Apple update lookup leave the Mac
  platforms: ['mac'], // macOS 26.0 or later, Apple silicon only; Intel unsupported (website FAQ, App Store)
  worksWith: ['MLX', 'Hugging Face', 'Cursor', 'VS Code', 'Zed'], // website: MLX; Hugging Face model list; local API for these editors
  engine: 'builtin', // MLX on the Mac
  license: 'Closed source', // terms grant a licence to use one copy; no public repository found
  price: 'free', // store and terms: free, no subscription or in-app purchases; v1.4 made training free
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // no app minimum; support page: about 5 GB free unified memory for a 4-bit 8B model; training needs considerably more
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'serve', 'docs', 'audio'],
  url: 'metalmind.app',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766',
    web: 'https://metalmind.app',
  },
  hqCountry: 'CZ',
  hqCountrySource: 'https://metalmind.app/privacy',
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: Mac App Store listing id6811072766 offers a standard install, no terminal step; v1.4 released 2026-12-06, 17.2 MB, macOS 26.0 or later on Apple silicon, free; models download inside the app from Hugging Face',
  tagline: {
    en: 'Free Mac app for local chat and guided LoRA training on Apple silicon with a local OpenAI-compatible API; its privacy policy says v1.4 serves that API to the network without a key',
    de: 'Kostenlose Mac-App für lokalen Chat und geführtes LoRA-Training auf Apple Silicon mit lokaler OpenAI-kompatibler API; laut Datenschutzerklärung bietet v1.4 diese API ohne Schlüssel im Netzwerk an',
    fr: "Application Mac gratuite de chat local et d'entraînement LoRA guidé sur Apple Silicon avec une API locale compatible OpenAI ; sa politique de confidentialité dit que la v1.4 sert cette API au réseau sans clé",
    ja: 'Apple Silicon上でローカルチャットとガイド付きLoRA学習ができ、OpenAI互換のローカルAPIを備えた無料Macアプリ。プライバシーポリシーによるとv1.4はこのAPIをキーなしでネットワークに提供する',
    zh: '免费的 Mac 应用，在 Apple 芯片上提供本地聊天、引导式 LoRA 训练和兼容 OpenAI 的本地 API；据其隐私政策，1.4 版会不设密钥地向网络提供该 API',
    es: 'App gratuita para Mac de chat local y entrenamiento LoRA guiado en Apple Silicon con API local compatible con OpenAI; su política de privacidad dice que la v1.4 ofrece esa API a la red sin clave',
    pt: 'App gratuito para Mac de chat local e treino LoRA guiado no Apple Silicon com API local compatível com a OpenAI; a política de privacidade diz que a v1.4 serve essa API à rede sem chave',
    ar: 'تطبيق Mac مجاني للمحادثة المحلية وتدريب LoRA الموجَّه على Apple silicon مع واجهة برمجية محلية متوافقة مع OpenAI؛ وتقول سياسة خصوصيته إن الإصدار 1.4 يقدّم هذه الواجهة للشبكة دون مفتاح',
    ko: 'Apple 실리콘에서 로컬 채팅과 안내형 LoRA 학습을 제공하고 OpenAI 호환 로컬 API를 갖춘 무료 Mac 앱으로, 개인정보 처리방침에 따르면 v1.4는 이 API를 키 없이 네트워크에 제공합니다',
  },
  // Comparison attributes, verified 2026-12-26 against metalmind.app and the App Store text; a missing key = not stated there, never false.
  // desktop-chat: builtInEngine = MLX on the Mac; fileChat = questions about attached PDFs/Word files; voice = dictation and English read-aloud.
  // fine-tuning: loraQlora = guided LoRA training (website, llms.txt).
  compare: { builtInEngine: true, fileChat: true, voice: true, loraQlora: true },
  reviewSlug: 'metalmind-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.4',
    versionSourceUrl: 'https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766',
  },
  verdict: 'Best for Apple silicon Mac owners who want one free app for local chat and guided LoRA training with a local OpenAI-compatible API; limited by macOS 26 and Apple silicon only, a privacy policy that says v1.4 serves the API to the network without a key while the store text says otherwise, no public source repository and maker speed and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-06', // App Store currentVersionReleaseDate of v1.4, read 2026-12-26 via the iTunes lookup API
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/metalmind-local-ai-engine/id6811072766',
}
