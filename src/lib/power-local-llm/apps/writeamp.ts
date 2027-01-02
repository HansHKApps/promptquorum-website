// Local AI App Directory — WriteAmp (layer: system-wide AI autocomplete for macOS, writing assistant)
// Added 2027-01-02 after an email from the maker (Amit Ashwini, DataDab LLP). No founder-review badge yet; not hands-on tested. Review: writeamp-review.
// Facts read 2027-01-02: writeamp.site (home, privacy, terms, pricing, press), GitHub amitashwinibhagat/writeamp-releases (v1.19.0).
// Terms call the source MIT-licensed, but no public source repository was found -> NOT listed as open source until the maker links it.
// HQ: datadab.com/terms names Bengaluru, India and Indian law.
// Last upstream update: release v1.19.0 published 2026-12-26 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'writeamp',
  name: 'WriteAmp',
  categories: ['writing-email'],
  interfaces: ['desktop'],
  locality: 'local', // local model tiers or Apple's on-device model; network for model download, updates, licence check
  platforms: ['mac'], // Apple Silicon, macOS 14 or later (terms)
  worksWith: ['Apple Intelligence', 'GGUF models'],
  engine: 'builtin',
  license: 'Proprietary (paid license key)',
  price: 'paid', // $29 once, up to three Macs, 30-day trial (writeamp.site/pricing, 2027-01-02)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs'],
  url: 'writeamp.site',
  storeLinks: { web: 'https://writeamp.site' },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'writeamp.site download link redirects to GitHub release v1.19.0 asset WriteAmpTyping.1.19.0.dmg; checked 2027-01-02 (file not downloaded)',
  hqCountry: 'IN',
  hqCountrySource: 'https://datadab.com/terms/',
  lastUpstreamUpdate: '2026-12-26',
  lastUpstreamUpdateSource: 'https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0',
  pqReview: { date: '2027-01-02', version: '1.19.0', versionSourceUrl: 'https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0' },
  smallestLlm: {
    basis: 'smallest-named',
    model: 'mini (local tier; model family not named by the maker)',
    downloadSize: '0.1 GB',
    sourceUrl: 'https://writeamp.site/press/',
    readDate: '2027-01-02',
  },
  tagline: {
    en: 'Paid Mac autocomplete that suggests the next words with a local model or Apple Intelligence; Tab accepts',
    de: 'Kostenpflichtige Mac-Autovervollständigung, die mit lokalem Modell oder Apple Intelligence die nächsten Wörter vorschlägt; Tab übernimmt',
    fr: 'Saisie prédictive Mac payante qui propose les mots suivants avec un modèle local ou Apple Intelligence ; Tab valide',
    es: 'Autocompletado de pago para Mac que sugiere las siguientes palabras con un modelo local o Apple Intelligence; Tab acepta',
    pt: 'Autocompletar pago para Mac que sugere as próximas palavras com um modelo local ou o Apple Intelligence; Tab aceita',
    ja: 'ローカルモデルまたはApple Intelligenceで次の言葉を提案する有料のMac入力補完。Tabキーで確定',
    zh: '付费的 Mac 自动补全工具，用本地模型或 Apple Intelligence 提示接下来的词语，按 Tab 采用',
    ar: 'أداة إكمال مدفوعة لنظام Mac تقترح الكلمات التالية بنموذج محلي أو Apple Intelligence، ويقبلها مفتاح Tab',
    ko: '로컬 모델이나 Apple Intelligence로 다음 단어를 제안하는 유료 Mac 자동 완성 앱. Tab으로 수락',
  },
  reviewSlug: 'writeamp-review',
  verdict: 'For Mac users who want Tab completion in many apps and prefer a one-time price; paid after the trial, needs broad system access, and no public source repository was found.',
  lastVerifiedDate: '2027-01-02',
}
