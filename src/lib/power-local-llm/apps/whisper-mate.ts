// Local AI App Directory — Whisper Mate (Marksdo): Mac transcription and subtitle app.
// Added 2026-12-25 from the owner's list; not hands-on tested. Review: whisper-mate-review. No maker outreach; no founder badge.
// Sources read 2026-12-25: whisper.marksdo.com/en (+ /changelog, /privacy), Mac App Store listings (US, DE, FR, ES, JP, BR, KR) and iTunes lookup,
// marksdo.gumroad.com/l/whispermate, vision.marksdo.com/privacy (the policy link on the App Store listing).
// No page names a company country -> no HQ flag.
// Last upstream update: 2026-11-20 (version 13.6, App Store currentVersionReleaseDate) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'whisper-mate',
  name: 'Whisper Mate',
  categories: ['speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // on-device Whisper/Parakeet engines; Deepgram, OpenAI and cloud translation are options
  platforms: ['mac'],
  worksWith: ['Ollama', 'OpenAI', 'Deepgram', 'Final Cut Pro'],
  engine: 'builtin',
  license: 'Proprietary (closed source)', // no public repository found
  price: 'freemium', // free download; "Lifetime Plans" in-app purchase $19.99 (US App Store, 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'whisper.marksdo.com/en',
  storeLinks: { web: 'https://whisper.marksdo.com/en', appStore: 'https://apps.apple.com/us/app/whisper-mate/id6450404233' },
  installEffort: 'installer',
  installEvidence: 'whisper.marksdo.com/en: "Get on the Mac App Store" and "Download Universal" (Gumroad) buttons, macOS 13.3+; checked 2026-12-25',
  tagline: {
    en: 'Mac app that transcribes files, microphone and app audio and makes subtitles; on-device engines with optional cloud services; free with a lifetime purchase',
    de: 'Mac-App, die Dateien, Mikrofon und App-Ton transkribiert und Untertitel erstellt; lokale Engines plus optionale Cloud-Dienste; gratis mit Lifetime-Kauf',
    fr: 'Appli Mac qui transcrit fichiers, micro et son des applications et crée des sous-titres ; moteurs locaux et services cloud en option ; gratuite, achat à vie en option',
    ja: 'ファイル、マイク、アプリ音声を文字起こしして字幕を作るMacアプリ。デバイス上のエンジンとオプションのクラウドに対応。無料、買い切りプランあり',
    zh: '可转写文件、麦克风和应用声音并制作字幕的 Mac 应用；本地引擎加可选云服务；免费下载，可一次性购买终身版',
    es: 'App para Mac que transcribe archivos, micrófono y audio de apps y crea subtítulos; motores locales y servicios en la nube opcionales; gratis con compra de por vida',
    pt: 'App para Mac que transcreve arquivos, microfone e áudio de apps e cria legendas; motores locais e serviços em nuvem opcionais; grátis com compra vitalícia',
    ar: 'تطبيق Mac يفرّغ الملفات وصوت الميكروفون والتطبيقات ويصنع ترجمات؛ محركات على الجهاز وخدمات سحابية اختيارية؛ مجاني مع شراء مدى الحياة',
    ko: '파일, 마이크, 앱 오디오를 받아써 자막을 만드는 Mac 앱. 기기 내 엔진과 선택형 클라우드 서비스 지원. 무료이며 평생 구매 옵션',
  },
  reviewSlug: 'whisper-mate-review',
  pqReview: { date: '2026-12-25', version: '13.6', versionSourceUrl: 'https://whisper.marksdo.com/en/changelog/' },
  compare: { realtime: true, speakerLabels: true },
  verdict: 'Best for Mac users who want batch transcription and subtitle editing with local engines and a one-time upgrade; limited by macOS only, closed source, an App Store privacy label that lists collected data while the policy says none, and accuracy PromptQuorum did not test.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-20',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/whisper-mate/id6450404233',
}
