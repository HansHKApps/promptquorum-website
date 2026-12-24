// Local AI App Directory — DoodleNote (layer: MIT-licensed meeting notes app for macOS and a Windows beta: records meetings without a bot, transcribes on the user's computer, writes notes with a downloaded local model or the user's own API key; Bark dictation for Apple Silicon Macs; optional paid Sync)
// Added 2026-12-24 at the owner's request (list entry doodlenote.ai). No maker outreach — independent PromptQuorum entry; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-24: doodlenote.ai (home, /pricing, /privacy effective 2026-10-29, /terms effective 2026-08-31, /contact, /changelog, /help, /help/install, /help/notes-model, /help/privacy, /help/agents),
// GitHub repository Onyx-Dev-Labs/doodle-note (API metadata, README, LICENSE, SECURITY.md, SELF-HOSTING.md, TRADEMARK.md, release v1.0.2 with asset list, release list, commits), onyxdev.io (home page).
// Notes:
// - Repo: created 2026-07-04, MIT per GitHub API, LICENSE file and README; homepage field points to https://www.doodlenote.ai (site and repo match). Stars: 187 on 2026-12-24 (npm run refresh-app-stars refreshes it).
// - Version: v1.0.2, published 2026-12-21 (macOS; assets DoodleNote-1.0.2-arm64.dmg and -arm64-mac.zip). Last push to main 2026-12-21T21:06Z. changelog: 1.0.0 2026-11-09, 1.0.1 2026-11-12, 1.0.2 2026-12-21.
// - Install: macOS Apple Silicon DMG (website download form asks for an email first; GitHub release also lists the DMG/ZIP); Windows 10/11 64-bit beta installer from the website, unsigned (install guide + README). iPhone/iPad app "in development", web workspace "in development" (README). No Linux build.
// - locality 'hybrid': capture, transcription (Swift/FluidAudio engine on Apple Silicon, packaged local speech engine on Windows) and storage on the user's computer per the maker; notes from a downloaded local model (Qwen, Llama, Gemma, Ollama on localhost per the privacy policy)
//   or an external provider with the user's own API key (Anthropic, OpenAI, xAI, Google Gemini per the privacy policy); optional Sync/share/hosted MCP upload meeting content (not recording audio). engine 'both'. PromptQuorum did NOT run any of it.
// - Price: 'freemium' = local app free, no account, no meeting caps, MIT code (README, /pricing); optional hosted Sync $10 per user per month (README, /pricing), billed in USD by Stripe. Name/mascot reserved (TRADEMARK.md).
// - HQ country: NOT SET. Privacy policy, terms, contact, help pages and the README name Onyx Dev Labs but no address, governing law or country; onyxdev.io has no privacy/terms/imprint pages (404). Not guessed (owner rule).
// - Categories: meeting-notes first, then dictation (Bark). Compare (speech-to-text segment): speakerLabels = true (README: editable speaker labels); realtime, languages, cpuUsable, apiServer not documented in the sources read, so unset.
// Last upstream update: 2026-12-21 (v1.0.2 release and last push to main) → NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'doodlenote',
  name: 'DoodleNote',
  categories: ['meeting-notes', 'dictation'],
  interfaces: ['desktop'],
  locality: 'hybrid', // capture, transcription and storage on the user's computer (maker); external AI providers, Sync and sharing are opt-in
  platforms: ['mac', 'win'], // macOS (Apple Silicon, supported) and Windows 10/11 64-bit (beta); iPhone/iPad in development
  worksWith: ['Ollama', 'Qwen', 'Llama', 'Gemma', 'Anthropic', 'OpenAI', 'xAI', 'Google Gemini', 'Microsoft 365 Calendar', 'Google Calendar'], // privacy policy and pricing page
  engine: 'both', // own on-device transcription; notes from a downloaded local model or an external provider with the user's own key
  license: 'MIT', // GitHub API, LICENSE and README (name and mascot are reserved trademarks)
  price: 'freemium', // per the maker: local app free, optional Sync $10 per user per month
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no memory or GPU minimum in README, install guide or help; local notes models are offered per device
  stars: 187,
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'www.doodlenote.ai',
  storeLinks: {
    web: 'https://www.doodlenote.ai',
    github: 'https://github.com/Onyx-Dev-Labs/doodle-note',
  },
  installEffort: 'installer',
  installEvidence: 'On 2026-12-24 the GitHub release v1.0.2 listed DoodleNote-1.0.2-arm64.dmg and DoodleNote-1.0.2-arm64-mac.zip (macOS, Apple Silicon); the website offers a macOS download and a Windows beta download behind an email form, and the install guide says to open the disk image and drag the app into Applications. The install guide calls the Windows beta installer unsigned (SmartScreen warns). iPhone/iPad is listed as in development; no Linux build.',
  tagline: {
    en: 'MIT-licensed meeting notes app for Mac and a Windows beta (per the maker, the local app is free and optional Sync costs $10 per user per month) that records without a bot, transcribes on-device and writes notes with a local model or your own API key',
    de: 'Meeting-Notizen-App unter MIT-Lizenz für Mac und als Windows-Beta (laut Hersteller ist die lokale App kostenlos, das optionale Sync kostet 10 US-Dollar pro Nutzer und Monat), die ohne Bot aufnimmt, auf dem Gerät transkribiert und Notizen mit einem lokalen Modell oder Ihrem eigenen API-Schlüssel schreibt',
    fr: 'Application de notes de réunion sous licence MIT pour Mac et en bêta pour Windows (selon le fabricant, l\'application locale est gratuite et le Sync optionnel coûte 10 dollars par utilisateur et par mois) qui enregistre sans bot, transcrit sur l\'appareil et rédige les notes avec un modèle local ou votre propre clé API',
    ja: 'MacとWindowsベータ向けのMITライセンスの議事録アプリ（メーカーによるとローカル版は無料、任意のSyncは1ユーザーあたり月額10米ドル）。ボットなしで録音し、デバイス上で文字起こしをして、ローカルモデルまたは自分のAPIキーでノートを作成',
    zh: '适用于 Mac 和 Windows 测试版的 MIT 许可会议纪要应用（据厂商称本地版免费，可选的 Sync 每位用户每月 10 美元），无需机器人即可录制，在设备上转写，并用本地模型或你自己的 API 密钥生成笔记',
    es: 'Aplicación de notas de reuniones con licencia MIT para Mac y en beta para Windows (según el fabricante, la app local es gratuita y el Sync opcional cuesta 10 dólares por usuario al mes) que graba sin bot, transcribe en el dispositivo y redacta notas con un modelo local o tu propia clave de API',
    pt: 'Aplicativo de notas de reuniões com licença MIT para Mac e em beta para Windows (segundo o fabricante, o app local é gratuito e o Sync opcional custa 10 dólares por usuário por mês) que grava sem bot, transcreve no dispositivo e escreve notas com um modelo local ou a sua própria chave de API',
    ar: 'تطبيق محاضر اجتماعات برخصة MIT لأجهزة Mac ونسخة تجريبية لـ Windows (بحسب الشركة التطبيق المحلي مجاني وSync الاختياري بكلفة 10 دولارات لكل مستخدم شهريًا) يسجّل دون روبوت وينسخ نصيًا على الجهاز ويكتب الملاحظات بنموذج محلي أو بمفتاح API الخاص بك',
    ko: 'Mac과 Windows 베타용 MIT 라이선스 회의록 앱(제조사에 따르면 로컬 앱은 무료, 선택형 Sync는 사용자당 월 10달러)으로, 봇 없이 녹음하고 기기에서 전사하며 로컬 모델 또는 내 API 키로 노트를 만듭니다',
  },
  mcpSupport: true, // README and help: opt-in read-only local MCP server (packages/doodle-note-mcp) and a hosted MCP option
  compare: { speakerLabels: true },
  reviewSlug: 'doodlenote-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.0.2',
    versionSourceUrl: 'https://github.com/Onyx-Dev-Labs/doodle-note/releases/tag/v1.0.2',
  },
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-21', // v1.0.2 release published 2026-12-21; last push to main 2026-12-21T21:06Z (GitHub API 2026-12-24)
  lastUpstreamUpdateSource: 'https://github.com/Onyx-Dev-Labs/doodle-note/releases/tag/v1.0.2',
}
