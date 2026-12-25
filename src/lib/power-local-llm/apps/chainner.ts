// Local AI App Directory — chaiNNer (layer: image processing / AI upscaling; open-source node-based desktop app, GPL-3.0).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: chainner-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: chainner.app (home, download page with release notes), github.com/chaiNNer-org/chaiNNer (README, package.json, GitHub API, Releases v0.26.0 and v0.26.1,
// commits), chainner.app/privacy and /terms (404).
// Notes:
// - Locality 'local': inference runs on the user's CPU/GPU through PyTorch, NCNN, ONNX or TensorRT. The app downloads an isolated Python build and the chosen framework
//   packages on first start, and models come from the user (community models, e.g. OpenModelDB). No account or cloud service is named. No network capture, not tested.
// - Licence: GPL-3.0 (package.json "GPLv3", GitHub API spdx GPL-3.0). Free; Ko-fi donations.
// - The download page labels v0.26.1 "Alpha" (2026-10-27); GitHub marks it as a normal (not pre-release) release.
// - HQ: UNSET. No privacy policy, terms or imprint page (chainner.app/privacy, /terms return 404); community project maintained by an individual. Owner to decide.
// Last upstream update: 2026-11-02 (newest commit on main, Ukrainian translation; latest release v0.26.1 on 2026-10-27) -> 50 days, NOT stale (3-month rule).
// - No compare block: editing-upscaling has no comparison segment in compare-schema.ts.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chainner',
  name: 'chaiNNer',
  categories: ['editing-upscaling'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['PyTorch', 'NCNN', 'ONNX', 'TensorRT', 'OpenModelDB'],
  engine: 'builtin',
  license: 'GPL-3.0', // package.json + GitHub API, 2026-12-22
  price: 'free', // free and open source (chainner.app); Ko-fi donations
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // README: every framework has a CPU fallback; GPU strongly depends on the model
  stars: 6255, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['image'],
  url: 'chainner.app',
  storeLinks: {
    web: 'https://chainner.app',
    github: 'https://github.com/chaiNNer-org/chaiNNer',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'chainner.app/download and GitHub Releases v0.26.1 (2026-10-27): Windows installer .exe and portable .zip, macOS universal .dmg, Linux .deb, .rpm and portable .zip; the page says chaiNNer sets up its own Python environment on first start. Checked 2026-12-22.',
  lastUpstreamUpdate: '2026-11-02',
  lastUpstreamUpdateSource: 'https://github.com/chaiNNer-org/chaiNNer/commits/main',
  pqReview: { date: '2026-12-22', version: '0.26.1', versionSourceUrl: 'https://github.com/chaiNNer-org/chaiNNer/releases/tag/v0.26.1' },
  tagline: {
    en: 'Free, open-source node-based image editor (GPL-3.0) for chaining AI upscaling, face restoration, background removal and other steps into pipelines that run on your own GPU or CPU',
    de: 'Kostenloser, quelloffener knotenbasierter Bildeditor (GPL-3.0), mit dem sich KI-Hochskalierung, Gesichtsrestaurierung, Hintergrundentfernung und weitere Schritte zu Pipelines verketten lassen, die auf Ihrer eigenen GPU oder CPU laufen',
    fr: 'Éditeur d’images open source gratuit à nœuds (GPL-3.0) pour enchaîner upscaling par IA, restauration de visages, détourage et autres étapes en pipelines exécutés sur votre propre GPU ou CPU',
    ja: 'AIアップスケール、顔の復元、背景除去などをつないでパイプラインを作る、無料のオープンソース・ノードベース画像エディター（GPL-3.0）。自分のGPUやCPUで動きます',
    zh: '免费开源的节点式图像编辑器（GPL-3.0），可把 AI 放大、人脸修复、抠除背景等步骤串成流程，在你自己的 GPU 或 CPU 上运行',
    es: 'Editor de imágenes por nodos, gratuito y de código abierto (GPL-3.0), para encadenar escalado con IA, restauración de rostros, eliminación de fondo y otros pasos en flujos que se ejecutan en tu propia GPU o CPU',
    pt: 'Editor de imagens por nós, gratuito e de código aberto (GPL-3.0), para encadear ampliação com IA, restauração de rostos, remoção de fundo e outras etapas em fluxos que rodam na sua própria GPU ou CPU',
    ar: 'محرّر صور مجاني ومفتوح المصدر قائم على العُقد (GPL-3.0) لربط التكبير بالذكاء الاصطناعي وترميم الوجوه وإزالة الخلفية وخطوات أخرى في مسارات تعمل على وحدة GPU أو CPU الخاصة بك',
    ko: 'AI 업스케일, 얼굴 복원, 배경 제거 등 여러 단계를 이어 붙여 내 GPU나 CPU에서 실행하는 무료 오픈소스 노드 기반 이미지 편집기(GPL-3.0)',
  },
  reviewSlug: 'chainner-review',
  // Photo comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { upscaling: true, backgroundRemoval: true, batch: true },
  lastVerifiedDate: '2026-12-22',
}
