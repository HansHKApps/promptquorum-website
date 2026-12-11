// Local AI App Directory — ChatterMate (open-core AI customer support platform, self-hosted or cloud)
// Added 2026-12-11 at Hans's request. Facts verified 2026-12-11 from chattermate.chat (home, self-hosted, open-source, pricing,
// about, privacy, terms), github.com/chattermate/chattermate.chat (README, LICENSE, releases) and the GitHub API. Not installed or run by PromptQuorum.
// HYBRID: self-hosted with a local OpenAI-compatible model keeps message text on your own servers; the cloud edition and any hosted model provider do not.
// HQ: not set. No country, postal address or governing law found on the privacy, terms, about or contact pages (no imprint linked).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chattermate',
  name: 'ChatterMate',
  categories: ['chat-app-bots'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'web', 'selfhosted'], // self-hosted page: Linux or any Docker host; hosted cloud edition
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'MCP'], // releases v1.0.34 / v1.0.37, self-hosted page
  engine: 'external',
  license: 'Apache-2.0', // open core: some features are only in the hosted edition
  price: 'freemium',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // self-hosted page: 8 GB RAM, 2 vCPUs to start; a local model needs more
  stars: 198, // GitHub API 2026-12-11
  addedDate: '2026-12-11',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'chattermate.chat',
  storeLinks: {
    web: 'https://chattermate.chat',
    github: 'https://github.com/chattermate/chattermate.chat',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README / self-hosted page: npm install -g chattermate-deploy, then init and start (needs Node 16+, Docker with Compose); checked 2026-12-11',
  tagline: {
    en: 'Open-core customer support platform with a website chat widget, shared inbox and tickets; self-host it with your own local model or use the paid cloud',
    de: 'Kundensupport-Plattform (Open Core) mit Chat-Widget, gemeinsamem Postfach und Tickets; selbst hosten mit eigenem lokalem Modell oder die Cloud nutzen',
    fr: 'Plateforme de support client open core avec widget de chat, boîte partagée et tickets ; à héberger avec votre modèle local ou à utiliser dans le cloud',
    es: 'Plataforma de atención al cliente open core con widget de chat, bandeja compartida y tickets; alójala con tu modelo local o usa la nube',
    pt: 'Plataforma de suporte ao cliente open core com widget de chat, caixa compartilhada e tickets; hospede com seu modelo local ou use a nuvem',
    ja: 'チャットウィジェット、共有受信箱、チケットを備えたオープンコアのカスタマーサポート基盤。ローカルモデルで自己ホストするか、クラウド版を利用できます',
    zh: '开放核心的客服平台，提供网站聊天组件、共享收件箱和工单；可用本地模型自托管，也可使用云端版',
    ar: 'منصة دعم عملاء مفتوحة النواة تضم أداة دردشة للموقع وصندوق وارد مشتركًا وتذاكر؛ استضِفها بنموذجك المحلي أو استخدم النسخة السحابية',
    ko: '웹 채팅 위젯, 공유 받은편지함, 티켓을 갖춘 오픈 코어 고객 지원 플랫폼. 로컬 모델로 직접 호스팅하거나 클라우드를 사용할 수 있습니다',
  },
  reviewSlug: 'chattermate-review',
  pqReview: { date: '2026-12-11', version: 'v1.0.42', versionSourceUrl: 'https://github.com/chattermate/chattermate.chat/releases/tag/v1.0.42' },
  mcpSupport: true,
  lastVerifiedDate: '2026-12-11',
  lastUpstreamUpdate: '2026-12-11', // GitHub API: last push 2026-12-11; latest release v1.0.42 published 2026-12-06
  lastUpstreamUpdateSource: 'https://github.com/chattermate/chattermate.chat',
}
