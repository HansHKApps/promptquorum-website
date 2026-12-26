import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-agents-compared/de'
import { copy as fr } from './local-ai-agents-compared/fr'
import { copy as ja } from './local-ai-agents-compared/ja'
import { copy as zh } from './local-ai-agents-compared/zh'
import { copy as es } from './local-ai-agents-compared/es'
import { copy as pt } from './local-ai-agents-compared/pt'
import { copy as ar } from './local-ai-agents-compared/ar'
import { copy as ko } from './local-ai-agents-compared/ko'

// Guide: local AI agents. Question answered: "what kinds of local AI agents exist and how do they differ?"
// The list page best-local-ai-agents answers "which one should I pick?"; this guide has no picks and no ranking.
// The directory tag autonomous-agents is broad: personal agents, coding agents, browser and phone agents, security and operations agents,
// a trading research agent and agent frameworks all carry it, so the kinds section is the map and the neighbouring guides
// (personal assistants, terminal coding agents, computer-use agents, multi-agent orchestration) are linked as the deeper per-kind comparisons.
export const en: GuideCopy = {
  title: 'Local AI Agents Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local AI Agents Compared: Kinds, Platforms, Licences',
  metaDescription: 'Local AI agents compared by kind: desktop, terminal, self-hosted, team, browser and specialist agents. Platforms, price, licence and where they run.',
  twitterDescription: 'Seven kinds of local AI agents and how they differ: where they run, how you use them, platforms, price, licence and how much they can do before they ask, in one table.',
  intro: 'Local AI agents are not one kind of product: some are desktop apps that work on your files, some run in a terminal, some are servers you host yourself, some manage teams of agents, and some do one job such as security testing or research. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the autonomous-agents tag into seven kinds and shows how they differ in where they run, how you use them, which platforms they support, what they cost and how much they may do on their own. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local AI agents who first need to know which kind of agent fits their job: a desktop helper on their own files, a coding agent in a terminal, a self-hosted server, a team of agents, a browser or phone agent, or a specialist tool',
  readTime: '9 min read',
  primaryTerm: 'local AI agents compared',
  targetKeywords: ['local ai agents compared', 'local ai agents comparison', 'types of local ai agents', 'open source local ai agents', 'self-hosted ai agents comparison', 'local ai agent alternatives', 'autonomous ai agents local', 'free local ai agents'],
  leadAnswerBlock: '**The {N} local AI agent apps in the directory fall into seven kinds: desktop agents, terminal and coding agents, self-hosted agent servers, teams of agents, browser and phone agents, specialist agents and developer libraries. They differ in where they run, interface, platforms, licence and approvals.**',
  quickAnswer: {
    question: 'What kinds of local AI agents exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds, and the job decides the kind: a helper on your own files, a coding agent in a terminal, a server you host, a team of agents, a browser or phone agent, or a specialist tool for one field. Within a kind, apps differ in where they run (Local or Hybrid), how you use them, platforms, price and licence, and how much they may do before they ask you.',
    bullets: [
      'Your own files and apps: desktop agents. Code and commands in a terminal: terminal and coding agents.',
      'Always on, reached from a browser or chat apps: self-hosted servers and personal agents. Several agents at once: teams of agents and control planes.',
      'Web pages and phone apps: browser, phone and screen agents. One field such as research, security or operations: specialist agents. Your own code: libraries and frameworks.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local AI agents take a goal and use tools such as files, a shell or a browser to carry it out, and the useful comparison is first by kind and then by where they run, interface, platform, price, licence and approval behaviour.',
    plain: 'A local AI agent is software that takes a goal, works out the steps and uses tools such as files, a terminal or a browser until the job is done, which a chat window does not. “Local” means the app runs on your own computer or server; “Hybrid” means parts can use a cloud service or a hosted model. Agents can run commands and change files, so how much they may do before they ask you matters.',
    items: [
      'Seven kinds: desktop agents, terminal and coding agents, self-hosted servers and personal agents, teams of agents and control planes, browser and phone agents, specialist agents, and libraries and frameworks.',
      'The directory’s autonomous-agents tag is broad: personal assistants, coding agents, browser agents, security agents and agent frameworks all carry it, and some of those jobs have their own guides.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI agents](/power-local-llm/best-local-ai-agents).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Local AI Agents',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Desktop agent apps.** You install a window app that works on your files and documents and sometimes on your browser or terminal, and several describe a step where you approve a plan or a risky action. They suit everyday file and office tasks on one computer. Examples: {app:abu}, {app:kruvo}, {app:eigent}, {app:local-by-base-compute}.',
      '**Terminal and coding agents.** You start them from a command line, and some also come as a desktop app. They read and write code, run commands and edit files in the folder where you launch them, with a local model served by a runtime such as Ollama or llama.cpp or with a hosted one. Examples: {app:gptme}, {app:codewhale}, {app:thclaws}. The [terminal coding agents comparison](/power-local-llm/local-ai-terminal-coding-agents-compared) goes deeper.',
      '**Self-hosted agent servers and personal agents.** You run them on a computer or server you control, often in Docker or as one program, and use them from a browser, a terminal or chat apps such as Telegram, Discord or Slack. They stay available between your sessions, and some keep memory and run scheduled tasks. Examples: {app:agent-zero}, {app:capka}, {app:agenvoy}, {app:nanoclaw}. The [personal assistants comparison](/power-local-llm/local-ai-personal-assistants-compared) goes deeper.',
      '**Teams of agents and control planes.** Instead of one agent they run or manage several: a manager that hands work to specialist agents, a board where you assign tasks to coding agents, or an org chart with goals and budgets for agents you already run. Examples: {app:paperclip}, {app:multica}, {app:helix}, {app:orkas}. The [multi-agent orchestration comparison](/power-local-llm/local-ai-multi-agent-orchestration-compared) goes deeper.',
      '**Browser, phone and screen agents.** They act on the interface you see instead of on files: a side panel in your browser, an automation service for web workflows, a tool that taps and types on a phone for an agent, or an assistant that looks at your screen and clicks. Examples: {app:nanobrowser}, {app:skyvern}, {app:phone-harness}, {app:localdive}. The [computer-use agents comparison](/power-local-llm/local-ai-computer-use-agents-compared) goes deeper.',
      '**Specialist agents for one field.** They are built for one job instead of general tasks: cited research reports, security testing of applications, investigating production incidents, or company and market research in a terminal. Use security tools only on systems you own or are allowed to test. Examples: {app:gpt-researcher}, {app:strix}, {app:holmesgpt}, {app:tradingagents}.',
      '**Libraries and frameworks.** You use them from code to build your own agent, a team of agents or a browser agent, and some also ship a command-line tool. They have no window of their own, so they suit developers more than people who want a finished app. Examples: {app:browser-use}, {app:metagpt}, {app:babyagi}.',
    ],
  },
  differ: {
    title: 'How Local AI Agents Differ',
    items: [
      '**Where the work runs.** The Runs column shows Local or Hybrid, and most agents here are Hybrid. Local means the model runs on your own device; Hybrid means parts can use a cloud service or a hosted model, and some agents use a hosted model until you connect a local one, so check the review before you give an agent sensitive files.',
      '**How you use it.** The Interface column shows desktop app, command-line interface, web UI, mobile app, plugin or extension, or library and SDK. Desktop agents have a window, terminal agents start from a command, servers add a web page or chat apps, and libraries have no window at all.',
      '**Platforms.** Mac, Windows, Linux, iPhone, Android, web and self-hosted all appear in the table. Some agents support only one system, such as a Mac-only or a Windows-only app, and servers often need Docker; the maker’s page states the exact requirements.',
      '**How much it may do on its own.** Makers handle approvals and isolation differently, and it matters most for an agent that can run commands and change files. [Kruvo’s site](https://kruvo.ai) says you approve plans and sensitive actions, the [little-coder README](https://github.com/itayinbarr/little-coder) lists permission modes and says its command whitelist is not a sandbox, [Agenvoy’s site](https://agenvoy.com) describes an operating-system sandbox for commands, and the [DeerFlow README](https://github.com/bytedance/deer-flow) says runtime tool approval is off by default. Start in one test folder and read each app’s approval and sandbox settings first.',
      '**Price and licence.** Each app is labelled Free, Freemium or Paid and has a licence label. Open-source licences such as MIT, Apache-2.0 or AGPL-3.0 let you read the code, some labels are source-available or noncommercial only, closed-source apps do not show the code, and the models an agent calls can carry their own licences or fees.',
      '**Models and connections.** Many agents say they work with a local model server such as Ollama or LM Studio, with OpenAI-compatible endpoints, with MCP tools or with chat apps. The table has no column for these, so check the maker’s page: the [Strix README](https://github.com/usestrix/strix) names Ollama and LM Studio, and [NanoClaw’s site](https://nanoclaw.dev) names Claude as the default model and local Ollama models as an option.',
      '**Last update.** Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. A date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Local AI Agents in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the autonomous-agents tag, including coding, browser, security and personal-agent apps that also carry it. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed, quality or safety comparisons on these agents.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Closed source. A label such as source-available or noncommercial can limit how you may use the code, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service or a hosted model; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the agents or pick one: it shows what exists, not which agent is right for you. For picks, use the [list of local AI agents](/power-local-llm/best-local-ai-agents).',
      'It makes no claim about quality, speed, reliability or safety. The table is built from directory records, not from measurements, and PromptQuorum has not benchmarked these agents.',
      'Facts change. Approvals, sandbox behaviour, prices, licences and platforms change with new releases, so check the maker’s page before you install, pay or connect real files.',
      'Agents can run commands, change or delete files and use your accounts, and local does not mean safe or private by default. Hybrid agents can send prompts to a hosted model; read the maker’s documentation on permissions and data before you connect real files or accounts.',
      'This guide is general information, not legal or security advice. Use security agents only on systems you own or are allowed to test, and treat market research output as research, not as investment advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or store listing. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; the models an agent calls carry their own licences.',
      'PromptQuorum has not benchmarked these agents and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of local AI agents?', a: 'There are seven kinds in the directory: desktop agent apps, terminal and coding agents, self-hosted servers and personal agents, teams of agents and control planes, browser, phone and screen agents, specialist agents for one field, and libraries and frameworks. Many apps cover more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between a local AI agent and a chat app?', a: 'A chat app answers in a conversation, while an agent takes a goal, plans the steps and uses tools such as files, a terminal or a browser to carry them out. Many apps are both, with a chat window in front and an agent behind it. For apps built mainly for conversation, see the [list of local AI chat apps](/power-local-llm/best-local-ai-chat-apps).' },
      { q: 'Do these agents run on my device or in the cloud?', a: 'The Runs column answers it per app: Local means the model runs on your own device, and Hybrid means parts can use a cloud service or a hosted model. In a Hybrid app the hosted part can be the default or an option, and even Local apps need a connection to download models, so read the review before you connect sensitive files.' },
      { q: 'Is it safe to let an agent run commands and change files?', a: 'It depends on the app’s approval and sandbox settings, and no app can promise safety. Some agents ask before risky steps, some run tools without asking by default, and some say they are not sandboxed. Start in a test folder, keep backups and read the maker’s documentation on permissions before you connect real files or accounts.' },
      { q: 'Which local AI agents are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source: some free apps are closed source or have noncommercial licences, and some open-source apps have paid tiers. The models an agent calls can carry their own licences or fees.' },
      { q: 'Do local AI agents work with Ollama or other local models?', a: 'Many say so, but some default to a hosted model, so check the maker’s page. The [Strix README](https://github.com/usestrix/strix) names Ollama and LM Studio, and [NanoClaw’s site](https://nanoclaw.dev) names Claude as the default model and local Ollama models as an option. The table has no column for model support, so read the review and the maker’s page before you rely on it.' },
      { q: 'Can I use a local AI agent from my own code?', a: 'Yes, if it belongs to the library or server kinds: those are called from code, a terminal or an API. The [Browser Use README](https://github.com/browser-use/browser-use) describes a Python library with a command-line tool, and the [MetaGPT README](https://github.com/geekan/MetaGPT) describes a command-line tool and use as a Python library.' },
      { q: 'Which local AI agent should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local AI agents](/power-local-llm/best-local-ai-agents), or use the list for one system: [Mac](/power-local-llm/best-local-ai-agents-for-mac), [Windows](/power-local-llm/best-local-ai-agents-for-windows) or [open source](/power-local-llm/best-local-ai-agents-open-source).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for desktop agent apps: [Abu](https://abuwork.com), [Kruvo](https://kruvo.ai), [Eigent](https://eigent.ai), [Local by Base Compute](https://www.basecompute.co/local).',
      'Maker pages checked for terminal and coding agents: [gptme](https://gptme.org), [little-coder](https://github.com/itayinbarr/little-coder), [Codewhale](https://codewhale.net), [thClaws](https://thclaws.ai).',
      'Maker pages checked for self-hosted servers and personal agents: [Agent Zero](https://github.com/agent0ai/agent-zero), [Capka](https://capka.app), [Agenvoy](https://agenvoy.com), [NanoClaw](https://nanoclaw.dev).',
      'Maker pages checked for teams of agents and control planes: [Paperclip](https://paperclip.ing), [Multica](https://multica.ai), [Helix](https://helix.ml), [Orkas](https://orkas.ai).',
      'Maker pages checked for browser, phone and screen agents: [Nanobrowser](https://nanobrowser.ai), [Skyvern](https://www.skyvern.com), [Phone Harness](https://phone-harness.com), [localdive](https://localdive.info).',
      'Maker pages checked for specialist agents: [GPT Researcher](https://gptr.dev), [Strix](https://github.com/usestrix/strix), [HolmesGPT](https://holmesgpt.dev/latest/), [TradingAgents](https://github.com/TauricResearch/TradingAgents).',
      'Maker pages checked for libraries and frameworks: [Browser Use](https://github.com/browser-use/browser-use), [MetaGPT](https://github.com/geekan/MetaGPT), [BabyAGI](https://github.com/yoheinakajima/babyagi).',
      'Approval and sandbox statements quoted in the differences section: [DeerFlow README](https://github.com/bytedance/deer-flow).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac): a separate list with its own picks for one system.',
      '[Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): a separate list with its own picks for one system.',
      '[Best Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source): a separate list with its own picks and a note on what each licence means.',
      '[Local AI Personal Assistants Compared](/power-local-llm/local-ai-personal-assistants-compared): the same kind of comparison for assistants that handle mail, calendar, notes and chat channels.',
      '[Local AI Computer-Use Agents Compared](/power-local-llm/local-ai-computer-use-agents-compared): the same kind of comparison for agents that operate a browser, a screen or a phone.',
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the same kind of comparison for coding agents that run in a terminal.',
      '[Local AI Multi-Agent Orchestration Compared](/power-local-llm/local-ai-multi-agent-orchestration-compared): the same kind of comparison for teams of agents and the tools that run them.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the umbrella guide that compares coding assistants, agent frameworks and autonomous agents by attribute.',
      '[What actually works with local AI agents](/power-local-llm/autonomous-local-agents-actually-work): an article on how local agent setups behave in practice; this guide is a cross-app overview with no verdicts.',
      '[Local vs cloud AI agents](/local-llms/local-vs-cloud-agents): a comparison of running agents on your own hardware or in the cloud, and [AI agent frameworks](/local-llms/best-ai-agent-framework): a comparison for people who build agents in code.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['AI agents', 'Autonomous agents', 'Local AI'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-agents-compared',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-ai-agents',
  roundup: { cats: ['autonomous-agents'], columns: ['interfaces'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
