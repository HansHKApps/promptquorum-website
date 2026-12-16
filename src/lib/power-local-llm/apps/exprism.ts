// Local AI App Directory — Exprism (layer: creator workspace for Mac and Windows: notes, transcription, video editing, publishing, local AI).
// Added 2026-12-15 at the owner's request (not hands-on tested). Review: exprism-review. Founder-reviewed 2026-12-16.
// 2026-12-16: developer confirmed the facts on the published page (no corrections) and reported a native MCP server (not on the public pages; owner asked to add it).
// Sources read 2026-12-15: exprism.app/en/ (home), /en/features/local-ai/, /en/about/exprism/, /en/changelog/, /mentions-legales.html (French legal notices + privacy).
// Locality 'hybrid': local AI through a local engine (Ollama named as an example) works offline for summaries, sorting, transcription;
// an external AI service is an explicit opt-in; publishing, licence check and updates need the network; anonymous usage counters can be switched off.
// No terms page, licence statement, download page or GitHub repo was found: closed source assumed from "French desktop application", stated as "no licence stated".
// Price: subscription, launch offer 19 EUR per month "locked for life" (About page). Early Access.
// Version: changelog lists only 0.1.39 (2026-09-01); changelog page "Last updated 2026-09-16". Upstream last update 2026-09-01 -> >90 days: stale warning ON.
// HQ: owner decision 2026-12-15 = FR (About page: "French desktop application", publisher Maxime Berthet, country France; legal notices name a French publisher; no governing-law clause found).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'exprism',
  name: 'Exprism',
  categories: ['notes-integrations', 'video-editing', 'speech-to-text', 'mcp-servers-skills'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac', 'win'],
  worksWith: ['Ollama', 'TikTok', 'Instagram', 'YouTube', 'LinkedIn', 'X', 'Facebook'],
  engine: 'external',
  license: 'Proprietary',
  price: 'paid',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-15',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'exprism.app',
  tagline: {
    en: 'Creator workspace for Mac and Windows that joins notes, transcription, video editing and publishing; AI runs locally through an engine such as Ollama. Early Access, €19 a month. Native MCP server for agents.',
    de: 'Creator-Workspace für Mac und Windows mit Notizen, Transkription, Videoschnitt und Veröffentlichung; die KI läuft lokal über eine Engine wie Ollama. Early Access, 19 € im Monat. Nativer MCP-Server für Agenten.',
    fr: 'Espace de travail de créateur pour Mac et Windows : notes, transcription, montage vidéo et publication ; l’IA tourne en local via un moteur comme Ollama. Accès anticipé, 19 € par mois. Serveur MCP natif pour les agents.',
    ja: 'ノート、文字起こし、動画編集、公開をまとめたMac・Windows向けのクリエイター用ワークスペース。AIはOllamaなどのエンジンでローカル実行します。早期アクセス、月額19ユーロ。エージェント向けのネイティブMCPサーバー付き。',
    zh: '面向 Mac 和 Windows 的创作者工作台，整合笔记、转写、视频剪辑与发布；AI 通过 Ollama 等引擎在本地运行。抢先体验版，每月 19 欧元。内置面向智能体的原生 MCP 服务器。',
    es: 'Espacio de trabajo para creadores en Mac y Windows que une notas, transcripción, edición de vídeo y publicación; la IA se ejecuta en local con un motor como Ollama. Acceso anticipado, 19 € al mes. Servidor MCP nativo para agentes.',
    pt: 'Espaço de trabalho para criadores no Mac e no Windows que reúne notas, transcrição, edição de vídeo e publicação; a IA roda localmente por um motor como o Ollama. Acesso antecipado, 19 € por mês. Servidor MCP nativo para agentes.',
    ar: 'مساحة عمل للمبدعين على Mac وWindows تجمع الملاحظات والتفريغ النصي وتحرير الفيديو والنشر؛ يعمل الذكاء الاصطناعي محليًا عبر محرك مثل Ollama. وصول مبكر، 19 يورو شهريًا. خادم MCP مدمج للوكلاء.',
    ko: '노트, 전사, 영상 편집, 게시를 하나로 묶은 Mac·Windows용 크리에이터 워크스페이스입니다. AI는 Ollama 같은 엔진으로 로컬에서 실행됩니다. 얼리 액세스, 월 19유로. 에이전트용 네이티브 MCP 서버를 갖췄습니다.',
  },
  hqCountry: 'FR',
  hqCountrySource: 'https://exprism.app/en/about/exprism/', // "French desktop application"; publisher Maxime Berthet, country France (owner confirmed FR 2026-12-15)
  mcpSupport: true, // per the developer, 2026-12-16
  founderReviewedDate: '2026-12-16',
  compare: { noteApp: 'Built-in notes (plain files)', localLlm: true }, // verified 2026-12-15: exprism.app/en/features/local-ai/
  verdict: 'A one-person creator workspace with local AI that works offline; closed source, Early Access, last update September 2026.',
  reviewSlug: 'exprism-review',
  pqReview: {
    date: '2026-12-15',
    version: '0.1.39',
    versionSourceUrl: 'https://exprism.app/en/changelog/',
  },
  lastVerifiedDate: '2026-12-16',
  staleWarningSnoozeUntil: '2027-03-15', // owner 2026-12-15: founder says it is alive and will update; no stale banner until then
  lastUpstreamUpdate: '2026-09-01',
  lastUpstreamUpdateSource: 'https://exprism.app/en/changelog/',
}
