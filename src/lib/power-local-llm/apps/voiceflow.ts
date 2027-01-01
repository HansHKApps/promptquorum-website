// Local AI App Directory — VoiceFlow: open-source dictation and meeting transcription (layer: desktop dictation)
// Added 2027-01-01. Facts read 2027-01-01 from github.com/infiniV/VoiceFlow (README, CHANGELOG, Releases v2.0.0 published 2026-12-25, MIT LICENSE,
// speech model catalog) and infiniv.github.io/VoiceFlow. The outdated get-voice-flow.vercel.app page is not used. No hands-on testing.
// Different product from Voiceflow (voiceflow.com). HQ: no privacy policy, imprint or terms page naming a country was found, so no flag.
// Interface languages: no official statement found, so menuLanguages is unset.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voiceflow',
  name: 'VoiceFlow',
  categories: ['dictation', 'meeting-notes', 'speech-to-text'],
  interfaces: ['desktop', 'cli'],
  locality: 'local', // speech recognition on the computer; AI rewrite and meeting summaries are off until the user connects a service (may be cloud)
  platforms: ['win', 'linux', 'mac'], // macOS 14.6+ is experimental according to the maker
  worksWith: ['Cohere Transcribe', 'Whisper', 'Parakeet', 'Ollama', 'LM Studio'],
  engine: 'both',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true }, // README/site: speech runs on the processor, or on the graphics chip through Vulkan or Metal
  stars: 441, // GitHub API read 2027-01-01
  addedDate: '2027-01-01',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'infiniv.github.io/VoiceFlow',
  storeLinks: {
    github: 'https://github.com/infiniV/VoiceFlow',
    web: 'https://infiniv.github.io/VoiceFlow/',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v2.0.0 (2026-12-25): VoiceFlow_2.0.0_x64-setup.exe, .deb, .rpm, .AppImage and experimental macOS .dmg files; checked 2027-01-01',
  tagline: {
    en: "Free MIT dictation and meeting transcription for Windows and Linux (macOS experimental) that runs speech models on your computer",
    de: "Kostenlose MIT-App für Diktat und Meeting-Transkription unter Windows und Linux (macOS experimentell) mit Sprachmodellen auf dem Rechner",
    fr: "Application MIT gratuite de dictée et de transcription de réunions pour Windows et Linux (macOS expérimental), avec modèles vocaux sur votre machine",
    ja: "音声モデルをPC内で動かす、WindowsとLinux向け（macOSは実験的）の無料MITライセンス音声入力・会議文字起こしアプリ",
    zh: "免费 MIT 听写与会议转写应用，支持 Windows 和 Linux（macOS 为实验性），语音模型在本机运行",
    es: "App MIT gratuita de dictado y transcripción de reuniones para Windows y Linux (macOS experimental) con modelos de voz en tu equipo",
    pt: "App MIT gratuito de ditado e transcrição de reuniões para Windows e Linux (macOS experimental) com modelos de voz no seu computador",
    ar: "تطبيق مجاني بترخيص MIT للإملاء وتفريغ الاجتماعات على Windows وLinux (وتجريبي على macOS) بنماذج صوتية على حاسوبك",
    ko: "음성 모델을 내 PC에서 실행하는 Windows·Linux용(macOS 실험적) 무료 MIT 받아쓰기·회의 전사 앱",
  },
  reviewSlug: 'voiceflow-review',
  compare: { realtime: true, speakerLabels: true, cpuUsable: true, languages: 100 }, // README 2027-01-01: words shown while talking; mic and call kept apart in meetings; runs on processor; Whisper knows 100 languages
  pqReview: { date: '2027-01-01', version: '2.0.0', versionSourceUrl: 'https://github.com/infiniV/VoiceFlow/releases/tag/v2.0.0' },
  verdict: 'Best for Windows and Hyprland Linux users who want free, open-source hold-a-key dictation that runs on the computer; macOS is experimental, installers are unsigned and PromptQuorum has not tested it.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-25', // release v2.0.0
  lastUpstreamUpdateSource: 'https://github.com/infiniV/VoiceFlow/releases/tag/v2.0.0',
  processingLanguages: [
    { kind: 'speech', codes: ['en', 'fr', 'de', 'it', 'es', 'pt', 'el', 'nl', 'pl', 'zh', 'ja', 'ko', 'vi', 'ar'], count: '100', andMore: true, sourceUrl: 'https://github.com/infiniV/VoiceFlow/blob/main/crates/vf-stt/catalog.json', readDate: '2027-01-01' },
  ],
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama', 'LM Studio'], sourceUrl: 'https://github.com/infiniV/VoiceFlow#privacy', readDate: '2027-01-01' },
}
