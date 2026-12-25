// Local AI App Directory — NullClaw (layer: small self-hosted AI agent runtime written in Zig)
// Added 2026-12-25 (app intake batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against: nullclaw.io and github.com/nullclaw/nullclaw (README, LICENSE MIT, docs/en,
// src/security/detect.zig, releases, commits). Nothing installed or tested.
// HQ: nullclaw.io has no privacy policy, terms, imprint or about page (404), so hqCountry is left unset.
// Last upstream update: 2026-10-05 (merged fixes on main); latest tagged release v2026.5.29 -> NOT stale today (turns quiet after 2027-01-03).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nullclaw',
  name: 'NullClaw',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['cli'],
  locality: 'hybrid', // Ollama keeps inference local; cloud providers and chat channels use the network
  platforms: ['mac', 'win', 'linux', 'android', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI-compatible API', 'MCP'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 8266,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'nullclaw.io',
  storeLinks: {
    web: 'https://nullclaw.io',
    github: 'https://github.com/nullclaw/nullclaw',
  },
  installEffort: 'one-command',
  installEvidence: 'README and docs/en/installation.md: `brew install nullclaw`; release v2026.5.29 lists Linux, macOS, Windows and Android binaries; checked 2026-12-25',
  mcpSupport: true,
  tagline: {
    en: 'Small self-hosted AI agent runtime written in Zig, with shell and file tools, memory, chat channels and Ollama or cloud models',
    de: 'Kleine selbst gehostete KI-Agent-Laufzeit in Zig mit Shell- und Dateiwerkzeugen, Gedächtnis, Chat-Kanälen und Ollama oder Cloud-Modellen',
    fr: 'Petit environnement d’agent d’IA auto-hébergé en Zig, avec outils shell et fichiers, mémoire, messageries et modèles Ollama ou cloud',
    ja: 'Zig製の小型セルフホストAIエージェント実行環境。シェル・ファイル操作、記憶、チャット連携を備え、Ollamaやクラウドのモデルを利用',
    zh: '用 Zig 编写的小型自托管 AI 智能体运行时，带 Shell 和文件工具、记忆、聊天渠道，可用 Ollama 或云端模型',
    es: 'Pequeño entorno de agente de IA autoalojado en Zig, con herramientas de shell y archivos, memoria, canales de chat y modelos de Ollama o la nube',
    pt: 'Pequeno ambiente de agente de IA self-hosted em Zig, com ferramentas de shell e arquivos, memória, canais de chat e modelos Ollama ou na nuvem',
    ar: 'بيئة وكيل ذكاء اصطناعي صغيرة ذاتية الاستضافة بلغة Zig مع أدوات للصدفة والملفات وذاكرة وقنوات دردشة ونماذج Ollama أو سحابية',
    ko: 'Zig로 만든 소형 자체 호스팅 AI 에이전트 런타임. 셸·파일 도구, 기억, 채팅 채널을 갖추고 Ollama나 클라우드 모델 사용',
  },
  reviewSlug: 'nullclaw-review',
  pqReview: { date: '2026-12-25', version: 'v2026.5.29', versionSourceUrl: 'https://github.com/nullclaw/nullclaw/releases/tag/v2026.5.29' },
  compare: { localLlm: true, voice: true, memory: true, toolUse: true },
  verdict: 'Best for people who want a small command-line agent they can run on modest hardware; limited by an automatic sandbox setting that can end with no sandbox, a tagged release older than the newest code and no privacy policy found on the website. Not tested by PromptQuorum.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-05',
  lastUpstreamUpdateSource: 'https://github.com/nullclaw/nullclaw/commits/main',
}
