// Local AI App Directory — Transub (layer: Windows subtitle workbench; MIT core plus proprietary Pro tier)
// Added 2026-12-25 (batch intake, owner list). Not hands-on tested. Review: transub-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: transub.cc (home, en/transub, en/player, en/editor, docs/, docs/pro.html), github.com/dlsandy/Transub (README, LICENSE, LICENSE-PRO,
// NOTICE, release v3.3.8, commits, issues), github.com/dlsandy/Transub-Player README.
// Locality 'local': recognition and inference translation run on the user's machine; external translators (BYOK, DeepL) are optional.
// HQ: no privacy policy, impressum or terms found on the site or repo -> hqCountry unset.
// Re-checked 2027-01-01 (release v3.3.9, README, docs). Last upstream update: 2027-01-01 (release v3.3.9) -> not stale. Stars: GitHub API 2026-12-25 (main repo dlsandy/Transub).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'transub',
  name: 'Transub',
  categories: ['subtitles-dubbing', 'speech-to-text', 'translation'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['win'], // Transub itself (the subtitle workbench) is Windows 10/11 only (README read 2026-12-26); only the separate companion app Transub Player (dlsandy/Transub-Player) ships an Apple silicon DMG, so it is not a Mac build of Transub
  worksWith: ['Whisper', 'OpenAI-compatible endpoints', 'DeepL'],
  engine: 'both',
  license: 'MIT core; proprietary Pro modules',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: runs on CPU without a discrete GPU, slower
  stars: 318,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'transub.cc',
  storeLinks: {
    web: 'https://transub.cc',
    github: 'https://github.com/dlsandy/Transub',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v3.3.9 ships Transub-3.3.9-win.zip (unzip and run transub.exe per docs); Transub-Player releases ship a Windows setup.exe and a macOS arm64 dmg. Checked 2027-01-01 (not downloaded).',
  compare: { cpuUsable: true, subtitles: true },
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/dlsandy/Transub/releases/tag/v3.3.9',
  pqReview: { date: '2027-01-01', version: '3.3.9', versionSourceUrl: 'https://github.com/dlsandy/Transub/releases/tag/v3.3.9' },
  tagline: {
    en: 'Windows subtitle workbench that transcribes, translates, checks and burns in subtitles on your own PC; free MIT core with a paid Pro tier',
    de: 'Untertitel-Werkbank für Windows, die auf dem eigenen PC transkribiert, übersetzt, prüft und einbrennt; kostenloser MIT-Kern mit kostenpflichtigem Pro',
    fr: 'Atelier de sous-titrage Windows qui transcrit, traduit, contrôle et incruste sur votre PC ; cœur MIT gratuit et offre Pro payante',
    ja: '自分のPCで文字起こし・翻訳・チェック・焼き込みを行うWindows向け字幕ツール。無料のMITコアと有料のPro版があります',
    zh: '在自己的电脑上听写、翻译、质检并烧录字幕的 Windows 字幕工作台；MIT 核心免费，另有付费 Pro 版',
    es: 'Banco de subtítulos para Windows que transcribe, traduce, revisa e incrusta en tu propio PC; núcleo MIT gratuito y nivel Pro de pago',
    pt: 'Bancada de legendas para Windows que transcreve, traduz, revisa e grava no seu próprio PC; núcleo MIT grátis e plano Pro pago',
    ar: 'ورشة ترجمة نصية لنظام Windows تفرّغ الكلام وتترجم وتفحص وتدمج النصوص على حاسوبك؛ نواة MIT مجانية وطبقة Pro مدفوعة',
    ko: '내 PC에서 받아쓰기, 번역, 검수, 자막 입히기를 하는 Windows 자막 작업 도구. 무료 MIT 코어와 유료 Pro 버전',
  },
  reviewSlug: 'transub-review',
  lastVerifiedDate: '2027-01-01',
}
