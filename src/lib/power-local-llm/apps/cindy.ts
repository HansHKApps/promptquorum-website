// Local AI App Directory — Cindy (layer: open-source AI agent app that bundles Claude Code, Codex and Pi harnesses, desktop plus phone companions; local models via Ollama, llama.cpp or LM Studio, labelled beta).
// Added 2026-12-23 on an owner request (cindy.app). Facts read 2026-12-23 from the makecindy/cindy README, docs/privacy-and-telemetry.md and the GitHub API (Apache-2.0 clients, stable release v0.1.200
// published 2026-12-22 with darwin dmg, linux deb and win32 exe assets for global and cn editions, daily beta pre-releases, last push 2026-12-23), cindy.app, /download (macOS 13+, Windows 10+, Linux x64/ARM64,
// iOS via TestFlight, Android APK), /pricing, /docs/en and the privacy policy (dated 2026-11-24). The website says local model connections are beta; the backend service is not in the repository.
// HQ: the privacy policy states "We are headquartered in Singapore" (XD Entertainment Pte. Ltd., 111 Somerset Road, Singapore) and the terms use Singapore governing law, so hqCountry is SG.
// The iOS / Android apps are companions that continue tasks on a computer (they do not run models), so only desktop OSes are listed as platforms. Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'cindy',
  name: 'Cindy',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // local models via Ollama / llama.cpp / LM Studio (beta) stay on the machine; subscriptions, API keys and Cindy's model service, cloud sync and chat channels use the network
  platforms: ['mac', 'win', 'linux'], // macOS 13+ dmg, Windows 10+ x64 exe, Linux x64/ARM64 deb; iOS (TestFlight) and Android (APK) are remote companions
  worksWith: ['Ollama', 'llama.cpp', 'LM Studio', 'Claude Code', 'Codex', 'Pi'],
  engine: 'external', // models come from Ollama / llama.cpp / LM Studio, the user's subscriptions and API keys, or Cindy's model service
  license: 'Apache-2.0', // desktop and mobile clients; the backend service is not in the repository
  price: 'freemium', // client is free; Cindy's managed model service is paid with credits
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no fixed requirement stated; local models depend on the machine
  stars: 11411, // github.com/makecindy/cindy, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'cindy.app',
  storeLinks: {
    web: 'https://cindy.app',
    github: 'https://github.com/makecindy/cindy',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.1.200 (read 2026-12-23) lists cindy-0.1.200-darwin-arm64-global.dmg, darwin-x64-global.dmg, win32-x64-global.exe and linux x64/arm64 global .deb files (plus cn editions); cindy.app/download names macOS 13+, Windows 10+ and Linux x64/ARM64; no terminal needed',
  mcpSupport: true,
  tagline: {
    en: 'Open-source AI agent app that runs Claude Code, Codex and Pi on your computer, continues on your phone and connects to Ollama, llama.cpp or LM Studio (beta)',
    de: 'Quelloffene KI-Agent-App, die Claude Code, Codex und Pi auf Ihrem Computer ausführt, sich am Smartphone weiterführen lässt und sich mit Ollama, llama.cpp oder LM Studio (Beta) verbindet',
    fr: 'Appli d\'agent d\'IA open source qui exécute Claude Code, Codex et Pi sur votre ordinateur, se poursuit sur le téléphone et se connecte à Ollama, llama.cpp ou LM Studio (bêta)',
    ja: 'パソコン上でClaude Code、Codex、Piを動かし、スマホから作業を続けられるオープンソースのAIエージェントアプリ。Ollama、llama.cpp、LM Studio（ベータ）に接続できます',
    zh: '开源 AI 智能体应用，在电脑上运行 Claude Code、Codex 和 Pi，可在手机上继续操作，并可连接 Ollama、llama.cpp 或 LM Studio（Beta）',
    es: 'App de agente de IA de código abierto que ejecuta Claude Code, Codex y Pi en tu ordenador, continúa en el móvil y se conecta con Ollama, llama.cpp o LM Studio (beta)',
    pt: 'App de agente de IA de código aberto que executa Claude Code, Codex e Pi no seu computador, continua no celular e se conecta ao Ollama, llama.cpp ou LM Studio (beta)',
    ar: 'تطبيق وكيل ذكاء اصطناعي مفتوح المصدر يشغّل Claude Code وCodex وPi على حاسوبك ويُتابَع من الهاتف ويتصل بـ Ollama أو llama.cpp أو LM Studio (تجريبي)',
    ko: '컴퓨터에서 Claude Code, Codex, Pi를 실행하고 휴대폰에서 이어가며 Ollama, llama.cpp, LM Studio(베타)에 연결하는 오픈소스 AI 에이전트 앱',
  },
  // Comparison attributes: each value read from the project README / website on 2026-12-23; a missing key = not stated there, never false.
  compare: { localLlm: true, ollama: true, voice: true, memory: true, toolUse: true, webBrowsing: true },
  hqCountry: 'SG',
  hqCountrySource: 'https://cindy.app/privacy/index.html',
  reviewSlug: 'cindy-review',
  pqReview: {
    date: '2026-12-23',
    version: '0.1.200',
    versionSourceUrl: 'https://github.com/makecindy/cindy/releases/tag/v0.1.200',
  },
  verdict: 'Best for people who want one app for Claude Code, Codex and Pi across desktop and phone and are willing to try local models while they are labelled beta; official builds send usage analytics unless switched off, the backend is not in the repository and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: last push 2026-12-23, stable release v0.1.200 on 2026-12-22, beta v0.1.202-beta on 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/makecindy/cindy',
}
