// Local AI App Directory — MTPLX (layer: inference server, Apple Silicon)
// Added 2026-12-18. Facts from mtplx.com and github.com/youssofal/MTPLX (README, releases, LICENSE, NOTICE), read 2026-12-18; no hands-on testing.
// No privacy policy found. hqCountry GB: maintainer's GitHub location is London; owner decided 2026-12-18.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mtplx',
  name: 'MTPLX',
  categories: ['inference-engines'],
  interfaces: ['desktop', 'cli'],
  exposesApi: true,
  locality: 'local',
  platforms: ['mac'], // Apple Silicon, macOS 14+
  worksWith: ['Claude Code', 'Codex', 'OpenCode'],
  engine: 'builtin',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: false, variesByModel: true },
  stars: 3040, // GitHub API, 2026-12-18
  addedDate: '2026-12-18',
  status: 'listed',
  uses: ['serve', 'code', 'chat'],
  url: 'mtplx.com',
  hqCountry: 'GB',
  hqCountrySource: 'https://github.com/youssofal',
  storeLinks: { web: 'https://mtplx.com', github: 'https://github.com/youssofal/MTPLX' },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v3.1.0 ships MTPLX-3.1.0.dmg; README also lists brew and pip. checked 2026-12-18',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/youssofal/MTPLX/releases',
  pqReview: { date: '2026-12-18', version: '3.1.0', versionSourceUrl: 'https://github.com/youssofal/MTPLX/releases' },
  compare: { openaiApi: true, appleSilicon: true },
  tagline: {
    "en": "Mac app and CLI that runs open models on Apple Silicon with multi-token prediction and a local OpenAI-compatible server",
    "de": "Mac-App und CLI, die offene Modelle auf Apple Silicon mit Multi-Token-Vorhersage und lokalem OpenAI-kompatiblem Server ausführt",
    "fr": "Application Mac et CLI qui exécute des modèles ouverts sur Apple Silicon avec prédiction multi-tokens et serveur local compatible OpenAI",
    "ja": "マルチトークン予測とOpenAI互換のローカルサーバーで、Apple Silicon上でオープンモデルを動かすMacアプリ兼CLI",
    "zh": "在Apple Silicon上运行开放模型的Mac应用和命令行工具，支持多token预测和兼容OpenAI的本地服务器",
    "es": "App para Mac y CLI que ejecuta modelos abiertos en Apple Silicon con predicción de varios tokens y servidor local compatible con OpenAI",
    "pt": "App para Mac e CLI que roda modelos abertos no Apple Silicon com previsão de vários tokens e servidor local compatível com OpenAI",
    "ar": "تطبيق Mac وأداة CLI لتشغيل النماذج المفتوحة على Apple Silicon مع تنبؤ متعدد الرموز وخادم محلي متوافق مع OpenAI",
    "ko": "다중 토큰 예측과 OpenAI 호환 로컬 서버로 Apple Silicon에서 오픈 모델을 실행하는 Mac 앱 겸 CLI"
  },
  reviewSlug: 'mtplx-review',
  lastVerifiedDate: '2026-12-18',
}
