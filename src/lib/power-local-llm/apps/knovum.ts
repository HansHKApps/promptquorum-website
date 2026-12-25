// Local AI App Directory — Knovum (madebyzan/knovum): local-first desktop knowledge workspace
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25 from knovum.app (privacy, download), README, LICENSE, analytics worker README; GitHub API.
// v0.6.2 released 2026-12-21; substantive commits on main 2026-12-22 -> NOT stale. No impressum/terms: hqCountry unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'knovum',
  name: 'Knovum',
  categories: ['document-pdf-chat', 'notes-integrations'],
  interfaces: ['desktop'],
  locality: 'hybrid', // library and search local; answers may use a cloud provider the user chooses
  platforms: ['mac', 'win'],
  worksWith: ['Ollama', 'OpenAI', 'Anthropic', 'Gemini', 'OpenRouter'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // no minimum stated
  stars: 239,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat', 'agent'],
  url: 'knovum.app',
  storeLinks: {
    web: 'https://knovum.app',
    github: 'https://github.com/madebyzan/knovum',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'Download page lists DMG (Apple Silicon, Intel) and Windows x64 setup.exe, unsigned; checked 2026-12-25 (not run)',
  tagline: {
    en: 'Local-first workspace for notes, PDFs and recordings with cited answers',
    de: 'Lokaler Arbeitsbereich für Notizen, PDFs und Aufnahmen mit belegten Antworten',
    fr: 'Espace local pour notes, PDF et enregistrements avec réponses sourcées',
    es: 'Espacio local para notas, PDF y grabaciones con respuestas citadas',
    pt: 'Espaço local para notas, PDFs e gravações com respostas citadas',
    ja: 'ノート・PDF・録音を手元で管理し、出典付きで答える',
    zh: '本地优先管理笔记、PDF 和录音，回答附带出处',
    ar: 'مساحة محلية للملاحظات وملفات PDF والتسجيلات بإجابات موثقة',
    ko: '노트·PDF·녹음을 로컬에 모아 출처와 함께 답하는 작업 공간',
  },
  reviewSlug: 'knovum-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.6.2',
    versionSourceUrl: 'https://github.com/madebyzan/knovum/releases/tag/v0.6.2',
  },
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true },
  verdict: 'Best for people who want sources, a canvas and cited answers in one macOS or Windows app; a daily usage ping is on by default and installers are not yet signed.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-22',
  lastUpstreamUpdateSource: 'https://github.com/madebyzan/knovum/commits/main',
}
