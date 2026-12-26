// Local AI App Directory — Lexicon (layer: desktop writing app with offline proofreading and local rewrites)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: lexicon-writer.pages.dev (home, privacy and terms dated 2026-09-08, benchmark), GitHub AashishH15/Lexicon
// (homepage field = the site; MIT; README, THIRD_PARTY_NOTICES, languages.js, releases, commits, open issues).
// Stable v0.10.3 (2026-08-08); beta v0.11.0-beta.8 (2026-12-13); newest commit on master 2026-12-25 -> NOT stale.
// HQ US: the terms of service name the law and courts of Ohio, United States.
// Name check: an earlier 'lexicon' hit in the repo is only the word in another review; no other tile for this app.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lexicon',
  name: 'Lexicon',
  categories: ['writing-email'],
  interfaces: ['desktop'],
  locality: 'local', // proofreading (bundled LanguageTool) and downloaded GGUF models run on the machine; a remote server is optional and user-configured
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['LanguageTool', 'Ollama', 'LM Studio'],
  engine: 'both', // bundled llama.cpp (not on Windows x86/ARM64 builds) or the user's Ollama / LM Studio server
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // site: CPU works; model tiers about 1.15 / 3.0 / 16.5 GB
  stars: 247, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'lexicon-writer.pages.dev',
  storeLinks: {
    github: 'https://github.com/AashishH15/Lexicon',
    web: 'https://lexicon-writer.pages.dev',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.10.3 (2026-08-08, latest stable): Lexicon_0.10.3_aarch64.dmg, _x64.dmg, _x64/_arm64/_x86-setup.exe, _amd64.deb; checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free, open-source writing app that proofreads on your computer and rewrites with a local model or your Ollama or LM Studio server',
    de: 'Freie Schreib-App, die auf Ihrem Rechner Korrektur liest und mit lokalem Modell oder eigenem Ollama- bzw. LM-Studio-Server umformuliert',
    fr: 'Éditeur libre qui corrige sur votre ordinateur et reformule avec un modèle local ou votre serveur Ollama ou LM Studio',
    es: 'Editor gratuito y abierto que corrige en tu equipo y reescribe con un modelo local o tu servidor Ollama o LM Studio',
    pt: 'Editor gratuito e aberto que revisa no seu computador e reescreve com modelo local ou seu servidor Ollama ou LM Studio',
    ja: '手元のパソコンで校正し、ローカルモデルや自前のOllama・LM Studioで書き換える無料のオープンソース執筆アプリ',
    zh: '免费开源写作应用：本机校对，用本地模型或你的 Ollama、LM Studio 服务器改写',
    ar: 'تطبيق كتابة مجاني مفتوح المصدر يدقّق على حاسوبك ويعيد الصياغة بنموذج محلي أو خادم Ollama أو LM Studio',
    ko: '컴퓨터에서 교정하고 로컬 모델이나 Ollama·LM Studio 서버로 다시 쓰는 무료 오픈소스 글쓰기 앱',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://lexicon-writer.pages.dev/terms',
  reviewSlug: 'lexicon-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.10.3',
    versionSourceUrl: 'https://github.com/AashishH15/Lexicon/releases/latest',
  },
  // No compare block: writing-email has only a hand-listed comparison segment in compare-schema.ts.
  verdict: 'Best for writers who want a free editor with on-device proofreading and optional local rewrites; installers are unsigned, the browser extension needs the 0.11.0 beta and recent bug reports are open.',
  compare: { summarize: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest commit on master (LanguageTool heap fix); latest stable release v0.10.3 is from 2026-08-08
  lastUpstreamUpdateSource: 'https://github.com/AashishH15/Lexicon/commits/master',
}
