// Local AI App Directory — Vegaflow (layer: voice agent for macOS with a built-in on-device model that opens apps, clicks, types and searches; closed source).
// Added 2026-12-22 from the owner's request (not hands-on tested). Review: vegaflow-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-22: vegaflow.dev (home page, Privacy Policy and Terms of Use, both "Last updated 18 December 2026"), the public update feed
// storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml (version 0.2.11, releaseDate 2026-12-21T18:14Z) and the download redirect (/download -> Vegaflow-0.2.11-arm64.dmg).
// Notes:
// - Licence: proprietary. Terms: "Vegaflow is proprietary software", personal, non-exclusive, non-transferable licence for Macs you own or control. No repository found.
// - Price: the website names no price or paid plan; an account is required (terms; sign-in handled by Clerk). Tile price 'free' only because nothing paid is stated; the review says "not stated".
// - Locality 'hybrid': by default speech recognition, screen reading (macOS accessibility) and the built-in model run on the Mac ("Vegaflow has no cloud AI of its own"); with the user's own API key
//   (Anthropic, OpenAI, Google, DeepSeek, Perplexity named) or an Ollama / OpenAI-compatible server, the request and a text description of the screen go to that provider for the requests Vegaflow decides need it.
// - HQ: UNSET. Privacy policy and terms name no company, address, governing law or country (only processors Clerk, Vercel, Google Cloud). Ask Hans.
// - Requirements: macOS 26 or later, Apple silicon (home page). Permissions per policy: Microphone, Speech Recognition, Accessibility, Screen Recording.
// - Compare (autonomous-agents segment): localLlm true and ollama true (policy: "If you switch on Ollama"). Other attributes not stated clearly -> unset.
// Last upstream update: 2026-12-21 (update feed releaseDate for 0.2.11; file Last-Modified 2026-12-21) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'vegaflow',
  name: 'Vegaflow',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['desktop'],
  locality: 'hybrid',
  platforms: ['mac'],
  worksWith: ['Ollama', 'macOS Accessibility', 'Anthropic', 'OpenAI', 'Gemini', 'DeepSeek'],
  engine: 'builtin', // built-in on-device model, downloaded once; optional own API key or Ollama/OpenAI-compatible server
  license: 'Proprietary (closed source)',
  price: 'free', // no price or paid plan stated on the website; account required
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // macOS 26 and Apple silicon per the website; no memory requirement stated
  stars: null,
  addedDate: '2026-12-22',
  status: 'listed',
  uses: ['agent'],
  url: 'vegaflow.dev',
  storeLinks: {
    web: 'https://vegaflow.dev',
  },
  installEffort: 'installer',
  installOn: ['mac'],
  installEvidence: 'vegaflow.dev/download (read 2026-12-22) redirects to Vegaflow-0.2.11-arm64.dmg on the maker\'s download server; the site names macOS 26 or later on Apple silicon and "Notarized by Apple". An account is needed to use the app (Terms of Use).',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml',
  pqReview: { date: '2026-12-22', version: '0.2.11', versionSourceUrl: 'https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml' },
  tagline: {
    en: 'Closed-source voice agent for macOS 26 on Apple silicon: press Space and speak, and a built-in on-device model opens apps, clicks, types and searches; no telemetry according to its website, account required',
    de: 'Proprietärer Sprachagent für macOS 26 auf Apple Silicon: Leertaste drücken und sprechen, ein eingebautes Modell auf dem Gerät öffnet Apps, klickt, tippt und sucht; laut Website ohne Telemetrie, Konto nötig',
    fr: 'Agent vocal en code fermé pour macOS 26 sur Apple silicon : appuyez sur la barre d’espace et parlez, un modèle intégré sur l’appareil ouvre des applis, clique, tape et cherche ; sans télémétrie selon son site, compte requis',
    ja: 'Apple siliconのmacOS 26向けクローズドソースの音声エージェント。スペースキーを押して話すと、内蔵のオンデバイスモデルがアプリを開き、クリック、入力、検索を行います。公式サイトによるとテレメトリなし、アカウントが必要',
    zh: '面向 Apple silicon 上 macOS 26 的闭源语音智能体：按下空格键说话，内置设备端模型会打开应用、点击、输入和搜索；据官网无遥测，需要账号',
    es: 'Agente de voz de código cerrado para macOS 26 con Apple silicon: pulsa la barra espaciadora y habla, y un modelo integrado en el dispositivo abre apps, hace clic, escribe y busca; sin telemetría según su web, cuenta obligatoria',
    pt: 'Agente de voz de código fechado para macOS 26 em Apple silicon: pressione a barra de espaço e fale, e um modelo integrado no dispositivo abre apps, clica, digita e pesquisa; sem telemetria segundo o site, conta obrigatória',
    ar: 'وكيل صوتي مغلق المصدر لنظام macOS 26 على Apple silicon: اضغط مفتاح المسافة وتحدث فيفتح نموذج مدمج على الجهاز التطبيقات وينقر ويكتب ويبحث؛ بلا قياس عن بُعد بحسب موقعه والحساب مطلوب',
    ko: 'Apple silicon의 macOS 26용 비공개 소스 음성 에이전트로, 스페이스바를 누르고 말하면 내장 온디바이스 모델이 앱을 열고 클릭, 입력, 검색합니다. 웹사이트에 따르면 텔레메트리 없음, 계정 필요',
  },
  compare: { localLlm: true, ollama: true }, // privacy policy ("If you switch on Ollama"); missing key = not stated, never false
  reviewSlug: 'vegaflow-review',
  lastVerifiedDate: '2026-12-22',
}
