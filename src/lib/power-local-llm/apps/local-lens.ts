// Local AI App Directory — Local Lens: on-device photo organizer; LL Agent is its Claude (MCP) connector.
// Added 2026-12-25 (owner batch). No maker outreach; no founder badge.
// Facts verified 2026-12-25 against www.locallens.in (home, privacy, terms, license, pricing, refund), ashesbloom/LocalLens (README,
// release v3.2.0, CHANGELOG, persona_manager.py) and ashesbloom/locallens_mcp_agent (README, release v1.5.0).
// The app is AGPL-3.0 and free; the LL Agent add-on is BSL 1.1 with a free tier and a paid Pro plan. Stars 187 = app repo (GitHub API).
// Last upstream update: 2026-10-12 = release v3.2.0 -> not stale.
// HQ IN: privacy policy and terms name an individual based in India; no impressum page exists.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'local-lens',
  name: 'Local Lens',
  categories: ['photo-libraries', 'vision-ocr', 'file-organization'],
  interfaces: ['desktop'],
  locality: 'local', // processing on device; with LL Agent in Claude Desktop, text results (paths, place names, people's names) go to Claude
  platforms: ['mac', 'win'], // Apple Silicon and Windows; Linux "coming soon"
  worksWith: ['Claude Desktop', 'MCP', 'Ollama'],
  engine: 'builtin', // face_recognition / dlib bundled
  license: 'AGPL-3.0',
  price: 'free', // the app; LL Agent Pro is a paid add-on
  hardware: null,
  stars: 187,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['image'],
  url: 'www.locallens.in',
  storeLinks: { web: 'https://www.locallens.in', github: 'https://github.com/ashesbloom/LocalLens' },
  installEffort: 'installer',
  installEvidence: 'Release v3.2.0 assets x64-setup.exe, x64 .msi and aarch64 .dmg; README also gives a Homebrew command; checked 2026-12-25',
  mcpSupport: true,
  hqCountry: 'IN',
  hqCountrySource: 'https://www.locallens.in/privacy',
  tagline: {
    en: 'Free AGPL-3.0 photo organizer that sorts folders by face, place and date on your computer, with an optional connector for Claude',
    de: 'Kostenloser Foto-Organizer unter AGPL-3.0, der Ordner auf Ihrem Rechner nach Gesicht, Ort und Datum sortiert, mit optionalem Connector für Claude',
    fr: 'Organiseur de photos gratuit sous AGPL-3.0 qui classe les dossiers par visage, lieu et date sur votre ordinateur, avec un connecteur facultatif pour Claude',
    ja: '顔・場所・日付でパソコン内の写真フォルダーを整理し、任意でClaudeと連携できる、AGPL-3.0の無料写真整理アプリ',
    zh: '免费的 AGPL-3.0 照片整理应用，在本机按人脸、地点和日期整理文件夹，可选接入 Claude',
    es: 'Organizador de fotos gratuito con AGPL-3.0 que ordena carpetas por cara, lugar y fecha en tu ordenador, con un conector opcional para Claude',
    pt: 'Organizador de fotos gratuito sob AGPL-3.0 que separa pastas por rosto, lugar e data no seu computador, com conector opcional para o Claude',
    ar: 'منظم صور مجاني برخصة AGPL-3.0 يرتب المجلدات حسب الوجه والمكان والتاريخ على حاسوبك، مع موصل اختياري لـClaude',
    ko: '내 컴퓨터에서 얼굴, 장소, 날짜별로 폴더를 정리하고 선택적으로 Claude와 연결하는 AGPL-3.0 무료 사진 정리 앱',
  },
  reviewSlug: 'local-lens-review',
  pqReview: { date: '2026-12-25', version: '3.2.0', versionSourceUrl: 'https://github.com/ashesbloom/LocalLens/releases' },
  compare: {  }, // vision-ocr segment attributes are not stated by the project
  verdict: 'Best for Windows and Apple Silicon users who want free on-device photo sorting by person, place and date; limited by no Linux or Intel Mac build, a macOS app that is not notarised, text about the library going to Claude when the LL Agent connector is used, and accuracy PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-12',
  lastUpstreamUpdateSource: 'https://github.com/ashesbloom/LocalLens/releases',
}
