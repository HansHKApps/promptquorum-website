// Local AI App Directory — WavePrompt (layer: audio; free local text-to-music generator for Mac and Windows by discoDSP)
// Added 2026-12-27 from the owner's link. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-27 (not hands-on tested): discodsp.com/waveprompt (page, System Requirements, Licensing and Credit,
// structured data), discodsp.com/changelog/waveprompt (version history 1.0 to 1.4, undated), discodsp.com/info (legal and
// privacy page), download.discodsp.com headers, huggingface.co/m-a-p/YuE2-3B model card (cc-by-nc-4.0).
// HQ: discoDSP LLC, 2105 Vista Oeste Suite E 3279, Albuquerque, NM 87120, USA (legal page) -> US.
// Last upstream update: 2026-12-15 (installers of version 1.4) -> NOT stale.
// Price: free (page: "a free app"; structured data price 0.00 USD). No repository or licence text for the app found.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'waveprompt',
  name: 'WavePrompt',
  categories: ['music-audio'],
  interfaces: ['desktop'],
  locality: 'local', // page: generation runs on the GPU, no server, no account, no upload; network for model downloads and update checks (version history)
  platforms: ['mac', 'win'], // Apple Silicon only on Mac (Intel Macs not supported); Windows 10/11 64-bit
  worksWith: null,
  engine: 'builtin',
  license: 'Closed source', // no repository or licence text found for the app; the YuE2 model weights are CC BY-NC 4.0 (page)
  price: 'free',
  // 16 GB memory is the floor on both systems (page). The 12 GB video-memory figure applies only to NVIDIA cards on
  // Windows (Intel Arc and a slow CPU path exist), so it is left out of this single-number field.
  hardware: { ramGb: 16, vramGb: null, cpuOnly: false },
  stars: null,
  addedDate: '2026-12-27',
  status: 'listed',
  uses: ['audio'],
  url: 'discodsp.com/waveprompt',
  storeLinks: {
    web: 'https://www.discodsp.com/waveprompt/',
  },
  installEffort: 'installer',
  installEvidence: 'Download buttons on discodsp.com/waveprompt redirect to WavePromptMac.1.4.dmg (195 MB, file dated 2026-12-15) and WavePromptWin.1.4.exe (138 MB, file dated 2026-12-15); models (about 10 GB) download inside the app or during Windows setup; checked 2026-12-27',
  tagline: {
    en: 'Free local music generator for Mac and Windows that turns a text prompt into loops, vocal phrases and songs; needs 16 GB of memory',
    de: 'Kostenloser lokaler Musikgenerator für Mac und Windows: macht aus einem Text Loops, Gesangsphrasen und Songs; braucht 16 GB Speicher',
    fr: 'Générateur de musique local et gratuit pour Mac et Windows : boucles, phrases chantées et morceaux à partir d’un texte ; 16 Go de mémoire requis',
    es: 'Generador de música local y gratuito para Mac y Windows: crea bucles, frases cantadas y canciones a partir de un texto; requiere 16 GB de memoria',
    pt: 'Gerador de música local e gratuito para Mac e Windows: cria loops, frases cantadas e músicas a partir de um texto; exige 16 GB de memória',
    ja: 'MacとWindows向けの無料ローカル音楽生成アプリ。テキストからループ、歌唱フレーズ、楽曲を作成。メモリ16GBが必要',
    zh: '适用于 Mac 和 Windows 的免费本地音乐生成应用，可根据文字生成循环片段、人声乐句和完整歌曲；需要 16 GB 内存',
    ar: 'مولّد موسيقى محلي ومجاني لنظامي Mac وWindows ينشئ مقاطع متكررة وعبارات غنائية وأغاني من وصف نصي؛ يتطلب 16 غيغابايت من الذاكرة',
    ko: 'Mac과 Windows용 무료 로컬 음악 생성 앱. 텍스트로 루프, 보컬 구절, 노래를 만듭니다. 메모리 16GB 필요',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://www.discodsp.com/info/',
  reviewSlug: 'waveprompt-review',
  pqReview: {
    date: '2026-12-27',
    version: '1.4',
    versionSourceUrl: 'https://www.discodsp.com/changelog/waveprompt/',
  },
  // Comparison attributes from the maker's page, read 2026-12-27 (a missing key = not stated, never false).
  compare: { desktopApp: true, musicGeneration: true, midi: true },
  verdict: 'Best for producers who want free offline loops, vocal phrases and songs from a text prompt and own 16 GB of memory plus an Apple Silicon Mac or a recent GPU; limited by roughly 10 GB of model downloads, non-commercial model licences and audio quality that PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-27',
  // The version history carries no dates. Date = Last-Modified of both 1.4 installers on download.discodsp.com (2026-12-15);
  // the product page's structured data says dateModified 2026-12-16.
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://www.discodsp.com/changelog/waveprompt/',
}
