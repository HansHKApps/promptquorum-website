// Local AI App Directory — RecurseChat (layer: desktop chat app for Mac; llama.cpp-based model engine plus Ollama, OpenAI-compatible endpoints and own API keys, so hybrid).
// Added 2026-12-24 from the owner's request (the owner's list is a pointer only). NOT hands-on tested; no maker outreach; no founder-review badge.
// Sources read 2026-12-24: recurse.chat (home, /pricing, /privacy, /trial), recurse.chat/docs (introduction, system requirements, FAQ, default models, local GGUF, Ollama, OpenAI-compatible endpoint, chat with PDF, MCP, changelog),
// Mac App Store listing id6476835702 (iTunes lookup: v1.5.22, 2026-05-14, $19.99, macOS 13.3+, Apple M1 or later, seller RecurseChat LLC, developer Xiaoyi Chen; listing privacy label "Data Not Collected").
// Local vs cloud (maker statements, attributed in the review): docs FAQ and local-GGUF page "RecurseChat is powered by llama.cpp under the hood" and the app "start[s] a local AI server automatically"; FAQ: "If you use local AI models, the chats never leave your local machine";
// home page: local models need no internet connection; Claude and ChatGPT chats, Hugging Face downloads and OpenAI-compatible endpoints need the network; privacy policy: "we do not collect, store, monitor, or share any data related to your usage".
// Ollama: models are imported from a running Ollama server (docs). Chat with PDF: local embedding model and vector database per the App Store text. Not claimed: speed, quality, hardware needs beyond the docs.
// Prices (maker pages, USD): $19.99 one-time (pricing page shows $29.99 struck through; Mac App Store $19.99); local App Store prices 2026-12-24: DE/FR/ES 22,99 EUR, JP 3,000 JPY, BR R$ 129,90, KR 33,000 KRW. Trial: sign-up page at recurse.chat/trial, length not stated.
// Not open source: the site links no source code and states no licence beyond Apple's standard EULA link. Mac only (docs: no immediate plan for other operating systems; App Store: Mac).
// HQ: the Mac App Store EU trader notice (apps.apple.com/de) names RecurseChat LLC, 2108 N St # N, Sacramento, California 95816-5712, United States -> US. The maker's own privacy policy and pricing page name no company or country.
// Last upstream update: 1.5.22 on 2026-05-14 (iTunes lookup currentVersionReleaseDate; docs changelog lists 1.5.22 as the newest entry) -> 224 days before 2026-12-24 -> DEAD (>180 days), warning ON.
// Roundup step 4b: not applicable (Mac only; no iPhone or Android build).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'recursechat',
  name: 'RecurseChat',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // models run through llama.cpp on the Mac per the maker; Claude, ChatGPT (own API keys), Hugging Face downloads and OpenAI-compatible endpoints use the network
  platforms: ['mac'], // Apple silicon Mac (macOS 13.3 or later per the App Store, 13.5 per the docs); no iPhone, Windows or Linux
  worksWith: ['Ollama', 'llama.cpp', 'Hugging Face', 'OpenAI', 'Anthropic', 'MCP'],
  engine: 'both', // ships its own llama.cpp-based engine and also imports Ollama models and calls OpenAI-compatible endpoints
  license: 'Proprietary (closed source)', // the site links no source code and states no licence beyond Apple's standard EULA
  price: 'paid', // $19.99 one-time (recurse.chat/pricing, Mac App Store, 2026-12-24); no subscription per the maker
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // docs: Apple silicon required, 16 GB RAM or more recommended, 8 GB uses CPU inference for the default models; no hard minimum stated
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'recurse.chat',
  storeLinks: {
    web: 'https://recurse.chat',
    appStore: 'https://apps.apple.com/us/app/recursechat/id6476835702',
  },
  installEffort: 'installer',
  installEvidence: 'recurse.chat/pricing and the Mac App Store listing checked 2026-12-24: standard Mac App Store install (99.5 MB, $19.99, Apple silicon, macOS 13.3 or later); the app offers to download a model on first chat per the FAQ; no terminal step',
  hqCountry: 'US',
  hqCountrySource: 'https://apps.apple.com/de/app/recursechat/id6476835702', // EU trader notice on the Mac App Store listing: RecurseChat LLC, 2108 N St # N, Sacramento, California, United States
  tagline: {
    en: 'Mac chat app that runs GGUF models through llama.cpp per the maker and can also use Ollama, OpenAI-compatible endpoints and your own OpenAI and Anthropic keys; $19.99 one-time on the App Store',
    de: 'Chat-App für den Mac, die laut Hersteller GGUF-Modelle über llama.cpp ausführt und auch Ollama, OpenAI-kompatible Endpunkte sowie eigene OpenAI- und Anthropic-Schlüssel nutzen kann; 22,99 € einmalig im deutschen App Store',
    fr: 'Application de chat pour Mac qui exécute, selon l’éditeur, des modèles GGUF via llama.cpp et peut aussi utiliser Ollama, des points d’accès compatibles OpenAI et vos propres clés OpenAI et Anthropic ; 22,99 € en achat unique sur l’App Store français',
    ja: 'Mac向けチャットアプリ。開発元によるとllama.cpp経由でGGUFモデルを実行し、Ollama、OpenAI互換エンドポイント、自分のOpenAI・Anthropicキーも利用できます。日本のApp Storeでは買い切り3,000円',
    zh: '适用于 Mac 的聊天应用，据开发者介绍通过 llama.cpp 运行 GGUF 模型，也可使用 Ollama、OpenAI 兼容端点以及你自己的 OpenAI 和 Anthropic 密钥；App Store 一次性购买价 $19.99',
    es: 'App de chat para Mac que, según el desarrollador, ejecuta modelos GGUF con llama.cpp y también puede usar Ollama, endpoints compatibles con OpenAI y tus propias claves de OpenAI y Anthropic; 22,99 € de pago único en la App Store española',
    pt: 'App de chat para Mac que, segundo o desenvolvedor, executa modelos GGUF com llama.cpp e também pode usar Ollama, endpoints compatíveis com OpenAI e suas próprias chaves da OpenAI e da Anthropic; compra única de R$ 129,90 na App Store brasileira',
    ar: 'تطبيق دردشة لأجهزة Mac يشغّل نماذج GGUF عبر llama.cpp بحسب المطوّر، ويمكنه أيضًا استخدام Ollama ونقاط نهاية متوافقة مع OpenAI ومفاتيح OpenAI وAnthropic الخاصة بك؛ شراء لمرة واحدة بسعر 19.99 دولارًا في App Store',
    ko: 'Mac용 채팅 앱입니다. 개발사에 따르면 llama.cpp로 GGUF 모델을 실행하며 Ollama, OpenAI 호환 엔드포인트, 본인의 OpenAI·Anthropic 키도 사용할 수 있습니다. 한국 App Store 일회성 구매 ₩33,000',
  },
  // Comparison attributes (desktop chat segment): from the maker's docs, read 2026-12-24; voice not stated in the pages read -> left unset (never false).
  compare: { builtInEngine: true, ollama: true, customEndpoint: true, mcp: true, fileChat: true },
  reviewSlug: 'recursechat-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.5.22',
    versionSourceUrl: 'https://apps.apple.com/us/app/recursechat/id6476835702',
  },
  verdict: 'Best for Mac users on Apple silicon who want one chat app for GGUF models through llama.cpp, imported Ollama models and their own OpenAI and Anthropic keys, with a one-time price; limited by closed source, no update since 14 May 2026, Mac only, and speed and quality that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-05-14', // Mac App Store version 1.5.22 (iTunes lookup currentVersionReleaseDate 2026-05-14T16:05:55Z); docs changelog lists 1.5.22 first; read 2026-12-24
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/recursechat/id6476835702',
}
