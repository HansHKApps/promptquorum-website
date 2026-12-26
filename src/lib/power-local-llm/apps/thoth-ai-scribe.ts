// Local AI App Directory — Thoth (layer: iPhone/iPad/Mac scribe app with on-device transcription, local AI summaries and optional cloud AI with the user's own key; closed source).
// Added 2026-12-26 (intake round 25, App Store group). Independent PromptQuorum entry; no maker outreach, no founder badge.
// NAME NOTE: the repo slug is thoth-ai-scribe because "Thoth" was also the former name of a different app, Row-Bot (apps/row-bot.ts). They are unrelated products.
// Facts verified 2026-12-26 against: thoth-app.com (home page, features, pricing, FAQ), thoth-app.com/privacy (last updated 2026-03-24), thoth-app.com/terms,
// the App Store listing id6756965313 and the iTunes lookup API (version 2.0.1, currentVersionReleaseDate 2026-12-16T05:21:21Z, first release 2026-04-03, iOS 26.0+).
// HQ: privacy policy and site name only the individual developer in the copyright line; no address, imprint or country -> no flag.
// Last upstream update: 2026-12-16 -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'thoth-ai-scribe',
  name: 'Thoth',
  categories: ['speech-to-text', 'meeting-notes'],
  interfaces: ['mobile', 'desktop'],
  locality: 'hybrid', // per the maker, transcription and summaries run on the device with local models; optional cloud AI (OpenAI, Anthropic, Google, Lumo) only with the user's own API key and consent
  platforms: ['ios', 'mac'], // iPhone and iPad on iOS 26+; Apple-silicon Mac on macOS Tahoe per the website
  worksWith: ['WhisperKit', 'llama.cpp', 'Apple Intelligence'], // site, privacy policy and App Store text
  engine: 'builtin',
  license: 'Proprietary (closed source)',
  price: 'freemium', // Free to try; Pro $6.99/month, $39.99/year or $49.99 once (all devices), per the maker (2026-12-26)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // Apple silicon Mac required; local model size sets memory needs; no RAM figure published
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['audio', 'docs', 'chat'],
  url: 'www.thoth-app.com',
  storeLinks: {
    web: 'https://www.thoth-app.com',
    appStore: 'https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: App Store listing id6756965313 (iPhone, iPad and Mac; iOS 26.0+, version 2.0.1, about 215 MB, free with in-app Pro); the website lists the Mac app for macOS Tahoe on Apple silicon; no terminal step',
  tagline: {
    en: 'Private scribe app for iPhone, iPad and Mac with on-device transcription and local AI summaries; cloud AI is optional with your own key',
    de: 'Private Scribe-App für iPhone, iPad und Mac mit Transkription auf dem Gerät und lokalen KI-Zusammenfassungen; Cloud-KI ist mit eigenem Schlüssel optional',
    fr: 'Application de transcription privée pour iPhone, iPad et Mac, avec transcription sur l’appareil et résumés par IA locale ; l’IA cloud est facultative avec votre propre clé',
    ja: 'iPhone・iPad・Mac向けのプライベートな文字起こしアプリ。端末上の文字起こしとローカルAIによる要約に対応し、クラウドAIは自分のキーで任意に使える',
    zh: '适用于 iPhone、iPad 和 Mac 的私密转写应用，支持设备端转写和本地 AI 摘要；用自己密钥的云端 AI 为可选',
    es: 'App de transcripción privada para iPhone, iPad y Mac con transcripción en el dispositivo y resúmenes con IA local; la IA en la nube es opcional con tu propia clave',
    pt: 'App de transcrição privada para iPhone, iPad e Mac com transcrição no aparelho e resumos com IA local; a IA em nuvem é opcional com a sua própria chave',
    ar: 'تطبيق تفريغ نصي خاص لأجهزة iPhone وiPad وMac مع تفريغ على الجهاز وملخصات بذكاء اصطناعي محلي؛ والذكاء الاصطناعي السحابي اختياري بمفتاحك الخاص',
    ko: 'iPhone, iPad, Mac용 비공개 변환 앱으로 기기 내 변환과 로컬 AI 요약을 지원하며, 클라우드 AI는 본인 키로 선택해서 사용',
  },
  // Comparison attributes: from thoth-app.com and the App Store text, read 2026-12-26; other keys not stated, left unset.
  compare: { languages: 99, realtime: true, speakerLabels: true },
  reviewSlug: 'thoth-ai-scribe-review',
  pqReview: {
    date: '2026-12-26',
    version: '2.0.1',
    versionSourceUrl: 'https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313',
  },
  verdict: 'Best for people who want on-device transcription and local AI summaries on Apple devices with cloud AI only through their own key; limited by a privacy policy dated before the current release that names different models and providers than the website, a capped free tier, region-dependent cloud features, and accuracy and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-16', // iOS/Mac 2.0.1 currentVersionReleaseDate per the iTunes lookup API, read 2026-12-26
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/thoth-your-private-ai-scribe/id6756965313',
}
