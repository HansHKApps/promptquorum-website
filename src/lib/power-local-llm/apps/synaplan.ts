// Local AI App Directory — Synaplan by metadist data management GmbH (layer: self-hosted document chat / assistant platform)
// Added 2026-12-25 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from: synaplan.com (home, pricing, imprint, privacy policy), docs.synaplan.com, github.com/metadist/synaplan
// (README, compose files, INSTALLATION.md, releases), App Store and Google Play listings.
// Note: the quickstart compose files enable a hosted "Synaplan Demo" (web.synaplan.com) when no provider key is set.
// Last upstream update: 2026-12-25 = commit on main (release v6.4.1 2026-12-21) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'synaplan',
  name: 'Synaplan',
  categories: ['document-pdf-chat', 'general-chat-clients', 'chat-app-bots'],
  interfaces: ['web', 'mobile'],
  locality: 'hybrid', // self-hosted; local models via Ollama, cloud providers or the hosted demo otherwise
  platforms: ['selfhosted', 'web', 'ios', 'android'],
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic API', 'Google Gemini', 'Mistral API', 'Groq'],
  engine: 'external',
  exposesApi: true,
  license: 'Apache-2.0',
  price: 'freemium', // self-hosted free; hosted seats EDU €10, CORE €30, PRO €50 per month incl. VAT; synaplan.com/pricing 2026-12-25
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null }, // README quickstart: 8 GB RAM; local-ai profile needs 16 GB
  stars: 1566, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs', 'agent'],
  url: 'synaplan.com',
  storeLinks: {
    web: 'https://synaplan.com',
    github: 'https://github.com/metadist/synaplan',
    appStore: 'https://apps.apple.com/app/id6784278288',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.synaplan.app',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README quickstart: Docker with Compose v2 and 8 GB RAM, `git clone`, `make up` (or deploy/quickstart/compose.yaml with `docker compose up -d`); no desktop installer; checked 2026-12-25',
  hqCountry: 'DE',
  hqCountrySource: 'https://www.synaplan.com/imprint',
  mcpSupport: true,
  tagline: {
    en: 'Self-hosted document chat and assistant platform with cited sources; local models via Ollama or cloud providers',
    de: 'Selbst gehosteter Dokumenten-Chat mit Assistenten und Quellenangaben; lokale Modelle über Ollama oder Cloud-Anbieter',
    fr: 'Plateforme auto-hébergée de discussion documentaire avec sources citées ; modèles locaux via Ollama ou cloud',
    ja: '出典を示すセルフホスト型の文書チャット・アシスタント基盤。Ollamaのローカルモデルかクラウドを利用',
    zh: '自托管的文档问答与助手平台，回答附来源；可用 Ollama 本地模型或云端服务商',
    es: 'Plataforma autoalojada de chat con documentos y fuentes citadas; modelos locales con Ollama o en la nube',
    pt: 'Plataforma auto-hospedada de chat com documentos e fontes citadas; modelos locais via Ollama ou na nuvem',
    ar: 'منصة ذاتية الاستضافة للمحادثة مع المستندات بمصادر موثّقة؛ نماذج محلية عبر Ollama أو سحابية',
    ko: '출처를 표시하는 자체 호스팅 문서 채팅·어시스턴트 플랫폼. Ollama 로컬 모델 또는 클라우드 사용',
  },
  reviewSlug: 'synaplan-review',
  pqReview: { date: '2026-12-25', version: 'v6.4.1', versionSourceUrl: 'https://github.com/metadist/synaplan/releases/tag/v6.4.1' },
  // Comparison attributes from the README and docs on 2026-12-25; a missing key = not stated there, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, dockerDeploy: true, apiServer: true, multiUser: true, ollama: true, customEndpoint: true, fileChat: true, mcp: true, voice: true, visionInput: true, chatWidget: true },
  verdict: 'Best for teams that want document answers on several channels and can run a multi-container stack; limited by the setup effort and a quickstart that can send first chats to a hosted demo.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/metadist/synaplan',
}
