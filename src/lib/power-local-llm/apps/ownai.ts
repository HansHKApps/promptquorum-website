// Local AI App Directory — ownAI (personal AI agent app for desktop and Android with an optional on-device model)
// Added 2026-12-25 (intake round 24; facts read 2026-12-26). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Sources read 2026-12-26: ownai.com (home, /en/download, /en/privacy, /en/legal), code.ownai.com/ownAI/ownAI (README, releases, release v0.14.0, issues).
// robots.txt of both hosts read first; code.ownai.com /api/ is disallowed and was not requested.
// HQ: privacy policy (controller) and legal notice both name Jan Pawellek, Karlsruhe, Germany -> DE.
// Last upstream update: v0.14.0 release 2026-12-11 -> NOT stale (3-month rule).
// No compare block: the voice and agent comparison segments do not list ownAI by name.
// storeLinks.github holds the Forgejo repository (code.ownai.com), the maker's own source host; no GitHub repo exists, so no stars.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'ownai',
  name: 'ownAI',
  categories: ['personal-assistants', 'autonomous-agents'],
  interfaces: ['desktop', 'mobile'],
  locality: 'hybrid', // on-device model (any GGUF) or cloud models via ownAI Credits or own Anthropic/OpenAI/Ollama keys
  platforms: ['mac', 'win', 'linux', 'android', 'ios'], // iOS via App Store per README (store listing not opened)
  stars: null,
  worksWith: ['Ollama', 'Anthropic', 'OpenAI'],
  engine: 'both',
  license: 'MPL-2.0', // README: "Licensed under the Mozilla Public License 2.0"
  price: 'freemium', // small local models free without account; credits with $5.00 welcome bonus; no price list found
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['agent', 'chat', 'build'],
  url: 'ownai.com',
  storeLinks: {
    web: 'https://ownai.com',
    github: 'https://code.ownai.com/ownAI/ownAI',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux', 'android'],
  installEvidence: 'Checked 2026-12-26: release v0.14.0 (code.ownai.com) ships ownAI_0.14.0_x64-setup.exe, x64_en-US.msi, universal.dmg, amd64/aarch64 AppImage, .deb and .rpm, and ownAI_0.14.0_arm64.apk; README lists iOS through the App Store',
  hqCountry: 'DE',
  hqCountrySource: 'https://ownai.com/en/legal',
  tagline: {
    en: 'Personal AI agent app for desktop and Android that can run a model on your device or use cloud models with credits or your own key; prompts pass through the maker\u2019s proxy only with credits',
    de: 'Persönliche KI-Agenten-App für Desktop und Android, die ein Modell auf dem Gerät ausführen oder Cloud-Modelle mit Guthaben oder eigenem Schlüssel nutzen kann; Eingaben laufen nur mit Guthaben über den Proxy des Herstellers',
    fr: "Appli d'agent IA personnel pour ordinateur et Android qui peut exécuter un modèle sur l'appareil ou utiliser des modèles cloud avec des crédits ou votre clé ; les requêtes ne passent par le proxy de l'éditeur qu'avec des crédits",
    ja: 'デスクトップとAndroid向けのパーソナルAIエージェントアプリ。端末上のモデルも、クレジットや自分のキーによるクラウドモデルも使え、プロンプトが開発元のプロキシを通るのはクレジット利用時のみ',
    zh: '面向桌面和 Android 的个人 AI 智能体应用，可在设备上运行模型，也可用点数或自己的密钥使用云端模型；只有使用点数时提示词才经开发方代理',
    es: 'App de agente de IA personal para escritorio y Android que puede ejecutar un modelo en el dispositivo o usar modelos en la nube con créditos o tu propia clave; los mensajes pasan por el proxy del creador solo con créditos',
    pt: 'App de agente de IA pessoal para desktop e Android que pode rodar um modelo no dispositivo ou usar modelos na nuvem com créditos ou sua própria chave; os prompts passam pelo proxy do criador só com créditos',
    ar: 'تطبيق وكيل ذكاء اصطناعي شخصي لسطح المكتب وAndroid يستطيع تشغيل نموذج على الجهاز أو استخدام نماذج سحابية بالرصيد أو بمفتاحك؛ تمر المطالبات عبر وكيل المطوّر مع الرصيد فقط',
    ko: '기기에서 모델을 돌리거나 크레딧 또는 본인 키로 클라우드 모델을 쓸 수 있는 데스크톱·Android용 개인 AI 에이전트 앱. 프롬프트는 크레딧을 쓸 때만 개발사 프록시를 거침',
  },
  compare: { localLlm: true, memory: true, toolUse: true, ollama: true, codeExecution: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'ownai-review',
  pqReview: {
    date: '2026-12-25',
    version: '0.14.0',
    versionSourceUrl: 'https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0',
  },
  verdict: 'Best for people who want a personal agent with memory and prefer to choose between credits, their own key and a local model; limited by no published hardware requirements or credit prices, a website that omits the license, and privacy and speed claims PromptQuorum could not check.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-11', // v0.14.0 release published 2026-12-11, read 2026-12-26
  lastUpstreamUpdateSource: 'https://code.ownai.com/ownAI/ownAI/releases/tag/v0.14.0',
}
