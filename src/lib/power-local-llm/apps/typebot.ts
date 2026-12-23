// Local AI App Directory — Typebot (layer: self-hostable visual chatbot and form builder; AI angle = AI provider blocks, OpenAI credentials with an optional Base URL)
// Added 2026-12-23 from the owner's request (wave 4, misc group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: typebot-review.
// Facts read 2026-12-23 from typebot.com (home, pricing, privacy policy, terms), docs.typebot.com (self-hosting Docker guide, OpenAI block docs), the GitHub repo and API
// (baptisteArno/typebot.io: FSL-1.1-Apache-2.0, release v3.19.1 published 2026-10-20, last push 2026-12-22; forge block sources under packages/forge/blocks).
// Honest AI angle: a builder first. AI blocks call providers the user connects (OpenAI, Anthropic, Mistral, Groq, DeepSeek, Perplexity, ElevenLabs). OpenAI credentials have an optional
//   Base URL (tooltip: proxy servers); self-hosted installs also read OPENAI_BASE_URL; docs mention a custom base URL / OpenAI-compatible server only in the speech section; Ollama/LocalAI not named.
//   -> locality 'hybrid', engine 'external'; compare.localLlm and ollama left unset (not confirmed, never "no").
// Name/site check: typebot.io redirects to typebot.com; the project is baptisteArno/typebot.io.
// HQ: NO flag. Privacy policy names "Typebot SASU" and says processing is primarily in the UK and the EEA; no address, registered office or governing law found on the privacy policy or terms pages. Left unset.
// Last upstream update: 2026-12-22 (last push on main; latest release v3.19.1 on 2026-10-20) -> NOT stale (3-month rule).
// License: Functional Source License (FSL-1.1-Apache-2.0), source-available, converts to Apache 2.0 after two years; the site/README call it open/fair source, the review says source-available.
// compare (workflow-builders segment): visualBuilder (visual editor), dockerDeploy (docs Docker guide). apiServer/mcp/localLlm omitted: not confirmed.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'typebot',
  name: 'Typebot',
  categories: ['workflow-node-builders'],
  interfaces: ['web'], // browser builder and viewer served by your own server
  locality: 'hybrid', // self-hosted flows and conversations; AI blocks call whichever provider you connect
  platforms: ['selfhosted', 'linux', 'web'], // Docker Compose on a server; hosted service also exists
  worksWith: ['Docker', 'PostgreSQL', 'OpenAI API', 'Anthropic API', 'Mistral', 'Groq', 'DeepSeek', 'NocoDB'],
  engine: 'external', // no model bundled; AI blocks use provider credentials
  license: 'FSL-1.1-Apache-2.0 (source-available)', // GitHub LICENSE
  price: 'freemium', // pricing page: free plan, paid Starter and Pro; self-hosting available
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs give no RAM/VRAM figures in the pages read
  stars: 10784, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'typebot.com',
  storeLinks: { web: 'https://typebot.com', github: 'https://github.com/baptisteArno/typebot.io' },
  installEffort: 'terminal-setup',
  installEvidence: 'docs.typebot.com/self-hosting/deploy/docker: on a server with Docker, download docker-compose.yml and .env.example, generate a 32-character secret, configure at least one auth provider, run docker-compose up -d; needs a Postgres database; builder on port 8080, viewer on port 8081. checked 2026-12-23',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/baptisteArno/typebot.io',
  pqReview: { date: '2026-12-23', version: '3.19.1', versionSourceUrl: 'https://github.com/baptisteArno/typebot.io/releases/tag/v3.19.1' },
  compare: { visualBuilder: true, dockerDeploy: true },
  tagline: {"en":"Self-hostable visual chatbot and form builder with AI blocks that call the model provider you connect, including an optional OpenAI base URL, run with Docker","de":"Selbst hostbarer visueller Chatbot- und Formular-Builder mit KI-Blöcken, die den von Ihnen angebundenen Modellanbieter aufrufen, inklusive optionaler OpenAI-Basis-URL, per Docker","fr":"Créateur visuel de chatbots et de formulaires auto-hébergeable avec des blocs d’IA qui appellent le fournisseur de modèles connecté, avec URL de base OpenAI facultative, via Docker","ja":"セルフホストできるビジュアルなチャットボット・フォームビルダー。AIブロックが接続したモデルプロバイダーを呼び出し、OpenAIのベースURLは任意。Dockerで実行","zh":"可自托管的可视化聊天机器人和表单构建器，AI 模块调用你接入的模型提供商，OpenAI 基础 URL 可选，用 Docker 运行","es":"Creador visual de chatbots y formularios autoalojable con bloques de IA que llaman al proveedor de modelos que conectes, con URL base de OpenAI opcional, con Docker","pt":"Criador visual de chatbots e formulários auto-hospedável com blocos de IA que chamam o provedor de modelos que você conectar, com URL base da OpenAI opcional, com Docker","ar":"منشئ مرئي لروبوتات الدردشة والنماذج قابل للاستضافة الذاتية بكتل ذكاء اصطناعي تستدعي مزوّد النماذج الذي تربطه، مع عنوان OpenAI أساسي اختياري، بتشغيل Docker","ko":"AI 블록이 연결한 모델 제공업체를 호출하고 OpenAI 기본 URL을 선택할 수 있는 자체 호스팅 비주얼 챗봇·폼 빌더. Docker로 실행"},
  reviewSlug: 'typebot-review',
  lastVerifiedDate: '2026-12-23',
}
