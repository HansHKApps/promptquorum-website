// Local AI App Directory — Pocket Tank (virtual aquarium run by a tiny language model on an ESP32-S3 board)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: pocket-tank-review.
// Facts read 2026-12-25 from github.com/mediacutlet/pocket-tank (README, LICENSE, NOTICE, releases) and pocketank.com.
// It runs on the board, not on a computer OS: platforms/installOn list the computers that can flash it from the browser installer.
// HQ: no flag (privacy page names StratoBuilds, no country; no terms or impressum page).
// Last upstream update: 2026-12-17 (release v0.4.5) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pocket-tank',
  name: 'Pocket Tank',
  categories: ['edge-embedded', 'experimental-concepts'],
  interfaces: ['web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: [],
  engine: 'builtin',
  license: 'PolyForm-Noncommercial-1.0.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 512, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'pocketank.com',
  storeLinks: { web: 'https://pocketank.com', github: 'https://github.com/mediacutlet/pocket-tank' },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: pocketank.com/install flashes a supported Waveshare ESP32-S3 board from Chrome or Edge on a computer over USB; no toolchain needed.',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5',
  pqReview: { date: '2026-12-25', version: '0.4.5', versionSourceUrl: 'https://github.com/mediacutlet/pocket-tank/releases/tag/v0.4.5' },
  verdict: 'Best for makers who want a finished example of a small model on a microcontroller; limited to supported Waveshare boards and noncommercial use, and it cannot chat.',
  tagline: {
    en: 'Virtual fish tank on an ESP32-S3 board, steered by a 14M-parameter language model',
    de: 'Virtuelles Aquarium auf einem ESP32-S3-Board, gesteuert von einem Sprachmodell mit 14 Mio. Parametern',
    fr: 'Aquarium virtuel sur carte ESP32-S3, dirigé par un modèle de langage de 14 millions de paramètres',
    es: 'Acuario virtual en una placa ESP32-S3, dirigido por un modelo de lenguaje de 14 millones de parámetros',
    pt: 'Aquário virtual em placa ESP32-S3, guiado por um modelo de linguagem de 14 milhões de parâmetros',
    ja: 'ESP32-S3ボードのバーチャル水槽。1400万パラメータの言語モデルが魚を動かす',
    zh: 'ESP32-S3 开发板上的虚拟鱼缸，由 1400 万参数语言模型控制',
    ar: 'حوض سمك افتراضي على لوحة ESP32-S3 يوجّهه نموذج لغوي من 14 مليون معامل',
    ko: 'ESP32-S3 보드의 가상 어항. 1,400만 파라미터 언어 모델이 물고기를 움직임',
  },
  reviewSlug: 'pocket-tank-review',
  lastVerifiedDate: '2026-12-25',
}
