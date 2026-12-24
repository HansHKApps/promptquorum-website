// Local AI App Directory — Kuku (layer: local-first Markdown notes app for macOS; AI chat via Google Gemini (cloud), on-device meeting transcription).
// Added 2026-12-24 from the owner's request (not hands-on tested). Review: kuku-review. No maker outreach; no founder-review badge.
// The name is generic: confirmed 2026-12-24 that https://www.kuku.mom (maker's site) and github.com/kuku-mom/kuku (repo homepage field = https://www.kuku.mom) are the same app.
// Sources read 2026-12-24: kuku.mom (home, /pricing, /privacy last updated 2026-04-14, /terms last updated 2026-04-14, /roadmap), github.com/kuku-mom/kuku (README, LICENSE = MIT, GitHub API,
// Releases 0.6.0 of 2026-10-10 with notes and assets, apps/desktop/src-tauri/resources/meeting_notes/asr/THIRD_PARTY_NOTICES.md, docs/development.md, crates/kuku-ai/src/provider/gemini.rs),
// github.com/kuku-mom/homebrew-kuku (exists).
// Notes:
// - Locality 'hybrid' (maker statements, attributed in the review): notes are plain Markdown files on the Mac; Meeting Notes transcribes on the device (release notes 0.6.0, THIRD_PARTY_NOTICES: Qwen3-ASR-0.6B 8-bit
//   and Streaming Sortformer speaker model, about 1.76 GB downloaded on first use, Apple Silicon + macOS 15 or later); AI chat and edits use Google Gemini, the only supported provider today
//   (pricing page: "OpenAI, Anthropic, and local LLMs are on the roadmap"). Free plan = own Gemini key (requests go to Google under the user's account); Pro = requests routed through kuku.mom.
// - The home page also says "kuku runs locally and never sends your data without permission" and "no cloud"; the pricing page and the repo say AI goes to Gemini. The review reports both, attributed.
// - Price: Free $0 (own Gemini key); public beta = everyone gets Pro features without billing; Pro $10/month after the beta; Team $15/seat/month planned; Enterprise on request (pricing page, 2026-12-24).
// - Licence: MIT file in the repo, README badge matches. The terms of service grant a personal licence for the software "in object code form" and refer to a separate licence file for community builds.
// - Platforms: macOS only (Apple Silicon DMG 0.6.0 in Releases; Homebrew tap named in the README). Windows and Linux are "coming soon" on the site and in the README.
// - HQ: the footer of kuku.mom lists 544 US-9, Fishkill, NY 12524, United States; the terms of service choose New York law -> US. Privacy policy names no legal entity.
// Last upstream update: 2026-10-10 (release 0.6.0; last commit on the default branch the same day; the 2026-10-18 "pushed_at" in the GitHub API is on another branch) -> 75 days -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kuku',
  name: 'Kuku',
  categories: ['notes-integrations'],
  interfaces: ['desktop'],
  locality: 'hybrid', // notes and meeting transcription on the Mac per the maker; AI chat and edits go to Google Gemini (own key or kuku.mom Pro); local LLMs are "on the roadmap" per the pricing page
  platforms: ['mac'],
  worksWith: ['Google Gemini', 'Apple Calendar', 'Apple Reminders', 'Homebrew'],
  engine: 'external', // AI via the Gemini API; the on-device transcription runtime is downloaded on first use of Meeting Notes
  license: 'MIT',
  price: 'freemium', // Free $0 with own Gemini key; Pro $10/month after the public beta (kuku.mom/pricing, 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // no RAM figure stated; Meeting Notes needs Apple Silicon and macOS 15 or later (release notes 0.6.0)
  stars: 239, // GitHub API, 2026-12-24
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['docs'],
  url: 'kuku.mom',
  storeLinks: {
    web: 'https://www.kuku.mom',
    github: 'https://github.com/kuku-mom/kuku',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'GitHub Releases 0.6.0 (2026-10-10) checked 2026-12-24: Kuku_0.6.0_aarch64.dmg (17 MB) and Kuku.app.tar.gz; the README also names `brew install kuku-mom/kuku/kuku`. Windows and Linux builds are listed as coming soon.',
  tagline: {
    en: 'Open-source Markdown notes app for Mac that keeps your notes as plain files; its AI chat uses Google Gemini, while Meeting Notes transcribes on the device',
    de: 'Quelloffene Markdown-Notiz-App für den Mac, die Ihre Notizen als einfache Dateien speichert; der KI-Chat nutzt Google Gemini, die Besprechungsnotizen werden auf dem Gerät transkribiert',
    fr: 'Appli de notes Markdown open source pour Mac qui garde vos notes en fichiers simples ; son chat IA utilise Google Gemini, tandis que les notes de réunion sont transcrites sur l’appareil',
    ja: 'ノートをプレーンなファイルで保存するMac向けのオープンソースMarkdownノートアプリ。AIチャットはGoogle Gemini、会議ノートの文字起こしは端末上で行います',
    zh: '面向 Mac 的开源 Markdown 笔记应用，笔记以纯文件保存；AI 聊天使用 Google Gemini，会议笔记则在设备上转录',
    es: 'App de notas en Markdown de código abierto para Mac que guarda tus notas como archivos simples; su chat con IA usa Google Gemini y las notas de reuniones se transcriben en el dispositivo',
    pt: 'App de notas em Markdown de código aberto para Mac que guarda suas notas como arquivos simples; o chat com IA usa o Google Gemini, e as notas de reunião são transcritas no aparelho',
    ar: 'تطبيق ملاحظات Markdown مفتوح المصدر لنظام Mac يحفظ ملاحظاتك كملفات بسيطة؛ تستخدم محادثة الذكاء الاصطناعي فيه Google Gemini بينما تُفرَّغ ملاحظات الاجتماعات على الجهاز',
    ko: '노트를 일반 파일로 보관하는 Mac용 오픈소스 Markdown 노트 앱입니다. AI 채팅은 Google Gemini를 사용하고 회의 노트는 기기에서 변환합니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.kuku.mom/terms', // footer address in Fishkill, New York; terms: governed by the laws of the State of New York
  compare: { noteApp: 'Kuku (own Markdown vault)', localLlm: false, chatNotes: true }, // pricing page 2026-12-24: Gemini is the only supported provider, local LLMs on the roadmap; chat/edit over the vault is stated. semanticSearch not stated: unset
  reviewSlug: 'kuku-review',
  pqReview: {
    date: '2026-12-24',
    version: '0.6.0',
    versionSourceUrl: 'https://github.com/kuku-mom/kuku/releases/tag/0.6.0',
  },
  verdict: 'Best for Mac users who want Markdown notes kept as plain files with an AI chat that edits them through reviewable diffs, and who accept that, according to the maker, this AI runs on Google Gemini (own API key, or the maker\u2019s paid Pro service) while only Meeting Notes transcribes on the device; limited by macOS only, no local-model option yet (the maker lists it as planned), a privacy policy that does not describe how AI requests are handled, and quality that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-10-10',
  lastUpstreamUpdateSource: 'https://github.com/kuku-mom/kuku/releases/tag/0.6.0',
}
