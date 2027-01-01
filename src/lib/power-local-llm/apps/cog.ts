// Local AI App Directory — Cog (layer: model packaging and local serving in containers) by Replicate
// Added 2026-12-25 (app intake batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: cog.run, github.com/replicate/cog (README, LICENSE Apache-2.0, docs, update check
// source, releases, commits) and replicate.com/privacy (Replicate, LLC., San Francisco, CA). Nothing installed or tested.
// Last upstream update: 2026-11-23 (newest commit on main; latest release v0.23.1 of 2026-10-20), read 2027-01-01 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cog',
  name: 'Cog',
  categories: ['inference-engines'],
  interfaces: ['cli', 'library'],
  locality: 'local', // builds and runs on the user's own Docker host; pushing to a registry is optional
  platforms: ['mac', 'linux', 'win'], // Windows 11 through WSL 2 only
  worksWith: ['Docker', 'PyTorch'],
  engine: 'external', // the model and framework come from the user
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 9501,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'cog.run',
  storeLinks: {
    web: 'https://cog.run',
    github: 'https://github.com/replicate/cog',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README: Docker is required first, then `brew install replicate/tap/cog` or the install script, then cog.yaml and a Python runner; checked 2026-12-25',
  hqCountry: 'US',
  hqCountrySource: 'https://replicate.com/privacy',
  tagline: {
    en: 'Command-line tool that packages a machine learning model into a Docker image with an HTTP prediction API',
    de: 'Kommandozeilen-Werkzeug, das ein Modell für maschinelles Lernen als Docker-Image mit HTTP-API verpackt',
    fr: 'Outil en ligne de commande qui emballe un modèle d’apprentissage automatique en image Docker avec API HTTP',
    ja: '機械学習モデルをHTTP推論API付きのDockerイメージにまとめるコマンドラインツール',
    zh: '把机器学习模型打包成带 HTTP 预测接口的 Docker 镜像的命令行工具',
    es: 'Herramienta de línea de comandos que empaqueta un modelo en una imagen Docker con API HTTP de predicción',
    pt: 'Ferramenta de linha de comando que empacota um modelo em uma imagem Docker com API HTTP de previsão',
    ar: 'أداة سطر أوامر تغلّف نموذج تعلم آلة في صورة Docker مع واجهة HTTP للتنبؤ',
    ko: '머신러닝 모델을 HTTP 예측 API가 있는 Docker 이미지로 묶는 명령줄 도구',
  },
  reviewSlug: 'cog-review',
  pqReview: { date: '2026-12-25', version: '0.23.1', versionSourceUrl: 'https://github.com/replicate/cog/releases/tag/v0.23.1' },
  compare: { nvidiaGpu: true, cpuInference: true },
  verdict: 'Best for developers who have their own model code and want a repeatable container with an HTTP API; limited by a Docker requirement, no native Windows support, an update check that is on until disabled and no login described for the model server. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-23', // newest commit on main, read 2027-01-01
  lastUpstreamUpdateSource: 'https://github.com/replicate/cog/commits/main',
}
