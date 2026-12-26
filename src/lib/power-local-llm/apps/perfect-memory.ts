// Local AI App Directory — Perfect Memory AI: searchable screen and meeting memory (layer: desktop, personal assistants)
// Added 2026-10-30 at the owner's request; refreshed 2026-12-22. Facts verified 2026-10-30 and 2026-12-22 from perfectmemory.ai (home, /pricing, /pricing/pro-offline,
// /download, /private-by-design, /mcp, /blog, /terms, support pages, /support/getting-started/how-to-install), the privacy policy at /privacy (last updated
// 2026-06-30; company "Perfect Memory LLC"; no country of incorporation stated there) and GitHub Releases of DariusKocar/PerfectMemoryMac-releases
// (a public Sparkle update feed + release assets, no source code): v0.17.28 pre-release published 2026-12-22, v0.17.25 stable published 2026-10-17.
// Windows: on 2026-12-22 /download/windows redirected to downloads.perfectmemory.ai/static/4.5.135/Perfect Memory.msi (was 4.0.187 on 2026-10-30; file
// Last-Modified 2026-12-09; whether 4.5.135 is the app version is not stated, so no Windows version is claimed). The Microsoft Store listing XP9M33WLFS472F shows
// a package update on 2026-12-09, rating 3.9 from 10 ratings, English as the only listed language.
// HQ: the privacy policy names no country (only US data storage); the terms (effective 2026-06-30) give Perfect Memory LLC an address in Hillsboro, Oregon and
// Colorado governing law. hqCountry is set to US from the terms page (owner rule: country from the legal documents).
// Locality is hybrid: capture, OCR, speech recognition and storage are on the PC/Mac; the built-in AI sends the question and the history
// excerpts it needs through the maker's server to the AI provider (OpenAI per the privacy policy); pointing the assistant at Ollama, LM Studio
// or Jan keeps answers on the machine (/private-by-design, homepage). Pro Offline ($79) "requires you to provide your own AI". The optional
// MCP connection (off by default) relays requests through the maker's cloud to Claude/ChatGPT.
// No version number is published on the site; the Mac version comes from the release feed, the Windows installer folder is 4.5.135 (unconfirmed as app version).
// No `compare` block: languages, speaker labels and CPU-only use are not stated by the maker.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'perfect-memory',
  name: 'Perfect Memory AI',
  categories: ['local-search', 'meeting-notes', 'personal-assistants', 'speech-to-text'],
  interfaces: ['desktop'],
  locality: 'hybrid', // recording, OCR, speech recognition and storage are on-device; AI answers are local only if you point it at Ollama, LM Studio or Jan, otherwise the built-in AI goes via the maker's server to OpenAI (privacy policy 2026-06-30)
  platforms: ['mac', 'win'], // Windows 10/11 (MSI or Microsoft Store); macOS 14 or later on Apple silicon (DMG)
  worksWith: ['Ollama', 'LM Studio', 'Jan', 'Claude', 'ChatGPT', 'Zoom', 'Google Meet', 'Microsoft Teams', 'Slack', 'Webex', 'WhatsApp'], // local AI servers per /private-by-design; MCP clients and meeting apps per the homepage
  engine: 'external', // the assistant calls a model you run in Ollama, LM Studio or Jan, or the maker's hosted AI; no bundled LLM
  license: 'Closed source', // no repository or licence found; the GitHub repo is only an update feed
  price: 'freemium', // Free ($0: 10 AI assists and 30 AI meetings a month), Pro $15/month billed yearly, Pro Offline $79 one-time (own AI required); USD only on the site
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no RAM requirement stated; any local model needs its own hardware
  stars: null, // no public source repository
  addedDate: '2026-10-30',
  status: 'listed',
  uses: ['audio', 'docs'],
  url: 'perfectmemory.ai',
  storeLinks: {
    web: 'https://www.perfectmemory.ai',
  },
  installEffort: 'installer',
  installEvidence: 'perfectmemory.ai/download read 2026-12-22: Windows "Perfect Memory.msi" (folder 4.5.135) and Microsoft Store listing XP9M33WLFS472F (package updated 2026-12-09); macOS PerfectMemory-0.17.25.dmg (stable) via the GitHub Releases feed, beta 0.17.28 published 2026-12-22 (macOS 14+, Apple silicon); signed installers, self-updating',
  tagline: {
    en: 'Windows and Mac app that records your screen and meetings on your own machine so you can search them later, with AI answers that stay local only if you connect Ollama, LM Studio or Jan',
    de: 'Windows- und Mac-App, die Bildschirm und Meetings auf Ihrem eigenen Rechner aufzeichnet und durchsuchbar macht; KI-Antworten bleiben nur lokal, wenn Sie Ollama, LM Studio oder Jan anbinden',
    fr: "Application Windows et Mac qui enregistre votre écran et vos réunions sur votre propre machine pour les rendre consultables, avec des réponses IA locales uniquement si vous connectez Ollama, LM Studio ou Jan",
    ja: '画面と会議を自分のPC/Mac上で記録して後から検索できるWindows/Macアプリ。AIの回答がローカルで完結するのは、Ollama・LM Studio・Janを接続した場合のみ',
    zh: '在你自己的电脑上记录屏幕和会议并支持日后搜索的 Windows 与 Mac 应用；只有连接 Ollama、LM Studio 或 Jan 时，AI 回答才会留在本机',
    es: 'App para Windows y Mac que graba tu pantalla y tus reuniones en tu propio equipo para poder buscarlas después; las respuestas de IA solo son locales si conectas Ollama, LM Studio o Jan',
    pt: 'App para Windows e Mac que grava sua tela e suas reuniões no seu próprio computador para você pesquisar depois; as respostas de IA só ficam locais se você conectar Ollama, LM Studio ou Jan',
    ar: 'تطبيق لنظامي Windows وMac يسجّل شاشتك واجتماعاتك على جهازك لتبحث فيها لاحقًا، وتبقى إجابات الذكاء الاصطناعي محلية فقط إذا ربطته بـ Ollama أو LM Studio أو Jan',
    ko: '화면과 회의를 내 컴퓨터에 기록해 나중에 검색할 수 있는 Windows·Mac 앱으로, Ollama, LM Studio 또는 Jan을 연결할 때만 AI 답변이 기기 안에 머뭅니다',
  },
  reviewSlug: 'perfect-memory-review',
  pqReview: {
    date: '2026-12-22',
    version: '0.17.28', // Mac beta (pre-release); latest stable is 0.17.25 (2026-10-17)
    versionSourceUrl: 'https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28',
  },
  verdict: 'Best for people who want a searchable record of their screen and meetings and are willing to connect Ollama, LM Studio or Jan to keep AI answers on their machine; limited by a default AI path that goes through the maker\'s server to OpenAI, closed source, a licence for personal non-commercial use, no stated app version for Windows, no independent hands-on review found and privacy and security claims PromptQuorum could not check.',
  compare: { localLlm: true },
  lastVerifiedDate: '2026-12-22',
  hqCountry: 'US',
  hqCountrySource: 'https://www.perfectmemory.ai/terms', // Perfect Memory LLC, Hillsboro, Oregon; Colorado law
  lastUpstreamUpdate: '2026-12-22', // Mac beta v0.17.28 (GitHub Releases pre-release, read 2026-12-22); stable 0.17.25 is 2026-10-17; Windows Store package updated 2026-12-09
  lastUpstreamUpdateSource: 'https://github.com/DariusKocar/PerfectMemoryMac-releases/releases/tag/v0.17.28',
}
