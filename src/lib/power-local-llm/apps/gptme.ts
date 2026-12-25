// Local AI App Directory — gptme (terminal agent with desktop app and web UI, MIT). Added 2026-12-25.
// Facts read 2026-12-25 from gptme.org, gptme.org/downloads, gptme.org/docs (providers-custom, security), gptme.ai/privacy,
// github.com/gptme/gptme (README, LICENSE, releases). No hands-on testing.
// Release v0.40.1 published 2026-12-25 -> NOT stale.
// Android is left out of `platforms`: the APK is a client that needs gptme.ai or a gptme-server running elsewhere.
// HQ SE: privacy policy (Swedish law, IMY) and "Superuser Labs Lund AB" on the download page.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gptme',
  name: 'gptme',
  categories: ['terminal-coding-agents', 'autonomous-agents'],
  interfaces: ['cli', 'desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Anthropic API'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 4563,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'gptme.org',
  storeLinks: { web: 'https://gptme.org', github: 'https://github.com/gptme/gptme' },
  installEffort: 'installer',
  installEvidence: 'v0.40.1 release assets (.dmg aarch64 only, x64-setup.exe, .AppImage/.deb/.rpm amd64) linked from gptme.org/downloads; CLI also via pipx/uv; checked 2026-12-25',
  tagline: {
    en: 'Open-source agent for the terminal and desktop that writes code, runs commands and browses, with cloud or local models through Ollama',
    de: 'Quelloffener Agent für Terminal und Desktop, der Code schreibt, Befehle ausführt und im Web liest, mit Cloud-Modellen oder lokal über Ollama',
    fr: 'Agent open source pour le terminal et le bureau qui écrit du code, exécute des commandes et navigue, avec des modèles cloud ou locaux via Ollama',
    ja: 'コード作成、コマンド実行、Web閲覧を行うオープンソースのターミナル／デスクトップ向けエージェント。クラウドモデルにもOllama経由のローカルモデルにも対応',
    zh: '开源的终端与桌面智能体，可写代码、执行命令和浏览网页，支持云端模型或通过 Ollama 使用本地模型',
    es: 'Agente de código abierto para terminal y escritorio que escribe código, ejecuta comandos y navega, con modelos en la nube o locales con Ollama',
    pt: 'Agente de código aberto para terminal e desktop que escreve código, executa comandos e navega, com modelos na nuvem ou locais via Ollama',
    ar: 'وكيل مفتوح المصدر للطرفية وسطح المكتب يكتب الشيفرة وينفذ الأوامر ويتصفح، بنماذج سحابية أو محلية عبر Ollama',
    ko: '코드를 작성하고 명령을 실행하며 웹을 탐색하는 오픈소스 터미널·데스크톱 에이전트. 클라우드 모델 또는 Ollama 로컬 모델 사용',
  },
  hqCountry: 'SE',
  hqCountrySource: 'https://gptme.ai/privacy',
  reviewSlug: 'gptme-review',
  pqReview: { date: '2026-12-25', version: '0.40.1', versionSourceUrl: 'https://github.com/gptme/gptme/releases' },
  compare: { localLlm: true, ollama: true, agentMode: true, mcp: true, codeExecution: true, webBrowsing: true, memory: true },
  verdict: 'Best for people comfortable in a terminal who want an open-source agent that runs commands and edits files with cloud or local models; limited by the context setup Ollama needs, unprompted tool runs in non-interactive mode and an Android app that needs a server elsewhere.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/gptme/gptme/releases',
}
