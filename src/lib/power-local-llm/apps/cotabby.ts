// Local AI App Directory — Cotabby (layer: system-wide AI autocomplete for macOS, writing assistant)
// Added 2026-12-25 from the owner's list. No maker outreach; no founder badge. Not hands-on tested by PromptQuorum.
// Sources read 2026-12-25: cotabby.app (home, privacy dated 2026-05-20, terms, security, release notes), GitHub FuJacob/cotabby
// (homepage field = cotabby.app; README, FAQ.md, LICENSE AGPL-3.0, releases, commits, issues).
// Latest release v0.7.0-beta (2026-11-23, asset Cotabby.dmg); newest substantive commit on main 2026-12-12 -> NOT stale.
// locality 'local': default engines (Apple Intelligence, downloaded GGUF via llama.cpp) run on the Mac; an optional
// OpenAI-compatible endpoint (user-configured, may be remote) exists.
// No impressum; privacy and terms name no country ("jurisdiction where the primary maintainer resides"), so no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cotabby',
  name: 'Cotabby',
  categories: ['writing-email'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'], // macOS 14 or later; Apple Silicon strongly recommended (FAQ)
  worksWith: ['Apple Intelligence', 'Ollama', 'Hugging Face', 'Homebrew'],
  engine: 'both', // bundled llama.cpp runtime / Apple Intelligence, or a user-configured OpenAI-compatible endpoint
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // models 0.8 GB to 5 GB (README)
  stars: 1167, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'cotabby.app',
  storeLinks: {
    github: 'https://github.com/FuJacob/cotabby',
    web: 'https://cotabby.app',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.7.0-beta (2026-11-23) asset Cotabby.dmg, linked from cotabby.app "Download for Mac"; README also documents a Homebrew tap; checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free, open-source Mac autocomplete with local engines by default and an optional server engine you configure',
    de: 'Freie, quelloffene Mac-Autovervollständigung mit lokalen Engines ab Werk und optionaler, selbst eingerichteter Server-Engine',
    fr: 'Autocomplétion Mac gratuite et open source, moteurs locaux par défaut et moteur serveur optionnel à configurer',
    es: 'Autocompletado gratuito y abierto para Mac con motores locales de serie y un motor de servidor opcional',
    pt: 'Autocompletar gratuito e aberto para Mac com motores locais por padrão e motor de servidor opcional',
    ja: '標準はローカル動作、任意でサーバー接続も選べる無料オープンソースのMac向け入力補完',
    zh: '免费开源的 Mac 自动补全，默认本地引擎，可另行配置服务器引擎',
    ar: 'إكمال تلقائي مجاني مفتوح المصدر لنظام Mac بمحركات محلية افتراضيًا ومحرك خادم اختياري',
    ko: '기본은 로컬 엔진, 서버 엔진은 선택해서 설정하는 무료 오픈소스 Mac 자동 완성',
  },
  reviewSlug: 'cotabby-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.7.0-beta',
    versionSourceUrl: 'https://github.com/FuJacob/cotabby/releases/latest',
  },
  // No compare block: writing-email has only hand-listed comparison segments in compare-schema.ts.
  verdict: 'Best for Mac users who want free, open-source suggestions in most text fields and can live with beta software; limited to macOS, with an optional server engine that sends the request wherever you point it, uneven behaviour in some web editors and claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-12', // newest substantive commit on main; latest release v0.7.0-beta published 2026-11-23
  lastUpstreamUpdateSource: 'https://github.com/FuJacob/cotabby/commits/main',
}
