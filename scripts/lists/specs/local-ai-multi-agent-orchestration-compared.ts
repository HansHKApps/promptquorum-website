import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-multi-agent-orchestration-compared/de'
import { copy as fr } from './local-ai-multi-agent-orchestration-compared/fr'
import { copy as ja } from './local-ai-multi-agent-orchestration-compared/ja'
import { copy as zh } from './local-ai-multi-agent-orchestration-compared/zh'
import { copy as es } from './local-ai-multi-agent-orchestration-compared/es'
import { copy as pt } from './local-ai-multi-agent-orchestration-compared/pt'
import { copy as ar } from './local-ai-multi-agent-orchestration-compared/ar'
import { copy as ko } from './local-ai-multi-agent-orchestration-compared/ko'

// Guide: multi-agent orchestration. Question answered: "what kinds of tools coordinate several local AI agents, and how do they differ in how agents are defined, routed, approved and logged?"
// There is no matching "Best ..." list page and no sub-list, so the spec has no listSlug and the page links the neighbouring lists and guides instead.
// Overlap: local-ai-agents-compared has a kind "Teams of agents and control planes" (paperclip, multica, helix, orkas) and a kind "Libraries and frameworks" (browser-use, metagpt, babyagi);
// this guide is the dedicated overview of the orchestration layer and says so in `related`. The agents guide is about single agents, the terminal-coding-agents guide about the agents themselves.
// Table = directory tag multi-agent-orchestration, with four additions (langgraph, microsoft-agent-framework, semantic-kernel, rapr-ai: their makers describe orchestration or agent teams, tag agent-frameworks only)
// and one removal (holaos: its maker page describes a benchmark runner for open models, no multi-agent feature). autogen (archived) and swarm-workspace-manager (record says cloud) drop out of every table automatically.
export const en: GuideCopy = {
  title: 'Local AI Multi-Agent Orchestration Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local Multi-Agent Orchestration Compared: Kinds, Licences',
  metaDescription: 'Local multi-agent orchestration compared by kind: frameworks, control planes, workflow runners and coding-agent workspaces. Platforms, price, licence.',
  twitterDescription: 'Seven kinds of local multi-agent orchestration tools and how they differ: how agents are defined, routed and approved, where they run, platforms, price and licence.',
  intro: 'Multi-agent orchestration is the layer that decides which agent works on which task, in what order and who checks the result. The directory tag holds code frameworks, task boards and control planes, workflow runners, workspaces for the coding agents you already use, and agent teams that come with their own runtime. This guide sorts the {N} apps in the table into seven kinds and shows how they differ in how agents are defined, how work is routed, whether a person approves steps, how runs are logged, where they run, platforms, price and licence. It does not rank them; the lists and guides for single agents are linked below.',
  audience: 'People comparing local multi-agent orchestration tools who first need to know which kind fits their job: a framework to build agent teams in code, a board to assign work to coding agents, a workflow runner, a desktop workspace, a dashboard for agents on another machine or a self-hosted agent team',
  readTime: '9 min read',
  primaryTerm: 'multi-agent orchestration compared',
  targetKeywords: ['multi-agent orchestration compared', 'multi-agent orchestration tools comparison', 'local ai agent orchestration', 'ai agent orchestration frameworks', 'open source agent orchestration', 'agent orchestration platforms', 'types of agent orchestration tools', 'local llm orchestrator'],
  leadAnswerBlock: '**The {N} apps tagged multi-agent orchestration fall into seven kinds: code frameworks, control planes and task boards, workflow runners, desktop workspaces, browser and phone dashboards, agent teams with their own runtime and specialist teams. They differ in how agents are defined, routed and approved.**',
  quickAnswer: {
    question: 'What kinds of local multi-agent orchestration tools exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds, and what you hand over decides the kind: code that defines agents, a board or control plane for agents you already run, a fixed workflow, a workspace for coding agents, a dashboard for another device, a ready-made team or a specialist team. Within a kind, apps differ in how agents are defined and routed, whether a person approves steps, how runs are logged, where they run (Local or Hybrid), platforms, price and licence.',
    bullets: [
      'You write code: frameworks and SDKs. You already run agents and want one place to assign and review work: control planes and task boards, desktop workspaces and browser or phone dashboards.',
      'You want a fixed sequence for coding agents: workflow runners and task loops. You want a team that comes ready to run: agent teams with their own runtime, or specialist teams for one field.',
      'Approvals, logs and local runtimes differ by app and are not table columns; the maker pages quoted below state them.',
      'The table below lists {N} apps; the pages under Related Reading have picks among single agents.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Multi-agent orchestration tools split into code frameworks, boards and control planes, workflow runners, workspaces and dashboards for coding agents, ready-made agent teams and specialist teams, so the useful comparison is first by kind and then by how they route work, ask for approval, log runs, run and are licensed.',
    plain: 'Orchestration means coordinating several AI agents so that each gets a task, hands its result on and, where needed, waits for a person to approve. An agent here is a program that uses tools such as files, a terminal or a browser to work toward a goal. “Local” means the app runs on your own computer or server; “Hybrid” means parts can use a cloud service or a hosted model.',
    items: [
      'Seven kinds: frameworks and SDKs, control planes and task boards, workflow runners and task loops, desktop workspaces for coding agents, browser and phone dashboards, agent teams with their own runtime, and specialist agent teams.',
      'The directory tag is broad: it also holds a tool that searches coding-agent session histories and a phone app where local agents act out scenarios, and the table adds four apps from the agent-frameworks tag.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them; approvals, logs and local runtimes are not table columns.',
      'Agents can run commands and change files, so read what each app says about approvals and access before you point one at real work.',
      'There is no ranking here. For picks among single agents, see the [list of local AI agents](/power-local-llm/best-local-ai-agents).',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Multi-Agent Orchestration Tools',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, and the example apps are clear cases, not a ranking. Two apps in the table sit next to orchestration and in none of the kinds: {app:wake} searches and resumes coding-agent session histories, and {app:pastura} lets local agents act out scenarios on an iPhone.',
    items: [
      '**Frameworks and SDKs for code.** You call them from your own code to define agents and how they work together; they have no window of their own, so they suit developers more than people who want a finished app. Examples: {app:crewai}, {app:mastra}, {app:open-multi-agent}, {app:langgraph}. The page on [choosing an AI agent framework](/local-llms/best-ai-agent-framework) goes deeper.',
      '**Control planes and task boards.** They sit above agents you already run: you assign work, set budgets or approval rules and review results on a board or an org chart, while the agents themselves come from other tools or, in some, from a built-in engine. Examples: {app:paperclip}, {app:multica}, {app:mission-control}, {app:paca}.',
      '**Workflow runners and task loops for coding agents.** They run coding agents through a set sequence instead of an open conversation: workflows written in YAML with loops and checkpoints, a task list worked through in a loop, or a shared task board with file-lock records so that two agents do not edit the same file. Examples: {app:archon}, {app:ralph-tui}, {app:forge-orchestrator}. The [terminal coding agents comparison](/power-local-llm/local-ai-terminal-coding-agents-compared) covers the agents they run.',
      '**Desktop workspaces for coding agents.** You install an app that runs the command-line coding agents you already use side by side, with one place for sessions, diffs, approvals or a record of what each agent did. The agents typically keep their own sign-ins and models. Examples: {app:sillage}, {app:codeg}, {app:atlas}, {app:munder-difflin}.',
      '**Browser and phone dashboards.** They put agents that run on your machine behind a web page or a phone app, so you can start, watch and steer sessions from another device. They use the agents you have already signed in instead of bringing a model, and reaching them from outside your own network means exposing a service, so read how each one handles remote access. Examples: {app:cloud-cli}, {app:mindfs}, {app:claude-command-center}, {app:t3-code}.',
      '**Agent teams with their own runtime.** The app or server hosts the agents and the place they work: it sets up the team, hands work between agents and runs them in its own sandboxes or processes, instead of only adding a dashboard to tools you already run. Some run on a server you host and some are desktop apps. Examples: {app:helix}, {app:kwant}, {app:deerflow}, {app:orkas}.',
      '**Specialist agent teams for one field.** They use several agents on one job instead of general tasks: triaging and investigating security findings with a person approving actions, or researching companies and markets from a terminal. Use security tools only on systems you own or may test, and treat research output as research, not as investment advice. Examples: {app:vigil-soc}, {app:tradingagents}.',
    ],
  },
  differ: {
    title: 'How Multi-Agent Orchestration Tools Differ',
    items: [
      '**How agents are defined.** In a framework you write the agent in code: the [Mastra site](https://mastra.ai) says you choose a model, write instructions and connect tools, and the [CrewAI documentation](https://docs.crewai.com/introduction) describes agents with specific goals and tools. In a control plane an agent is a position or a teammate, as on the [Paperclip site](https://paperclip.ing) (hierarchies, roles and reporting lines) and the [Paca site](https://paca-ai.org) (agents are project members next to people). In a workflow runner you write steps, and the [Archon site](https://archon.diy) says you can switch the provider per workflow or per step, while a workspace usually runs the command-line tool you already have, as the [Sillage site](https://usesillage.dev) describes.',
      '**How work is routed.** Routing can follow a graph, a coordinator, a board or a task list. The [Microsoft Agent Framework README](https://github.com/microsoft/agent-framework) lists sequential, concurrent, handoff and group collaboration patterns, the [Open Multi-Agent site](https://open-multi-agent.com) describes an optional coordinator that plans a task graph from a goal, the [Multica site](https://multica.ai) says moving an issue to the next step hands it to that step’s agent, the [Kwant site](https://kwant.si) says bots pass work to each other with @mentions, and the [Ralph TUI site](https://ralph-tui.com) says the next task is picked by priority and dependencies.',
      '**Whether a person approves steps.** Makers handle approvals differently, and it matters most for agents that run commands and change files. The [Paperclip site](https://paperclip.ing) says agents cannot hire new agents without your approval, the [Open Multi-Agent site](https://open-multi-agent.com) describes approval gates on a plan, a task or a tool call, the [Kwant site](https://kwant.si) says risky steps such as a git push show the exact command and wait for your OK, the [Sillage site](https://usesillage.dev) says you can approve a command from your phone, and the [Vigil SOC site](https://vigilsoc.org) says proposed actions wait for a person unless the autonomy setting lets the run act. The [DeerFlow README](https://github.com/bytedance/deer-flow) says runtime tool approval is disabled by default, so check the default before you start.',
      '**How runs are logged.** Some tools keep a record you can review later, and the detail differs. The [Paperclip site](https://paperclip.ing) describes tool-call tracing and an append-only audit log, the [Mission Control README](https://github.com/builderz-labs/mission-control) describes an activity stream, logs and spend views, the [Atlas site](https://tryatlas.cc) says it saves prompts, tool calls and checkpoints to a shared timeline and ties them to the commits they produced, and the [Open Multi-Agent site](https://open-multi-agent.com) lists a trace store and OpenTelemetry support. The [Microsoft Agent Framework README](https://github.com/microsoft/agent-framework) names built-in OpenTelemetry integration, and the table has no column for any of this.',
      '**Where it runs and which local models it names.** The Runs column shows Local or Hybrid, and most apps are Hybrid. Servers add a deployment choice: the [Multica site](https://multica.ai) names Docker Compose and Kubernetes, and the [Paca site](https://paca-ai.org) names Docker and a Helm chart. A few makers name local runtimes, such as Ollama and vLLM on the [Helix site](https://helix.ml), Ollama and any OpenAI-compatible server on the [Kwant site](https://kwant.si) and a local Ollama model on the [Vigil SOC site](https://vigilsoc.org), while the [Sillage site](https://usesillage.dev) says that hosting Sillage yourself does not make the agents’ models local.',
      '**Platforms, price and licence.** Most apps list Mac, Windows and Linux, and some are tied to one place, such as {app:paca} on Linux with Docker or {app:pastura} on iPhone. Each app is labelled Free, Freemium or Paid and has a licence label; the table ranges from MIT and Apache-2.0 to AGPL-3.0, source-available labels, noncommercial terms and proprietary. Freemium means a free tier or core with limits or paid extras: the [CloudCLI site](https://cloudcli.ai) says self-hosting is free and offers paid hosted environments, and the [Munder Difflin site](https://munderdiffl.in) says its free app is MIT-licensed while Pro is not open source.',
      '**Last update and maturity.** Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. Several makers label their project alpha, such as the [Mission Control README](https://github.com/builderz-labs/mission-control) and the [Forge Orchestrator site](https://forge.nxtg.ai), so read the maker’s status line too. A date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Multi-Agent Orchestration Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the multi-agent orchestration tag, including a few that sit next to it, plus four reviewed apps from the agent-frameworks tag that their makers describe as orchestration or agent-team tools: {app:langgraph}, {app:microsoft-agent-framework}, {app:semantic-kernel} and {app:rapr-ai}. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed, quality or safety comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier or core with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Proprietary. A label such as source-available or noncommercial can limit how you may use the code, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the app and any model it uses run on your own device. Hybrid means parts can use a cloud service or a hosted model; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the tools or pick one: it shows what exists, not which tool is right for you. For picks among single agents, use the [list of local AI agents](/power-local-llm/best-local-ai-agents).',
      'It makes no claim about quality, speed, reliability, cost or safety. The table is built from directory records, not from measurements, and PromptQuorum has not benchmarked these tools.',
      'The table has no column for approvals, logs or local runtimes. Those details come from the makers’ own pages quoted above and can change, so check the maker’s page for the version you install.',
      'Orchestration tools can start several agents at once, and each agent can run commands, change files and use your accounts; local does not mean safe or private by default. Hybrid tools can send prompts to a hosted model, so read the maker’s documentation on permissions, network access and data before you connect real projects or accounts, and start in a test folder.',
      'Facts change. Prices, licences, platforms and approval defaults change with new releases, so check the maker’s page before you install or pay. This guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; the models an agent calls carry their own licences.',
      'The table follows the directory tag with four additions and one removal: {app:langgraph}, {app:microsoft-agent-framework}, {app:semantic-kernel} and {app:rapr-ai} were added because their makers describe orchestration or agent teams, and {app:holaos} was left out because its maker describes a tool that runs open models through Ollama and scores them on public benchmarks, not orchestration. PromptQuorum has not benchmarked these tools and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the main kinds of multi-agent orchestration tools?', a: 'There are seven kinds in the directory: frameworks and SDKs for code, control planes and task boards, workflow runners and task loops, desktop workspaces for coding agents, browser and phone dashboards, agent teams with their own runtime, and specialist agent teams. Many apps cover more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between an orchestration tool, a single agent and a gateway?', a: 'An orchestration tool coordinates several agents, a single agent is one program that works toward a goal with tools, and a gateway routes model requests, not tasks. The [local AI agents comparison](/power-local-llm/local-ai-agents-compared) covers single agents, and the [routers and gateways comparison](/power-local-llm/local-llm-routers-gateways-compared) covers the model-routing side. Many apps in this table run agents from other tools instead of being agents themselves.' },
      { q: 'Do I need a framework, or can I use a ready-made app?', a: 'It depends on whether you want to write code. A framework such as {app:crewai} or {app:mastra} is called from your own code and has no window, while a workspace or dashboard such as {app:sillage} or {app:t3-code} runs agents you already have. Boards, control planes and ready-made agent teams are installed as apps or servers.' },
      { q: 'Can these tools use local models such as Ollama?', a: 'Some can, and many say nothing about it, so check the maker’s page. The [Helix site](https://helix.ml) names Ollama and vLLM, the [Kwant site](https://kwant.si) names Ollama and any OpenAI-compatible server, and the [Vigil SOC site](https://vigilsoc.org) names a local Ollama model, while the [Sillage site](https://usesillage.dev) says that hosting Sillage yourself does not make the agents’ models local. The table has no column for model support; the Runs column shows Local or Hybrid for the app itself.' },
      { q: 'Do the agents ask before they run commands or change files?', a: 'It depends on the app and its settings, and no app can promise safety. Some describe approval steps, such as the gates on the [Open Multi-Agent site](https://open-multi-agent.com) and the prompts for risky steps on the [Kwant site](https://kwant.si), while the [DeerFlow README](https://github.com/bytedance/deer-flow) says runtime tool approval is disabled by default. Start in a test folder, keep backups and read the maker’s documentation on permissions before you connect real files or accounts.' },
      { q: 'How can I see what a team of agents did?', a: 'Some tools keep a log or a trace, and the detail differs by app. The [Paperclip site](https://paperclip.ing) describes an append-only audit log, the [Atlas site](https://tryatlas.cc) ties agent sessions to the commits they produced, and the [Open Multi-Agent site](https://open-multi-agent.com) lists a trace store and OpenTelemetry support. The table has no column for logging, so check each maker’s page.' },
      { q: 'Which multi-agent orchestration tools are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source: some free apps are source-available or have noncommercial terms, and some open-source apps have paid tiers. The models an agent calls can carry their own licences or fees.' },
      { q: 'Which orchestration tool should I pick?', a: 'This guide compares kinds and has no ranking. For picks, read the [list of local AI agents](/power-local-llm/best-local-ai-agents), the [list of terminal coding agents](/power-local-llm/best-local-terminal-coding-agents), the [list of workflow builders](/power-local-llm/best-local-ai-workflow-builders) or the page on [choosing an AI agent framework](/local-llms/best-ai-agent-framework).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for frameworks and SDKs: [CrewAI](https://docs.crewai.com/introduction), [Mastra](https://mastra.ai), [Open Multi-Agent](https://open-multi-agent.com), [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview), [Microsoft Agent Framework](https://github.com/microsoft/agent-framework).',
      'Maker pages checked for control planes and task boards: [Paperclip](https://paperclip.ing), [Multica](https://multica.ai), [Mission Control](https://github.com/builderz-labs/mission-control), [Paca](https://paca-ai.org).',
      'Maker pages checked for workflow runners and task loops: [Archon](https://archon.diy), [Ralph TUI](https://ralph-tui.com), [Forge Orchestrator](https://forge.nxtg.ai).',
      'Maker pages checked for desktop workspaces for coding agents: [Sillage](https://usesillage.dev), [Codeg](https://docs.codeg.app), [Atlas](https://tryatlas.cc), [Munder Difflin](https://munderdiffl.in).',
      'Maker pages checked for browser and phone dashboards: [CloudCLI](https://cloudcli.ai), [MindFS](https://relay.a9gent.com), [Claude Command Center](https://ccc.amirfish.ai), [T3 Code](https://t3.codes).',
      'Maker pages checked for agent teams with their own runtime: [Helix](https://helix.ml), [Kwant](https://kwant.si), [DeerFlow](https://github.com/bytedance/deer-flow), [Orkas](https://orkas.ai).',
      'Maker pages checked for specialist agent teams: [Vigil SOC](https://vigilsoc.org), [TradingAgents](https://github.com/TauricResearch/TradingAgents).',
      'Maker pages checked for the apps added to or left out of the table and for the apps next to orchestration: [RAPR AI](https://raprai.com), [Semantic Kernel agent orchestration](https://learn.microsoft.com/en-us/semantic-kernel/frameworks/agent/agent-orchestration/), [HolaOS](https://holaos.ai), [Wake](https://wake.cool), [Pastura](https://pastura.app).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the overview of single agents; its kind “Teams of agents and control planes” overlaps with the second and sixth kinds here, and this guide is the dedicated comparison of the orchestration layer.',
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the deeper comparison of the command-line coding agents that many tools in this guide run side by side.',
      '[Local MCP Servers Compared](/power-local-llm/local-mcp-servers-compared): the tool layer that agents call, including servers and gateways that several orchestration tools connect to.',
      '[Local AI Agent Memory Compared](/power-local-llm/local-ai-agent-memory-compared): the deeper comparison of tools that keep what agents learn between sessions.',
      '[Local LLM Routers and Gateways Compared](/power-local-llm/local-llm-routers-gateways-compared): the comparison of tools that route model requests, which is different from routing tasks between agents.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the list with eight picks among single agents; this guide compares kinds of orchestration tools and has no picks.',
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the list with picks among command-line coding agents.',
      '[Best Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders): the list with picks among visual and node-based workflow builders.',
      '[Best AI Agent Framework: LangGraph vs CrewAI vs n8n](/local-llms/best-ai-agent-framework): the page for choosing a framework when you write the agents in code.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the umbrella guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Multi-agent orchestration', 'AI agents', 'Agent frameworks'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-multi-agent-orchestration-compared',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['multi-agent-orchestration'], columns: ['interfaces'], include: ['langgraph', 'microsoft-agent-framework', 'semantic-kernel', 'rapr-ai'], exclude: ['holaos'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
