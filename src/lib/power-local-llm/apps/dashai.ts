// Local AI App Directory — dashAI (layer: no-code machine learning workbench with local generative models)
// Added 2026-12-25. Facts read 2026-12-25 from DashAISoftware/dashAI (README, release v0.11.0, update checker) and dash-ai.com (home, download, about, FAQ).
// HQ: unset. The About page calls it a University of Chile project, but no privacy policy or impressum exists (404).
// Last upstream update: release v0.11.0, 2026-11-06 (production branch head is the same day).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dashai',
  name: 'dashAI',
  categories: ['training-frameworks'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true },
  stars: 517,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'chat', 'docs', 'image'],
  url: 'dash-ai.com',
  storeLinks: { web: 'https://dash-ai.com/', github: 'https://github.com/DashAISoftware/dashAI' },
  installEffort: 'installer',
  installEvidence: 'Release v0.11.0 assets dashAI-0.11.0-x64-windows.exe, -arm-osx.dmg, -x64-linux.AppImage (checked 2026-12-25)',
  tagline: {
    en: 'Free no-code machine learning app from a University of Chile project: train, evaluate and chat with local models; installers are CPU only',
    de: 'Kostenlose No-Code-App für maschinelles Lernen aus der Universidad de Chile: trainieren, bewerten, mit lokalen Modellen chatten; Installer nur CPU',
    fr: 'Application gratuite de machine learning sans code issue de l’Université du Chili : entraîner, évaluer, discuter en local ; installateurs CPU seuls',
    ja: 'チリ大学のプロジェクトによる無料ノーコード機械学習アプリ。学習・評価・ローカルモデルとの対話に対応、インストーラーはCPU専用',
    zh: '智利大学项目推出的免费无代码机器学习应用：训练、评估并与本地模型对话；安装包仅用 CPU',
    es: 'App gratuita de machine learning sin código de un proyecto de la Universidad de Chile: entrena, evalúa y chatea en local; instaladores solo CPU',
    pt: 'App gratuito de machine learning sem código de um projeto da Universidade do Chile: treine, avalie e converse localmente; instaladores só CPU',
    ar: 'تطبيق مجاني للتعلم الآلي دون برمجة من مشروع بجامعة تشيلي: تدريب وتقييم ومحادثة نماذج محلية، والمثبّتات تعمل بالمعالج فقط',
    ko: '칠레대학교 프로젝트의 무료 노코드 머신러닝 앱: 학습, 평가, 로컬 모델 채팅; 설치 파일은 CPU 전용',
  },
  reviewSlug: 'dashai-review',
  pqReview: { date: '2026-12-25', version: '0.11.0', versionSourceUrl: 'https://github.com/DashAISoftware/dashAI/releases/tag/v0.11.0' },
  verdict: 'Best for students and researchers who want free no-code training and local models with data kept on their machine; limited by CPU-only installers that need AVX2, with GPU use requiring pip or Docker.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, cliTool: true, noCode: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-06',
  lastUpstreamUpdateSource: 'https://github.com/DashAISoftware/dashAI/releases/tag/v0.11.0',
}
