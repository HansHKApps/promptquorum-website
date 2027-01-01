// Local AI App Directory — eSearch: screenshot OCR and translation tool (layer: desktop screenshot utility)
// Added 2026-12-25. Facts verified 2026-12-25 against esearch-app.netlify.app and the GitHub repo xushengfeng/eSearch
// (README, GPL-3.0 LICENSE, Releases, commits, docs/use/ai.md, issues #535 and #541, src/main/defaultSetting.ts and
// src/renderer/editor/editor.ts at tag 15.8.0). Release 15.8.0 published 2026-11-11; newest commit 2026-12-25 (re-read 2027-01-01).
// No country stated. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'esearch',
  name: 'eSearch',
  categories: ['ocr-document-parsing', 'translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // offline OCR, but default follow-up action opens web search or translator (source at 15.8.0)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['PaddleOCR', 'Ollama'],
  engine: 'both',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 7655, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'image'],
  url: 'esearch-app.netlify.app',
  storeLinks: {
    github: 'https://github.com/xushengfeng/eSearch',
    web: 'https://esearch-app.netlify.app',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases 15.8.0 (2026-11-11): .exe/.dmg/.AppImage/.deb/.rpm; `winget install esearch`; checked 2026-12-25',
  tagline: {
    en: 'Screenshot tool with offline OCR and translation on Windows, macOS and Linux; default settings can send a recognised line online',
    de: 'Screenshot-Werkzeug mit Offline-OCR und Übersetzung für Windows, macOS und Linux; Voreinstellungen können eine erkannte Zeile senden',
    fr: 'Outil de capture avec OCR hors ligne et traduction pour Windows, macOS et Linux ; par défaut une ligne reconnue peut partir en ligne',
    ja: 'オフラインOCRと翻訳を備えた3OS対応の撮影ツール。初期設定では認識した1行が外部に送られることがあります',
    zh: '支持离线 OCR 和翻译的跨平台截图工具；默认设置可能把识别出的单行文字发送到网上',
    es: 'Herramienta de capturas con OCR sin conexión y traducción para Windows, macOS y Linux; por defecto puede enviar una línea reconocida',
    pt: 'Ferramenta de captura com OCR offline e tradução para Windows, macOS e Linux; por padrão pode enviar uma linha reconhecida',
    ar: 'أداة لقطات مع OCR دون اتصال وترجمة على Windows وmacOS وLinux؛ الإعدادات الافتراضية قد ترسل سطرًا معترفًا به',
    ko: '오프라인 OCR과 번역을 갖춘 Windows·macOS·Linux 캡처 도구. 기본 설정은 인식한 한 줄을 보낼 수 있음',
  },
  compare: { inputFormats: 'Screen captures, images', ocr: true, localEngine: true, ollama: true }, // repo docs, read 2026-12-25
  reviewSlug: 'esearch-review',
  pqReview: {
    date: '2027-01-01',
    version: '15.8.0',
    versionSourceUrl: 'https://github.com/xushengfeng/eSearch/releases/latest',
  },
  verdict: 'For users who want screenshot OCR and translation on three desktop systems; per the 15.8.0 source code the defaults can open a recognised line in a web search or translator, so change them before capturing private text.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/xushengfeng/eSearch/commits/master',
}
