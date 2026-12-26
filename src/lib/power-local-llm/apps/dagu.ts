// Local AI App Directory — Dagu (layer: self-hosted YAML workflow engine with AI steps)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against dagu.sh (home, pricing, terms, privacy), docs.dagu.sh (desktop) and github.com/dagucloud/dagu at
// tag v2.31.1 (README, LICENSING.md GPL-3.0-or-later, internal/llm/providers/local, specs/093-model-connections.md, llms-full.txt,
// release assets). HQ US: dagu.sh/terms section 11 names the law and courts of Delaware, United States.
// Last upstream update: 2026-12-25 (commits on main; release v2.31.1 on 2026-12-20) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dagu',
  name: 'Dagu',
  categories: ['workflow-node-builders'],
  interfaces: ['desktop', 'web', 'cli'],
  locality: 'hybrid', // runs on your machines; AI steps use a local OpenAI-compatible server or a hosted provider
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'llama.cpp', 'LocalAI', 'OpenAI API', 'Anthropic API', 'MCP', 'Docker', 'Kubernetes'],
  engine: 'external',
  license: 'GPL-3.0-or-later', // README License section (github.com/dagucloud/dagu): "GNU GPLv3 or later", read 2026-12-26
  price: 'freemium', // Community self-hosted free; Team $50/month and Pro $150/month add Dagu Cloud, SSO, RBAC, audit logging (dagu.sh/pricing 2026-12-25)
  hardware: null, // no requirement stated
  stars: 4921, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build', 'agent'],
  url: 'dagu.sh',
  storeLinks: {
    web: 'https://dagu.sh',
    github: 'https://github.com/dagucloud/dagu',
  },
  installEffort: 'installer',
  installOn: ['win', 'linux'], // macOS: only the beta Desktop DMG is double-click; brew install dagu is the stable path
  installEvidence: 'Release v2.31.1 assets: dagu-windows-amd64-setup.exe, dagu_2.31.1_linux_amd64.deb/.rpm; Dagu Desktop (beta) DMG/EXE/AppImage; README also lists brew, npm, Scoop, Docker, Helm; checked 2026-12-25',
  tagline: {
    en: 'Self-hosted workflow engine: YAML pipelines with a web UI in one binary, plus chat steps that can use Ollama, vLLM or llama.cpp',
    de: 'Selbst gehostete Workflow-Engine: YAML-Pipelines mit Web-Oberfläche in einer Binärdatei, plus Chat-Schritte mit Ollama, vLLM oder llama.cpp',
    fr: 'Moteur de workflows auto-hébergé : pipelines YAML avec interface web en un seul binaire, et étapes de chat avec Ollama, vLLM ou llama.cpp',
    es: 'Motor de flujos autoalojado: pipelines YAML con interfaz web en un solo binario y pasos de chat con Ollama, vLLM o llama.cpp',
    pt: 'Motor de workflows auto-hospedado: pipelines YAML com interface web em um único binário e etapas de chat com Ollama, vLLM ou llama.cpp',
    ja: 'セルフホスト型ワークフローエンジン。Web UI付きの単一バイナリでYAMLパイプラインを実行し、チャット手順はOllamaやvLLM、llama.cppに対応',
    zh: '可自托管的工作流引擎：单个二进制文件运行带 Web 界面的 YAML 流水线，聊天步骤可用 Ollama、vLLM 或 llama.cpp',
    ar: 'محرّك سير عمل مستضاف ذاتيًا: خطوط YAML مع واجهة ويب في ملف تنفيذي واحد، وخطوات محادثة تعمل مع Ollama أو vLLM أو llama.cpp',
    ko: '셀프 호스팅 워크플로 엔진. 웹 UI를 갖춘 단일 바이너리로 YAML 파이프라인을 실행하며 채팅 단계는 Ollama, vLLM, llama.cpp 지원',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://dagu.sh/terms',
  reviewSlug: 'dagu-review',
  pqReview: { date: '2026-12-25', version: '2.31.1', versionSourceUrl: 'https://github.com/dagucloud/dagu/releases/tag/v2.31.1' },
  // Comparison attributes from dagu.sh, the README and docs at v2.31.1 on 2026-12-25; a missing key = not stated, never false.
  compare: { visualBuilder: true, localLlm: true, ollama: true, dockerDeploy: true, apiServer: true, mcp: true }, // dagu.sh "Visual workflow editor"; REST API; MCP server
  verdict: 'Best for operators who want scripts and scheduled jobs described in YAML with a web UI and optional local-model steps; SSO, roles and audit logs need a paid license.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/dagucloud/dagu/commits/main',
}
