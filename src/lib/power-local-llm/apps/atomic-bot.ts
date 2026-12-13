// Local AI App Directory — Atomic Bot (layer: assistant)
// Added from apps-to-add.md Section B (Hans sign-off 2026-09-05).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.
//
// Source doc's concern ("hybrid local/cloud; not confirmed as primarily local; no usage
// numbers") stands — confirmed hybrid (local/cloud/hybrid modes, user's choice), but no
// public usage figure found. Packages the open-source OpenClaw agent stack into a native
// installer app.
//
// CHECKED 2026-12-13 (see /power-local-llm/atomic-bot-review): github.com/AtomicBot-ai/atomicbot
// is a public fork of openclaw/openclaw. The root LICENSE (MIT) is OpenClaw's; the desktop app
// folder apps/electron-desktop carries PolyForm Noncommercial 1.0.0. Desktop builds: macOS
// (Apple silicon DMG) and Windows x64; atomicbot.ai also sells hosted agents used in the browser.
// The repo's own star count is not OpenClaw's.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'atomic-bot',
  name: 'Atomic Bot',
  categories: ['personal-assistants'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['OpenAI API', 'Anthropic API', 'Mistral API', 'Groq', 'Hugging Face'],
  engine: 'external',
  license: 'PolyForm Noncommercial 1.0.0 (desktop app); MIT (OpenClaw base)',
  price: 'freemium', // free to run locally (noncommercial license); hosted plans $19/$39/$79 per month, atomicbot.ai 2026-12-13
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // per github.com/AtomicBot-ai/atomicbot README: no stated RAM/GPU/VRAM requirements — it's an agent gateway/orchestrator supporting both API-based and local model backends, hardware floor depends entirely on the backend chosen; verified 2026-09-13
  stars: 331, // github.com/AtomicBot-ai/atomicbot via the GitHub API, 2026-12-13
  addedDate: '2026-09-05',
  status: 'listed',
  uses: ['agent', 'chat'],
  reviewSlug: 'atomic-bot-review',
  url: 'atomicbot.ai',
  tagline: {
    en: 'Desktop and cloud AI coworker packaging the open-source OpenClaw agent stack, runs locally or in the cloud',
    de: 'Desktop- und Cloud-KI-Kollege, der den Open-Source-OpenClaw-Agenten-Stack verpackt und lokal oder in der Cloud läuft',
    fr: 'Coéquipier IA de bureau et cloud regroupant la pile d\'agents open source OpenClaw, fonctionne en local ou dans le cloud',
    ja: 'オープンソースのOpenClawエージェントスタックをパッケージ化したデスクトップ・クラウドAIコワーカー。ローカルまたはクラウドで動作',
    zh: '打包开源OpenClaw代理堆栈的桌面与云端AI同事，可本地或云端运行',
    es: 'Compañero de trabajo de IA de escritorio y nube que empaqueta la pila de agentes de código abierto OpenClaw, funciona local o en la nube',
    pt: 'Colega de trabalho de IA de desktop e nuvem que empacota a pilha de agentes open source OpenClaw, roda localmente ou na nuvem',
    ar: 'زميل عمل بالذكاء الاصطناعي لسطح المكتب والسحابة يحزم حزمة وكيل OpenClaw مفتوحة المصدر، يعمل محلياً أو في السحابة',
    ko: '오픈소스 OpenClaw 에이전트 스택을 패키징한 데스크톱 및 클라우드 AI 동료, 로컬 또는 클라우드에서 실행',
  },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { toolUse: true },
  lastVerifiedDate: null, // TODO: not yet founder-verified
  lastUpstreamUpdate: '2026-05-26', // GitHub API (latest release or push, whichever is newer), re-read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/AtomicBot-ai/atomicbot',
}
