// Local AI Notes — notes, documents, recordings, calendar and goals app for iPhone, iPad and Mac with on-device AI per the maker (free, closed source).
// Added 2026-12-26 (round 25, App Store group). Review: local-ai-notes-review. No maker outreach; no founder-review badge. Not hands-on tested.
// Sources read 2026-12-26: local-ai-notes.app (home incl. FAQ and models, /privacy-policy updated 2026-12-22, /terms-of-use, /impressum), App Store listing id6761732368 and iTunes lookup.
// Notes:
// - Official website = https://local-ai-notes.app (App Store seller URL points to it).
// - Local (maker statements, attributed in the review): privacy policy "All analysis runs on your device ... We do not operate any servers that receive your content"; optional Smart Mode model is downloaded from Hugging Face on user action.
// - HQ: imprint and privacy policy name an individual developer with a German address -> DE (source: imprint).
// - Last upstream update: 2026-12-22 (iTunes lookup currentVersionReleaseDate of version 1.7, iPhone/iPad and Mac) -> NOT stale.
// - No compare block: the app is not named in the notes-integrations segment of compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-ai-notes',
  name: 'Local AI Notes',
  categories: ['notes-integrations', 'document-pdf-chat'],
  interfaces: ['mobile', 'desktop'],
  locality: 'local', // maker: notes, documents, recordings and AI run on the device; data leaves only in the cases the privacy policy lists
  platforms: ['ios', 'ipados', 'mac'], // App Store listing and website: iPhone, iPad (iPadOS 26.2), Mac (macOS 26)
  worksWith: ['LFM2.5', 'Qwen3', 'llama.cpp'],
  engine: 'builtin', // bundled MiniLM embeddings plus optional downloaded LFM2.5 / Qwen3 models run through llama.cpp inside the app
  license: 'Proprietary (closed source)', // terms of use: reverse-engineering forbidden; open-source libraries listed in acknowledgments
  price: 'free', // App Store: free; website: no account, no ads
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Qwen3 8B needs a Mac with 16 GB or more; no other minimum stated
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['docs', 'chat', 'audio'],
  url: 'local-ai-notes.app',
  storeLinks: {
    web: 'https://local-ai-notes.app',
    appStore: 'https://apps.apple.com/us/app/local-ai-notes/id6761732368',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6761732368 (free, Universal Purchase for iPhone and iPad, about 288 MB, iOS 26.2 or later) and a Mac App Store link on the website (macOS 26 or later).',
  hqCountry: 'DE',
  hqCountrySource: 'https://local-ai-notes.app/impressum',
  tagline: {
    en: 'Free notes app for iPhone, iPad and Mac that runs its AI on the device, per the maker; needs iOS 26.2 or macOS 26, English interface, no sync between devices',
    de: 'Kostenlose Notiz-App für iPhone, iPad und Mac, deren KI laut Hersteller auf dem Gerät läuft; braucht iOS 26.2 oder macOS 26, englische Oberfläche, kein Sync zwischen Geräten',
    fr: 'Appli de notes gratuite pour iPhone, iPad et Mac dont l’IA tourne sur l’appareil selon l’éditeur ; exige iOS 26.2 ou macOS 26, interface en anglais, sans synchronisation entre appareils',
    ja: '開発元によるとAIを端末上で実行する、iPhone・iPad・Mac向けの無料ノートアプリ。iOS 26.2またはmacOS 26が必要、画面は英語のみ、端末間の同期なし',
    zh: '面向 iPhone、iPad 和 Mac 的免费笔记应用，据开发者称 AI 在设备上运行；需要 iOS 26.2 或 macOS 26，界面仅英文，设备间不同步',
    es: 'App de notas gratuita para iPhone, iPad y Mac cuya IA se ejecuta en el dispositivo, según su creador; requiere iOS 26.2 o macOS 26, interfaz en inglés, sin sincronización entre dispositivos',
    pt: 'App de notas gratuito para iPhone, iPad e Mac cuja IA roda no dispositivo, segundo o criador; exige iOS 26.2 ou macOS 26, interface em inglês, sem sincronização entre dispositivos',
    ar: 'تطبيق ملاحظات مجاني لأجهزة iPhone وiPad وMac ينفّذ ذكاءه الاصطناعي على الجهاز بحسب المطوّر؛ يتطلب iOS 26.2 أو macOS 26، وواجهته بالإنجليزية، ولا مزامنة بين الأجهزة',
    ko: '개발자에 따르면 AI를 기기에서 실행하는 iPhone·iPad·Mac용 무료 노트 앱. iOS 26.2 또는 macOS 26 필요, 영어 화면, 기기 간 동기화 없음',
  },
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true, noteApp: 'Own notes app (iPhone, iPad, Mac)', semanticSearch: true, chatNotes: true, },
  reviewSlug: 'local-ai-notes-review',
  pqReview: { date: '2026-12-26', version: '1.7', versionSourceUrl: 'https://itunes.apple.com/lookup?id=6761732368' },
  mcpSupport: false,
  verdict: 'Best for people on iOS 26.2 or macOS 26 who want a free notes app that, per its maker, keeps notes, documents and recordings on the device with an optional downloaded language model; limited by the English-only interface, no sync between devices, closed source and on-device and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6761732368',
}
