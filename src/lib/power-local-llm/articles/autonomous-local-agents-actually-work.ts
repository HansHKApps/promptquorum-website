// Power Local LLM — Local AI Agents in 2026: Which Stack Fits Which Job
// Slug: autonomous-local-agents-actually-work
// All 9 languages (en/es/fr/ja/de/zh/pt/ar/ko) have full content blocks.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Local AI Agents in 2026: Which Stack Fits Which Job',
    seoTitle: 'Local AI Agents 2026: Cline, LangGraph, CrewAI and More',
    intro:
      'Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2 and AutoGPT can all drive a local model through multi-step work, in very different ways. This guide is based on each project\'s repository and documentation. We have not run a test of these agents, so it gives no success rates.',
    metaDescription:
      'Local AI agent stacks compared by how you steer them and their project status: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
    twitterDescription:
      'Which local AI agent stack fits your job? A documentation-based guide to control, approvals and project status.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'Developers and technical operators choosing a local AI agent stack.',
    readTime: '8 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'local ai agents 2026',
      'autonomous agents reality check',
      'cline vs autogpt local',
      'best local agent framework',
      'do ai agents actually work',
      'local llm agent comparison',
    ],
    leadAnswerBlock:
      '**Our editorial pick: Cline with Ollama for coding work, a developer-defined pipeline (LangGraph or CrewAI Flows) for fixed business steps, and no agent left unattended with access to anything you cannot restore.** These picks rest on documented features, not on our own tests.',
    quickAnswerTop: {
      en: {
        question: 'Do local AI agents work in 2026?',
        answer: 'They can handle bounded, supervised jobs. How far you can trust one depends on the model, the context length, the approval controls and whether you can check the result. **For coding, start with Cline and Ollama.**',
        bullets: [
          'Cline asks for approval between steps unless you allow-list tools.',
          'LangGraph and CrewAI Flows suit pipelines where you define the steps.',
          'Continue.dev is read-only and no longer maintained.',
          'Errors compound over steps, so keep runs short and check the result.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Stack Overview',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: 'Multi-Agent Frameworks',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: 'Reliability',
        anchor: '#guardrails',
      },
      {
        label: 'Tasks to Keep From Agents',
        anchor: '#never-trust',
      },
      {
        label: 'Pick Your Stack',
        anchor: '#decision',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'The slide deck below covers: how eight local AI agent stacks differ, their project status and editorial picks by job. Download the PDF for reference.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Coding:** Cline with a tool-calling model such as Qwen3-Coder 30B is our editorial pick.',
          '**Fixed pipelines:** LangGraph or CrewAI Flows let you define the control flow yourself.',
          '**Status matters:** Continue.dev is read-only, MetaGPT has been quiet for months and Microsoft AutoGen is archived.',
          '**Supervision:** approve writes and shell commands by hand and read the diff.',
          '**No benchmark here:** we give no success rates because we have not measured any.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: 'How Do the Local Agent Stacks Differ?',
        content: 'Type, how you steer it and project status, from each project\'s repository and documentation.',
        columns: [
          'Stack',
          'Type',
          'How you steer it',
          'Status',
        ],
        rows: [
          {
            Stack: 'Cline',
            Type: 'VS Code coding agent',
            'How you steer it': 'Approvals and allow-lists',
            Status: 'v4.1.28, Nov 2026',
          },
          {
            Stack: 'Continue.dev',
            Type: 'IDE agent mode',
            'How you steer it': 'Tool permissions',
            Status: 'Read-only',
          },
          {
            Stack: 'LangGraph',
            Type: 'Orchestration library',
            'How you steer it': 'Graph you write',
            Status: 'Release Dec 2026',
          },
          {
            Stack: 'Open Interpreter',
            Type: 'Terminal coding agent',
            'How you steer it': 'Sandbox modes',
            Status: 'Rebuilt in Rust',
          },
          {
            Stack: 'MetaGPT',
            Type: 'Multi-agent framework',
            'How you steer it': 'Role definitions',
            Status: 'v0.8.1, April 2024',
          },
          {
            Stack: 'CrewAI',
            Type: 'Multi-agent framework',
            'How you steer it': 'Crews or Flows',
            Status: 'Release Dec 2026',
          },
          {
            Stack: 'AG2',
            Type: 'Multi-agent framework',
            'How you steer it': 'Agents defined in code',
            Status: 'v1.0, July 2026',
          },
          {
            Stack: 'AutoGPT classic',
            Type: 'Goal-driven agent',
            'How you steer it': 'Goal, then a loop',
            Status: 'Maintenance only',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama: Our Pick for Coding',
        content: '[Cline](https://github.com/cline/cline) is a VS Code extension. The model proposes a plan in Plan mode and carries it out in Act mode with tools for reading, searching, editing and running commands, asking for approval unless a tool is on your allow-list. Since version 4 it runs on the Cline SDK, so tool names differ from older guides. For agents and coding tools, [Ollama recommends](https://docs.ollama.com/context-length) at least 64,000 tokens of context. Auto-approve read tools only.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev: Installs, but No Longer Maintained',
        content: 'Continue joined Cursor. The [continuedev/continue](https://github.com/continuedev/continue) repository is read-only and the final 2.0.0 release (19 June 2026) is Apache 2.0. Expect no further bug or security fixes, so start new setups with another tool.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph: When You Define the Steps',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) is an orchestration library: you write nodes and edges, and you can pause a run for human approval with interrupts. That gives control, but you build and test the graph yourself. It suits server-side workflows with a fixed set of tools.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter: Check Which Tool You Get',
        content: 'The [Open Interpreter](https://github.com/openinterpreter/openinterpreter) repository now ships a Rust coding agent forked from OpenAI Codex, with read-only and workspace-write sandbox modes. Older guides describe the earlier Python tool that ran code after asking for confirmation. Never turn confirmations or the sandbox off on a machine with data you care about.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'Multi-Agent Frameworks: MetaGPT, CrewAI, AG2',
        content: '**Multi-agent frameworks split a job across roles, which adds hand-offs to check.** Start with one agent and add roles only when a step really needs them.',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT) simulates a software team. Its last release is v0.8.1 (April 2024), so check activity before relying on it.',
          '[CrewAI](https://docs.crewai.com/) offers Crews, where agents decide how to work together, and Flows, where you define the sequence.',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0 (July 2026) changed the API; the classic `autogen` API is now AG2 Classic in maintenance mode.',
          'Microsoft\'s [AutoGen](https://github.com/microsoft/autogen) repository is archived; Microsoft points new users to Agent Framework.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT: Classic Agent Versus Platform',
        content: 'The original loop, where you give a goal and the agent plans and acts, lives in the `classic/` folder and gets maintenance rather than new features. Current development is in the hosted AutoGPT Platform (v0.12.3, 9 December 2026). See our [AutoGPT review](/power-local-llm/autogpt-local-review).',
      },
      guardrails: {
        id: 'guardrails',
        title: 'How to Make Multi-Step Local Agent Runs More Reliable',
        content:
          '**Errors compound: if each step succeeded 95% of the time and failures were independent, 5 steps would finish about 77% of the time and 10 steps about 60%.** Shorter runs and hard checks help more than longer prompts.',
        items: [
          '**Set the context length on purpose.** Ollama picks a default from your VRAM: 4K below 24 GiB, 32K from 24 to 48 GiB, 256K at 48 GiB or more. It recommends at least 64,000 tokens for agents and coding tools.',
          '**Cap loops.** Stop the run when the same tool is called with the same arguments three times in a row.',
          '**Check the effect, not the claim.** Read the git diff or run the tests; an agent can report success without having changed anything.',
          '**Validate tool arguments.** Reject a call that does not match the schema and send the error back to the model.',
          '**Split long jobs.** Commit after each sub-task, so a bad step costs one revert instead of the whole session.',
          'For choosing the model underneath, see [Best Local Models for Tool Calling](/power-local-llm/best-local-models-tool-calling).',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: 'Tasks You Should Never Trust an Agent With',
        content:
          '**Some tasks are agent-incompatible regardless of the harness.** Recognise them before you waste an afternoon configuring approval rules.',
        items: [
          '**Production database writes.** A model that emits a confident `DELETE FROM users WHERE active = false` query against a real table is the incident this article exists to prevent. Run database tools with read-only roles by default; spin up a separate writable role only for tasks that explicitly need it, and only for the duration of those tasks.',
          '**Anything with money or auth.** Payment APIs, OAuth token issuance, account creation, role/permission changes. The cost of one bad call is unbounded; the upside of automation is small.',
          '**Long-horizon planning past 8–10 steps.** Agents drift on long horizons. The right pattern is "model proposes a plan, human approves the plan, model executes the plan one step at a time" — not "model plans and executes a 25-step task autonomously".',
          '**Tasks where you cannot verify success quickly.** A scrape-and-summarize task you can read in 2 minutes is a good fit. A "research this market and produce a report" task you cannot fact-check in under an hour is not — you will trust the report because verifying it costs more than rewriting it.',
          '**Anything that touches files you do not back up.** Sandbox the filesystem server to a single workspace directory. Treat the workspace as disposable. If the agent can reach files outside the workspace, you have configured the agent wrong.',
          '**Multi-tenant or shared infrastructure.** Local agents are personal-machine tools in 2026. Shared CI runners, multi-tenant databases, and shared cloud accounts are the wrong attack surface for an unsupervised agent loop.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Pick Your Stack',
        content: 'Editorial picks based on documented features.',
        columns: [
          'Your situation',
          'Pick',
        ],
        rows: [
          {
            'Your situation': 'Coding tasks inside VS Code',
            Pick: 'Cline with Ollama',
          },
          {
            'Your situation': 'A workflow with fixed tools and steps',
            Pick: 'LangGraph or CrewAI Flows',
          },
          {
            'Your situation': 'Terminal coding agent with a sandbox',
            Pick: 'Open Interpreter',
          },
          {
            'Your situation': 'Experimenting with role-based teams',
            Pick: 'CrewAI Crews or AG2',
          },
          {
            'Your situation': 'Unattended work overnight',
            Pick: 'Do not rely on it yet',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which local AI agent should I start with?',
            a: 'For coding, our editorial pick is Cline with Ollama and a tool-calling model. Keep approvals on.',
          },
          {
            q: 'Can a local agent run unattended?',
            a: 'We do not recommend it for anything that writes, deletes or spends. Errors compound over steps, and you need to check the result.',
          },
          {
            q: 'Which models work with agents?',
            a: 'Use a model with tool-calling support, for example Qwen3-Coder 30B or Gemma 4 26B. See our tool-calling guide for details.',
          },
          {
            q: 'How much context do agents need?',
            a: 'Ollama recommends at least 64,000 tokens for agents and coding tools.',
          },
          {
            q: 'Is Continue.dev still maintained?',
            a: 'No. The repository is read-only after Continue joined Cursor; 2.0.0 is the final release.',
          },
          {
            q: 'What about AutoGen?',
            a: 'Microsoft\'s AutoGen repository is archived. AG2 is a separate project, and Microsoft Agent Framework is Microsoft\'s successor.',
          },
          {
            q: 'Do local agents cost anything?',
            a: 'Local inference has no API fee. You pay for hardware and electricity.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cline GitHub Repository](https://github.com/cline/cline) — autonomous coding agent, tool surface documentation, auto-approve configuration.',
          '[Continue.dev Documentation](https://docs.continue.dev/) — agent mode, codebase indexing, provider configuration.',
          '[LangGraph Documentation](https://docs.langchain.com/oss/python/langgraph/overview) — orchestration library, state-machine semantics, human-in-the-loop interrupts.',
          '[OpenInterpreter GitHub Repository](https://github.com/openinterpreter/openinterpreter) — code-execution agent, safety modes, local model integration.',
          '[MetaGPT GitHub Repository](https://github.com/FoundationAgents/MetaGPT) — multi-agent framework, role definitions, local provider configuration.',
          '[CrewAI Documentation](https://docs.crewai.com/) — Crews vs Flows architecture, Ollama/LiteLLM local model integration.',
          '[AG2 (AutoGen) Ollama Guide](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — native tool calling, OpenAI-compatible endpoint configuration for local models.',
          '[Ollama Model Library](https://ollama.com/library) — available local models, tool-call support flags, quantization options.',
          '[Continue repository](https://github.com/continuedev/continue) and [continue.dev](https://continue.dev) — read-only notice, final 2.0.0 release, move to Cursor.',
          '[AutoGen repository](https://github.com/microsoft/autogen) — archive notice; [AG2 releases](https://github.com/ag2ai/ag2/releases) — v1.0 and AG2 Classic split.',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama) — local model support.',
          '[Ollama context length](https://docs.ollama.com/context-length) — VRAM-based defaults and the 64,000-token recommendation.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Hermes Agent Review 2026](/power-local-llm/hermes-agent-review) — Nous Research\'s MIT-licensed autonomous agent with persistent memory, a self-improving skill loop, and messaging-platform access (Telegram, Discord, Slack, WhatsApp, Signal, email).',
          '[Connect Ollama to Databases and APIs With MCP: Local Agent Setup 2026](/power-local-llm/local-ai-agents-with-mcp) — what enables agents under the hood; protocol layer for filesystem, database, browser, and GitHub tools.',
          '[Best Local Models for Tool Calling in 2026](/power-local-llm/best-local-models-tool-calling) — model choices for tool calling.',
          '[Continue.dev vs Cline vs Aider: Best Local Coding Agent in 2026](/power-local-llm/continue-dev-vs-cline-vs-aider-local) — adjacent harness comparison for coding-shaped work.',
          '[BabyAGI in 2026: What the First AI Agent Became](/power-local-llm/babyagi-review-autonomous-agent) — the history of one of the earliest viral autonomous-agent projects, and why it has no local-model support.',
          '[Local AI Agents Business Workflows EU Compliance](/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — applied context for businesses operating under GDPR / EU AI Act.',
          '[Best Local LLMs in 2026](/local-llms/best-local-llms) — model authority for the broader open-weights landscape.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library.',
          '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — a browser-agent extension for Chrome and Edge that works with local Ollama models.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Agentes de IA locales en 2026: qué herramienta para cada tarea',
    seoTitle: 'Agentes de IA locales 2026: Cline, LangGraph, CrewAI y más',
    intro:
      'Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2 y AutoGPT pueden conducir un modelo local en tareas de varios pasos, de formas muy distintas. Esta guía se basa en el repositorio y la documentación de cada proyecto. No hemos probado estos agentes, así que no ofrece tasas de éxito.',
    metaDescription:
      'Herramientas de agentes de IA locales comparadas por control y estado del proyecto: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
    twitterDescription:
      '¿Qué agente de IA local encaja en tu tarea? Guía basada en la documentación: control, aprobaciones y estado de los proyectos.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'Desarrolladores y usuarios técnicos que eligen un agente de IA local.',
    readTime: '8 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'agentes de ia locales 2026',
      'agentes autónomos análisis real',
      'cline vs autogpt local',
      'mejor framework de agente local',
      'los agentes de ia realmente funcionan',
      'comparativa de agentes llm locales',
    ],
    leadAnswerBlock:
      '**Nuestra elección editorial: Cline con Ollama para programar, un flujo definido por el desarrollador (LangGraph o CrewAI Flows) para pasos de negocio fijos, y ningún agente sin supervisión con acceso a algo que no puedas restaurar.** Estas elecciones se basan en funciones documentadas, no en pruebas propias.',
    quickAnswerTop: {
      es: {
        question: '¿Funcionan los agentes de IA locales en 2026?',
        answer: 'Pueden hacer tareas acotadas y supervisadas. Cuánto confiar depende del modelo, el contexto, las aprobaciones y de poder comprobar el resultado. **Para programar, empieza con Cline y Ollama.**',
        bullets: [
          'Cline pide aprobación entre pasos salvo para herramientas de la lista permitida.',
          'LangGraph y CrewAI Flows convienen a flujos en los que defines los pasos.',
          'Continue.dev es de solo lectura y ya no se mantiene.',
          'Los errores se acumulan: ejecuciones cortas y resultado comprobado.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Panorama',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: 'Marcos multiagente',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: 'Fiabilidad',
        anchor: '#guardrails',
      },
      {
        label: 'Tareas que no delegar',
        anchor: '#never-trust',
      },
      {
        label: 'Elige tu herramienta',
        anchor: '#decision',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'Las diapositivas cubren: en qué se diferencian ocho herramientas de agentes de IA locales, su estado y elecciones editoriales por tarea. Descarga el PDF como referencia.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Programación:** Cline con un modelo con llamada a herramientas, como Qwen3-Coder 30B, es nuestra elección editorial.',
          '**Flujos fijos:** con LangGraph o CrewAI Flows defines tú el flujo de control.',
          '**El estado importa:** Continue.dev es de solo lectura, MetaGPT lleva meses sin apenas actividad y Microsoft AutoGen está archivado.',
          '**Supervisión:** aprueba a mano escrituras y comandos de shell y lee el diff.',
          '**Sin benchmark:** no damos tasas de éxito porque no hemos medido ninguna.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: '¿En qué se diferencian las herramientas de agentes locales?',
        content: 'Tipo, forma de control y estado del proyecto, según su repositorio y documentación.',
        columns: [
          'Herramienta',
          'Tipo',
          'Control',
          'Estado',
        ],
        rows: [
          {
            Herramienta: 'Cline',
            Tipo: 'Agente de código en VS Code',
            Control: 'Aprobaciones y lista permitida',
            Estado: 'v4.1.28, nov. 2026',
          },
          {
            Herramienta: 'Continue.dev',
            Tipo: 'Modo agente en el IDE',
            Control: 'Permisos de herramientas',
            Estado: 'Solo lectura',
          },
          {
            Herramienta: 'LangGraph',
            Tipo: 'Biblioteca de orquestación',
            Control: 'Grafo que escribes',
            Estado: 'Versión dic. 2026',
          },
          {
            Herramienta: 'Open Interpreter',
            Tipo: 'Agente de código en terminal',
            Control: 'Modos sandbox',
            Estado: 'Rehecho en Rust',
          },
          {
            Herramienta: 'MetaGPT',
            Tipo: 'Marco multiagente',
            Control: 'Definición de roles',
            Estado: 'v0.8.1, abril 2024',
          },
          {
            Herramienta: 'CrewAI',
            Tipo: 'Marco multiagente',
            Control: 'Crews o Flows',
            Estado: 'Versión dic. 2026',
          },
          {
            Herramienta: 'AG2',
            Tipo: 'Marco multiagente',
            Control: 'Agentes en código',
            Estado: 'v1.0, julio 2026',
          },
          {
            Herramienta: 'AutoGPT classic',
            Tipo: 'Agente guiado por objetivo',
            Control: 'Objetivo y bucle',
            Estado: 'Solo mantenimiento',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama: nuestra elección para programar',
        content: '[Cline](https://github.com/cline/cline) es una extensión de VS Code. El modelo propone un plan en modo Plan y lo ejecuta en modo Act con herramientas de lectura, búsqueda, edición y comandos, pidiendo aprobación salvo para las herramientas permitidas. Desde la versión 4 usa el Cline SDK, por lo que los nombres de herramientas difieren de guías antiguas. Para agentes y herramientas de código, [Ollama recomienda](https://docs.ollama.com/context-length) al menos 64.000 tokens de contexto. Autoaprueba solo la lectura.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev: se instala, pero ya no se mantiene',
        content: 'Continue se unió a Cursor. El repositorio [continuedev/continue](https://github.com/continuedev/continue) es de solo lectura y la versión final 2.0.0 (19 de junio de 2026) tiene licencia Apache 2.0. No habrá más correcciones; para instalaciones nuevas elige otra herramienta.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph: cuando defines los pasos',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) es una biblioteca de orquestación: escribes nodos y aristas y puedes pausar una ejecución para una aprobación humana. Da control, pero tú construyes y pruebas el grafo. Sirve para flujos en servidor con herramientas fijas.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter: comprueba qué herramienta recibes',
        content: 'El repositorio de [Open Interpreter](https://github.com/openinterpreter/openinterpreter) ofrece ahora un agente de código en Rust derivado de OpenAI Codex, con sandbox de solo lectura o de escritura en el espacio de trabajo. Las guías antiguas describen la herramienta anterior en Python que ejecutaba código tras pedir confirmación. No desactives confirmaciones ni sandbox en un equipo con datos importantes.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'Marcos multiagente: MetaGPT, CrewAI, AG2',
        content: '**Los marcos multiagente reparten la tarea en roles, lo que añade traspasos que revisar.** Empieza con un agente y añade roles solo si hace falta.',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT) simula un equipo de software. Su última versión es la v0.8.1 (abril de 2024): comprueba la actividad antes de depender de él.',
          '[CrewAI](https://docs.crewai.com/) ofrece Crews, donde los agentes deciden cómo colaborar, y Flows, donde tú fijas la secuencia.',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0 (julio de 2026) cambió la API; la API clásica `autogen` es ahora AG2 Classic, en mantenimiento.',
          'El repositorio [AutoGen](https://github.com/microsoft/autogen) de Microsoft está archivado; Microsoft remite a los nuevos usuarios a Agent Framework.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT: agente clásico y plataforma',
        content: 'El bucle original, en el que das un objetivo y el agente planifica y actúa, está en la carpeta `classic/` y recibe mantenimiento, no novedades. El desarrollo actual está en la AutoGPT Platform alojada (v0.12.3, 9 de diciembre de 2026). Mira nuestro [análisis de AutoGPT](/es/power-local-llm/autogpt-local-review).',
      },
      guardrails: {
        id: 'guardrails',
        title: 'Cómo hacer más fiables las tareas de varios pasos con agentes locales',
        content:
          '**Los errores se acumulan: si cada paso saliera bien el 95 % de las veces y los fallos fueran independientes, 5 pasos terminarían bien en torno al 77 % y 10 pasos en torno al 60 %.** Las tareas cortas y las comprobaciones estrictas ayudan más que los prompts largos.',
        items: [
          '**Fija la longitud de contexto a propósito.** Ollama elige el valor por defecto según la VRAM: 4K por debajo de 24 GiB, 32K entre 24 y 48 GiB, 256K con 48 GiB o más. Recomienda al menos 64.000 tokens para agentes y herramientas de código.',
          '**Limita los bucles.** Detén la ejecución cuando se llame tres veces seguidas a la misma herramienta con los mismos argumentos.',
          '**Comprueba el efecto, no la afirmación.** Revisa el diff de git o ejecuta las pruebas; un agente puede declarar éxito sin haber cambiado nada.',
          '**Valida los argumentos de las herramientas.** Rechaza la llamada que no cumpla el esquema y devuelve el error al modelo.',
          '**Divide los trabajos largos.** Haz un commit tras cada subtarea para que un paso malo cueste un solo revert.',
          'Para elegir el modelo, consulta [los mejores modelos locales para tool calling](/es/power-local-llm/best-local-models-tool-calling).',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: 'Tareas que nunca debes confiar a un agente',
        content:
          '**Algunas tareas son incompatibles con los agentes independientemente del harness.** Reconócelas antes de desperdiciar una tarde configurando reglas de aprobación.',
        items: [
          '**Escrituras en bases de datos de producción.** Un modelo que emite con confianza una consulta `DELETE FROM users WHERE active = false` contra una tabla real es el incidente para el que existe este artículo. Ejecuta las herramientas de base de datos con roles de solo lectura por defecto; activa un rol de escritura separado solo para las tareas que lo requieran explícitamente y solo durante la duración de esas tareas.',
          '**Cualquier cosa con dinero o autenticación.** APIs de pago, emisión de tokens OAuth, creación de cuentas, cambios de roles y permisos. El coste de una llamada errónea es ilimitado; el beneficio de la automatización es pequeño.',
          '**Planificación de horizontes largos de más de 8–10 pasos.** Los agentes derivan en horizontes largos. El patrón correcto es "el modelo propone un plan, el humano aprueba el plan, el modelo ejecuta el plan paso a paso", no "el modelo planifica y ejecuta una tarea de 25 pasos de forma autónoma".',
          '**Tareas en las que no puedes verificar el éxito rápidamente.** Una tarea de scrape-y-resumen que puedes leer en 2 minutos es un buen candidato. Una tarea de "investiga este mercado y produce un informe" que no puedes verificar en menos de una hora no lo es: confiarás en el informe porque verificarlo cuesta más que reescribirlo.',
          '**Cualquier cosa que toque archivos que no tienes respaldados.** Aísla el servidor del sistema de archivos en un único directorio de trabajo. Trata el espacio de trabajo como desechable. Si el agente puede acceder a archivos fuera del espacio de trabajo, has configurado el agente incorrectamente.',
          '**Infraestructura multiinquilino o compartida.** Los agentes locales son herramientas de máquina personal en 2026. Los runners de CI compartidos, las bases de datos multiinquilino y las cuentas de nube compartidas son la superficie de ataque incorrecta para un bucle de agente sin supervisión.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Elige tu herramienta',
        content: 'Elecciones editoriales basadas en funciones documentadas.',
        columns: [
          'Tu situación',
          'Elección',
        ],
        rows: [
          {
            'Tu situación': 'Programar en VS Code',
            'Elección': 'Cline con Ollama',
          },
          {
            'Tu situación': 'Flujo con herramientas y pasos fijos',
            'Elección': 'LangGraph o CrewAI Flows',
          },
          {
            'Tu situación': 'Agente de código en terminal con sandbox',
            'Elección': 'Open Interpreter',
          },
          {
            'Tu situación': 'Probar equipos por roles',
            'Elección': 'CrewAI Crews o AG2',
          },
          {
            'Tu situación': 'Trabajo nocturno sin supervisión',
            'Elección': 'Aún no confíes en ello',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Con qué agente local empiezo?',
            a: 'Para programar, nuestra elección editorial es Cline con Ollama y un modelo con llamada a herramientas. Mantén las aprobaciones.',
          },
          {
            q: '¿Puede un agente local trabajar sin supervisión?',
            a: 'No lo recomendamos si escribe, borra o gasta. Los errores se acumulan y hay que comprobar el resultado.',
          },
          {
            q: '¿Qué modelos sirven?',
            a: 'Un modelo con llamada a herramientas, como Qwen3-Coder 30B o Gemma 4 26B. Consulta nuestra guía.',
          },
          {
            q: '¿Cuánto contexto necesitan?',
            a: 'Ollama recomienda al menos 64.000 tokens para agentes y herramientas de código.',
          },
          {
            q: '¿Se mantiene Continue.dev?',
            a: 'No. El repositorio es de solo lectura desde que se unió a Cursor; la 2.0.0 es la última.',
          },
          {
            q: '¿Y AutoGen?',
            a: 'El repositorio AutoGen de Microsoft está archivado. AG2 es un proyecto aparte y Agent Framework es el sucesor de Microsoft.',
          },
          {
            q: '¿Cuestan algo los agentes locales?',
            a: 'La inferencia local no tiene tarifa de API. Pagas hardware y electricidad.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de Cline en GitHub](https://github.com/cline/cline) — agente de codificación autónomo, documentación de la superficie de herramientas, configuración de aprobación automática.',
          '[Documentación de Continue.dev](https://docs.continue.dev/) — modo agent, indexación de la base de código, configuración de proveedores.',
          '[Documentación de LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) — librería de orquestación, semántica de máquinas de estado, interrupciones de humano en el bucle.',
          '[Repositorio de OpenInterpreter en GitHub](https://github.com/openinterpreter/openinterpreter) — agente de ejecución de código, modos de seguridad, integración de modelos locales.',
          '[Repositorio de MetaGPT en GitHub](https://github.com/FoundationAgents/MetaGPT) — framework multiagente, definiciones de roles, configuración de proveedor local.',
          '[Documentación de CrewAI](https://docs.crewai.com/) — arquitectura Crews vs Flows, integración local con Ollama/LiteLLM.',
          '[Guía de Ollama en AG2 (AutoGen)](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — tool-calling nativo, configuración de endpoint compatible con OpenAI para modelos locales.',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library) — modelos locales disponibles, indicadores de soporte de tool-calling, opciones de cuantización.',
          '[Repositorio de Continue](https://github.com/continuedev/continue) y [continue.dev](https://continue.dev): aviso de solo lectura, versión final 2.0.0 y paso a Cursor.',
          '[Repositorio de AutoGen](https://github.com/microsoft/autogen): aviso de archivo; [versiones de AG2](https://github.com/ag2ai/ag2/releases): v1.0 y separación de AG2 Classic.',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama): soporte de modelos locales.',
          '[Longitud de contexto en Ollama](https://docs.ollama.com/context-length): valores por defecto según VRAM y recomendación de 64.000 tokens.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Conectar Ollama a bases de datos y APIs con MCP: configuración de agentes locales 2026](/es/power-local-llm/local-ai-agents-with-mcp) — lo que habilita a los agentes bajo el capó; capa de protocolo para herramientas de sistema de archivos, base de datos, navegador y GitHub.',
          '[Mejores modelos locales para tool calling en 2026](/es/power-local-llm/best-local-models-tool-calling) — elección de modelos para llamada a herramientas.',
          '[Continue.dev vs Cline vs Aider: mejor agente de codificación local en 2026](/es/power-local-llm/continue-dev-vs-cline-vs-aider-local) — comparativa de harnesses adyacentes para trabajo de tipo codificación.',
          '[BabyAGI en 2026: del script viral al framework de funciones](/es/power-local-llm/babyagi-review-autonomous-agent) — la historia de uno de los primeros proyectos virales de agentes autónomos, y por qué no soporta modelos locales.',
          '[Agentes de IA locales para flujos de trabajo empresariales y cumplimiento en la UE](/es/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — contexto aplicado para empresas que operan bajo GDPR / EU AI Act.',
          '[Mejores LLM locales en 2026](/es/local-llms/best-local-llms) — referencia de modelos para el panorama más amplio de pesos abiertos.',
          '[Power Local LLM Hub](/power-local-llm) — biblioteca completa de guías.',
          '[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — una extensión de agente de navegador para Chrome y Edge que funciona con modelos locales de Ollama.',
        ],
      },
    },
      schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Agentes de IA locales en 2026: qué herramienta para cada tarea',
      description: 'Herramientas de agentes de IA locales comparadas por control y estado del proyecto: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
      url: 'https://www.promptquorum.com/es/power-local-llm/autonomous-local-agents-actually-work',
      inLanguage: 'es',
      datePublished: '2026-05-24',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
},
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Agents IA locaux en 2026 : quel outil pour quelle tâche',
    seoTitle: 'Agents IA locaux 2026 : Cline, LangGraph, CrewAI et autres',
    intro:
      'Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2 et AutoGPT peuvent tous piloter un modèle local sur des tâches en plusieurs étapes, de façons très différentes. Ce guide s’appuie sur le dépôt et la documentation de chaque projet. Nous n’avons pas testé ces agents ; il ne donne donc aucun taux de réussite.',
    metaDescription:
      'Outils d’agents IA locaux comparés par mode de pilotage et état du projet : Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
    twitterDescription:
      'Quel agent IA local pour votre tâche ? Un guide fondé sur la documentation : contrôle, validations et état des projets.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'Développeurs et utilisateurs techniques qui choisissent un agent IA local.',
    readTime: '8 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'agent IA local',
    targetKeywords: [
      'agents ia locaux 2026',
      'reality check agents autonomes',
      'cline vs autogpt local',
      'meilleur framework agent local',
      'les agents ia fonctionnent-ils vraiment',
      'comparaison agents llm locaux',
    ],
    leadAnswerBlock:
      '**Notre choix éditorial : Cline avec Ollama pour le code, un pipeline défini par le développeur (LangGraph ou CrewAI Flows) pour des étapes métier fixes, et aucun agent sans surveillance ayant accès à ce que vous ne pouvez pas restaurer.** Ces choix reposent sur les fonctions documentées, pas sur nos tests.',
    quickAnswerTop: {
      fr: {
        question: 'Les agents IA locaux fonctionnent-ils en 2026 ?',
        answer: 'Ils peuvent traiter des tâches délimitées et supervisées. La confiance dépend du modèle, du contexte, des validations et de la possibilité de vérifier le résultat. **Pour le code, commencez par Cline et Ollama.**',
        bullets: [
          'Cline demande une validation entre les étapes, sauf pour les outils de la liste autorisée.',
          'LangGraph et CrewAI Flows conviennent aux pipelines dont vous définissez les étapes.',
          'Continue.dev est en lecture seule et n’est plus maintenu.',
          'Les erreurs s’accumulent : gardez des exécutions courtes et vérifiez.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Vue d’ensemble',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: 'Frameworks multi-agents',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: 'Fiabilité',
        anchor: '#guardrails',
      },
      {
        label: 'Tâches à ne pas confier',
        anchor: '#never-trust',
      },
      {
        label: 'Choisir son outil',
        anchor: '#decision',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
      {
        label: 'À lire aussi',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'Les diapositives couvrent : les différences entre huit outils d’agents IA locaux, leur état de projet et des choix éditoriaux par tâche. Téléchargez le PDF pour référence.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Code :** Cline avec un modèle compatible avec l’appel d’outils, comme Qwen3-Coder 30B, est notre choix éditorial.',
          '**Pipelines fixes :** avec LangGraph ou CrewAI Flows, vous définissez le flux de contrôle.',
          '**L’état compte :** Continue.dev est en lecture seule, MetaGPT est calme depuis des mois et Microsoft AutoGen est archivé.',
          '**Supervision :** validez à la main les écritures et commandes shell et lisez le diff.',
          '**Pas de benchmark :** nous ne donnons aucun taux de réussite faute de mesures.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: 'En quoi les outils d’agents locaux diffèrent-ils ?',
        content: 'Type, pilotage et état du projet, d’après le dépôt et la documentation de chacun.',
        columns: [
          'Outil',
          'Type',
          'Pilotage',
          'État',
        ],
        rows: [
          {
            Outil: 'Cline',
            Type: 'Agent de code VS Code',
            Pilotage: 'Validations et liste autorisée',
            'État': 'v4.1.28, nov. 2026',
          },
          {
            Outil: 'Continue.dev',
            Type: 'Mode agent dans l’IDE',
            Pilotage: 'Permissions d’outils',
            'État': 'Lecture seule',
          },
          {
            Outil: 'LangGraph',
            Type: 'Bibliothèque d’orchestration',
            Pilotage: 'Graphe que vous écrivez',
            'État': 'Version déc. 2026',
          },
          {
            Outil: 'Open Interpreter',
            Type: 'Agent de code en terminal',
            Pilotage: 'Modes sandbox',
            'État': 'Réécrit en Rust',
          },
          {
            Outil: 'MetaGPT',
            Type: 'Framework multi-agents',
            Pilotage: 'Définition des rôles',
            'État': 'v0.8.1, avril 2024',
          },
          {
            Outil: 'CrewAI',
            Type: 'Framework multi-agents',
            Pilotage: 'Crews ou Flows',
            'État': 'Version déc. 2026',
          },
          {
            Outil: 'AG2',
            Type: 'Framework multi-agents',
            Pilotage: 'Agents définis en code',
            'État': 'v1.0, juillet 2026',
          },
          {
            Outil: 'AutoGPT classic',
            Type: 'Agent guidé par objectif',
            Pilotage: 'Objectif puis boucle',
            'État': 'Maintenance seule',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama : notre choix pour le code',
        content: '[Cline](https://github.com/cline/cline) est une extension VS Code. Le modèle propose un plan en mode Plan puis l’exécute en mode Act avec des outils de lecture, recherche, édition et commandes, en demandant une validation sauf pour les outils autorisés. Depuis la version 4, il repose sur le Cline SDK : les noms d’outils diffèrent des anciens guides. Pour les agents et outils de code, [Ollama recommande](https://docs.ollama.com/context-length) au moins 64 000 tokens de contexte. N’auto-validez que la lecture.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev : installable, mais plus maintenu',
        content: 'Continue a rejoint Cursor. Le dépôt [continuedev/continue](https://github.com/continuedev/continue) est en lecture seule et la version finale 2.0.0 (19 juin 2026) est sous Apache 2.0. N’attendez plus de correctifs ; choisissez un autre outil pour une nouvelle installation.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph : quand vous définissez les étapes',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) est une bibliothèque d’orchestration : vous écrivez nœuds et arêtes et pouvez suspendre une exécution pour validation humaine. Vous gagnez le contrôle, mais construisez et testez le graphe vous-même. Adapté aux flux côté serveur avec des outils fixes.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter : vérifiez quel outil vous obtenez',
        content: 'Le dépôt [Open Interpreter](https://github.com/openinterpreter/openinterpreter) fournit désormais un agent de code en Rust dérivé d’OpenAI Codex, avec des modes sandbox en lecture seule ou écriture dans l’espace de travail. Les anciens guides décrivent l’outil Python précédent qui exécutait du code après confirmation. Ne désactivez ni confirmations ni sandbox sur une machine contenant des données importantes.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'Frameworks multi-agents : MetaGPT, CrewAI, AG2',
        content: '**Les frameworks multi-agents répartissent le travail en rôles, ce qui ajoute des passations à vérifier.** Commencez avec un seul agent et ajoutez des rôles seulement au besoin.',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT) simule une équipe logicielle. Sa dernière version est la v0.8.1 (avril 2024) : vérifiez l’activité avant de vous y fier.',
          '[CrewAI](https://docs.crewai.com/) propose des Crews, où les agents s’organisent, et des Flows, où vous fixez la séquence.',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0 (juillet 2026) a changé d’API ; l’ancienne API `autogen` devient AG2 Classic, en maintenance.',
          'Le dépôt [AutoGen](https://github.com/microsoft/autogen) de Microsoft est archivé ; Microsoft oriente les nouveaux utilisateurs vers Agent Framework.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT : agent classique et plateforme',
        content: 'La boucle d’origine, où vous donnez un objectif et l’agent planifie et agit, se trouve dans le dossier `classic/` et reçoit de la maintenance sans nouveautés. Le développement actuel porte sur l’AutoGPT Platform hébergée (v0.12.3, 9 décembre 2026). Voir notre [test AutoGPT](/fr/power-local-llm/autogpt-local-review).',
      },
      guardrails: {
        id: 'guardrails',
        title: 'Comment fiabiliser les tâches à plusieurs étapes d\'un agent local',
        content:
          '**Les erreurs se cumulent : si chaque étape réussissait 95 % du temps et que les échecs étaient indépendants, 5 étapes aboutiraient environ 77 % du temps et 10 étapes environ 60 %.** Des tâches courtes et des contrôles stricts aident plus que de longs prompts.',
        items: [
          '**Fixez la longueur de contexte vous-même.** Ollama choisit la valeur par défaut selon la VRAM : 4K sous 24 GiB, 32K de 24 à 48 GiB, 256K à partir de 48 GiB. Il recommande au moins 64 000 tokens pour les agents et les outils de code.',
          '**Limitez les boucles.** Arrêtez l\'exécution quand le même outil est appelé trois fois de suite avec les mêmes arguments.',
          '**Vérifiez l\'effet, pas l\'affirmation.** Lisez le diff git ou lancez les tests ; un agent peut annoncer une réussite sans rien avoir modifié.',
          '**Validez les arguments des outils.** Rejetez un appel non conforme au schéma et renvoyez l\'erreur au modèle.',
          '**Découpez les longs travaux.** Faites un commit après chaque sous-tâche : une mauvaise étape ne coûte alors qu\'un revert.',
          'Pour choisir le modèle, voir [les meilleurs modèles locaux pour l\'appel d\'outils](/fr/power-local-llm/best-local-models-tool-calling).',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: 'Les tâches que vous ne devriez jamais confier à un agent',
        content:
          '**Certaines tâches sont incompatibles avec l\'agent indépendamment du harness.** Reconnaissez-les avant de dépenser un après-midi à configurer les règles d\'approbation.',
        items: [
          '**Écritures de base de données de production.** Un modèle qui émet un `DELETE FROM users WHERE active = false` confiant contre une vraie table est l\'incident pour lequel cet article existe. Exécutez les outils de base de données avec les rôles de lecture seule par défaut ; augmentez un rôle inscriptible séparé seulement pour les tâches qui l\'exigent explicitement, et seulement pour la durée de ces tâches.',
          '**N\'importe quoi avec l\'argent ou auth.** APIs de paiement, issuance de token OAuth, création de compte, changements de rôle/permission. Le coût d\'un mauvais appel est non borné ; le bénéfice de l\'automatisation est petit.',
          '**Planification d\'horizons longs au-delà de 8–10 étapes.** Les agents dérivent sur les longs horizons. Le bon schéma est « le modèle propose un plan, l\'humain approuve le plan, le modèle exécute le plan une étape à la fois » — pas « le modèle planifie et exécute une tâche de 25 étapes de manière autonome ».',
          '**Les tâches où vous ne pouvez pas vérifier le succès rapidement.** Une tâche scrape-et-résumé que vous pouvez lire en 2 minutes est un bon ajustement. Une tâche « rechercher ce marché et produire un rapport » que vous ne pouvez pas vérifier en moins d\'une heure ne l\'est pas — vous ferez confiance au rapport parce que le vérifier coûte plus que de le réécrire.',
          '**N\'importe quoi qui touche les fichiers dont vous ne faites pas de sauvegarde.** Sandbox le serveur de système de fichiers à un répertoire d\'espace de travail unique. Traitez l\'espace de travail comme jetable. Si l\'agent peut accéder aux fichiers en dehors de l\'espace de travail, vous avez configuré l\'agent incorrectement.',
          '**Infrastructure multi-locataire ou partagée.** Les agents locaux sont des outils de machine personnelle en 2026. Les runners CI partagés, les bases de données multi-locataires, et les comptes cloud partagés sont la mauvaise surface d\'attaque pour une boucle d\'agent sans surveillance.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Choisir son outil',
        content: 'Choix éditoriaux fondés sur les fonctions documentées.',
        columns: [
          'Votre situation',
          'Choix',
        ],
        rows: [
          {
            'Votre situation': 'Coder dans VS Code',
            Choix: 'Cline avec Ollama',
          },
          {
            'Votre situation': 'Flux à outils et étapes fixes',
            Choix: 'LangGraph ou CrewAI Flows',
          },
          {
            'Votre situation': 'Agent de code en terminal avec sandbox',
            Choix: 'Open Interpreter',
          },
          {
            'Votre situation': 'Essayer des équipes de rôles',
            Choix: 'CrewAI Crews ou AG2',
          },
          {
            'Votre situation': 'Travail de nuit sans surveillance',
            Choix: 'Ne pas encore s’y fier',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Par quel agent local commencer ?',
            a: 'Pour le code, notre choix éditorial est Cline avec Ollama et un modèle compatible avec l’appel d’outils. Gardez les validations.',
          },
          {
            q: 'Un agent local peut-il tourner sans surveillance ?',
            a: 'Nous le déconseillons dès qu’il écrit, supprime ou dépense. Les erreurs s’accumulent et le résultat doit être vérifié.',
          },
          {
            q: 'Quels modèles conviennent ?',
            a: 'Un modèle avec appel d’outils, comme Qwen3-Coder 30B ou Gemma 4 26B. Voir notre guide sur l’appel d’outils.',
          },
          {
            q: 'Quel contexte faut-il ?',
            a: 'Ollama recommande au moins 64 000 tokens pour les agents et outils de code.',
          },
          {
            q: 'Continue.dev est-il encore maintenu ?',
            a: 'Non. Le dépôt est en lecture seule depuis le passage chez Cursor ; la 2.0.0 est la dernière.',
          },
          {
            q: 'Et AutoGen ?',
            a: 'Le dépôt AutoGen de Microsoft est archivé. AG2 est un projet distinct ; Agent Framework est le successeur de Microsoft.',
          },
          {
            q: 'Les agents locaux coûtent-ils quelque chose ?',
            a: 'Pas de frais d’API en local. Vous payez le matériel et l’électricité.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Référentiel Cline GitHub](https://github.com/cline/cline) — agent de codage autonome, documentation de surface d\'outils, configuration d\'approbation automatique.',
          '[Documentation Continue.dev](https://docs.continue.dev/) — mode agent, indexation de base de code, configuration du fournisseur.',
          '[Documentation LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) — bibliothèque d\'orchestration, sémantique de machine d\'état, interruptions humaines dans la boucle.',
          '[Référentiel OpenInterpreter GitHub](https://github.com/openinterpreter/openinterpreter) — agent d\'exécution de code, modes de sécurité, intégration de modèle local.',
          '[Référentiel MetaGPT GitHub](https://github.com/FoundationAgents/MetaGPT) — framework multi-agents, définitions de rôle, configuration du fournisseur local.',
          '[Documentation CrewAI](https://docs.crewai.com/) — architecture Crews vs Flows, intégration locale Ollama/LiteLLM.',
          '[Guide Ollama d\'AG2 (AutoGen)](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — tool-calling natif, configuration d\'endpoint compatible OpenAI pour les modèles locaux.',
          '[Bibliothèque de modèles Ollama](https://ollama.com/library) — modèles locaux disponibles, drapeaux de support des appels d\'outils, options de quantification.',
          '[Dépôt Continue](https://github.com/continuedev/continue) et [continue.dev](https://continue.dev) — avis de lecture seule, version finale 2.0.0, arrivée chez Cursor.',
          '[Dépôt AutoGen](https://github.com/microsoft/autogen) — avis d\'archivage ; [versions AG2](https://github.com/ag2ai/ag2/releases) — v1.0 et séparation d\'AG2 Classic.',
          '[Microsoft Agent Framework : Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama) — prise en charge des modèles locaux.',
          '[Longueur de contexte d\'Ollama](https://docs.ollama.com/context-length) — valeurs par défaut selon la VRAM et recommandation de 64 000 tokens.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Connecter Ollama aux bases de données et API avec MCP : Configuration locale des agents 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — ce qui active les agents sous le capot ; couche de protocole pour les outils système de fichiers, base de données, navigateur, et GitHub.',
          '[Meilleurs modèles locaux pour Tool Calling en 2026](/fr/power-local-llm/best-local-models-tool-calling) — choix de modèles pour l’appel d’outils.',
          '[Continue.dev vs Cline vs Aider : Meilleur agent de codage local en 2026](/fr/power-local-llm/continue-dev-vs-cline-vs-aider-local) — comparaison de harness adjacent pour le travail de type codage.',
          '[BabyAGI en 2026 : du script viral au framework de fonctions](/fr/power-local-llm/babyagi-review-autonomous-agent) — l\'histoire de l\'un des tout premiers projets viraux d\'agent autonome, et pourquoi il ne prend pas en charge les modèles locaux.',
          '[Agents IA locaux Workflows professionnels Conformité EU](/fr/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — contexte appliqué pour les entreprises opérant sous GDPR / EU AI Act.',
          '[Meilleurs LLMs locaux en 2026](/fr/local-llms/best-local-llms) — autorité modèle pour le paysage des poids ouverts plus large.',
          '[Power Local LLM Hub](/power-local-llm) — bibliothèque de guides complète.',
          '[Avis sur Nanobrowser](/fr/power-local-llm/nanobrowser-review) — une extension d’agent de navigation pour Chrome et Edge qui fonctionne avec des modèles Ollama locaux.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'ローカルAIエージェント2026年：用途別の選び方',
    seoTitle: 'ローカルAIエージェント2026：Cline・LangGraph・CrewAIほか',
    intro:
      'Cline、Continue.dev、LangGraph、Open Interpreter、MetaGPT、CrewAI、AG2、AutoGPTは、いずれもローカルモデルに複数ステップの作業をさせられますが、方法は大きく異なります。本ガイドは各プロジェクトのリポジトリとドキュメントに基づきます。当サイトはこれらのエージェントをテストしていないため、成功率は掲載していません。',
    metaDescription:
      'ローカルAIエージェントを操作方法と開発状況で比較：Cline、Continue.dev、LangGraph、Open Interpreter、MetaGPT、CrewAI、AG2、AutoGPT。',
    twitterDescription:
      'どのローカルAIエージェントが用途に合う？制御方法、承認、開発状況を公式資料で整理。',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'ローカルAIエージェントを選ぶ開発者や技術担当者。',
    readTime: '約8分で読めます',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'local ai agents 2026',
      'autonomous agents reality check',
      'cline vs autogpt local',
      'best local agent framework',
      'do ai agents actually work',
      'local llm agent comparison',
    ],
    leadAnswerBlock:
      '**編集部の選定：コーディングにはClineとOllama、固定の業務手順には開発者が定義するパイプライン（LangGraphまたはCrewAI Flows）。復元できないものに触れるエージェントは無人で動かさないでください。** この選定は公開されている機能に基づくもので、当サイトのテスト結果ではありません。',
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'スライドでは、8つのローカルAIエージェントの違い、開発状況、用途別の編集部の選定を紹介します。参照用にPDFをダウンロードできます。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**コーディング：**Qwen3-Coder 30Bなどツール呼び出し対応モデルとClineが編集部の選定です。',
          '**固定手順：**LangGraphやCrewAI Flowsなら制御の流れを自分で決められます。',
          '**状況の確認：**Continue.devは読み取り専用、MetaGPTは数か月動きが乏しく、Microsoft AutoGenはアーカイブ済みです。',
          '**監督：**書き込みとシェルコマンドは手動で承認し、diffを読んでください。',
          '**ベンチマークなし：**測定していないため、成功率は掲載しません。',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: 'ローカルエージェントはどう違いますか？',
        content: '種類、操作方法、開発状況は各プロジェクトのリポジトリとドキュメントによります。',
        columns: [
          'ツール',
          '種類',
          '操作方法',
          '状況',
        ],
        rows: [
          {
            'ツール': 'Cline',
            '種類': 'VS Codeのコードエージェント',
            '操作方法': '承認と許可リスト',
            '状況': 'v4.1.28、2026年11月',
          },
          {
            'ツール': 'Continue.dev',
            '種類': 'IDEのエージェントモード',
            '操作方法': 'ツール権限',
            '状況': '読み取り専用',
          },
          {
            'ツール': 'LangGraph',
            '種類': 'オーケストレーションライブラリ',
            '操作方法': '自分で書くグラフ',
            '状況': '2026年12月にリリース',
          },
          {
            'ツール': 'Open Interpreter',
            '種類': '端末のコードエージェント',
            '操作方法': 'サンドボックス',
            '状況': 'Rustで作り直し',
          },
          {
            'ツール': 'MetaGPT',
            '種類': 'マルチエージェント',
            '操作方法': '役割の定義',
            '状況': 'v0.8.1、2024年4月',
          },
          {
            'ツール': 'CrewAI',
            '種類': 'マルチエージェント',
            '操作方法': 'CrewsまたはFlows',
            '状況': '2026年12月にリリース',
          },
          {
            'ツール': 'AG2',
            '種類': 'マルチエージェント',
            '操作方法': 'コードで定義',
            '状況': 'v1.0、2026年7月',
          },
          {
            'ツール': 'AutoGPT classic',
            '種類': '目標駆動エージェント',
            '操作方法': '目標を与えてループ',
            '状況': '保守のみ',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama：コーディングの推奨',
        content: '[Cline](https://github.com/cline/cline)はVS Code拡張機能です。PlanモードでモデルがPlanを示し、Actモードで読み取り、検索、編集、コマンド実行のツールを使って実行します。許可リストにないツールは承認を求めます。バージョン4以降はCline SDKで動くため、ツール名が古いガイドと異なります。エージェントやコーディングツールには[Ollamaは64,000トークン以上](https://docs.ollama.com/context-length)のコンテキストを推奨しています。自動承認は読み取りに限ってください。',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev：導入できるが保守終了',
        content: 'ContinueはCursorに合流しました。[continuedev/continue](https://github.com/continuedev/continue)リポジトリは読み取り専用で、最終版2.0.0（2026年6月19日）はApache 2.0です。今後の修正は見込めないため、新規導入には別のツールを選んでください。',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph：手順を自分で定義する場合',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)はオーケストレーションライブラリです。ノードとエッジを書き、interruptで人の承認のために実行を止められます。制御はできますが、グラフの構築とテストは自分で行います。固定ツールを使うサーバー側の処理に向きます。',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter：入手するツールを確認',
        content: '[Open Interpreter](https://github.com/openinterpreter/openinterpreter)のリポジトリは現在、OpenAI CodexからフォークしたRust製コードエージェントを提供し、読み取り専用とワークスペース書き込みのサンドボックスがあります。古いガイドは、確認後にコードを実行する以前のPython版を説明しています。大切なデータがあるPCでは、確認やサンドボックスを無効にしないでください。',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'マルチエージェント：MetaGPT、CrewAI、AG2',
        content: '**マルチエージェントは作業を役割に分けるため、確認すべき引き継ぎが増えます。**まず単一のエージェントで始め、必要な場合だけ役割を追加してください。',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT)はソフトウェアチームを模します。最後のリリースはv0.8.1（2024年4月）なので、利用前に活動状況を確認してください。',
          '[CrewAI](https://docs.crewai.com/)には、エージェントが協働方法を決めるCrewsと、順序を自分で定めるFlowsがあります。',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0（2026年7月）でAPIが変わり、従来の`autogen` APIは保守モードのAG2 Classicになりました。',
          'Microsoftの[AutoGen](https://github.com/microsoft/autogen)はアーカイブ済みで、新規利用者はAgent Frameworkに案内されています。',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT：従来エージェントとPlatform',
        content: '目標を与えるとエージェントが計画して動く当初のループは`classic/`フォルダーにあり、新機能ではなく保守が中心です。現在の開発はホスト型のAutoGPT Platform（v0.12.3、2026年12月9日）です。[AutoGPTレビュー](/ja/power-local-llm/autogpt-local-review)もご覧ください。',
      },
      guardrails: {
        id: 'guardrails',
        title: 'ローカルエージェントの多段階タスクを安定させる方法',
        content:
          '**誤りは積み重なります。各ステップの成功率が95%で失敗が独立だと仮定すると、5ステップの完走は約77%、10ステップでは約60%です。**長いプロンプトより、短いタスクと厳格な確認のほうが効果があります。',
        items: [
          '**コンテキスト長は自分で決めます。**Ollamaの既定値はVRAMで決まり、24 GiB未満は4K、24～48 GiBは32K、48 GiB以上は256Kです。エージェントやコーディングツールには64,000トークン以上が推奨されています。',
          '**ループに上限を設けます。**同じツールが同じ引数で3回続けて呼ばれたら停止します。',
          '**報告ではなく結果を確認します。**git diffを読むかテストを実行してください。エージェントは何も変えていなくても成功と報告することがあります。',
          '**ツールの引数を検証します。**スキーマに合わない呼び出しは拒否し、エラーをモデルに返します。',
          '**長い作業は分割します。**サブタスクごとにcommitすれば、誤ったステップはrevert一回で戻せます。',
          'モデル選びは[ツール呼び出しに適したローカルモデル](/ja/power-local-llm/best-local-models-tool-calling)を参照してください。',
        ],
      },
      neverTrust: {
        title: '決して信頼してはいけないもの：チェックリスト',
        content: [
          '以下のいずれかに当てはまる場合、ローカルAIエージェントを本番環境で使用しないでください：',
          '• **金銭的なトランザクション**: エージェントが決済、振込、価格設定を行う場合。エラーの代償が大きすぎます。',
          '• **個人情報の処理**: エージェントが住所、社会保障番号、クレジットカード情報を処理する場合。GDPR、METIの指針、中国のデータセキュリティ法などの対象となる場合は、監査証跡が求められることがあります。具体的な要件は専門家に確認してください。',
          '• **重要インフラ**: 医療、電力網、輸送システムのコマンド実行。失敗の代償が人命に関わります。',
          '• **法的文書の作成**: エージェントが契約書や規制文書を生成する場合。法的責任は人間にあり、エージェントの出力を監査できない場合は使用不可。',
          '• **本番運用メンテナンス**: エージェントが本番データベースで DELETE、DROP、ALTER を実行する場合。必ず手動レビューを実施してください。',
          '**一般的なルール**: エージェントの出力が最終判断ではなく、常に人間のレビューまたは承認を経てください。',
        ],
      },
      decision: {
        id: 'decision',
        title: '用途別の選び方',
        content: '公開機能に基づく編集部の選定です。',
        columns: [
          '状況',
          '選択',
        ],
        rows: [
          {
            '状況': 'VS Codeでのコーディング',
            '選択': 'ClineとOllama',
          },
          {
            '状況': 'ツールと手順が固定の処理',
            '選択': 'LangGraphかCrewAI Flows',
          },
          {
            '状況': 'サンドボックス付きの端末エージェント',
            '選択': 'Open Interpreter',
          },
          {
            '状況': '役割チームの試行',
            '選択': 'CrewAI CrewsかAG2',
          },
          {
            '状況': '夜間の無人作業',
            '選択': 'まだ任せない',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '最初に試すローカルエージェントは？',
            a: 'コーディングなら、編集部の選定はCline、Ollama、ツール呼び出し対応モデルです。承認は有効のままに。',
          },
          {
            q: 'ローカルエージェントを無人で動かせますか？',
            a: '書き込み、削除、支払いを伴う場合は推奨しません。誤りは積み重なり、結果の確認が必要です。',
          },
          {
            q: 'どのモデルが使えますか？',
            a: 'ツール呼び出し対応モデル、例えばQwen3-Coder 30BやGemma 4 26Bです。詳しくは専用ガイドをご覧ください。',
          },
          {
            q: 'コンテキストはどれだけ必要？',
            a: 'Ollamaはエージェントとコーディングツールに64,000トークン以上を推奨しています。',
          },
          {
            q: 'Continue.devは保守されていますか？',
            a: 'いいえ。Cursor合流後、リポジトリは読み取り専用で、2.0.0が最終版です。',
          },
          {
            q: 'AutoGenは？',
            a: 'MicrosoftのAutoGenはアーカイブ済みです。AG2は別のプロジェクトで、Microsoftの後継はAgent Frameworkです。',
          },
          {
            q: '費用はかかりますか？',
            a: 'ローカル推論にAPI料金はありません。ハードウェアと電気代がかかります。',
          },
        ],
      },
      sources: { id: 'sources', title: '出典', items: [
          '[Cline GitHub Repository](https://github.com/cline/cline)',
          '[Continue.dev Documentation](https://docs.continue.dev/)',
          '[LangGraph Documentation](https://docs.langchain.com/oss/python/langgraph/overview)',
          '[OpenInterpreter GitHub Repository](https://github.com/openinterpreter/openinterpreter)',
          '[MetaGPT GitHub Repository](https://github.com/FoundationAgents/MetaGPT)',
          '[CrewAI Documentation](https://docs.crewai.com/)',
          '[AG2 (AutoGen) Ollama Guide](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/)',
          '[Ollama Model Library](https://ollama.com/library)',
          '[Continue repository](https://github.com/continuedev/continue) · [continue.dev](https://continue.dev)',
          '[AutoGen repository](https://github.com/microsoft/autogen) · [AG2 releases](https://github.com/ag2ai/ag2/releases)',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
        ] },
      relatedReading: {
        id: 'related-reading',
        title: '関連リソース',
        items: [
          'ローカル LLM のベストプラクティス — 本番環境で安全にローカルモデルを実行するためのチェックリスト。',
          'METI AI ガバナンスガイドライン — 日本の企業向けの AI エージェント規制フレームワーク。',
          'ローカル LLM ワークフロー：エンタープライズ対応 — 日本の金融・医療セクター向けのコンテキスト。',
          '[BabyAGI 2026：バイラルスクリプトから関数フレームワークへ](/ja/power-local-llm/babyagi-review-autonomous-agent) — 最も早期にバイラルとなった自律エージェントプロジェクトの一つの歴史と、ローカルモデルに対応していない理由。',
          '[2026 年の最高のオープンソース LLM](/ja/local-llms/best-local-llms) — モデル選定のための権威的ガイド。',
          '[Power Local LLM ハブ](/power-local-llm) — ガイドとチュートリアルの完全なライブラリ。',
          '[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — ローカルのOllamaモデルで動作する、ChromeとEdge向けのブラウザーエージェント拡張機能。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ローカルAIエージェント2026年：用途別の選び方',
      description:
        'ローカルAIエージェントを操作方法と開発状況で比較：Cline、Continue.dev、LangGraph、Open Interpreter、MetaGPT、CrewAI、AG2、AutoGPT。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/autonomous-local-agents-actually-work',
      inLanguage: 'ja',
      datePublished: '2026-05-07',
      dateModified: '2026-12-12',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Local AI Agents',
        },
        {
          '@type': 'Thing',
          name: 'Cline',
        },
        {
          '@type': 'Thing',
          name: 'LangGraph',
        },
        {
          '@type': 'Thing',
          name: 'Autonomous Agents',
        },
      ],
      mentions: [
        {
          '@type': 'SoftwareApplication',
          name: 'Cline',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Continue.dev',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'LangGraph',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'AutoGPT',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'OpenInterpreter',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'MetaGPT',
        },
      ],
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Lokale KI-Agenten 2026: Welcher Stack passt zu welcher Aufgabe',
    seoTitle: 'Lokale KI-Agenten 2026: Cline, LangGraph, CrewAI und mehr',
    intro:
      'Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2 und AutoGPT können ein lokales Modell durch mehrstufige Aufgaben führen, auf sehr unterschiedliche Weise. Dieser Leitfaden beruht auf Repository und Dokumentation der Projekte. Wir haben diese Agenten nicht getestet, daher nennt er keine Erfolgsquoten.',
    metaDescription:
      'Lokale KI-Agenten-Stacks nach Steuerung und Projektstatus: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
    twitterDescription:
      'Welcher lokale KI-Agent passt zur Aufgabe? Ein Leitfaden zu Kontrolle, Freigaben und Projektstatus anhand der Dokumentation.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'Entwickler und technische Anwender, die einen lokalen KI-Agenten-Stack auswählen.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'lokaler KI-Agent',
    targetKeywords: [
      'lokale ki-agenten 2026',
      'autonome agenten wirklichkeitscheck',
      'cline vs autogpt lokal',
      'bestes lokales agent-framework',
      'funktionieren ki-agenten eigentlich',
      'lokale llm agent vergleich',
    ],
    leadAnswerBlock:
      '**Unsere redaktionelle Wahl: Cline mit Ollama für Programmieraufgaben, eine vom Entwickler festgelegte Pipeline (LangGraph oder CrewAI Flows) für feste Abläufe und kein unbeaufsichtigter Agent mit Zugriff auf Dinge, die Sie nicht wiederherstellen können.** Die Empfehlungen stützen sich auf dokumentierte Funktionen, nicht auf eigene Tests.',
    quickAnswerTop: {
      de: {
        question: 'Funktionieren lokale KI-Agenten 2026?',
        answer: 'Sie können abgegrenzte, beaufsichtigte Aufgaben übernehmen. Wie weit man vertrauen kann, hängt von Modell, Kontextlänge, Freigaben und Prüfbarkeit des Ergebnisses ab. **Für Code beginnen Sie mit Cline und Ollama.**',
        bullets: [
          'Cline fragt zwischen den Schritten nach Freigabe, sofern Werkzeuge nicht auf der Erlaubnisliste stehen.',
          'LangGraph und CrewAI Flows eignen sich für Pipelines mit selbst festgelegten Schritten.',
          'Continue.dev ist schreibgeschützt und wird nicht mehr gepflegt.',
          'Fehler summieren sich über Schritte: kurze Läufe, Ergebnis prüfen.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Kernpunkte',
        anchor: '#key-takeaways',
      },
      {
        label: 'Überblick',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: 'Multi-Agenten-Frameworks',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: 'Zuverlässigkeit',
        anchor: '#guardrails',
      },
      {
        label: 'Aufgaben ohne Agent',
        anchor: '#never-trust',
      },
      {
        label: 'Stack wählen',
        anchor: '#decision',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'Die Folien behandeln: wie sich acht lokale KI-Agenten-Stacks unterscheiden, ihren Projektstatus und redaktionelle Empfehlungen je Aufgabe. Laden Sie das PDF zum Nachschlagen herunter.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Programmieren:** Cline mit einem Tool-Calling-Modell wie Qwen3-Coder 30B ist unsere redaktionelle Wahl.',
          '**Feste Abläufe:** Mit LangGraph oder CrewAI Flows bestimmen Sie den Kontrollfluss selbst.',
          '**Der Status zählt:** Continue.dev ist schreibgeschützt, bei MetaGPT ist es seit Monaten ruhig, Microsoft AutoGen ist archiviert.',
          '**Aufsicht:** Schreibzugriffe und Shell-Befehle von Hand freigeben und den Diff lesen.',
          '**Kein Benchmark:** Wir nennen keine Erfolgsquoten, weil wir keine gemessen haben.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: 'Wie unterscheiden sich die lokalen Agenten-Stacks?',
        content: 'Art, Steuerung und Projektstatus laut Repository und Dokumentation der Projekte.',
        columns: [
          'Stack',
          'Art',
          'Steuerung',
          'Status',
        ],
        rows: [
          {
            Stack: 'Cline',
            Art: 'Coding-Agent in VS Code',
            Steuerung: 'Freigaben, Erlaubnisliste',
            Status: 'v4.1.28, Nov. 2026',
          },
          {
            Stack: 'Continue.dev',
            Art: 'Agent-Modus in der IDE',
            Steuerung: 'Werkzeugrechte',
            Status: 'Schreibgeschützt',
          },
          {
            Stack: 'LangGraph',
            Art: 'Orchestrierungsbibliothek',
            Steuerung: 'Selbst geschriebener Graph',
            Status: 'Release Dez. 2026',
          },
          {
            Stack: 'Open Interpreter',
            Art: 'Coding-Agent im Terminal',
            Steuerung: 'Sandbox-Modi',
            Status: 'In Rust neu gebaut',
          },
          {
            Stack: 'MetaGPT',
            Art: 'Multi-Agenten-Framework',
            Steuerung: 'Rollendefinitionen',
            Status: 'v0.8.1, April 2024',
          },
          {
            Stack: 'CrewAI',
            Art: 'Multi-Agenten-Framework',
            Steuerung: 'Crews oder Flows',
            Status: 'Release Dez. 2026',
          },
          {
            Stack: 'AG2',
            Art: 'Multi-Agenten-Framework',
            Steuerung: 'Agenten im Code',
            Status: 'v1.0, Juli 2026',
          },
          {
            Stack: 'AutoGPT classic',
            Art: 'Zielgesteuerter Agent',
            Steuerung: 'Ziel, dann Schleife',
            Status: 'Nur Wartung',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama: unsere Wahl zum Programmieren',
        content: '[Cline](https://github.com/cline/cline) ist eine VS-Code-Erweiterung. Das Modell schlägt im Plan-Modus einen Plan vor und führt ihn im Act-Modus mit Werkzeugen zum Lesen, Suchen, Bearbeiten und Ausführen von Befehlen aus; ohne Eintrag auf der Erlaubnisliste fragt es nach Freigabe. Seit Version 4 läuft Cline auf dem Cline SDK, Werkzeugnamen weichen daher von älteren Anleitungen ab. Für Agenten und Coding-Werkzeuge [empfiehlt Ollama](https://docs.ollama.com/context-length) mindestens 64.000 Token Kontext. Nur Lesewerkzeuge automatisch freigeben.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev: installierbar, aber nicht mehr gepflegt',
        content: 'Continue hat sich Cursor angeschlossen. Das Repository [continuedev/continue](https://github.com/continuedev/continue) ist schreibgeschützt, die letzte Version 2.0.0 (19. Juni 2026) steht unter Apache 2.0. Weitere Fehler- oder Sicherheitskorrekturen sind nicht zu erwarten; für neue Einrichtungen ein anderes Werkzeug wählen.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph: wenn Sie die Schritte festlegen',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) ist eine Orchestrierungsbibliothek: Sie schreiben Knoten und Kanten und können einen Lauf per Interrupt für eine menschliche Freigabe anhalten. Das gibt Kontrolle, aber den Graphen bauen und testen Sie selbst. Geeignet für serverseitige Abläufe mit festen Werkzeugen.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter: prüfen, welches Werkzeug Sie bekommen',
        content: 'Das Repository von [Open Interpreter](https://github.com/openinterpreter/openinterpreter) liefert heute einen Coding-Agenten in Rust, abgeleitet von OpenAI Codex, mit Nur-Lese- und Workspace-Schreib-Sandbox. Ältere Anleitungen beschreiben das frühere Python-Werkzeug, das Code nach Rückfrage ausführte. Auf Rechnern mit wichtigen Daten weder Rückfragen noch Sandbox abschalten.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'Multi-Agenten-Frameworks: MetaGPT, CrewAI, AG2',
        content: '**Multi-Agenten-Frameworks verteilen eine Aufgabe auf Rollen und schaffen damit Übergaben, die man prüfen muss.** Beginnen Sie mit einem Agenten und ergänzen Sie Rollen nur bei Bedarf.',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT) simuliert ein Softwareteam. Das letzte Release ist v0.8.1 (April 2024); prüfen Sie die Aktivität, bevor Sie darauf bauen.',
          '[CrewAI](https://docs.crewai.com/) bietet Crews, in denen Agenten die Zusammenarbeit selbst bestimmen, und Flows mit von Ihnen festgelegter Reihenfolge.',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0 (Juli 2026) hat die API geändert; die klassische `autogen`-API heißt jetzt AG2 Classic und ist im Wartungsmodus.',
          'Das Repository von Microsofts [AutoGen](https://github.com/microsoft/autogen) ist archiviert; Microsoft verweist neue Nutzer auf das Agent Framework.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT: klassischer Agent und Plattform',
        content: 'Die ursprüngliche Schleife, in der Sie ein Ziel vorgeben und der Agent plant und handelt, liegt im Ordner `classic/` und wird gewartet, aber nicht erweitert. Die aktuelle Entwicklung findet in der gehosteten AutoGPT Platform statt (v0.12.3, 9. Dezember 2026). Siehe unseren [AutoGPT-Test](/de/power-local-llm/autogpt-local-review).',
      },
      guardrails: {
        id: 'guardrails',
        title: 'So werden mehrstufige Läufe lokaler Agenten zuverlässiger',
        content:
          '**Fehler summieren sich: Gelänge jeder Schritt zu 95 % und wären die Fehler unabhängig, käme ein Lauf mit 5 Schritten in etwa 77 % der Fälle durch, einer mit 10 Schritten in etwa 60 %.** Kurze Läufe und harte Prüfungen helfen mehr als längere Prompts.',
        items: [
          '**Kontextlänge bewusst festlegen.** Ollama wählt den Standard nach VRAM: 4K unter 24 GiB, 32K von 24 bis 48 GiB, 256K ab 48 GiB. Für Agenten und Coding-Werkzeuge empfiehlt es mindestens 64.000 Token.',
          '**Schleifen begrenzen.** Brechen Sie ab, wenn dasselbe Werkzeug dreimal nacheinander mit denselben Argumenten aufgerufen wird.',
          '**Wirkung prüfen, nicht die Behauptung.** Lesen Sie den git-Diff oder führen Sie die Tests aus; ein Agent kann Erfolg melden, ohne etwas geändert zu haben.',
          '**Werkzeug-Argumente validieren.** Weisen Sie Aufrufe ab, die nicht zum Schema passen, und geben Sie den Fehler an das Modell zurück.',
          '**Lange Aufgaben teilen.** Committen Sie nach jeder Teilaufgabe, dann kostet ein Fehlschritt nur einen Revert.',
          'Zur Wahl des Modells siehe [die besten lokalen Modelle für Tool-Calling](/de/power-local-llm/best-local-models-tool-calling).',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: 'Aufgaben, denen du nie einen Agent vertrauen solltest',
        content:
          '**Manche Aufgaben sind Agent-inkompatibel, unabhängig vom Harness.** Erkenne sie, bevor du einen Nachmittag damit verschwendest, Approval-Regeln zu konfigurieren.',
        items: [
          '**Production-Datenbank-Schreiben.** Ein Modell, das einen sicheren `DELETE FROM users WHERE active = false`-Query gegen eine echte Tabelle ausstrahlt, ist der Vorfall, für den dieser Artikel existiert. Führe Datenbank-Tools mit Read-Only-Rollen aus, standardmäßig; spinn eine separate schreibbare Rolle nur für Aufgaben auf, die es explizit benötigen, und nur für die Dauer dieser Aufgaben.',
          '**Alles mit Geld oder Auth.** Zahlungs-APIs, OAuth Token-Issuance, Account-Erstellung, Rolle/Permissions-Änderungen. Die Kosten einer schlechten Anruf sind unbegrenzt; der Aufwind der Automation ist klein.',
          '**Langzeitplanung über 8–10 Schritte.** Agenten driften über lange Horizonte. Das richtige Muster ist „Modell schlägt einen Plan vor, Mensch genehmigt den Plan, Modell führt den Plan einen Schritt zur Zeit aus" — nicht „Modell plant und führt eine 25-Schritt-Aufgabe autonom aus".',
          '**Aufgaben, wo du Erfolg schnell überprüfen kannst.** Eine Scrape-und-Zusammenfassungs-Aufgabe, die du in 2 Minuten lesen kannst, ist ein gutes Fit. Eine „forsche diesen Markt und produziere einen Bericht"-Aufgabe, die du nicht in unter einer Stunde Fact-Check kannst, ist nicht — du wirst dem Bericht vertrauen, weil du es in einer Stunde vertrauenst, weil die Überprüfung mehr kostet als Umschreiben.',
          '**Alles, das Dateien berührt, die du nicht sicherst.** Sandbox den Dateisystem-Server auf ein einzelnes Arbeitsbereich-Verzeichnis. Behandle den Arbeitsbereich als abwerfbar. Wenn der Agent Dateien außerhalb des Arbeitsbereichs erreichen kann, hast du den Agent falsch konfiguriert.',
          '**Multi-Tenant oder gemeinsame Infrastruktur.** Lokale Agenten sind Personal-Maschinen-Tools in 2026. Gemeinsame CI-Runner, Multi-Tenant-Datenbanken, und gemeinsame Cloud-Konten sind die falsche Angriffs-Oberfläche für eine unbeaufsichtigte Agent-Schleife.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Welchen Stack wählen',
        content: 'Redaktionelle Empfehlungen auf Grundlage dokumentierter Funktionen.',
        columns: [
          'Ihre Situation',
          'Empfehlung',
        ],
        rows: [
          {
            'Ihre Situation': 'Programmieren in VS Code',
            Empfehlung: 'Cline mit Ollama',
          },
          {
            'Ihre Situation': 'Ablauf mit festen Werkzeugen und Schritten',
            Empfehlung: 'LangGraph oder CrewAI Flows',
          },
          {
            'Ihre Situation': 'Coding-Agent im Terminal mit Sandbox',
            Empfehlung: 'Open Interpreter',
          },
          {
            'Ihre Situation': 'Experimente mit Rollenteams',
            Empfehlung: 'CrewAI Crews oder AG2',
          },
          {
            'Ihre Situation': 'Unbeaufsichtigt über Nacht',
            Empfehlung: 'Noch nicht darauf verlassen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Mit welchem lokalen Agenten anfangen?',
            a: 'Zum Programmieren ist unsere redaktionelle Wahl Cline mit Ollama und einem Tool-Calling-Modell. Lassen Sie Freigaben aktiv.',
          },
          {
            q: 'Kann ein lokaler Agent unbeaufsichtigt laufen?',
            a: 'Wir raten davon ab, sobald er schreibt, löscht oder Geld bewegt. Fehler summieren sich, und das Ergebnis muss geprüft werden.',
          },
          {
            q: 'Welche Modelle eignen sich?',
            a: 'Ein Modell mit Tool-Calling, etwa Qwen3-Coder 30B oder Gemma 4 26B. Details im Tool-Calling-Leitfaden.',
          },
          {
            q: 'Wie viel Kontext brauchen Agenten?',
            a: 'Ollama empfiehlt mindestens 64.000 Token für Agenten und Coding-Werkzeuge.',
          },
          {
            q: 'Wird Continue.dev noch gepflegt?',
            a: 'Nein. Das Repository ist seit dem Wechsel zu Cursor schreibgeschützt; 2.0.0 ist die letzte Version.',
          },
          {
            q: 'Was ist mit AutoGen?',
            a: 'Microsofts AutoGen-Repository ist archiviert. AG2 ist ein eigenes Projekt, Microsofts Nachfolger ist das Agent Framework.',
          },
          {
            q: 'Kosten lokale Agenten etwas?',
            a: 'Lokale Inferenz hat keine API-Gebühr. Sie zahlen Hardware und Strom.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Cline GitHub-Repository](https://github.com/cline/cline) — autonomer Coding-Agent, Tool-Oberflächen-Dokumentation, Auto-Approve-Konfiguration.',
          '[Continue.dev Dokumentation](https://docs.continue.dev/) — Agent-Modus, Codebasis-Indexierung, Provider-Konfiguration.',
          '[LangGraph Dokumentation](https://docs.langchain.com/oss/python/langgraph/overview) — Orchestrierungs-Library, State-Machine-Semantik, Human-in-the-Loop Interrupts.',
          '[OpenInterpreter GitHub-Repository](https://github.com/openinterpreter/openinterpreter) — Code-Execution-Agent, Sicherheit-Modi, lokale Modell-Integration.',
          '[MetaGPT GitHub-Repository](https://github.com/FoundationAgents/MetaGPT) — Multi-Agent-Framework, Rollendefinitionen, lokale Provider-Konfiguration.',
          '[CrewAI-Dokumentation](https://docs.crewai.com/) — Crews-vs-Flows-Architektur, lokale Ollama/LiteLLM-Integration.',
          '[AG2 (AutoGen) Ollama-Guide](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — natives Tool-Calling, OpenAI-kompatible Endpoint-Konfiguration fuer lokale Modelle.',
          '[Ollama Modell-Bibliothek](https://ollama.com/library) — verfügbare lokale Modelle, Tool-Call-Support-Flags, Quantisierungs-Optionen.',
          '[Continue-Repository](https://github.com/continuedev/continue) und [continue.dev](https://continue.dev): Schreibschutz-Hinweis, letzte Version 2.0.0, Wechsel zu Cursor.',
          '[AutoGen-Repository](https://github.com/microsoft/autogen): Archivierungshinweis; [AG2-Releases](https://github.com/ag2ai/ag2/releases): v1.0 und Abspaltung von AG2 Classic.',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama): Unterstützung lokaler Modelle.',
          '[Ollama-Kontextlänge](https://docs.ollama.com/context-length): VRAM-abhängige Standardwerte und Empfehlung von 64.000 Token.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Ollama mit Datenbanken und APIs über MCP verbinden: Lokale Agent-Einrichtung 2026](/de/power-local-llm/local-ai-agents-with-mcp) — was Agenten unter der Haube ermöglicht; Protokoll-Schicht für Dateisystem, Datenbank, Browser und GitHub-Tools.',
          '[Beste lokale Modelle für Tool Calling in 2026](/de/power-local-llm/best-local-models-tool-calling) — Modellwahl für Tool-Calling.',
          '[Continue.dev vs Cline vs Aider: Bester lokaler Coding-Agent in 2026](/de/power-local-llm/continue-dev-vs-cline-vs-aider-local) — angrenzender Harness-Vergleich für Code-formige Arbeit.',
          '[BabyAGI 2026: Vom viralen Skript zum Function-Framework](/de/power-local-llm/babyagi-review-autonomous-agent) — die Geschichte eines der frühesten viralen Projekte für autonome Agenten und warum es keine lokalen Modelle unterstützt.',
          '[Lokale KI-Agenten Business-Workflows EU-Compliance](/de/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — angewendeter Kontext für Unternehmen, die unter GDPR/EU AI Act operieren.',
          '[Beste lokale LLMs in 2026](/de/local-llms/best-local-llms) — Modell-Autorität für die breitere Open-Weights-Landschaft.',
          '[Power Local LLM Hub](/power-local-llm) — volle Guide-Bibliothek.',
          '[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — eine Browser-Agent-Erweiterung für Chrome und Edge, die mit lokalen Ollama-Modellen arbeitet.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: '2026 本地 AI 代理：不同任务该选哪套工具',
    seoTitle: '本地 AI 代理 2026：Cline、LangGraph、CrewAI 等',
    intro:
      'Cline、Continue.dev、LangGraph、Open Interpreter、MetaGPT、CrewAI、AG2 和 AutoGPT 都能让本地模型完成多步任务，但方式差别很大。本指南依据各项目的仓库和文档。我们没有测试这些代理，因此不给出成功率。',
    metaDescription:
      '按控制方式和项目状态对比本地 AI 代理工具：Cline、Continue.dev、LangGraph、Open Interpreter、MetaGPT、CrewAI、AG2、AutoGPT。',
    twitterDescription:
      '哪套本地 AI 代理适合你的任务？依据官方资料梳理控制方式、审批和项目状态。',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      '正在挑选本地 AI 代理工具的开发者和技术人员。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'local ai agents 2026',
      'autonomous agents reality check',
      'cline vs autogpt local',
      'best local agent framework',
      'do ai agents actually work',
      'local llm agent comparison',
    ],
    leadAnswerBlock:
      '**编辑推荐：编程用 Cline 加 Ollama；固定业务步骤用开发者自定义的流水线（LangGraph 或 CrewAI Flows）；不要让能接触无法恢复数据的代理无人值守运行。** 推荐依据是官方记录的功能，而非我们的测试。',
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: '幻灯片内容：8 种本地 AI 代理工具的区别、项目状态以及按任务划分的编辑推荐。可下载 PDF 备查。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**编程：**编辑推荐 Cline 搭配支持工具调用的模型，如 Qwen3-Coder 30B。',
          '**固定流程：**LangGraph 或 CrewAI Flows 让您自己定义控制流。',
          '**注意项目状态：**Continue.dev 只读，MetaGPT 数月少有动静，Microsoft AutoGen 已归档。',
          '**监督：**写入和 shell 命令手动批准，并查看 diff。',
          '**没有基准测试：**我们未做测量，因此不给出成功率。',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: '本地代理工具有何区别？',
        content: '类型、控制方式和项目状态来自各项目的仓库与文档。',
        columns: [
          '工具',
          '类型',
          '控制方式',
          '状态',
        ],
        rows: [
          {
            '工具': 'Cline',
            '类型': 'VS Code 编程代理',
            '控制方式': '审批与允许列表',
            '状态': 'v4.1.28，2026年11月',
          },
          {
            '工具': 'Continue.dev',
            '类型': 'IDE 代理模式',
            '控制方式': '工具权限',
            '状态': '只读',
          },
          {
            '工具': 'LangGraph',
            '类型': '编排库',
            '控制方式': '自己编写的图',
            '状态': '2026年12月发版',
          },
          {
            '工具': 'Open Interpreter',
            '类型': '终端编程代理',
            '控制方式': '沙盒模式',
            '状态': '用 Rust 重写',
          },
          {
            '工具': 'MetaGPT',
            '类型': '多代理框架',
            '控制方式': '角色定义',
            '状态': 'v0.8.1，2024年4月',
          },
          {
            '工具': 'CrewAI',
            '类型': '多代理框架',
            '控制方式': 'Crews 或 Flows',
            '状态': '2026年12月发版',
          },
          {
            '工具': 'AG2',
            '类型': '多代理框架',
            '控制方式': '代码定义代理',
            '状态': 'v1.0，2026年7月',
          },
          {
            '工具': 'AutoGPT classic',
            '类型': '目标驱动代理',
            '控制方式': '给定目标后循环',
            '状态': '仅维护',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama：编程首选',
        content: '[Cline](https://github.com/cline/cline) 是 VS Code 扩展。模型在 Plan 模式提出计划，在 Act 模式用读取、搜索、编辑和运行命令的工具执行；不在允许列表的工具需批准。自版本 4 起运行在 Cline SDK 上，工具名称与旧教程不同。对代理和编程工具，[Ollama 建议](https://docs.ollama.com/context-length)至少 64,000 token 上下文。只自动批准读取类工具。',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev：可安装，但不再维护',
        content: 'Continue 已加入 Cursor。[continuedev/continue](https://github.com/continuedev/continue) 仓库为只读，最终版 2.0.0（2026年6月19日）采用 Apache 2.0。不要指望后续修复，新部署请选其他工具。',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph：由您定义步骤',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) 是编排库：您编写节点和边，并可用 interrupt 暂停运行等待人工批准。可控性高，但图需要自己搭建和测试，适合工具固定的服务端流程。',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter：确认您拿到的是哪个工具',
        content: '[Open Interpreter](https://github.com/openinterpreter/openinterpreter) 仓库现在提供从 OpenAI Codex 分叉的 Rust 编程代理，带只读和工作区可写沙盒模式。旧教程描述的是以前确认后执行代码的 Python 工具。在有重要数据的电脑上，不要关闭确认或沙盒。',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: '多代理框架：MetaGPT、CrewAI、AG2',
        content: '**多代理框架把任务拆给不同角色，也增加了需要核对的交接。**先用单一代理，确有需要再增加角色。',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT) 模拟软件团队。最后一个版本是 v0.8.1（2024年4月），依赖前请查看活跃度。',
          '[CrewAI](https://docs.crewai.com/) 提供由代理自行协作的 Crews，以及由您定义顺序的 Flows。',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0（2026年7月）更换了 API；经典 `autogen` API 现为维护模式的 AG2 Classic。',
          '微软的 [AutoGen](https://github.com/microsoft/autogen) 仓库已归档，微软建议新用户使用 Agent Framework。',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT：经典代理与 Platform',
        content: '最初的循环（给定目标，代理自行规划和行动）位于 `classic/` 目录，只做维护，不加新功能。当前开发集中在托管的 AutoGPT Platform（v0.12.3，2026年12月9日）。参见我们的 [AutoGPT 评测](/zh/power-local-llm/autogpt-local-review)。',
      },
      guardrails: {
        id: 'guardrails',
        title: '如何让本地代理的多步任务更可靠',
        content:
          '**错误会累积：假设每一步成功率为95%且各步失败相互独立，5步任务完整成功约77%，10步约60%。**缩短任务、严格检查比加长提示词更有效。',
        items: [
          '**主动设置上下文长度。**Ollama按显存决定默认值：低于24 GiB为4K，24至48 GiB为32K，48 GiB及以上为256K。官方建议代理和编程工具至少使用64,000 token。',
          '**限制循环。**同一工具以相同参数连续调用三次时停止运行。',
          '**核对结果而不是说法。**查看git diff或运行测试；代理可能什么都没改却报告成功。',
          '**校验工具参数。**拒绝不符合schema的调用，并把错误返回给模型。',
          '**拆分长任务。**每个子任务后提交一次commit，出错时只需回退一步。',
          '模型选择请参见[适合工具调用的本地模型](/zh/power-local-llm/best-local-models-tool-calling)。',
        ],
      },
      neverTrust: {
        title: '不应该信任的任务：检查清单',
        content: [
          '如果符合以下任何条件，不要在生产中使用本地AI代理：',
          '• **金融交易：** 代理执行支付、转账、定价时。错误代价太大。',
          '• **个人信息处理：** 代理处理地址、社会保障号、信用卡时。在 GDPR 或中国数据相关法律适用的场景下，可能需要审计记录，具体要求请咨询法律专业人士。',
          '• **关键基础设施：** 医疗、电网、运输系统的命令执行。失败后果关系人命。',
          '• **法律文件生成：** 代理生成合同或监管文件时。法律责任在人，代理输出无法审计则无法使用。',
          '• **生产运维维护：** 代理在生产数据库执行DELETE、DROP、ALTER时。必须进行手动审查。',
          '**通用规则：** 代理输出从不是最终判断；总是经过人工审查或批准。',
        ],
      },
      decision: {
        id: 'decision',
        title: '如何选择',
        content: '依据官方功能说明的编辑推荐。',
        columns: [
          '您的情况',
          '选择',
        ],
        rows: [
          {
            '您的情况': '在 VS Code 中编程',
            '选择': 'Cline + Ollama',
          },
          {
            '您的情况': '工具和步骤固定的流程',
            '选择': 'LangGraph 或 CrewAI Flows',
          },
          {
            '您的情况': '带沙盒的终端编程代理',
            '选择': 'Open Interpreter',
          },
          {
            '您的情况': '尝试角色团队',
            '选择': 'CrewAI Crews 或 AG2',
          },
          {
            '您的情况': '夜间无人值守',
            '选择': '暂时不要依赖',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '应该从哪个本地代理开始？',
            a: '编程方面，编辑推荐 Cline + Ollama 和支持工具调用的模型，并保持审批开启。',
          },
          {
            q: '本地代理可以无人值守吗？',
            a: '只要涉及写入、删除或花钱，我们不建议。错误会累积，结果需要核对。',
          },
          {
            q: '哪些模型可用？',
            a: '支持工具调用的模型，如 Qwen3-Coder 30B 或 Gemma 4 26B，详见工具调用指南。',
          },
          {
            q: '代理需要多少上下文？',
            a: 'Ollama 建议代理和编程工具至少 64,000 token。',
          },
          {
            q: 'Continue.dev 还在维护吗？',
            a: '没有。加入 Cursor 后仓库只读，2.0.0 为最终版。',
          },
          {
            q: 'AutoGen 呢？',
            a: '微软 AutoGen 仓库已归档。AG2 是独立项目，微软的继任者是 Agent Framework。',
          },
          {
            q: '本地代理要花钱吗？',
            a: '本地推理没有 API 费用，需要硬件和电费。',
          },
        ],
      },
      sources: { id: 'sources', title: '资料来源', items: [
          '[Cline GitHub Repository](https://github.com/cline/cline)',
          '[Continue.dev Documentation](https://docs.continue.dev/)',
          '[LangGraph Documentation](https://docs.langchain.com/oss/python/langgraph/overview)',
          '[OpenInterpreter GitHub Repository](https://github.com/openinterpreter/openinterpreter)',
          '[MetaGPT GitHub Repository](https://github.com/FoundationAgents/MetaGPT)',
          '[CrewAI Documentation](https://docs.crewai.com/)',
          '[AG2 (AutoGen) Ollama Guide](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/)',
          '[Ollama Model Library](https://ollama.com/library)',
          '[Continue repository](https://github.com/continuedev/continue) · [continue.dev](https://continue.dev)',
          '[AutoGen repository](https://github.com/microsoft/autogen) · [AG2 releases](https://github.com/ag2ai/ag2/releases)',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama)',
          '[Ollama context length](https://docs.ollama.com/context-length)',
        ] },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[连接Ollama到数据库和API：本地代理设置2026](/zh/power-local-llm/local-ai-agents-with-mcp) — 代理工作原理；数据库、文件系统、浏览器Tool的协议层。',
          '[2026年最佳本地Tool-calling模型](/zh/power-local-llm/best-local-models-tool-calling) — 工具调用的模型选择。',
          '[Continue.dev vs Cline vs Aider：2026年最佳本地代理](/zh/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 代码工作比较。',
          '[BabyAGI 2026：从爆红脚本到函数框架](/zh/power-local-llm/babyagi-review-autonomous-agent) — 最早爆红的自主智能体项目之一的历史，以及它为何不支持本地模型。',
          '本地AI代理商业工作流和监管合规 — 企业部署指南。',
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms) — 更广泛开放权重LLM概览。',
          '[Power Local LLM Hub](/power-local-llm) — 代码、RAG、代理、创意工作完整指南库。',
          '[Nanobrowser点评](/zh/power-local-llm/nanobrowser-review) — 适用于 Chrome 和 Edge 的浏览器智能体扩展，可配合本地 Ollama 模型使用。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026 本地 AI 代理：不同任务该选哪套工具',
      description:
        '按控制方式和项目状态对比本地 AI 代理工具：Cline、Continue.dev、LangGraph、Open Interpreter、MetaGPT、CrewAI、AG2、AutoGPT。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/autonomous-local-agents-actually-work',
      inLanguage: 'zh',
      datePublished: '2026-05-07',
      dateModified: '2026-12-12',
      author: {
        '@type': 'Organization',
        name: 'PromptQuorum',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: '本地AI代理',
        },
        {
          '@type': 'Thing',
          name: 'Cline',
        },
        {
          '@type': 'Thing',
          name: 'LangGraph',
        },
        {
          '@type': 'Thing',
          name: '自主代理',
        },
      ],
      mentions: [
        {
          '@type': 'SoftwareApplication',
          name: 'Cline',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Continue.dev',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'LangGraph',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'AutoGPT',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'OpenInterpreter',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'MetaGPT',
        },
      ],
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Agentes de IA locais em 2026: qual ferramenta para cada tarefa',
    seoTitle: 'Agentes de IA locais 2026: Cline, LangGraph, CrewAI e mais',
    intro:
      'Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2 e AutoGPT conseguem conduzir um modelo local em tarefas de várias etapas, de formas bem diferentes. Este guia se baseia no repositório e na documentação de cada projeto. Não testamos esses agentes, por isso ele não traz taxas de sucesso.',
    metaDescription:
      'Ferramentas de agentes de IA locais comparadas por controle e situação do projeto: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
    twitterDescription:
      'Qual agente de IA local serve para sua tarefa? Guia baseado na documentação: controle, aprovações e situação dos projetos.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'Desenvolvedores e usuários técnicos que escolhem um agente de IA local.',
    readTime: '8 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'agentes de ia locais 2026',
      'agentes autônomos verificação da realidade',
      'cline vs autogpt local',
      'melhor framework de agente local',
      'os agentes de ia realmente funcionam',
      'comparação de agentes llm locais',
    ],
    leadAnswerBlock:
      '**Nossa escolha editorial: Cline com Ollama para programar, um fluxo definido pelo desenvolvedor (LangGraph ou CrewAI Flows) para etapas fixas de negócio e nenhum agente sem supervisão com acesso a algo que você não consiga restaurar.** Essas escolhas se baseiam em recursos documentados, não em testes nossos.',
    quickAnswerTop: {
      pt: {
        question: 'Agentes de IA locais funcionam em 2026?',
        answer: 'Eles dão conta de tarefas delimitadas e supervisionadas. O quanto confiar depende do modelo, do contexto, das aprovações e de poder conferir o resultado. **Para programar, comece com Cline e Ollama.**',
        bullets: [
          'O Cline pede aprovação entre etapas, salvo para ferramentas na lista permitida.',
          'LangGraph e CrewAI Flows servem para fluxos em que você define as etapas.',
          'O Continue.dev está somente leitura e não é mais mantido.',
          'Erros se acumulam: execuções curtas e resultado conferido.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Visão geral',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: 'Frameworks multiagente',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: 'Confiabilidade',
        anchor: '#guardrails',
      },
      {
        label: 'Tarefas a não delegar',
        anchor: '#never-trust',
      },
      {
        label: 'Escolha sua ferramenta',
        anchor: '#decision',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'Os slides cobrem: em que oito ferramentas de agentes de IA locais diferem, a situação dos projetos e escolhas editoriais por tarefa. Baixe o PDF para consulta.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Programação:** Cline com um modelo com chamada de ferramentas, como Qwen3-Coder 30B, é nossa escolha editorial.',
          '**Fluxos fixos:** com LangGraph ou CrewAI Flows você define o fluxo de controle.',
          '**A situação importa:** o Continue.dev está somente leitura, o MetaGPT está parado há meses e o Microsoft AutoGen foi arquivado.',
          '**Supervisão:** aprove manualmente escritas e comandos de shell e leia o diff.',
          '**Sem benchmark:** não damos taxas de sucesso porque não medimos nenhuma.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: 'Em que as ferramentas de agentes locais diferem?',
        content: 'Tipo, forma de controle e situação do projeto, segundo o repositório e a documentação.',
        columns: [
          'Ferramenta',
          'Tipo',
          'Controle',
          'Situação',
        ],
        rows: [
          {
            Ferramenta: 'Cline',
            Tipo: 'Agente de código no VS Code',
            Controle: 'Aprovações e lista permitida',
            'Situação': 'v4.1.28, nov. 2026',
          },
          {
            Ferramenta: 'Continue.dev',
            Tipo: 'Modo agente na IDE',
            Controle: 'Permissões de ferramentas',
            'Situação': 'Somente leitura',
          },
          {
            Ferramenta: 'LangGraph',
            Tipo: 'Biblioteca de orquestração',
            Controle: 'Grafo que você escreve',
            'Situação': 'Versão dez. 2026',
          },
          {
            Ferramenta: 'Open Interpreter',
            Tipo: 'Agente de código no terminal',
            Controle: 'Modos sandbox',
            'Situação': 'Refeito em Rust',
          },
          {
            Ferramenta: 'MetaGPT',
            Tipo: 'Framework multiagente',
            Controle: 'Definição de papéis',
            'Situação': 'v0.8.1, abril 2024',
          },
          {
            Ferramenta: 'CrewAI',
            Tipo: 'Framework multiagente',
            Controle: 'Crews ou Flows',
            'Situação': 'Versão dez. 2026',
          },
          {
            Ferramenta: 'AG2',
            Tipo: 'Framework multiagente',
            Controle: 'Agentes em código',
            'Situação': 'v1.0, julho 2026',
          },
          {
            Ferramenta: 'AutoGPT classic',
            Tipo: 'Agente guiado por objetivo',
            Controle: 'Objetivo e laço',
            'Situação': 'Só manutenção',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama: nossa escolha para programar',
        content: '[Cline](https://github.com/cline/cline) é uma extensão do VS Code. O modelo propõe um plano no modo Plan e o executa no modo Act com ferramentas de leitura, busca, edição e comandos, pedindo aprovação salvo para as ferramentas permitidas. Desde a versão 4 ele roda no Cline SDK, então os nomes das ferramentas diferem de guias antigos. Para agentes e ferramentas de código, [o Ollama recomenda](https://docs.ollama.com/context-length) pelo menos 64.000 tokens de contexto. Autoaprove só a leitura.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev: instala, mas não é mais mantido',
        content: 'O Continue passou a integrar o Cursor. O repositório [continuedev/continue](https://github.com/continuedev/continue) está somente leitura e a versão final 2.0.0 (19 de junho de 2026) é Apache 2.0. Não espere mais correções; em instalações novas escolha outra ferramenta.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph: quando você define as etapas',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) é uma biblioteca de orquestração: você escreve nós e arestas e pode pausar uma execução para aprovação humana. Dá controle, mas você constrói e testa o grafo. Serve para fluxos no servidor com ferramentas fixas.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter: veja qual ferramenta você recebe',
        content: 'O repositório do [Open Interpreter](https://github.com/openinterpreter/openinterpreter) hoje entrega um agente de código em Rust derivado do OpenAI Codex, com sandbox somente leitura ou com escrita no espaço de trabalho. Guias antigos descrevem a ferramenta anterior em Python, que executava código após confirmação. Não desative confirmações nem sandbox em uma máquina com dados importantes.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'Frameworks multiagente: MetaGPT, CrewAI, AG2',
        content: '**Frameworks multiagente dividem a tarefa em papéis, o que cria repasses que precisam ser conferidos.** Comece com um agente e acrescente papéis só quando necessário.',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT) simula uma equipe de software. A última versão é a v0.8.1 (abril de 2024): confira a atividade antes de depender dele.',
          '[CrewAI](https://docs.crewai.com/) oferece Crews, em que os agentes decidem como colaborar, e Flows, em que você define a sequência.',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0 (julho de 2026) mudou a API; a API clássica `autogen` agora é o AG2 Classic, em manutenção.',
          'O repositório [AutoGen](https://github.com/microsoft/autogen) da Microsoft está arquivado; a Microsoft indica o Agent Framework a novos usuários.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT: agente clássico e plataforma',
        content: 'O laço original, em que você dá um objetivo e o agente planeja e age, fica na pasta `classic/` e recebe manutenção, não novidades. O desenvolvimento atual está na AutoGPT Platform hospedada (v0.12.3, 9 de dezembro de 2026). Veja nossa [análise do AutoGPT](/pt/power-local-llm/autogpt-local-review).',
      },
      guardrails: {
        id: 'guardrails',
        title: 'Como tornar mais confiáveis as tarefas de vários passos com agentes locais',
        content:
          '**Os erros se acumulam: se cada passo desse certo 95% das vezes e as falhas fossem independentes, 5 passos terminariam bem em cerca de 77% das vezes e 10 passos em cerca de 60%.** Execuções curtas e verificações rígidas ajudam mais que prompts longos.',
        items: [
          '**Defina o tamanho do contexto de propósito.** O Ollama escolhe o padrão pela VRAM: 4K abaixo de 24 GiB, 32K de 24 a 48 GiB, 256K com 48 GiB ou mais. Ele recomenda pelo menos 64.000 tokens para agentes e ferramentas de código.',
          '**Limite os loops.** Interrompa a execução quando a mesma ferramenta for chamada três vezes seguidas com os mesmos argumentos.',
          '**Confira o efeito, não a afirmação.** Leia o diff do git ou rode os testes; um agente pode declarar sucesso sem ter mudado nada.',
          '**Valide os argumentos das ferramentas.** Recuse a chamada que não siga o schema e devolva o erro ao modelo.',
          '**Divida trabalhos longos.** Faça um commit após cada subtarefa, para que um passo ruim custe só um revert.',
          'Para escolher o modelo, veja [os melhores modelos locais para tool calling](/pt/power-local-llm/best-local-models-tool-calling).',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: 'Tarefas que você nunca deve confiar a um agente',
        content:
          '**Algumas tarefas são incompatíveis com agentes, independentemente do harness.** Reconheça-as antes de desperdiçar uma tarde configurando regras de aprovação.',
        items: [
          '**Escritas em banco de dados de produção.** Um modelo que emite uma confiante consulta `DELETE FROM users WHERE active = false` contra uma tabela real é o incidente que este artigo existe para prevenir. Rode ferramentas de banco de dados com papéis somente leitura por padrão; suba um papel gravável separado apenas para tarefas que explicitamente precisem dele, e apenas pela duração dessas tarefas.',
          '**Qualquer coisa com dinheiro ou autenticação.** APIs de pagamento, emissão de tokens OAuth, criação de contas, mudanças de papel/permissão. O custo de uma chamada ruim é ilimitado; o ganho da automação é pequeno.',
          '**Planejamento de horizonte longo além de 8–10 passos.** Os agentes derivam em horizontes longos. O padrão certo é "o modelo propõe um plano, o humano aprova o plano, o modelo executa o plano um passo de cada vez" — não "o modelo planeja e executa uma tarefa de 25 passos autonomamente".',
          '**Tarefas em que você não consegue verificar o sucesso rapidamente.** Uma tarefa de scrape-e-resumo que você consegue ler em 2 minutos é um bom encaixe. Uma tarefa de "pesquise este mercado e produza um relatório" que você não consegue checar em menos de uma hora não é — você vai confiar no relatório porque verificá-lo custa mais do que reescrevê-lo.',
          '**Qualquer coisa que toque arquivos que você não tem backup.** Isole o servidor de sistema de arquivos a um único diretório de workspace. Trate o workspace como descartável. Se o agente consegue alcançar arquivos fora do workspace, você configurou o agente errado.',
          '**Infraestrutura multi-inquilino ou compartilhada.** Agentes locais são ferramentas de máquina pessoal em 2026. Runners de CI compartilhados, bancos de dados multi-inquilino e contas de nuvem compartilhadas são a superfície de ataque errada para um loop de agente sem supervisão.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Escolha sua ferramenta',
        content: 'Escolhas editoriais baseadas em recursos documentados.',
        columns: [
          'Sua situação',
          'Escolha',
        ],
        rows: [
          {
            'Sua situação': 'Programar no VS Code',
            Escolha: 'Cline com Ollama',
          },
          {
            'Sua situação': 'Fluxo com ferramentas e etapas fixas',
            Escolha: 'LangGraph ou CrewAI Flows',
          },
          {
            'Sua situação': 'Agente de código no terminal com sandbox',
            Escolha: 'Open Interpreter',
          },
          {
            'Sua situação': 'Experimentar equipes por papéis',
            Escolha: 'CrewAI Crews ou AG2',
          },
          {
            'Sua situação': 'Trabalho noturno sem supervisão',
            Escolha: 'Ainda não confie nisso',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Com qual agente local começar?',
            a: 'Para programar, nossa escolha editorial é Cline com Ollama e um modelo com chamada de ferramentas. Mantenha as aprovações.',
          },
          {
            q: 'Um agente local pode rodar sem supervisão?',
            a: 'Não recomendamos se ele escreve, apaga ou gasta. Erros se acumulam e o resultado precisa ser conferido.',
          },
          {
            q: 'Quais modelos servem?',
            a: 'Um modelo com chamada de ferramentas, como Qwen3-Coder 30B ou Gemma 4 26B. Veja nosso guia.',
          },
          {
            q: 'Quanto contexto os agentes precisam?',
            a: 'O Ollama recomenda pelo menos 64.000 tokens para agentes e ferramentas de código.',
          },
          {
            q: 'O Continue.dev ainda é mantido?',
            a: 'Não. O repositório está somente leitura desde a ida para o Cursor; a 2.0.0 é a última.',
          },
          {
            q: 'E o AutoGen?',
            a: 'O repositório AutoGen da Microsoft está arquivado. O AG2 é um projeto separado e o Agent Framework é o sucessor da Microsoft.',
          },
          {
            q: 'Agentes locais custam algo?',
            a: 'A inferência local não tem tarifa de API. Você paga hardware e energia.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do Cline no GitHub](https://github.com/cline/cline) — agente de codificação autônomo, documentação da superfície de ferramentas, configuração de aprovação automática.',
          '[Documentação do Continue.dev](https://docs.continue.dev/) — modo agent, indexação do codebase, configuração de provedores.',
          '[Documentação do LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) — biblioteca de orquestração, semântica de máquina de estados, interrupts de humano no loop.',
          '[Repositório do OpenInterpreter no GitHub](https://github.com/openinterpreter/openinterpreter) — agente de execução de código, modos de segurança, integração de modelos locais.',
          '[Repositório do MetaGPT no GitHub](https://github.com/FoundationAgents/MetaGPT) — framework multiagente, definições de papéis, configuração de provedor local.',
          '[Documentação do CrewAI](https://docs.crewai.com/) — arquitetura Crews vs Flows, integração local com Ollama/LiteLLM.',
          '[Guia do Ollama no AG2 (AutoGen)](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — tool-calling nativo, configuração de endpoint compatível com OpenAI para modelos locais.',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library) — modelos locais disponíveis, indicadores de suporte a tool-calling, opções de quantização.',
          '[Repositório do Continue](https://github.com/continuedev/continue) e [continue.dev](https://continue.dev): aviso de somente leitura, versão final 2.0.0, ida para o Cursor.',
          '[Repositório do AutoGen](https://github.com/microsoft/autogen): aviso de arquivamento; [versões do AG2](https://github.com/ag2ai/ag2/releases): v1.0 e separação do AG2 Classic.',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama): suporte a modelos locais.',
          '[Tamanho de contexto no Ollama](https://docs.ollama.com/context-length): padrões por VRAM e recomendação de 64.000 tokens.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Conecte o Ollama a bancos de dados e APIs com MCP: configuração de agente local 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — o que habilita os agentes por baixo dos panos; camada de protocolo para ferramentas de sistema de arquivos, banco de dados, navegador e GitHub.',
          '[Melhores modelos locais para tool calling em 2026](/pt/power-local-llm/best-local-models-tool-calling) — escolha de modelos para chamada de ferramentas.',
          '[Continue.dev vs Cline vs Aider: melhor agente de codificação local em 2026](/pt/power-local-llm/continue-dev-vs-cline-vs-aider-local) — comparação de harnesses adjacentes para trabalho no formato de codificação.',
          '[BabyAGI em 2026: do script viral ao framework de funções](/pt/power-local-llm/babyagi-review-autonomous-agent) — a história de um dos primeiros projetos virais de agente autônomo, e por que ele não suporta modelos locais.',
          '[Agentes de IA locais para fluxos de trabalho empresariais e conformidade na UE](/pt/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — contexto aplicado para empresas que operam sob GDPR / EU AI Act.',
          '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms) — referência de modelos para o panorama mais amplo de pesos abertos.',
          '[Power Local LLM Hub](/power-local-llm) — biblioteca completa de guias.',
          '[Resenha do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — uma extensão de agente de navegador para Chrome e Edge que funciona com modelos locais do Ollama.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Agentes de IA locais em 2026: qual ferramenta para cada tarefa',
      description: 'Ferramentas de agentes de IA locais comparadas por controle e situação do projeto: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/autonomous-local-agents-actually-work',
      inLanguage: 'pt-BR',
      datePublished: '2026-05-24',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'وكلاء الذكاء الاصطناعي المحليون 2026: أي أداة لأي مهمة',
    seoTitle: 'وكلاء محليون 2026: Cline وLangGraph وCrewAI وغيرها',
    intro:
      'تستطيع Cline وContinue.dev وLangGraph وOpen Interpreter وMetaGPT وCrewAI وAG2 وAutoGPT تشغيل نموذج محلي في مهام متعددة الخطوات، لكن بطرق مختلفة جداً. يستند هذا الدليل إلى مستودع كل مشروع وتوثيقه. لم نختبر هذه الوكلاء، لذلك لا يذكر معدلات نجاح.',
    metaDescription:
      'مقارنة أدوات الوكلاء المحليين حسب طريقة التحكم وحالة المشروع: Cline وContinue.dev وLangGraph وOpen Interpreter وMetaGPT وCrewAI وAG2 وAutoGPT.',
    twitterDescription:
      'أي وكيل محلي يناسب مهمتك؟ دليل قائم على التوثيق: التحكم والموافقات وحالة المشاريع.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      'مطورون ومشغلون تقنيون يختارون أداة وكيل محلي.',
    readTime: 'قراءة 8 دقائق',
    educationalLevel: 'Advanced',
    primaryTerm: 'local AI agent',
    targetKeywords: [
      'وكلاء الذكاء الاصطناعي المحليون 2026',
      'وكلاء مستقلون اختبار الواقع',
      'cline مقابل autogpt محلي',
      'أفضل إطار عمل وكيل محلي',
      'هل تعمل وكلاء الذكاء الاصطناعي فعلاً',
      'مقارنة وكلاء نماذج اللغة المحلية',
    ],
    leadAnswerBlock:
      '**اختيارنا التحريري: Cline مع Ollama للبرمجة، ومسار يحدده المطور (LangGraph أو CrewAI Flows) للخطوات الثابتة، وألا يعمل وكيل دون إشراف وله وصول إلى ما لا يمكنك استعادته.** تستند هذه الاختيارات إلى الميزات الموثقة، لا إلى اختبارات أجريناها.',
    quickAnswerTop: {
      ar: {
        question: 'هل تعمل الوكلاء المحلية في 2026؟',
        answer: 'يمكنها أداء مهام محدودة تحت الإشراف. ويتوقف مقدار الثقة على النموذج وطول السياق وآلية الموافقة وإمكانية التحقق من النتيجة. **للبرمجة ابدأ بـ Cline وOllama.**',
        bullets: [
          'يطلب Cline الموافقة بين الخطوات ما لم تكن الأداة في قائمة السماح.',
          'تناسب LangGraph وCrewAI Flows المسارات التي تحدد خطواتها بنفسك.',
          'Continue.dev للقراءة فقط ولم يعد يُصان.',
          'تتراكم الأخطاء، فاجعل التشغيل قصيراً وتحقق من النتيجة.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: 'أهم النقاط',
        anchor: '#key-takeaways',
      },
      {
        label: 'نظرة عامة',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: 'أطر تعدد الوكلاء',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: 'الموثوقية',
        anchor: '#guardrails',
      },
      {
        label: 'مهام لا تُسند للوكيل',
        anchor: '#never-trust',
      },
      {
        label: 'اختر أداتك',
        anchor: '#decision',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
      {
        label: 'مقالات ذات صلة',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: 'تغطي الشرائح: اختلاف ثماني أدوات وكلاء محلية وحالة مشاريعها واختيارات تحريرية حسب المهمة. نزّل ملف PDF للرجوع إليه.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**البرمجة:** اختيارنا التحريري Cline مع نموذج يدعم استدعاء الأدوات مثل Qwen3-Coder 30B.',
          '**المسارات الثابتة:** تتيح LangGraph أو CrewAI Flows تحديد تدفق التحكم بنفسك.',
          '**الحالة مهمة:** Continue.dev للقراءة فقط، وMetaGPT هادئ منذ أشهر، وMicrosoft AutoGen مؤرشف.',
          '**الإشراف:** وافق يدوياً على الكتابة وأوامر الصدفة واقرأ الفروقات.',
          '**لا قياسات:** لا نذكر معدلات نجاح لأننا لم نقِسها.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: 'كيف تختلف أدوات الوكلاء المحليين؟',
        content: 'النوع وطريقة التحكم وحالة المشروع من مستودع كل مشروع وتوثيقه.',
        columns: [
          'الأداة',
          'النوع',
          'طريقة التحكم',
          'الحالة',
        ],
        rows: [
          {
            'الأداة': 'Cline',
            'النوع': 'وكيل برمجة في VS Code',
            'طريقة التحكم': 'موافقات وقائمة سماح',
            'الحالة': 'v4.1.28، نوفمبر 2026',
          },
          {
            'الأداة': 'Continue.dev',
            'النوع': 'وضع الوكيل في المحرر',
            'طريقة التحكم': 'صلاحيات الأدوات',
            'الحالة': 'للقراءة فقط',
          },
          {
            'الأداة': 'LangGraph',
            'النوع': 'مكتبة تنسيق',
            'طريقة التحكم': 'رسم تكتبه بنفسك',
            'الحالة': 'إصدار ديسمبر 2026',
          },
          {
            'الأداة': 'Open Interpreter',
            'النوع': 'وكيل برمجة في الطرفية',
            'طريقة التحكم': 'أوضاع العزل',
            'الحالة': 'أعيد بناؤه بـ Rust',
          },
          {
            'الأداة': 'MetaGPT',
            'النوع': 'إطار متعدد الوكلاء',
            'طريقة التحكم': 'تعريف الأدوار',
            'الحالة': 'v0.8.1، أبريل 2024',
          },
          {
            'الأداة': 'CrewAI',
            'النوع': 'إطار متعدد الوكلاء',
            'طريقة التحكم': 'Crews أو Flows',
            'الحالة': 'إصدار ديسمبر 2026',
          },
          {
            'الأداة': 'AG2',
            'النوع': 'إطار متعدد الوكلاء',
            'طريقة التحكم': 'وكلاء في الشيفرة',
            'الحالة': 'v1.0، يوليو 2026',
          },
          {
            'الأداة': 'AutoGPT classic',
            'النوع': 'وكيل يقوده هدف',
            'طريقة التحكم': 'هدف ثم حلقة',
            'الحالة': 'صيانة فقط',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama: اختيارنا للبرمجة',
        content: '[Cline](https://github.com/cline/cline) إضافة لمحرر VS Code. يقترح النموذج خطة في وضع Plan وينفذها في وضع Act بأدوات القراءة والبحث والتحرير وتشغيل الأوامر، ويطلب الموافقة إلا للأدوات المدرجة في قائمة السماح. ومنذ الإصدار 4 يعمل على Cline SDK، لذلك تختلف أسماء الأدوات عن الأدلة الأقدم. وتوصي [Ollama](https://docs.ollama.com/context-length) بسياق لا يقل عن 64,000 رمز للوكلاء وأدوات البرمجة. اجعل الموافقة التلقائية للقراءة فقط.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev: يُثبَّت لكنه لم يعد يُصان',
        content: 'انضم Continue إلى Cursor. مستودع [continuedev/continue](https://github.com/continuedev/continue) للقراءة فقط، والإصدار الأخير 2.0.0 (19 يونيو 2026) بترخيص Apache 2.0. لا تنتظر إصلاحات جديدة، واختر أداة أخرى للتثبيت الجديد.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph: عندما تحدد الخطوات',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) مكتبة تنسيق: تكتب العقد والحواف ويمكنك إيقاف التشغيل مؤقتاً لموافقة بشرية. تمنحك التحكم، لكن عليك بناء الرسم واختباره. تناسب مسارات الخوادم ذات الأدوات الثابتة.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter: تأكد من الأداة التي تحصل عليها',
        content: 'يقدّم مستودع [Open Interpreter](https://github.com/openinterpreter/openinterpreter) الآن وكيل برمجة بلغة Rust متفرعاً من OpenAI Codex، مع وضعي عزل للقراءة فقط وللكتابة داخل مساحة العمل. وتصف الأدلة القديمة أداة Python السابقة التي كانت تنفذ الشيفرة بعد التأكيد. لا توقف التأكيد أو العزل على جهاز فيه بيانات مهمة.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: 'أطر تعدد الوكلاء: MetaGPT وCrewAI وAG2',
        content: '**تقسّم أطر تعدد الوكلاء العمل إلى أدوار، فتزيد عمليات التسليم التي يجب التحقق منها.** ابدأ بوكيل واحد وأضف الأدوار عند الحاجة فقط.',
        items: [
          'يحاكي [MetaGPT](https://github.com/FoundationAgents/MetaGPT) فريق برمجيات. آخر إصدار له v0.8.1 (أبريل 2024)، فتحقق من نشاطه قبل الاعتماد عليه.',
          'يقدم [CrewAI](https://docs.crewai.com/) نمط Crews الذي يقرر فيه الوكلاء كيف يتعاونون، ونمط Flows الذي تحدد أنت ترتيبه.',
          'غيّر [AG2](https://github.com/ag2ai/ag2/releases) الإصدار v1.0 (يوليو 2026) واجهته؛ وصارت واجهة `autogen` القديمة هي AG2 Classic في وضع الصيانة.',
          'مستودع [AutoGen](https://github.com/microsoft/autogen) من Microsoft مؤرشف، وتوجّه Microsoft المستخدمين الجدد إلى Agent Framework.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT: الوكيل الكلاسيكي والمنصة',
        content: 'الحلقة الأصلية، التي تعطيها هدفاً فيخطط الوكيل ويتصرف، موجودة في مجلد `classic/` وتتلقى صيانة دون ميزات جديدة. ويتركز التطوير الحالي في AutoGPT Platform المستضافة (v0.12.3، 9 ديسمبر 2026). راجع [مراجعتنا لـ AutoGPT](/ar/power-local-llm/autogpt-local-review).',
      },
      guardrails: {
        id: 'guardrails',
        title: 'كيف تجعل مهام الوكيل المحلي متعددة الخطوات أكثر موثوقية',
        content:
          '**الأخطاء تتراكم: لو نجحت كل خطوة بنسبة 95% وكانت الإخفاقات مستقلة، لاكتملت مهمة من 5 خطوات بنحو 77% من المرات، ومن 10 خطوات بنحو 60%.** المهام القصيرة والفحوص الصارمة أنفع من المطالبات الأطول.',
        items: [
          '**اضبط طول السياق بنفسك.** يختار Ollama القيمة الافتراضية حسب VRAM: ‏4K دون 24 GiB، و32K من 24 إلى 48 GiB، و256K من 48 GiB فأكثر. ويوصي بما لا يقل عن 64,000 رمز للوكلاء وأدوات البرمجة.',
          '**ضع حداً للتكرار.** أوقف التنفيذ عند استدعاء الأداة نفسها بالمعاملات نفسها ثلاث مرات متتالية.',
          '**تحقّق من الأثر لا من الادعاء.** اقرأ diff في git أو شغّل الاختبارات؛ فقد يعلن الوكيل النجاح دون أن يغيّر شيئاً.',
          '**تحقّق من معاملات الأدوات.** ارفض الاستدعاء المخالف للمخطط وأعد الخطأ إلى النموذج.',
          '**قسّم الأعمال الطويلة.** نفّذ commit بعد كل مهمة فرعية، فلا تكلّف الخطوة الخاطئة سوى revert واحد.',
          'لاختيار النموذج راجع [أفضل النماذج المحلية لاستدعاء الأدوات](/ar/power-local-llm/best-local-models-tool-calling).',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: 'مهام لا ينبغي أن تعهد بها لوكيل أبداً',
        content:
          '**بعض المهام غير متوافقة مع الوكلاء بصرف النظر عن الإطار.** تعرّف عليها قبل إضاعة بعد ظهر في ضبط قواعد الموافقة.',
        items: [
          '**الكتابة في قواعد بيانات الإنتاج.** نموذج يُصدر بثقة استعلام `DELETE FROM users WHERE active = false` على جدول حقيقي هو الحادث الذي وُجد هذا المقال لمنعه. شغّل أدوات قواعد البيانات بأدوار للقراءة فقط افتراضياً؛ أنشئ دوراً منفصلاً للكتابة فقط للمهام التي تستلزمه صراحةً وفقط لمدتها.',
          '**أي شيء يتعلق بالمال أو المصادقة.** واجهات الدفع البرمجية، وإصدار رموز OAuth، وإنشاء الحسابات، وتغييرات الأدوار والصلاحيات. تكلفة استدعاء خاطئ غير محدودة؛ فائدة الأتمتة صغيرة.',
          '**التخطيط طويل الأمد فوق 8–10 خطوات.** الوكلاء ينجرفون في الآفاق الطويلة. النمط الصحيح هو "النموذج يقترح خطة، البشر يوافقون على الخطة، النموذج ينفّذ الخطة خطوة خطوة" — لا "النموذج يخطّط وينفّذ مهمة من 25 خطوة باستقلالية".',
          '**المهام التي لا تستطيع التحقق من نجاحها سريعاً.** مهمة جمع وتلخيص تستطيع قراءتها في دقيقتين مناسبة. مهمة "ابحث في هذا السوق وأنتج تقريراً" لا تستطيع التحقق منها في أقل من ساعة غير مناسبة — ستثق بالتقرير لأن التحقق يكلّف أكثر من إعادة الكتابة.',
          '**أي شيء يمسّ ملفات ليس لديك نسخة احتياطية منها.** اعزل خادم نظام الملفات على مجلد مساحة عمل واحد. عامل مساحة العمل كأنها للاستخدام والاستبعاد. إن استطاع الوكيل الوصول لملفات خارج مساحة العمل، فقد أعددته بشكل خاطئ.',
          '**البنية التحتية المشتركة أو متعددة المستأجرين.** الوكلاء المحليون أدوات آلة شخصية في 2026. أجهزة تشغيل CI المشتركة وقواعد البيانات متعددة المستأجرين والحسابات السحابية المشتركة هي سطح الهجوم الخاطئ لحلقة وكيل دون إشراف.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'اختر أداتك',
        content: 'اختيارات تحريرية مبنية على الميزات الموثقة.',
        columns: [
          'حالتك',
          'الاختيار',
        ],
        rows: [
          {
            'حالتك': 'البرمجة داخل VS Code',
            'الاختيار': 'Cline مع Ollama',
          },
          {
            'حالتك': 'مسار بأدوات وخطوات ثابتة',
            'الاختيار': 'LangGraph أو CrewAI Flows',
          },
          {
            'حالتك': 'وكيل طرفية مع عزل',
            'الاختيار': 'Open Interpreter',
          },
          {
            'حالتك': 'تجربة فرق الأدوار',
            'الاختيار': 'CrewAI Crews أو AG2',
          },
          {
            'حالتك': 'عمل ليلي دون إشراف',
            'الاختيار': 'لا تعتمد عليه بعد',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'بأي وكيل محلي أبدأ؟',
            a: 'للبرمجة اختيارنا التحريري Cline مع Ollama ونموذج يدعم استدعاء الأدوات، مع إبقاء الموافقات مفعّلة.',
          },
          {
            q: 'هل يعمل الوكيل المحلي دون إشراف؟',
            a: 'لا ننصح بذلك إذا كان يكتب أو يحذف أو ينفق. تتراكم الأخطاء ويجب التحقق من النتيجة.',
          },
          {
            q: 'أي النماذج مناسبة؟',
            a: 'نموذج يدعم استدعاء الأدوات مثل Qwen3-Coder 30B أو Gemma 4 26B. راجع دليلنا المخصص.',
          },
          {
            q: 'كم يحتاج من السياق؟',
            a: 'توصي Ollama بما لا يقل عن 64,000 رمز للوكلاء وأدوات البرمجة.',
          },
          {
            q: 'هل ما زال Continue.dev يُصان؟',
            a: 'لا. المستودع للقراءة فقط منذ انضمامه إلى Cursor، و2.0.0 هو الإصدار الأخير.',
          },
          {
            q: 'وماذا عن AutoGen؟',
            a: 'مستودع AutoGen من Microsoft مؤرشف. وAG2 مشروع مستقل، وخليفة Microsoft هو Agent Framework.',
          },
          {
            q: 'هل للوكلاء المحلية تكلفة؟',
            a: 'لا رسوم واجهة برمجية للاستدلال المحلي، لكنك تدفع ثمن العتاد والكهرباء.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع Cline على GitHub](https://github.com/cline/cline) — وكيل برمجة مستقل، وثائق سطح الأدوات، وإعداد الموافقة التلقائية.',
          '[وثائق Continue.dev](https://docs.continue.dev/) — وضع Agent، وفهرسة قاعدة الكود، وإعداد المزوّدين.',
          '[وثائق LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) — مكتبة التنسيق، ودلالات آلة الحالات، ومقاطعات البشر في الحلقة.',
          '[مستودع OpenInterpreter على GitHub](https://github.com/openinterpreter/openinterpreter) — وكيل تنفيذ الكود، وأوضاع الأمان، وتكامل النماذج المحلية.',
          '[مستودع MetaGPT على GitHub](https://github.com/FoundationAgents/MetaGPT) — إطار متعدد الوكلاء، وتعريفات الأدوار، وإعداد المزوّد المحلي.',
          '[توثيق CrewAI](https://docs.crewai.com/) — بنية Crews مقابل Flows، والتكامل المحلي مع Ollama/LiteLLM.',
          '[دليل Ollama في AG2 (AutoGen)](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — استدعاء الأدوات الأصلي، وإعداد نقطة نهاية متوافقة مع OpenAI للنماذج المحلية.',
          '[مكتبة نماذج Ollama](https://ollama.com/library) — النماذج المحلية المتاحة، ومؤشرات دعم استدعاء الأدوات، وخيارات التكميم.',
          '[مستودع Continue](https://github.com/continuedev/continue) و[continue.dev](https://continue.dev) — إشعار القراءة فقط، الإصدار الأخير 2.0.0، الانضمام إلى Cursor.',
          '[مستودع AutoGen](https://github.com/microsoft/autogen) — إشعار الأرشفة؛ [إصدارات AG2](https://github.com/ag2ai/ag2/releases) — v1.0 وفصل AG2 Classic.',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama) — دعم النماذج المحلية.',
          '[طول السياق في Ollama](https://docs.ollama.com/context-length) — القيم الافتراضية حسب VRAM وتوصية 64,000 رمز.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[ربط Ollama بقواعد البيانات وواجهات برمجة التطبيقات عبر MCP: إعداد الوكيل المحلي 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — ما يُمكّن الوكلاء تحت السطح؛ طبقة البروتوكول لأدوات نظام الملفات وقاعدة البيانات والمتصفح وGitHub.',
          '[أفضل النماذج المحلية لاستدعاء الأدوات في 2026](/ar/power-local-llm/best-local-models-tool-calling) — اختيار النماذج لاستدعاء الأدوات.',
          '[Continue.dev مقابل Cline مقابل Aider: أفضل وكيل برمجة محلي في 2026](/ar/power-local-llm/continue-dev-vs-cline-vs-aider-local) — مقارنة الأطر المجاورة لعمل ذي طابع برمجي.',
          '[BabyAGI في 2026: من نص برمجي منتشر إلى إطار وظائف](/ar/power-local-llm/babyagi-review-autonomous-agent) — تاريخ أحد أوائل مشاريع العملاء المستقلين المنتشرة بسرعة، ولماذا لا يدعم النماذج المحلية.',
          '[وكلاء الذكاء الاصطناعي المحليون لسير عمل الأعمال والامتثال في الاتحاد الأوروبي](/ar/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — سياق تطبيقي للمؤسسات التي تعمل بموجب GDPR/قانون الذكاء الاصطناعي الأوروبي.',
          '[أفضل نماذج اللغة المحلية في 2026](/ar/local-llms/best-local-llms) — مرجع النماذج للمشهد الأشمل للأوزان المفتوحة.',
          '[مركز Power Local LLM](/power-local-llm) — المكتبة الكاملة للأدلة.',
          '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — إضافة وكيل متصفح لـ Chrome وEdge تعمل مع نماذج Ollama المحلية.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'وكلاء الذكاء الاصطناعي المحليون 2026: أي أداة لأي مهمة',
      description: 'مقارنة أدوات الوكلاء المحليين حسب طريقة التحكم وحالة المشروع: Cline وContinue.dev وLangGraph وOpen Interpreter وMetaGPT وCrewAI وAG2 وAutoGPT.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/autonomous-local-agents-actually-work',
      inLanguage: 'ar',
      datePublished: '2026-05-07',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-12',
    next_refresh_due: '2027-06-12',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: '2026년 로컬 AI 에이전트: 작업별로 어떤 도구가 맞을까',
    seoTitle: '로컬 AI 에이전트 2026: Cline, LangGraph, CrewAI 외',
    intro:
      'Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT는 모두 로컬 모델로 여러 단계의 작업을 수행할 수 있지만 방식이 크게 다릅니다. 이 가이드는 각 프로젝트의 저장소와 문서를 근거로 합니다. 이 에이전트들을 테스트하지 않았으므로 성공률은 제시하지 않습니다.',
    metaDescription:
      '로컬 AI 에이전트 도구를 제어 방식과 프로젝트 상태로 비교: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
    twitterDescription:
      '작업에 맞는 로컬 AI 에이전트는? 공식 자료로 본 제어, 승인, 프로젝트 상태.',
    current_models_mentioned: [
      'Qwen3-Coder 30B',
      'Gemma 4 26B',
    ],
    current_hardware_mentioned: [],
    audience:
      '로컬 AI 에이전트 도구를 고르는 개발자와 기술 담당자.',
    readTime: '읽는 데 약 8분',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 AI 에이전트',
    targetKeywords: [
      '로컬 ai 에이전트 2026',
      '자율 에이전트 실제 분석',
      'cline vs autogpt 로컬',
      '최고 로컬 에이전트 프레임워크',
      '로컬 ai 에이전트 실제로 작동하나',
      '로컬 llm 에이전트 비교',
    ],
    leadAnswerBlock:
      '**편집부 추천: 코딩에는 Cline과 Ollama, 고정된 업무 절차에는 개발자가 정의하는 파이프라인(LangGraph 또는 CrewAI Flows). 복구할 수 없는 데이터에 접근하는 에이전트는 무인으로 두지 마세요.** 이 추천은 문서화된 기능에 근거하며 자체 테스트가 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년에 로컬 AI 에이전트는 쓸 만한가요?',
        answer: '범위가 정해지고 사람이 감독하는 작업은 가능합니다. 얼마나 믿을지는 모델, 컨텍스트 길이, 승인 방식, 결과 확인 가능성에 달렸습니다. **코딩은 Cline과 Ollama로 시작하세요.**',
        bullets: [
          'Cline은 허용 목록에 없는 도구는 단계 사이에 승인을 요청합니다.',
          'LangGraph와 CrewAI Flows는 단계를 직접 정의하는 파이프라인에 적합합니다.',
          'Continue.dev는 읽기 전용이며 더 이상 관리되지 않습니다.',
          '오류는 누적되므로 실행을 짧게 하고 결과를 확인하세요.',
        ],
        updatedDate: '2026-12-12',
      },
    },
    toc: [
      {
        label: '핵심 요약',
        anchor: '#key-takeaways',
      },
      {
        label: '개요',
        anchor: '#reality-table',
      },
      {
        label: 'Cline + Ollama',
        anchor: '#cline-ollama',
      },
      {
        label: 'Continue.dev',
        anchor: '#continue-agent',
      },
      {
        label: 'LangGraph',
        anchor: '#langgraph',
      },
      {
        label: 'Open Interpreter',
        anchor: '#openinterpreter',
      },
      {
        label: '멀티에이전트',
        anchor: '#multi-agent-orchestration',
      },
      {
        label: 'AutoGPT',
        anchor: '#autogpt',
      },
      {
        label: '신뢰성',
        anchor: '#guardrails',
      },
      {
        label: '맡기지 말아야 할 작업',
        anchor: '#never-trust',
      },
      {
        label: '선택하기',
        anchor: '#decision',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
    ],
    gammaEmbedUrl: '/presentations/autonomous-local-agents-actually-work-static.html',
    gammaDescription: '슬라이드는 로컬 AI 에이전트 도구 8종의 차이, 프로젝트 상태, 작업별 편집부 추천을 다룹니다. PDF를 내려받아 참고하세요.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**코딩:** Qwen3-Coder 30B 같은 도구 호출 모델과 Cline이 편집부 추천입니다.',
          '**고정 절차:** LangGraph나 CrewAI Flows는 제어 흐름을 직접 정할 수 있습니다.',
          '**상태 확인:** Continue.dev는 읽기 전용, MetaGPT는 몇 달째 조용하며 Microsoft AutoGen은 보관 처리되었습니다.',
          '**감독:** 쓰기와 셸 명령은 직접 승인하고 diff를 읽으세요.',
          '**벤치마크 없음:** 측정하지 않았으므로 성공률을 제시하지 않습니다.',
        ],
      },
      realityTable: {
        id: 'reality-table',
        title: '로컬 에이전트 도구는 어떻게 다른가요?',
        content: '유형, 제어 방식, 프로젝트 상태는 각 저장소와 문서 기준입니다.',
        columns: [
          '도구',
          '유형',
          '제어 방식',
          '상태',
        ],
        rows: [
          {
            '도구': 'Cline',
            '유형': 'VS Code 코딩 에이전트',
            '제어 방식': '승인과 허용 목록',
            '상태': 'v4.1.28, 2026년 11월',
          },
          {
            '도구': 'Continue.dev',
            '유형': 'IDE 에이전트 모드',
            '제어 방식': '도구 권한',
            '상태': '읽기 전용',
          },
          {
            '도구': 'LangGraph',
            '유형': '오케스트레이션 라이브러리',
            '제어 방식': '직접 작성한 그래프',
            '상태': '2026년 12월 릴리스',
          },
          {
            '도구': 'Open Interpreter',
            '유형': '터미널 코딩 에이전트',
            '제어 방식': '샌드박스 모드',
            '상태': 'Rust로 재작성',
          },
          {
            '도구': 'MetaGPT',
            '유형': '멀티에이전트 프레임워크',
            '제어 방식': '역할 정의',
            '상태': 'v0.8.1, 2024년 4월',
          },
          {
            '도구': 'CrewAI',
            '유형': '멀티에이전트 프레임워크',
            '제어 방식': 'Crews 또는 Flows',
            '상태': '2026년 12월 릴리스',
          },
          {
            '도구': 'AG2',
            '유형': '멀티에이전트 프레임워크',
            '제어 방식': '코드로 정의',
            '상태': 'v1.0, 2026년 7월',
          },
          {
            '도구': 'AutoGPT classic',
            '유형': '목표 기반 에이전트',
            '제어 방식': '목표 후 반복',
            '상태': '유지보수만',
          },
        ],
      },
      clineOllama: {
        id: 'cline-ollama',
        title: 'Cline + Ollama: 코딩 추천',
        content: '[Cline](https://github.com/cline/cline)은 VS Code 확장입니다. 모델이 Plan 모드에서 계획을 제안하고 Act 모드에서 읽기, 검색, 편집, 명령 실행 도구로 수행하며, 허용 목록에 없는 도구는 승인을 요청합니다. 버전 4부터 Cline SDK에서 동작해 도구 이름이 이전 가이드와 다릅니다. 에이전트와 코딩 도구에는 [Ollama가 64,000토큰 이상](https://docs.ollama.com/context-length)의 컨텍스트를 권장합니다. 읽기만 자동 승인하세요.',
      },
      continueAgent: {
        id: 'continue-agent',
        title: 'Continue.dev: 설치는 되지만 관리 종료',
        content: 'Continue는 Cursor에 합류했습니다. [continuedev/continue](https://github.com/continuedev/continue) 저장소는 읽기 전용이며 마지막 2.0.0(2026년 6월 19일)은 Apache 2.0입니다. 추가 수정은 없으니 새 설치에는 다른 도구를 고르세요.',
      },
      langgraph: {
        id: 'langgraph',
        title: 'LangGraph: 단계를 직접 정의할 때',
        content: '[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)는 오케스트레이션 라이브러리입니다. 노드와 엣지를 작성하고 interrupt로 사람의 승인을 위해 실행을 멈출 수 있습니다. 제어력은 있지만 그래프는 직접 만들고 시험해야 합니다. 도구가 고정된 서버 작업에 적합합니다.',
      },
      openinterpreter: {
        id: 'openinterpreter',
        title: 'Open Interpreter: 어떤 도구를 받는지 확인',
        content: '[Open Interpreter](https://github.com/openinterpreter/openinterpreter) 저장소는 이제 OpenAI Codex에서 포크한 Rust 코딩 에이전트를 제공하며 읽기 전용 및 작업 공간 쓰기 샌드박스가 있습니다. 예전 가이드는 확인 후 코드를 실행하던 이전 Python 도구를 설명합니다. 중요한 데이터가 있는 PC에서는 확인이나 샌드박스를 끄지 마세요.',
      },
      multiAgentOrchestration: {
        id: 'multi-agent-orchestration',
        title: '멀티에이전트 프레임워크: MetaGPT, CrewAI, AG2',
        content: '**멀티에이전트 프레임워크는 작업을 역할로 나누어 확인해야 할 인계가 늘어납니다.** 하나의 에이전트로 시작하고 꼭 필요할 때만 역할을 추가하세요.',
        items: [
          '[MetaGPT](https://github.com/FoundationAgents/MetaGPT)는 소프트웨어 팀을 모사합니다. 마지막 릴리스는 v0.8.1(2024년 4월)이므로 의존하기 전에 활동을 확인하세요.',
          '[CrewAI](https://docs.crewai.com/)는 에이전트가 협업 방식을 정하는 Crews와 순서를 직접 정하는 Flows를 제공합니다.',
          '[AG2](https://github.com/ag2ai/ag2/releases) v1.0(2026년 7월)에서 API가 바뀌었고, 기존 `autogen` API는 유지보수 모드의 AG2 Classic이 되었습니다.',
          'Microsoft의 [AutoGen](https://github.com/microsoft/autogen) 저장소는 보관 처리되었고 신규 사용자에게 Agent Framework를 안내합니다.',
        ],
      },
      autogpt: {
        id: 'autogpt',
        title: 'AutoGPT: 클래식 에이전트와 Platform',
        content: '목표를 주면 에이전트가 계획하고 행동하는 원래의 반복 구조는 `classic/` 폴더에 있으며 새 기능 없이 유지보수됩니다. 현재 개발은 호스팅형 AutoGPT Platform(v0.12.3, 2026년 12월 9일)에 집중됩니다. [AutoGPT 리뷰](/ko/power-local-llm/autogpt-local-review)를 참고하세요.',
      },
      guardrails: {
        id: 'guardrails',
        title: '여러 단계의 로컬 에이전트 작업을 더 안정적으로 만드는 방법',
        content:
          '**오류는 누적됩니다. 각 단계의 성공률이 95%이고 실패가 서로 독립이라면 5단계 작업은 약 77%, 10단계는 약 60%만 끝까지 성공합니다.** 긴 프롬프트보다 짧은 작업과 엄격한 확인이 더 효과적입니다.',
        items: [
          '**context 길이를 직접 정하십시오.** Ollama의 기본값은 VRAM에 따라 정해집니다. 24 GiB 미만은 4K, 24~48 GiB는 32K, 48 GiB 이상은 256K입니다. 에이전트와 코딩 도구에는 최소 64,000 토큰을 권장합니다.',
          '**반복을 제한하십시오.** 같은 도구가 같은 인수로 세 번 연속 호출되면 실행을 중단하십시오.',
          '**주장이 아니라 결과를 확인하십시오.** git diff를 읽거나 테스트를 실행하십시오. 에이전트는 아무것도 바꾸지 않고도 성공했다고 보고할 수 있습니다.',
          '**도구 인수를 검증하십시오.** 스키마에 맞지 않는 호출은 거부하고 오류를 모델에 돌려주십시오.',
          '**긴 작업은 나누십시오.** 하위 작업마다 commit하면 잘못된 단계는 revert 한 번으로 되돌릴 수 있습니다.',
          '모델 선택은 [tool calling에 좋은 로컬 모델](/ko/power-local-llm/best-local-models-tool-calling)을 참고하십시오.',
        ],
      },
      neverTrust: {
        id: 'never-trust',
        title: '에이전트에게 절대 맡기지 말아야 할 작업',
        content:
          '**일부 작업은 하네스에 관계없이 에이전트와 호환되지 않습니다.** 승인 규칙 설정에 오후를 낭비하기 전에 인식하십시오.',
        items: [
          '**프로덕션 데이터베이스 쓰기.** 실제 테이블에 대해 자신 있게 `DELETE FROM users WHERE active = false` 쿼리를 실행하는 모델이 이 기사가 존재하는 사고입니다. 기본적으로 읽기 전용 역할로 데이터베이스 도구를 실행하십시오. 별도의 쓰기 역할은 명시적으로 필요한 작업에만, 해당 작업 기간 동안만 활성화하십시오.',
          '**돈이나 인증과 관련된 모든 것.** 결제 API, OAuth 토큰 발급, 계정 생성, 역할 및 권한 변경. 잘못된 호출의 비용은 무제한이며, 자동화의 이점은 작습니다.',
          '**8–10단계를 초과하는 장기 계획.** 에이전트는 장기 계획에서 표류합니다. 올바른 패턴은 "모델이 계획을 제안하고, 인간이 계획을 승인하고, 모델이 단계별로 계획을 실행"이며, "모델이 25단계 작업을 자율적으로 계획하고 실행"이 아닙니다.',
          '**성공을 빠르게 확인할 수 없는 작업.** 2분 안에 읽을 수 있는 스크레이프-요약 작업이 좋은 후보입니다. 한 시간 미만으로 확인할 수 없는 "이 시장 리서치 후 보고서 작성" 작업은 그렇지 않습니다. 확인 비용이 재작성 비용보다 크기 때문에 보고서를 신뢰할 것입니다.',
          '**백업이 없는 파일을 건드리는 모든 것.** 파일 시스템 접근을 단일 작업 디렉터리로 제한하십시오. 작업 공간을 일회용으로 취급하십시오. 에이전트가 작업 공간 밖의 파일에 접근할 수 있다면 에이전트를 잘못 설정한 것입니다.',
          '**멀티테넌트 또는 공유 인프라.** 로컬 에이전트는 2026년에 개인 머신 도구입니다. 공유 CI 러너, 멀티테넌트 데이터베이스, 공유 클라우드 계정은 무감독 에이전트 루프에 잘못된 공격 표면입니다.',
        ],
      },
      decision: {
        id: 'decision',
        title: '선택하기',
        content: '문서화된 기능에 근거한 편집부 추천입니다.',
        columns: [
          '상황',
          '선택',
        ],
        rows: [
          {
            '상황': 'VS Code에서 코딩',
            '선택': 'Cline과 Ollama',
          },
          {
            '상황': '도구와 단계가 고정된 작업',
            '선택': 'LangGraph 또는 CrewAI Flows',
          },
          {
            '상황': '샌드박스가 있는 터미널 에이전트',
            '선택': 'Open Interpreter',
          },
          {
            '상황': '역할 팀 실험',
            '선택': 'CrewAI Crews 또는 AG2',
          },
          {
            '상황': '밤새 무인 작업',
            '선택': '아직 의존하지 마세요',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '어떤 로컬 에이전트로 시작할까요?',
            a: '코딩은 Cline, Ollama, 도구 호출 모델이 편집부 추천입니다. 승인은 켜 두세요.',
          },
          {
            q: '로컬 에이전트를 무인으로 돌려도 되나요?',
            a: '쓰기, 삭제, 지출이 있으면 권하지 않습니다. 오류가 누적되며 결과 확인이 필요합니다.',
          },
          {
            q: '어떤 모델이 맞나요?',
            a: 'Qwen3-Coder 30B나 Gemma 4 26B처럼 도구 호출을 지원하는 모델입니다. 전용 가이드를 참고하세요.',
          },
          {
            q: '컨텍스트는 얼마나 필요한가요?',
            a: 'Ollama는 에이전트와 코딩 도구에 64,000토큰 이상을 권장합니다.',
          },
          {
            q: 'Continue.dev는 관리되나요?',
            a: '아니요. Cursor 합류 후 저장소는 읽기 전용이며 2.0.0이 마지막입니다.',
          },
          {
            q: 'AutoGen은요?',
            a: 'Microsoft AutoGen 저장소는 보관되었습니다. AG2는 별도 프로젝트이고 Microsoft의 후속은 Agent Framework입니다.',
          },
          {
            q: '비용이 드나요?',
            a: '로컬 추론에는 API 요금이 없습니다. 하드웨어와 전기료가 듭니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Cline GitHub 리포지터리](https://github.com/cline/cline) — 자율 코딩 에이전트, 도구 표면 문서, 자동 승인 설정.',
          '[Continue.dev 문서](https://docs.continue.dev/) — agent 모드, 코드베이스 인덱싱, 제공자 설정.',
          '[LangGraph 문서](https://docs.langchain.com/oss/python/langgraph/overview) — 오케스트레이션 라이브러리, 상태 머신 시맨틱, 인간-루프 중단.',
          '[OpenInterpreter GitHub 리포지터리](https://github.com/openinterpreter/openinterpreter) — 코드 실행 에이전트, 보안 모드, 로컬 모델 통합.',
          '[MetaGPT GitHub 리포지터리](https://github.com/FoundationAgents/MetaGPT) — 멀티에이전트 프레임워크, 역할 정의, 로컬 제공자 설정.',
          '[CrewAI 문서](https://docs.crewai.com/) — Crews 대 Flows 아키텍처, 로컬 Ollama/LiteLLM 통합.',
          '[AG2(AutoGen) Ollama 가이드](https://docs.ag2.ai/latest/docs/user-guide/models/ollama/) — 네이티브 tool-calling, 로컬 모델용 OpenAI 호환 엔드포인트 설정.',
          '[Ollama 모델 라이브러리](https://ollama.com/library) — 사용 가능한 로컬 모델, tool-calling 지원 표시, 양자화 옵션.',
          '[Continue 저장소](https://github.com/continuedev/continue)와 [continue.dev](https://continue.dev) — 읽기 전용 안내, 마지막 2.0.0 릴리스, Cursor 합류.',
          '[AutoGen 저장소](https://github.com/microsoft/autogen) — 보관 안내; [AG2 릴리스](https://github.com/ag2ai/ag2/releases) — v1.0과 AG2 Classic 분리.',
          '[Microsoft Agent Framework: Ollama](https://learn.microsoft.com/en-us/agent-framework/agents/providers/ollama) — 로컬 모델 지원.',
          '[Ollama context 길이](https://docs.ollama.com/context-length) — VRAM별 기본값과 64,000 토큰 권장.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[MCP로 Ollama를 데이터베이스와 API에 연결하기: 2026년 로컬 에이전트 설정](/ko/power-local-llm/local-ai-agents-with-mcp) — 에이전트를 지원하는 것. 파일 시스템, 데이터베이스, 브라우저, GitHub 도구를 위한 프로토콜 레이어.',
          '[2026년 Tool Calling을 위한 최고의 로컬 모델](/ko/power-local-llm/best-local-models-tool-calling) — 도구 호출용 모델 선택.',
          '[Continue.dev vs Cline vs Aider: 2026년 최고의 로컬 코딩 에이전트](/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 코딩 유형 작업을 위한 인접 하네스 비교.',
          '[BabyAGI 2026: 바이럴 스크립트에서 함수 프레임워크로](/ko/power-local-llm/babyagi-review-autonomous-agent) — 가장 초기에 바이럴이 된 자율 에이전트 프로젝트 중 하나의 역사와, 로컬 모델을 지원하지 않는 이유.',
          '[EU 준법 및 기업 워크플로를 위한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-business-workflows-eu-compliance) — GDPR/EU AI Act 하에 운영하는 기업을 위한 응용 컨텍스트.',
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms) — 더 넓은 오픈 웨이트 환경의 모델 참조.',
          '[Power Local LLM 허브](/power-local-llm) — 전체 가이드 라이브러리.',
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 로컬 Ollama 모델로 동작하는 Chrome·Edge용 브라우저 에이전트 확장.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '2026년 로컬 AI 에이전트: 작업별로 어떤 도구가 맞을까',
      description: '로컬 AI 에이전트 도구를 제어 방식과 프로젝트 상태로 비교: Cline, Continue.dev, LangGraph, Open Interpreter, MetaGPT, CrewAI, AG2, AutoGPT.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/autonomous-local-agents-actually-work',
      inLanguage: 'ko',
      datePublished: '2026-05-07',
      dateModified: '2026-12-12',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Advanced',
    },
  },
}
