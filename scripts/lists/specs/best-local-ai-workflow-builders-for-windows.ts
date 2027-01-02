import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-workflow-builders-for-windows/de'
import { copy as fr } from './best-local-ai-workflow-builders-for-windows/fr'
import { copy as ja } from './best-local-ai-workflow-builders-for-windows/ja'
import { copy as zh } from './best-local-ai-workflow-builders-for-windows/zh'
import { copy as es } from './best-local-ai-workflow-builders-for-windows/es'
import { copy as pt } from './best-local-ai-workflow-builders-for-windows/pt'
import { copy as ar } from './best-local-ai-workflow-builders-for-windows/ar'
import { copy as ko } from './best-local-ai-workflow-builders-for-windows/ko'

// Sub-list of best-local-ai-workflow-builders (wave 3): "which workflow builder should I pick on Windows?"
// Workflow builders only (flows you define). Agents, MCP servers and chat apps have their own lists.
// Picks chosen for Windows: installer or package route, WSL 2 and Docker Desktop, Java for Kestra, how a model on the PC is reached; each read on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local AI Workflow Builders for Windows: 10 Picks for Automating Tasks on Your PC',
  seoTitle: 'Best Local AI Workflow Builders for Windows: 10 Picks',
  metaDescription: 'Ten workflow builders for Windows with a local model: NodeTool, Dagu, Langflow, Kestra, n8n and more. Installer, WSL 2 or Docker route, price, licence.',
  twitterDescription: 'Which workflow builder should you pick on Windows? Ten apps by install route (installer, Scoop, Java JAR, or Docker Desktop with WSL 2), with price and licence from the app records.',
  intro: 'Ten apps cover the main ways to build workflows with a local model on a Windows PC: {app:synapseorch}, {app:agency-orchestrator}, {app:nodetool}, {app:dagu}, {app:langflow}, {app:loors}, {app:kestra}, {app:n8n}, {app:dify} and {app:activepieces}. This list is about how each one installs and runs on Windows; for every device see the [workflow builders list](/power-local-llm/best-local-ai-workflow-builders). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged workflow and node builders.',
  audience: 'Windows users who want to automate tasks with visual or code-first workflows and a model that runs on their own PC, and want to know the install route and limits of each builder',
  readTime: '8 min read',
  primaryTerm: 'local AI workflow builders for Windows',
  targetKeywords: ['ai workflow builder windows', 'local ai workflow automation windows', 'n8n windows install', 'n8n docker desktop windows', 'workflow automation windows local llm', 'self hosted workflow automation windows', 'n8n alternative windows', 'langflow desktop windows'],
  leadAnswerBlock: '**Start with NodeTool, a free open-source app with a Windows installer, or Langflow Desktop, which ships as an MSI. Choose Dagu for YAML with an installer or Scoop, Kestra for a Java JAR, and n8n, Dify or Activepieces if Docker Desktop with WSL 2 suits you.**',
  quickAnswer: {
    question: 'What is the best local AI workflow builder for Windows?',
    answer: 'It depends on how you want to install it. NodeTool and Langflow Desktop are apps you install on Windows, Dagu installs with an installer, PowerShell or Scoop, Kestra runs as a Java JAR or in Docker, and n8n, Dify and Activepieces run in Docker Desktop or WSL 2.',
    bullets: [
      'A Windows app with no Docker: NodeTool (free, AGPL-3.0) or Langflow Desktop (free, MIT).',
      'A single program with an installer or Scoop: Dagu (freemium, GPL-3.0 or later). Alpha graph workflows with a Windows installer: Loors (free, source-available).',
      'Pipelines in YAML, with a JAR route and no Docker: Kestra (freemium, Apache 2.0).',
      'Docker Desktop with WSL 2: n8n (freemium, fair-code licence), Dify (freemium) and Activepieces (freemium, MIT community edition).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten workflow builders are picked by how they install on Windows, whether they need Docker, WSL 2 or Java, and how they reach a model, with price, platforms and licence read from each app’s directory record.',
    plain: 'A workflow builder chains steps, such as a trigger, a model call and an action, in an editor instead of in code. “Local” means you run the builder on your own PC and can point its model step at a model that also runs there. Most are hybrid and can also call online services, so check the Runs column.',
    items: [
      'Windows apps with no Docker: {app:nodetool}, Langflow Desktop ({app:langflow}) and the alpha {app:loors}.',
      'A program you install from a package: {app:dagu} with an installer, PowerShell or Scoop, and {app:kestra} as a Java JAR.',
      'Platforms you run in Docker Desktop or WSL 2: {app:n8n} for automations between apps, {app:dify} for AI apps with documents and {app:activepieces} for open-source automations.',
      'A workflow builder runs the steps you define; an agent decides its own steps and has its own list.',
      'Workflows built from a description, with sign-off steps: {app:synapseorch}.',
      'A team of AI roles from a one-sentence task: {app:agency-orchestrator}.',
    ],
  },
  which: {
    title: 'Pick by Install Route First, Then by Job',
    text: '**Decide first whether you want a Windows installer, a package such as Scoop or a JAR, or Docker with WSL 2, then check what each one needs from your PC.** This page covers Windows only; the [workflow builders list for every device](/power-local-llm/best-local-ai-workflow-builders) ranks the same job by what the app does, and the [Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac) and [open-source](/power-local-llm/best-local-ai-workflow-builders-open-source) lists answer the other two questions.',
    items: [
      '**A Windows app with no Docker:** {app:nodetool}, Langflow Desktop ({app:langflow}) or {app:loors}.',
      '**You like the command line and want YAML workflows:** {app:dagu} with an installer, PowerShell or Scoop, or {app:kestra} as a JAR.',
      '**Docker Desktop with WSL 2 is fine and you want automations between business apps:** {app:n8n}. **AI apps with documents and agents:** {app:dify}. **Open-source automations:** {app:activepieces}.',
      '**You have an NVIDIA graphics card and want image or video generation in the app:** {app:nodetool}, whose guide says that work needs a graphics card; the other picks run the model in a separate server such as Ollama.',
      '**An agent that decides its own steps:** the [local AI agents list for Windows](/power-local-llm/best-local-ai-agents-for-windows). **Servers that give a model tools:** the [MCP servers list for Windows](/power-local-llm/best-local-mcp-servers-for-windows).',
      '**A workflow that waits for your approval and has a spending limit per run:** {app:synapseorch}.',
      '**Several AI roles working through one task on a visual canvas:** {app:agency-orchestrator}.',
    ],
  },
  picks: [
    {
      slug: 'nodetool',
      role: 'Free desktop studio with a Windows installer',
      bestFor: 'A Windows app with no Docker',
      why: '**NodeTool is a free, open-source desktop app for node-based AI workflows that installs on Windows with a setup file.** Its [README](https://github.com/nodetool-ai/nodetool) names macOS, Windows and Linux and an AGPL-3.0 licence, and the [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) lists a Windows x64 setup .exe and a local server on port 7777.',
      skip: 'Skip it if you expect every local engine to work on any PC: the [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) says image and video generation on your own machine need a graphics card, and the [advanced installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/advanced-install.md) lists CUDA builds for NVIDIA cards and CPU for AMD cards on Windows. Skip it too if your main job is connecting many business apps, because its README describes an AI studio with node workflows, an agent and media editors.',
    },
    {
      slug: 'dagu',
      role: 'One program with an installer, PowerShell or Scoop route',
      bestFor: 'YAML workflows from an installer or Scoop',
      why: '**Dagu is a workflow engine where you write workflows in YAML and watch them run in a web UI.** Its [README](https://github.com/dagucloud/dagu) says it runs on Linux, macOS and Windows, lists a Windows installer, a PowerShell script and Scoop, mentions a beta desktop app and names GPL-3.0 or later as the licence. Its [Local Models page](https://docs.dagu.sh/step-types/llm/local-models) describes chat steps that default to an Ollama server on the same machine.',
      skip: 'Skip it if you want a builder with no YAML at all: the README describes workflows as YAML files, and although the [Web UI guide](https://docs.dagu.sh/overview/web-ui) says you can also edit steps on a canvas, the workflow is saved as a YAML file. The same Local Models page warns that localhost means the machine or container that runs the step.',
    },
    {
      slug: 'langflow',
      role: 'Langflow Desktop as an MSI, with a Python route',
      bestFor: 'Visual flows you extend in Python',
      why: '**Langflow is a free, MIT-licensed builder for AI flows, and Langflow Desktop installs on Windows from an MSI.** The [installation guide](https://docs.langflow.org/get-started-installation) lists the Windows desktop installer and says the Microsoft C++ Build Tools may be needed, and the [Ollama documentation](https://docs.langflow.org/bundles-ollama) describes components that connect to a locally running Ollama server.',
      skip: 'Skip the desktop app if you need every feature of the server version: the guide says it has no Shareable Playground and no Voice Mode. The pip route needs Python 3.11 to 3.14 and uv, which suits Python users more than everyone else.',
    },
    {
      slug: 'loors',
      role: 'Alpha graph workflows with a Windows installer',
      bestFor: 'Local llama.cpp models on Windows 10 or 11',
      why: '**Loors is a desktop app and command line that draws AI workflows as a graph and can run local models through llama.cpp.** [The maker’s site](https://loors.dev) lists Windows 10 and 11 on x64, an installer you download from GitHub Releases, llama.cpp setup with CUDA, Vulkan or CPU, and Ollama and LM Studio as providers.',
      skip: 'Skip it if you need a mature tool or an open-source licence: the site labels it alpha, says the Windows build is unsigned so Windows may show a warning, and calls the licence source-available under FSL-1.1-MIT, which turns into MIT two years after each release.',
    },
    {
      slug: 'kestra',
      role: 'YAML orchestrator with a Windows install guide',
      bestFor: 'Scheduled YAML pipelines with AI steps',
      why: '**Kestra is a workflow orchestrator where flows are YAML and a web UI shows the runs, with AI steps that can call a local model.** Its [Windows guide](https://kestra.io/docs/installation/windows) gives two routes: a standalone JAR that you rename to kestra.bat and run from CMD, and Docker Desktop with WSL 2 for local evaluation. The [README](https://github.com/kestra-io/kestra) names Apache 2.0 and lists Ollama among the AI providers.',
      skip: 'Skip it if you want no Java or Docker at all. The Windows guide says the standalone JAR needs a Java runtime and ships without plugins, that server local is for local testing only, and that WSL 2 is not recommended for production Windows Server workloads.',
    },
    {
      slug: 'n8n',
      role: 'Automations between apps, run in Docker Desktop',
      bestFor: 'Automations between business apps',
      why: '**n8n is a workflow automation platform that you run on your PC in Docker and connect to a model.** Its [README](https://github.com/n8n-io/n8n) describes a Docker install that opens the editor on localhost and calls the licence fair-code under the Sustainable Use License, and the [Docker guide](https://docs.n8n.io/hosting/installation/docker/) says Docker Desktop is available for Mac, Windows and Linux.',
      skip: 'Skip it if you want a one-line npm install: the [npm guide](https://docs.n8n.io/hosting/installation/npm/) says versions from 3.0 are not published to npm, so current releases go through Docker. Skip it too if your policy needs an MIT or Apache 2.0 licence.',
    },
    {
      slug: 'dify',
      role: 'AI apps and document Q&A in Docker Desktop with WSL 2',
      bestFor: 'Chat apps, agents and documents',
      why: '**Dify is a platform for building AI apps with workflows, agents and document question answering (RAG), and on Windows it runs through Docker Compose.** Its [Docker Compose guide](https://docs.dify.ai/en/self-host/quick-start/docker-compose) names Docker Desktop for Windows with WSL 2, asks you to keep the source code and container data in the Linux file system and lists at least 2 CPU cores and 4 GiB of RAM, and its [Ollama plugin](https://marketplace.dify.ai/plugin/langgenius/ollama) integrates Ollama chat and completion models.',
      skip: 'Skip it if you only want scheduled automations between business apps, or if you need a plain open-source licence: the [README](https://github.com/langgenius/dify) calls its licence Apache 2.0 with additional conditions.',
    },
    {
      slug: 'activepieces',
      role: 'Open-source automations in WSL 2 with Docker Compose',
      bestFor: 'Open-source automations with a model you host',
      why: '**Activepieces is a workflow automation tool whose community edition is open source under the MIT licence.** Its [Docker Compose guide](https://www.activepieces.com/docs/install/options/docker-compose) says that on Windows you use WSL 2 and run the install command inside it, with Docker Compose v2 and at least 2 vCPUs and 4 GB of RAM, and its [AI providers guide](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) says the OpenAI Compatible provider works with self-hosted models such as Ollama and LM Studio.',
      skip: 'Skip it if you want a native Windows installer, because the documented route is Docker inside WSL 2. Its [README](https://github.com/activepieces/activepieces) also says the enterprise features sit under a separate commercial licence.',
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
    title: 'Choose by Install Route, WSL 2, Memory and Where the Model Runs',
    items: [
      '**Start with the install route.** NodeTool, Langflow Desktop and Loors install as Windows apps, Dagu installs with an installer, PowerShell or Scoop, Kestra runs as a JAR or in Docker, and n8n, Dify and Activepieces run in Docker, which on Windows usually means Docker Desktop or WSL 2. According to their makers, Agency Orchestrator has a Windows setup EXE, which is unsigned, and SynapseOrch installs with a PowerShell command.',
      '**Check what the install needs from your PC.** The makers state their own limits: Loors lists Windows 10 and 11 on x64, Langflow Desktop may need the Microsoft C++ Build Tools, Kestra’s JAR needs a Java runtime, and Activepieces asks for Docker Compose v2 inside WSL 2.',
      '**Plan the memory for Docker.** Dify’s guide lists at least 4 GiB of RAM, Activepieces asks for at least 4 GB of RAM and Kestra’s own pages ask for at least 2 vCPUs and 4 GiB, before the model you run next to it takes its share.',
      '**Decide where the model runs.** The Ollama pages of n8n and Langflow give localhost addresses, and inside a Docker container localhost is the container, so a model that runs on Windows outside Docker needs an address the container can reach. The Runs column shows Local or Hybrid, and a Hybrid builder can also call hosted models and online services.',
      '**Read the licence.** The picks range from MIT and Apache 2.0 to GPL-3.0 or later, AGPL-3.0, fair-code and source-available terms, and the terms can limit commercial use or hosting for others, so read them before you build a product on one.',
      '**Look at the update date and the maturity.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; Loors calls itself alpha, and Kestra’s guide calls server local a test mode.',
    ],
  },
  all: {
    title: 'All {N} Windows Workflow Builder Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged workflow and node builders and whose record lists Windows under platforms, plus {app:activepieces}, whose maker describes a Windows install route although its record lists other platforms. It also holds code-first engines such as {app:windmill}, {app:archon}, which runs coding agents through YAML workflows, and enterprise platforms such as {app:bisheng}, {app:fastgpt} and {app:ruoyi-ai}, so use the Platforms, Runs and Best-for columns to narrow it down. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app connects to carry their own licences.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the Windows install route and the requirements they state. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a workflow runs, how fast it is or how reliable it is.',
      'An app is only listed with its own PromptQuorum review, and archived projects are left out. A pick had to name a Windows install route on a maker page and a way to use a model you host, which is why apps without either are in the table but not among the ten. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a workflow builder like an agent.** A workflow runs the steps you draw or write, while an agent decides its own steps; for the second job read the [local AI agents list for Windows](/power-local-llm/best-local-ai-agents-for-windows).',
      '**Pointing a container at localhost.** Inside Docker, localhost is the container itself, not your PC; [n8n’s Ollama credentials page](https://docs.n8n.io/integrations/builtin/credentials/ollama/) gives http://localhost:11434 as the default address, and [Dagu’s Local Models page](https://docs.dagu.sh/step-types/llm/local-models) warns that localhost means the machine or container that runs the step.',
      '**Running a production workload in a test setup.** [Kestra’s Windows guide](https://kestra.io/docs/installation/windows) says server local is for local testing only and that WSL 2 is not recommended for production Windows Server workloads, and Loors calls itself alpha on [its site](https://loors.dev).',
      '**Assuming “local” covers the whole flow.** Only the model step may run on your PC, and any step that calls an online service, such as mail or a chat tool, sends data there; check each step before you rely on a flow staying on the machine.',
      '**Ignoring the licence.** Dify’s [README](https://github.com/langgenius/dify) describes additional conditions on top of Apache 2.0, n8n’s [README](https://github.com/n8n-io/n8n) describes a fair-code licence, Activepieces’ [README](https://github.com/activepieces/activepieces) splits community and enterprise features, and Loors is source-available; read the terms of whichever you pick before you build a paid product on it.',
      '**Leaving credentials, webhooks and updates to chance.** Workflow tools store logins and API keys for other services, can call outside services and may run code or shell commands, so keep keys in the app’s credential store, check who can reach the editor and any webhook URL if the PC is reachable from outside, and keep a self-hosted install updated, because old versions can have known security issues. Use alpha software such as Loors for learning, not for work you depend on. This is general information, not a security guarantee or legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI workflow builder for Windows?', a: 'It depends on the install route you want. NodeTool and Langflow Desktop are apps you install on Windows, Dagu installs with an installer, PowerShell or Scoop, Kestra runs as a Java JAR or in Docker, and n8n, Dify and Activepieces run in Docker Desktop or WSL 2. The picks above give the reason for each.' },
      { q: 'Do I need Docker or WSL 2 to run a workflow builder on Windows?', a: 'Not for all of them. According to the makers, NodeTool, Langflow Desktop and Loors install as Windows apps, Dagu has an installer, PowerShell and Scoop routes and Kestra offers a standalone JAR, while Dify names Docker Desktop with WSL 2, Activepieces names WSL 2 and n8n runs in Docker. According to their makers, Agency Orchestrator has a Windows setup EXE, which is unsigned, and SynapseOrch installs with a PowerShell command.' },
      { q: 'Can a workflow in Docker use the Ollama that runs on my PC?', a: 'Only if the container can reach the PC. Inside a container, localhost is the container itself, so an address such as the n8n default http://localhost:11434 does not point at Ollama on Windows; use an address the container can reach and check your builder’s documentation for the setting. PromptQuorum has not tested these connections.' },
      { q: 'Which of these workflow builders run without an NVIDIA GPU?', a: 'The workflow builders themselves do not name a GPU requirement on the pages read for this list, except that NodeTool’s guide says image and video generation on your own machine need a graphics card, and its GPU table lists CUDA builds for NVIDIA cards and CPU for AMD cards on Windows. How fast a model runs depends on the model server you connect, such as Ollama, and PromptQuorum has not measured it.' },
      { q: 'Which of these builders are free and open source?', a: 'As the makers state them, the licences are AGPL-3.0 (NodeTool), MIT (Langflow), GPL-3.0 or later (Dagu), Apache 2.0 (Kestra), MIT for the community edition (Activepieces), fair-code under the Sustainable Use License (n8n), Apache 2.0 with additional conditions (Dify) and source-available FSL-1.1-MIT (Loors). NodeTool, Langflow and Loors are listed as free, five others as freemium; the [open-source list](/power-local-llm/best-local-ai-workflow-builders-open-source) covers licences in detail. Of the two further picks, SynapseOrch (AGPL-3.0) is listed as freemium and Agency Orchestrator (Apache-2.0) as free.' },
      { q: 'How much memory should I give Docker on Windows?', a: 'Follow the maker: Dify’s guide lists at least 2 CPU cores and 4 GiB of RAM, and Activepieces asks for at least 2 vCPUs and 4 GB of RAM. A model served by Ollama on the same PC needs memory of its own, and how much depends on the model.' },
      { q: 'Is there a Windows installer for n8n?', a: 'The pages read for this list describe n8n on Windows through Docker Desktop, and the npm guide says versions from 3.0 are not published to npm. Check the maker’s installation pages for the current route, because they can change.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [NodeTool README](https://github.com/nodetool-ai/nodetool) and [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md), [advanced installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/advanced-install.md), [Dagu README](https://github.com/dagucloud/dagu), [Local Models page](https://docs.dagu.sh/step-types/llm/local-models) and [Web UI guide](https://docs.dagu.sh/overview/web-ui), [Langflow installation guide](https://docs.langflow.org/get-started-installation) and [Ollama documentation](https://docs.langflow.org/bundles-ollama), [Loors website](https://loors.dev), [Kestra README](https://github.com/kestra-io/kestra) and [Windows guide](https://kestra.io/docs/installation/windows), [n8n README](https://github.com/n8n-io/n8n), [n8n Docker guide](https://docs.n8n.io/hosting/installation/docker/), [npm guide](https://docs.n8n.io/hosting/installation/npm/) and [Ollama credentials page](https://docs.n8n.io/integrations/builtin/credentials/ollama/), [Dify README](https://github.com/langgenius/dify), [Dify Docker Compose guide](https://docs.dify.ai/en/self-host/quick-start/docker-compose) and [Ollama plugin](https://marketplace.dify.ai/plugin/langgenius/ollama), [Activepieces README](https://github.com/activepieces/activepieces), [Docker Compose guide](https://www.activepieces.com/docs/install/options/docker-compose) and [AI providers guide](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks, autonomous agents and workflow builders side by side.',
      '[Best Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders): the parent list with picks for every device.',
      '[Best Local AI Workflow Builders for Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac) and [Best Open-Source Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders-open-source): the sibling lists for Mac and for licence.',
      '[Best Local AI Agents for Windows](/power-local-llm/best-local-ai-agents-for-windows) and [Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the neighbour list and guide for agents that decide their own steps.',
      '[Best Local MCP Servers for Windows](/power-local-llm/best-local-mcp-servers-for-windows): servers that give a local model access to files, mail, code and a browser on a PC.',
      '[Best Local LLM Inference Engines for Windows](/power-local-llm/best-local-inference-engines-for-windows): the Windows list for running models themselves, which these builders connect to.',
      '[Replace Zapier With Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents): a how-to that rebuilds five common Zapier workflows with n8n and a local model.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Workflow automation', 'Visual workflow builders', 'Windows'],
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
  slug: 'best-local-ai-workflow-builders-for-windows',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-workflow-builders',
  // 2026-12-26: langflow and dify left the include list because their records now list Windows (Langflow Desktop MSI, Docker Desktop with WSL 2).
  // Table exclude added 2026-12-26: inkeep-agents (its GitHub repository returns 404, so the maker's own source cannot be confirmed).
  roundup: {
    cats: ['workflow-node-builders'],
    plat: 'win',
    include: ['activepieces'],
    exclude: ['baserow', 'nocodb', 'comfyui', 'langbot', 'lonelynathan', 'inkeep-agents'],
  },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
