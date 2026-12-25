// Local AI App Directory — Hitoku Draft (layer: Mac menu bar voice dictation and voice editing, local models by default, optional bring-your-own-key cloud models, GPL-3.0 source).
// Added 2026-12-25. No maker outreach; no founder badge. No hands-on test.
// Facts read 2026-12-25 from github.com/Saladino93/hitokudraft (README, CHANGELOG 1.8.0 dated 2026-11-01, LICENSE GPL-3.0, ACKNOWLEDGMENTS, KNOWN_ISSUES, docs/CLOUD_LLM_SPEC, docs/GUMROAD_DESCRIPTION, docs/RELEASE_CHECKLIST).
// hitoku.me robots.txt (read first) disallows ClaudeBot and other AI crawlers, so the website, its price and any privacy page were NOT read. Price therefore not stated as a number.
// Notes:
// - LICENSE is GPL-3.0; ACKNOWLEDGMENTS.md calls the app "a commercial macOS application" and lists the HitokuInference package as proprietary. Not reconciled; the review says so.
// - Draft store text in the repo (docs/GUMROAD_DESCRIPTION.md) says "one-time purchase, free updates"; the exact price is unverified (a Show HN snippet seen in search is secondary and not used).
// - HQ: the repository names no company, address or country; flag left unset.
// Last upstream update: 2026-11-01 (CHANGELOG 1.8.0 and tagged commit v1.8.0 the same day) -> NOT stale (3-month rule; 54 days on 2026-12-25).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hitoku-draft',
  name: 'Hitoku Draft',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local speech and AI models by default (README); cloud models are opt-in with the user's own key (changelog 1.8.0)
  platforms: ['mac'],
  worksWith: ['Whisper', 'Parakeet', 'Ollama'],
  engine: 'builtin',
  license: 'GPL-3.0 (source); download sold by the maker',
  price: 'paid', // maker's draft store text: one-time purchase, free updates; exact price not read (site not readable); source is free to build
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // README: Apple Silicon (M1 or later), macOS 14+; Qwen3.5 0.5-6.5 GB, Gemma 4 2.6-3.7 GB downloads
  stars: 16, // GitHub API, 2026-12-25 (repository page lists 16)
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'hitoku.me/draft',
  storeLinks: {
    web: 'https://hitoku.me/draft/',
    github: 'https://github.com/Saladino93/hitokudraft',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the README links a download at hitoku.me/draft and the repository release checklist uploads a DMG to the maker\'s Gumroad product; building from source is terminal-setup (Xcode 16, xcodegen). No GitHub release assets (tags only); the website itself was not read because its robots.txt disallows AI crawlers',
  compare: { languages: 25, realtime: true }, // changelog 1.8.0: Parakeet Ultra covers 25 supported languages; README: continuous dictation, real-time speech-to-text
  tagline: {
    en: 'Apple Silicon-only Mac menu bar app for voice dictation, editing and drafting with local AI models by default and optional cloud models you add with your own key; GPL-3.0 source',
    de: 'Menüleisten-App nur für Apple-Silicon-Macs zum Diktieren, Bearbeiten und Entwerfen per Sprache, standardmäßig mit lokalen KI-Modellen und optionalen Cloud-Modellen mit eigenem Schlüssel; GPL-3.0-Quellcode',
    fr: 'Appli de barre des menus réservée aux Mac Apple Silicon pour dicter, modifier et rédiger à la voix, avec des modèles d’IA locale par défaut et des modèles cloud facultatifs avec votre propre clé ; code GPL-3.0',
    ja: 'Apple Silicon搭載Mac専用のメニューバーアプリ。音声で入力・編集・下書きができ、標準はローカルAIモデル、自分のキーで追加する任意のクラウドモデルにも対応。ソースはGPL-3.0',
    zh: '仅限 Apple Silicon Mac 的菜单栏应用，可用语音听写、编辑和起草文字，默认使用本地 AI 模型，也可用自己的密钥添加可选云端模型；源码 GPL-3.0',
    es: 'App de barra de menús solo para Mac con Apple Silicon para dictar, editar y redactar por voz, con modelos de IA local por defecto y modelos en la nube opcionales con tu propia clave; código GPL-3.0',
    pt: 'App de barra de menus só para Macs com Apple Silicon para ditar, editar e redigir por voz, com modelos de IA local por padrão e modelos na nuvem opcionais com sua própria chave; código GPL-3.0',
    ar: 'تطبيق شريط قوائم لأجهزة Mac بمعالج Apple Silicon فقط للإملاء والتحرير والصياغة بالصوت، بنماذج ذكاء اصطناعي محلي افتراضيًا ونماذج سحابية اختيارية بمفتاحك الخاص؛ شيفرة GPL-3.0',
    ko: 'Apple Silicon Mac 전용 메뉴 막대 앱으로, 음성으로 받아쓰기·편집·초안 작성을 하며 기본은 로컬 AI 모델, 자신의 키로 추가하는 선택형 클라우드 모델 지원, 소스는 GPL-3.0',
  },
  reviewSlug: 'hitoku-draft-review',
  pqReview: { date: '2026-12-25', version: '1.8.0', versionSourceUrl: 'https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md' },
  verdict: 'Best for Apple Silicon Mac users who want voice dictation and in-place voice editing with local AI models, as the maker describes, and who accept Mac-only support, a required AI model for voice editing, heavy Gemma 4 memory use on small Macs, an unverified price and speed and privacy claims that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-01',
  lastUpstreamUpdateSource: 'https://github.com/Saladino93/hitokudraft/blob/main/CHANGELOG.md',
}
