// Local AI App Directory — BrainSoup (layer: Windows desktop app for building AI agents and multi-agent chat rooms; cloud models billed through the maker's credits, plus local models via Ollama or OpenAI-compatible servers, so hybrid).
// Added 2026-12-24 from the owner's list (Group A, closed-source commercial). Review: brainsoup-review. No maker outreach; no founder-review badge. NOT hands-on tested.
// Sources read 2026-12-24: nurgo-software.com/products/brainsoup (features, "and even local LLMs", "supporting local LLMs through tools like Ollama", "a local database", "from $5 per month", Download link BrainSoup.msi, future platforms),
// help.nurgo-software.com articles 229 (Can BrainSoup use local LLMs?: Ollama auto-detect, OpenAI-compatible APIs such as LM Studio or Jan, "Agents based on local LLMs do not consume BrainSoup credits"), 219 (Ollama), 240 (LM Studio),
// 170 (cost: subscription from $5 per month with monthly credits), 160 (credits), 171, 175 (Windows 10 and higher), 177 (data in a local database, %AppData%\BrainSoup), 180 (data not used to train), 179 (billing info only), 194 (25 percent anonymization overhead), 181, 193, 208,
// nurgo-software.com/company/news (+ RSS): v1.31.0 on 2025-08-01 is the newest BrainSoup entry, privacy policy and terms (company/privacy, company/terms).
// Price: the maker shows only "a low, no-commitment subscription starting at $5 per month"; the pricing URL guessed (nurgo-software.com/pricing) is 404; no plan names, trial or currency named. Credits are consumed by cloud models only (help 160/229).
// Not open source: no public repository found; commercial software (EULA page linked from the product page, not quoted here).
// HQ: UNSET. Privacy policy names no address or country; terms refer to "the statutes and laws of our state" without naming it; copyright line "Nurgo Software" only.
// Last upstream update: 2025-08-01 (BrainSoup v1.31.0, maker news feed) -> more than 180 days before 2026-12-24 -> DEAD warning (tile grey, banner) and warning in the review. The maker's help centre carries articles marked updated in 2026, but no later BrainSoup release is announced.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'brainsoup',
  name: 'BrainSoup',
  categories: ['multi-agent-orchestration', 'general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'hybrid', // per the maker: cloud models via BrainSoup credits, local LLMs via Ollama or OpenAI-compatible servers (LM Studio, Jan); local agents use no credits; data kept in a local database
  platforms: ['win'],
  worksWith: ['Ollama', 'LM Studio', 'Jan', 'ChatGPT', 'Mistral AI'],
  engine: 'external', // runs no model of its own; connects to Ollama, OpenAI-compatible servers and cloud providers
  license: 'Proprietary (closed source)', // no public repository found; commercial subscription
  price: 'paid', // subscription from $5 per month with monthly credits (maker, 2026-12-24); no free tier stated
  hardware: null, // no requirement stated by the maker beyond Windows 10 and higher; model needs depend on the local model chosen
  stars: null, // no public repository
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['agent', 'chat'],
  url: 'nurgo-software.com/products/brainsoup',
  storeLinks: {
    web: 'https://www.nurgo-software.com/products/brainsoup',
  },
  installEffort: 'installer',
  installOn: ['win'],
  installEvidence: 'nurgo-software.com/products/brainsoup checked 2026-12-24: a Download link to BrainSoup.msi (installer package, not downloaded or run by PromptQuorum); help article 175: Windows 10 and higher; no terminal step shown',
  tagline: {
    en: 'Windows desktop app for building AI agents and multi-agent chat rooms; according to the maker it works with cloud models and with local models through Ollama or OpenAI-compatible servers; subscription from $5 a month',
    de: 'Windows-Desktop-App zum Erstellen von KI-Agenten und Multi-Agenten-Chaträumen; laut Hersteller nutzbar mit Cloud-Modellen und mit lokalen Modellen über Ollama oder OpenAI-kompatible Server; Abo ab 5 $ im Monat',
    fr: 'Appli de bureau Windows pour créer des agents IA et des salons de discussion multi-agents ; selon l’éditeur, elle fonctionne avec des modèles cloud et des modèles locaux via Ollama ou des serveurs compatibles OpenAI ; abonnement dès 5 $ par mois',
    ja: 'AIエージェントとマルチエージェントのチャットルームを作成するWindowsデスクトップアプリ。開発元によると、クラウドモデルに加え、Ollamaまたは OpenAI互換サーバー経由のローカルモデルにも対応。サブスクリプションは月5ドルから',
    zh: '用于创建 AI 智能体和多智能体聊天室的 Windows 桌面应用；据开发者称，既可使用云端模型，也可通过 Ollama 或兼容 OpenAI 的服务器使用本地模型；订阅每月 $5 起',
    es: 'App de escritorio para Windows para crear agentes de IA y salas de chat multiagente; según el desarrollador, funciona con modelos en la nube y con modelos locales mediante Ollama o servidores compatibles con OpenAI; suscripción desde 5 $ al mes',
    pt: 'App de desktop para Windows para criar agentes de IA e salas de chat multiagente; segundo o desenvolvedor, funciona com modelos na nuvem e com modelos locais via Ollama ou servidores compatíveis com OpenAI; assinatura a partir de US$ 5 por mês',
    ar: 'تطبيق سطح مكتب لنظام Windows لإنشاء وكلاء ذكاء اصطناعي وغرف دردشة متعددة الوكلاء؛ بحسب المطوّر يعمل مع النماذج السحابية ومع النماذج المحلية عبر Ollama أو خوادم متوافقة مع OpenAI؛ اشتراك يبدأ من 5 دولارات شهريًا',
    ko: 'AI 에이전트와 멀티 에이전트 채팅방을 만드는 Windows 데스크톱 앱. 개발사에 따르면 클라우드 모델과 함께 Ollama 또는 OpenAI 호환 서버를 통한 로컬 모델도 사용할 수 있음. 구독 월 5달러부터',
  },
  compare: { builtInEngine: false, ollama: true, customEndpoint: true, fileChat: true, desktopApp: true },
  reviewSlug: 'brainsoup-review',
  pqReview: {
    date: '2026-12-24',
    version: '1.31.0',
    versionSourceUrl: 'https://www.nurgo-software.com/company/news',
  },
  verdict: 'Best for Windows users who want several role-based agents in one chat window and are fine with a monthly subscription; the maker documents Ollama and OpenAI-compatible local servers, but the newest release is from August 2025, there is no macOS, Linux or mobile version yet, the pricing detail is thin, and PromptQuorum has not tested any of it.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2025-08-01', // BrainSoup v1.31.0, nurgo-software.com/company/news, read 2026-12-24
  lastUpstreamUpdateSource: 'https://www.nurgo-software.com/company/news',
}
