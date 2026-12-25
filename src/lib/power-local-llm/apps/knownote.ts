// Local AI App Directory — KnowNote by MrSibe (local-first document research workspace).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Sources read 2026-12-25: knownote.pages.dev (home, download, local-rag, compare), github.com/MrSibe/KnowNote (README, release v1.5.3, issues).
// Not installed or tested. The website still showed 1.3.0 on that date; GitHub Releases had 1.5.3.
// Last upstream update: 2026-10-02 (release 1.5.3 and commits the same day).
// HQ: no privacy policy, imprint or terms page found -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'knownote',
  name: 'KnowNote',
  categories: ['document-pdf-chat'],
  interfaces: ['desktop'],
  locality: 'hybrid', // embedding and search run in the app; the chat endpoint can be local (Ollama) or a cloud API
  platforms: ['mac', 'win'], // macOS Apple Silicon only; no Linux release
  worksWith: ['Ollama', 'OpenAI-compatible APIs'],
  engine: 'external',
  license: 'GPL 3.0',
  price: 'free',
  hardware: null,
  stars: 1181,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'knownote.pages.dev',
  storeLinks: {
    web: 'https://knownote.pages.dev/download/',
    github: 'https://github.com/MrSibe/KnowNote',
  },
  installEffort: 'installer',
  installEvidence: 'Release v1.5.3 assets: knownote-1.5.3-setup.exe and knownote-1.5.3-arm64.dmg (unsigned; macOS needs the quarantine flag removed once, per README); checked 2026-12-25 (not downloaded)',
  tagline: {
    en: 'Free GPL desktop app that answers from your documents with passage references; you connect your own local or cloud model',
    de: 'Kostenlose GPL-Desktop-App, die aus Ihren Dokumenten mit Textstellen antwortet; das lokale oder Cloud-Modell verbinden Sie selbst',
    fr: 'Application de bureau GPL gratuite qui répond à partir de vos documents avec passages cités ; vous branchez votre modèle local ou cloud',
    es: 'App de escritorio GPL gratuita que responde desde tus documentos citando pasajes; tú conectas el modelo local o en la nube',
    pt: 'App de desktop GPL gratuito que responde a partir dos seus documentos citando trechos; você conecta o modelo local ou na nuvem',
    ja: '手元の文書から根拠箇所付きで回答するGPLの無料デスクトップアプリ。モデルはローカルかクラウドを自分で接続',
    zh: '根据你的文档作答并标注段落的免费 GPL 桌面应用，本地或云端模型需自行连接',
    ar: 'تطبيق سطح مكتب مجاني بترخيص GPL يجيب من مستنداتك مع ذكر المقاطع، وتوصل أنت نموذجك المحلي أو السحابي',
    ko: '내 문서를 근거 구절과 함께 답하는 GPL 무료 데스크톱 앱. 로컬 또는 클라우드 모델은 직접 연결',
  },
  reviewSlug: 'knownote-review',
  pqReview: { date: '2026-12-25', version: '1.5.3', versionSourceUrl: 'https://github.com/MrSibe/KnowNote/releases' },
  // README + website on 2026-12-25; a missing key = not stated, never false.
  compare: { localLlm: true, multiFormat: true, citations: true, desktopApp: true },
  verdict: 'Best for one person who wants cited answers from private documents without running a server and already has a model endpoint; early-stage, one maintainer, unsigned builds, no Linux or Intel Mac release.',
  mcpSupport: true,
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-02',
  lastUpstreamUpdateSource: 'https://github.com/MrSibe/KnowNote/releases',
}
