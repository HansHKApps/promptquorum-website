// Local AI App Directory — Cellpose (layer: deep-learning cell and nucleus segmentation, GUI + CLI + Python library)
// Added 2026-12-25 at the operator's request. No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: GitHub MouseLand/cellpose (README, LICENSE, setup.py, docs, releases, commits, issues 1468 and 1510,
// cellpose/models.py and gui/gui.py), cellpose.org, cellpose.readthedocs.io, huggingface.co/mouseland/cellpose-sam, janelia.org lab page.
// Nothing installed or run. No privacy policy or imprint found for Cellpose (cellpose.org/privacy and /impressum are 404).
// Last upstream update: 2026-12-22 = release v4.3 (also on PyPI) and latest commit on main -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cellpose',
  name: 'Cellpose',
  categories: ['science-research', 'data-labeling'],
  interfaces: ['desktop', 'cli', 'library'],
  locality: 'local', // local install processes images on the user's machine; model weights are downloaded on first use; the web demos are server-side
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'BSD-3-Clause', // code; README: models are trained on CC-BY-NC data
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // docs: at least 8 GB RAM, 16-32 GB for large images and 3D; GPU optional
  stars: 2491, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'cellpose.org',
  storeLinks: {
    web: 'https://www.cellpose.org',
    github: 'https://github.com/MouseLand/cellpose',
  },
  installEffort: 'one-command',
  installEvidence: 'README (2026-12-25): "python -m pip install cellpose[gui]" (Python 3.8+ required); GitHub release v4.3 has no assets; the executables the README links are for Cellpose 1.0 and were not counted',
  hqCountry: 'US',
  hqCountrySource: 'https://www.janelia.org/lab/stringer-lab', // no privacy policy or imprint exists; LICENSE: Howard Hughes Medical Institute; lab address Ashburn, Virginia
  tagline: {
    en: 'Free deep-learning software that outlines cells and nuclei in microscopy images on your own computer, with a GUI for correcting and fine-tuning',
    de: 'Kostenlose Deep-Learning-Software, die Zellen und Zellkerne in Mikroskopiebildern auf Ihrem Rechner umrandet, mit GUI zum Korrigieren und Nachtrainieren',
    fr: "Logiciel gratuit d'apprentissage profond qui détoure cellules et noyaux sur votre ordinateur, avec une interface pour corriger et affiner les modèles",
    ja: '顕微鏡画像の細胞と核を手元のコンピュータで輪郭抽出し、GUIで修正と追加学習もできる無料の深層学習ソフト',
    zh: '免费深度学习软件，在本机勾画显微图像中的细胞和细胞核，并可通过图形界面修正和微调模型',
    es: 'Software gratuito de aprendizaje profundo que delimita células y núcleos en tu equipo, con interfaz para corregir y ajustar modelos',
    pt: 'Software gratuito de aprendizado profundo que contorna células e núcleos no seu computador, com interface para corrigir e ajustar modelos',
    ar: 'برنامج تعلم عميق مجاني يحدد الخلايا والأنوية في صور المجهر على جهازك، مع واجهة رسومية للتصحيح وإعادة التدريب',
    ko: '현미경 이미지의 세포와 핵 윤곽을 내 컴퓨터에서 추출하고 GUI로 수정·미세조정하는 무료 딥러닝 소프트웨어',
  },
  reviewSlug: 'cellpose-review',
  pqReview: { date: '2026-12-25', version: '4.3', versionSourceUrl: 'https://github.com/MouseLand/cellpose/releases/tag/v4.3' },
  // No compare segment exists for science-research or data-labeling in compare-schema.ts.
  verdict: 'Best for researchers who want ready-trained cell and nucleus segmentation on their own computer; limited by a Python-based install, memory needs for large images and an unsettled commercial-use question around models trained on CC-BY-NC data.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, pythonLibrary: true, gpuAccel: true, trainOwn: true, pretrained: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22', // release v4.3 and latest commit on main (GitHub API 2026-12-25)
  lastUpstreamUpdateSource: 'https://github.com/MouseLand/cellpose/releases/tag/v4.3',
}
