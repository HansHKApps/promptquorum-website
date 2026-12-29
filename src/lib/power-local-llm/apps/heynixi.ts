// Local AI App Directory — HeyNixi by Blackwood Research Inc. (layer: free voice assistant and dictation, Windows and Mac beta)
// Added 2026-12-28 after a maker email (Abrar Habib, Blackwood Research, Toronto) asking to be listed. No founder badge (no review approval).
// Facts read 2026-12-28 from heynixi.app (home, privacy updated 2026-11-26, blog posts) and the GitHub releases of xbrxr03/heynixi-releases
// (v0.6.4 notes, assets). Not hands-on tested. Closed source per the maker's email; the repo only hosts release files.
// Home page mentions only a Windows beta download; the Mac beta (.dmg, Apple silicon) is in the v0.6.4 release assets and notes.
// Last upstream update: 2026-12-17 (GitHub release v0.6.4, 02:06 UTC; the maker says 16 December local time) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'heynixi',
  name: 'HeyNixi',
  categories: ['dictation', 'speech-to-text', 'voice-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // speech recognition and the built-in AI run on the PC; the agent can optionally use an online brain the user picks
  platforms: ['win', 'mac'],
  worksWith: ['LM Studio', 'Ollama', 'ChatGPT', 'Claude'],
  engine: 'both',
  license: 'Proprietary (closed source)', // maker's email 2026-12-28; no licence or terms page found
  price: 'free', // "Nixi's dictation is free with no word limit"; no paid tier found (heynixi.app, 2026-12-28)
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true }, // heynixi.app: 8 GB memory recommended, about 4 GB free disk, graphics card optional (Windows); Mac: Apple silicon
  stars: null,
  addedDate: '2026-12-28',
  status: 'listed',
  uses: ['audio', 'chat'],
  url: 'heynixi.app',
  storeLinks: {
    web: 'https://heynixi.app',
    github: 'https://github.com/xbrxr03/heynixi-releases',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub release v0.6.4 assets heynixi-windows-setup.exe and heynixi-mac.dmg (both unsigned beta builds); heynixi.app "Get the Windows beta"; checked 2026-12-28',
  tagline: {
    en: 'Free voice assistant and dictation for Windows and Mac beta; speech recognition runs on the computer, installer not code-signed',
    de: 'Kostenloser Sprachassistent mit Diktierfunktion für Windows und Mac (Beta); Spracherkennung läuft auf dem Rechner, Installer nicht signiert',
    fr: 'Assistant vocal et dictée gratuits pour Windows et Mac (bêta) ; la reconnaissance vocale tourne sur l’ordinateur, installeur non signé',
    es: 'Asistente de voz y dictado gratuito para Windows y Mac (beta); el reconocimiento de voz se ejecuta en el equipo, instalador sin firmar',
    pt: 'Assistente de voz e ditado gratuito para Windows e Mac (beta); o reconhecimento de voz roda no computador, instalador sem assinatura',
    ja: 'Windows・Mac向け無料の音声アシスタント兼音声入力（ベータ）。音声認識はPC上で動作、インストーラーは未署名',
    zh: '适用于 Windows 和 Mac（测试版）的免费语音助手与听写；语音识别在电脑上运行，安装程序未签名',
    ar: 'مساعد صوتي وإملاء مجاني لنظامي Windows وMac (نسخة تجريبية)؛ يعمل التعرف على الكلام على الجهاز، والمثبّت غير موقّع',
    ko: 'Windows·Mac용 무료 음성 비서 및 받아쓰기(베타). 음성 인식은 컴퓨터에서 실행, 설치 파일은 서명되지 않음',
  },
  hqCountry: 'CA', // maker's own statement (email 2026-12-28: Blackwood Research, Scarborough, Ontario); heynixi.app privacy page has no address
  hqCountrySource: 'https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.6.4', // names "Blackwood Research Inc."; country from the maker's email
  reviewSlug: 'heynixi-review',
  pqReview: { date: '2026-12-28', version: '0.6.4', versionSourceUrl: 'https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.6.4' },
  // Comparison attributes from heynixi.app and the release notes on 2026-12-28; a missing key = not stated there, never false.
  compare: { cpuUsable: true }, // home page: "a graphics card is optional"
  verdict: 'Best for Windows users who want a free hold-to-talk dictation and voice-command tool with local speech recognition; limited by beta status, an unsigned installer, no source code or licence text, and a Mac build that the home page does not mention.',
  lastVerifiedDate: '2026-12-28',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/xbrxr03/heynixi-releases/releases/tag/v0.6.4',
}
