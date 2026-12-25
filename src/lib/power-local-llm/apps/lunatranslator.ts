// Local AI App Directory — LunaTranslator (layer: visual novel / game text translator for Windows; AI angle = offline translation models and a llama.cpp panel)
// Added 2026-12-25 from the owner's request. No maker outreach; no founder-review badge; not hands-on tested. Review: lunatranslator-review.
// Facts read 2026-12-25 from lunatranslator.org / docs.lunatranslator.org, the HIllya51/LunaTranslator default config, updater.py, tcpservice.py,
// gui/setting/translate.py and release v12.1.4.12 (2026-12-25).
// Website: the repository homepage field and README link to lunatranslator.org / docs.lunatranslator.org.
// Last upstream update: 2026-12-25 (release and commits) -> NOT stale.
// HQ: no privacy policy or imprint found -> no flag.
// Care: the download page suggests turning off real-time protection if flagged; the optional network service binds 0.0.0.0 without a password check.
// compare (translation segment): localEngine (llama.cpp panel, offline models), games, apiServer. Ollama is not named in docs or presets -> omitted.
// The translation compare article has a fixed tools list; main session decides whether to add 'lunatranslator'.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lunatranslator',
  name: 'LunaTranslator',
  categories: ['translation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // offline models and bundled OCR, or online engines the user configures
  platforms: ['win'],
  worksWith: ['llama.cpp', 'OpenAI API', 'Claude', 'Gemini', 'DeepSeek', 'SakuraLLM', 'MeCab', 'Anki', 'Yomitan', 'VOICEVOX'],
  engine: 'both', // bundled OCR model and a llama.cpp panel; external translation services
  license: 'GPL-3.0',
  price: 'free', // voluntary support via Patreon / Afdian
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 14842, // GitHub API stargazers_count, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'lunatranslator.org',
  storeLinks: { web: 'https://lunatranslator.org', github: 'https://github.com/HIllya51/LunaTranslator' },
  installEffort: 'installer',
  installEvidence: 'docs.lunatranslator.org download page and release v12.1.4.12 ship Windows zip packages (x64, x64 Win7, x86 XP): extract and run; checked 2026-12-25 (files not downloaded)',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12',
  pqReview: { date: '2026-12-25', version: '12.1.4.12', versionSourceUrl: 'https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12' },
  compare: { localEngine: true, games: true, apiServer: true },
  verdict: 'Best for Windows visual novel players who want hooks, OCR and offline or online translation in one tool; antivirus warnings are a known issue and we would not switch protection off for it.',
  tagline: {
    en: 'Open-source visual novel translator for Windows: text hooks or OCR, offline or online engines, and a built-in llama.cpp panel for local GGUF models',
    de: 'Open-Source-Übersetzer für Visual Novels unter Windows: Text-Hooks oder OCR, Offline- oder Online-Engines und ein llama.cpp-Feld für lokale GGUF-Modelle',
    fr: 'Traducteur open source de visual novels pour Windows : crochets ou OCR, moteurs hors ligne ou en ligne, et un panneau llama.cpp pour les modèles GGUF locaux',
    ja: 'Windows向けのオープンソースなビジュアルノベル翻訳。フックかOCRで取得し、オフラインかオンラインで翻訳。ローカルGGUF用のllama.cpp項目も内蔵',
    zh: '开源的 Windows 视觉小说翻译器：HOOK 或 OCR 取词，支持离线或在线引擎，并内置用于本地 GGUF 模型的 llama.cpp 面板',
    es: 'Traductor de novelas visuales de código abierto para Windows: ganchos u OCR, motores sin conexión o en línea y panel llama.cpp para modelos GGUF locales',
    pt: 'Tradutor de visual novels de código aberto para Windows: ganchos ou OCR, motores offline ou online e painel llama.cpp para modelos GGUF locais',
    ar: 'مترجم مفتوح المصدر للروايات المرئية على Windows: ربط أو تعرف ضوئي، ومحركات دون اتصال أو عبر الإنترنت، ولوحة llama.cpp لنماذج GGUF المحلية',
    ko: 'Windows용 오픈소스 비주얼 노벨 번역기. 후킹이나 OCR로 글을 가져와 오프라인·온라인 엔진으로 번역하며 로컬 GGUF용 llama.cpp 항목을 내장',
  },
  reviewSlug: 'lunatranslator-review',
  lastVerifiedDate: '2026-12-25',
}
