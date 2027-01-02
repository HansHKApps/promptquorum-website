import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-mcp-servers/de'
import { copy as fr } from './best-local-mcp-servers/fr'
import { copy as ja } from './best-local-mcp-servers/ja'
import { copy as zh } from './best-local-mcp-servers/zh'
import { copy as es } from './best-local-mcp-servers/es'
import { copy as pt } from './best-local-mcp-servers/pt'
import { copy as ar } from './best-local-mcp-servers/ar'
import { copy as ko } from './best-local-mcp-servers/ko'

// List #5 (wave 1): MCP servers and skills. Question answered: "which MCP servers and skills should I pick to give my local AI tools and data access?"
// The setup how-to (local-ai-agents-with-mcp), the concept page (mcp-vs-api-explained) and the spec news page are different jobs; this list is the choice between servers and skill tools.
export const en: ListCopy = {
  title: 'Best MCP Servers and Skills for Local AI: 12 Picks for Files, Mail, Code and Browser',
  seoTitle: 'Best MCP Servers and Skills for Local AI: 12 Picks',
  metaDescription: 'Twelve MCP servers and skill tools for local AI: ToolHive, QMD, LocalMCP, Basic Memory, Codanna and more. What each reaches, platforms, licence.',
  twitterDescription: 'Which MCP servers and skills should you pick for local AI? Twelve tools for notes, Mac mail, code, memory, browser and skill checks, with price, platforms and licence.',
  intro: 'Twelve tools cover the main ways to give a local AI app access to your notes, Mac data, code, browser and memory, and to check the skills it loads: {app:respectaso}, {app:wigolo}, {app:caretaky}, {app:tabroost}, {app:qmd}, {app:localmcp}, {app:basic-memory}, {app:codanna}, {app:browser-mcp}, {app:toolhive}, {app:ecc} and {app:skillspector}. This list tells you which one to pick for what your AI tool needs to reach. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged MCP servers and skills. {app:respectaso} is the pick for app store keywords: its MCP server needs paid Pro, runs only on a Mac and fetches store data over the network.',
  audience: 'People who run a local AI app or a coding agent and want to give it access to their files, notes, Mac data, code, browser or memory, and to check the skills it loads',
  readTime: '10 min read',
  primaryTerm: 'best mcp servers for local ai',
  targetKeywords: ['best mcp servers', 'mcp servers for local ai', 'local mcp servers', 'mcp servers for ollama', 'mcp server for claude code', 'agent skills security', 'mcp server list'],
  leadAnswerBlock: '**Pick by the access you need: QMD for notes and documents, LocalMCP for Mac mail and calendar, Codanna for code, Basic Memory for memory, Browser MCP for your signed-in browser. ToolHive runs servers in containers. Scanning skills with SkillSpector is not a sandbox.**',
  quickAnswer: {
    question: 'Which MCP servers should I pick for local AI?',
    answer: 'There is no single best server, because each one reaches something different. Start with the one that matches what your AI tool needs to read or do, give it the narrowest access that works, and add a second only when you need it. ToolHive and SkillSpector are not data sources: they help you run servers and skills more carefully.',
    bullets: [
      'Disk space and system health: Caretaky (free Mac app, Pro for AI apps; Windows beta free).',
      'Browser RAM before a model loads: Tabroost (free unloading, Windows helper).',
      'Notes and documents: QMD (free, MIT). Mac Mail, Calendar and Notes: LocalMCP (paid, one-time purchase).',
      'Code: Codanna (free, Apache-2.0). Memory between sessions: Basic Memory (freemium, AGPL-3.0).',
      'Your signed-in browser: Browser MCP (free, Apache-2.0).',
      'Skills for coding agents: ECC (freemium, MIT), scanned first with SkillSpector (free, Apache-2.0). Containers for servers: ToolHive (freemium, Apache-2.0).',
      'App store keywords: RespectASO (the MCP server needs paid Pro, Mac only, online).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Twelve MCP servers and skill tools are picked by what they let a local AI app reach, with price, platforms and licence read from each app’s directory record.',
    plain: 'MCP (Model Context Protocol) is an open standard that lets an AI app use outside tools and data, and an MCP server is the program that offers them. A skill is a package of instructions, and sometimes code, that a coding agent loads. Both run with the access you give them, so what they can reach matters more than their name.',
    items: [
      'Data: {app:qmd} for notes and documents, {app:localmcp} for Mac Mail and Calendar, {app:basic-memory} for memory between sessions.',
      'Code and browser: {app:codanna} for code search, {app:browser-mcp} for your signed-in Chrome.',
      'Skills: {app:ecc} installs a toolkit into a coding agent, and {app:skillspector} scans a skill before you install it.',
      'Running servers: {app:toolhive} starts each server in its own container.',
      'Every server runs with the access you give it, so read what it can reach before you connect it.',
      'Web search without an API key: {app:wigolo}.',
      'App store keywords: {app:respectaso}, whose MCP server needs paid Pro and runs only on a Mac.',
    ],
  },
  which: {
    title: 'Which Server for Which Need',
    text: '**Pick by what your AI tool has to reach, then by where the server runs.** Each line names the tool to try first.',
    items: [
      '**A full disk or a slow Mac or PC:** {app:caretaky}.',
      '**A model that needs the RAM your browser holds (Windows):** {app:tabroost}.',
      '**Your notes and documents:** {app:qmd}. **Your Mac Mail, Calendar, Contacts and Notes:** {app:localmcp}.',
      '**A codebase:** {app:codanna}. **Memory that lasts between sessions:** {app:basic-memory}.',
      '**Your signed-in browser:** {app:browser-mcp}; {app:tabpilot} is the alternative with per-site approvals and an audit log.',
      '**Skills for a coding agent:** {app:ecc} to install a toolkit, {app:skillspector} to scan a skill first.',
      '**Servers in separate containers:** {app:toolhive}. **Many servers behind one address:** {app:mcphub} or {app:agentgateway}.',
      '**Web search for a local model:** see the [web-search-mcp review](/power-local-llm/web-search-mcp-review); its [GitHub repository](https://github.com/mrkrsl/web-search-mcp) shows the last commit in August 2025, so check the project before you rely on it.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-mcp-servers-for-mac), [Windows](/power-local-llm/best-local-mcp-servers-for-windows), [offline use](/power-local-llm/best-local-mcp-servers-offline) and [Linux](/power-local-llm/best-local-mcp-servers-for-linux).',
      '**Live web search and page fetching for your agent:** {app:wigolo}.',
      '**App Store and Google Play keywords (Mac, paid Pro):** {app:respectaso}.',
    ],
  },
  picks: [
    {
      slug: 'qmd',
      role: 'Local Search Over Your Notes and Documents',
      bestFor: 'Notes and documents',
      why: '**QMD is a free, MIT-licensed command-line tool that indexes your Markdown notes and documents on your computer and offers an MCP server so an AI app can search them.** According to its README, keyword, meaning-based and re-ranked search run on your machine by default, and remote model endpoints are opt-in. It needs Node.js or Bun and runs on Mac, Windows and Linux.',
      skip: 'Skip it if you want a point-and-click app: it is a terminal tool, and its hybrid search first downloads several local models. Its [README](https://github.com/tobi/qmd#readme) says the endpoints of the optional HTTP server are unauthenticated and that it binds to localhost by default, so keep it there or put your own sign-in in front.',
    },
    {
      slug: 'localmcp',
      role: 'Mac Mail, Calendar and Notes for Your AI Client',
      bestFor: 'Mac Mail, Calendar and Notes',
      why: '**LocalMCP is a paid Mac App Store app that runs a local MCP server so your AI client can search your Mail, Calendar, Contacts, Reminders and Notes, only for the sources you approve, according to its [App Store listing](https://apps.apple.com/us/app/localmcp/id6811374818).** The listing says changes to reminders, calendar and Shortcuts are optional and off by default. It is not a chat app: you connect your own MCP client, which can use a local model, and the listing says it needs macOS 15.0 or later.',
      skip: 'Skip it if you use Windows or Linux or want open-source code: it needs a Mac, and the [maker’s page](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp/) says it is currently available in the Mac App Store and names no source repository or licence. The client you connect may send what LocalMCP returns to its own services, and the App Store listing advises connecting only trusted clients and, when this list was written, said the app had not received enough ratings to display an overview.',
    },
    {
      slug: 'basic-memory',
      role: 'Memory That Lives in Markdown Files',
      bestFor: 'Memory between sessions',
      why: '**Basic Memory is an open-source tool that keeps what you and your AI assistant write as Markdown files on your computer and serves them over MCP, so the assistant can find them again in later sessions.** The same files open in Obsidian. It works with MCP clients such as Claude Desktop, Claude Code, Codex, Cursor and VS Code, and it is licensed under AGPL-3.0.',
      skip: 'Skip it if you want no background behaviour: its [README](https://github.com/basicmachines-co/basic-memory#readme) says `uv tool` and Homebrew installs check for updates every 24 hours and apply them silently (from version 1.1 only patch releases, per its [release notes](https://github.com/basicmachines-co/basic-memory/releases/tag/v1.1.0)), and that it sends minimal anonymous telemetry events unless you opt out. The paid cloud sync is optional, and an assistant that reads a note passes its text to whatever model it uses.',
    },
    {
      slug: 'codanna',
      role: 'Local Code Search and Call Graph for Coding Agents',
      bestFor: 'Code and repositories',
      why: '**Codanna is a free, Apache-2.0 server that indexes your code on your own computer and answers a coding agent’s questions about it over MCP or the command line.** It searches by symbol or by meaning and shows what calls a function and what a change would touch. Its README names Claude Code, Cursor, Windsurf, Codex and Gemini as clients.',
      skip: 'Skip it on an Intel Mac, or if Windows is your main system: macOS support is Apple silicon only from version 0.17.1, and the [README](https://github.com/bartolli/codanna#readme) calls Windows support experimental. The version 0.18.0 source code, which PromptQuorum read but did not run, shows that the [HTTP server](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/http_server.rs#L413-L435) accepts one fixed token that the code itself calls a dummy token and that the [HTTPS server](https://github.com/bartolli/codanna/blob/v0.18.0/src/mcp/https_server.rs#L284-L285) requires none; check the current version, and keep both modes on your own machine.',
    },
    {
      slug: 'browser-mcp',
      role: 'Your Signed-In Browser for AI Apps',
      bestFor: 'Browser control',
      why: '**Browser MCP is a free, Apache-2.0 Chrome extension and MCP server that lets AI apps such as Claude Code, Cursor or VS Code work in your own signed-in browser.** It works with Chrome and other Chromium browsers such as Edge and Brave, and the maker says its background process listens only on 127.0.0.1. The server needs Node.js, and no model is included.',
      skip: 'Skip it if you do not want an agent inside sessions where you are signed in, or if you use Firefox. Its documentation says agents can upload any file you can read and overwrite any file you can write, so use it only on pages you trust.',
    },
    {
      slug: 'toolhive',
      role: 'Run MCP Servers in Separate Containers',
      bestFor: 'Containing third-party servers',
      why: '**ToolHive is a free, Apache-2.0 platform from Stacklok that starts each MCP server in its own container and connects it to your AI client, from a desktop app or the command line.** Its documentation says network isolation is on by default for local servers, and it can configure clients such as Claude Code, Cursor and LM Studio. Desktop apps exist for Mac, Windows and Linux, and Stacklok also sells a commercial Enterprise edition.',
      skip: 'Skip it if you cannot or do not want to run Docker, Podman or another container runtime, because it needs one first. Its [installation guide](https://docs.stacklok.com/toolhive/guides-ui/install) says the desktop app collects error reports, performance metrics and usage patterns by default and that you can turn this off in settings. The project has published security advisories (see its [security page](https://github.com/stacklok/toolhive/security/advisories)), so keep it current; a container narrows what a server can reach but is no guarantee.',
    },
    {
      slug: 'ecc',
      role: 'Skills, Agents and Hooks for Your Coding Agent',
      bestFor: 'A skill toolkit',
      why: '**ECC is an MIT-licensed toolkit of agents, skills, hooks, rules and memory that you install into a coding agent such as Claude Code or Codex.** It runs no model itself: the agent you already use decides which model answers. Setup is one terminal command with Node.js, and the toolkit is free; only an optional GitHub App is paid.',
      skip: 'Skip it if you want a plain MCP server or do not want hooks, because hooks run commands on your machine and its [README](https://github.com/affaan-m/ECC#readme) says pinning a version is not a security audit. The optional GitHub App sends commit data to Anthropic’s Claude API according to ECC’s [privacy policy](https://ecc.tools/privacy), and the usage figures on its website are self-reported.',
    },
    {
      slug: 'skillspector',
      role: 'Scan Agent Skills Before You Install Them',
      bestFor: 'Checking skills',
      why: '**SkillSpector is NVIDIA’s free, Apache-2.0 command-line scanner that checks an agent skill for risky instructions and code before you install it.** It accepts Git repositories, ZIP files, folders and single files and reports a risk score. It runs from Python or Docker on Mac, Windows and Linux, and it can also run as an MCP server so an agent can scan before installing.',
      skip: 'Skip it if you expect a guarantee: it is not a sandbox, it does not run the skill, and a SAFE result is not proof. According to its [README](https://github.com/NVIDIA/SkillSpector#readme), the default scan sends eligible file contents to a model endpoint, so use the `--no-llm` option for static checks only, or set the provider to Ollama to keep that analysis on your machine.',
    },
    {
      slug: 'caretaky',
      role: 'Disk Cleanup and Health Checks From a Local Model',
      bestFor: 'Finding what fills a disk',
      why: '**Caretaky is a Mac and Windows cleaner with its own MCP server, so an AI client can ask what is filling the disk.** The [maker’s LM Studio guide](https://www.caretaky.com/guides/clean-up-with-local-ai-lm-studio) says no file data goes online when the model runs on your computer; the model needs tool calling and a context length of 16,384 or more.',
      skip: 'Skip it if you use Linux or want open-source code. On a Mac the AI connection needs Pro, the Windows version is an unsigned free beta, and with “Let AI apps clean” on the AI can delete items.',
    },
    {
      slug: 'tabroost',
      role: 'Browser RAM Back Before a Model Loads',
      bestFor: 'Freeing RAM on Windows',
      why: '**Tabroost is a tab suspender whose Windows helper is also an MCP server, so an AI client can ask for free RAM before it starts a model or a render.** The [maker’s AI tools page](https://ohteq.com/tabroost/ai-tools/) describes five tools and a one-line setup for Claude Code; idle tabs are unloaded and load again on click.',
      skip: 'Skip it if you are short of graphics memory or use no Windows PC: Tabroost does not free GPU memory, the helper is Windows only, trimming loaded tabs is paid and no source code is published.',
    },
    {
      slug: 'wigolo',
      role: 'Web Search and Fetch for Agents Without an API Key',
      bestFor: 'Live web search for your AI agent',
      why: '**Wigolo is a free, AGPL-3.0 MCP server that gives an AI agent web search, page fetching and crawling from your own computer, with no API key.** According to its [README](https://github.com/KnockOutEZ/wigolo#readme), search ranking, embeddings and the cache stay on your machine, a local model through Ollama is optional, and it installs with `npx wigolo init` on Node.js 22 or later.',
      skip: 'Skip it if you need to work offline: your queries reach the public search engines and sites you target. The project calls itself a public beta maintained by one developer, and companies and commercial users are asked to take a commercial licence or sponsor it.',
    },
    {
      slug: 'respectaso',
      role: 'App Store and Google Play Keyword Work From Your AI Client',
      bestFor: 'App store keywords',
      why: '**RespectASO is a Mac app for app store optimisation whose paid Pro edition includes an MCP server, so an AI client can research keywords, check rivals and draft store text for the App Store and Google Play.** According to its [MCP page](https://respectaso.com/aso-mcp/), the server runs on your Mac and saves or sends store changes only when you turn that on in Settings. Its [setup guide](https://respectaso.com/docs/mcp/) names Claude Desktop, Claude Code, Codex and VS Code among the clients.',
      skip: 'Skip it if you publish no apps, use Windows or Linux, or want it for free: the MCP server needs paid Pro and runs only in the Mac app (Apple silicon, macOS 12 or later). Store data is fetched from Apple and Google over the network, so it does not work offline, and your AI client may send what the server returns to a hosted model.',
    },
  ],
  table: {
    title: 'Comparison of the 12 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Start with what your AI tool has to reach.** Notes, Mac data, code, memory and a browser are different servers; each pick’s line says what it connects to.',
      '**Give each server the narrowest access that works.** A local server runs with the privileges of the client that starts it, and the MCP security guidance advises restricted file, network and system access; start with one folder, one mailbox or one project.',
      '**Install only from a source you trust.** The same guidance lists arbitrary code execution among the risks of an untrusted local server, so read the install command and take the server from its maker’s own page.',
      '**Prefer the plain local connection.** The MCP guidance recommends the stdio transport for local servers because it limits access to the client that started them, and it advises restricting access to HTTP modes, for example with an authorization token.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a server can run on your computer while the client you connect sends what it returns to a hosted model.',
      '**Check the update date and the licence.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; licences range from MIT to AGPL-3.0.',
    ],
  },
  all: {
    title: 'All {N} MCP Server and Skill Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged MCP servers and skills. Many are chat clients, video editors or voice studios that offer or use MCP next to their main job, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or store listing and the official MCP documentation. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a server works or how fast it is.',
      'An app is only listed with its own PromptQuorum review. The picks cover different needs and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”. The tag also holds apps whose main job is another one; this list leaves them out of the picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Giving a server more access than the job needs.** A file, mail or browser server holds that access for every request; start with one folder, one mailbox or one project, and keep approval prompts on for anything that changes data.',
      '**Installing a server from an unknown source.** A local server runs commands with your account’s privileges; read the install command and the project page before you run it.',
      '**Trusting what a tool returns.** Text from a web page, a mail or a file can contain instructions aimed at the model; the NVIDIA documentation for SkillSpector lists prompt injection and MCP tool poisoning among the risks it checks for.',
      '**Leaving a server open on your network.** The [QMD README](https://github.com/tobi/qmd#readme) says its HTTP endpoints are unauthenticated, the [SkillSpector README](https://github.com/NVIDIA/SkillSpector#readme) says its HTTP transport ships without authentication (though it restricts HTTP bindings to loopback addresses), and, according to the Codanna version 0.18.0 source code, which PromptQuorum read but did not run, the HTTP mode accepts one fixed dummy token and the HTTPS mode requires none; check the current version, and keep such modes on localhost or put your own sign-in in front.',
      '**Assuming “local” means no data goes online.** The server may run on your computer while the client you connect sends its results to a hosted model; check the Runs column and your client’s settings.',
      '**Installing a skill without a look first.** A skill can ask for more than its description says, so scan it before you install it, and treat an app with no update for months as possibly unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best MCP servers for local AI?', a: 'It depends on what you want the AI to reach: QMD for notes and documents, LocalMCP for Mac Mail and Calendar, Codanna for code, Basic Memory for memory and Browser MCP for your signed-in browser. ToolHive runs servers in containers, and ECC and SkillSpector cover skills. Start with one server and add more only when you need them.' },
      { q: 'What is an MCP server?', a: 'An MCP server is a program that gives an AI app tools, data or prompt templates through the Model Context Protocol, an open standard for connecting AI apps to outside systems. The AI app is the client, and the server can run on your own computer. The [Ollama MCP setup guide](/power-local-llm/local-ai-agents-with-mcp) shows a working setup, and [MCP vs. API Explained](/local-llms/mcp-vs-api-explained) covers how it differs from an ordinary API.' },
      { q: 'What is the difference between a skill and an MCP server?', a: 'A skill is a package of instructions, and sometimes code, that a coding agent such as Claude Code or Codex loads to follow a procedure. An MCP server instead offers tools and data that the agent calls. Both run with the access you give them, which is why SkillSpector scans skills and ToolHive contains servers.' },
      { q: 'Are MCP servers safe to install?', a: 'Not automatically. A local MCP server runs with your account’s privileges, so a faulty or malicious one could read files or run commands. The official MCP security guidance recommends restricted access and a consent step before commands run, so install from the maker’s own page, read what the server can reach and give it the narrowest access that works.' },
      { q: 'Do MCP servers send my data anywhere?', a: 'A local server runs on your computer, but the AI client you connect receives what the server returns and may pass it to a hosted model. The Runs column shows Local or Hybrid, and a hybrid app can use cloud services for some features.' },
      { q: 'Which MCP server gives a local model web search?', a: 'The directory lists web-search-mcp for that job: its [README](https://github.com/mrkrsl/web-search-mcp#readme) describes a locally hosted MCP server that offers web search and page-content extraction to local models and says it was developed and tested with LM Studio and LibreChat. Its repository shows the last commit in August 2025, so read its [review](/power-local-llm/web-search-mcp-review) and check the project before you rely on it. Browser MCP can also work in your signed-in browser. Wigolo, one of the picks, also offers web search without an API key, according to its README.' },
      { q: 'Which servers work with a local model such as Ollama or LM Studio?', a: 'The model runs in the client you connect, not in the server, so choose a client that supports MCP and your local model. ToolHive lists LM Studio among the clients it can configure, and the [Ollama MCP setup guide](/power-local-llm/local-ai-agents-with-mcp) covers a client for Ollama. Some servers, such as SkillSpector, can also call a local model for their own analysis.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its PromptQuorum review.',
      '[MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices): the risks of local servers and the advice to restrict their access.',
      '[Understanding MCP servers](https://modelcontextprotocol.io/docs/learn/server-concepts): what tools, resources and prompts are.',
      '[Scanning agent skills (NVIDIA)](https://docs.nvidia.com/skills/scanning-agent-skills): what a skill scan checks.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools, where MCP servers and skills plug in.',
      '[Local MCP Servers Compared: Kinds, Clients, Gateways and Licences](/power-local-llm/local-mcp-servers-compared): the guide that sorts MCP servers, clients, gateways and skill tools by kind and compares them side by side.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a setup guide for connecting a local model to files, databases and APIs through MCP.',
      '[MCP vs. API Explained](/local-llms/mcp-vs-api-explained): what the Model Context Protocol is and how it relates to a traditional API.',
      '[Best Local MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac): a separate list for Mac with its own picks.',
      '[Best Local MCP Servers for Windows](/power-local-llm/best-local-mcp-servers-for-windows): a separate list for Windows with its own picks.',
      '[Best Offline MCP Servers](/power-local-llm/best-local-mcp-servers-offline): a separate list for offline use with its own picks.',
      '[Best MCP Servers for Linux](/power-local-llm/best-local-mcp-servers-for-linux): a separate list for Linux with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['MCP servers', 'Agent skills', 'Local AI'],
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
  slug: 'best-local-mcp-servers',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['mcp-servers-skills'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
