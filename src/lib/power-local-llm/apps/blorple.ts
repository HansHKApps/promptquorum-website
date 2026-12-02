// Local AI App Directory — Blorple, formerly PocketLLM Lite until 2026-12-02 (layer: mobile / Android, plus a browser edition)
// Added 2026-10-24. Re-verified 2026-12-01 after corrections from the maintainer (Prashant C), against GitHub release v1.0.61 (published
// 2026-11-30T23:57Z; arm64-v8a / armeabi-v7a / x86_64 APKs + SHA256SUMS.txt), AUTHORS.md, SECURITY.md, README.md, docs/KNOWN_LIMITATIONS.md,
// docs/DEVICE_COMPATIBILITY.md and www.blorple.app.
//  * GGUF runs on the phone via llama.cpp (llamadart): arm64-v8a and x86_64; armeabi-v7a is servers/OCR/documents only. Legacy Cactus still loads.
//  * Production-signed since v1.0.60 (fingerprint in SECURITY.md); README/KNOWN_LIMITATIONS still carry the old debug-signed wording.
//  * Only a Pixel 10 benchmarked (maintainer's own, 2026-11-26); v1.0.61 emulator-tested only. Not on Google Play.
//  * HQ: IN — no address is stated; /terms section 16 names the laws and courts of India (owner HQ-flag rule 2026-11-15).
// Renamed 2026-12-02 (maintainer email + blorple.app/blog/pocketllm-lite-is-now-blorple): same app/code/developer/package/signing key; repo now blorpleapp/blorple, site www.blorple.app; in-app name still PocketLLM Lite in v1.0.63. Old slugs 301 in next.config.ts.
// founderReviewedDate: set on owner instruction 2026-12-01 after the maintainer's correction email. The email held no quote for publication,
// so there is no `founder` record. Not tested hands-on.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'blorple',
  name: 'Blorple (formerly PocketLLM Lite)',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'], // the repo also ships a Next.js web edition (data in IndexedDB, needs your own Ollama/OpenAI-compatible endpoint); mobile is the primary product
  locality: 'hybrid', // on-device GGUF via llama.cpp OR your own Ollama / OpenAI-compatible endpoint; optional web search and model downloads
  platforms: ['android'], // README: "A local-first AI chat app for Android"; web edition in the browser
  worksWith: ['Ollama', 'llama.cpp', 'Hugging Face', 'Tavily'],
  engine: 'both', // runs GGUF models on the phone AND connects to external Ollama / OpenAI-compatible servers
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // README: memory is the limit; a 0.6B-1.7B Q4 model is roughly 0.4-1.2 GB; no fixed requirement
  stars: 35, // GitHub API 2026-12-02
  addedDate: '2026-10-24',
  status: 'listed',
  uses: ['chat', 'phone'],
  url: 'www.blorple.app',
  storeLinks: {
    web: 'https://www.blorple.app',
    github: 'https://github.com/blorpleapp/blorple',
  },
  installEffort: 'installer',
  installOn: ['android'],
  installEvidence: 'GitHub Releases v1.0.61 (published 2026-11-30) ships arm64-v8a / armeabi-v7a / x86_64 APKs plus SHA256SUMS.txt (Android 7.0+). Sideloaded; production-signed since v1.0.60 per SECURITY.md; no Google Play listing. Checked 2026-12-01',
  tagline: {
    en: 'MIT-licensed Android chat app that runs GGUF models on the phone or uses your own Ollama or OpenAI-compatible server',
    de: 'Android-Chat-App unter MIT-Lizenz, die GGUF-Modelle auf dem Telefon ausführt oder Ihren eigenen Ollama- oder OpenAI-kompatiblen Server nutzt',
    fr: 'Appli de chat Android sous licence MIT qui exécute des modèles GGUF sur le téléphone ou utilise votre propre serveur Ollama ou compatible OpenAI',
    ja: 'MITライセンスのAndroid用チャットアプリ。GGUFモデルを端末上で実行するほか、自分のOllamaまたはOpenAI互換サーバーも利用可能',
    zh: '采用 MIT 许可的 Android 聊天应用：可在手机上运行 GGUF 模型，也可使用自己的 Ollama 或兼容 OpenAI 的服务器',
    es: 'App de chat para Android con licencia MIT que ejecuta modelos GGUF en el teléfono o usa tu propio servidor Ollama o compatible con OpenAI',
    pt: 'App de chat para Android com licença MIT que executa modelos GGUF no celular ou usa o seu próprio servidor Ollama ou compatível com OpenAI',
    ar: 'تطبيق دردشة لـ Android بترخيص MIT يشغّل نماذج GGUF على الهاتف، أو يستخدم خادم Ollama أو خادمًا متوافقًا مع OpenAI تملكه',
    ko: 'MIT 라이선스의 Android 채팅 앱. GGUF 모델을 휴대폰에서 실행하거나 직접 운영하는 Ollama 또는 OpenAI 호환 서버를 사용합니다',
  },
  // Comparison attributes (mobile-chat segment), from the README feature table (checked 2026-10-24): offline (on-device inference, nothing
  // leaves the phone), importModels (local folder import), modelDownloads (in-app catalog), voice (Whisper transcription + text-to-speech).
  // visionInput is only available when the selected model confirms it — left unset, never false.
  hqCountry: 'IN',
  hqCountrySource: 'https://www.blorple.app/terms',
  compare: { offline: true, importModels: true, modelDownloads: true, voice: true },
  reviewSlug: 'blorple-review',
  pqReview: {
    date: '2026-12-01',
    version: '1.0.61',
    versionSourceUrl: 'https://github.com/blorpleapp/blorple/releases/tag/v1.0.61',
  },
  verdict: 'Worth a look for Android users who can sideload an APK and want an MIT-licensed, local-first chat and document app with GGUF models on the phone or their own server; held back by distribution outside Google Play, speed figures from a single phone measured by the maintainer and a current release tested only on an emulator.',
  lastVerifiedDate: '2026-12-02',
  founderReviewedDate: '2026-12-01',
  lastUpstreamUpdate: '2026-12-02', // last push to main 2026-12-02T02:34Z; release v1.0.63 published 2026-12-02T01:49Z
  lastUpstreamUpdateSource: 'https://github.com/blorpleapp/blorple/releases/tag/v1.0.63',
}
