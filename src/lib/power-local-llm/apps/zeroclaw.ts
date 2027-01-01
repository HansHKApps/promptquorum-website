// Local AI App Directory — ZeroClaw (layer: open-source personal AI agent runtime in a single Rust binary: 30+ chat channels, tools with approvals and sandboxes, memory, web dashboard; local models via Ollama, LM Studio, llama.cpp or vLLM, plus cloud providers).
// Added 2026-12-23 on an owner request (zeroclaw.com). Name check: the README names github.com/zeroclaw-labs/zeroclaw as the only official repository (other repositories using the name, e.g. Natfii/ZeroClaw-Android, are not the project;
// the directory tile `zero1llm` is an unrelated product). Facts read 2026-12-23 from the zeroclaw-labs/zeroclaw README, docs book (providers, security, setup), the v0.9.1 release notes and assets, zeroclaw.com and the GitHub API
// (README and NOTICE: dual-licensed MIT OR Apache-2.0, GitHub shows Apache-2.0; 33,890 stars; v0.9.1 published 2026-12-13, last push 2026-12-23; 77 contributors named in the v0.9.1 notes).
// Install: README `curl -fsSL https://raw.githubusercontent.com/zeroclaw-labs/zeroclaw/master/install.sh | sh` (Unix), prebuilt PowerShell path (Windows), Homebrew, Docker image ghcr.io/zeroclaw-labs/zeroclaw; the v0.9.1 release also lists
// ZeroClaw.dmg, ZeroClaw-windows-x64-setup.exe, ZeroClaw-windows-x64.msi, ZeroClaw-linux-x86_64.AppImage and ZeroClaw-linux-amd64.deb desktop bundles (a thin Tauri shell over the local gateway; PromptQuorum did not verify code signing).
// Local models: docs catalog lists `ollama` (native /api/chat, no API key) and the docs name first-class local-server slots lmstudio, llamacpp, sglang, vllm. The project says its docs hold no telemetry ("No telemetry, no cloud tenancy, no license server", docs philosophy/you-own-it).
// HQ: zeroclaw.com has no privacy policy, terms, imprint or about page (404); the repo NOTICE names "ZeroClaw Labs" with no address or country; the README credits a community team. No country is clear, so hqCountry is left unset.
// Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'zeroclaw',
  name: 'ZeroClaw',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['cli', 'web', 'desktop'],
  locality: 'hybrid', // Ollama / LM Studio / llama.cpp / vLLM keep inference on your machine; cloud providers and chat channels (Telegram, Discord, ...) use the network
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'rpi'], // install script / Homebrew / Docker; desktop bundles for macOS, Windows, Linux; website and docs name Raspberry Pi and other small boards
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'MCP'],
  engine: 'external', // talks to Ollama / LM Studio / llama.cpp / vLLM / cloud endpoints; no built-in inference engine was found in the docs read
  license: 'MIT OR Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no fixed requirement stated; the website says it runs on hardware as small as a Raspberry Pi
  stars: 33890, // github.com/zeroclaw-labs/zeroclaw, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat', 'audio'],
  url: 'zeroclaw.com',
  storeLinks: {
    web: 'https://www.zeroclaw.com',
    github: 'https://github.com/zeroclaw-labs/zeroclaw',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Releases v0.9.1 (read 2026-12-23) lists ZeroClaw.dmg, ZeroClaw-windows-x64-setup.exe, ZeroClaw-windows-x64.msi, ZeroClaw-linux-x86_64.AppImage and ZeroClaw-linux-amd64.deb; the docs describe the desktop app as a thin shell over a running local gateway with a bundled kernel and first-time setup in the web Quickstart. The README leads with a one-line install script (`curl ... | sh`, `zeroclaw quickstart`); PromptQuorum did not verify code signing or run the installers. Docker and Homebrew are also documented.',
  mcpSupport: true,
  tagline: {
    en: 'Open-source personal AI agent runtime in one Rust binary with 30+ chat channels, approvals and sandboxes for shell and file tools, memory and a web dashboard, using Ollama, LM Studio, llama.cpp, vLLM or cloud models',
    de: 'Quelloffene persönliche KI-Agent-Laufzeit in einer Rust-Binärdatei mit über 30 Chat-Kanälen, Freigaben und Sandboxes für Shell- und Dateiwerkzeuge, Gedächtnis und Web-Dashboard, mit Ollama, LM Studio, llama.cpp, vLLM oder Cloud-Modellen',
    fr: 'Environnement d\'exécution d\'agent d\'IA personnel open source en un seul binaire Rust, avec plus de 30 canaux de messagerie, validations et bacs à sable pour les outils shell et fichiers, mémoire et tableau de bord web, avec Ollama, LM Studio, llama.cpp, vLLM ou des modèles cloud',
    ja: 'Rust製の単一バイナリで動くオープンソースの個人用AIエージェント実行環境。30以上のチャット連携、シェルやファイル操作の承認とサンドボックス、記憶、Webダッシュボードを備え、Ollama、LM Studio、llama.cpp、vLLM、クラウドモデルを使えます',
    zh: '开源个人 AI 智能体运行时，Rust 单一可执行文件，支持 30 多个聊天渠道、Shell 与文件工具的审批和沙箱、记忆和网页仪表盘，可使用 Ollama、LM Studio、llama.cpp、vLLM 或云端模型',
    es: 'Entorno de ejecución de agente de IA personal de código abierto en un solo binario de Rust, con más de 30 canales de chat, aprobaciones y sandboxes para herramientas de shell y archivos, memoria y panel web, con Ollama, LM Studio, llama.cpp, vLLM o modelos en la nube',
    pt: 'Ambiente de execução de agente de IA pessoal de código aberto em um único binário Rust, com mais de 30 canais de chat, aprovações e sandboxes para ferramentas de shell e arquivos, memória e painel web, usando Ollama, LM Studio, llama.cpp, vLLM ou modelos na nuvem',
    ar: 'بيئة تشغيل وكيل ذكاء اصطناعي شخصي مفتوحة المصدر في ملف Rust تنفيذي واحد، بأكثر من 30 قناة دردشة وموافقات وبيئات معزولة لأدوات الصدفة والملفات وذاكرة ولوحة ويب، مع Ollama أو LM Studio أو llama.cpp أو vLLM أو نماذج سحابية',
    ko: 'Rust 실행 파일 하나로 동작하는 오픈소스 개인용 AI 에이전트 런타임. 30개 이상의 채팅 채널, 셸·파일 도구의 승인과 샌드박스, 기억, 웹 대시보드를 갖추고 Ollama, LM Studio, llama.cpp, vLLM 또는 클라우드 모델을 쓸 수 있습니다',
  },
  // Comparison attributes: each value read from the project README / docs / website on 2026-12-23; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, voice: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true, sandbox: true },
  reviewSlug: 'zeroclaw-review',
  pqReview: {
    date: '2026-12-23',
    version: 'v0.9.1',
    versionSourceUrl: 'https://github.com/zeroclaw-labs/zeroclaw/releases/tag/v0.9.1',
  },
  verdict: 'Best for people comfortable running a self-hosted agent who want one assistant across many chat apps with approvals before risky shell and file actions, on Ollama, LM Studio, llama.cpp, vLLM or cloud models; it is pre-1.0 and changes fast, PromptQuorum found no privacy policy or company details on the website, and it did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2027-01-01', // GitHub API: last commit on main 2027-01-01; latest release v0.9.1 on 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/zeroclaw-labs/zeroclaw',
}
