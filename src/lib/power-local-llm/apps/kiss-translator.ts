// Local AI App Directory — KISS Translator (layer: bilingual translation browser extension with optional on-device models)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against kiss-translator.rayjar.com (one-page site), the fishjar/kiss-translator repository
// (GPL-3.0; default branch dev; homepage field = kiss-translator.rayjar.com), README.en.md, PRIVACY.md (2026-12-13), release v2.2.10.
// Price: free. No HQ flag: no page names a country.
// Last upstream update: commit on dev 2026-12-24 (release v2.2.10: 2026-12-19) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kiss-translator',
  name: 'KISS Translator',
  categories: ['translation'],
  interfaces: ['plugin'],
  locality: 'hybrid', // on-device models in the full extension; online translation services receive the text
  platforms: ['mac', 'win', 'linux'], // desktop Chrome/Edge/Firefox extension; userscript routes on mobile have fewer features, so not listed
  worksWith: ['Ollama', 'Chrome', 'Firefox', 'Edge', 'Thunderbird'],
  engine: 'both', // on-device models (WebGPU/WASM) plus Ollama and cloud services
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 13890,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'kiss-translator.rayjar.com',
  storeLinks: {
    web: 'https://kiss-translator.rayjar.com',
    github: 'https://github.com/fishjar/kiss-translator',
  },
  installEffort: 'hosted',
  installEvidence: 'Browser extension: README.en.md links Chrome Web Store, Edge Add-ons and Firefox Add-ons; release v2.2.10 ships full and -lite ZIPs, Thunderbird and userscript packages; checked 2026-12-25 (nothing installed)',
  tagline: {
    en: 'Free bilingual translation extension for pages, subtitles and files, with on-device models, Ollama or online services',
    de: 'Kostenlose Erweiterung für zweisprachige Übersetzung von Seiten, Untertiteln und Dateien, mit Modellen auf dem Gerät, Ollama oder Online-Diensten',
    fr: 'Extension gratuite de traduction bilingue pour pages, sous-titres et fichiers, avec modèles locaux, Ollama ou services en ligne',
    es: 'Extensión gratuita de traducción bilingüe para páginas, subtítulos y archivos, con modelos en el equipo, Ollama o servicios en línea',
    pt: 'Extensão gratuita de tradução bilíngue para páginas, legendas e arquivos, com modelos no aparelho, Ollama ou serviços online',
    ja: 'ページ、字幕、ファイルを対訳表示する無料拡張機能。端末内モデル、Ollama、オンラインサービスに対応',
    zh: '免费双语翻译扩展，支持网页、字幕和文件，可用端侧模型、Ollama 或在线服务',
    ar: 'إضافة ترجمة ثنائية مجانية للصفحات والترجمات المرئية والملفات، بنماذج على الجهاز أو Ollama أو خدمات عبر الإنترنت',
    ko: '웹페이지·자막·파일을 위한 무료 이중 언어 번역 확장, 기기 내 모델·Ollama·온라인 서비스 지원',
  },
  reviewSlug: 'kiss-translator-review',
  pqReview: { date: '2026-12-25', version: '2.2.10', versionSourceUrl: 'https://github.com/fishjar/kiss-translator/releases/tag/v2.2.10' },
  // Translation segment from README.en.md, read 2026-12-25 (missing key = not stated, never false).
  compare: { localEngine: true, webPages: true, documents: true, subtitles: true, ollama: true },
  verdict: 'Best for readers who want bilingual pages and subtitles with their own choice of service; install the full extension for local AI.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/fishjar/kiss-translator/commits/dev',
}
