// Local AI App Directory — Ratica (layer: translation / offline PDF book translator)
// Added 2026-12-25 in the app intake. Facts from ratica.kaancavdar.com (robots.txt allows all), the GitHub repo (README, docs/ARCHITECTURE.md,
// LICENSE) and the v0.1.4 release page, read 2026-12-25; no hands-on testing.
// local: translation runs on the computer through llama.cpp with Gemma-4-E4B-it; the app goes online only to download the engine and model on first start.
// hqCountry unset: no privacy policy, no imprint and no company or country on the site or in the repository.
// Last upstream update: 2026-10-07 = newest substantive commit on main (translation of slides, timelines, table and chart labels; code and tests);
// newest release is v0.1.4 of 2026-10-01. 80 days before the add date, so no stale warning.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ratica',
  name: 'Ratica',
  categories: ['translation'],
  interfaces: ['desktop', 'cli'],
  locality: 'local',
  platforms: ['mac', 'win', 'linux'], // Windows 10/11, macOS 12+ on Apple Silicon (M1 or newer), Linux x64
  worksWith: null,
  engine: 'builtin', // downloads its own llama.cpp build and the Gemma-4-E4B-it model on first start
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: 6, cpuOnly: true }, // README: NVIDIA GPU with 6 GB or more recommended; no GPU works but takes many hours; about 6 GB free disk
  stars: 16, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'ratica.kaancavdar.com',
  storeLinks: { web: 'https://ratica.kaancavdar.com', github: 'https://github.com/kaanncavdar/ratica' },
  installEffort: 'installer',
  installOn: ['win', 'mac'],
  installEvidence: 'Checked 2026-12-25: the v0.1.4 release ships Ratica-0.1.4-Windows-Setup.exe and Ratica-0.1.4-macOS-AppleSilicon.dmg (Linux is a .tar.gz to unpack and run); the app downloads its engine and model (about 5 to 6 GB) on first start.',
  tagline: {
    en: 'Free offline app that translates PDF books with a local Gemma model and keeps the original page layout',
    de: 'Kostenlose Offline-App, die PDF-Bücher mit einem lokalen Gemma-Modell übersetzt und das Seitenlayout des Originals beibehält',
    fr: 'Application gratuite et hors ligne qui traduit des livres PDF avec un modèle Gemma local et conserve la mise en page d\'origine',
    ja: 'ローカルのGemmaモデルでPDFの書籍を翻訳し、元のページレイアウトを保つ無料のオフラインアプリ',
    zh: '免费离线应用，用本地 Gemma 模型翻译 PDF 书籍，并保留原书页面版式',
    es: 'Aplicación gratuita y sin conexión que traduce libros en PDF con un modelo Gemma local y conserva el diseño de página original',
    pt: 'Aplicativo gratuito e offline que traduz livros em PDF com um modelo Gemma local e mantém o layout original das páginas',
    ar: 'تطبيق مجاني يعمل دون اتصال يترجم كتب PDF بنموذج Gemma محلي ويحافظ على تخطيط الصفحات الأصلي',
    ko: '로컬 Gemma 모델로 PDF 책을 번역하면서 원본 페이지 레이아웃을 유지하는 무료 오프라인 앱',
  },
  reviewSlug: 'ratica-review',
  pqReview: { date: '2026-12-25', version: '0.1.4', versionSourceUrl: 'https://github.com/kaanncavdar/ratica/releases/tag/v0.1.4' },
  // No compare block: Ratica is not named in the translation segment of compare-schema.ts.
  verdict: 'Best for readers with a text-based PDF book and an NVIDIA GPU with 6 GB or more or an Apple Silicon Mac who want a private, free translation that keeps the page layout; limited by beta status, a first download of about 5 to 6 GB, no support for scanned PDFs, very slow CPU-only translation and speed and quality claims PromptQuorum could not check.',
  compare: { localEngine: true, documents: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-10-07', // newest substantive commit on main, read 2026-12-25 (release v0.1.4 is from 2026-10-01)
  lastUpstreamUpdateSource: 'https://github.com/kaanncavdar/ratica/commits/main',
}
