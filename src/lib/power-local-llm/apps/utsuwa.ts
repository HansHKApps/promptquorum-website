// Local AI App Directory — Utsuwa by Juice Boxx Games LLC (layer: open-source AI companion with 3D VRM avatar, web + desktop beta, roleplay & voice)
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: utsuwa-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: utsuwa.ai (home, download, privacy policy effective 2026-07-03, terms of use effective 2026-07-03), docs.utsuwa.ai (index),
// github.com/JuiceBoxxGames/utsuwa (README, LICENSE AGPL-3.0, SECURITY.md, GitHub API: not archived, created 2026-01-20, last push 2026-12-21),
// GitHub Releases v0.24.0 (2026-12-18; 47 releases since v0.2.0 on 2026-01-27). The repository homepage field points to utsuwa.ai, so site and repo match.
// A second, older repository (The-Lab-by-Ordinary-Company/utsuwa) appears in search results; it is not the project of the official site and is not covered.
// Notes:
// - Local vs cloud (maker statements, attributed in the review): README "Fully Local Option: Run the whole stack offline: local LLM (Ollama/LM Studio), local TTS, and
//   local Whisper STT, so nothing leaves your device"; the chat, speech and vision providers are the user's choice and can be cloud services (OpenAI, Anthropic, Google, xAI,
//   DeepSeek, ElevenLabs, Groq ...). Privacy policy: desktop requests go directly to the provider; on the web, cloud-provider requests may be relayed through the maker's servers,
//   which says it does not store messages or API keys. Label: hybrid.
// - Licence: AGPL-3.0 (LICENSE file, GitHub API and README badge agree). Price: free and open source per the home page; no paid tier or subscription is mentioned on the pages read.
// - Platforms: web app at app.utsuwa.ai, desktop beta for macOS (universal .dmg), Windows 10/11 x64 (.exe), Linux (.AppImage, .deb, .rpm); self-hosting documented in the README.
//   The README says the desktop builds are beta and unsigned. No iOS or Android app is listed, so ios/android are NOT in platforms (no platform-roundup entry).
// - HQ: the privacy policy and the terms name Juice Boxx Games LLC, a limited liability company formed in Ohio, USA; the terms set Ohio law and Ohio courts -> US.
// - Stars: GitHub API 175 on 2026-12-24 (never typed into text).
// - Category compare: roleplay segment attributes (lorebooks, group chats) are not stated by the maker, so `compare` is omitted (never false).
// Last upstream update: 2026-12-21 (last push on the default branch; latest release v0.24.0 published 2026-12-18) -> NOT stale (3-month rule). Stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'utsuwa',
  name: 'Utsuwa',
  categories: ['roleplay-companions', 'avatars-lipsync'],
  interfaces: ['web', 'desktop'],
  locality: 'hybrid', // README: chat, speech and vision providers are the user's choice, cloud or local (Ollama, LM Studio, local Whisper and TTS); the maker documents a fully offline setup
  platforms: ['web', 'mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI', 'Anthropic', 'Google Gemini', 'xAI', 'DeepSeek', 'OpenRouter', 'Whisper', 'Kokoro', 'ElevenLabs', 'VRM', 'MCP servers'],
  engine: 'external', // chat, speech and transcription providers are configured by the user; no built-in model is claimed (semantic memory embeddings run on-device via Transformers.js)
  license: 'AGPL-3.0',
  price: 'free', // home page: "Free and open source"; no paid tier found on the pages read
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // docs local LLM guide: a 3B model needs 8 GB RAM, 8B models 16 GB (read 2027-01-01)
  stars: 175, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'audio'],
  url: 'utsuwa.ai',
  storeLinks: {
    web: 'https://www.utsuwa.ai',
    github: 'https://github.com/JuiceBoxxGames/utsuwa',
  },
  installEffort: 'hosted',
  installEvidence: 'The README and docs offer a browser version at app.utsuwa.ai ("No installation required"); desktop installers (macOS universal .dmg, Windows x64 .exe, Linux .AppImage/.deb/.rpm) are on GitHub Releases v0.24.0 but the maker labels the desktop app beta and unsigned, so the browser version is counted as the easiest path. Checked 2026-12-24.',
  hqCountry: 'US',
  hqCountrySource: 'https://www.utsuwa.ai/terms', // names Juice Boxx Games LLC, a limited liability company formed in Ohio, USA; governing law and courts: Ohio
  mcpSupport: true, // README: connect MCP servers (HTTP and stdio) and let the companion call their tools during chat
  tagline: {
    en: 'Open-source AI companion with a 3D VRM avatar, voice and memory for browser, Windows, macOS and Linux; you connect cloud or on-device model providers, AGPL-3.0',
    de: 'Quelloffener KI-Begleiter mit 3D-VRM-Avatar, Stimme und Gedächtnis für Browser, Windows, macOS und Linux; Sie binden Cloud- oder On-Device-Modellanbieter an, AGPL-3.0',
    fr: 'Compagnon IA open source avec avatar VRM 3D, voix et mémoire pour navigateur, Windows, macOS et Linux ; vous connectez des fournisseurs de modèles cloud ou sur appareil, AGPL-3.0',
    ja: '3D VRMアバター、音声、記憶を備えたオープンソースのAIコンパニオン。ブラウザ、Windows、macOS、Linux対応で、クラウドまたは端末上のモデルプロバイダーを自分で接続します。AGPL-3.0',
    zh: '开源 AI 伴侣，带 3D VRM 形象、语音和记忆，支持浏览器、Windows、macOS 和 Linux；由你接入云端或设备端的模型服务商，AGPL-3.0 许可',
    es: 'Compañero de IA de código abierto con avatar VRM 3D, voz y memoria para navegador, Windows, macOS y Linux; tú conectas proveedores de modelos en la nube o en el dispositivo, AGPL-3.0',
    pt: 'Companheiro de IA de código aberto com avatar VRM 3D, voz e memória para navegador, Windows, macOS e Linux; você conecta provedores de modelos na nuvem ou no dispositivo, AGPL-3.0',
    ar: 'رفيق ذكاء اصطناعي مفتوح المصدر بصورة رمزية VRM ثلاثية الأبعاد وصوت وذاكرة للمتصفح وWindows وmacOS وLinux؛ تربط بنفسك مزوّدي نماذج سحابيين أو على جهازك، بترخيص AGPL-3.0',
    ko: '3D VRM 아바타, 음성, 기억을 갖춘 오픈소스 AI 컴패니언으로 브라우저, Windows, macOS, Linux를 지원하며, 클라우드 또는 기기 내 모델 제공자를 직접 연결합니다. AGPL-3.0',
  },
  reviewSlug: 'utsuwa-review',
  pqReview: {
    date: '2026-12-24',
    version: '0.24.0',
    versionSourceUrl: 'https://github.com/JuiceBoxxGames/utsuwa/releases/tag/v0.24.0',
  },
  verdict:
    'Best for hobbyists who want an open-source AI companion with a 3D VRM avatar, voice and memory and who are comfortable choosing their own model providers; limited by beta status and unsigned desktop builds per the maker, provider-dependent privacy (cloud or on-device, as the user configures it), an adults-only (18+) audience per the maker\'s terms, and quality and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-21', // GitHub: last push to the default branch 2026-12-21; latest release v0.24.0 published 2026-12-18; read 2026-12-24
  lastUpstreamUpdateSource: 'https://github.com/JuiceBoxxGames/utsuwa/commits/main',
}
