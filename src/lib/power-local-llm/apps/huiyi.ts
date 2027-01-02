// Local AI App Directory — HuiYi (LingyiChen-AI/huiyi), meeting assistant for macOS, Windows and Android.
// Added 2027-01-02 at the owner's request (held on 2026-12-25). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02: huiyi.cturing.cn/en/, repository README, Settings.cs, MachineTranslators.cs, StickyNotes.cs, releases.
// Translation off by default; live and automatic AI notes on by default once an AI service is connected.
// Separate sticky-notes window hidden from screen capture by default (toggle); live panel hide setting off by default.
// No privacy policy or imprint page found.
// Last upstream update: release 0.8.16 and commit 2026-12-31 -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'huiyi',
  name: 'HuiYi',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop', 'mobile', 'cli'],
  locality: 'hybrid', // local speech recognition by default; translation, remote recognition and cloud AI notes are online
  platforms: ['mac', 'win', 'android'],
  worksWith: ['SenseVoice', 'Whisper', 'Ollama'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 485,
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'huiyi.cturing.cn',
  storeLinks: {
    web: 'https://huiyi.cturing.cn/en/',
    github: 'https://github.com/LingyiChen-AI/huiyi',
  },
  installEffort: 'installer',
  installEvidence: 'Release 0.8.16 assets HuiYi-mac-arm64.dmg, HuiYi-mac-x64.dmg, HuiYi-Setup.exe, portable zip, Android arm64/x64 APKs; checked 2027-01-02 (not downloaded)',
  tagline: {
    en: 'Free meeting captions with speaker names, processed on your Mac, Windows PC or Android phone',
    de: 'Kostenlose Meeting-Untertitel mit Sprechernamen, verarbeitet auf Mac, Windows-PC oder Android-Telefon',
    fr: 'Sous-titres de réunion gratuits avec noms des intervenants, traités sur Mac, PC Windows ou Android',
    es: 'Subtítulos de reuniones gratis con nombres de quien habla, procesados en tu Mac, PC o Android',
    pt: 'Legendas de reunião grátis com nomes de quem fala, processadas no Mac, PC ou Android',
    ja: '話者名付きの会議字幕を、Mac・Windows・Android端末上で処理する無料ツール',
    zh: '免费的会议字幕与发言人识别，在 Mac、Windows 电脑或安卓手机上处理',
    ar: 'نص اجتماعات مجاني بأسماء المتحدثين، يُعالج على ماك أو حاسوب ويندوز أو هاتف أندرويد',
    ko: '화자 이름이 붙은 회의 자막을 Mac, Windows PC, Android 휴대전화에서 처리하는 무료 앱',
  },
  reviewSlug: 'huiyi-review',
  pqReview: {
    date: '2027-01-02',
    version: '0.8.16',
    versionSourceUrl: 'https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16',
  },
  compare: { realtime: true, speakerLabels: true, cpuUsable: true, languages: 99 },
  verdict: 'Best for people who want free meeting transcripts with speaker names on desktop and Android; check the translation and AI notes settings before use.',
  menuLanguages: { codes: ['en', 'zh-Hans', 'zh-Hant', 'ja', 'ko'], sourceUrl: 'https://github.com/LingyiChen-AI/huiyi', readDate: '2027-01-02' },
  processingLanguages: [{ kind: 'speech', count: '99', sourceUrl: 'https://github.com/LingyiChen-AI/huiyi', readDate: '2027-01-02' }],
  smallestLlm: { basis: 'not-stated', externalServers: ['Ollama'], sourceUrl: 'https://github.com/LingyiChen-AI/huiyi', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-12-31',
  lastUpstreamUpdateSource: 'https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.16',
  hqCountry: 'CN',
  hqCountrySource: 'https://github.com/LingyiChen-AI', // maintainer's own GitHub profile: Chengdu, Sichuan
}
