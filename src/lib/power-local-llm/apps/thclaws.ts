// Directory tile: thClaws (open-source agent harness)
// Verified 2026-12-25, no hands-on testing. Sources: https://thclaws.ai, https://github.com/thClaws/thClaws
// (README, releases: v0.161.0 of 2026-12-24, manual ch02/ch05/ch06, crates/core/src/config.rs).
// License MIT OR Apache-2.0. HQ: no privacy policy or imprint found, so no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'thclaws',
  name: 'thClaws',
  categories: ['autonomous-agents', 'terminal-coding-agents'],
  interfaces: ['desktop', 'cli', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'MIT OR Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 1291,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'docs'],
  url: 'thclaws.ai',
  storeLinks: { web: 'https://thclaws.ai', github: 'https://github.com/thClaws/thClaws' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases ship desktop installers for Mac and Windows (github.com/thClaws/thClaws/releases)',
  installOn: ['mac', 'win'],
  exposesApi: true,
  mcpSupport: true,
  tagline: {
    en: 'Open-source agent for code and documents; runs tools without asking by default.',
    de: 'Quelloffener Agent für Code und Dokumente; führt Werkzeuge standardmäßig ohne Rückfrage aus.',
    fr: 'Agent open source pour code et documents ; lance ses outils sans demander par défaut.',
    es: 'Agente abierto para código y documentos; por defecto ejecuta herramientas sin preguntar.',
    pt: 'Agente aberto para código e documentos; por padrão executa ferramentas sem perguntar.',
    ja: 'コードと文書向けのオープンソースエージェント。初期設定では確認なしでツールを実行。',
    zh: '处理代码和文档的开源智能体；默认不经询问直接运行工具。',
    ar: 'وكيل مفتوح المصدر للشيفرة والمستندات؛ ينفّذ الأدوات دون سؤال في الإعداد الافتراضي.',
    ko: '코드와 문서를 다루는 오픈소스 에이전트. 기본값은 묻지 않고 도구를 실행합니다.',
  },
  reviewSlug: 'thclaws-review',
  pqReview: { date: '2026-12-25', version: '0.161.0', versionSourceUrl: 'https://github.com/thClaws/thClaws/releases' },
  compare: {
    localLlm: true,
    ollama: true,
    codeExecution: true,
    webBrowsing: true,
    memory: true,
    sandbox: true,
    mcp: true,
    agentMode: true,
  },
  verdict: 'An open-source agent with desktop, terminal and web modes. Set the permission mode to ask before giving it files that matter.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/thClaws/thClaws/releases',
}
