// Local AI App Directory — GPTLocalhost (layer: Microsoft Word add-in that connects to the user's own model server)
// Added 2026-12-25. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against gptlocalhost.com (home, /about, /faq, /pricing, /changelog, /refund-policy, the maker's OpenRouter guide),
// the Mac App Store listing (id6736435748: version 1.0.33, 2025-10-24, seller PatentLM LLC, privacy label "Data Not Collected")
// and the GitHub release repo GPTLocalhost/gptlocalhost-app (README only, no source, no licence file; v1.1.10 assets).
// Latest release 1.1.10, changelog date 2026-12-13 (GitHub asset release 2026-12-14). Stale warning: off.
// Privacy policy and terms load through a JavaScript embed and were not readable in a text-only check; no country seen on the other pages -> no HQ flag.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'gptlocalhost',
  name: 'GPTLocalhost',
  categories: ['writing-email'],
  interfaces: ['desktop', 'plugin'],
  locality: 'hybrid', // local model server by default per the maker; cloud providers with the user's own key are an option
  platforms: ['mac', 'win'],
  worksWith: ['Microsoft Word', 'Ollama', 'LM Studio', 'llama.cpp', 'LocalAI', 'KoboldCpp', 'LiteLLM', 'Xinference'],
  engine: 'external', // "GPTLocalhost does not provide any LLM Servers" (pricing page)
  license: 'Closed source',
  price: 'freemium', // free tier; monthly or lifetime licence; maker's guide: one-time $30 lifetime with one year of support (read 2026-12-25)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: null, // the public GitHub repo only hosts release files
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'gptlocalhost.com',
  storeLinks: {
    web: 'https://gptlocalhost.com',
    appStore: 'https://apps.apple.com/us/app/gptlocalhost-word-add-in/id6736435748?mt=12',
  },
  installEffort: 'installer',
  installEvidence: 'gptlocalhost.com/pricing links GPTLocalhost-1.1.10-arm64.dmg and GPTLocalhost-Setup-1.1.10.exe (GitHub release assets); Mac App Store listing (older 1.0.33); add-in is then added in Word and a local certificate trusted; checked 2026-12-25',
  tagline: {
    en: 'Microsoft Word add-in that connects to your own local model server, such as Ollama or LM Studio, with optional cloud models; free tier',
    de: 'Add-in für Microsoft Word, das sich mit Ihrem lokalen Modellserver wie Ollama oder LM Studio verbindet; Cloud-Modelle optional; Gratisstufe',
    fr: 'Complément Microsoft Word relié à votre propre serveur de modèles local, comme Ollama ou LM Studio ; modèles cloud en option ; offre gratuite',
    ja: 'OllamaやLM Studioなど自分のローカルモデルサーバーに接続するMicrosoft Wordアドイン。クラウドモデルは任意、無料版あり',
    zh: '连接 Ollama、LM Studio 等本地模型服务器的 Microsoft Word 加载项，云端模型为可选项，提供免费版',
    es: 'Complemento de Microsoft Word que se conecta a tu propio servidor de modelos local, como Ollama o LM Studio; la nube es opcional; plan gratis',
    pt: 'Suplemento do Microsoft Word que se conecta ao seu servidor de modelos local, como Ollama ou LM Studio; nuvem opcional; plano grátis',
    ar: 'وظيفة إضافية لبرنامج Microsoft Word تتصل بخادم النماذج المحلي لديك مثل Ollama أو LM Studio، مع نماذج سحابية اختيارية وخطة مجانية',
    ko: 'Ollama, LM Studio 같은 로컬 모델 서버에 연결하는 Microsoft Word 추가 기능. 클라우드 모델은 선택 사항이며 무료 등급 제공',
  },
  reviewSlug: 'gptlocalhost-review',
  // Comparison attributes from the home, FAQ and changelog pages, 2026-12-25; a missing key = not stated there, never false.
  compare: { documentEditor: true, summarize: true, ollama: true, customEndpoint: true },
  pqReview: {
    date: '2026-12-25',
    version: '1.1.10',
    versionSourceUrl: 'https://gptlocalhost.com/changelog/',
  },
  verdict: 'Best for people who write in Microsoft Word and already run a local model server, and want drafting, rewriting, summarizing and translation inside the document; limited by closed source, a local certificate the installer adds, paid advanced features, and a lifetime licence whose updates and support the pricing page limits to one year.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-13', // changelog 1.1.10, read 2026-12-25
  lastUpstreamUpdateSource: 'https://gptlocalhost.com/changelog/',
}
