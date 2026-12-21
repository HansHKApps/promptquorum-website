// Local AI App Directory — AFFiNE (layer: notes / knowledge workspace; desktop, mobile, web and self-hosted server).
// Added 2026-12-21 from the owner's request (not hands-on tested). Review: affine-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-21: github.com/toeverything/AFFiNE (README, LICENSE, GitHub API, Releases), docs.affine.pro (self-host requirements, AI BYOK),
// affine.pro (pricing, privacy, terms, download).
// Notes:
// - Licence is mixed: LICENSE says everything outside packages/backend and packages/common/native is MIT; those directories are under the AFFiNE
//   Enterprise Edition licence (packages/backend/server/LICENSE: production use needs agreement with the EE Terms or a subscription).
// - AI is cloud-based: AFFiNE AI is a paid add-on ($8.9/month billed annually); self-hosters add OpenAI/Anthropic/Gemini/FAL keys (BYOK).
//   Custom OpenAI-compatible endpoints need an admin flag, private-network endpoints a second flag (off by default); local engines are not named
//   in the docs read -> locality 'hybrid' (workspace local-first, AI cloud), localLlm in `compare` left unset.
// - Stable release v0.27.4 (2026-08-18); v0.27.5-beta.7 and daily canary builds are pre-releases (2026-12-21).
// - HQ: the terms give the company address (2 Havelock Rd, Singapore).
// Last upstream update: 2026-12-21 (release + push) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'affine',
  name: 'AFFiNE',
  categories: ['notes-integrations'],
  interfaces: ['desktop', 'web', 'mobile'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'ios', 'android', 'selfhosted'],
  worksWith: ['OpenAI API', 'Anthropic API', 'Gemini API'],
  engine: 'external',
  license: 'MIT (editor); server under AFFiNE EE licence',
  price: 'freemium', // local workspaces free; Cloud Pro $6.75/month, Team $10/seat/month, AFFiNE AI $8.9/month billed annually (affine.pro/pricing, 2026-12-21)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false },
  stars: 83163, // GitHub API, 2026-12-21
  addedDate: '2026-12-21',
  status: 'listed',
  uses: ['docs'],
  url: 'affine.pro',
  hqCountry: 'SG',
  hqCountrySource: 'https://affine.pro/terms',
  storeLinks: {
    web: 'https://affine.pro',
    github: 'https://github.com/toeverything/AFFiNE',
    appStore: 'https://apps.apple.com/app/notes-whiteboard-ai-affine/id6736937980',
    googlePlay: 'https://play.google.com/store/apps/details?id=app.affine.pro',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.27.4 (stable, 2026-08-18) has .dmg (macOS arm64/x64), .exe (Windows x64/arm64), .AppImage/.deb/.flatpak (Linux); iOS App Store and Google Play listings and the web app also exist (affine.pro/download). Checked 2026-12-21.',
  compare: { noteApp: 'AFFiNE (own workspace)', semanticSearch: true }, // docs.affine.pro AI page: Gemini key used for semantic indexing (embedding), 2026-12-21
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/toeverything/AFFiNE/releases',
  pqReview: { date: '2026-12-21', version: '0.27.4', versionSourceUrl: 'https://github.com/toeverything/AFFiNE/releases/tag/v0.27.4' },
  tagline: {
    en: 'Open-source, local-first workspace for docs, whiteboards and databases; the AI features call cloud providers such as OpenAI, Anthropic or Gemini',
    de: 'Quelloffener Local-First-Arbeitsbereich für Dokumente, Whiteboards und Datenbanken; die KI-Funktionen nutzen Cloud-Anbieter wie OpenAI, Anthropic oder Gemini',
    fr: 'Espace de travail open source et local-first pour documents, tableaux blancs et bases de données ; l’IA passe par des fournisseurs cloud comme OpenAI, Anthropic ou Gemini',
    ja: '文書・ホワイトボード・データベースのためのオープンソースのローカルファーストなワークスペース。AI機能はOpenAI、Anthropic、Geminiなどのクラウド経由',
    zh: '面向文档、白板和数据库的开源本地优先工作区；AI 功能调用 OpenAI、Anthropic 或 Gemini 等云端服务商',
    es: 'Espacio de trabajo local-first y de código abierto para documentos, pizarras y bases de datos; la IA llama a proveedores en la nube como OpenAI, Anthropic o Gemini',
    pt: 'Espaço de trabalho local-first e de código aberto para documentos, quadros brancos e bancos de dados; a IA chama provedores na nuvem como OpenAI, Anthropic ou Gemini',
    ar: 'مساحة عمل مفتوحة المصدر تعطي الأولوية للبيانات المحلية للمستندات واللوحات البيضاء وقواعد البيانات؛ ميزات الذكاء الاصطناعي تستدعي مزوّدين سحابيين مثل OpenAI وAnthropic وGemini',
    ko: '문서, 화이트보드, 데이터베이스를 위한 오픈소스 로컬 우선 워크스페이스. AI 기능은 OpenAI, Anthropic, Gemini 같은 클라우드 제공자를 호출합니다',
  },
  reviewSlug: 'affine-review',
  lastVerifiedDate: '2026-12-21',
}
