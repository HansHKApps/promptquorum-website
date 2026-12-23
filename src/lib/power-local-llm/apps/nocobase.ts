// Local AI App Directory — NocoBase (layer: no-code / AI business-app platform; self-hosted, Community Edition free, paid editions).
// Added 2026-12-23 from the owner's request (not hands-on tested). Review: nocobase-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-23: nocobase.com (redirects to nocode.nocobase.com for the 2.x pages), nocode.docs.nocobase.com (LLM service, AI employees quick start, installation/docker, ai/install-nocobase-app),
// nocode.nocobase.com/en/pricing, github.com/nocobase/nocobase (README on the default branch "v3" and at tag v2.2.64, LICENSE.txt, GitHub API, Releases).
// Notes:
// - Two lines exist: the repository's default branch carries NocoBase 3 (beta releases "nocobase-v3-beta/..."); the latest stable release is v2.2.64 (2026-12-23). This tile and the review describe the 2.x stable line.
// - Locality 'hybrid': the platform is self-hosted (Docker Compose or the `nb` CLI). The docs list Ollama local models next to OpenAI, Gemini, Claude, DeepSeek, Qwen and Kimi as LLM services; nothing is bundled as a model.
// - License: NocoBase License Agreement = Apache-2.0 plus supplementary terms (LICENSE.txt 4.2; 2.x: brand/version info on the interface must stay, 5.2). GitHub API shows NOASSERTION.
// - Edition: pricing page says Community is free with "Most AI employee capabilities included"; the docs badge reads "Community Edition+" (not defined on the page). Paid editions are one-time licences.
// - Install: docs Docker Compose = create compose file, replace APP_KEY, docker compose pull + up -d -> 'terminal-setup'. The `nb init` CLI path is also several steps.
// - HQ: SG, from the NocoBase License Agreement (LICENSE.txt: NOCOBASE PTE. LTD., principal place of business in Singapore; section 8.1 Singapore law).
// Last upstream update: 2026-12-23 (newest commit on the default branch and release v2.2.64) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nocobase',
  name: 'NocoBase',
  categories: ['workflow-node-builders'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid',
  platforms: ['selfhosted'],
  worksWith: ['Ollama', 'OpenAI API', 'Claude', 'Gemini', 'DeepSeek', 'Qwen', 'Docker', 'PostgreSQL', 'MCP'],
  engine: 'external', // NocoBase bundles no model; AI employees use the LLM service the admin configures (Ollama local models are one listed option)
  license: 'NocoBase License (Apache-2.0 plus supplementary terms)', // LICENSE.txt 4.2 and 5.x
  price: 'freemium', // Community free; Standard, Professional and Enterprise are paid licences (pricing page, read 2026-12-23)
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // docs give no RAM/CPU figure; the model runs wherever the admin points the LLM service
  stars: 25348, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'nocobase.com',
  storeLinks: { web: 'https://www.nocobase.com', github: 'https://github.com/nocobase/nocobase' },
  installEffort: 'terminal-setup',
  installEvidence: 'Docs installation/docker page (read 2026-12-23): create docker-compose.yml with a database, replace APP_KEY, then docker compose pull and docker compose up -d; README quick start: npm install -g @nocobase/cli, nb init --ui. Releases page has no downloadable assets.',
  hqCountry: 'SG',
  hqCountrySource: 'https://github.com/nocobase/nocobase/blob/main/LICENSE.txt',
  mcpSupport: true,
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true },
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/nocobase/nocobase/releases/tag/v2.2.64',
  pqReview: { date: '2026-12-23', version: '2.2.64', versionSourceUrl: 'https://github.com/nocobase/nocobase/releases/tag/v2.2.64' },
  tagline: {
    en: 'Open-source no-code platform for business apps with AI employees; self-hosted, can use cloud LLMs or local Ollama models',
    de: 'Open-Source-No-Code-Plattform für Geschäftsanwendungen mit KI-Mitarbeitern; selbst gehostet, mit Cloud-LLMs oder lokalen Ollama-Modellen',
    fr: 'Plateforme no-code open source pour applications métier avec employés IA ; auto-hébergée, avec des LLM cloud ou des modèles Ollama locaux',
    ja: 'AI従業員を備えた業務アプリ向けのオープンソース・ノーコード基盤。セルフホストで、クラウドLLMまたはローカルのOllamaモデルを利用可能',
    zh: '面向业务应用的开源无代码平台，内置 AI 员工；可自托管，支持云端大模型或本地 Ollama 模型',
    es: 'Plataforma no-code de código abierto para aplicaciones de negocio con empleados de IA; autoalojada, con LLM en la nube o modelos locales de Ollama',
    pt: 'Plataforma no-code de código aberto para aplicativos de negócios com funcionários de IA; auto-hospedada, com LLMs na nuvem ou modelos locais do Ollama',
    ar: 'منصة مفتوحة المصدر بلا كود لتطبيقات الأعمال مع موظفين بالذكاء الاصطناعي؛ تُستضاف ذاتيًا وتعمل مع نماذج لغوية سحابية أو نماذج Ollama محلية',
    ko: 'AI 직원을 갖춘 업무용 앱 오픈소스 노코드 플랫폼. 직접 호스팅하며 클라우드 LLM 또는 로컬 Ollama 모델 사용 가능',
  },
  reviewSlug: 'nocobase-review',
  lastVerifiedDate: '2026-12-23',
}
