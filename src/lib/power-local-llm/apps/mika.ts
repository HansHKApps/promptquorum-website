// Local AI App Directory — Mika (layer: Android phone agent)
// Added 2026-12-25 (app intake batch 19). No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2026-12-25: github.com/wangzan101/Mika (README, releases), mikaphone.com/en/. Not installed or tested.
// Latest release v0.1.74 (2026-12-29, re-checked 2027-01-01) with APK assets -> NOT stale (3-month rule).
// HQ: no privacy or imprint page on the website names a country -> no flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mika',
  name: 'Mika',
  categories: ['computer-browser-agents', 'autonomous-agents'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['android'],
  worksWith: ['Ollama', 'LM Studio', 'OpenAI-compatible APIs', 'MCP'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 12151,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'phone', 'chat'],
  url: 'mikaphone.com',
  storeLinks: {
    web: 'https://mikaphone.com',
    github: 'https://github.com/wangzan101/Mika',
  },
  installEffort: 'installer',
  installEvidence: 'GitHub Releases v0.1.73 ships Android APK files (arm64 and universal) and the README says "Download APK"; checked 2026-12-25 (file not downloaded)',
  tagline: {
    en: 'Free open-source Android agent that operates your phone apps, with local models over your network or a provider of your choice',
    de: 'Kostenloser Open-Source-Agent für Android, der Apps auf dem Telefon bedient, mit lokalen Modellen im eigenen Netz oder einem Anbieter Ihrer Wahl',
    fr: 'Agent Android gratuit et open source qui pilote les applications du téléphone, avec des modèles locaux sur votre réseau ou le fournisseur de votre choix',
    ja: 'スマホのアプリを操作する無料オープンソースのAndroidエージェント。自分のネットワーク上のローカルモデルか任意のプロバイダーを利用',
    zh: '免费开源的 Android 智能体，可操作手机应用，使用局域网内的本地模型或自选服务商',
    es: 'Agente de Android gratuito y abierto que maneja las apps del teléfono, con modelos locales en tu red o el proveedor que elijas',
    pt: 'Agente Android gratuito e de código aberto que opera os apps do celular, com modelos locais na sua rede ou o provedor que você escolher',
    ar: 'وكيل Android مجاني مفتوح المصدر يشغّل تطبيقات هاتفك، بنماذج محلية على شبكتك أو مزوّد تختاره',
    ko: '휴대폰 앱을 직접 조작하는 무료 오픈소스 Android 에이전트. 같은 네트워크의 로컬 모델이나 원하는 제공업체를 사용',
  },
  reviewSlug: 'mika-review',
  pqReview: { date: '2027-01-01', version: '0.1.74', versionSourceUrl: 'https://github.com/wangzan101/Mika/releases' },
  compare: { localLlm: true, ollama: true, codeExecution: true, webBrowsing: true, memory: true, sandbox: true },
  verdict: 'Best for Android owners on a spare or well-backed-up phone who want to try an open-source agent with their own local or provider model; limited by an Autonomous mode that is on by default and by behaviour PromptQuorum has not tested.',
  lastVerifiedDate: '2027-01-01',
  lastUpstreamUpdate: '2026-12-29',
  lastUpstreamUpdateSource: 'https://github.com/wangzan101/Mika/releases',
}
