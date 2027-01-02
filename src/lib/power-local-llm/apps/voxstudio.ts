// Local AI App Directory — VoxStudio by GREATWAY GLOBAL PTE. LTD. (Mac transcription, dictation, meeting recording and captioned video editing).
// Added 2027-01-02 from a maker email (not hands-on tested). No founder-review badge.
// Sources read 2027-01-02: voxstudio.me (home, /mac, /pricing, /about, /privacy, help pages dated 2026-12-29), App Store listing id6808532600.
// - The tile covers the Mac app only: the iPhone/iPad app and the web version process in the cloud (an iPhone can also use a paired Mac).
// - locality hybrid: speech recognition runs on the Mac; AI summaries/translation/dictation cleanup can use a cloud provider or a local Ollama / LM Studio model.
// - Direct download served 8.0.7 build 198 (no release date published); help pages 8.0.5; the Mac App Store edition is a separate, older build.
//   lastUpstreamUpdate = the dated App Store release (2.0.4, 2026-12-31) of the same product.
// - macOS: website says 15 or later; the App Store listing says macOS 14.0.
// - HQ: Singapore (registered address on /about).

import type { ToolRecord } from './types'

const HELP = 'https://voxstudio.me/help/mac/model-language-speaker-support'

export const app: ToolRecord = {
  slug: 'voxstudio',
  name: 'VoxStudio',
  categories: ['speech-to-text', 'dictation', 'meeting-notes', 'video-editing'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['Whisper', 'Parakeet', 'Qwen3-ASR', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'Proprietary',
  price: 'freemium', // Free Basic with limits; Lifetime $49 once; cloud plans separate
  hardware: { ramGb: null, vramGb: null, cpuOnly: false, variesByModel: true }, // Apple silicon only; no memory figure stated
  stars: null,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['audio'],
  url: 'voxstudio.me',
  storeLinks: { web: 'https://voxstudio.me/mac', appStore: 'https://apps.apple.com/app/id6808532600' },
  installEffort: 'installer',
  installEvidence: 'Checked 2027-01-02: voxstudio.me links a Mac DMG (served build 8.0.7-198, 143 MB) and a Mac App Store listing; speech models download inside the app.',
  hqCountry: 'SG',
  hqCountrySource: 'https://voxstudio.me/about',
  tagline: {
    en: 'Mac app that transcribes recordings on your Mac with speaker labels, adds dictation and edits captioned video, with optional cloud AI',
    de: 'Mac-App, die Aufnahmen mit Sprecherkennzeichnung auf dem Mac transkribiert, Diktat bietet und Videos mit Untertiteln schneidet, Cloud-KI optional',
    fr: 'Application Mac qui transcrit les enregistrements sur votre Mac avec les locuteurs, propose la dictée et monte des vidéos sous-titrées, IA cloud en option',
    ja: 'Mac上で話者ラベル付きの文字起こし、音声入力、字幕付き動画編集ができるアプリ。クラウドAIは任意',
    zh: '在 Mac 上转写录音并区分说话人，支持语音输入和带字幕的视频剪辑，云端 AI 为可选项',
    es: 'App para Mac que transcribe grabaciones en tu Mac con etiquetas de hablante, ofrece dictado y edita vídeo con subtítulos, con IA en la nube opcional',
    pt: 'App para Mac que transcreve gravações no seu Mac com identificação de falantes, oferece ditado e edita vídeo com legendas, com IA em nuvem opcional',
    ar: 'تطبيق لماك يفرّغ التسجيلات على جهازك مع تمييز المتحدثين، ويوفّر الإملاء وتحرير الفيديو مع الترجمة النصية، والذكاء السحابي اختياري',
    ko: 'Mac에서 화자 구분과 함께 녹음을 전사하고, 받아쓰기와 자막 영상 편집을 제공하는 앱. 클라우드 AI는 선택 사항',
  },
  compare: { languages: 100, realtime: true, speakerLabels: true, timeline: true, captions: true, voiceover: true }, // maker help, /mac and /pricing pages 2027-01-02; languages = about 100 with Whisper
  processingLanguages: [{ kind: 'speech', count: '~100', sourceUrl: HELP, readDate: '2027-01-02' }],
  smallestLlm: {
    basis: 'not-stated',
    externalServers: ['Ollama', 'LM Studio'],
    sourceUrl: 'https://voxstudio.me/mac',
    readDate: '2027-01-02',
  },
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://apps.apple.com/app/id6808532600',
  reviewSlug: 'voxstudio-review',
  pqReview: { date: '2027-01-02', version: '8.0.7', versionSourceUrl: 'https://voxstudio.me/mac' },
  verdict: 'Best for Apple silicon Mac users who want transcription, dictation and captioned video editing in one app with recognition on the Mac; limited by Mac only, macOS 15 or later per the maker, closed source, length limits in the free tier, optional cloud AI that sends text to a provider, and accuracy that PromptQuorum has not tested.',
  lastVerifiedDate: '2027-01-02',
}
