// Local AI App Directory — Writeopia (layer: notes / knowledge; privacy-focused text editor and notes workspace with AI, Kotlin Multiplatform; desktop apps, web app, SDK).
// Added 2026-12-24 from the owner's list (not hands-on tested). Review: writeopia-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: writeopia.io (client-rendered; texts read from its published JavaScript bundle: home, plans, FAQ, privacy policy incl. postal address),
// docs.writeopia.io + documentation sources in the repo (AI getting-started, AI commands, sync), github.com/Writeopia/Writeopia (README, LICENSE, PRIVATE_POLICY.md,
// GitHub API, Releases apps-alpha47 + sdk-0.14.0, commits, AiClients.kt / GenAiApi.kt / LocalAiApi.kt), Microsoft Store listing 9NW5WL8NRM4H.
// Notes:
// - Official site: writeopia.io (homepage field of the GitHub repo, README links /download). GitHub repo of the app: Writeopia/Writeopia (the README still links the former leandroBorgesFerreira/Writeopia path). Other repos in the org are the iOS sample and docs.
// - Licence: application AGPL-3.0 (LICENSE file + GitHub API); the SDK is MIT per README.
// - Locality 'hybrid': the maker's docs say AI runs locally through any runner with an Ollama-compatible API (Ollama, llmman), offline, "data remains private and is not sent to external servers".
//   The app source (AiClients.kt) also contains a cloud AI provider for signed-in online workspaces and says phones and web only have the cloud provider. The maker's pages do not describe that cloud AI.
// - Price 'freemium': the maker's plans section lists the individual beta as free and the Microsoft Store listing shows "Free"; the source has an account subscription screen (Google Play / Stripe)
//   whose plans are not published on writeopia.io.
// - HQ: the privacy policy on writeopia.io/privacy lists the postal address Raoul Wallenbergplantsoen 12, Gouda, Netherlands -> NL.
// - Latest tagged app release on GitHub: apps-alpha47 (2025-11-09, "alpha"); the files on writeopia.io/apps-download/latest were last modified 2026-04-14 (HTTP header); Microsoft Store listing
//   version 2026.12.4.318, store update date 2026-06-12. Newest push on main 2026-12-23. -> lastUpstreamUpdate 2026-12-23, NOT stale (3-month rule); the text says that the last tagged desktop release is older.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'writeopia',
  name: 'Writeopia',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'web'],
  worksWith: ['Ollama', 'llmman'],
  engine: 'external',
  license: 'AGPL-3.0', // LICENSE file + GitHub API spdx AGPL-3.0, read 2026-12-24 (the SDK libraries are MIT per the README)
  price: 'freemium', // free download in the open beta per writeopia.io and the Microsoft Store listing; the source has an account subscription (Google Play / Stripe) whose plans are not published (read 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // the editor is a desktop app; local AI needs a runner and a model the user chooses (docs recommend gemma3:4b to start)
  stars: 280, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['docs'],
  url: 'writeopia.io',
  storeLinks: {
    web: 'https://writeopia.io',
    github: 'https://github.com/Writeopia/Writeopia',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'GitHub Releases apps-alpha47 (2025-11-09), checked 2026-12-24: Writeopia.dmg, Writeopia-intel.dmg, Writeopia.msi (Windows) and Writeopia.deb (Linux); writeopia.io/apps-download/latest serves the same file names; Microsoft Store listing 9NW5WL8NRM4H (Free). Builds are labelled alpha.',
  compare: { noteApp: 'Writeopia (own editor)', localLlm: true }, // Ollama-compatible runners per docs.writeopia.io AI getting-started, verified 2026-12-24; no semantic search yet (listed by the maker as planned) and no whole-note chat documented
  hqCountry: 'NL',
  hqCountrySource: 'https://writeopia.io/privacy', // privacy policy lists the address Raoul Wallenbergplantsoen 12, 2801 BB Gouda, Netherlands (read 2026-12-24)
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/Writeopia/Writeopia/commits/main',
  pqReview: { date: '2026-12-24', version: 'alpha47', versionSourceUrl: 'https://github.com/Writeopia/Writeopia/releases/tag/apps-alpha47' },
  tagline: {
    en: 'Open-source (AGPL-3.0) text editor and notes workspace for macOS, Windows and Linux; documents stay on your device, and its AI features can use a local model runner such as Ollama',
    de: 'Quelloffener (AGPL-3.0) Texteditor und Notiz-Arbeitsbereich für macOS, Windows und Linux; Dokumente bleiben auf dem Gerät, die KI-Funktionen können einen lokalen Modell-Runner wie Ollama nutzen',
    fr: 'Éditeur de texte et espace de notes open source (AGPL-3.0) pour macOS, Windows et Linux ; les documents restent sur l’appareil et les fonctions d’IA peuvent utiliser un lanceur de modèles local comme Ollama',
    ja: 'macOS・Windows・Linux 向けのオープンソース（AGPL-3.0）テキストエディタ兼ノート環境。文書は端末内に保存でき、AI 機能は Ollama などのローカルモデルランナーを利用できます',
    zh: '面向 macOS、Windows 和 Linux 的开源（AGPL-3.0）文本编辑器与笔记工作区；文档可保存在本机，AI 功能可使用 Ollama 等本地模型运行器',
    es: 'Editor de texto y espacio de notas de código abierto (AGPL-3.0) para macOS, Windows y Linux; los documentos se quedan en tu dispositivo y sus funciones de IA pueden usar un ejecutor de modelos local como Ollama',
    pt: 'Editor de texto e espaço de notas de código aberto (AGPL-3.0) para macOS, Windows e Linux; os documentos ficam no seu dispositivo e os recursos de IA podem usar um executor de modelos local como o Ollama',
    ar: 'محرّر نصوص ومساحة ملاحظات مفتوحة المصدر (AGPL-3.0) لأنظمة macOS وWindows وLinux؛ تبقى المستندات على جهازك، ويمكن لميزات الذكاء الاصطناعي استخدام مشغّل نماذج محلي مثل Ollama',
    ko: 'macOS·Windows·Linux용 오픈소스(AGPL-3.0) 텍스트 편집기 겸 노트 워크스페이스. 문서는 기기에 보관할 수 있고 AI 기능은 Ollama 같은 로컬 모델 러너를 쓸 수 있습니다',
  },
  reviewSlug: 'writeopia-review',
  lastVerifiedDate: '2026-12-24',
}
