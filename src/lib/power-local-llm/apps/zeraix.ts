// Local AI App Directory — Zeraix (layer: open-source desktop AI workspace with local GGUF models and agents)
// Added 2026-12-25 (owner batch b20). No maker outreach; no founder badge.
// Facts read 2026-12-25: GitHub README, Releases v2.3.4 (published 2026-10-19; assets Zeraix-intl-2.3.4.dmg / .exe / .zip), zeraix.com home,
// privacy.html and terms.html (both dated 2026-08-24), robots.txt (allows all). README download table still names v2.3.1 while v2.3.4 is the latest release.
// HQ CN: privacy policy section 9 (account data on servers in mainland China) and terms section 14 (law of the PRC, Yuhang District court, Hangzhou).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zeraix',
  name: 'Zeraix',
  categories: ['general-chat-clients', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid', // local core needs no account; cloud models, remote MCP servers and web search are optional network features
  platforms: ['mac', 'win'], // macOS 13+ on Apple Silicon; Windows 10/11 x64
  worksWith: ['llama.cpp', 'GGUF', 'MCP', 'OpenAI-compatible endpoints'],
  engine: 'both', // llama.cpp-based runtimes for local models, plus custom OpenAI-compatible endpoints
  license: 'Apache-2.0',
  price: 'free', // terms: local core free; some optional cloud services may require payment
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null }, // README: 16 GB or more recommended, some smaller models support 8 GB
  stars: 399,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'agent', 'docs'],
  url: 'zeraix.com',
  storeLinks: {
    web: 'https://zeraix.com',
    github: 'https://github.com/zeraix/zeraix',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub Releases v2.3.4 lists Zeraix-intl-2.3.4.dmg (macOS 13+, Apple Silicon per README) and Zeraix-intl-2.3.4.exe (Windows 10/11 x64); README tells users to expect an OS security warning and verify the installer source',
  hqCountry: 'CN',
  hqCountrySource: 'https://zeraix.com/privacy.html',
  tagline: {
    en: 'Open-source desktop workspace that downloads and runs GGUF models locally and adds file tools, sub-agents and MCP, with an optional cloud sign-in',
    de: 'Quelloffener Desktop-Arbeitsplatz, der GGUF-Modelle lokal lädt und ausführt und Dateiwerkzeuge, Unteragenten und MCP ergänzt, mit optionaler Cloud-Anmeldung',
    fr: 'Espace de travail de bureau open source qui télécharge et exécute des modèles GGUF en local, avec outils de fichiers, sous-agents et MCP, et une connexion cloud facultative',
    ja: 'GGUFモデルをローカルでダウンロード・実行し、ファイルツール、サブエージェント、MCPを備えたオープンソースのデスクトップワークスペース。クラウドサインインは任意',
    zh: '开源桌面工作区，可在本地下载并运行 GGUF 模型，并提供文件工具、子智能体和 MCP，云端登录为可选项',
    es: 'Espacio de trabajo de escritorio de código abierto que descarga y ejecuta modelos GGUF en local, con herramientas de archivos, subagentes y MCP, e inicio de sesión en la nube opcional',
    pt: 'Espaço de trabalho de desktop de código aberto que baixa e executa modelos GGUF localmente, com ferramentas de arquivos, subagentes e MCP, e login na nuvem opcional',
    ar: 'مساحة عمل مكتبية مفتوحة المصدر تنزّل نماذج GGUF وتشغّلها محليًا وتضيف أدوات ملفات ووكلاء فرعيين وMCP، مع تسجيل دخول سحابي اختياري',
    ko: 'GGUF 모델을 로컬에서 내려받아 실행하고 파일 도구, 하위 에이전트, MCP를 더한 오픈소스 데스크톱 워크스페이스로, 클라우드 로그인은 선택 사항입니다',
  },
  reviewSlug: 'zeraix-review',
  mcpSupport: true,
  pqReview: {
    date: '2026-12-25',
    version: '2.3.4',
    versionSourceUrl: 'https://github.com/zeraix/zeraix/releases/tag/v2.3.4',
  },
  verdict: 'Best for Apple Silicon Mac or Windows x64 users with about 16 GB of RAM who want an open-source desktop for local GGUF models with file and agent tools; limited by large model downloads, a README that still names an older release and optional cloud features that need a Google sign-in.',
  compare: { builtInEngine: true, customEndpoint: true, mcp: true, localLlm: true, codeExecution: true, memory: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-19',
  lastUpstreamUpdateSource: 'https://github.com/zeraix/zeraix/releases/tag/v2.3.4',
}
