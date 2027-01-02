import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-mcp-servers-for-linux/de'
import { copy as fr } from './best-local-mcp-servers-for-linux/fr'
import { copy as ja } from './best-local-mcp-servers-for-linux/ja'
import { copy as zh } from './best-local-mcp-servers-for-linux/zh'
import { copy as es } from './best-local-mcp-servers-for-linux/es'
import { copy as pt } from './best-local-mcp-servers-for-linux/pt'
import { copy as ar } from './best-local-mcp-servers-for-linux/ar'
import { copy as ko } from './best-local-mcp-servers-for-linux/ko'

// Sub-list of best-local-mcp-servers (wave 3): "which MCP server should I pick on Linux?"
// Picks chosen for Linux: install route (script, package, container, Python, Node.js, single binary), runtime limits (glibc, Python version, CPU architecture),
// where the server listens and what the maker says about hooks and sandboxed clients. Each pick checked on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best MCP Servers for Linux: 9 Picks for Terminal, Docker and Headless Machines',
  seoTitle: 'Best MCP Servers for Linux: 9 Picks for Local AI Tools',
  metaDescription: 'Nine MCP servers for Linux: Codanna, ToolHive, XERJ, Engram, AgentMemory and more. Install route, runtime needs, licence and last update for each tool.',
  twitterDescription: 'Which MCP server should you pick on Linux? Nine tools for code, documents, memory, containers and skills, with install route, runtime limits, licence and facts from the app records.',
  intro: 'Nine tools cover the main ways to give a local AI tool access to code, documents, memory and skills on a Linux machine: {app:wigolo}, {app:codanna}, {app:toolhive}, {app:xerj}, {app:code-graph-rag}, {app:engram}, {app:agentmemory}, {app:repomix} and {app:skillspector}. This list is for Linux, so each pick was read against its maker’s README or docs for how it installs and what it needs there; for the general choice by need, see the [list for every system](/power-local-llm/best-local-mcp-servers). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Linux apps tagged MCP servers and skills.',
  audience: 'Linux users who run a local AI app or a coding agent and want to connect it to code, documents, memory or skills, on a desktop, a laptop or a headless machine',
  readTime: '8 min read',
  primaryTerm: 'best mcp servers for linux',
  targetKeywords: ['mcp servers linux', 'best mcp servers for linux', 'mcp server ubuntu', 'local mcp server linux', 'mcp server docker linux', 'ollama mcp server linux', 'mcp memory server linux', 'linux mcp server list'],
  leadAnswerBlock: '**Pick by the job, then check the Linux install: Codanna for code, XERJ for documents and logs, Engram or AgentMemory for memory, and ToolHive to run any other server in a container.** Repomix packs a repository, and SkillSpector scans skills before you install them.',
  quickAnswer: {
    question: 'What is the best MCP server for Linux?',
    answer: 'There is no single best server, because each one reaches something different, so choose by what your AI tool must read and by the install route your system supports. The picks install with a script, a package, a container image, Python tooling or a single binary, and each section names the route and the runtime it needs.',
    bullets: [
      'Code: Codanna for search and call graphs, Code-Graph-RAG for a graph you can query and edit through. Documents and logs: XERJ.',
      'Memory: Engram (one binary, one SQLite file) or AgentMemory (a local daemon with Linux paths and sandbox notes).',
      'Containers: ToolHive, which needs Docker or Podman first. A repository as one file: Repomix, with a sandbox flag.',
      'Skills: scan them with SkillSpector, which also runs from Docker.',
      'Another system or condition: the [Mac list](/power-local-llm/best-local-mcp-servers-for-mac), the [Windows list](/power-local-llm/best-local-mcp-servers-for-windows) or the [offline list](/power-local-llm/best-local-mcp-servers-offline).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine MCP servers and skill tools are picked for Linux by install route, runtime limits and what they reach, with price, platforms and licence read from each app’s directory record.',
    plain: 'MCP (Model Context Protocol) is an open standard that lets an AI app use outside tools and data, and an MCP server is the program that offers them. On Linux a server runs under your user account, so what it can read depends on that account and on any container around it. A skill is a package of instructions, and sometimes code, that a coding agent loads.',
    items: [
      'Code: {app:codanna} for search and call graphs, {app:code-graph-rag} for a code graph with editing tools.',
      'Documents and logs: {app:xerj}. A repository as one file: {app:repomix}.',
      'Memory: {app:engram} in one binary, {app:agentmemory} as a daemon with Docker and Flatpak notes.',
      'Containers and skills: {app:toolhive} runs servers in containers, {app:skillspector} scans skills before you install them.',
      'Every server runs with the access you give it, so read what it can reach before you connect it.',
      'Web search without an API key: {app:wigolo}.',
    ],
  },
  which: {
    title: 'Which Server for Which Linux Situation',
    text: '**Start with where the server will run (a desktop, a headless machine or a container host), then match the install route to what that system already has.** Each line names the tool to try first; the [list for every system](/power-local-llm/best-local-mcp-servers) covers the general choice by need.',
    items: [
      '**A headless server or a VM over SSH:** {app:xerj} and {app:engram} are single programs without a database server, and {app:toolhive} has a command-line version for hosts with Docker or Podman.',
      '**A desktop with Docker or Podman:** {app:toolhive}, whose docs list a .deb, an .rpm and a tarball for the desktop app.',
      '**An older distribution:** check the runtime first. {app:codanna} lists glibc and compiler minimums for building with Cargo, and {app:code-graph-rag} needs Python 3.12, which Debian Bookworm does not ship.',
      '**A Flatpak or Snap client:** {app:agentmemory} documents a proxy setting for sandboxed clients that cannot reach the host’s localhost.',
      '**Screen history on X11 or Wayland:** the [ScreenMind review](/power-local-llm/screenmind-review) covers an app whose README lists both; it says Linux hotkeys need root or the input group.',
      '**Another system or condition:** the [Mac](/power-local-llm/best-local-mcp-servers-for-mac), [Windows](/power-local-llm/best-local-mcp-servers-for-windows) and [offline](/power-local-llm/best-local-mcp-servers-offline) lists; for Linux apps in general see [Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux).',
      '**Live web search and page fetching for your agent:** {app:wigolo}.',
    ],
  },
  picks: [
    {
      slug: 'codanna',
      role: 'Code Search With a Linux Install Script',
      bestFor: 'Code search and call graphs',
      why: '**Codanna is a free, Apache-2.0 server that indexes your code on your own machine and answers a coding agent’s questions about it over MCP or the command line.** Its [README](https://github.com/bartolli/codanna#readme) lists Linux among the systems for its install script, also offers Homebrew and Nix, says the release binaries are built on Ubuntu 24.04, and starts the server over stdio with `codanna serve`, with HTTP and HTTPS as options.',
      skip: 'Skip it if your distribution is older than the README’s limits: the Cargo route needs glibc 2.38 or newer and libstdc++ from GCC 13 or newer, so check your system before you choose it. The index also needs an embedding model of about 150 MB that downloads on first use, and the README calls Windows support experimental.',
    },
    {
      slug: 'toolhive',
      role: 'Containers for Third-Party Servers on Docker or Podman',
      bestFor: 'Running servers in containers',
      why: '**ToolHive is an Apache-2.0 platform from Stacklok that starts each MCP server in its own container and connects it to your AI client, from a desktop app or the `thv` command line.** The [desktop install docs](https://docs.stacklok.com/toolhive/guides-ui/install) list a .deb, an .rpm and a tarball for Linux, and the [CLI docs](https://docs.stacklok.com/toolhive/guides-cli/install) offer Homebrew or a linux_amd64 or linux_arm64 tarball.',
      skip: 'Skip it if you cannot run a container runtime: the docs list Docker, Podman, Colima or Rancher Desktop as requirements. The desktop docs list x86_64 for Linux and say error reporting is on by default and can be switched off in settings, and the CLI docs say anonymous usage metrics can be disabled with `thv config usage-metrics disable`.',
    },
    {
      slug: 'xerj',
      role: 'One Static Binary for Documents, Logs and Code',
      bestFor: 'Documents, logs and code',
      why: '**XERJ is an Apache-2.0 search engine in one static binary that indexes documents, logs and source code and offers an MCP server so an AI tool can search them.** Its [README](https://github.com/xerj-org/xerj#readme) says it has no JVM and no dependencies, is prebuilt for Linux on x86-64 and arm64, installs with a one-line script, and reads formats such as PDF, DOCX, mail, JSON, CSV and common log formats. You start a node first, and `xerj mcp` then speaks MCP over stdio.',
      skip: 'Skip it if you want a stable release or only plain Apache-2.0 binaries: the README names a release candidate and says the optional XERJ-Query model crates in the release binaries are proprietary and off by default. The README says its `--insecure` flag turns off TLS and API-key sign-in and gives every caller superuser access, so it limits that mode to one user on a development machine, and that a fresh node binds only to 127.0.0.1.',
    },
    {
      slug: 'code-graph-rag',
      role: 'Code Knowledge Graph You Install With Python Tooling',
      bestFor: 'Code graph and guided edits',
      why: '**Code-Graph-RAG is a free, MIT-licensed tool that parses a codebase into a knowledge graph and serves graph queries and code edits to AI clients over MCP with `cgr mcp-server`.** Its [README](https://github.com/vitali87/code-graph-rag#readme) names Linux on x86_64 and aarch64 for its native extension, installs with `uv tool install` or pipx, and says the graph lives in an embedded SQLite file by default, with no database server and no Docker.',
      skip: 'Skip it on an older distribution or if you want read-only access: the README needs Python 3.12 or newer, notes that Debian Bookworm ships 3.11, and says the MCP server lets a client query and edit your codebase, so keep the repository under version control first. Memgraph and Neo4j are opt-in backends, and the `--clean` option deletes every project in the shared graph.',
    },
    {
      slug: 'engram',
      role: 'Memory in One Go Binary and One SQLite File',
      bestFor: 'Memory without a runtime',
      why: '**Engram is a free, MIT-licensed memory tool for coding agents: it keeps the decisions and fixes an agent saves in one SQLite file on your machine and serves them over MCP.** Its [install guide](https://github.com/Gentleman-Programming/engram/blob/main/docs/INSTALLATION.md) lists Linux amd64 and arm64 release tarballs, Homebrew and `go install`, and the [README](https://github.com/Gentleman-Programming/engram#readme) says it needs no Node.js, Python or Docker.',
      skip: 'Skip it if the data directory has to live on a network share: the install guide says to use local disk and rejects known NFS and SMB/CIFS locations. Git Sync and the optional Engram Cloud are separate ways to share memory, so read the setup before anything leaves the machine.',
    },
    {
      slug: 'agentmemory',
      role: 'Memory Daemon With Linux Paths and Sandbox Notes',
      bestFor: 'Memory on a Linux box',
      why: '**AgentMemory is a free, Apache-2.0 memory server for coding agents that runs a local daemon and offers search and saved memory over MCP and a REST API.** According to its [README](https://github.com/rohitg00/agentmemory#readme) it needs Node.js 20 or newer, uses curl, sh and tar for its runtime setup on Linux, binds its API and viewer to loopback by default, keeps data in `$XDG_DATA_HOME/agentmemory` or `~/.local/share/agentmemory`, and has a prebuilt self-hosting image.',
      skip: 'Skip it if you do not want hooks that record your work: the README says they capture prompts, assistant replies and tool names, inputs and outputs, with secrets and `<private>` tags stripped before storage. The README adds that a configured cloud embedding provider can receive filtered text, and that Flatpak or Snap clients that cannot reach the host’s localhost need its proxy setting.',
    },
    {
      slug: 'repomix',
      role: 'Pack a Repository With a Sandbox Flag',
      bestFor: 'A repository as one file',
      why: '**Repomix is a free, MIT-licensed command-line tool that packs a repository into one AI-readable file, and `repomix --mcp` runs it as an MCP server.** Its [README](https://github.com/yamadashy/repomix#readme) lists npx, npm, Docker and Homebrew (macOS and Linux) as install routes, and `repomix --mcp --sandbox <dir>` confines the server’s file tools to one workspace directory.',
      skip: 'Skip it if you want a searchable index, because it packs a snapshot into a file instead. Without `--sandbox` the README says the MCP server can read any path your user can and trusts the config file in the directory it packs, which can run code, and its remote tool can clone GitHub repositories; use the flag for repositories you did not write.',
    },
    {
      slug: 'skillspector',
      role: 'Scan Skills Before They Reach Your Machine',
      bestFor: 'Checking skills',
      why: '**SkillSpector is NVIDIA’s free, Apache-2.0 command-line scanner that checks an agent skill for risky instructions and code before you install it.** According to its [README](https://github.com/NVIDIA/SkillSpector#readme) it installs with `uv tool install` or runs from Docker with the skill folder mounted read-only, runs as an MCP server with `skillspector mcp`, and names Linux x86-64 and AArch64 for its optional isolated check of npm dependencies.',
      skip: 'Skip it if you expect a guarantee: the README calls it defense in depth, not a sandbox. The README says its HTTP transport ships without authentication and binds only to loopback, and that its default scan passes eligible file contents to a model endpoint; `--no-llm` limits it to static checks, and an Ollama provider lets the model step run on your own machine.',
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
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose on Linux',
    items: [
      '**Pick an install route your system already supports.** The picks use a script or binary (Codanna, XERJ, Engram), a container runtime (ToolHive), Python tooling (Code-Graph-RAG, SkillSpector) or Node.js (AgentMemory, Repomix, Wigolo), so match the route to what is installed.',
      '**Check the CPU architecture and runtime versions before you install.** The makers state limits: Codanna’s Cargo route needs glibc 2.38 or newer, Code-Graph-RAG needs Python 3.12 or newer, and ToolHive’s desktop app lists x86_64 while its command line also has an arm64 tarball.',
      '**Decide where the server listens.** The MCP security guidance recommends the stdio transport for local servers because it limits access to the client that started them, and an authorization token for HTTP modes; XERJ, AgentMemory and SkillSpector describe loopback binds, so leave them there.',
      '**Give each server the narrowest access that works.** The same guidance says local servers run with the privileges of the client and suggests restricted file, network and system access, for example with containers; start with one repository or one folder and keep approval prompts on for anything that changes data.',
      '**Check where the model runs.** The Runs column shows Local or Hybrid, and a server can run on your machine while the client you connect sends what it returns to a hosted model.',
      '**Check the update date and the licence.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; read the Licence column and the caveats in each pick, for example XERJ’s proprietary model crates.',
    ],
  },
  all: {
    title: 'All {N} Linux Apps Tagged MCP Servers and Skills',
    text: 'This table lists every app with a PromptQuorum review that is tagged MCP servers and skills and whose record lists Linux under platforms. Apps whose main job is another one, such as video editors, chat clients and notes apps, are left out; memory tools, gateways and code tools stay in. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads carry their own licences.',
      'The picks follow each maker’s README, documentation or website, linked in the picks, including the Linux install route and runtime limits they state, and the official MCP security guidance. PromptQuorum did not benchmark these apps for this list, so it makes no claim about how well a server works or how fast it is.',
      'An app is only listed with its own PromptQuorum review. The picks cover different jobs and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing a server without reading what it can reach.** A local MCP server acts with your account’s permissions, so one that reads files, runs commands or reaches accounts can change or expose whatever that account can reach; this is general information, not legal or security advice.',
      '**Using a newer-runtime install on an older distribution.** Codanna’s README sets glibc and compiler minimums for its Cargo route, and Code-Graph-RAG’s README notes that Debian Bookworm ships Python 3.11, so check your glibc and Python versions before you start.',
      '**Leaving an HTTP mode open beyond localhost.** XERJ’s README says `--insecure` turns off TLS and authentication, SkillSpector’s README says its HTTP transport ships without authentication, and the MCP guidance advises an authorization token for HTTP modes; keep such modes on 127.0.0.1 or put your own sign-in in front.',
      '**Letting a client edit code with no way back.** Code-Graph-RAG’s README describes an MCP server that can edit your codebase, so put the repository under version control and review every change before you keep it.',
      '**Forgetting what a memory tool records.** AgentMemory’s README says its hooks capture prompts, replies and tool output with secrets stripped, and Engram offers Git Sync and an optional cloud; read what is saved and where it goes before you switch on a hook or a sync.',
      '**Assuming a container or a scan makes a server safe.** A container narrows what a server can reach, and SkillSpector’s README calls its scan defense in depth, not a sandbox; neither is a guarantee, so keep the software updated and the access narrow.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best MCP server for Linux?', a: 'It depends on what you want your AI tool to reach: Codanna or Code-Graph-RAG for code, XERJ for documents and logs, Engram or AgentMemory for memory, Repomix to pack a repository and ToolHive to run other servers in containers. Pick the one whose install route fits your system, and add more only when you need them.' },
      { q: 'Which MCP servers run on a headless Linux machine?', a: 'Each pick has a command-line route. XERJ and Engram are single programs without a database server, ToolHive has a command-line version that needs Docker or Podman, and AgentMemory runs a local daemon. Check each pick’s install route and, for HTTP modes, where it listens.' },
      { q: 'Do I need Docker to run MCP servers on Linux?', a: 'Not for most of these picks. ToolHive needs Docker, Podman or a similar container runtime, SkillSpector can run from Docker or from uv, and the others install as a binary, a script or a Python or Node.js tool; the Code-Graph-RAG README says its default setup needs no Docker.' },
      { q: 'Which of these servers work on an older Linux distribution?', a: 'Check the limits the makers state. Codanna’s Cargo route needs glibc 2.38 or newer and libstdc++ from GCC 13 or newer, its release binaries are built on Ubuntu 24.04, Code-Graph-RAG needs Python 3.12 or newer, and ToolHive’s desktop app lists x86_64. Neither Engram’s nor XERJ’s README lists a minimum distribution version, so test a prebuilt download before you depend on it.' },
      { q: 'Can a Flatpak or Snap app use a local MCP server?', a: 'It depends on the client. AgentMemory’s README says sandboxed MCP clients, including Flatpak and Snap apps, may not reach the host’s localhost, and it documents a proxy setting and a reachable URL for that case. For other servers, check whether your client’s sandbox can start the server’s command or reach its port.' },
      { q: 'Are MCP servers safe to install on Linux?', a: 'Not automatically. A local MCP server runs with the privileges of the client that starts it, so a faulty or malicious one could read files or run commands as your user. The official [MCP security guidance](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) recommends restricted access, a consent step before commands run and sandboxing such as containers, so install from the maker’s own page and give each server the narrowest access that works.' },
      { q: 'Do these servers work with a local model such as Ollama?', a: 'The model runs in the client you connect, not in the server, so choose a client that supports MCP and your local model; the [Ollama MCP setup guide](/power-local-llm/local-ai-agents-with-mcp) covers one route. SkillSpector can also call a local model for its own analysis, because its README describes an Ollama provider.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official README, documentation or website, linked from its pick and from its PromptQuorum review.',
      '[MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices): the risks of local servers, the stdio recommendation and the advice to restrict access.',
      '[ToolHive install docs](https://docs.stacklok.com/toolhive/guides-ui/install) and [CLI install docs](https://docs.stacklok.com/toolhive/guides-cli/install): the Linux routes and container runtimes.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools, where MCP servers and skills plug in.',
      '[Best MCP Servers and Skills for Local AI](/power-local-llm/best-local-mcp-servers): the parent list, with picks by what your AI tool needs to reach on any system.',
      '[Best MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac), [for Windows](/power-local-llm/best-local-mcp-servers-for-windows) and [offline](/power-local-llm/best-local-mcp-servers-offline): the sibling lists for the other systems and for use without internet.',
      '[Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux): the Linux list for chat, coding and other local AI apps rather than MCP servers.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents) and [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the agents and terminal tools that connect to these servers.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a setup guide for connecting a local model through MCP, and [MCP vs. API Explained](/local-llms/mcp-vs-api-explained) for the concept.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['MCP servers', 'Linux', 'Local AI'],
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
  slug: 'best-local-mcp-servers-for-linux',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-mcp-servers',
  roundup: { cats: ['mcp-servers-skills'], plat: 'linux', exclude: ['5ire', 'autoclip', 'cozyclay', 'kelivo', 'kition', 'masscode', 'minutes', 'mirobody', 'next-ai-draw-io', 'nowen-note', 'openchatcut', 'openhuman', 'openwork', 'papersgpt', 'pygpt', 'quantdinger', 'solomd', 'trendradar', 'yovoice'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
