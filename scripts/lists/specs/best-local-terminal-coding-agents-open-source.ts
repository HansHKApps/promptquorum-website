import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-terminal-coding-agents-open-source/de'
import { copy as fr } from './best-local-terminal-coding-agents-open-source/fr'
import { copy as ja } from './best-local-terminal-coding-agents-open-source/ja'
import { copy as zh } from './best-local-terminal-coding-agents-open-source/zh'
import { copy as es } from './best-local-terminal-coding-agents-open-source/es'
import { copy as pt } from './best-local-terminal-coding-agents-open-source/pt'
import { copy as ar } from './best-local-terminal-coding-agents-open-source/ar'
import { copy as ko } from './best-local-terminal-coding-agents-open-source/ko'

// Sub-list of best-local-terminal-coding-agents (wave 2): "which open-source terminal coding agent should I pick, and under which licence?"
// Terminal agent = a program you run in a command line that reads a project, edits files and runs commands with a model. Editor plugins are a different list.
// Picks chosen by licence family: Apache-2.0 (Codex CLI, Mercury CLI), MIT (Nanocoder, Oh My Pi, Devo, gptme), MIT and Apache-2.0 dual (thClaws), AGPL-3.0 (OpenJet).
// Each licence was read in the LICENSE file of the maker's own repository on 2026-12-26 (not only the record label). Crush (FSL-1.1-MIT) and Autohand Code CLI (Apache-2.0 plus a commercial-use condition) are not plain open source and stay off this page.
export const en: ListCopy = {
  title: 'Best Open-Source Terminal Coding Agents: 10 Picks for Local Models',
  seoTitle: 'Best Open-Source Terminal Coding Agents: 10 Picks to Try',
  metaDescription: 'Ten open-source terminal coding agents that work with local models, with the licence named from each maker’s repository plus install route and price.',
  twitterDescription: 'MIT, Apache-2.0 or AGPL-3.0? Ten open-source terminal coding agents for local models, with the licence named from each maker’s own LICENSE file.',
  intro: 'Ten agents cover the licence types you meet most often among open-source terminal coding agents for local models: {app:codex-cli}, {app:mercury-cli}, {app:nanocoder}, {app:oh-my-pi}, {app:devo}, {app:gptme}, {app:thclaws} and {app:openjet}. Each pick names its licence from the LICENSE file in the maker’s own repository, not only from the directory record; for a list by computer see the [terminal coding agents list](/power-local-llm/best-local-terminal-coding-agents). Price, platforms and last update come from each app’s directory record, and the table at the end lists all {N} open-source apps in the category. {app:fast-agent} is another pick, for MCP tools and a short route to llama.cpp. {app:fx} is also a pick, for a small native binary that can use Ollama.',
  audience: 'Developers who want a command-line coding agent with published source code that can work with a model running on their own computer',
  readTime: '8 min read',
  primaryTerm: 'open-source terminal coding agents',
  targetKeywords: ['open source terminal coding agent', 'open source coding agent cli', 'best open source coding agent', 'open source claude code alternative', 'local open source coding agent', 'mit licensed coding agent', 'apache 2.0 coding agent', 'open source codex alternative'],
  leadAnswerBlock: '**These ten open-source terminal coding agents use different licences: Codex CLI and Mercury CLI use Apache-2.0, Nanocoder, Oh My Pi, Devo and gptme use MIT, thClaws is dual-licensed under MIT and Apache-2.0, and OpenJet uses AGPL-3.0.** fast-agent and fx also use Apache-2.0.',
  quickAnswer: {
    question: 'What are the best open-source terminal coding agents?',
    answer: 'It depends on the licence terms your project can accept. Codex CLI and Mercury CLI use Apache-2.0, Nanocoder, Oh My Pi, Devo and gptme use MIT, thClaws is dual-licensed under MIT and Apache-2.0, and OpenJet uses AGPL-3.0, a copyleft licence; each licence below is named from the maker’s own LICENSE file. fast-agent and fx also use Apache-2.0.',
    bullets: [
      'Apache-2.0: Codex CLI from OpenAI and Mercury CLI. fast-agent and fx also use Apache-2.0.',
      'MIT: Nanocoder, built by a community collective, Oh My Pi, a fork of Pi, Devo and gptme.',
      'Dual-licensed under MIT and Apache-2.0: thClaws, one binary with a desktop app and a command-line mode.',
      'AGPL-3.0, a copyleft licence: OpenJet, which also sets up a local model for you.',
      'Install steps for one computer: the [Mac list](/power-local-llm/best-local-terminal-coding-agents-for-mac) and the [Windows list](/power-local-llm/best-local-terminal-coding-agents-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten open-source terminal coding agents are picked by licence, with each licence named from the maker’s own LICENSE file and price, platforms and last update read from each app’s directory record.',
    plain: 'An open-source terminal coding agent is a program you run in a command line that reads your project, edits files and runs commands for you using an AI model, and whose source code is published under a licence. “Local” means the model runs on your own computer, for example through Ollama. Open source covers the agent, not the model or any hosted plan you connect to it.',
    items: [
      'Apache-2.0: {app:codex-cli} and {app:mercury-cli}. fast-agent and fx also use Apache-2.0.',
      'MIT: {app:nanocoder}, {app:oh-my-pi}, {app:devo} and {app:gptme}.',
      'Dual-licensed under MIT and Apache-2.0: {app:thclaws}. AGPL-3.0, a copyleft licence: {app:openjet}.',
      'Open source covers the agent’s code, not the models you run with it or a hosted plan you sign in to.',
      'Agents edit files and run commands: start in a project folder under version control and read each tool’s approval modes.',
      'MCP tools and a one-command connection to llama.cpp: {app:fast-agent}.',
      'A small native binary that can use Ollama: {app:fx}.',
    ],
  },
  which: {
    title: 'Pick by Licence First, Then by Install Route and Model Setup',
    text: '**Decide first which licence terms your project can accept, then choose by install route and by the way you prefer to run the model.** The licence covers the agent’s code only, and this page names it from each maker’s repository as general information, not legal advice. Each line below names the agent to try first.',
    items: [
      '**Apache-2.0:** {app:codex-cli} from OpenAI and {app:mercury-cli}. fast-agent and fx also use Apache-2.0.',
      '**MIT:** {app:nanocoder}, built by a community collective, {app:oh-my-pi}, a fork of Pi, {app:devo} and {app:gptme}.',
      '**Dual-licensed under MIT and Apache-2.0:** {app:thclaws}. **AGPL-3.0, a copyleft licence:** {app:openjet}.',
      '**MCP tools and a running llama.cpp server:** {app:fast-agent}.',
      '**A small native agent with no runtime to install:** {app:fx}.',
      '**Source-available and other conditional licences are not on this list:** Crush, for example, lists FSL-1.1-MIT, and it is a pick on the [Mac list](/power-local-llm/best-local-terminal-coding-agents-for-mac) and the [Windows list](/power-local-llm/best-local-terminal-coding-agents-for-windows).',
      '**Install steps for one computer:** the [Mac list](/power-local-llm/best-local-terminal-coding-agents-for-mac) and the [Windows list](/power-local-llm/best-local-terminal-coding-agents-for-windows).',
      '**Editor plugins or general-purpose agents:** the [local AI code assistants list](/power-local-llm/best-local-ai-code-assistants) and the [local AI agents list](/power-local-llm/best-local-ai-agents).',
    ],
  },
  picks: [
    {
      slug: 'codex-cli',
      role: 'Apache-2.0 From OpenAI, Local Mode Through Ollama',
      bestFor: 'Apache-2.0, OpenAI users',
      why: '**Codex CLI is OpenAI’s terminal coding agent, and its [LICENSE file](https://github.com/openai/codex/blob/main/LICENSE) carries the Apache-2.0 text.** The [README](https://github.com/openai/codex#readme) lists install scripts for Mac, Linux and Windows plus npm and Homebrew, and [Ollama’s documentation](https://docs.ollama.com/integrations/codex) says to start it with `codex --oss` for a local model.',
      skip: 'Skip it if you want an agent that is local from the first launch: the README describes signing in with a ChatGPT plan or using an API key, and the open-source licence covers the agent, not the hosted models behind that sign-in.',
    },
    {
      slug: 'mercury-cli',
      role: 'Apache-2.0, Free, With a Local Model Setup Command',
      bestFor: 'Apache-2.0, local setup',
      why: '**Mercury CLI is a free terminal coding agent whose README says it is open source under the Apache License 2.0, and its [LICENSE.md](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md) carries that text.** The [README](https://github.com/Whq02/MercuryCLI#readme) lists installs by script, Homebrew or npm, and says `/localsetup` connects Ollama, LM Studio, vLLM or llama.cpp.',
      skip: 'Skip it if you want to read the approval rules before the first run: the README lists a `/permissions` command in its command table, so check what it controls first and try the agent in a folder you can afford to change.',
    },
    {
      slug: 'nanocoder',
      role: 'MIT, Built by a Community Collective',
      bestFor: 'MIT, community-run',
      why: '**Nanocoder is an MIT-licensed terminal coding agent, and its [LICENSE.md](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE.md) names the Nano Collective as copyright holder.** The [README](https://github.com/Nano-Collective/nanocoder#readme) describes a community collective rather than a company, local models through Ollama or any OpenAI-compatible API, and installs with npm, Homebrew or Nix.',
      skip: 'Skip it if you need a documented Windows setup: the README and install guide read for this list name npm, Homebrew and Nix installs and no Windows steps, so check its install guide for your platform first.',
    },
    {
      slug: 'oh-my-pi',
      role: 'MIT Fork of Pi With the Original Author’s Copyright Kept',
      bestFor: 'MIT, Pi users',
      why: '**Oh My Pi is a free, MIT-licensed terminal agent from Stencil Labs and a fork of Pi by Mario Zechner, and its [LICENSE file](https://github.com/can1357/oh-my-pi/blob/main/LICENSE) lists his copyright line next to the fork’s.** The [README](https://github.com/can1357/oh-my-pi#readme) lists Ollama, LM Studio, llama.cpp and vLLM among the providers you run yourself and installs by script, Homebrew or bun.',
      skip: 'Skip it if you want approval prompts in plain terminal use: the README sections read for this list describe permission requests for its editor integration, so check how it behaves in the terminal and test it in a throwaway folder first.',
    },
    {
      slug: 'devo',
      role: 'MIT, Terminal and Desktop App, Still Pre-1.0',
      bestFor: 'MIT, Python workspace',
      why: '**Devo is an MIT-licensed agent that comes as a terminal app and a desktop app, and its [LICENSE file](https://github.com/7df-lab/devo/blob/main/LICENSE) carries the MIT text.** The [README](https://github.com/7df-lab/devo#readme) lists local endpoints among the models it works with, connects OpenAI-compatible and Anthropic Messages APIs, and describes a persistent Python workspace and child agents.',
      skip: 'Skip it if you want a settled tool: the README says Devo is pre-1.0, so its APIs and configuration may change, and it says Python kernels are trusted processes running with your user rights rather than isolated environments.',
    },
    {
      slug: 'gptme',
      role: 'MIT, Local Models Through Ollama, LM Studio or llama.cpp',
      bestFor: 'MIT, pipx install',
      why: '**gptme is a free agent under the MIT licence, and its [LICENSE file](https://github.com/gptme/gptme/blob/master/LICENSE) carries the MIT text.** The [README](https://github.com/gptme/gptme#readme) says it installs with `pipx install gptme`, runs code with shell and Python tools, and can serve models locally with Ollama, LM Studio, vLLM or llama.cpp.',
      skip: 'Skip it if you want a coding-only tool: the README describes an agent that also browses with Playwright, works as an MCP client and server and can run on a schedule, so its surface is wider than coding.',
    },
    {
      slug: 'thclaws',
      role: 'Dual-Licensed Under MIT and Apache-2.0, One Binary',
      bestFor: 'Dual licence, desktop and CLI',
      why: '**thClaws is an agent workspace dual-licensed under MIT and Apache-2.0, and its repository holds a [LICENSE-MIT](https://github.com/thClaws/thClaws/blob/main/LICENSE-MIT) and a [LICENSE-APACHE](https://github.com/thClaws/thClaws/blob/main/LICENSE-APACHE) file.** Its [site](https://thclaws.ai) describes one binary with a desktop app, a command-line mode started with `thclaws --cli` and a one-shot mode, and lists Ollama among the providers it works with.',
      skip: 'Skip it if you want a terminal-only tool: the site describes the same binary as a desktop app, a command-line mode and a one-shot mode, with sandbox and plan-mode settings, so read its permission settings before you point it at files that matter.',
    },
    {
      slug: 'openjet',
      role: 'AGPL-3.0 Copyleft, Sets Up a Local Model for You',
      bestFor: 'AGPL-3.0, GPU setup',
      why: '**OpenJet is a terminal coding agent under AGPL-3.0, and its [LICENSE file](https://github.com/L-Forster/open-jet/blob/master/LICENSE) is the GNU Affero General Public License, which its own text calls a copyleft licence designed for network server software.** The [README](https://github.com/L-Forster/open-jet#readme) says `openjet setup` finds your GPU and downloads a model after `pip install open-jet`, and that Windows, Apple silicon and CPU-only machines use llama.cpp.',
      skip: 'Skip it if the AGPL-3.0 terms do not fit your project: read the licence before you embed or host a modified version. The README documents its own engine for NVIDIA RTX cards on Linux and uses llama.cpp on other setups.',
    },
      {
      slug: 'fast-agent',
      role: 'Apache-2.0 Agent With MCP and a llama.cpp Route',
      bestFor: 'MCP tools, llama.cpp users',
      why: '**fast-agent is an Apache-2.0 terminal agent and MCP client, and its [LICENSE file](https://github.com/evalstate/fast-agent/blob/main/LICENSE) carries the Apache text.** According to its [llama.cpp guide](https://fast-agent.ai/models/providers/llamacpp/), `fast-agent local` connects to a running llama.cpp server with one command.',
      skip: 'Skip it if you do not want a Python tool, or if you want a documented permission barrier: the [installation guide](https://fast-agent.ai/getting_started/installation/) asks for Python 3.12 or newer and uv, and the [configuration reference](https://github.com/evalstate/fast-agent/blob/main/docs/docs/ref/config_file.md) says Code Mode sandbox file operations with local shell access run without tool permission prompts.',
    },
      {
      slug: 'fx',
      role: 'Vercel Labs’ Small Native Agent',
      bestFor: 'Small binary, Ollama users',
      why: '**fx is an Apache-2.0 coding agent from Vercel Labs, and its [LICENSE file](https://github.com/vercel-labs/fx/blob/main/LICENSE) carries the Apache text.** The [README](https://github.com/vercel-labs/fx#readme) says it is one native binary written in Zig, and the [connection guide](https://fx.sh/docs/configure-fx/custom-model-connections) shows an Ollama setup.',
      skip: 'Skip it if you need a stable release or want to approve every action: the project marks fx as experimental, and its default `auto` mode runs routine work without asking and has a model check other actions. The [permissions page](https://fx.sh/docs/configure-fx/permissions) describes the `ask` mode.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Licence, LICENSE File, Model Setup, Install Route and Approval Modes',
    items: [
      '**Start with the licence your project can accept.** MIT and Apache-2.0 are permissive licences whose texts let you use, copy and change the code under conditions such as keeping the notices, and the Apache-2.0 text adds an explicit patent licence. AGPL-3.0 is a copyleft licence, and thClaws offers both MIT and Apache-2.0; this is general information, not legal advice.',
      '**Read the LICENSE file, not only the label.** The directory record shows a licence label, each pick links the maker’s own LICENSE file, and a repository can add terms for parts such as a hosted plan or a paid edition.',
      '**Separate the agent from the model.** The licence covers the agent; the model does the thinking, runs through Ollama, llama.cpp, LM Studio or a hosted service, and carries its own licence and terms. PromptQuorum has not compared the models.',
      '**Choose an install route you can reverse.** The makers list scripts, Homebrew, npm, pipx, pip, bun and installers; a package manager lets you update and remove the tool with the same tool.',
      '**Read the approval and sandbox modes.** Agents edit files and run commands, and Devo, Nanocoder, OpenJet and thClaws describe approval, plan or sandbox settings, so read what each one controls and check the other makers’ documentation for theirs.',
      '**Check the last update date.** An open-source licence says nothing about whether a project is still maintained, and an app with no update for more than three months carries a warning on its directory tile.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Terminal Coding Agents in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is in the terminal coding agents category and whose record shows a free price and a standard open-source licence label, plus Codex CLI, OpenCode and jcode, whose price label says freemium although their repositories carry open-source licences. Dashboards and workspaces that only run other agents are left out, and some listed apps have a different main job. The licence column comes from the records, not from PromptQuorum tests, so check the maker’s LICENSE file for any app that is not a pick; the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record, and the table reads them from there. A licence named here covers the agent itself; the models you run with it carry their own licences.',
      'For each pick the licence was read in the LICENSE file of the maker’s own repository, linked in the pick, and the other facts follow the maker’s README, site or documentation. PromptQuorum did not run or benchmark these agents for this list, so it makes no claim about answer quality, speed or how well an agent works with a given model.',
      'An app is only listed with its own PromptQuorum review. The ten picks were chosen from reviewed, non-archived apps with a standard open-source licence and a dated update in the three months before this list was written; apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Letting an agent run commands without limits.** Coding agents edit files and run shell commands. Start in a project folder under version control, use an approval mode that asks first, and read what each tool’s auto-approve or “yolo” modes allow; this is general information, not a safety guarantee.',
      '**Assuming open source means free to use however you like.** A licence sets conditions, such as keeping the notices, and AGPL-3.0 adds duties for modified versions you offer to others over a network. Read the LICENSE file and ask a lawyer before you redistribute or host a modified version; this is general information, not legal advice.',
      '**Assuming the model is open source too.** The licence covers the agent. The model you connect has its own licence, and a hosted plan, such as the ChatGPT sign-in that Codex CLI’s README describes, has its own terms.',
      '**Running an install script without reading it.** Several makers offer a one-line script that downloads and runs code, so open the script or use the package-manager route the same maker lists, and install only from the maker’s own page.',
      '**Judging a project by its licence alone.** An open-source licence does not show that a project is maintained, so check the last update date in the table and read the repository’s recent activity before you depend on it.',
      '**Assuming “local” means no network traffic.** Check the Runs column and the provider setting: Codex CLI’s README describes signing in with a ChatGPT plan or an API key, and these agents can also use hosted providers, so choose the provider deliberately.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What are the best open-source terminal coding agents?', a: 'It depends on the licence terms you need. Codex CLI and Mercury CLI use Apache-2.0, Nanocoder, Oh My Pi, Devo and gptme use MIT, thClaws is dual-licensed under MIT and Apache-2.0, and OpenJet uses AGPL-3.0. PromptQuorum has not benchmarked them, so there is no single winner. fast-agent and fx also use Apache-2.0.' },
      { q: 'What does open source mean for a terminal coding agent?', a: 'It means the agent’s code is published under a licence that lets you read it and, under that licence’s conditions, run, change and share it. It does not cover the model you connect, a hosted plan you sign in to or whether the project is maintained; read each LICENSE file and ask a lawyer for legal questions.' },
      { q: 'What is the difference between MIT, Apache-2.0 and AGPL-3.0?', a: 'MIT and Apache-2.0 are permissive licences, and the Apache-2.0 text adds an explicit patent licence and more detailed conditions. The AGPL-3.0 text calls itself a copyleft licence designed for network server software, which adds duties for modified versions offered to others over a network. Read the full texts: [MIT](https://opensource.org/license/mit), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) and OpenJet’s [AGPL-3.0 LICENSE file](https://github.com/L-Forster/open-jet/blob/master/LICENSE).' },
      { q: 'Can I run an open-source terminal coding agent with a local model?', a: 'Yes, according to the makers’ pages and Ollama’s documentation each of the ten can be pointed at a local model: Codex CLI with its `--oss` flag, Mercury CLI with `/localsetup`, gptme with `-m local/<model>`, OpenJet by setting one up for you. How large a model your computer can hold depends on its memory and graphics card, and PromptQuorum has not measured speed.' },
      { q: 'Why is Crush not on this list?', a: 'Crush’s record lists FSL-1.1-MIT, which is not one of the standard open-source licence labels this table uses, so it is not in the table. It is a pick on the [Mac list](/power-local-llm/best-local-terminal-coding-agents-for-mac) and the [Windows list](/power-local-llm/best-local-terminal-coding-agents-for-windows).' },
      { q: 'Where are OpenCode and Aider?', a: 'Both have their own PromptQuorum reviews, OpenCode and [Aider](/power-local-llm/aider-review), and a row in the table with the licence label and last update date from the directory. The ten picks are a selection, not a ranking of every agent in the category.' },
      { q: 'Does open source mean the agent costs nothing?', a: 'Not always. The licence covers the code, Codex CLI’s README describes signing in with a ChatGPT plan, and the models behind a hosted provider have their own prices. The price labels in the table come from the directory records and describe the agent, not hosted models or plans.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'LICENSE files read in the makers’ repositories: [Codex CLI](https://github.com/openai/codex/blob/main/LICENSE), [Mercury CLI](https://github.com/Whq02/MercuryCLI/blob/main/LICENSE.md), [Nanocoder](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE.md), [Oh My Pi](https://github.com/can1357/oh-my-pi/blob/main/LICENSE), [Devo](https://github.com/7df-lab/devo/blob/main/LICENSE), [gptme](https://github.com/gptme/gptme/blob/master/LICENSE), [thClaws (MIT)](https://github.com/thClaws/thClaws/blob/main/LICENSE-MIT), [thClaws (Apache-2.0)](https://github.com/thClaws/thClaws/blob/main/LICENSE-APACHE) and [OpenJet](https://github.com/L-Forster/open-jet/blob/master/LICENSE).',
      'Other primary pages cited in the picks: [Codex CLI README](https://github.com/openai/codex#readme), [Ollama: Codex](https://docs.ollama.com/integrations/codex), [Mercury CLI README](https://github.com/Whq02/MercuryCLI#readme), [Nanocoder README](https://github.com/Nano-Collective/nanocoder#readme), [Oh My Pi README](https://github.com/can1357/oh-my-pi#readme), [Devo README](https://github.com/7df-lab/devo#readme), [gptme README](https://github.com/gptme/gptme#readme), [thClaws site](https://thclaws.ai) and [OpenJet README](https://github.com/L-Forster/open-jet#readme).',
      'Licence texts for general reading: [MIT](https://opensource.org/license/mit) and [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).',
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
      '[Best Local Terminal Coding Agents for Mac](/power-local-llm/best-local-terminal-coding-agents-for-mac) and [Best Local Terminal Coding Agents for Windows](/power-local-llm/best-local-terminal-coding-agents-for-windows): the sibling lists with install steps for one computer.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants) and [Best Local AI Agents](/power-local-llm/best-local-ai-agents): the neighbour lists for editor plugins and general-purpose agents.',
      '[Best Local Inference Engines](/power-local-llm/best-local-inference-engines): engines that run the local models these agents connect to.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Terminal coding agents', 'Open source', 'Local AI'],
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
  slug: 'best-local-terminal-coding-agents-open-source',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-terminal-coding-agents',
  roundup: { cats: ['terminal-coding-agents'], openSource: true, include: ['codex-cli', 'opencode', 'jcode'], exclude: ['codeg', 'mindfs', 'openchamber', 'eca', 'shellgpt', 'terax'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
