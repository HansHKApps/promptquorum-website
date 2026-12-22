// Local AI App Directory — Thunai Edge by Thunai AI (Thunai Inc): desktop voice and screen assistant for calls that can run speech and AI models on the computer (layer: meeting-notes, Voice, Speech & Multimodal)
// Added 2026-12-22 from the owner's list (not hands-on tested). Review: thunai-edge-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22 (maker's own pages only, not the martechcube news article): thunai.ai/edge (product page incl. FAQ, security section, download buttons), thunai.ai/about,
// thunai.ai/privacy-policy (effective 2024-11-23), thunai.ai/terms-of-service (last updated 2025-06-17), Mac App Store listing id6758013071 (iTunes lookup API + listing page: version history, privacy label, requirements).
// Notes:
// - Locality 'hybrid': the product page offers three modes, Local AI (models shown: Llama, Whisper, Gemma 4, Mistral), Cloud AI with your own API keys (OpenAI, Anthropic, Gemini) and Hybrid. The page says audio, screen activity and transcripts are processed by local AI on the PC and stay there unless Cloud or Hybrid mode is switched on.
//   The optional Thunai CX Cloud receives only what the user chooses to send. Not verified by PromptQuorum (no network capture, no hands-on test).
// - Version 1.0.3 is the macOS App Store version (released 2026-11-28, versions 1.0.1 and 1.0.2 earlier). The Windows build is offered from marketplace.thunai.ai; no version or date is shown there, so the Mac listing is the dated primary source.
// - Price: free to install; the page says "10 days of full access to premium features" and "Unlimited recording on every plan". No plan prices are published on the pages read -> price 'freemium' (free install plus premium features after the trial; exact paid terms not stated).
// - Mac App Store: requires macOS 15.0 or later and a Mac with an Apple M1 chip or later; 31.3 MB; interface language English; developer-declared privacy label "Data Not Collected" (not verified by Apple).
// - HQ: US. thunai.ai/about "Thunai at a glance": Headquarters Branchburg, New Jersey; office Chennai, India. The terms name courts in India and the United States, so the about page is the deciding source. Privacy policy names no country.
// - Compliance badges on the page (SOC 2 Type II, GDPR, ISO 42001, HIPAA) are the vendor's claims for the Thunai platform; PromptQuorum did not check them and does not repeat customer figures.
// - Compare (speech-to-text segment): realtime true (page lists live transcription and the 1.0.3 notes name a live transcript card). Other attributes not stated clearly -> left unset.
// Last upstream update: 2026-11-28 (App Store version 1.0.3 release date) -> NOT stale (24 days).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'thunai-edge',
  name: 'Thunai Edge',
  categories: ['meeting-notes', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the product page: Local AI, Cloud AI with your own keys, or Hybrid; data stays on the PC unless Cloud or Hybrid mode is switched on
  platforms: ['mac', 'win'], // Mac App Store (macOS 15+, Apple M1 or later) and a Windows download; Linux listed as "coming soon"
  worksWith: ['Whisper', 'Llama', 'Gemma', 'Mistral', 'OpenAI API', 'Anthropic API', 'Gemini API', 'MCP', 'Microsoft Outlook', 'Gmail', 'Notion'], // models and integrations named on thunai.ai/edge
  engine: 'both', // local models run in the app; cloud models are reached with the user's own API keys
  license: 'Proprietary (closed source)', // no repository or licence text found
  price: 'freemium', // free to install, 10 days of full access to premium features; plan prices not published on the pages read
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // the product page has a laptop checker but no fixed minimum; Mac needs Apple M1 or later (App Store)
  stars: null, // no public repository
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['audio', 'agent'],
  url: 'thunai.ai/edge',
  hqCountry: 'US',
  hqCountrySource: 'https://www.thunai.ai/about', // "Headquarters: Branchburg, New Jersey; Offices: Chennai, India"; terms name courts in India and the United States
  storeLinks: {
    appStore: 'https://apps.apple.com/us/app/thunai-edge/id6758013071',
    web: 'https://www.thunai.ai/edge',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'Mac App Store listing id6758013071 (read 2026-12-22): free, 31.3 MB, version 1.0.3, requires macOS 15.0 or later and an Apple M1 chip or later. The product page also links a Windows download at marketplace.thunai.ai (a download page; the installer file and version were not inspected).',
  lastUpstreamUpdate: '2026-11-28',
  lastUpstreamUpdateSource: 'https://apps.apple.com/us/app/thunai-edge/id6758013071',
  pqReview: { date: '2026-12-22', version: '1.0.3', versionSourceUrl: 'https://apps.apple.com/us/app/thunai-edge/id6758013071' },
  tagline: {
    en: 'Free-to-install desktop assistant for Mac and Windows that records calls without a meeting bot and, according to the vendor, can run speech and AI models on the computer, with cloud and hybrid modes as options',
    de: 'Kostenlos installierbarer Desktop-Assistent für Mac und Windows, der Anrufe ohne Meeting-Bot aufzeichnet und laut Anbieter Sprach- und KI-Modelle auf dem Rechner ausführen kann, mit Cloud- und Hybridmodus als Optionen',
    fr: 'Assistant de bureau gratuit à installer pour Mac et Windows qui enregistre les appels sans robot de réunion et, selon l’éditeur, peut exécuter des modèles vocaux et d’IA sur l’ordinateur, avec des modes cloud et hybride en option',
    ja: 'MacとWindows向けの、無料でインストールできるデスクトップアシスタント。会議ボットなしで通話を録音し、ベンダーによると音声・AIモデルをパソコン上で実行でき、クラウドとハイブリッドのモードも選べます',
    zh: '可免费安装的 Mac 和 Windows 桌面助手，无需会议机器人即可录制通话；据厂商介绍，可在电脑上运行语音和 AI 模型，并可选云端和混合模式',
    es: 'Asistente de escritorio gratuito de instalar para Mac y Windows que graba llamadas sin bot de reuniones y, según el proveedor, puede ejecutar modelos de voz y de IA en el ordenador, con modos en la nube e híbrido como opciones',
    pt: 'Assistente de desktop gratuito para instalar no Mac e no Windows que grava chamadas sem bot de reunião e, segundo o fornecedor, pode executar modelos de voz e de IA no computador, com modos em nuvem e híbrido como opções',
    ar: 'مساعد مكتبي مجاني التثبيت لنظامي Mac وWindows يسجّل المكالمات دون بوت اجتماعات ويمكنه بحسب الجهة المطوِّرة تشغيل نماذج الصوت والذكاء الاصطناعي على الحاسوب، مع وضعي السحابة والهجين كخيارين',
    ko: '무료로 설치할 수 있는 Mac·Windows용 데스크톱 어시스턴트로, 회의 봇 없이 통화를 녹음하며 제공사에 따르면 음성·AI 모델을 컴퓨터에서 실행할 수 있고 클라우드와 하이브리드 모드도 선택할 수 있습니다',
  },
  compare: { realtime: true }, // thunai.ai/edge lists live transcription and the 1.0.3 notes name a live transcript card; other attributes not stated clearly, missing key = not stated, never false
  mcpSupport: true, // thunai.ai/edge lists an Edge MCP Server among the features that run on the device; not tested
  verdict: 'Best for teams on Mac or Windows who want a bot-free call recorder with optional local models and workflow actions; limited by closed source, unpublished plan prices after the 10-day trial, a privacy policy that does not describe Edge separately, and local quality and privacy claims PromptQuorum could not check.',
  reviewSlug: 'thunai-edge-review',
  lastVerifiedDate: '2026-12-22',
}
