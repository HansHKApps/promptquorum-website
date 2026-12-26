import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-mcp-servers-offline/de'
import { copy as fr } from './best-local-mcp-servers-offline/fr'
import { copy as ja } from './best-local-mcp-servers-offline/ja'
import { copy as zh } from './best-local-mcp-servers-offline/zh'
import { copy as es } from './best-local-mcp-servers-offline/es'
import { copy as pt } from './best-local-mcp-servers-offline/pt'
import { copy as ar } from './best-local-mcp-servers-offline/ar'
import { copy as ko } from './best-local-mcp-servers-offline/ko'

// Sub-list of best-local-mcp-servers (wave 3): "which MCP server runs without internet?"
// Picks chosen because the maker's own README or website says it runs on your machine without a web connection; each page names what still needs a first
// download or an optional network feature. Servers that call a web API are not offline and are left out. Each pick checked on the maker's own page on 2026-12-26.
// Uteke is listed as hybrid in the directory record (the maker also sells a hosted service), so it is added to the table with roundup.include.
export const en: ListCopy = {
  title: 'Best Offline MCP Servers: 8 Picks for Use Without an Internet Connection',
  seoTitle: 'Best Offline MCP Servers: 8 Picks Without Internet Access',
  metaDescription: 'Eight MCP servers whose makers describe offline use: XERJ, Uteke, Hippo Memory, Palace and more. What needs a first download, licence and last update.',
  twitterDescription: 'Which MCP servers run without internet? Eight picks whose makers describe offline use, with what needs a first download, licence and facts from the app records.',
  intro: 'Eight tools are picked here because their makers say, on their own README or website, that they run on your machine without an internet connection: {app:xerj}, {app:uteke}, {app:hippo-memory}, {app:palace}, {app:mcp-memory-service}, {app:total-agent-memory}, {app:screenmind} and {app:headroom}. Offline here means the server itself: most need a one-time model download while you are online, and the AI client you connect can still send data out. For the general choice by need, see the [list for every system](/power-local-llm/best-local-mcp-servers). Price, platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} reviewed apps tagged MCP servers and skills that the records list as running locally.',
  audience: 'People who want an MCP server for a local AI app or coding agent on a machine with little or no internet access, or who want to keep the server step off the network',
  readTime: '8 min read',
  primaryTerm: 'best offline mcp servers',
  targetKeywords: ['offline mcp server', 'mcp server without internet', 'best offline mcp servers', 'local mcp server offline', 'air-gapped mcp server', 'mcp memory server offline', 'offline mcp server ollama', 'mcp server no cloud'],
  leadAnswerBlock: '**Pick an MCP server whose maker documents offline use and download its model once while you are online: XERJ for documents, Uteke or Hippo Memory for memory, ScreenMind for screen history, Headroom for trimming context.** The client you connect decides whether text still goes to a hosted model.',
  quickAnswer: {
    question: 'What are the best offline MCP servers?',
    answer: 'No server is offline in every sense, so choose by what your AI tool must reach and check what still needs the network. These eight makers describe running on your machine without internet, mostly after a one-time model download, and each section names what still goes online.',
    bullets: [
      'Documents, logs and code: XERJ, with an air-gapped deployment recipe and an offline fallback embedder.',
      'Memory for coding agents: Uteke, Hippo Memory, Palace, mcp-memory-service or total-agent-memory; Hippo Memory also recalls with no model at all.',
      'Screen history: ScreenMind, after a download of several gigabytes. Trimming context: Headroom, with a zero-network switch.',
      'A server that calls a web API is not offline, so web search and browser servers are not in this list.',
      'Another system or condition: the [Mac list](/power-local-llm/best-local-mcp-servers-for-mac), the [Windows list](/power-local-llm/best-local-mcp-servers-for-windows) or the [Linux list](/power-local-llm/best-local-mcp-servers-for-linux).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight MCP servers whose makers describe running on your machine without internet are picked for what still needs a first download or an optional network feature, with price, platforms and licence read from each app’s directory record.',
    plain: 'MCP (Model Context Protocol) is an open standard that lets an AI app use outside tools and data, and an MCP server is the program that offers them. An offline MCP server runs on your machine and does its own work without a web connection, usually after a one-time download of its models. The AI app you connect to it is a separate piece, and a hosted model there still receives whatever the server returns.',
    items: [
      'Documents and logs: {app:xerj}, with an air-gapped deployment recipe and an offline fallback embedder.',
      'Memory: {app:uteke}, {app:hippo-memory}, {app:palace}, {app:mcp-memory-service} and {app:total-agent-memory}, which keep memories in a local store.',
      'Screen history: {app:screenmind}. Trimming context: {app:headroom}.',
      'Download models, embedders and runtimes while you are online, then test the server with the network switched off.',
      'The AI client you connect decides whether text still goes to a hosted model.',
    ],
  },
  which: {
    title: 'Which Server for Which Offline Need',
    text: '**Start with what the server must reach, then plan the one-time download it needs before the machine goes offline.** Each line names the tool to try first; the [list for every system](/power-local-llm/best-local-mcp-servers) covers the general choice by need.',
    items: [
      '**Documents, logs and code on a host without internet:** {app:xerj}, whose README links an air-gapped recipe and describes an offline lexical embedder as the fallback.',
      '**Memory for a coding agent, simplest start:** {app:uteke} in one binary with one model download, or {app:hippo-memory}, whose recall works on keyword matching alone with no model.',
      '**Memory with the smallest model download:** {app:palace}, whose README gives about 23 MB, against about 370 MB for {app:total-agent-memory}.',
      '**Memory you can run as a service on your own machine:** {app:mcp-memory-service}, which keeps SQLite as its default backend and binds its HTTP server to 127.0.0.1.',
      '**Screen history or trimming context:** {app:screenmind} for a searchable record of your screen, and {app:headroom} for shorter tool output, each with notes on what it still downloads.',
      '**Another system or condition:** the [Mac](/power-local-llm/best-local-mcp-servers-for-mac), [Windows](/power-local-llm/best-local-mcp-servers-for-windows) and [Linux](/power-local-llm/best-local-mcp-servers-for-linux) lists; for offline chat apps see [Best Offline Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-offline).',
    ],
  },
  picks: [
    {
      slug: 'xerj',
      role: 'Documents and Logs With an Air-Gapped Recipe',
      bestFor: 'Documents, logs and code',
      why: '**XERJ is an Apache-2.0 search engine in one static binary that indexes documents, logs and source code and offers an MCP server, and its README links an air-gapped deployment recipe.** According to its [README](https://github.com/xerj-org/xerj#readme), the neural embedding model of about 90 MB downloads once, the first time an index needs it, and with no network the node logs a warning and new indexes use an offline lexical embedder instead. For a host with no internet access the README says to stage the model files locally or start with `--embed-mode lexical`.',
      skip: 'Skip it if you want a stable release or only plain Apache-2.0 binaries: the README names a release candidate and says the optional XERJ-Query model crates in the release binaries are proprietary and off by default. The README says its `--insecure` flag turns off TLS and API-key sign-in and gives every caller superuser access, so it limits that mode to one user on a development machine.',
    },
    {
      slug: 'uteke',
      role: 'One Rust Binary That Says It Runs Offline',
      bestFor: 'Memory in one binary',
      why: '**Uteke is an Apache-2.0 memory engine in one Rust binary that serves MCP over stdio or HTTP, and its README says it runs offline with no API key.** According to the [README](https://github.com/codecoradev/uteke#readme), the first run downloads an embedding model of about 200 MB once, and the only network call afterwards is a daily release check that `UTEKE_NO_UPDATE_CHECK=1` switches off. The README adds that Uteke Cloud is a separate, optional hosted service that the engine in the repository does not call.',
      skip: 'Skip it if you want a product with no hosted option: the maker also offers Uteke Cloud, a hosted service that runs the same engine, and the directory lists Uteke as hybrid. The self-hosted binary is the offline route, and adding the Cloud connector to a client sends memories to that service.',
    },
    {
      slug: 'hippo-memory',
      role: 'Keyword Memory That Works Without a Model',
      bestFor: 'Memory with a no-model mode',
      why: '**Hippo Memory is an MIT-licensed memory tool for coding agents that keeps memories in SQLite on your machine and serves them over MCP.** According to its [README](https://github.com/kitfunso/hippo-memory#readme), recall works on BM25 alone, with no model and no network call, and the optional local embedder downloads its model of 87 MB from Hugging Face once. On a machine that cannot reach Hugging Face the README says to copy the model into a folder and set `HIPPO_MODEL_CACHE` to it.',
      skip: 'Skip it if you want nothing running in the background: `hippo init` schedules a daily run, as a crontab line on Linux and macOS or a scheduled task on Windows. The README says `hippo sleep` sends memory text to Anthropic when `ANTHROPIC_API_KEY` is set, or to the endpoint in `HIPPO_LLM_BASE_URL`, so leave both unset for an offline setup.',
    },
    {
      slug: 'palace',
      role: 'Small Model, One SQLite File',
      bestFor: 'Memory in one SQLite file',
      why: '**Palace is a memory tool for coding agents with an MIT-licensed engine that keeps everything in one SQLite file and runs `palace mcp` over stdio.** According to its [README](https://github.com/AncientiCe/palace-rs#readme), everything is local by default, network access is limited to the one-time model download from Hugging Face of about 23 MB and to your own Palace Server if you turn on remote mode, and there is no telemetry.',
      skip: 'Skip it on an older Linux or an Intel Mac: the README says the Linux binary needs glibc 2.39 or newer and macOS on Intel is not supported. Remote mode turns `palace mcp` into a bridge to a shared Palace Server, so leave it off for offline use.',
    },
    {
      slug: 'mcp-memory-service',
      role: 'Local ONNX Embeddings With Cloud Backends Left Off',
      bestFor: 'Memory with local embeddings',
      why: '**mcp-memory-service is a free, Apache-2.0 memory server that stores memories in SQLite and embeds them with a local ONNX model.** Its [website](https://mcpmemory.services) says the embeddings are offline and that the embedding model downloads once on first start. According to the [README](https://github.com/doobidoo/mcp-memory-service#readme), the `[sqlite]` extra installs the local model and the HTTP server binds to 127.0.0.1 by default.',
      skip: 'Skip it if you plan to sync across devices: the README lists Cloudflare and hybrid backends for that, which put memories in a cloud service, so keep the default SQLite backend for offline use. Without the `[sqlite]` extra the README says semantic search falls back to hash embeddings.',
    },
    {
      slug: 'total-agent-memory',
      role: 'Memory With a Default Path Free of Network Requests',
      bestFor: 'Memory with a local default path',
      why: '**total-agent-memory is a free, MIT-licensed memory server for coding agents that runs over MCP on stdio and keeps memories on your machine.** Its [website](https://totalmemory.dev) says the default save and search path makes no network requests and needs no API key, and the [README](https://github.com/vbcherepanov/total-agent-memory#readme) says the first start downloads about 370 MB of models. Setting `TAM_MODEL_CACHE` keeps those models in a folder you choose, such as `~/.tam/models`.',
      skip: 'Skip it if you need a small install: the first start downloads about 370 MB of models, and without the setting the README says fastembed keeps them in the system temp directory, which macOS clears from time to time. The Docker image serves MCP over HTTP only with a bearer token from `~/.tam/state/http-token`.',
    },
    {
      slug: 'screenmind',
      role: 'Local Screen Memory and Its Large First Download',
      bestFor: 'Searchable screen history',
      why: '**ScreenMind is a free, MIT-licensed app that captures your screen, analyses it with a local Gemma model and builds a searchable memory that clients can reach over MCP.** Its [README](https://github.com/ayushh0110/ScreenMind#readme) says all data stays on your machine and that the network is only used to download llama-server and models and for integrations you turn on. The first run installs about 2.5 GB of AI packages and downloads the model you pick in the app, so do that step while you are online.',
      skip: 'Skip it if you do not want your screen recorded: it captures what is on screen, which can include private messages and passwords, so check the blocked-apps setting and tell anyone whose data may appear. On Linux the README says the global hotkeys need root or membership in the `input` group.',
    },
    {
      slug: 'headroom',
      role: 'Context Trimming With a Zero-Network Switch',
      bestFor: 'Trimming context',
      why: '**Headroom is an Apache-2.0 tool that trims tool output and other context before it reaches a model, and `headroom mcp serve` offers that as an MCP server with compress, retrieve and stats tools.** According to its [README](https://github.com/headroomlabs-ai/headroom#readme), the Python library runs in-process with no API key, and setting `HEADROOM_OFFLINE=1` gives a zero-network run. The README also names huggingface.co and cdn.pyke.io as download hosts for its compression model and ONNX runtime, with `HF_HUB_OFFLINE=1` for models you pre-download.',
      skip: 'Skip it if you expect it to make a hosted model offline: it only trims context, so whatever model you connect still receives the trimmed text. The README says an anonymous beacon is on by default and `HEADROOM_OFFLINE=1`, `DO_NOT_TRACK=1` or `HEADROOM_BEACON=off` switch it off, and that the proxy checks PyPI for updates once a day unless `HEADROOM_UPDATE_CHECK=off`.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one app, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'How to Check That an MCP Server Works Offline',
    items: [
      '**Read the maker’s page for the claim and its limits.** Each pick has a README or website that says it runs on your machine without internet, and each section names what still needs the network, usually a first model download, an update check or an optional cloud feature.',
      '**Download models and runtimes while you are online.** The makers give sizes of about 23 MB (Palace), 87 MB (Hippo Memory’s model), 90 MB (XERJ), 200 MB (Uteke) and 370 MB (total-agent-memory), and ScreenMind needs several gigabytes, so run the first start with the network on.',
      '**Stage the files for a machine that will never be online.** XERJ’s README links an air-gapped recipe, Hippo Memory reads a model folder set with `HIPPO_MODEL_CACHE`, total-agent-memory keeps models where `TAM_MODEL_CACHE` points and Headroom accepts `HF_HUB_OFFLINE=1` for models you pre-download.',
      '**Switch the network off and repeat a save and a search.** A server that fails then needed something online that the README did not make obvious, so find it before you rely on the server.',
      '**Check the client as well as the server.** The Runs column shows Local or Hybrid for the app, but the AI client you connect can send what a server returns to a hosted model, so use a client with a local model if the whole chain must stay on your machine.',
      '**Keep HTTP modes on the loopback address.** The MCP security guidance recommends the stdio transport for local servers and an authorization token for HTTP; mcp-memory-service binds to 127.0.0.1 by default and total-agent-memory’s Docker image requires a bearer token.',
    ],
  },
  all: {
    title: 'All {N} Local MCP Servers and Skill Tools in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged MCP servers and skills and whose record says it runs locally; hybrid apps are left out, except Uteke, whose maker describes the self-hosted binary as running offline. A local record is not proof of offline use: the makers’ pages, linked in the picks, are the source. Apps whose main job is another one, such as chat clients and voice studios, are also left out.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the app itself; models an app downloads carry their own licences.',
      'A pick needs a statement on the maker’s own README or website that it runs on your machine without an internet connection, and the page names what still goes online. An MCP server that calls a web API or a hosted model is not offline, so servers such as web search or browser tools are left out. PromptQuorum did not benchmark these apps for this list, so it makes no claim about how well a server works or how fast it is.',
      'An app is only listed with its own PromptQuorum review. The picks cover different jobs and are not ranked against each other, and apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Installing a server without reading what it can reach.** A local MCP server acts with your account’s permissions, so one that reads files, runs commands or reaches accounts can change or expose whatever that account can reach; this is general information, not legal or security advice.',
      '**Taking “offline” to mean no network at all.** The picks name what can still go online: a first model download, an update check, or optional features such as Uteke Cloud, Hippo Memory’s `hippo sleep` with an API key, Palace remote mode and the Cloudflare backends of mcp-memory-service; read those notes before you rely on the label.',
      '**Trusting the server and forgetting the client.** A server on your machine can still hand its results to a hosted model through the AI client you connect, so offline use needs a client with a local model too.',
      '**Skipping the first download on a machine that will not be online again.** Palace, Uteke, total-agent-memory and ScreenMind fetch models on first use, so run that step first or stage the files as the makers describe.',
      '**Forgetting what a memory or screen tool records.** Screen and memory tools keep what you work on, which can include private messages, secrets and other people’s data; check what is stored, where, and how to delete it before you switch one on.',
      '**Leaving an HTTP mode open beyond localhost.** The MCP guidance advises an authorization token for HTTP modes, so keep servers on 127.0.0.1 or put your own sign-in in front, and use stdio where the client supports it.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best offline MCP server?', a: 'It depends on what your AI tool must reach: XERJ for documents and logs, Uteke, Hippo Memory, Palace, mcp-memory-service or total-agent-memory for memory, ScreenMind for screen history and Headroom for trimming context. Pick the one whose first download and optional network features you can accept, and test it with the network off.' },
      { q: 'Can an MCP server work without internet?', a: 'Yes, if it runs on your machine and its maker documents offline use, as the makers of these eight do. Most need a one-time model download while you are online, and the AI client you connect can still send data to a hosted model, so check both parts.' },
      { q: 'Why is a web search MCP server not on this list?', a: 'A server that calls a web API is not offline, because its main job needs the internet. The [web search MCP review](/power-local-llm/web-search-mcp-review) covers one such server; this list only includes servers whose makers describe running without a connection.' },
      { q: 'Which of these need a download before they work offline?', a: 'Most do. The makers give about 23 MB for Palace, 87 MB for Hippo Memory’s model, 90 MB for XERJ, 200 MB for Uteke and 370 MB for total-agent-memory, and ScreenMind needs about 2.5 GB of packages plus the model you choose. Hippo Memory’s keyword recall needs no model.' },
      { q: 'How do I use these servers on an air-gapped machine?', a: 'Download what the server needs on a connected machine and move it across by the route your rules allow. XERJ’s README links an air-gapped recipe, Hippo Memory reads a model folder set with `HIPPO_MODEL_CACHE`, total-agent-memory keeps models where `TAM_MODEL_CACHE` points and Headroom accepts `HF_HUB_OFFLINE=1`; then test with the network off.' },
      { q: 'Does an offline MCP server keep all my data on my machine?', a: 'Not by itself. The server may, but the client you connect can send its results to a hosted model, and some picks have optional features that call out, such as Hippo Memory’s `hippo sleep` with an API key, Uteke Cloud or Palace remote mode. Read each pick’s notes, and use a client with a local model for a fully local chain.' },
      { q: 'Do these servers work with a local model such as Ollama?', a: 'The model runs in the client you connect, not in the server, so choose a client that supports MCP and your local model; the [Ollama MCP setup guide](/power-local-llm/local-ai-agents-with-mcp) covers one route. That keeps the model step on your machine as well.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s official README, documentation or website, linked from its pick and from its PromptQuorum review.',
      '[MCP security best practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices): the risks of local servers, the stdio recommendation and the advice to restrict access.',
      '[mcpmemory.services](https://mcpmemory.services) and [totalmemory.dev](https://totalmemory.dev): the websites that state the offline behaviour of mcp-memory-service and total-agent-memory.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the guide that compares coding assistants, agent frameworks and workflow tools, where MCP servers and skills plug in.',
      '[Best MCP Servers and Skills for Local AI](/power-local-llm/best-local-mcp-servers): the parent list, with picks by what your AI tool needs to reach on any system.',
      '[Best MCP Servers for Mac](/power-local-llm/best-local-mcp-servers-for-mac), [for Windows](/power-local-llm/best-local-mcp-servers-for-windows) and [for Linux](/power-local-llm/best-local-mcp-servers-for-linux): the sibling lists for each system.',
      '[Best Offline Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps-offline): offline chat apps to pair with these servers.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents) and [Best Local Terminal Coding Agents](/power-local-llm/best-local-terminal-coding-agents): the agents and terminal tools that connect to these servers.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a setup guide for connecting a local model through MCP, and [MCP vs. API Explained](/local-llms/mcp-vs-api-explained) for the concept.',
      '[Web Search MCP Review](/power-local-llm/web-search-mcp-review): an example of an MCP server that needs the internet, and so is not offline.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['MCP servers', 'Offline AI', 'Local AI'],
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
  slug: 'best-local-mcp-servers-offline',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-mcp-servers',
  roundup: { cats: ['mcp-servers-skills'], localOnly: true, include: ['uteke'], exclude: ['loci-ai', 'yovoice'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
