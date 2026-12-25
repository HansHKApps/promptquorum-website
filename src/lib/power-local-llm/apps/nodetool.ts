// Local AI App Directory — NodeTool (layer: workflow builder; open-source AI studio with node workflows, agent and media editors)
// Added 2026-12-25 from the owner's intake list. Not hands-on tested by PromptQuorum. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: nodetool.ai (robots.txt allows all; home, pricing, imprint, privacy of 2026-12-20, FAQ pages),
// github.com/nodetool-ai/nodetool (AGPL-3.0; README, docs/installation.md, docs/models-and-providers.md, releases, commits).
// Latest non-prerelease v0.8.32 (2026-12-18); substantive commits on main 2026-12-25 -> not stale.
// HQ: imprint names David Bührer, Berlin -> DE.
// Note: the maker offers sign-in with consumer subscriptions (Google via a Chrome extension); the review states provider terms were not checked.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nodetool',
  name: 'NodeTool',
  categories: ['workflow-node-builders', 'image-generation', 'video-generation'],
  interfaces: ['desktop', 'web', 'cli'],
  exposesApi: true, // `nodetool serve` serves the NodeTool API (README)
  locality: 'hybrid', // local engines (Ollama, MLX, llama.cpp, vLLM, LM Studio) or hosted providers
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'MLX', 'llama.cpp', 'vLLM', 'LM Studio', 'ComfyUI'],
  engine: 'both',
  license: 'AGPL-3.0',
  price: 'free', // Studio free; hosted Cloud free during alpha, future pricing not announced
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 745,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image', 'audio', 'agent', 'build'],
  url: 'nodetool.ai',
  storeLinks: {
    web: 'https://nodetool.ai',
    github: 'https://github.com/nodetool-ai/nodetool',
  },
  installEffort: 'installer',
  installEvidence: 'Release v0.8.32 assets: DMG (arm64, x64), Setup .exe, AppImage, Flatpak (GitHub Releases, 2026-12-25)',
  mcpSupport: true,
  hqCountry: 'DE',
  hqCountrySource: 'https://nodetool.ai/imprint',
  tagline: {
    en: 'Free open-source AI studio for Mac, Windows and Linux with node workflows, an agent and media editors, using local engines or your own provider accounts',
    de: 'Freies Open-Source-KI-Studio für Mac, Windows und Linux mit Node-Workflows, Agent und Medien-Editoren, mit lokalen Engines oder eigenen Anbieterkonten',
    fr: 'Studio IA libre et gratuit pour Mac, Windows et Linux : workflows de nœuds, agent et éditeurs de médias, avec moteurs locaux ou vos comptes fournisseurs',
    es: 'Estudio de IA gratuito y de código abierto para Mac, Windows y Linux con flujos de nodos, agente y editores, con motores locales o tus cuentas de proveedor',
    pt: 'Estúdio de IA gratuito e de código aberto para Mac, Windows e Linux com fluxos de nós, agente e editores, com mecanismos locais ou suas contas de provedor',
    ja: 'ノード型ワークフロー、エージェント、メディア編集を備えた無料のオープンソースAIスタジオ。ローカルエンジンか自分のアカウントを利用',
    zh: '免费开源 AI 工作室，提供节点工作流、智能体和媒体编辑器，支持 Mac、Windows、Linux，可用本地引擎或自己的服务商账号',
    ar: 'استوديو ذكاء اصطناعي مجاني مفتوح المصدر لأنظمة Mac وWindows وLinux بمسارات عقد ووكيل ومحررات وسائط، بمحركات محلية أو حساباتك لدى المزودين',
    ko: '노드 워크플로, 에이전트, 미디어 편집기를 갖춘 Mac·Windows·Linux용 무료 오픈소스 AI 스튜디오. 로컬 엔진이나 본인 계정 사용',
  },
  reviewSlug: 'nodetool-review',
  verdict: 'An actively developed AGPL-3.0 desktop studio for node workflows and media editing; local use needs extra engines, downloads and suitable hardware, and many featured results rely on hosted providers.',
  pqReview: {
    date: '2026-12-25',
    version: '0.8.32',
    versionSourceUrl: 'https://github.com/nodetool-ai/nodetool/releases',
  },
  // Image/video comparison attributes from the README, read 2026-12-25 (a missing key = not stated, never false).
  compare: { inpainting: true, videoGeneration: true, nodeWorkflow: true, extensions: true, apiServer: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/nodetool-ai/nodetool/commits/main',
}
