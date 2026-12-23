// Local AI App Directory — Moltis (layer: open-source personal AI agent server in a single Rust binary with web UI, voice I/O, memory, sandboxed execution, MCP and chat channels; local models via Ollama, LM Studio or built-in GGUF, plus cloud providers).
// Added 2026-12-23 on an owner request (moltis.org). Facts read 2026-12-23 from the moltis-org/moltis README, docs (providers, local-llm, installation, voice), moltis.org and the GitHub API (MIT, 3,033 stars,
// stable release 20261023.01 published 2026-10-23 per moltis.org/releases.json with macOS app archive, Linux AppImage / deb / rpm / snap, macOS and Linux CLI archives and a Windows x86_64 CLI executable;
// signed beta desktop and CLI builds documented separately; last push 2026-12-22). Install: `curl -fsSL https://www.moltis.org/install.sh | sh`, `brew install moltis-org/tap/moltis`, Docker
// `ghcr.io/moltis-org/moltis:latest`, `cargo install`. Providers: Ollama (auto-detect 127.0.0.1:11434), LM Studio / any OpenAI-compatible local server, built-in local GGUF runtime (docs say no tool calling),
// OpenAI Codex and GitHub Copilot sign-in and more; voice: 8 TTS + 7 STT providers, cloud and local; channels Telegram, Signal, WhatsApp, Discord, Teams, Slack, Matrix, Nostr; sandbox Docker / Podman / Apple Container / WASM.
// The website says "Treat Moltis as alpha". Native iOS and Android clients and a macOS desktop app connect to a running server (remote clients, not listed as platforms).
// HQ: no privacy policy, terms, imprint or company name found on moltis.org or the repository, so hqCountry is left unset (the maintainer's GitHub profile gives a region, which is not a primary-source HQ; ask the owner).
// Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'moltis',
  name: 'Moltis',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['web', 'cli', 'desktop', 'mobile'],
  locality: 'hybrid', // Ollama / LM Studio / built-in GGUF keep inference on the machine; cloud providers and chat channels (Telegram, Slack, ...) use the network
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // install script / Homebrew / Docker / cargo; macOS desktop app and Linux packages; Windows x86_64 CLI; iOS and Android apps are remote clients
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'MCP'],
  engine: 'both', // ships a built-in local GGUF runtime and also uses Ollama / LM Studio / OpenAI-compatible servers
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no fixed requirement stated; a `lightweight` build targets small devices such as a Raspberry Pi
  stars: 3033, // github.com/moltis-org/moltis, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat', 'audio'],
  url: 'moltis.org',
  storeLinks: {
    web: 'https://www.moltis.org',
    github: 'https://github.com/moltis-org/moltis',
  },
  installEffort: 'one-command',
  installEvidence: 'README Installation (read 2026-12-23): `curl -fsSL https://www.moltis.org/install.sh | sh` (macOS / Linux), `brew install moltis-org/tap/moltis`, Docker image ghcr.io/moltis-org/moltis:latest, `cargo install`; stable release 20261023.01 also lists a macOS app archive, Linux AppImage / deb / rpm / snap and a Windows x86_64 CLI executable, but the desktop installers are documented as beta builds; first run prints a setup code for the browser onboarding',
  mcpSupport: true,
  tagline: {
    en: 'Open-source personal AI agent server in one Rust binary with web UI, voice input and output, memory, sandboxed commands, MCP and chat channels, using Ollama, LM Studio or built-in GGUF models',
    de: 'Quelloffener persönlicher KI-Agent-Server in einer Rust-Binärdatei mit Weboberfläche, Sprachein- und -ausgabe, Gedächtnis, Befehlen in der Sandbox, MCP und Chat-Kanälen, mit Ollama, LM Studio oder eingebauten GGUF-Modellen',
    fr: 'Serveur d\'agent d\'IA personnel open source en un seul binaire Rust, avec interface web, voix en entrée et en sortie, mémoire, commandes en bac à sable, MCP et canaux de messagerie, avec Ollama, LM Studio ou des modèles GGUF intégrés',
    ja: 'Rust製の単一バイナリで動くオープンソースの個人用AIエージェントサーバー。Web画面、音声入出力、記憶、サンドボックス内のコマンド実行、MCP、チャット連携を備え、Ollama、LM Studio、内蔵GGUFモデルを使えます',
    zh: '开源个人 AI 智能体服务器，Rust 单一可执行文件，带网页界面、语音输入输出、记忆、沙箱命令执行、MCP 和聊天渠道，可使用 Ollama、LM Studio 或内置 GGUF 模型',
    es: 'Servidor de agente de IA personal de código abierto en un solo binario de Rust, con interfaz web, entrada y salida de voz, memoria, comandos en sandbox, MCP y canales de chat, con Ollama, LM Studio o modelos GGUF integrados',
    pt: 'Servidor de agente de IA pessoal de código aberto em um único binário Rust, com interface web, entrada e saída de voz, memória, comandos em sandbox, MCP e canais de chat, usando Ollama, LM Studio ou modelos GGUF integrados',
    ar: 'خادم وكيل ذكاء اصطناعي شخصي مفتوح المصدر في ملف Rust تنفيذي واحد، بواجهة ويب وإدخال وإخراج صوتي وذاكرة وتنفيذ أوامر في بيئة معزولة ودعم MCP وقنوات دردشة، مع Ollama أو LM Studio أو نماذج GGUF مدمجة',
    ko: 'Rust 실행 파일 하나로 동작하는 오픈소스 개인용 AI 에이전트 서버. 웹 화면, 음성 입출력, 기억, 샌드박스 명령 실행, MCP, 채팅 채널을 갖추고 Ollama, LM Studio, 내장 GGUF 모델을 쓸 수 있습니다',
  },
  // Comparison attributes: each value read from the project README / docs / website on 2026-12-23; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, voice: true, memory: true, toolUse: true, codeExecution: true, webBrowsing: true, sandbox: true },
  reviewSlug: 'moltis-review',
  pqReview: {
    date: '2026-12-23',
    version: '20261023.01',
    versionSourceUrl: 'https://github.com/moltis-org/moltis/releases/tag/20261023.01',
  },
  verdict: 'Best for people comfortable with a self-hosted server who want one agent with voice, memory, sandboxed commands, MCP and chat channels on Ollama, LM Studio or built-in GGUF models; the project calls itself alpha, built-in local models have no tool calling per its docs, PromptQuorum found no privacy policy or company details and did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-22', // GitHub API: last push 2026-12-22; latest stable release 20261023.01 on 2026-10-23, beta builds on main
  lastUpstreamUpdateSource: 'https://github.com/moltis-org/moltis',
}
