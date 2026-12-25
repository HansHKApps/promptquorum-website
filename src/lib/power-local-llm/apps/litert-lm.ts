// Local AI App Directory — LiteRT-LM by Google (layer: on-device LLM inference runtime + CLI)
// Added 2026-12-25 (app intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts read 2026-12-25 from developers.google.com/edge/litert-lm (ai.google.dev redirects there), the google-ai-edge/LiteRT-LM
// README, serve command source and release v0.21.0 (2026-12-17).
// HQ US: Google privacy policy names Google LLC, Mountain View, as data controller (policies.google.com/privacy).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'litert-lm',
  name: 'LiteRT-LM',
  categories: ['inference-engines'],
  interfaces: ['cli', 'library'],
  exposesApi: true,
  locality: 'local',
  platforms: ['mac', 'win', 'linux', 'android', 'ios', 'web', 'rpi'],
  worksWith: ['Hugging Face', 'OpenAI-compatible clients'],
  engine: 'library',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 7268, // github.com/google-ai-edge/LiteRT-LM, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'serve', 'phone'],
  url: 'ai.google.dev/edge/litert-lm',
  storeLinks: {
    web: 'https://ai.google.dev/edge/litert-lm',
    github: 'https://github.com/google-ai-edge/LiteRT-LM',
  },
  installEffort: 'one-command',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'README "uv tool install litert-lm" and CLI guide (uv / pip); read 2026-12-25',
  tagline: {
    en: 'Google’s open-source runtime for .litertlm models on phones, desktops and Raspberry Pi, with a CLI and local API server',
    de: 'Googles quelloffene Laufzeit für .litertlm-Modelle auf Handy, Desktop und Raspberry Pi, mit CLI und lokalem API-Server',
    fr: 'Moteur open source de Google pour modèles .litertlm sur téléphone, ordinateur et Raspberry Pi, avec CLI et serveur API local',
    ja: 'スマホ・PC・Raspberry Piで.litertlmモデルを動かすGoogleの公開実行環境。CLIとローカルAPIサーバー付き',
    zh: 'Google 开源的 .litertlm 模型运行引擎，支持手机、电脑和树莓派，附带 CLI 与本地 API 服务器',
    es: 'Motor abierto de Google para modelos .litertlm en móvil, escritorio y Raspberry Pi, con CLI y servidor API local',
    pt: 'Motor aberto do Google para modelos .litertlm em celular, desktop e Raspberry Pi, com CLI e servidor de API local',
    ar: 'محرك مفتوح المصدر من Google لنماذج .litertlm على الهاتف والحاسوب وRaspberry Pi مع CLI وخادم API محلي',
    ko: '휴대전화·데스크톱·Raspberry Pi에서 .litertlm 모델을 실행하는 Google의 공개 엔진. CLI와 로컬 API 서버 제공',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://policies.google.com/privacy',
  reviewSlug: 'litert-lm-review',
  pqReview: { date: '2026-12-25', version: 'v0.21.0', versionSourceUrl: 'https://github.com/google-ai-edge/LiteRT-LM/releases/tag/v0.21.0' },
  compare: { openaiApi: true, nvidiaGpu: true, appleSilicon: true, cpuInference: true }, // overview benchmark table + serve command; AMD not stated
  verdict: 'Best for developers shipping on-device models across Android, iOS, web and desktop; limited to the .litertlm format and not a ready-made chat app.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-21', // newest substantive commit on main; latest release v0.21.0 is 2026-12-17
  lastUpstreamUpdateSource: 'https://github.com/google-ai-edge/LiteRT-LM/commits/main',
}
