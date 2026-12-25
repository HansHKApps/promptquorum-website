// Local AI App Directory — Voxta by Voxta LLC (layer: voice-first AI character / companion app, Windows + Linux)
// Added 2026-12-25 (intake round b22). Facts read 2026-12-25: voxta.ai (home, plans, privacy policy updated 2026-09-28, terms updated 2026-12-15),
// doc.voxta.ai (install, hardware, FAQ, Content Hub ratings) and the maker's Telegram channel t.me/s/voxta_ai (v1.13.2 announced 2026-11-25).
// Free Lite plan = Voxta Cloud only; local AI needs a paid plan and (per docs) an NVIDIA GPU. Proprietary. api.voxta.ai disallows crawling: its data is not used.
// HQ: Voxta LLC, Sheridan, Wyoming (privacy policy). No founder badge, no maker outreach.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'voxta',
  name: 'Voxta',
  categories: ['roleplay-companions'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // local models on paid plans, Voxta Cloud on every plan (Lite is cloud only)
  platforms: ['win', 'linux', 'android'], // Android APK for subscribers via the portal; no macOS or iOS
  installOn: ['win', 'linux', 'android'],
  worksWith: null,
  engine: 'both', // ExLlamaV3 and llama.cpp runners for local models plus cloud providers
  license: 'Proprietary',
  price: 'freemium', // Lite $0 (cloud credits); paid plans $6-$99 per month
  hardware: { ramGb: 8, vramGb: 12, cpuOnly: false, variesByModel: true }, // docs: NVIDIA GPU for fully local, 12 GB VRAM comfortable start
  stars: null,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'audio', 'agent'],
  url: 'voxta.ai',
  storeLinks: {
    web: 'https://voxta.ai',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: doc.voxta.ai install page and the portal download describe a Windows installer and Linux .deb/.tar.gz packages with no terminal step for the desktop app; sign-in with Google, Patreon or Discord; not downloaded by PromptQuorum.',
  hqCountry: 'US',
  hqCountrySource: 'https://voxta.ai/privacy',
  tagline: {
    en: 'Voice-first AI character app for Windows and Linux; the free Lite plan is cloud-only, local AI needs a paid plan and an NVIDIA GPU',
    de: 'Sprachbasierte KI-Charakter-App für Windows und Linux; der kostenlose Lite-Plan läuft nur in der Cloud, lokale KI braucht einen Bezahlplan und eine NVIDIA-GPU',
    fr: "Application de personnages IA à commande vocale pour Windows et Linux ; l'offre gratuite Lite ne tourne que dans le cloud, l'IA locale exige un abonnement et un GPU NVIDIA",
    ja: '音声中心のAIキャラクターアプリ（Windows／Linux）。無料のLiteはクラウド専用で、ローカルAIには有料プランとNVIDIA GPUが必要',
    zh: '面向 Windows 和 Linux 的语音优先 AI 角色应用；免费的 Lite 方案仅限云端，本地 AI 需要付费方案和 NVIDIA 显卡',
    es: 'Aplicación de personajes de IA con voz para Windows y Linux; el plan gratuito Lite solo funciona en la nube y la IA local exige un plan de pago y una GPU NVIDIA',
    pt: 'Aplicativo de personagens de IA com voz para Windows e Linux; o plano gratuito Lite roda só na nuvem e a IA local exige plano pago e uma GPU NVIDIA',
    ar: 'تطبيق شخصيات ذكاء اصطناعي صوتي لنظامي Windows وLinux؛ خطة Lite المجانية سحابية فقط، والذكاء الاصطناعي المحلي يحتاج خطة مدفوعة وبطاقة NVIDIA',
    ko: '음성 중심 AI 캐릭터 앱(Windows·Linux). 무료 Lite는 클라우드 전용이며 로컬 AI에는 유료 플랜과 NVIDIA GPU가 필요',
  },
  reviewSlug: 'voxta-review',
  pqReview: { date: '2026-12-25', version: '1.13.2', versionSourceUrl: 'https://t.me/s/voxta_ai' },
  verdict: 'Best for Windows users with an NVIDIA GPU (about 12 GB video memory) who want a voice-first character app and accept a monthly plan; limited by cloud-only Lite, a proprietary licence, adult-rated community content behind an age check, no Mac or iPhone version and speed, quality and privacy claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-25', // v1.13.2 announced on the maker's Telegram channel
  lastUpstreamUpdateSource: 'https://t.me/s/voxta_ai',
}
