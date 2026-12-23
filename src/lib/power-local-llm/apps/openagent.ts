// Local AI App Directory — OpenAgent (layer: self-hosted open-source personal AI assistant, single Go binary with a web UI, RAG knowledge base, browser / shell / Office tools and MCP; local models via Ollama or a local OpenAI-compatible endpoint, plus 30+ cloud providers).
// Added 2026-12-23 on an owner request (openagentai.org). Facts read 2026-12-23 from the the-open-agent/openagent README and the GitHub API (Apache-2.0, 5,795 stars, latest tagged release v2.95.1
// published 2026-10-05 with darwin / linux / windows binaries for x86_64 and arm64 plus checksums, last push 2026-12-19), the install scripts (install.sh / install.ps1), the Docker image casbin/openagent,
// openagentai.org and its docs. Web UI on port 14000, embedded SQLite by default; a model provider (and, for the knowledge base, an embedding provider) must be configured. The site says
// "air-gap deployable" and "your data stays yours"; the docs install page does not mention Ollama or telemetry, so no privacy claim is made beyond attributing the vendor wording.
// HQ: the website has no privacy policy, imprint, terms or company address (only contact addresses at casibase.org / openagentai.org and a blank GitHub org location), so hqCountry is left unset (ask the owner).
// Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openagent',
  name: 'OpenAgent',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hosted server; Ollama / a local OpenAI-compatible endpoint keep inference on the machine, 30+ cloud providers are optional
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // single binary for macOS / Linux / Windows (x86_64 + arm64), Docker image casbin/openagent
  worksWith: ['Ollama', 'MCP'],
  engine: 'external', // no built-in inference: models come from Ollama, a local OpenAI-compatible endpoint or a cloud provider
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // server itself has no stated minimum; local models depend on the machine
  stars: 5795, // github.com/the-open-agent/openagent, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat', 'docs'],
  url: 'openagentai.org',
  storeLinks: {
    web: 'https://www.openagentai.org',
    github: 'https://github.com/the-open-agent/openagent',
  },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start (read 2026-12-23): `curl -fsSL https://raw.githubusercontent.com/the-open-agent/openagent/master/scripts/install.sh | bash` (macOS / Linux / WSL) or `irm .../install.ps1 | iex` (Windows PowerShell) downloads the release binary and starts it on port 14000; release v2.95.1 ships raw binaries (darwin / linux / windows, x86_64 + arm64) and checksums but no installer package; Docker image casbin/openagent',
  mcpSupport: true,
  tagline: {
    en: 'Self-hosted open-source AI assistant in a single binary with a web UI, document knowledge base, browser and shell tools, MCP and 30+ model providers including Ollama',
    de: 'Selbst gehosteter, quelloffener KI-Assistent in einer einzigen Binärdatei mit Web-Oberfläche, Dokumenten-Wissensbasis, Browser- und Shell-Werkzeugen, MCP und über 30 Modellanbietern einschließlich Ollama',
    fr: 'Assistant d\'IA open source auto-hébergé en un seul binaire, avec interface web, base de connaissances documentaire, outils navigateur et shell, MCP et plus de 30 fournisseurs de modèles dont Ollama',
    ja: '単一バイナリで動くオープンソースの自己ホスト型AIアシスタント。Web画面、文書ナレッジベース、ブラウザ・シェル操作、MCP、Ollamaを含む30以上のモデル提供元に対応します',
    zh: '开源自托管 AI 助手，单个可执行文件即可运行，带网页界面、文档知识库、浏览器与 Shell 工具、MCP，并支持包括 Ollama 在内的 30 多个模型提供商',
    es: 'Asistente de IA de código abierto y autoalojado en un solo binario, con interfaz web, base de conocimiento de documentos, herramientas de navegador y shell, MCP y más de 30 proveedores de modelos, incluido Ollama',
    pt: 'Assistente de IA de código aberto e auto-hospedado em um único binário, com interface web, base de conhecimento de documentos, ferramentas de navegador e shell, MCP e mais de 30 provedores de modelos, incluindo o Ollama',
    ar: 'مساعد ذكاء اصطناعي مفتوح المصدر ومستضاف ذاتياً في ملف تنفيذي واحد، بواجهة ويب وقاعدة معرفة للمستندات وأدوات للمتصفح وسطر الأوامر ودعم MCP وأكثر من 30 مزوّد نماذج منها Ollama',
    ko: '실행 파일 하나로 동작하는 오픈소스 자체 호스팅 AI 비서. 웹 화면, 문서 지식 베이스, 브라우저·셸 도구, MCP, Ollama를 포함한 30개 이상의 모델 제공업체를 지원합니다',
  },
  // Comparison attributes: each value read from the project README / website on 2026-12-23; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, toolUse: true, webBrowsing: true, codeExecution: true },
  reviewSlug: 'openagent-review',
  pqReview: {
    date: '2026-12-23',
    version: '2.95.1',
    versionSourceUrl: 'https://github.com/the-open-agent/openagent/releases/tag/v2.95.1',
  },
  verdict: 'Best for people comfortable running a self-hosted server who want one web assistant with a document knowledge base, browser and shell tools and MCP in a single binary; no installer package, a model provider must be configured first, PromptQuorum found no privacy policy or company details on the site and did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-19', // GitHub API: last push 2026-12-19; latest tagged release v2.95.1 on 2026-10-05
  lastUpstreamUpdateSource: 'https://github.com/the-open-agent/openagent',
}
