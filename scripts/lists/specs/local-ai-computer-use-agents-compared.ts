import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-computer-use-agents-compared/de'
import { copy as fr } from './local-ai-computer-use-agents-compared/fr'
import { copy as ja } from './local-ai-computer-use-agents-compared/ja'
import { copy as zh } from './local-ai-computer-use-agents-compared/zh'
import { copy as es } from './local-ai-computer-use-agents-compared/es'
import { copy as pt } from './local-ai-computer-use-agents-compared/pt'
import { copy as ar } from './local-ai-computer-use-agents-compared/ar'
import { copy as ko } from './local-ai-computer-use-agents-compared/ko'

// Guide: local AI computer-use agents. Question answered: "what kinds of local AI agents that operate a browser, a screen or a phone exist and how do they differ?"
// The list page best-local-computer-use-agents answers "which one should I pick?"; this guide has no picks and no ranking.
// Overlap: the guide local-ai-agents-compared puts browser, phone and screen agents into ONE kind of seven; this guide is the dedicated overview of that kind
// (how the agent sees the screen, foreground or background control, permissions, approvals and stop keys, isolation, platforms).
// The directory tag computer-browser-agents is broad: a few rows are chat assistants, a personal agent on a phone or a terminal coding agent, so the table text
// tells readers to open the review; the roundup is the tag only (no include/exclude), matching the list page.
export const en: GuideCopy = {
  title: 'Local AI Computer-Use Agents Compared: Kinds, Platforms and Approvals',
  seoTitle: 'Local AI Computer-Use Agents Compared: Kinds, Platforms',
  metaDescription: 'Local AI computer-use agents compared by kind: browser, desktop, phone and replay tools. Screen access, approvals, platforms, price and licence.',
  twitterDescription: 'Eight kinds of local AI computer-use agents and how they differ: what they see and control, foreground or background, approvals, platforms, price and licence in one table.',
  intro: 'Local AI computer-use agents are not one kind of product: some live in your browser, some are libraries or servers for developers, some are desktop apps, some give a coding agent you already use eyes and hands for the screen, some work on a phone and some replay a task you recorded once. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the computer-and-browser-agents tag into eight kinds and shows how they differ in what they see, whether they work in the background, which permissions they need, what they ask before they act and which platforms they run on. It does not rank them; for picks, use the list page linked below.',
  audience: 'People who want an AI agent to operate a browser, a computer or a phone and first need to know which kind exists: a browser extension, a developer library, a desktop app, a screen tool for a coding agent, a phone agent or a replay tool',
  readTime: '10 min read',
  primaryTerm: 'local ai computer use agents compared',
  targetKeywords: ['computer use agents compared', 'computer use agent comparison', 'local computer use agent alternatives', 'types of computer use agents', 'open source computer use agents', 'browser agent vs computer use agent', 'ai agent that controls my computer', 'computer use agent windows mac linux'],
  leadAnswerBlock: '**The {N} apps tagged computer and browser agents fall into eight kinds: browser extensions, browser bridges, automation libraries, desktop agent apps, screen-control apps, screen tools for agents you bring, phone agents and replay tools. They differ in what they see, control and ask first.**',
  quickAnswer: {
    question: 'What kinds of local AI computer-use agents exist, and how do they differ?',
    answer: 'This guide sorts the apps into eight kinds, and what you want to control decides the kind: a web page, other desktop apps, a phone or a task you repeat. Within a kind, apps differ in how they see (page structure or screenshots), whether they work in the background, which permissions they need, what they ask before they act and which systems they run on.',
    bullets: [
      'A web page in your own browser: browser extensions with their own agent, or bridges for an agent you already use. Websites from code or a server: automation libraries.',
      'Other desktop apps: screen-control apps with a window of their own, or screen tools that give a coding agent you already use eyes and hands. Files, commands and a browser pane in one window: desktop agent apps.',
      'A phone: phone agents. The same task again and again: replay tools.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'A computer-use agent looks at a page or a screen, decides what to do and then clicks and types for you, so the useful comparison is first by kind (what it controls) and then by how it sees, whether it works in the background, which permissions it needs and what it asks before it acts.',
    plain: 'A computer-use agent works from what is on the screen: either the structure of the page or the list of controls that the operating system gives to assistive tools (the accessibility tree), or screenshots read by a model that can see images. “Local” means the model runs on your own device; “Hybrid” means parts can use a cloud service or a hosted model. An agent that can click can also click the wrong thing, so approvals, permissions and isolation matter as much as the kind.',
    items: [
      'Eight kinds: browser extensions with their own agent, browser bridges and browsers for agents, automation libraries and servers, desktop agent apps, voice and screen-control apps, screen tools for agents you bring, phone agents, and replay and watching tools.',
      'The directory tag is broad: some rows chat about the open page, work through files and a terminal or keep memory on a phone instead of operating a screen, so read the review before you rely on a row.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local AI computer and browser agents](/power-local-llm/best-local-computer-use-agents).',
    ],
  },
  kinds: {
    title: 'Eight Kinds of Local AI Computer-Use Agents',
    text: 'The kinds follow what each maker says its product is, on its own site or README. One app can sit in more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Browser extensions with their own agent.** You install an extension in Chrome, Edge or Firefox, give it a task, and the agent reads the page and clicks and types in your own browser. They suit web chores in a browser you already use. Examples: {app:nanobrowser}, {app:webbrain}. For a model that only answers questions about the page you are on, see the [browser sidebars comparison](/power-local-llm/local-ai-browser-sidebars-compared).',
      '**Browser bridges and browsers for agents.** They bring no agent of their own: they let a coding agent or MCP app you already use drive a real browser. Browser MCP and TabPilot are Chrome extensions with a local connection, Tandem Browser is a browser built for agents to work in, and LumaBrowser is a browser with local model runtimes, an agent of its own and connections for yours. Examples: {app:browser-mcp}, {app:tabpilot}, {app:tandem-browser}, {app:lumabrowser}.',
      '**Automation libraries and servers for developers.** You call them from code or run them as a server, and a model drives a real browser to finish web tasks such as filling in forms. They suit developers and teams that automate websites, not people who want a ready-made panel in their own browser. Examples: {app:browser-use}, {app:skyvern}.',
      '**Desktop agent apps with a browser pane, files and commands.** You install a window app and give it a task, and it works through files, a terminal and a browser it drives rather than through the whole screen. Some add control of an app window on a Mac. Examples: {app:local-operator}, {app:eigent}, {app:cowork-os}. The [AI agents comparison](/power-local-llm/local-ai-agents-compared) puts this kind next to the other kinds of agents.',
      '**Voice and screen-control apps.** They look at the screen and click and type in other apps, started by voice, a hotkey or a typed task. Some cover Mac, Windows and Linux, others are Mac only. Examples: {app:openskydive}, {app:localdive}, {app:vegaflow}, {app:voik}, {app:sentient-os}.',
      '**Screen tools for an agent you bring.** They do not include a model: they are a command line, a library or an MCP server that gives a coding agent or another model the eyes and hands to see the screen and use the mouse and keyboard. They suit developers who already run an agent. Examples: {app:peekaboo}, {app:cua}, {app:deskdive}, {app:usecomputer}.',
      '**Phone agents.** They operate apps on a phone: an Android app that runs the task itself, or a command-line tool that lets a coding agent tap, type and scroll an iPhone or an Android phone. Examples: {app:mika}, {app:phone-harness}. The table also lists other phone apps, so check each one’s platforms.',
      '**Replay and watching tools.** {app:openadapt} records a browser or desktop task once and replays it as a checked program, so the same data entry runs again without a model call at every step, per its README. {app:observer-ai} builds small agents that watch your screen, camera or microphone; its page lists notifications, logging and automations and does not say that the agents click or type. Examples: {app:openadapt}, {app:observer-ai}.',
    ],
  },
  differ: {
    title: 'How Local AI Computer-Use Agents Differ',
    items: [
      '**What it controls and how you use it.** The Interface column shows plugin or extension, desktop app, command-line interface, library or SDK, mobile app and web UI, and it tells you where the agent lives, not what it can reach. A browser agent works in the tabs you give it: [Browser MCP’s site](https://browsermcp.io) says its agents open their tabs in a group named after the AI app and lists incognito tabs (unless you allow them) and browser settings pages as off limits. A screen tool or screen-control app can reach other apps, and a phone agent works on the phone.',
      '**How it sees.** The makers describe three ways. [TabPilot’s site](https://buildverse.fun/tabpilot) says it reads an accessibility tree (the list of controls that the system gives to assistive tools) with numbered references, [Skyvern’s README](https://github.com/Skyvern-AI/skyvern) says it relies on vision models, and [localdive’s site](https://localdive.info) reads controls from the accessibility tree and uses a pointing model when the tree has no usable target. [usecomputer’s site](https://usecomputer.org) says it takes scaled screenshots and does not include a model. An agent that works from screenshots needs a model that reads images: [openSkydive’s site](https://thinkflowlab.ai/openskydive) says its models must accept images and call tools, and [Nanobrowser’s privacy page](https://nanobrowser.ai/docs/privacy) says tab contents and, for image models, screenshots go to the model provider you chose.',
      '**Foreground or background.** Some agents take the pointer and keyboard you use, and some work out of your way. [Cua’s README](https://github.com/trycua/cua) says background delivery lets agents work without moving your pointer or taking focus where the app and platform support it, [Peekaboo’s README](https://github.com/openclaw/peekaboo) says typed input can run in the background and foreground chords need explicit consent, [CoWork OS’s README](https://github.com/CoWork-OS/CoWork-OS) says it can operate a Mac app’s window in the background, and [Mika’s README](https://github.com/wangzan101/Mika) says it works on a hidden background screen so you can keep using the phone. [DeskDive’s site](https://deskdive.dev) says any physical input takes control back from the agent.',
      '**Permissions and installers on macOS and Windows.** On a Mac, [Peekaboo’s README](https://github.com/openclaw/peekaboo) names Screen Recording and Accessibility, [openSkydive’s site](https://thinkflowlab.ai/openskydive) names Accessibility and Screen Recording, and [usecomputer’s site](https://usecomputer.org) names Accessibility for your terminal app. On Windows, usecomputer needs an interactive desktop session and says input is blocked on a locked desktop; the maker pages checked for this guide describe operating other desktop apps on Windows for Cua, DeskDive, usecomputer, openSkydive, localdive and LumaBrowser, while [Aiden’s site](https://aiden.taracod.com) calls its mouse and keyboard control there partial, and many other Windows entries work through a browser, files or a terminal. Some installers are unsigned: openSkydive’s site says its macOS and Windows installers are unsigned and [CoWork OS’s README](https://github.com/CoWork-OS/CoWork-OS) says its releases are not notarized or code signed, so the system asks you to confirm the first start.',
      '**Approvals and stop keys.** Makers ask before different steps. [Nanobrowser’s permissions docs](https://nanobrowser.ai/docs/permissions) say its default Ask mode asks before it submits, sends, deletes or uploads and can miss icon-only buttons, switches that save at once and drag and drop; CoWork OS lists four access profiles with Ask for approval as the default; localdive asks before sending, paying, deleting or typing into a terminal; [Cua’s permission guide](https://cua.ai/docs/cua-driver/guides/permissions) says its default standard mode runs input without prompts; and Mika’s README says Autonomous mode, which runs tasks without asking, is the default. Stop controls differ too: DeskDive and [Vegaflow’s site](https://vegaflow.dev) name Esc twice, openSkydive names Esc twice to stop and ⌘P to pause, [LumaBrowser’s site](https://lumabyte.com) names Ctrl+Alt+Shift+Space to pause, and Browser MCP has a Stop button in the extension popup.',
      '**Isolation and where the model runs.** The Runs column shows Local or Hybrid, and most apps here are Hybrid: the agent software runs on your device while the model can be hosted. Isolation is up to the maker: Cua’s README lists sandboxes such as local virtual machines and containers, [Apache Maka’s site](https://maka.apache.org/en/) says agent commands can run in operating-system sandboxes, and [Browser Use’s README](https://github.com/browser-use/browser-use) says its domain limits are a guard for an aligned model, not a sandbox, and advises running untrusted tasks in a container or VM. Text on a page can steer an agent: Nanobrowser’s permissions docs warn that a page could trick the agent into opening an address that carries your data elsewhere, and Cua’s permission guide says its unrestricted mode offers no protection against prompt injection.',
      '**Platforms, price, licence and last update.** Mac, Windows, Linux, iPhone, Android and web all appear in the table, and some apps run on one system only: Peekaboo needs macOS 15 or later, Vegaflow needs macOS 26 on Apple silicon, and Mika works on Android. Each app is labelled Free, Freemium or Paid and has a licence label such as MIT, Apache-2.0, AGPL-3.0, GPL-3.0 or closed source, and the models an agent calls can carry their own licences or fees. The directory shows a warning on apps with no update for more than three months; a date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Computer and Browser Agents in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the computer-and-browser-agents tag. Some rows chat about the open page, work through files and a terminal, keep memory on a phone or watch the screen without clicking, so read the review before you pick from it. The rows come from the directory records and fill themselves, so new apps appear without a manual edit; PromptQuorum has not run speed, accuracy or safety comparisons on these agents.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras, such as a hosted cloud; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Closed source. A label with conditions can limit how you may use the code, long labels are cut with an ellipsis, and the models an agent calls carry their own licences, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted. It shows where the app runs, not what it can control: a Windows entry can be a browser extension that cannot operate other desktop apps.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service or a hosted model; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Plugin / extension, Desktop app, Command-line interface, Library / SDK, Mobile app or Web UI. It tells you where the agent lives; the kinds section says what it controls.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the agents or pick one: it shows what exists, not which agent is right for you. For picks, use the [list of local AI computer and browser agents](/power-local-llm/best-local-computer-use-agents).',
      'It makes no claim about quality, speed, reliability or how often an agent clicks the right thing. The table is built from directory records, not from measurements, and PromptQuorum has not benchmarked these agents.',
      'Facts change. Permissions, approval defaults, sandbox behaviour, prices, licences and platforms change with new releases, so check the maker’s page before you install, pay or point an agent at real accounts.',
      'Statements about permissions, approvals and isolation describe what the makers’ own pages say, and PromptQuorum has not checked how any of these agents behave. An agent can click in your accounts, a page it reads can try to steer it, and a hybrid agent can send what it sees to a hosted model; permissions, approvals and sandboxes limit this but guarantee nothing.',
      'This guide is general information, not legal or security advice. Automating a website or an app can breach its terms, as [Mika’s README](https://github.com/wangzan101/Mika) warns for apps, so check the terms of a service before you automate it.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record, and the table reads them from there. Statements about perception, background control, permissions, approvals, stop keys and isolation come from the maker pages linked in the text, and where a maker page is silent on a point, this guide says nothing about it.',
      'PromptQuorum has not benchmarked these agents and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the difference between a computer-use agent and a browser agent?', a: 'A browser agent works inside web pages, while a computer-use agent controls the screen and other apps with a mouse and keyboard. Many apps do more than one: [CoWork OS’s README](https://github.com/CoWork-OS/CoWork-OS) says it drives a visible browser and can also operate a Mac app’s window in the background, and [LumaBrowser’s site](https://lumabyte.com) says its agent works in the browser and, on Windows, can operate desktop apps. For agents in general, see the [local AI agents comparison](/power-local-llm/local-ai-agents-compared).' },
      { q: 'Do computer-use agents work from screenshots or from the accessibility tree?', a: 'Both exist, and some mix them. [TabPilot’s site](https://buildverse.fun/tabpilot) says it reads an accessibility tree, [Skyvern’s README](https://github.com/Skyvern-AI/skyvern) says it relies on vision models, and [localdive’s site](https://localdive.info) uses the accessibility tree first and a pointing model when the tree has no usable target. An agent that works from screenshots needs a model that reads images and a hosted model receives them; the [Skyvern configuration reference](https://www.skyvern.com/docs/reference/configuration) says that with an Ollama model it sends no screenshots unless you set vision support to true.' },
      { q: 'Can an agent work in the background while I use my computer?', a: 'Some can, where the app and platform allow it. Cua’s README says background delivery works without moving your pointer or taking focus where the app and platform support it, Peekaboo’s README says typed input can run in the background, and CoWork OS says it can operate a Mac app’s window in the background. Others share your pointer, and DeskDive says any physical input takes control back, so check each maker’s page for the exact conditions.' },
      { q: 'What permissions does a screen-control agent need on macOS and Windows?', a: 'On macOS the makers name Screen Recording and Accessibility (Peekaboo, openSkydive) or Accessibility for your terminal app (usecomputer), and [Sentient OS’s site](https://sentient-os.ai) names Full Disk Access so it can read local notes and messages. On Windows, usecomputer needs an interactive desktop session, and only a few apps describe operating other desktop apps there. An unsigned installer makes the system ask you to confirm the first start, for example SmartScreen for openSkydive’s Windows installer, so read the maker’s install notes.' },
      { q: 'Is it safe to let an agent click and type on my computer?', a: 'It depends on the app, the permissions you grant and its approval settings, and no app removes the risk: an agent can act in the accounts and apps it can see, and a page or a file it reads can try to steer it. [Nanobrowser’s privacy page](https://nanobrowser.ai/docs/privacy) advises a separate Chrome profile without sensitive data or logins and setting important sites such as your bank or email to Ask or Block. Start with a task that cannot cost money or data, keep an approval step on and back up what you cannot replace; these are general precautions, not a guarantee, and PromptQuorum did not check how any of these agents behave.' },
      { q: 'Which of these agents work with Ollama or other local models?', a: 'Many say so, but check the maker’s page. [Nanobrowser’s README](https://github.com/nanobrowser/nanobrowser) names Ollama and LM Studio and asks for a model that supports tool calling, [Browser Use’s README](https://github.com/browser-use/browser-use) gives an Ollama example through a custom endpoint, [Peekaboo’s provider docs](https://github.com/openclaw/peekaboo/blob/main/docs/providers.md) list Ollama and LM Studio but say new configurations select hosted models, and openSkydive’s models must accept images and call tools. [WebBrain’s site](https://webbrain.one) says its default provider is its own hosted one, so you choose a local provider yourself.' },
      { q: 'Which of these agents work on Windows, Linux, Mac or a phone?', a: 'The Platforms column answers it per app. Peekaboo and Vegaflow are macOS only, Cua, DeskDive, usecomputer, openSkydive and localdive list Mac, Windows and Linux, Mika works on Android, and [Phone Harness’s site](https://phone-harness.com) says it connects an iPhone through iPhone Mirroring and an Android phone over adb. Many browser tools run wherever Chrome, Edge or Firefox runs, so a Windows entry does not mean the agent can operate other desktop apps.' },
      { q: 'Which computer-use agent should I pick?', a: 'This guide compares kinds and has no ranking. For nine picks with reasons, read the [list of local AI computer and browser agents](/power-local-llm/best-local-computer-use-agents), or the list for one system: [Mac](/power-local-llm/best-local-computer-use-agents-for-mac).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for browser extensions, bridges and browsers: [Nanobrowser](https://github.com/nanobrowser/nanobrowser), [WebBrain](https://webbrain.one), [Browser MCP](https://browsermcp.io), [TabPilot](https://buildverse.fun/tabpilot), [Tandem Browser](https://tandembrowser.org), [LumaBrowser](https://lumabyte.com).',
      'Maker pages checked for automation libraries and desktop agent apps: [Browser Use](https://github.com/browser-use/browser-use), [Skyvern](https://github.com/Skyvern-AI/skyvern), [Local Operator](https://github.com/damianvtran/local-operator), [Eigent](https://github.com/eigent-ai/eigent), [CoWork OS](https://github.com/CoWork-OS/CoWork-OS).',
      'Maker pages checked for screen-control apps and screen tools: [openSkydive](https://thinkflowlab.ai/openskydive), [localdive](https://localdive.info), [Vegaflow](https://vegaflow.dev), [Sentient OS](https://sentient-os.ai), [Peekaboo](https://github.com/openclaw/peekaboo), [Cua](https://github.com/trycua/cua), [DeskDive](https://deskdive.dev), [usecomputer](https://usecomputer.org).',
      'Maker pages checked for phone, replay and watching tools: [Mika](https://github.com/wangzan101/Mika), [Phone Harness](https://phone-harness.com), [OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt), [Observer AI](https://observer-ai.com).',
      'Approval, permission, privacy and model statements quoted in the text: [Nanobrowser permissions](https://nanobrowser.ai/docs/permissions), [Nanobrowser privacy](https://nanobrowser.ai/docs/privacy), [Cua permission guide](https://cua.ai/docs/cua-driver/guides/permissions), [Skyvern configuration reference](https://www.skyvern.com/docs/reference/configuration), [Peekaboo provider docs](https://github.com/openclaw/peekaboo/blob/main/docs/providers.md).',
      'Other pages checked for Windows control and sandbox statements: [Aiden](https://aiden.taracod.com), [Apache Maka](https://maka.apache.org/en/).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local AI Computer and Browser Agents](/power-local-llm/best-local-computer-use-agents): the list with nine picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local AI Computer-Use Agents for Mac](/power-local-llm/best-local-computer-use-agents-for-mac): a separate list with its own picks for agents that see, click and type in Mac apps.',
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the comparison of every kind of local AI agent, where browser, phone and screen agents are one kind; this guide is the detailed overview of that one kind.',
      '[Local MCP Servers Compared](/power-local-llm/local-mcp-servers-compared): the same kind of comparison for MCP servers, which several browser and screen tools here also offer.',
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the same kind of comparison for the coding agents that browser bridges and screen tools here connect to.',
      '[Local AI Browser Sidebars Compared](/power-local-llm/local-ai-browser-sidebars-compared): the comparison of browser sidebars that chat about the page you are on and can use Ollama.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the umbrella guide that compares coding assistants, agent frameworks and autonomous agents by attribute.',
      '[Agentic AI Security: Identity and Access Controls](/power-local-llm/agentic-ai-security-identity-access): which access controls hold up when an agent has standing credentials and write access; this guide is an overview with no verdicts.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Computer use', 'Browser automation', 'AI agents'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-computer-use-agents-compared',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-computer-use-agents',
  roundup: { cats: ['computer-browser-agents'], columns: ['interfaces'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
