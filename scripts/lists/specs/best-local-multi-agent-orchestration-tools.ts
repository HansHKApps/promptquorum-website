import type { ListSpec } from '../list-spec'
import { build } from '../list-build'
import { SRC } from './best-local-multi-agent-orchestration-tools/src'
import { copy as de } from './best-local-multi-agent-orchestration-tools/de'
import { copy as fr } from './best-local-multi-agent-orchestration-tools/fr'
import { copy as ja } from './best-local-multi-agent-orchestration-tools/ja'
import { copy as zh } from './best-local-multi-agent-orchestration-tools/zh'
import { copy as es } from './best-local-multi-agent-orchestration-tools/es'
import { copy as pt } from './best-local-multi-agent-orchestration-tools/pt'
import { copy as ar } from './best-local-multi-agent-orchestration-tools/ar'
import { copy as ko } from './best-local-multi-agent-orchestration-tools/ko'

// Multi-agent orchestration (2027-01-02). Question: "how do I run several AI agents together?"
export const en = build('en', SRC, {
  title: 'Best Local Multi-Agent Orchestration Tools: 6 Picks for Agent Teams',
  seo: 'Best Local Multi-Agent Orchestration Tools: 6 Picks',
  meta: 'Run teams of AI agents from your own computer: CrewAI, Open Multi-Agent, Agency Orchestrator, Paperclip, Archon and Eigent, compared by job and setup.',
  tw: 'Six tools for running several AI agents together, and which to pick for which job.',
  intro: 'Pick {app:crewai} to build agent teams in Python, {app:open-multi-agent} in TypeScript, {app:agency-orchestrator} for ready-made roles on a visual canvas, {app:paperclip} to manage agents with budgets and approvals, {app:archon} for repeatable coding workflows and {app:eigent} for a desktop agent team. The orchestrator can run on your computer while the model behind the agents does not, so check which model each agent calls. The table at the end lists all {N} reviewed apps in our directory that are tagged multi-agent orchestration.',
  audience: 'Developers and technical users who want several AI agents to share a task, run from their own computer or server',
  term: 'local multi-agent orchestration',
  kw: ['local multi-agent orchestration', 'multi-agent framework', 'crewai alternative', 'ai agent team local', 'multi-agent ollama', 'open source agent orchestrator', 'run multiple ai agents'],
  lead: '**The best local multi-agent tool depends on how you build: pick CrewAI for Python, Open Multi-Agent for TypeScript, Agency Orchestrator for a visual canvas and Paperclip to manage agents with budgets and approvals.**',
  q: 'What is the best local multi-agent orchestration tool?',
  a: 'CrewAI is our pick for Python teams, Open Multi-Agent for TypeScript, Agency Orchestrator for a visual canvas and Paperclip for managing agents. Archon suits repeatable coding workflows and Eigent a desktop agent team with local models.',
  one: 'CrewAI is for Python, Open Multi-Agent for TypeScript, Agency Orchestrator for a canvas, Paperclip for management, Archon for coding workflows and Eigent for the desktop.',
  plain: 'An orchestrator decides which AI agent does which step and passes the results from one agent to the next.',
  caveat: 'More agents mean more model calls, so set limits before long runs.',
  picks: [
    ['Agent Teams in Python', 'Developers writing Python', '**CrewAI is a free, MIT-licensed Python framework where you give agents roles and tasks and run them as a crew.** The [repository](https://github.com/crewAIInc/crewAI) has the setup and examples.', 'Decide about the platform: a paid hosted offer, CrewAI AMP, sits beside the open-source framework.'],
    ['Agent Teams in TypeScript', 'Developers working in TypeScript', '**Open Multi-Agent is a TypeScript library that coordinates several agents and offers approval gates.** Its [repository](https://github.com/open-multi-agent/open-multi-agent) explains how to use it.', 'Sandbox the shell tool: the [documentation](https://github.com/open-multi-agent/open-multi-agent/blob/main/docs/sandbox-and-shell.md) says it runs with the rights of the process.'],
    ['Ready-Made Roles on a Canvas', 'Starting without writing code', '**Agency Orchestrator is a free, Apache-2.0 tool with ready-made AI roles that you connect on a visual canvas.** It can use Ollama, according to its [repository](https://github.com/jnMetaCode/agency-orchestrator).', 'Test with your model first: the maker notes that a weak local model can do worse with several steps than with a single call.'],
    ['Managing Agents With Budgets', 'Overseeing agents that work for you', '**Paperclip is a free, MIT-licensed control plane for agents, with budgets and approvals.** The [repository](https://github.com/paperclipai/paperclip) shows how to start it with one command.', 'Bring your own agents and models: Paperclip ships no model, so costs follow whatever you connect.'],
    ['Repeatable Coding Workflows', 'Coding tasks you run again and again', '**Archon is an MIT-licensed tool that runs coding agents such as Claude Code, Codex or Pi through workflows written in YAML.** The [repository](https://github.com/coleam00/Archon) has the details.', 'Use a disposable environment: the [security page](https://archon.diy/reference/security/) says Claude runs without permission prompts, and a git worktree is not a sandbox.'],
    ['Desktop Agent Team', 'People who want an app window', '**Eigent is an Apache-2.0 desktop app in which a team of agents works on your tasks, with local model support.** The maker explains local models in its [documentation](https://www.eigent.ai/docs/local-model).', 'Check the account step first: the [quick start](https://www.eigent.ai/docs/quick-start) asks you to sign in, and running without an account means Docker and the source code.'],
  ],
  how: ['**Start with one agent.** Add more only where a step needs its own role.', '**Pick the interface:** library, canvas, web control plane or desktop app.', '**Limit what agents can do** before giving them shell or file access.', '**Watch cost and run time.** Every agent adds model calls.'],
  allTitle: 'All Multi-Agent Orchestration Tools in the Directory',
  allText: 'The table lists all {N} reviewed apps tagged multi-agent orchestration, in alphabetical order, including coding-agent managers.',
  mistakes: ['**Adding agents to fix a weak prompt.** One clear task often works better.', '**Giving every agent full shell access** on your main computer.', '**Assuming local means offline.** A cloud model receives the task text.'],
  faqs: [
    ['What is the best local multi-agent orchestration tool?', 'CrewAI for Python, Open Multi-Agent for TypeScript, Agency Orchestrator for a canvas and Paperclip for management. Archon and Eigent cover coding workflows and the desktop.'],
    ['Can multi-agent tools run on local models?', 'Several can, for example Agency Orchestrator with Ollama and Eigent with local models. Small models may struggle with long chains.'],
    ['Do I need to know how to code?', 'CrewAI and Open Multi-Agent are libraries for developers. Agency Orchestrator and Eigent offer a visual interface.'],
    ['Are they free?', 'The open-source versions can be used at no cost, but model calls to a paid provider cost money. Eigent also has paid plans.'],
    ['What is the difference between an agent framework and an orchestrator?', 'A framework is code you build agents with. An orchestrator coordinates who does what; several tools here are both.'],
    ['Is it safe to let agents run commands?', 'Only with limits. Use approvals, a container or a separate machine for anything that can change files.'],
  ],
  about: ['Multi-agent systems', 'AI agents', 'Local AI'],
  guides: ['[Local AI Multi-Agent Orchestration Compared](/power-local-llm/local-ai-multi-agent-orchestration-compared): types, licences and setups.', '[Best Local AI Agent Memory Tools](/power-local-llm/best-local-ai-agent-memory-tools): let agents remember between runs.'],
})

export const spec: ListSpec = {
  slug: 'best-local-multi-agent-orchestration-tools',
  theme: 'Local AI Agents & Tool Use',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['multi-agent-orchestration'] },
  guideSlug: 'local-ai-multi-agent-orchestration-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
