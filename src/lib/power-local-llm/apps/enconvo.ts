// Local AI App Directory — Enconvo (layer: desktop AI assistant and agent for Mac, Windows and Linux; models on the computer via Ollama, LM Studio or MLX plus cloud models and own API keys, so hybrid).
// Added 2026-12-24 from the owner's list (the list entry is only a pointer, not a source). NOT hands-on tested. Review: enconvo-review. No maker outreach; no founder-review badge.
// Sources read 2026-12-24: enconvo.com (home incl. pricing section and FAQ, /download, /android, /changelog, /changelog/v-2-5-23, /privacy, /terms, sitemap); no installer downloaded, no account created.
// Local/cloud (maker statements, attributed in the review): FAQ "Enconvo works offline when you choose local models and on-device speech recognition. You can run local LLMs through Ollama or LM Studio, or MLX on Apple Silicon Macs, keeping
// inference on your computer. Features that rely on online services, such as cloud models, web search, or remote MCP servers, still require an internet connection."; privacy policy: conversation history, chat sessions, plugin settings,
// knowledge base and API keys "are stored locally on your device"; own-key requests go directly to the provider; Enconvo Cloud models: prompts and responses not stored, operational logs deleted after at most 7 days.
// Mobile: iPhone (TestFlight beta) and Android (Google Play, APK 1.4.2) are companion apps that pair with the computer; they are NOT listed in platforms (no on-device models claimed) -> no iPhone/Android roundup entry (step 4b N/A).
// Prices (home pricing section, USD, read 2026-12-24): Free $0; Standard $59 one-time; Premium $119; Teams $159 (5 seats, +$25 a seat); Cloud Starter $4/month billed $48/year, Plus $8/month ($96/year), Pro $40/month ($480/year), Max $100/month.
// Licence: "The core Enconvo desktop app is closed source, while all Enconvo extensions are open source on GitHub at github.com/enconvo" (FAQ); no repository for the app needed (Group A, no star rule).
// HQ: maker is THE GREAT LIONHEART PTE. LTD. (privacy policy, terms, footer); none of privacy, terms, footer, download or android pages names an address or country, no governing-law clause -> hqCountry left UNSET (owner to decide).
// Last upstream update: 2026-12-18 (Enconvo 2.5.23 release notes); 2.5.22 on 2026-12-14 -> NOT stale (3-month rule). Download page labels the Windows and Linux builds "Newest Beta".

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'enconvo',
  name: 'Enconvo',
  categories: ['hotkey-menubar-assistants', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // models on the computer via Ollama, LM Studio or MLX per the maker's FAQ; Enconvo Cloud models, web search, remote MCP servers and Sync use online services
  platforms: ['mac', 'win', 'linux'], // macOS 14+, 64-bit Windows 10/11, 64-bit Linux (download page); phone apps are companions, not listed
  worksWith: ['Ollama', 'LM Studio', 'MLX', 'MCP', 'OpenRouter'],
  engine: 'external', // models run through Ollama, LM Studio or MLX per the FAQ; the maker documents no model engine of its own for chat models
  license: 'Proprietary (closed source)', // FAQ: core desktop app closed source; extensions open source on GitHub
  price: 'freemium', // Free $0 forever with own keys or local models; licences from $59 one-time; Cloud plans from $4/month billed yearly (home pricing section, 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no minimum stated for models on the computer
  stars: null, // closed-source core app, no repository for the app
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['chat', 'agent', 'audio'],
  mcpSupport: true, // FAQ: MCP servers over HTTP, SSE or stdio
  url: 'enconvo.com',
  storeLinks: {
    web: 'https://www.enconvo.com',
  },
  installEffort: 'installer',
  installOn: ['mac', 'win', 'linux'],
  installEvidence: 'enconvo.com/download checked 2026-12-24: Mac .dmg (Apple Silicon and Intel, macOS 14 or later), Windows .exe installer (64-bit Windows 10 2004+ / 11, labelled Newest Beta), Linux .deb, .rpm and portable .tar.gz (labelled Newest Beta); FAQ: drag into Applications / run the installer, sign in with a free account. Local models additionally need Ollama, LM Studio or MLX (FAQ).',
  tagline: {
    en: 'Desktop AI assistant for Mac, Windows and Linux; per the maker it can use Ollama, LM Studio or MLX models on your computer next to cloud models; Free plan, licences from $59',
    de: 'Desktop-KI-Assistent für Mac, Windows und Linux; laut Hersteller nutzt er Ollama-, LM-Studio- oder MLX-Modelle auf Ihrem Rechner neben Cloud-Modellen; Free-Tarif, Lizenzen ab 59 $',
    fr: 'Assistant IA de bureau pour Mac, Windows et Linux ; selon l’éditeur, il utilise des modèles Ollama, LM Studio ou MLX sur votre ordinateur à côté de modèles cloud ; offre Free, licences dès 59 $',
    ja: 'Mac、Windows、Linux向けのデスクトップAIアシスタント。提供元によると、クラウドモデルに加えてOllama・LM Studio・MLXのモデルをPC上で利用可能。Freeプランあり、ライセンスは59ドルから',
    zh: '适用于 Mac、Windows 和 Linux 的桌面 AI 助手；据开发者介绍，除云端模型外还可在你的电脑上使用 Ollama、LM Studio 或 MLX 模型；有 Free 方案，许可 $59 起',
    es: 'Asistente de IA de escritorio para Mac, Windows y Linux; según el fabricante, usa modelos de Ollama, LM Studio o MLX en tu equipo junto a modelos en la nube; plan Free, licencias desde 59 $',
    pt: 'Assistente de IA para desktop em Mac, Windows e Linux; segundo o fabricante, usa modelos do Ollama, LM Studio ou MLX no seu computador ao lado de modelos na nuvem; plano Free, licenças a partir de US$ 59',
    ar: 'مساعد ذكاء اصطناعي لسطح المكتب على Mac وWindows وLinux؛ بحسب الشركة يستخدم نماذج Ollama أو LM Studio أو MLX على جهازك إلى جانب النماذج السحابية؛ خطة Free وتراخيص من 59 دولارًا',
    ko: 'Mac, Windows, Linux용 데스크톱 AI 어시스턴트. 개발사에 따르면 클라우드 모델과 함께 Ollama·LM Studio·MLX 모델을 내 컴퓨터에서 사용 가능. Free 요금제, 라이선스 59달러부터',
  },
  // Comparison attributes (personal-assistants segment): read on the maker's pages 2026-12-24; a missing key = not stated, never false.
  // localLlm: FAQ (Ollama, LM Studio, MLX); voice: pricing/features (dictation, voice commands, read aloud, Live Talk); toolUse: agents, Computer Use, Browser Use, MCP, plugins. memory: not stated as persistent memory -> omitted.
  compare: { localLlm: true, voice: true, toolUse: true },
  reviewSlug: 'enconvo-review',
  pqReview: {
    date: '2026-12-24',
    version: '2.5.23',
    versionSourceUrl: 'https://www.enconvo.com/changelog',
  },
  verdict: 'Best for Mac, Windows and Linux users who want one desktop assistant across their apps with the option, per the maker, to use Ollama, LM Studio or MLX models on their own computer; limited by a closed-source core app, beta-labelled Windows and Linux builds, cloud models, web search and Sync needing the internet, and model setup and hardware needs that the pages read do not document, none of which PromptQuorum tested.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-18', // Enconvo 2.5.23 release notes (December 18, 2026), read 2026-12-24
  lastUpstreamUpdateSource: 'https://www.enconvo.com/changelog',
}
