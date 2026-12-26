// Local AI App Directory — SpeakUp (layer: local dictation app for Mac and iPhone)
// Added 2026-12-25 from the owner's list (not hands-on tested). Review: speakup-review. No maker outreach, no founder badge.
// Facts read 2026-12-25: getspeakup.app home, /ios/, /releases/, /privacy (December 2026), /terms, /impressum; App Store id6761625487 (1.2.1, iOS 18.0+, free).
// Mac 1.0.36 dated 2026-12-25 on /releases/ (home banner still says 1.0.28). Mac price 29 EUR once, 14-day trial. Windows "almost ready", Android "coming soon" (not listed as platforms).
// LOCALITY = local: speech is transcribed on device (Whisper on Mac, Parakeet on iPhone); network only for model download, updates, license and anonymous usage signals.
// HQ: Impressum and privacy policy name a sole operator in Berlin, Germany.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'speakup',
  name: 'SpeakUp',
  categories: ['dictation', 'speech-to-text'],
  interfaces: ['desktop', 'mobile'],
  locality: 'local',
  platforms: ['mac', 'ios'],
  worksWith: ['Whisper', 'Parakeet'],
  engine: 'builtin',
  license: 'Closed source',
  price: 'paid', // Mac: 29 EUR one time after a 14-day trial; iPhone app free
  hardware: { ramGb: 8, vramGb: null, cpuOnly: false }, // Apple Silicon; a Low Memory mode for 8 GB Macs (home FAQ)
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'phone'],
  url: 'getspeakup.app',
  storeLinks: {
    web: 'https://getspeakup.app',
    appStore: 'https://apps.apple.com/app/speakup-dictation/id6761625487',
  },
  installEffort: 'installer',
  installEvidence: 'getspeakup.app offers a Mac download with 14-day trial (site serves /download/ binaries, updates via Sparkle per privacy policy) and the iPhone app is on the App Store (1.2.1, checked via the iTunes lookup 2026-12-25)',
  hqCountry: 'DE',
  hqCountrySource: 'https://getspeakup.app/impressum',
  tagline: {
    en: 'Dictation for Mac and iPhone that transcribes speech on the device with Whisper or Parakeet; the Mac app is a one-time purchase, the iPhone app is free',
    de: 'Diktier-App für Mac und iPhone, die Sprache mit Whisper oder Parakeet auf dem Gerät transkribiert; Mac-App als Einmalkauf, iPhone-App kostenlos',
    fr: 'Dictée sur Mac et iPhone qui transcrit la voix sur l’appareil avec Whisper ou Parakeet ; achat unique sur Mac, gratuit sur iPhone',
    ja: 'WhisperやParakeetで端末内で文字起こしする、MacとiPhoneの音声入力。Mac版は買い切り、iPhone版は無料',
    zh: '在设备上用 Whisper 或 Parakeet 转写语音的 Mac 与 iPhone 听写应用，Mac 版一次性购买，iPhone 版免费',
    es: 'Dictado en Mac y iPhone que transcribe la voz en el dispositivo con Whisper o Parakeet; pago único en Mac y gratis en iPhone',
    pt: 'Ditado no Mac e no iPhone que transcreve a fala no aparelho com Whisper ou Parakeet; compra única no Mac e grátis no iPhone',
    ar: 'إملاء على Mac وiPhone يحوّل الكلام على الجهاز بنماذج Whisper أو Parakeet، بشراء لمرة واحدة على Mac ومجانًا على iPhone',
    ko: 'Whisper나 Parakeet으로 기기에서 받아쓰는 Mac·iPhone 받아쓰기 앱. Mac은 일회 구매, iPhone은 무료',
  },
  reviewSlug: 'speakup-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.0.36',
    versionSourceUrl: 'https://getspeakup.app/releases/',
  },
  compare: {  }, // the maker's pages state no value for this segment's attributes (languages given only as "30+ more" on Mac, 9 on iPhone)
  verdict: 'Best for Apple Silicon Mac and iPhone users who want simple on-device dictation for a one-time Mac fee; limited by closed source, no Windows or Android build yet and anonymous usage signals that the privacy policy says cannot currently be turned off.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25',
  lastUpstreamUpdateSource: 'https://getspeakup.app/releases/',
}
