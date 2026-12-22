// Local AI App Directory — Local Operator (layer: agent, desktop app + terminal)
// Added 2026-10-24 on request. Refreshed 2026-12-22 (desktop app v0.80.3, runtime v0.130.9; site download page shows v0.80.2; docs, FAQ,
// privacy policy effective 2026-11-24, Local Operator Computer on macOS 14+). Earlier read 2026-10-24 against: local-operator.com (home, /download, /privacy-policy), the GitHub
// repositories damianvtran/local-operator (core agent runtime, Python, MIT, created 2025-01-25, latest release v0.88.3 published
// 2026-10-24) and damianvtran/local-operator-ui (desktop app, MIT, latest release v0.42.2 published 2026-10-24T06:58Z with assets
// local-operator-ui-0.42.2-arm64.dmg / -x64.dmg / -arm64.zip / -x64.zip, local-operator-ui-setup-0.42.2(-x64|-arm64).exe,
// -x86_64.AppImage, -amd64.deb, -x86_64.rpm), plus the core README (providers, safety model).
// VERSION: the GitHub Releases page of the desktop app is the primary source and shows v0.80.3 (2026-12-22T07:42Z); the website
// download page and footer show v0.80.2 (22 December 2026). The recorded version is the GitHub one; the maker is Radient Inc.
// LOCALITY = hybrid: the agent runtime and the files it works on stay on the computer, but the model can be a hosted one
// (Radient Pass, or the user's own OpenAI/Anthropic/etc. keys), in which case the conversation text goes to that provider; only a
// local model server (Ollama, LM Studio, vLLM, llama.cpp) keeps everything on the machine. Web search is on by default (README).
// Not tested hands-on.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-operator',
  name: 'Local Operator',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['desktop', 'cli'],
  locality: 'hybrid', // runtime + files local; model local (Ollama etc.) or hosted (Radient Pass / own API keys) — site privacy section
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'vLLM', 'llama.cpp', 'OpenAI', 'Anthropic', 'Google Gemini', 'DeepSeek', 'Mistral', 'OpenRouter', 'Radient Pass'],
  engine: 'external', // no bundled model: connects to Ollama/LM Studio/vLLM/llama.cpp, subscriptions, API keys or Radient Pass
  license: 'MIT',
  price: 'free', // app free and open source, "no paid tier of the app itself"; hosted model usage (Radient Pass / own keys) costs extra
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM/VRAM floor stated; depends on the model chosen. OS floor: macOS 11+, Windows 10+, x86_64 Linux
  stars: 235, // refreshed below with npm run refresh-app-stars (2026-12-22)
  addedDate: '2026-10-24',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'local-operator.com',
  storeLinks: {
    web: 'https://local-operator.com',
    github: 'https://github.com/damianvtran/local-operator',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases of damianvtran/local-operator-ui v0.80.3 (2026-12-22): .dmg (arm64, x64), .exe setup (x64, arm64, combined), .AppImage, .deb, .rpm; the website /download page lists the same installer types (v0.80.2); backend installs itself on first run; macOS Gatekeeper and Windows SmartScreen prompts documented; read 2026-12-22',
  tagline: {
    en: 'Free, open-source desktop agent app that writes and runs code on your computer, with a local Ollama model or a hosted one',
    de: 'Kostenlose Open-Source-Desktop-Agenten-App, die Code auf Ihrem Computer schreibt und ausführt – mit lokalem Ollama-Modell oder gehostetem Modell',
    fr: 'Appli d’agents de bureau gratuite et open source qui écrit et exécute du code sur votre ordinateur, avec un modèle Ollama local ou hébergé',
    ja: 'コンピューター上でコードを書いて実行する、無料のオープンソースのデスクトップ・エージェントアプリ。ローカルのOllamaモデルもホスト型モデルも利用可能',
    zh: '免费开源的桌面智能体应用，在你的电脑上编写并运行代码，可搭配本地 Ollama 模型或托管模型',
    es: 'App de agentes de escritorio gratuita y de código abierto que escribe y ejecuta código en tu ordenador, con un modelo local de Ollama o uno alojado',
    pt: 'App de agentes para desktop, gratuito e de código aberto, que escreve e executa código no seu computador, com modelo local do Ollama ou hospedado',
    ar: 'تطبيق وكلاء مجاني ومفتوح المصدر لسطح المكتب يكتب الشيفرة وينفذها على حاسوبك، مع نموذج Ollama محلي أو نموذج مستضاف',
    ko: '컴퓨터에서 코드를 작성하고 실행하는 무료 오픈소스 데스크톱 에이전트 앱. 로컬 Ollama 모델 또는 호스팅 모델 사용 가능',
  },
  // Comparison attributes (autonomous-agents segment), read from the website and the core README on 2026-10-24: local models
  // (Ollama, LM Studio, vLLM, llama.cpp), code execution ("write and run code on your computer"), web browsing (browser pane,
  // web search/fetch) and persistent memory ("keeps the skill", long-term store) are stated. `sandbox` is not stated — actions are
  // approval-gated, not sandboxed — so it is left unset, never false.
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true },
  mcpSupport: true, // README "MCP servers" section: MCP client over the official SDK; not tested
  reviewSlug: 'local-operator-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.80.3',
    versionSourceUrl: 'https://github.com/damianvtran/local-operator-ui/releases/tag/v0.80.3',
  },
  verdict: 'Worth a look for Mac, Windows and Linux users who want a free, approval-gated agent that works on their own files and can run on a local Ollama model, if they accept that a hosted model receives the parts of the task it needs, including file content that becomes part of the conversation, and that the project ships frequent releases.',
  lastVerifiedDate: '2026-12-22',
  lastUpstreamUpdate: '2026-12-22', // desktop app v0.80.3 published 2026-12-22T07:42Z; core v0.130.9 published 2026-12-22T15:07Z
  lastUpstreamUpdateSource: 'https://github.com/damianvtran/local-operator-ui/releases/tag/v0.80.3',
}
