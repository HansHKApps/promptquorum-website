// Translate It — Apache-2.0 translation browser extension.
// Sources read 2026-12-25: translate-it.app/en (home, downloads, quick start, privacy 2026-09-30),
// github.com/Translate-It-App/Translate-It (LICENSE, README, API_GUIDE, config.js; v1.33.0 2026-12-20; last commit 2026-12-23).
// HQ: no country on any primary page -> no flag. No hands-on testing.
// Default provider in config.js is Microsoft Edge Translator (online).
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'translate-it',
  name: 'Translate It',
  categories: ['translation'],
  interfaces: ['plugin'],
  locality: 'hybrid', // local: custom Ollama endpoint, Chrome built-in Translator; default provider is online
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs', 'Chrome', 'Firefox'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 314, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'translate-it.app',
  storeLinks: { web: 'https://translate-it.app/en/', github: 'https://github.com/Translate-It-App/Translate-It' },
  installEffort: 'hosted',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Browser extension from the Chrome Web Store or Firefox Add-ons, linked on translate-it.app/en/downloads/; checked 2026-12-25',
  tagline: {
    en: 'Free open-source browser extension that translates pages, PDFs, subtitles and images; the default provider is online, Ollama can be set up',
    de: 'Kostenlose Open-Source-Erweiterung zum Übersetzen von Seiten, PDFs, Untertiteln und Bildern; Standard ist online, Ollama lässt sich einrichten',
    fr: 'Extension open source gratuite qui traduit pages, PDF, sous-titres et images ; service en ligne par défaut, Ollama configurable',
    es: 'Extensión gratuita de código abierto que traduce páginas, PDF, subtítulos e imágenes; en línea por defecto, se puede usar Ollama',
    pt: 'Extensão gratuita de código aberto que traduz páginas, PDFs, legendas e imagens; on-line por padrão, com opção de usar o Ollama',
    ja: 'ページ、PDF、字幕、画像を翻訳する無料のオープンソース拡張機能。初期設定はオンラインで、Ollamaも設定可能',
    zh: '翻译网页、PDF、字幕和图片的免费开源浏览器扩展；默认在线服务，可配置Ollama',
    ar: 'إضافة متصفح مجانية مفتوحة المصدر تترجم الصفحات وPDF والترجمات والصور؛ الافتراضي عبر الإنترنت ويمكن ضبط Ollama',
    ko: '페이지·PDF·자막·이미지를 번역하는 무료 오픈소스 확장 프로그램. 기본은 온라인, Ollama 설정 가능',
  },
  compare: { localEngine: true, webPages: true, documents: true, subtitles: true, ollama: true },
  reviewSlug: 'translate-it-review',
  pqReview: { date: '2026-12-25', version: '1.33.0', versionSourceUrl: 'https://translate-it.app/en/downloads/' },
  verdict: 'Best for browser users who want one extension for pages, PDFs, subtitles and images and will pick a provider; the default translator is online, local use needs Ollama or the Chrome built-in translator, and PromptQuorum did not test quality or network traffic.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23', // newer of release v1.33.0 (2026-12-20) and last commit (2026-12-23)
  lastUpstreamUpdateSource: 'https://github.com/Translate-It-App/Translate-It/commits/main',
}
