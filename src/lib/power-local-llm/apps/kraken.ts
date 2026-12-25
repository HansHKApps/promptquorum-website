// Local AI App Directory — Kraken (layer: OCR/HTR engine for historical and non-Latin documents)
// Added 2026-12-25 from the owner's batch intake. No maker outreach; no founder-review badge; not hands-on tested. Review: kraken-review.
// Facts read 2026-12-25 from kraken.re, github.com/mittagessen/kraken (README, releases 7.1-7.3, issues; Apache-2.0).
// Not the Kraken crypto exchange.
// HQ flag: NOT set. Academic project (EPHE, Université PSL per README); no privacy policy or impressum on kraken.re.
// Last upstream update: 2026-12-04 (release 7.3) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kraken',
  name: 'Kraken',
  categories: ['ocr-document-parsing'],
  interfaces: ['cli', 'library'],
  locality: 'local',
  platforms: ['mac', 'linux'], // installation guide: Linux and macOS (x64, ARM); Windows not listed
  worksWith: ['eScriptorium', 'OCR4all', 'OCR-D'],
  engine: 'builtin', // own recognition and segmentation models, downloaded separately
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true },
  stars: 1136, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'kraken.re',
  storeLinks: { web: 'https://kraken.re', github: 'https://github.com/mittagessen/kraken' },
  installEffort: 'one-command',
  installEvidence: 'Installation guide (read 2026-12-25): pipx install kraken (or pip install kraken); a model is then fetched with kraken get.',
  lastUpstreamUpdate: '2026-12-04',
  lastUpstreamUpdateSource: 'https://github.com/mittagessen/kraken/releases/tag/7.3',
  pqReview: { date: '2026-12-25', version: '7.3', versionSourceUrl: 'https://github.com/mittagessen/kraken/releases/tag/7.3' },
  compare: { inputFormats: 'Images, PDF (pdf extra)', outputFormats: ['ALTO', 'PageXML', 'abbyyXML', 'hOCR', 'Plain text'], ocr: true, boundingBoxes: true, languageBindings: 1 },
  verdict: 'Best for historical and non-Latin documents if you work on Linux or macOS in a terminal; models are downloaded separately and there is no Windows support listed.',
  tagline: {
    en: 'OCR engine for historical and non-Latin scripts; Linux and macOS, models downloaded separately',
    de: 'OCR-Engine für historische und nichtlateinische Schriften; Linux und macOS, Modelle werden separat geladen',
    fr: 'Moteur d’OCR pour écritures historiques et non latines ; Linux et macOS, modèles téléchargés à part',
    ja: '歴史資料や非ラテン文字向けのOCRエンジン。LinuxとmacOS対応、モデルは別途取得',
    zh: '面向历史文献和非拉丁文字的 OCR 引擎；支持 Linux 和 macOS，模型另行下载',
    es: 'Motor OCR para escrituras históricas y no latinas; Linux y macOS, los modelos se descargan aparte',
    pt: 'Motor de OCR para escritas históricas e não latinas; Linux e macOS, modelos baixados à parte',
    ar: 'محرك OCR للخطوط التاريخية وغير اللاتينية؛ على Linux وmacOS مع تنزيل النماذج منفصلة',
    ko: '역사 문헌과 비라틴 문자용 OCR 엔진. Linux·macOS 지원, 모델은 별도 다운로드',
  },
  reviewSlug: 'kraken-review',
  lastVerifiedDate: '2026-12-25',
}
