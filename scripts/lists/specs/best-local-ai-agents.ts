import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-agents/de'
import { copy as fr } from './best-local-ai-agents/fr'
import { copy as ja } from './best-local-ai-agents/ja'
import { copy as zh } from './best-local-ai-agents/zh'
import { copy as es } from './best-local-ai-agents/es'
import { copy as pt } from './best-local-ai-agents/pt'
import { copy as ar } from './best-local-ai-agents/ar'
import { copy as ko } from './best-local-ai-agents/ko'

// List #4 (wave 1): local AI agents. Question answered: "which local AI agent app should I pick to let AI do multi-step tasks on my own computer or server?"
// Autonomous task agents only. Personal assistants (mail, notes), terminal coding agents, browser and computer-control agents and MCP servers are separate lists.
export const en: ListCopy = {
  title: 'Best Local AI Agents: 12 Picks for Multi-Step Tasks and Automation',
  seoTitle: 'Best Local AI Agents: 12 Picks for Tasks and Automation',
  metaDescription: 'Twelve local AI agents that do multi-step tasks on your computer or server: Kruvo, Abu, Eigent, Agent Zero, Capka and more. Platforms, price, licence.',
  twitterDescription: 'Which local AI agent should you pick? Twelve apps for multi-step tasks on your computer or server, with platforms, price, licence and the approval and sandbox behaviour the makers document.',
  intro: 'Twelve apps cover most ways to let a local AI agent do multi-step tasks on your own computer or server: {app:ragleap-core}, {app:sandboxd}, {app:penguinharness}, {app:voik}, {app:kruvo}, {app:abu}, {app:eigent}, {app:local-by-base-compute}, {app:agenvoy}, {app:agent-zero}, {app:capka} and {app:deerflow}. This list tells you which one to pick, where it runs and how much it may do on its own. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged autonomous agents.',
  audience: 'People who want an agent that carries out multi-step tasks on their own computer or server, and want to know what each one may touch',
  readTime: '9 min read',
  primaryTerm: 'local ai agents',
  targetKeywords: ['best local ai agents', 'local ai agent', 'best local ai agent', 'self-hosted ai agent', 'open source local ai agent', 'free local ai agents', 'local ai agent that can use my pc', 'autonomous ai agent local'],
  leadAnswerBlock: '**Start with a desktop agent that asks before it acts: Kruvo on Windows, macOS or Linux, or open-source Abu. Eigent suits teams of agents, Local by Base Compute open models, and Agent Zero, Capka, DeerFlow and Agenvoy servers. Based on the makers’ documentation; PromptQuorum did not run these agents.**',
  quickAnswer: {
    question: 'What is the best local AI agent?',
    answer: 'It depends on where the agent should run and how much it may do on its own. Kruvo and Abu are the desktop picks that ask first, Eigent splits a job between agents, and Local by Base Compute runs open models on your own computer. Agent Zero, Capka, DeerFlow and Agenvoy run on a server or in a terminal.',
    bullets: [
      'Desktop agent that asks first: Kruvo (free to start, closed source) on Windows, macOS and Linux; Abu (free app, Apache-2.0) on Mac and Windows.',
      'A team of agents: Eigent (free to start, Apache-2.0). Open models on your own computer: Local by Base Compute (closed source; the maker says no account and no per-token cost).',
      'On a server or in a terminal: Agent Zero (free, MIT), Capka (free, AGPL-3.0), DeerFlow (free, MIT) and Agenvoy (free, AGPL-3.0).',
      'Agents can run commands and change files, so start in one test folder and read each app’s approval and sandbox settings first.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Twelve local AI agents are picked by where they run and how much they may do on their own, with price, platforms and licence read from each app’s directory record.',
    plain: 'A local AI agent takes a goal, plans the steps, uses tools such as files, a shell or a browser and keeps going until the job is done, which a chat window does not. “Local” means the app runs on your own computer or server and can use a model you host. Many also offer hosted models, so check the Runs column.',
    items: [
      'Desktop agents that ask first: {app:kruvo} (Windows, macOS, Linux) and {app:abu} (Mac, Windows).',
      'A team of agents: {app:eigent}. Open models on your own computer: {app:local-by-base-compute}.',
      'Server or terminal: {app:agent-zero} and {app:capka} in Docker, {app:deerflow} for long jobs, {app:agenvoy} for schedules.',
      'Before you connect real files or accounts, read each app’s approval and sandbox settings.',
      'Operating apps by voice with your own Ollama model or cloud key: {app:voik} (closed source, paid after 7 days).',
      'Coding agents, browser agents and personal assistants are separate jobs; the code guide and the assistants list cover them.',
      'Building your own agents on a model you choose: {app:penguinharness}.',
      'Scheduled agents and small apps, each in its own container: {app:sandboxd}.', 'Document answers and approval-gated assistants on your own server: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by where the agent should run, then by how much it may do on its own.** Each line names the app to try first.',
    items: [
      '**A desktop agent that asks before it acts, on Windows, macOS or Linux:** {app:kruvo}. **Open source, on a Mac or Windows PC:** {app:abu}.',
      '**One agent or a team working on your files, a browser and a terminal:** {app:eigent}.',
      '**Open models running on your own computer, with a team of agents:** {app:local-by-base-compute}.',
      '**Scheduled tasks from a terminal or a web dashboard:** {app:agenvoy}. **A general agent in Docker with its own Linux desktop:** {app:agent-zero}.',
      '**Finished documents from a Linux server:** {app:capka}. **Long research and writing jobs split among sub-agents:** {app:deerflow}.',
      '**Mail, notes or a home assistant:** see the [personal assistants list](/power-local-llm/best-local-ai-personal-assistants). Agents that write code in a terminal are covered in [Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared); browser-control agents are a separate job.',
      '**You want to speak a task and choose the model yourself, including a local Ollama model:** {app:voik}.',
      '**Your own agents with browser and desktop control:** {app:penguinharness}.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-agents-for-mac), [Windows](/power-local-llm/best-local-ai-agents-for-windows) and [open-source agents](/power-local-llm/best-local-ai-agents-open-source).',
      '**Agents and small apps that each run in their own Docker container:** {app:sandboxd}.', '**Document answers plus actions you approve, on your own server:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'kruvo',
      role: 'Desktop Agent That Asks Before It Acts',
      bestFor: 'A desktop agent for one folder',
      why: '**Kruvo is a free-to-start, closed-source desktop app that works in a folder you choose and asks for approval before sensitive actions.** It runs on Windows, macOS and Linux, and you connect your own provider key or Ollama; the maker says the local app is free and needs no Kruvo account. It also connects to tools such as GitHub, Slack and Gmail and can run scheduled local automations while the app is open.',
      skip: 'Skip it if you need open-source code: the maker’s [release repository](https://github.com/pvaz/kruvo-releases) says the product source is kept in a private repository. The maker’s [download page](https://kruvo.ai/download) says the Windows installers are not code-signed and the macOS builds are not notarised, so your system may show a security warning when you install.',
    },
    {
      slug: 'abu',
      role: 'Open-Source Desktop Agent With Permission Modes',
      bestFor: 'Mac or Windows desktop tasks',
      why: '**Abu is a free, Apache-2.0 desktop agent for macOS and Windows that plans a task, reads files, runs commands and writes the result.** You connect Ollama, a cloud provider or a compatible custom endpoint. Its README lists three permission modes, with Request Approval as the default and Full Autonomy as the one that runs nearly everything without asking.',
      skip: 'Skip it on Windows if you need commands confined to a folder: the README says Windows has no OS-enforced sandbox, while macOS has one. It is an individual developer’s project according to its disclaimer, and its README says an Enterprise edition requires a licence.',
    },
    {
      slug: 'eigent',
      role: 'Agent Workspace With a Team of Agents',
      bestFor: 'Splitting a job between agents',
      why: '**Eigent is an Apache-2.0 desktop workspace where one agent or a team of agents works on your files, a browser and a terminal, and you approve the actions they ask to take.** It connects to Ollama, vLLM, SGLang, LM Studio or llama.cpp, supports MCP tools and skills, and can start tasks on a schedule or by webhook. Installers exist for macOS, Windows and Linux, and it is free with your own keys or local models; paid plans add task credits for hosted models.',
      skip: 'Skip it if you want a desktop app with no account: the quick start says to sign in after opening the downloaded app, and the setup without a cloud account is built from source with Docker. According to the 1.0.12 release notes there is no screen yet to review or remove “Always allow” rules.',
    },
    {
      slug: 'local-by-base-compute',
      role: 'Team of Agents on Open Models, on Your Computer',
      bestFor: 'Models running on your own machine',
      why: '**Local is a closed-source desktop app with a manager and a team of agents that, according to the vendor, run open models on your own computer.** It installs its own inference server and recommends models that fit your memory, and each agent asks before it acts unless you set an app to always act. It runs on Apple silicon Macs, Windows x64 and Linux, and the vendor says it needs no account and charges no per-token fee.',
      skip: 'Skip it if you want open-source code or a mature project: the app is distributed from a [releases-only GitHub repository](https://github.com/basecompute/local-releases) with no licence file, so the directory lists it as closed source, and its release notes show a version below 1.0. According to its [FAQ](https://www.basecompute.co/local), web search goes through a third-party service and cloud models are optional, so some requests can leave the computer, and its [release notes](https://github.com/basecompute/local-releases/releases/tag/v0.2.1) say the Mac’s Mail, Calendar, Notes and Reminders connectors are not yet available on Linux and Windows.',
    },
    {
      slug: 'agenvoy',
      role: 'Terminal Agent With Schedules and a Sandbox',
      bestFor: 'Scheduled tasks from the terminal',
      why: '**Agenvoy is a free, AGPL-3.0 agent that runs as a single Go binary on your own machine, with a terminal interface, a web dashboard, schedules, memory and sandboxed tools.** It works with Ollama, LM Studio or cloud providers and can also be reached through Telegram and Discord. One install command covers macOS and Linux, and Windows runs it inside WSL.',
      skip: 'Skip it if you want a Windows app or a point-and-click installer. The README warns that small local models call tools unreliably, and the agent can still run commands on your computer, so review what you approve.',
    },
    {
      slug: 'agent-zero',
      role: 'Self-Hosted Agent With Its Own Linux Desktop',
      bestFor: 'A general agent in Docker',
      why: '**Agent Zero is a free, MIT-licensed agent that runs in a Docker container, where it gets its own Linux desktop and a browser it can drive.** It can hand work to subordinate agents, and its [README](https://github.com/agent0ai/agent-zero) describes a launcher app for macOS, Windows and Linux that guides you through Docker setup. The README says you need a provider API key, an AI account or a local model server.',
      skip: 'Skip it if you do not want to run Docker or want an app that acts directly on your files: its [quick start](https://github.com/agent0ai/agent-zero/blob/main/docs/quickstart.md) says the agent normally works inside its container and lists optional ways to give it access to host files. Whether anything leaves your computer depends on the model you configure.',
    },
    {
      slug: 'capka',
      role: 'Self-Hosted Agent That Returns Finished Files',
      bestFor: 'Reports and documents from a server',
      why: '**Capka is a free, AGPL-3.0 agent you host on your own Linux server: you attach files, describe the result and get documents back.** Each chat or project gets its own sandbox, and its [security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md) say the sandbox has no network access until an administrator switches it on. It works with Ollama, OpenRouter, Anthropic or any OpenAI-compatible endpoint.',
      skip: 'Skip it if you want a desktop or phone app, because it is a web app installed on a Linux server with Docker. The maker’s [site](https://capka.app) calls it a solo open-source project, and its security notes say the only way to make a container escape not equal host root is to run the Docker daemon rootless.',
    },
    {
      slug: 'deerflow',
      role: 'Long-Task Agent Harness With Sub-Agents',
      bestFor: 'Long research and writing jobs',
      why: '**DeerFlow is a free, MIT-licensed, self-hosted workspace where a lead agent splits long tasks among sub-agents that search, write files and run code in sandboxes.** You run it with Docker on your own machine or server and open it in a browser. Its README says it works with any model behind an OpenAI-compatible API, and its [example configuration](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) includes Ollama and vLLM entries.',
      skip: 'Skip it if you want a quick desktop install or approval switched on from the start: setup is a developer task, and the documentation says approval of tool calls is off by default. Its security guide assumes a trusted local environment, so do not expose it to a network without the measures it lists.',
    },
    {
      slug: 'voik',
      role: 'Voice Agent That Works With Your Own Ollama Model or Cloud Key',
      bestFor: 'Voice control, own model or key',
      why: '**Voik is a closed-source voice agent for macOS 14 or later on Apple silicon that opens apps, clicks and types when you ask.** Its [website](https://voik.app/) says you can use a Voik plan, your own cloud key or a local model through Ollama or a compatible program, and that it is built to ask before it sends, deletes or publishes.',
      skip: 'Skip it if you want free or open-source software: with your own AI it is paid after 7 free days. The maker says it is an early version that can make mistakes and miss a risky button, and it is not offered in some countries, including China and Russia.',
    },
    {
      slug: 'penguinharness',
      role: 'Open Agent Workbench for Your Own or Cloud Models',
      bestFor: 'Building and running your own agents',
      why: '**PenguinHarness is a free, Apache-2.0 workbench that, according to [its maker](https://github.com/Prism-Shadow/penguin-harness), runs AI agents with plugins, MCP servers, editable memory and scheduled tasks.** Agents can operate a browser and desktop programs. It ships as a desktop app for Mac, Windows and Linux, a web app and a command line, with cloud models or a server you run.',
      skip: 'Skip it if you need a published privacy policy or a stable release: PromptQuorum found no privacy policy on the maker’s site or repository (read on 2 January 2027), and the security policy says the project is before version 1.0. Agents can run commands, so check the sandbox and permission mode first. A cloud model receives your prompts and the files an agent reads.',
    },
    {
      slug: 'sandboxd',
      role: 'Self-Hosted Agents and Apps in Separate Containers',
      bestFor: 'Agents and small apps in containers',
      why: '**sandboxd is a free, MIT-licensed tool that, according to its [README](https://github.com/tastyeffectco/sandboxd), runs AI agents and builds apps in separate containers on your own computer or server.** Agents can run jobs on a schedule, and you can connect Ollama, LM Studio or other compatible endpoints. The one-command install needs Docker with Compose and git, and there are desktop preview builds for macOS and Windows.',
      skip: 'Skip it if you do not want Docker or need a locked-down setup out of the box: the README says API authentication is off by default and the isolation is by containers, not virtual machines. The engine mounts the Docker socket, self-hosted installs send anonymous telemetry unless you switch it off, and the project calls its desktop builds unsigned previews.',
    },
    { slug: 'ragleap-core', role: 'Self-Hosted Assistants That Act After Your Approval', bestFor: 'Document answers plus approved actions',
      why: '**RagLeap Core is MIT-licensed server software that, according to its README, answers from your own documents and lets role-based AI assistants propose actions for your approval.** The [README](https://github.com/ragleap/ragleap-core) says autonomy is off by default, chat and embeddings can run locally with Ollama, and one command installs it with Docker.',
      skip: 'Skip it if you want a desktop app with a chat window: it runs in Docker, and the README says the dashboard has no chat screen yet. The default setup uses a cloud model, so choose Ollama at setup if text should stay on your server.' },
  ],
  table: {
    title: 'Comparison of the 12 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with where it should run.** A desktop app needs only an install, while a server or terminal agent needs Docker or a command line, and you must secure and update it yourself; each pick’s line names its interface.',
      '**Decide how much it may do on its own.** Check whether the app asks before it writes files, runs commands or uses your accounts, and whether you can switch that off; some ask by default, while DeerFlow’s documentation says tool approval is off until you enable it.',
      '**Look at what it can reach.** An agent can read files, run shell commands and use connected accounts, so check whether it is confined to a folder or a sandbox and whether that sandbox exists on your operating system; Abu’s README, for example, says Windows has no OS-enforced sandbox.',
      '**Check where the model runs and how capable it must be.** The Runs column shows Local or Hybrid, and a hybrid agent can send your text to a hosted model; Agenvoy’s README warns that small local models call tools unreliably, so plan for a capable model.',
      '**Plan the cost and the hardware.** Most picks are free or free to start, but a hosted model bills by use and a local model needs memory that fits it; the model you choose usually decides the hardware.',
      '**Check the update date, the licence and the maturity.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; licences range from MIT to AGPL-3.0, some apps are closed source, and several picks are early-stage or the work of one developer.',
    ],
  },
  all: {
    title: 'All {N} Local AI Agent Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged autonomous agents. The tag also covers coding agents, browser and computer-control agents, personal assistants, security scanners and agent frameworks whose main job is a different one, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README, security notes or release page. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well an agent finishes tasks or about its speed.',
      'An app is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”. This list leaves out coding agents, browser and computer-control agents, personal assistants, security scanners and agent-building frameworks, and picks agents that carry out a multi-step task on your own computer or server.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Giving an agent full access on day one.** Start with one test folder or a copy of your files and keep approvals on until you trust the results; Abu’s disclaimer says commands can damage data and the user is responsible.',
      '**Switching approvals off, or using a full-autonomy mode, on files you cannot replace.** Some apps run without asking by default or by design: DeerFlow’s documentation says tool approval is off until you enable it, and the docs of {app:dreamshift} say its agents run without permission prompts.',
      '**Assuming a sandbox protects you.** Sandboxes differ by app and by operating system: Abu’s README says Windows has no OS-enforced sandbox, and the [security documentation](https://heylinger.com/docs/security/data-and-privacy) of {app:linger} says its agents act with your authority on your computer, limited by approvals and not by a sandbox.',
      '**Leaving a self-hosted agent open on your network or the internet.** DeerFlow’s security guide assumes a trusted local environment and says an admin account is equivalent to code execution on the host, and Capka’s [security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md) say running the Docker daemon rootless is the only way to make a container escape not equal host root.',
      '**Expecting a small local model to finish a long task.** Agenvoy’s README says small local models call tools unreliably, and DeerFlow’s README says it performs best with models that have long context and reliable tool use; try a small job first.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI agent?', a: 'For most people, a desktop agent that asks before it acts: Kruvo on Windows, macOS or Linux, or Abu for open source on a Mac or Windows PC. Eigent fits a team of agents, Local by Base Compute fits open models on your own computer, and Agent Zero, Capka, DeerFlow and Agenvoy fit a server or a terminal. The right pick depends on where the agent should run and how much it may do on its own.' },
      { q: 'What is the difference between a local AI agent, a chatbot and an assistant?', a: 'A chatbot answers questions in a window. An agent takes a goal and works through the steps itself, using tools such as files, a shell or a browser, and an assistant is an agent focused on your mail, calendar or notes. If you only want to talk to a model, use a chat app; for mail and notes see the [personal assistants list](/power-local-llm/best-local-ai-personal-assistants).' },
      { q: 'Is it safe to let a local AI agent run commands on my computer?', a: 'It depends on the app and your settings, and no app removes the risk: an agent can read files, run commands and use connected accounts. According to their documentation, Kruvo, Local by Base Compute and Eigent ask before actions, Agenvoy runs commands in an operating-system sandbox with the network off unless you approve it, Capka gives each chat its own sandbox, DeerFlow has approval off by default and Abu has no OS-enforced sandbox on Windows; PromptQuorum has not checked these safeguards. Start in a test folder, keep approvals on and back up first.' },
      { q: 'What can a local AI agent access, and how do I limit it?', a: 'It can reach whatever you give it: a folder, a shell, a browser and, through connectors, accounts such as mail, GitHub or Slack. Limit it by choosing one working folder, setting each connector to read-only or ask-first where the app allows it, and avoiding “always allow” and full-autonomy modes until you trust the results. According to its vendor, Local by Base Compute, for example, lets you set each agent and connected app to read, act or ask first, and Abu’s README lists three permission modes.' },
      { q: 'How should I handle API keys for a local AI agent?', a: 'Where the provider allows it, use a separate key with a spending limit for each agent, and never paste a key that also protects other services. Agenvoy’s README says keys sit in the operating system keychain, and Kruvo’s privacy policy says model keys stay in a local store on your computer; these are the makers’ statements, and PromptQuorum has not checked them. A hosted model still receives the text, and sometimes screenshots, that you send it.' },
      { q: 'Can I run a local AI agent on my own server, and what hardware does it need?', a: 'Yes: Agent Zero and DeerFlow run in Docker, Capka needs a Linux server with Docker, and Agenvoy runs as one binary on macOS or Linux. Most picks state no fixed minimum because the model you choose decides it, and DeerFlow’s and Capka’s documentation list server sizes. If you connect a hosted model with your own key, the model work moves to that provider.' },
      { q: 'Does a local AI agent send my data anywhere?', a: 'It can. The Runs column shows Local or Hybrid; among the picks only Local by Base Compute is listed as Local, and even it offers optional cloud models and a web search that goes through a third party. A hybrid agent can use a hosted model, which receives the text you send it, and web search, chat channels and connected accounts send data to those services, so read the data section of an app’s review before you connect real files.' },
      { q: 'Do local AI agents cost money, and does PromptQuorum earn from these links?', a: 'Eleven of the twelve picks show a free or free-to-start price in the facts under each pick. Kruvo’s maker says the local app is free, Local by Base Compute’s maker says it has no account and no per-token cost, and the other nine carry open-source licences (MIT, Apache-2.0 or AGPL-3.0). A hosted model bills by use, a server costs money, and Kruvo and Eigent offer paid plans, while Abu’s README says its Enterprise edition requires a licence. PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission. Voik is closed source and, with your own AI, is paid after 7 free days.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README, security notes or release page, linked from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [Kruvo download page](https://kruvo.ai/download), [Local by Base Compute release notes](https://github.com/basecompute/local-releases/releases/tag/v0.2.1), [Agent Zero quick start](https://github.com/agent0ai/agent-zero/blob/main/docs/quickstart.md), [DeerFlow example configuration](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml), [Capka security notes](https://github.com/LyoSU/capka/blob/master/SECURITY.md) and [Linger security documentation](https://heylinger.com/docs/security/data-and-privacy).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and autonomous agents side by side.',
      '[Best Local AI Personal Assistants](/power-local-llm/best-local-ai-personal-assistants): the list for agents that work on your mail, notes and calendar.',
      '[Local AI Agents: What Actually Works](/power-local-llm/autonomous-local-agents-actually-work): what works and what still fails with agents that act on their own.',
      '[Best AI Agent Framework](/local-llms/best-ai-agent-framework): for developers who want to build their own agent instead of installing one.',
      '[Agentic AI Security: Identity and Access Controls](/power-local-llm/agentic-ai-security-identity-access): which access controls hold up when an agent has standing credentials and write access.',
      '[Local AI Agents Compared: Kinds, Platforms and Licences](/power-local-llm/local-ai-agents-compared): the topic guide that compares the kinds, platforms and licences of local AI agents side by side.',
      '[Local AI Agent Memory Compared: Kinds, Storage and Licences](/power-local-llm/local-ai-agent-memory-compared): the guide that compares the kinds, storage and licences of local AI agent memory side by side.',
      '[Local AI Multi-Agent Orchestration Compared: Kinds, Platforms and Licences](/power-local-llm/local-ai-multi-agent-orchestration-compared): the guide that compares the kinds, platforms and licences of local AI multi-agent orchestration side by side.',
      '[Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source): a separate list for open-source agents with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Local AI agents', 'Autonomous agents', 'Self-hosting'],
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
  slug: 'best-local-ai-agents',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['autonomous-agents'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
