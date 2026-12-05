// Local AI App Directory — Local AI – Offline AI Chat by nuracode (layer: Android on-device chat; llama.cpp .gguf + LiteRT-LM .litertlm).
// Added 2026-12-04 at the owner's request (not hands-on tested). No review yet. No maker outreach; no founder-review badge.
// Sources read 2026-12-04: Google Play listing org.rmammadli.localai (about, data safety, developer address, what's new), nuracode.de (home),
// Local AI privacy policy sites.google.com/view/local-ai-app-privacy-policy (updated 2026-12-02). Android only (nuracode.de: "Get the Android app from Google Play", arm64).
// Locality 'local': replies are generated on the phone; network use is optional/explicit: Hugging Face model browse/download, DuckDuckGo web search, Wikipedia, currency rates (privacy policy).
// Play data safety: "No data shared with third parties", "No data collected"; the policy says no account, no ads, no analytics.
// Price: Play shows no price (free install); in-app purchases not confirmed -> 'free'. Closed source (no repo found).
// HQ: Play developer address RASHAD MAMMADLI, Bergstraße 58, 53859 Niederkassel, Germany (nuracode). Same-name apps by other developers exist (Locally AI, Local AI Chat - Offline by Maxim Svitavsky): not this app.
// Last upstream update: Play "Updated on Dec 3, 2026", v0.47.0 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-ai-nuracode',
  name: 'Local AI – Offline AI Chat (nuracode)',
  categories: ['general-chat-clients'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['android'],
  worksWith: ['Hugging Face'],
  engine: 'builtin',
  license: 'proprietary',
  price: 'free', // Play listing 2026-12-04 shows an install button, no price; in-app purchases not confirmed
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // nuracode.de: larger context sizes need more RAM; the model list shows storage, memory and typical speed; arm64 devices only
  stars: null,
  addedDate: '2026-12-04',
  status: 'listed',
  uses: ['chat'],
  url: 'nuracode.de',
  storeLinks: {
    googlePlay: 'https://play.google.com/store/apps/details?id=org.rmammadli.localai',
    web: 'https://nuracode.de',
  },
  installEffort: 'installer',
  installOn: ['android'],
  installEvidence: 'Google Play listing org.rmammadli.localai read 2026-12-04 (v0.47.0, updated 2026-12-03); nuracode.de: "Get the Android app from Google Play. It runs on arm64 devices."; no iOS build by this developer.',
  tagline: {
    en: 'Android chat app that runs GGUF and LiteRT-LM models fully on the phone after download; no account, with optional web search and Hugging Face model browsing.',
    de: 'Android-Chat-App, die GGUF- und LiteRT-LM-Modelle nach dem Download komplett auf dem Handy ausführt; ohne Konto, mit optionaler Websuche und Hugging-Face-Modellsuche.',
    fr: 'Application de chat Android qui exécute des modèles GGUF et LiteRT-LM entièrement sur le téléphone après téléchargement ; sans compte, avec recherche web et navigation Hugging Face en option.',
    ja: 'ダウンロード後はGGUFおよびLiteRT-LMモデルを端末上だけで実行するAndroid向けチャットアプリ。アカウント不要で、Web検索とHugging Faceのモデル検索は任意です。',
    zh: '下载模型后，GGUF 和 LiteRT-LM 模型完全在手机上运行的 Android 聊天应用；无需账号，可选网页搜索与 Hugging Face 模型浏览。',
    es: 'App de chat para Android que ejecuta modelos GGUF y LiteRT-LM por completo en el teléfono tras la descarga; sin cuenta, con búsqueda web y exploración de Hugging Face opcionales.',
    pt: 'App de chat para Android que executa modelos GGUF e LiteRT-LM totalmente no celular após o download; sem conta, com busca na web e navegação no Hugging Face opcionais.',
    ar: 'تطبيق دردشة لأندرويد يشغّل نماذج GGUF وLiteRT-LM بالكامل على الهاتف بعد التنزيل؛ دون حساب، مع بحث ويب وتصفح نماذج Hugging Face اختياريين.',
    ko: '모델을 내려받은 뒤에는 GGUF·LiteRT-LM 모델을 휴대폰에서만 실행하는 Android 채팅 앱. 계정이 필요 없고 웹 검색과 Hugging Face 모델 탐색은 선택 사항입니다.',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://play.google.com/store/apps/details?id=org.rmammadli.localai', // developer address on the Play listing: Niederkassel, Germany
  lastVerifiedDate: '2026-12-04',
  lastUpstreamUpdate: '2026-12-03',
  lastUpstreamUpdateSource: 'https://play.google.com/store/apps/details?id=org.rmammadli.localai',
}
