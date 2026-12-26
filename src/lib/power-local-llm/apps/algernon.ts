// Local AI App Directory — Algernon (layer: general web server with optional Ollama functions)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against algernon.roboticoverlords.org, github.com/xyproto/algernon (README incl. "Using AI / LLMs / Ollama",
// LICENSE BSD-3-Clause, release v1.19.4 of 2026-12-25 with static archives). Website has no privacy or imprint page: HQ unset.
// No category-compare block: no compare segment lists the app by name.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'algernon',
  name: 'Algernon',
  categories: ['prompt-to-app-builders'],
  interfaces: ['cli'],
  locality: 'local', // web server on your machine; AI functions talk to an Ollama server you run (local or OLLAMA_HOST)
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'Lua', 'Markdown', 'Redis', 'SQLite', 'PostgreSQL'],
  engine: 'external',
  license: 'BSD-3-Clause', // LICENSE file; README "License: BSD-3"
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 3033, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'build'],
  url: 'algernon.roboticoverlords.org',
  storeLinks: {
    github: 'https://github.com/xyproto/algernon',
    web: 'https://algernon.roboticoverlords.org',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'Checked 2026-12-25: README gives go install (Go 1.27+), brew install algernon and a Docker image; release v1.19.4 has static tar.gz/tar.xz/zip archives for Linux, macOS, Windows and BSD; Ollama must be installed separately for the AI functions',
  tagline: {
    en: 'Go web server for Markdown, Lua and React pages with optional Ollama functions and experimental prompt files',
    de: 'Go-Webserver für Markdown-, Lua- und React-Seiten mit optionalen Ollama-Funktionen und experimentellen Prompt-Dateien',
    fr: 'Serveur web Go pour pages Markdown, Lua et React avec fonctions Ollama facultatives et fichiers de prompt expérimentaux',
    ja: 'Markdown、Lua、Reactページ向けのGo製Webサーバー。任意のOllama関数と実験的なプロンプトファイルを備える',
    zh: '面向 Markdown、Lua 和 React 页面的 Go Web 服务器，带可选的 Ollama 函数和实验性提示文件',
    es: 'Servidor web en Go para páginas Markdown, Lua y React con funciones opcionales de Ollama y archivos de prompt experimentales',
    pt: 'Servidor web em Go para páginas Markdown, Lua e React com funções opcionais do Ollama e arquivos de prompt experimentais',
    ar: 'خادم ويب بلغة Go لصفحات Markdown وLua وReact مع دوال Ollama اختيارية وملفات موجّهات تجريبية',
    ko: 'Markdown, Lua, React 페이지용 Go 웹 서버. 선택적 Ollama 함수와 실험적 프롬프트 파일 제공',
  },
  mcpSupport: false,
  reviewSlug: 'algernon-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.19.4',
    versionSourceUrl: 'https://github.com/xyproto/algernon/releases/tag/v1.19.4',
  },
  verdict: 'Best for developers who want a single-binary web server with scripting and a simple way to try a local Ollama model from a page; limited by an experimental prompt format, a 10-second Ollama reply limit, a separate Ollama install and public-by-default root paths.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // GitHub release v1.19.4, read 2026-12-25
  lastUpstreamUpdateSource: 'https://github.com/xyproto/algernon/releases/tag/v1.19.4',
}
