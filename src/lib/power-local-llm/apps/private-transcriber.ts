// Local AI App Directory — Private Transcriber Offline (layer: iPhone and iPad transcription app with on-device Whisper models)
// Added 2026-12-26 (App Store group, round 25). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26: private-transcriber.com (home; robots.txt returns 404, no bar), privacy policy (effective 2025-11-16), terms of use (effective 2026-01-15),
// the App Store listing id6758046252 (US storefront: free; iOS 15.1+, iPad, iPod touch, Mac macOS 15.1+ with M1 or later, visionOS 1.0+; 41.5 MB) and Apple's lookup API
// (version 1.0.11, currentVersionReleaseDate 2026-12-02, first release 2026-01-27).
// Last upstream update 2026-12-02 -> not stale. No company, address or country in the policy or terms (email only; the England and Wales governing-law clause does not count): no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'private-transcriber',
  name: 'Private Transcriber Offline',
  categories: ['speech-to-text'],
  interfaces: ['mobile'],
  locality: 'local', // maker: Whisper runs on the device; network only for model downloads and URL import
  platforms: ['ios', 'mac'], // App Store lists iPhone, iPad, iPod touch (iOS 15.1+), Mac (macOS 15.1+, M1 or later) and Apple Vision; the website also shows an Android button with no link, no Android listing found
  worksWith: ['Whisper'],
  engine: 'builtin', // Whisper models downloaded inside the app
  license: 'Closed source', // no source repository linked; terms name open-source components (React Native, Expo, whisper.rn)
  price: 'free', // free, no in-app purchases listed (US App Store, 2026-12-26); terms say fees may be introduced later
  hardware: null, // no minimum RAM published; models 39 to 769 MB per the website
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio'],
  url: 'private-transcriber.com',
  storeLinks: {
    web: 'https://www.private-transcriber.com',
    appStore: 'https://apps.apple.com/us/app/private-transcriber-offline/id6758046252',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: the App Store listing (id6758046252, version 1.0.11, free, 41.5 MB) installs on iPhone and iPad (iOS 15.1+) and is listed for Apple-silicon Macs (macOS 15.1+) with no terminal step; Whisper models are downloaded inside the app.',
  tagline: {
    en: 'Free iPhone and iPad app that transcribes audio and video with Whisper models on the device and exports TXT, SRT, VTT and CSV',
    de: 'Kostenlose iPhone- und iPad-App, die Audio und Video mit Whisper-Modellen auf dem Gerät transkribiert und TXT, SRT, VTT und CSV exportiert',
    es: 'App gratuita para iPhone y iPad que transcribe audio y vídeo con modelos Whisper en el dispositivo y exporta TXT, SRT, VTT y CSV',
    fr: 'Appli gratuite pour iPhone et iPad qui transcrit audio et vidéo avec des modèles Whisper sur l’appareil et exporte en TXT, SRT, VTT et CSV',
    ja: '端末上のWhisperモデルで音声と動画を文字起こしし、TXT・SRT・VTT・CSVで書き出せる無料のiPhone・iPadアプリ',
    pt: 'App gratuito para iPhone e iPad que transcreve áudio e vídeo com modelos Whisper no aparelho e exporta TXT, SRT, VTT e CSV',
    ar: 'تطبيق مجاني لأجهزة iPhone وiPad يفرّغ الصوت والفيديو بنماذج Whisper على الجهاز ويصدّر بصيغ TXT وSRT وVTT وCSV',
    zh: '免费的 iPhone 和 iPad 应用,用设备上的 Whisper 模型转写音频和视频,可导出 TXT、SRT、VTT 和 CSV',
    ko: '기기의 Whisper 모델로 오디오와 영상을 받아 적고 TXT·SRT·VTT·CSV로 내보내는 무료 iPhone·iPad 앱',
  },
  reviewSlug: 'private-transcriber-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0.11',
    versionSourceUrl: 'https://apps.apple.com/us/app/private-transcriber-offline/id6758046252',
  },
  // Comparison attributes (speech-to-text segment) from the website read 2026-12-26 (maker statement: 99+ languages); a missing key = not stated there, never false.
  compare: { languages: 99 },
  verdict: 'Best for iPhone and iPad owners who want a free app that, per its privacy policy, transcribes with Whisper models on the device and exports subtitle formats; limited by a website that disagrees with the App Store listing on exports and platforms, an unidentified maker, models that must be downloaded first, and speed, accuracy and privacy claims PromptQuorum could not test.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-02', // Apple lookup API currentVersionReleaseDate (version 1.0.11), read 2026-12-26; 24 days old, stale warning off
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6758046252',
}
