// Local AI App Directory — LlamaStash (terminal orchestrator and proxy for local model servers). Added 2026-12-25, independent entry, no founder badge.
// Facts and sources: docs/name-search-facts/llamastash.md. Not installed or tested by PromptQuorum.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'llamastash',
  name: 'LlamaStash',
  categories: ['runtimes-managers', 'routers-gateways'],
  interfaces: ['cli', 'web'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['llama.cpp', 'vLLM', 'SGLang', 'OpenAI API', 'Ollama', 'LM Studio', 'Hugging Face'],
  engine: 'both',
  license: 'MIT', // LICENSE file; README adds a "Terms of use" section (no military use)
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 317, // GitHub API, read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['serve', 'code'],
  url: 'llamastash.dev',
  storeLinks: { web: 'https://llamastash.dev', github: 'https://github.com/llamastash/llamastash' },
  exposesApi: true,
  installEffort: 'one-command',
  installEvidence: 'README lists install.sh and install.ps1 one-liners, Homebrew, Scoop, AUR and cargo; checked 2026-12-25',
  tagline: {
    en: 'Terminal tool that launches local model servers and serves them through one OpenAI-compatible proxy',
    de: 'Terminalwerkzeug, das lokale Modellserver startet und über einen OpenAI-kompatiblen Proxy bereitstellt',
    fr: 'Outil en terminal qui lance des serveurs de modèles locaux derrière un proxy compatible OpenAI',
    ja: 'ローカルモデルサーバーを起動し、OpenAI互換プロキシ1つで提供するターミナルツール',
    zh: '启动本地模型服务器并通过一个 OpenAI 兼容代理提供服务的终端工具',
    es: 'Herramienta de terminal que lanza servidores de modelos locales tras un proxy compatible con OpenAI',
    pt: 'Ferramenta de terminal que inicia servidores de modelos locais atrás de um proxy compatível com OpenAI',
    ar: 'أداة طرفية تشغّل خوادم النماذج المحلية وتقدمها عبر وكيل واحد متوافق مع OpenAI',
    ko: '로컬 모델 서버를 실행해 OpenAI 호환 프록시 하나로 제공하는 터미널 도구',
  },
  compare: { openaiApi: true, desktopApp: false, headless: true },
  reviewSlug: 'llamastash-review',
  pqReview: { date: '2026-12-25', version: '0.12.1', versionSourceUrl: 'https://github.com/llamastash/llamastash/releases/tag/v0.12.1' },
  verdict: 'For terminal users who want to launch several local models behind one address; the README adds use restrictions beyond the MIT licence file, and network mode has a key but no TLS.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-23',
  lastUpstreamUpdateSource: 'https://github.com/llamastash/llamastash/releases/tag/v0.12.1',
}
