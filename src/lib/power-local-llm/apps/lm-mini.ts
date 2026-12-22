// Local AI App Directory — LM Mini (layer: mobile / iPhone, iPad, Android, Mac)
// Added 2026-10-24 on request (siliconshelf.app/apps/lm-mini). Re-read on 2026-12-22 against: the App Store listing
// (apps.apple.com/us/app/lm-mini/id6751125309; version history, reviews) and the iTunes lookup API for the US/DE/FR/ES/JP/BR/KR
// storefronts (developer "Sultan Haider", © 2026 Neuro9; v1.11.1, current version released 2026-12-20, first release 2025-09-20,
// free with in-app purchases, iOS/iPadOS 16.0+, macOS 14.0+, visionOS 1.0+, watchOS 10.0+, English only), the Google Play listing
// (net.neuro9.lmmini, Android 7.0+, updated 2026-12-18), lmmini.com (download, open-source, privacy policy dated 2026-10-06, terms,
// docs), the GitHub repository slim-elephant/lm-mini (MIT, README "exported snapshot" with Pro stubs; last push 2026-12-19) and the
// older privacy policy neuro9.net/LMMini/privacy.html linked from the App Store (last updated 2025-08-16).
// LOCALITY = hybrid: on-device models that run offline, a connection to the user's own computer (LM Studio, Ollama, Jan AI, oMLX
// over Wi-Fi or USB), remote access through the relay (Pro, per lmmini.com), plus optional cloud APIs with the user's own key (Pro)
// and optional encrypted cloud backups. Not tested hands-on.
// LICENCE = open core: the maker publishes the free core under MIT on GitHub; Pro features, the LM Mini name/logo and hosted
// services in the official store builds are proprietary (lmmini.com open-source page and terms). The store builds' privacy policy
// (lmmini.com, 2026-10-06) names Firebase Analytics while the App Store label says "Data Not Collected": shown neutrally in the review.
// The company's HQ country is named on none of the policies or terms, so hqCountry stays unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lm-mini',
  name: 'LM Mini',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'hybrid', // on-device models + your own LM Studio/Ollama/Jan/oMLX server + LM Mini Connect remote access + optional cloud APIs, per the App Store description
  platforms: ['ios', 'ipados', 'mac', 'android'], // iPhone and iPad (iOS 16+), Android 7.0+ (Google Play, per lmmini.com), Mac via the App Store listing (macOS 14+) and LM Mini Home; Apple Watch (watchOS 10+) too; Windows/Linux only through the Connect relay companion
  worksWith: ['LM Studio', 'Ollama', 'Jan', 'oMLX', 'ComfyUI', 'Automatic1111', 'SearXNG', 'OpenAI', 'OpenRouter', 'Mistral', 'DeepSeek', 'Google Gemini'],
  engine: 'both', // downloads and runs models on the phone itself AND connects to external servers; the on-device runtime is not named
  license: 'MIT (core); Pro components in store builds closed', // GitHub slim-elephant/lm-mini is MIT, an exported snapshot with Pro stubs (lmmini.com/open-source.html)
  price: 'freemium', // free download; in-app purchases (US storefront: $4.99 monthly, $29.99 yearly, $119.99 lifetime)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // on-device: "enough free storage and memory for the model you pick"; connected: the server's hardware
  stars: 7, // GitHub slim-elephant/lm-mini, read 2026-12-22
  addedDate: '2026-10-24',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'lmmini.com', // official website; it is not linked from the App Store listing
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/lm-mini/id6751125309',
    googlePlay: 'https://play.google.com/store/apps/details?id=net.neuro9.lmmini',
    github: 'https://github.com/slim-elephant/lm-mini',
    web: 'https://lmmini.com/',
  },
  installEffort: 'installer',
  installEvidence: 'App Store listing id6751125309 (free download, iOS/iPadOS 16.0+, macOS 14.0+, v1.11.1 released 2026-12-20) and Google Play net.neuro9.lmmini (Android 7.0+); connected mode needs LM Studio/Ollama/Jan/oMLX on a computer, read 2026-12-22',
  tagline: {
    en: 'Chat app for iPhone, iPad, Android and Mac that runs models on the device, connects to your own LM Studio or Ollama server, or reaches it remotely',
    de: 'Chat-App für iPhone, iPad, Android und Mac, die Modelle auf dem Gerät ausführt, sich mit Ihrem eigenen LM-Studio- oder Ollama-Server verbindet oder ihn aus der Ferne erreicht',
    fr: 'Appli de chat pour iPhone, iPad, Android et Mac qui exécute des modèles sur l’appareil, se connecte à votre propre serveur LM Studio ou Ollama, ou l’atteint à distance',
    ja: 'iPhone・iPad・Android・Mac向けチャットアプリ。端末上でモデルを実行するほか、自分のLM StudioやOllamaサーバーへの接続やリモート接続にも対応',
    zh: '适用于 iPhone、iPad、Android 和 Mac 的聊天应用：可在设备上运行模型，也可连接自己的 LM Studio 或 Ollama 服务器，或远程访问',
    es: 'App de chat para iPhone, iPad, Android y Mac que ejecuta modelos en el dispositivo, se conecta a tu propio servidor LM Studio u Ollama o accede a él de forma remota',
    pt: 'App de chat para iPhone, iPad, Android e Mac que executa modelos no aparelho, conecta ao seu próprio servidor LM Studio ou Ollama ou o acessa remotamente',
    ar: 'تطبيق دردشة لأجهزة iPhone وiPad وAndroid وMac يشغّل النماذج على الجهاز، أو يتصل بخادم LM Studio أو Ollama الخاص بك، أو يصل إليه عن بُعد',
    ko: 'iPhone·iPad·Android·Mac용 채팅 앱. 기기에서 모델을 실행하거나, 직접 운영하는 LM Studio·Ollama 서버에 연결하거나 원격으로 접속',
  },
  // Comparison attributes (mobile-chat segment), read from the App Store description on 2026-10-24 and re-read on 2026-12-22: offline (on-device models "with no
  // internet"), modelDownloads ("Download and run on-device models") and voice (Kokoro voice chat) are stated. importModels and
  // visionInput are not stated — left unset, never false.
  compare: { offline: true, modelDownloads: true, voice: true },
  mcpSupport: true, // "MCP tool calling" is listed in the App Store feature list; not tested
  reviewSlug: 'lm-mini-review',
  pqReview: {
    date: '2026-12-22',
    version: '1.11.1',
    versionSourceUrl: 'https://apps.apple.com/us/app/lm-mini/id6751125309',
  },
  verdict: 'Worth a look for iPhone, iPad and Android users who already run LM Studio, Ollama or Jan at home and want one app for that and for on-device chat, if they accept closed components in the Pro features and store builds, an App Store privacy policy that dates from August 2025 and a Firebase Analytics statement next to a "Data Not Collected" label.',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-20', // App Store version history: 1.11.1 released 2026-12-20 (newer than the GitHub push 2026-12-19 and Google Play update 2026-12-18)
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/lm-mini/id6751125309',
}
