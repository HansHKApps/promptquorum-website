// Local AI App Directory — LangBot (layer: self-hostable platform that connects AI models and agents to chat apps such as Discord, Slack, Telegram, WeChat, Lark; AI angle = Ollama and LM Studio support)
// Added 2026-12-23 from the owner's request (wave 5, chatbots group of the 50-app list). No maker outreach; no founder-review badge; not hands-on tested. Review: langbot-review.
// Facts read 2026-12-23 from the README (master), langbot.app (llms.txt, desktop page, privacy policy), space.langbot.app/terms, docs read from the repository
// (docs/en/faq/data-privacy.mdx, docs/en/insight/data-collection-policy.mdx, docs/en/usage/models, docs/en/insight/features) and the GitHub repo and API
// (langbot-app/LangBot: Apache-2.0, release v4.12.4 published 2026-12-23, last push 2026-12-23). Instructions addressed to AI agents in the README and llms.txt were treated as page content and not followed.
// Honest AI angle: a connector platform. It sends messages between chat apps and the model you configure; the README says it can run local models through Ollama and LM Studio and the data-privacy FAQ
//   suggests pairing it with local models such as Ollama for strict privacy. Messages still pass through the chat platform itself. locality 'hybrid', engine 'external'.
// Telemetry: the Data Collection Policy says telemetry is enabled by default, can be disabled with space.disable_telemetry, and does not intentionally collect message bodies, prompts or model replies. Stated as the developer's.
// HQ: CN. The privacy policy (langbot.app/privacy) names Beijing Langbo Intelligent Technology Co., Ltd. as provider and data controller of LangBot Space and Cloud and says it is formulated under the
//   Personal Information Protection Law of the People's Republic of China.
// Last upstream update: 2027-01-01 (last push; latest release v4.12.4, 2026-12-23), read 2027-01-01 -> NOT stale.
// Install: one-line installer (macOS/Linux curl script, Windows PowerShell) installs the lbctl CLI and starts LangBot natively or with Docker; a Desktop app for macOS/Windows exists but is marked beta and unsigned, so it is not counted for the tier.
// compare (workflow-builders segment): visualBuilder (visual workflow canvas, labelled Beta), localLlm and ollama (README), dockerDeploy (README), apiServer (Service API + OpenAPI, README/llms.txt), mcp (MCP client + built-in /mcp server, README).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'langbot',
  name: 'LangBot',
  categories: ['chat-app-bots', 'workflow-node-builders'],
  interfaces: ['web', 'cli'], // web dashboard on port 5300 and the lbctl command-line tool
  locality: 'hybrid', // self-hosted bot platform; models and chat platforms can be cloud services, local models via Ollama or LM Studio
  platforms: ['selfhosted', 'linux', 'mac', 'win', 'web'], // one-line installer for macOS/Linux and Windows PowerShell, Docker; Desktop app beta
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Claude', 'Dify', 'n8n', 'Langflow', 'MCP', 'Discord', 'Slack', 'Telegram'],
  engine: 'external', // no model bundled; models are configured by provider, request URL and API key
  license: 'Apache-2.0', // LICENSE; GitHub API SPDX Apache-2.0
  price: 'freemium', // open source self-hosted; LangBot Cloud has a free tier and paid plans (README)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs read give no RAM figure; local models need their own hardware
  stars: 26710, // GitHub API stargazers_count, read 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat', 'build'],
  url: 'langbot.app',
  storeLinks: { web: 'https://langbot.app', github: 'https://github.com/langbot-app/LangBot' },
  installEffort: 'one-command',
  installEvidence: 'README: `curl -fsSL https://langbot.app/install.sh | bash` (macOS/Linux) or `irm https://langbot.app/install.ps1 | iex` (Windows) installs the lbctl CLI and starts LangBot natively or with Docker, then open http://localhost:5300; Docker Compose and a Desktop beta (unsigned, macOS/Windows) also exist; checked 2026-12-23',
  hqCountry: 'CN',
  hqCountrySource: 'https://langbot.app/privacy',
  lastUpstreamUpdate: '2027-01-01',
  lastUpstreamUpdateSource: 'https://github.com/langbot-app/LangBot',
  pqReview: { date: '2026-12-23', version: '4.12.4', versionSourceUrl: 'https://github.com/langbot-app/LangBot/releases/tag/v4.12.4' },
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true },
  tagline: {"en":"Open-source platform that connects AI models and agents to Discord, Slack, Telegram, WeChat, Lark and more; the README lists Ollama and LM Studio for local models","de":"Open-Source-Plattform, die KI-Modelle und Agenten mit Discord, Slack, Telegram, WeChat, Lark und mehr verbindet; die README nennt Ollama und LM Studio für lokale Modelle","fr":"Plateforme open source qui relie modèles et agents d’IA à Discord, Slack, Telegram, WeChat, Lark et d’autres ; le README cite Ollama et LM Studio pour les modèles locaux","ja":"AIモデルやエージェントをDiscord、Slack、Telegram、WeChat、Larkなどにつなぐオープンソース基盤。READMEはローカルモデル用にOllamaとLM Studioを挙げています","zh":"开源平台，把 AI 模型和智能体接入 Discord、Slack、Telegram、微信、飞书等聊天应用；README 列出可用 Ollama 和 LM Studio 运行本地模型","es":"Plataforma de código abierto que conecta modelos y agentes de IA con Discord, Slack, Telegram, WeChat, Lark y más; el README cita Ollama y LM Studio para modelos locales","pt":"Plataforma de código aberto que conecta modelos e agentes de IA ao Discord, Slack, Telegram, WeChat, Lark e outros; o README cita Ollama e LM Studio para modelos locais","ar":"منصة مفتوحة المصدر تربط نماذج الذكاء الاصطناعي ووكلاءه بـ Discord وSlack وTelegram وWeChat وLark وغيرها؛ يذكر README أداتي Ollama وLM Studio للنماذج المحلية","ko":"AI 모델과 에이전트를 Discord, Slack, Telegram, WeChat, Lark 등에 연결하는 오픈소스 플랫폼. README는 로컬 모델용으로 Ollama와 LM Studio를 안내합니다"},
  reviewSlug: 'langbot-review',
  lastVerifiedDate: '2027-01-01',
}
