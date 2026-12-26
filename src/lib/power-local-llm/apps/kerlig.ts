// Local AI App Directory — Kerlig (layer: Mac AI writing and chat app; own API keys for cloud providers plus Apple Foundation Models, Ollama and LM Studio as local model options, so hybrid).
// Added 2026-12-24 from the owner's list (the list entry is only a pointer, not a source). NOT hands-on tested. Review: kerlig-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: kerlig.com (home incl. pricing and FAQ, /download, /releases, /privacy (effective November 2026), /eula, /llms.txt),
// kerlig.com/help (integrations/ollama/running-local-models, agentic-mode/overview, guides/dictation).
// Local/cloud (maker statements, attributed in the review): home page lists "Local models: Apple Foundation Models, Ollama, LM Studio" and says access to them is "always free";
// the Ollama help page says that with Ollama "Everything stays on your Mac"; privacy policy: API keys, chat history and messages are "stored only locally on your device", messages go
// "directly from your device to your chosen LLM provider" with your own key, and "Kerlig does not collect or store chat data on its backend server". Cloud providers named on the home
// page (OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Perplexity, xAI, Mistral, Amazon Bedrock) receive messages when used. Apple Foundation Models need macOS 26 (release notes 2.5.0).
// The help pages say nothing explicit about whole-app offline use; the review does not claim it. Dictation uses native macOS Dictation (help page), so where speech is processed is up to macOS settings.
// Price (kerlig.com home, USD, one-time, read 2026-12-24): Basic $49 (1 Mac), Pro $79 (2 Macs), Team $297 (10 Macs); "No subscription"; tokens of cloud providers are paid to those providers.
// The download page says "7-day Trial included", the home page offers a 14-day money-back guarantee and names no trial: the review quotes both, attributed, and states no trial length as fact.
// Licence: proprietary (closed source); no public repository found; the EULA names the licensor Jarek Ceborski, Polish law and courts.
// HQ: EULA section 9 "governed by and construed in accordance with the laws of Poland" and exclusive jurisdiction of Polish courts -> PL (governing law). Privacy policy names no country.
// Last upstream update: 2026-12-08 (version 2.13.0 on kerlig.com/releases) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kerlig',
  name: 'Kerlig',
  categories: ['hotkey-menubar-assistants', 'writing-email', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the maker: cloud providers with your own API key, or local models (Apple Foundation Models, Ollama, LM Studio) on the Mac
  platforms: ['mac'], // macOS 12 or later, Apple Silicon and Intel (home page); Apple Foundation Models need macOS 26 (release notes)
  worksWith: ['Ollama', 'LM Studio', 'Apple Foundation Models', 'MCP', 'OpenRouter'],
  engine: 'external', // local models run in Ollama, LM Studio or Apple's on-device model; Kerlig has no model engine of its own
  license: 'Proprietary (closed source)', // no public repository found; EULA names the licensor
  price: 'paid', // one-time purchase: Basic $49 (1 Mac), Pro $79 (2 Macs), Team $297 (10 Macs) (kerlig.com, 2026-12-24); no subscription per the maker
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // depends on the local model; the Ollama help page cites Ollama's own RAM guidance
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  mcpSupport: true, // home page and help: MCP servers can be connected
  url: 'kerlig.com',
  storeLinks: {
    web: 'https://www.kerlig.com',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'kerlig.com/download checked 2026-12-24: two DMG links, Apple Silicon (Kerlig-2.13.0-arm64.dmg) and Intel (Kerlig-2.13.0-x64.dmg); a license is bought on the home page. Local models additionally need Ollama or LM Studio (help pages) or, for Apple Foundation Models, macOS 26 (release notes 2.5.0).',
  hqCountry: 'PL',
  hqCountrySource: 'https://www.kerlig.com/eula', // section 9: laws and exclusive jurisdiction of Poland; licensor named as Jarek Ceborski
  tagline: {
    en: 'Mac writing and chat app with your own API keys for cloud models and Apple Foundation Models, Ollama or LM Studio as local options; one-time $49',
    de: 'Schreib- und Chat-App für den Mac mit eigenen API-Schlüsseln für Cloud-Modelle und Apple Foundation Models, Ollama oder LM Studio als lokale Optionen; einmalig 49 $',
    fr: 'Appli d’écriture et de chat pour Mac avec vos propres clés API pour les modèles cloud et Apple Foundation Models, Ollama ou LM Studio en option locale ; paiement unique de 49 $',
    ja: 'Mac用の文章作成・チャットアプリ。クラウドモデルには自分のAPIキーを使い、ローカルではApple Foundation Models、Ollama、LM Studioを選べる。買い切り49ドル',
    zh: '适用于 Mac 的写作与聊天应用，云端模型使用自己的 API 密钥，本地可选 Apple Foundation Models、Ollama 或 LM Studio；一次性 $49',
    es: 'App de escritura y chat para Mac con tus propias claves API para modelos en la nube y Apple Foundation Models, Ollama o LM Studio como opciones locales; pago único de 49 $',
    pt: 'App de escrita e chat para Mac com suas próprias chaves de API para modelos na nuvem e Apple Foundation Models, Ollama ou LM Studio como opções locais; pagamento único de US$ 49',
    ar: 'تطبيق كتابة ودردشة لنظام Mac بمفاتيح API الخاصة بك للنماذج السحابية وبخيارات محلية هي Apple Foundation Models وOllama وLM Studio؛ دفعة واحدة 49 دولارًا',
    ko: 'Mac용 글쓰기·채팅 앱. 클라우드 모델은 본인의 API 키를 쓰고, 로컬 옵션으로 Apple Foundation Models, Ollama, LM Studio를 지원하며 1회 결제 49달러',
  },
  // Comparison attributes (personal-assistants segment): each value read on the maker's pages 2026-12-24; a missing key = not stated, never false.
  // localLlm: home page "Local models" (Apple Foundation Models, Ollama, LM Studio); voice: Dictation guide (native macOS Dictation, input only);
  // memory: Agentic Mode help ("save and read memories about you"); toolUse: Agentic Mode built-in tools and MCP servers.
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, summarize: true, ollama: true, mcp: true },
  reviewSlug: 'kerlig-review',
  pqReview: {
    date: '2026-12-24',
    version: '2.13.0',
    versionSourceUrl: 'https://www.kerlig.com/releases',
  },
  verdict: 'Best for Mac users who want one hotkey writing and chat app that can use their own API keys or models from Apple Foundation Models, Ollama or LM Studio, for a one-time price; limited by closed source, Mac-only, cloud providers for everything that is not a local model, a help page that says nothing about offline use, and speed and quality that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-08', // version 2.13.0 on the maker's release notes, read 2026-12-24
  lastUpstreamUpdateSource: 'https://www.kerlig.com/releases',
}
