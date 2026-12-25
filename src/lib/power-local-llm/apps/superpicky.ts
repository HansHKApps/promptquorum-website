// Local AI App Directory — SuperPicky by James Yu (layer: desktop app, bird-photo culling and species ID with local models)
// Added 2026-12-25 (app intake batch). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against superpicky.app (robots.txt allows all; home, /faq, sitemap), the GitHub repository jamesphotography/SuperPicky
// (README, LICENSE file = AGPL-3.0, release v5.0.2 notes and assets; the README text and badge say GPL-3.0, the site, LICENSE file and SKILL.md say AGPL-3.0).
// HQ: no privacy-policy or impressum page on superpicky.app (privacy, privacy-policy, terms, imprint all 404) -> no flag (not clear).
// Last upstream update: release v5.0.2 published 2026-12-25 on the default branch (master) -> NOT stale (3-month rule).
// Compare block: none. The photo-editing segment in compare-schema.ts does not list SuperPicky by name, so no compare data is set.
// No iOS/Android build, so no platform-roundup entry.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'superpicky',
  name: 'SuperPicky',
  categories: ['photo-libraries'],
  interfaces: ['desktop'],
  locality: 'local', // FAQ: culling and Bird ID run on the user's own computer and work offline; only anonymous usage statistics are sent, switchable off in Settings > About
  platforms: ['mac', 'win'], // 5.0: Apple silicon + macOS 15 or newer; 64-bit Windows 10/11; Intel Macs stay on 4.6
  worksWith: ['Lightroom Classic', 'Adobe Bridge', 'Photoshop', 'macOS', 'Windows'], // FAQ: ratings in EXIF/XMP, Lightroom Classic plug-in, Bridge and Photoshop can read the results
  engine: 'builtin', // YOLO11, BirdTrace, TOPIQ and the maker's SuperEyes/SuperFlier models ship inside the Full installer (release notes: "Full includes the AI models")
  license: 'AGPL-3.0', // LICENSE file and site say AGPL-3.0; the README text says GPL-3.0; the BirdTrace species model is listed as CC BY-NC 4.0
  price: 'free', // site: no price, no subscription, no sign-up
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // FAQ: one Windows installer, NVIDIA/AMD/Intel graphics speed it up and the CPU is used when there is none; no RAM floor stated
  stars: 194,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'superpicky.app',
  storeLinks: {
    web: 'https://superpicky.app/',
    github: 'https://github.com/jamesphotography/SuperPicky',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: superpicky.app and the GitHub release v5.0.2 list SuperPicky_v5.0.2_Full_Mac_arm64.pkg (about 514 MB), SuperPicky_v5.0.2_Full_Windows_x64_setup.exe (about 499 MB) and a 17-24 MB Photo edition (.dmg, setup.exe); no terminal step; files not downloaded',
  tagline: {
    en: 'Free bird-photo culling app for Mac and Windows that rates photos, names the species and writes Lightroom stars, and can move files into species folders',
    de: 'Kostenlose App zum Aussortieren von Vogelfotos für Mac und Windows: bewertet Bilder, benennt die Art, schreibt Lightroom-Sterne und kann Dateien in Artenordner verschieben',
    fr: "Application gratuite de tri de photos d’oiseaux pour Mac et Windows : note les photos, nomme l’espèce, écrit des étoiles Lightroom et peut déplacer les fichiers dans des dossiers par espèce",
    ja: '写真を評価して鳥種を判定し、Lightroom用の星評価を書き込む、Mac／Windows向けの無料の野鳥写真選別アプリ。ファイルを鳥種フォルダーへ移動することも',
    zh: '适用于 Mac 和 Windows 的免费观鸟照片选片应用，可评分、识别鸟种并写入 Lightroom 星级，也可能把文件移入鸟种文件夹',
    es: 'App gratuita para seleccionar fotos de aves en Mac y Windows: valora las fotos, nombra la especie, escribe estrellas para Lightroom y puede mover archivos a carpetas por especie',
    pt: 'App gratuito para selecionar fotos de aves no Mac e no Windows: avalia as fotos, nomeia a espécie, grava estrelas para o Lightroom e pode mover arquivos para pastas por espécie',
    ar: 'تطبيق مجاني لفرز صور الطيور على ماك وويندوز: يقيّم الصور ويحدد النوع ويكتب نجوم Lightroom، وقد ينقل الملفات إلى مجلدات حسب النوع',
    ko: '사진을 평가하고 종을 식별해 Lightroom용 별점을 기록하는 Mac·Windows용 무료 조류 사진 선별 앱으로, 파일을 종별 폴더로 옮길 수 있음',
  },
  reviewSlug: 'superpicky-review',
  pqReview: { date: '2026-12-25', version: '5.0.2', versionSourceUrl: 'https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2' },
  verdict: 'Best for bird photographers with thousands of RAW files who want a free first-pass cull with Lightroom-readable ratings and keep backups; limited by file moving, no Intel Mac support in 5.0, an unsigned Windows installer, a non-commercial species model and unverified speed and accuracy figures.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub release v5.0.2 published 2026-12-25T13:32Z (target master)
  lastUpstreamUpdateSource: 'https://github.com/jamesphotography/SuperPicky/releases/tag/v5.0.2',
}
