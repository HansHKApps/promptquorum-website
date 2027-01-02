import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-workflow-builders/de'
import { copy as fr } from './best-local-ai-workflow-builders/fr'
import { copy as ja } from './best-local-ai-workflow-builders/ja'
import { copy as zh } from './best-local-ai-workflow-builders/zh'
import { copy as es } from './best-local-ai-workflow-builders/es'
import { copy as pt } from './best-local-ai-workflow-builders/pt'
import { copy as ar } from './best-local-ai-workflow-builders/ar'
import { copy as ko } from './best-local-ai-workflow-builders/ko'

// List #22 (wave 1): visual and node-based workflow builders. Question answered: "which workflow builder should I pick to automate tasks with a local model?"
// Workflow builders only (flows you define). Autonomous agents, MCP servers, chat apps and coding assistants have their own lists.
export const en: ListCopy = {
  title: 'Best Local AI Workflow Builders: 10 Picks for Automating Tasks',
  seoTitle: 'Best Local AI Workflow Builders: 10 Picks to Automate',
  metaDescription: 'Ten workflow builders for local AI models: n8n, Dify, Langflow, Activepieces, Sim, Kestra and more. Price, platforms, licence and local model support.',
  twitterDescription: 'Which workflow builder should you pick for local AI? Ten apps by job and setup, with price, platforms, licence and how each connects to a local model.',
  intro: 'Ten apps cover most ways to automate tasks with a workflow builder and a model you host: {app:synapseorch}, {app:agency-orchestrator}, {app:n8n}, {app:dify}, {app:langflow}, {app:activepieces}, {app:sim}, {app:kestra}, {app:nodetool} and {app:self-hosted-ai-starter-kit}. This list tells you which one to pick for your job, where it runs and how it connects to a model. Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged workflow and node builders.',
  audience: 'People who want to automate tasks with visual or node-based workflows and a model they host, and want to know how each builder runs and what it connects to',
  readTime: '9 min read',
  primaryTerm: 'local ai workflow builders',
  targetKeywords: ['local ai workflow builder', 'self-hosted ai workflow builder', 'n8n alternative local llm', 'workflow automation ollama', 'visual ai workflow builder', 'no-code ai workflow builder', 'n8n ollama', 'open source workflow automation'],
  leadAnswerBlock: '**Pick n8n to automate tasks between apps, or Dify for a chat or document app on a model you host. Langflow suits Python users, Sim agent workflows, Kestra YAML pipelines, NodeTool a desktop app, Activepieces open-source teams and the AI Starter Kit a quick local start.**',
  quickAnswer: {
    question: 'What is the best local AI workflow builder?',
    answer: 'It depends on the job. n8n suits automations between apps, Dify a chat or document app on a model you host, and Langflow visual flows you extend in Python. Activepieces, Sim, Kestra, NodeTool and the AI Starter Kit cover open-source teams, agent workflows, YAML pipelines, a desktop app and a quick local start.',
    bullets: [
      'Automation between apps: n8n (freemium, fair-code licence) or Activepieces (freemium, MIT core).',
      'AI apps with document question answering: Dify (freemium, Apache 2.0 with additional conditions). Visual flows in Python: Langflow (free, MIT).',
      'Agent workflows you describe in chat: Sim (freemium, Apache-2.0). YAML pipelines: Kestra (freemium, Apache-2.0).',
      'A desktop app: NodeTool (free, AGPL-3.0). A ready-to-run local stack: the AI Starter Kit (free, Apache-2.0). Built from a description with sign-off steps: SynapseOrch (freemium, AGPL-3.0). Teams of AI roles: Agency Orchestrator (free, Apache-2.0).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Ten workflow builders are picked by the job they automate and where they run, with price, platforms and licence read from each app’s directory record.',
    plain: 'A workflow builder chains steps, such as a trigger, a model call and an action, in an editor instead of in code. “Local” means you run the builder on your own computer or server and can point its model step at a model you host. Most are hybrid and can also call online services, so check the Runs column.',
    items: [
      'Automation between business apps: {app:n8n} or {app:activepieces}.',
      'AI apps with documents and agents: {app:dify}. Python-friendly visual flows: {app:langflow}. Agent workflows described in chat: {app:sim}.',
      'YAML pipelines and scheduled jobs: {app:kestra}. A desktop app on Mac, Windows and Linux: {app:nodetool}.',
      'A ready-to-run local stack: {app:self-hosted-ai-starter-kit}, which bundles n8n, Ollama, Qdrant and PostgreSQL in Docker.',
      'A workflow builder runs the steps you define; an agent decides its own steps and has its own list.',
      'Workflows built from a description, with sign-off steps: {app:synapseorch}.',
      'A team of AI roles from a one-sentence task: {app:agency-orchestrator}.',
    ],
  },
  which: {
    title: 'Which App for Which Job',
    text: '**Pick by the job first, then by how you want to run it.** Each line names the app to try first.',
    items: [
      '**Automating tasks between many business apps:** {app:n8n}. **Open-source flows with a no-code builder:** {app:activepieces}.',
      '**A chat, agent or document question-answering app on a model you host:** {app:dify}.',
      '**Visual AI flows you extend in Python:** {app:langflow}. **Agent workflows you describe in chat:** {app:sim}.',
      '**Code-first pipelines and scheduled jobs written in YAML:** {app:kestra}.',
      '**A desktop app for Mac, Windows or Linux:** {app:nodetool}.',
      '**A ready-to-run local stack, with n8n, Ollama and a vector database in Docker:** {app:self-hosted-ai-starter-kit}.',
      '**An agent that decides its own steps:** see the [local AI agents list](/power-local-llm/best-local-ai-agents). **Servers that give a model tools:** see the [MCP servers list](/power-local-llm/best-local-mcp-servers).',
      '**A narrower list:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac), [Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows) and [open-source tools](/power-local-llm/best-local-ai-workflow-builders-open-source).',
      '**A workflow that waits for your approval and has a spending limit per run:** {app:synapseorch}.',
      '**Several AI roles working through one task on a visual canvas:** {app:agency-orchestrator}.',
    ],
  },
  picks: [
    {
      slug: 'n8n',
      role: 'General Automation With AI Nodes',
      bestFor: 'Automating tasks between apps',
      why: '**n8n is a workflow automation platform that you can run on your own server and connect to a model.** Its [README](https://github.com/n8n-io/n8n) describes a Docker quick start that opens the editor on localhost, says you can connect to OpenAI, Anthropic, Google or open-source models, and calls the licence fair-code under the Sustainable Use License; the [n8n docs](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatollama/) include an Ollama Chat Model node.',
      skip: 'Skip it if your policy requires a permissive open-source licence such as MIT or Apache 2.0: the README describes a fair-code licence, so read its terms before you use it commercially.',
    },
    {
      slug: 'dify',
      role: 'AI App and Knowledge-Base Platform',
      bestFor: 'Chat apps, agents and document Q&A',
      why: '**Dify is a platform for building AI apps with workflows, agents and document question answering (RAG), and you can run it on your own server with Docker Compose.** Its [README](https://github.com/langgenius/dify) lists workflows, agents, RAG and run logs, and its [Ollama plugin page](https://marketplace.dify.ai/plugin/langgenius/ollama) says it connects to chat and embedding models served by Ollama.',
      skip: 'Skip it if you only need scheduled automations between business apps; n8n and Activepieces are built around that. Read the licence too: the README calls it “based on Apache 2.0 with additional conditions”.',
    },
    {
      slug: 'langflow',
      role: 'Visual Builder for Python Developers',
      bestFor: 'Visual flows you extend in Python',
      why: '**Langflow is a free, MIT-licensed visual builder for AI flows that developers can extend in Python.** Its [README](https://github.com/langflow-ai/langflow) describes a visual builder interface, components you can customise in Python and flows you can deploy as an API or as an MCP server, and its [Ollama documentation](https://docs.langflow.org/bundles-ollama) describes components that connect to a locally running Ollama server.',
      skip: 'Skip it if your main job is moving data between everyday business apps on a schedule; n8n and Activepieces are built around that.',
    },
    {
      slug: 'activepieces',
      role: 'Open-Source Automation for Teams',
      bestFor: 'No-code flows with MCP tools',
      why: '**Activepieces is an automation platform with a no-code builder that you can self-host.** Its [README](https://github.com/activepieces/activepieces) says the Community Edition is open source under the MIT licence with enterprise features under a commercial licence, describes AI agents built with its AI SDK and says its pieces (integrations) are available as MCP servers. The [AI providers guide](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers) lists an OpenAI-compatible option with your own base URL, so a model server that speaks that API can be connected.',
      skip: 'Skip it if document question answering is your main goal; Dify’s README lists RAG as a core feature.',
    },
    {
      slug: 'sim',
      role: 'Agent Workflows You Describe in Chat',
      bestFor: 'Self-hosted agent workflows',
      why: '**Sim is an open-source builder for agent workflows that you can self-host with Docker.** Its [README](https://github.com/simstudioai/sim) says you describe an automation in Chat and Sim builds it as a workflow you can edit in a visual builder or in code, and the [self-hosting guide](https://docs.sim.ai/self-hosting) says agent blocks can use a model server you run, such as Ollama, vLLM, LM Studio or LiteLLM.',
      skip: 'Skip it if everything must run on your own machine: the same guide says the Chat assistant needs a key from Sim Cloud, and most deployments use the one hosted there.',
    },
    {
      slug: 'kestra',
      role: 'YAML Pipelines and Scheduled Jobs',
      bestFor: 'Code-first scheduled workflows',
      why: '**Kestra is an Apache-2.0 orchestration platform where you define workflows in YAML.** Its [README](https://github.com/kestra-io/kestra) describes a single-container Docker start that you open in the browser, hundreds of built-in plugins, AI agents and RAG as task types, a built-in MCP server and Ollama as one of several model providers.',
      skip: 'Skip it if you do not want to touch code: the README describes workflows as declarative YAML.',
    },
    {
      slug: 'nodetool',
      role: 'Desktop Studio With Node Workflows',
      bestFor: 'A desktop app on Mac, Windows and Linux',
      why: '**NodeTool is a free, open-source desktop app for node-based AI workflows on macOS, Windows and Linux.** Its [README](https://github.com/nodetool-ai/nodetool) describes a node graph under every project, an agent that edits projects from plain-language requests, and local text and image models through engines such as Ollama and MLX, with your own provider keys as an option.',
      skip: 'Skip it if your main job is connecting many business apps; n8n and Activepieces are built around that, while NodeTool’s README describes an AI studio with node workflows, an agent and media editors.',
    },
    {
      slug: 'self-hosted-ai-starter-kit',
      role: 'Ready-Made Local Stack Around n8n',
      bestFor: 'A quick local n8n and Ollama setup',
      why: '**The Self-hosted AI Starter Kit is a free Docker Compose template from n8n that bundles n8n, Ollama, Qdrant and PostgreSQL.** Its [README](https://github.com/n8n-io/self-hosted-ai-starter-kit) is Apache-2.0 licensed, gives Compose profiles for Nvidia GPUs, AMD GPUs on Linux and CPU, and says that on a Mac the stack runs without GPU access, so you can run Ollama natively instead; n8n inside it keeps the licence described above.',
      skip: 'Skip it if you need a production setup: the README says the kit is not fully optimized for production and is meant for proof-of-concept projects, and you must change the default secrets and passwords in the .env file before you start.',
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
    title: 'How to Choose',
    items: [
      '**Start with the job.** Automation between business apps ({app:n8n}, {app:activepieces}, {app:kestra}), AI apps with documents and agents ({app:dify}, {app:langflow}, {app:sim}) and a desktop studio ({app:nodetool}) are different jobs, and each pick’s line says which one it is built for.',
      '**Decide how you will run it.** Most picks run on a server or in Docker, so you update and secure them yourself; NodeTool installs as a desktop app, and the AI Starter Kit gives you one Compose file to start from. Agency Orchestrator also has desktop installers.',
      '**Check how the model connects.** Look in the maker’s documentation for an Ollama or OpenAI-compatible option, then read the Runs column: Hybrid builders can also call hosted models and online services.',
      '**Read the licence.** The picks range from MIT and Apache-2.0 to fair-code, Apache 2.0 with additional conditions and AGPL-3.0, and the terms can limit commercial use or hosting for others, so read them before you build a product on one.',
      '**Look at the update date and the maturity.** An app with no update for more than three months carries a warning on its directory tile and, for the picks, on this page; the AI Starter Kit’s README says it is not made for production.',
    ],
  },
  all: {
    title: 'All {N} Workflow Builder Apps in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged workflow and node builders. The tag also covers code-first engines such as {app:windmill} and {app:dagu}, chatbot and form builders such as {app:typebot}, no-code database and internal-tool platforms such as {app:baserow}, {app:budibase}, {app:nocodb} and {app:tooljet}, and node-based image tools such as {app:comfyui}, so use the Platforms, Runs and Best-for columns to narrow it down. It fills itself from the directory, so new apps appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; the models an app connects to carry their own licences.',
      'The picks follow each maker’s website, README or documentation. PromptQuorum did not run or benchmark these apps for this list, so it makes no claim about how well a workflow runs, how fast it is or how reliable it is.',
      'An app is only listed with its own PromptQuorum review, and archived projects are left out. Apps with no dated update are shown without a date, never as “no update”. This list leaves out autonomous agents, MCP servers and chat apps, which have their own lists, and picks builders whose model step can use a model you host.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Treating a workflow builder like an agent.** A workflow runs the steps you draw, while an agent decides its own steps; for the second job read the [local AI agents list](/power-local-llm/best-local-ai-agents).',
      '**Assuming “local” covers the whole flow.** Only the model step may run on your machine, and any step that calls an online service, such as mail or a chat tool, sends data there; Sim’s [self-hosting guide](https://docs.sim.ai/self-hosting), for example, says its Chat assistant needs a key from Sim Cloud.',
      '**Pointing a flow at a model that cannot do the job.** A model that suits chat may not follow a strict output or tool-call format, so test the flow on a few real examples before you rely on it.',
      '**Ignoring the licence.** Dify’s [README](https://github.com/langgenius/dify) describes additional conditions on top of Apache 2.0 and n8n’s [README](https://github.com/n8n-io/n8n) describes a fair-code licence; read the terms of whichever you pick before you build a paid product on it.',
      '**Leaving credentials, webhooks and updates to chance.** Workflow tools store logins and API keys for other services, can call outside services and may run code, so keep keys in the app’s credential store, check who can reach the editor and any webhook URL if the server is open to the internet, and keep a self-hosted install updated, because old versions can have known security issues. This is general information, not a security guarantee or legal advice.',
      '**Running a proof-of-concept stack in production.** The AI Starter Kit’s [README](https://github.com/n8n-io/self-hosted-ai-starter-kit) says it is not fully optimized for production and asks you to change the default secrets and passwords; use it to learn and prototype first.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local AI workflow builder?', a: 'For most people, n8n if the job is automating tasks between apps, or Dify if the job is a chat or document app on a model you host. Langflow fits Python users, Activepieces and Kestra fit open-source and YAML-based automation, Sim fits agent workflows you describe in chat, NodeTool fits a desktop app, and the AI Starter Kit is a ready-to-run local stack. The right pick depends on the job, on where it runs and on the licence you can accept.' },
      { q: 'What is the difference between a workflow automation tool and an AI app builder?', a: 'A workflow automation tool such as n8n, Activepieces or Kestra chains triggers and actions between services, with a model call as one step. An AI app builder such as Dify or Langflow centres on the model: prompts, document question answering (RAG) and agents. The line is blurry, because several of these apps do both.' },
      { q: 'Which of these workflow builders are free and open source?', a: 'Langflow, NodeTool and the AI Starter Kit are listed as free; five others are listed as freemium, so read each review for which parts cost money. As the makers’ READMEs state them, the licences are MIT (Langflow), MIT with commercial enterprise features (Activepieces), Apache-2.0 (Kestra and the AI Starter Kit), Apache-2.0 with enterprise features under a separate licence (Sim), AGPL-3.0 (NodeTool), Apache 2.0 with additional conditions (Dify) and fair-code under the Sustainable Use License (n8n). Of the two further picks, SynapseOrch (AGPL-3.0) is listed as freemium and Agency Orchestrator (Apache-2.0) as free.' },
      { q: 'Can these builders use a local model such as Ollama?', a: 'According to the makers’ documentation, yes for all ten: n8n has an Ollama Chat Model node, Dify has an Ollama plugin, Langflow has Ollama components, Sim’s agent blocks can use a model server you run, Kestra’s README names Ollama as a provider, NodeTool’s README names Ollama and MLX, and the AI Starter Kit bundles Ollama. Activepieces lists an OpenAI-compatible provider with your own base URL. PromptQuorum has not tested these connections. SynapseOrch and Agency Orchestrator list Ollama as well.' },
      { q: 'Does a workflow built with a local model send my data anywhere?', a: 'It can. The Runs column shows Local or Hybrid, and a hybrid builder can also use hosted models and online services. Every step that calls an outside app or API sends data there, so read the data section of the app’s review before you connect real accounts.' },
      { q: 'What about Flowise?', a: 'Flowise’s [GitHub page](https://github.com/FlowiseAI/Flowise) says the repository was archived by its owner and is read-only, so it is neither a pick nor in the table. Its [PromptQuorum review](/power-local-llm/flowise-ai-visual-workflow-builder-review) explains what that means; Dify, Langflow and n8n are in the table.' },
      { q: 'Is a workflow builder the same as an AI agent, and do I need an MCP server?', a: 'No. A workflow runs the steps you define, while an agent decides its own steps, although several builders now offer agent steps too. The READMEs of Activepieces, Kestra and Langflow describe MCP support (pieces as MCP servers, a built-in MCP server, and flows deployed as MCP servers), which lets an MCP client call a flow as a tool. For agents see the [local AI agents list](/power-local-llm/best-local-ai-agents), and for MCP servers the [MCP servers list](/power-local-llm/best-local-mcp-servers).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official website, README or documentation, linked from its PromptQuorum review.',
      'Primary pages cited in the picks and mistakes: [n8n README](https://github.com/n8n-io/n8n), [n8n Ollama Chat Model node](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.lmchatollama/), [Dify README](https://github.com/langgenius/dify), [Dify Ollama plugin](https://marketplace.dify.ai/plugin/langgenius/ollama), [Langflow README](https://github.com/langflow-ai/langflow), [Langflow Ollama documentation](https://docs.langflow.org/bundles-ollama), [Activepieces README](https://github.com/activepieces/activepieces), [Activepieces AI providers guide](https://www.activepieces.com/docs/admin-guide/guides/setup-ai-providers), [Sim README](https://github.com/simstudioai/sim), [Sim self-hosting guide](https://docs.sim.ai/self-hosting), [Kestra README](https://github.com/kestra-io/kestra), [NodeTool README](https://github.com/nodetool-ai/nodetool), [Self-hosted AI Starter Kit README](https://github.com/n8n-io/self-hosted-ai-starter-kit) and [Flowise repository](https://github.com/FlowiseAI/Flowise).',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks, autonomous agents and workflow builders side by side.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the list for agents that carry out multi-step tasks and decide their own steps.',
      '[Best Local MCP Servers](/power-local-llm/best-local-mcp-servers): the list for servers that give a local model access to files, mail, code and a browser.',
      '[Replace Zapier With Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents): a how-to that rebuilds five common Zapier workflows with n8n and a local model.',
      '[Best Local AI Workflow Builders for Mac](/power-local-llm/best-local-ai-workflow-builders-for-mac): a separate list for Mac with its own picks.',
      '[Best Local AI Workflow Builders for Windows](/power-local-llm/best-local-ai-workflow-builders-for-windows): a separate list for Windows with its own picks.',
      '[Best Open-Source Local AI Workflow Builders](/power-local-llm/best-local-ai-workflow-builders-open-source): a separate list for open-source tools with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Workflow automation', 'Visual workflow builders', 'Self-hosting'],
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
  slug: 'best-local-ai-workflow-builders',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['workflow-node-builders'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
