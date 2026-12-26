// Local AI App Directory — WebBrain (layer: browser agent, Chrome / Firefox / Edge side-panel extension; hosted default model, local models optional).
// Added 2026-11-29 from the owner's request (not hands-on tested). No maker outreach — independent PromptQuorum entry; no founder-review badge.
// Sources read 2026-11-29: webbrain.one (home, /privacy dated 2026-07-16, /docs/faq/, /docs/providers/, /docs/ollama/, /docs/safety/, /companion/),
// github.com/webbrain-one/webbrain (README, LICENSE, src/chrome/manifest.json at tag 49.2.0 and main, GitHub API, Releases).
// Store listings (Chrome, Firefox, Edge) could not be read, so no store version, user count or rating is stated. webbrain.one/terms returns the home page.
// Notes:
// - License: GPL-3.0-or-later (README, LICENSE notice, website; GitHub API reports "Other"/NOASSERTION).
// - Price = freemium: extension free; the default provider WebBrain Compass is hosted (free daily allowance per providers page; $5/month per device profile per FAQ).
// - locality = hybrid: Compass (default) sends prompts and page content to api.webbrain.one and an upstream provider; a local server keeps model requests on your device.
// - Help Improve WebBrain is on by default for Compass (privacy policy): eligible Compass text may be retained and used for training.
// - Platforms: Chrome 116+ (and other Chromium browsers), Firefox 140+ (README: meaningfully weaker), Edge on Windows only per the website.
// - Version: 49.2.0 (GitHub release published 2026-11-21). The manifest on main already says 49.3.0 (no release seen).
// - HQ flag: NOT set. The privacy policy names no company, address, governing law or country (contact: GitHub issues and emresokullu.com);
//   no terms page or imprint was found. Maker credited as "Emre Sokullu & contributors".
// - Compare (autonomous-agents segment): localLlm + ollama (README "Pick a model"), webBrowsing (core purpose), memory (README: optional local user memory).
//   codeExecution, sandbox not stated -> unset.
// Last upstream update: 2026-11-29 (GitHub pushed_at 2026-11-29T01:18:37Z; latest extension release 49.2.0 on 2026-11-21) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'webbrain',
  name: 'WebBrain',
  categories: ['computer-browser-agents', 'browser-sidebars', 'autonomous-agents'],
  interfaces: ['plugin'],
  locality: 'hybrid', // default provider is the hosted WebBrain Compass; with a local server, model requests stay on your device
  platforms: ['mac', 'win', 'linux'], // desktop browsers; the website says the Edge add-on works on Windows only
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM', 'Jan', 'LocalAI', 'OpenAI', 'Anthropic', 'Google Gemini', 'OpenRouter', 'Chrome', 'Firefox', 'Edge'],
  engine: 'external', // inference by a local server, a cloud API or the hosted default (the extension also offers an in-browser WebGPU option)
  license: 'GPL-3.0-or-later',
  price: 'freemium', // extension free; optional paid WebBrain Compass subscription for the hosted model
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated for the extension
  stars: 1773, // github.com/webbrain-one/webbrain, GitHub API 2026-11-29
  addedDate: '2026-11-29',
  status: 'listed',
  uses: ['agent'],
  url: 'webbrain.one',
  storeLinks: {
    github: 'https://github.com/webbrain-one/webbrain',
    web: 'https://www.webbrain.one',
  },
  installEffort: 'hosted',
  installEvidence: 'On 2026-11-29 the README and webbrain.one linked Chrome Web Store, Firefox Add-ons and Microsoft Edge Add-ons listings (listing pages could not be read). GitHub release 49.2.0 ships Chrome, Edge and Firefox zip files; loading from source is also documented. A local model needs a separate local server.',
  tagline: {
    en: 'Open-source browser agent for Chrome, Firefox and Edge that can use Ollama, LM Studio or llama.cpp; its default is the maker’s hosted model, so switch providers to keep model requests local.',
    de: 'Quelloffener Browser-Agent für Chrome, Firefox und Edge, der Ollama, LM Studio oder llama.cpp nutzen kann; voreingestellt ist das gehostete Modell des Entwicklers – für lokale Modellanfragen den Anbieter wechseln.',
    fr: 'Agent de navigateur open source pour Chrome, Firefox et Edge, compatible avec Ollama, LM Studio ou llama.cpp ; le modèle hébergé de l’éditeur est activé par défaut, changez de fournisseur pour garder les requêtes en local.',
    ja: 'Chrome・Firefox・Edge向けのオープンソースのブラウザエージェント。Ollama、LM Studio、llama.cppを利用できます。初期設定は開発元のホスト型モデルのため、モデルへのリクエストをローカルに保つには切り替えが必要です。',
    zh: '适用于 Chrome、Firefox 和 Edge 的开源浏览器智能体，可使用 Ollama、LM Studio 或 llama.cpp；默认使用开发者的托管模型，如需让模型请求留在本地，请更换提供商。',
    es: 'Agente de navegador de código abierto para Chrome, Firefox y Edge que puede usar Ollama, LM Studio o llama.cpp; por defecto usa el modelo alojado del desarrollador, así que cambia de proveedor para mantener las peticiones en local.',
    pt: 'Agente de navegador de código aberto para Chrome, Firefox e Edge que pode usar Ollama, LM Studio ou llama.cpp; o padrão é o modelo hospedado do desenvolvedor, então troque de provedor para manter as solicitações locais.',
    ar: 'وكيل متصفح مفتوح المصدر لـ Chrome وFirefox وEdge يمكنه استخدام Ollama أو LM Studio أو llama.cpp؛ الإعداد الافتراضي هو نموذج المطوّر المستضاف، لذا بدّل المزوّد لإبقاء طلبات النموذج على جهازك.',
    ko: 'Ollama, LM Studio, llama.cpp를 사용할 수 있는 Chrome·Firefox·Edge용 오픈소스 브라우저 에이전트입니다. 기본값은 개발자의 호스팅 모델이므로, 모델 요청을 로컬에 두려면 제공자를 바꿔야 합니다.',
  },
  compare: { localLlm: true, ollama: true, webBrowsing: true, memory: true, fullBrowser: false, agentMode: true }, // verified against the README on 2026-11-29; missing key = not stated, never false
  reviewSlug: 'webbrain-review',
  pqReview: {
    date: '2026-11-29',
    version: '49.2.0',
    versionSourceUrl: 'https://github.com/webbrain-one/webbrain/releases/tag/49.2.0',
  },
  lastVerifiedDate: '2026-11-29',
  lastUpstreamUpdate: '2026-11-29', // GitHub pushed_at 2026-11-29T01:18:37Z (API); latest extension release 49.2.0 published 2026-11-21
  lastUpstreamUpdateSource: 'https://github.com/webbrain-one/webbrain (last push 2026-11-29; latest extension release 49.2.0 on 2026-11-21)',
}
