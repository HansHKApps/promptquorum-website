import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-workflow-builders-open-source/de'
import { copy as fr } from './best-local-ai-workflow-builders-open-source/fr'
import { copy as ja } from './best-local-ai-workflow-builders-open-source/ja'
import { copy as zh } from './best-local-ai-workflow-builders-open-source/zh'
import { copy as es } from './best-local-ai-workflow-builders-open-source/es'
import { copy as pt } from './best-local-ai-workflow-builders-open-source/pt'
import { copy as ar } from './best-local-ai-workflow-builders-open-source/ar'
import { copy as ko } from './best-local-ai-workflow-builders-open-source/ko'

// Sub-list of best-local-ai-workflow-builders (wave 3): "which workflow builders are open source, and under which licence?"
// Workflow builders only (flows you define). Agents, MCP servers and chat apps have their own lists.
// Picks chosen by licence: each licence and each enterprise part read on the maker's own README or documentation on 2026-12-26.
// Not picks on purpose: n8n (fair-code), Dify (Apache 2.0 with additional conditions), Loors (source-available). They appear in the text, not in the table.
export const en: ListCopy = {
  title: 'Best Open-Source Local AI Workflow Builders: 10 Picks and Their Licences',
  seoTitle: 'Best Open-Source Local AI Workflow Builders: 10 Picks',
  metaDescription: 'Ten open-source workflow builders for a local model: Langflow, Kestra, Activepieces, NodeTool, Sim and more. Licence, enterprise parts, install route.',
  twitterDescription: 'Which workflow builders are open source? Ten picks with the licence each maker states (MIT, Apache 2.0, AGPL, GPL), the parts that sit under other terms, and why n8n is not on the list.',
  intro: 'Ten apps combine an open-source licence with a way to use a model you run yourself: {app:synapseorch}, {app:agency-orchestrator}, {app:langflow}, {app:kestra}, {app:activepieces}, {app:nodetool}, {app:sim}, {app:dagu}, {app:windmill} and {app:self-hosted-ai-starter-kit}. This list is about licences: each pick names the licence its maker states and any part that sits under different terms; for every device see the [workflow builders list](/power-local-llm/best-local-ai-workflow-builders). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} workflow builder apps with an open-source licence in the directory.',
  audience: 'Readers who want a workflow builder whose licence they can read and, for the most part, reuse or change, and who want to know which well-known tools do not qualify',
  readTime: '8 min read',
  primaryTerm: 'open-source local AI workflow builders',
  targetKeywords: ['open source ai workflow builder', 'open source workflow automation local llm', 'is n8n open source', 'n8n open source alternative', 'self hosted workflow automation open source', 'mit licensed workflow automation', 'apache 2.0 workflow automation', 'open source n8n alternatives mit apache'],
  leadAnswerBlock: '**Start with Langflow (MIT), Kestra (Apache 2.0) or Activepieces (MIT community edition) for permissive licences, and NodeTool (AGPL-3.0), Dagu (GPL-3.0 or later) or Windmill (AGPLv3, but reselling needs a commercial licence) for copyleft ones. n8n and Dify are not on this list because their makers describe different terms.**',
  quickAnswer: {
    question: 'What is the best open-source local AI workflow builder?',
    answer: 'It depends on the licence you need. Langflow, Kestra, Activepieces (community edition), Sim and the Self-hosted AI Starter Kit use MIT or Apache 2.0, and NodeTool, Dagu and Windmill are copyleft under AGPL or GPL. SynapseOrch is AGPL-3.0 and Agency Orchestrator is Apache-2.0.',
    bullets: [
      'MIT: Langflow (free) and the Activepieces community edition (freemium, enterprise features under a separate licence).',
      'Apache 2.0: Kestra (freemium, an Enterprise Edition exists), Sim (freemium, enterprise folder under its own licence) and the Self-hosted AI Starter Kit (free, but it starts n8n). Agency Orchestrator (free) is Apache-2.0.',
      'Copyleft: NodeTool (free, AGPL-3.0), Dagu (freemium, GPL-3.0 or later) and Windmill (freemium, AGPLv3 for the build without enterprise features). SynapseOrch (freemium) is AGPL-3.0.',
      'Not counted as open source: n8n (fair-code), Dify (Apache 2.0 with additional conditions) and Loors (source-available).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten workflow builders whose makers state an open-source licence and a way to use a model you run, with the licence family, any enterprise part and the price read from each maker’s page and app record.',
    plain: 'Open source here follows the [Open Source Definition](https://opensource.org/osd), which asks for free redistribution and included source code, among other criteria. A licence that limits commercial use or hosting, such as fair-code or source-available terms, is not counted; Windmill stays on the list because its README names AGPLv3 for its open-source build, but it restricts reselling or serving its Community Edition as a managed service. “Local” means you run the builder on your own machine and can point its model step at a model that runs there; most are hybrid and can also call online services.',
    items: [
      'Permissive licences (MIT, Apache 2.0): {app:langflow}, {app:kestra}, {app:activepieces}, {app:sim} and {app:self-hosted-ai-starter-kit}.',
      'Copyleft licences (AGPL, GPL): {app:nodetool}, {app:dagu} and {app:windmill}.',
      'Open-core: {app:kestra}, {app:activepieces}, {app:sim}, {app:dagu} and {app:windmill} also name an enterprise edition, enterprise features or a self-host licence under separate terms.',
      'Not on the list: {app:n8n} (fair-code), {app:dify} (Apache 2.0 with additional conditions) and {app:loors} (source-available); they are on the Mac and Windows lists.',
      'Workflows built from a description, with sign-off steps: {app:synapseorch}.',
      'A team of AI roles from a one-sentence task: {app:agency-orchestrator}.',
    ],
  },
  which: {
    title: 'Pick by Licence Family First, Then by Job',
    text: '**Decide first whether you need a permissive licence, which lets you reuse the code under few conditions, or whether a copyleft licence is acceptable, then check the enterprise part of each pick.** This page covers licences only; the [workflow builders list for every device](/power-local-llm/best-local-ai-workflow-builders) ranks the same job by what the app does, and the [Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac) and [Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows) lists answer the install question.',
    items: [
      '**You want MIT or Apache 2.0:** {app:langflow} for visual AI flows, {app:kestra} for YAML pipelines, {app:activepieces} for automations between apps and {app:sim} for agent workflows.',
      '**Copyleft is fine:** {app:nodetool} (AGPL-3.0) as a desktop studio, {app:dagu} (GPL-3.0 or later) as one program with YAML workflows, and {app:windmill} (AGPLv3) for scripts turned into workflows and internal apps.',
      '**You want automations between apps without n8n’s fair-code terms:** {app:activepieces}, {app:windmill} and {app:kestra}; the [n8n review](/power-local-llm/n8n-review) covers n8n’s own terms.',
      '**You want a ready-made local stack to try:** {app:self-hosted-ai-starter-kit}, a Docker Compose template under Apache 2.0 that starts n8n, Ollama, Qdrant and PostgreSQL; the n8n inside it keeps its own licence.',
      '**Agents or whole apps instead of workflows:** the [open-source local AI agents list](/power-local-llm/best-local-ai-agents-open-source) and the [free and open-source local AI apps list](/power-local-llm/best-free-open-source-local-ai-apps).',
      '**A workflow that waits for your approval and has a spending limit per run:** {app:synapseorch}.',
      '**Several AI roles working through one task on a visual canvas:** {app:agency-orchestrator}.',
    ],
  },
  picks: [
    {
      slug: 'langflow',
      role: 'MIT-licensed visual builder for AI flows',
      bestFor: 'Visual AI flows under an MIT licence',
      why: '**Langflow is a free visual builder for AI flows under the MIT licence.** Its [repository](https://github.com/langflow-ai/langflow) lists the MIT licence, the [Ollama documentation](https://docs.langflow.org/bundles-ollama) describes components that connect to a locally running Ollama server, and the [installation guide](https://docs.langflow.org/get-started-installation) lists Langflow Desktop for macOS and Windows and a pip route that needs Python 3.11 to 3.14.',
      skip: 'Skip the desktop app if you need every server feature: the guide says it has no Shareable Playground and no Voice Mode. Skip Langflow too if you want scheduled automations between business apps, because its directory record describes visual AI orchestration with RAG components.',
    },
    {
      slug: 'kestra',
      role: 'Apache 2.0 orchestrator with YAML flows',
      bestFor: 'Scheduled YAML pipelines with AI steps',
      why: '**Kestra is a workflow orchestrator where flows are YAML and a web UI shows the runs, under the Apache 2.0 licence.** Its [README](https://github.com/kestra-io/kestra) names Apache 2.0, lists Ollama among the AI providers a flow can call and shows a one-command Docker start.',
      skip: 'Skip it if you need every feature in the open-source edition: the README names features such as an action-based RBAC model and policies for the Enterprise Edition. The [Windows guide](https://kestra.io/docs/installation/windows) also says the standalone JAR needs a Java runtime and ships without plugins.',
    },
    {
      slug: 'activepieces',
      role: 'MIT community edition for automations between apps',
      bestFor: 'Open-source automations with a model you host',
      why: '**Activepieces is a workflow automation tool whose community edition is released as open source under the MIT licence.** Its [README](https://github.com/activepieces/activepieces) says enterprise features are released under a commercial licence, and its [AI providers guide](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) says the OpenAI Compatible provider works with self-hosted models such as Ollama and LM Studio.',
      skip: 'Skip it if you want a desktop installer or MIT terms for every feature: the [Docker Compose guide](https://www.activepieces.com/docs/install/options/docker-compose) names Docker Compose v2 and at least 2 vCPUs and 4 GB of RAM, and the enterprise features sit under their own licence.',
    },
    {
      slug: 'nodetool',
      role: 'AGPL-3.0 desktop studio with installers',
      bestFor: 'An open-source desktop app with node workflows',
      why: '**NodeTool is a free, open-source desktop app for node-based AI workflows under the AGPL-3.0 licence.** Its [README](https://github.com/nodetool-ai/nodetool) names macOS, Windows and Linux and AGPL-3.0, and the [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) lists installers for macOS and Windows and a local server on port 7777.',
      skip: 'Skip it if you cannot accept a copyleft licence: AGPL-3.0 sets conditions on offering a changed version to others, so read the terms before you build a product on it. The [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md) also says image and video generation on your own machine need a graphics card, and the [advanced installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/advanced-install.md) lists CUDA builds for NVIDIA cards and CPU for AMD cards on Windows.',
    },
    {
      slug: 'sim',
      role: 'Apache 2.0 agent workflow builder you self-host',
      bestFor: 'Agent workflows with a model server you run',
      why: '**Sim is an AI agent workflow builder you can self-host, released under Apache 2.0 except for its enterprise features.** Its [README](https://github.com/simstudioai/sim) puts the enterprise code in apps/sim/ee under a separate Sim Enterprise License, and the [self-hosting guide](https://docs.sim.ai/self-hosting) says Agent blocks can use a model server you run, such as Ollama, vLLM, LM Studio or LiteLLM.',
      skip: 'Skip it if you want every part to run on your machine: the same guide says the Chat assistant needs a key from Sim Cloud. The [Docker guide](https://docs.sim.ai/self-hosting/docker) also asks you to give Docker at least 8 GiB.',
    },
    {
      slug: 'dagu',
      role: 'GPL-3.0 or later workflow engine in one program',
      bestFor: 'YAML workflows from one program',
      why: '**Dagu is a workflow engine where you write workflows in YAML and watch them run in a web UI, under GPL-3.0 or later.** Its [README](https://github.com/dagucloud/dagu) names GPL-3.0 or later and lists Linux, macOS and Windows, and its [Local Models page](https://docs.dagu.sh/step-types/llm/local-models) describes chat steps that default to an Ollama server on the same machine.',
      skip: 'Skip it if you want a builder with no YAML at all or cannot accept a copyleft licence: the README describes workflows as YAML files, and although the [Web UI guide](https://docs.dagu.sh/overview/web-ui) says you can also edit steps on a canvas, the workflow is saved as a YAML file. The GPL attaches conditions to distributing changed versions. The Local Models page also warns that localhost means the machine or container that runs the step.',
    },
    {
      slug: 'windmill',
      role: 'AGPLv3 platform that turns scripts into workflows',
      bestFor: 'Scripts, workflows and internal apps in one platform',
      why: '**Windmill is a self-hosted platform that turns scripts into workflows, internal apps and AI steps, and its README names AGPLv3 for its open-source build.** The [README](https://github.com/windmill-labs/windmill) adds that the API clients and the OpenAPI spec are Apache 2.0 and that the binary built without the enterprise feature flag is open source under AGPLv3. The [AI documentation](https://www.windmill.dev/docs/core_concepts/ai_generation) says to select Custom AI and give your Ollama server URL for local models.',
      skip: 'Skip it if everything you run must be open source or you plan to resell it: the README says reselling or serving the Community Edition as a managed service needs a commercial licence, and it names a licence key for the Enterprise Edition. Its directory record also notes that official images include proprietary code, and the AI documentation says private or localhost URLs are refused unless ALLOW_PRIVATE_AI_BASE_URLS is set.',
    },
    {
      slug: 'self-hosted-ai-starter-kit',
      role: 'Apache 2.0 Docker template that starts a local AI stack',
      bestFor: 'A ready-made local stack to try',
      why: '**The Self-hosted AI Starter Kit is a free, open-source Docker Compose template from n8n that bundles n8n, Ollama, Qdrant and PostgreSQL.** Its [README](https://github.com/n8n-io/self-hosted-ai-starter-kit) says the project is licensed under the Apache License 2.0 and gives separate Docker Compose profiles for NVIDIA GPUs, for CPU only and, on Linux, for AMD GPUs.',
      skip: 'Skip it if every part of the stack must be open source: the kit starts n8n, whose own [README](https://github.com/n8n-io/n8n) calls its licence fair-code. The kit’s README also says it is not fully optimized for production environments.',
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
    title: 'Choose by Licence Family, Enterprise Parts, Where the Model Runs and Maturity',
    items: [
      '**Start with the licence family.** MIT and Apache 2.0 are permissive licences that let you reuse the code under few conditions, while GPL and AGPL are copyleft licences that attach conditions to distributing changed versions, and the AGPL extends them to offering a changed version over a network.',
      '**Check what is not open source.** Kestra’s README names an Enterprise Edition, Activepieces’ puts enterprise features under a commercial licence, Sim’s puts its enterprise folder under a separate licence, Dagu’s describes a self-host licence that adds SSO, RBAC, audit logging, incident SaaS integration and monitoring in Dagu Console, and Windmill’s names a licence key for its Enterprise Edition, so open source covers the community build only.',
      '**Read why a tool is missing.** n8n’s README calls its licence fair-code, Dify’s README says Apache 2.0 with additional conditions and Loors’ site says source-available under FSL-1.1-MIT; this list does not count them as open source, and they appear on the [Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac) and [Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows) lists.',
      '**Use the Open Source Definition as the yardstick.** The [Open Source Definition](https://opensource.org/osd) lists criteria such as free redistribution, included source code and no discrimination against fields of endeavour, so a licence that limits commercial use does not fit it, and Windmill fits only in part: its README names AGPLv3 for the binary built without the enterprise flag but requires a commercial licence for selling, reselling or serving the Community Edition as a managed service; this is general information, not legal advice.',
      '**Decide where the model runs.** A licence says what you may do with the code, not where data goes: the Runs column shows Local or Hybrid, and any step that calls an online service sends data there.',
      '**Look at the update date and the maturity.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page, and the Starter Kit’s README says the kit is not fully optimized for production.',
    ],
  },
  all: {
    title: 'All {N} Open-Source Workflow Builder Apps in the Directory',
    text: 'This table lists apps with a PromptQuorum review in the workflow and node builders category whose record shows the price free and a plain open-source licence, plus {app:sim}, {app:dagu}, {app:kestra}, {app:activepieces} and {app:windmill}, whose records show a freemium price or an enterprise add-on. It also holds {app:archon}, which runs coding agents through YAML workflows, so use the Platforms, Runs and Best-for columns to narrow it down. It leaves out {app:comfyui}, an image-generation node editor, and {app:lonelynathan}, which starts n8n, and apps whose records name additional conditions, fair-code or source-available terms, such as {app:n8n}, {app:dify} and {app:loors}. The table keeps an app when its record shows the price free and a plain open-source licence label, or when it is named above as an addition. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new apps appear without a manual edit. SynapseOrch is also added by hand: its record shows a freemium price because of the hosted cloud.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app connects to carry their own licences.',
      'The licence and the enterprise parts of each pick follow the maker’s own README or documentation, linked in the picks and read for this list. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a workflow runs, how fast it is or how reliable it is, and it does not give legal advice on any licence.',
      'An app is only listed with its own PromptQuorum review, and archived projects are left out. A pick had to state an open-source licence for its community build on a maker page and a way to use a model you host, which is why apps with fair-code, source-available or additional-conditions terms are in the directory but not among the ten. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating “source available” as open source.** Fair-code and source-available licences let you read the code but can limit how you use or host it; n8n’s [README](https://github.com/n8n-io/n8n) lists “Source Available” among its features and calls its licence fair-code, and Loors’ [site](https://loors.dev) calls its licence source-available.',
      '**Assuming the whole repository is open source.** Kestra’s [README](https://github.com/kestra-io/kestra) names an Enterprise Edition, Activepieces’ [README](https://github.com/activepieces/activepieces) puts enterprise features under a commercial licence, Sim’s [README](https://github.com/simstudioai/sim) puts its enterprise folder under a separate licence, Dagu’s [README](https://github.com/dagucloud/dagu) describes a self-host licence that adds SSO, RBAC, audit logging, incident SaaS integration and monitoring in Dagu Console, and Windmill’s [README](https://github.com/windmill-labs/windmill) names a licence key for its Enterprise Edition.',
      '**Overlooking copyleft.** NodeTool is AGPL-3.0, Dagu GPL-3.0 or later and Windmill AGPLv3, and Windmill’s README says reselling or serving the Community Edition as a managed service needs a commercial licence; if you plan to offer a changed version to others, read the terms first.',
      '**Pointing a container at localhost.** Inside Docker, localhost is the container itself, not your computer; [Dagu’s Local Models page](https://docs.dagu.sh/step-types/llm/local-models) warns that localhost means the machine or container that runs the step, and the [Starter Kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit) tells Mac users to set OLLAMA_HOST to host.docker.internal on port 11434.',
      '**Assuming “local” covers the whole flow.** Only the model step may run on your computer, and any step that calls an online service, such as mail or a chat tool, sends data there; check each step before you rely on a flow staying on the machine.',
      '**Leaving credentials, webhooks and updates to chance.** Workflow tools store logins and API keys for other services, can call outside services and may run code or shell commands, so keep keys in the app’s credential store, check who can reach the editor and any webhook URL if the computer is reachable from outside, and keep a self-hosted install updated, because old versions can have known security issues. Use the Starter Kit as a proof of concept, not for work you depend on. This is general information, not a security guarantee or legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best open-source local AI workflow builder?', a: 'It depends on the licence you need. Langflow (MIT), Kestra (Apache 2.0), Activepieces community edition (MIT) and Sim (Apache 2.0 outside its enterprise folder) are permissive, while NodeTool (AGPL-3.0), Dagu (GPL-3.0 or later) and Windmill (AGPLv3) are copyleft. The picks above give the reason for each. SynapseOrch is AGPL-3.0 and Agency Orchestrator is Apache-2.0.' },
      { q: 'Is n8n open source?', a: 'n8n’s README calls its licence fair-code, distributed under the Sustainable Use License and the n8n Enterprise License, and lists “Source Available” among its features. This list does not count it as open source under the [Open Source Definition](https://opensource.org/osd), and the [n8n review](/power-local-llm/n8n-review) covers its terms; read the licence text before you decide, because this is not legal advice.' },
      { q: 'What are open-source alternatives to n8n for a local model?', a: 'Activepieces (MIT community edition), Kestra (Apache 2.0) and Windmill (AGPLv3) are automation platforms whose makers describe a way to use a model you host: Activepieces through an OpenAI-compatible provider, Kestra through AI tasks that can call Ollama and Windmill through a Custom AI base URL. Which one fits depends on whether you want a visual editor, YAML or scripts, and PromptQuorum has not compared their features with n8n’s.' },
      { q: 'Is the Self-hosted AI Starter Kit open source?', a: 'The kit’s README says the project is licensed under the Apache License 2.0, but the n8n it starts has its own fair-code licence, so the stack as a whole is not all open source. Ollama, Qdrant and PostgreSQL carry their own licences, which this page did not check.' },
      { q: 'What is the difference between MIT, Apache 2.0 and AGPL for a workflow builder?', a: 'MIT and Apache 2.0 are permissive licences that let you reuse and change the code under few conditions, while GPL and AGPL are copyleft licences that attach conditions to distributing changed versions, and the AGPL extends them to offering a changed version over a network. This is general information, not legal advice, so read each licence text or ask a lawyer before you build a product on one.' },
      { q: 'Do open-source workflow builders keep my data on my computer?', a: 'Not by themselves. A licence says what you may do with the code, not where data goes: Sim’s Chat assistant needs a key from Sim Cloud, and any step that calls an online service sends data there. Check each step and the Runs column before you rely on a flow staying on the machine.' },
      { q: 'Which of these open-source builders run on a Mac or a Windows PC?', a: 'According to the directory records, NodeTool, Dagu, Kestra and Windmill list Mac, Windows and Linux, Sim lists Mac and Linux, and Langflow, Activepieces and the Starter Kit list web or self-hosted platforms. The [Mac list](/power-local-llm/best-local-ai-workflow-builders-for-mac) and [Windows list](/power-local-llm/best-local-ai-workflow-builders-for-windows) give the install routes the makers describe, including Langflow Desktop. SynapseOrch and Agency Orchestrator list Mac, Windows and Linux.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [Langflow repository](https://github.com/langflow-ai/langflow), [installation guide](https://docs.langflow.org/get-started-installation) and [Ollama documentation](https://docs.langflow.org/bundles-ollama), [Kestra README](https://github.com/kestra-io/kestra) and [Windows guide](https://kestra.io/docs/installation/windows), [Activepieces README](https://github.com/activepieces/activepieces), [Docker Compose guide](https://www.activepieces.com/docs/install/options/docker-compose) and [AI providers guide](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers), [NodeTool README](https://github.com/nodetool-ai/nodetool) and [installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/installation.md), [advanced installation guide](https://github.com/nodetool-ai/nodetool/blob/main/docs/advanced-install.md), [Sim README](https://github.com/simstudioai/sim), [self-hosting guide](https://docs.sim.ai/self-hosting) and [Docker guide](https://docs.sim.ai/self-hosting/docker), [Dagu README](https://github.com/dagucloud/dagu), [Local Models page](https://docs.dagu.sh/step-types/llm/local-models) and [Web UI guide](https://docs.dagu.sh/overview/web-ui), [Windmill README](https://github.com/windmill-labs/windmill) and [AI documentation](https://www.windmill.dev/docs/core_concepts/ai_generation), [Self-hosted AI Starter Kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit), [n8n README](https://github.com/n8n-io/n8n), [Loors website](https://loors.dev).',
      '[Open Source Definition](https://opensource.org/osd) of the Open Source Initiative, the yardstick named in the how-to-choose section.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks, autonomous agents and workflow builders side by side.',
      '[Best Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders): the parent list with picks for every device.',
      '[Best Local AI Workflow Builders for Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac) and [Best Local AI Workflow Builders for Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows): the sibling lists by device, where n8n, Dify and Loors appear.',
      '[Best Open-Source Local AI Agents](/power-local-llm/best-local-ai-agents-open-source) and [Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the neighbour list and guide for agents that decide their own steps.',
      '[Best Free and Open Source Local AI Apps](/power-local-llm/best-free-open-source-local-ai-apps): free apps for chat, voice, images and code.',
      '[n8n Review](/power-local-llm/n8n-review): the review that covers n8n’s licence and its Ollama setup.',
      '[Replace Zapier With Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents): a how-to that rebuilds five common Zapier workflows with n8n and a local model.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Workflow automation', 'Open-source software', 'Software licences'],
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
  slug: 'best-local-ai-workflow-builders-open-source',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-ai-workflow-builders',
  roundup: {
    cats: ['workflow-node-builders'],
    openSource: true,
    include: ['sim', 'dagu', 'kestra', 'activepieces', 'windmill', 'synapseorch'],
    exclude: ['comfyui', 'lonelynathan'],
  },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
