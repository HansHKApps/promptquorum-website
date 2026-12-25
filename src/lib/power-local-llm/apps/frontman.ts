// Local AI App Directory — Frontman by Boilerplate Ventures UG (layer: browser-based coding agent / WordPress editor)
// Added 2026-12-25 at the operator's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts verified 2026-12-25 against: frontman.sh (home, pricing, terms of 2026-10-07, privacy policy, impressum, docs, /vs/v0/),
// github.com/frontman-ai/frontman (README, CHANGELOG, LICENSE files, FrontmanServer.PublicURL and its callers, release v6.0.0 of
// 2026-12-09) and the wordpress.org plugin listing (6.0.0). Not installed or run by PromptQuorum.
// Local-model caveat: the custom-provider check rejects localhost, .local/.internal and private addresses, although the maker's
// comparison pages mention local models; localLlm/ollama are therefore not set.
// Last upstream update: 2026-12-09 = release v6.0.0 (later commits are dependency, CI and docs changes) -> NOT stale.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'frontman',
  name: 'Frontman',
  categories: ['code-assistants-ide-plugins'],
  interfaces: ['plugin', 'web'],
  locality: 'hybrid', // file tools run next to the app; the agent loop runs on a hosted (or self-hosted) server with a connected model provider
  platforms: ['web', 'selfhosted'],
  worksWith: ['Next.js', 'Astro', 'Vite', 'WordPress', 'OpenAI', 'Anthropic', 'OpenRouter', 'MCP'],
  engine: 'external',
  license: 'Apache 2.0 / AGPL-3.0 / GPL-2.0', // split by component; server adds AI Supplementary Terms
  price: 'freemium', // five free uses, then Pro EUR 15/seat/month (business customers only)
  hardware: null,
  stars: 750,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['code', 'agent'],
  url: 'frontman.sh',
  storeLinks: {
    web: 'https://frontman.sh',
    github: 'https://github.com/frontman-ai/frontman',
  },
  installEffort: 'one-command',
  installEvidence: 'README and docs: npx @frontman-ai/nextjs install / npx astro add @frontman-ai/astro / npx @frontman-ai/vite install; WordPress plugin from wordpress.org; checked 2026-12-25 (not run)',
  mcpSupport: true,
  tagline: {
    en: 'Browser-based AI agent that edits web apps and WordPress sites; its server code refuses localhost model addresses for local AI',
    de: 'KI-Agent im Browser, der Web-Apps und WordPress-Seiten bearbeitet; sein Servercode lehnt localhost-Adressen für lokale KI ab',
    fr: 'Agent IA dans le navigateur qui modifie applications web et sites WordPress ; son code serveur refuse les adresses localhost pour l’IA locale',
    ja: 'WebアプリとWordPressサイトをブラウザーから編集するAIエージェント。ローカルAI向けのlocalhostアドレスはサーバー側で拒否される',
    zh: '在浏览器中编辑网页应用和 WordPress 网站的 AI 智能体；其服务器代码拒绝用于本地 AI 的 localhost 地址',
    es: 'Agente de IA en el navegador que edita apps web y sitios WordPress; su servidor rechaza direcciones localhost para IA local',
    pt: 'Agente de IA no navegador que edita apps web e sites WordPress; o código do servidor recusa endereços localhost para IA local',
    ar: 'وكيل ذكاء اصطناعي في المتصفح يعدّل تطبيقات الويب ومواقع WordPress، وشيفرة خادمه ترفض عناوين localhost للذكاء الاصطناعي المحلي',
    ko: '브라우저에서 웹 앱과 WordPress 사이트를 수정하는 AI 에이전트. 로컬 AI용 localhost 주소는 서버 코드에서 거부됩니다',
  },
  reviewSlug: 'frontman-review',
  pqReview: { date: '2026-12-25', version: '6.0.0', versionSourceUrl: 'https://github.com/frontman-ai/frontman/releases' },
  compare: { agentMode: true, mcp: true },
  verdict: 'Best for businesses that want to point at an element in the browser and get a reviewable change to a Next.js, Astro, Vite or WordPress project with a cloud model; limited by server code that rejects localhost model addresses, paid hosted plans for business customers only, and no editing quality PromptQuorum could check.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-09',
  lastUpstreamUpdateSource: 'https://github.com/frontman-ai/frontman/releases',
  hqCountry: 'DE',
  hqCountrySource: 'https://frontman.sh/impressum/',
}
