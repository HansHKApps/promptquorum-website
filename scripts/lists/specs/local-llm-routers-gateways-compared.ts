import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-llm-routers-gateways-compared/de'
import { copy as fr } from './local-llm-routers-gateways-compared/fr'
import { copy as ja } from './local-llm-routers-gateways-compared/ja'
import { copy as zh } from './local-llm-routers-gateways-compared/zh'
import { copy as es } from './local-llm-routers-gateways-compared/es'
import { copy as pt } from './local-llm-routers-gateways-compared/pt'
import { copy as ar } from './local-llm-routers-gateways-compared/ar'
import { copy as ko } from './local-llm-routers-gateways-compared/ko'

// Guide: local LLM routers and gateways. Question answered: "what kinds of routers, gateways and proxies exist that put one address in front of many local or cloud models, and how do they differ?"
// There is no matching "Best ..." list page and no sub-lists, so the spec sets no listSlug. This guide has no picks and no ranking.
// The directory tag routers-gateways is broad: gateways for many providers, routers for self-hosted model servers, local model swappers, per-request model routers,
// API-management gateways, agent and MCP gateways, coding-tool bridges, a context compressor, chat clients with a built-in gateway and an Android client all carry it,
// so the kinds section is the map. Overlap: the umbrella guide local-llm-run-serve-compared has a routers-and-gateways tab inside its engines/runtimes/gateways table (by attribute);
// this guide sorts the same layer by kind and by how it routes, fails over and handles keys and logs. The held pages /local-llms/best-llm-api-gateway and
// /local-llms/llamacpp-vs-ollama-vs-vllm are linked one way and never edited.
export const en: GuideCopy = {
  title: 'Local LLM Routers and Gateways Compared: Kinds, Platforms and Licences',
  seoTitle: 'Local LLM Routers and Gateways Compared: Kinds, Licences',
  metaDescription: 'Local LLM routers and gateways compared by kind: provider gateways, model-server routers, swappers, API and agent gateways. Platforms, price, licence.',
  twitterDescription: 'Eight kinds of local LLM routers and gateways and how they differ: what they sit in front of, routing, failover, keys, logs, platforms, price and licence, in one table.',
  intro: 'A router or gateway sits between your apps and the models they call and gives them one address, usually an OpenAI-compatible endpoint. This guide sorts the {N} reviewed apps in the PromptQuorum directory that carry the routers-gateways tag into eight kinds and shows how they differ in what they sit in front of, how they route and fail over, how they handle keys, budgets and logs, which platforms they support and what they cost. It does not rank them; the engines and servers behind a gateway are covered in the guides linked below.',
  audience: 'People who want one address for several local and cloud models and first need to know which kind of router or gateway fits: a gateway for many providers, a router for their own model servers, a local model swapper, an API-management gateway, an agent gateway or a bridge for a coding tool',
  readTime: '10 min read',
  primaryTerm: 'local LLM routers and gateways compared',
  targetKeywords: ['llm gateway comparison', 'llm router comparison', 'llm gateway alternatives', 'litellm alternatives', 'self-hosted llm proxy', 'openai compatible gateway', 'types of llm gateways', 'local llm router'],
  leadAnswerBlock: '**The {N} local LLM routers and gateways in the directory fall into eight kinds, from multi-provider gateways and routers for your own model servers to model swappers, agent gateways and coding-tool bridges. They differ in what they sit in front of, routing, keys, logging, platforms and licence.**',
  quickAnswer: {
    question: 'What kinds of local LLM routers and gateways exist, and how do they differ?',
    answer: 'This guide sorts the apps into eight kinds, and the job decides the kind: one address for several cloud and local providers, one address for your own model servers, swapping local models on demand, choosing a model per request, governing API or agent traffic, or serving a coding tool. Within a kind, apps differ in what they sit in front of, how they route and fail over, how they handle keys, budgets and logs, how you run them, and their price and licence.',
    bullets: [
      'Several providers behind one address: multi-provider gateways. Your own GPU servers: routers for model servers. Local models started on demand: model swappers.',
      'A different model for each request: per-request routers. Company API traffic: API-management gateways. Agents and MCP tools: agent gateways.',
      'Coding tools: bridges for coding agents. Chat apps that also route: clients with a built-in gateway.',
      'The table below lists {N} apps. A gateway sits on the path of your prompts and keys, so read what each maker says about logging.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'A router or gateway gives your apps one address for many models and adds routing, fallbacks, keys, budgets and logs, so the useful comparison is first by kind and then by what it sits in front of, how it routes, what it records, where it runs and what it costs.',
    plain: 'A router or gateway is a program between your apps and the model servers or cloud services they call. Your apps send requests to its one address, usually OpenAI-compatible, and it forwards each request to a model. Because it sees every request, what it logs and how it keeps keys matters. “Local” means the model runs on your own device; “Hybrid” means parts can use a cloud service or a hosted model.',
    items: [
      'Eight kinds: multi-provider gateways, routers for your own model servers, local model swappers, per-request routers, API-management gateways, agent and MCP gateways, coding-tool bridges, and chat apps with a built-in gateway.',
      'The directory’s routers-gateways tag is broad: model launchers, chat clients, an Android client and a context compressor carry it too, so the kinds section is the map.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'There is no ranking here. The engines behind a gateway are compared in the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
    ],
  },
  kinds: {
    title: 'Eight Kinds of Local LLM Routers and Gateways',
    text: 'The kinds follow what each maker says its product is. One app can fit more than one kind, and the example apps are clear cases, not a ranking.',
    items: [
      '**Multi-provider gateways.** You run one server that gives your apps a single OpenAI-compatible address for many cloud providers and for local servers such as Ollama or llama.cpp, often with keys, budgets and failover on top. They suit people who want to change models without changing app code. Examples: {app:litellm}, {app:bifrost}, {app:gomodel}, {app:inference-gateway}.',
      '**Routers for your own model servers.** They put one address in front of several self-hosted model servers, such as Ollama, vLLM or llama.cpp on one or more machines, and spread requests across them or send each request to the machine that already has the model loaded. They suit home labs and teams with more than one GPU machine. Examples: {app:olla}, {app:marbor}, {app:aiursoft-ollama-gateway}, {app:llm-router}.',
      '**Local model swappers and launchers.** They start, stop and switch local model servers behind one local OpenAI-compatible address, so one machine can offer many models. Some have a web dashboard, one is a terminal tool, and llama-swap and llamactl describe loading models on demand. Examples: {app:llama-swap}, {app:llamactl}, {app:llamastash}, {app:janus}.',
      '**Routers that pick a model for each request.** Instead of a fixed route they choose a model per request from a policy, a score or routing preferences. They suit people who mix cheaper and stronger models and want that choice made automatically. Examples: {app:vllm-semantic-router}, {app:clawrouter}, {app:plano}.',
      '**API-management and cloud-native gateways.** They come from the API-gateway world and add AI features such as model providers, rate limits, prompt guards and tracing to a gateway that also handles ordinary API traffic. Some build on Envoy and Kubernetes tooling, and one adds a developer portal for publishing APIs. They suit teams that already run an API gateway. Examples: {app:kong-gateway}, {app:higress}, {app:apipark}.',
      '**Agent and MCP gateways.** They govern what AI clients and agents may reach: which models and which MCP tools, with access rules, budgets or audit logs. One of them puts your databases and documents behind the same kind of endpoint. They suit teams that run several agents or tools. Examples: {app:obot}, {app:agentgateway}, {app:orbit}. The [MCP servers comparison](/power-local-llm/local-mcp-servers-compared) goes deeper.',
      '**Bridges and helpers for coding tools.** They sit between a coding tool and its model: one lets Codex, Claude Code and other tools use models from many providers, one unifies the client-only model access of several assistants behind an OpenAI-compatible interface, and one shortens what an agent sends. Examples: {app:opencodex}, {app:aiclient2api}, {app:headroom}. The [terminal coding agents comparison](/power-local-llm/local-ai-terminal-coding-agents-compared) covers the agents themselves.',
      '**Chat and workspace apps with a built-in gateway.** They are first of all a chat client or a team workspace, with a gateway or routing layer between the chat and the model providers. They suit people who want one app for chatting and for routing. Examples: {app:aqbot}, {app:deeix-chat}.',
    ],
  },
  differ: {
    title: 'How Local LLM Routers and Gateways Differ',
    items: [
      '**What it sits in front of.** The backends are cloud APIs, local servers such as Ollama, vLLM or llama.cpp, the model access of coding assistants, MCP tools or your own databases, and the maker’s page names them. The Runs column shows Local or Hybrid, and most routers here are Hybrid because they can forward requests to cloud services. Local means the model runs on your own device, and [Janus’s site](https://adeptuscamini.com/janus.html) describes a “use only this PC” switch that turns cloud models off.',
      '**How requests are routed.** Makers describe different rules: a route per model name or alias, weights and priorities, load balancing across servers, placement on the GPU node that already has the model loaded, swapping local models on demand, or a model chosen per request from a score or policy. [Olla’s page](https://tensorfoundry.io/products/olla) names priority, round-robin and least-connections balancing, [Marbor’s site](https://marbor.in) describes routing to a node that already has the model loaded, and the [llama-swap README](https://github.com/mostlygeek/llama-swap) describes models that unload after a timeout.',
      '**Failover, retries and caching.** Many gateways retry a failed request on another backend, but the details differ. [Olla’s page](https://tensorfoundry.io/products/olla) says it does not replay a request once a response has begun, [Marbor’s site](https://marbor.in) says a stream already in flight is never replayed, and [GoModel’s site](https://gomodel.enterpilot.io) describes a circuit breaker and both exact-match and semantic caching.',
      '**Keys, budgets and rate limits.** Gateways differ in who gets a key and what it may do. [GoModel’s site](https://gomodel.enterpilot.io) describes separate keys per developer or agent with budgets and rate limits, the [Bifrost README](https://github.com/maximhq/bifrost) lists virtual keys, rate limiting and budgets, [Marbor’s site](https://marbor.in) describes per-key model allow-lists and quotas, and the [LLM Router site](https://llm-router.cloud) says authentication is off by default. Read each app’s authentication settings before you expose a gateway beyond your own machine.',
      '**What it logs and what it sees.** A gateway sits on the path of every request, so it can see prompts, answers and the provider keys it uses. Makers say different things: [Aiursoft’s page](https://ollama.aiursoft.com) says it audits every request and response and stores the records in ClickHouse, the [AIClient-2-API README](https://github.com/justlovemaki/AIClient-2-API) describes logging of all request and response data to files, the [Inference Gateway docs](https://docs.inference-gateway.com) say there is no analytics and no telemetry phoning home, and [Marbor’s site](https://marbor.in) says it never inspects prompts. Some pages do not say what is logged at all.',
      '**How you run and use it.** The Interface column shows command-line interface, web UI, desktop app, library or SDK, mobile app and plugin or extension. Most gateways are one program or a Docker image started from a command line, and many add a web dashboard; the [Higress README](https://github.com/alibaba/higress) describes a one-command Docker image and a Helm chart, the [Inference Gateway docs](https://docs.inference-gateway.com) describe a Kubernetes operator, and a few apps are desktop or Android apps. Platforms in the table include Mac, Windows, Linux, Android and self-hosted.',
      '**Price, licence and last update.** Each app is labelled Free, Freemium or Paid and has a licence label. Many are open source under licences such as MIT, Apache-2.0 or AGPL-3.0, freemium means a free tier with limits or paid extras, and the models behind a gateway carry their own licences and fees. Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months. A date shows that a project has changed, not how well it works.',
    ],
  },
  table: {
    title: 'All {N} Local LLM Routers and Gateways in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the routers-gateways tag, including model launchers, chat clients, coding-tool bridges and a tool that shortens agent requests. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed, quality or security comparisons on these apps.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Closed source. Long labels are cut with an ellipsis, so open the review for the full terms. The licence of a gateway does not cover the models or providers behind it.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, Android, Web or Self-hosted.',
      '**Runs:** Local means the model runs on your own device. Hybrid means parts can use a cloud service or a hosted model; for a router that usually means it can forward requests to cloud APIs, and the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Command-line interface, Web UI, Desktop app, Mobile app, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing. The table has no column for backends, keys or logging; the review and the maker’s page cover those.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which router or gateway fits your setup.',
      'It makes no claim about speed, latency overhead, reliability or security. The table is built from directory records, not from measurements, and PromptQuorum has not benchmarked these apps.',
      'Facts change. Licences, paid tiers, supported providers and defaults change with new releases, so check the maker’s page before you install or send real traffic through a gateway.',
      'A gateway sits on the path of your prompts, answers and provider keys, and a Local label does not mean that nothing is logged or sent elsewhere. Read the maker’s documentation on logging, key storage and authentication before you route real data or keys through one.',
      'This guide is general information, not legal or security advice. Some tools unify the model access of third-party coding assistants; each third-party service has its own terms, and the [AIClient-2-API README](https://github.com/justlovemaki/AIClient-2-API) tells users to follow them.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page; the pages are linked under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; the models behind a gateway carry their own licences.',
      'PromptQuorum has not benchmarked these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is a local LLM router or gateway?', a: 'It is a program between your apps and the models they call. Your apps send requests to its one address, usually OpenAI-compatible, and it forwards each request to a cloud API or to a local model server such as Ollama or llama.cpp, often adding keys, budgets, fallbacks and logs. It is useful when several apps or machines should share one address, or when you want keys, budgets or failover in one place.' },
      { q: 'What is the difference between an LLM router and an LLM gateway?', a: 'The words overlap and makers use them loosely. “Router” usually names the part that decides where a request goes, for example to a model server or by a policy, while “gateway” usually names a server that also handles keys, budgets, logs and access rules. Many products do both, so use the kinds section as a map, not as a strict sorting.' },
      { q: 'What are the main kinds of local LLM routers and gateways?', a: 'There are eight kinds in the directory: multi-provider gateways, routers for your own model servers, local model swappers and launchers, routers that pick a model for each request, API-management and cloud-native gateways, agent and MCP gateways, bridges and helpers for coding tools, and chat or workspace apps with a built-in gateway. One app can fit more than one kind.' },
      { q: 'Do these gateways run on my device or in the cloud?', a: 'The Runs column answers it per app: Local means the model runs on your own device, and Hybrid means parts can use a cloud service or a hosted model. Most routers here are Hybrid because they can forward requests to cloud APIs, and the gateway itself is usually a program you install and run yourself, so read the review for the exact setup.' },
      { q: 'Can a gateway see my prompts and API keys?', a: 'A gateway forwards each request, so it can see the prompt and the provider key it uses, and what it stores depends on the app. The [Aiursoft Ollama Gateway page](https://ollama.aiursoft.com) says it audits every request and response, the [Inference Gateway docs](https://docs.inference-gateway.com) say there is no telemetry phoning home, and [AQBot’s site](https://app.aqbot.top) says provider keys are encrypted with a local master key. Read the maker’s documentation before you route private data through one.' },
      { q: 'Do these gateways work with Ollama and llama.cpp?', a: 'Many say so, and some name more backends. [GoModel’s site](https://gomodel.enterpilot.io) names Ollama, vLLM and LM Studio, and [Olla’s page](https://tensorfoundry.io/products/olla) names Ollama, LM Studio, vLLM, SGLang and llama.cpp. The table has no column for backends, so read the review and the maker’s page before you rely on one.' },
      { q: 'Which routers and gateways are free or open source?', a: 'The table gives every app a Price label (Free, Freemium or Paid) and a Licence label, so you can read down either column. Free does not always mean open source, and some open-source apps have paid or hosted tiers. The models behind a gateway can carry their own licences or fees.' },
      { q: 'Which router or gateway should I pick?', a: 'This guide compares kinds and has no ranking. To see how engines and model servers differ, read the [run and serve guide](/power-local-llm/local-llm-run-serve-compared) or the [list of local inference engines](/power-local-llm/best-local-inference-engines), and for a comparison that includes hosted gateways, see [LiteLLM vs OpenRouter vs Portkey](/local-llms/best-llm-api-gateway).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for multi-provider gateways: [LiteLLM](https://github.com/BerriAI/litellm) and its [Ollama documentation](https://docs.litellm.ai/docs/providers/ollama), [Bifrost](https://github.com/maximhq/bifrost), [GoModel](https://gomodel.enterpilot.io), [Inference Gateway](https://docs.inference-gateway.com).',
      'Maker pages checked for routers for your own model servers: [Olla](https://tensorfoundry.io/products/olla), [Marbor](https://marbor.in), [Aiursoft Ollama Gateway](https://ollama.aiursoft.com), [LLM Router](https://llm-router.cloud).',
      'Maker pages checked for local model swappers and launchers: [llama-swap](https://github.com/mostlygeek/llama-swap), [llamactl](https://github.com/lordmathis/llamactl), [LlamaStash](https://llamastash.dev), [Janus](https://adeptuscamini.com/janus.html).',
      'Maker pages checked for routers that pick a model for each request: [vLLM Semantic Router](https://github.com/vllm-project/semantic-router), [ClawRouter](https://github.com/BlockRunAI/ClawRouter), [Plano](https://github.com/katanemo/plano).',
      'Maker pages checked for API-management and cloud-native gateways: [Kong AI Gateway](https://developer.konghq.com/ai-gateway/), [Higress](https://github.com/alibaba/higress), [APIPark](https://apipark.com).',
      'Maker pages checked for agent and MCP gateways: [Obot](https://obot.ai), [agentgateway](https://agentgateway.dev), [ORBIT](https://github.com/schmitech/orbit).',
      'Maker pages checked for bridges and helpers for coding tools: [opencodex](https://opencodex.me), [AIClient-2-API](https://github.com/justlovemaki/AIClient-2-API), [Headroom](https://headroomlabs.ai).',
      'Maker pages checked for chat and workspace apps with a built-in gateway: [AQBot](https://app.aqbot.top), [DEEIX Chat](https://deeix.com).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local LLM Run and Serve Tools Compared](/power-local-llm/local-llm-run-serve-compared): the umbrella guide that compares inference engines, runtimes and gateways by attribute in one table; this guide covers only the layer in front of the engines and sorts it by kind and by how it routes, fails over and handles keys and logs.',
      '[Local AI Engines Compared](/local-llms/local-ai-engines-compared): the programs that load a model and compute the answer, which a router or gateway sits in front of.',
      '[Best Local Inference Engines](/power-local-llm/best-local-inference-engines): a separate list with its own picks for the engines behind a gateway, with lists for [Mac](/power-local-llm/best-local-inference-engines-for-mac) and [Windows](/power-local-llm/best-local-inference-engines-for-windows).',
      '[LiteLLM vs OpenRouter vs Portkey](/local-llms/best-llm-api-gateway): an article on choosing between a self-hosted and a hosted LLM gateway; this guide is a cross-app overview of local and hybrid apps with no verdicts.',
      '[llama.cpp vs Ollama vs vLLM](/local-llms/llamacpp-vs-ollama-vs-vllm): an article on three engines a gateway often sits in front of.',
      '[Local MCP Servers Compared](/power-local-llm/local-mcp-servers-compared): the same kind of comparison for MCP servers, clients and the gateways between them.',
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the same kind of comparison for the agents that call a model through a gateway.',
      '[Local AI Multi-Agent Orchestration Compared](/power-local-llm/local-ai-multi-agent-orchestration-compared): the same kind of comparison for the tools that run teams of agents.',
      '[Local AI Terminal Coding Agents Compared](/power-local-llm/local-ai-terminal-coding-agents-compared): the same kind of comparison for the coding agents that bridges and gateways serve.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['LLM gateways', 'LLM routers', 'Local AI'],
}

export const spec: GuideSpec = {
  slug: 'local-llm-routers-gateways-compared',
  theme: 'Overview & Reference',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['routers-gateways'], columns: ['interfaces'] },
  guideSlug: 'local-llm-run-serve-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
