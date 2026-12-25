// Local AI App Directory — lucinate (layer: terminal chat clients)
// Added 2026-12-25 in the app intake. Facts from lucinate.ai (no robots.txt; the host answers the path with its app page; its install, features and
// privacy pages are client-rendered and were read from the page script), the GitHub repo (README, CHANGELOG, docs/backend_openai.md) and the v1.29.0 release page,
// read 2026-12-25; no hands-on testing.
// hybrid: lucinate ships no model; it chats with OpenClaw or Hermes Agent gateways or any OpenAI-compatible endpoint, local (Ollama, LM Studio, llama.cpp, vLLM) or cloud.
// hqCountry unset: no company, address or country is named on the site or in the repository.
// Last upstream update: 2026-12-13 = release v1.29.0 (feat(tui): return esc to the view the chat was opened from, 2026-12-12); later commits are dependency bumps.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lucinate',
  name: 'lucinate',
  categories: ['terminal-chat-clients'],
  interfaces: ['cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // darwin, linux and windows builds (amd64 and arm64); the site also names WSL
  worksWith: ['Ollama', 'OpenClaw', 'Hermes Agent', 'LM Studio'],
  engine: 'external', // "Lucinate doesn't ship a model" (install page): it connects to a gateway or endpoint you run
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // client only; the hardware need is that of the model server it connects to
  stars: 14, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent'],
  url: 'lucinate.ai',
  storeLinks: { web: 'https://lucinate.ai', github: 'https://github.com/lucinate-ai/lucinate' },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README install section gives brew install lucinate-ai/tap/lucinate, a curl install script for macOS and Linux and an irm install script for PowerShell; the v1.29.0 release ships tar.gz and zip archives, not installers.',
  tagline: {
    en: 'Free open-source terminal chat client for OpenClaw, Hermes Agent and OpenAI-compatible endpoints such as Ollama',
    de: 'Kostenloser quelloffener Terminal-Chat-Client für OpenClaw, Hermes Agent und OpenAI-kompatible Endpunkte wie Ollama',
    fr: 'Client de chat gratuit et open source pour le terminal, compatible OpenClaw, Hermes Agent et les points d\'accès compatibles OpenAI comme Ollama',
    ja: 'OpenClaw、Hermes Agent、OllamaなどのOpenAI互換のエンドポイントに接続できる、無料オープンソースのターミナル用チャットクライアント',
    zh: '免费开源的终端聊天客户端，可连接 OpenClaw、Hermes Agent 以及 Ollama 等兼容 OpenAI 的端点',
    es: 'Cliente de chat de terminal gratuito y de código abierto para OpenClaw, Hermes Agent y endpoints compatibles con OpenAI como Ollama',
    pt: 'Cliente de chat de terminal gratuito e de código aberto para OpenClaw, Hermes Agent e endpoints compatíveis com OpenAI, como o Ollama',
    ar: 'عميل دردشة مجاني ومفتوح المصدر في الطرفية يتصل بـ OpenClaw وHermes Agent ونقاط نهاية متوافقة مع OpenAI مثل Ollama',
    ko: 'OpenClaw, Hermes Agent, Ollama 같은 OpenAI 호환 엔드포인트에 연결하는 무료 오픈소스 터미널 채팅 클라이언트',
  },
  reviewSlug: 'lucinate-review',
  pqReview: { date: '2026-12-25', version: '1.29.0', versionSourceUrl: 'https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0' },
  // No compare block: lucinate is not named in a segment of compare-schema.ts.
  verdict: 'Best for terminal users who already run an OpenClaw or Hermes Agent gateway or a local OpenAI-compatible server such as Ollama and want a keyboard-driven chat client for it; limited by shipping no model of its own, several features that exist only on some backends and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13', // release v1.29.0, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0',
}
