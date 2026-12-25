// Local AI App Directory — TurboLLM (layer: free local LLM runtime and workspace with chat, a coding agent and OpenAI- and Anthropic-compatible APIs)
// Added 2026-12-25 from the discovery sweep (not hands-on tested). Review: turbollm-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: turbollm.dev (home, download, docs getting-started/privacy/license; robots.txt allows all), github.com/mohitsoni48/TurboLLM (README, turbollm/LICENSE.md, GitHub API releases/commits).
// Release v1.16.7 published 2026-12-23; last commit on main 2026-12-24. NOT stale (3-month rule).
// Licence: FSL-1.1-ALv2 (source-available, converts to Apache-2.0 two years after each release); GitHub API reports no licence.
// Telemetry on by default on desktop (switch off in Settings or --no-telemetry); Android build ships with it disabled (privacy docs). Builds are unsigned (download page).
// HQ: no country named in the privacy, license or download docs; the site has no imprint or terms page -> unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'turbollm',
  name: 'TurboLLM',
  categories: ['runtimes-managers', 'general-chat-clients'],
  interfaces: ['desktop', 'web', 'cli', 'mobile'],
  locality: 'local', // prompts, chats, files and keys stay on the machine per the privacy docs; usage, benchmark and crash telemetry is on by default on desktop
  platforms: ['mac', 'win', 'linux', 'android'],
  worksWith: ['llama.cpp', 'ik_llama.cpp', 'KoboldCpp', 'llamafile', 'MLX', 'vLLM', 'SGLang', 'Claude Code'],
  engine: 'both',
  license: 'FSL-1.1-ALv2 (source-available)',
  price: 'free', // free, no account per website
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 306, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'code', 'agent', 'serve'],
  url: 'turbollm.dev',
  storeLinks: {
    web: 'https://turbollm.dev/',
    github: 'https://github.com/mohitsoni48/TurboLLM',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.turbollm',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: the download page offers a Windows .exe, a macOS Apple Silicon .dmg and a Linux AppImage (all unsigned), and `npx turbollm` starts it with Node.js 22 or newer; the Android app is listed on Google Play in early access.',
  tagline: {
    en: 'Free local LLM runtime with chat, a coding agent and OpenAI- and Anthropic-compatible APIs for Windows, Mac, Linux and Android',
    de: 'Kostenlose lokale LLM-Runtime mit Chat, Coding-Agent und OpenAI- und Anthropic-kompatiblen APIs für Windows, Mac, Linux und Android',
    fr: 'Moteur LLM local gratuit avec chat, agent de code et API compatibles OpenAI et Anthropic pour Windows, Mac, Linux et Android',
    ja: 'チャット、コーディングエージェント、OpenAI・Anthropic互換APIを備えた、Windows・Mac・Linux・Android向けの無料ローカルLLM実行環境',
    zh: '免费本地 LLM 运行环境，带聊天、编程智能体和兼容 OpenAI 与 Anthropic 的 API，支持 Windows、Mac、Linux 和 Android',
    es: 'Motor de LLM local gratuito con chat, agente de código y API compatibles con OpenAI y Anthropic para Windows, Mac, Linux y Android',
    pt: 'Motor de LLM local gratuito com chat, agente de código e APIs compatíveis com OpenAI e Anthropic para Windows, Mac, Linux e Android',
    ar: 'بيئة تشغيل نماذج لغوية محلية مجانية بدردشة ووكيل برمجة وواجهات متوافقة مع OpenAI وAnthropic لأنظمة Windows وMac وLinux وAndroid',
    ko: '채팅, 코딩 에이전트, OpenAI·Anthropic 호환 API를 갖춘 Windows·Mac·Linux·Android용 무료 로컬 LLM 실행 환경',
  },
  mcpSupport: true, // docs: MCP servers list
  compare: { openaiApi: true, desktopApp: true, headless: true },
  reviewSlug: 'turbollm-review',
  pqReview: { date: '2026-12-25', version: '1.16.7', versionSourceUrl: 'https://github.com/mohitsoni48/TurboLLM/releases' },
  verdict: 'Best for people who want a free local runtime with chat, a coding agent and OpenAI- and Anthropic-compatible APIs in one app and accept unsigned installers; limited by a source-available license, telemetry on by default, a young solo-maintained project and speed claims PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-23',
  lastUpstreamUpdateSource: 'https://github.com/mohitsoni48/TurboLLM/releases',
}
