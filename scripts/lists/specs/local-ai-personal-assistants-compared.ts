import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-personal-assistants-compared/de'
import { copy as fr } from './local-ai-personal-assistants-compared/fr'
import { copy as ja } from './local-ai-personal-assistants-compared/ja'
import { copy as zh } from './local-ai-personal-assistants-compared/zh'
import { copy as es } from './local-ai-personal-assistants-compared/es'
import { copy as pt } from './local-ai-personal-assistants-compared/pt'
import { copy as ar } from './local-ai-personal-assistants-compared/ar'
import { copy as ko } from './local-ai-personal-assistants-compared/ko'

// Guide: personal assistants. Question answered: "which kinds of local AI personal assistants exist and how do they differ?" (memory, always-on use, chat channels, connected accounts, phone vs desktop, where data is stored).
// The list page best-local-ai-personal-assistants answers "which one should I pick?"; this guide has no picks and no ranking.
// Overlap: the umbrella guide local-llm-chat-assistants-compared compares chat apps and assistants by attribute (its assistants segment is one of several); local-ai-agents-compared covers agents that work on long tasks and write code.
// This guide is the cross-app overview of the personal-assistants tag only, sorted by product shape (desktop, chat-app, server, phone, agent workspace, voice/home, launcher/connector, single-job).
// Table = every reviewed app with the personal-assistants tag (same set as the list page); no include/exclude: apps with a narrower main job are covered by the last kind.
export const en: GuideCopy = {
  title: 'Local AI Personal Assistants Compared: Kinds, Memory and Platforms',
  seoTitle: 'Local AI Personal Assistants Compared: Kinds and Memory',
  metaDescription: 'Local AI personal assistants compared by kind: desktop, chat-app, server and phone apps. Memory, accounts, platforms, price, licence and where they run.',
  twitterDescription: 'Eight kinds of local AI personal assistants and how they differ: memory, chat apps, accounts, platforms, price and licence, with every app in one table.',
  intro: 'Personal assistants are not one kind of product: some read your mail and calendar on a computer, some answer in chat apps, some run as a server at home, some live on a phone, and some are single-job apps that carry the assistant tag. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the personal assistants tag into eight kinds and shows how they differ in memory, background running, connected accounts, platforms, price and licence. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local AI personal assistants who first need to know which kind of app fits their devices and accounts: a desktop assistant, a chat-app agent, a self-hosted server, a phone app or a voice assistant for the home',
  readTime: '10 min read',
  primaryTerm: 'local ai personal assistants compared',
  targetKeywords: ['local ai personal assistants compared', 'local ai assistant comparison', 'types of ai personal assistants', 'self-hosted ai assistant comparison', 'open source personal ai assistant alternatives', 'ai assistant with memory', 'private ai assistant comparison', 'ai assistant for email and calendar'],
  leadAnswerBlock: '**The {N} personal assistants in the directory fall into eight kinds: desktop assistants for mail and files, chat-app agents, self-hosted servers, phone assistants, agent workspaces, voice and home assistants, launchers and connectors, and single-job apps. They differ in memory, background running, accounts, platform and licence.**',
  quickAnswer: {
    question: 'What kinds of local AI personal assistants exist, and how do they differ?',
    answer: 'This guide sorts the apps into eight kinds by what the product is and where you reach it: a desktop assistant, a chat-app agent, a self-hosted server, a phone app, an agent workspace, a voice or home assistant, a launcher or connector, or a single-job app. Within a kind, apps differ in where memory is kept, whether they run in the background, which accounts they connect to, which platforms they support, where they run (Local or Hybrid), and in price and licence.',
    bullets: [
      'On a computer: desktop assistants for mail and files, agent workspaces, and launchers and connectors.',
      'Reached from chat apps or a server: chat-app agents and self-hosted servers that keep running in the background.',
      'Phone and home: assistants with a phone app, and voice and home assistants.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local AI personal assistants differ first by kind, from desktop assistants and chat-app agents to servers and phone apps, and then by memory, background running, connected accounts, platform, where they run, price and licence.',
    plain: 'A personal assistant keeps memory about you and works on your own mail, files, calendar, chats or home, which a plain chat window does not. “Local” means the work runs on your own computer, phone or server; “Hybrid” means parts can use a cloud service or a remote model, and many assistants need you to connect a model yourself.',
    items: [
      'Eight kinds: desktop assistants for mail and files, chat-app agents, self-hosted servers, phone assistants, agent workspaces, voice and home assistants, launchers and connectors, and single-job apps.',
      'Apps differ in where memory is kept, whether they run in the background, how you reach them (window, chat app, phone or voice) and what they may read or send.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI personal assistants](/power-local-llm/best-local-ai-personal-assistants).',
    ],
  },
  kinds: {
    title: 'Eight Kinds of Local AI Personal Assistants',
    text: 'The kinds follow what each maker says its product is. One app can fit more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Desktop assistants for mail, calendar and files.** They run as an app on your computer, connect to your mail, calendar, chats or notes, and turn what they find into drafts, summaries or a task list. The makers’ pages describe approval steps: [Taskuary](https://taskuary.com) keeps replies as drafts until you press Send, and [Laya](https://laya.aay.sh) says nothing is sent or changed without your approval. Examples: {app:rowboat}, {app:sentient-os}, {app:taskuary}, {app:laya}.',
      '**Agents you message in chat apps.** You talk to them in Telegram, Discord, Slack, WhatsApp or similar chat apps while they run in the background on your own computer or server. Channel lists differ widely: the [NanoClaw](https://nanoclaw.dev) page lists WhatsApp, Telegram, Discord, Slack and Microsoft Teams among others, and the [CowAgent](https://cowagent.ai) page lists WeChat, Feishu and DingTalk next to Telegram. Examples: {app:qwenpaw}, {app:nanoclaw}, {app:zeroclaw}, {app:cowagent}.',
      '**Self-hosted assistant servers.** You install them on a computer or server you control, with Docker or as a single program, and use them from a web page or a chat app. They suit people who want one machine to hold the assistant and its data. {app:nextcloud-assistant} is the odd one out: it is a panel inside a Nextcloud server you already run. Examples: {app:openagent}, {app:open-assistant}, {app:ownpilot}, {app:nextcloud-assistant}.',
      '**Assistants for your phone.** Some run on an Android phone, and some give you an iPhone or Android client for an assistant that runs on your own computer or server. The [Jenny](https://jenny.flagdizero.com) page says its memory and files stay on the phone, while the [Nekoni](https://nekoni.dev) page describes an iOS app that reaches an assistant on your own computer. Examples: {app:jenny}, {app:seekerclaw}, {app:localghost}, {app:nekoni}.',
      '**Agent workspaces and agent teams.** One desktop app runs several named agents, often on engines you already use such as Claude Code or Codex, each with its own memory and tasks, and some add a phone app for approvals or remote access. The [agents comparison](/power-local-llm/local-ai-agents-compared) goes deeper. Examples: {app:bloks}, {app:cindy}, {app:pibot}, {app:turnstone}.',
      '**Voice and home assistants.** You speak to them, and they control a smart home, play media or answer questions, often through speakers or a phone. [Home Assistant](https://www.home-assistant.io/voice_control/) describes Assist running on your own hardware, and [Tater](https://taterassistant.com) describes voice satellites and a phone app that pairs with its server. Examples: {app:home-assistant-assist}, {app:tater}, {app:isair-jarvis}.',
      '**Launchers and account connectors.** Launchers open with a shortcut and put AI chat and commands on top of the apps you use; connectors give the AI apps you already use access to your mail, calendar or notes on your Mac, with rules for what they may read. Examples: {app:raycast}, {app:keeploop}, {app:localmcp}.',
      '**Knowledge notebooks, meeting notepads and other single-job apps.** The assistant tag also carries apps with one main job: searching your own documents, taking meeting notes, or keeping a journal of your workday. They share the memory and local-model ideas of assistants, but their main job is narrower. Examples: {app:khoj}, {app:anarlog}, {app:dayflow}. The [notes comparison](/power-local-llm/local-ai-notes-apps-compared) and the [meeting notes comparison](/power-local-llm/local-ai-meeting-notes-apps-compared) go deeper.',
    ],
  },
  differ: {
    title: 'How Local AI Personal Assistants Differ',
    items: [
      '**Where the work runs and which model it uses.** The Runs column shows Local or Hybrid. Local means the model runs on your own device; Hybrid means parts can use a cloud service or a remote model, and many assistants ship without a model, so you connect a local server such as Ollama, a cloud subscription or an API key. [Sentient OS](https://sentient-os.ai) describes a built-in on-device model with optional ChatGPT or Claude plans, [NanoClaw](https://nanoclaw.dev) names Claude as the default with Ollama as an option, and [Nekoni](https://nekoni.dev) describes inference through Ollama on your own computer.',
      '**Memory and where it is stored.** Assistants keep memory in different forms and places. The [Rowboat README](https://github.com/rowboatlabs/rowboat) describes personal data as plain Markdown in a knowledge graph on your machine, [Jenny](https://jenny.flagdizero.com) keeps memory in a Markdown workspace folder on the phone, [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw) describes SQLite with embeddings, and [Open Assistant](https://open-assistant.org) stores data in SQLite on your own server. Where memory is stored does not decide where your prompts go: [Cindy](https://cindy.app) says local-first does not mean no data ever leaves your device, because requests go to the model service you choose.',
      '**Background running or on demand.** Some assistants run in the background and can act on a schedule or message you first, and others work only while their window is open. [SeekerClaw](https://seekerclaw.xyz) says it runs on your phone in the background with proactive alerts and scheduled tasks, [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw) can run as a system service, and [Nekoni](https://nekoni.dev) describes scheduled skills that run on a cron schedule. The table has no column for this, so check the maker’s page.',
      '**How you reach it.** The Interface column shows a desktop app, mobile app, web UI, command-line interface or library. Chat-app agents add channels such as Telegram, Discord, Slack, WhatsApp or WeChat, and voice assistants add speakers or satellites. A phone is often a companion to an assistant that runs on a computer: [Pi Bot](https://pibot.space) describes approvals from a paired phone, and [Bloks](https://bloks.dev) pairs iPhone and Android apps with its desktop app.',
      '**Connected accounts and permissions.** Assistants reach mail, calendar and other accounts in different ways. [Rowboat](https://github.com/rowboatlabs/rowboat) describes Gmail, Calendar and Drive through Google setup, [Sentient OS](https://sentient-os.ai) reads Apple Mail, Calendar, Notes and Messages on the Mac and needs Full Disk Access for some of them, and [Open Assistant](https://open-assistant.org) lists Gmail, Outlook and Google Calendar. Approval models differ too: [Keeploop](https://keeploop.app) lets you block, ask or allow per source, and [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw) describes a supervised default that asks before medium-risk actions next to a mode that skips those checks.',
      '**Platforms and chips.** Mac, Windows, Linux, iPhone, Android, web and self-hosted all appear in the Platforms column. Some apps support one system only: [Jenny](https://jenny.flagdizero.com) is for Android, and [Sentient OS](https://sentient-os.ai) and [Keeploop](https://keeploop.app) are for Apple silicon Macs. Self-hosted apps need a computer or server that you set up and keep running; the maker’s page states the exact requirements.',
      '**Price, licence and last update.** Each app is labelled Free, Freemium or Paid, and the review says what the free tier includes. Licences range from open source, such as MIT, Apache-2.0 or AGPL-3.0, to source-available and proprietary ones: the [Open Assistant](https://open-assistant.org) page describes BSL 1.1 as free for personal non-commercial use with commercial use by separate agreement, and the [Bloks](https://bloks.dev) page describes a licence that converts to MIT two years after each release. Reviews state the last update date where one is recorded; a date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Personal Assistants in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the personal assistants tag, including notebooks, meeting notepads and other single-job apps. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review and read down a column to compare one fact; PromptQuorum has not run speed or quality comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Proprietary. A label can carry a note such as “source-available” or “models carry their own licences”, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the record lists, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted. One app can list several.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service or a remote model server; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Web UI, Command-line interface, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of local AI personal assistants](/power-local-llm/best-local-ai-personal-assistants).',
      'It makes no claim about answer quality, speed or reliability. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or quality comparisons on these apps. The table has no columns for memory, chat channels or connected accounts, so check the maker’s page for those.',
      'Facts change. Prices, licences, platforms, connections and defaults change with new releases, so check the maker’s page before you install or pay.',
      'Local does not mean private by default. Hybrid apps can send requests to a cloud service, and where memory is stored does not decide where prompts go; read the app’s privacy information before you connect mail or files.',
      'An assistant that reads mail, edits files or runs commands acts with the access you give it, so check which permissions and approval steps an app offers before you connect accounts. Assistants that read messages or record meetings handle other people’s data, and the rules differ by country; this guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page, and the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the app itself; the models an app uses carry their own licences.',
      'PromptQuorum has not run speed or quality comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is a local AI personal assistant, and how does it differ from a chat app or an agent?', a: 'A personal assistant keeps memory about you and works on your own mail, files, calendar, chats or home, while a plain chat app only answers what you type. Autonomous agents are a neighbouring kind for long tasks and code, and many apps sit between the two; see the [chat apps and assistants comparison](/power-local-llm/local-llm-chat-assistants-compared) and the [agents comparison](/power-local-llm/local-ai-agents-compared). “Local” means the app runs on your own computer, phone or server and can use a model you host.' },
      { q: 'What are the main kinds of local AI personal assistants?', a: 'The directory has eight kinds: desktop assistants for mail, calendar and files, agents you message in chat apps, self-hosted assistant servers, assistants for your phone, agent workspaces and teams, voice and home assistants, launchers and account connectors, and single-job apps such as knowledge notebooks and meeting notepads. Many apps fit more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'Do these assistants run on my device or in the cloud?', a: 'The Runs column answers it per app: Local means the model runs on your own device, and Hybrid means parts can use a cloud service or a remote model server. Many assistants ship without a model and need you to connect one, a local server such as Ollama, a cloud subscription or an API key, so the same app can keep requests on your computer or send them to a provider depending on what you connect.' },
      { q: 'Where does an assistant keep its memory?', a: 'It depends on the app, and the maker’s page states it, not this table. Examples are Markdown files in a folder on your computer or phone, as the [Rowboat README](https://github.com/rowboatlabs/rowboat) and the [Jenny](https://jenny.flagdizero.com) page describe, or a database on your own server, as the [Open Assistant](https://open-assistant.org) page describes. Local memory does not mean local prompts, because requests still go to whichever model service you connect.' },
      { q: 'Can an assistant read my email and calendar, and who approves what it does?', a: 'Some can: the [Rowboat README](https://github.com/rowboatlabs/rowboat) describes Gmail and Calendar, [Sentient OS](https://sentient-os.ai) describes Apple Mail and Calendar on a Mac, and [Open Assistant](https://open-assistant.org) lists Gmail, Outlook and Google Calendar. Approval models differ: some keep replies as drafts until you send them, some let you block, ask or allow per source, and some can run in a mode that skips approval. Read what an app asks for before you connect an account.' },
      { q: 'Which assistants answer in chat apps such as Telegram or WhatsApp?', a: 'The chat-app agent kind does: [NanoClaw](https://nanoclaw.dev) lists WhatsApp, Telegram, Discord and Slack, [SeekerClaw](https://seekerclaw.xyz) says you chat with it in Telegram or Discord, and [CowAgent](https://cowagent.ai) lists WeChat, Feishu and DingTalk among its channels. Such agents run in the background on a computer, phone or server, so check the maker’s page for how to set that up.' },
      { q: 'Is there a local AI personal assistant for my phone?', a: 'The table has apps for Android and iPhone, and the Platforms column shows what each app lists. Some run on the phone, such as Jenny and SeekerClaw on Android, and some are clients for an assistant on your own computer or server, such as Nekoni and LocalGhost. For one device, use the list for [Android](/power-local-llm/best-local-ai-personal-assistants-for-android), [iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone), [Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac) or [Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows), each with its own picks.' },
      { q: 'Which local AI personal assistants are free or open source?', a: 'Read down the Price and Licence columns: every app has a Free, Freemium or Paid label and a licence label. Free does not always mean open source, because some free apps are closed source, some are source-available with limits on commercial use, and some open-source apps have paid builds or tiers. The models an app uses can carry their own licences.' },
      { q: 'Which local AI personal assistant should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local AI personal assistants](/power-local-llm/best-local-ai-personal-assistants), or use the list for one device: [Android](/power-local-llm/best-local-ai-personal-assistants-for-android), [iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone), [Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac) or [Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for desktop assistants for mail, calendar and files: [Rowboat](https://github.com/rowboatlabs/rowboat), [Sentient OS](https://sentient-os.ai), [Taskuary](https://taskuary.com), [Laya](https://laya.aay.sh).',
      'Maker pages checked for agents you message in chat apps: [QwenPaw](https://qwenpaw.agentscope.io), [NanoClaw](https://nanoclaw.dev), [ZeroClaw](https://github.com/zeroclaw-labs/zeroclaw), [CowAgent](https://cowagent.ai).',
      'Maker pages checked for self-hosted assistant servers: [OpenAgent](https://openagentai.org), [Open Assistant](https://open-assistant.org), [OwnPilot](https://ownpilot.dev), [Nextcloud Assistant](https://nextcloud.com/assistant).',
      'Maker pages checked for assistants for your phone: [Jenny](https://jenny.flagdizero.com), [SeekerClaw](https://seekerclaw.xyz), [LocalGhost](https://www.localghost.ai), [Nekoni](https://nekoni.dev).',
      'Maker pages checked for agent workspaces and agent teams: [Bloks](https://bloks.dev), [Cindy](https://cindy.app), [Pi Bot](https://pibot.space), [Turnstone](https://turnstone.bot).',
      'Maker pages checked for voice and home assistants: [Home Assistant Assist](https://www.home-assistant.io/voice_control/), [Tater](https://taterassistant.com), [Jarvis](https://github.com/isair/jarvis).',
      'Maker pages checked for launchers and account connectors: [Raycast](https://www.raycast.com/core-features/ai), [Keeploop](https://keeploop.app), [LocalMCP](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp).',
      'Maker pages checked for knowledge notebooks, meeting notepads and other single-job apps: [Khoj](https://github.com/khoj-ai/khoj), [Anarlog](https://anarlog.so), [Dayflow](https://dayflow.so).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Personal Assistants for Android](/power-local-llm/best-local-ai-personal-assistants-for-android): a separate list with its own picks for one device.',
      '[Best Local AI Personal Assistants for iPhone](/power-local-llm/best-local-ai-personal-assistants-for-iphone): a separate list with its own picks for one device.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac): a separate list with its own picks for one device.',
      '[Best Local AI Personal Assistants for Windows](/power-local-llm/best-local-ai-personal-assistants-for-windows): a separate list with its own picks for one device.',
      '[Local Chat Apps & Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared): the umbrella guide that compares chat apps and assistants by attribute; this guide sorts every app with the personal assistants tag into kinds, with memory, accounts and background running as the axes.',
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the same kind of comparison for agents that work on long tasks and write code; several apps carry both tags, and this guide looks at the assistant side.',
      '[Local AI Notes Apps Compared](/power-local-llm/local-ai-notes-apps-compared) and [Local AI Meeting Notes Apps Compared](/power-local-llm/local-ai-meeting-notes-apps-compared): the same kind of comparison for the single-job apps in the last kind.',
      '[Local MCP Servers Compared](/power-local-llm/local-mcp-servers-compared): the same kind of comparison for the MCP servers that connect AI apps to your data, the idea behind the connector kind.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents), [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps) and [Best Local AI Notes Apps](/power-local-llm/best-local-ai-notes-apps): the picks lists for the neighbouring jobs.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Personal assistant', 'AI memory', 'Self-hosted AI'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-personal-assistants-compared',
  theme: 'Easiest Desktop Apps',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-ai-personal-assistants',
  roundup: { cats: ['personal-assistants'], columns: ['interfaces'] },
  guideSlug: 'local-llm-chat-assistants-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
