import type { ListSpec } from '../list-spec'
import { build } from '../list-build'
import { SRC } from './best-local-ai-agent-memory-tools/src'
import { copy as de } from './best-local-ai-agent-memory-tools/de'
import { copy as fr } from './best-local-ai-agent-memory-tools/fr'
import { copy as ja } from './best-local-ai-agent-memory-tools/ja'
import { copy as zh } from './best-local-ai-agent-memory-tools/zh'
import { copy as es } from './best-local-ai-agent-memory-tools/es'
import { copy as pt } from './best-local-ai-agent-memory-tools/pt'
import { copy as ar } from './best-local-ai-agent-memory-tools/ar'
import { copy as ko } from './best-local-ai-agent-memory-tools/ko'

// Agent memory (2027-01-02). Question: "which memory tool do I give my AI agent?"
export const en = build('en', SRC, {
  title: 'Best Local AI Agent Memory Tools: 6 Picks for Agents That Remember',
  seo: 'Best Local AI Agent Memory Tools: 6 Picks Compared',
  meta: 'Give AI agents memory you control: Basic Memory, Engram, Hindsight, Mem0, cognee and mcp-memory-service, compared by job, storage, licence and defaults.',
  tw: 'Six memory tools for AI agents that you can run yourself, and which to pick.',
  intro: 'Pick {app:basic-memory} for memory as Markdown files, {app:engram} for one shared store across coding agents, {app:hindsight} for a memory server, {app:mem0} to add memory to your own agent, {app:cognee} for a knowledge graph and {app:mcp-memory-service} for shared memory over MCP and REST. Where the memory is stored is only half of the privacy question: a cloud model that reads it receives it too. The table at the end lists all {N} reviewed apps in our directory that are tagged agent memory.',
  audience: 'Developers and agent users who want an AI assistant or agent to remember across sessions while keeping the store on their own machine',
  term: 'local ai agent memory',
  kw: ['local ai agent memory', 'mcp memory server', 'claude code memory', 'self-hosted agent memory', 'mem0 alternative', 'ai memory ollama', 'open source agent memory'],
  lead: '**The best local AI agent memory tool depends on how you work: pick Basic Memory for Markdown files you can read, Engram for coding agents and Hindsight for a self-hosted memory server with local models.**',
  q: 'What is the best local AI agent memory tool?',
  a: 'Basic Memory is our pick for readable Markdown memory, Engram for coding agents and Hindsight for a self-hosted server. Mem0 fits developers building their own agent, cognee builds a knowledge graph and mcp-memory-service shares memory over MCP and REST.',
  one: 'Basic Memory keeps Markdown, Engram serves coding agents, Hindsight runs a server, Mem0 is a library, cognee builds a graph and mcp-memory-service shares over MCP.',
  plain: 'An agent memory tool saves what an AI assistant learned so the next session can look it up instead of starting from zero.',
  caveat: 'A cloud model receives whatever memory the agent retrieves for it.',
  picks: [
    ['Memory as Markdown Files', 'Notes you can read and edit', '**Basic Memory keeps an AI assistant’s memory as Markdown files on your disk and serves them over MCP.** It builds a knowledge graph from links in the notes, according to its [repository](https://github.com/basicmachines-co/basic-memory).', 'Decide about updates first: the [README](https://github.com/basicmachines-co/basic-memory#readme) says uv and Homebrew installs update themselves by default. There is also a paid cloud.'],
    ['Shared Memory for Coding Agents', 'Several coding agents, one store', '**Engram gives coding agents one shared memory in a SQLite file on your computer, from a single Go program.** Its [repository](https://github.com/Gentleman-Programming/engram) has setup commands for Claude Code, Codex, OpenCode and others.', 'Treat saved items as visible to your model provider: the [privacy document](https://github.com/Gentleman-Programming/engram/blob/main/docs/privacy.md) says the connected agent may send memories to it.'],
    ['Self-Hosted Memory Server', 'A memory server with local models', '**Hindsight is a free, MIT-licensed memory server that turns what your agent sends into facts and returns them through an API, SDKs or MCP.** Its [documentation](https://hindsight.ai/oss/developer/configuration) covers Ollama, LM Studio and llama.cpp.', 'Turn authentication on: the configuration reference says it is off by default. Bind the ports to your own machine.'],
    ['Memory Layer for Your Own Agent', 'Adding memory to your own code', '**Mem0 is an Apache-2.0 memory layer you use as a library or as a self-hosted server.** The library can run with Ollama for both the model and the embeddings, according to its [repository](https://github.com/mem0ai/mem0); our review found no Ollama provider in the self-hosted server.', 'Configure it before use: the library defaults call OpenAI, and [telemetry](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) is on unless you set `MEM0_TELEMETRY=False`.'],
    ['Knowledge Graph Memory', 'Memory built from documents and code', '**cognee is a free, Apache-2.0 Python library that builds a self-hosted knowledge graph from your documents, code and conversations.** The [repository](https://github.com/topoteretes/cognee) explains the setup.', 'Check the model setting: by default it sends text to an external language model, so configure a local one if the text must stay with you.'],
    ['Shared Memory Over MCP and REST', 'One memory for several agents and apps', '**mcp-memory-service is a free, Apache-2.0 memory server that several agents can share over MCP and REST.** Its HTTP server listens on your own machine by default, according to the [repository](https://github.com/doobidoo/mcp-memory-service).', 'Install the current release and keep authentication on: the [security advisories](https://github.com/doobidoo/mcp-memory-service/security/advisories) include critical flaws in older versions.'],
  ],
  how: ['**Choose the shape:** readable files, a shared database, a server or a library.', '**Trace the text.** Find out which model reads the memory and where it runs.', '**Secure anything that listens on a port.**', '**Plan cleanup.** Wrong or outdated memories mislead later sessions.'],
  allTitle: 'All Agent Memory Tools in the Directory',
  allText: 'The table lists all {N} reviewed apps tagged agent memory, in alphabetical order, including session recorders and screen-memory apps.',
  mistakes: ['**Assuming local storage means private use.** A cloud model sees retrieved memories.', '**Saving secrets in memory.** Keep keys and passwords out.', '**Running a memory server without a login** on a shared network.'],
  faqs: [
    ['What is the best local AI agent memory tool?', 'Basic Memory for Markdown files, Engram for coding agents and Hindsight for a memory server. Mem0, cognee and mcp-memory-service cover libraries, graphs and shared access.'],
    ['Can agent memory run fully locally?', 'The store can stay local with all six. For the model, Hindsight, Mem0 and cognee can be set to a local one; check each review.'],
    ['Which one works with Claude Code?', 'Several do through MCP or setup commands, including Engram and Basic Memory. Claude Code itself uses a cloud model, which receives the retrieved memories.'],
    ['Are they free?', 'All six can be used at no cost when you run them yourself. Basic Memory and Mem0 also offer paid services.'],
    ['Is agent memory the same as RAG?', 'They overlap. RAG retrieves from documents you supply; memory also saves what happens in sessions.'],
    ['How do I delete a wrong memory?', 'It depends on the tool. Markdown-based memory can be edited as files; others use their interface or API.'],
  ],
  about: ['Agent memory', 'MCP', 'Local AI'],
  guides: ['[Local AI Agent Memory Compared](/power-local-llm/local-ai-agent-memory-compared): the kinds, storage and licences.', '[Best Local MCP Servers](/power-local-llm/best-local-mcp-servers): other tools agents can connect to.'],
})

export const spec: ListSpec = {
  slug: 'best-local-ai-agent-memory-tools',
  theme: 'Local AI Agents & Tool Use',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['agent-memory'] },
  guideSlug: 'local-ai-agent-memory-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
