import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-terminal-coding-agents-for-mac/de'
import { copy as fr } from './best-local-terminal-coding-agents-for-mac/fr'
import { copy as ja } from './best-local-terminal-coding-agents-for-mac/ja'
import { copy as zh } from './best-local-terminal-coding-agents-for-mac/zh'
import { copy as es } from './best-local-terminal-coding-agents-for-mac/es'
import { copy as pt } from './best-local-terminal-coding-agents-for-mac/pt'
import { copy as ar } from './best-local-terminal-coding-agents-for-mac/ar'
import { copy as ko } from './best-local-terminal-coding-agents-for-mac/ko'

// Sub-list of best-local-terminal-coding-agents (wave 2): "which terminal coding agent should I pick on a Mac?"
// Terminal agent = a program you run in Terminal that reads a project, edits files and runs commands with a model. Editor plugins are a different list.
// Picks chosen for the Mac: install route (Homebrew, npm, install script, DMG), chip limits and the sandbox each maker describes; each verified on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local Terminal Coding Agents for Mac: 10 Picks for the Command Line on macOS',
  seoTitle: 'Best Terminal Coding Agents for Mac: 10 Picks to Try',
  metaDescription: 'Ten terminal coding agents for Mac that work with local models: Mercury CLI, Nanocoder, Codex CLI, Codewhale and more. Install route and licence per app.',
  twitterDescription: 'Which terminal coding agent should you pick on a Mac? Ten picks by install route, chip and sandbox, with price, platforms and licence from the app records.',
  intro: 'Ten agents cover the main ways to run a coding agent from Terminal on a Mac with a model on your own machine: {app:mercury-cli}, {app:nanocoder}, {app:codex-cli}, {app:oh-my-pi}, {app:codewhale}, {app:autohand-code}, {app:devo} and {app:crush}. This list is for the Mac, so it looks at install route, chip limits and the sandbox each maker describes; for every device see the [terminal coding agents list](/power-local-llm/best-local-terminal-coding-agents). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps in the category. {app:fast-agent} is another pick, for MCP tools and a short route to llama.cpp. {app:fx} is also a pick, for a small native binary that can use Ollama.',
  audience: 'Mac users who want a command-line coding agent that can work with a model running on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'terminal coding agents for Mac',
  targetKeywords: ['terminal coding agent mac', 'best coding agent for mac', 'cli coding agent macos', 'local coding agent mac', 'coding agent homebrew install', 'ollama coding agent mac', 'local coding agent apple silicon', 'open source coding agent mac'],
  leadAnswerBlock: '**For a Mac, start with Mercury CLI: its README lists Apple silicon and Intel builds, a Homebrew install and a connection to local servers such as Ollama. Pick Nanocoder for a free MIT agent from Homebrew, or Codewhale if you want commands to run in a macOS sandbox.**',
  quickAnswer: {
    question: 'What is the best terminal coding agent for a Mac?',
    answer: 'It depends on your install route and on how tightly you want the agent restrained. Mercury CLI lists Apple silicon and Intel builds, Nanocoder is the free MIT agent from Homebrew, Codex CLI installs as a Homebrew cask, Codewhale runs commands in a macOS sandbox, and Autohand Code CLI lists a guided Apple silicon MLX route.',
    bullets: [
      'Apple silicon and Intel builds, Homebrew install, built-in local engine: Mercury CLI.',
      'Free, MIT-licensed, installed with Homebrew or npm: Nanocoder. Already using OpenAI’s Codex: Codex CLI (`brew install --cask codex`).',
      'Commands in a macOS sandbox plus a signed desktop app: Codewhale. A guided Apple silicon MLX route: Autohand Code CLI.',
      'A fork of Pi with an install script and Homebrew: Oh My Pi. A terminal and desktop agent with a Python workspace: Devo. A Charm terminal app: Crush.',
      'Another computer or only open-source licences: the [Windows list](/power-local-llm/best-local-terminal-coding-agents-for-windows) and the [open-source list](/power-local-llm/best-local-terminal-coding-agents-open-source).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten terminal coding agents for the Mac are picked by install route, chip limits and sandbox, with platforms, price and licence read from each app’s directory record.',
    plain: 'A terminal coding agent is a program you run in Terminal or another command-line app: it reads your project, edits files and runs commands for you, using an AI model. “Local” means the model runs on your own Mac, for example through Ollama; most of these agents can also use hosted models, so check the Runs column.',
    items: [
      'Apple silicon and Intel builds with a Homebrew install: {app:mercury-cli}. A free MIT agent from Homebrew or npm: {app:nanocoder}.',
      'Already in the OpenAI ecosystem: {app:codex-cli}, installed with `brew install --cask codex` and started with `--oss` for a local model.',
      'Commands in a macOS sandbox: {app:codewhale}. A guided Apple silicon MLX route: {app:autohand-code}.',
      'A fork of Pi with Homebrew install: {app:oh-my-pi}. Terminal and desktop with a Python workspace: {app:devo}. A Charm terminal app: {app:crush}.',
      'Agents edit files and run commands: start in a project folder under version control and read each tool’s approval modes.',
      'MCP tools and a one-command connection to llama.cpp: {app:fast-agent}.',
      'A small native binary that can use Ollama: {app:fx}.',
    ],
  },
  which: {
    title: 'Pick by Install Route and Sandbox First, Then by Model Setup',
    text: '**Decide how you want to install the agent and how tightly you want it restrained, then choose by the way you prefer to run the model.** This page covers the Mac only; the [terminal coding agents list for every device](/power-local-llm/best-local-terminal-coding-agents) has the wider spread, and each line below names the agent to try first.',
    items: [
      '**Apple silicon or Intel, installed with Homebrew:** {app:mercury-cli}. **A free MIT agent from Homebrew or npm:** {app:nanocoder}.',
      '**You already use OpenAI’s Codex:** {app:codex-cli}, with its Homebrew cask and `--oss` local mode.',
      '**Commands inside a macOS sandbox:** {app:codewhale}. **A guided Apple silicon MLX route:** {app:autohand-code}.',
      '**A fork of Pi with many built-in tools:** {app:oh-my-pi}. **A terminal and desktop agent with a Python workspace:** {app:devo}. **A Charm terminal app:** {app:crush}.',
      '**MCP tools and a running llama.cpp server:** {app:fast-agent}.',
      '**A small native agent with no runtime to install:** {app:fx}.',
      '**Another computer, or open-source licences only:** the [Windows list](/power-local-llm/best-local-terminal-coding-agents-for-windows) and the [open-source list](/power-local-llm/best-local-terminal-coding-agents-open-source).',
      '**Editor plugins or general-purpose agents on a Mac:** the [code assistants list for Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) and the [agents list for Mac](/power-local-llm/best-local-ai-agents-for-mac).',
    ],
  },
  picks: [
    {
      slug: 'mercury-cli',
      role: 'Apple Silicon and Intel Builds With a Built-In Local Engine',
      bestFor: 'Either Mac chip, Homebrew',
      why: '**Mercury CLI is a free, Apache-2.0 terminal coding agent whose [README](https://github.com/Whq02/MercuryCLI#readme) lists macOS builds for Apple silicon and Intel and installs with a shell script, npm or Homebrew.** [The maker’s site](https://mercury-cli.ai) says it needs no account to install and has a built-in llama.cpp engine, and the README says `/localsetup` connects Ollama, LM Studio, vLLM or llama.cpp.',
      skip: 'Skip it if you want to read the approval rules before the first run: the README lists a `/permissions` command in its command table, so check what it controls first and try the agent in a folder you can afford to change.',
    },
    {
      slug: 'nanocoder',
      role: 'Free MIT Agent From Homebrew or npm',
      bestFor: 'Free, MIT, Homebrew',
      why: '**Nanocoder is a free, MIT-licensed coding agent that installs on a Mac with Homebrew or npm.** Its [installation guide](https://github.com/Nano-Collective/nanocoder/blob/main/docs/getting-started/installation.md) lists Homebrew, npm and Nix for macOS, and its [README](https://github.com/Nano-Collective/nanocoder#readme) says it works with local models through Ollama or any OpenAI-compatible API.',
      skip: 'Skip it if you want a model engine bundled with the agent: the README points to Ollama or an OpenAI-compatible API for local models, so you set up and start that server yourself. The README also lists auto-accept and yolo modes, so read what each allows.',
    },
    {
      slug: 'codex-cli',
      role: 'OpenAI’s Agent as a Homebrew Cask With a Local Mode',
      bestFor: 'Codex users on a Mac',
      why: '**Codex CLI is OpenAI’s open-source terminal agent under the Apache-2.0 licence, and its [README](https://github.com/openai/codex#readme) installs it on a Mac with `brew install --cask codex`, npm or an install script.** For a local model, [Ollama’s documentation](https://docs.ollama.com/integrations/codex) says to start it with `codex --oss` and to use a large context window.',
      skip: 'Skip it if you want an agent that is local from the first launch: the README describes signing in with a ChatGPT plan or using an API key, and the local mode is a flag you add on top.',
    },
    {
      slug: 'oh-my-pi',
      role: 'Fork of Pi With Homebrew and a Native Binary',
      bestFor: 'Pi fork, many built-in tools',
      why: '**Oh My Pi is a free, MIT-licensed terminal agent, a fork of Pi, that installs on a Mac with an install script, Homebrew or bun.** Its [README](https://github.com/can1357/oh-my-pi#readme) lists Ollama, LM Studio, llama.cpp and vLLM among the providers you run yourself, and says the same binary runs on macOS, Linux and Windows.',
      skip: 'Skip it if you want approval prompts in plain terminal use: the README sections read for this list describe permission requests for its editor integration, so check how it behaves in plain terminal use and test it in a throwaway folder first.',
    },
    {
      slug: 'codewhale',
      role: 'Commands in a macOS Sandbox, Plus a Signed Desktop App',
      bestFor: 'Seatbelt sandbox, DMG',
      why: '**Codewhale is an MIT-licensed Rust agent with a terminal app and a desktop app, and the desktop app is a signed, notarized disk image for Apple silicon or Intel Macs.** Its [README](https://github.com/codewhale-hq/Codewhale#readme) says that in its Ask, Accept Edits and Auto-Review modes commands run in a Seatbelt sandbox on macOS, and that local runtimes work through Ollama, vLLM or SGLang.',
      skip: 'Skip it if you expect the sandbox to apply in every mode: the README says its Full Access mode skips prompts and turns the OS sandbox off. It also says aggregate telemetry is on by default and can be switched off with a config setting.',
    },
    {
      slug: 'autohand-code',
      role: 'Homebrew Install and a Guided Apple Silicon MLX Route',
      bestFor: 'Apple silicon with MLX',
      why: '**Autohand Code CLI installs on a Mac with Homebrew, an install script or npm, and its [README](https://github.com/autohandai/code-cli#readme) lists a guided local Apple silicon MLX route next to Ollama and llama.cpp providers.** The README also says it prompts before risky operations unless you choose a different permission mode.',
      skip: 'Skip it if you want a plain open-source licence or no account: the README gives the licence as Apache-2.0 with a commercial condition for larger companies (see its COMMERCIAL.md) and describes a free hosted model that needs an Autohand account.',
    },
    {
      slug: 'devo',
      role: 'Terminal and Desktop Agent With a Python Workspace',
      bestFor: 'Python workspace, child agents',
      why: '**Devo is an MIT-licensed agent that comes as a terminal app and a desktop app, and its [README](https://github.com/7df-lab/devo#readme) gives a one-line installer for macOS and Linux.** The README describes a persistent Python workspace, child agents with their own sessions, and a choice of model provider that includes local endpoints.',
      skip: 'Skip it if you want a settled tool: the README says Devo is pre-1.0, so its APIs and configuration may change, and it says Python kernels are trusted processes running with your user rights rather than isolated environments.',
    },
    {
      slug: 'crush',
      role: 'Charm’s Terminal App, Installed With Homebrew',
      bestFor: 'Homebrew, terminal UI',
      why: '**Crush is a terminal coding agent from Charm that installs on a Mac with `brew install charmbracelet/tap/crush`, npm or Go.** Its [README](https://github.com/charmbracelet/crush#readme) says it works with local models and with OpenAI- or Anthropic-compatible providers, and names permission modes called Ask, Yolo and Sysadmin.',
      skip: 'Skip it if you need a standard open-source licence or want no usage metrics: it uses the FSL-1.1-MIT licence, which has its own terms, and Charm’s [metrics page](https://next-docs.charm.land/crush/advanced/metrics.html) describes pseudonymous usage metrics that you can opt out of.',
    },
      {
      slug: 'fast-agent',
      role: 'Apache-2.0 Agent With MCP and a llama.cpp Route',
      bestFor: 'MCP tools, llama.cpp users',
      why: '**fast-agent is a free, Apache-2.0 terminal agent and MCP client that installs on a Mac with `uv` and connects to a running llama.cpp server with one command.** Its [installation guide](https://fast-agent.ai/getting_started/installation/) asks for Python 3.12 or newer, and its [llama.cpp guide](https://fast-agent.ai/models/providers/llamacpp/) describes `fast-agent local`.',
      skip: 'Skip it if you do not want a Python tool, or if you want a documented permission barrier: the [installation guide](https://fast-agent.ai/getting_started/installation/) asks for Python 3.12 or newer and uv, and the [configuration reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/config_file.md) says Code Mode sandbox file operations with local shell access run without tool permission prompts.',
    },
      {
      slug: 'fx',
      role: 'Vercel Labs’ Small Native Agent',
      bestFor: 'Small binary, Ollama users',
      why: '**fx is a free, Apache-2.0 coding agent from Vercel Labs in one native binary, with an install script for macOS.** Its [README](https://github.com/vercel-labs/fx#readme) lists macOS on x86_64 and arm64, and the [connection guide](https://fx.sh/docs/configure-fx/custom-model-connections) shows how to point it at Ollama.',
      skip: 'Skip it if you need a stable release or want to approve every action: the project marks fx as experimental, and its default `auto` mode runs routine work without asking and has a model check other actions. The [permissions page](https://fx.sh/docs/configure-fx/permissions) describes the `ask` mode.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Install Route, Chip, Sandbox and Where the Model Runs',
    items: [
      '**Check chip limits first.** Mercury CLI and Codewhale list both Apple silicon and Intel builds, and Autohand Code CLI lists an Apple silicon MLX route; for the other picks read the maker’s page for any chip or macOS limit before you install.',
      '**Choose an install route you can reverse.** The makers list Homebrew, npm, install scripts and disk images; a Homebrew install lets you update and remove the tool with brew itself.',
      '**Separate the agent from the model.** The agent is the program in Terminal; the model does the thinking and runs through Ollama, llama.cpp, LM Studio, MLX or a hosted service, so the same agent can behave differently with different models. PromptQuorum has not compared them.',
      '**Read the sandbox and approval modes.** Codewhale’s README says commands run in a Seatbelt sandbox on macOS in three of its modes and that Full Access turns it off; the other makers describe approval or permission modes, so read what each one controls. fast-agent’s configuration reference instead says Code Mode sandbox file operations with local shell access run without tool permission prompts. fx defaults to an auto mode that runs routine work without asking.',
      '**Check where the work happens.** The Runs column shows Local or Hybrid. Hybrid agents can also send prompts to hosted models, and Codewhale and Crush document telemetry or usage metrics with an opt-out, so look at the provider and privacy settings before you start.',
      '**Look at the licence and the update date.** Licences range from MIT and Apache-2.0 to FSL-1.1-MIT, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Mac Terminal Coding Agents in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is in the terminal coding agents category and whose record lists Mac under platforms. Dashboards and workspaces that only run other agents are left out, and some listed apps have a different main job. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the agent itself; the models you run with it carry their own licences.',
      'The picks follow each maker’s README, site or documentation, linked in the picks, including the install routes, chip limits and sandbox behaviour they state. PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about answer quality, speed or how well an agent works with a given model.',
      'An app is only listed with its own PromptQuorum review. The ten picks were chosen from reviewed, non-archived apps with a dated update in the three months before this list was written; apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Letting an agent run commands without limits.** Coding agents edit files and run shell commands. Start in a project folder under version control, use an approval mode that asks first, and read what each tool’s auto-approve or “yolo” modes allow; this is general information, not a safety guarantee.',
      '**Running an install script without reading it.** Several makers offer a one-line `curl` installer, so open the script or use the Homebrew formula or npm package the same maker lists, and install only from the maker’s own page.',
      '**Assuming a sandbox is on in every mode.** Codewhale’s README says its Full Access mode turns the OS sandbox off, and other agents describe only approval prompts, so check what actually restrains a command before you rely on it.',
      '**Assuming “local” means no network traffic.** Check the Runs column and the provider setting: Codewhale documents aggregate telemetry that is on by default, and Crush documents pseudonymous usage metrics you can opt out of.',
      '**Giving a local model too little context.** Agents pass file contents and command output to the model, so a small context window can cut a task short; Ollama’s Codex page asks for a large context window, so read each agent’s page for its advice.',
      '**Treating every licence as open source.** Crush uses FSL-1.1-MIT and Autohand Code CLI adds a commercial condition to Apache-2.0, while Codex CLI and Mercury CLI state Apache-2.0; read the licence file before you build on an agent.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best terminal coding agent for a Mac?', a: 'It depends on your install route and on how tightly you want the agent restrained. Mercury CLI lists Apple silicon and Intel builds, Nanocoder is the free MIT agent from Homebrew, Codex CLI is a Homebrew cask, and Codewhale runs commands in a macOS sandbox. PromptQuorum has not benchmarked them, so there is no single winner.' },
      { q: 'How do I install a terminal coding agent on a Mac?', a: 'The makers list Homebrew for Mercury CLI, Nanocoder, Oh My Pi, Autohand Code CLI and Crush, a Homebrew cask for Codex CLI, and install scripts or npm for most of the others. Codewhale also offers a signed desktop app as a disk image. Open the README linked in each pick for the exact command. fast-agent installs with uv, and fx with a curl install script.' },
      { q: 'Do these agents run on Apple silicon and Intel Macs?', a: 'It depends on the agent. Mercury CLI’s README lists both chips, Codewhale offers its desktop app for both, and Autohand Code CLI lists an Apple silicon MLX route. The pages read for the other picks did not name a chip, so check the maker’s page for your Mac. fx’s README lists macOS on x86_64 and arm64.' },
      { q: 'Can I run a terminal coding agent with a local model on a Mac?', a: 'Yes, according to the makers’ pages and Ollama’s Codex page each of the ten can be pointed at a local model: Codex CLI with its `--oss` flag, Mercury CLI with `/localsetup` or its built-in engine, Autohand Code CLI with Ollama, llama.cpp or MLX. How large a model your Mac can hold depends on its memory, and PromptQuorum has not measured speed.' },
      { q: 'Is there a sandbox for agent commands on macOS?', a: 'Codewhale’s README says its Ask, Accept Edits and Auto-Review modes run commands in a Seatbelt sandbox on macOS, and that Full Access turns it off. Devo’s README says shell execution follows a configured sandbox profile. For the other picks the makers describe approval or permission modes, so read each one before you use it. fast-agent’s configuration reference instead says Code Mode sandbox file operations with local shell access run without tool permission prompts. fx defaults to an auto mode that runs routine work without asking.' },
      { q: 'Where are OpenCode and Aider?', a: 'Both have their own PromptQuorum reviews, OpenCode and [Aider](/power-local-llm/aider-review), and a row in the table with its last update date; the OpenCode review opens from its row. The ten picks are a selection, not a ranking of every agent in the category.' },
      { q: 'What is the difference between a terminal agent and an editor plugin?', a: 'A terminal agent works from a command-line window on your project folder: it reads files, edits them and runs commands. An editor plugin lives inside VS Code, JetBrains or another editor and adds completion, chat or an agent panel; see the [list of local AI code assistants for Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) for that side.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks: [Mercury CLI README](https://github.com/Whq02/MercuryCLI#readme), [Mercury CLI site](https://mercury-cli.ai), [Nanocoder installation guide](https://github.com/Nano-Collective/nanocoder/blob/main/docs/getting-started/installation.md), [Nanocoder README](https://github.com/Nano-Collective/nanocoder#readme), [Codex CLI README](https://github.com/openai/codex#readme), [Ollama: Codex](https://docs.ollama.com/integrations/codex), [Oh My Pi README](https://github.com/can1357/oh-my-pi#readme), [Codewhale README](https://github.com/codewhale-hq/Codewhale#readme), [Autohand Code CLI README](https://github.com/autohandai/code-cli#readme), [Devo README](https://github.com/7df-lab/devo#readme), [Crush README](https://github.com/charmbracelet/crush#readme), [Crush usage metrics](https://next-docs.charm.land/crush/advanced/metrics.html).',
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
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the guide that compares terminal coding agents side by side.',
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the parent list with picks for every device.',
      '[Best Local Terminal Coding Agents for Windows](/power-local-llm/best-local-terminal-coding-agents-for-windows) and [Best Open-Source Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents-open-source): the sibling lists for another computer and for open-source licences.',
      '[Best Local AI Code Assistants for Mac](/power-local-llm/best-local-ai-code-assistants-for-mac) and [Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac): the neighbour lists for editor plugins and general-purpose agents on a Mac.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): apps for running the local models that these agents connect to.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Terminal coding agents', 'macOS', 'Local AI'],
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
  slug: 'best-local-terminal-coding-agents-for-mac',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-terminal-coding-agents',
  roundup: { cats: ['terminal-coding-agents'], plat: 'mac', exclude: ['claude-command-center', 'cloud-cli', 'codeg', 'mindfs', 'munder-difflin', 'openchamber', 'valo', 'eca', 'loors', 'blackbox-ai', 'terax', 'openbitfun'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
