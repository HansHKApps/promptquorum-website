// Local AI App Directory — Bitterbot (layer: self-hosted personal AI agent with persistent memory, chat-app channels, browser and code tools, optional P2P skill network; local models through Ollama or vLLM, or cloud providers).
// Added 2026-12-23 from the owner's pasted 50-app list (wave 3). No maker outreach; no founder-review badge; not hands-on tested. Review: bitterbot-review.
// Name check: this is Bitterbot-AI/bitterbot-desktop (homepage bitterbot.ai, about.bitterbot.ai); searches found no other AI app of that name. The repo is called "desktop" but ships no installer: the native desktop shell is experimental and not part of the release.
// Facts read 2026-12-23 from the README, LIMITATIONS.md, ATTRIBUTION.md, docs/network/egress.md, docs/network/usage-reporting.md, docs/providers/ollama.md and vllm.md, docs/channels/index.md (shallow clone, nothing executed),
// the GitHub API (MIT, latest release v1.19.0 published 2026-12-23 with signed tarballs, install.sh, install.ps1 and docker-compose.yml, last push 2026-12-23) and the privacy policy and terms on about.bitterbot.ai/legal (text read from the site bundle).
// ATTRIBUTION.md: portions of the channel routing and base agent runner incorporate OpenClaw code (MIT).
// locality 'hybrid': the gateway, memory (files and SQLite in ~/.bitterbot) and Control UI run on the user's machine or server; models come from Ollama or vLLM (local) or cloud providers the user adds. Optional P2P mesh, update check and usage reporting are listed in egress.md with off switches.
// HQ: not clear. The privacy policy and terms name "BitterBot AI" without an address, registered office or governing law; the README credits Victor Michael Gil and the community; LICENSE says "Victor Michael Gil / Bitterbot AI"; the GitHub org profile says "Canada" (self-reported, not enough for a flag). No flag.
// Last upstream update: 2026-12-23 (latest release v1.19.0 and last push on the same day) -> 0 days, NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bitterbot',
  name: 'Bitterbot',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['web', 'cli'], // browser Control UI served by the local gateway on port 19001, `bitterbot` CLI; native desktop shell is experimental and not in the release
  locality: 'hybrid',
  platforms: ['mac', 'linux', 'selfhosted'], // signed release tarballs for macOS arm64/x64 and Linux arm64/x64, Docker Compose; Windows only through WSL2 (LIMITATIONS.md: native Windows is not a supported gateway host), so 'win' is not listed
  worksWith: ['Ollama', 'vLLM', 'Docker', 'MCP', 'OpenAI-compatible APIs'],
  engine: 'external', // inference is done by Ollama, vLLM or the cloud provider the user configures; Bitterbot has no built-in chat model runtime (a bundled local embedding model is used for memory search)
  license: 'MIT', // LICENSE + GitHub API
  price: 'free', // MIT open source; cloud model providers bill separately; wallet and marketplace features are optional
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum stated; LIMITATIONS.md: model weights and browser automation may need extra downloads
  stars: 2487, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'bitterbot.ai',
  storeLinks: { web: 'https://bitterbot.ai', github: 'https://github.com/Bitterbot-AI/bitterbot-desktop' },
  installEffort: 'one-command',
  installEvidence: 'README Quick Start (read 2026-12-23): `curl -fsSL https://github.com/Bitterbot-AI/bitterbot-desktop/releases/latest/download/install.sh | bash` downloads a signed release with its own Node runtime and runs the setup wizard (macOS and Linux); `irm .../install.ps1 | iex` installs inside WSL2 on Windows; docker-compose.yml is attached to every release. GitHub Releases v1.19.0 lists tarballs, install.sh, install.ps1 and docker-compose.yml but no dmg, exe or other installer, and LIMITATIONS.md calls the native desktop shell experimental and not part of the release',
  mcpSupport: true,
  tagline: {
    en: 'Open-source personal AI agent with persistent memory, learned skills and chat-app channels that runs on your own machine and can use local models through Ollama or vLLM',
    de: 'Quelloffener persönlicher KI-Agent mit dauerhaftem Gedächtnis, gelernten Skills und Chat-App-Kanälen, der auf Ihrem eigenen Rechner läuft und lokale Modelle über Ollama oder vLLM nutzen kann',
    fr: 'Agent IA personnel open source avec mémoire persistante, skills appris et canaux d’applis de chat, qui tourne sur votre propre machine et peut utiliser des modèles locaux via Ollama ou vLLM',
    ja: '永続メモリ、学習スキル、チャットアプリ連携を備え、自分のPCで動くオープンソースの個人用AIエージェント。OllamaやvLLM経由でローカルモデルも使えます',
    zh: '开源个人 AI 智能体，带持久记忆、学习技能和聊天应用渠道，运行在你自己的电脑上，并可通过 Ollama 或 vLLM 使用本地模型',
    es: 'Agente de IA personal de código abierto con memoria persistente, skills aprendidas y canales de apps de chat, que se ejecuta en tu propio equipo y puede usar modelos locales con Ollama o vLLM',
    pt: 'Agente de IA pessoal de código aberto com memória persistente, skills aprendidas e canais de apps de chat, que roda no seu próprio computador e pode usar modelos locais com Ollama ou vLLM',
    ar: 'وكيل ذكاء اصطناعي شخصي مفتوح المصدر بذاكرة دائمة ومهارات متعلَّمة وقنوات تطبيقات دردشة، يعمل على جهازك ويمكنه استخدام نماذج محلية عبر Ollama أو vLLM',
    ko: '영구 메모리, 학습된 스킬, 채팅 앱 채널을 갖추고 내 컴퓨터에서 실행되며 Ollama나 vLLM으로 로컬 모델도 쓸 수 있는 오픈소스 개인용 AI 에이전트',
  },
  // Comparison attributes (personal-assistants and autonomous-agents segments): each value read from the README, docs or LIMITATIONS.md on 2026-12-23; a missing key = not stated there, never false.
  // localLlm and ollama <- README "Models" + docs/providers/ollama.md and vllm.md; memory <- README "Memory that builds on your history"; toolUse <- README (browser, code tools, scheduled jobs, MCP connectors);
  // webBrowsing <- README ("a real browser"); codeExecution <- README ("code execution", code tools); sandbox <- README Security ("per-session Docker sandboxes" when enabled; off by default, tools otherwise run with the user's permissions).
  // Voice is not stated in the README: omitted.
  compare: { localLlm: true, ollama: true, memory: true, toolUse: true, webBrowsing: true, codeExecution: true, sandbox: true },
  reviewSlug: 'bitterbot-review',
  pqReview: {
    date: '2026-12-23',
    version: '1.19.0',
    versionSourceUrl: 'https://github.com/Bitterbot-AI/bitterbot-desktop/releases/tag/v1.19.0',
  },
  verdict: 'Best for people comfortable with a terminal who want a self-hosted personal agent with long-term memory and chat-app channels and an Ollama or vLLM route to local models; per the project\u2019s own docs the binaries are not OS-signed, Windows needs WSL2, the optional P2P and usage-reporting features need a conscious choice at setup, and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: latest release v1.19.0 published 2026-12-23; last push to main 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/Bitterbot-AI/bitterbot-desktop',
}
