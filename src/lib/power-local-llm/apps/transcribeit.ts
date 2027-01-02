// Local AI App Directory — TranscribeIt by SoftOrbits (Windows batch transcription of audio and video files).
// Added 2027-01-01 from a maker email (not hands-on tested). No founder-review badge.
// Sources read 2027-01-01: softorbits.net/audio-video-to-text-transcriber/, /how-to/best-audio-transcription-software.html (maker article),
// /privacy-policy.html, /terms.html, /about.html, /order.html, and the maker's own winget submission (microsoft/winget-pkgs PR 517048, merged 2026-12-31).
// - local: recognition runs on the PC (Parakeet V3, about 400 MB, downloaded once). Network use per privacy policy: paid-licence activation
//   (key, e-mail, app version, hardware identifier), update/offer check, error reports only on confirmation.
// - Version: winget 1.3.0 (installer download.softorbits.com/filesNew/v/1.3.0/, Last-Modified 2026-12-15); the product page still showed 1.0 / 28/09/26.
// - Free mode: 3 files a day (maker article and winget description); the EULA names a 20-day evaluation period. Product page "from $6.99 / month", order page $49.99.
// - HQ: SoftOrbits Co Ltd, Koh Phangan, Thailand (about page, Thai tax and DBD numbers); the same page also lists a US address.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'transcribeit',
  name: 'TranscribeIt',
  categories: ['speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['win'],
  worksWith: ['Parakeet'],
  engine: 'builtin',
  license: 'Proprietary',
  price: 'freemium', // 3 files a day free; paid licence removes the cap
  hardware: { ramGb: 4, vramGb: null, cpuOnly: true, variesByModel: false }, // product page: 4 GB RAM or above, GPU optional
  stars: null,
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio'],
  url: 'www.softorbits.net/audio-video-to-text-transcriber/',
  storeLinks: { web: 'https://www.softorbits.net/audio-video-to-text-transcriber/' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-01: softorbits.net offers AudioVideoToText.exe and a Microsoft Store listing; the winget manifest 1.3.0 names an Inno Setup installer (per user). The speech model is downloaded on first run.',
  hqCountry: 'TH',
  hqCountrySource: 'https://www.softorbits.net/about.html',
  tagline: {
    en: 'Windows app that transcribes audio and video files in batches to text and SRT on your PC, with three free files a day',
    de: 'Windows-App, die Audio- und Videodateien stapelweise auf Ihrem PC in Text und SRT umwandelt, drei Dateien pro Tag kostenlos',
    fr: 'Application Windows qui transcrit par lots des fichiers audio et vidéo en texte et SRT sur votre PC, trois fichiers gratuits par jour',
    ja: '音声・動画ファイルをPC上でまとめてテキストとSRTに文字起こしするWindowsアプリ。無料は1日3ファイルまで',
    zh: '在电脑上批量把音频和视频文件转写为文本和 SRT 的 Windows 应用，每天可免费处理 3 个文件',
    es: 'App para Windows que transcribe por lotes archivos de audio y vídeo a texto y SRT en tu PC, con tres archivos gratis al día',
    pt: 'App para Windows que transcreve em lote arquivos de áudio e vídeo em texto e SRT no seu PC, com três arquivos grátis por dia',
    ar: 'تطبيق لويندوز يفرّغ ملفات الصوت والفيديو على دفعات إلى نص وملفات SRT على حاسوبك، مع ثلاثة ملفات مجانية يوميًا',
    ko: '오디오·영상 파일을 PC에서 일괄로 텍스트와 SRT로 변환하는 Windows 앱. 하루 3개 파일 무료',
  },
  compare: { languages: 25, realtime: false, speakerLabels: true, cpuUsable: true }, // product page and maker article 2027-01-01; "This app transcribes recorded files"
  lastUpstreamUpdate: '2026-12-15',
  lastUpstreamUpdateSource: 'https://download.softorbits.com/filesNew/v/1.3.0/AudioVideoToText.exe',
  reviewSlug: 'transcribeit-review',
  pqReview: { date: '2027-01-01', version: '1.3.0', versionSourceUrl: 'https://github.com/microsoft/winget-pkgs/pull/517048' },
  verdict: 'Best for Windows users who want to turn a folder of recordings into text and SRT files on their own PC; limited by Windows only, no live dictation, 25 languages as stated by the maker, closed source, a three-files-a-day free mode, and accuracy that PromptQuorum has not tested.',
  lastVerifiedDate: '2027-01-01',
}
