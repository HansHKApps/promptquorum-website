// Local AI App Directory — RadostLLM (layer: Mac and Windows chat window for Ollama; free Lite and paid Pro editions, one tile for both)
// Added 2026-12-26 (App Store group, round 25). Independent PromptQuorum entry; no maker outreach, no founder badge.
// Facts verified 2026-12-26: radostllm.radostit.com (home, /pro, /support, /privacy updated 2026-10-30; robots.txt allows all), radostit.com/privacy,
// the App Store listings id6739212429 (Lite 1.2.0, free) and id6828805924 (Pro 1.1.0, US $19.99), Apple's lookup API (Lite currentVersionReleaseDate 2026-11-13,
// first release 2025-01-04; Pro 2026-12-03, first release 2026-11-30; macOS 12.0+) and the Microsoft Store pages 9NTMPK4RJGC7 / 9NFMP1HB8WNG (last updated 2026-12-04).
// Local Pro prices (Apple storefronts): DE/ES 22,99 EUR, JP 3,000 yen, BR R$ 129,90, KR 33,000 won; not listed in the French storefront.
// Last upstream update 2026-12-03 (Pro, Apple lookup) -> not stale.
// HQ: radostit.com/privacy names RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatia as controller -> HR.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'radostllm',
  name: 'RadostLLM',
  categories: ['general-chat-clients'],
  interfaces: ['desktop'],
  locality: 'local', // maker: by default messages go to Ollama on localhost:11434; another server address sends them there
  platforms: ['mac', 'win'], // Mac App Store (macOS 12+) and Microsoft Store (Windows 10/11 per the site)
  worksWith: ['Ollama', 'LM Studio', 'llama.cpp', 'vLLM'], // Lite: Ollama; Pro also OpenAI-compatible servers
  engine: 'external', // chat window only; needs a separately running model server
  license: 'Closed source', // no repository or open-source licence found
  price: 'freemium', // Lite free; Pro $19.99 once (US App Store, 2026-12-26), no subscription per the maker
  hardware: null, // site FAQ: at least 8 GB memory, 16 GB better; no chip or storage figure
  stars: null,
  addedDate: '2026-12-26',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'radostllm.radostit.com',
  storeLinks: {
    web: 'https://radostllm.radostit.com',
    appStore: 'https://apps.apple.com/us/app/radostllm-pro/id6828805924',
  },
  installEffort: 'installer',
  installEvidence: 'Checked 2026-12-26: the Mac App Store listings (Lite id6739212429 version 1.2.0 free; Pro id6828805924 version 1.1.0 $19.99, macOS 12+) and the Microsoft Store pages install with no terminal step; a separate Ollama install is needed to chat.',
  hqCountry: 'HR',
  hqCountrySource: 'https://radostit.com/privacy', // names RADOST IT j.d.o.o., Ulica Nikole Tesle 17, 23000 Zadar, Croatia as data controller
  tagline: {
    en: 'Mac and Windows chat window for Ollama in two apps: free Lite with one chat, and a $19.99 Pro with saved chats, attachments, agent mode and MCP',
    de: 'Chatfenster für Ollama auf Mac und Windows in zwei Apps: kostenloses Lite mit einem Chat und Pro für 22,99 € mit gespeicherten Chats, Anhängen, Agentenmodus und MCP',
    es: 'Ventana de chat para Ollama en Mac y Windows en dos apps: Lite gratis con un chat y Pro de 22,99 € con chats guardados, adjuntos, modo agente y MCP',
    fr: 'Fenêtre de chat pour Ollama sur Mac et Windows en deux applis : Lite gratuite avec un chat et Pro à 19,99 $ avec chats enregistrés, pièces jointes, mode agent et MCP',
    ja: 'MacとWindowsでOllamaを使うチャット画面。会話1つの無料Liteと、保存チャット・添付・エージェント・MCPを備えた¥3,000のProの2本立て',
    pt: 'Janela de chat para o Ollama no Mac e no Windows em dois apps: Lite grátis com um chat e Pro por R$ 129,90 com chats salvos, anexos, modo agente e MCP',
    ar: 'نافذة دردشة لـ Ollama على Mac وWindows في تطبيقين: Lite مجاني بمحادثة واحدة وPro بـ 19.99 دولارًا بمحادثات محفوظة ومرفقات ووضع وكيل وMCP',
    zh: 'Mac 和 Windows 上用于 Ollama 的聊天窗口,分两个应用:只保存一个对话的免费 Lite,以及带保存对话、附件、智能体模式和 MCP 的 19.99 美元 Pro',
    ko: 'Mac·Windows에서 Ollama를 쓰는 채팅 창. 대화 하나의 무료 Lite와 저장 채팅·첨부·에이전트·MCP를 갖춘 ₩33,000 Pro 두 앱',
  },
  reviewSlug: 'radostllm-review',
  pqReview: {
    date: '2026-12-26',
    version: '1.1.0',
    versionSourceUrl: 'https://apps.apple.com/us/app/radostllm-pro/id6828805924',
  },
  // Comparison attributes (desktop-chat segment) from the site and listings read 2026-12-26 (maker statements, mostly Pro); a missing key = not stated, never false.
  compare: { builtInEngine: false, ollama: true, customEndpoint: true, mcp: true, fileChat: true },
  verdict: 'Best for Mac and Windows users who already run Ollama and want a simple chat window, with a one-time-price Pro for saved chats, attachments and agent mode; limited by a Lite that keeps one chat, no built-in model engine, no published source code or benchmarks, and privacy and approval claims PromptQuorum could not test.',
  lastVerifiedDate: '2026-12-26',
  lastUpstreamUpdate: '2026-12-03', // Apple lookup API currentVersionReleaseDate for Pro 1.1.0 (Lite 1.2.0: 2026-11-13), read 2026-12-26; 23 days old, stale warning off
  lastUpstreamUpdateSource: 'https://itunes.apple.com/lookup?id=6828805924',
}
