import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-workflow-builders-for-mac/de'
import { copy as fr } from './best-local-ai-workflow-builders-for-mac/fr'
import { copy as ja } from './best-local-ai-workflow-builders-for-mac/ja'
import { copy as zh } from './best-local-ai-workflow-builders-for-mac/zh'
import { copy as es } from './best-local-ai-workflow-builders-for-mac/es'
import { copy as pt } from './best-local-ai-workflow-builders-for-mac/pt'
import { copy as ar } from './best-local-ai-workflow-builders-for-mac/ar'
import { copy as ko } from './best-local-ai-workflow-builders-for-mac/ko'

// Sub-list of best-local-ai-workflow-builders (wave 3): "which workflow builder should I pick on a Mac?"
// Workflow builders only (flows you define). Agents, MCP servers and chat apps have their own lists.
// Picks chosen for the Mac: install route (Mac app, Homebrew, Docker Desktop), chip and macOS limits, how a model on the Mac is reached; each read on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Workflow Builders for Mac: 10 Picks for Automating Tasks on Your Mac',
  seoTitle: 'Best Local AI Workflow Builders for Mac: 10 Picks to Try',
  metaDescription: 'Ten workflow builders for a Mac with a local model: NodeTool, n8n, Dify, Langflow, Sim and more. Install route, chip, price and licence per app.',
  twitterDescription: 'Which workflow builder should you pick on a Mac? Ten apps by install route (Mac app, Homebrew or Docker Desktop), chip and macOS limits, with price and licence from the app records.',
  intro: 'Ten apps cover the main ways to build workflows with a local model on a Mac: {app:synapseorch}, {app:agency-orchestrator}, {app:nodetool}, {app:sim}, {app:n8n}, {app:dify}, {app:langflow}, {app:dagu}, {app:loors} and {app:self-hosted-ai-starter-kit}. This list is about how each one installs and runs on a Mac; for every device see the [workflow builders list](/power-local-llm/best-local-ai-workflow-builders). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged workflow and node builders.',
  audience: 'Mac users who want to automate tasks with visual or code-first workflows and a model that runs on their own Mac, and want to know the install route and limits of each builder',
  readTime: '8 min read',
  primaryTerm: 'local AI workflow builders for Mac',
  targetKeywords: ['ai workflow builder mac', 'local ai workflow automation mac', 'n8n mac ollama', 'workflow automation mac local llm', 'self hosted workflow automation mac', 'n8n alternative mac', 'langflow desktop mac', 'node based ai workflow mac'],
  leadAnswerBlock: '**Start with NodeTool, a free open-source desktop app that installs on Apple silicon and Intel Macs, or Sim, which has a macOS desktop app. Pick n8n or Dify if Docker Desktop is fine with you, Langflow Desktop for Python, Dagu for YAML.**',
  quickAnswer: {
    question: 'What is the best local AI workflow builder for Mac?',
    answer: 'It depends on how you want to install it. NodeTool is the free desktop app, n8n and Dify are the platforms you run in Docker Desktop, Langflow Desktop suits Python users, and Sim, Dagu and Loors cover agent workflows, YAML pipelines and graph workflows on local models.',
    bullets: [
      'A Mac app with no Docker: NodeTool (free, AGPL-3.0) or Langflow Desktop (free, MIT).',
      'Automations between business apps, run in Docker Desktop: n8n (freemium, fair-code licence). AI apps with document question answering: Dify (freemium).',
      'Agent workflows with a macOS desktop app: Sim (freemium, Apache-2.0). YAML workflows installed with Homebrew: Dagu (freemium, GPL-3.0 or later).',
      'Graph workflows on Apple silicon: Loors (free, source-available alpha). A ready-made n8n and Ollama stack: the AI Starter Kit (free, Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten workflow builders are picked by how they install on a Mac, which chip and macOS they need and how they reach a model, with price, platforms and licence read from each app’s directory record.',
    plain: 'A workflow builder chains steps, such as a trigger, a model call and an action, in an editor instead of in code. “Local” means you run the builder on your own Mac and can point its model step at a model that also runs there. Most are hybrid and can also call online services, so check the Runs column.',
    items: [
      'Mac apps with no Docker: {app:nodetool}, Langflow Desktop ({app:langflow}) and the alpha {app:loors}.',
      'Platforms you run in Docker Desktop: {app:n8n} for automations between apps and {app:dify} for AI apps with documents. {app:sim} adds a macOS desktop app.',
      'YAML workflows installed with Homebrew: {app:dagu}.',
      'A ready-made stack that keeps Ollama on the Mac: {app:self-hosted-ai-starter-kit}.',
      'A workflow builder runs the steps you define; an agent decides its own steps and has its own list.',
      'Workflows built from a description, with sign-off steps: {app:synapseorch}.',
      'A team of AI roles from a one-sentence task: {app:agency-orchestrator}.',
    ],
  },
  which: {
    title: 'Pick by Install Route and Chip First, Then by Job',
    text: '**Decide first whether you want a Mac app, a Homebrew install or Docker Desktop, then check your chip and macOS version.** This page covers the Mac only; the [workflow builders list for every device](/power-local-llm/best-local-ai-workflow-builders) ranks the same job by what the app does, and the [Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows) and [open-source](/power-local-llm/best-local-ai-workflow-builders-open-source) lists answer the other two questions.',
    items: [
      '**A Mac app with no Docker:** {app:nodetool}, Langflow Desktop ({app:langflow}) or {app:loors} on Apple silicon.',
      '**Docker Desktop is fine and you want automations between business apps:** {app:n8n}. **AI apps with documents and agents:** {app:dify}.',
      '**An agent workflow builder with a macOS desktop app:** {app:sim}.',
      '**A Terminal person who wants YAML workflows from Homebrew:** {app:dagu}.',
      '**A ready-made stack, with Ollama running on the Mac itself:** {app:self-hosted-ai-starter-kit}.',
      '**An Intel Mac:** {app:nodetool} and the {app:sim} desktop app list Intel builds, while {app:loors} lists Apple silicon only.',
      '**An agent that decides its own steps:** the [local AI agents list for Mac](/power-local-llm/best-local-ai-agents-for-mac). **Servers that give a model tools:** the [MCP servers list for Mac](/power-local-llm/best-local-mcp-servers-for-mac).',
      '**A workflow that waits for your approval and has a spending limit per run:** {app:synapseorch}.',
      '**Several AI roles working through one task on a visual canvas:** {app:agency-orchestrator}.',
    ],
  },
  picks: [
    {
      slug: 'nodetool',
      role: 'Free Desktop Studio for Apple Silicon and Intel Macs',
      bestFor: 'A Mac app with no Docker',
      why: '**NodeTool is a free, open-source desktop app for node-based AI workflows that installs on a Mac like any other app.** Its [README](https://github.com/nodetool-ai/nodetool) names macOS, Windows and Linux and an AGPL-3.0 licence, and the [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) lists builds for Apple silicon and Intel, a DMG you move into Applications and, on Apple silicon with macOS 14 or newer, the MLX engine next to llama.cpp and Ollama.',
      skip: 'Skip it if you have an Intel Mac or macOS 13 and want MLX: the guide says MLX and the HuggingFace pack are not available there and lists cloud providers, Ollama and llama.cpp instead. Skip it too if your main job is connecting many business apps, because its README describes an AI studio with node workflows, an agent and media editors.',
    },
    {
      slug: 'sim',
      role: 'Agent Workflows With a macOS Desktop App',
      bestFor: 'Agent workflows, Apple silicon and Intel',
      why: '**Sim is an open-source builder for agent workflows with a macOS desktop app that can be used with a self-hosted Sim.** Its [README](https://github.com/simstudioai/sim) lists the desktop app for macOS 12 or newer on Apple silicon and Intel, says self-hosting starts with npx sim-setup and needs Node.js 20 or newer and Docker, and calls the code Apache-2.0 except for the enterprise features.',
      skip: 'Skip it if you cannot spare memory for Docker Desktop: the [Docker guide](https://docs.sim.ai/self-hosting/docker) asks you to give it at least 8 GiB. The [self-hosting guide](https://docs.sim.ai/self-hosting) also says the Chat assistant needs a key from Sim Cloud, so not every part runs on your Mac.',
    },
    {
      slug: 'n8n',
      role: 'Automations Between Apps, Run in Docker Desktop',
      bestFor: 'Automations between business apps',
      why: '**n8n is a workflow automation platform that you run on your Mac in Docker and connect to a model.** Its [README](https://github.com/n8n-io/n8n) describes a Docker install that opens the editor on localhost and calls the licence fair-code under the Sustainable Use License, and the [Docker guide](https://docs.n8n.io/hosting/installation/docker/) says Docker Desktop is available for Mac, Windows and Linux.',
      skip: 'Skip it if you want a one-line npm install: the [npm guide](https://docs.n8n.io/hosting/installation/npm/) says versions from 3.0 are not published to npm, so current releases go through Docker. Skip it too if your policy needs an MIT or Apache 2.0 licence.',
    },
    {
      slug: 'dify',
      role: 'AI Apps and Document Q&A in Docker Desktop',
      bestFor: 'Chat apps, agents and documents',
      why: '**Dify is a platform for building AI apps with workflows, agents and document question answering (RAG), and on a Mac it runs through Docker Compose.** Its [Docker Compose guide](https://docs.dify.ai/en/self-host/quick-start/docker-compose) names Docker Desktop for Mac and asks you to give its virtual machine at least 2 virtual CPUs and 8 GiB of memory, and its [Ollama plugin](https://marketplace.dify.ai/plugin/langgenius/ollama) integrates Ollama chat and completion models.',
      skip: 'Skip it if you only want scheduled automations between business apps, or if you need a plain open-source licence: the [README](https://github.com/langgenius/dify) calls its licence Apache 2.0 with additional conditions.',
    },
    {
      slug: 'langflow',
      role: 'Python-Friendly Flows in Langflow Desktop',
      bestFor: 'Visual flows you extend in Python',
      why: '**Langflow is a free, MIT-licensed builder for AI flows, and Langflow Desktop installs on a Mac from a download.** The [installation guide](https://docs.langflow.org/get-started-installation) says Langflow Desktop requires macOS 13 or later, and the [Ollama documentation](https://docs.langflow.org/bundles-ollama) describes components that connect to a locally running Ollama server.',
      skip: 'Skip the desktop app if you need every feature of the server version: the guide says it has no Shareable Playground and no Voice Mode. The pip route needs Python 3.11 to 3.14 and uv, which suits Python users more than everyone else.',
    },
    {
      slug: 'dagu',
      role: 'YAML Workflows Installed With Homebrew',
      bestFor: 'Homebrew install, YAML workflows',
      why: '**Dagu is a workflow engine where you write workflows in YAML and watch them run in a web UI.** Its [README](https://github.com/dagucloud/dagu) says it runs on Linux, macOS and Windows, installs on a Mac with brew install dagu or a script, lists a beta desktop app and names GPL-3.0 or later as the licence, and its [Local Models page](https://docs.dagu.sh/step-types/llm/local-models) describes chat steps that default to an Ollama server on the same machine.',
      skip: 'Skip it if you want a builder with no YAML at all: the README describes workflows as YAML files, and although the [Web UI guide](https://docs.dagu.sh/overview/web-ui) says you can also edit steps on a canvas, the workflow is saved as a YAML file. The same Local Models page warns that localhost means the machine or container that runs the step.',
    },
    {
      slug: 'loors',
      role: 'Alpha Graph Workflows for Apple Silicon',
      bestFor: 'Local llama.cpp models on Apple silicon',
      why: '**Loors is a desktop app and command line that draws AI workflows as a graph and can run local models through llama.cpp.** [The maker’s site](https://loors.dev) lists macOS on Apple silicon only, an install script you run in Terminal that installs under your home folder without root, and one-click llama.cpp setup with Metal, and it names Ollama and LM Studio as providers.',
      skip: 'Skip it if you need a mature tool or an open-source licence: the site labels it alpha, says the macOS build is unsigned so macOS may show a warning and that macOS builds have not been tested on real hardware, and calls the licence source-available under FSL-1.1-MIT, which turns into MIT two years after each release. Skip it on an Intel Mac too.',
    },
    {
      slug: 'self-hosted-ai-starter-kit',
      role: 'Ready-Made Docker Stack With Ollama on the Mac',
      bestFor: 'A ready-made local n8n and Ollama start',
      why: '**The Self-hosted AI Starter Kit is a free Docker Compose template from n8n that bundles n8n, Ollama, Qdrant and PostgreSQL.** Its [README](https://github.com/n8n-io/self-hosted-ai-starter-kit) is Apache-2.0 licensed and says that on a Mac with an M1 or newer chip you cannot expose the GPU to Docker, so you should run Ollama on the Mac and set OLLAMA_HOST to host.docker.internal on port 11434.',
      skip: 'Skip it if you need a production setup: the README says the kit is not fully optimized for production environments, and the n8n inside it keeps the licence described above.',
    },
    {
      slug: 'synapseorch',
      role: 'Self-Hosted Workflows With Sign-Off Steps',
      bestFor: 'Approved agent workflows with cost limits',
      why: '**SynapseOrch is a self-hosted workflow and agent builder that, according to its [README](https://github.com/synapseorch-ai/synapse-ai), turns a plain description into steps, marks where you sign off and runs them on the path you approved.** You can also draw a workflow on a canvas, set a spending limit per run and use Ollama or your own model keys. The engine is AGPL-3.0 and free to self-host, and the maker also sells a hosted cloud with free and paid plans.',
      skip: 'Skip it if you want to build from a description with only a small local model: the README says that does not work well yet. Its Docker command publishes the web port on every network interface and mounts the Docker socket, so review both lines before you copy it.',
    },
    {
      slug: 'agency-orchestrator',
      role: 'Teams of AI Roles From a One-Sentence Task',
      bestFor: 'Ready-made role teams on a canvas',
      why: '**Agency Orchestrator is a free, Apache-2.0 tool that, according to its [README](https://github.com/jnMetaCode/agency-orchestrator), turns a one-sentence task into a workflow of AI roles that you can follow and edit on a visual canvas.** It offers desktop installers for macOS, Windows and Linux, an npm command and a Docker image, and works with Ollama or hosted providers. Key steps can wait for your sign-off.',
      skip: 'Skip it if you only have a small local model or need signed Windows builds: the maker reports that models around 8B can do worse than a single call, and the Windows releases are unsigned. The Docker image has no login, so keep it on a trusted network.',
    },
  ],
  table: {
    title: 'Comparison of the 10 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Install Route, Chip, Memory and Where the Model Runs',
    items: [
      '**Start with the install route.** NodeTool, Langflow Desktop and Loors install as Mac apps or from a Terminal script, Dagu installs with Homebrew, and n8n, Dify and the AI Starter Kit run in Docker, which on a Mac usually means Docker Desktop. According to their makers, Agency Orchestrator has a Mac DMG and SynapseOrch installs with a Terminal script.',
      '**Check your chip and macOS version.** The makers state their own limits: Loors lists Apple silicon only, NodeTool and the Sim desktop app list Intel builds, Langflow Desktop needs macOS 13 or later and NodeTool’s MLX engine needs macOS 14 or newer on Apple silicon.',
      '**Plan the memory for Docker Desktop.** Dify’s guide asks for at least 8 GiB for the Docker Desktop virtual machine and Sim’s guide asks for at least 8 GiB too, before the model you run next to it takes its share.',
      '**Decide where the model runs.** The AI Starter Kit’s README says Docker on a Mac cannot use the GPU and advises running Ollama on the Mac, which means pointing the container at host.docker.internal instead of localhost. The Runs column shows Local or Hybrid, and a Hybrid builder can also call hosted models and online services.',
      '**Read the licence.** The picks range from MIT and Apache-2.0 to GPL-3.0 or later, AGPL-3.0, fair-code and source-available terms, and the terms can limit commercial use or hosting for others, so read them before you build a product on one.',
      '**Look at the update date and the maturity.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; Loors calls itself alpha and the AI Starter Kit says it is not fully optimized for production environments.',
    ],
  },
  all: {
    title: 'All {N} Mac Workflow Builder Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged workflow and node builders and whose record lists Mac under platforms, plus {app:self-hosted-ai-starter-kit}, whose maker describes a Mac install route although its record lists other platforms. It also holds code-first engines such as {app:windmill} and {app:kestra}, {app:archon}, which runs coding agents through YAML workflows, and enterprise platforms such as {app:bisheng}, {app:fastgpt} and {app:ruoyi-ai}, so use the Platforms, Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app connects to carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the Mac install route, chip and macOS limits they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a workflow runs, how fast it is or how reliable it is.',
      'An app is only listed with its own PromptQuorum review, and archived projects are left out. A pick had to name a Mac install route on a maker page and a way to use a model you host, which is why apps without either are in the table but not among the ten. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a workflow builder like an agent.** A workflow runs the steps you draw or write, while an agent decides its own steps; for the second job read the [local AI agents list for Mac](/power-local-llm/best-local-ai-agents-for-mac).',
      '**Pointing a container at localhost.** Inside Docker, localhost is the container itself, not your Mac; the [AI Starter Kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit) uses host.docker.internal for an Ollama that runs on the Mac, and [Dagu’s Local Models page](https://docs.dagu.sh/step-types/llm/local-models) warns that localhost means the machine or container that runs the step.',
      '**Assuming “local” covers the whole flow.** Only the model step may run on your Mac, and any step that calls an online service, such as mail or a chat tool, sends data there; Sim’s [self-hosting guide](https://docs.sim.ai/self-hosting), for example, says its Chat assistant needs a key from Sim Cloud.',
      '**Installing an Apple silicon app on an Intel Mac.** [Loors’ site](https://loors.dev) lists Apple silicon only and NodeTool’s [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) says MLX is not available on Intel Macs, so check your chip under About This Mac first.',
      '**Ignoring the licence.** Dify’s [README](https://github.com/langgenius/dify) describes additional conditions on top of Apache 2.0, n8n’s [README](https://github.com/n8n-io/n8n) describes a fair-code licence and Loors is source-available; read the terms of whichever you pick before you build a paid product on it.',
      '**Leaving credentials, webhooks and updates to chance.** Workflow tools store logins and API keys for other services, can call outside services and may run code or shell commands, so keep keys in the app’s credential store, check who can reach the editor and any webhook URL if the Mac is reachable from outside, and keep a self-hosted install updated, because old versions can have known security issues. Use alpha software and proof-of-concept stacks such as Loors and the AI Starter Kit for learning, not for work you depend on. This is general information, not a security guarantee or legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI workflow builder for Mac?', a: 'It depends on the install route you want. NodeTool is the free desktop app for Apple silicon and Intel Macs, n8n and Dify are the platforms you run in Docker Desktop, Langflow Desktop suits Python users, Sim has a macOS desktop app for agent workflows, and Dagu installs with Homebrew. The picks above give the reason for each.' },
      { q: 'Do I need Docker to run a workflow builder on a Mac?', a: 'Not for all of them. According to the makers, NodeTool, Langflow Desktop and Loors install as Mac apps or from a Terminal script and Dagu installs with Homebrew, while n8n, Dify and the AI Starter Kit run in Docker and Sim’s self-hosting needs Node.js and Docker. Docker Desktop is the usual way to run Docker on a Mac. According to their makers, Agency Orchestrator has a Mac DMG and SynapseOrch installs with a Terminal script.' },
      { q: 'Can a workflow in Docker use the Ollama that runs on my Mac?', a: 'Yes, if you point it at the Mac and not at the container. The AI Starter Kit README says Docker on a Mac with an M1 or newer chip cannot use the GPU, so you should run Ollama on the Mac and set OLLAMA_HOST to host.docker.internal on port 11434; check your builder’s documentation for the equivalent setting. PromptQuorum has not tested these connections.' },
      { q: 'Which of these workflow builders work on an Intel Mac?', a: 'NodeTool’s installation guide lists builds for Apple silicon and Intel, and Sim’s README lists its macOS desktop app for both. Loors’ site lists Apple silicon only. For the Docker-based picks the pages read for this list do not name a chip, so check Docker’s own requirements for your Mac. Agency Orchestrator’s release lists DMG builds for Apple silicon and Intel.' },
      { q: 'Which of these builders are free and open source?', a: 'As the makers state them, the licences are AGPL-3.0 (NodeTool), MIT (Langflow), GPL-3.0 or later (Dagu), Apache-2.0 except enterprise features (Sim), Apache-2.0 (AI Starter Kit), fair-code under the Sustainable Use License (n8n), Apache 2.0 with additional conditions (Dify) and source-available FSL-1.1-MIT (Loors). NodeTool, Langflow, Loors and the AI Starter Kit are listed as free, four others as freemium; the [open-source list](/power-local-llm/best-local-ai-workflow-builders-open-source) covers licences in detail. Of the two further picks, SynapseOrch (AGPL-3.0) is listed as freemium and Agency Orchestrator (Apache-2.0) as free.' },
      { q: 'How much memory should I give Docker Desktop on a Mac?', a: 'Follow the maker: Dify’s guide asks for at least 2 virtual CPUs and 8 GiB of memory for the Docker Desktop virtual machine, and Sim’s Docker guide asks for at least 8 GiB. A model served by Ollama on the same Mac needs memory of its own, and how much depends on the model.' },
      { q: 'Are these workflow builders in the Mac App Store?', a: 'The maker pages read for this list describe a DMG, a Terminal install script, Homebrew or Docker and do not mention the Mac App Store. Store listings change, so open the maker’s page linked in each pick for the current way to install.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [NodeTool README](https://github.com/nodetool-ai/nodetool) and [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md), [Sim README](https://github.com/simstudioai/sim), [Sim self-hosting guide](https://docs.sim.ai/self-hosting) and [Docker guide](https://docs.sim.ai/self-hosting/docker), [n8n README](https://github.com/n8n-io/n8n), [n8n Docker guide](https://docs.n8n.io/hosting/installation/docker/) and [npm guide](https://docs.n8n.io/hosting/installation/npm/), [Dify README](https://github.com/langgenius/dify), [Dify Docker Compose guide](https://docs.dify.ai/en/self-host/quick-start/docker-compose) and [Ollama plugin](https://marketplace.dify.ai/plugin/langgenius/ollama), [Langflow installation guide](https://docs.langflow.org/get-started-installation) and [Ollama documentation](https://docs.langflow.org/bundles-ollama), [Dagu README](https://github.com/dagucloud/dagu), [Local Models page](https://docs.dagu.sh/step-types/llm/local-models) and [Web UI guide](https://docs.dagu.sh/overview/web-ui), [Loors website](https://loors.dev) and [Self-hosted AI Starter Kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks, autonomous agents and workflow builders side by side.',
      '[Best Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders): the parent list with picks for every device.',
      '[Best Local AI Workflow Builders for Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows) and [Best Open-Source Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders-open-source): the sibling lists for Windows and for licence.',
      '[Best Local AI Agents for Mac](/power-local-llm/best-local-ai-agents-for-mac) and [Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the neighbour list and guide for agents that decide their own steps.',
      '[Best Local MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac): servers that give a local model access to files, mail, code and a browser on a Mac.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac): the Mac list for running models themselves, which these builders connect to.',
      '[Replace Zapier With Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents): a how-to that rebuilds five common Zapier workflows with n8n and a local model.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Workflow automation', 'Visual workflow builders', 'macOS'],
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
  slug: 'best-local-ai-workflow-builders-for-mac',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-workflow-builders',
  // 2026-12-26: langflow and dify left the include list because their records now list Mac (Langflow Desktop, Docker Desktop for Mac).
  // Table exclude added 2026-12-26: inkeep-agents (its GitHub repository returns 404, so the maker's own source cannot be confirmed).
  roundup: {
    cats: ['workflow-node-builders'],
    plat: 'mac',
    include: ['self-hosted-ai-starter-kit'],
    exclude: ['baserow', 'nocodb', 'comfyui', 'langbot', 'lonelynathan', 'inkeep-agents'],
  },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
