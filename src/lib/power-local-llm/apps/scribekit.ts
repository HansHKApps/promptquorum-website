// Local AI App Directory — ScribeKit (layer: iPhone/iPad offline transcription app with a built-in speech model; closed source).
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26 against: trulyoffline.app/scribekit (home page and FAQ), trulyoffline.app/scribekit/privacy (last updated 2026-11-30),
// the App Store listing id6761380564 and the iTunes lookup API (version 1.0.3, currentVersionReleaseDate 2026-12-05T05:22:36Z, first release 2026-10-15, iOS 18.0+).
// HQ: the privacy policy says only "ScribeKit is built by trulyoffline" with a contact email; no company, address or country -> no flag.
// Last upstream update: 2026-12-05 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'scribekit',
  name: 'ScribeKit',
  categories: ['speech-to-text'],
  interfaces: ['mobile'],
  locality: 'local', // per the maker and its privacy policy, transcription happens on the device; optional Whisper models are downloaded once from Hugging Face
  platforms: ['ios'], // iPhone and iPad, iOS 18+; no Mac, Windows or Android version listed
  worksWith: ['Parakeet', 'Whisper', 'WhisperKit'], // site and store text: NVIDIA Parakeet built in, five Whisper models with Pro
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium', // Free: 10 new transcriptions a month; Pro $1.99/month, $9.99/year (7-day trial) or $19.99 once, per the maker (2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // site: iPhone 11+ on iOS 18; store text: iPhone 12+ or iPad with A14/M1+; no RAM figure
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio'],
  url: 'www.trulyoffline.app/scribekit',
  storeLinks: {
    web: 'https://www.trulyoffline.app/scribekit',
    appStore: 'https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6761380564 (iPhone and iPad, iOS 18.0+, version 1.0.3, about 0.5 GB, free with in-app Pro); no terminal step',
  tagline: {
    en: 'Offline transcription for iPhone and iPad with a built-in speech model; the free tier allows 10 new transcriptions a month and does not label speakers',
    de: 'Offline-Transkription für iPhone und iPad mit eingebautem Sprachmodell; der Gratis-Tarif erlaubt 10 neue Transkriptionen im Monat und ordnet keine Sprecher zu',
    fr: 'Transcription hors ligne pour iPhone et iPad avec modèle vocal intégré ; l’offre gratuite permet 10 nouvelles transcriptions par mois et n’identifie pas les locuteurs',
    ja: '音声認識モデルを内蔵したiPhone・iPad向けのオフライン文字起こしアプリ。無料枠は新規の文字起こしが月10件までで、話者ラベルはなし',
    zh: '内置语音模型的 iPhone 和 iPad 离线转写应用；免费版每月允许 10 次新转写，不区分说话人',
    es: 'Transcripción sin conexión para iPhone y iPad con modelo de voz integrado; el plan gratis permite 10 transcripciones nuevas al mes y no etiqueta hablantes',
    pt: 'Transcrição offline para iPhone e iPad com modelo de voz embutido; o plano grátis permite 10 transcrições novas por mês e não identifica falantes',
    ar: 'تفريغ نصي دون اتصال لأجهزة iPhone وiPad بنموذج كلام مدمج؛ تتيح الخطة المجانية 10 عمليات تفريغ جديدة شهريًا ولا تميّز المتحدثين',
    ko: '음성 모델을 내장한 iPhone·iPad용 오프라인 변환 앱으로, 무료 플랜은 새 변환 월 10건까지이며 화자를 구분하지 않음',
  },
  // Comparison attributes: from the maker's FAQ ("ScribeKit doesn't label speakers"), read 2026-12-26; other keys not stated, left unset.
  compare: { speakerLabels: false },
  reviewSlug: 'scribekit-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.0.3',
    versionSourceUrl: 'https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564',
  },
  verdict: 'Best for people with short recordings who want on-device transcription on an iPhone without an account and accept the maker’s own privacy statements; limited by a free tier of 10 new transcriptions a month, no speaker labels, differing device minimums on the site and the App Store, and accuracy and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-05', // iOS 1.0.3 currentVersionReleaseDate per the iTunes lookup API, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/scribekit-offline-transcribe/id6761380564',
}
