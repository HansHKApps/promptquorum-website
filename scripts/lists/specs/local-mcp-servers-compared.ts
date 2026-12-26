import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-mcp-servers-compared/de'
import { copy as fr } from './local-mcp-servers-compared/fr'
import { copy as ja } from './local-mcp-servers-compared/ja'
import { copy as zh } from './local-mcp-servers-compared/zh'
import { copy as es } from './local-mcp-servers-compared/es'
import { copy as pt } from './local-mcp-servers-compared/pt'
import { copy as ar } from './local-mcp-servers-compared/ar'
import { copy as ko } from './local-mcp-servers-compared/ko'

// Guide: MCP servers and the tools around them. Question answered: "what kinds of MCP servers, clients, gateways and skill tools exist and how do they differ?"
// The list page best-local-mcp-servers answers "which one should I pick?" and its four sub-lists pick per system or condition; this guide has no picks and no ranking.
// The directory tag mcp-servers-skills is broad: single-purpose MCP servers, memory servers for coding agents, gateways, chat and agent apps that act as MCP clients,
// browser / screen / desktop control tools, skill toolkits and scanners, and apps (video editors, notes, diagrams, voice studios, a health record, a trading platform)
// that ship an MCP server as an extra all carry it, so the kinds section is the map and the agent, memory, gateway and computer-use guides are the deeper per-kind comparisons.
export const en: GuideCopy = {
  title: 'Local MCP Servers Compared: Kinds, Clients, Gateways and Licences',
  seoTitle: 'Local MCP Servers Compared: Kinds, Platforms, Licences',
  metaDescription: 'Local MCP servers compared by kind: data servers, memory, gateways, clients, browser control and skills. Platforms, price, licence and where they run.',
  twitterDescription: 'Seven kinds of local MCP servers and related tools and how they differ: what they reach, where they run, platforms, price and licence, in one table.',
  intro: 'The directory tag MCP servers and skills holds more than servers: it also holds the apps that connect to them, gateways that sit between the two, memory tools for coding agents and tools that check skills. This guide sorts the {N} reviewed apps that carry the tag into seven kinds and shows how they differ in what they reach, where they run, how you use them, platforms, price and licence. It does not rank them; for picks, use the list page linked below.',
  audience: 'People comparing local MCP servers and related tools who first need to know which kind fits their job: giving an AI app access to one data source, keeping agent memory, running many servers behind one address, connecting a chat app, controlling a browser or checking skills',
  readTime: '8 min read',
  primaryTerm: 'mcp servers compared',
  targetKeywords: ['mcp servers compared', 'mcp server comparison', 'types of mcp servers', 'mcp client vs mcp server', 'mcp gateway vs mcp server', 'local mcp servers', 'open source mcp servers', 'mcp server alternatives'],
  leadAnswerBlock: '**The {N} apps tagged MCP servers and skills fall into seven kinds: data servers, memory servers, gateways, MCP clients, browser and desktop control tools, skill tools, and apps that offer an MCP server as an extra. They differ in what they reach, where they run, interface, platforms, price and licence.**',
  quickAnswer: {
    question: 'What kinds of MCP servers and related tools exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds, and the role in the MCP chain decides the kind: a server that offers data or actions, an app that connects to servers, a gateway between the two, or a skill that is not a server at all. Within a kind, apps differ in what they reach, where they run (Local or Hybrid), how you use them, which platforms they support, and their price and licence.',
    bullets: [
      'Servers: data servers reach one source such as notes, mail, bank accounts or code, and memory servers keep what an agent learns.',
      'Between and around servers: gateways and server managers sit between clients and servers, and skills are instructions for a coding agent, not servers.',
      'Apps that connect: chat and agent apps with MCP support, and browser, screen and desktop control tools.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'MCP tools split into servers that offer data or actions, apps that connect to them, gateways in between and skills, so the useful comparison is first by kind and then by what they reach, where they run, interface, platform, price and licence.',
    plain: 'MCP (Model Context Protocol) is an open standard that lets an AI app use outside tools and data, and an MCP server is the program that offers them. A skill is a package of instructions for a coding agent and is not a server. “Local” means the app runs on your own computer; “Hybrid” means parts can use a cloud service.',
    items: [
      'Seven kinds: data servers, memory servers, gateways and server managers, chat and agent apps with MCP support, browser, screen and desktop control tools, skill toolkits and scanners, and apps with an MCP server as an extra.',
      'The directory’s MCP tag is broad: many apps in the table are video editors, notes apps or voice studios whose main job is something else.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'Every server runs with the access you give it, so read what it can reach before you connect it.',
      'There is no ranking here. For picks, see the [list of MCP servers and skills for local AI](/power-local-llm/best-local-mcp-servers).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of MCP Servers and Related Tools',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Data servers for one source.** They give an AI app access to one kind of data or one job: notes and documents, Mac mail and calendar, bank accounts, or a codebase. You run them yourself and connect them to an MCP client such as Claude Code. Examples: {app:qmd}, {app:localmcp}, {app:codanna}, {app:bankmcp}.',
      '**Memory servers for agents.** They keep what an agent learns, as Markdown files or in a local database, and serve it over MCP so that a later session or another agent can find it again. Check on the maker’s page what each one stores and whether it captures session content through hooks. Examples: {app:basic-memory}, {app:mcp-memory-service}, {app:engram}, {app:superlocalmemory}. The [agent memory comparison](/power-local-llm/local-ai-agent-memory-compared) goes deeper.',
      '**Gateways and server managers.** They sit between your AI clients and several servers or model providers: one address for many MCP servers, rules for which tools and models clients may use, or a managed place to run servers. They suit people who run more than a few servers. Examples: {app:toolhive}, {app:mcphub}, {app:agentgateway}, {app:obot}. The [routers and gateways comparison](/power-local-llm/local-llm-routers-gateways-compared) covers the model-routing side.',
      '**Chat and agent apps with MCP support.** These are the apps that connect to MCP servers and let a model use their tools. They are desktop or mobile apps, and the model can be a hosted one with your own key or, in some apps, a local one, so check the Runs column. Examples: {app:5ire}, {app:kelivo}, {app:pygpt}, {app:openwork}.',
      '**Browser, screen and desktop control tools.** They let an agent look at your screen, click, type or work in your signed-in browser, as a command-line tool, an extension or an MCP server that a coding agent calls. They act with your permissions, so what they may do without asking matters. Examples: {app:browser-mcp}, {app:tabpilot}, {app:peekaboo}, {app:cua}. The [computer-use agents comparison](/power-local-llm/local-ai-computer-use-agents-compared) goes deeper.',
      '**Skill toolkits and skill scanners.** A skill is a package of instructions, and sometimes code, that a coding agent loads; it is not an MCP server. Some tools install a set of skills and some check a skill before you install it. Examples: {app:ecc}, {app:skillspector}.',
      '**Apps with an MCP server as an extra.** Their main job is something else, such as video editing, notes, diagrams or screen search, and an MCP server lets an AI agent use that job from outside. They carry the MCP tag, but you would choose them for the main job. Examples: {app:fablecut}, {app:solomd}, {app:next-ai-draw-io}, {app:screenpipe}.',
    ],
  },
  differ: {
    title: 'How MCP Servers and Related Tools Differ',
    items: [
      '**Role in the MCP chain.** The MCP documentation calls the AI application the host, which opens one client for each server, and a server is the program that provides tools, data or prompt templates. Gateways sit between hosts and servers, and skills are not part of the protocol at all. The table has no role column, so the kinds above are the guide to it.',
      '**How it connects.** MCP defines two transports: stdio, for a server on the same machine as the client, and Streamable HTTP, which also reaches remote servers and supports authentication. Local servers over stdio typically serve one client and remote servers many. Some apps offer both: the [QMD README](https://github.com/tobi/qmd) describes stdio by default with an optional HTTP mode, and the [Codanna README](https://github.com/bartolli/codanna) lists stdio, HTTP and HTTPS.',
      '**Where the work runs.** The Runs column shows Local or Hybrid. A server can run on your own computer while the client you connect passes what it returns to a hosted model, so the column describes the app, not your whole setup; check the review and your client’s settings.',
      '**How you use it.** The Interface column shows command-line interface, plugin or extension, desktop app, web UI, library or SDK. Most data and memory servers are command-line tools or plugins, clients are desktop or mobile apps, and several gateways offer a web dashboard and a command line.',
      '**What it can reach and do.** Servers differ in the source they open up (notes, mail, code, bank accounts, your screen or browser) and in whether they only read or can also act. The [BankMCP site](https://bankmcp.dk) describes read-only access, and the [Peekaboo site](https://peekaboo.sh) describes an agent that can click, type and drag in Mac apps.',
      '**Platforms, price and licence.** Some apps run on one system only, such as {app:localmcp} and {app:peekaboo} on the Mac, while many command-line tools list Mac, Windows and Linux. Each app is labelled Free, Freemium or Paid and has a licence label; licences in the table range from MIT and Apache-2.0 to AGPL-3.0 and proprietary, and Freemium means a free tier or core with limits or paid extras.',
      '**Last update.** Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. A date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} MCP Server, Client and Skill Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the MCP servers and skills tag, including clients, gateways, memory servers and a few apps whose main job is far from MCP. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed or accuracy comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier or core with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Proprietary. A label can carry a note, and long labels are cut with an ellipsis, so open the review for the full terms; models an app downloads or calls can carry their own licences.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the app and any model it uses run on your own device. Hybrid means parts can use a cloud service or a remote model server; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which app is right for you. For picks, use the [list of MCP servers and skills for local AI](/power-local-llm/best-local-mcp-servers).',
      'It makes no claim about speed, quality or security. The table is built from directory records, not from measurements or code audits, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'It does not say which client works with which server. Support depends on the transport and the features each side offers, so check the maker’s page and your client’s documentation before you connect one to the other.',
      'MCP servers and skills run with the access you give them: one can read your files or mail, and another can act in your browser or desktop. Read what a tool can reach before you connect it, install it only from the maker’s own page and give it the narrowest access that works.',
      'Facts change. Prices, licences, platforms and features change with new releases, so check the maker’s page before you install or pay. This guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or store listing, and the terms host, client and server follow the MCP architecture documentation. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; models an app downloads or calls carry their own licences.',
      'PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, an app with no dated update is shown without a date, never as “no update”, and the tag also holds a few apps whose main job is far from MCP.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of MCP servers and related tools?', a: 'There are seven kinds in the directory: data servers for one source, memory servers for agents, gateways and server managers, chat and agent apps with MCP support, browser, screen and desktop control tools, skill toolkits and scanners, and apps with an MCP server as an extra. Many apps cover more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between an MCP server, an MCP client and an MCP gateway?', a: 'An MCP server is a program that offers tools, data or prompt templates. The MCP client is the connection that the AI application, called the host, opens to each server, and a gateway sits between clients and several servers, for example to give many servers one address or to add access rules. The [MCP architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) defines host, client and server, and this guide calls the apps that connect “clients” for short.' },
      { q: 'Is an agent skill the same as an MCP server?', a: 'No. A skill is a package of instructions, and sometimes code, that a coding agent such as Claude Code or Codex loads to follow a procedure, while an MCP server offers tools and data that the agent calls over the protocol. Both run with the access you give them, which is why the directory also lists tools that scan skills and tools that contain servers.' },
      { q: 'Do MCP servers run on my computer or in the cloud?', a: 'Both exist. According to the MCP documentation, a server started over stdio runs on the same machine as the client, while a remote server uses Streamable HTTP and runs elsewhere. The Runs column shows Local or Hybrid for each app, and even a local server returns its results to a client that may pass them to a hosted model, so read the review and your client’s settings.' },
      { q: 'Which MCP servers are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source, and some open-source apps have paid editions or paid cloud services. Models an app downloads or calls can carry their own licences.' },
      { q: 'Do MCP servers work with a local model such as Ollama?', a: 'The model runs in the client you connect, not in the server, so choose a client that supports MCP and your local model. The [5ire website](https://5ire.app) lists Ollama among its model providers, and the [Ollama MCP setup guide](/power-local-llm/local-ai-agents-with-mcp) shows a working setup. Some tools, such as the skill scanner {app:skillspector}, can also call a local model for their own analysis.' },
      { q: 'Are MCP servers safe to install?', a: 'Not automatically. A local server runs with your account’s privileges, so a faulty or malicious one could read files or run commands. The official [MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) recommend restricted access, so install from the maker’s own page, read what the server can reach and give it the narrowest access that works. This guide is not a security audit of any app.' },
      { q: 'Which MCP server should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of MCP servers and skills for local AI](/power-local-llm/best-local-mcp-servers), or use the list for one system: [Mac](/power-local-llm/best-local-mcp-servers-for-mac), [Windows](/power-local-llm/best-local-mcp-servers-for-windows), [Linux](/power-local-llm/best-local-mcp-servers-for-linux) or [offline use](/power-local-llm/best-local-mcp-servers-offline).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      '[MCP architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) and [MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices): the terms host, client and server, the two transports and the advice to restrict access.',
      'Maker pages checked for data servers: [QMD](https://github.com/tobi/qmd), [LocalMCP](https://www.mobilebox-consulting.de/weitere-anwendungen/localmcp/), [Codanna](https://github.com/bartolli/codanna), [BankMCP](https://bankmcp.dk).',
      'Maker pages checked for memory servers: [Basic Memory](https://github.com/basicmachines-co/basic-memory), [mcp-memory-service](https://github.com/doobidoo/mcp-memory-service), [Engram](https://github.com/Gentleman-Programming/engram), [SuperLocalMemory](https://superlocalmemory.com).',
      'Maker pages checked for gateways and server managers: [ToolHive](https://docs.stacklok.com/toolhive), [MCPHub](https://github.com/samanhappy/mcphub), [agentgateway](https://agentgateway.dev), [Obot](https://obot.ai).',
      'Maker pages checked for chat and agent apps with MCP support: [5ire](https://5ire.app), [Kelivo](https://github.com/Chevey339/kelivo), [PyGPT](https://pygpt.net), [OpenWork](https://openworklabs.com).',
      'Maker pages checked for browser, screen and desktop control tools: [Browser MCP](https://browsermcp.io), [TabPilot](https://buildverse.fun/tabpilot), [Peekaboo](https://peekaboo.sh), [Cua](https://cua.ai).',
      'Maker pages checked for skill toolkits and scanners: [ECC](https://ecc.tools), [SkillSpector](https://docs.nvidia.com/skills/scanning-agent-skills).',
      'Maker pages checked for apps with an MCP server as an extra: [FableCut](https://fablecut.space), [SoloMD](https://solomd.app), [Next AI Draw.io](https://github.com/DayuanJiang/next-ai-draw-io), [Screenpipe](https://screenpipe.com).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best MCP Servers and Skills for Local AI](/power-local-llm/best-local-mcp-servers): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac): a separate list with its own picks for one system.',
      '[Best Local MCP Servers for Windows](/power-local-llm/best-local-mcp-servers-for-windows): a separate list with its own picks for one system.',
      '[Best MCP Servers for Linux](/power-local-llm/best-local-mcp-servers-for-linux): a separate list with its own picks for one system.',
      '[Best Offline MCP Servers](/power-local-llm/best-local-mcp-servers-offline): a separate list with its own picks for use without an internet connection.',
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the same kind of comparison for the agents that connect to MCP servers.',
      '[Local AI Agent Memory Compared](/power-local-llm/local-ai-agent-memory-compared): the deeper comparison of the memory tools in the second kind.',
      '[Local LLM Routers and Gateways Compared](/power-local-llm/local-llm-routers-gateways-compared): the deeper comparison of gateways, including those that route model requests.',
      '[Local AI Computer-Use Agents Compared](/power-local-llm/local-ai-computer-use-agents-compared): the deeper comparison of browser, screen and desktop control tools.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the umbrella guide that compares coding assistants, agent frameworks and workflow tools, where MCP servers and skills plug in.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a step-by-step setup for one local model; this guide shows what else exists.',
      '[MCP vs. API Explained](/local-llms/mcp-vs-api-explained): what the Model Context Protocol is and how it relates to an ordinary API.',
      '[MCP 2026-07-28: What Changed and What It Means for Local AI Users](/power-local-llm/mcp-spec-changes-local-ai): the news page on one version of the protocol specification.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['MCP servers', 'Model Context Protocol', 'Agent skills'],
}

export const spec: GuideSpec = {
  slug: 'local-mcp-servers-compared',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-mcp-servers',
  roundup: { cats: ['mcp-servers-skills'], columns: ['interfaces'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
