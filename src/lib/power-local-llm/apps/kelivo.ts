// Local AI App Directory — Kelivo (layer: free, open-source AGPL-3.0 Flutter LLM chat client for iPhone, Android, macOS, Windows and Linux; bring-your-own API keys or OpenAI-compatible endpoints, MCP, skills, workspaces, memory)
// Added 2026-12-22 at the owner's request (ordered app list). No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-22: github.com/Chevey339/kelivo (API metadata, README, LICENSE, pubspec.yaml, android/app/build.gradle.kts, latest release v1.3.10 with asset list, commits),
// github.com/Chevey339/kelivo-docx (docs/privacy-policy.md, the source of kelivo.psycheas.top/privacy-policy; dated 2025-09-02), the App Store listing id6752122930 (page + iTunes lookup, US storefront),
// kelivo.psycheas.top (home, /downloads and /guide are script-rendered; the content was read from the repositories instead).
// Notes:
// - Stars: GitHub API 5142 on 2026-12-22. License: AGPL-3.0 (GitHub API; LICENSE file is the GNU AGPL v3 text).
// - Version: 1.3.10 (build 95), GitHub release v1.3.10 published 2026-12-14; the App Store lists 1.3.10 with current-version date 2026-12-21. Last commit on main 2026-12-20T04:51Z (repository pushed_at 2026-12-20T05:57Z).
// - Price: free (App Store US: Free; GitHub APK/desktop builds free; README and privacy policy name no paid tier). Model providers bill separately. The README lists API-relay sponsors with promo links; PromptQuorum does not recommend them.
// - Install: iPhone/iPad via App Store (iOS 15.0+) or TestFlight, unsigned IPA on GitHub; Android only as APK from GitHub Releases (arm64-v8a, armeabi-v7a, x86_64; Android 7.0+), no Google Play listing found
//   (play.google.com/store/apps/details?id=com.psyche.kelivo returned 404 on 2026-12-22); macOS DMG, Windows setup.exe/ZIP, Linux AppImage/DEB/RPM/tar.gz; HarmonyOS in a separate repository (not listed here).
// - engine = 'external': a client for providers and OpenAI-compatible endpoints (including self-hosted models per the README); no built-in model runner. Only speech recognition has offline on-device models (README).
// - locality 'hybrid': you connect your own API keys, subscription sign-ins (ChatGPT/Codex, Grok, Kimi Code) or an OpenAI-compatible endpoint; conversations, settings and attachments are stored locally; optional WebDAV/S3 backup.
//   Privacy policy (2025-09-02 text): no personal data collected by the developer, no analytics or ad SDKs, prompts and chosen files go to the providers you configure. pubspec.yaml lists no analytics/crash SDK. PromptQuorum did not inspect network traffic.
// - HQ country: NOT set. The privacy policy, README and App Store page name no company, address, governing law or country (the App Store seller is listed under an individual's name); no flag per owner rule.
// - Categories: general-chat-clients (desktop-chat and mobile-chat compare segments, since it ships on both interfaces), mcp-servers-skills (MCP client, skills).
// - Compare: customEndpoint, mcp, fileChat, voice (desktop-chat) and visionInput, voice (mobile-chat) are set from the README feature list. ollama is not set (the README names Ollama only as a web-search service, not as a model provider),
//   builtInEngine/offline/importModels/modelDownloads are not documented, so they stay unset (never false).
// - Platform roundups: iOS and Android → added to best-local-llm-apps-iphone-2026 and best-local-llm-apps-android-2026 (9 locales, intake step 4b).
// 2027-01-01: release 1.3.11 (2026-12-28; App Store 1.3.11 dated 2026-12-29), 5264 stars (GitHub API).
// Last upstream update: 2026-12-20 (newer of latest release 2026-12-14 and last push 2026-12-20; GitHub API 2026-12-22) → NOT stale (3-month rule; 2 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kelivo',
  name: 'Kelivo',
  categories: ['general-chat-clients', 'mcp-servers-skills'],
  interfaces: ['mobile', 'desktop'],
  locality: 'hybrid', // own API keys, subscription sign-in or OpenAI-compatible endpoints (incl. self-hosted); chats, settings and files stored on the device per README and privacy policy
  platforms: ['ios', 'android', 'mac', 'win', 'linux'], // README download table (HarmonyOS lives in a separate repository)
  worksWith: ['OpenAI', 'Gemini', 'Claude', 'DeepSeek', 'OpenRouter', 'MCP servers', 'WebDAV', 'S3'], // README
  engine: 'external', // client for providers and OpenAI-compatible endpoints; no built-in model runner documented
  license: 'AGPL-3.0', // GitHub API and LICENSE file
  price: 'free', // App Store US: Free; GitHub builds free; providers billed separately
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // models run at the provider or your own endpoint; no minimum stated
  stars: 5264,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['chat', 'agent', 'phone'],
  url: 'kelivo.psycheas.top',
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/kelivo/id6752122930',
    github: 'https://github.com/Chevey339/kelivo',
    web: 'https://kelivo.psycheas.top',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-22 the App Store listing (id6752122930, v1.3.10, iOS 15.0+, Free) was live, and GitHub release v1.3.10 listed Kelivo_android_1.3.10+95_arm64-v8a.apk, _armeabi-v7a.apk and _x86_64.apk, Kelivo_ios_1.3.10+95.ipa, Kelivo_macos_1.3.10+95.dmg, Kelivo_windows_1.3.10+95_setup.exe and .zip, and Linux AppImage, DEB, RPM and tar.gz packages. Android has no Google Play listing (the package page returned 404); the APK comes from GitHub. A model provider key or endpoint is needed to chat.',
  tagline: {
    en: 'Free, open-source (AGPL-3.0) LLM chat client for iPhone, Android, macOS, Windows and Linux. Use your own API keys or OpenAI-compatible endpoints, with MCP servers, skills, memory and workspaces. Chats are stored on the device, according to the project',
    de: 'Kostenloser, quelloffener (AGPL-3.0) LLM-Chat-Client für iPhone, Android, macOS, Windows und Linux. Mit eigenen API-Schlüsseln oder OpenAI-kompatiblen Endpunkten, MCP-Servern, Skills, Gedächtnis und Workspaces. Chats liegen laut Projekt auf dem Gerät',
    fr: 'Client de chat LLM gratuit et open source (AGPL-3.0) pour iPhone, Android, macOS, Windows et Linux. Avec vos propres clés API ou des points d’accès compatibles OpenAI, des serveurs MCP, des skills, une mémoire et des espaces de travail. Selon le projet, les conversations sont stockées sur l’appareil',
    ja: 'iPhone、Android、macOS、Windows、Linux対応の無料オープンソース（AGPL-3.0）LLMチャットクライアント。自分のAPIキーやOpenAI互換エンドポイントを使い、MCPサーバー、スキル、メモリ、ワークスペースに対応します。プロジェクトによれば、チャットは端末内に保存されます',
    zh: '免费开源（AGPL-3.0）的 LLM 聊天客户端，支持 iPhone、Android、macOS、Windows 和 Linux。使用自己的 API 密钥或兼容 OpenAI 的接口，支持 MCP 服务器、技能、记忆和工作区。据项目称，聊天记录保存在设备上',
    es: 'Cliente de chat LLM gratuito y de código abierto (AGPL-3.0) para iPhone, Android, macOS, Windows y Linux. Con tus propias claves de API o endpoints compatibles con OpenAI, servidores MCP, skills, memoria y espacios de trabajo. Según el proyecto, los chats se guardan en el dispositivo',
    pt: 'Cliente de chat LLM gratuito e de código aberto (AGPL-3.0) para iPhone, Android, macOS, Windows e Linux. Com suas próprias chaves de API ou endpoints compatíveis com OpenAI, servidores MCP, skills, memória e espaços de trabalho. Segundo o projeto, os chats ficam armazenados no dispositivo',
    ar: 'عميل دردشة LLM مجاني ومفتوح المصدر (AGPL-3.0) لأجهزة iPhone وAndroid وmacOS وWindows وLinux. يعمل بمفاتيح API الخاصة بك أو بنقاط نهاية متوافقة مع OpenAI، مع خوادم MCP والمهارات والذاكرة ومساحات العمل. وفق المشروع، تُخزَّن المحادثات على الجهاز',
    ko: 'iPhone, Android, macOS, Windows, Linux용 무료 오픈소스(AGPL-3.0) LLM 채팅 클라이언트로, 본인의 API 키나 OpenAI 호환 엔드포인트를 사용하며 MCP 서버, 스킬, 메모리, 워크스페이스를 지원합니다. 프로젝트에 따르면 채팅은 기기에 저장됩니다',
  },
  // Comparison attributes read from the README feature list on 2026-12-22: customEndpoint (any OpenAI-compatible endpoint), mcp (Streamable HTTP, SSE, STDIO),
  // fileChat (PDF, Word, text and code files as input), voice (text-to-speech and speech recognition), visionInput (image input, OCR). Others not stated — left unset, never false.
  compare: { customEndpoint: true, mcp: true, fileChat: true, voice: true, visionInput: true },
  reviewSlug: 'kelivo-review',
  pqReview: {
    date: '2027-01-01',
    version: '1.3.11',
    versionSourceUrl: 'https://github.com/Chevey339/kelivo/releases/tag/v1.3.11',
  },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-28', // release v1.3.11 published 2026-12-28 (GitHub API, read 2027-01-01)
  lastUpstreamUpdateSource: 'https://github.com/Chevey339/kelivo/releases/tag/v1.3.11',
}
