// Local AI App Directory — Locul (layer: desktop app for scheduled AI bots with a memory built from notes; MCP server).
// Added 2026-12-14 at the owner's request (not hands-on tested). Review: locul-review. No founder-review badge.
// Sources read 2026-12-14: locul.ai (home, pricing, download, about, release notes, downloads.json), /privacy (dated 2026-12-14), /terms, help.locul.ai.
// Locality 'hybrid': local model servers (Ollama, LM Studio, llama.cpp, vLLM, Jan) work, but per the privacy policy managed AI (note text to Locul servers / OpenRouter)
// and cloud memory backup are defaults when signed in. The homepage line "Nothing goes to our servers" conflicts with that; the policy is followed.
// License: proprietary (terms: apps belong to Ertiqah LLC). Price: free plan; Personal Cloud $12/mo, Team $199/mo (pricing page).
// HQ: about page names Ertiqah LLC, registered in Delaware, USA.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'locul',
  name: 'Locul',
  categories: ['personal-assistants', 'agent-memory'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Claude Code', 'Codex', 'Grok CLI', 'Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'Jan', 'OpenRouter', 'MCP clients'],
  engine: 'external',
  license: 'Proprietary',
  price: 'freemium',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-14',
  status: 'listed',
  uses: ['agent', 'docs'],
  url: 'locul.ai',
  installEffort: 'installer',
  installEvidence: 'locul.ai/download and downloads.json checked 2026-12-14: Locul_1.0.100_aarch64.dmg, Locul_1.0.100_x64.dmg and Locul_1.0.100_x64-setup.exe. No Linux or mobile build.',
  tagline: {
    en: 'Desktop app for AI bots that run on a schedule and share a memory built from your notes; cloud or local models. Local-only is a setting, not the default.',
    de: 'Desktop-App für KI-Bots, die nach Zeitplan laufen und ein Gedächtnis aus Ihren Notizen teilen; Cloud- oder lokale Modelle. Rein lokal ist eine Einstellung, nicht Standard.',
    fr: 'Application de bureau pour des bots IA planifiés qui partagent une mémoire tirée de vos notes ; modèles cloud ou locaux. Le tout-local se règle, ce n’est pas le défaut.',
    ja: '定期実行するAIボットが、メモから作った記憶を共有するデスクトップアプリ。クラウドかローカルのモデルに対応。ローカル専用は設定が必要で、初期値ではありません。',
    zh: '定时运行 AI 机器人的桌面应用，它们共享由你笔记生成的记忆；可用云端或本地模型。仅本地模式需手动设置，并非默认。',
    es: 'App de escritorio con bots de IA programados que comparten una memoria creada con tus notas; modelos en la nube o locales. Lo solo local se activa, no viene por defecto.',
    pt: 'App de desktop com bots de IA agendados que compartilham uma memória feita das suas notas; modelos na nuvem ou locais. Só local é um ajuste, não o padrão.',
    ar: 'تطبيق مكتبي لروبوتات ذكاء اصطناعي مجدولة تتشارك ذاكرة من ملاحظاتك، بنماذج سحابية أو محلية. الوضع المحلي فقط إعداد وليس افتراضيًا.',
    ko: '일정에 따라 실행되는 AI 봇이 노트 기반 메모리를 공유하는 데스크톱 앱입니다. 클라우드 또는 로컬 모델을 쓰며, 로컬 전용은 기본값이 아닌 설정입니다.',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://locul.ai/about/', // Ertiqah LLC, registered in Delaware, USA
  mcpSupport: true,
  compare: { localLlm: true, voice: true, memory: true, toolUse: true, mcp: true, ollama: true }, // verified 2026-12-14: help.locul.ai, release notes, privacy (dictation)
  verdict: 'Scheduled AI bots with a shared memory on Mac and Windows; closed source, and fully local use needs changed settings.',
  reviewSlug: 'locul-review',
  pqReview: {
    date: '2026-12-14',
    version: '1.0.100',
    versionSourceUrl: 'https://locul.ai/release-notes/',
  },
  lastVerifiedDate: '2026-12-14',
  lastUpstreamUpdate: '2026-12-14',
  lastUpstreamUpdateSource: 'https://locul.ai/release-notes/',
}
