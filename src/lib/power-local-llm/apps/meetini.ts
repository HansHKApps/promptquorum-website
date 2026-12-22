// Local AI App Directory — Meetini: meeting and interview assistant for Apple Silicon Macs (layer: desktop meeting notetaker, speech-to-text, interview prep)
// Added 2026-11-07; re-read 2026-12-22 against meetini.net (home, /pricing, /download, /privacy effective 2026-12-20, /terms effective 2026-12-08, /ai-mock-interview,
// /general-interview, blog post of 2026-12-08). Pages were read through a text-extraction step: re-check wording before quoting. No hands-on testing by PromptQuorum.
// Operator: Moonveil AI Inc., 2018 Sand Hill Rd Unit A, Menlo Park, CA 94025 (privacy notice and terms) -> hqCountry US, source = privacy notice.
// Version: 0.1.18 comes only from the installer file name the /download link served (HEAD request, default user agent); no release date is published anywhere, so
// `lastUpstreamUpdate` stays unset on purpose (unset = unknown, never "no updates"; no stale warning). The privacy notice (2026-12-20) and terms (2026-12-08) dates are
// legal-document dates, not app releases. No installer was downloaded, so `installEffort` stays unset (honest-signal rule). No Windows, Linux, mobile or web version is
// listed (the maker's blog says a Windows app is "coming soon"). No GitHub repository or store listing found.
// Privacy notice 2026-12-20: transcription and speaker recognition run on the Mac, meeting audio is not uploaded except opt-in recording sync (temporary encrypted audio backup
// <= 24 h); AI features send meeting text, background, job description, resume and shared-window images through Meetini's server to an unnamed "AI provider" (OpenAI is no
// longer named); mock-interview microphone audio streams Mac -> AI provider; cloud sync is on by default after sign-in (Cloudflare D1, deleted text recoverable up to 30 days);
// account self-deletion not available (email request); processors Clerk, Cloudflare, PayPal, Vercel, PostHog, Tally, Google Ads (website tag only). No GDPR/EEA/transfer text.
// Prices (USD, vendor-billed via PayPal, /pricing): Notes Free (unlimited on-Mac transcription + one AI note per account); paid Notes $4/7 days, $10.99/calendar month,
// $21/3 calendar months; Career $74.99/30 days, $200/90 days, $290/365 days; 60 free AI minutes once per account. Interviewer/auto answers: English or Simplified Chinese;
// transcription languages not stated. Hiding: homepage "Hidden from screen sharing", FAQ qualifies it; the maker's blog says hidden help in a live round counts as cheating.
// Not independently checked: audio path, accuracy, latency, hiding feature, the installer, the AI provider's identity.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'meetini',
  name: 'Meetini',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // privacy notice 2026-12-20: transcription runs on the Mac; AI features send content through Meetini's server to an unnamed AI provider; cloud sync on by default
  platforms: ['mac'], // /download: Apple silicon, macOS 14.2 or later; no Windows, Linux, mobile or web version listed
  worksWith: ['Zoom', 'Google Meet', 'Microsoft Teams'], // homepage: works with Zoom, Google Meet and Microsoft Teams without a bot; the AI provider is not named in the 2026-12-20 notice
  engine: 'builtin', // no connection to a user-run local model server is described; AI features use the maker's service and an unnamed AI provider
  license: 'Proprietary (closed source)', // no public repository found
  price: 'freemium', // pricing page 2026-12-22: Notes Free (unlimited on-Mac transcription, one AI note per account); paid Notes from $4/7 days, Career from $74.99/30 days (USD)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: false }, // Apple silicon required; no RAM figure stated
  stars: null, // no public source repository
  addedDate: '2026-11-07',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'meetini.net',
  hqCountry: 'US',
  hqCountrySource: 'https://meetini.net/privacy', // privacy notice names Moonveil AI Inc., 2018 Sand Hill Rd Unit A, Menlo Park, CA 94025
  storeLinks: {
    web: 'https://meetini.net',
  },
  tagline: {
    en: 'Meeting and interview assistant for Apple Silicon Macs with a free Notes plan; transcription runs on the Mac, while AI features send content to an unnamed cloud provider',
    de: 'Meeting- und Interview-Assistent für Macs mit Apple Silicon mit kostenlosem Notes-Tarif; die Transkription läuft auf dem Mac, KI-Funktionen senden Inhalte an einen nicht genannten Cloud-Anbieter',
    fr: 'Assistant de réunions et d’entretiens pour Mac Apple Silicon avec offre Notes gratuite ; la transcription s’exécute sur le Mac, les fonctions d’IA envoient du contenu à un fournisseur cloud non nommé',
    ja: 'Apple Silicon搭載Mac向けの会議・面接アシスタント。無料のNotesプランあり。文字起こしはMac上で動き、AI機能は名前の明かされていないクラウドプロバイダーにコンテンツを送ります',
    zh: '面向 Apple Silicon Mac 的会议与面试助手，提供免费 Notes 方案；转写在 Mac 上运行，AI 功能会把内容发送给一家未具名的云端服务商',
    es: 'Asistente de reuniones y entrevistas para Mac con Apple Silicon y plan Notes gratuito; la transcripción se ejecuta en el Mac y las funciones de IA envían contenido a un proveedor en la nube sin nombre',
    pt: 'Assistente de reuniões e entrevistas para Macs com Apple Silicon e plano Notes gratuito; a transcrição roda no Mac e os recursos de IA enviam conteúdo a um provedor na nuvem sem nome',
    ar: 'مساعد للاجتماعات والمقابلات لأجهزة Mac بمعالج Apple Silicon بخطة Notes مجانية؛ يعمل النسخ النصي على Mac وترسل ميزات الذكاء الاصطناعي المحتوى إلى مزوّد سحابي غير مسمّى',
    ko: 'Apple Silicon Mac용 회의·면접 어시스턴트로 무료 Notes 플랜이 있으며, 전사는 Mac에서 실행되고 AI 기능은 이름이 밝혀지지 않은 클라우드 제공업체로 콘텐츠를 보냅니다',
  },
  // Comparison attributes: only what the maker's own pages state (pricing page: "Unlimited live captions and transcripts"). Transcription languages, CPU-only use and a
  // local API server are not mentioned on any page read: left unset, never false. Speaker recognition for saved people is in the privacy notice but not described as labels
  // in the transcript, so `speakerLabels` stays unset too.
  compare: { realtime: true },
  reviewSlug: 'meetini-review',
  verdict: 'Best for Mac users on Apple Silicon who want live captions, meeting notes and interview practice and accept that, per the maker\'s own privacy notice (effective 20 December 2026), transcription runs on the Mac while AI features send content to an unnamed AI provider and cloud sync is on by default; limited by no Windows or Linux version yet, a version (0.1.18) that cannot be dated, pop-out windows marketed as hidden from screen sharing while the maker\'s blog says hidden help in a live interview round counts as cheating, and no way yet to delete an account without emailing the maker.',
  pqReview: {
    date: '2026-12-22',
    version: '0.1.18',
    versionSourceUrl: 'https://meetini.net/download',
  },
  lastVerifiedDate: '2026-12-22',
}
