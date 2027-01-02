// Local AI App Directory — Roboflow Inference (layer: computer vision inference server)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against github.com/roboflow/inference (README, LICENSE, LICENSE.core, release v1.12.0, inference_cli, inference/core/env.py,
// managers/pingback.py, usage_tracking, app_bundles/osx).
// Re-checked 2027-01-01: release v1.13.0, server.py, env.py, LICENSE. Last upstream update: release v1.13.0, 2026-12-31 -> NOT stale.
// HQ: US — roboflow.com/terms gives Roboflow, Inc., Des Moines, IA 50309 (privacy page not read: the terms bar automated access).
// License: core Apache-2.0; models carry their own licences (some AGPL-3.0); inference/enterprise is under the Roboflow Enterprise License.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'roboflow-inference',
  name: 'Roboflow Inference',
  categories: ['inference-engines', 'vision-ocr'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'hybrid', // models run on own hardware; downloads, default pingbacks and optional hosted products use the maker's service
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // CPU and CUDA GPU images; README gives no single memory figure
  stars: 2528, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'image', 'build'],
  url: 'inference.roboflow.com',
  storeLinks: {
    web: 'https://inference.roboflow.com',
    github: 'https://github.com/roboflow/inference',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.13.0 lists Windows CPU and GPU installers and a macOS DMG; README gives pip install inference-cli + inference server start (Docker); checked 2027-01-01 (not downloaded, installed or run)',
  tagline: {
    en: 'Self-hosted computer vision server with an Apache-2.0 core; no login by default and reports to Roboflow unless switched off',
    de: 'Selbst gehosteter Computer-Vision-Server mit Apache-2.0-Kern; ab Werk ohne Anmeldung, meldet an Roboflow, bis man es abschaltet',
    fr: 'Serveur de vision auto-hébergé au cœur Apache-2.0 ; sans connexion par défaut, envoie des rapports à Roboflow sauf désactivation',
    ja: 'Apache-2.0の中核を持つセルフホスト型の画像認識サーバー。初期設定は認証なしで、停止しない限りRoboflowへ情報を送る',
    zh: '核心为 Apache-2.0 的自托管计算机视觉服务器；默认无需登录，且在关闭前会向 Roboflow 发送报告',
    es: 'Servidor de visión autoalojado con núcleo Apache-2.0; sin inicio de sesión por defecto y envía informes a Roboflow si no se desactiva',
    pt: 'Servidor de visão auto-hospedado com núcleo Apache-2.0; sem login por padrão e envia relatórios à Roboflow se não for desligado',
    ar: 'خادم رؤية حاسوبية تستضيفه بنفسك بنواة Apache-2.0؛ بلا تسجيل دخول افتراضيًا ويرسل تقارير إلى Roboflow ما لم توقفه',
    ko: 'Apache-2.0 핵심부를 갖춘 자체 호스팅 비전 서버. 기본값은 로그인 없음이며 끄지 않으면 Roboflow에 보고를 보냄',
  },
  reviewSlug: 'roboflow-inference-review',
  pqReview: { date: '2027-01-01', version: '1.13.0', versionSourceUrl: 'https://github.com/roboflow/inference/releases/tag/v1.13.0' },
  // nvidiaGpu/cpuInference: README and release installers; appleSilicon: macOS DMG built on an ARM64 runner (app_bundles/osx/README.md).
  compare: { nvidiaGpu: true, appleSilicon: true, cpuInference: true },
  verdict: 'Best for teams running vision models behind one HTTP interface on their own hardware; add authentication, decide on custom Python and reporting, and check each model licence first. Not tested by PromptQuorum.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/roboflow/inference/releases/tag/v1.13.0',
}
