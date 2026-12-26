import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-computer-use-agents/de'
import { copy as fr } from './best-local-computer-use-agents/fr'
import { copy as ja } from './best-local-computer-use-agents/ja'
import { copy as zh } from './best-local-computer-use-agents/zh'
import { copy as es } from './best-local-computer-use-agents/es'
import { copy as pt } from './best-local-computer-use-agents/pt'
import { copy as ar } from './best-local-computer-use-agents/ar'
import { copy as ko } from './best-local-computer-use-agents/ko'

// List #13 (wave 1): computer and browser agents. Question answered: "which local AI agent can control my computer or browser (click, type, fill forms) and which should I pick?"
// Agents that act on a screen or a web page. General multi-step task agents, personal assistants, MCP servers and terminal coding agents are separate lists.
// Picks cover a browser extension, a Python library, a self-hosted server, three desktop options, an Android phone and a record-and-replay tool; the all-apps table is the `computer-browser-agents` tag only.
export const en: ListCopy = {
  title: 'Best Local AI Computer and Browser Agents: 8 Picks for Clicking, Typing and Forms',
  seoTitle: 'Best Local AI Computer and Browser Agents: 8 Picks',
  metaDescription: 'Eight local AI agents that click, type and fill forms in a browser, on a desktop or on Android: Nanobrowser, Skyvern, Peekaboo and more. Licence, price.',
  twitterDescription: 'Which local AI agent can control your computer or browser? Eight picks for the browser, the desktop and Android, with platforms, licence and the approval and permission notes from the app records.',
  intro: 'Eight apps cover the main ways to let a local AI agent control a browser, a computer or a phone: {app:nanobrowser}, {app:browser-use}, {app:skyvern}, {app:local-operator}, {app:peekaboo}, {app:cua}, {app:mika} and {app:openadapt}. This list is for agents that click, type and fill forms for you; for agents that carry out multi-step tasks in general see the [local AI agents list](/power-local-llm/best-local-ai-agents), and for MCP servers and skills the [MCP list](/power-local-llm/best-local-mcp-servers). Platforms, licence, price and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged computer and browser agents.',
  audience: 'People who want an AI agent to click, type and fill forms in their browser, on their computer or on an Android phone, and who want to know what each one can touch',
  readTime: '9 min read',
  primaryTerm: 'local ai computer and browser agents',
  targetKeywords: ['local computer use agent', 'ai agent that controls my computer', 'local browser agent', 'browser automation ai agent', 'open source computer use agent', 'ollama browser agent', 'ai agent to fill forms', 'local ai agent click and type'],
  leadAnswerBlock: '**For a browser, install Nanobrowser: it is a free, Apache-2.0 Chrome and Edge extension that, per its docs, asks by default before it submits, sends, deletes or uploads, and it can use a local Ollama or LM Studio model.** For a whole computer pick Local Operator (Mac, Windows, Linux), Peekaboo (Mac only) or Cua (developers); for a self-hosted form-filling server pick Skyvern, for a Python library Browser Use, for an Android phone Mika and for repeating the same data entry OpenAdapt. These agents can act in your signed-in accounts and apps, so start with a separate profile or account and keep an approval step on.',
  quickAnswer: {
    question: 'Which local AI agent can control my computer or browser?',
    answer: 'It depends on what the agent should control and how much it may do without asking. Nanobrowser is the free browser pick with an ask-first default, Local Operator, Peekaboo and Cua cover the desktop, Skyvern and Browser Use are for developers who automate websites, Mika works on Android and OpenAdapt replays a task you record once.',
    bullets: [
      'Your own Chrome or Edge, free: Nanobrowser (Apache-2.0; its docs say it asks by default before submitting, sending, deleting or uploading).',
      'Websites from code or a server: Browser Use (MIT Python library, freemium) or Skyvern (AGPL-3.0, self-hosted, freemium).',
      'The whole desktop: Local Operator (Mac, Windows, Linux, MIT), Peekaboo (Mac only, MIT) or Cua (Mac, Windows, Linux, for developers).',
      'An Android phone: Mika (free, Apache-2.0, early beta). The same data entry again and again: OpenAdapt (MIT, records a task once and replays it).',
      'Before you start: use a separate browser profile or account, watch what the agent can see and keep an approval step on; per their documentation Mika, Cua and Local Operator can act without asking by default, so check their approval settings first.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight agents are picked by what they control (a browser, a desktop or a phone) and by how they ask before acting, with platforms, licence and price read from each app’s directory record.',
    plain: 'A computer or browser agent looks at a page or a screen, decides what to do and then clicks and types for you, working from screenshots or from the page structure. “Local” here means the agent software runs on your own device, while the model it asks may be local or hosted, so check the Runs column and each pick’s line. An agent that can click can also click the wrong thing, so what it may do without asking matters as much as which one you choose.',
    items: [
      'Browser, free: {app:nanobrowser} (Chrome and Edge). For developers: {app:browser-use} (Python library) and {app:skyvern} (self-hosted server).',
      'Desktop: {app:local-operator} (Mac, Windows, Linux), {app:peekaboo} (Mac only) and {app:cua} (developers, with sandboxes).',
      'Phone: {app:mika} (Android). Repeated data entry: {app:openadapt} (records a task once and replays it).',
      'Safety: use a separate profile or account, grant only the permissions the task needs and keep an approval step on; {app:mika}, {app:cua} and {app:local-operator} can act without asking by default, per their documentation.',
      'General task agents and MCP servers have their own lists: see the [local AI agents list](/power-local-llm/best-local-ai-agents) and the [MCP list](/power-local-llm/best-local-mcp-servers).',
    ],
  },
  which: {
    title: 'Pick by What the Agent Should Control, Then by How It Asks First',
    text: '**Pick by what the agent should control first, then by whether it asks before it acts.** Each line names the app to try first.',
    items: [
      '**A website in your own Chrome or Edge, free:** {app:nanobrowser}.',
      '**Websites from Python code, or a self-hosted server that fills forms:** {app:browser-use} or {app:skyvern}.',
      '**Your whole computer, with a desktop app:** {app:local-operator} (Mac, Windows, Linux). **A Mac only:** {app:peekaboo}.',
      '**Windows or Linux desktop apps, driven by a coding agent you already use:** {app:cua}; {app:usecomputer} and {app:deskdive} are command-line options in the table.',
      '**An Android phone:** {app:mika}. **The same data entry over and over:** {app:openadapt}.',
    ],
  },
  picks: [
    {
      slug: 'nanobrowser',
      role: 'Free Chrome and Edge Extension With an Ask-First Default',
      bestFor: 'Browser, free, ask-first default',
      why: '**Nanobrowser is a free, Apache-2.0 extension that runs an AI agent in the side panel of your own Chrome or Edge, where it reads pages, clicks and types.** In its default Ask mode the docs say it asks before it submits, sends, deletes or uploads, and you can set each site to Allow, Ask or Block. It can use a local Ollama or LM Studio model, which must support tool calling, or a cloud model that you pay for.',
      skip: 'Skip it if you use Firefox or Safari, which the README lists as not supported, or if a missed click could cost money or data: the docs say icon-only buttons and drag-and-drop actions can be missed and then run without approval. With a cloud model the page content goes to that provider, and anonymous usage counts are on until you switch them off in Settings.',
    },
    {
      slug: 'browser-use',
      role: 'Open-Source Python Library for Developers Who Automate Websites',
      bestFor: 'Developers, Python, your own Chrome',
      why: '**Browser Use is an MIT-licensed Python library and command-line tool in which a model drives a real browser to finish a web task.** According to its README it can use a fresh local Chromium or your own open Chrome with its logins, and a local Ollama model through an OpenAI-compatible endpoint. The default setup uses the maker’s cloud browser and hosted model, which are billed by usage.',
      skip: 'Skip it if you want a ready-made app, because it needs Python 3.11 or newer and a terminal, and the README advises pinning an exact version as releases move fast. The README says its domain limits and secret masking are not a sandbox, and with the hosted setup your tasks and page content go to the maker’s services.',
    },
    {
      slug: 'skyvern',
      role: 'Self-Hosted Browser Automation Server With Workflows',
      bestFor: 'Self-hosted, forms and workflows',
      why: '**Skyvern is a browser automation agent whose AGPL-3.0 version you run yourself with Docker Compose or Python, with a paid cloud as the alternative.** Its README lists natural-language actions, workflows that chain steps and form filling, and Ollama and other local models are documented. With a local Ollama model it sends no screenshots unless you turn vision support on.',
      skip: 'Skip it if you want a one-click desktop app, because setup is a Docker Compose or Python install and the README says the pip package has no web interface. The project says anti-bot measures are only in the paid cloud, usage statistics are on by default, and the AGPL-3.0 licence has conditions you should read before building it into a product.',
    },
    {
      slug: 'local-operator',
      role: 'Free Desktop Agent App for Mac, Windows and Linux With an Approval Setting',
      bestFor: 'Desktop app on all three systems',
      why: '**Local Operator is a free, MIT-licensed desktop app in which agents write and run code on your computer, with a local Ollama model, your own keys or the maker’s hosted option.** Per its README, in Ask mode writes and commands show the exact command and wait for you, and an in-app browser pane asks before the agent acts on a page. An optional helper lets the agent operate native Mac apps and needs macOS 14 or newer and an Accessibility permission.',
      skip: 'Skip it if you expect approvals to be on from the first minute: the README says that on a new install requests you type run without asking, so check the Approvals setting first. The native-app helper is described for macOS only, and the docs call its permission broad.',
    },
    {
      slug: 'peekaboo',
      role: 'Mac-Only Tool That Lets Agents See and Click Mac Apps',
      bestFor: 'Mac, agents that click apps',
      why: '**Peekaboo is a free, MIT-licensed macOS command-line tool, menu-bar app and MCP server that lets an agent see a window, pick a numbered element and click or type in it.** It needs macOS 15 or later and the Screen Recording and Accessibility permissions. Its docs list Ollama and LM Studio as local model options, so you name one of them to keep the model on your Mac.',
      skip: 'Skip it if you use Windows or Linux, because it is macOS only, or if you want the built-in agent to be local without a setting: the provider docs say new generated configurations select hosted models. Agent runs read the front window, the running apps and a clipboard preview by default, and the agent docs say a flag skips this.',
    },
    {
      slug: 'cua',
      role: 'Driver and Sandboxes for Developers Who Give a Coding Agent a Desktop',
      bestFor: 'Developers, sandboxed desktops',
      why: '**Cua is a set of open-source tools that lets an agent you bring operate desktop apps and browsers on Mac, Windows and Linux, with local sandboxes in containers or virtual machines for it to work in.** Its driver is MIT-licensed, one part is source-available under FSL-1.1-MIT, and a guide covers a model on your own machine through Ollama or llama.cpp. Its permission guide describes three modes: standard, bounded with a manifest, and unrestricted.',
      skip: 'Skip it if you want prompts from the first click: per the permission guide, the default standard mode lets input, recording and validated file transfer run without prompts, and the unrestricted mode bypasses its approval checks and is meant for disposable machines. Telemetry is on by default and can be switched off, and the Cua Spaces app is in maintenance mode.',
    },
    {
      slug: 'mika',
      role: 'Free Open-Source Android Agent That Operates Your Phone Apps',
      bestFor: 'Android phone',
      why: '**Mika is a free, Apache-2.0 Android app that takes a typed or spoken task and operates other apps on a background screen while you keep using the phone.** It ships no model: you connect a provider or point it at Ollama or LM Studio on a computer in your network, and the maker says there is no Mika server. Phone control uses Android wireless debugging, paired once, needs no root and requires Android 12 or later.',
      skip: 'Skip it on a phone that is not backed up: the maker calls it an early public beta, and its modes page says Autonomous mode is on by default and skips confirmation before paying, placing calls and uninstalling or clearing apps. The APK is sideloaded and Google Play Protect can block it, and the disclaimer says automating other apps may break their terms and lead to restrictions or bans.',
    },
    {
      slug: 'openadapt',
      role: 'Record a Task Once and Replay It With Checks',
      bestFor: 'Repeated data entry',
      why: '**OpenAdapt is a free, MIT-licensed tool that records a browser or desktop task once, compiles it into a program and replays it with checks before saves.** According to the project, a normal replay makes no model calls, and model help for repairs is off unless you turn it on. The local engine is free, and the hosted cloud is a paid service.',
      skip: 'Skip it if you want a chat agent that works out new tasks, because it repeats what you recorded, or if you need signed installers: the install guide lists the Windows installers without a publisher signature and the macOS ones as ad hoc signed without Apple notarization. The README says a flow replay performs every recorded action, including real saves, so test it on a copy first.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by What It Controls, Where the Model Runs and What It May Do Without Asking',
    items: [
      '**Start with what the agent should control.** Nanobrowser, Browser Use and Skyvern work on web pages, Local Operator, Peekaboo and Cua work on desktop apps within the permissions you grant, Mika operates an Android phone, and OpenAdapt repeats a recorded task in a browser or a desktop app.',
      '**Check where the model runs.** The agent software runs on your device but sends what it sees to a model: a hosted model receives page text and often screenshots, while a local Ollama or LM Studio model keeps them on your own computer. Browser Use and Peekaboo default to hosted choices, so name a local model to keep requests local, and the Runs column shows Local or Hybrid.',
      '**Look at the approval setting first.** Nanobrowser asks before it submits, sends, deletes or uploads, Mika asks before paying, calling or uninstalling only while Autonomous mode is off, Cua’s default mode acts without prompts and Local Operator’s README says typed requests on a new install run without asking. No setting catches every step, and Nanobrowser’s docs say it can miss some.',
      '**Grant the narrowest permissions and use a separate profile or account.** A desktop agent needs permissions such as Screen Recording and Accessibility on a Mac, and Nanobrowser’s privacy page advises a separate Chrome profile and setting sites such as email or banking to Ask or Block. For developers, Cua can create sandboxes in containers or virtual machines.',
      '**Plan for sites’ terms, installers and the update date.** Automating a website or an app can breach its terms, and Mika’s disclaimer says so for apps, so check them before you point an agent at a service; OpenAdapt’s Windows and macOS installers are not publisher-signed or notarized, per its install guide. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Computer and Browser Agents in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged computer and browser agents. It also contains browser extensions that mainly chat about the open page, desktop agents that do many other jobs, a screen-watching alert tool and Open Interpreter, which its review now describes as a terminal coding agent, so read the review before you pick from it. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README, documentation or store listing. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about success rates, speed or how often an agent clicks the right thing.',
      'An app is only listed with its own PromptQuorum review, and apps with no update for more than three months are not picked and carry a warning in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Letting an agent act in your main accounts on day one.** Use a separate browser profile or a test account, start with a task that cannot cost money or data and keep approvals on until you trust the result.',
      '**Assuming an approval step catches everything.** Nanobrowser’s docs say icon-only buttons, auto-saving switches and drag-and-drop actions can be missed and then run without approval, and the Mika modes page lists only paying, placing calls and irreversible resets as steps that Ask mode confirms.',
      '**Trusting the page the agent reads.** A web page can carry text meant to steer the agent: Nanobrowser’s permissions docs say a page could trick the agent into opening an address that carries your data elsewhere, and Cua’s guide says its unrestricted mode gives no protection against prompt injection.',
      '**Assuming “local” means the model is local too.** The agent can run on your computer while the model is hosted: Browser Use’s default is the maker’s cloud browser and hosted model, Peekaboo’s new configurations select hosted models and Skyvern’s model is a separate choice, so name a local model and check the Runs column.',
      '**Skipping what the install and the permissions involve.** A Mac agent needs Screen Recording and Accessibility, Cua’s telemetry and Skyvern’s usage statistics are on by default, and OpenAdapt’s installers are not publisher-signed, so read the permission and privacy notes in each review before you install.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI agent to control my computer or browser?', a: 'For a browser, Nanobrowser: it is free, Apache-2.0 and, per its docs, asks by default before it submits, sends, deletes or uploads. For the whole computer, Local Operator runs on Mac, Windows and Linux, Peekaboo is for Macs only and Cua is for developers who want sandboxes; Skyvern and Browser Use suit developers who automate websites, Mika works on Android and OpenAdapt repeats a recorded task. Nanobrowser, Local Operator, Peekaboo and Mika are listed as free, Browser Use, Skyvern, Cua and OpenAdapt as freemium, and a hosted model is billed by its provider.' },
      { q: 'Is it safe to let an AI agent click and type on my computer?', a: 'It depends on the app, the permissions you grant and your settings, and no app removes the risk: an agent can act in the accounts and apps it can see, and a page or a file it reads can try to steer it. Use a separate browser profile or a test account, grant only the permissions the task needs, keep an approval step on and back up what you cannot replace. These are general precautions drawn from the makers’ own documentation, not a guarantee, and PromptQuorum did not test how any pick behaves.' },
      { q: 'What can a computer or browser agent see and do?', a: 'It sees what its permissions allow: a browser agent reads the pages it works in, a Mac agent such as Peekaboo needs Screen Recording and Accessibility and sees the windows it captures, and Cua has a flag that lets the agent work from the accessibility tree without screenshots. It can click, type, scroll and submit forms in those places and it sends what it sees to the model you connect, so a hosted model receives page text and often screenshots. Watch what is open while it runs, close tabs and apps with private data and set sensitive sites to Ask or Block where the app allows it, as Nanobrowser does.' },
      { q: 'Which of these agents work with a local model such as Ollama?', a: 'Nanobrowser, Browser Use, Skyvern, Local Operator, Peekaboo, Cua and Mika list Ollama or another local server in their records or docs, and OpenAdapt can use a local or remote model endpoint for its optional steps. Local models need tool calling and a long context: Nanobrowser’s docs ask for at least 16k tokens and short, clear tasks, and Cua’s guide advises at least 64K. Skyvern sends no screenshots to a local model unless you enable vision, and Browser Use and Peekaboo default to hosted models, so choose the local one yourself.' },
      { q: 'Which of these agents work on Windows, Linux, Mac or a phone?', a: 'Nanobrowser needs Chrome or Edge on Mac, Windows or Linux, and Browser Use, Skyvern, Local Operator, Cua and OpenAdapt list Mac, Windows and Linux. Peekaboo is macOS only, Mika and {app:defthand} are Android only, and {app:phoneclaw} is the only iPhone agent in the table, with a warning because it has had no update for more than three months. {app:phone-harness} drives a phone from a coding agent on your computer.' },
      { q: 'What is the difference between a computer-use agent, a browser agent and a general AI agent?', a: 'A browser agent works inside web pages, a computer-use agent controls the screen and other apps with mouse and keyboard, and a general agent such as those on the [local AI agents list](/power-local-llm/best-local-ai-agents) works through files, a shell and connected accounts. Many apps do more than one: Local Operator writes and runs code and also has a browser pane, while Cua and Peekaboo give an agent you bring the eyes and hands for desktop apps. If you only want a model to read the page you are on, see the [browser sidebars comparison](/power-local-llm/local-ai-browser-sidebars-compared).' },
      { q: 'Can I use a computer or browser agent on any website?', a: 'Not always: automating a website or an app can breach its terms, and Mika’s disclaimer warns that it may lead to restrictions or bans. Some pages cannot be read at all, such as the browser’s own settings pages and PDFs in its viewer for Nanobrowser, and per their docs Nanobrowser hands payments, passwords and codes back to you while Mika asks you to take over for logins and verification codes. Check the terms of each service before you automate it; this page is not legal advice.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      'Approval and permission defaults: the [Cua permission guide](https://cua.ai/docs/cua-driver/guides/permissions), the [Mika modes page](https://github.com/wangzan101/Mika/blob/main/docs/modes.en.md) and the [Local Operator README](https://github.com/damianvtran/local-operator).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and autonomous agents side by side.',
      '[Local AI Browser Sidebars Compared](/power-local-llm/local-ai-browser-sidebars-compared): the comparison of AI browser sidebars that can use Ollama, for questions about the page you are on.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the sibling list for agents that carry out multi-step tasks on your computer or server.',
      '[Best MCP Servers and Skills for Local AI](/power-local-llm/best-local-mcp-servers): the sibling list for MCP servers and skills, including one that gives a coding agent browser access.',
      '[Agentic AI Security: Identity and Access Controls](/power-local-llm/agentic-ai-security-identity-access): which access controls hold up when an agent has standing credentials and write access.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Computer use', 'Browser automation', 'AI agents'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-computer-use-agents',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['computer-browser-agents'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
