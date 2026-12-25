// Local AI App Directory — Panelize (layer: browser extension that asks several chatbot panels at once; local models are optional custom panels)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge. No hands-on test.
// Facts read 2026-12-25 from panelize.dev, github.com/Manho/Panelize (README, PRIVACY.md, release v2.4.3, commits).
// LOCALITY = hybrid: the 14 built-in panels load cloud chatbot websites with the user's own login; Ollama, LM Studio and vLLM are added as OpenAI-compatible custom API panels (README).
// ENGINE = external: no model ships with the extension.
// Judgment call: the README says it strips frame-blocking headers (declarativeNetRequest, scoped to its own pages on Chrome 145+) so provider sites load in panels, and its FAQ says it is independent and not affiliated with any provider. Not account pooling; documented, user-triggered sends. Review states both.
// HQ: none. Maintainer named only by first name; PRIVACY.md and the site name no country.
// Stores (StoreLinkKey has no extension-store key): Chrome Web Store iokalaafkmjffolodkkgbbccmofbglii, Edge Add-ons ngmejfmhbijfhhbaomijdhnanglepeak; both linked in the review.
// Last upstream update: 2026-12-24 (release v2.4.3) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'panelize',
  name: 'Panelize',
  categories: ['general-chat-clients', 'browser-sidebars'],
  interfaces: ['plugin'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'], // Chrome and Edge extension; other Chromium browsers via the Chrome Web Store (README)
  worksWith: ['Ollama', 'LM Studio', 'vLLM'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 101,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat'],
  url: 'panelize.dev',
  storeLinks: {
    web: 'https://panelize.dev',
    github: 'https://github.com/Manho/Panelize',
  },
  installEffort: 'hosted',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'Checked 2026-12-25: the README install section lists the Chrome Web Store and Microsoft Edge Add-ons pages (install with one click); built-in panels need only your own chatbot logins, local models are added in Settings.',
  tagline: {
    en: 'Free Chrome and Edge extension that sends one prompt to up to 12 chatbot panels side by side; built-in panels are cloud sites, Ollama and LM Studio join as custom panels',
    de: 'Kostenlose Chrome- und Edge-Erweiterung, die einen Prompt an bis zu 12 Chatbot-Panels nebeneinander sendet; eingebaute Panels sind Cloud-Seiten, Ollama und LM Studio kommen als eigene Panels dazu',
    fr: 'Extension gratuite Chrome et Edge qui envoie un prompt à jusqu’à 12 panneaux de chatbots côte à côte ; les panneaux intégrés sont cloud, Ollama et LM Studio s’ajoutent en panneaux perso',
    ja: '1つのプロンプトを最大12のチャットボットパネルに並べて送る無料のChrome/Edge拡張機能。内蔵パネルはクラウドで、OllamaやLM Studioは独自パネルとして追加',
    zh: '免费的 Chrome 和 Edge 扩展，可把一条提示词并排发给最多 12 个聊天机器人面板；内置面板为云端网站，Ollama 和 LM Studio 作为自定义面板加入',
    es: 'Extensión gratuita de Chrome y Edge que envía un prompt a hasta 12 paneles de chatbots lado a lado; los paneles integrados son de la nube, Ollama y LM Studio se añaden como paneles propios',
    pt: 'Extensão gratuita do Chrome e do Edge que envia um prompt a até 12 painéis de chatbots lado a lado; os painéis integrados são da nuvem, Ollama e LM Studio entram como painéis próprios',
    ar: 'إضافة مجانية لـ Chrome وEdge ترسل موجهاً واحداً إلى ما يصل إلى 12 لوحة روبوت دردشة جنباً إلى جنب؛ اللوحات المدمجة سحابية وتُضاف Ollama وLM Studio كلوحات مخصصة',
    ko: '프롬프트 하나를 최대 12개 챗봇 패널에 나란히 보내는 무료 Chrome/Edge 확장. 내장 패널은 클라우드이고 Ollama와 LM Studio는 사용자 지정 패널로 추가',
  },
  reviewSlug: 'panelize-review',
  pqReview: { date: '2026-12-25', version: '2.4.3', versionSourceUrl: 'https://github.com/Manho/Panelize/releases/tag/v2.4.3' },
  // No compare block: the browser-sidebars comparison segment (compare-schema.ts) lists its tools by name and does not include Panelize.
  verdict: 'For people who already use several chatbots and want to compare answers in one window, with the option to add a local model next to them; the built-in panels are cloud sites.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-24',
  lastUpstreamUpdateSource: 'https://github.com/Manho/Panelize/releases/tag/v2.4.3',
}
