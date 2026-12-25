// Local AI App Directory — NeoMind (layer: edge AI and IoT platform; local LLM/VLM runtime next to an MQTT broker, dashboards and rules)
// Added 2026-12-25 in the app intake batch. No maker outreach; no founder badge. All facts read 2026-12-25 from camthink.ai/product/neomind,
// wiki.camthink.ai (install-setup), github.com/camthink-ai/NeoMind (README, v1.5.4 release assets), camthink.ai/privacy-policy — no hands-on testing.
// HQ CN: privacy policy names CamThink Technology Co., Ltd., Building C09, Software Park Phase III, Xiamen, Fujian, China.
// The maker's own benchmark leaderboard (README) is deliberately not quoted anywhere.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'neomind',
  name: 'NeoMind',
  categories: ['smart-home-ai'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'local', // README/product page: bundled llama.cpp runtime, offline capable; cloud models and notification channels are optional
  platforms: ['mac', 'win', 'linux'], // README: macOS Apple Silicon dmg, Windows x64 msi/exe, Linux x64/arm64 AppImage/deb/rpm; Intel Mac and Windows ARM need a source build (wiki)
  worksWith: ['Ollama', 'llama.cpp', 'OpenAI', 'Anthropic', 'Home Assistant', 'MQTT'], // README: local llama.cpp/Ollama or cloud backends; Home Assistant bridge extension; embedded MQTT broker
  engine: 'both', // bundled llama.cpp runtime plus external Ollama / cloud backends
  license: 'Apache-2.0', // README badge, GitHub API spdx Apache-2.0, read 2026-12-25
  price: 'free',
  hardware: { ramGb: 3, vramGb: null, cpuOnly: true, variesByModel: true }, // product page: default 1.7B model about 3 GB RAM, no GPU or Ollama required (maker claim)
  stars: 71, // github.com/camthink-ai/NeoMind via GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'serve'],
  exposesApi: true, // REST API on port 9375 with OpenAPI docs at /api/docs
  url: 'camthink.ai/product/neomind',
  storeLinks: {
    github: 'https://github.com/camthink-ai/NeoMind',
    web: 'https://www.camthink.ai/product/neomind/',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v1.5.4 ships NeoMind_1.5.4_x64-setup.exe, NeoMind_1.5.4_x64_en-US.msi, NeoMind_1.5.4_aarch64.dmg, AppImages for Linux amd64 and aarch64, deb and rpm packages and server tarballs; the wiki notes macOS Gatekeeper may block the first launch; the README also offers a one-line server install script and a Docker image (camthink/neomind)',
  tagline: {
    en: 'Free Apache-2.0 edge AI and IoT platform: local language model, MQTT broker, dashboards and rules in one desktop app or server',
    de: 'Kostenlose Edge-KI- und IoT-Plattform unter Apache-2.0: lokales Sprachmodell, MQTT-Broker, Dashboards und Regeln in einer Desktop-App oder einem Server',
    fr: 'Plateforme gratuite d’IA en périphérie et d’IoT sous Apache-2.0 : modèle de langage local, courtier MQTT, tableaux de bord et règles dans une application de bureau ou un serveur',
    ja: 'ローカルの言語モデル、MQTTブローカー、ダッシュボード、ルールを1つのデスクトップアプリまたはサーバーにまとめた、無料のApache-2.0エッジAI・IoTプラットフォーム',
    zh: '免费的 Apache-2.0 边缘 AI 与 IoT 平台：本地语言模型、MQTT 代理、仪表盘和规则集成在一个桌面应用或服务器中',
    es: 'Plataforma gratuita de IA en el borde e IoT con licencia Apache-2.0: modelo de lenguaje local, bróker MQTT, paneles y reglas en una app de escritorio o un servidor',
    pt: 'Plataforma gratuita de IA de borda e IoT com licença Apache-2.0: modelo de linguagem local, broker MQTT, painéis e regras em um app de desktop ou servidor',
    ar: 'منصة مجانية برخصة Apache-2.0 للذكاء الاصطناعي على الحافة وإنترنت الأشياء: نموذج لغة محلي ووسيط MQTT ولوحات معلومات وقواعد في تطبيق سطح مكتب أو خادم واحد',
    ko: '로컬 언어 모델, MQTT 브로커, 대시보드, 규칙을 데스크톱 앱 또는 서버 하나에 담은 무료 Apache-2.0 엣지 AI·IoT 플랫폼',
  },
  reviewSlug: 'neomind-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.5.4',
    versionSourceUrl: 'https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4',
  },
  verdict: 'Best for builders who want an MQTT broker, dashboards, rules and a local model in one free program and will put the server behind a reverse proxy; limited by a server that listens on all network addresses by default, a first account that becomes admin, source builds for Intel Macs and Windows on Arm and benchmark scores that come from the maker.',
  hqCountry: 'CN',
  hqCountrySource: 'https://www.camthink.ai/privacy-policy/',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // latest release v1.5.4 published 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4',
}
