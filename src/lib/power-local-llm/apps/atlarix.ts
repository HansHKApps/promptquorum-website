// Local AI App Directory — Atlarix (layer: code-assistants-ide-plugins)
// Founder-submission entry: Amariah Abishai (Norah Labs) reached out to
// PromptQuorum directly by email in 2026-09. Facts below come from that
// correspondence, corroborated by atlarix.dev, plus PromptQuorum's own
// research into secondary sources (the maker's own blog/public posts,
// which are NOT independently verified by PromptQuorum).
//
// 2026-12-31 founder correction (email) + owner decision 2027-01-01: since v16.0.0 (2026-12-28,
// release notes) Atlarix runs only on models it hosts; local models and own API keys are gone.
// The tile stays in the directory as history only: locality 'cloud' keeps it out of the list
// tables, and no `compare` data keeps it out of the comparison tool. Earlier rounds described a
// local-model product (2026-09-25, 2026-11-07, 2026-11-29; see git history).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'atlarix',
  name: 'Atlarix',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['desktop', 'plugin', 'cli'],
  locality: 'cloud', // since v16.0.0 (2026-12-28): Atlarix-hosted models only
  platforms: ['mac', 'win', 'linux'],
  worksWith: [],
  engine: 'external',
  license: 'Proprietary (EULA)',
  price: 'freemium',
  hardware: null, // models are hosted; no local model requirement
  stars: null, // no public GitHub star count found for an official Atlarix repo
  addedDate: '2026-09-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'atlarix.dev',
  // Only the installer/releases channel fits the existing StoreLinkKey set — the
  // Chrome Web Store and Microsoft Store listings (see article CTA table) have no
  // matching key ('web' would mislabel as "Website" in the UI), so they stay prose-only.
  storeLinks: {
    github: 'https://github.com/AmariahAK/atlarix-releases/releases',
  },
  tagline: {
    en: 'Cloud AI agent since v16 (28 Dec 2026). Listed for history: it used to run local models',
    de: 'Cloud-KI-Agent seit v16 (28.12.2026). Wegen der Historie gelistet: früher mit lokalen Modellen',
    fr: 'Agent IA cloud depuis la v16 (28/12/2026). Gardé pour l’historique : il a fait tourner des modèles locaux',
    ja: 'v16（2026年12月28日）以降はクラウドAIエージェント。以前はローカルモデルに対応していた経緯として掲載',
    zh: '自 v16（2026年12月28日）起为云端 AI 代理。为记录历史保留：此前可运行本地模型',
    es: 'Agente de IA en la nube desde v16 (28/12/2026). Listado por historial: antes usaba modelos locales',
    pt: 'Agente de IA na nuvem desde a v16 (28/12/2026). Listado pelo histórico: antes usava modelos locais',
    ar: 'وكيل سحابي منذ v16 ‏(28 ديسمبر 2026). مُدرج للتاريخ: كان يشغّل النماذج المحلية سابقاً',
    ko: 'v16(2026년 12월 28일)부터 클라우드 AI 에이전트. 과거 로컬 모델 지원 이력으로 등재',
  },
  reviewSlug: 'atlarix-review',
  pqReview: {
    date: '2027-01-01',
    version: '16.1.2',
    versionSourceUrl: 'https://github.com/AmariahAK/atlarix-releases/releases',
  },
  // Amariah (founder) replied by email 2026-09-25 with corrections to PromptQuorum's
  // initial review — see the header comment above for the fact list. Badge is
  // self-expiring (FOUNDER_STAR_VALID_DAYS) — no separate cleanup needed later.
  founderReviewedDate: '2026-12-31',
  founderReviewDates: ['2026-09-25', '2026-11-07', '2026-11-29', '2026-12-31'],
  founder: {
    who: {
      en: 'Amariah Abishai, Founder, Norah Labs',
      de: 'Amariah Abishai, Gründer, Norah Labs',
      fr: 'Amariah Abishai, fondateur, Norah Labs',
      ja: 'Amariah Abishai、Norah Labs 創業者',
      zh: 'Amariah Abishai，Norah Labs 创始人',
      es: 'Amariah Abishai, fundador de Norah Labs',
      pt: 'Amariah Abishai, fundador da Norah Labs',
      ar: 'أماريا أبيشاي، مؤسس Norah Labs',
      ko: '아마리아 아비샤이, Norah Labs 창립자',
    },
    // The maker's current description, from the 2026-12-31 email (the earlier quote described
    // the local-model product and was removed).
    why: 'Atlarix is a private AI agent. Give it one objective, and a coordinated team of AI agents gets the job done.',
    providedDate: '2026-12-31',
    // Verified 2026-09 via the founder's own GitHub bio (github.com/AmariahAK),
    // which names Atlarix + Norah Labs + Nairobi. No X/Twitter link found.
    socials: {
      linkedin: 'https://www.linkedin.com/in/amariah-abishai-3156412a6',
      github: 'https://github.com/AmariahAK',
      instagram: 'https://www.instagram.com/abishaiama',
      website: 'https://atlarix.dev',
    },
  },
  changelog: [
    { date: '2026-12-28', note: 'v16.0.0: runs only on Atlarix-hosted models; local models and own API keys removed.', source: 'founder' },
  ],
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31', // GitHub releases: v16.1.2 published 2026-12-31; read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/AmariahAK/atlarix-releases/releases',
}
