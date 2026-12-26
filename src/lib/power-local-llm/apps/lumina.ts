// Local AI App Directory — Lumina (layer: desktop manga / comic translator)
// Added 2026-12-25 (owner batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: lumina.navierr.dev (home, downloads, privacy, docs, FAQ) and github.com/lumina-tl/lumina
// (README, LICENSE MIT, release v0.8.0, commits, v0.8.0 source for provider default and Discord setting).
// Last upstream update: commit 2026-12-24 (release v0.8.0 on 2026-12-22) -> NOT stale (3-month rule).
// HQ: the maintainer organisation's GitHub profile states "Indonesia"; the privacy page names no country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lumina',
  name: 'Lumina',
  categories: ['translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // detection, OCR, inpainting local; translation goes to the configured provider (default setting: Gemini)
  platforms: ['win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM'],
  engine: 'both', // local ONNX models for image steps; translation through an outside or local OpenAI-compatible provider
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // GPU optional; only the optional local Generative Fill states 4 GB VRAM / 8 GB RAM
  stars: 34,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'lumina.navierr.dev',
  storeLinks: {
    web: 'https://lumina.navierr.dev',
    github: 'https://github.com/lumina-tl/lumina',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.8.0 assets Lumina-Setup-DML-0.8.0.exe, Lumina-Setup-CUDA-0.8.0.exe, Lumina-CPU/CUDA-0.8.0-linux-x86_64.AppImage; lumina.navierr.dev/downloads; checked 2026-12-25',
  tagline: {
    en: 'Free open-source desktop app that translates manga and comics with local detection, OCR and cleanup, and the translation provider you pick',
    de: 'Kostenlose Open-Source-Desktop-App, die Manga und Comics übersetzt: Erkennung, OCR und Säuberung lokal, die Übersetzung über den gewählten Anbieter',
    fr: 'Application de bureau libre et gratuite qui traduit mangas et BD : détection, OCR et nettoyage en local, traduction via le fournisseur choisi',
    ja: '検出・OCR・消去はローカル、翻訳は自分で選ぶプロバイダーで行う、無料のオープンソース漫画翻訳デスクトップアプリ',
    zh: '免费开源的漫画翻译桌面应用：检测、OCR 和去字在本地完成，翻译交给你选的服务',
    es: 'App de escritorio gratuita y de código abierto que traduce manga y cómics: detección, OCR y limpieza en local, traducción con el proveedor que elijas',
    pt: 'App de desktop gratuito e de código aberto que traduz mangás e quadrinhos: detecção, OCR e limpeza locais, tradução pelo provedor que você escolher',
    ar: 'تطبيق مكتبي مجاني مفتوح المصدر لترجمة المانغا والقصص المصورة: الكشف وOCR والتنظيف محليًا، والترجمة عبر المزوّد الذي تختاره',
    ko: '감지·OCR·지우기는 로컬에서, 번역은 선택한 제공업체로 처리하는 무료 오픈소스 만화 번역 데스크톱 앱',
  },
  reviewSlug: 'lumina-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.0',
    versionSourceUrl: 'https://github.com/lumina-tl/lumina/releases',
  },
  verdict: 'Best for people who translate comic pages on Windows or Linux and want editable results; limited by a translation step that needs a provider you set up (Gemini is the default setting), no macOS build, separate model downloads with their own licences, a young project with one main contributor, and no hands-on testing by PromptQuorum.',
  compare: { ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/lumina-tl/lumina/commits/master',
}
