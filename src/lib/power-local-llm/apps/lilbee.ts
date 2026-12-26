// Local AI App Directory — lilbee (free MIT local knowledge base: llama.cpp models, LanceDB index, cited answers, terminal app, CLI, MCP server, REST API and Python library).
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: lilbee.sh (home; robots.txt allows all), github.com/tobocop2/lilbee (README, releases, commits).
// HQ: no flag (not clear). Privacy policy and impressum not found or not read; no country named.
// Last upstream update: 2026-12-10 (latest regular release v0.6.90b694; pre-release v0.6.900rc1 followed on 2026-12-25) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'lilbee',
  name: 'lilbee',
  categories: ['document-pdf-chat', 'rag-frameworks'],
  interfaces: ['cli', 'library'],
  locality: 'local', // models run through bundled llama.cpp; cloud only when the user sets an API key (README)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'Hugging Face', 'MCP', 'Obsidian'],
  engine: 'both', // bundled llama.cpp, plus optional Ollama or LM Studio
  license: 'MIT',
  price: 'free', // MIT; the site lists no price
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 74, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat', 'agent', 'serve'],
  url: 'lilbee.sh',
  storeLinks: {
    web: 'https://lilbee.sh',
    github: 'https://github.com/tobocop2/lilbee',
  },
  installEffort: 'one-command',
  installEvidence: 'Checked 2026-12-25: README gives a one-line install script for macOS and Linux and a PowerShell version for Windows, plus Homebrew, Scoop, Nix, Docker, npm, pip and uv; every release is a pre-release, so pip needs --pre; latest regular release v0.6.90b694 published 2026-12-10',
  tagline: {
    en: 'Free MIT local knowledge base that indexes files, code and websites and answers with citations from llama.cpp models, via terminal app, CLI, MCP server, REST API or Python',
    de: 'Kostenlose lokale MIT-Wissensdatenbank, die Dateien, Code und Websites indexiert und mit Quellenangaben aus llama.cpp-Modellen antwortet, per Terminal-App, CLI, MCP-Server, REST-API oder Python',
    fr: 'Base de connaissances locale MIT gratuite qui indexe fichiers, code et sites web et répond avec citations via des modèles llama.cpp, par application de terminal, CLI, serveur MCP, API REST ou Python',
    es: 'Base de conocimiento local MIT gratuita que indexa archivos, código y sitios web y responde con citas desde modelos llama.cpp, mediante app de terminal, CLI, servidor MCP, API REST o Python',
    pt: 'Base de conhecimento local MIT gratuita que indexa arquivos, código e sites e responde com citações de modelos llama.cpp, por app de terminal, CLI, servidor MCP, API REST ou Python',
    ja: 'ファイル、コード、ウェブサイトをインデックス化し、llama.cppモデルで引用付きで答える無料のMITローカルナレッジベース。ターミナルアプリ、CLI、MCPサーバー、REST API、Pythonに対応',
    zh: '免费的 MIT 本地知识库，为文件、代码和网站建立索引，用 llama.cpp 模型给出带引用的回答，支持终端应用、CLI、MCP 服务器、REST API 和 Python',
    ar: 'قاعدة معرفة محلية مجانية بترخيص MIT تفهرس الملفات والشفرة والمواقع وتجيب باستشهادات من نماذج llama.cpp عبر تطبيق طرفية وCLI وخادم MCP وواجهة REST وبايثون',
    ko: '파일, 코드, 웹사이트를 색인하고 llama.cpp 모델로 인용과 함께 답하는 무료 MIT 로컬 지식 베이스. 터미널 앱, CLI, MCP 서버, REST API, Python 지원',
  },
  compare: { localLlm: true, dockerDeploy: true, apiServer: true, multiFormat: true, citations: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'lilbee-review',
  pqReview: { date: '2026-12-25', version: '0.6.90b694', versionSourceUrl: 'https://github.com/tobocop2/lilbee/releases' },
  verdict: 'Best for terminal-comfortable users who want cited local answers over their own files and an MCP server for coding agents; it is beta software, so back up files and expect format changes.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-26', // GitHub API: latest release v0.6.90b694 2026-12-10, last push 2026-12-26, read 2026-12-26
  lastUpstreamUpdateSource: 'https://github.com/tobocop2/lilbee',
}
