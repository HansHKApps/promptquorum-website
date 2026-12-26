import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-terminal-coding-agents-compared/de'
import { copy as fr } from './local-ai-terminal-coding-agents-compared/fr'
import { copy as ja } from './local-ai-terminal-coding-agents-compared/ja'
import { copy as zh } from './local-ai-terminal-coding-agents-compared/zh'
import { copy as es } from './local-ai-terminal-coding-agents-compared/es'
import { copy as pt } from './local-ai-terminal-coding-agents-compared/pt'
import { copy as ar } from './local-ai-terminal-coding-agents-compared/ar'
import { copy as ko } from './local-ai-terminal-coding-agents-compared/ko'

// Guide: terminal coding agents. Question answered: "what kinds of terminal coding agents exist and how do they differ?"
// The list page best-local-terminal-coding-agents answers "which one should I pick?"; this guide has no picks and no ranking.
// Kinds come from what each maker says its product is (maker pages checked 2026-12-26, see sources). Frozen title-test apps
// (opencode, cc-switch) appear only in the self-filling table, never as examples or by name in the text.
// Overlap: local-ai-agents-compared (terminal agents are one of its seven kinds), local-llm-code-development-compared (held umbrella),
// best-local-ai-code-assistants (editor plugins, a different job), best-ai-coding-assistant-local-llm and best-local-llm-ide-plugins-2026 (held).
export const en: GuideCopy = {
  title: 'Local AI Terminal Coding Agents Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local Terminal Coding Agents Compared: Kinds, Licences',
  metaDescription: 'Terminal coding agents compared by kind: standalone CLI agents, vendor tools, workspaces, model servers. How they reach local models, approvals, licence.',
  twitterDescription: 'Six kinds of terminal coding agents and how they differ: how they reach a local model, approvals before actions, platforms, price and licence, in one table.',
  intro: 'Terminal coding agents are programs you start in a project folder to read code, edit files and run commands with a model you connect, and the {N} reviewed apps in the PromptQuorum directory with the terminal-coding-agents tag are not all the same kind of product. Some are standalone command-line agents, some come from a service you may already use, some add a desktop or web front end, some are workspaces that run agents you already have, and some serve a local model to other agents. This guide sorts them into six kinds and shows how they differ in how they reach a model, how much they may do before they ask, platforms, price and licence; it does not rank them, and for picks you can use the list page linked below.',
  audience: 'Developers comparing command-line coding agents who first need to know which kind of tool fits: a standalone agent, a vendor’s own tool, an agent with a desktop app, a workspace for agents they already run, or a model server',
  readTime: '9 min read',
  primaryTerm: 'local terminal coding agents compared',
  targetKeywords: ['local terminal coding agents compared', 'terminal coding agents comparison', 'cli coding agent alternatives', 'types of terminal coding agents', 'open source terminal coding agents', 'coding agent for local llm', 'local coding agent ollama', 'command line coding agent comparison'],
  leadAnswerBlock: '**The {N} terminal coding agents in the directory fall into six kinds: standalone agents, vendor tools, agents with a desktop or web front end, workspaces, model servers and editor-based apps. They differ in how they reach a model, approvals, platforms and licence.**',
  quickAnswer: {
    question: 'What kinds of terminal coding agents exist, and how do they differ?',
    answer: 'This guide sorts the apps into six kinds by what each maker says its product is: a standalone command-line agent, a tool from a service you may already use, an agent with a desktop app or web page too, a workspace for agents you already run, a model server or gateway, or an editor-based app. Within a kind, apps differ in how they reach a model (local or hosted), how much they may do before they ask you, platforms, price and licence.',
    bullets: [
      'One program in your terminal and your own choice of model: standalone terminal agents. A command-line tool from OpenAI or GitHub: vendor tools.',
      'The same agent with a window or a browser page: agents with a desktop or web front end. Several agents steered from one screen: workspaces and dashboards.',
      'A local model served to other agents: model servers and gateways. An agent inside an editor, or a desktop app built around a terminal: editor and desktop workspace apps.',
      'The table below lists {N} apps; the list page linked under Related Reading has picks.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Terminal coding agents read your project, edit files and run commands with a model you connect, and the useful comparison is first by kind and then by how they reach a model, what they may do before they ask, platforms, price and licence.',
    plain: 'A terminal coding agent is a program you start in a command-line window: it reads your project, edits files and runs commands for you, using an AI model that you connect. “Local” means the model runs on your own computer, for example through Ollama; “Hybrid” means parts can use a cloud service or a hosted model. Because these agents can change files and run commands, how much they may do before they ask you matters.',
    items: [
      'Six kinds: standalone terminal agents, vendor tools, agents with a desktop or web front end, workspaces and dashboards for agents you already run, model servers and gateways, and editor and desktop workspace apps.',
      'Makers describe different routes to a local model, such as Ollama, llama.cpp, LM Studio, vLLM or any OpenAI-compatible endpoint, and the table has no column for it, so check each maker’s page.',
      'Approval and sandbox behaviour differs a lot, from asking before each action to having no built-in permission system, so read it before you point an agent at real files.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. For picks, see the [list of local terminal coding agents](/power-local-llm/best-local-terminal-coding-agents).',
    ],
  },
  kinds: {
    title: 'Six Kinds of Terminal Coding Agents',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Standalone terminal agents.** You install one command-line program, start it in your project folder and connect it to a model provider, which can be a local runtime or a hosted service. They read and edit files and run commands in that folder, and the makers’ pages and Ollama’s documentation name setups such as Ollama, LM Studio, llama.cpp or any OpenAI-compatible endpoint. Examples: {app:nanocoder}, {app:mercury-cli}, {app:pi-coding-agent}, {app:crush}.',
      '**Vendor tools from a service you may already use.** These are command-line agents from a company that also runs a hosted service, with local models as an option next to it. [Ollama’s documentation](https://docs.ollama.com/integrations/codex) describes starting Codex CLI with the `--oss` flag for a local model, and [GitHub’s documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) describes a bring-your-own-key setup for Copilot CLI that finds Ollama models on your machine. Examples: {app:codex-cli}, {app:github-copilot-cli-local}.',
      '**Agents with a desktop app or web page too.** The same agent comes with more than one front end. [gptme’s site](https://gptme.org) lists a terminal UI, a web UI, a desktop app and editor integration, [Codewhale’s site](https://codewhale.net) describes a terminal app and a desktop app, and [thClaws’ site](https://thclaws.ai) describes a desktop app, a command-line REPL and a serve mode for remote use. Examples: {app:gptme}, {app:codewhale}, {app:thclaws}, {app:openbitfun}.',
      '**Workspaces and dashboards for agents you already run.** They list, start and steer coding agents such as Claude Code or Codex from one screen, and the maker pages describe a desktop app, a browser page or a phone as the way in. Some run on your own computer, and some add a hosted option or a relay for remote access. Examples: {app:codeg}, {app:cloud-cli}, {app:mindfs}, {app:claude-command-center}. The [multi-agent orchestration comparison](/power-local-llm/local-ai-multi-agent-orchestration-compared) goes deeper.',
      '**Model servers and gateways behind a coding agent.** They sit between an agent and a model. [OpenJet’s site](https://www.openjet.dev) says `openjet serve` serves a local model through the Anthropic Messages API that Claude Code uses and the OpenAI Responses API that Codex uses, and the [Experiential README](https://github.com/experientiallabs/experiential) describes an open-source gateway and router that also has a coding agent, `exp code`. Examples: {app:openjet}, {app:experiential}.',
      '**Editor and desktop workspace apps.** The agent lives in an editor or in a desktop app built around a terminal. [ECA’s site](https://eca.dev) lists Emacs, VS Code, IntelliJ and Neovim plus a desktop client and a CLI client, [Terax’s site](https://terax.app) describes a terminal-first desktop app with an editor, Git and an agent panel, and [Loors’ site](https://loors.dev) describes a desktop app and a command-line tool with a coding agent and a visual workflow builder. Examples: {app:eca}, {app:terax}, {app:loors}.',
    ],
  },
  differ: {
    title: 'How Terminal Coding Agents Differ',
    items: [
      '**How the agent reaches a model.** The agent is the program in your terminal and the model does the thinking, so the first question is how the two connect. The [Nanocoder README](https://github.com/Nano-Collective/nanocoder) names Ollama and any OpenAI-compatible API, the [Mercury CLI README](https://github.com/Whq02/MercuryCLI) says `/localsetup` connects Ollama, LM Studio, vLLM or llama.cpp, and [Ollama’s page for Pi](https://docs.ollama.com/integrations/pi) describes `ollama launch pi`. The table has no column for this, so check the maker’s page before you rely on a local setup.',
      '**Where the model runs.** The Runs column shows Local or Hybrid, and most agents here are Hybrid: Local means the model runs on your own device, and Hybrid means parts can use a cloud service or a hosted model. An agent can also contact other services while a local model is in use: [GitHub’s documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) describes a `COPILOT_OFFLINE` setting that stops Copilot CLI from contacting GitHub’s servers and says full network isolation also needs a local model provider, and the [Experiential README](https://github.com/experientiallabs/experiential) says anonymous, aggregate product telemetry is on by default and can be disabled.',
      '**How you use it.** The Interface column shows command-line interface, desktop app, web UI, plugin or extension, or library and SDK. Standalone agents start with a command in a project folder, workspaces add a window, a browser page or a phone view, and some agents can also run without a person at the keyboard: the [Pi README](https://github.com/earendil-works/pi) lists a print and JSON mode, RPC control and a TypeScript SDK, and [Loors’ site](https://loors.dev) says the `loors` command runs workflows from a terminal, cron or CI.',
      '**How much it may do before it asks.** These agents edit files and run shell commands, and the makers handle approvals and isolation differently. The [Pi README](https://github.com/earendil-works/pi) says Pi has no built-in permission system and runs with the permissions of the user who started it, the [Crush README](https://github.com/charmbracelet/crush) lists the modes Ask, Yolo and Sysadmin, the [Nanocoder README](https://github.com/Nano-Collective/nanocoder) names the modes normal, auto-accept, yolo, plan and architect, the [GitHub Copilot CLI README](https://github.com/github/copilot-cli) says you can preview every action before it runs, and [gptme’s security page](https://gptme.org/docs/security.html) says it asks before running tools by default, that its `-y` flag and non-interactive runs skip the questions, and that its optional OS sandbox is not widely used yet. Start in a test folder and read each app’s approval and sandbox settings first.',
      '**Platforms.** The table shows Mac, Windows and Linux for almost every app here, and a few go further: the [Crush README](https://github.com/charmbracelet/crush) also lists Android and several BSD systems, and [Codeg’s documentation](https://docs.codeg.app) describes iOS and Android apps that connect to a computer or server you control. Some parts have narrower needs: [OpenJet’s site](https://www.openjet.dev) says its custom engine needs Linux and an NVIDIA RTX GPU with at least 24 GB of VRAM, and that other models run through llama.cpp.',
      '**Price, accounts and licence.** Each app is labelled Free, Freemium or Paid and carries a licence label such as MIT, Apache-2.0, AGPL-3.0, FSL-1.1-MIT (source-available) or Proprietary. A free agent can still need a paid model service: the [Codex CLI README](https://github.com/openai/codex) describes signing in with a ChatGPT plan or using an API key, the [GitHub Copilot CLI README](https://github.com/github/copilot-cli) lists an active Copilot subscription as a prerequisite, and [CloudCLI’s site](https://cloudcli.ai) says it does not resell model access and that you sign in with your own subscription or API key. The models an agent calls carry their own licences and fees.',
      '**Last update.** Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. A date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Terminal Coding Agents in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the terminal-coding-agents tag, including workspaces and dashboards that run other agents, editor-based apps and command-line helpers for shell commands and chat next to full coding agents. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed, quality or safety comparisons on these agents.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are, and the model service an agent calls can have its own fees.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Proprietary. A label such as source-available can limit how you may use the code, and long labels are cut with an ellipsis, so open the review for the full terms.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service or a hosted model; the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Command-line interface, Desktop app, Web UI, Mobile app, Plugin / extension or Library / SDK. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the agents or pick one: it shows what exists, not which agent is right for you. For picks, use the [list of local terminal coding agents](/power-local-llm/best-local-terminal-coding-agents).',
      'It makes no claim about answer quality, speed or how well an agent works with a given model. The table is built from directory records, not from measurements, and PromptQuorum has not benchmarked these agents.',
      'Facts change. Model connections, approval modes, platforms, prices and licences change with new releases, so check the maker’s page before you install, pay or connect a real project.',
      'Agents can edit and delete files and run shell commands, and a local model does not make that safe by default. Use version control, start in a test folder or container and read the maker’s documentation on permissions before you use an agent on real work.',
      'This guide is general information, not legal or security advice. Check each licence yourself before you use an agent at work.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; the models an agent calls carry their own licences.',
      'PromptQuorum has not benchmarked these agents and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What kinds of terminal coding agents exist?', a: 'The directory has six kinds: standalone terminal agents, vendor tools from a service you may already use, agents with a desktop app or web page too, workspaces and dashboards for agents you already run, model servers and gateways, and editor and desktop workspace apps. Many apps fit more than one kind, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What is the difference between a terminal coding agent and an editor plugin?', a: 'A terminal agent works from a command-line window on your project folder: it reads files, edits them and runs commands. An editor plugin lives inside VS Code, JetBrains or another editor and adds completion, chat or an agent panel. For the editor side, see the [list of local AI code assistants](/power-local-llm/best-local-ai-code-assistants).' },
      { q: 'Can terminal coding agents use local models?', a: 'Many makers say so and describe how. The [Nanocoder README](https://github.com/Nano-Collective/nanocoder) names Ollama and any OpenAI-compatible API, [Ollama’s documentation](https://docs.ollama.com/integrations/codex) describes the `--oss` flag for Codex CLI, and [GitHub’s documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) describes a bring-your-own-key setup for Copilot CLI. The table has no column for model support, so read the maker’s page before you rely on it.' },
      { q: 'Which terminal coding agents are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source: some labels such as FSL-1.1-MIT are source-available, some apps are proprietary, and some open-source apps have paid tiers. The models an agent calls can carry their own licences or fees.' },
      { q: 'Do these agents need an account or an internet connection?', a: 'It depends on the agent and the model. The [Codex CLI README](https://github.com/openai/codex) describes signing in with a ChatGPT plan or using an API key, and the [GitHub Copilot CLI README](https://github.com/github/copilot-cli) lists an active Copilot subscription as a prerequisite. [GitHub’s documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) describes an offline setting that works together with a local model provider, and even a local setup needs a connection to download the agent and a model.' },
      { q: 'Is it safe to let an agent run commands and edit files?', a: 'It depends on the approval and sandbox settings, and no app can promise safety. Some agents ask before each action, some have modes that skip the questions, and the [Pi README](https://github.com/earendil-works/pi) says Pi has no built-in permission system. Use version control, start in a test folder or container and read the maker’s documentation on permissions before you use an agent on real work.' },
      { q: 'Can I run Claude Code with a local model?', a: 'Claude Code itself is not in this table. [OpenJet’s site](https://www.openjet.dev) says its server implements the Anthropic Messages API that Claude Code uses, and the [claude-code-local review](/power-local-llm/claude-code-local-review) covers a separate local server for Claude Code. Compatibility depends on versions, so read each project’s page first.' },
      { q: 'Which terminal coding agent should I pick?', a: 'This guide compares kinds and has no ranking. For eight picks with reasons, read the [list of local terminal coding agents](/power-local-llm/best-local-terminal-coding-agents); for editor plugins, see the [list of local AI code assistants](/power-local-llm/best-local-ai-code-assistants).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for standalone terminal agents: [Nanocoder](https://github.com/Nano-Collective/nanocoder), [Mercury CLI](https://github.com/Whq02/MercuryCLI), [Pi](https://github.com/earendil-works/pi), [Ollama: Pi](https://docs.ollama.com/integrations/pi), [Crush](https://github.com/charmbracelet/crush).',
      'Maker pages checked for vendor tools: [Codex CLI](https://github.com/openai/codex), [Ollama: Codex](https://docs.ollama.com/integrations/codex), [GitHub Copilot CLI](https://github.com/github/copilot-cli), [GitHub Copilot CLI bring-your-own-key documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models).',
      'Maker pages checked for agents with a desktop app or web page: [gptme](https://gptme.org), [gptme security page](https://gptme.org/docs/security.html), [Codewhale](https://codewhale.net), [thClaws](https://thclaws.ai), [OpenBitFun](https://openbitfun.com).',
      'Maker pages checked for workspaces and dashboards: [Codeg](https://docs.codeg.app), [CloudCLI](https://cloudcli.ai), [MindFS](https://relay.a9gent.com), [Claude Command Center](https://ccc.amirfish.ai).',
      'Maker pages checked for model servers and gateways: [OpenJet](https://www.openjet.dev), [Experiential](https://github.com/experientiallabs/experiential).',
      'Maker pages checked for editor and desktop workspace apps: [ECA](https://eca.dev), [Terax](https://terax.app), [Loors](https://loors.dev).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the list with eight picks and reasons; this guide compares kinds and has no picks.',
      '[Best Local Terminal Coding Agents for Mac](/power-local-llm/best-local-terminal-coding-agents-for-mac): the list of picks for the Mac; this guide compares kinds and has no picks.',
      '[Best Local Terminal Coding Agents for Windows](/power-local-llm/best-local-terminal-coding-agents-for-windows): the list of picks for Windows; this guide compares kinds and has no picks.',
      '[Best Open-Source Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents-open-source): the list of picks for open-source tools; this guide compares kinds and has no picks.',
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the same kind of comparison for all autonomous agents, where terminal coding agents are one of seven kinds.',
      '[Local AI Multi-Agent Orchestration Compared](/power-local-llm/local-ai-multi-agent-orchestration-compared): the same kind of comparison for teams of agents and the control planes that run them.',
      '[Local MCP Servers Compared](/power-local-llm/local-mcp-servers-compared): the same kind of comparison for the MCP servers and skills that agents can call.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the umbrella guide that compares coding assistants, agent frameworks and autonomous agents by attribute; this guide covers one kind in depth.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the list for editor plugins in VS Code, JetBrains, Neovim and more.',
      '[Best AI coding assistant for local LLMs](/local-llms/best-ai-coding-assistant-local-llm): an article on coding assistants, agents and editors that work with local models; this guide is limited to terminal agents and has no verdicts.',
      '[Best IDE plugins for local LLMs](/power-local-llm/best-local-llm-ide-plugins-2026): an article on editor plugins for local models.',
      '[Continue.dev vs Cline vs Aider](/power-local-llm/continue-dev-vs-cline-vs-aider-local): a three-way comparison of two editor agents and one terminal tool.',
      '[claude-code-local review](/power-local-llm/claude-code-local-review): a local server that lets Claude Code run on open models.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Terminal coding agents', 'Command-line interface', 'Local AI'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-terminal-coding-agents-compared',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  listSlug: 'best-local-terminal-coding-agents',
  roundup: { cats: ['terminal-coding-agents'], columns: ['interfaces'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
