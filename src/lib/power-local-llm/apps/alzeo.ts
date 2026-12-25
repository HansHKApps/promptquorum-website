// Local AI App Directory — Alzeo (layer: one-command installer turning an NVIDIA DGX Spark / GB10 box into a private AI server)
// Added 2026-12-25 (batch intake). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-25: alzeo.ai (home, enterprise, fr), GitHub hasso5703/alzeo (README, docs/agents-and-network.md, docs/licenses.md, LICENSE MIT, release v1.73.2, API).
// Release v1.73.2 published 2026-12-25; last commit 2026-12-25 -> not stale.
// HQ: not set. Individual author who also sells installation and support; alzeo.ai has no privacy policy, terms or impressum (404); no country stated.
// Compare: runtimes-managers keys from the README (OpenAI-compatible API, model lanes catalog, server mode) plus nvidiaGpu.
// Currency: software free, no money amounts in the review (paid services have no stated prices).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'alzeo',
  name: 'Alzeo',
  categories: ['runtimes-managers', 'inference-engines'],
  interfaces: ['web', 'cli'],
  locality: 'local', // maker states no prompt, image or video leaves the box unless a hosted opencode model is picked in the Agent tab
  platforms: ['linux'],
  worksWith: ['opencode', 'Claude Code', 'Open WebUI', 'SGLang', 'vLLM', 'llama.cpp'],
  engine: 'external', // installs and pins SGLang, vLLM, llama.cpp and its own engine
  license: 'MIT',
  price: 'free', // software free per README; the author also offers paid installation and support with no stated prices
  hardware: { ramGb: 64, vramGb: null, cpuOnly: false, variesByModel: true }, // README: DGX Spark 128 GB, 64 GB DGX Spark (subset of lanes) or another GB10 box; unified memory
  stars: 307, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'code', 'agent', 'image', 'audio', 'serve'],
  url: 'alzeo.ai',
  storeLinks: {
    web: 'https://alzeo.ai',
    github: 'https://github.com/hasso5703/alzeo',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'Checked 2026-12-25: the README and site give curl -fsSL https://get.alzeo.ai | bash (or clone and ./install.sh) for a DGX Spark or GB10 box on stock DGX OS with Docker CE and the NVIDIA Container Toolkit; the installer asks for sudo steps.',
  tagline: {
    en: 'Free open-source installer that turns an NVIDIA DGX Spark or GB10 box into a private AI server with OpenAI-style APIs; agents run commands unasked by default',
    de: 'Kostenloser Open-Source-Installer macht eine NVIDIA DGX Spark oder GB10-Box zum privaten KI-Server mit OpenAI-APIs; Agenten führen Befehle standardmäßig ohne Nachfrage aus',
    es: 'Instalador gratuito de código abierto que convierte una NVIDIA DGX Spark o GB10 en servidor de IA privado con API tipo OpenAI; los agentes ejecutan comandos sin preguntar por defecto',
    fr: 'Installateur open source gratuit qui transforme une NVIDIA DGX Spark ou GB10 en serveur d’IA privé avec API type OpenAI ; les agents exécutent des commandes sans demander par défaut',
    ja: 'NVIDIA DGX SparkやGB10をOpenAI互換APIのプライベートAIサーバーにする無料のオープンソースインストーラー。エージェントは初期状態で確認なしにコマンドを実行',
    pt: 'Instalador gratuito de código aberto que transforma uma NVIDIA DGX Spark ou GB10 em servidor de IA privado com API estilo OpenAI; agentes executam comandos sem perguntar por padrão',
    ar: 'مثبّت مجاني مفتوح المصدر يحوّل NVIDIA DGX Spark أو GB10 إلى خادم ذكاء اصطناعي خاص بواجهات بنمط OpenAI؛ وينفّذ الوكلاء الأوامر دون سؤال افتراضيًا',
    zh: '免费开源安装器，把 NVIDIA DGX Spark 或 GB10 变成带 OpenAI 风格 API 的私有 AI 服务器；智能体默认不经询问就执行命令',
    ko: 'NVIDIA DGX Spark나 GB10을 OpenAI 호환 API의 프라이빗 AI 서버로 만드는 무료 오픈소스 설치 프로그램. 에이전트는 기본적으로 묻지 않고 명령 실행',
  },
  reviewSlug: 'alzeo-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.73.2',
    versionSourceUrl: 'https://github.com/hasso5703/alzeo/releases/tag/v1.73.2',
  },
  compare: { openaiApi: true, nvidiaGpu: true, modelLibrary: true, headless: true },
  verdict: 'Best for NVIDIA DGX Spark and GB10 owners who read the install script, tighten agent permissions and check the model licence list; limited by its narrow hardware target, a curl-to-bash install with sudo steps, agent defaults that run shell commands unasked, mixed model licences and speed figures that are all the maker\'s own.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/hasso5703/alzeo/releases/tag/v1.73.2 (release 2026-12-25; last commit 2026-12-25)',
}
