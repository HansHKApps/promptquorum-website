// QTranslate — desktop pop-up translator with service plugins.
// Sources read 2026-12-25: qtranslate-app.web.app, github.com/ahatem/QTranslate (README, wiki/AI-Services.md, NOTICE.md, release v1.5.0 of
// 2026-09-29, issues 232/242/246, commits up to 2026-12-12). HQ: no privacy policy or imprint found -> no flag. No hands-on testing.
// No compare block yet: the 'translation' segment uses a fixed tool list in compare-schema.ts (see intake report).
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'qtranslate',
  name: 'QTranslate',
  categories: ['translation', 'vision-ocr'],
  interfaces: ['desktop'],
  locality: 'hybrid', // fresh install: Google online; local via Ollama / LM Studio / self-hosted LibreTranslate / system OCR
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'LibreTranslate', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'MPL-2.0',
  price: 'free', // donations optional
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 347, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'qtranslate-app.web.app',
  storeLinks: { web: 'https://qtranslate-app.web.app', github: 'https://github.com/ahatem/QTranslate' },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Release v1.5.0 asset QTranslate-1.5.0-windows-x64.zip (Java bundled, extract and run QTranslate.exe); macOS/Linux zip needs Java 17+; checked 2026-12-25',
  tagline: {
    en: 'Free, open-source pop-up translator for Windows, macOS and Linux; Google is the default, local AI works through Ollama or LM Studio',
    de: 'Kostenloser Open-Source-Pop-up-Übersetzer für Windows, macOS und Linux; Google ist voreingestellt, lokale KI läuft über Ollama oder LM Studio',
    fr: 'Traducteur gratuit et open source pour Windows, macOS et Linux ; Google par défaut, IA locale via Ollama ou LM Studio',
    es: 'Traductor emergente gratuito y de código abierto para Windows, macOS y Linux; Google por defecto, IA local con Ollama o LM Studio',
    pt: 'Tradutor pop-up gratuito e de código aberto para Windows, macOS e Linux; Google por padrão, IA local com Ollama ou LM Studio',
    ja: 'Windows・macOS・Linux向けの無料オープンソース翻訳ツール。初期設定はGoogle、ローカルAIはOllamaかLM Studio経由',
    zh: '面向Windows、macOS和Linux的免费开源弹窗翻译工具；默认使用Google，本地AI需通过Ollama或LM Studio',
    ar: 'مترجم منبثق مجاني مفتوح المصدر لأنظمة Windows وmacOS وLinux؛ Google افتراضيًا والذكاء المحلي عبر Ollama أو LM Studio',
    ko: 'Windows, macOS, Linux용 무료 오픈소스 팝업 번역기. 기본값은 Google이며 로컬 AI는 Ollama나 LM Studio로 사용',
  },
  reviewSlug: 'qtranslate-review',
  pqReview: { date: '2026-12-25', version: '1.5.0', versionSourceUrl: 'https://github.com/ahatem/QTranslate/releases/tag/v1.5.0' },
  verdict: 'Best for people who want a hotkey pop-up translator on any desktop and will pick their own engines; a fresh install uses Google, local AI needs setup, the Windows launcher has been reported unsigned, and PromptQuorum did not test it.',
  compare: { localEngine: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-12', // newest feature/fix commits on develop (2026-12-12); release v1.5.0 is 2026-09-29
  lastUpstreamUpdateSource: 'https://github.com/ahatem/QTranslate/commits/develop',
}
