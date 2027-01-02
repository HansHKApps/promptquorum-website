// Local AI App Directory — Orcah Studio, formerly Edit Mind (layer: video library search; native Mac app plus self-hosted Docker edition).
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: orcah-studio-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: github.com/IliasHad/orcah-studio (README, LICENSE.md = AGPL-3.0, GitHub API, release 0.40.1), orcah.app (home, pricing, changelog,
// privacy policy dated 2026-10-15, terms, about, MCP page). edit-mind.com 301-redirects to orcah.app; the README says "Orcah Studio (formerly Edit Mind)".
// Notes:
// - Two editions: self-hosted Docker edition (AGPL-3.0, free; README: active development, not yet production-ready) and a paid native Mac app
//   (Apple Silicon, macOS 14+, 16 GB+; $199 once on the pricing page, regular price listed $249; changelog v0.2.9 on 2026-11-02). Linux/Windows desktop = pre-order $149, ships 2026-12-29.
// - AI: Mac app says models run on the device (download once, ~20 GB, then offline). Docker edition: installer offers local Ollama, Gemini API (cloud) or no AI -> locality 'hybrid'.
// - HQ: the privacy policy names no country; the terms (orcah.app/terms-and-conditions, section 11) say "governed by the laws of Morocco ... courts of Rabat - Morocco" -> hqCountry MA.
// Last upstream update: 2026-12-30 (Mac app 0.5.2, orcah.app/changelog; Docker release 0.40.1 on 2026-10-25) -> NOT stale (3-month rule).
// Re-read 2027-01-01: Mac app free for 8 hours of footage, then $199 once until 2027-01-11 (regular $249), 3 devices, future updates included; Linux/Windows pre-order no longer listed.
// Free plan (orcah.app/free, 2027-01-01): one Mac, email required, no editor transfer and no MCP.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'orcah-studio',
  name: 'Orcah Studio',
  categories: ['video-editing', 'local-search', 'vision-ocr'],
  interfaces: ['desktop', 'web'],
  locality: 'hybrid', // Mac app on-device per vendor; Docker edition offers local Ollama or the cloud Gemini API
  platforms: ['mac', 'selfhosted'],
  worksWith: ['Ollama', 'Gemini API', 'Final Cut Pro', 'DaVinci Resolve', 'Adobe Premiere Pro', 'MCP'],
  engine: 'builtin', // README: Whisper, PyTorch ML service in the stack; LLM via Ollama or Gemini is configured by the user
  license: 'AGPL-3.0', // Docker edition (LICENSE.md); the Mac app is sold as a paid licence
  price: 'freemium', // Docker edition free; Mac app free for 8 hours of footage, then $199 once until 2027-01-11 (regular $249), future updates included (orcah.app/pricing, 2027-01-01)
  hardware: { ramGb: 16, vramGb: null, cpuOnly: null, variesByModel: false }, // Mac app: 16 GB+ memory, Apple Silicon M1 or later (orcah.app FAQ)
  stars: 1889, // GitHub API, 2026-12-22
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['image', 'audio'],
  url: 'orcah.app',
  storeLinks: {
    web: 'https://orcah.app',
    github: 'https://github.com/IliasHad/orcah-studio',
  },
  installEffort: 'one-command',
  installEvidence: 'README (2026-12-22): one-line install.sh that asks for the video folder and AI option and starts Docker Compose; no installer asset in GitHub Releases (only edit-mind-mcp.js). The Mac app is a paid download from orcah.app/pricing. Checked 2026-12-22.',
  hqCountry: 'MA',
  hqCountrySource: 'https://orcah.app/terms-and-conditions',
  compare: { localLlm: true, privateDocs: true }, // README: Ollama option (qwen2.5:7b-instruct example); searches the user's own video folders
  lastUpstreamUpdate: '2026-12-30',
  lastUpstreamUpdateSource: 'https://orcah.app/changelog',
  pqReview: { date: '2026-12-22', version: '0.40.1', versionSourceUrl: 'https://github.com/IliasHad/orcah-studio/releases/tag/0.40.1' },
  tagline: {
    en: 'Video knowledge base formerly called Edit Mind: indexes your footage and searches scenes by speech, faces and objects, as a paid Mac app or a free self-hosted Docker edition with local Ollama or Gemini',
    de: 'Video-Wissensdatenbank, früher Edit Mind: indexiert Ihr Material und sucht Szenen nach Sprache, Gesichtern und Objekten, als kostenpflichtige Mac-App oder kostenlose selbst gehostete Docker-Edition mit lokalem Ollama oder Gemini',
    fr: 'Base de connaissances vidéo, anciennement Edit Mind : indexe vos rushes et recherche des scènes par parole, visages et objets, en app Mac payante ou en édition Docker auto-hébergée gratuite avec Ollama local ou Gemini',
    ja: '旧称Edit Mindの動画ナレッジベース。映像をインデックス化し、話した言葉・顔・物体でシーンを検索。有料のMacアプリ、またはローカルOllamaかGeminiを使える無料のセルフホストDocker版',
    zh: '原名 Edit Mind 的视频知识库：为素材建立索引，按说话内容、人脸和物体搜索场景，提供付费 Mac 应用或可用本地 Ollama 或 Gemini 的免费自托管 Docker 版',
    es: 'Base de conocimiento de vídeo, antes Edit Mind: indexa tus grabaciones y busca escenas por voz, caras y objetos, como app de pago para Mac o edición Docker autoalojada gratuita con Ollama local o Gemini',
    pt: 'Base de conhecimento de vídeo, antes Edit Mind: indexa suas gravações e busca cenas por fala, rostos e objetos, como app pago para Mac ou edição Docker autohospedada gratuita com Ollama local ou Gemini',
    ar: 'قاعدة معرفة للفيديو كانت تُسمى Edit Mind: تفهرس لقطاتك وتبحث عن المشاهد بالكلام والوجوه والأشياء، كتطبيق ماك مدفوع أو نسخة Docker مجانية مستضافة ذاتيًا مع Ollama محلي أو Gemini',
    ko: '구 Edit Mind인 영상 지식 베이스. 영상을 색인해 말한 내용, 얼굴, 사물로 장면을 검색하며, 유료 Mac 앱 또는 로컬 Ollama나 Gemini를 쓰는 무료 셀프 호스팅 Docker 판으로 제공됩니다',
  },
  reviewSlug: 'orcah-studio-review',
  lastVerifiedDate: '2026-12-22',
}
