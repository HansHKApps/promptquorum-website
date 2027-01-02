import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-ai-agent-sandboxes/de'
import { copy as fr } from './best-local-ai-agent-sandboxes/fr'
import { copy as ja } from './best-local-ai-agent-sandboxes/ja'
import { copy as zh } from './best-local-ai-agent-sandboxes/zh'
import { copy as es } from './best-local-ai-agent-sandboxes/es'
import { copy as pt } from './best-local-ai-agent-sandboxes/pt'
import { copy as ar } from './best-local-ai-agent-sandboxes/ar'
import { copy as ko } from './best-local-ai-agent-sandboxes/ko'
import { spec as mac } from './best-local-rag-frameworks-for-mac'

// Tools that limit what an AI agent (or the tool servers it calls) can touch on your own machine.
// Facts per pick come from the apps' PromptQuorum reviews (read 2026-12-25 to 2027-01-02); upstream activity re-checked 2027-01-02.
export const en: ListCopy = {
  title: 'Best Local AI Agent Sandboxes: Clear Limits on Your Own Machine',
  seoTitle: 'Best Local AI Agent Sandboxes for Your Own Computer',
  metaDescription: 'Keep AI agents inside clear limits: nono, Agent Safehouse, sandboxd and ToolHive compared by platform, licence, isolation method and last update.',
  twitterDescription: 'Four tools that set limits for AI agents and their tool servers on your own machine, with platform, licence, isolation method and maker-stated limits.',
  intro: 'Four tools cover the main ways to set limits for an AI agent on your own machine: {app:nono}, {app:agent-safehouse}, {app:sandboxd} and {app:toolhive}. Two wrap the agent you already use, one runs agent jobs in containers, and one puts the tool servers an agent calls into containers. The table at the end lists all {N} entries on this list.',
  audience: 'People who let AI agents run commands or call tools on their own computer or server',
  readTime: '6 min read',
  primaryTerm: 'local AI agent sandbox',
  targetKeywords: ['ai agent sandbox', 'sandbox for ai agents', 'local ai sandbox', 'sandbox claude code mac', 'run coding agent in sandbox', 'mcp server container isolation', 'open source agent sandbox'],
  leadAnswerBlock: '**To fence in a coding agent you already use, start with nono on Mac or Linux, or Agent Safehouse on Mac.** For agent jobs in containers pick sandboxd, and for MCP tool servers pick ToolHive.',
  quickAnswer: {
    question: 'What is the best local sandbox for an AI agent?',
    answer: 'It depends on what you want to fence in. nono and Agent Safehouse wrap an existing agent, sandboxd runs agent jobs and app builds in containers, and ToolHive runs MCP servers in containers.',
    bullets: [
      'An agent on Mac or Linux with network rules and a key proxy: nono.',
      'A single script for Mac that starts from deny-all: Agent Safehouse.',
      'Agent jobs and app building in separate containers: sandboxd.',
      'MCP tool servers in containers: ToolHive.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Four tools that limit what AI agents and their tool servers can reach are picked by method, platform and licence.',
    plain: 'A sandbox is a fence around a program. You decide which folders, websites and keys it may use, and the operating system or a container enforces that. A sandbox limits damage; it does not make a risky agent safe, so read what each one leaves open.',
    items: [
      'Wrappers for the agent you already use: {app:nono} and {app:agent-safehouse}.',
      'Containers for agent jobs: {app:sandboxd}. Containers for tool servers: {app:toolhive}.',
      'Check the network default of any sandbox before you rely on it.',
      'PromptQuorum has not run or audited these tools.',
    ],
  },
  which: {
    title: 'Which Sandbox Fits Your Setup',
    text: 'Start with what you want to fence in.',
    items: [
      'A coding agent in your terminal on Linux: {app:nono}.',
      'A coding agent or desktop client on a Mac: {app:agent-safehouse} or {app:nono}.',
      'Scheduled agents and small app builds on a server: {app:sandboxd}.',
      'Third-party MCP servers for your AI client: {app:toolhive}.',
    ],
  },
  picks: [
    { slug: 'nono', role: 'Kernel-Enforced Rules for Files, Network and Keys', bestFor: 'Agents on Mac or Linux',
      why: '**nono is an Apache-2.0 sandbox that wraps a command and enforces file and network rules in the operating system kernel.** Its [documentation](https://github.com/nolabs-ai/nono) covers macOS, Linux and Windows through WSL2, a proxy that keeps API keys outside the sandbox, session logs and rollback of file changes.',
      skip: 'Keep in mind that the network is open until you add `--block-net` or a domain list, and that the [security model](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) says nono is not a virtual machine.' },
    { slug: 'agent-safehouse', role: 'One Script That Starts From Deny-All on Mac', bestFor: 'A light setup on Mac',
      why: '**Agent Safehouse is a free, Apache-2.0 script that runs coding agents inside a macOS sandbox which, according to [its site](https://agent-safehouse.dev), starts from deny-all.** It has profiles for Claude Code, Codex, OpenCode, Aider, Goose and Gemini CLI, and installs with Homebrew.',
      skip: 'Keep in mind that it is for macOS only, the network is open by default, and the [README](https://github.com/eugene1g/agent-safehouse) calls it a hardening layer rather than a perfect security boundary.' },
    { slug: 'sandboxd', role: 'Containers for Agent Jobs and App Builds', bestFor: 'A self-hosted agent server',
      why: '**sandboxd is an MIT-licensed engine that runs each agent job and each app in its own container on your machine, according to its [repository](https://github.com/tastyeffectco/sandboxd).** It adds a web console, scheduled agents and a proxy that adds model keys outside the sandbox.',
      skip: 'Keep in mind that it mounts the Docker socket, and that the project says API authentication is off by default, isolation is by containers and outbound network access is open.' },
    { slug: 'toolhive', role: 'Containers for the MCP Servers Agents Call', bestFor: 'Isolating tool servers',
      why: '**ToolHive is an Apache-2.0 tool from Stacklok that runs each MCP server in a container and connects it to your AI client.** Its [documentation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) says network isolation is on by default for local servers and covers HTTP and HTTPS traffic.',
      skip: 'Keep in mind that it fences the tool servers, not the agent itself, that it needs Docker, Podman or a similar runtime, and that, according to the [desktop app README](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry), error telemetry is on until you switch it off.' },
  ],
  table: { title: 'The Picks Side by Side', text: 'Platforms, price, licence and last update, read from each tool’s directory record.' },
  how: {
    title: 'How to Choose',
    items: [
      '**What gets fenced.** The agent itself, a whole agent job, or only the tool servers.',
      '**Network default.** Find out whether outbound traffic is blocked or open before you rely on it.',
      '**Keys.** Check whether the agent can read your API keys or only use them through a proxy.',
      '**Boundary.** Process rules and containers are lighter than a virtual machine and give a weaker boundary.',
    ],
  },
  all: { title: 'All {N} Sandbox Tools on This List', text: 'Directory entries tagged for sandboxing, plus ToolHive for tool servers. Entries with no recent update carry a warning.' },
  method: {
    title: 'How We Chose',
    content: [
      'A pick needs its own PromptQuorum review, a documented way to limit what an agent or its tools can reach on your own machine and an upstream update within the last three months. Picks are editorial choices for different jobs, not a measured ranking.',
      'The facts come from each tool’s review and the maker pages it links, read between 25 December 2026 and 2 January 2027. PromptQuorum did not run, attack or audit these tools, so it makes no claim about how strong any sandbox is.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Assuming the network is blocked.** Several tools allow outbound traffic until you restrict it.',
      '**Granting the whole home folder.** Open only the project folder the task needs.',
      '**Treating a sandbox as a guarantee.** It narrows what can go wrong; backups and review of changes still matter.',
      '**Exposing an agent server to the network without access control.** Turn on authentication first. This page is general information, not security advice.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      { q: 'Do I need a sandbox for a local model?', a: 'The sandbox is about what the agent can do, not where the model runs. An agent with a local model can still delete files or call websites.' },
      { q: 'Is a container as strong as a virtual machine?', a: 'No. A container shares the host kernel. A virtual machine with its own kernel is a stronger boundary.' },
      { q: 'Which of these work on Windows?', a: 'ToolHive has a Windows desktop app, sandboxd offers a Windows preview app, and nono runs through WSL2. Agent Safehouse is for macOS.' },
      { q: 'Are they free?', a: 'nono and Agent Safehouse are listed as free. sandboxd and ToolHive are listed as freemium, with paid offerings beside the open-source core.' },
      { q: 'Do these tools include an AI model?', a: 'nono and Agent Safehouse wrap an agent you already have. sandboxd and ToolHive connect to models or clients that you set up or choose.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the tools on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each tool’s review and the maker pages linked in its pick, read between 25 December 2026 and 2 January 2027.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI agents compared](/power-local-llm/local-ai-agents-compared): the agents you might want to fence in.',
      '[Best local terminal coding agents](/power-local-llm/best-local-terminal-coding-agents): coding agents that work in your terminal.',
      '[Best local MCP servers](/power-local-llm/best-local-mcp-servers): tool servers for your AI client.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['AI agents', 'Sandboxing', 'Local AI'],
  labels: mac.copy.en.labels,
}

export const spec: ListSpec = {
  slug: 'best-local-ai-agent-sandboxes',
  theme: 'Local AI Agents & Tool Use',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['sandboxing'], include: ['toolhive'] },
  guideSlug: 'local-ai-agents-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
