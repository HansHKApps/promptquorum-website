import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-mcp-servers-for-windows/de'
import { copy as fr } from './best-local-mcp-servers-for-windows/fr'
import { copy as ja } from './best-local-mcp-servers-for-windows/ja'
import { copy as zh } from './best-local-mcp-servers-for-windows/zh'
import { copy as es } from './best-local-mcp-servers-for-windows/es'
import { copy as pt } from './best-local-mcp-servers-for-windows/pt'
import { copy as ar } from './best-local-mcp-servers-for-windows/ar'
import { copy as ko } from './best-local-mcp-servers-for-windows/ko'

// Sub-list of best-local-mcp-servers (wave 2): "which MCP servers should I pick on Windows?"
// Own picks for Windows: install route (PowerShell script, setup file, zip, uv, npm), signing and antivirus notes the makers state, which clients each maker names, elevated apps and permission modes.
// Each pick verified on the maker's own page, README or docs on 2026-12-26; Windows details read from the Windows sections of those pages.
export const en: ListCopy = {
  title: 'Best Local MCP Servers for Windows: 11 Picks for Desktop Control, Memory, Code and Containers',
  seoTitle: 'Best MCP Servers for Windows: 11 Picks for Local AI',
  metaDescription: 'Eleven MCP servers for Windows: DeskDive, Cua, Engram, Basic Memory, Codanna and more, by Windows install route, signing notes, clients and licence.',
  twitterDescription: 'Which MCP servers should you pick on Windows? Eleven tools for desktop control, memory, notes, code, meetings and containers, by install route, signing and the clients each maker names.',
  intro: 'Eleven tools cover the main ways to connect an AI client on Windows to your desktop apps, memory, notes, code, meetings and containers: {app:wigolo}, {app:caretaky}, {app:tabroost}, {app:deskdive}, {app:cua}, {app:engram}, {app:basic-memory}, {app:codanna}, {app:repomix}, {app:minutes} and {app:toolhive}. This list is for Windows installs, so it goes by install route, the signing and security notes the makers state and the clients each maker names; the [list for all systems](/power-local-llm/best-local-mcp-servers) covers the wider field. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged MCP servers and skills.',
  audience: 'Windows users who run a local AI app or a coding agent and want to give it access to desktop apps, memory, notes, code or meetings',
  readTime: '10 min read',
  primaryTerm: 'best mcp servers for windows',
  targetKeywords: ['mcp servers for windows', 'windows mcp server', 'best mcp servers windows', 'windows 11 mcp server', 'install mcp server windows', 'claude desktop mcp servers windows', 'local mcp server windows', 'windows desktop control mcp'],
  leadAnswerBlock: '**Start with DeskDive if you want an AI client to see and operate Windows apps: it installs with one PowerShell command and asks you to confirm risky steps. Use Engram for coding-agent memory, Basic Memory for Markdown notes and ToolHive to run other servers in containers.**',
  quickAnswer: {
    question: 'Which MCP servers should I pick for Windows?',
    answer: 'It depends on what your AI client has to reach and on how you want to install it. DeskDive and Cua let an agent operate Windows apps, Engram, Basic Memory, Codanna and Repomix cover memory, notes and code, Minutes covers meetings, and ToolHive runs servers in containers.',
    bullets: [
      'Disk space and system health: Caretaky (free Mac app, Pro for AI apps; Windows beta free).',
      'Browser RAM before a model loads: Tabroost (free unloading, Windows helper).',
      'Operate Windows apps: DeskDive (free, MIT or Apache-2.0, PowerShell script or zip) or Cua Driver (freemium, MIT).',
      'Memory for coding agents: Engram (free, MIT, zip or go install). Notes as Markdown files: Basic Memory (freemium, AGPL-3.0, uv).',
      'Code: Codanna for search and call graphs (free, Apache-2.0) and Repomix to pack a repository (free, MIT).',
      'Meetings and voice memos as Markdown: Minutes (free, MIT, Windows download).',
      'Servers in containers: ToolHive (freemium, Apache-2.0, setup file), which needs a container runtime such as Docker Desktop.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven MCP servers are picked for Windows by install route, the signing and security notes the makers state and the clients each maker names, with price, platforms and licence read from each app’s directory record.',
    plain: 'MCP (Model Context Protocol) is an open standard that lets an AI app use outside tools and data, and an MCP server is the program that offers them. On Windows the same kind of server can come from a PowerShell script, a setup file, a zip with an exe, uv or npm, and Windows may ask you to allow a firewall rule or may block an unsigned launcher. A server runs with the access you give it, so what it can reach matters more than its name.',
    items: [
      'Windows apps: {app:deskdive} and {app:cua} let an agent see and operate them; {app:minutes} records meetings and memos.',
      'Memory, notes and code: {app:engram}, {app:basic-memory}, {app:codanna} and {app:repomix}.',
      'Containers: {app:toolhive} starts each server in its own container and needs a container runtime.',
      'Check the install route and the signing note first: the makers of DeskDive and Engram say production signing of their Windows builds is still pending, and Basic Memory documents a Smart App Control case.',
      'Every server runs with the access you give it, so read what it can reach before you connect it.',
      'Web search without an API key: {app:wigolo}.',
    ],
  },
  which: {
    title: 'Which Server for Which Windows Situation',
    text: '**Check how you want to install and which AI client you use, then pick by what the client has to reach.** This page covers Windows only; the [list for all systems](/power-local-llm/best-local-mcp-servers) has the wider field, and each line below names the tool to try first.',
    items: [
      '**A full disk or a slow Mac or PC:** {app:caretaky}.',
      '**A model that needs the RAM your browser holds (Windows):** {app:tabroost}.',
      '**An agent that sees and operates Windows apps:** {app:deskdive}, which asks you to confirm risky steps, or {app:cua}, which lists Win32 and UI Automation apps; for the wider field see the [computer-use agents list](/power-local-llm/best-local-computer-use-agents).',
      '**Your own signed-in browser:** {app:browser-mcp} names Chrome or another Chromium browser such as Edge or Brave and Node.js 20 or later on [its site](https://browsermcp.io) but names no operating system, and {app:tabpilot} says on [its page](https://buildverse.fun/tabpilot) that its automatic setup is not ready for Windows, so check both before you rely on them.',
      '**Memory that lasts between agent sessions:** {app:engram}, installed from a zip or with go install. **Notes the agent can read and write as Markdown files:** {app:basic-memory}, installed with uv.',
      '**Code search and call graphs:** {app:codanna}, whose README calls Windows support experimental. **A repository packed into one file for a model:** {app:repomix}, installed with npx or npm.',
      '**Meetings and voice memos as Markdown files:** {app:minutes}. **Servers kept in separate containers:** {app:toolhive}, which needs Docker Desktop, Podman Desktop or Rancher Desktop.',
      '**Another system or condition:** the lists for [Mac](/power-local-llm/best-local-mcp-servers-for-mac), [Linux](/power-local-llm/best-local-mcp-servers-for-linux) and [servers that work without internet](/power-local-llm/best-local-mcp-servers-offline).',
      '**Live web search and page fetching for your agent:** {app:wigolo}.',
    ],
  },
  picks: [
    {
      slug: 'deskdive',
      role: 'Let an Agent See and Operate Windows Apps With a Local Confirm Step',
      bestFor: 'Desktop control with confirm gates',
      why: '**DeskDive is a free Rust tool that lets a coding agent see the screen and send input to apps on Windows, Linux and macOS, with an MCP server over stdio.** Its [README](https://github.com/lymvista/DeskDive#readme) installs it on Windows with `irm https://deskdive.dev/install.ps1 | iex` in PowerShell or from a Windows x64 zip, lists the licence as MIT or Apache-2.0 and connects Claude Code, Codex, OpenCode, Cursor, Antigravity and GitHub Copilot CLI with `deskdive connect`. In its default Standard mode, risky steps pause at a local Confirm dialog that MCP tools cannot approve.',
      skip: 'Skip it if you do not want an agent to operate your desktop or if you need a signed installer: the README says Windows release builds ship through GitHub Actions while production signing is set up, and tells you to verify the checksums in SHA256SUMS. It also has modes that skip prompts, so keep Standard unless you have a reason, and an agent run can use a cloud model provider, so check which one you configure.',
    },
    {
      slug: 'cua',
      role: 'Operate Windows Apps and Chrome or Edge Tabs With Cua Driver',
      bestFor: 'Win32 and UI Automation apps',
      why: '**Cua Driver is the MIT-licensed part of Cua that lets an agent inspect and operate native desktop apps and browsers on Windows, macOS and Linux through a command line, MCP or SDKs.** Its [README](https://github.com/trycua/cua#readme) installs it on Windows with `irm https://cua.ai/driver/install.ps1 | iex`, and its [platform-support page](https://cua.ai/docs/cua-driver/concepts/platform-support) lists Win32, UI Automation and native input, Electron, Tauri, WPF, WinUI 3 and WebView2 apps and Chrome and Edge tabs. Its [client guide](https://cua.ai/docs/cua-driver/guides/connect-your-agent) names Claude Code, Codex and Cursor among the agents and gives `cua-driver mcp` as the command.',
      skip: 'Skip it if you need to control elevated apps or want to limit which apps an agent can use: the platform-support page says a lower-integrity process cannot send input to an elevated app, and the client guide says the default permission mode, `standard`, allows input to every app. On Windows you change the mode with `CUA_DRIVER_PERMISSION_MODE` in the client’s `env` block.',
    },
    {
      slug: 'engram',
      role: 'Shared Memory for Coding Agents, From a Windows Zip or go install',
      bestFor: 'Memory between agent sessions',
      why: '**Engram is a free, MIT-licensed memory tool for coding agents that keeps what they save in a local SQLite file and serves it over MCP.** Its [Windows install guide](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md#windows) offers `go install`, a build from source or a prebuilt `windows_amd64` or arm64 zip with `engram.exe`, says the core features including the MCP server work natively and puts the database in `%USERPROFILE%\\.engram`. Its [README](https://github.com/Gentleman-Programming/engram#readme) names Claude Code, OpenCode, Gemini CLI, Codex, Cursor and VS Code (Copilot) among the agents it works with.',
      skip: 'Skip it if you cannot accept an unsigned download: the install guide says the prebuilt Windows binaries are unsigned, that some antivirus tools have flagged them and that technical users should prefer `go install` or a build from source. The README also describes optional Engram Cloud sync and links a privacy page that lists the network connections Engram can make.',
    },
    {
      slug: 'basic-memory',
      role: 'Notes as Markdown Files That Your AI Client Can Read and Write',
      bestFor: 'Notes memory in Markdown',
      why: '**Basic Memory keeps an AI assistant’s memory as Markdown files on your computer and serves them over MCP, and its local install is licensed AGPL-3.0.** Its [README](https://github.com/basicmachines-co/basic-memory#readme) installs it with `uv tool install basic-memory`, which needs Python through `uv`, keeps notes in `~/basic-memory` by default and lists Claude Desktop, Claude Code, Codex, Cursor and VS Code among the clients. It also describes an optional paid cloud service that the local install does not need.',
      skip: 'Skip it if you cannot run a locally created launcher: the README says that with Smart App Control on, an existing install may block the `basic-memory.exe` launcher that `uv tool install` creates, and it advises keeping Smart App Control enabled and asking your administrator instead of disabling protections. Check the AGPL-3.0 licence before you build it into a product.',
    },
    {
      slug: 'codanna',
      role: 'Local Code Search and Call Graphs for Coding Agents',
      bestFor: 'Code search and call graphs',
      why: '**Codanna is an Apache-2.0 local code intelligence server and command-line tool that indexes your repository and gives coding agents symbol search, semantic search, call graphs and impact analysis over MCP.** Its [README](https://github.com/bartolli/codanna#readme) installs it on Windows with a PowerShell script, keeps the index in `.codanna/` and names Claude Code, Cursor, Windsurf, Codex and Gemini among the clients. The embedding model downloads once on first use and then runs locally.',
      skip: 'Skip it if you want a tool that its maker treats as fully supported on Windows: the README says Windows support is experimental. It is a terminal tool with no desktop app, so you add the MCP entry to your client yourself.',
    },
    {
      slug: 'repomix',
      role: 'Pack a Repository Into One File, Installed With npx or npm',
      bestFor: 'Code in one file',
      why: '**Repomix is a free, MIT-licensed command-line tool that packs a code repository into one file for an AI model, and `repomix --mcp` runs it as an MCP server.** Its [README](https://github.com/yamadashy/repomix#readme) installs it with `npx repomix@latest`, `npm install -g repomix`, yarn, bun or Docker, shows setup for VS Code, Cline, Cursor, Claude Desktop and Claude Code, and puts the global config in `%LOCALAPPDATA%\\Repomix` on Windows. It also describes a Secretlint check that leaves out files matching known credential formats.',
      skip: 'Skip it if you point an assistant at folders you do not trust: the README says that without `--sandbox` the MCP server loads and trusts the `repomix.config.*` in the directory it packs, and that a config file is code. In sandbox mode paths must be relative to the workspace root, and Windows drive-letter and UNC paths are refused.',
    },
    {
      slug: 'minutes',
      role: 'Meetings and Voice Memos as Markdown Files, With a Windows Download',
      bestFor: 'Meetings and memos on Windows',
      why: '**Minutes is a free, MIT-licensed app that records and transcribes meetings, voice memos and dictation on your own computer and saves them as Markdown files that an MCP client can search.** [The maker’s site](https://useminutes.app) offers a Windows download and names Claude, Codex, Gemini CLI, OpenCode and Cursor among the clients, and the [GitHub releases](https://github.com/silverstein/minutes/releases) list a Windows desktop installer and a Windows command-line build. The [README](https://github.com/silverstein/minutes#readme) shows `claude mcp add minutes -- npx -y minutes-mcp` and recommends Node.js 22.',
      skip: 'Skip it if you need proof that the MCP server was checked on Windows: neither the site nor the README says so, and the site says dictation goes to the clipboard on Windows instead of being typed at the cursor. It is built around recording, and the site says summaries are optional and can use a cloud provider.',
    },
    {
      slug: 'toolhive',
      role: 'Run Other MCP Servers in Containers From a Windows Installer',
      bestFor: 'Containing third-party servers',
      why: '**ToolHive is an Apache-2.0 platform from Stacklok that runs MCP servers in isolated containers and connects them to your AI client, from a desktop app or the command line.** Its [install guide](https://docs.stacklok.com/toolhive/guides-ui/install) lists Windows 10 or 11 (x64), a setup executable and a container runtime such as Docker Desktop, Podman Desktop or Rancher Desktop, and keeps its files under `%LOCALAPPDATA%\\ToolHive` and `%APPDATA%\\ToolHive`. Its [client table](https://docs.stacklok.com/toolhive/reference/client-compatibility) lists Claude Code, Cursor and LM Studio among the clients it can set up for you.',
      skip: 'Skip it if you do not want to install a container runtime, or if Claude Desktop is your client, because the client table lists Claude Desktop as not auto-configurable. The install guide says Windows may ask you to allow firewall access, without which ToolHive cannot run MCP servers, and that error and performance data go to Sentry by default.',
    },
    {
      slug: 'caretaky',
      role: 'Disk Cleanup and Health Checks From a Local Model',
      bestFor: 'Finding what fills a disk',
      why: '**Caretaky is a Mac and Windows cleaner with its own MCP server, so an AI client can ask what is filling the disk.** The [maker’s LM Studio guide](https://www.caretaky.com/guides/clean-up-with-local-ai-lm-studio) says no file data goes online when the model runs on your computer; the model needs tool calling and a context length of 16,384 or more.',
      skip: 'Skip it if you only install signed software: the [Windows version](https://www.caretaky.com/windows) is a free beta without a signing certificate, and no source code is published. With “Let AI apps clean” on, the AI can also delete items, so leave it off until you trust the setup.',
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
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Install Route, Signing Note, Client and Access',
    items: [
      '**Check the install route first.** The routes on this page are a PowerShell script (DeskDive, Cua, Codanna), a setup file (ToolHive, Minutes), a zip with an exe (Engram, DeskDive), `uv tool install` (Basic Memory) and npx or npm (Repomix, Wigolo); the npm and npx routes use Node.js.',
      '**Read a PowerShell one-liner before you run it.** A command such as `irm https://… | iex` downloads a script and runs it at once, so open the script first or use the release archive and its checksums where the maker offers one, as DeskDive and Engram do.',
      '**Expect signing and security notes.** DeskDive says production signing of its Windows builds is pending, Engram says its binaries are unsigned and that antivirus tools have flagged some, and Basic Memory describes a Smart App Control case; keep protections on and ask your administrator.',
      '**Pick the client before the server.** The makers name the clients they work with, such as Claude Desktop, Claude Code, Cursor, Codex, VS Code or LM Studio, ToolHive’s table lists Claude Desktop as not auto-configurable and Cua’s client guide does not mention it, so check that your client is on the maker’s list.',
      '**Give each server the narrowest access that works.** A local server runs with the privileges of your account, so start with one folder or one project, and prefer the modes that makers describe, such as Repomix’s `--sandbox`, DeskDive’s Standard mode or Cua’s `CUA_DRIVER_PERMISSION_MODE`.',
      '**Check where the model runs and how current the app is.** The Runs column shows Local or Hybrid, and a server on your PC can still pass what it returns to a hosted model through your client; an app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Windows MCP Server and Skill Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged MCP servers and skills and whose record lists Windows under platforms. Many are chat clients, memory tools, video editors or voice studios that offer or use MCP next to their main job, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself.',
      'The picks follow each maker’s website, README or docs, linked in the picks, including the Windows install, signing and permission details they state, and the official MCP documentation. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a server works or how fast it is.',
      'An app is only listed with its own PromptQuorum review. The picks cover different needs and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”. The tag also holds apps whose main job is another one, and this list leaves them out of the picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Running a one-line PowerShell installer without reading it.** The READMEs of [DeskDive](https://github.com/lymvista/DeskDive#readme), [Cua](https://github.com/trycua/cua#readme) and [Codanna](https://github.com/bartolli/codanna#readme) give an `irm … | iex` command, which downloads a script from the web and runs it at once; open the script first, or use a release archive and its checksums where the maker offers them.',
      '**Switching off Windows protections to make an install run.** [Basic Memory’s README](https://github.com/basicmachines-co/basic-memory#readme) advises keeping Smart App Control enabled and asking your administrator, and [Engram’s install guide](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md#windows) says its unsigned binaries trigger antivirus heuristics and suggests `go install` or a source build for technical users.',
      '**Letting a server read or run more than the job needs.** [Repomix’s README](https://github.com/yamadashy/repomix#readme) says that without `--sandbox` its MCP server trusts the `repomix.config.*` in the folder it packs and that a config file is code; start with one folder or one project, and keep approval prompts on for anything that changes data.',
      '**Assuming desktop control stops at the apps you meant.** [Cua’s client guide](https://cua.ai/docs/cua-driver/guides/connect-your-agent) says its default permission mode allows input to every app, and its [platform page](https://cua.ai/docs/cua-driver/concepts/platform-support) says input cannot reach elevated apps from a lower-integrity process; set the mode and test with one app first.',
      '**Assuming every client works with every server setup.** [ToolHive’s client table](https://docs.stacklok.com/toolhive/reference/client-compatibility) lists Claude Desktop as not auto-configurable and [Cua’s client guide](https://cua.ai/docs/cua-driver/guides/connect-your-agent) does not mention it, so check your client on the maker’s page before you install.',
      '**Assuming “local” means no data goes online.** [Minutes](https://useminutes.app) says summaries can use a cloud provider, [DeskDive’s README](https://github.com/lymvista/DeskDive#readme) says an agent can use cloud model providers and Basic Memory offers an optional cloud service; check the Runs column and your client’s settings.',
      '**Treating a permission prompt or a container as a safety guarantee.** An MCP server can read files, run commands or reach accounts with the access you give it, and neither a list like this nor a container makes that safe; this page is general information, not security or legal advice.',
      '**Recording other people without telling them.** Minutes records meetings and voice memos, and rules on recording calls differ by country, with some requiring everyone to agree, so get consent where the law requires it.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best MCP servers for Windows?', a: 'It depends on what your AI client has to reach. DeskDive and Cua let an agent operate Windows apps, Engram, Basic Memory, Codanna and Repomix cover memory, notes and code, Minutes covers meetings, and ToolHive runs servers in containers. Start with one and add another only when you need it.' },
      { q: 'Which AI apps on Windows work with these servers?', a: 'The makers name different clients: Claude Code appears on the DeskDive, Cua, Engram and Codanna pages, Claude Desktop on the Basic Memory and Repomix pages, and Cursor and Codex on several others. DeskDive also names GitHub Copilot CLI and ToolHive lists LM Studio. Check your client on the maker’s page before you install.' },
      { q: 'Do I need Node.js, Python or Go to install them?', a: 'Not for all of them. DeskDive, Cua and Codanna offer a PowerShell script, Engram offers a prebuilt zip, and ToolHive and Minutes offer a Windows download. Basic Memory needs Python through uv, Repomix uses npx or npm, and Engram needs Go only for `go install`. Wigolo’s `npx` route needs Node.js 22 or later.' },
      { q: 'Do I need WSL to run them?', a: 'The pages read for this list do not require it for the picks. Codanna lists WSL next to its macOS and Linux install and gives a separate PowerShell route for Windows, and ToolHive’s install guide does not mention WSL. Check the maker’s page for your setup before you install.' },
      { q: 'Which Windows security prompts should I expect?', a: 'The pages read name several. ToolHive says Windows may ask you to allow firewall access, Basic Memory describes Smart App Control blocking a launcher, Engram says antivirus tools have flagged its unsigned binaries, and Cua says input cannot reach elevated apps. Read every prompt before you allow it, and use only downloads from the maker’s own page.' },
      { q: 'Do these servers work on Windows on ARM?', a: 'It depends. Engram offers an arm64 zip, ToolHive, DeskDive and Minutes list x64 builds, and the pages read for the other picks name no chip. Check your processor under System information and the maker’s page before you install. One exception is Wigolo: its [releases page](https://github.com/KnockOutEZ/wigolo/releases) lists an x64 Windows file.' },
      { q: 'Do MCP servers send my data online?', a: 'A server runs on your PC, but the AI client you connect receives what the server returns and may pass it to a hosted model. The Runs column shows Local or Hybrid, and a hybrid app can use cloud services for some features, such as the optional summaries in Minutes or the model providers you configure in DeskDive.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or docs, linked from its pick and from its PromptQuorum review.',
      '[MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices): the risks of local servers and the advice to restrict their access.',
      '[ToolHive client compatibility](https://docs.stacklok.com/toolhive/reference/client-compatibility): which clients it can set up and which it cannot.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools, where MCP servers plug in.',
      '[Best MCP Servers and Skills for Local AI](/power-local-llm/best-local-mcp-servers): the parent list with picks for every system.',
      '[Best Local MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac), [for Linux](/power-local-llm/best-local-mcp-servers-for-linux) and [Offline](/power-local-llm/best-local-mcp-servers-offline): the sibling lists for the other systems and for working without internet.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents), [Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents), [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the neighbour lists for the tools that use these servers.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a setup guide for connecting a local model through MCP.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows) and [Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): the Windows lists for running local models and agents themselves.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['MCP servers', 'Windows', 'Local AI'],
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
  slug: 'best-local-mcp-servers-for-windows',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-mcp-servers',
  roundup: { cats: ['mcp-servers-skills'], plat: 'win' },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
