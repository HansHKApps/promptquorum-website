import type { GuideCopy, GuideSpec } from '../guide-spec'
import { copy as de } from './local-ai-agent-memory-compared/de'
import { copy as fr } from './local-ai-agent-memory-compared/fr'
import { copy as ja } from './local-ai-agent-memory-compared/ja'
import { copy as zh } from './local-ai-agent-memory-compared/zh'
import { copy as es } from './local-ai-agent-memory-compared/es'
import { copy as pt } from './local-ai-agent-memory-compared/pt'
import { copy as ar } from './local-ai-agent-memory-compared/ar'
import { copy as ko } from './local-ai-agent-memory-compared/ko'

// Guide: memory for AI agents. Question answered: "what kinds of memory tools for AI agents exist and how do they differ?"
// There is no list page and there are no sub-lists for this topic, so the spec sets no listSlug; the guide has no picks and no ranking.
// The directory tag agent-memory is broad: MCP memory servers, session recorders, libraries and self-hosted services, knowledge-graph and
// context databases, Markdown file stores, assistants with memory built in and screen / call / meeting recorders all carry it, and a few apps
// carry it for a neighbouring job (lean-ctx trims context, songe fine-tunes an adapter, memex is a journal app); those three are named in the
// kinds text and stay in the table. About half of the tagged apps also carry mcp-servers-skills: local-mcp-servers-compared treats memory servers
// as one of its kinds, this guide is the deeper look at storage, read-back and model needs and links back to it.
export const en: GuideCopy = {
  title: 'Local AI Agent Memory Compared: Kinds, Storage and Licences',
  seoTitle: 'Local AI Agent Memory Compared: Kinds, Storage, Licences',
  metaDescription: 'Local AI agent memory compared by kind: MCP servers, session recorders, libraries, graphs and Markdown files. Storage, price, licence and where they run.',
  twitterDescription: 'Seven kinds of memory tools for AI agents and how they differ: where the memory is stored, how it is read back, which model it needs, platforms, price and licence.',
  intro: 'Agent memory tools keep what an AI agent or coding assistant learns outside the model, so a later session can pick it up again. The directory tag Agent memory holds more than memory layers: it also holds session recorders, assistants with memory built in, recorders of your screen and calls, and a few tools from a neighbouring job. This guide sorts the {N} reviewed apps that carry the tag into seven kinds and shows how they differ in where the memory is stored, how it is read back, which model it needs, how you connect it, platforms, price and licence. It does not rank them.',
  audience: 'People comparing memory tools for AI agents who first need to know which kind fits their setup: a shared memory for coding agents over MCP, a record of past sessions, a library for their own agent, a knowledge graph, plain Markdown files or an assistant with memory built in',
  readTime: '9 min read',
  primaryTerm: 'agent memory compared',
  targetKeywords: ['ai agent memory compared', 'agent memory comparison', 'ai agent memory alternatives', 'types of ai agent memory', 'open source agent memory', 'local ai agent memory', 'self-hosted agent memory', 'mcp memory server comparison'],
  leadAnswerBlock: '**The {N} apps tagged Agent memory fall into seven kinds: MCP memory servers, session recorders, libraries and self-hosted services, knowledge-graph and context databases, Markdown file stores, assistants with built-in memory, and screen or call recorders. They differ in storage, read-back, model needs, interface, licence and price.**',
  quickAnswer: {
    question: 'What kinds of memory tools for AI agents exist, and how do they differ?',
    answer: 'This guide sorts the apps into seven kinds, and the way the memory is kept and used decides the kind: a server an agent calls over MCP, a record of past sessions, a library or service for your own agent, a knowledge graph or context database, plain Markdown files, an assistant with memory built in, or a recorder of your screen and calls. Within a kind, apps differ in where the memory is stored, how it is read back, which model it needs and where that model runs, how you connect it, and price and licence.',
    bullets: [
      'Coding agents that should share one memory: MCP memory servers, session recorders and Markdown file stores.',
      'Your own agent in code: libraries and self-hosted services, and knowledge-graph or context databases.',
      'Memory as one part of an app: assistants with memory built in, and recorders of your screen, calls and meetings that agents can search.',
      'The table below lists {N} apps; this guide has no picks and no ranking.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Agent memory tools keep notes, facts or session history outside the model and give the relevant parts back to an agent later, so the useful comparison is first by kind and then by where the memory is stored, how it is read back, which model it needs, how you connect it, price and licence.',
    plain: 'Agent memory is a store that sits outside the model’s context window: an agent or a hook writes into it, and a later session reads the relevant parts back, so the agent does not start from zero. It is not the RAM or VRAM of your computer. “Local” means the app runs on your own computer; “Hybrid” means parts can use a cloud service or a hosted model, and many memory tools need a model of their own to write or search memories.',
    items: [
      'Seven kinds: MCP memory servers, session recorders and history tools, libraries and self-hosted services, knowledge-graph and context databases, Markdown file stores, assistants with memory built in, and recorders of your screen, calls and meetings.',
      'The directory’s Agent memory tag is broad: a few apps carry it for a neighbouring job, such as context trimming, adapter training and a journal app, and many memory servers also carry the MCP tag.',
      'The table shows {N} apps with price, licence, platforms, where they run (Local or Hybrid) and how you use them.',
      'A memory store can hold prompts, tool output and personal notes, so check where it is stored and what is sent to a model provider before you connect an agent.',
      'There is no ranking here and no list page of memory tools; the neighbouring guides under Related Reading compare agents, MCP servers and assistants.',
    ],
  },
  kinds: {
    title: 'Seven Kinds of Agent Memory Tools',
    text: 'The kinds below follow what each maker says its product is. One app can sit in more than one kind, and the example apps are clear cases, not a ranking. Three apps carry the tag for a neighbouring job and are in the table but not in the kinds: {app:lean-ctx} describes itself as a context gateway that selects what an AI reads, {app:songe} fine-tunes a local model from your agent’s conversations, and {app:memex} is a journal app for iPhone and Android.',
    items: [
      '**MCP memory servers for coding agents.** A program that an agent calls through MCP tools to save and look up notes, so one store can serve several agents on the same computer. The [Engram README](https://github.com/Gentleman-Programming/engram) names a local SQLite database with full-text search, and the [Memorix site](https://mem.rglens.com) names local SQLite with full-text retrieval that works without an LLM key. Examples: {app:engram}, {app:mcp-memory-service}, {app:total-agent-memory}, {app:memorix}.',
      '**Session recorders and history tools.** They capture what happened in your coding-agent sessions and make it searchable or hand it to later sessions, through hooks, a plugin or the agents’ own session files. The [claude-mem README](https://github.com/thedotmack/claude-mem) describes hooks that pass tool activity to a local worker, where an observer agent turns it into notes. The [SpecStory site](https://specstory.com) describes sessions saved as local Markdown files, and the [Wake site](https://wake.cool) describes a desktop app that indexes the agents’ session files. Examples: {app:claude-mem}, {app:specstory}, {app:wake}.',
      '**Libraries, SDKs and self-hosted memory services.** You call them from your own agent code or a REST API, and the service stores and searches the memories. Several need a model and an embedding provider that you configure, and the defaults differ: the [Mem0 README](https://github.com/mem0ai/mem0) names OpenAI models as defaults, while the [Hindsight README](https://github.com/vectorize-io/hindsight) lists local runtimes such as Ollama and LM Studio among its providers. Examples: {app:mem0}, {app:letta}, {app:hindsight}, {app:memos}.',
      '**Knowledge-graph and context databases.** They keep memory as linked facts or as a structured store instead of a flat list of notes, and agents read it back through graph or hybrid queries. The [Cognee README](https://github.com/topoteretes/cognee) describes turning documents, code and conversations into a self-hosted knowledge graph, the [Semantica site](https://getsemantica.ai) describes decisions stored as graph nodes linked to their sources, and the [OpenViking README](https://github.com/volcengine/OpenViking) describes one virtual filesystem for knowledge, memory and skills. Examples: {app:cognee}, {app:semantica}, {app:openviking}.',
      '**Markdown and file-based memory.** The memory is plain Markdown files that you can open and edit, usually with an index next to them. The [Basic Memory README](https://github.com/basicmachines-co/basic-memory) describes Markdown files on disk plus a local SQLite index, the [ReMe README](https://github.com/agentscope-ai/ReMe) describes Markdown files in a workspace folder, and the [EverOS site](https://evermind.ai/everos) says Markdown is the source of truth in the self-hosted version. Examples: {app:basic-memory}, {app:reme}, {app:everos}.',
      '**Assistants and desktop agents with memory built in.** Memory is one feature of an app that also chats, runs tasks or connects to your mail and tools, so you use the app and not a separate memory layer. The [Rowboat README](https://github.com/rowboatlabs/rowboat) describes a backlinked knowledge graph stored locally as plain Markdown, and the [Memmy site](https://memmy.bot) describes a desktop app that builds memory from the local conversation history of tools such as Cursor, Claude and Codex. Examples: {app:rowboat}, {app:memmy-agent}, {app:openhuman}, {app:row-bot}.',
      '**Screen, call and meeting recorders that agents can search.** They record what you see, say or hear on your computer and keep a searchable history that an agent can query, so the memory is about you and your work, not only about the agent’s own sessions. The [Screenpipe site](https://screenpipe.com) describes capture with a search index on your device, an MCP server and a local REST API, the [ReMynd site](https://remyndai.com) describes a searchable index of screen and calls that agents reach through an MCP server or a command line, and the [Minutes site](https://useminutes.app) describes meetings saved as local Markdown files with MCP tools. These tools record personal data, so read what each one captures before you turn it on. Examples: {app:screenpipe}, {app:remynd}, {app:minutes}.',
    ],
  },
  differ: {
    title: 'How Agent Memory Tools Differ',
    items: [
      '**Who writes the memory.** In some tools the agent saves notes itself through MCP tools, in others hooks capture prompts and tool output automatically, and in others a model extracts facts from conversations. The [Total Agent Memory site](https://totalmemory.dev) describes hooks that capture prompts, tool use and session end in Claude Code, and the [claude-mem README](https://github.com/thedotmack/claude-mem) describes an observer agent that turns tool activity into notes. Automatic capture can record sensitive text, so check what a hook writes to disk.',
      '**Where the memory is stored.** The Runs column describes the app, and storage is a separate question: a local SQLite file (the [Engram README](https://github.com/Gentleman-Programming/engram)), Markdown files with a local index (the [Basic Memory README](https://github.com/basicmachines-co/basic-memory)), a database server such as PostgreSQL with pgvector (the [Hindsight README](https://github.com/vectorize-io/hindsight)) or Neo4j and Qdrant for the self-hosted version of [MemOS](https://github.com/MemTensor/MemOS), or a hosted service. Several makers offer a hosted option next to the open-source one, for example [Letta](https://github.com/letta-ai/letta) with Letta Cloud and Mem0 with its Cloud Platform.',
      '**How the memory is read back.** Makers describe keyword search (the Engram README names SQLite full-text search, and the [ReMe README](https://github.com/agentscope-ai/ReMe) names BM25 as the default), vector or hybrid search (the [mcp-memory-service README](https://github.com/doobidoo/mcp-memory-service) combines vector and BM25 search), graph links (the Hindsight README lists graph search among four parallel searches) and tiered summaries (the [OpenViking README](https://github.com/volcengine/OpenViking) describes one-sentence, overview and full-content tiers). The table has no column for this, so check the maker’s page.',
      '**Which model it needs and where it runs.** Writing and searching memories often needs a model for extraction, summaries or embeddings, and that model is separate from the one your agent uses. The Total Agent Memory site says its default recall path makes no LLM calls, the [Mem0 README](https://github.com/mem0ai/mem0) names OpenAI models as defaults, and the [Captain Memo site](https://captain-memo.ispcq.com) describes a summarizer and an embedder whose recommended setup is hosted, with local models as an option. Where that model runs decides what is sent away, which the Runs column cannot show.',
      '**How you connect it.** The Interface column shows command-line interface, plugin or extension, library or SDK, web UI or desktop app. Memory servers usually connect through MCP, as the mcp-memory-service README describes, some add hooks or a REST API, libraries are called from your own code, and assistants have a window of their own. Roughly half of the apps in the table also carry the MCP servers and skills tag, so the [MCP servers comparison](/power-local-llm/local-mcp-servers-compared) covers the protocol side.',
      '**What is recorded, shared and sent.** Memory can be kept per user, per agent, per session or per project, and some tools share one store between agents. The [EverOS site](https://evermind.ai/everos) describes filters by user, agent and session, the claude-mem README says usage analytics, identified by a random install ID, are on by default and can be turned off, and the Wake site describes its only network request as an update check that you trigger. Defaults like these differ between tools, so read the maker’s own statements before you connect an agent.',
      '**Platforms, price, licence and last update.** Most apps list Mac, Windows and Linux, many add self-hosted, and a few are phone apps. Each app is labelled Free, Freemium or Paid and has a licence label; licences in the table range from MIT and Apache-2.0 to AGPL-3.0 and proprietary, and some labels name different licences for different parts. Reviews state the last update date where one is recorded, and the directory shows a warning on apps with no update for more than three months.',
    ],
  },
  table: {
    title: 'All {N} Agent Memory Apps in One Table',
    text: 'This table lists every app with a PromptQuorum review that carries the Agent memory tag, including memory servers, libraries, assistants, recorders and a few apps whose main job is a neighbouring one. The rows come from the directory records and fill themselves, so new apps appear without a manual edit. Click a name to open its review, and read down a column to compare one fact; PromptQuorum has not run speed or accuracy comparisons on these apps, and the table does not say how well any app remembers.',
  },
  read: {
    title: 'How to Read the Table',
    items: [
      '**Price:** Free, Freemium or Paid. Freemium means a free tier or core with limits or paid extras; the review says what the limits are.',
      '**Licence:** the licence label of the app itself, for example MIT, Apache-2.0, AGPL-3.0 or Proprietary. A label can carry a note, and long labels are cut with an ellipsis, so open the review for the full terms; models an app downloads or calls can carry their own licences.',
      '**Platforms:** the systems the app is listed for, such as macOS, Windows, Linux, iOS, Android, Web or Self-hosted.',
      '**Runs:** Local means the app and any model it uses run on your own device. Hybrid means parts can use a cloud service or a remote model server; for a memory tool that can be the model that writes memories, the embeddings or an optional sync, and the review says which parts and whether you can switch them off.',
      '**Interface:** how you use the app, such as Desktop app, Mobile app, Command-line interface, Web UI, Library / SDK or Plugin / extension. Several apps list more than one.',
      '**A dash (—)** means the maker’s own documentation does not say, not that the feature is missing.',
    ],
  },
  limits: {
    title: 'What This Guide Cannot Tell You',
    items: [
      'It does not rank the apps or pick one: it shows what exists, not which memory tool suits your agent. There is no list page of memory tools; the neighbouring guides under Related Reading compare agents, MCP servers and assistants.',
      'It makes no claim about how well any tool remembers, how fast it answers or how accurate its recall is. The table is built from directory records, not from measurements, and PromptQuorum has not run speed or accuracy comparisons on these apps.',
      'It does not say which agent works with which memory tool. Support depends on the connection (MCP, hooks, plugin or API) and on each agent, so check the maker’s page and your agent’s documentation before you connect them.',
      'A memory store can hold prompts, tool output, file contents and personal notes, and a recorder can hold what is on your screen or said on your calls. Check where the data is stored, whether a model provider or a sync service receives it, how to delete it and whether other people’s data is involved, and give an agent only the memory it needs.',
      'Facts change. Prices, licences, platforms, defaults and features change with new releases, so check the maker’s page before you install or pay. This guide is general information, not legal or security advice.',
    ],
  },
  method: {
    title: 'How This Guide Was Made',
    content: [
      'The kinds follow what each maker says its product is, on its own website, README or documentation. Every example app was checked against its maker’s page; the pages are linked in the text and under Sources.',
      'Price, licence, platforms, where the work runs and how you use the app are stored once, in each app’s directory record. The table reads them from there instead of repeating them by hand. A licence named here covers the app itself; models an app downloads or calls carry their own licences.',
      'Statements about storage, read-back, defaults, analytics and what is sent to a model provider are the makers’ own descriptions, linked where they appear; PromptQuorum has not audited the code or the network traffic of these apps. PromptQuorum has not run speed or accuracy comparisons on these apps and does not rank them. Cloud-only and archived apps are left out, and an app with no dated update is shown without a date, never as “no update”.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What kinds of agent memory tools exist?', a: 'There are seven kinds in the directory: MCP memory servers, session recorders and history tools, libraries and self-hosted memory services, knowledge-graph and context databases, Markdown file stores, assistants with memory built in, and recorders of your screen, calls and meetings. Many apps cover more than one, so use the kinds section as a map, not as a strict sorting. A few apps with the tag, such as {app:lean-ctx}, {app:songe} and {app:memex}, do a neighbouring job.' },
      { q: 'How is agent memory different from the context window and from RAG?', a: 'The context window is the text a model sees in one request. A memory tool stores what the agent learns outside the model and puts relevant parts back into later requests, and the [Letta documentation](https://docs.letta.com/guides/agents/memory) describes memory blocks that sit in the context while the full state is persisted in a database. RAG searches a collection of documents and adds passages to the prompt, while memory tools store what the agent itself saw or decided; the [list of local RAG tools](/local-llms/best-local-rag-tools) covers the document side.' },
      { q: 'Where is agent memory stored, locally or in the cloud?', a: 'Both exist, and the Runs column shows Local or Hybrid for each app. Makers describe a local SQLite file ([Engram](https://github.com/Gentleman-Programming/engram)), Markdown files ([Basic Memory](https://github.com/basicmachines-co/basic-memory)), a database server you run ([Hindsight](https://github.com/vectorize-io/hindsight)) or a hosted service ([Mem0](https://github.com/mem0ai/mem0) offers a Cloud Platform), and many tools offer more than one. Even a local store returns its results to an agent that may pass them to a hosted model, so read the review and your agent’s settings.' },
      { q: 'Do agent memory tools work with a local model such as Ollama?', a: 'Some do, for the model that writes and searches the memories, and that is a separate choice from the model your agent uses. The [Hindsight README](https://github.com/vectorize-io/hindsight) lists Ollama, LM Studio and llama.cpp among its model providers, the [Cognee README](https://github.com/topoteretes/cognee) lists Ollama among supported providers and describes a local embedding model when no key is set, and the [Mem0 README](https://github.com/mem0ai/mem0) names OpenAI models as defaults. Check each maker’s page for the exact setup.' },
      { q: 'Can several agents share one memory?', a: 'Some tools are built for it. The [Captain Memo site](https://captain-memo.ispcq.com) describes one shared memory for Claude Code, Codex, Gemini CLI and other agents, and the [Engram README](https://github.com/Gentleman-Programming/engram) describes an agent-agnostic program with one local database and an MCP server. What one agent writes, another can read, so keep separate stores or scopes for work you do not want to mix.' },
      { q: 'Is it safe to give an agent a memory store?', a: 'Not automatically. A memory store can hold prompts, tool output, file contents and personal notes, and hooks can write them to disk without asking each time; the [Total Agent Memory site](https://totalmemory.dev) describes hooks that capture prompts, tool use and session end. Check where the data is stored, whether a model provider or a sync service receives it, how defaults such as analytics are set (the [claude-mem README](https://github.com/thedotmack/claude-mem) says usage analytics, identified by a random install ID, are on by default) and how to delete a memory. This guide is general information, not legal or security advice, and it is not an audit of any app.' },
      { q: 'Is an MCP memory server the same as agent memory?', a: 'An MCP memory server is one kind of agent memory tool: the agent reaches the store through MCP tools. Others connect through hooks, a plugin, a REST API or a library, and some apps keep memory as one feature of an assistant. Roughly half of the apps in the table also carry the MCP servers and skills tag, and the [MCP servers comparison](/power-local-llm/local-mcp-servers-compared) covers that side.' },
      { q: 'Does this guide cover RAM and VRAM for local models?', a: 'No. “Memory” here means what an agent remembers between sessions, not the RAM or unified memory of your computer. For the hardware side, read [how much unified memory a local LLM needs](/local-llms/how-much-unified-memory-for-local-llm).' },
      { q: 'Which agent memory tool should I pick?', a: 'This guide compares kinds and has no ranking, and there is no list page of memory tools. Start from the kind that matches your setup (a coding agent that speaks MCP, your own agent code, Markdown files you can open, or an assistant app), then compare storage, read-back, model needs, licence and last update in the table. For picks among neighbouring tools, see the [list of MCP servers and skills for local AI](/power-local-llm/best-local-mcp-servers) and the [list of local AI agents](/power-local-llm/best-local-ai-agents).' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      '[PromptQuorum local AI app directory](/directory): the records behind price, licence, platforms, Runs and Interface for every app in the table.',
      'Maker pages checked for MCP memory servers: [Engram](https://github.com/Gentleman-Programming/engram), [mcp-memory-service](https://github.com/doobidoo/mcp-memory-service), [Total Agent Memory](https://totalmemory.dev), [Memorix](https://mem.rglens.com).',
      'Maker pages checked for session recorders and history tools: [claude-mem](https://github.com/thedotmack/claude-mem), [SpecStory](https://specstory.com), [Wake](https://wake.cool), [Captain Memo](https://captain-memo.ispcq.com).',
      'Maker pages checked for libraries, SDKs and self-hosted memory services: [Mem0](https://github.com/mem0ai/mem0), [Letta](https://github.com/letta-ai/letta) and its [memory documentation](https://docs.letta.com/guides/agents/memory), [Hindsight](https://github.com/vectorize-io/hindsight), [MemOS](https://github.com/MemTensor/MemOS).',
      'Maker pages checked for knowledge-graph and context databases: [Cognee](https://github.com/topoteretes/cognee), [Semantica](https://getsemantica.ai), [OpenViking](https://github.com/volcengine/OpenViking).',
      'Maker pages checked for Markdown and file-based memory: [Basic Memory](https://github.com/basicmachines-co/basic-memory), [ReMe](https://github.com/agentscope-ai/ReMe), [EverOS](https://evermind.ai/everos).',
      'Maker pages checked for assistants and desktop agents with memory built in: [Rowboat](https://github.com/rowboatlabs/rowboat), [Memmy](https://memmy.bot), [OpenHuman](https://tinyhumans.ai/openhuman), [Row-Bot](https://row-bot.ai).',
      'Maker pages checked for recorders: [Screenpipe](https://screenpipe.com), [ReMynd](https://remyndai.com), [Minutes](https://useminutes.app); and for the apps with a neighbouring job: [LeanCTX](https://leanctx.com), [Songe](https://souslabs.ai/songe), [Memex](https://memexlab.ai).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local MCP Servers Compared](/power-local-llm/local-mcp-servers-compared): the same kind of comparison for the MCP side; it treats memory servers as one of seven kinds, while this guide looks at how memory is stored and read back.',
      '[Local AI Agents Compared](/power-local-llm/local-ai-agents-compared): the same kind of comparison for the agents that use these memory tools.',
      '[Local AI Multi-Agent Orchestration Compared](/power-local-llm/local-ai-multi-agent-orchestration-compared): the same kind of comparison for teams of agents, where a shared memory matters.',
      '[Local AI Personal Assistants Compared](/power-local-llm/local-ai-personal-assistants-compared): the assistants that keep memory as one feature among others.',
      '[Local Coding Assistants, Agents & Workflow Tools Compared](/power-local-llm/local-llm-code-development-compared): the umbrella guide that compares coding assistants, agent frameworks and workflow tools.',
      '[Best MCP Servers and Skills for Local AI](/power-local-llm/best-local-mcp-servers): the list with eight picks and reasons for MCP servers, which include memory servers; this guide has no picks.',
      '[Best Local AI Agents](/power-local-llm/best-local-ai-agents): the list with eight picks and reasons for agents.',
      '[Best Local RAG Tools](/local-llms/best-local-rag-tools): the list for the document-search side of local retrieval.',
      '[Ollama MCP Setup: Connect Local Models to Files, Databases and APIs](/power-local-llm/local-ai-agents-with-mcp): a step-by-step setup for one local model and MCP tools.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['AI agent memory', 'Model Context Protocol', 'Long-term memory for AI agents'],
}

export const spec: GuideSpec = {
  slug: 'local-ai-agent-memory-compared',
  theme: 'Coding Assistants',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['agent-memory'], columns: ['interfaces'] },
  guideSlug: 'local-llm-code-development-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
