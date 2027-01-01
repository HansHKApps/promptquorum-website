// Snow Shot — free open-source screenshot, recording and local OCR tool for Windows and macOS.
// Sources read 2026-12-25: snowshot.top (home, download, pricing, privacy 2026-11-24, terms, guides),
// github.com/mg-chao/snow-shot (COPYRIGHT GPL-3.0-or-later, release v1.9.6 2026-12-24, last commit 2026-12-25).
// HQ: no country on privacy policy or terms -> no flag. No hands-on testing.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'snow-shot',
  name: 'Snow Shot',
  categories: ['vision-ocr', 'translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local: capture, standard OCR, QR; online: tables, formulas, official translation and AI conversion
  platforms: ['win', 'mac'],
  worksWith: ['OpenAI-compatible APIs', 'DeepL', 'MCP clients'],
  engine: 'both',
  license: 'GPL-3.0-or-later',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 9310, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'snowshot.top',
  storeLinks: { web: 'https://snowshot.top', github: 'https://github.com/mg-chao/snow-shot' },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'Download page snowshot.top/download.html and release v1.9.6 assets: Windows installers and portable zip, macOS 15+ DMG; checked 2026-12-25',
  tagline: {
    en: 'Free open-source screenshot and screen recording tool for Windows and macOS with local OCR; tables, formulas and official translation run online',
    de: 'Kostenloses Open-Source-Tool für Screenshots und Aufnahmen unter Windows und macOS mit lokaler OCR; Tabellen, Formeln und Übersetzung laufen online',
    fr: 'Outil open source gratuit de capture et d’enregistrement pour Windows et macOS avec OCR local ; tableaux, formules et traduction officielle en ligne',
    es: 'Herramienta gratuita de código abierto para capturas y grabación en Windows y macOS con OCR local; tablas, fórmulas y traducción oficial en línea',
    pt: 'Ferramenta gratuita de código aberto para capturas e gravação no Windows e macOS com OCR local; tabelas, fórmulas e tradução oficial online',
    ja: '端末内OCRを備えた、WindowsとmacOS向けの無料オープンソース撮影・録画ツール。表、数式、公式の翻訳はオンラインで処理',
    zh: '带本地OCR的免费开源Windows与macOS截图录屏工具；表格、公式和官方翻译需联网',
    ar: 'أداة مجانية مفتوحة المصدر للقطات والتسجيل على Windows وmacOS مع OCR محلي؛ الجداول والمعادلات والترجمة الرسمية عبر الإنترنت',
    ko: '로컬 OCR을 갖춘 Windows·macOS용 무료 오픈소스 캡처·녹화 도구. 표·수식 인식과 공식 번역은 온라인 처리',
  },
  compare: { ocr: true },
  reviewSlug: 'snow-shot-review',
  pqReview: { date: '2026-12-25', version: '1.9.6', versionSourceUrl: 'https://github.com/mg-chao/snow-shot/releases/tag/v1.9.6_snow-shot' },
  verdict: 'Best for Windows and Mac users who want one free tool for screenshots, recording and offline text extraction; table and formula recognition, official translation and AI conversion send content online, and PromptQuorum did not test accuracy or network traffic.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2027-01-01', // newer of release v1.10.2 (2026-12-31) and last repository change (2027-01-01)
  lastUpstreamUpdateSource: 'https://github.com/mg-chao/snow-shot/commits/main',
}
