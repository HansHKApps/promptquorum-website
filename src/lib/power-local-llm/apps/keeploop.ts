// Local AI App Directory — Keeploop (layer: agent / personal assistant — MCP connector for Mac data, hybrid)
// Added 2026-12-24 from the owner's request (the maker's email to the owner is only a pointer, not a source). NOT hands-on tested; the offered free Pro code was not used and the maker was not contacted.
// Facts read from the maker's own pages on 2026-12-24: keeploop.app home, /pricing, /pro, /security, /privacy-first, /privacy (effective 2026-12-18), /terms (effective 2026-10-13),
// /mcp-tools (69 tools: 48 read, 18 write, 3 sensitive write), /changelog, /download, /faq, /your-ai-apps, /compare, /llms.txt.
// Local vs cloud (maker statements, attributed in the review): Keeploop runs on the Mac and reads Apple Mail's local files, Calendar, Contacts, Messages, Notes and Slack there; results go to the AI app the user connects
// (and from there to that provider). AI apps on the same Mac connect locally with no Keeploop server in the path. Web and phone AI apps (ChatGPT, Claude, Grok, Muse, Poke ...) go through the maker's connection service
// (mcp.keeploop.app, hosted on Cloudflare), which "passes requests to your Mac and results back. It never stores them"; the privacy policy adds that Keeploop "can technically see that content while it passes through".
// -> hybrid. No model of its own (llms.txt: "Keeploop is not an AI model and does not include an AI subscription").
// Price (pricing page, USD): Free (search and read from AI apps on the same Mac); Pro one-time, up to 3 Macs: "Regular price $59", "$9.99 once (as of December 2026)", "Launch Pricing: first 100 at $9.99, then $19.99"; 14-day trial, no card; 30-day refund.
// Licence: app is proprietary (terms); the plugin files at github.com/keeploopapp/claude-plugin are MIT per the terms. Signed with an Apple Developer ID and notarized (security page, download page) - maker claim, not checked here.
// HQ: Keeploop App, operated by Zach Moss Productions, LLC; terms governed by the laws of the State of Illinois (Cook County courts); privacy policy postal address in Springfield, IL, USA -> US.
// Last upstream update: 0.27.30 on 2026-12-18 (changelog; download page shows 0.27.30) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'keeploop',
  name: 'Keeploop',
  categories: ['mcp-servers-skills', 'local-search', 'personal-assistants'],
  interfaces: ['desktop'],
  locality: 'hybrid', // runs on the Mac and reads local data; per the maker, web and phone AI apps reach it through the maker's connection service (in memory, not stored), and results go to the AI provider the user connects
  platforms: ['mac'], // Apple Silicon, macOS 26 or later (download page, llms.txt); not Windows, Linux, Intel Macs or iPhone alone
  worksWith: ['MCP', 'Claude', 'Claude Code', 'ChatGPT', 'Codex', 'VS Code', 'Apple Mail', 'Apple Notes', 'Slack'], // 14 supported AI apps per /your-ai-apps, as of December 2026
  engine: 'external', // no model of its own (llms.txt); the AI app is the user's own. Optional voice-profile features can call a model the user picks
  license: 'Proprietary (closed source)', // terms: "The Keeploop app itself is proprietary"; only the plugin files are MIT
  price: 'freemium', // Free (search and read) · Pro one-time purchase (pricing page, USD, read 2026-12-24)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null }, // only "Apple Silicon, macOS 26 or later" is stated
  stars: null,
  addedDate: '2026-12-24',
  status: 'listed',
  uses: ['agent'],
  url: 'keeploop.app',
  storeLinks: {
    web: 'https://keeploop.app',
  },
  installEffort: 'installer',
  installEvidence: 'keeploop.app/download checked 2026-12-24: "Download the disk image", "Drag Keeploop into Applications", version 0.27.30, "Signed with an Apple Developer ID and notarized by Apple"; AI apps are then connected in Settings > Connect; not on the Mac App Store',
  hqCountry: 'US',
  hqCountrySource: 'https://keeploop.app/terms', // terms: operated by Zach Moss Productions, LLC, governed by Illinois law; privacy policy gives a Springfield, IL postal address
  tagline: {
    en: 'Mac menu-bar app that gives the AI apps you connect Mail, Calendar, Messages, Notes, Contacts and Slack from your Mac, with block, ask or allow rules; free to search and read, Pro is a one-time purchase',
    de: 'Mac-Menüleisten-App, die den verbundenen KI-Apps Mail, Kalender, Nachrichten, Notizen, Kontakte und Slack Ihres Macs zugänglich macht, mit Regeln für Sperren, Nachfragen oder Erlauben; Suchen und Lesen kostenlos, Pro als Einmalkauf',
    fr: 'App de barre des menus Mac qui donne aux applis d’IA connectées l’accès à Mail, Calendrier, Messages, Notes, Contacts et Slack de votre Mac, avec des règles bloquer, demander ou autoriser ; recherche et lecture gratuites, Pro en achat unique',
    ja: 'Macのメニューバーアプリです。接続したAIアプリからMac上のメール・カレンダー・メッセージ・メモ・連絡先・Slackを使え、ブロック・確認・許可のルールで管理します。検索と閲覧は無料、Proは買い切りです',
    zh: 'Mac 菜单栏应用，让你连接的 AI 应用可使用 Mac 上的邮件、日历、信息、备忘录、通讯录和 Slack，并用阻止、询问或允许规则控制；搜索和读取免费，Pro 为一次性购买',
    es: 'App de barra de menús para Mac que da a las apps de IA conectadas acceso a Mail, Calendario, Mensajes, Notas, Contactos y Slack de tu Mac, con reglas de bloquear, preguntar o permitir; buscar y leer es gratis, Pro es una compra única',
    pt: 'App da barra de menus do Mac que dá aos apps de IA conectados acesso a Mail, Calendário, Mensagens, Notas, Contatos e Slack do seu Mac, com regras de bloquear, perguntar ou permitir; pesquisar e ler é grátis, o Pro é compra única',
    ar: 'تطبيق في شريط قوائم Mac يتيح لتطبيقات الذكاء الاصطناعي التي تربطها الوصول إلى Mail والتقويم والرسائل والملاحظات وجهات الاتصال وSlack على جهازك، بقواعد الحظر أو السؤال أو السماح؛ البحث والقراءة مجانيان وPro شراء لمرة واحدة',
    ko: 'Mac 메뉴 막대 앱으로, 연결한 AI 앱이 Mac의 메일·캘린더·메시지·메모·연락처·Slack을 사용하게 하며 차단·확인·허용 규칙으로 관리합니다. 검색과 읽기는 무료, Pro는 한 번 구매하는 방식입니다',
  },
  mcpSupport: true, // the app is an MCP server/connector (llms.txt: "It is an MCP server")
  reviewSlug: 'keeploop-review',
  // Comparison attributes (maker's /mcp-tools, /privacy and /faq, read 2026-12-24): tool use true (draft, send, calendar-proposal and monitor tools); privateDocs true (searches the user's own mail, notes, messages).
  // localLlm, voice, memory, webSearch, citations: not stated for Keeploop itself -> left unset (never false).
  compare: { toolUse: true, privateDocs: true },
  pqReview: {
    date: '2026-12-24',
    version: '0.27.30',
    versionSourceUrl: 'https://keeploop.app/changelog',
  },
  verdict: 'Best for Mac users who want AI apps such as Claude or ChatGPT to find things in their own Mail, Calendar, Messages and Notes under block, ask or allow rules; limited by a closed-source app, an Apple Silicon and macOS 26 requirement, content that goes to whichever AI provider you connect (and, for web and phone apps, through the maker\'s connection service), and behaviour that PromptQuorum has not tested.',
  lastVerifiedDate: '2026-12-24',
  lastUpstreamUpdate: '2026-12-18', // changelog entry "0.27.30, 2026-12-18"; download page lists 0.27.30; read 2026-12-24
  lastUpstreamUpdateSource: 'https://keeploop.app/changelog',
}
