// Local AI App Directory — ChatWise (layer: desktop chat client for Mac and Windows; connects to cloud providers with the user's own keys and, per the maker's docs, to an Ollama provider and a custom OpenAI-compatible provider with an LM Studio preset, so hybrid)
// Added 2026-12-24 from the owner's list (the list entry is only a pointer, not a source). NOT hands-on tested. Review: chatwise-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: chatwise.app (home, /privacy, /legal/dpa, /changelog (empty page)), docs.chatwise.app (Getting Started, Ollama, Custom Provider, Migrate to v26, Backup and Export, Proxy),
// GitHub API + README of egoist/chatwise-releases (releases and README only; v0.10.8 published 2026-03-19; last commit 2026-07-01 is a CI workflow bump; README: "For macOS and Windows. Mobile app soon(ish)").
// Local vs cloud (maker statements, attributed in the review): home "All your data is stored locally, and never leaves your device (except for sending chat requests to your LLM provider)"; privacy policy: keys in a local SQLite database,
// anonymous usage statistics sent unless opted out; DPA: desktop app processes data on the device, website services (account, payment, licence) on its servers (hosting in the United States).
// Local models: docs Ollama page ("Ollama allows you to run LLMs on your local machine. Install Ollama first...") and Custom Provider page (presets include LM Studio). ChatWise runs no model itself -> engine external, hybrid.
// Price: the maker's pricing page (chatwise.app/pricing) returned HTTP 500 on 2026-12-24, so no price is typed anywhere; price is set to 'paid' only because the DPA names licence keys, subscription status and payments. A third-party search snippet showed a one-time price, not used.
// Version: the home page offers download 26.4.0 (undated); migration docs say releases from 26.3.0 use YEAR.MONTH.BUILD_ID. The only dated release found is GitHub v0.10.8 (2026-03-19) -> lastUpstreamUpdate 2026-03-19 -> past 180 days -> dead warning ON.
// HQ: DPA names ChatWise "operated by Umida Inc., a Delaware corporation" (https://chatwise.app/legal/dpa) -> US (incorporation named by the maker; no street address or governing-law country given).
// Review category: desktop chat client. Category compare: desktop-chat segment attributes set from the home page and docs only. Roundup step 4b: not applicable (tile lists no ios/android; the README says the mobile app is not out).
// Re-read 2027-01-01: releases.chatwise.app/releases lists 26.9.1 (2026-09-23) with macOS, Windows and Linux files, so the March 2026 date and the dead flag were wrong.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chatwise',
  name: 'ChatWise',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // client for models the user connects: local through the documented Ollama provider or a custom provider (LM Studio preset), cloud through the user's own API keys or subscriptions; chats stored on the device per the maker
  platforms: ['mac', 'win', 'linux'], // maker's release feed lists dmg, setup.exe, AppImage, deb and rpm files for 26.9.1 (read 2027-01-01)
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic API', 'MCP'], // docs Ollama and Custom Provider pages; home page (MCP, GPT-4, Claude, Gemini)
  engine: 'external', // no model of its own; models come from the providers the user adds
  license: 'Closed source', // maker's GitHub repository holds releases and a README only; no source code found
  price: 'paid', // pricing page unreadable on 2026-12-24; DPA names licence keys, subscription status and payments; no amount typed
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no hardware requirement stated on the pages read
  stars: null, // closed source; the releases repository's star count is not typed
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat'],
  url: 'chatwise.app',
  storeLinks: {
    web: 'https://chatwise.app',
    github: 'https://github.com/egoist/chatwise-releases',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://chatwise.app/legal/dpa', // DPA: ChatWise operated by Umida Inc., a Delaware corporation
  tagline: {
    en: 'Desktop chat app for Mac, Windows and Linux for your own API keys; documented Ollama provider and custom provider with an LM Studio preset; chats stored on the device per the maker',
    de: 'Desktop-Chat-App für Mac, Windows und Linux mit eigenen API-Schlüsseln; dokumentierter Ollama-Anbieter und eigener Anbieter mit LM-Studio-Preset; Chats laut Hersteller auf dem Gerät',
    fr: 'Appli de chat de bureau pour Mac, Windows et Linux avec vos clés API ; fournisseur Ollama documenté et fournisseur personnalisé avec préréglage LM Studio ; chats stockés sur l’appareil selon l’éditeur',
    ja: 'Mac・Windows・Linux向けのデスクトップチャットアプリ。自分のAPIキーを使い、OllamaプロバイダーとLM Studioプリセット付きカスタムプロバイダーが文書化。チャットは提供元によると端末に保存',
    zh: '适用于 Mac、Windows 和 Linux 的桌面聊天应用，使用自己的 API 密钥；文档介绍了 Ollama 提供商和带 LM Studio 预设的自定义提供商；据开发者介绍聊天保存在设备上',
    es: 'App de chat de escritorio para Mac, Windows y Linux con tus claves API; proveedor Ollama documentado y proveedor personalizado con preajuste de LM Studio; chats en el dispositivo según el fabricante',
    pt: 'App de chat para desktop, para Mac, Windows e Linux, com suas chaves de API; provedor Ollama documentado e provedor personalizado com predefinição do LM Studio; chats no dispositivo segundo o fabricante',
    ar: 'تطبيق دردشة لسطح المكتب على Mac وWindows وLinux بمفاتيح API الخاصة بك؛ مزوّد Ollama موثّق ومزوّد مخصّص بإعداد LM Studio جاهز؛ الدردشات على الجهاز بحسب الشركة',
    ko: 'Mac, Windows, Linux용 데스크톱 채팅 앱. 내 API 키 사용, Ollama 제공자와 LM Studio 프리셋이 있는 맞춤 제공자 문서화, 채팅은 개발사 설명상 기기에 저장',
  },
  // Attributes from the maker's home page and docs, read 2026-12-24 (a missing key = not stated, never false): ollama (docs Ollama page), customEndpoint (Custom Provider page), mcp ("Connect to anything with MCP"), fileChat ("Chat with audio, PDF, images, text files"), builtInEngine false (no model of its own; docs and home page describe providers only).
  compare: { builtInEngine: false, ollama: true, customEndpoint: true, mcp: true, fileChat: true },
  reviewSlug: 'chatwise-review',
  pqReview: {
    date: '2027-01-01',
    version: '26.9.1',
    versionSourceUrl: 'https://releases.chatwise.app/releases',
  },
  verdict: 'Best for people who want one desktop chat app for their own API keys and who may connect Ollama or LM Studio through the documented providers; limited by no built-in model, a pricing page that returned an error, thin connection steps for local models, no public source code found, a latest release from September 2026, and claims PromptQuorum did not test.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-09-23', // 26.9.1 in the maker's release feed, read 2027-01-01 (the GitHub releases repository stops at v0.10.8; the home page button still shows 26.4.0)
  lastUpstreamUpdateSource: 'https://releases.chatwise.app/releases',
}
