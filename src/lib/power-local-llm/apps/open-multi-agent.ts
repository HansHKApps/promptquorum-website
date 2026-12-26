// Local AI App Directory — Open Multi-Agent (layer: TypeScript multi-agent runtime/library)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: open-multi-agent.com (about, contact, privacy, terms), GitHub README/releases/docs.
// Version 1.28.1 (2026-12-20); latest main commit 2026-12-24 -> not stale.
// HQ: privacy/terms/about pages name the maintainer "Shenzhen YuanASI Technology Co., Ltd." -> CN.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-multi-agent',
  name: 'Open Multi-Agent',
  categories: ['multi-agent-orchestration', 'agent-frameworks'],
  interfaces: ['library', 'cli'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp'],
  engine: 'library',
  license: 'MIT',
  price: 'free',
  hardware: {
    ramGb: null,
    vramGb: null,
    cpuOnly: null,
    variesByModel: true,
  },
  stars: 7199,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'build'],
  mcpSupport: true,
  url: 'open-multi-agent.com',
  storeLinks: {
    web: 'https://open-multi-agent.com',
    github: 'https://github.com/open-multi-agent/open-multi-agent',
  },
  installEffort: 'one-command',
  installEvidence: 'README: "npm create oma-app@latest my-oma" installs a starter, or "npm install @open-multi-agent/core"; Node.js 22+; checked 2026-12-25',
  hqCountry: 'CN',
  hqCountrySource: 'https://open-multi-agent.com/privacy',
  tagline: {
    en: 'MIT-licensed TypeScript runtime for agent teams with approval gates; works with local model servers',
    de: 'TypeScript-Laufzeit unter MIT für Agententeams mit Freigabeschritten; läuft auch mit lokalen Modellservern',
    es: 'Runtime TypeScript con licencia MIT para equipos de agentes con aprobaciones; admite servidores de modelos locales',
    fr: 'Runtime TypeScript sous licence MIT pour équipes d’agents avec validations ; compatible avec des serveurs de modèles locaux',
    ja: '承認ゲートを備えたMITライセンスのTypeScript製エージェントランタイム。ローカルのモデルサーバーにも対応',
    pt: 'Runtime TypeScript sob MIT para equipes de agentes com aprovações; funciona com servidores de modelos locais',
    ar: 'بيئة تشغيل TypeScript برخصة MIT لفرق الوكلاء مع بوابات موافقة، وتعمل مع خوادم النماذج المحلية',
    zh: 'MIT 许可的 TypeScript 智能体团队运行时，带审批关卡，支持本地模型服务器',
    ko: '승인 게이트를 갖춘 MIT 라이선스 TypeScript 에이전트 팀 런타임. 로컬 모델 서버 지원',
  },
  compare: { localLlm: true, ollama: true, multiAgent: true, mcp: true, toolCalling: true, cliTool: true, approvals: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'open-multi-agent-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.28.1',
    versionSourceUrl: 'https://github.com/open-multi-agent/open-multi-agent/releases',
  },
  verdict: 'Best for TypeScript developers who want agent orchestration with approval gates as a library; its run check detects drift rather than tampering and the shell tool is not sandboxed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/open-multi-agent/open-multi-agent/commits/main',
}
