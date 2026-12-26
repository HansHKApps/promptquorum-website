// Local AI App Directory — TongueType by A Beautiful Site, LLC (Mac menu-bar dictation and file transcription with an on-device speech model)
// Added 2026-12-25. Not hands-on tested; no founder badge.
// Sources read 2026-12-25: tonguetype.app (home, /changelog, /docs/getting-started, /docs/pro, /docs/file-transcription, /docs/permissions, /privacy, /terms).
// HQ: not clear. The privacy policy and terms name A Beautiful Site, LLC but give no address, country or governing law -> hqCountry unset.
// Closed source (terms forbid reverse engineering); own website; no GitHub repo, so no stars.
// Last upstream update: 2026-12-19 (release 2.0.2 in the changelog) -> NOT stale.
// Compare block filled: Speech-to-text segment (subs speech-to-text/dictation).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'tonguetype',
  name: 'TongueType',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac'],
  stars: null,
  worksWith: ['NVIDIA Parakeet', 'Apple Neural Engine', 'iCloud'],
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium', // free plan: 5 min live dictation a week; Pro $19.99 USD one-time (tonguetype.app/docs/pro, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // Apple silicon (M1-M4), macOS 14+, about 650 MB disk
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'tonguetype.app',
  storeLinks: {
    web: 'https://tonguetype.app/',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Checked 2026-12-25: disk image TongueType-2.0.2.dmg from tonguetype.app, drag to Applications; first-run wizard downloads the speech model (about 630 MB)',
  tagline: {
    en: 'Mac menu-bar app that types what you say at the cursor and transcribes audio and video files with an on-device speech model; free plan allows 5 minutes of live dictation a week',
    de: 'Mac-Menüleisten-App, die Gesprochenes am Cursor eintippt und Audio- und Videodateien mit einem Sprachmodell auf dem Gerät transkribiert; der Gratis-Tarif erlaubt 5 Minuten Live-Diktat pro Woche',
    fr: "Appli Mac de la barre des menus qui saisit ce que vous dites au curseur et transcrit fichiers audio et vidéo avec un modèle vocal sur l'appareil ; le forfait gratuit permet 5 minutes de dictée en direct par semaine",
    es: 'App de la barra de menús de Mac que escribe lo que dices en el cursor y transcribe archivos de audio y vídeo con un modelo de voz en el dispositivo; el plan gratuito permite 5 minutos de dictado en directo por semana',
    pt: 'App da barra de menus do Mac que digita o que você fala no cursor e transcreve arquivos de áudio e vídeo com um modelo de voz no dispositivo; o plano grátis permite 5 minutos de ditado ao vivo por semana',
    ja: '話した内容をカーソル位置に入力し、音声・動画ファイルをデバイス上の音声モデルで文字起こしするMacのメニューバーアプリ。無料プランはライブ音声入力が週5分まで',
    zh: '常驻 Mac 菜单栏的应用，把你说的话输入到光标处，并用设备端语音模型转写音频和视频文件；免费版每周 5 分钟实时听写',
    ar: 'تطبيق في شريط قوائم Mac يكتب ما تقوله عند المؤشر وينسخ ملفات الصوت والفيديو بنموذج كلام على الجهاز؛ تتيح الخطة المجانية 5 دقائق إملاء مباشر أسبوعياً',
    ko: '말한 내용을 커서 위치에 입력하고 오디오·비디오 파일을 기기 내 음성 모델로 전사하는 Mac 메뉴 막대 앱. 무료 플랜은 실시간 받아쓰기 주 5분',
  },
  compare: { languages: 25, realtime: true, speakerLabels: true },
  mcpSupport: false,
  reviewSlug: 'tonguetype-review',
  pqReview: { date: '2026-12-25', version: '2.0.2', versionSourceUrl: 'https://tonguetype.app/changelog' },
  verdict: 'Best for Apple silicon Mac users who dictate in one of 25 European languages and can live with 5 minutes of live dictation a week or pay $19.99 once for Pro; Japanese, Chinese and Korean are no longer supported and the app is closed source.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-19',
  lastUpstreamUpdateSource: 'https://tonguetype.app/changelog',
}
