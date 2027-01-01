// Local AI App Directory — X-AnyLabeling by CVHub (layer: desktop data annotation tool with AI pre-labeling)
// Added 2027-01-01 (intake from the owner's candidate list). No maker outreach, no founder badge. No hands-on test.
// Facts read 2027-01-01 from xanylabeling.com, the CVHub520/X-AnyLabeling repository (README, docs/en: get_started, chatbot,
// document_parser, user_guide; app.py, update_checker.py) and the GitHub release v4.3.5.
// Locality hybrid: labeling runs locally; optional cloud chat providers, and the document parser's recommended mode is the official PaddleOCR API.
// No HQ flag: /privacy, /about and /terms return 404; the site footer shows an ICP filing number only.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'x-anylabeling',
  name: 'X-AnyLabeling',
  categories: ['data-labeling'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'OpenAI', 'Gemini', 'DeepSeek', 'Qwen', 'PaddleOCR'],
  engine: 'both', // built-in local inference plus optional remote services
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 11248, // GitHub API 2027-01-01
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['build', 'image'],
  url: 'xanylabeling.com',
  storeLinks: {
    web: 'https://xanylabeling.com',
    github: 'https://github.com/CVHub520/X-AnyLabeling',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v4.3.5 on 2027-01-01: Windows Setup.exe (CPU, CUDA 11/12/13), macOS arm64 and x86_64 .dmg marked unsigned, Linux binaries.',
  tagline: {
    en: 'Free open-source desktop app that pre-labels images and video with YOLO, SAM and OCR models for you to review',
    de: 'Kostenlose Open-Source-Desktop-App, die Bilder und Videos mit YOLO-, SAM- und OCR-Modellen vorlabelt, damit Sie nur prüfen',
    fr: 'Application de bureau libre et gratuite qui préannote images et vidéos avec des modèles YOLO, SAM et OCR, à vous de vérifier',
    ja: 'YOLO、SAM、OCRモデルで画像や動画に事前ラベルを付け、人が確認する無料のオープンソースデスクトップアプリ',
    zh: '免费开源桌面应用，用 YOLO、SAM 和 OCR 模型为图像和视频预标注，再由人工复核',
    es: 'App de escritorio gratuita y de código abierto que preetiqueta imágenes y vídeo con modelos YOLO, SAM y OCR para que tú revises',
    pt: 'App de desktop gratuito e de código aberto que pré-rotula imagens e vídeos com modelos YOLO, SAM e OCR para você revisar',
    ar: 'تطبيق مكتبي مجاني مفتوح المصدر يضع وسوماً أولية على الصور والفيديو بنماذج YOLO وSAM وOCR لتراجعها بنفسك',
    ko: 'YOLO, SAM, OCR 모델로 이미지와 동영상에 먼저 라벨을 붙이고 사람이 검토하는 무료 오픈 소스 데스크톱 앱',
  },
  reviewSlug: 'x-anylabeling-review',
  pqReview: { date: '2027-01-01', version: '4.3.5', versionSourceUrl: 'https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5' },
  verdict: 'Fits people who label images, video or point clouds on their own machine and want ready models to draft the work; macOS builds are unsigned, some features need a source install, and PromptQuorum has not tested it.',
  compare: { labelImages: true, labelVideo: true, labelText: true, autoLabel: true, desktopApp: true },
  menuLanguages: { codes: ['en', 'zh-Hans', 'ja', 'ko'], sourceUrl: 'https://github.com/CVHub520/X-AnyLabeling#readme', readDate: '2027-01-01' },
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama'], sourceUrl: 'https://github.com/CVHub520/X-AnyLabeling/blob/main/docs/en/chatbot.md', readDate: '2027-01-01' },
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-21', // last feature commit; release v4.3.5 on 2026-12-19, later commit is docs only
  lastUpstreamUpdateSource: 'https://github.com/CVHub520/X-AnyLabeling/commits/main',
}
