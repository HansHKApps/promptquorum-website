// Local AI App Directory — ilastik (layer: interactive machine-learning image segmentation desktop app)
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: ilastik.org (home, download, documentation/basics/installation, documentation/nn/nn, about,
// license, community, news 1.4.2), GitHub ilastik/ilastik (README, LICENSE, releases, commits). Downloads were not fetched or run.
// No privacy policy or imprint found on ilastik.org. Last upstream update: 2026-12-22 = latest substantive commit (GitHub API);
// latest releases 1.5.0b3 (beta, 2026-12-04) and 1.4.2 (stable, 2026-05-28) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ilastik',
  name: 'ilastik',
  categories: ['science-research', 'data-labeling'],
  interfaces: ['desktop', 'cli'], // headless operation is documented
  locality: 'local', // processing on the user's machine; optional model download and optional user-run remote server
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'GPL-2.0-or-later', // with a special exception for plugins/applets/workflows (LICENSE)
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // installation guide: at least 8 GB RAM; GPU builds are optional
  stars: 427, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'ilastik.org',
  storeLinks: {
    web: 'https://www.ilastik.org/download.html',
    github: 'https://github.com/ilastik/ilastik',
  },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'ilastik.org/download.html: ilastik-1.4.2-win64.exe (installer), ilastik-1.4.2-arm64-OSX.zip and -OSX.zip (app), Linux tar.bz2 started from a terminal; checked 2026-12-25 (files not downloaded)',
  hqCountry: 'DE',
  hqCountrySource: 'https://www.embl.org/sites/heidelberg/', // ilastik.org/about.html: developed by the ilastik team in the Kreshuk lab at EMBL; EMBL Heidelberg address, Germany
  tagline: {
    en: 'Free desktop toolkit that learns from your brush strokes to segment, classify, count and track objects in microscopy and other images',
    de: 'Kostenloses Desktop-Toolkit, das aus Ihren Pinselstrichen lernt, Objekte in Mikroskopie- und anderen Bildern zu segmentieren, zu zählen und zu verfolgen',
    fr: 'Boîte à outils de bureau gratuite qui apprend de vos coups de pinceau pour segmenter, classer, compter et suivre des objets dans des images',
    ja: 'ブラシの描き込みから学び、顕微鏡画像などの対象を分割・分類・計数・追跡する無料のデスクトップツール',
    zh: '免费的桌面工具包：从画笔标注中学习，对显微图像等中的目标进行分割、分类、计数和追踪',
    es: 'Herramienta de escritorio gratuita que aprende de tus pinceladas para segmentar, clasificar, contar y seguir objetos en imágenes',
    pt: 'Ferramenta de desktop gratuita que aprende com suas pinceladas a segmentar, classificar, contar e rastrear objetos em imagens',
    ar: 'أداة سطح مكتب مجانية تتعلم من ضربات فرشاتك لتقسيم الأجسام وتصنيفها وعدّها وتتبعها في صور المجهر وغيرها',
    ko: '붓 표시를 학습해 현미경 등 이미지 속 대상을 분할·분류·계수·추적하는 무료 데스크톱 도구',
  },
  reviewSlug: 'ilastik-review',
  pqReview: { date: '2026-12-25', version: '1.4.2', versionSourceUrl: 'https://www.ilastik.org/download.html' },
  // No compare segment exists for science-research or data-labeling in compare-schema.ts.
  verdict: 'Best for researchers who want example-based image segmentation on their own computer; limited by memory needs for large 3D data, GPU builds that only help neural-network workflows and no privacy policy found on its site.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, noCode: true, gpuAccel: true, trainOwn: true, pretrained: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // latest substantive commit on main (GitHub API 2026-12-25); latest release 1.5.0b3 2026-12-04
  lastUpstreamUpdateSource: 'https://github.com/ilastik/ilastik/commits/main',
}
