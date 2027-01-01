// Local AI App Directory — Easydict (layer: macOS dictionary and translator; AI angle = Ollama service and Apple offline translation)
// Added 2026-12-25 from the owner's request. No maker outreach; no founder-review badge; not hands-on tested. Review: easydict-review.
// Facts read 2026-12-25 from easydict.app (home, download, docs), the tisfeng/Easydict README, Defaults+Keys.swift, AnalyticsService.swift,
// BuiltInAIService.swift, OllamaService.swift and release 2.30.0 (2026-12-16).
// Website: the repository homepage field names easydict.app.
// Last upstream update: 2026-12-25 (substantive commit on dev; latest release 2.30.0 of 2026-12-16) -> NOT stale.
// 2027-01-01: release 2.31.0 (2026-12-27) read, commits to 2027-01-01 -> NOT stale.
// HQ: no privacy policy page or imprint found -> no flag.
// Care: new installs enable Youdao, DeepL and Built-in AI (online); allowCrashLog and allowAnalytics default to true.
// compare (translation segment): localEngine (Ollama, Apple offline translation), ollama. The translation compare article has a fixed
// tools list; main session decides whether to add 'easydict'.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'easydict',
  name: 'Easydict',
  categories: ['translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // online services by default; Ollama, Apple offline translation and local dictionaries are options
  platforms: ['mac'],
  worksWith: ['Ollama', 'Apple Translate', 'Apple Dictionary', 'MDict', 'DeepL', 'OpenAI API', 'Gemini', 'Claude Code', 'Codex', 'PopClip'],
  engine: 'external', // no translation model bundled
  license: 'GPL-3.0',
  price: 'free', // sponsorship accepted; some optional services need the user's own paid keys
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 15745, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'easydict.app',
  storeLinks: { web: 'https://easydict.app', github: 'https://github.com/tisfeng/Easydict' },
  installEffort: 'installer',
  installEvidence: 'easydict.app/download and release 2.30.0 ship Easydict.dmg; a Homebrew cask is documented; checked 2026-12-25 (file not downloaded)',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/tisfeng/Easydict/commits/dev',
  pqReview: { date: '2027-01-01', version: '2.31.0', versionSourceUrl: 'https://github.com/tisfeng/Easydict/releases/tag/2.31.0' },
  compare: { localEngine: true, ollama: true },
  verdict: 'Best for Mac users who want pop-up dictionary and translation with a choice of services; new installs query online services and have analytics on, so check settings first.',
  tagline: {
    en: 'Open-source macOS dictionary and translator with screenshot OCR; Ollama and Apple offline translation work locally, online services are on by default',
    de: 'Open-Source-Wörterbuch und Übersetzer für macOS mit Screenshot-OCR; Ollama und Apple-Offline-Übersetzung lokal, Online-Dienste ab Werk aktiv',
    fr: 'Dictionnaire et traducteur macOS open source avec OCR de captures ; Ollama et la traduction hors ligne d’Apple en local, services en ligne actifs par défaut',
    ja: '画面OCR付きのオープンソースなmacOS向け辞書・翻訳アプリ。OllamaとAppleオフライン翻訳はローカル動作、オンラインサービスは初期状態で有効',
    zh: '开源的 macOS 词典翻译应用，带截图 OCR；Ollama 和苹果离线翻译可本地运行，在线服务默认开启',
    es: 'Diccionario y traductor de código abierto para macOS con OCR de capturas; Ollama y la traducción sin conexión de Apple en local, servicios en línea activos',
    pt: 'Dicionário e tradutor de código aberto para macOS com OCR de capturas; Ollama e a tradução offline da Apple locais, serviços online ativos por padrão',
    ar: 'قاموس ومترجم مفتوح المصدر لنظام macOS مع التعرف على نص اللقطات؛ Ollama وترجمة Apple دون اتصال محليًا، وخدمات الإنترنت مفعّلة افتراضيًا',
    ko: '화면 OCR을 갖춘 오픈소스 macOS 사전·번역 앱. Ollama와 Apple 오프라인 번역은 로컬에서 동작하고 온라인 서비스는 기본으로 켜집니다',
  },
  reviewSlug: 'easydict-review',
  lastVerifiedDate: '2026-12-25',
}
