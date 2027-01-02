import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-mcp-servers-for-mac/de'
import { copy as fr } from './best-local-mcp-servers-for-mac/fr'
import { copy as ja } from './best-local-mcp-servers-for-mac/ja'
import { copy as zh } from './best-local-mcp-servers-for-mac/zh'
import { copy as es } from './best-local-mcp-servers-for-mac/es'
import { copy as pt } from './best-local-mcp-servers-for-mac/pt'
import { copy as ar } from './best-local-mcp-servers-for-mac/ar'
import { copy as ko } from './best-local-mcp-servers-for-mac/ko'

// Sub-list of best-local-mcp-servers (wave 2): "which MCP servers should I pick on a Mac?"
// Own picks for the Mac: macOS version and chip, install route (Mac App Store, disk image, Homebrew, npm), which clients each maker names, Apple apps only where the maker says so.
// Each pick verified on the maker's own page or README on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local MCP Servers for Mac: 11 Picks for Mail, Notes, Code and Mac Apps',
  seoTitle: 'Best MCP Servers for Mac: 11 Picks for Local AI Tools',
  metaDescription: 'Eleven MCP servers for a Mac: LocalMCP, Keeploop, Peekaboo, QMD, Minutes, Engram and more, by macOS version, install route, clients and licence.',
  twitterDescription: 'Which MCP servers should you pick on a Mac? Eleven tools for Mail, Notes, meetings, code, memory and app control, by macOS version, install route and the clients each maker names.',
  intro: 'Eleven tools cover the main ways to connect an AI client on a Mac to your Mac apps, notes, meetings, code and memory: {app:respectaso}, {app:wigolo}, {app:caretaky}, {app:localmcp}, {app:keeploop}, {app:peekaboo}, {app:qmd}, {app:minutes}, {app:engram}, {app:repomix} and {app:toolhive}. This list is for Mac installs, so it goes by macOS version, chip, install route and the clients each maker names; the [list for all systems](/power-local-llm/best-local-mcp-servers) covers the wider field. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged MCP servers and skills. {app:respectaso} is the pick for app store keywords: its MCP server needs paid Pro, runs only on a Mac and fetches store data over the network.',
  audience: 'Mac users who run a local AI app or a coding agent and want to give it access to Mac apps, notes, meetings, code or memory',
  readTime: '9 min read',
  primaryTerm: 'best mcp servers for mac',
  targetKeywords: ['mcp servers for mac', 'macos mcp server', 'mac mcp server', 'best mcp servers mac', 'apple mail mcp server', 'claude desktop mcp servers mac', 'install mcp server mac homebrew', 'local mcp server mac'],
  leadAnswerBlock: '**Start with LocalMCP if you want an AI client to reach Mac Mail, Calendar and Notes: it installs from the Mac App Store and needs macOS 15. Use QMD for your notes, Peekaboo to let an agent click Mac apps, and ToolHive to run other servers in containers.**',
  quickAnswer: {
    question: 'Which MCP servers should I pick for a Mac?',
    answer: 'It depends on what your AI client has to reach and on your macOS version and chip. LocalMCP and Keeploop reach Mac apps such as Mail, Calendar and Notes, Peekaboo sees and clicks Mac apps, QMD, Minutes, Engram and Repomix cover notes, meetings, memory and code, and ToolHive runs servers in containers.',
    bullets: [
      'Disk space and system health: Caretaky (free Mac app, Pro for AI apps; Windows beta free).',
      'Mac Mail, Calendar and Notes: LocalMCP (paid, one-time purchase, macOS 15 or later). The same job with a free tier: Keeploop (Apple silicon, macOS 26 or later).',
      'See and click Mac apps: Peekaboo (free, MIT, macOS 15 or later).',
      'Notes and documents: QMD (free, MIT). Meetings and voice memos as Markdown: Minutes (free, MIT, Homebrew).',
      'Memory for coding agents: Engram (free, MIT). Code packed into one file: Repomix (free, MIT).',
      'Servers in containers: ToolHive (freemium, Apache-2.0), which needs a container runtime such as Docker Desktop.',
      'App store keywords: RespectASO (the MCP server needs paid Pro, Mac only, online).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven MCP servers are picked for a Mac by macOS version, chip, install route and the clients each maker names, with price, platforms and licence read from each app’s directory record.',
    plain: 'MCP (Model Context Protocol) is an open standard that lets an AI app use outside tools and data, and an MCP server is the program that offers them. On a Mac the same kind of server can come from the Mac App Store, a disk image, Homebrew or npm, and macOS asks you to approve access such as Screen Recording or Accessibility. A server runs with the access you give it, so what it can reach matters more than its name.',
    items: [
      'Mac apps: {app:localmcp} and {app:keeploop} reach Mail, Calendar, Notes and Contacts; {app:peekaboo} sees and clicks Mac apps.',
      'Notes, meetings, memory and code: {app:qmd}, {app:minutes}, {app:engram} and {app:repomix}.',
      'Containers: {app:toolhive} starts each server in its own container and needs a container runtime.',
      'Check your macOS version and chip first: the makers list macOS 15 or later for LocalMCP and Peekaboo, and Apple silicon with macOS 26 or later for Keeploop.',
      'Every server runs with the access you give it, so read what it can reach before you connect it.',
      'Web search without an API key: {app:wigolo}.',
      'App store keywords: {app:respectaso}, whose MCP server needs paid Pro and runs only on a Mac.',
    ],
  },
  which: {
    title: 'Which Server for Which Mac Situation',
    text: '**Check your macOS version and the AI client you use, then pick by what the client has to reach.** This page covers the Mac only; the [list for all systems](/power-local-llm/best-local-mcp-servers) has the wider field, and each line below names the tool to try first.',
    items: [
      '**A full disk or a slow Mac or PC:** {app:caretaky}.',
      '**Your Mac Mail, Calendar, Contacts and Notes, installed from the Mac App Store:** {app:localmcp}. **The same apps plus Messages and Slack, with allow, ask or block rules, on macOS 26:** {app:keeploop}.',
      '**An agent that sees and clicks Mac apps:** {app:peekaboo}, which needs Screen Recording and Accessibility access; for the wider field see the [computer-use agents list](/power-local-llm/best-local-computer-use-agents).',
      '**Markdown notes and documents:** {app:qmd}, installed with npm or Bun plus Homebrew SQLite. **Meetings and voice memos as Markdown files:** {app:minutes}, installed with a Homebrew cask.',
      '**Memory that lasts between agent sessions:** {app:engram}, installed with Homebrew. **A repository packed into one file for a model:** {app:repomix}.',
      '**Servers kept in separate containers:** {app:toolhive}, which needs Docker Desktop, Podman Desktop, Colima or Rancher Desktop. **A decision model on an Apple silicon Mac:** {app:verdict}, according to [the maker’s site](https://verdict.pymodel.com).',
      '**Another system or condition:** the lists for [Windows](/power-local-llm/best-local-mcp-servers-for-windows), [Linux](/power-local-llm/best-local-mcp-servers-for-linux) and [servers that work without internet](/power-local-llm/best-local-mcp-servers-offline).',
      '**Live web search and page fetching for your agent:** {app:wigolo}.',
      '**App Store and Google Play keywords (Mac, paid Pro):** {app:respectaso}.',
    ],
  },
  picks: [
    {
      slug: 'localmcp',
      role: 'Mac Mail, Calendar and Notes From the Mac App Store',
      bestFor: 'Apple apps, App Store install',
      why: '**LocalMCP is a paid Mac App Store app that runs a local MCP server so your AI client can search Mail, Calendar, Contacts, Reminders and Notes.** According to its [App Store listing](https://apps.apple.com/us/app/localmcp/id6811374818) it requires macOS 15.0 or later and leaves changes to reminders and calendar entries, your own Shortcuts, new notes and iMessage sending off by default. [The maker’s page](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp/) describes a one-time purchase and names Claude Code as one example of a compatible client.',
      skip: 'Skip it if you use Windows or Linux or want open-source code: it is Mac-only, and the maker’s page names no source repository or licence. The listing says Notes and iMessage need macOS Automation consent, advises connecting only clients you trust and notes that a client may send what it receives to its own services.',
    },
    {
      slug: 'keeploop',
      role: 'Mac Apps With Allow, Ask or Block Rules',
      bestFor: 'Rules per source, Messages and Slack',
      why: '**Keeploop is a Mac app that gives the AI apps you connect Mail, Calendar, Messages, Notes, Contacts and Slack, with rules to block, ask every time or allow.** [The maker’s site](https://keeploop.app) lists Apple silicon and macOS 26 or later, a [disk image](https://keeploop.app/download) that you drag to Applications, and a free tier with Pro as one purchase, not a subscription. It names Claude, Claude Code, ChatGPT, Codex and VS Code among the AI apps you can connect.',
      skip: 'Skip it if you run a macOS older than 26 or an Intel Mac, or if you want open-source code: the site lists Apple silicon and macOS 26 or later, and it names no source repository or open-source licence. Its [privacy page](https://keeploop.app/privacy) says that what a connected AI app requests goes to that app and its model provider, and that the connection service for web and phone AI apps, which needs an account, can technically see requests while they pass through.',
    },
    {
      slug: 'peekaboo',
      role: 'Let an Agent See and Click Mac Apps',
      bestFor: 'Screen and app control',
      why: '**Peekaboo is a free, MIT-licensed tool for the Mac that captures the screen, inspects apps through accessibility and clicks and types for an agent, as a command-line tool, a Mac app and an MCP server.** Its [README](https://github.com/openclaw/Peekaboo#readme) says the released CLI and app require macOS 15 or later, offers Homebrew, npx with Node.js 22 or later, or a signed DMG, and names Codex, Claude Code and Cursor as MCP clients. It needs Screen Recording and Accessibility permissions.',
      skip: 'Skip it if you do not want an agent operating your desktop: the README says that when the optional HTTP transport is on, any local program with the token can control the desktop with Peekaboo’s permissions, and that foreground actions need explicit consent. An agent run also needs a configured model provider, so check whether yours is local or hosted.',
    },
    {
      slug: 'qmd',
      role: 'Search Your Markdown Notes and Documents',
      bestFor: 'Notes and documents',
      why: '**QMD is a free, MIT-licensed command-line tool that searches your Markdown notes and documents on your Mac and offers an MCP server for your AI client.** Its [README](https://github.com/tobi/qmd#readme) installs it with npm or Bun, lists Node.js 22 or later (or Bun) and, on a Mac, Homebrew SQLite as requirements, and shows the Claude Desktop setting in `~/Library/Application Support/Claude/claude_desktop_config.json` and a Claude Code plugin.',
      skip: 'Skip it if you want a point-and-click app: it is a terminal tool that downloads local models on first use. The README says the endpoints of `qmd mcp --http` are unauthenticated and bind to localhost by default, so keep that mode on your Mac or put your own sign-in in front.',
    },
    {
      slug: 'minutes',
      role: 'Meetings and Voice Memos as Markdown Files',
      bestFor: 'Meetings and memos on a Mac',
      why: '**Minutes is a free, MIT-licensed app that records and transcribes meetings, voice memos and dictation and saves them as Markdown files that an MCP client can search.** [The maker’s site](https://useminutes.app) names Apple silicon Macs and Windows, a Homebrew cask for the desktop app, and Claude, Codex, Gemini CLI, OpenCode and Cursor among the clients; its [README](https://github.com/silverstein/minutes#readme) adds `claude mcp add minutes -- npx -y minutes-mcp` and recommends Node.js 22.',
      skip: 'Skip it if you only want a server for files you already have, or if recording people is a problem, because it is built around recording. The site says summaries are optional and can use a cloud provider, in which case the context you share goes to that provider, and neither page names a minimum macOS version.',
    },
    {
      slug: 'engram',
      role: 'Shared Memory for Coding Agents, Installed With Homebrew',
      bestFor: 'Memory between agent sessions',
      why: '**Engram is a free, MIT-licensed memory tool for coding agents that keeps what they save in a local SQLite file and serves it over MCP.** Its [README](https://github.com/Gentleman-Programming/engram#readme) installs it with `brew install gentleman-programming/tap/engram`, stores the database in `~/.engram` and names Claude Code, OpenCode, Gemini CLI, Codex, Cursor and VS Code (Copilot) among the agents it works with.',
      skip: 'Skip it if you want a point-and-click app: it is a command-line tool and plugin for coding agents. The README describes optional Engram Cloud sync and links a privacy page that lists the network connections Engram can make, so read that page before you turn sync on.',
    },
    {
      slug: 'repomix',
      role: 'Pack a Code Repository for Your AI Client',
      bestFor: 'Code in one file',
      why: '**Repomix is a free, MIT-licensed command-line tool that packs a code repository into one file for an AI model, and `repomix --mcp` runs it as an MCP server.** Its [README](https://github.com/yamadashy/repomix#readme) installs it with `brew install repomix` or runs it with npx, and shows setup for VS Code, Cline, Cursor, Claude Desktop and Claude Code. It also describes a Secretlint check that leaves out files matching known credential formats.',
      skip: 'Skip it if you need search over a large codebase rather than a packed copy of it. The README says the MCP server can read any path your Mac account can unless you start it with `--sandbox`, which confines its file tools to one workspace folder but is not an operating-system sandbox.',
    },
    {
      slug: 'toolhive',
      role: 'Run Other MCP Servers in Separate Containers',
      bestFor: 'Containing third-party servers',
      why: '**ToolHive is an Apache-2.0 platform from Stacklok that runs MCP servers in isolated containers and connects them to your AI client, from a desktop app or the command line.** Its [install guide](https://docs.stacklok.com/toolhive/guides-ui/install) lists a Mac DMG for Apple silicon or Intel and needs Docker Desktop, Podman Desktop, Colima or Rancher Desktop. Its [client table](https://docs.stacklok.com/toolhive/reference/client-compatibility) lists Claude Code, Cursor and LM Studio among the clients it can set up for you.',
      skip: 'Skip it if you do not want to install a container runtime, or if Claude Desktop is your client, because the client table lists Claude Desktop as not auto-configurable. The install guide says the desktop app sends error and performance data to Sentry by default, which you can turn off in settings, and a container narrows what a server can reach but is no guarantee.',
    },
    {
      slug: 'caretaky',
      role: 'Disk Cleanup and Health Checks From a Local Model',
      bestFor: 'Finding what fills a disk',
      why: '**Caretaky is a Mac and Windows cleaner with its own MCP server, so an AI client can ask what is filling the disk.** The [maker’s LM Studio guide](https://www.caretaky.com/guides/clean-up-with-local-ai-lm-studio) says no file data goes online when the model runs on your computer; the model needs tool calling and a context length of 16,384 or more.',
      skip: 'Skip it if you do not want to pay for the AI connection: on a Mac it needs Pro or the 7-day trial, and no source code is published. With “Let AI apps clean” on, the AI can also delete items, so leave it off until you trust the setup.',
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
      role: 'App Store Keyword Research From Your Mac AI Client',
      bestFor: 'App store keywords',
      why: '**RespectASO is a Mac app for app store optimisation whose paid Pro edition includes an MCP server, so an AI client can research keywords, check rivals and draft store text for the App Store and Google Play.** According to its [MCP page](https://respectaso.com/aso-mcp/), the server runs on your Mac and saves or sends store changes only when you turn that on in Settings. Its [setup guide](https://respectaso.com/docs/mcp/) names Claude Desktop, Claude Code, Codex and VS Code among the clients.',
      skip: 'Skip it if you publish no apps, use Windows or Linux, or want it for free: the MCP server needs paid Pro and runs only in the Mac app (Apple silicon, macOS 12 or later). Store data is fetched from Apple and Google over the network, so it does not work offline, and your AI client may send what the server returns to a hosted model.',
    },
  ],
  table: {
    title: 'Comparison of the 11 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by macOS Version, Client, Install Route and Access',
    items: [
      '**Check your macOS version and chip first.** The makers state their own limits: LocalMCP and Peekaboo list macOS 15 or later, Keeploop lists Apple silicon and macOS 26 or later, Minutes names Apple silicon Macs, and ToolHive offers a DMG for Apple silicon or Intel.',
      '**Pick the client before the server.** The makers name the clients they work with, such as Claude Desktop, Claude Code, Cursor, Codex, VS Code or LM Studio, and ToolHive’s table lists Claude Desktop as not auto-configurable, so check that your client is on the maker’s list.',
      '**Choose an install route you can keep up.** The routes on this page are the Mac App Store, a disk image, a Homebrew formula or cask, and npm, Bun or npx; the npm and npx routes need Node.js, and the QMD and Peekaboo pages name version 22 or later.',
      '**Read each macOS prompt before you approve it.** Peekaboo lists Screen Recording and Accessibility access, and LocalMCP’s listing mentions Automation consent for Notes and iMessage; approve only what the job needs.',
      '**Give each server the narrowest access that works.** A local server runs with the privileges of your account, so start with one folder, one mailbox or one project, and prefer the modes that makers describe, such as Repomix’s `--sandbox` or Keeploop’s allow, ask and block rules.',
      '**Check where the model runs and how current the app is.** The Runs column shows Local or Hybrid, and a server on your Mac can still pass what it returns to a hosted model through your client; an app with no update for more than three months carries a warning on its tile and, for the picks, on this page.',
    ],
  },
  all: {
    title: 'All {N} Mac MCP Server and Skill Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged MCP servers and skills and whose record lists Mac under platforms. Many are chat clients, memory tools, video editors or voice studios that offer or use MCP next to their main job, so use the Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself.',
      'The picks follow each maker’s website, README or store listing, linked in the picks, including the macOS, chip and install details they state, and the official MCP documentation. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a server works or how fast it is.',
      'An app is only listed with its own PromptQuorum review. The picks cover different needs and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”. The tag also holds apps whose main job is another one, and this list leaves them out of the picks.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Approving macOS permissions without reading the prompt.** Peekaboo needs Screen Recording and Accessibility access, which let a tool see your screen and operate other apps, and its [README](https://github.com/openclaw/Peekaboo#readme) says any local program with the HTTP token can control the desktop with those permissions; approve only what the job needs.',
      '**Letting a server read more than the job needs.** [Repomix’s README](https://github.com/yamadashy/repomix#readme) says its MCP server can read any path your account can unless you use `--sandbox`; start with one folder, one mailbox or one project, and keep approval prompts on for anything that changes data.',
      '**Assuming every client works with every server setup.** [ToolHive’s client table](https://docs.stacklok.com/toolhive/reference/client-compatibility) lists Claude Desktop as not auto-configurable and [QMD’s README](https://github.com/tobi/qmd#readme) shows a manual Claude Desktop setting, so check your client on the maker’s page before you install.',
      '**Installing an Apple silicon app on an Intel Mac.** [Keeploop’s site](https://keeploop.app) lists Apple silicon and [Minutes’ site](https://useminutes.app) names Apple silicon Macs, so check your chip under About This Mac first.',
      '**Leaving an HTTP mode open.** [QMD’s README](https://github.com/tobi/qmd#readme) says the endpoints of `qmd mcp --http` are unauthenticated, and Peekaboo’s HTTP transport is off by default and token-protected when on; keep such modes on localhost or put your own sign-in in front.',
      '**Assuming “local” means no data goes online.** [LocalMCP’s listing](https://apps.apple.com/us/app/localmcp/id6811374818) says a client may send what it receives to its own services, and [Keeploop’s privacy page](https://keeploop.app/privacy) says requests go on to the AI app you connect; check the Runs column and your client’s settings.',
      '**Treating a permission prompt or a container as a safety guarantee.** An MCP server can read files, run commands or reach accounts with the access you give it, and neither a list like this nor a container makes that safe; this page is general information, not security or legal advice.',
      '**Recording other people without telling them.** Minutes records meetings and voice memos, and rules on recording calls differ by country, with some requiring everyone to agree, so get consent where the law requires it.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best MCP servers for a Mac?', a: 'It depends on what your AI client has to reach. LocalMCP and Keeploop reach Mac apps such as Mail, Calendar and Notes, Peekaboo lets an agent see and click Mac apps, QMD, Minutes, Engram and Repomix cover notes, meetings, memory and code, and ToolHive runs servers in containers. Start with one and add another only when you need it.' },
      { q: 'Which AI apps on a Mac work with these servers?', a: 'The makers name different clients: Claude Code appears on the LocalMCP, Keeploop, Peekaboo and QMD pages, Claude Desktop on the QMD and Repomix pages, and Cursor and Codex on several others. Keeploop also names ChatGPT and VS Code, and ToolHive lists LM Studio. Check your client on the maker’s page before you install.' },
      { q: 'Do I need Node.js or Homebrew to install them?', a: 'Not for all of them. LocalMCP comes from the Mac App Store, and Keeploop, ToolHive and RespectASO install from a disk image. Engram, Minutes, Repomix and Peekaboo offer Homebrew, QMD installs with npm or Bun, and the npm and npx routes need Node.js, for which the QMD and Peekaboo pages name version 22 or later.' },
      { q: 'Which of these servers run only on a Mac?', a: 'The directory records list only Mac for LocalMCP, Keeploop, Peekaboo and RespectASO, and also for Verdict, which is not one of the picks. The other picks list more systems; see the [Windows list](/power-local-llm/best-local-mcp-servers-for-windows) and the [Linux list](/power-local-llm/best-local-mcp-servers-for-linux) for those, and check the maker’s page for your system.' },
      { q: 'Which macOS permissions do they ask for?', a: 'The pages read for this list name few. [Peekaboo’s README](https://github.com/openclaw/Peekaboo#readme) lists Screen Recording and Accessibility, and [LocalMCP’s App Store listing](https://apps.apple.com/us/app/localmcp/id6811374818) says Notes and iMessage need macOS Automation consent. Read every prompt before you allow it, and approve only an app you installed from the maker’s own page.' },
      { q: 'Do these servers work on an Intel Mac?', a: 'It depends. Keeploop and RespectASO list Apple silicon, Minutes names Apple silicon Macs, and ToolHive offers a DMG for Apple silicon or Intel; the pages read for the other picks name no chip. Check your chip under About This Mac and the maker’s page before you install. Caretaky lists both. One exception is Wigolo: its [releases page](https://github.com/KnockOutEZ/wigolo/releases) lists macOS files for Apple silicon and Intel.' },
      { q: 'Do MCP servers send my data online?', a: 'A server runs on your Mac, but the AI client you connect receives what the server returns and may pass it to a hosted model. The Runs column shows Local or Hybrid, and a hybrid app can use cloud services for some features, such as the optional summaries in Minutes or the connection service in Keeploop.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or store listing, linked from its pick and from its PromptQuorum review.',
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
      '[Best Local MCP Servers for Windows](/power-local-llm/best-local-mcp-servers-for-windows), [for Linux](/power-local-llm/best-local-mcp-servers-for-linux) and [Offline](/power-local-llm/best-local-mcp-servers-offline): the sibling lists for the other systems and for working without internet.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents), [Best Local Computer-Use Agents](/power-local-llm/best-local-computer-use-agents), [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents) and [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the neighbour lists for the tools that use these servers.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a setup guide for connecting a local model through MCP.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): the Mac list for running local models themselves.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['MCP servers', 'macOS', 'Local AI'],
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
  slug: 'best-local-mcp-servers-for-mac',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-mcp-servers',
  roundup: { cats: ['mcp-servers-skills'], plat: 'mac' },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
