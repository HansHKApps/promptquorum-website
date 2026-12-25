// Local AI App Directory — openGym (open-source gym tracker with an optional bring-your-own-model AI coach)
// Added 2026-12-25. No maker outreach; no founder badge. No pictures (owner rule 2026-12-25).
// Verified 2026-12-25 against opengym.ch, opengym.ch/privacy (controller: Duarte Santos, Switzerland), the README, docs/AI_COACH.md,
// docs/MOBILE.md and GitHub releases/commits. Latest release v1.4.7 (2026-12-13) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'opengym',
  name: 'openGym',
  categories: ['health-wellness'],
  interfaces: ['mobile', 'web'],
  locality: 'hybrid', // log stays on the phone or own server; the optional coach can use a cloud provider or a local endpoint (Ollama)
  platforms: ['ios', 'android', 'watchos', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio'],
  engine: 'external',
  license: 'AGPL-3.0 (exercise media licensed separately)',
  price: 'free',
  hardware: null,
  stars: 27666, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'opengym.ch',
  storeLinks: {
    web: 'https://opengym.ch',
    appStore: 'https://apps.apple.com/app/id6822275400',
    github: 'https://github.com/DuarteSantos8/openGym',
  },
  installEffort: 'installer',
  installOn: ['ios', 'android'],
  installEvidence: 'README: App Store (iPhone, iPad, Apple Watch) and signed APK assets on release v1.4.7 (openGym-1.4.7.apk and others); self-hosting uses Docker Compose; checked 2026-12-25',
  tagline: {
    en: 'Free open-source gym and body-weight tracker for phone or your own server, with an optional AI coach that also works with Ollama',
    de: 'Kostenloser Open-Source-Trainingstracker für Handy oder eigenen Server, mit optionalem KI-Coach, der auch mit Ollama läuft',
    es: 'Registro de gimnasio gratuito y de código abierto para móvil o servidor propio, con entrenador de IA opcional compatible con Ollama',
    fr: 'Carnet d’entraînement libre et gratuit sur mobile ou votre serveur, avec coach IA optionnel compatible Ollama',
    ja: 'スマホや自前サーバーで使える無料のオープンソース筋トレ記録。OllamaにもつながるAIコーチは任意',
    pt: 'Diário de treino gratuito e de código aberto no celular ou no seu servidor, com treinador de IA opcional compatível com Ollama',
    ar: 'سجل تمارين مجاني مفتوح المصدر على الهاتف أو خادمك، مع مدرب ذكاء اصطناعي اختياري يعمل أيضًا مع Ollama',
    zh: '免费开源的力量训练与体重记录应用，可用手机或自建服务器，可选 AI 教练支持 Ollama',
    ko: '휴대폰이나 내 서버에서 쓰는 무료 오픈소스 운동 기록 앱, Ollama도 연결되는 선택형 AI 코치',
  },
  hqCountry: 'CH',
  hqCountrySource: 'https://opengym.ch/privacy', // "Duarte Santos, Switzerland ... controller"
  reviewSlug: 'opengym-review',
  pqReview: { date: '2026-12-25', version: '1.4.7', versionSourceUrl: 'https://github.com/DuarteSantos8/openGym/releases' },
  verdict: 'Best for lifters who want a free workout log on their phone or own server, with AI optional; limited by separately licensed exercise media, Docker and HTTPS for self-hosting and training data leaving the device when a cloud coach is used; not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13', // release v1.4.7 and last commit on main
  lastUpstreamUpdateSource: 'https://github.com/DuarteSantos8/openGym/releases',
}
