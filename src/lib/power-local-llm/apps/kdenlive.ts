// Local AI App Directory — Kdenlive by the KDE community (layer: desktop video editor with local speech-to-text and object masking)
// Added 2026-12-25 (app intake). No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Sources (read 2026-12-25): kdenlive.org (home, download, 26.12.0 release notes of 2026-12-15), docs.kdenlive.org (installation,
// plugins, object mask), kde.org/privacypolicy-apps, kde.org impressum, github.com/KDE/kdenlive (official mirror, GPL-3.0).
// Last upstream update: 2026-12-25 (commit on master; release 26.12.0 of 2026-12-15) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'kdenlive',
  name: 'Kdenlive',
  categories: ['video-editing'],
  interfaces: ['desktop'],
  locality: 'local', // editing, VOSK/Whisper speech-to-text and SAM2 object masks run on the computer after dependency and model downloads
  platforms: ['win', 'mac', 'linux'], // the site also names BSD
  worksWith: ['Whisper', 'VOSK', 'SAM2'],
  engine: 'builtin',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true }, // manual: 4 GB for SD, 8 GB HD, 16 GB 4K
  stars: 6396, // GitHub mirror, API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'image'],
  url: 'kdenlive.org',
  storeLinks: {
    web: 'https://kdenlive.org',
    github: 'https://github.com/KDE/kdenlive',
  },
  installEffort: 'installer',
  installEvidence: 'kdenlive.org/download offers Windows installer and standalone .exe, macOS .dmg (Apple Silicon and Intel), Linux AppImage and Flatpak for 26.12.0; checked 2026-12-25 (files not downloaded)',
  tagline: {
    en: 'KDE’s free open-source video editor with speech-to-text subtitles and object masking that run on your computer',
    de: 'Freier Open-Source-Videoeditor von KDE mit Spracherkennung für Untertitel und Objektmasken auf dem eigenen Rechner',
    fr: 'Éditeur vidéo libre de KDE avec sous-titres par reconnaissance vocale et masquage d’objet exécutés sur votre ordinateur',
    ja: 'KDEの無料オープンソース動画編集ソフト。音声認識字幕とオブジェクトマスクをPC上で実行',
    zh: 'KDE 的免费开源视频剪辑软件，语音转字幕和物体蒙版在本机运行',
    es: 'Editor de vídeo libre de KDE con subtítulos por voz y máscaras de objetos que se ejecutan en tu equipo',
    pt: 'Editor de vídeo livre do KDE com legendas por reconhecimento de fala e máscaras de objetos no seu computador',
    ar: 'محرر فيديو مجاني مفتوح المصدر من KDE مع ترجمات بالتعرف على الكلام وأقنعة للأجسام تعمل على حاسوبك',
    ko: 'KDE의 무료 오픈소스 영상 편집기로, 음성 인식 자막과 객체 마스크가 내 컴퓨터에서 실행됩니다',
  },
  hqCountry: 'DE',
  hqCountrySource: 'https://kde.org/privacypolicy-apps/', // KDE e.V., registered in Germany, represents the KDE community legally (impressum: Berlin)
  reviewSlug: 'kdenlive-review',
  pqReview: { date: '2026-12-25', version: '26.12.0', versionSourceUrl: 'https://kdenlive.org/news/releases/26.12.0/' },
  // Comparison attributes from the project pages on 2026-12-25; a missing key = not stated there, never false.
  compare: { timeline: true, captions: true },
  verdict: 'Best for people who want a free, open-source desktop editor whose AI subtitles and masks run on their own computer; limited by a manual Python and model setup with downloads of several gigabytes, and by speed and quality PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://github.com/KDE/kdenlive/commits/master',
}
