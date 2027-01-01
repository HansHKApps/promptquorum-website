// Local AI App Directory — PictoPy (AOSSIE): free open-source desktop photo gallery with on-device recognition.
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against pictopy.aossie.org (home, privacy, terms, support) and AOSSIE-Org/PictoPy (README, docs, releases,
// model_registry.py). Stars 363 (GitHub API, 2027-01-01). Issue 1360 (open CORS, no auth) confirmed in main.py of v1.2.0, v1.3.0-beta and dev on 2027-01-01. Latest stable release named by the website: 1.2.0 (2026-07-16); GitHub "latest": 1.3.0-beta (2026-10-23).
// Last upstream update: 2026-12-18 = latest substantive commits on the default branch dev (later ones are docs only) -> not stale.
// HQ AU: the website terms name AOSSIE (Australian Open Source Software Innovation and Education); the support page calls it an Australian
// not-for-profit; privacy policy read (covers the website only); no impressum exists.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'pictopy',
  name: 'PictoPy',
  categories: ['photo-libraries', 'vision-ocr', 'local-search'],
  interfaces: ['desktop'],
  locality: 'local', // analysis on device; optional album sharing in 1.3.0-beta sends photos out (internet mode via localhost.run)
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin', // YOLOv11, FaceNet and optional SigLIP2 via ONNX Runtime
  license: 'GPL-3.0',
  price: 'free',
  hardware: null,
  stars: 363,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'pictopy.aossie.org',
  storeLinks: { web: 'https://pictopy.aossie.org', github: 'https://github.com/AOSSIE-Org/PictoPy' },
  installEffort: 'installer',
  installEvidence: 'Release assets x64-setup.exe, amd64.deb and aarch64.app.tar.gz (GitHub releases v1.2.0 and v1.3.0-beta); checked 2026-12-25',
  hqCountry: 'AU',
  hqCountrySource: 'https://pictopy.aossie.org/en/terms',
  tagline: {
    en: 'Free GPL-3.0 desktop photo gallery that groups faces, tags objects and searches your pictures with models that run on your computer',
    de: 'Kostenlose Desktop-Fotogalerie unter GPL-3.0, die Gesichter gruppiert, Objekte verschlagwortet und Fotos mit Modellen auf Ihrem Rechner durchsucht',
    fr: 'Galerie photo de bureau gratuite sous GPL-3.0 qui regroupe les visages, étiquette les objets et cherche vos images avec des modèles exécutés sur votre ordinateur',
    ja: '顔のグループ化、物体のタグ付け、写真検索を手元のパソコンのモデルで行う、GPL-3.0の無料デスクトップ写真ギャラリー',
    zh: '免费的 GPL-3.0 桌面相册，用本机运行的模型归类人脸、标记物体并搜索照片',
    es: 'Galería de fotos de escritorio gratuita con GPL-3.0 que agrupa caras, etiqueta objetos y busca tus fotos con modelos que se ejecutan en tu ordenador',
    pt: 'Galeria de fotos para desktop, gratuita sob GPL-3.0, que agrupa rostos, marca objetos e busca suas fotos com modelos que rodam no seu computador',
    ar: 'معرض صور مكتبي مجاني برخصة GPL-3.0 يجمع الوجوه ويوسم الأشياء ويبحث في صورك بنماذج تعمل على حاسوبك',
    ko: '내 컴퓨터에서 실행되는 모델로 얼굴을 묶고 사물에 태그를 달며 사진을 검색하는 GPL-3.0 무료 데스크톱 갤러리',
  },
  reviewSlug: 'pictopy-review',
  pqReview: { date: '2027-01-01', version: '1.3.0-beta', versionSourceUrl: 'https://github.com/AOSSIE-Org/PictoPy/releases' },
  compare: {  }, // vision-ocr segment attributes (OCR, multi-image prompts, local API) are not stated by the project
  verdict: 'Best for desktop users who want free on-device face and object search in their photos; limited by two differing current versions (1.2.0 on the website, 1.3.0-beta as the latest release), album sharing whose internet mode passes photos through a third-party relay, an open GitHub issue (1360) reporting that the local server accepts requests from any web origin without a login, and recognition quality PromptQuorum did not test.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/AOSSIE-Org/PictoPy/commits/dev',
}
