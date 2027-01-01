// Local AI App Directory — Remiqora (layer: audio; free MIT local AI music studio with stems and a multitrack editor)
// Added 2026-12-25 (not hands-on tested). Review: remiqora-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: remiqora.com, github.com/inikolax/remiqora (README, release v0.9.0), YuE MODEL_LICENSE.
// No privacy policy, terms or impressum found -> no HQ flag. All releases are pre-releases.
// Last upstream update: 2026-12-29 (release v0.10.0, read 2027-01-01) -> NOT stale.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'remiqora',
  name: 'Remiqora',
  categories: ['music-audio', 'stem-separation-cleanup'],
  interfaces: ['desktop', 'web'],
  locality: 'local', // maker: models run on the computer; network = model downloads
  platforms: ['mac', 'win', 'linux'],
  worksWith: null,
  engine: 'builtin',
  license: 'MIT', // app code; model weights carry their own licences
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: false }, // NVIDIA RTX or Apple Silicon required; VRAM figures differ per engine
  stars: 420, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'remiqora.com',
  storeLinks: { web: 'https://remiqora.com', github: 'https://github.com/inikolax/remiqora' },
  installEffort: 'installer',
  installOn: ['mac', 'win'],
  installEvidence: 'GitHub release v0.10.0 (2026-12-29, pre-release): README links a Windows and a macOS installer; Linux runs from setup scripts. Unsigned. Checked 2027-01-01.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { desktopApp: true, musicGeneration: true, midi: true },
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/inikolax/remiqora/releases/tag/v0.10.0',
  pqReview: { date: '2027-01-01', version: '0.10.0', versionSourceUrl: 'https://github.com/inikolax/remiqora/releases/tag/v0.10.0' },
  tagline: {
    en: 'Free MIT music studio that runs open song models on your computer, with stems and a multitrack editor',
    de: 'Kostenloses MIT-Musikstudio, das offene Songmodelle auf dem eigenen Rechner ausführt, mit Stems und Mehrspur-Editor',
    fr: 'Studio musical gratuit (MIT) qui exécute des modèles de chansons ouverts sur votre ordinateur, avec pistes séparées et éditeur multipiste',
    es: 'Estudio musical gratuito (MIT) que ejecuta modelos abiertos de canciones en tu ordenador, con pistas separadas y editor multipista',
    pt: 'Estúdio musical gratuito (MIT) que roda modelos abertos de canções no seu computador, com stems e editor multipista',
    ja: 'オープンな楽曲モデルを自分のPCで動かす無料の音楽スタジオ（MIT）。ステム分離とマルチトラック編集に対応',
    zh: '免费的 MIT 音乐工作室，在自己电脑上运行开放歌曲模型，支持分轨和多轨编辑',
    ar: 'استوديو موسيقى مجاني (MIT) يشغّل نماذج أغانٍ مفتوحة على حاسوبك مع فصل المسارات ومحرر متعدد المسارات',
    ko: '공개 노래 모델을 내 컴퓨터에서 실행하는 무료 음악 스튜디오(MIT). 스템과 멀티트랙 편집기 제공',
  },
  reviewSlug: 'remiqora-review',
  verdict: 'Best for creators with an NVIDIA card or Apple Silicon Mac who want local song generation with stems and editing; limited by unsigned pre-release installers, large downloads and commercial rules that differ by engine.',
  lastVerifiedDate: '2027-01-01',
}
