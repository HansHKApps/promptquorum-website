// Local AI App Directory — logseq-copilot (layer: tools)
// Migrated from local-llm-software-directory-2026.ts (Phase 1 data migration).
// Plan: see-the-directory-page-virtual-cocke.md
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'logseq-copilot',
  name: 'logseq-copilot',
  categories: ['notes-integrations'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI API', 'Google Gemini API'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // logseq-copilot is a Logseq plugin with no built-in inference engine — per PromptQuorum's own logseq-copilot-review.ts research (against github.com/jarodise/logseq-copilot), it only calls out to a configured OpenAI-compatible endpoint (local Ollama/LM Studio or cloud Gemini/Grok), so hardware floor depends entirely on that backend, verified 2026-09-13
  stars: 19,
  addedDate: '2026-09-04',
  status: 'listed',
  uses: ['docs'],
  url: 'github.com/jarodise/logseq-copilot', // corrected 2026-09-12: the 2026-09-04 "fix" to EINDEX/logseq-copilot was itself wrong — eindex/logseq-copilot is a browser extension with zero AI/LLM features and does not match worksWith below; the real repo matching worksWith (Ollama, LM Studio, OpenAI API, Google Gemini API) is JARODISE/logseq-copilot (MIT license, 17 stars) — see reviewSlug for the full write-up
  tagline: {
    en: 'Logseq plugin that sends a block to a local or cloud model and inserts the reply',
    de: 'Logseq-Plugin, das einen Block an ein lokales oder Cloud-Modell schickt und die Antwort einfügt',
    fr: 'Plugin Logseq qui envoie un bloc à un modèle local ou cloud et insère la réponse',
    ja: 'ブロックをローカルまたはクラウドのモデルに送り、返答を挿入するLogseqプラグイン',
    zh: '把块发送给本地或云端模型并插入回复的Logseq插件',
    es: 'Plugin de Logseq que envía un bloque a un modelo local o en la nube e inserta la respuesta',
    pt: 'Plugin do Logseq que envia um bloco a um modelo local ou em nuvem e insere a resposta',
    ar: 'إضافة Logseq ترسل كتلة إلى نموذج محلي أو سحابي وتُدرج الرد',
    ko: '블록을 로컬 또는 클라우드 모델에 보내고 답변을 삽입하는 Logseq 플러그인',
  },
  reviewSlug: 'logseq-copilot-review',
  pqReview: { date: '2026-12-13', version: 'v0.7.5', versionSourceUrl: 'https://github.com/jarodise/logseq-copilot/releases/tag/v0.7.5' },
  // Comparison attributes: each value verified against the project's official README/site on 2026-09-20; a missing key = not stated there, never false.
  compare: { localLlm: true, noteApp: 'Logseq' },
  lastVerifiedDate: '2026-12-13',
  lastUpstreamUpdate: '2025-01-10', // GitHub API (latest release or push, whichever is newer), (last commit; latest release v0.7.5 is 2024-12-24), read 2026-12-13
  lastUpstreamUpdateSource: 'https://github.com/jarodise/logseq-copilot',
}
