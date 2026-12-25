// Local AI App Directory — Nomily AI (voice recording companion: iPhone, Apple Watch, Android, optional self-hosted server).
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Sources read 2026-12-25: geekis.com (the repo's homepage; llms.txt, llms-full.txt, terms and privacy updated 2026-12-14),
// github.com/nomily-ai/nomily-app (README, LICENSE, release v0.1.0), Apple lookup records per country. Not installed or tested.
// Last upstream update: 2026-12-17 (App Store version 1.1.1 release date; substantive commit on main the same day).
// HQ: terms and privacy policy name no country -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'nomily',
  name: 'Nomily',
  categories: ['meeting-notes'],
  interfaces: ['mobile'],
  locality: 'hybrid', // on-device SenseVoice and LAN ASR/Ollama are local; cloud providers receive audio or text when configured
  platforms: ['ios', 'watchos', 'android', 'selfhosted'],
  worksWith: ['Ollama', 'OpenAI-compatible APIs'],
  engine: 'both',
  license: 'Nomily Small Team License 1.0.0 (source-available)',
  price: 'freemium', // free for personal use and company use up to 10 users; larger teams need a paid licence
  hardware: null,
  stars: 1025,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['audio', 'phone'],
  url: 'geekis.com',
  storeLinks: {
    web: 'https://geekis.com/en/',
    appStore: 'https://apps.apple.com/us/app/nomily-ai/id6811033606',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nomily.app',
    github: 'https://github.com/nomily-ai/nomily-app',
  },
  installEffort: 'installer',
  installOn: ['ios', 'android'],
  installEvidence: 'README and geekis.com link App Store (id6811033606, v1.1.1) and Google Play (com.nomily.app); no App Store listing returned for DE/FR/ES/IT/AT/NL; checked 2026-12-25',
  tagline: {
    en: 'Voice notes app for iPhone, Apple Watch and Android with on-device or bring-your-own-key transcription; free up to 10 users at work',
    de: 'Sprachnotiz-App für iPhone, Apple Watch und Android mit Transkription auf dem Gerät oder eigenem API-Schlüssel; im Betrieb bis 10 Nutzer gratis',
    fr: 'Notes vocales sur iPhone, Apple Watch et Android, transcription sur l’appareil ou avec votre clé API ; gratuit au travail jusqu’à 10 personnes',
    es: 'Notas de voz para iPhone, Apple Watch y Android con transcripción local o con tu clave API; gratis en el trabajo hasta 10 usuarios',
    pt: 'Notas de voz para iPhone, Apple Watch e Android com transcrição no aparelho ou com sua chave de API; grátis no trabalho até 10 usuários',
    ja: 'iPhone・Apple Watch・Android向け音声メモ。端末内または自分のAPIキーで文字起こし。業務利用は10人まで無料',
    zh: '适用于 iPhone、Apple Watch 和 Android 的语音笔记应用，支持本机或自带密钥转写；公司内 10 人以内免费',
    ar: 'تطبيق ملاحظات صوتية لـ iPhone وApple Watch وAndroid بتفريغ على الجهاز أو بمفتاحك؛ مجاني في العمل حتى 10 مستخدمين',
    ko: 'iPhone·Apple Watch·Android용 음성 메모 앱. 기기 내 또는 자신의 API 키로 받아쓰기, 회사에서는 10명까지 무료',
  },
  reviewSlug: 'nomily-review',
  pqReview: { date: '2026-12-25', version: '1.1.1', versionSourceUrl: 'https://apps.apple.com/us/app/nomily-ai/id6811033606' },
  // No compare values: languages are not counted, and real-time, speaker labels and server API are only qualified claims.
  verdict: 'Best for individuals and small teams with a supported recorder or an Apple Watch who want to choose their own transcription and summary providers; larger companies need a paid licence.',
  mcpSupport: true,
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/nomily-ai/id6811033606',
}
