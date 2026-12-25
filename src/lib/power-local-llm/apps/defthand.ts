// Local AI App Directory — DeftHand (open-source Android phone agent with on-device models)
// Added 2026-12-25. No maker outreach; no founder badge; not hands-on tested. Review: defthand-review.
// Facts read 2026-12-25 from github.com/Joker-x-dev/DeftHand (README, release v1.0.0-beta.3, source) and hand.jokerxdev.com.
// Source initialises the Umeng analytics SDK at app start (PlatformBootstrapper.kt); README and website privacy section do not mention it.
// HQ: no flag (no privacy policy or impressum names a country).
// Last upstream update: 2026-12-24 (release v1.0.0-beta.3 and commits on main) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'defthand',
  name: 'DeftHand',
  categories: ['computer-browser-agents'],
  interfaces: ['mobile'],
  locality: 'hybrid',
  platforms: ['android'],
  worksWith: ['OpenAI-compatible API', 'Anthropic', 'Gemini'],
  engine: 'both',
  license: 'GPL-3.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null },
  stars: 295, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'phone'],
  url: 'hand.jokerxdev.com',
  storeLinks: { web: 'https://hand.jokerxdev.com', github: 'https://github.com/Joker-x-dev/DeftHand' },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-25: GitHub release v1.0.0-beta.3 ships DeftHand-1.0.0-beta.3-...-arm64-v8a-release.apk; README points to the website, GitHub and Gitee releases.',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3',
  pqReview: { date: '2026-12-25', version: '1.0.0-beta.3', versionSourceUrl: 'https://github.com/Joker-x-dev/DeftHand/releases/tag/v1.0.0-beta.3' },
  mcpSupport: true,
  compare: { localLlm: true },
  verdict: 'Best for Android tinkerers trying a local phone agent on a spare device; limited by beta status, full screen control and an analytics SDK the project does not mention up front.',
  tagline: {
    en: 'Open-source Android agent that operates your phone, with on-device models or your own API key',
    de: 'Quelloffener Android-Agent, der Ihr Telefon bedient, mit Modellen auf dem Gerät oder eigenem API-Schlüssel',
    fr: 'Agent Android open source qui manipule votre téléphone, avec modèles sur l’appareil ou votre clé d’API',
    es: 'Agente Android de código abierto que maneja tu móvil, con modelos en el dispositivo o tu clave de API',
    pt: 'Agente Android de código aberto que opera o seu celular, com modelos no aparelho ou sua chave de API',
    ja: 'スマホを操作するオープンソースのAndroidエージェント。端末内モデルか自分のAPIキーで利用',
    zh: '可操作手机的开源安卓智能体，支持端侧模型或自带 API 密钥',
    ar: 'وكيل أندرويد مفتوح المصدر يشغّل هاتفك بنماذج على الجهاز أو بمفتاح API الخاص بك',
    ko: '휴대전화를 조작하는 오픈소스 안드로이드 에이전트. 기기 내 모델 또는 본인 API 키 사용',
  },
  reviewSlug: 'defthand-review',
  lastVerifiedDate: '2026-12-25',
}
