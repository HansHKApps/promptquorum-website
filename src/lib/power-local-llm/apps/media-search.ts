// Local AI App Directory — Media Search (layer: Android app for offline semantic search of photos, videos, audio and documents with an on-device EmbeddingGemma 2 model).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: media-search-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/sohamw03/media-search (README, LICENSE "Copyright 2026 Soham Waghmare", app/src/main/AndroidManifest.xml, app/build.gradle.kts, GitHub API,
// releases v0.1.1 (2026-11-30, media-search-release.apk 56,145,797 bytes) and v0.1.0, commits), huggingface.co/litert-community/embeddinggemma-2-740m-litert-lm (model file the app downloads).
// Notes:
// - Licence: Apache-2.0 (LICENSE and GitHub API). The README says the code was originally extracted and adapted from the Smart Album feature of Google AI Edge Gallery (Apache-2.0, Google LLC).
// - Locality 'local': the README says the embedding model runs on the device (GPU by default, CPU fallback) and that after the one-time model download (about 462 MiB, SHA-256 checked) the app never
//   uses the network. Manifest also declares INTERNET (needed for that download), camera, microphone, notifications and a foreground service; the README asks for All files access.
//   The review attributes every one of these statements to the project; network traffic was not inspected.
// - Distribution: APK on GitHub Releases and an Obtainium link; no website, no Play or F-Droid listing in the README. The README says release builds are signed with the debug keystore by default.
// - No privacy policy, terms, imprint or website exist; the maker is an individual (LICENSE copyright line). No HQ flag: nothing in a policy, imprint or governing law names a country
//   (the GitHub profile location is not a policy source). Left unset for the owner.
// - Not an LLM chat app (embedding search only), so the iPhone/Android chat-app roundups (intake step 4b) do not apply.
// Last upstream update: 2026-11-30 (release v0.1.1; newest code commit the same day; later commits 2026-12-16 and 2026-12-19 touch README/LICENSE only) -> 22 days before today, NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'media-search',
  name: 'Media Search',
  categories: ['photo-libraries', 'local-search'],
  interfaces: ['mobile'],
  locality: 'local',
  platforms: ['android'],
  worksWith: ['EmbeddingGemma', 'Hugging Face', 'Obtainium'], // README: EmbeddingGemma 2 model from Hugging Face; Obtainium install link; PDF, DOCX, XLSX, TXT, Markdown, JSON documents
  engine: 'builtin', // README: ships its own on-device embedding runtime; the model file is downloaded once from Hugging Face
  license: 'Apache-2.0', // LICENSE and GitHub API, read 2026-12-22
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // README: Android 12+ (minSdk 31), arm64-v8a only, about 500 MiB free storage for the model; GPU by default, CPU fallback
  stars: 3, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['docs', 'image', 'audio', 'phone'],
  url: 'github.com/sohamw03/media-search',
  storeLinks: {
    github: 'https://github.com/sohamw03/media-search',
  },
  installEffort: 'installer',
  installOn: ['android'],
  installEvidence: 'GitHub Releases v0.1.1 (2026-11-30) lists media-search-release.apk (56,145,797 bytes), read 2026-12-22; the README links the APK and an Obtainium import. It is a sideloaded APK, not a store install: the user has to allow installs from the source. Android 12 or later, 64-bit ARM only.',
  lastUpstreamUpdate: '2026-11-30',
  lastUpstreamUpdateSource: 'https://github.com/sohamw03/media-search/releases/tag/v0.1.1',
  pqReview: { date: '2026-12-22', version: '0.1.1', versionSourceUrl: 'https://github.com/sohamw03/media-search/releases/tag/v0.1.1' },
  tagline: {
    en: 'Free Apache-2.0 Android app that finds your photos, videos, audio and documents by meaning with an on-device EmbeddingGemma 2 model; according to the project it never uses the network after the one-time model download',
    de: 'Kostenlose Apache-2.0-Android-App, die Ihre Fotos, Videos, Audiodateien und Dokumente mit einem lokalen EmbeddingGemma-2-Modell nach Bedeutung findet; laut Projekt nutzt sie nach dem einmaligen Modell-Download das Netzwerk nie',
    fr: 'Appli Android gratuite sous licence Apache-2.0 qui retrouve vos photos, vidéos, fichiers audio et documents par le sens avec un modèle EmbeddingGemma 2 sur l\'appareil ; selon le projet, elle n\'utilise jamais le réseau après le téléchargement unique du modèle',
    ja: '端末内のEmbeddingGemma 2モデルで写真、動画、音声、文書を意味で探す無料のApache-2.0のAndroidアプリ。プロジェクトによると、1回限りのモデルダウンロード後はネットワークを使いません',
    zh: '免费的 Apache-2.0 Android 应用，用设备上的 EmbeddingGemma 2 模型按含义查找照片、视频、音频和文档；据项目介绍，一次性下载模型后不再使用网络',
    es: 'App de Android gratuita con licencia Apache-2.0 que encuentra tus fotos, vídeos, audios y documentos por significado con un modelo EmbeddingGemma 2 en el dispositivo; según el proyecto, nunca usa la red después de la descarga única del modelo',
    pt: 'App Android gratuito com licença Apache-2.0 que encontra suas fotos, vídeos, áudios e documentos pelo significado com um modelo EmbeddingGemma 2 no dispositivo; segundo o projeto, nunca usa a rede depois do download único do modelo',
    ar: 'تطبيق Android مجاني برخصة Apache-2.0 يجد صورك ومقاطع الفيديو والملفات الصوتية والمستندات بالمعنى بنموذج EmbeddingGemma 2 على الجهاز؛ بحسب المشروع لا يستخدم الشبكة بعد التنزيل لمرة واحدة للنموذج',
    ko: '기기 내 EmbeddingGemma 2 모델로 사진, 영상, 오디오, 문서를 의미로 찾는 무료 Apache-2.0 Android 앱으로, 프로젝트에 따르면 1회성 모델 다운로드 이후에는 네트워크를 사용하지 않습니다',
  },
  // Comparison attributes from the project's README on 2026-12-22: searches the user's own files (photos, videos, audio, documents); other segment attributes
  // (localLlm, webSearch, citations, ocr, multiImage, apiServer) not stated = left out, never false.
  compare: { privateDocs: true },
  reviewSlug: 'media-search-review',
  lastVerifiedDate: '2026-12-22',
}
