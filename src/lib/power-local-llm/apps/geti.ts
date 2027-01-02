// Local AI App Directory — Geti (open-edge-platform/geti, Intel): annotate, train and run computer vision models locally.
// Added 2027-01-02. No maker outreach, no founder badge. NOT hands-on tested.
// Facts read 2027-01-02: repository README, application/docs/install.md, release app/v3.4.0, Intel Simplified Software License.
// Source is Apache-2.0; the Windows MSIX app is under the Intel Simplified Software License; some optional models are AGPL-3.0.
// No UI languages stated. HQ US: the Windows app licence names US and Delaware law; Intel Corporation.
// Last upstream update: 2026-12-31 (code commit on develop; app release v3.4.0 2026-12-29).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'geti',
  name: 'Geti',
  categories: ['data-labeling', 'training-frameworks'],
  interfaces: ['desktop', 'web', 'library'],
  locality: 'local',
  platforms: ['win', 'linux', 'selfhosted'],
  worksWith: ['OpenVINO', 'PyTorch', 'NVIDIA CUDA', 'Intel XPU'],
  engine: 'builtin',
  license: 'Apache-2.0 (source); Intel Simplified Software License (Windows app)',
  price: 'free',
  hardware: {
    ramGb: 16,
    vramGb: null,
    cpuOnly: true,
  },
  stars: 1407,
  uses: ['build', 'image'],
  url: 'docs.geti.intel.com',
  storeLinks: {
    web: 'https://docs.geti.intel.com',
    github: 'https://github.com/open-edge-platform/geti',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'Install guide links MSIX packages 3.4.0 for CPU, Intel XPU and NVIDIA CUDA; Linux uses Docker or an install script; checked 2027-01-02 (not run)',
  pqReview: {
    date: '2027-01-02',
    version: '3.4.0',
    versionSourceUrl: 'https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0',
  },
  compare: {
    labelImages: true,
    labelVideo: true,
    autoLabel: true,
    dockerDeploy: true,
    desktopApp: true,
    noCode: true,
    pythonLibrary: true,
    webUi: true,
    multiGpu: true,
  },
  verdict: 'Best for teams that want to label, train and deploy vision models on their own hardware; it has no built-in login, and PromptQuorum has not tested it.',
  smallestLlm: {
    basis: 'not-applicable',
    sourceUrl: 'https://github.com/open-edge-platform/geti',
    readDate: '2027-01-02',
  },
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/open-edge-platform/geti/commits/develop',
  hqCountry: 'US',
  hqCountrySource: 'https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt',
  addedDate: '2027-01-02',
  status: 'listed',
  reviewSlug: 'geti-review',
  lastVerifiedDate: '2027-01-02',
  tagline: {
    en: 'Open-source app from Intel to label, train and run computer vision models on your own PC or server',
    de: 'Open-Source-App von Intel zum Labeln, Trainieren und Ausführen von Bilderkennungsmodellen auf eigener Hardware',
    fr: 'Application libre d’Intel pour annoter, entraîner et exécuter des modèles de vision sur votre matériel',
    es: 'App de código abierto de Intel para etiquetar, entrenar y ejecutar modelos de visión en tu propio equipo',
    pt: 'App de código aberto da Intel para rotular, treinar e executar modelos de visão no seu próprio computador',
    ja: '画像認識モデルのラベル付け・学習・実行を自分の機材で行う、Intelのオープンソースアプリ',
    zh: 'Intel 开源应用，在自有硬件上标注、训练并运行计算机视觉模型',
    ar: 'تطبيق مفتوح المصدر من Intel لوسم الصور وتدريب نماذج الرؤية وتشغيلها على عتادك',
    ko: '내 장비에서 이미지 라벨링, 학습, 실행까지 하는 Intel의 오픈 소스 컴퓨터 비전 앱',
  },
}
