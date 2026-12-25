// Local AI App Directory — DeepTutor (layer: self-hosted AI tutoring workspace)
// Added 2026-12-25 (owner's list). Official website deeptutor.info; repository HKUDS/DeepTutor.
// Facts verified 2026-12-25 against deeptutor.info, README, apps/desktop/README.md, release notes v1.7.4 / v1.7.7, provider_registry.py.
// Desktop app is labelled "Preview" by the project, so installEffort follows the Docker one-command path. No compare segment for tutors.
// HQ: GitHub organisation HKUDS (the maintainer group's own profile) gives location "Hong Kong".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'deeptutor',
  name: 'DeepTutor',
  categories: ['tutors-learning', 'education'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // app and data on your machine; model local via Ollama/LM Studio/vLLM or cloud provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 69168,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'deeptutor.info',
  storeLinks: {
    web: 'https://deeptutor.info',
    github: 'https://github.com/HKUDS/DeepTutor',
  },
  installEffort: 'one-command',
  installEvidence: 'README "Docker — Fastest Full-App Trial": one docker run command (ghcr.io/hkuds/deeptutor); release v1.7.7 also ships DMG/EXE/AppImage/deb but the README labels the desktop app a preview; checked 2026-12-25',
  hqCountry: 'HK',
  hqCountrySource: 'https://github.com/HKUDS',
  tagline: {
    en: 'Open-source AI tutoring workspace with chat, quizzes, research and study paths over your own material; local or cloud models',
    de: 'Quelloffener KI-Lernbereich mit Chat, Quiz, Recherche und Lernpfaden zu eigenem Material; lokale oder Cloud-Modelle',
    fr: 'Espace de tutorat IA open source : chat, quiz, recherche et parcours sur vos documents, avec modèles locaux ou cloud',
    ja: '自分の教材で対話、クイズ、調査、学習パスが使えるオープンソースのAIチューター。ローカルかクラウドのモデルを利用',
    zh: '开源 AI 辅导工作区，基于你的资料提供对话、测验、研究和学习路径，支持本地或云端模型',
    es: 'Espacio de tutoría con IA de código abierto: chat, cuestionarios, investigación y rutas sobre tu material, con modelos locales o en la nube',
    pt: 'Ambiente de tutoria com IA de código aberto: chat, quizzes, pesquisa e trilhas sobre seu material, com modelos locais ou na nuvem',
    ar: 'مساحة تعليم مفتوحة المصدر بالذكاء الاصطناعي: دردشة واختبارات وبحث ومسارات على موادك، بنماذج محلية أو سحابية',
    ko: '내 자료로 대화, 퀴즈, 조사, 학습 경로를 제공하는 오픈소스 AI 튜터. 로컬 또는 클라우드 모델 지원',
  },
  reviewSlug: 'deeptutor-review',
  pqReview: { date: '2026-12-25', version: '1.7.7', versionSourceUrl: 'https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7' },
  verdict: 'Best for learners and teachers who can run Docker or Python and want a tutor over their own material with a local model; limited by a preview desktop app (unsigned on Windows) and sign-in that is off until you enable it.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13', // release v1.7.7 (published 2026-12-13 UTC) -> NOT stale
  lastUpstreamUpdateSource: 'https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7',
}
