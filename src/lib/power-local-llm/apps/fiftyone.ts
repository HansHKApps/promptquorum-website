// Local AI App Directory — FiftyOne by Voxel51 (layer: self-run dataset curation, evaluation and ad hoc annotation for computer vision)
// Added 2026-12-25 (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-12-25: GitHub repository, README, releases, commits, security advisory, v1.22.1 source; docs.voxel51.com
// (annotation, FAQ, config, installation, CVAT and Label Studio integrations); voxel51.com pricing, privacy policy, terms, about page.
// Notes:
// - The tile describes open-source FiftyOne (Apache-2.0). The hosted and Enterprise Voxel51 platform is commercial.
// - fiftyone.ai redirects to docs.voxel51.com (same project).
// - HQ country US: privacy policy names Voxel51, INC, a Delaware corporation in Ann Arbor, MI.
// - No compare block: no comparison segment covers datasets or data labeling (compare-schema.ts).
// - Latest release 1.22.1 (2026-09-29); latest code commit seen 2026-10-17 -> NOT stale on 2026-12-25 (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'fiftyone',
  name: 'FiftyOne',
  categories: ['datasets-synthetic-data', 'data-labeling'],
  interfaces: ['web', 'library', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'external', // models come from external libraries (PyTorch, Hugging Face, Ultralytics)
  license: 'Apache-2.0', // open-source library; the Voxel51 platform is commercial
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no RAM or GPU minimum found in the installation docs
  stars: 11439,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'image'],
  url: 'fiftyone.ai',
  storeLinks: {
    github: 'https://github.com/voxel51/fiftyone',
    web: 'https://fiftyone.ai',
  },
  installEffort: 'one-command',
  installEvidence: 'README on 2026-12-25: `pip install fiftyone` with Python 3.10-3.13; the app then starts with `fiftyone quickstart`; no desktop installer.',
  tagline: {
    en: 'Open-source Python tool and browser app for curating and evaluating computer vision datasets; in-app labeling is meant for one-off edits.',
    de: 'Quelloffenes Python-Werkzeug mit Browser-App zum Kuratieren und Auswerten von Computer-Vision-Datensätzen; das Labeln ist für Einzelkorrekturen gedacht.',
    fr: 'Outil Python open source avec application web pour trier et évaluer des données de vision ; l’annotation intégrée sert aux retouches ponctuelles.',
    ja: 'ビジョン用データセットの整理と評価を行うオープンソースのPythonツールとブラウザアプリ。アプリ内のラベル編集は単発の修正向けです。',
    zh: '开源 Python 工具与浏览器应用，用于整理和评估计算机视觉数据集；应用内标注用于临时的单条修改。',
    es: 'Herramienta Python de código abierto con app en el navegador para depurar y evaluar datos de visión; el etiquetado integrado es para retoques puntuales.',
    pt: 'Ferramenta Python de código aberto com app no navegador para curar e avaliar dados de visão; a rotulagem interna é para ajustes pontuais.',
    ar: 'أداة Python مفتوحة المصدر مع تطبيق في المتصفح لتنقية بيانات الرؤية وتقييمها، والوسم داخل التطبيق مخصص للتعديلات العارضة.',
    ko: '컴퓨터 비전 데이터셋을 정리하고 평가하는 오픈소스 Python 도구와 브라우저 앱입니다. 앱 내 라벨 편집은 임시 수정용입니다.',
  },
  reviewSlug: 'fiftyone-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.22.1',
    versionSourceUrl: 'https://github.com/voxel51/fiftyone/releases/tag/v1.22.1',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://voxel51.com/privacy-policy',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-17', // last app code commit seen on main (GitHub, 2026-12-25); latest release 1.22.1 on 2026-09-29
  lastUpstreamUpdateSource: 'https://github.com/voxel51/fiftyone/commits/main',
}
