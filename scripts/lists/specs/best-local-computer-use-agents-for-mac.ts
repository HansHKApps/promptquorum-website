import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-computer-use-agents-for-mac/de'
import { copy as fr } from './best-local-computer-use-agents-for-mac/fr'
import { copy as ja } from './best-local-computer-use-agents-for-mac/ja'
import { copy as zh } from './best-local-computer-use-agents-for-mac/zh'
import { copy as es } from './best-local-computer-use-agents-for-mac/es'
import { copy as pt } from './best-local-computer-use-agents-for-mac/pt'
import { copy as ar } from './best-local-computer-use-agents-for-mac/ar'
import { copy as ko } from './best-local-computer-use-agents-for-mac/ko'

// Sub-list of best-local-computer-use-agents (wave 3): "which local AI agent can see, click and type in Mac apps, and which should I pick on a Mac?"
// Computer use = the agent uses the screen, mouse and keyboard (or the windows' accessibility information) of the Mac. Browser-only agents stay on the parent list.
// Picks chosen for the Mac: macOS version, chip, the permissions the makers name (Screen Recording, Accessibility), installer signing, approval settings; each read on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Computer-Use Agents for Mac: 9 Picks to See, Click and Type in Mac Apps',
  seoTitle: 'Best Local AI Computer-Use Agents for Mac: 9 Picks',
  metaDescription: 'Nine local AI agents that see, click and type in Mac apps: Peekaboo, localdive, CoWork OS, Vegaflow and more. macOS version, chip, permissions, licence.',
  twitterDescription: 'Which local AI agent can control your Mac? Nine picks that see, click and type in Mac apps, by macOS version, chip and permissions, with facts from the app records and the makers’ own documentation.',
  intro: 'Nine apps cover the main ways to let a local AI agent see and click on a Mac: {app:voik}, {app:peekaboo}, {app:localdive}, {app:cowork-os}, {app:openskydive}, {app:vegaflow}, {app:lobsterai}, {app:cua} and {app:deskdive}. This list is for agents that use the Mac the way you do, with the screen, the pointer and the keyboard; for every system see the [computer-use agents list](/power-local-llm/best-local-computer-use-agents), and for agents that finish multi-step tasks in general see the [local AI agents list for Mac](/power-local-llm/best-local-ai-agents-for-mac). Platforms, licence, price and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged computer and browser agents.',
  audience: 'Mac users who want a local AI agent to see the screen and click and type in other apps, and who want to know each one’s macOS version, chip, permissions and approval settings',
  readTime: '9 min read',
  primaryTerm: 'local ai computer use agents for mac',
  targetKeywords: ['computer use agent mac', 'ai agent that controls my mac', 'local ai agent mac control screen', 'open source computer use agent mac', 'mac ai agent click and type', 'ollama computer use mac', 'macos accessibility ai agent', 'ai agent mac screen recording permission'],
  leadAnswerBlock: '**Start with Peekaboo, an MIT-licensed tool that lets an agent see and click Mac apps on macOS 15 or later, or localdive for a voice and text assistant on local Ollama models.** Agents can act in your accounts, so try them on a spare account first.',
  quickAnswer: {
    question: 'What is the best local AI agent to control a Mac?',
    answer: 'It depends on whether you bring your own coding agent or want a ready-made app, on your macOS version and chip, and on how much the agent may do without asking. Peekaboo suits a coding agent you already use, localdive is the voice and text assistant built around local Ollama models, CoWork OS and openSkydive are desktop apps, and Vegaflow is the voice agent with a built-in model for macOS 26.',
    bullets: [
      'A coding agent you already use should see and click Mac apps: Peekaboo (MIT, macOS 15 or later). For background control: Cua Driver (MIT, macOS 14 or later).',
      'A voice and text assistant on local Ollama models: localdive (Apache-2.0). A desktop app with approval profiles: CoWork OS (MIT).',
      'A task you speak or type, in an alpha app for Apple silicon: openSkydive (Apache-2.0). macOS 26 with a built-in on-device model: Vegaflow.',
      'An Intel Mac: DeskDive (open-source Rust tool) and LobsterAI (MIT) list Intel builds.',
      'Before you start: grant Screen Recording and Accessibility only to an app you installed from the maker’s own page, try a spare account first and keep an approval step on.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac agents are picked by whether you bring your own agent or use an app, by macOS version, chip and permissions, and by how they ask before acting, with platforms, price and licence read from each app’s directory record.',
    plain: 'A computer-use agent looks at the screen or at the accessibility information of a window, decides what to do and then moves the pointer and types for you. On a Mac this needs permissions such as Screen Recording and Accessibility, which you grant in System Settings. “Local” here means the agent software runs on your own Mac, while the model it asks may run on your Mac or on a hosted service, so check the Runs column.',
    items: [
      'A coding agent you already use: {app:peekaboo} (Mac only) or {app:cua} (background control, for developers); {app:deskdive} has Apple silicon and Intel builds.',
      'A ready-made assistant: {app:localdive} (voice and text, local Ollama models), {app:cowork-os} (approval profiles), {app:openskydive} (alpha) and {app:lobsterai}.',
      'macOS 26 on Apple silicon with a built-in on-device model: {app:vegaflow}.',
      'Permissions: Screen Recording and Accessibility are the two the makers name most; grant them only to an app you installed from the maker’s own page, and try a spare account first.',
      'Operating apps by voice with your own Ollama model or cloud key: {app:voik} (closed source, paid after 7 days).',
      'Browser-only agents, general task agents and MCP servers have their own lists: see the [computer-use agents list](/power-local-llm/best-local-computer-use-agents), the [local AI agents list for Mac](/power-local-llm/best-local-ai-agents-for-mac) and the [MCP servers list for Mac](/power-local-llm/best-local-mcp-servers-for-mac).',
    ],
  },
  which: {
    title: 'Pick by Who Does the Clicking, Then by macOS Version and Chip',
    text: '**Decide first whether you bring your own agent or want a ready-made app, then check your macOS version and chip.** This page covers the Mac only; the [computer-use agents list](/power-local-llm/best-local-computer-use-agents) covers every system, and each line below names the app to try first.',
    items: [
      '**A coding agent you already use should see and click Mac apps:** {app:peekaboo}, or {app:cua} for background control. **An Intel Mac:** {app:deskdive} or {app:lobsterai}.',
      '**A voice and text assistant on local Ollama models, with a mode that only points:** {app:localdive}.',
      '**A desktop app with approval profiles and background control of Mac apps:** {app:cowork-os}. **An alpha app you speak or type to, with an ask-before-every-click setting:** {app:openskydive}.',
      '**macOS 26 on Apple silicon, with an on-device model built in:** {app:vegaflow}.',
      '**A browser only:** the [computer-use agents list](/power-local-llm/best-local-computer-use-agents) has the browser picks, and {app:nanobrowser} is its free Chrome and Edge pick.',
      '**You want to speak a task and choose the model yourself, including a local Ollama model:** {app:voik}.',
      '**Another job or system:** the [computer-use agents list](/power-local-llm/best-local-computer-use-agents) covers every system, and there are lists for [terminal coding agents](/power-local-llm/best-local-terminal-coding-agents) and [personal assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'peekaboo',
      role: 'Mac-Only Toolkit That Lets an Agent See and Click Mac Apps',
      bestFor: 'Coding agent, macOS 15 or later',
      why: '**Peekaboo is an MIT-licensed macOS command-line tool, menu-bar app and MCP server that lets an agent see a window, pick an element and click or type in it.** Its [README](https://github.com/openclaw/peekaboo) says the released CLI and app need macOS 15 or later, lists Homebrew, a signed DMG and npm as install routes, and says the menu-bar app walks you through the permissions. The [permissions guide](https://github.com/openclaw/peekaboo/blob/main/docs/permissions.md) names Screen Recording and Accessibility, with an optional Event Synthesizing permission for background keyboard input.',
      skip: 'Skip it if you want a local model without a setting: the [provider docs](https://github.com/openclaw/peekaboo/blob/main/docs/providers.md) list Ollama and LM Studio but say new generated configurations select hosted models. The README says its optional HTTP transport is off by default and that any local program with the token can control the desktop, and the permissions guide warns that a Homebrew upgrade can change the path of the binary you enabled.',
    },
    {
      slug: 'localdive',
      role: 'Voice and Text Assistant on Local Ollama Models With a Point-Only Mode',
      bestFor: 'Local Ollama models, voice, no account',
      why: '**localdive is an Apache-2.0 assistant that listens or reads what you type, looks at the screen and either points at the right control or clicks and types.** Its [README](https://github.com/EschatiaLabs/localdive) says the default profiles run through Ollama, Show me mode only points and never clicks, and there is no telemetry and no account. It installs with Homebrew or npm and needs Python 3.11 or newer, and its [install guide](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md) names Screen & System Audio Recording and Accessibility, plus Microphone for voice.',
      skip: 'Skip it if you want a double-click app: setup is a terminal install plus Ollama on the same Mac, and the install guide says each macOS permission belongs to the app that starts localdive, such as Terminal or your MCP client. The README says risky actions need confirmation unless you start it with --yolo or --allow-risky, names no minimum macOS version and says a remote model endpoint changes where your screenshots go.',
    },
    {
      slug: 'cowork-os',
      role: 'Desktop Agent With Approval Profiles and Background Control of Mac Apps',
      bestFor: 'Desktop app, approval profiles',
      why: '**CoWork OS is a free, MIT-licensed desktop agent for macOS and Windows that works with local or cloud models.** Its [README](https://github.com/CoWork-OS/CoWork-OS) says the Mac install script needs Apple silicon and macOS 13 or newer (an npm install on Node.js 24 also covers Intel Macs), local models run through Ollama or LM Studio, and background app control on macOS operates an app’s window without taking the pointer or the clipboard. The default access profile, Ask for approval, stops and asks before actions that leave the workspace, such as sending or network access.',
      skip: 'Skip it if you expect a notarized installer: the README says releases are not notarized by Apple, so a browser-downloaded DMG needs Open Anyway under Privacy & Security. The README and [the maker’s site](https://www.coworkosapp.com) do not name the macOS permissions it asks for, so read the first-run prompts, and the live voice session on macOS is off by default.',
    },
    {
      slug: 'openskydive',
      role: 'Free Alpha Desktop App You Speak or Type To, With an Ask-Before-Every-Click Setting',
      bestFor: 'Spoken or typed task, ask-every-click option',
      why: '**openSkydive is a free, Apache-2.0 desktop app in which an agent clicks and types through your apps from a spoken or typed task.** Its [README](https://github.com/ThinkFlowLab/openSkydive) lists a DMG for macOS 14 or later on Apple silicon, names Accessibility and Screen & System Audio Recording, works with Ollama and LM Studio and needs no account. It says the agent tries to ask before sending, deleting or paying but misses some, and points to an Ask before every click or keystroke setting for stricter control, with Esc twice to stop a task.',
      skip: 'Skip it if you want a stable release or an Intel Mac: the README labels the release alpha and lists only an Apple silicon Mac build. It says macOS may block the app and describes an Open Anyway step, and its cloud voice option sends speech to the provider even when the task model is local.',
    },
    {
      slug: 'vegaflow',
      role: 'Voice Agent for macOS 26 With a Built-In On-Device Model',
      bestFor: 'macOS 26, Apple silicon, voice',
      why: '**Vegaflow is a voice agent for the Mac: you speak, and it opens apps, clicks, types, scrolls and searches.** [The maker’s site](https://vegaflow.dev) says it needs macOS 26 or later and Apple silicon, is notarized by Apple and ships a built-in on-device model with no API key, and you can add your own provider key or an Ollama or OpenAI-compatible server. It says sending, paying or deleting waits for your OK, and that pressing Esc twice or moving the mouse stops it.',
      skip: 'Skip it if you run an older macOS or an Intel Mac, because the site lists macOS 26 on Apple silicon, or if you need open-source code, since the site states no open-source licence. The site says it goes online to sign you in and does not list a price or the macOS permissions it asks for, so check both before you rely on it.',
    },
    {
      slug: 'lobsterai',
      role: 'Desktop Agent With GUI Automation on Apple Silicon and Intel Macs',
      bestFor: 'Intel and Apple silicon, in-app browser',
      why: '**LobsterAI is an MIT-licensed desktop agent from NetEase Youdao that, per its [README](https://github.com/netease-youdao/LobsterAI), runs on macOS 13 or later on Apple silicon and Intel and operates native apps with desktop GUI automation.** The README also describes an in-app browser the agent can drive, permission presets (read-only, workspace-write and full access), inline approvals and your own keys or local Ollama or LM Studio models.',
      skip: 'Skip it if you want no sign-in: the README says built-in models are available after sign-in, and you can bring your own keys instead. It does not say which macOS permissions the GUI automation asks for or how its installers are signed, so read the first-run prompts before you allow anything.',
    },
    {
      slug: 'cua',
      role: 'Background Desktop Driver for Developers Who Bring Their Own Agent',
      bestFor: 'Developers, background control',
      why: '**Cua Driver is an open-source (MIT) tool that lets an agent you bring operate native Mac apps and browsers, through a command line, MCP or SDKs.** Per its [docs](https://cua.ai/docs/cua-driver) it needs macOS 14 or later, asks you to allow Accessibility and Screen Recording once and, where the app and system support it, works in the background so you can keep using your mouse and keyboard. A [guide](https://cua.ai/docs/cua-driver/guides/local-models) covers a model on your own machine through Ollama or llama.cpp.',
      skip: 'Skip it if you want prompts from the first click: per the [permission guide](https://cua.ai/docs/cua-driver/guides/permissions), the default standard mode lets observing, clicking and typing run without prompts, and unrestricted mode bypasses its approval checks and is meant for disposable machines. The [operate guide](https://cua.ai/docs/cua-driver/guides/operate) says usage telemetry is on by default and can be switched off with a command.',
    },
    {
      slug: 'deskdive',
      role: 'Small Rust Tool With Apple Silicon and Intel Builds and a Local Confirm Prompt',
      bestFor: 'Intel Mac, coding agents',
      why: '**DeskDive is an open-source Rust tool, under MIT or Apache-2.0, that lets a model or a coding agent see the screen and use the mouse and keyboard on macOS, Windows and Linux.** Its [README](https://github.com/lymvista/DeskDive) lists Apple silicon and Intel archives, an install script and the Screen Recording and Accessibility permissions, and names Ollama as a backend. In its standard mode, risky steps wait for a click on a local confirm prompt that MCP tools cannot approve.',
      skip: 'Skip it if you want a signed app: the README says the macOS builds are unsigned and not notarized yet, and asks you to verify the checksums and clear the quarantine flag yourself. It ships no model, so you connect your own, and per the README moving the mouse or pressing a key pauses automation.',
    },
    {
      slug: 'voik',
      role: 'Voice Agent That Works With Your Own Ollama Model or Cloud Key',
      bestFor: 'Voice control, own model or key',
      why: '**Voik is a closed-source voice agent for macOS 14 or later on Apple silicon that opens apps, clicks and types when you ask.** Its [website](https://voik.app/) says you can use a Voik plan, your own cloud key or a local model through Ollama or a compatible program, and that it is built to ask before it sends, deletes or publishes.',
      skip: 'Skip it if you want free or open-source software: with your own AI it is paid after 7 free days. The maker says it is an early version that can make mistakes and miss a risky button, and it is not offered in some countries, including China and Russia.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by macOS Version, Permissions, Who Does the Clicking and What It May Do Without Asking',
    items: [
      '**Check your macOS version and chip first.** The makers state their own limits: Peekaboo needs macOS 15 or later, Cua Driver and openSkydive macOS 14 or later, CoWork OS macOS 13 or later on Apple silicon, LobsterAI macOS 13 or later on Apple silicon and Intel, and Vegaflow macOS 26 on Apple silicon.',
      '**Expect the permission prompts.** Peekaboo, localdive, Cua Driver, DeskDive and openSkydive name Screen Recording, shown as Screen & System Audio Recording in newer macOS, and Accessibility, and localdive adds Microphone for voice. Peekaboo and localdive say the permission goes to the app that starts the tool, such as your terminal.',
      '**Choose who does the clicking.** Peekaboo, Cua Driver and DeskDive are tools you connect to an agent over MCP or a command line, and Peekaboo also has an agent command of its own; localdive, CoWork OS, openSkydive, Vegaflow and LobsterAI are apps with an agent built in.',
      '**Check where the model runs.** The agent software runs on your Mac but sends what it sees to a model: a hosted model receives screenshots or screen text, while a local Ollama or LM Studio model handles the request on your own computer; what else an app sends online depends on the app and its settings. localdive’s default profiles use Ollama, Vegaflow ships a built-in on-device model, Peekaboo’s new configurations select hosted models, and the Runs column shows Local or Hybrid.',
      '**Look at the approval setting and the stop key before the first task.** localdive, openSkydive and Vegaflow describe pressing Esc twice to stop, DeskDive uses a local confirm prompt for risky steps, CoWork OS asks by default before actions that leave its workspace, and Cua Driver’s default mode lets input run without prompts. No setting catches every step, and openSkydive’s README says its agent misses some.',
      '**Check how the installer is signed.** Vegaflow’s site says it is notarized by Apple and Peekaboo’s README names a signed DMG, while the CoWork OS and DeskDive READMEs say their macOS builds are not notarized and openSkydive’s README describes an Open Anyway step. An app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac Computer and Browser Agents in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged computer and browser agents and whose record lists Mac under platforms. It also contains browsers and browser extensions that agents work in, desktop assistants that do many other jobs and tools that run code from a terminal, so read the review before you pick from it. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so the table and the facts lines match the record. A licence named here covers the app itself; the models an app uses carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the macOS versions, chips and permissions they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about success rates, speed or how often an agent clicks the right thing.',
      'An app is only listed with its own PromptQuorum review, and apps with no update for more than three months are not picked and carry a warning in the table. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Letting an agent act in your main accounts and files on day one.** Grant only the permissions the task needs, try it on a test account or a separate user on the Mac, and read what the agent plans to do before you approve it. These are general precautions, not security advice, and permissions, sandboxes and approval steps limit what an agent can do but are no guarantee.',
      '**Granting Screen Recording and Accessibility to the wrong app.** The permission belongs to the app that starts the tool: Peekaboo’s permissions guide and localdive’s install guide say to enable the terminal, editor or client that launches it. Peekaboo’s guide also warns that a Homebrew upgrade can change the path of the binary you enabled, so install only from the maker’s own page or an entry you trust.',
      '**Assuming an approval step catches everything.** openSkydive’s README says its agent tries to ask before sending, deleting or paying and misses some, and Cua Driver’s default mode lets input run without prompts.',
      '**Trusting what the agent reads on screen.** Text in a window or on a page can try to steer an agent: localdive’s README says screen text is treated as untrusted and cannot authorize a new task, while Cua’s permission guide says its unrestricted mode gives no protection against prompt injection.',
      '**Assuming “local” means the model is local too.** The agent can run on your Mac while the model is hosted: Peekaboo’s new configurations select hosted models, openSkydive’s cloud voice sends speech to its provider even when the task model is local, and localdive says a remote model endpoint changes where screenshots go. Name a local model and check the Runs column.',
      '**Installing a build macOS will not vouch for.** The CoWork OS and DeskDive READMEs say their macOS builds are not notarized, so macOS may block them until you approve them in Privacy & Security. Check the checksums the maker publishes, as DeskDive’s README asks, and download only from the maker’s own page.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI agent to control a Mac?', a: 'It depends on who does the clicking and on your Mac. Peekaboo is for a coding agent you already use, localdive is the voice and text assistant built around local Ollama models, CoWork OS and openSkydive are desktop apps, Vegaflow is the voice agent with a built-in model for macOS 26, and DeskDive and LobsterAI list Intel builds. The picks above give the reason for each.' },
      { q: 'Which macOS permissions do these agents need?', a: 'Peekaboo, localdive, Cua Driver, DeskDive and openSkydive name Screen Recording, which Peekaboo’s guide calls Screen & System Audio Recording on macOS 15 and later, and Accessibility. localdive adds Microphone for voice, and Peekaboo lists an optional Event Synthesizing permission for background keyboard input. The Vegaflow site and the CoWork OS README do not list the permissions, so read their first-run prompts, and grant each permission only to an app you installed from the maker’s own page. Voik’s site names Microphone, Speech Recognition and Accessibility.' },
      { q: 'Is it safe to let an AI agent control my Mac?', a: 'It depends on the app, the permissions you grant and your settings, and no app removes the risk: an agent can act in the accounts and apps it can see, and text on screen can try to steer it. Use a test account or a separate user, grant only the permissions the task needs, keep an approval step on and back up what you cannot replace. These are general precautions drawn from the makers’ own documentation, not security advice, and PromptQuorum did not test how any pick behaves.' },
      { q: 'Do these agents work on an Intel Mac?', a: 'Some do. DeskDive lists Apple silicon and Intel archives and the LobsterAI README lists macOS 13 or later on Apple silicon and Intel, while CoWork OS says its Mac installer is for Apple silicon and an npm install on Node.js 24 also covers Intel Macs. openSkydive and Vegaflow list Apple silicon, and the Peekaboo and Cua Driver pages read for this list name no chip, so check them before you install. Voik’s website lists Apple silicon only.' },
      { q: 'Can an agent work in the background while I keep using my Mac?', a: 'Three makers describe it. Peekaboo says it uses background input when it can resolve the target app, Cua Driver says background delivery lets agents work without moving your pointer or taking focus where the app and system support it, and CoWork OS describes background app control on macOS that pauses while you use that app. Some apps only work while in front, per Cua’s docs, and the other pages read for this list do not describe a background mode.' },
      { q: 'Which of these run with a model on my own Mac?', a: 'localdive’s default profiles run through Ollama, openSkydive works with Ollama and LM Studio, CoWork OS works with Ollama and LM Studio, DeskDive names Ollama as a backend, Peekaboo’s provider docs list Ollama and LM Studio, Cua has a guide for Ollama or llama.cpp, and Vegaflow ships a built-in on-device model. LobsterAI’s README says you can bring local Ollama or LM Studio models. Local models need enough memory: openSkydive’s README suggests a 64k context window if memory allows and Cua’s guide advises at least 64K, and a hosted model receives what the agent sees. Voik’s site says it can use a local model through Ollama or a compatible program.' },
      { q: 'What is the difference between a computer-use agent and a browser agent?', a: 'A browser agent works inside web pages, a computer-use agent uses the screen, pointer and keyboard in any app, and a general agent such as those on the [local AI agents list for Mac](/power-local-llm/best-local-ai-agents-for-mac) works through files, a shell and connected accounts. Many apps do more than one: LobsterAI has an in-app browser the agent can drive, and Cua Driver covers native apps and browsers. For a browser-only agent see the [computer-use agents list](/power-local-llm/best-local-computer-use-agents).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'Permission and install notes: the [Peekaboo permissions guide](https://github.com/openclaw/peekaboo/blob/main/docs/permissions.md), the [localdive install guide](https://github.com/EschatiaLabs/localdive/blob/main/docs/install.md) and the [Cua Driver permission guide](https://cua.ai/docs/cua-driver/guides/permissions).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and autonomous agents side by side.',
      '[Best Local AI Computer and Browser Agents](/power-local-llm/best-local-computer-use-agents): the parent list for browser, desktop and phone agents on every system.',
      '[Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac) and [Best Local AI Agents](/power-local-llm/best-local-ai-agents): the neighbour lists for agents that finish multi-step tasks; this page is for agents that use the screen.',
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best MCP Servers and Skills for Local AI on Mac](/power-local-llm/best-local-mcp-servers-for-mac): the neighbour lists for coding agents in a terminal and for the MCP servers they connect to.',
      '[Best Local AI Personal Assistants for Mac](/power-local-llm/best-local-ai-personal-assistants-for-mac): the neighbour list for assistants that handle mail, notes and calendars.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Computer use', 'macOS', 'AI agents'],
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
  slug: 'best-local-computer-use-agents-for-mac',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-computer-use-agents',
  roundup: { cats: ['computer-browser-agents'], plat: 'mac', exclude: ['loci-ai', 'nativemind', 'observer-ai', 'phone-harness', 'sentient-os'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
