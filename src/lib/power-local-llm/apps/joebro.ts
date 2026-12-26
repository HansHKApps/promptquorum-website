// Local AI App Directory — JoeBro, free GPL-3.0 Mac workspace for Claude Code, Codex, OpenCode and Antigravity plus a personal agent that can use local models.
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: joebro.pages.dev (home, /faq/, /privacy/ dated 2026-11-22, Windows and Linux page; robots.txt allows all),
// github.com/joexk1/JoeBro (README, CHANGELOG.md, GETTING_STARTED.md, GPL-3.0 LICENSE, release v2.0.0 with JoeBro-2.0.0.dmg, published 2026-12-14).
// No impressum content (/impressum serves the home page); privacy page names no company, address or country -> hqCountry unset.
// The FAQ names a separate JoeBro Desktop for Windows/Linux (Python, unsigned on Windows); the README points to JoeBro Legacy for a Rust app: both noted in the review.
// Last upstream update: 2026-12-14 (release v2.0.0 and commit "Release JoeBro 2.0.0" on main) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'joebro',
  name: 'JoeBro',
  categories: ['multi-agent-orchestration', 'personal-assistants'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // app, memory and files stay on the Mac; the coding agents it drives and any cloud model you add send prompts to their providers; local models via Ollama, LM Studio, llama.cpp, vLLM
  platforms: ['mac', 'ios', 'win', 'linux'], // Mac app (macOS 26+, Apple Silicon); iPhone app built in Xcode; Windows/Linux via the separate JoeBro Desktop per the maker's FAQ
  worksWith: ['Claude Code', 'Codex', 'OpenCode', 'Antigravity', 'Ollama', 'LM Studio'],
  engine: 'external', // no bundled model runner is mentioned; local models come from a server you run
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 111, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'code', 'chat'],
  url: 'joebro.pages.dev',
  storeLinks: {
    web: 'https://joebro.pages.dev',
    github: 'https://github.com/joexk1/JoeBro',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: GitHub release v2.0.0 ships JoeBro-2.0.0.dmg (signed and notarised per the release notes) and the README also offers a one-line install script; Apple Silicon with macOS 26 or later; the iPhone app is built in Xcode and the Windows build is unsigned per the maker\'s FAQ',
  tagline: {
    en: 'Free GPL-3.0 Mac workspace for Claude Code, Codex and OpenCode with shared memory, an overnight queue and a personal agent that can use local models; needs macOS 26',
    de: 'Kostenloser GPL-3.0-Mac-Arbeitsplatz für Claude Code, Codex und OpenCode mit gemeinsamem Gedächtnis, Nachtwarteschlange und persönlichem Agenten, der lokale Modelle nutzen kann; braucht macOS 26',
    fr: 'Espace de travail Mac gratuit sous GPL-3.0 pour Claude Code, Codex et OpenCode, avec mémoire partagée, file de nuit et agent personnel pouvant utiliser des modèles locaux ; exige macOS 26',
    ja: 'Claude Code、Codex、OpenCode向けの無料GPL-3.0のMacワークスペース。共有メモリ、夜間キュー、ローカルモデルも使える個人エージェントを備え、macOS 26が必要',
    zh: '免费的 GPL-3.0 Mac 工作区，面向 Claude Code、Codex 和 OpenCode，带共享记忆、夜间队列和可用本地模型的个人智能体；需要 macOS 26',
    es: 'Espacio de trabajo gratuito para Mac con GPL-3.0 para Claude Code, Codex y OpenCode, con memoria compartida, cola nocturna y un agente personal que puede usar modelos locales; requiere macOS 26',
    pt: 'Espaço de trabalho gratuito para Mac sob GPL-3.0 para Claude Code, Codex e OpenCode, com memória compartilhada, fila noturna e um agente pessoal que pode usar modelos locais; exige macOS 26',
    ar: 'مساحة عمل مجانية لنظام Mac بترخيص GPL-3.0 لـ Claude Code وCodex وOpenCode، بذاكرة مشتركة وقائمة ليلية ووكيل شخصي يستطيع استخدام نماذج محلية؛ تتطلب macOS 26',
    ko: 'Claude Code, Codex, OpenCode용 무료 GPL-3.0 Mac 워크스페이스. 공유 메모리, 야간 대기열, 로컬 모델도 쓰는 개인 에이전트를 갖추었고 macOS 26이 필요',
  },
  compare: { localLlm: true, voice: true, memory: true, mcp: true, ollama: true, desktopApp: true, worktrees: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'joebro-review',
  pqReview: { date: '2026-12-25', version: '2.0.0', versionSourceUrl: 'https://github.com/joexk1/JoeBro/releases/tag/v2.0.0' },
  mcpSupport: true, // README and changelog: shared project memory and one MCP tool pool across agents
  // No compare block: JoeBro is not named in a compare-schema.ts segment tools list.
  verdict: 'Best for developers on a current Mac who run several coding agents and want shared memory, an overnight queue and an optional local-model personal agent; limited by macOS 26, an iPhone app you build in Xcode, two different descriptions of the Windows and Linux route, an unnamed maker and speed, quality and privacy statements PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://github.com/joexk1/JoeBro/releases/tag/v2.0.0',
}
