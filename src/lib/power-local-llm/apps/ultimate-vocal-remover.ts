// Local AI App Directory — Ultimate Vocal Remover (UVR) by the pseudonymous developers Anjok07 and aufr33 (layer: local music stem separation)
// Added 2026-11-18 from the research package (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Refreshed 2026-12-23 (batch-4 page refresh). Sources read 2026-12-23: GitHub Releases API (v6.0.0 to v6.0.3 and their asset lists), README and INSTALLATION.md,
// LICENSE and THIRD_PARTY_NOTICES.md, GitHub API (stars, pushed_at, license detection), issue 2399, official sites (uvr6.ai, ultimatevocalremover.com), AlternativeTo, MusicRadar (2026-01-07).
// Notes:
// - License: the LICENSE file text is MIT (with a preamble) and the README says the UVR code is MIT-licensed; the GitHub API reports "Other/NOASSERTION". The README says names and logos are not
//   licensed and the models keep their own licences (THIRD_PARTY_NOTICES.md). Per-model licences beyond that are unverified.
// - Version: UVR 6 was released on 2026-12-11 (v6.0.0, Windows, complete rebuild); v6.0.3 (2026-12-18) added the macOS builds (arm64 and x86_64 dmg), four UI languages and new models.
//   Linux: the maker says it comes after macOS; UVR 5.6 can still be set up manually on Linux (terminal).
// - Last upstream update: v6.0.3 release and last push 2026-12-18T11:47Z (GitHub API, 2026-12-23). 5 days before 2026-12-23 -> NOT stale (3-month rule).
// - HQ country: no flag. The website has no privacy policy, terms, imprint or about page (footer links only Contact, Download, Donate); the README gives no location; the maintainers
//   are pseudonymous GitHub accounts and the sources name no company. Left unset.
// - hardware: UVR 6 documentation gives no VRAM or RAM figure; the standard Windows installer runs on a GPU (GTX 900 to RTX 40) or on the CPU, DeFormer needs a GPU. The old UVR 5 line
//   "GTX 1060 6 GB minimum" is not carried over as a current figure.
// - No category-comparison block: there is no stem-separation segment in compare-schema.ts (this is the only tile in that category), so no compare attributes are defined.
// - Stars: GitHub API 28241 on 2026-12-23.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ultimate-vocal-remover',
  name: 'Ultimate Vocal Remover',
  categories: ['stem-separation-cleanup', 'music-audio'],
  interfaces: ['desktop'],
  locality: 'local', // README: the installer bundles the UVR interface, Python, PyTorch and dependencies; separation runs in the app on the user's machine; updates can be downloaded from within the app
  platforms: ['win', 'mac'], // 2026-12-26: 'linux' removed. README (read 2026-12-26): "Linux: Coming after the Mac version"; UVR 6 has no Linux build, only UVR 5.6 can be set up by hand
  worksWith: ['MDX-Net', 'Demucs', 'VR Architecture', 'Roformer', 'SCNet', 'Bandit'], // model families named in the UVR 6 README and release notes
  engine: 'builtin', // README: the bundles include the models; the core developers trained them except the Demucs v3 and v4 4-stem models
  license: 'MIT', // README: GUI code is MIT-licensed
  price: 'free', // free and open source; the website and README link a Buy Me a Coffee donation page
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // UVR 6 docs: standard installer runs on GPU or CPU; no VRAM/RAM figure published; needs depend on the model (DeFormer needs a GPU)
  stars: 28241,
  addedDate: '2026-11-18',
  status: 'listed',
  uses: ['audio'],
  url: 'ultimatevocalremover.com',
  storeLinks: {
    github: 'https://github.com/Anjok07/ultimatevocalremovergui',
    web: 'https://ultimatevocalremover.com',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'On 2026-12-23 the GitHub release v6.0.3 listed Windows installers (standard, RTX 50, AMD Radeon RX 7000/9000 and DirectML) and macOS builds for Apple silicon (arm64) and Intel (x86_64) as .dmg files; the README links them as the main downloads. Linux has no installer yet: the maker says it comes after macOS, and UVR 5.6 can be set up manually with terminal steps.',
  tagline: {
    en: 'Free desktop app that splits songs into vocals, instruments and other stems on your own computer, using MDX-Net, VR and Demucs models',
    de: 'Kostenlose Desktop-App, die Songs auf Ihrem eigenen Computer mit MDX-Net-, VR- und Demucs-Modellen in Gesang, Instrumente und weitere Stems trennt',
    fr: "Application de bureau gratuite qui sépare les morceaux en voix, instruments et autres stems sur votre propre ordinateur, avec des modèles MDX-Net, VR et Demucs",
    ja: 'MDX-Net、VR、Demucsのモデルを使い、曲をボーカル、楽器、その他のステムに自分のPC上で分離する無料のデスクトップアプリ',
    zh: '免费桌面应用，使用 MDX-Net、VR 和 Demucs 模型，在您自己的电脑上把歌曲分离为人声、乐器和其他音轨',
    es: 'App de escritorio gratuita que separa canciones en voz, instrumentos y otros stems en tu propio ordenador, con modelos MDX-Net, VR y Demucs',
    pt: 'App de desktop gratuito que separa músicas em vocais, instrumentos e outros stems no seu próprio computador, com modelos MDX-Net, VR e Demucs',
    ar: 'تطبيق سطح مكتب مجاني يفصل الأغاني إلى صوت غنائي وآلات ومسارات أخرى على جهازك باستخدام نماذج MDX-Net وVR وDemucs',
    ko: 'MDX-Net, VR, Demucs 모델로 노래를 보컬, 악기, 기타 스템으로 내 컴퓨터에서 분리하는 무료 데스크톱 앱',
  },
  reviewSlug: 'ultimate-vocal-remover-review',
  pqReview: {
    date: '2026-12-23',
    version: '6.0.3',
    versionSourceUrl: 'https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3',
  },
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true },
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-18', // release v6.0.3 published 2026-12-18T11:47Z and last push the same minute (GitHub API, 2026-12-23)
  lastUpstreamUpdateSource: 'https://github.com/Anjok07/ultimatevocalremovergui/releases/tag/v6.0.3',
}
