import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-terminal-coding-agents-for-windows/de'
import { copy as fr } from './best-local-terminal-coding-agents-for-windows/fr'
import { copy as ja } from './best-local-terminal-coding-agents-for-windows/ja'
import { copy as zh } from './best-local-terminal-coding-agents-for-windows/zh'
import { copy as es } from './best-local-terminal-coding-agents-for-windows/es'
import { copy as pt } from './best-local-terminal-coding-agents-for-windows/pt'
import { copy as ar } from './best-local-terminal-coding-agents-for-windows/ar'
import { copy as ko } from './best-local-terminal-coding-agents-for-windows/ko'

// Sub-list of best-local-terminal-coding-agents (wave 2): "which terminal coding agent should I pick on Windows, native or WSL?"
// Terminal agent = a program you run in a command line that reads a project, edits files and runs commands with a model. Editor plugins are a different list.
// Picks chosen for Windows: native PowerShell vs WSL exactly as each maker states it, install route (winget, PowerShell script, npm) and the sandbox each maker describes; each verified on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local Terminal Coding Agents for Windows: 9 Picks for PowerShell and WSL',
  seoTitle: 'Best Terminal Coding Agents for Windows: 9 Picks to Try',
  metaDescription: 'Nine terminal coding agents for Windows with local models: native PowerShell or WSL as each maker states it, plus install route and licence.',
  twitterDescription: 'Native Windows or WSL? Nine terminal coding agents for Windows, with each maker’s own statement on PowerShell, WSL and sandbox, plus price, platforms and licence.',
  intro: 'Nine agents cover the main ways to run a coding agent from a command line on Windows with a model on your own machine: {app:codex-cli}, {app:mercury-cli}, {app:oh-my-pi}, {app:crush}, {app:github-copilot-cli-local}, {app:devo}, {app:gptme} and {app:codewhale}. This list is for Windows, so each pick states whether the maker describes a native install, WSL or both; for every device see the [terminal coding agents list](/power-local-llm/best-local-terminal-coding-agents). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps in the category. {app:fast-agent} is another pick, for MCP tools and a short route to llama.cpp.',
  audience: 'Windows users who want a command-line coding agent that can work with a model running on their own PC',
  readTime: '8 min read',
  primaryTerm: 'terminal coding agents for Windows',
  targetKeywords: ['terminal coding agent windows', 'best coding agent for windows', 'cli coding agent powershell', 'coding agent wsl', 'local coding agent windows', 'ollama coding agent windows', 'coding agent winget install', 'open source coding agent windows'],
  leadAnswerBlock: '**On Windows the first choice is native PowerShell or WSL. Codex CLI documents a native Windows sandbox with WSL as the fallback, Mercury CLI lists native x64 and Arm64 builds, and gptme’s command line runs in WSL or Docker.**',
  quickAnswer: {
    question: 'What is the best terminal coding agent for Windows?',
    answer: 'It depends on whether you want to work natively in PowerShell or inside WSL. Codex CLI documents a native Windows sandbox with WSL as a fallback, Mercury CLI and Oh My Pi list native Windows builds, Crush lists PowerShell and WSL, GitHub Copilot CLI installs with winget, and gptme runs its command line in WSL or Docker.',
    bullets: [
      'Native Windows sandbox by default, WSL as the fallback: Codex CLI. Native x64 and Arm64 builds: Mercury CLI.',
      'One native binary with no WSL bridge: Oh My Pi. PowerShell and WSL both listed: Crush.',
      'Installs with winget and can use local models through Ollama: GitHub Copilot CLI. A terminal app from winget with no OS sandbox on Windows yet: Codewhale.',
      'PowerShell installer plus Git for Windows: Devo. Desktop app on Windows, command line in WSL or Docker: gptme.',
      'Another computer or only open-source licences: the [Mac list](/power-local-llm/best-local-terminal-coding-agents-for-mac) and the [open-source list](/power-local-llm/best-local-terminal-coding-agents-open-source).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine terminal coding agents for Windows are picked by native-or-WSL support, install route and sandbox, with platforms, price and licence read from each app’s directory record.',
    plain: 'A terminal coding agent is a program you run in PowerShell, Windows Terminal or another command-line app: it reads your project, edits files and runs commands for you, using an AI model. “Local” means the model runs on your own PC, for example through Ollama; most of these agents can also use hosted models, so check the Runs column.',
    items: [
      'Native Windows sandbox by default and WSL as the fallback: {app:codex-cli}. Native x64 and Arm64 builds: {app:mercury-cli}. One native binary with no WSL bridge: {app:oh-my-pi}.',
      'PowerShell and WSL both listed: {app:crush}. Installs with winget and can use local models through Ollama: {app:github-copilot-cli-local}.',
      'PowerShell installer plus Git for Windows: {app:devo}. Desktop app on Windows, command line in WSL or Docker: {app:gptme}.',
      'A terminal app from winget, with no OS sandbox on Windows yet: {app:codewhale}.',
      'Agents edit files and run commands: start in a project folder under version control and read each tool’s approval modes.',
      'MCP tools and a one-command connection to llama.cpp: {app:fast-agent}.',
    ],
  },
  which: {
    title: 'Pick by Native or WSL First, Then by Install Route and Model Setup',
    text: '**Decide first whether you want the agent to run natively in PowerShell or inside WSL, then choose by install route and by the way you prefer to run the model.** This page covers Windows only; the [terminal coding agents list for every device](/power-local-llm/best-local-terminal-coding-agents) has the wider spread, and each line below names the agent to try first.',
    items: [
      '**Native Windows with a documented sandbox, WSL as the fallback:** {app:codex-cli}. **Native x64 and Arm64 builds:** {app:mercury-cli}. **One native binary with no WSL bridge:** {app:oh-my-pi}.',
      '**PowerShell and WSL both listed by the maker:** {app:crush}. **A winget install with local models through Ollama:** {app:github-copilot-cli-local}.',
      '**A PowerShell installer plus Git for Windows:** {app:devo}. **A desktop app on Windows, the command line in WSL or Docker:** {app:gptme}.',
      '**A terminal app from winget:** {app:codewhale}, with no OS sandbox on Windows yet according to its README.',
      '**MCP tools and a running llama.cpp server:** {app:fast-agent}.',
      '**Another computer, or open-source licences only:** the [Mac list](/power-local-llm/best-local-terminal-coding-agents-for-mac) and the [open-source list](/power-local-llm/best-local-terminal-coding-agents-open-source).',
      '**Editor plugins or general-purpose agents on Windows:** the [code assistants list for Windows](/power-local-llm/best-local-ai-code-assistants-for-windows) and the [agents list for Windows](/power-local-llm/best-local-ai-agents-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'codex-cli',
      role: 'Native Windows Sandbox by Default, WSL as the Fallback',
      bestFor: 'Native PowerShell, OpenAI users',
      why: '**Codex CLI is OpenAI’s open-source terminal agent under the Apache-2.0 licence, and its [README](https://github.com/openai/codex#readme) installs it on Windows with a PowerShell command.** OpenAI’s [Windows sandbox page](https://learn.chatgpt.com/docs/windows/windows-sandbox) says to use the native Windows sandbox by default and to choose WSL when you need Linux-native tooling or your workflow already lives in WSL2. For a local model, [Ollama’s documentation](https://docs.ollama.com/integrations/codex) says to start it with `codex --oss`.',
      skip: 'Skip it if you want an agent that is local from the first launch: the README describes signing in with a ChatGPT plan or using an API key, and the local mode is a flag you add on top.',
    },
    {
      slug: 'mercury-cli',
      role: 'Native Windows Builds for x64 and Arm64',
      bestFor: 'Native, x64 and Arm64',
      why: '**Mercury CLI is a free, Apache-2.0 terminal coding agent whose [README](https://github.com/Whq02/MercuryCLI#readme) lists native Windows release archives for x64 and arm64 and installs with a PowerShell command.** The README says the archives bundle Node and ripgrep, that only Git has to be installed separately, and that `/localsetup` connects Ollama, LM Studio, vLLM or llama.cpp.',
      skip: 'Skip it if you want to read the approval rules before the first run: the README lists a `/permissions` command in its command table, so check what it controls first and try the agent in a folder you can afford to change.',
    },
    {
      slug: 'oh-my-pi',
      role: 'One Native Binary on Windows With No WSL Bridge',
      bestFor: 'Native, PowerShell installer',
      why: '**Oh My Pi is a free, MIT-licensed terminal agent, a fork of Pi, with a PowerShell installer for Windows.** Its [README](https://github.com/can1357/oh-my-pi#readme) says the same binary runs on macOS, Linux and Windows with no WSL bridge, and lists Ollama, LM Studio, llama.cpp and vLLM among the providers you run yourself.',
      skip: 'Skip it if you want approval prompts in plain terminal use: the README sections read for this list describe permission requests for its editor integration, so check how it behaves in the terminal and test it in a throwaway folder first.',
    },
    {
      slug: 'crush',
      role: 'PowerShell and WSL Both Listed, Installed With winget',
      bestFor: 'PowerShell or WSL, winget',
      why: '**Crush is a terminal coding agent from Charm whose [README](https://github.com/charmbracelet/crush#readme) lists Windows with PowerShell and WSL among its platforms and installs it with `winget install charmbracelet.crush` or npm.** The README says it works with local models and with OpenAI- or Anthropic-compatible providers, and names permission modes called Ask, Yolo and Sysadmin.',
      skip: 'Skip it if you need a standard open-source licence or want no usage metrics: it uses the FSL-1.1-MIT licence, which has its own terms, and Charm’s [metrics page](https://next-docs.charm.land/crush/advanced/metrics.html) describes pseudonymous usage metrics that you can opt out of.',
    },
    {
      slug: 'github-copilot-cli-local',
      role: 'Winget Install and Local Models Through Ollama',
      bestFor: 'winget, GitHub subscribers',
      why: '**GitHub Copilot CLI installs on Windows with `winget install GitHub.Copilot` or npm, and its [README](https://github.com/github/copilot-cli#readme) lists PowerShell v6 or higher as the Windows requirement.** GitHub’s [documentation on adding models](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-llm-models) says it discovers models served by Ollama on your machine and describes a `COPILOT_OFFLINE` setting that stops it contacting GitHub’s servers, with a local model provider needed for full network isolation. The same page says Windows users with an NVIDIA GPU, at least 96 GB of available combined RAM and 60 GB of available storage can install a local model called MAI Code 1.1 Flash from the model picker (public preview, started with the `--experimental` option).',
      skip: 'Skip it if you want to use no account at all: the README lists an active Copilot subscription among its requirements.',
    },
    {
      slug: 'devo',
      role: 'PowerShell Installer, Git for Windows and a Sandbox Setup Prompt',
      bestFor: 'Python workspace, child agents',
      why: '**Devo is an MIT-licensed agent that comes as a terminal app and a desktop app, and its [README](https://github.com/7df-lab/devo#readme) gives a Windows PowerShell installer.** The README says to install Git for Windows for shell commands and to approve a one-time sandbox setup prompt, and that shell and terminal execution follow the configured sandbox profile.',
      skip: 'Skip it if you want a settled tool: the README says Devo is pre-1.0, so its APIs and configuration may change, and it says Python kernels are trusted processes running with your user rights rather than isolated environments.',
    },
    {
      slug: 'gptme',
      role: 'Desktop App on Windows, Command Line in WSL or Docker',
      bestFor: 'WSL or Docker, desktop app',
      why: '**gptme is a free, MIT-licensed agent whose [getting-started page](https://gptme.org/docs/getting-started.html) says the desktop app installs on Windows from a setup file on its GitHub releases page, while command-line use on Windows runs in WSL or Docker.** The [README](https://github.com/gptme/gptme#readme) says local models need no key: run Ollama or another OpenAI-compatible server and use `-m local/<model>`.',
      skip: 'Skip it if you want a native Windows command-line install: the getting-started page points to WSL or Docker for command-line use on Windows, so check that page for your setup.',
    },
    {
      slug: 'codewhale',
      role: 'A winget Terminal App With No OS Sandbox on Windows Yet',
      bestFor: 'winget, x64 and Arm64',
      why: '**Codewhale is an MIT-licensed Rust agent whose [README](https://github.com/codewhale-hq/Codewhale#readme) says to install its terminal app on Windows with winget, with prebuilt binaries for Windows x64 and arm64.** The README says the desktop app has no Windows download and that local runtimes work through Ollama, vLLM or SGLang.',
      skip: 'Skip it if you want commands to run inside an OS sandbox on Windows: the README says Windows has no OS sandbox yet, and that its Full Access mode skips prompts. It also says aggregate telemetry is on by default and can be switched off with a config setting.',
    },
      {
      slug: 'fast-agent',
      role: 'Apache-2.0 Agent With MCP and a llama.cpp Route',
      bestFor: 'MCP tools, llama.cpp users',
      why: '**fast-agent is a free, Apache-2.0 terminal agent written in Python, and its [command reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/go_command.md) describes a local shell through bash or PowerShell (`pwsh`).** According to its [llama.cpp guide](https://fast-agent.ai/models/providers/llamacpp/), `fast-agent local` connects to a running llama.cpp server without a config file.',
      skip: 'Skip it on native Windows if you want its Code Mode: the [configuration reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/config_file.md) says that mode supports local POSIX systems only, not native Windows, where model defaults fall back to direct tools. You also need Python 3.12 or newer and uv.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Native or WSL, Install Route, Sandbox and Where the Model Runs',
    items: [
      '**Decide native or WSL first.** Codex CLI’s documentation prefers the native Windows sandbox and names WSL for Linux-native tooling, Oh My Pi says it needs no WSL bridge, Crush lists both, and gptme’s command line runs in WSL or Docker; for each pick, read what the maker says before you install.',
      '**Check prerequisites.** GitHub Copilot CLI lists PowerShell v6 or higher, Mercury CLI needs Git installed separately, and Devo asks for Git for Windows and a one-time sandbox setup prompt.',
      '**Choose an install route you can reverse.** The makers list winget, npm, PowerShell scripts and setup files; a winget install lets you update and remove the tool with winget itself.',
      '**Separate the agent from the model.** The agent is the program in your command line; the model does the thinking and runs through Ollama, llama.cpp, LM Studio or a hosted service, and if the agent runs in WSL while the model server runs in Windows, check how the two reach each other. PromptQuorum has not compared the models.',
      '**Read the sandbox and approval modes.** Codex CLI documents a native Windows sandbox, Devo asks you to approve a sandbox setup, and Codewhale’s README says Windows has no OS sandbox yet; the others describe approval or permission modes, so read what each one controls. fast-agent’s configuration reference instead says Code Mode sandbox file operations with local shell access run without tool permission prompts.',
      '**Look at the licence and the update date.** Licences range from MIT and Apache-2.0 to FSL-1.1-MIT, GitHub Copilot CLI is listed as proprietary, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Windows Terminal Coding Agents in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is in the terminal coding agents category and whose record lists Windows under platforms. Dashboards and workspaces that only run other agents are left out, and some listed apps have a different main job. The records, not PromptQuorum tests, give platform and licence, so check the maker’s Windows section for any app that is not a pick; the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the agent itself; the models you run with it carry their own licences.',
      'The picks follow each maker’s README, site or documentation, linked in the picks, including the native or WSL statements, install routes and sandbox behaviour they make. PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about answer quality, speed or how well an agent works with a given model.',
      'An app is only listed with its own PromptQuorum review. The nine picks were chosen from reviewed, non-archived apps with a dated update in the three months before this list was written; apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Letting an agent run commands without limits.** Coding agents edit files and run shell commands. Start in a project folder under version control, use an approval mode that asks first, and read what each tool’s auto-approve or “yolo” modes allow; this is general information, not a safety guarantee.',
      '**Running an install script without reading it.** Several makers offer a one-line PowerShell installer that downloads and runs a script, so open the script or use the winget package or npm package the same maker lists, and install only from the maker’s own page.',
      '**Mixing native Windows and WSL by accident.** A tool installed in WSL is not installed in PowerShell and the reverse, so decide where the agent and the model server run before you install anything.',
      '**Assuming a sandbox exists on Windows.** Codex CLI documents a native Windows sandbox, Codewhale’s README says Windows has no OS sandbox yet, and other agents describe only approval prompts, so check what actually restrains a command before you rely on it.',
      '**Assuming “local” means no network traffic.** Check the Runs column and the provider setting: Codewhale documents aggregate telemetry that is on by default, Crush documents pseudonymous usage metrics you can opt out of, and GitHub Copilot CLI documents an offline setting for contacting GitHub’s servers.',
      '**Trusting a platform label instead of the maker’s Windows section.** The directory record lists platforms, but install steps and limits differ per app, and a listed app may name no Windows install steps at all, so read the maker’s Windows instructions before you commit.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best terminal coding agent for Windows?', a: 'It depends on whether you want to work natively in PowerShell or inside WSL. Codex CLI documents a native Windows sandbox with WSL as a fallback, Mercury CLI and Oh My Pi list native builds, and gptme runs its command line in WSL or Docker. PromptQuorum has not benchmarked them, so there is no single winner.' },
      { q: 'Should I run a terminal coding agent natively or in WSL?', a: 'Follow the maker. OpenAI’s Codex documentation says to use the native Windows sandbox by default and to choose WSL for Linux-native tooling or an existing WSL2 workflow, Oh My Pi says it needs no WSL bridge, Crush lists PowerShell and WSL, and gptme’s getting-started page says command-line use on Windows runs in WSL or Docker.' },
      { q: 'How do I install a terminal coding agent on Windows?', a: 'The makers list winget for Crush, GitHub Copilot CLI and Codewhale, PowerShell installer scripts for Codex CLI, Mercury CLI, Oh My Pi and Devo, npm for several of them, and a setup file for the gptme desktop app. Open the README linked in each pick for the exact command. fast-agent installs with uv.' },
      { q: 'Can an agent in WSL use Ollama running on Windows?', a: 'Microsoft’s [WSL networking page](https://learn.microsoft.com/en-us/windows/wsl/networking) says that in the default NAT mode you reach a Windows app from Linux through the host’s IP address, and that on Windows 11 22H2 and higher you can turn on mirrored mode, after which both sides can use localhost. Check that page for the setup steps before you point an agent at the server.' },
      { q: 'Is there a sandbox for agent commands on Windows?', a: 'It depends on the agent. OpenAI documents a native Windows sandbox for Codex, Devo asks you to approve a one-time sandbox setup, and Codewhale’s README says Windows has no OS sandbox yet. For the other picks the makers describe approval or permission modes, so read each one before you use it. fast-agent’s configuration reference instead says Code Mode sandbox file operations with local shell access run without tool permission prompts.' },
      { q: 'Can I run a terminal coding agent with a local model on Windows?', a: 'Yes, according to the makers’ pages and Ollama’s Codex page each of the nine can be pointed at a local model: Codex CLI with its `--oss` flag, Mercury CLI with `/localsetup`, GitHub Copilot CLI with models served by Ollama, gptme with `-m local/<model>`. How large a model your PC can hold depends on its memory and graphics card, and PromptQuorum has not measured speed.' },
      { q: 'Where are OpenCode and Aider?', a: 'Both have their own PromptQuorum reviews, OpenCode and [Aider](/power-local-llm/aider-review), and a row in the table with its last update date; the OpenCode review opens from its row. The nine picks are a selection, not a ranking of every agent in the category.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks: [Codex CLI README](https://github.com/openai/codex#readme), [OpenAI: Windows sandbox](https://learn.chatgpt.com/docs/windows/windows-sandbox), [Ollama: Codex](https://docs.ollama.com/integrations/codex), [Mercury CLI README](https://github.com/Whq02/MercuryCLI#readme), [Oh My Pi README](https://github.com/can1357/oh-my-pi#readme), [Crush README](https://github.com/charmbracelet/crush#readme), [Crush usage metrics](https://next-docs.charm.land/crush/advanced/metrics.html), [GitHub Copilot CLI README](https://github.com/github/copilot-cli#readme), [GitHub: adding models to Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-llm-models), [Devo README](https://github.com/7df-lab/devo#readme), [gptme getting started](https://gptme.org/docs/getting-started.html), [gptme README](https://github.com/gptme/gptme#readme), [Codewhale README](https://github.com/codewhale-hq/Codewhale#readme), [Microsoft: WSL networking](https://learn.microsoft.com/en-us/windows/wsl/networking).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'fast-agent: [llama.cpp guide](https://fast-agent.ai/models/providers/llamacpp/), [README](https://github.com/evalstate/fast-agent#readme), [Installation](https://fast-agent.ai/getting_started/installation/), [Config reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/config_file.md), [LICENSE](https://github.com/evalstate/fast-agent/blob/main/LICENSE).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the guide that compares terminal coding agents side by side.',
      '[Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the parent list with picks for every device.',
      '[Best Local Terminal Coding Agents for Mac](/power-local-llm/best-local-terminal-coding-agents-for-mac) and [Best Open-Source Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents-open-source): the sibling lists for another computer and for open-source licences.',
      '[Best Local AI Code Assistants for Windows](/power-local-llm/best-local-ai-code-assistants-for-windows) and [Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows): the neighbour lists for editor plugins and general-purpose agents on Windows.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows): apps for running the local models that these agents connect to.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Terminal coding agents', 'Windows', 'Local AI'],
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
  slug: 'best-local-terminal-coding-agents-for-windows',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-terminal-coding-agents',
  roundup: { cats: ['terminal-coding-agents'], plat: 'win', exclude: ['claude-command-center', 'cloud-cli', 'codeg', 'mindfs', 'munder-difflin', 'openchamber', 'valo', 'eca', 'loors', 'blackbox-ai', 'terax', 'openbitfun'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
