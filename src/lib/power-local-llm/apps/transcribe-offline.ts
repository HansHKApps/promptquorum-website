// Local AI App Directory — Transcribe Offline (layer: Linux desktop app for file and live transcription with speaker labels; MIT).
// Added 2026-12-25 from the owner's request (not hands-on tested). Review: transcribe-offline-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-25: transcribeoffline.com, openresearchtools.com (incl. privacy notice), gitlab.com/openresearchtools/transcribeoffline
// (README, releases, commits, package files, src/), Hugging Face model repos of openresearchtools.
// Notes:
// - Not the same product as transcribeoffline.app (web transcriber of the Lyonesse maker) or "Transcribe Offline: Lyonesse" (App Store).
// - GitLab describes itself as a mirror of github.com/openresearchtools/transcribeoffline, but that GitHub repo returned 404; the website points to GitLab.
// - README still lists Windows/macOS downloads (GitHub links, 404); only Linux AppImages are offered, so platforms = linux.
// - Licence MIT (app source); models carry their own licences. Free.
// - HQ: openresearchtools.com privacy notice refers to visitors' rights under UK GDPR (no address, no impressum) -> GB (owner rule 2026-11-15).
// Last upstream update: 2026-11-10 (release 2.1.3) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'transcribe-offline',
  name: 'Transcribe Offline',
  categories: ['speech-to-text'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['linux'], // x86-64 and ARM64 AppImage; Windows/macOS links in the README no longer resolve
  worksWith: ['Whisper', 'Voxtral', 'llama.cpp', 'Qwen'],
  engine: 'builtin', // Openresearchtools-Engine runtimes bundled in the AppImage
  license: 'MIT (models carry their own licences)',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true }, // CPU selected by default (release 2.1.3 notes); Vulkan and CUDA bundled
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio'],
  url: 'transcribeoffline.com',
  storeLinks: {
    web: 'https://transcribeoffline.com',
    github: 'https://gitlab.com/openresearchtools/transcribeoffline',
  },
  installEffort: 'installer',
  installEvidence: 'transcribeoffline.com and GitLab release 2.1.3 offer transcribe-offline-2.1.3-amd64.AppImage and -arm64.AppImage (make executable and open); models download inside the app; checked 2026-12-25 (file not downloaded)',
  hqCountry: 'GB',
  hqCountrySource: 'https://openresearchtools.com', // privacy notice: "Under UK GDPR, you have rights relating to your personal data"
  tagline: {
    en: 'Free MIT-licensed Linux app that transcribes files and live speech on your own computer, with speaker labels, subtitle output and a transcript editor',
    de: 'Kostenlose Linux-App unter MIT-Lizenz, die Dateien und Live-Sprache auf dem eigenen Rechner transkribiert, mit Sprecherlabels, Untertiteln und Editor',
    fr: 'Appli Linux gratuite sous licence MIT qui transcrit fichiers et parole en direct sur votre ordinateur, avec identification des intervenants, sous-titres et éditeur',
    ja: 'ファイルと会話をパソコン内で文字起こしする、MITライセンスの無料Linuxアプリ。話者の区別、字幕出力、編集機能を備えます',
    zh: 'MIT 许可的免费 Linux 应用，在本机转写音频文件和实时语音，支持说话人区分、字幕输出和文稿编辑',
    es: 'App gratuita para Linux con licencia MIT que transcribe archivos y voz en directo en tu equipo, con etiquetas de hablante, subtítulos y editor',
    pt: 'App gratuito para Linux sob licença MIT que transcreve arquivos e fala ao vivo no seu computador, com identificação de falantes, legendas e editor',
    ar: 'تطبيق مجاني لنظام Linux بترخيص MIT ينسخ الملفات والكلام المباشر على جهازك مع تمييز المتحدثين وإخراج الترجمة المصاحبة ومحرّر للنصوص',
    ko: '파일과 실시간 음성을 내 컴퓨터에서 받아 적는 MIT 라이선스 무료 Linux 앱. 화자 구분, 자막 출력, 편집 기능 제공',
  },
  reviewSlug: 'transcribe-offline-review',
  pqReview: {
    date: '2026-12-25',
    version: '2.1.3',
    versionSourceUrl: 'https://gitlab.com/openresearchtools/transcribeoffline/-/releases',
  },
  // realtime (live transcription), speakerLabels (diarisation), cpuUsable (CPU bundled and default). Missing key = not stated, never false.
  compare: { realtime: true, speakerLabels: true, cpuUsable: true },
  verdict: 'Best for Linux users who want free, local file and live transcription with speaker labels and an editor; limited by Linux-only downloads today, an outdated README, large model downloads, a beta anonymisation tool, a maker who calls it a hobby effort, and accuracy that PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-10', // GitLab release 2.1.3
  lastUpstreamUpdateSource: 'https://gitlab.com/openresearchtools/transcribeoffline/-/releases',
}
