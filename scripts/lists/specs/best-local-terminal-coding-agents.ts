import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-terminal-coding-agents/de'
import { copy as fr } from './best-local-terminal-coding-agents/fr'
import { copy as ja } from './best-local-terminal-coding-agents/ja'
import { copy as zh } from './best-local-terminal-coding-agents/zh'
import { copy as es } from './best-local-terminal-coding-agents/es'
import { copy as pt } from './best-local-terminal-coding-agents/pt'
import { copy as ar } from './best-local-terminal-coding-agents/ar'
import { copy as ko } from './best-local-terminal-coding-agents/ko'

// List #20 (wave 1): terminal coding agents. Question answered: "which terminal / command-line coding agent do I pick to run with local models?"
// Editor plugins (VS Code, JetBrains, Neovim) are the separate list best-local-ai-code-assistants; general-purpose agents are best-local-ai-agents.
export const en: ListCopy = {
  title: 'Best Local Terminal Coding Agents: 10 Picks for the Command Line',
  seoTitle: 'Best Local Terminal Coding Agents: 10 Picks for the CLI',
  metaDescription: 'Ten terminal coding agents that work with local models: Nanocoder, Codex CLI, Crush, Pi, GitHub Copilot CLI and more. Price, platforms, licence.',
  twitterDescription: 'Which terminal coding agent should you run with local models? Ten picks by ecosystem and need, with price, platforms and licence from the app records.',
  intro: 'Ten terminal coding agents cover most ways to run an agent from the command line with a local model: {app:nanocoder}, {app:codex-cli}, {app:crush}, {app:pi-coding-agent}, {app:github-copilot-cli-local}, {app:openjet}, {app:mercury-cli} and {app:gptme}. This list tells you which one to pick for the ecosystem you already use and for how much control you want over what the agent may do. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps in the terminal coding agents category. Editor plugins have their own list. {app:fast-agent} is another pick, for MCP tools and a short route to llama.cpp. {app:fx} is also a pick, for a small native binary that can use Ollama.',
  audience: 'Developers who want a command-line coding agent that can work with a model on their own computer instead of only a hosted service',
  readTime: '8 min read',
  primaryTerm: 'local terminal coding agents',
  targetKeywords: ['best local terminal coding agent', 'terminal coding agent local llm', 'best coding agent for local llm', 'cli coding agent ollama', 'command line coding agent', 'open source terminal coding agent', 'local coding agent', 'codex cli local models'],
  leadAnswerBlock: '**For a free, MIT-licensed terminal agent that works with local models through Ollama, start with Nanocoder. If you already use Codex or GitHub Copilot, their command-line tools can also point at a local model. Pick Crush for project-wide modes, Pi for a minimal agent you extend yourself.**',
  quickAnswer: {
    question: 'What is the best local terminal coding agent?',
    answer: 'It depends on the ecosystem you already use. Nanocoder is the free, MIT-licensed pick for local models. Codex CLI and GitHub Copilot CLI suit people who already use those services, Crush and Pi are a terminal app and a minimal agent, and OpenJet, Mercury CLI and gptme cover local serving, a built-in engine and browsing.',
    bullets: [
      'Local models first, free and MIT-licensed: Nanocoder.',
      'Already on OpenAI or GitHub: Codex CLI (local mode with --oss) or GitHub Copilot CLI (bring your own model).',
      'Terminal app with project-wide modes: Crush. Minimal agent you extend yourself: Pi.',
      'Serve a local model to Claude Code or Codex: OpenJet. Built-in llama.cpp engine: Mercury CLI. Code, shell and browsing: gptme.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten terminal coding agents that can use local models are picked by ecosystem and need, with price, platforms and licence read from each app’s directory record.',
    plain: 'A terminal coding agent is a program you run in a command-line window: it reads your project, edits files and runs commands for you, using an AI model. “Local” means the model runs on your own computer, for example through Ollama; most of these agents can also use hosted models, so check the Runs column.',
    items: [
      'Built around local models, free and MIT-licensed: {app:nanocoder}.',
      'Already in the OpenAI or GitHub ecosystem: {app:codex-cli} (local mode with `--oss`) or {app:github-copilot-cli-local} (bring your own model).',
      'Terminal app with project-wide modes: {app:crush}. Minimal agent you extend yourself: {app:pi-coding-agent}.',
      'Local model served to other agents: {app:openjet}. Built-in local engine and no account: {app:mercury-cli}. Terminal agent that also browses: {app:gptme}.',
      'Agents edit files and run commands: start in a project folder or container and read each tool’s approval modes.',
      'MCP tools and a one-command connection to llama.cpp: {app:fast-agent}.',
      'A small native binary that can use Ollama: {app:fx}.',
    ],
  },
  which: {
    title: 'Which Agent for Which Need',
    text: '**Pick by the ecosystem you already use, then by how much control you want over what the agent may do.** Each line names the agent to try first.',
    items: [
      '**Free, open-source agent that works with local models:** {app:nanocoder}.',
      '**You already use OpenAI Codex:** {app:codex-cli} with its `--oss` local mode.',
      '**You already have GitHub Copilot:** {app:github-copilot-cli-local} with a bring-your-own-model setup.',
      '**A terminal app with project-wide modes:** {app:crush}. **A minimal agent you extend yourself:** {app:pi-coding-agent}.',
      '**A local model served to Claude Code or Codex:** {app:openjet}. **A built-in llama.cpp engine and no account:** {app:mercury-cli}.',
      '**One agent for code, shell commands and browsing:** {app:gptme}.',
      '**MCP tools and a running llama.cpp server:** {app:fast-agent}.',
      '**A small native agent with no runtime to install:** {app:fx}.',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-terminal-coding-agents-for-mac), [Windows](/power-local-llm/best-local-terminal-coding-agents-for-windows) and [open-source tools](/power-local-llm/best-local-terminal-coding-agents-open-source).',
    ],
  },
  picks: [
    {
      slug: 'nanocoder',
      role: 'Free MIT Agent for Local Models',
      bestFor: 'Local-first terminal agent',
      why: '**Nanocoder is a free, MIT-licensed coding agent for your terminal that works with local models through Ollama or any OpenAI-compatible API.** Its [README](https://github.com/Nano-Collective/nanocoder#readme) describes it as built by a community collective rather than a company, and says you can start it in a mode such as normal, auto-accept, yolo, plan or architect. The table shows the platforms it runs on.',
      skip: 'Skip it if you want a product with a company behind it, or an agent that never skips approvals: the README says it is built by a community collective, and its mode list includes auto-accept and yolo, so read what each mode allows before you use it.',
    },
    {
      slug: 'codex-cli',
      role: 'OpenAI’s Open-Source Agent With a Local Mode',
      bestFor: 'Codex users, local mode',
      why: '**Codex CLI is OpenAI’s open-source terminal coding agent under the Apache-2.0 licence, and it can run against local models instead of OpenAI’s servers.** [Ollama’s documentation](https://docs.ollama.com/integrations/codex) says to start it with the `--oss` flag for a local Ollama model. For hosted models, its [README](https://github.com/openai/codex#readme) offers a ChatGPT sign-in or an API key.',
      skip: 'Skip it if you want a tool that is local from the first run or needs no account: the README leads with signing in through ChatGPT, the local mode is an extra flag, and the price is listed as freemium.',
    },
    {
      slug: 'crush',
      role: 'Charm’s Terminal Agent With Project Modes',
      bestFor: 'Terminal app, many providers',
      why: '**Crush is a terminal coding agent from Charm that supports hosted and local models and lets you add your own OpenAI- or Anthropic-compatible provider.** Its [README](https://github.com/charmbracelet/crush#readme) lists macOS, Linux, Windows (PowerShell and WSL), Android and several BSD systems. It also describes a per-project mode: Ask, Yolo or Sysadmin.',
      skip: 'Skip it if you need a standard open-source licence or want no usage metrics: it uses the FSL-1.1-MIT licence, which has its own terms, and Charm’s [metrics page](https://next-docs.charm.land/crush/advanced/metrics.html) describes pseudonymous usage metrics that you opt out of with an environment variable.',
    },
    {
      slug: 'pi-coding-agent',
      role: 'Minimal Agent You Extend Yourself',
      bestFor: 'Extensible, minimal agent',
      why: '**Pi is a free, MIT-licensed terminal coding agent that you adapt with extensions, skills and packages.** Its [site](https://pi.dev) says it works with many model providers and that you can add others yourself, and [Ollama’s documentation](https://docs.ollama.com/integrations/pi) has a setup page for using Pi with a local Ollama server. The [README](https://github.com/earendil-works/pi#readme) says it skips features such as sub-agents and plan mode.',
      skip: 'Skip it if you want built-in guardrails: the README says Pi has no built-in permission system, runs with the permissions of the user who started it, and recommends a container or sandbox for stronger boundaries.',
    },
    {
      slug: 'github-copilot-cli-local',
      role: 'GitHub’s Terminal Agent, Bring Your Own Model',
      bestFor: 'GitHub Copilot users',
      why: '**GitHub Copilot CLI is GitHub’s terminal coding agent, and its [documentation](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models) describes a bring-your-own-key setup in which Ollama models on your own machine are discovered automatically.** The same page describes a `COPILOT_OFFLINE` setting that stops it contacting GitHub’s servers, and says full network isolation also needs a local model provider. Its [README](https://github.com/github/copilot-cli#readme) says you can preview each action before it runs.',
      skip: 'Skip it if you do not use GitHub Copilot: the README lists an active Copilot subscription as a requirement, and custom models appear next to the models available to your GitHub account.',
    },
    {
      slug: 'openjet',
      role: 'Sets Up a Local Model and Serves It to Other Agents',
      bestFor: 'Linux GPU, serving Claude Code',
      why: '**OpenJet is an AGPL-3.0 tool that sets up a local model and serves it to Claude Code, Codex or its own terminal agent.** Its [site](https://www.openjet.dev) says `openjet serve` implements the Anthropic Messages API that Claude Code uses and the OpenAI Responses API that Codex uses. Its custom engine needs Linux and an NVIDIA RTX GPU with at least 24 GB of VRAM, and other hardware runs models through llama.cpp.',
      skip: 'Skip it if you only want an agent and already run a model server such as Ollama or LM Studio, or if you want its custom engine on Windows or macOS: that engine needs the Linux and NVIDIA setup described above.',
    },
    {
      slug: 'mercury-cli',
      role: 'Apache-2.0 Agent With a Built-In Local Engine',
      bestFor: 'No account, built-in engine',
      why: '**Mercury CLI is a free, Apache-2.0 terminal coding agent with a built-in llama.cpp engine for models on your own machine.** Its [site](https://mercury-cli.ai) lists macOS, Linux and Windows builds, says it works with dozens of providers using your own credentials and says you need no account to install it. Its [README](https://github.com/Whq02/MercuryCLI#readme) says `/localsetup` connects Ollama, LM Studio, vLLM or llama.cpp.',
      skip: 'Skip it if you want to know exactly what the agent may do before the first run: its README lists a `/permissions` command, so read what it controls before you let the agent run commands.',
    },
    {
      slug: 'gptme',
      role: 'Terminal Agent That Also Browses',
      bestFor: 'Code, shell and browsing',
      why: '**gptme is a free, MIT-licensed agent that lives in your terminal, edits code, runs shell commands and can drive a browser.** Its [site](https://gptme.org) lists a terminal UI, a web UI, a desktop app and editor integration, and says you can point it at a local model.',
      skip: 'Skip it if you want strong isolation: its [security page](https://gptme.org/docs/security.html) says it asks before running tools by default but that the optional OS sandbox is not widely used yet, and that the `-y` flag and non-interactive runs skip the questions.',
    },
      {
      slug: 'fast-agent',
      role: 'Apache-2.0 Agent With MCP and a llama.cpp Route',
      bestFor: 'MCP tools, llama.cpp users',
      why: '**fast-agent is a free, Apache-2.0 terminal agent and MCP client that connects to a running llama.cpp server with one command.** According to its [llama.cpp guide](https://fast-agent.ai/models/providers/llamacpp/), `fast-agent local` finds the server and connects to the loaded model without a config file.',
      skip: 'Skip it if you do not want a Python tool, or if you want a documented permission barrier: the [installation guide](https://fast-agent.ai/getting_started/installation/) asks for Python 3.12 or newer and uv, and the [configuration reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/config_file.md) says Code Mode sandbox file operations with local shell access run without tool permission prompts.',
    },
      {
      slug: 'fx',
      role: 'Vercel Labs’ Small Native Agent',
      bestFor: 'Small binary, Ollama users',
      why: '**fx is a free, Apache-2.0 coding agent from Vercel Labs that ships as one native binary and can use local models through Ollama.** Its [README](https://github.com/vercel-labs/fx#readme) says it is written in Zig with no runtime to install, and the [connection guide](https://fx.sh/docs/configure-fx/custom-model-connections) shows an Ollama setup.',
      skip: 'Skip it if you need a stable release or want to approve every action: the project marks fx as experimental, and its default `auto` mode runs routine work without asking and has a model check other actions. The [permissions page](https://fx.sh/docs/configure-fx/permissions) describes the `ask` mode.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Choose',
    items: [
      '**Separate the agent from the model.** The agent is the program in your terminal; the model does the thinking and runs through Ollama, llama.cpp, LM Studio or a hosted service. The same agent can behave differently with different models, and PromptQuorum has not compared them.',
      '**Start with the ecosystem you already use.** Codex users, GitHub Copilot users and people who want a neutral open-source agent have different first choices; the lines above name them.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid agents can also send prompts to hosted models, so check which provider is set before you start.',
      '**Read the approval modes.** Most agents can ask before they run a command or edit a file; some also have modes that skip the questions, and Pi’s README says it has no built-in permission system.',
      '**Look at the licence and the update date.** Licences range from MIT and Apache-2.0 to AGPL-3.0 and FSL-1.1-MIT, the table shows each app’s licence label, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Terminal Coding Agent Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is in the terminal coding agents category. It also contains dashboards and workspaces that run other coding agents, and apps whose main job is a different one. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and the table reads them from there. The text of each pick names the maker’s own page for the claims that matter, such as local-model support, permissions and usage metrics.',
      'PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about answer quality, speed or how well an agent works with a given model. Setup details come from each maker’s README, site or documentation.',
      'An app is only listed with its own PromptQuorum review. The ten picks were chosen from reviewed, non-archived apps with an update within three months of writing; apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Letting an agent run commands without limits.** Coding agents edit files and run shell commands. Use an approval mode that asks first, start the agent in a project folder or a container, and read what each tool’s auto-approve or “yolo” modes allow; this is general information, not a safety guarantee.',
      '**Assuming “local” means no network traffic.** Check the Runs column and the provider setting: Crush documents usage metrics you can switch off, and GitHub Copilot CLI documents an offline setting that works together with a local model provider.',
      '**Giving a local model too little context.** Agents pass file contents and command output to the model, so a small context window can cut a task short; Ollama’s Codex page asks for a large context window, so check each agent’s page for its advice.',
      '**Expecting the same results from every agent with a small model.** PromptQuorum has not compared how these agents behave with small models, so try one on a small task in your own project before you commit.',
      '**Treating an editor plugin and a terminal agent as the same thing.** A terminal agent works from the command line on your project folder; for completion and chat inside VS Code or JetBrains, see the [list of local AI code assistants](/power-local-llm/best-local-ai-code-assistants).',
      '**Ignoring the licence terms and the update date.** Licences range from permissive to source-available and proprietary, and an agent that has not changed for months may be unmaintained.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local terminal coding agent?', a: 'It depends on the ecosystem you already use. Nanocoder is the free, MIT-licensed agent that works with local models; Codex CLI and GitHub Copilot CLI suit people already on those services; Crush, Pi, OpenJet, Mercury CLI and gptme cover other needs. PromptQuorum has not benchmarked them, so there is no single winner.' },
      { q: 'Which of these agents are free?', a: 'Nanocoder, Crush, Pi, OpenJet, Mercury CLI and gptme are listed as free. Codex CLI and GitHub Copilot CLI are listed as freemium: hosted use needs a ChatGPT plan, an API key or a Copilot subscription. Check each review for limits and optional paid parts. fast-agent and fx are listed as free too.' },
      { q: 'Can these agents run on local models?', a: 'Yes, according to the makers’ own pages each of the ten can be pointed at a local model, and they describe how: Codex CLI uses its `--oss` flag, GitHub Copilot CLI a bring-your-own-key setup, Mercury CLI a built-in llama.cpp engine. The Runs column shows Hybrid when an agent can also use hosted models.' },
      { q: 'What is the difference between a terminal coding agent and an editor plugin?', a: 'A terminal agent works from a command-line window on your project folder: it reads files, edits them and runs commands. An editor plugin lives inside VS Code, JetBrains or another editor and adds completion, chat or an agent panel. See [Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants) for the editor side.' },
      { q: 'Can I run Claude Code with a local model?', a: 'Claude Code is not one of the picks. OpenJet’s site says its server implements the Anthropic Messages API that Claude Code uses, and the [claude-code-local review](/power-local-llm/claude-code-local-review) covers a separate local server for Claude Code. Compatibility depends on versions, so read each project’s page first.' },
      { q: 'Where is Aider?', a: 'Aider has its own [review](/power-local-llm/aider-review) and a row in the table, which shows its last update date and a warning when that date is more than three months old. It is not one of the ten picks, which were chosen from apps with an update within three months of writing.' },
      { q: 'Is it safe to let an agent run commands on my computer?', a: 'It depends on how you set it up. These agents edit files and run shell commands, so choose an approval mode that asks first, work in a project folder or container, keep the project under version control and read each agent’s own security notes. This is general information, not a guarantee of safety.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [Nanocoder README](https://github.com/Nano-Collective/nanocoder#readme), [Codex CLI README](https://github.com/openai/codex#readme), [Ollama: Codex](https://docs.ollama.com/integrations/codex), [Crush README](https://github.com/charmbracelet/crush#readme), [Crush usage metrics](https://next-docs.charm.land/crush/advanced/metrics.html), [Pi site](https://pi.dev), [Pi README](https://github.com/earendil-works/pi#readme), [Ollama: Pi](https://docs.ollama.com/integrations/pi), [GitHub Copilot CLI bring-your-own-key docs](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/use-byok-models), [GitHub Copilot CLI README](https://github.com/github/copilot-cli#readme), [OpenJet site](https://www.openjet.dev), [Mercury CLI site](https://mercury-cli.ai), [Mercury CLI README](https://github.com/Whq02/MercuryCLI#readme), [gptme site](https://gptme.org), [gptme security page](https://gptme.org/docs/security.html).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'fast-agent: [llama.cpp guide](https://fast-agent.ai/models/providers/llamacpp/), [README](https://github.com/evalstate/fast-agent#readme), [Installation](https://fast-agent.ai/getting_started/installation/), [Config reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/config_file.md), [LICENSE](https://github.com/evalstate/fast-agent/blob/main/LICENSE).',
      'fx: [README](https://github.com/vercel-labs/fx#readme), [Custom model connections](https://fx.sh/docs/configure-fx/custom-model-connections), [Permissions](https://fx.sh/docs/configure-fx/permissions), [LICENSE](https://github.com/vercel-labs/fx/blob/main/LICENSE).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the guide that compares the kinds of terminal coding agents by platform and licence; this list has the picks.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): the list for editor plugins in VS Code, JetBrains, Neovim and more.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the list for general-purpose agents beyond coding.',
      '[Continue.dev vs Cline vs Aider](/power-local-llm/continue-dev-vs-cline-vs-aider-local): a three-way comparison of two editor agents and one terminal tool.',
      '[claude-code-local review](/power-local-llm/claude-code-local-review): a local server that lets Claude Code run on open models.',
      '[Best Local Terminal Coding Agents for Mac](/power-local-llm/best-local-terminal-coding-agents-for-mac): a separate list for Mac with its own picks.',
      '[Best Local Terminal Coding Agents for Windows](/power-local-llm/best-local-terminal-coding-agents-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents-open-source): a separate list for open-source tools with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Terminal coding agents', 'Command-line interface', 'Local AI'],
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
  slug: 'best-local-terminal-coding-agents',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['terminal-coding-agents'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
