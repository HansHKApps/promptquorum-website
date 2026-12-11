// Auto-generated from src/lib/local-llms/content.ts
// Slug: local-ai-agents-langgraph-ollama
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "Local AI Agents With LangGraph and Ollama: Build Autonomous Decision-Making Systems",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-en.webp",
    "seoTitle": "Build Local AI Agents With LangGraph + Ollama (2026)",
    "intro": "AI agents follow a loop: observe the context, reason about the next action, call a tool, then repeat until the task is done. This page builds one with LangChain's `create_agent` (which runs on LangGraph) and a tool-calling model served by Ollama. It lists current package versions, a code example written against the documented API, how to cap the loop, and what stays on your machine.",
    "metaDescription": "Build a local AI agent with LangChain create_agent, LangGraph and Ollama: current code, tool-calling models, loop limits and package versions. Python 3.11+.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**An AI agent is an LLM that calls tools in a loop. With LangChain 1.x `create_agent` (built on LangGraph) and a tool-calling model in Ollama, the model runs on your own hardware.** The page gives current code, package versions, loop limits and the privacy limits of tools.",
    "audience": "Engineers deploying local LLMs in production or enterprise environments",
    "readTime": "13 min read",
    "educationalLevel": "Advanced",
    "primaryTerm": "agentic AI",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "What Is an AI Agent?",
        "anchor": "#what-is-agent"
      },
      {
        "label": "Agent vs Chains",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "LangGraph Architecture",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "How Do You Build a Minimal Local Agent?",
        "anchor": "#build-agent"
      },
      {
        "label": "Which Package Versions Are Current?",
        "anchor": "#package-versions"
      },
      {
        "label": "Tools and Functions",
        "anchor": "#tools-functions"
      },
      {
        "label": "Reasoning and Planning",
        "anchor": "#reasoning"
      },
      {
        "label": "Local Agent Patterns",
        "anchor": "#patterns"
      },
      {
        "label": "Common Mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Common Questions",
        "anchor": "#common-questions"
      },
      {
        "label": "Regional Context",
        "anchor": "#regional-context"
      },
      {
        "label": "Related Reading",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "An AI agent combines an LLM, tools and a loop, and with LangChain's create_agent and Ollama the model runs on your own hardware while the loop decides which tool to call next."
          },
          {
            "type": "plain-terms",
            "text": "An agent differs from a chatbot because it can take actions, look at the result and decide what to do next. LangGraph gives that loop a structure of nodes, edges and state, and Ollama runs the model on your own computer, so the model call needs no cloud API. Any tool you add can still call external services."
          }
        ],
        "items": [
          "An agent is an LLM, a set of tools and a loop: the model decides which tool to call, your program runs it, and the result goes back to the model.",
          "Current API: `create_agent` from `langchain.agents` (LangChain 1.x) with `ChatOllama` from `langchain-ollama`. `langgraph.prebuilt.create_react_agent` is the older, pre-1.0 route.",
          "Use an Ollama model that carries the \"tools\" tag; the Ollama tool-calling docs use qwen3.",
          "The model runs on your machine, but tools such as web search still send requests to their own services.",
          "Cap the loop with `recursion_limit` in the invoke config; `create_agent` stops at 9,999 steps by default."
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "How Does an AI Agent Work?",
        "content": [
          "**An agent follows this loop: (1) observe state/context, (2) LLM reasons about best action, (3) execute action (tool call), (4) observe result, (5) repeat until done.**",
          "Example: Research agent given task \"Compare [Llama 3.2 vs Qwen 3](/local-llms/qwen-vs-llama-vs-mistral) on coding tasks\".",
          "- Observation: Task received.",
          "- Reasoning: Need to find benchmarks, search for HumanEval scores.",
          "- Action: Use web_search tool to find \"Llama 3.2 HumanEval benchmark\".",
          "- Observation: Retrieved text with scores.",
          "- Action: Search for \"Qwen 3 HumanEval\".",
          "- Reasoning: both result sets found; compare the scores and answer.",
          "- Final Action: Synthesize answer and return."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-agent-loop-en.svg",
        "imageCaption": "Agent loop: observe the context, let the model reason, call a tool, observe the result and repeat until the task is done.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "An AI agent is a program that uses an LLM to decide which tool to call next, observes the result, then decides again — repeating until the task is complete."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "The key difference from a chain is that agents use the LLM's output to *decide* what happens next, not follow a predetermined path."
          }
        ]
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "What Is the Difference Between Agents and Chains?",
        "content": "**Agents make dynamic decisions at runtime; chains follow a predetermined sequence. Use agents when the task requires reasoning or error recovery — use chains for fixed, predictable workflows.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agents-vs-chains-en.svg",
        "imageCaption": "Agents vs chains comparison: agents use dynamic LLM reasoning with loops and self-correction, ideal for complex reasoning tasks; chains follow predetermined sequences without loops, faster but inflexible. Choose agents for tasks requiring adaptation, chains for fixed workflows.",
        "callouts": [
          {
            "type": "note",
            "text": "Agents are slower and more unpredictable than chains because the LLM must make a decision at each step. If speed is critical and your workflow is known in advance, use a chain."
          }
        ],
        "rows": [
          {
            "Aspect": "Decision-making",
            "Chains": "Predetermined sequence",
            "Agents": "Dynamic, LLM decides"
          },
          {
            "Aspect": "Loops",
            "Chains": "No loops",
            "Agents": "Reasoning loop (repeat until done)"
          },
          {
            "Aspect": "Error recovery",
            "Chains": "Manual error handling",
            "Agents": "LLM can recover from failures"
          },
          {
            "Aspect": "Use case",
            "Chains": "Fixed workflows (summarize → email)",
            "Agents": "Complex reasoning (research, automation)"
          },
          {
            "Aspect": "Complexity",
            "Chains": "Simple, predictable",
            "Agents": "Complex, unpredictable behavior"
          }
        ],
        "columns": [
          "Aspect",
          "Chains",
          "Agents"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "How Does LangGraph Architecture Work?",
        "content": [
          "**LangGraph defines agents as graphs of nodes (functions) and edges (transitions) over a shared state, and the graph can contain cycles, which is what makes the agent loop possible.** Its docs describe LangGraph as a low-level orchestration framework for stateful agents.",
          "- **State:** Information agent holds (context, observations, decisions).",
          "- **Nodes:** Functions that process state (LLM reasoning, tool execution).",
          "- **Edges:** Transitions between nodes (conditional based on LLM output).",
          "- **Tools:** Functions the LLM can call (web search, code execution, database queries)."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-langgraph-structure-en.svg",
        "imageCaption": "LangGraph agent architecture with state flow: nodes represent LLM reasoning and tool execution, edges represent conditional transitions, and agent state maintains context, observations, memory, and status throughout the agentic workflow.",
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph is like a flowchart where the LLM decides which arrow to follow at each decision box — and can loop back when something goes wrong."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "How Do You Build a Minimal Local Agent?",
        "content": [
          "Install into a Python 3.11+ environment with `pip install -U langchain langchain-ollama langgraph`. Pull a model that has the tools tag and keep Ollama running: `ollama pull qwen3` (the default tag is 8b, a 5.2 GB download per its library page).",
          "The code uses `create_agent` from `langchain.agents`, `ChatOllama` from `langchain-ollama` and the `@tool` decorator. `ChatOllama` talks to the local Ollama server at its default address unless you set `base_url`.",
          "PromptQuorum installed the versions in the table below, confirmed that this code imports and builds, and ran its tool loop with a stand-in model; it has not run it against a live Ollama model. Code written for `langgraph.prebuilt.create_react_agent` uses a `prompt` argument that is called `system_prompt` in `create_agent`.",
          "The model call stays on your Ollama server. A tool such as web search sends its request to an external service."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "Which Package Versions Are Current?",
        "content": "Latest releases per PyPI and the Ollama GitHub releases page when this page was updated. langchain 1.6.0 requires Python 3.11 or newer.",
        "rows": [
          {
            "Package": "langchain",
            "Role": "Agents (create_agent)",
            "Version": "1.6.0",
            "Released": "2026-12-10"
          },
          {
            "Package": "langgraph",
            "Role": "Graph runtime",
            "Version": "1.3.2",
            "Released": "2026-12-10"
          },
          {
            "Package": "langchain-ollama",
            "Role": "ChatOllama integration",
            "Version": "1.2.0",
            "Released": "2026-11-23"
          },
          {
            "Package": "langgraph-prebuilt",
            "Role": "Older create_react_agent package",
            "Version": "1.1.3",
            "Released": "2026-11-19"
          },
          {
            "Package": "Ollama",
            "Role": "Local model server",
            "Version": "0.40.22",
            "Released": "2026-12-05"
          }
        ],
        "columns": [
          "Package",
          "Role",
          "Version",
          "Released"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "What Tools Can Agents Use?",
        "content": "**An agent's capability is defined by its tools: the functions it can call. Start with a few well-described tools and add more only when you hit a gap.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Many tools with overlapping descriptions can make the model pick the wrong one. Test tool selection on your own prompts whenever you add a tool."
          },
          {
            "type": "practice",
            "text": "Write each tool description short and specific, and say when to use it. The model chooses tools from their descriptions and function signatures."
          }
        ],
        "items": [
          "**Web search:** Search the internet for information (duckduckgo, Google, Bing).",
          "**Code execution:** Run Python code and return results.",
          "**File operations:** Read/write files, list directories.",
          "**Database queries:** Query local or remote databases.",
          "**Document retrieval:** Search RAG vector database for documents.",
          "**Calculator:** Perform arithmetic and symbolic math.",
          "**Email:** Send messages (with caution, verify permissions).",
          "**API calls:** Interact with external services."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "How Do Agents Reason and Plan?",
        "content": [
          "**Agent reasoning depends on the LLM model size and prompt quality.**",
          "**Reasoning quality depends on the model and the prompt.** Models differ in how reliably they call tools, and smaller models can make more tool-calling mistakes, so test the smallest model that calls your tools correctly on your own prompts before scaling up. The model must also support tool calling, shown by the \"tools\" tag in the Ollama library.",
          "Prompting technique: Chain-of-Thought (CoT) helps agents think through steps before deciding. Make sure [Ollama is installed and running](/local-llms/how-to-install-ollama) before testing reasoning performance."
        ],
        "codeBlock": "# Example: CoT reasoning prompt for agent\nsystem_prompt = \"\"\"\nYou are a research agent. Break complex tasks into steps:\n1. Identify what information you need\n2. Call appropriate tools to gather information\n3. Analyze results and determine next steps\n4. Return the final answer with sources\nAlways reason step-by-step before calling tools.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ Bad Prompt",
            "text": "You are a helpful AI assistant. A user will ask you to do research. Do your best."
          },
          {
            "label": "✅ Good Prompt",
            "text": "You are a research agent. For each task: (1) break it into 2–3 sub-questions, (2) search for each using the web_search tool, (3) synthesize findings, (4) cite sources. Always explain your reasoning before calling a tool. Hard limit: 10 reasoning steps max."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Step-by-step instructions in the system prompt can help the model choose tools. Test them against your own tasks."
          },
          {
            "type": "warning",
            "text": "A vague prompt such as \"be helpful\" gives the model no step limits or output format. State limits, the output format and when to call each tool."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "Which Local Agent Patterns Work Best?",
        "content": "**Five patterns cover most local agent use cases. Choose based on whether the primary need is reasoning, code execution, planning, conversation, or automation.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agent-patterns-en.svg",
        "imageCaption": "Five local agent patterns: research agents for fact-finding, code agents for data analysis, planning agents for complex workflows, conversational agents for chatbots and Q&A, and workflow automation for email processing and task execution. Choose based on primary need.",
        "items": [
          "**Research agent:** Searches documents and web, synthesizes findings.",
          "**Code agent:** Writes and executes code to solve problems.",
          "**Planning agent:** Breaks complex tasks into subtasks, delegates to other agents.",
          "**Conversational agent:** Maintains memory, answers questions, learns from feedback.",
          "**Workflow automation:** Reads emails, executes tasks, sends confirmations."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "What Are the Most Common Agent Implementation Mistakes?",
        "content": "**Common failures are an uncapped loop, vague tool descriptions, a model without tool support, missing error handling and too little context.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Always cap the loop. Per the LangChain docs, `create_agent` stops at 9,999 steps by default; pass a lower `recursion_limit` in the invoke config or use `ModelCallLimitMiddleware`."
          }
        ],
        "items": [
          "**No loop limit:** a stuck agent keeps calling tools. Set `config={\"recursion_limit\": N}` to a number that fits your task.",
          "**Model without tool support:** tool calling works only with models that carry the \"tools\" tag in the Ollama library.",
          "**Vague tool descriptions:** the model chooses tools from their descriptions, so write them specifically.",
          "**No error handling:** tool calls can fail; handle exceptions or return a clear error message to the model.",
          "**Context too small:** Ollama's default context depends on VRAM (4k tokens below 24 GiB, 32k from 24 GiB, 256k from 48 GiB, per docs.ollama.com/context-length), and long tool outputs fill it quickly. Set `num_ctx` in `ChatOllama` if needed. The Ollama docs advise at least 64000 tokens of context for tasks such as agents."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Common Questions About Local AI Agents",
        "callouts": [
          {
            "type": "practice",
            "text": "Test agents with a max iteration count first (e.g., 5 steps) to catch bugs before deploying to production where they might waste resources."
          }
        ],
        "faqs": [
          {
            "q": "How fast are local agents compared with cloud agents?",
            "a": "It depends on the model, hardware and context length, and every tool call adds a model call, so loops multiply latency. Time a short run on your own machine. Local inference removes per-token API fees but not hardware and electricity costs."
          },
          {
            "q": "Can local agents access the internet?",
            "a": "Yes, if you give them a web search tool. The model runs on your machine, but the tool sends its query to the search service you choose (for example DuckDuckGo or SerpAPI), so that request does leave your machine."
          },
          {
            "q": "How do I stop an agent from breaking things (for example deleting files)?",
            "a": "Run tools inside a container with strict filesystem and network permissions, log every tool call with inputs and outputs, and add a confirmation step before any destructive action such as deleting a file or sending an email."
          },
          {
            "q": "Can I run multiple agents in parallel?",
            "a": "Yes. Give each run its own state (and `thread_id` if you use a checkpointer). Parallel runs share one Ollama server, so how many run at once is limited by your VRAM and by how many requests Ollama handles at the same time; check its documentation for your version."
          },
          {
            "q": "What hardware does a local agent need?",
            "a": "The model size sets the hardware. Ollama's library page for qwen3 lists download sizes of 5.2 GB (8b), 9.3 GB (14b) and 19 GB (30b); memory use is higher than the download because of context. Start with the smallest model that calls your tools correctly."
          },
          {
            "q": "Which Ollama models can call tools?",
            "a": "Models that carry the \"tools\" tag in the Ollama library. Ollama's tool-calling docs use qwen3 and the LangChain Ollama integration docs name gpt-oss:20b; check the current list at [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Without tool support, tool calling will not work."
          },
          {
            "q": "When should I use LangGraph instead of LangChain's create_agent?",
            "a": "Start with `create_agent` from `langchain.agents`; LangChain describes its agents as built on LangGraph. Use LangGraph directly when you need custom nodes and edges, branching, checkpoints or human-in-the-loop pauses."
          },
          {
            "q": "Is LangGraph the same as LangChain?",
            "a": "No. LangGraph is a separate low-level orchestration framework, and its docs state that it does not require LangChain. LangChain agents are built on LangGraph, and the two share model and tool integrations."
          },
          {
            "q": "Why does older code use langgraph.prebuilt.create_react_agent?",
            "a": "Before LangChain 1.0 it was the recommended route. The LangChain v1 migration guide now recommends `langchain.agents.create_agent`, renames the `prompt` argument to `system_prompt` and places the old function in `langchain-classic`."
          },
          {
            "q": "Why does my agent forget earlier steps?",
            "a": "Ollama's default context window depends on VRAM: 4k tokens below 24 GiB, 32k from 24 GiB and 256k from 48 GiB (docs.ollama.com/context-length). Agent loops fill it with tool outputs. Raise `num_ctx` in `ChatOllama` or shorten tool outputs. The Ollama docs advise at least 64000 tokens of context for tasks such as agents."
          },
          {
            "q": "How many tools should a local agent have?",
            "a": "Fewer is easier. Start with a few well-described tools, add more only when you hit a capability gap, and check tool selection on your own prompts after each addition."
          }
        ]
      },
      "quickFacts": {
        "title": "Quick Facts",
        "items": [
          "**Python:** 3.11 or newer (langchain 1.6.0)",
          "**Agent API:** `create_agent` in `langchain.agents`; `create_react_agent` is the pre-1.0 route",
          "**Loop cap:** `create_agent` default is 9,999 steps; set a lower `recursion_limit`",
          "**Ollama default context:** 4k tokens below 24 GiB VRAM, 32k from 24 GiB, 256k from 48 GiB",
          "**Model requirement:** a model with the \"tools\" tag in the Ollama library"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Regional Context and Deployment Regulations",
        "content": [
          "**Running the model locally can help with data-protection duties, but it does not make a workflow compliant by itself.** The GDPR requires data protection by design and appropriate security (Articles 25 and 32). Keeping inference on your own infrastructure removes one external processor from the model call, while tools, logs and storage still need review. Whether a data processing agreement is needed depends on every service in the workflow.",
          "In Japan, the Act on the Protection of Personal Information (APPI) regulates transfers of personal data to third parties abroad. Processing on infrastructure you control can reduce cross-border transfers; check your whole workflow against the Act.",
          "In China, the Data Security Law and the Personal Information Protection Law (PIPL) set rules for data handling and cross-border transfers. A locally hosted model such as [Qwen3](/local-llms/qwen-vs-llama-vs-mistral) keeps the model call on your own infrastructure; whether a workflow meets these laws depends on the data and the whole setup."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This section is general information, not legal advice. Check your own workflow with a qualified lawyer."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[RTF Framework for Agent Prompts](/prompt-engineering/rtf-framework) — Structure agent system prompts with Role, Task, and Format for more reliable tool selection.",
          "[Local vs Cloud Agents](/local-llms/local-vs-cloud-agents) — Direct comparison of latency, cost, and privacy tradeoffs.",
          "[Best Local LLM Frontends](/local-llms/best-local-llm-frontends) — GUI tools for testing and interacting with agent outputs.",
          "[How to Install Ollama](/local-llms/how-to-install-ollama) — Set up the LLM runtime that powers your local agent.",
          "[OpenAI-Compatible API With Ollama](/local-llms/local-llm-openai-compatible-api) — Expose your local LLM via the OpenAI API format for LangChain integration.",
          "[Top Open-Source Models for Ollama](/local-llms/top-open-source-models-ollama) — Choose the right model for your agent's reasoning requirements."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — agents, create_agent, recursion limit and middleware.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — migration from create_react_agent to create_agent.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — what LangGraph is (low-level orchestration, does not require LangChain).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — ChatOllama installation and tool calling.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — tools field, tool role messages and the agent loop.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — available sizes and tags for qwen3.",
          "[Ollama context length](https://docs.ollama.com/context-length) — default context length by VRAM.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — the paper behind the observe-reason-act loop."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local AI Agents With LangGraph and Ollama: Build Autonomous Decision-Making Systems",
      "description": "Build a local AI agent with LangChain create_agent, LangGraph and Ollama: current code, tool-calling models, loop limits and package versions. Python 3.11+.",
      "url": "https://www.promptquorum.com/local-llms/local-ai-agents-langgraph-ollama",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "proficiencyLevel": "Advanced",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "AI Agents"
        },
        {
          "@type": "Thing",
          "name": "Agentic AI"
        },
        {
          "@type": "Thing",
          "name": "Reasoning Loops"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Engineers deploying local LLMs in production or enterprise environments"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How fast are local agents compared with cloud agents?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the model, hardware and context length, and every tool call adds a model call, so loops multiply latency. Time a short run on your own machine. Local inference removes per-token API fees but not hardware and electricity costs."
          }
        },
        {
          "@type": "Question",
          "name": "Can local agents access the internet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if you give them a web search tool. The model runs on your machine, but the tool sends its query to the search service you choose (for example DuckDuckGo or SerpAPI), so that request does leave your machine."
          }
        },
        {
          "@type": "Question",
          "name": "How do I stop an agent from breaking things (for example deleting files)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Run tools inside a container with strict filesystem and network permissions, log every tool call with inputs and outputs, and add a confirmation step before any destructive action such as deleting a file or sending an email."
          }
        },
        {
          "@type": "Question",
          "name": "Can I run multiple agents in parallel?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Give each run its own state (and `thread_id` if you use a checkpointer). Parallel runs share one Ollama server, so how many run at once is limited by your VRAM and by how many requests Ollama handles at the same time; check its documentation for your version."
          }
        },
        {
          "@type": "Question",
          "name": "What hardware does a local agent need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The model size sets the hardware. Ollama's library page for qwen3 lists download sizes of 5.2 GB (8b), 9.3 GB (14b) and 19 GB (30b); memory use is higher than the download because of context. Start with the smallest model that calls your tools correctly."
          }
        },
        {
          "@type": "Question",
          "name": "Which Ollama models can call tools?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Models that carry the \"tools\" tag in the Ollama library. Ollama's tool-calling docs use qwen3 and the LangChain Ollama integration docs name gpt-oss:20b; check the current list at [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Without tool support, tool calling will not work."
          }
        },
        {
          "@type": "Question",
          "name": "When should I use LangGraph instead of LangChain's create_agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with `create_agent` from `langchain.agents`; LangChain describes its agents as built on LangGraph. Use LangGraph directly when you need custom nodes and edges, branching, checkpoints or human-in-the-loop pauses."
          }
        },
        {
          "@type": "Question",
          "name": "Is LangGraph the same as LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. LangGraph is a separate low-level orchestration framework, and its docs state that it does not require LangChain. LangChain agents are built on LangGraph, and the two share model and tool integrations."
          }
        },
        {
          "@type": "Question",
          "name": "Why does older code use langgraph.prebuilt.create_react_agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Before LangChain 1.0 it was the recommended route. The LangChain v1 migration guide now recommends `langchain.agents.create_agent`, renames the `prompt` argument to `system_prompt` and places the old function in `langchain-classic`."
          }
        },
        {
          "@type": "Question",
          "name": "Why does my agent forget earlier steps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama's default context window depends on VRAM: 4k tokens below 24 GiB, 32k from 24 GiB and 256k from 48 GiB (docs.ollama.com/context-length). Agent loops fill it with tool outputs. Raise `num_ctx` in `ChatOllama` or shorten tool outputs. The Ollama docs advise at least 64000 tokens of context for tasks such as agents."
          }
        },
        {
          "@type": "Question",
          "name": "How many tools should a local agent have?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fewer is easier. Start with a few well-described tools, add more only when you hit a capability gap, and check tool selection on your own prompts after each addition."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Local AI Agents Workflow",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Define tools for the agent",
          "description": "Tools = actions the agent can take. Examples: file_read, web_search, calculator, API calls."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Build a reasoning loop with LangGraph",
          "description": "Agent observes state, reasons about next action, executes tool, repeats until goal achieved."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Deploy with sandboxing",
          "description": "Run agents in Docker containers. Restrict file/network access. Log all tool calls for safety and audit."
        }
      ]
    }
  },
  "de": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Fortgeschrittene Techniken",
    "title": "Lokale KI-Agenten mit LangGraph und Ollama: Autonome Entscheidungsfindungssysteme bauen",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-de.webp",
    "seoTitle": "Lokale KI-Agenten mit LangGraph + Ollama (2026)",
    "intro": "KI-Agenten folgen einer Schleife: Kontext beobachten, die nächste Aktion überlegen, ein Tool aufrufen und wiederholen, bis die Aufgabe erledigt ist. Diese Seite baut einen mit `create_agent` von LangChain (läuft auf LangGraph) und einem Tool-Calling-Modell, das Ollama bereitstellt. Sie nennt aktuelle Paketversionen, ein Codebeispiel nach der dokumentierten API, wie Sie die Schleife begrenzen und was auf Ihrem Rechner bleibt.",
    "metaDescription": "Lokalen KI-Agenten mit LangChain create_agent, LangGraph und Ollama bauen: aktueller Code, Modelle mit Tool-Calling, Schleifenlimits, Paketversionen. Python 3.11+.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Ein KI-Agent ist ein LLM, das Tools in einer Schleife aufruft. Mit `create_agent` aus LangChain 1.x (auf LangGraph aufgebaut) und einem Tool-Calling-Modell in Ollama läuft das Modell auf Ihrer eigenen Hardware.** Die Seite zeigt aktuellen Code, Paketversionen, Schleifenlimits und die Datenschutzgrenzen von Tools.",
    "audience": "Ingenieure, die lokale LLMs in Produktions- oder Unternehmensumgebungen bereitstellen",
    "readTime": "13 Min. Lesezeit",
    "educationalLevel": "Fortgeschritten",
    "primaryTerm": "agentische KI",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Wie funktioniert ein KI-Agent?",
        "anchor": "#what-is-agent"
      },
      {
        "label": "Agent vs. Chains",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "LangGraph-Architektur",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "Wie baut man einen minimalen lokalen Agenten?",
        "anchor": "#build-agent"
      },
      {
        "label": "Welche Paketversionen sind aktuell?",
        "anchor": "#package-versions"
      },
      {
        "label": "Tools und Funktionen",
        "anchor": "#tools-functions"
      },
      {
        "label": "Überlegung und Planung",
        "anchor": "#reasoning"
      },
      {
        "label": "Lokale Agent-Muster",
        "anchor": "#patterns"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "#common-questions"
      },
      {
        "label": "Regionale Gegebenheiten",
        "anchor": "#regional-context"
      },
      {
        "label": "Weiterführende Lektüre",
        "anchor": "#related-reading"
      },
      {
        "label": "Quellen",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ein KI-Agent verbindet ein LLM, Tools und eine Schleife; mit create_agent von LangChain und Ollama läuft das Modell auf Ihrer eigenen Hardware, während die Schleife entscheidet, welches Tool als Nächstes aufgerufen wird."
          },
          {
            "type": "plain-terms",
            "text": "Ein Agent unterscheidet sich von einem Chatbot, weil er Aktionen ausführen, das Ergebnis ansehen und selbst entscheiden kann, was als Nächstes passiert. LangGraph gibt dieser Schleife eine Struktur aus Knoten, Kanten und Zustand, und Ollama führt das Modell auf Ihrem eigenen Computer aus, sodass der Modellaufruf keine Cloud-API braucht. Jedes Tool, das Sie hinzufügen, kann trotzdem externe Dienste aufrufen."
          }
        ],
        "items": [
          "Ein Agent besteht aus einem LLM, einer Menge von Tools und einer Schleife: Das Modell entscheidet, welches Tool es aufruft, Ihr Programm führt es aus, und das Ergebnis geht zurück an das Modell.",
          "Aktuelle API: `create_agent` aus `langchain.agents` (LangChain 1.x) mit `ChatOllama` aus `langchain-ollama`. `langgraph.prebuilt.create_react_agent` ist der ältere Weg vor Version 1.0.",
          "Nutzen Sie ein Ollama-Modell mit dem Tag „tools“; die Tool-Calling-Dokumentation von Ollama verwendet qwen3.",
          "Das Modell läuft auf Ihrem Rechner, aber Tools wie die Websuche senden weiterhin Anfragen an ihre eigenen Dienste.",
          "Begrenzen Sie die Schleife mit `recursion_limit` in der Invoke-Konfiguration; `create_agent` stoppt standardmäßig bei 9.999 Schritten."
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "Wie funktioniert ein KI-Agent?",
        "content": [
          "**Ein Agent folgt dieser Schleife: (1) Zustand/Kontext beobachten, (2) LLM denkt über beste Aktion nach, (3) Aktion ausführen (Tool-Aufruf), (4) Ergebnis beobachten, (5) wiederholen bis fertig.**",
          "Beispiel: Recherche-Agent mit der Aufgabe „Vergleiche [Llama 3.2 vs Qwen 3](/de/local-llms/qwen-vs-llama-vs-mistral) bei Codierungsaufgaben\".",
          "- Beobachtung: Aufgabe empfangen.",
          "- Überlegung: Benchmarks finden, HumanEval-Scores suchen.",
          "- Aktion: Web_search-Tool verwenden, um „Llama 3.2 HumanEval Benchmark\" zu finden.",
          "- Beobachtung: Text mit Scores abgerufen.",
          "- Aktion: Nach „Qwen 3 HumanEval\" suchen.",
          "- Überlegung: Beide Ergebnisse liegen vor; die Werte vergleichen und antworten.",
          "- Letzte Aktion: Antwort zusammenfassen und zurückgeben."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ein KI-Agent ist ein Programm, das ein LLM nutzt, um zu entscheiden, welches Tool als nächstes aufgerufen wird, das Ergebnis beobachtet und dann erneut entscheidet – solange, bis die Aufgabe abgeschlossen ist."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "Der Schlüsselunterschied zu einer Chain besteht darin, dass Agenten die LLM-Ausgabe verwenden, um zu *entscheiden*, was als nächstes geschieht, anstatt einen vordefinierten Pfad zu folgen."
          }
        ],
        "imageCaption": "Agentenschleife: Kontext beobachten, das Modell überlegen lassen, ein Tool aufrufen, das Ergebnis beobachten und wiederholen, bis die Aufgabe erledigt ist."
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "Was ist der Unterschied zwischen Agenten und Chains?",
        "content": "**Agenten treffen dynamische Entscheidungen zur Laufzeit; Chains folgen einer vordefinierten Reihenfolge. Verwenden Sie Agenten, wenn die Aufgabe Überlegung oder Fehlerwiederherstellung erfordert – nutzen Sie Chains für feste, vorhersehbare Workflows.**",
        "callouts": [
          {
            "type": "note",
            "text": "Agenten sind langsamer und weniger vorhersehbar als Chains, da das LLM bei jedem Schritt eine Entscheidung treffen muss. Wenn Geschwindigkeit entscheidend ist und Ihr Workflow im Voraus bekannt ist, verwenden Sie eine Chain."
          }
        ],
        "rows": [
          {
            "Aspekt": "Entscheidungsfindung",
            "Chains": "Vordefinierte Reihenfolge",
            "Agenten": "Dynamisch, LLM entscheidet"
          },
          {
            "Aspekt": "Schleifen",
            "Chains": "Keine Schleifen",
            "Agenten": "Überlegungsschleife (wiederholen bis fertig)"
          },
          {
            "Aspekt": "Fehlerwiederherstellung",
            "Chains": "Manuelle Fehlerbehandlung",
            "Agenten": "LLM kann sich von Ausfällen erholen"
          },
          {
            "Aspekt": "Anwendungsfall",
            "Chains": "Feste Workflows (zusammenfassen → E-Mail)",
            "Agenten": "Komplexe Überlegung (Recherche, Automatisierung)"
          },
          {
            "Aspekt": "Komplexität",
            "Chains": "Einfach, vorhersehbar",
            "Agenten": "Komplex, unvorhersehbares Verhalten"
          }
        ],
        "columns": [
          "Aspekt",
          "Chains",
          "Agenten"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "Wie funktioniert die LangGraph-Architektur?",
        "content": [
          "**LangGraph definiert Agenten als Graphen aus Knoten (Funktionen) und Kanten (Übergängen) über einem gemeinsamen Zustand, und der Graph kann Zyklen enthalten, was die Agentenschleife erst möglich macht.** Die Dokumentation beschreibt LangGraph als Low-Level-Orchestrierungs-Framework für zustandsbehaftete Agenten.",
          "- **Zustand:** Information, die der Agent speichert (Kontext, Beobachtungen, Entscheidungen).",
          "- **Knoten:** Funktionen, die den Zustand verarbeiten (LLM-Überlegung, Tool-Ausführung).",
          "- **Kanten:** Übergänge zwischen Knoten (bedingt basierend auf LLM-Ausgabe).",
          "- **Tools:** Funktionen, die das LLM aufrufen kann (Websuche, Code-Ausführung, Datenbankabfragen)."
        ],
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph ist wie ein Flussdiagramm, in dem das LLM bei jedem Entscheidungsfeld entscheidet, welcher Pfeil zu folgen ist – und kann zurückgehen, wenn etwas schief geht."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "Wie baut man einen minimalen lokalen Agenten?",
        "content": [
          "Installieren Sie in einer Python-3.11+-Umgebung mit `pip install -U langchain langchain-ollama langgraph`. Laden Sie ein Modell mit Tools-Tag und lassen Sie Ollama laufen: `ollama pull qwen3` (der Standard-Tag ist 8b, laut Bibliotheksseite ein Download von 5,2 GB).",
          "Der Code nutzt `create_agent` aus `langchain.agents`, `ChatOllama` aus `langchain-ollama` und den Decorator `@tool`. `ChatOllama` spricht den lokalen Ollama-Server unter seiner Standardadresse an, sofern Sie kein `base_url` setzen.",
          "PromptQuorum hat die Versionen aus der Tabelle unten installiert, geprüft, dass dieser Code importiert und aufgebaut werden kann, und die Tool-Schleife mit einem Ersatzmodell ausgeführt; mit einem echten Ollama-Modell wurde sie nicht ausgeführt. Code für `langgraph.prebuilt.create_react_agent` nutzt ein Argument `prompt`, das in `create_agent` `system_prompt` heißt.",
          "Der Modellaufruf bleibt auf Ihrem Ollama-Server. Ein Tool wie die Websuche sendet seine Anfrage an einen externen Dienst."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "Welche Paketversionen sind aktuell?",
        "content": "Neueste Releases laut PyPI und der GitHub-Release-Seite von Ollama zum Zeitpunkt dieser Aktualisierung. langchain 1.6.0 erfordert Python 3.11 oder neuer.",
        "rows": [
          {
            "Paket": "langchain",
            "Rolle": "Agenten (create_agent)",
            "Version": "1.6.0",
            "Veröffentlicht": "2026-12-10"
          },
          {
            "Paket": "langgraph",
            "Rolle": "Graph-Laufzeit",
            "Version": "1.3.2",
            "Veröffentlicht": "2026-12-10"
          },
          {
            "Paket": "langchain-ollama",
            "Rolle": "ChatOllama-Integration",
            "Version": "1.2.0",
            "Veröffentlicht": "2026-11-23"
          },
          {
            "Paket": "langgraph-prebuilt",
            "Rolle": "Älteres create_react_agent-Paket",
            "Version": "1.1.3",
            "Veröffentlicht": "2026-11-19"
          },
          {
            "Paket": "Ollama",
            "Rolle": "Lokaler Modellserver",
            "Version": "0.40.22",
            "Veröffentlicht": "2026-12-05"
          }
        ],
        "columns": [
          "Paket",
          "Rolle",
          "Version",
          "Veröffentlicht"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "Welche Tools können Agenten verwenden?",
        "content": "**Die Fähigkeiten eines Agenten werden durch seine Tools bestimmt: die Funktionen, die er aufrufen kann. Beginnen Sie mit wenigen gut beschriebenen Tools und ergänzen Sie weitere erst, wenn eine Lücke auftritt.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Viele Tools mit überlappenden Beschreibungen können dazu führen, dass das Modell das falsche wählt. Testen Sie die Tool-Auswahl mit eigenen Prompts, sobald Sie ein Tool hinzufügen."
          },
          {
            "type": "practice",
            "text": "Halten Sie jede Tool-Beschreibung kurz und konkret und nennen Sie, wann das Tool zu nutzen ist. Das Modell wählt Tools anhand ihrer Beschreibungen und Funktionssignaturen."
          }
        ],
        "items": [
          "**Websuche:** Das Internet nach Informationen durchsuchen (DuckDuckGo, Google, Bing).",
          "**Code-Ausführung:** Python-Code ausführen und Ergebnisse zurückgeben.",
          "**Dateivorgänge:** Dateien lesen/schreiben, Verzeichnisse auflisten.",
          "**Datenbankabfragen:** Lokale oder Remote-Datenbanken abfragen.",
          "**Dokumentabruf:** RAG-Vektordatenbank nach Dokumenten durchsuchen.",
          "**Taschenrechner:** Arithmetik und symbolische Mathematik durchführen.",
          "**E-Mail:** Nachrichten senden (mit Vorsicht, Berechtigungen überprüfen).",
          "**API-Aufrufe:** Mit externen Diensten interagieren."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "Wie denken und planen Agenten?",
        "content": [
          "**Die Agent-Überlegung hängt von der LLM-Modellgröße und Prompt-Qualität ab.**",
          "**Die Qualität des Schlussfolgerns hängt vom Modell und vom Prompt ab.** Modelle unterscheiden sich darin, wie zuverlässig sie Tools aufrufen, und kleinere Modelle können mehr Fehler machen; testen Sie daher das kleinste Modell, das Ihre Tools mit Ihren eigenen Prompts korrekt aufruft, bevor Sie hochskalieren. Das Modell muss außerdem Tool-Calling unterstützen, erkennbar am Tag „tools“ in der Ollama-Bibliothek.",
          "Prompt-Technik: Chain-of-Thought (CoT) hilft Agenten, Schritte durchzudenken, bevor sie entscheiden. Stellen Sie sicher, dass [Ollama installiert und ausgeführt wird](/de/local-llms/how-to-install-ollama), bevor Sie die Überlegungsleistung testen."
        ],
        "codeBlock": "# Beispiel: CoT-Überlegungsprompt für Agent\nsystem_prompt = \"\"\"\nSie sind ein Recherche-Agent. Teilen Sie komplexe Aufgaben in Schritte auf:\n1. Ermitteln Sie, welche Informationen Sie benötigen\n2. Rufen Sie geeignete Tools auf, um Informationen zu sammeln\n3. Analysieren Sie Ergebnisse und bestimmen Sie die nächsten Schritte\n4. Geben Sie die endgültige Antwort mit Quellen zurück\nDenken Sie immer Schritt für Schritt nach, bevor Sie Tools aufrufen.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ Schlechter Prompt",
            "text": "Sie sind ein hilfsbereiter KI-Assistent. Ein Benutzer wird Sie bitten, Recherchen durchzuführen. Tun Sie Ihr Bestes."
          },
          {
            "label": "✅ Guter Prompt",
            "text": "Sie sind ein Recherche-Agent. Für jede Aufgabe: (1) teilen Sie sie in 2–3 Teilfragen auf, (2) suchen Sie für jede mit dem web_search-Tool, (3) synthetisieren Sie Ergebnisse, (4) zitieren Sie Quellen. Erklären Sie immer Ihre Überlegung, bevor Sie ein Tool aufrufen. Hartes Limit: max. 10 Überlegungsschritte."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Schritt-für-Schritt-Anweisungen im System-Prompt können bei der Tool-Auswahl helfen. Testen Sie sie an Ihren eigenen Aufgaben."
          },
          {
            "type": "warning",
            "text": "Ein vager Prompt wie „sei hilfreich“ gibt dem Modell weder Schrittgrenzen noch ein Ausgabeformat vor. Legen Sie Grenzen, Ausgabeformat und den Zeitpunkt jedes Tool-Aufrufs fest."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "Welche lokalen Agent-Muster funktionieren am besten?",
        "content": "**Fünf Muster decken die meisten lokalen Agent-Anwendungsfälle ab. Wählen Sie basierend darauf, ob der Hauptbedarf Überlegung, Code-Ausführung, Planung, Konversation oder Automatisierung ist.**",
        "items": [
          "**Recherche-Agent:** Durchsucht Dokumente und Web, synthetisiert Ergebnisse.",
          "**Code-Agent:** Schreibt und führt Code aus, um Probleme zu lösen.",
          "**Planungs-Agent:** Teilt komplexe Aufgaben in Teilaufgaben auf, delegiert an andere Agenten.",
          "**Gesprächs-Agent:** Verwaltet Speicher, beantwortet Fragen, lernt aus Feedback.",
          "**Workflow-Automatisierung:** Liest E-Mails, führt Aufgaben aus, sendet Bestätigungen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Was sind die häufigsten Agent-Implementierungsfehler?",
        "content": "**Typische Fehler sind eine unbegrenzte Schleife, vage Tool-Beschreibungen, ein Modell ohne Tool-Unterstützung, fehlende Fehlerbehandlung und zu wenig Kontext.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Begrenzen Sie die Schleife immer. Laut LangChain-Dokumentation stoppt `create_agent` standardmäßig bei 9.999 Schritten; übergeben Sie ein niedrigeres `recursion_limit` in der Invoke-Konfiguration oder nutzen Sie `ModelCallLimitMiddleware`."
          }
        ],
        "items": [
          "**Kein Schleifenlimit:** Ein festgefahrener Agent ruft endlos Tools auf. Setzen Sie `config={\"recursion_limit\": N}` auf einen zu Ihrer Aufgabe passenden Wert.",
          "**Modell ohne Tool-Unterstützung:** Tool-Calling funktioniert nur mit Modellen, die in der Ollama-Bibliothek den Tag „tools“ tragen.",
          "**Vage Tool-Beschreibungen:** Das Modell wählt Tools anhand ihrer Beschreibungen, schreiben Sie sie also konkret.",
          "**Keine Fehlerbehandlung:** Tool-Aufrufe können scheitern; fangen Sie Ausnahmen ab oder geben Sie dem Modell eine klare Fehlermeldung zurück.",
          "**Zu kleiner Kontext:** Der Standardkontext von Ollama hängt vom VRAM ab (4k Token unter 24 GiB, 32k ab 24 GiB, 256k ab 48 GiB, laut docs.ollama.com/context-length), und lange Tool-Ausgaben füllen ihn schnell. Setzen Sie bei Bedarf `num_ctx` in `ChatOllama`. Die Ollama-Dokumentation empfiehlt für Aufgaben wie Agenten mindestens 64000 Token Kontext."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Häufig gestellte Fragen zu lokalen KI-Agenten",
        "callouts": [
          {
            "type": "practice",
            "text": "Testen Sie Agenten zunächst mit einer max. Iterationszahl (z. B. 5 Schritte), um Fehler zu erkennen, bevor Sie in der Produktion bereitstellen, wo sie Ressourcen verschwenden könnten."
          }
        ],
        "faqs": [
          {
            "q": "Wie schnell sind lokale Agenten im Vergleich zu Cloud-Agenten?",
            "a": "Das hängt von Modell, Hardware und Kontextlänge ab, und jeder Tool-Aufruf bedeutet einen weiteren Modellaufruf, sodass Schleifen die Latenz vervielfachen. Messen Sie einen kurzen Lauf auf Ihrem eigenen Rechner. Lokale Inferenz spart API-Gebühren pro Token, aber keine Hardware- und Stromkosten."
          },
          {
            "q": "Können lokale Agenten auf das Internet zugreifen?",
            "a": "Ja, wenn Sie ihnen ein Websuche-Tool geben. Das Modell läuft auf Ihrem Rechner, aber das Tool sendet seine Anfrage an den von Ihnen gewählten Suchdienst (zum Beispiel DuckDuckGo oder SerpAPI); diese Anfrage verlässt Ihren Rechner also."
          },
          {
            "q": "Wie verhindere ich, dass ein Agent etwas kaputt macht (zum Beispiel Dateien löscht)?",
            "a": "Führen Sie Tools in einem Container mit strengen Dateisystem- und Netzwerkrechten aus, protokollieren Sie jeden Tool-Aufruf mit Ein- und Ausgaben und fügen Sie vor jeder zerstörerischen Aktion wie dem Löschen einer Datei oder dem Senden einer E-Mail eine Bestätigung ein."
          },
          {
            "q": "Kann ich mehrere Agenten parallel betreiben?",
            "a": "Ja. Geben Sie jedem Lauf einen eigenen Zustand (und eine `thread_id`, wenn Sie einen Checkpointer nutzen). Parallele Läufe teilen sich einen Ollama-Server; wie viele gleichzeitig laufen, begrenzen Ihr VRAM und die Zahl der Anfragen, die Ollama gleichzeitig bearbeitet. Prüfen Sie dessen Dokumentation für Ihre Version."
          },
          {
            "q": "Welche Hardware braucht ein lokaler Agent?",
            "a": "Die Modellgröße bestimmt die Hardware. Die Ollama-Bibliotheksseite für qwen3 nennt Download-Größen von 5,2 GB (8b), 9,3 GB (14b) und 19 GB (30b); der Speicherbedarf liegt wegen des Kontexts über dem Download. Beginnen Sie mit dem kleinsten Modell, das Ihre Tools korrekt aufruft."
          },
          {
            "q": "Welche Ollama-Modelle können Tools aufrufen?",
            "a": "Modelle mit dem Tag „tools“ in der Ollama-Bibliothek. Die Tool-Calling-Dokumentation von Ollama nutzt qwen3, und die LangChain-Dokumentation zur Ollama-Integration nennt gpt-oss:20b; die aktuelle Liste finden Sie unter [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Ohne Tool-Unterstützung funktioniert Tool-Calling nicht."
          },
          {
            "q": "Wann nutze ich LangGraph statt create_agent von LangChain?",
            "a": "Beginnen Sie mit `create_agent` aus `langchain.agents`; LangChain beschreibt seine Agenten als auf LangGraph aufgebaut. Nutzen Sie LangGraph direkt, wenn Sie eigene Knoten und Kanten, Verzweigungen, Checkpoints oder Human-in-the-Loop-Pausen brauchen."
          },
          {
            "q": "Ist LangGraph dasselbe wie LangChain?",
            "a": "Nein. LangGraph ist ein eigenständiges Low-Level-Orchestrierungs-Framework, und seine Dokumentation sagt, dass es LangChain nicht voraussetzt. LangChain-Agenten bauen auf LangGraph auf, und beide teilen Modell- und Tool-Integrationen."
          },
          {
            "q": "Warum nutzt älterer Code langgraph.prebuilt.create_react_agent?",
            "a": "Vor LangChain 1.0 war das der empfohlene Weg. Der Migrationsleitfaden zu LangChain v1 empfiehlt jetzt `langchain.agents.create_agent`, benennt das Argument `prompt` in `system_prompt` um und verschiebt die alte Funktion nach `langchain-classic`."
          },
          {
            "q": "Warum vergisst mein Agent frühere Schritte?",
            "a": "Das Standard-Kontextfenster von Ollama hängt vom VRAM ab: 4k Token unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB (docs.ollama.com/context-length). Agentenschleifen füllen es mit Tool-Ausgaben. Erhöhen Sie `num_ctx` in `ChatOllama` oder kürzen Sie die Tool-Ausgaben. Die Ollama-Dokumentation empfiehlt für Aufgaben wie Agenten mindestens 64000 Token Kontext."
          },
          {
            "q": "Wie viele Tools sollte ein lokaler Agent haben?",
            "a": "Weniger ist einfacher. Beginnen Sie mit wenigen gut beschriebenen Tools, ergänzen Sie weitere erst bei einer Fähigkeitslücke und prüfen Sie nach jeder Ergänzung die Tool-Auswahl an eigenen Prompts."
          }
        ]
      },
      "quickFacts": {
        "title": "Schnellübersicht",
        "items": [
          "**Python:** 3.11 oder neuer (langchain 1.6.0)",
          "**Agenten-API:** `create_agent` in `langchain.agents`; `create_react_agent` ist der Weg vor 1.0",
          "**Schleifenlimit:** Standard von `create_agent` sind 9.999 Schritte; setzen Sie ein niedrigeres `recursion_limit`",
          "**Ollama-Standardkontext:** 4k Token unter 24 GiB VRAM, 32k ab 24 GiB, 256k ab 48 GiB",
          "**Modellanforderung:** ein Modell mit dem Tag „tools“ in der Ollama-Bibliothek"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Regionale Gegebenheiten und Bereitstellungsbestimmungen",
        "content": [
          "**Das Modell lokal auszuführen kann bei Datenschutzpflichten helfen, macht einen Workflow aber nicht von selbst konform.** Die DSGVO verlangt Datenschutz durch Technikgestaltung und angemessene Sicherheit (Artikel 25 und 32). Wenn die Inferenz auf Ihrer eigenen Infrastruktur läuft, entfällt beim Modellaufruf ein externer Auftragsverarbeiter; Tools, Logs und Speicher müssen Sie dennoch prüfen. Ob ein Auftragsverarbeitungsvertrag nötig ist, hängt von jedem Dienst im Workflow ab.",
          "In Japan regelt das Gesetz zum Schutz personenbezogener Daten (APPI) die Übermittlung personenbezogener Daten an Dritte im Ausland. Die Verarbeitung auf Infrastruktur, die Sie kontrollieren, kann grenzüberschreitende Übermittlungen verringern; prüfen Sie Ihren gesamten Workflow am Gesetz.",
          "In China legen das Datensicherheitsgesetz und das Gesetz zum Schutz personenbezogener Informationen (PIPL) Regeln für den Umgang mit Daten und für grenzüberschreitende Übermittlungen fest. Ein lokal gehostetes Modell wie [Qwen3](/de/local-llms/qwen-vs-llama-vs-mistral) hält den Modellaufruf auf Ihrer eigenen Infrastruktur; ob ein Workflow diese Gesetze erfüllt, hängt von den Daten und dem gesamten Aufbau ab."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Abschnitt ist eine allgemeine Information und keine Rechtsberatung. Lassen Sie Ihren eigenen Workflow von einer qualifizierten Juristin oder einem qualifizierten Juristen prüfen."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Lektüre",
        "items": [
          "[RTF-Framework für Agent-Prompts](/de/prompt-engineering/rtf-framework) — Strukturieren Sie Agent-System-Prompts mit Rolle, Aufgabe und Format für zuverlässigere Tool-Auswahl.",
          "[Lokale vs. Cloud-Agenten](/de/local-llms/local-vs-cloud-agents) — Direkter Vergleich von Latenz-, Kosten- und Datenschutz-Kompromissen.",
          "[Beste lokale LLM-Frontends](/de/local-llms/best-local-llm-frontends) — GUI-Tools zum Testen und Interagieren mit Agent-Ausgaben.",
          "[So installieren Sie Ollama](/de/local-llms/how-to-install-ollama) — Richten Sie die LLM-Laufzeit ein, die Ihren lokalen Agent antreibt.",
          "[OpenAI-kompatible API mit Ollama](/de/local-llms/local-llm-openai-compatible-api) — Stellen Sie Ihr lokales LLM über das OpenAI-API-Format für LangChain-Integration bereit.",
          "[Top-Open-Source-Modelle für Ollama](/de/local-llms/top-open-source-models-ollama) — Wählen Sie das richtige Modell für die Anforderungen Ihres Agenten-Denkens aus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — Agenten, create_agent, Rekursionslimit und Middleware.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — Migration von create_react_agent zu create_agent.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — was LangGraph ist (Low-Level-Orchestrierung, setzt LangChain nicht voraus).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — ChatOllama-Installation und Tool-Calling.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — Feld tools, Nachrichten mit Rolle tool und die Agentenschleife.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — verfügbare Größen und Tags für qwen3.",
          "[Ollama context length](https://docs.ollama.com/context-length) — Standard-Kontextlänge je nach VRAM.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — das Paper hinter der Beobachten-Überlegen-Handeln-Schleife."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Lokale KI-Agenten mit LangGraph und Ollama: Autonome Entscheidungsfindungssysteme bauen",
      "description": "Lokalen KI-Agenten mit LangChain create_agent, LangGraph und Ollama bauen: aktueller Code, Modelle mit Tool-Calling, Schleifenlimits, Paketversionen. Python 3.11+.",
      "url": "https://www.promptquorum.com/de/local-llms/local-ai-agents-langgraph-ollama",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "proficiencyLevel": "Advanced",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "KI-Agenten"
        },
        {
          "@type": "Thing",
          "name": "Agentische KI"
        },
        {
          "@type": "Thing",
          "name": "Überlegungsschleifen"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Ingenieure, die lokale LLMs in Produktions- oder Unternehmensumgebungen bereitstellen"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Wie schnell sind lokale Agenten im Vergleich zu Cloud-Agenten?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt von Modell, Hardware und Kontextlänge ab, und jeder Tool-Aufruf bedeutet einen weiteren Modellaufruf, sodass Schleifen die Latenz vervielfachen. Messen Sie einen kurzen Lauf auf Ihrem eigenen Rechner. Lokale Inferenz spart API-Gebühren pro Token, aber keine Hardware- und Stromkosten."
          }
        },
        {
          "@type": "Question",
          "name": "Können lokale Agenten auf das Internet zugreifen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja, wenn Sie ihnen ein Websuche-Tool geben. Das Modell läuft auf Ihrem Rechner, aber das Tool sendet seine Anfrage an den von Ihnen gewählten Suchdienst (zum Beispiel DuckDuckGo oder SerpAPI); diese Anfrage verlässt Ihren Rechner also."
          }
        },
        {
          "@type": "Question",
          "name": "Wie verhindere ich, dass ein Agent etwas kaputt macht (zum Beispiel Dateien löscht)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Führen Sie Tools in einem Container mit strengen Dateisystem- und Netzwerkrechten aus, protokollieren Sie jeden Tool-Aufruf mit Ein- und Ausgaben und fügen Sie vor jeder zerstörerischen Aktion wie dem Löschen einer Datei oder dem Senden einer E-Mail eine Bestätigung ein."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich mehrere Agenten parallel betreiben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Geben Sie jedem Lauf einen eigenen Zustand (und eine `thread_id`, wenn Sie einen Checkpointer nutzen). Parallele Läufe teilen sich einen Ollama-Server; wie viele gleichzeitig laufen, begrenzen Ihr VRAM und die Zahl der Anfragen, die Ollama gleichzeitig bearbeitet. Prüfen Sie dessen Dokumentation für Ihre Version."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Hardware braucht ein lokaler Agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Modellgröße bestimmt die Hardware. Die Ollama-Bibliotheksseite für qwen3 nennt Download-Größen von 5,2 GB (8b), 9,3 GB (14b) und 19 GB (30b); der Speicherbedarf liegt wegen des Kontexts über dem Download. Beginnen Sie mit dem kleinsten Modell, das Ihre Tools korrekt aufruft."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Ollama-Modelle können Tools aufrufen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Modelle mit dem Tag „tools“ in der Ollama-Bibliothek. Die Tool-Calling-Dokumentation von Ollama nutzt qwen3, und die LangChain-Dokumentation zur Ollama-Integration nennt gpt-oss:20b; die aktuelle Liste finden Sie unter [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Ohne Tool-Unterstützung funktioniert Tool-Calling nicht."
          }
        },
        {
          "@type": "Question",
          "name": "Wann nutze ich LangGraph statt create_agent von LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Beginnen Sie mit `create_agent` aus `langchain.agents`; LangChain beschreibt seine Agenten als auf LangGraph aufgebaut. Nutzen Sie LangGraph direkt, wenn Sie eigene Knoten und Kanten, Verzweigungen, Checkpoints oder Human-in-the-Loop-Pausen brauchen."
          }
        },
        {
          "@type": "Question",
          "name": "Ist LangGraph dasselbe wie LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. LangGraph ist ein eigenständiges Low-Level-Orchestrierungs-Framework, und seine Dokumentation sagt, dass es LangChain nicht voraussetzt. LangChain-Agenten bauen auf LangGraph auf, und beide teilen Modell- und Tool-Integrationen."
          }
        },
        {
          "@type": "Question",
          "name": "Warum nutzt älterer Code langgraph.prebuilt.create_react_agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Vor LangChain 1.0 war das der empfohlene Weg. Der Migrationsleitfaden zu LangChain v1 empfiehlt jetzt `langchain.agents.create_agent`, benennt das Argument `prompt` in `system_prompt` um und verschiebt die alte Funktion nach `langchain-classic`."
          }
        },
        {
          "@type": "Question",
          "name": "Warum vergisst mein Agent frühere Schritte?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das Standard-Kontextfenster von Ollama hängt vom VRAM ab: 4k Token unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB (docs.ollama.com/context-length). Agentenschleifen füllen es mit Tool-Ausgaben. Erhöhen Sie `num_ctx` in `ChatOllama` oder kürzen Sie die Tool-Ausgaben. Die Ollama-Dokumentation empfiehlt für Aufgaben wie Agenten mindestens 64000 Token Kontext."
          }
        },
        {
          "@type": "Question",
          "name": "Wie viele Tools sollte ein lokaler Agent haben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Weniger ist einfacher. Beginnen Sie mit wenigen gut beschriebenen Tools, ergänzen Sie weitere erst bei einer Fähigkeitslücke und prüfen Sie nach jeder Ergänzung die Tool-Auswahl an eigenen Prompts."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Lokale KI-Agenten-Workflow",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Definieren Sie Tools für den Agent",
          "description": "Tools = Aktionen, die der Agent ausführen kann. Beispiele: file_read, web_search, calculator, API-Aufrufe."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Erstellen Sie eine Überlegungsschleife mit LangGraph",
          "description": "Agent beobachtet Zustand, denkt über nächste Aktion nach, führt Tool aus, wiederholt bis Ziel erreicht."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mit Sandboxing bereitstellen",
          "description": "Führen Sie Agenten in Docker-Containern aus. Beschränken Sie Datei-/Netzwerkzugriff. Protokollieren Sie alle Tool-Aufrufe für Sicherheit und Audit."
        }
      ]
    }
  },
  "fr": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Techniques Avancées",
    "title": "Agents IA Locaux avec LangGraph et Ollama : Construire des Systèmes de Prise de Décision Autonomes",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-fr.webp",
    "seoTitle": "Construire des Agents IA Locaux avec LangGraph + Ollama (2026)",
    "intro": "Les agents IA suivent une boucle : observer le contexte, raisonner sur la prochaine action, appeler un outil, puis recommencer jusqu'à ce que la tâche soit terminée. Cette page en construit un avec `create_agent` de LangChain (qui s'appuie sur LangGraph) et un modèle compatible appel d'outils servi par Ollama. Elle donne les versions actuelles des paquets, un exemple de code conforme à l'API documentée, la façon de limiter la boucle et ce qui reste sur votre machine.",
    "metaDescription": "Créez un agent IA local avec LangChain create_agent, LangGraph et Ollama : code actuel, modèles compatibles outils, limites de boucle et versions des paquets. Python 3.11+.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Un agent IA est un LLM qui appelle des outils en boucle. Avec `create_agent` de LangChain 1.x (construit sur LangGraph) et un modèle compatible appel d'outils dans Ollama, le modèle tourne sur votre propre matériel.** La page donne le code actuel, les versions des paquets, les limites de boucle et les limites de confidentialité des outils.",
    "audience": "Ingénieurs déployant des LLM locaux dans des environnements de production ou d'entreprise",
    "readTime": "13 min de lecture",
    "educationalLevel": "Avancé",
    "primaryTerm": "agentic AI",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Comment fonctionne un agent IA ?",
        "anchor": "#what-is-agent"
      },
      {
        "label": "Agents vs Chaînes",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "Architecture LangGraph",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "Comment construire un agent local minimal ?",
        "anchor": "#build-agent"
      },
      {
        "label": "Quelles versions de paquets sont actuelles ?",
        "anchor": "#package-versions"
      },
      {
        "label": "Outils et Fonctions",
        "anchor": "#tools-functions"
      },
      {
        "label": "Raisonnement et Planification",
        "anchor": "#reasoning"
      },
      {
        "label": "Motifs d'Agents Locaux",
        "anchor": "#patterns"
      },
      {
        "label": "Erreurs Courantes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Questions Courantes",
        "anchor": "#common-questions"
      },
      {
        "label": "Contexte Régional",
        "anchor": "#regional-context"
      },
      {
        "label": "Lectures Connexes",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un agent IA associe un LLM, des outils et une boucle ; avec create_agent de LangChain et Ollama, le modèle tourne sur votre propre matériel pendant que la boucle décide quel outil appeler ensuite."
          },
          {
            "type": "plain-terms",
            "text": "Un agent diffère d'un chatbot, car il peut agir, regarder le résultat et décider de la suite. LangGraph donne à cette boucle une structure de nœuds, d'arêtes et d'état, et Ollama exécute le modèle sur votre ordinateur, si bien que l'appel au modèle n'a pas besoin d'API cloud. Les outils que vous ajoutez peuvent toutefois appeler des services externes."
          }
        ],
        "items": [
          "Un agent est un LLM, un ensemble d'outils et une boucle : le modèle décide quel outil appeler, votre programme l'exécute et le résultat retourne au modèle.",
          "API actuelle : `create_agent` de `langchain.agents` (LangChain 1.x) avec `ChatOllama` de `langchain-ollama`. `langgraph.prebuilt.create_react_agent` est l'ancienne voie, antérieure à la version 1.0.",
          "Utilisez un modèle Ollama portant l'étiquette « tools » ; la documentation d'Ollama sur l'appel d'outils utilise qwen3.",
          "Le modèle tourne sur votre machine, mais des outils comme la recherche web envoient quand même des requêtes à leurs propres services.",
          "Limitez la boucle avec `recursion_limit` dans la configuration d'appel ; `create_agent` s'arrête par défaut à 9 999 étapes."
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "Comment fonctionne un agent IA ?",
        "content": [
          "**Un agent suit cette boucle : (1) observer l'état/contexte, (2) le LLM raisonne sur la meilleure action, (3) exécuter l'action (appel outil), (4) observer le résultat, (5) répéter jusqu'à terminer.**",
          "Exemple : Agent de recherche chargé de la tâche « Comparer [Llama 3.2 vs Qwen 3](/fr/local-llms/qwen-vs-llama-vs-mistral) sur les tâches de codage ».",
          "- Observation : Tâche reçue.",
          "- Raisonnement : Besoin de trouver les benchmarks, rechercher les scores HumanEval.",
          "- Action : Utiliser l'outil web_search pour « Llama 3.2 HumanEval benchmark ».",
          "- Observation : Texte récupéré avec scores.",
          "- Action : Rechercher « Qwen 3 HumanEval ».",
          "- Raisonnement : les deux jeux de résultats sont trouvés ; comparer les scores et répondre.",
          "- Action finale : Synthétiser la réponse et retourner."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un agent IA est un programme qui utilise un LLM pour décider quel outil appeler ensuite, observe le résultat, puis décide à nouveau — en répétant jusqu'à ce que la tâche soit terminée."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "La différence clé avec une chaîne est que les agents utilisent la sortie du LLM pour *décider* ce qui se passe ensuite, plutôt que de suivre un chemin prédéterminé."
          }
        ],
        "imageCaption": "Boucle d'agent : observer le contexte, laisser le modèle raisonner, appeler un outil, observer le résultat et recommencer jusqu'à la fin de la tâche."
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "Quelle est la différence entre les agents et les chaînes ?",
        "content": "**Les agents prennent des décisions dynamiques à l'exécution ; les chaînes suivent une séquence prédéterminée. Utilisez les agents quand la tâche nécessite du raisonnement ou de la récupération d'erreurs — utilisez les chaînes pour des workflows fixes et prévisibles.**",
        "callouts": [
          {
            "type": "note",
            "text": "Les agents sont plus lents et plus imprévisibles que les chaînes parce que le LLM doit prendre une décision à chaque étape. Si la vitesse est critique et votre workflow est connu à l'avance, utilisez une chaîne."
          }
        ],
        "rows": [
          {
            "Aspect": "Prise de décision",
            "Chaînes": "Séquence prédéterminée",
            "Agents": "Dynamique, LLM décide"
          },
          {
            "Aspect": "Boucles",
            "Chaînes": "Pas de boucles",
            "Agents": "Boucle raisonnement (répéter jusqu'à terminer)"
          },
          {
            "Aspect": "Récupération erreurs",
            "Chaînes": "Gestion manuelle",
            "Agents": "Le LLM peut récupérer des erreurs"
          },
          {
            "Aspect": "Cas d'usage",
            "Chaînes": "Workflows fixes (résumer → email)",
            "Agents": "Raisonnement complexe (recherche, automatisation)"
          },
          {
            "Aspect": "Complexité",
            "Chaînes": "Simple, prévisible",
            "Agents": "Complexe, comportement imprévisible"
          }
        ],
        "columns": [
          "Aspect",
          "Chaînes",
          "Agents"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "Comment fonctionne l'architecture de LangGraph ?",
        "content": [
          "**LangGraph définit les agents comme des graphes de nœuds (fonctions) et d'arêtes (transitions) sur un état partagé, et le graphe peut contenir des cycles, ce qui rend la boucle d'agent possible.** Sa documentation décrit LangGraph comme un framework d'orchestration de bas niveau pour des agents à état.",
          "- **État :** Informations que l'agent détient (contexte, observations, décisions).",
          "- **Nœuds :** Fonctions qui traitent l'état (raisonnement LLM, exécution outil).",
          "- **Arêtes :** Transitions entre nœuds (conditionnelles basées sur la sortie LLM).",
          "- **Outils :** Fonctions que le LLM peut appeler (recherche web, exécution code, requêtes base de données)."
        ],
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph est comme un organigramme où le LLM décide quelle flèche suivre à chaque boîte de décision — et peut revenir en arrière quand quelque chose tourne mal."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "Comment construire un agent local minimal ?",
        "content": [
          "Installez dans un environnement Python 3.11+ avec `pip install -U langchain langchain-ollama langgraph`. Téléchargez un modèle portant l'étiquette tools et laissez Ollama tourner : `ollama pull qwen3` (l'étiquette par défaut est 8b, un téléchargement de 5,2 Go selon sa page de bibliothèque).",
          "Le code utilise `create_agent` de `langchain.agents`, `ChatOllama` de `langchain-ollama` et le décorateur `@tool`. `ChatOllama` contacte le serveur Ollama local à son adresse par défaut, sauf si vous définissez `base_url`.",
          "PromptQuorum a installé les versions du tableau ci-dessous, vérifié que ce code s'importe et se construit, et exécuté sa boucle d'outils avec un modèle de substitution ; il ne l'a pas exécuté avec un vrai modèle Ollama. Le code écrit pour `langgraph.prebuilt.create_react_agent` utilise un argument `prompt`, nommé `system_prompt` dans `create_agent`.",
          "L'appel au modèle reste sur votre serveur Ollama. Un outil comme la recherche web envoie sa requête à un service externe."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "Quelles versions de paquets sont actuelles ?",
        "content": "Dernières versions selon PyPI et la page de releases GitHub d'Ollama lors de cette mise à jour. langchain 1.6.0 exige Python 3.11 ou plus récent.",
        "rows": [
          {
            "Paquet": "langchain",
            "Rôle": "Agents (create_agent)",
            "Version": "1.6.0",
            "Publiée": "2026-12-10"
          },
          {
            "Paquet": "langgraph",
            "Rôle": "Exécution de graphes",
            "Version": "1.3.2",
            "Publiée": "2026-12-10"
          },
          {
            "Paquet": "langchain-ollama",
            "Rôle": "Intégration ChatOllama",
            "Version": "1.2.0",
            "Publiée": "2026-11-23"
          },
          {
            "Paquet": "langgraph-prebuilt",
            "Rôle": "Ancien paquet create_react_agent",
            "Version": "1.1.3",
            "Publiée": "2026-11-19"
          },
          {
            "Paquet": "Ollama",
            "Rôle": "Serveur de modèles local",
            "Version": "0.40.22",
            "Publiée": "2026-12-05"
          }
        ],
        "columns": [
          "Paquet",
          "Rôle",
          "Version",
          "Publiée"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "Quels outils les agents peuvent-ils utiliser ?",
        "content": "**Les capacités d'un agent sont définies par ses outils : les fonctions qu'il peut appeler. Commencez avec quelques outils bien décrits et n'en ajoutez que si une lacune apparaît.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Beaucoup d'outils aux descriptions qui se recoupent peuvent amener le modèle à choisir le mauvais. Testez la sélection d'outils sur vos propres requêtes à chaque ajout."
          },
          {
            "type": "practice",
            "text": "Rédigez chaque description d'outil de façon courte et précise, et indiquez quand l'utiliser. Le modèle choisit les outils d'après leurs descriptions et signatures de fonction."
          }
        ],
        "items": [
          "**Recherche web :** Rechercher sur internet pour trouver des informations (duckduckgo, Google, Bing).",
          "**Exécution code :** Exécuter du code Python et retourner les résultats.",
          "**Opérations fichiers :** Lire/écrire des fichiers, lister les répertoires.",
          "**Requêtes base de données :** Interroger les bases de données locales ou distantes.",
          "**Récupération documents :** Rechercher dans la base de données vectorielle RAG.",
          "**Calculatrice :** Effectuer des calculs arithmétiques et mathématiques symboliques.",
          "**Email :** Envoyer des messages (avec précaution, vérifier les permissions).",
          "**Appels API :** Interagir avec les services externes."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "Comment les agents raisonnent et planifient ?",
        "content": [
          "**Le raisonnement de l'agent dépend de la taille du modèle LLM et de la qualité du prompt.**",
          "**La qualité du raisonnement dépend du modèle et de la consigne.** Les modèles diffèrent dans la fiabilité de leurs appels d'outils, et les petits modèles peuvent faire plus d'erreurs : testez donc, avec vos propres consignes, le plus petit modèle qui appelle correctement vos outils avant de monter en taille. Le modèle doit aussi gérer l'appel d'outils, signalé par l'étiquette « tools » dans la bibliothèque Ollama.",
          "Technique de prompt : Chain-of-Thought (CoT) aide les agents à penser les étapes avant de décider. Assurez-vous que [Ollama est installé et en cours d'exécution](/fr/local-llms/how-to-install-ollama) avant de tester la performance du raisonnement."
        ],
        "codeBlock": "# Exemple : prompt de raisonnement CoT pour agent\nsystem_prompt = \"\"\"\nVous êtes un agent de recherche. Divisez les tâches complexes en étapes :\n1. Identifiez les informations dont vous avez besoin\n2. Appelez les outils appropriés pour rassembler les informations\n3. Analysez les résultats et déterminez les prochaines étapes\n4. Retournez la réponse finale avec des sources\nRaisonnez toujours étape par étape avant d'appeler les outils.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ Mauvais Prompt",
            "text": "Vous êtes un assistant IA utile. Un utilisateur vous demandera de faire de la recherche. Faites de votre mieux."
          },
          {
            "label": "✅ Bon Prompt",
            "text": "Vous êtes un agent de recherche. Pour chaque tâche : (1) divisez-la en 2–3 sous-questions, (2) recherchez chacune en utilisant l'outil web_search, (3) synthétisez les résultats, (4) citez les sources. Expliquez toujours votre raisonnement avant d'appeler un outil. Limite stricte : 10 étapes de raisonnement maximum."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Des instructions étape par étape dans la consigne système peuvent aider le modèle à choisir ses outils. Testez-les sur vos propres tâches."
          },
          {
            "type": "warning",
            "text": "Une consigne vague comme « sois utile » ne fixe ni limite d'étapes ni format de sortie. Précisez les limites, le format de sortie et quand appeler chaque outil."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "Quels motifs d'agents locaux fonctionnent le mieux ?",
        "content": "**Cinq motifs couvrent la plupart des cas d'usage des agents locaux. Choisissez en fonction de la nécessité principale : raisonnement, exécution de code, planification, conversation ou automatisation.**",
        "items": [
          "**Agent de recherche :** Recherche dans les documents et le web, synthétise les résultats.",
          "**Agent code :** Écrit et exécute du code pour résoudre les problèmes.",
          "**Agent planification :** Divise les tâches complexes en sous-tâches, délègue à d'autres agents.",
          "**Agent conversationnel :** Maintient la mémoire, répond aux questions, apprend des retours.",
          "**Automatisation de workflows :** Lit les emails, exécute les tâches, envoie les confirmations."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quelles sont les erreurs les plus courantes dans l'implémentation des agents ?",
        "content": "**Les échecs courants sont une boucle sans limite, des descriptions d'outils vagues, un modèle sans prise en charge des outils, l'absence de gestion d'erreurs et un contexte trop court.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Limitez toujours la boucle. Selon la documentation LangChain, `create_agent` s'arrête par défaut à 9 999 étapes ; passez un `recursion_limit` plus bas dans la configuration d'appel ou utilisez `ModelCallLimitMiddleware`."
          }
        ],
        "items": [
          "**Aucune limite de boucle :** un agent bloqué continue d'appeler des outils. Définissez `config={\"recursion_limit\": N}` à une valeur adaptée à votre tâche.",
          "**Modèle sans prise en charge des outils :** l'appel d'outils ne fonctionne qu'avec les modèles portant l'étiquette « tools » dans la bibliothèque Ollama.",
          "**Descriptions d'outils vagues :** le modèle choisit les outils d'après leurs descriptions ; rédigez-les précisément.",
          "**Aucune gestion d'erreurs :** un appel d'outil peut échouer ; gérez les exceptions ou renvoyez au modèle un message d'erreur clair.",
          "**Contexte trop petit :** le contexte par défaut d'Ollama dépend de la VRAM (4k tokens sous 24 GiB, 32k à partir de 24 GiB, 256k à partir de 48 GiB, selon docs.ollama.com/context-length), et de longues sorties d'outils le remplissent vite. Définissez `num_ctx` dans `ChatOllama` si besoin. La documentation d'Ollama conseille au moins 64000 tokens de contexte pour des tâches comme les agents."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Questions courantes sur les agents IA locaux",
        "callouts": [
          {
            "type": "practice",
            "text": "Testez d'abord les agents avec un nombre d'itérations max (p.ex., 5 étapes) pour détecter les bugs avant de déployer en production où ils pourraient gaspiller les ressources."
          }
        ],
        "faqs": [
          {
            "q": "Les agents locaux sont-ils plus lents que les agents cloud ?",
            "a": "Cela dépend du modèle, du matériel et de la longueur du contexte, et chaque appel d'outil ajoute un appel au modèle : les boucles multiplient donc la latence. Chronométrez une courte exécution sur votre machine. L'inférence locale supprime les frais d'API par token, mais pas les coûts de matériel et d'électricité."
          },
          {
            "q": "Les agents locaux peuvent-ils accéder à Internet ?",
            "a": "Oui, si vous leur donnez un outil de recherche web. Le modèle tourne sur votre machine, mais l'outil envoie sa requête au service de recherche que vous choisissez (par exemple DuckDuckGo ou SerpAPI) : cette requête quitte donc votre machine."
          },
          {
            "q": "Comment empêcher un agent de tout casser (par exemple supprimer des fichiers) ?",
            "a": "Exécutez les outils dans un conteneur aux droits stricts sur le système de fichiers et le réseau, journalisez chaque appel d'outil avec ses entrées et sorties, et ajoutez une confirmation avant toute action destructrice comme supprimer un fichier ou envoyer un e-mail."
          },
          {
            "q": "Puis-je exécuter plusieurs agents en parallèle ?",
            "a": "Oui. Donnez à chaque exécution son propre état (et un `thread_id` si vous utilisez un checkpointer). Les exécutions parallèles partagent un serveur Ollama : leur nombre simultané est limité par votre VRAM et par le nombre de requêtes qu'Ollama traite en même temps ; consultez sa documentation pour votre version."
          },
          {
            "q": "De quel matériel un agent local a-t-il besoin ?",
            "a": "La taille du modèle fixe le matériel. La page de bibliothèque d'Ollama pour qwen3 indique des téléchargements de 5,2 Go (8b), 9,3 Go (14b) et 19 Go (30b) ; l'usage mémoire dépasse le téléchargement à cause du contexte. Commencez par le plus petit modèle qui appelle correctement vos outils."
          },
          {
            "q": "Quels modèles Ollama savent appeler des outils ?",
            "a": "Les modèles portant l'étiquette « tools » dans la bibliothèque Ollama. La documentation d'Ollama sur l'appel d'outils utilise qwen3 et celle de l'intégration LangChain cite gpt-oss:20b ; consultez la liste actuelle sur [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Sans prise en charge des outils, l'appel d'outils ne fonctionnera pas."
          },
          {
            "q": "Quand utiliser LangGraph plutôt que create_agent de LangChain ?",
            "a": "Commencez avec `create_agent` de `langchain.agents` ; LangChain décrit ses agents comme construits sur LangGraph. Utilisez LangGraph directement quand vous avez besoin de nœuds et d'arêtes personnalisés, de branchements, de points de contrôle ou de pauses avec intervention humaine."
          },
          {
            "q": "LangGraph est-il identique à LangChain ?",
            "a": "Non. LangGraph est un framework d'orchestration de bas niveau distinct, et sa documentation indique qu'il ne requiert pas LangChain. Les agents LangChain sont construits sur LangGraph, et les deux partagent des intégrations de modèles et d'outils."
          },
          {
            "q": "Pourquoi l'ancien code utilise-t-il langgraph.prebuilt.create_react_agent ?",
            "a": "Avant LangChain 1.0, c'était la voie recommandée. Le guide de migration vers LangChain v1 recommande désormais `langchain.agents.create_agent`, renomme l'argument `prompt` en `system_prompt` et place l'ancienne fonction dans `langchain-classic`."
          },
          {
            "q": "Pourquoi mon agent oublie-t-il les étapes précédentes ?",
            "a": "La fenêtre de contexte par défaut d'Ollama dépend de la VRAM : 4k tokens sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB (docs.ollama.com/context-length). Les boucles d'agent la remplissent avec les sorties d'outils. Augmentez `num_ctx` dans `ChatOllama` ou raccourcissez les sorties d'outils. La documentation d'Ollama conseille au moins 64000 tokens de contexte pour des tâches comme les agents."
          },
          {
            "q": "Combien d'outils un agent local doit-il avoir ?",
            "a": "Moins, c'est plus simple. Commencez avec quelques outils bien décrits, n'en ajoutez que face à une lacune de capacité et vérifiez la sélection d'outils sur vos propres requêtes après chaque ajout."
          }
        ]
      },
      "quickFacts": {
        "title": "Faits rapides",
        "items": [
          "**Python :** 3.11 ou plus récent (langchain 1.6.0)",
          "**API d'agent :** `create_agent` dans `langchain.agents` ; `create_react_agent` est la voie d'avant la 1.0",
          "**Limite de boucle :** le défaut de `create_agent` est 9 999 étapes ; définissez un `recursion_limit` plus bas",
          "**Contexte par défaut d'Ollama :** 4k tokens sous 24 GiB de VRAM, 32k à partir de 24 GiB, 256k à partir de 48 GiB",
          "**Exigence du modèle :** un modèle portant l'étiquette « tools » dans la bibliothèque Ollama"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Contexte régional et réglementations de déploiement",
        "content": [
          "**Exécuter le modèle en local peut aider pour les obligations de protection des données, mais ne rend pas à lui seul un flux de travail conforme.** Le RGPD exige la protection des données dès la conception et une sécurité appropriée (articles 25 et 32). Garder l'inférence sur votre propre infrastructure retire un sous-traitant externe de l'appel au modèle ; les outils, journaux et stockages restent à examiner. La nécessité d'un contrat de sous-traitance dépend de chaque service du flux.",
          "Au Japon, la loi sur la protection des informations personnelles (APPI) encadre le transfert de données personnelles à des tiers à l'étranger. Un traitement sur une infrastructure que vous contrôlez peut réduire les transferts transfrontaliers ; vérifiez l'ensemble de votre flux au regard de la loi.",
          "En Chine, la loi sur la sécurité des données et la loi sur la protection des informations personnelles (PIPL) fixent des règles de traitement et de transfert transfrontalier. Un modèle hébergé localement comme [Qwen3](/fr/local-llms/qwen-vs-llama-vs-mistral) garde l'appel au modèle sur votre infrastructure ; la conformité d'un flux dépend des données et de l'ensemble de l'installation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette section est une information générale, pas un conseil juridique. Faites vérifier votre propre flux de travail par un juriste qualifié."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures connexes",
        "items": [
          "[Framework RTF pour les Prompts d'Agents](/fr/prompt-engineering/rtf-framework) — Structurez les prompts système d'agents avec Rôle, Tâche et Format pour une sélection d'outils plus fiable.",
          "[Agents locaux vs cloud](/fr/local-llms/local-vs-cloud-agents) — Comparaison directe des compromis de latence, coût et confidentialité.",
          "[Meilleures interfaces LLM locales](/fr/local-llms/best-local-llm-frontends) — Outils GUI pour tester et interagir avec les sorties d'agents.",
          "[Comment installer Ollama](/fr/local-llms/how-to-install-ollama) — Configurez le runtime LLM qui alimente votre agent local.",
          "[API compatible OpenAI avec Ollama](/fr/local-llms/local-llm-openai-compatible-api) — Exposez votre LLM local via le format API OpenAI pour l'intégration LangChain.",
          "[Top modèles open-source pour Ollama](/fr/local-llms/top-open-source-models-ollama) — Choisissez le bon modèle pour les exigences de raisonnement de votre agent."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — agents, create_agent, limite de récursion et middleware.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — migration de create_react_agent vers create_agent.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — ce qu'est LangGraph (orchestration de bas niveau, ne requiert pas LangChain).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — installation de ChatOllama et appel d'outils.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — champ tools, messages de rôle tool et boucle d'agent.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — tailles et étiquettes disponibles pour qwen3.",
          "[Ollama context length](https://docs.ollama.com/context-length) — longueur de contexte par défaut selon la VRAM.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — l'article à l'origine de la boucle observer-raisonner-agir."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Agents IA Locaux avec LangGraph et Ollama : Construire des Systèmes de Prise de Décision Autonomes",
      "description": "Créez un agent IA local avec LangChain create_agent, LangGraph et Ollama : code actuel, modèles compatibles outils, limites de boucle et versions des paquets. Python 3.11+.",
      "url": "https://www.promptquorum.com/fr/local-llms/local-ai-agents-langgraph-ollama",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "articleBody": "Les agents IA sont des systèmes que le LLM décide quels outils utiliser. LangGraph est le framework pour construire ces workflows agentiques avec Ollama...",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Agents IA"
        },
        {
          "@type": "Thing",
          "name": "IA agentique"
        },
        {
          "@type": "Thing",
          "name": "Boucles raisonnement"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Ingénieurs déployant des LLM locaux dans des environnements de production ou d'entreprise"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Les agents locaux sont-ils plus lents que les agents cloud ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cela dépend du modèle, du matériel et de la longueur du contexte, et chaque appel d'outil ajoute un appel au modèle : les boucles multiplient donc la latence. Chronométrez une courte exécution sur votre machine. L'inférence locale supprime les frais d'API par token, mais pas les coûts de matériel et d'électricité."
          }
        },
        {
          "@type": "Question",
          "name": "Les agents locaux peuvent-ils accéder à Internet ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui, si vous leur donnez un outil de recherche web. Le modèle tourne sur votre machine, mais l'outil envoie sa requête au service de recherche que vous choisissez (par exemple DuckDuckGo ou SerpAPI) : cette requête quitte donc votre machine."
          }
        },
        {
          "@type": "Question",
          "name": "Comment empêcher un agent de tout casser (par exemple supprimer des fichiers) ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Exécutez les outils dans un conteneur aux droits stricts sur le système de fichiers et le réseau, journalisez chaque appel d'outil avec ses entrées et sorties, et ajoutez une confirmation avant toute action destructrice comme supprimer un fichier ou envoyer un e-mail."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je exécuter plusieurs agents en parallèle ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Donnez à chaque exécution son propre état (et un `thread_id` si vous utilisez un checkpointer). Les exécutions parallèles partagent un serveur Ollama : leur nombre simultané est limité par votre VRAM et par le nombre de requêtes qu'Ollama traite en même temps ; consultez sa documentation pour votre version."
          }
        },
        {
          "@type": "Question",
          "name": "De quel matériel un agent local a-t-il besoin ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La taille du modèle fixe le matériel. La page de bibliothèque d'Ollama pour qwen3 indique des téléchargements de 5,2 Go (8b), 9,3 Go (14b) et 19 Go (30b) ; l'usage mémoire dépasse le téléchargement à cause du contexte. Commencez par le plus petit modèle qui appelle correctement vos outils."
          }
        },
        {
          "@type": "Question",
          "name": "Quels modèles Ollama savent appeler des outils ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les modèles portant l'étiquette « tools » dans la bibliothèque Ollama. La documentation d'Ollama sur l'appel d'outils utilise qwen3 et celle de l'intégration LangChain cite gpt-oss:20b ; consultez la liste actuelle sur [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Sans prise en charge des outils, l'appel d'outils ne fonctionnera pas."
          }
        },
        {
          "@type": "Question",
          "name": "Quand utiliser LangGraph plutôt que create_agent de LangChain ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Commencez avec `create_agent` de `langchain.agents` ; LangChain décrit ses agents comme construits sur LangGraph. Utilisez LangGraph directement quand vous avez besoin de nœuds et d'arêtes personnalisés, de branchements, de points de contrôle ou de pauses avec intervention humaine."
          }
        },
        {
          "@type": "Question",
          "name": "LangGraph est-il identique à LangChain ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. LangGraph est un framework d'orchestration de bas niveau distinct, et sa documentation indique qu'il ne requiert pas LangChain. Les agents LangChain sont construits sur LangGraph, et les deux partagent des intégrations de modèles et d'outils."
          }
        },
        {
          "@type": "Question",
          "name": "Pourquoi l'ancien code utilise-t-il langgraph.prebuilt.create_react_agent ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Avant LangChain 1.0, c'était la voie recommandée. Le guide de migration vers LangChain v1 recommande désormais `langchain.agents.create_agent`, renomme l'argument `prompt` en `system_prompt` et place l'ancienne fonction dans `langchain-classic`."
          }
        },
        {
          "@type": "Question",
          "name": "Pourquoi mon agent oublie-t-il les étapes précédentes ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La fenêtre de contexte par défaut d'Ollama dépend de la VRAM : 4k tokens sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB (docs.ollama.com/context-length). Les boucles d'agent la remplissent avec les sorties d'outils. Augmentez `num_ctx` dans `ChatOllama` ou raccourcissez les sorties d'outils. La documentation d'Ollama conseille au moins 64000 tokens de contexte pour des tâches comme les agents."
          }
        },
        {
          "@type": "Question",
          "name": "Combien d'outils un agent local doit-il avoir ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Moins, c'est plus simple. Commencez avec quelques outils bien décrits, n'en ajoutez que face à une lacune de capacité et vérifiez la sélection d'outils sur vos propres requêtes après chaque ajout."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Workflow des Agents IA Locaux",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Définir les outils pour l'agent",
          "description": "Outils = actions que l'agent peut prendre. Exemples : file_read, web_search, calculator, appels API."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Construire une boucle de raisonnement avec LangGraph",
          "description": "L'agent observe l'état, raisonne sur l'action suivante, exécute l'outil, répète jusqu'à atteindre l'objectif."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Déployer avec sandboxing",
          "description": "Exécutez les agents dans des conteneurs Docker. Restreignez l'accès fichier/réseau. Enregistrez tous les appels d'outils pour la sécurité et l'audit."
        }
      ]
    }
  },
  "ja": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "高度なテクニック",
    "title": "LangGraphとOllamaを使用したローカルAIエージェント：自律的な意思決定システムを構築する",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-ja.webp",
    "seoTitle": "LangGraph + Ollamaでローカルエージェントを構築（2026）",
    "intro": "AIエージェントは、コンテキストを観察し、次の行動を推論し、ツールを呼び出し、タスクが終わるまで繰り返すループで動きます。このページでは、LangChainの`create_agent`（LangGraph上で動作）と、Ollamaが提供するツール呼び出し対応モデルでエージェントを構築します。現行のパッケージバージョン、文書化されたAPIに沿ったコード例、ループの上限設定、手元のマシンに残るものを説明します。",
    "metaDescription": "LangChainのcreate_agent、LangGraph、OllamaでローカルAIエージェントを構築。現行コード、ツール呼び出し対応モデル、ループ上限、パッケージのバージョン。Python 3.11以上。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**AIエージェントは、ループの中でツールを呼び出すLLMです。LangChain 1.xの`create_agent`（LangGraph上に構築）とOllamaのツール呼び出し対応モデルを使うと、モデルは自分のハードウェアで動作します。**このページでは、現行のコード、パッケージバージョン、ループ上限、ツールのプライバシー上の限界を示します。",
    "audience": "本番環境またはエンタープライズ環境でローカルLLMを展開するエンジニア",
    "readTime": "13分で読める",
    "educationalLevel": "高度",
    "primaryTerm": "agentic AI",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "AIエージェントはどのように機能するか",
        "anchor": "#what-is-agent"
      },
      {
        "label": "エージェント対チェーン",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "LangGraphアーキテクチャ",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "最小のローカルエージェントはどう作りますか？",
        "anchor": "#build-agent"
      },
      {
        "label": "現在のパッケージバージョンは？",
        "anchor": "#package-versions"
      },
      {
        "label": "ツールと機能",
        "anchor": "#tools-functions"
      },
      {
        "label": "推論と計画",
        "anchor": "#reasoning"
      },
      {
        "label": "ローカルエージェントのパターン",
        "anchor": "#patterns"
      },
      {
        "label": "一般的な間違い",
        "anchor": "#common-mistakes"
      },
      {
        "label": "よくある質問",
        "anchor": "#common-questions"
      },
      {
        "label": "リージョナルコンテキスト",
        "anchor": "#regional-context"
      },
      {
        "label": "関連資料",
        "anchor": "#related-reading"
      },
      {
        "label": "ソース",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AIエージェントはLLM、ツール、ループの組み合わせで、LangChainのcreate_agentとOllamaを使うと、次に呼ぶツールをループが決める間、モデルは自分のハードウェアで動作します。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントはチャットボットと違い、行動を起こし、結果を確認し、次にすることを自分で決められます。LangGraphはこのループにノード・エッジ・状態という構造を与え、Ollamaは自分のコンピューター上でモデルを動かすので、モデル呼び出しにクラウドAPIは不要です。ただし、追加したツールは外部サービスを呼び出すことがあります。"
          }
        ],
        "items": [
          "エージェントはLLM、ツール群、ループで構成されます。モデルが呼ぶツールを決め、プログラムがそれを実行し、結果がモデルに戻ります。",
          "現行API：`langchain.agents`の`create_agent`（LangChain 1.x）と`langchain-ollama`の`ChatOllama`。`langgraph.prebuilt.create_react_agent`は1.0より前の方法です。",
          "Ollamaで「tools」タグが付いたモデルを使います。Ollamaのツール呼び出し文書はqwen3を使っています。",
          "モデルは自分のマシンで動きますが、Web検索などのツールは各サービスにリクエストを送ります。",
          "呼び出し設定の`recursion_limit`でループに上限を設けます。`create_agent`は既定で9,999ステップで停止します。"
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "AIエージェントはどのように機能するか",
        "content": [
          "**エージェントはこのループに従います：（1）状態/コンテキストを観察する、（2）LLMが最適なアクションについて推論する、（3）アクションを実行する（ツール呼び出し）、（4）結果を観察する、（5）完了するまで繰り返す。**",
          "例：タスク「[Llama 3.2とQwen 3](/ja/local-llms/qwen-vs-llama-vs-mistral)をコーディングタスクで比較する」を与えられた研究エージェント。",
          "- 観察：タスクを受信。",
          "- 推論：ベンチマークを見つける必要があり、HumanEvalスコアを検索します。",
          "- アクション：web_searchツールを使用して「Llama 3.2 HumanEvalベンチマーク」を検索。",
          "- 観察：スコア付きのテキストを取得。",
          "- アクション：「Qwen 3 HumanEval」を検索。",
          "- 推論：両方の結果が見つかった。スコアを比較して回答する。",
          "- 最終アクション：回答を合成して返す。"
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AIエージェントは、LLMを使用して次に呼び出すツールを決定し、結果を観察してから再度決定するプログラム — タスクが完了するまで繰り返します。"
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "チェーンとの主な違いは、エージェントはLLMの出力を使用して次に何が起こるかを「決定」し、事前に決定されたパスをたどるのではなく、ということです。"
          }
        ],
        "imageCaption": "エージェントのループ：コンテキストを観察し、モデルに推論させ、ツールを呼び、結果を観察し、タスクが終わるまで繰り返す。"
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "エージェントとチェーンの違いは何ですか",
        "content": "**エージェントは実行時に動的な決定を行います。チェーンは事前に決定されたシーケンスをたどります。タスクが推論またはエラー回復を必要とする場合はエージェントを使用 — 固定で予測可能なワークフローの場合はチェーンを使用してください。**",
        "callouts": [
          {
            "type": "note",
            "text": "エージェントはチェーンより遅く、より予測不可能です。なぜなら、LLMは各ステップで決定を下さなければならないからです。速度が重要で、ワークフローが事前に知られている場合は、チェーンを使用してください。"
          }
        ],
        "rows": [
          {
            "側面": "意思決定",
            "チェーン": "事前決定シーケンス",
            "エージェント": "ダイナミック、LLMが決定"
          },
          {
            "側面": "ループ",
            "チェーン": "ループなし",
            "エージェント": "推論ループ（完了まで繰り返す）"
          },
          {
            "側面": "エラー回復",
            "チェーン": "手動エラー処理",
            "エージェント": "LLMが障害から回復可能"
          },
          {
            "側面": "ユースケース",
            "チェーン": "固定ワークフロー（要約 → メール）",
            "エージェント": "複雑な推論（研究、自動化）"
          },
          {
            "側面": "複雑さ",
            "チェーン": "シンプル、予測可能",
            "エージェント": "複雑、予測不可能な動作"
          }
        ],
        "columns": [
          "側面",
          "チェーン",
          "エージェント"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "LangGraphアーキテクチャはどのように機能するか",
        "content": [
          "**LangGraphはエージェントを、共有状態の上にあるノード（関数）とエッジ（遷移）のグラフとして定義します。グラフには循環を含められ、それがエージェントのループを可能にします。**公式文書はLangGraphを、状態を持つエージェント向けの低レベルなオーケストレーションフレームワークと説明しています。",
          "- **状態：**エージェントが保持する情報（コンテキスト、観察、決定）。",
          "- **ノード：**状態を処理する関数（LLM推論、ツール実行）。",
          "- **エッジ：**ノード間の遷移（LLM出力に基づいて条件付き）。",
          "- **ツール：**LLMが呼び出すことができる関数（Webサーチ、コード実行、データベースクエリ）。"
        ],
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraphは、LLMが各決定ボックスで従う矢印を決定するフローチャートのようなものです — 何か問題が発生したときにループバックできます。"
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "最小のローカルエージェントはどう作りますか？",
        "content": [
          "Python 3.11以上の環境で`pip install -U langchain langchain-ollama langgraph`を実行します。toolsタグ付きのモデルを取得し、Ollamaを起動したままにします：`ollama pull qwen3`（既定のタグは8bで、ライブラリページではダウンロード5.2GBと記載）。",
          "コードは`langchain.agents`の`create_agent`、`langchain-ollama`の`ChatOllama`、`@tool`デコレーターを使います。`base_url`を指定しない限り、`ChatOllama`は既定のアドレスでローカルのOllamaサーバーに接続します。",
          "PromptQuorumは下の表のバージョンをインストールし、このコードがインポートおよび構築できることを確認し、代替モデルでツールのループを実行しました。実際のOllamaモデルでは実行していません。下の表のバージョンに対するLangChainのエージェント文書に沿っています。`langgraph.prebuilt.create_react_agent`向けのコードの`prompt`引数は、`create_agent`では`system_prompt`です。",
          "モデル呼び出しは自分のOllamaサーバーに留まります。Web検索などのツールは、リクエストを外部サービスに送ります。"
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "現在のパッケージバージョンは？",
        "content": "このページの更新時点のPyPIとOllamaのGitHubリリースページに基づく最新版です。langchain 1.6.0はPython 3.11以上を必要とします。",
        "rows": [
          {
            "パッケージ": "langchain",
            "役割": "エージェント（create_agent）",
            "バージョン": "1.6.0",
            "リリース日": "2026-12-10"
          },
          {
            "パッケージ": "langgraph",
            "役割": "グラフ実行基盤",
            "バージョン": "1.3.2",
            "リリース日": "2026-12-10"
          },
          {
            "パッケージ": "langchain-ollama",
            "役割": "ChatOllama連携",
            "バージョン": "1.2.0",
            "リリース日": "2026-11-23"
          },
          {
            "パッケージ": "langgraph-prebuilt",
            "役割": "旧create_react_agentパッケージ",
            "バージョン": "1.1.3",
            "リリース日": "2026-11-19"
          },
          {
            "パッケージ": "Ollama",
            "役割": "ローカルモデルサーバー",
            "バージョン": "0.40.22",
            "リリース日": "2026-12-05"
          }
        ],
        "columns": [
          "パッケージ",
          "役割",
          "バージョン",
          "リリース日"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "エージェントはどのようなツールを使用できるか",
        "content": "**エージェントの能力は、呼び出せる関数であるツールで決まります。よく説明された少数のツールから始め、能力が足りない場合にだけ追加します。**",
        "callouts": [
          {
            "type": "warning",
            "text": "説明が重なるツールが多いと、モデルが誤ったツールを選ぶことがあります。ツールを追加するたびに、自分のプロンプトで選択を確認してください。"
          },
          {
            "type": "practice",
            "text": "各ツールの説明は短く具体的にし、使う場面を書きます。モデルは説明と関数シグネチャからツールを選びます。"
          }
        ],
        "items": [
          "**Webサーチ：**インターネットで情報を検索（duckduckgo、Google、Bing）。",
          "**コード実行：**Pythonコードを実行して結果を返す。",
          "**ファイル操作：**ファイルの読み取り/書き込み、ディレクトリのリスト。",
          "**データベースクエリ：**ローカルまたはリモートデータベースをクエリする。",
          "**ドキュメント検索：**RAGベクトルデータベースでドキュメントを検索。",
          "**計算機：**算術演算と記号数学を実行。",
          "**メール：**メッセージを送信（注意して実行、アクセス許可を確認）。",
          "**APIコール：**外部サービスと相互作用。"
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "エージェントはどのように推論して計画するか",
        "content": [
          "**エージェントの推論はLLMモデルサイズとプロンプト品質によります。**",
          "**推論の質はモデルとプロンプトに左右されます。**モデルによってツールを確実に呼べるかどうかは異なり、小さいモデルは誤りが増える場合があります。そのため、自分のプロンプトでツールを正しく呼べる最小のモデルを確認してから大きくします。モデルはツール呼び出しに対応している必要があり、Ollamaライブラリの「tools」タグで確認できます。",
          "プロンプト技法：Chain-of-Thought（CoT）はエージェントが決定前にステップを考え抜くのに役立ちます。テスト推論パフォーマンスの前に[Ollamaがインストールされて実行中](/ja/local-llms/how-to-install-ollama)であることを確認してください。"
        ],
        "codeBlock": "# 例：エージェント用CoT推論プロンプト\nsystem_prompt = \"\"\"\n研究エージェントです。複雑なタスクをステップに分割：\n1. 必要な情報を特定\n2. 適切なツールを呼び出して情報を収集\n3. 結果を分析し、次のステップを決定\n4. ソース付きで最終回答を返す\nツールを呼び出す前に常にステップバイステップで推論してください。\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ 悪いプロンプト",
            "text": "あなたは有用なAIアシスタントです。ユーザーは調査をしてほしいと言うでしょう。ベストを尽くしてください。"
          },
          {
            "label": "✅ 良いプロンプト",
            "text": "研究エージェントです。各タスク：（1）2～3個のサブ質問に分割、（2）web_searchツールを使用して各質問を検索、（3）結果を合成、（4）ソースを引用。ツールを呼び出す前に推論を説明してください。ハード制限：最大10推論ステップ。"
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "システムプロンプトの段階的な指示は、ツール選択の助けになることがあります。自分のタスクで確認してください。"
          },
          {
            "type": "warning",
            "text": "「役に立つように」といった曖昧なプロンプトでは、ステップ数の上限も出力形式も伝わりません。上限、出力形式、各ツールを呼ぶ場面を明記します。"
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "どのローカルエージェントパターンが最も効果的か",
        "content": "**5つのパターンがほとんどのローカルエージェントのユースケースをカバーしています。主な必要性に基づいて選択 — 推論、コード実行、計画、会話、または自動化。**",
        "items": [
          "**研究エージェント：**ドキュメントとWebを検索し、結果を合成。",
          "**コードエージェント：**コードを書いて実行して問題を解決。",
          "**計画エージェント：**複雑なタスクをサブタスクに分割し、他のエージェントに委任。",
          "**会話型エージェント：**メモリを保持し、質問に答え、フィードバックから学習。",
          "**ワークフロー自動化：**メールを読み、タスクを実行し、確認を送信。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ローカルAIエージェント実装の最も一般的な間違いは何か",
        "content": "**よくある失敗は、上限のないループ、曖昧なツール説明、ツール非対応のモデル、エラー処理の欠如、コンテキスト不足です。**",
        "callouts": [
          {
            "type": "warning",
            "text": "必ずループに上限を設けてください。LangChainの文書によると、`create_agent`は既定で9,999ステップで停止します。呼び出し設定で小さい`recursion_limit`を渡すか、`ModelCallLimitMiddleware`を使います。"
          }
        ],
        "items": [
          "**ループ上限なし：**行き詰まったエージェントはツールを呼び続けます。`config={\"recursion_limit\": N}`をタスクに合う値に設定します。",
          "**ツール非対応のモデル：**ツール呼び出しはOllamaライブラリで「tools」タグが付いたモデルでのみ動作します。",
          "**曖昧なツール説明：**モデルは説明からツールを選ぶため、具体的に書きます。",
          "**エラー処理なし：**ツール呼び出しは失敗することがあります。例外を処理するか、明確なエラーメッセージをモデルに返します。",
          "**コンテキスト不足：**Ollamaの既定のコンテキストはVRAMで決まり（24GiB未満で4kトークン、24GiB以上で32k、48GiB以上で256k。docs.ollama.com/context-length）、長いツール出力はすぐに埋めます。必要なら`ChatOllama`で`num_ctx`を設定します。Ollamaの文書は、エージェントなどのタスクには少なくとも64000トークンのコンテキストを推奨しています。"
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "ローカルAIエージェントについてよくある質問",
        "callouts": [
          {
            "type": "practice",
            "text": "最初に最大イテレーション数（例：5ステップ）でエージェントをテストして、本番環境でリソースを浪費する可能性がある前にバグをキャッチしてください。"
          }
        ],
        "faqs": [
          {
            "q": "ローカルエージェントはクラウドエージェントと比べてどのくらい速いですか？",
            "a": "モデル、ハードウェア、コンテキスト長によります。ツール呼び出しごとにモデル呼び出しが増えるため、ループでは遅延が積み重なります。自分のマシンで短い実行を計測してください。ローカル推論はトークン単位のAPI料金をなくしますが、ハードウェアと電気代はなくなりません。"
          },
          {
            "q": "ローカルエージェントはインターネットにアクセスできますか？",
            "a": "Web検索ツールを与えれば可能です。モデルは自分のマシンで動きますが、ツールは選んだ検索サービス（例：DuckDuckGoやSerpAPI）にクエリを送るため、そのリクエストはマシンの外に出ます。"
          },
          {
            "q": "エージェントがファイル削除などの破壊的な操作をしないようにするには？",
            "a": "ファイルシステムとネットワークの権限を厳しく絞ったコンテナ内でツールを実行し、すべてのツール呼び出しを入出力とともに記録し、ファイル削除やメール送信など破壊的な操作の前に確認ステップを入れます。"
          },
          {
            "q": "複数のエージェントを並列で実行できますか？",
            "a": "できます。実行ごとに独立した状態（チェックポインターを使う場合は`thread_id`も）を与えます。並列実行は1つのOllamaサーバーを共有するため、同時に動かせる数はVRAMとOllamaが同時に処理できるリクエスト数で制限されます。お使いのバージョンの文書を確認してください。"
          },
          {
            "q": "ローカルエージェントにはどんなハードウェアが必要ですか？",
            "a": "モデルのサイズでハードウェアが決まります。Ollamaのqwen3ライブラリページには、ダウンロードサイズが8bで5.2GB、14bで9.3GB、30bで19GBと記載されています。コンテキストの分、メモリ使用量はダウンロードより大きくなります。ツールを正しく呼べる最小のモデルから始めてください。"
          },
          {
            "q": "Ollamaのどのモデルがツールを呼び出せますか？",
            "a": "Ollamaライブラリで「tools」タグが付いたモデルです。Ollamaのツール呼び出し文書はqwen3を、LangChainのOllama連携文書はgpt-oss:20bを挙げています。最新の一覧は[ollama.com/search?c=tools](https://ollama.com/search?c=tools)で確認してください。ツール非対応のモデルではツール呼び出しは動作しません。"
          },
          {
            "q": "LangChainのcreate_agentではなくLangGraphを使うのはどんなときですか？",
            "a": "まず`langchain.agents`の`create_agent`から始めてください。LangChainはそのエージェントをLangGraph上に構築されていると説明しています。独自のノードとエッジ、分岐、チェックポイント、人が介在する一時停止が必要なときは、LangGraphを直接使います。"
          },
          {
            "q": "LangGraphとLangChainは同じものですか？",
            "a": "いいえ。LangGraphは独立した低レベルのオーケストレーションフレームワークで、公式文書はLangChainを必要としないと述べています。LangChainのエージェントはLangGraph上に構築されており、両者はモデルとツールの連携を共有しています。"
          },
          {
            "q": "古いコードがlanggraph.prebuilt.create_react_agentを使っているのはなぜですか？",
            "a": "LangChain 1.0より前は推奨の方法でした。LangChain v1の移行ガイドは現在`langchain.agents.create_agent`を推奨し、`prompt`引数を`system_prompt`に改名し、旧関数を`langchain-classic`に移しています。"
          },
          {
            "q": "エージェントが以前のステップを忘れるのはなぜですか？",
            "a": "Ollamaの既定のコンテキストウィンドウはVRAMで決まります：24GiB未満で4kトークン、24GiB以上で32k、48GiB以上で256k（docs.ollama.com/context-length）。エージェントのループはツール出力でそれを埋めます。`ChatOllama`の`num_ctx`を上げるか、ツール出力を短くしてください。Ollamaの文書は、エージェントなどのタスクには少なくとも64000トークンのコンテキストを推奨しています。"
          },
          {
            "q": "ローカルエージェントのツールはいくつが適切ですか？",
            "a": "少ないほうが扱いやすくなります。よく説明された少数のツールから始め、能力が足りないときにだけ追加し、追加のたびに自分のプロンプトでツール選択を確認します。"
          }
        ]
      },
      "quickFacts": {
        "title": "クイックファクト",
        "items": [
          "**Python：**3.11以上（langchain 1.6.0）",
          "**エージェントAPI：**`langchain.agents`の`create_agent`。`create_react_agent`は1.0より前の方法",
          "**ループ上限：**`create_agent`の既定は9,999ステップ。小さい`recursion_limit`を設定",
          "**Ollamaの既定コンテキスト：**VRAM 24GiB未満で4kトークン、24GiB以上で32k、48GiB以上で256k",
          "**モデルの要件：**Ollamaライブラリで「tools」タグが付いたモデル"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "リージョナルコンテキストと展開規制",
        "content": [
          "**モデルをローカルで動かすことは、データ保護の義務に役立つ場合がありますが、それだけでワークフローが準拠するわけではありません。**GDPRは設計段階でのデータ保護と適切なセキュリティ（第25条と第32条）を求めています。推論を自分のインフラで行えば、モデル呼び出しから外部の処理者が1つ減りますが、ツール、ログ、ストレージは引き続き確認が必要です。データ処理契約が必要かどうかは、ワークフロー内の各サービスによります。",
          "日本では、個人情報保護法（APPI）が海外の第三者への個人データの提供を規律しています。自分で管理するインフラで処理すれば国境を越える提供を減らせる場合があります。ワークフロー全体を同法に照らして確認してください。",
          "中国では、データセキュリティ法と個人情報保護法（PIPL）がデータの取り扱いと越境移転のルールを定めています。[Qwen3](/ja/local-llms/qwen-vs-llama-vs-mistral)のようなローカルホストのモデルは、モデル呼び出しを自分のインフラ内に留めます。ワークフローがこれらの法律を満たすかどうかは、データと構成全体によります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "この節は一般的な情報であり、法的助言ではありません。自社のワークフローについては、資格のある弁護士に確認してください。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連資料",
        "items": [
          "[エージェントプロンプト用RTFフレームワーク](/ja/prompt-engineering/rtf-framework) — より信頼できるツール選択のために、Role、Task、Formatでエージェントシステムプロンプトを構造化。",
          "[ローカル対クラウドエージェント](/ja/local-llms/local-vs-cloud-agents) — レイテンシ、コスト、プライバシートレードオフの直接比較。",
          "[最高のローカルLLMフロントエンド](/ja/local-llms/best-local-llm-frontends) — エージェント出力のテストと相互作用用GUIツール。",
          "[Ollamaをインストール方法](/ja/local-llms/how-to-install-ollama) — ローカルエージェントを動かすLLMランタイムをセットアップ。",
          "[OllamaのOpenAI互換API](/ja/local-llms/local-llm-openai-compatible-api) — LangChain統合用のOpenAI APIフォーマット経由でローカルLLMを公開。",
          "[Ollama用トップオープンソースモデル](/ja/local-llms/top-open-source-models-ollama) — エージェントの推論要件に適したモデルを選択。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "ソース",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — エージェント、create_agent、再帰上限、ミドルウェア。",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — create_react_agentからcreate_agentへの移行。",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — LangGraphとは何か（低レベルのオーケストレーション、LangChain不要）。",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — ChatOllamaのインストールとツール呼び出し。",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — toolsフィールド、toolロールのメッセージ、エージェントループ。",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — qwen3の利用可能なサイズとタグ。",
          "[Ollama context length](https://docs.ollama.com/context-length) — VRAM別の既定コンテキスト長。",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — 観察・推論・行動のループの元になった論文。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LangGraphとOllamaを使用したローカルAIエージェント：自律的な意思決定システムを構築する",
      "description": "LangChainのcreate_agent、LangGraph、OllamaでローカルAIエージェントを構築。現行コード、ツール呼び出し対応モデル、ループ上限、パッケージのバージョン。Python 3.11以上。",
      "url": "https://www.promptquorum.com/ja/local-llms/local-ai-agents-langgraph-ollama",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "articleBody": "AIエージェントはLLMがどのツールを使用するかを決定するシステムです。LangGraphはOllamaでこれらのエージェントワークフローを構築するためのフレームワークです...",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "AIエージェント"
        },
        {
          "@type": "Thing",
          "name": "エージェンティックAI"
        },
        {
          "@type": "Thing",
          "name": "推論ループ"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "本番環境またはエンタープライズ環境でローカルLLMを展開するエンジニア"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ローカルエージェントはクラウドエージェントと比べてどのくらい速いですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "モデル、ハードウェア、コンテキスト長によります。ツール呼び出しごとにモデル呼び出しが増えるため、ループでは遅延が積み重なります。自分のマシンで短い実行を計測してください。ローカル推論はトークン単位のAPI料金をなくしますが、ハードウェアと電気代はなくなりません。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルエージェントはインターネットにアクセスできますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Web検索ツールを与えれば可能です。モデルは自分のマシンで動きますが、ツールは選んだ検索サービス（例：DuckDuckGoやSerpAPI）にクエリを送るため、そのリクエストはマシンの外に出ます。"
          }
        },
        {
          "@type": "Question",
          "name": "エージェントがファイル削除などの破壊的な操作をしないようにするには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ファイルシステムとネットワークの権限を厳しく絞ったコンテナ内でツールを実行し、すべてのツール呼び出しを入出力とともに記録し、ファイル削除やメール送信など破壊的な操作の前に確認ステップを入れます。"
          }
        },
        {
          "@type": "Question",
          "name": "複数のエージェントを並列で実行できますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "できます。実行ごとに独立した状態（チェックポインターを使う場合は`thread_id`も）を与えます。並列実行は1つのOllamaサーバーを共有するため、同時に動かせる数はVRAMとOllamaが同時に処理できるリクエスト数で制限されます。お使いのバージョンの文書を確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルエージェントにはどんなハードウェアが必要ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "モデルのサイズでハードウェアが決まります。Ollamaのqwen3ライブラリページには、ダウンロードサイズが8bで5.2GB、14bで9.3GB、30bで19GBと記載されています。コンテキストの分、メモリ使用量はダウンロードより大きくなります。ツールを正しく呼べる最小のモデルから始めてください。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollamaのどのモデルがツールを呼び出せますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollamaライブラリで「tools」タグが付いたモデルです。Ollamaのツール呼び出し文書はqwen3を、LangChainのOllama連携文書はgpt-oss:20bを挙げています。最新の一覧は[ollama.com/search?c=tools](https://ollama.com/search?c=tools)で確認してください。ツール非対応のモデルではツール呼び出しは動作しません。"
          }
        },
        {
          "@type": "Question",
          "name": "LangChainのcreate_agentではなくLangGraphを使うのはどんなときですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "まず`langchain.agents`の`create_agent`から始めてください。LangChainはそのエージェントをLangGraph上に構築されていると説明しています。独自のノードとエッジ、分岐、チェックポイント、人が介在する一時停止が必要なときは、LangGraphを直接使います。"
          }
        },
        {
          "@type": "Question",
          "name": "LangGraphとLangChainは同じものですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。LangGraphは独立した低レベルのオーケストレーションフレームワークで、公式文書はLangChainを必要としないと述べています。LangChainのエージェントはLangGraph上に構築されており、両者はモデルとツールの連携を共有しています。"
          }
        },
        {
          "@type": "Question",
          "name": "古いコードがlanggraph.prebuilt.create_react_agentを使っているのはなぜですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LangChain 1.0より前は推奨の方法でした。LangChain v1の移行ガイドは現在`langchain.agents.create_agent`を推奨し、`prompt`引数を`system_prompt`に改名し、旧関数を`langchain-classic`に移しています。"
          }
        },
        {
          "@type": "Question",
          "name": "エージェントが以前のステップを忘れるのはなぜですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollamaの既定のコンテキストウィンドウはVRAMで決まります：24GiB未満で4kトークン、24GiB以上で32k、48GiB以上で256k（docs.ollama.com/context-length）。エージェントのループはツール出力でそれを埋めます。`ChatOllama`の`num_ctx`を上げるか、ツール出力を短くしてください。Ollamaの文書は、エージェントなどのタスクには少なくとも64000トークンのコンテキストを推奨しています。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルエージェントのツールはいくつが適切ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "少ないほうが扱いやすくなります。よく説明された少数のツールから始め、能力が足りないときにだけ追加し、追加のたびに自分のプロンプトでツール選択を確認します。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "ローカルAIエージェントワークフロー",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "エージェント用ツールを定義",
          "description": "ツール = エージェントが取ることができるアクション。例：file_read、web_search、calculator、APIコール。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "LangGraphで推論ループを構築",
          "description": "エージェントは状態を観察し、次のアクションについて推論し、ツールを実行し、目標達成まで繰り返す。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "サンドボックスで展開",
          "description": "Dockerコンテナでエージェントを実行。ファイル/ネットワークアクセスを制限。すべてのツール呼び出しをセキュリティと監査のためにログに記録。"
        }
      ]
    }
  },
  "zh": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "高级技术",
    "title": "使用LangGraph和Ollama的本地AI智能体：构建自主决策系统",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-zh.webp",
    "seoTitle": "用LangGraph + Ollama构建本地AI智能体（2026）",
    "intro": "AI智能体遵循一个循环：观察上下文、推理下一步行动、调用工具，并重复直到任务完成。本页使用LangChain的`create_agent`（运行在LangGraph之上）和Ollama提供的支持工具调用的模型来构建一个智能体。内容包括当前软件包版本、依据文档化API编写的代码示例、如何限制循环，以及哪些数据留在你的电脑上。",
    "metaDescription": "用LangChain create_agent、LangGraph和Ollama构建本地AI智能体：当前代码、支持工具调用的模型、循环上限与软件包版本。需Python 3.11+。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**AI智能体是在循环中调用工具的LLM。使用LangChain 1.x的`create_agent`（构建于LangGraph之上）和Ollama中支持工具调用的模型，模型运行在你自己的硬件上。**本页给出当前代码、软件包版本、循环上限以及工具在隐私方面的限制。",
    "audience": "在生产或企业环境中部署本地LLM的工程师",
    "readTime": "阅读约13分钟",
    "educationalLevel": "高级",
    "primaryTerm": "agentic AI",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "AI智能体如何运作",
        "anchor": "#what-is-agent"
      },
      {
        "label": "智能体对比链",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "LangGraph架构",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "如何构建一个最小的本地智能体？",
        "anchor": "#build-agent"
      },
      {
        "label": "当前的软件包版本是什么？",
        "anchor": "#package-versions"
      },
      {
        "label": "工具和函数",
        "anchor": "#tools-functions"
      },
      {
        "label": "推理和规划",
        "anchor": "#reasoning"
      },
      {
        "label": "本地智能体模式",
        "anchor": "#patterns"
      },
      {
        "label": "常见错误",
        "anchor": "#common-mistakes"
      },
      {
        "label": "常见问题",
        "anchor": "#common-questions"
      },
      {
        "label": "区域背景",
        "anchor": "#regional-context"
      },
      {
        "label": "相关阅读",
        "anchor": "#related-reading"
      },
      {
        "label": "来源",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI智能体由LLM、工具和循环组成；使用LangChain的create_agent和Ollama时，模型运行在你自己的硬件上，由循环决定下一步调用哪个工具。"
          },
          {
            "type": "plain-terms",
            "text": "智能体与聊天机器人的不同在于，它可以采取行动、查看结果并自行决定下一步。LangGraph为这个循环提供由节点、边和状态组成的结构，Ollama在你自己的电脑上运行模型，因此模型调用不需要云端API。不过，你添加的任何工具仍可能调用外部服务。"
          }
        ],
        "items": [
          "智能体由LLM、一组工具和一个循环组成：模型决定调用哪个工具，你的程序执行它，结果再返回给模型。",
          "当前API：`langchain.agents`中的`create_agent`（LangChain 1.x）搭配`langchain-ollama`中的`ChatOllama`。`langgraph.prebuilt.create_react_agent`是1.0之前的旧方式。",
          "使用带有“tools”标签的Ollama模型；Ollama的工具调用文档使用qwen3。",
          "模型运行在你的电脑上，但网页搜索等工具仍会向各自的服务发送请求。",
          "在调用配置中用`recursion_limit`限制循环；`create_agent`默认在9,999步时停止。"
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "AI智能体如何运作",
        "content": [
          "**智能体遵循这个循环：（1）观察状态/背景、（2）LLM推理最佳行动、（3）执行行动（工具调用）、（4）观察结果、（5）重复直到完成。**",
          "示例：研究智能体被给予任务\"比较[Llama 3.2与Qwen 3](/zh/local-llms/qwen-vs-llama-vs-mistral)的编码任务\"。",
          "- 观察：收到任务。",
          "- 推理：需要查找基准、搜索HumanEval分数。",
          "- 行动：使用web_search工具搜索\"Llama 3.2 HumanEval基准\"。",
          "- 观察：检索到带有分数的文本。",
          "- 行动：搜索\"Qwen 3 HumanEval\"。",
          "- 推理：两组结果都已找到；比较得分后作答。",
          "- 最终行动：合成答案并返回。"
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI智能体是一个程序，使用LLM来决定接下来调用哪个工具，观察结果，然后再次决定——重复直到任务完成。"
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "与链的关键区别是智能体使用LLM的输出来\"决定\"接下来会发生什么，而不是遵循预先确定的路径。"
          }
        ],
        "imageCaption": "智能体循环：观察上下文，让模型推理，调用工具，观察结果，重复直到任务完成。"
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "智能体和链有什么区别",
        "content": "**智能体在运行时做出动态决策；链遵循预先确定的序列。当任务需要推理或错误恢复时使用智能体——对于固定、可预测的工作流使用链。**",
        "callouts": [
          {
            "type": "note",
            "text": "智能体比链慢且更不可预测，因为LLM必须在每个步骤做出决定。如果速度至关重要且你的工作流是预先知道的，使用链。"
          }
        ],
        "rows": [
          {
            "方面": "决策制定",
            "链": "预先确定的序列",
            "智能体": "动态、LLM决定"
          },
          {
            "方面": "循环",
            "链": "没有循环",
            "智能体": "推理循环（重复直到完成）"
          },
          {
            "方面": "错误恢复",
            "链": "手动错误处理",
            "智能体": "LLM可以从错误中恢复"
          },
          {
            "方面": "用例",
            "链": "固定工作流（总结 → 电子邮件）",
            "智能体": "复杂推理（研究、自动化）"
          },
          {
            "方面": "复杂性",
            "链": "简单、可预测",
            "智能体": "复杂、不可预测的行为"
          }
        ],
        "columns": [
          "方面",
          "链",
          "智能体"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "LangGraph架构如何运作",
        "content": [
          "**LangGraph把智能体定义为建立在共享状态之上的由节点（函数）和边（转移）组成的图，图中可以包含循环，这正是智能体循环得以实现的原因。**其文档把LangGraph描述为面向有状态智能体的低层级编排框架。",
          "- **状态：**智能体持有的信息（背景、观察、决策）。",
          "- **节点：**处理状态的函数（LLM推理、工具执行）。",
          "- **边：**节点之间的转换（基于LLM输出的条件）。",
          "- **工具：**LLM可以调用的函数（网络搜索、代码执行、数据库查询）。"
        ],
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph像一个流程图，LLM在每个决策框处决定跟随哪个箭头——当出现问题时可以循环回去。"
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "如何构建一个最小的本地智能体？",
        "content": [
          "在Python 3.11+环境中运行`pip install -U langchain langchain-ollama langgraph`。拉取带有tools标签的模型并保持Ollama运行：`ollama pull qwen3`（默认标签为8b，其库页面标明下载大小为5.2 GB）。",
          "代码使用`langchain.agents`中的`create_agent`、`langchain-ollama`中的`ChatOllama`以及`@tool`装饰器。除非设置`base_url`，`ChatOllama`会连接默认地址上的本地Ollama服务器。",
          "PromptQuorum安装了下表中的版本，确认这段代码可以导入并构建，并用替代模型运行了它的工具循环；没有在真实的Ollama模型上运行过。为`langgraph.prebuilt.create_react_agent`编写的代码使用`prompt`参数，在`create_agent`中它叫`system_prompt`。",
          "模型调用留在你的Ollama服务器上。网页搜索等工具会把请求发送给外部服务。"
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "当前的软件包版本是什么？",
        "content": "以下为本页更新时PyPI和Ollama GitHub发布页上的最新版本。langchain 1.6.0需要Python 3.11或更高版本。",
        "rows": [
          {
            "软件包": "langchain",
            "作用": "智能体（create_agent）",
            "版本": "1.6.0",
            "发布日期": "2026-12-10"
          },
          {
            "软件包": "langgraph",
            "作用": "图运行时",
            "版本": "1.3.2",
            "发布日期": "2026-12-10"
          },
          {
            "软件包": "langchain-ollama",
            "作用": "ChatOllama集成",
            "版本": "1.2.0",
            "发布日期": "2026-11-23"
          },
          {
            "软件包": "langgraph-prebuilt",
            "作用": "旧的create_react_agent包",
            "版本": "1.1.3",
            "发布日期": "2026-11-19"
          },
          {
            "软件包": "Ollama",
            "作用": "本地模型服务器",
            "版本": "0.40.22",
            "发布日期": "2026-12-05"
          }
        ],
        "columns": [
          "软件包",
          "作用",
          "版本",
          "发布日期"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "智能体可以使用哪些工具",
        "content": "**智能体的能力由它的工具决定，也就是它能调用的函数。先从少量描述清晰的工具开始，只有在能力不足时再添加。**",
        "callouts": [
          {
            "type": "warning",
            "text": "描述相互重叠的工具太多，可能让模型选错工具。每添加一个工具，都要用自己的提示词测试工具选择。"
          },
          {
            "type": "practice",
            "text": "每个工具的描述要简短具体，并说明何时使用。模型根据描述和函数签名选择工具。"
          }
        ],
        "items": [
          "**网络搜索：**在互联网上搜索信息（duckduckgo、Google、Bing）。",
          "**代码执行：**运行Python代码并返回结果。",
          "**文件操作：**读/写文件、列出目录。",
          "**数据库查询：**查询本地或远程数据库。",
          "**文档检索：**在RAG向量数据库中搜索文档。",
          "**计算器：**执行算术和符号数学。",
          "**电子邮件：**发送消息（谨慎、验证权限）。",
          "**API调用：**与外部服务交互。"
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "智能体如何推理和规划",
        "content": [
          "**智能体推理取决于LLM模型大小和提示质量。**",
          "**推理质量取决于模型和提示词。**不同模型调用工具的可靠程度不同，较小的模型可能出错更多，因此请用你自己的提示词测试能正确调用工具的最小模型，再考虑升级。模型还必须支持工具调用，可在Ollama库中查看“tools”标签。",
          "提示技术：Chain-of-Thought（CoT）帮助智能体在决策前思考步骤。在测试推理性能之前确保[Ollama已安装并运行](/zh/local-llms/how-to-install-ollama)。"
        ],
        "codeBlock": "# 示例：智能体的CoT推理提示\nsystem_prompt = \"\"\"\n你是一个研究智能体。将复杂任务分解为步骤：\n1. 确定你需要哪些信息\n2. 调用适当的工具来收集信息\n3. 分析结果并确定下一步\n4. 用来源返回最终答案\n在调用工具之前总是逐步推理。\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ 坏提示",
            "text": "你是一个有用的AI助手。用户会要求你进行研究。尽力而为。"
          },
          {
            "label": "✅ 好提示",
            "text": "你是一个研究智能体。对于每个任务：（1）分解为2～3个子问题、（2）使用web_search工具搜索每个、（3）合成发现、（4）引用来源。在调用工具前总是解释你的推理。硬性限制：最多10个推理步骤。"
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "系统提示词中的分步指令可能有助于模型选择工具。请用自己的任务测试。"
          },
          {
            "type": "warning",
            "text": "“请乐于助人”这类含糊的提示词没有给出步数上限，也没有输出格式。请写明上限、输出格式以及何时调用每个工具。"
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "哪些本地智能体模式效果最好",
        "content": "**五种模式涵盖大多数本地智能体用例。根据主要需求选择——推理、代码执行、规划、对话或自动化。**",
        "items": [
          "**研究智能体：**搜索文档和网络、合成发现。",
          "**代码智能体：**编写和执行代码来解决问题。",
          "**规划智能体：**将复杂任务分解为子任务、委派给其他智能体。",
          "**对话智能体：**维护内存、回答问题、从反馈中学习。",
          "**工作流自动化：**读取电子邮件、执行任务、发送确认。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "本地AI智能体实现中最常见的错误是什么",
        "content": "**常见问题包括：循环没有上限、工具描述含糊、模型不支持工具、缺少错误处理以及上下文太小。**",
        "callouts": [
          {
            "type": "warning",
            "text": "务必限制循环。根据LangChain文档，`create_agent`默认在9,999步时停止；请在调用配置中传入更小的`recursion_limit`，或使用`ModelCallLimitMiddleware`。"
          }
        ],
        "items": [
          "**没有循环上限：**卡住的智能体会不断调用工具。把`config={\"recursion_limit\": N}`设为适合任务的值。",
          "**模型不支持工具：**只有在Ollama库中带有“tools”标签的模型才支持工具调用。",
          "**工具描述含糊：**模型根据描述选择工具，因此要写得具体。",
          "**缺少错误处理：**工具调用可能失败；请处理异常，或向模型返回清晰的错误信息。",
          "**上下文太小：**Ollama的默认上下文取决于显存（低于24 GiB为4k token，24 GiB起为32k，48 GiB起为256k，见docs.ollama.com/context-length），较长的工具输出会很快占满。必要时在`ChatOllama`中设置`num_ctx`。Ollama文档建议，智能体等任务至少使用64000个token的上下文。"
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "关于本地AI智能体的常见问题",
        "callouts": [
          {
            "type": "practice",
            "text": "首先用最大迭代计数（例如5步）测试智能体以在生产部署前发现错误，可能浪费资源。"
          }
        ],
        "faqs": [
          {
            "q": "本地智能体和云端智能体相比有多快？",
            "a": "这取决于模型、硬件和上下文长度，而且每次工具调用都会增加一次模型调用，所以循环会成倍增加延迟。请在自己的电脑上测量一次短运行。本地推理省去了按token计费的API费用，但硬件和电费依然存在。"
          },
          {
            "q": "本地智能体可以访问互联网吗？",
            "a": "可以，只要给它一个网页搜索工具。模型运行在你的电脑上，但工具会把查询发送给你选择的搜索服务（例如DuckDuckGo或SerpAPI），因此这个请求确实会离开你的电脑。"
          },
          {
            "q": "如何防止智能体搞破坏（例如删除文件）？",
            "a": "在文件系统和网络权限严格受限的容器中运行工具，记录每次工具调用及其输入输出，并在删除文件或发送邮件等破坏性操作之前加入确认步骤。"
          },
          {
            "q": "可以并行运行多个智能体吗？",
            "a": "可以。为每次运行提供独立的状态（使用checkpointer时还要有`thread_id`）。并行运行共用一个Ollama服务器，因此同时能运行多少个，受显存以及Ollama同时处理的请求数限制；请查阅你所用版本的文档。"
          },
          {
            "q": "本地智能体需要什么硬件？",
            "a": "模型大小决定硬件需求。Ollama的qwen3库页面列出的下载大小为：8b是5.2 GB，14b是9.3 GB，30b是19 GB；由于上下文，实际内存占用高于下载大小。先从能正确调用你的工具的最小模型开始。"
          },
          {
            "q": "哪些Ollama模型可以调用工具？",
            "a": "在Ollama库中带有“tools”标签的模型。Ollama的工具调用文档使用qwen3，LangChain的Ollama集成文档提到gpt-oss:20b；请在[ollama.com/search?c=tools](https://ollama.com/search?c=tools)查看最新列表。不支持工具的模型无法进行工具调用。"
          },
          {
            "q": "什么时候用LangGraph而不是LangChain的create_agent？",
            "a": "先从`langchain.agents`的`create_agent`开始；LangChain称其智能体构建于LangGraph之上。当你需要自定义节点和边、分支、检查点或人工介入暂停时，再直接使用LangGraph。"
          },
          {
            "q": "LangGraph和LangChain是一回事吗？",
            "a": "不是。LangGraph是一个独立的低层级编排框架，其文档说明它不依赖LangChain。LangChain的智能体构建于LangGraph之上，两者共享模型和工具集成。"
          },
          {
            "q": "为什么旧代码使用langgraph.prebuilt.create_react_agent？",
            "a": "在LangChain 1.0之前，这是推荐的方式。LangChain v1迁移指南现在推荐`langchain.agents.create_agent`，把`prompt`参数改名为`system_prompt`，并把旧函数放到`langchain-classic`中。"
          },
          {
            "q": "为什么我的智能体会忘记前面的步骤？",
            "a": "Ollama的默认上下文窗口取决于显存：低于24 GiB为4k token，24 GiB起为32k，48 GiB起为256k（docs.ollama.com/context-length）。智能体循环会用工具输出把它占满。请提高`ChatOllama`中的`num_ctx`，或缩短工具输出。Ollama文档建议，智能体等任务至少使用64000个token的上下文。"
          },
          {
            "q": "本地智能体应该有多少个工具？",
            "a": "越少越容易。先从少量描述清晰的工具开始，只有在能力不足时才添加，并在每次添加后用自己的提示词检查工具选择。"
          }
        ]
      },
      "quickFacts": {
        "title": "快速事实",
        "items": [
          "**Python：**3.11或更高（langchain 1.6.0）",
          "**智能体API：**`langchain.agents`中的`create_agent`；`create_react_agent`是1.0之前的方式",
          "**循环上限：**`create_agent`默认为9,999步；请设置更小的`recursion_limit`",
          "**Ollama默认上下文：**显存低于24 GiB为4k token，24 GiB起为32k，48 GiB起为256k",
          "**模型要求：**在Ollama库中带有“tools”标签的模型"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "区域背景和部署规制",
        "content": [
          "**在本地运行模型可能有助于履行数据保护义务，但本身不会使工作流合规。**GDPR要求设计阶段的数据保护和适当的安全措施（第25条和第32条）。把推理留在自己的基础设施上，可以让模型调用少一个外部处理方；工具、日志和存储仍需审查。是否需要数据处理协议，取决于工作流中的每一项服务。",
          "在日本，《个人信息保护法》（APPI）规范向境外第三方提供个人数据。在你自己控制的基础设施上处理，可能减少跨境传输；请对照该法审查整个工作流。",
          "在中国，《数据安全法》和《个人信息保护法》（PIPL）对数据处理和跨境传输作出规定。像[Qwen3](/zh/local-llms/qwen-vs-llama-vs-mistral)这样本地部署的模型，会把模型调用保留在你自己的基础设施内；工作流是否符合这些法律，取决于数据和整体配置。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本节为一般性信息，不构成法律意见。请让有资质的律师审查你自己的工作流。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[智能体提示RTF框架](/zh/prompt-engineering/rtf-framework) — 用角色、任务和格式结构化智能体系统提示以获得更可靠的工具选择。",
          "[本地对云智能体](/zh/local-llms/local-vs-cloud-agents) — 延迟、成本和隐私权衡的直接比较。",
          "[最佳本地LLM前端](/zh/local-llms/best-local-llm-frontends) — 用于测试和与智能体输出交互的GUI工具。",
          "[如何安装Ollama](/zh/local-llms/how-to-install-ollama) — 设置为本地智能体提供支持的LLM运行时。",
          "[使用Ollama的OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api) — 通过OpenAI API格式公开本地LLM用于LangChain集成。",
          "[Ollama顶级开源模型](/zh/local-llms/top-open-source-models-ollama) — 根据智能体的推理需求选择正确的模型。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — 智能体、create_agent、递归上限与中间件。",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — 从create_react_agent迁移到create_agent。",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — LangGraph是什么（低层级编排，不依赖LangChain）。",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — ChatOllama的安装与工具调用。",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — tools字段、tool角色消息与智能体循环。",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — qwen3可用的规格与标签。",
          "[Ollama context length](https://docs.ollama.com/context-length) — 按显存划分的默认上下文长度。",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — “观察-推理-行动”循环背后的论文。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "使用LangGraph和Ollama的本地AI智能体：构建自主决策系统",
      "description": "用LangChain create_agent、LangGraph和Ollama构建本地AI智能体：当前代码、支持工具调用的模型、循环上限与软件包版本。需Python 3.11+。",
      "url": "https://www.promptquorum.com/zh/local-llms/local-ai-agents-langgraph-ollama",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "articleBody": "AI智能体是LLM决定使用哪个工具的系统。LangGraph是使用Ollama构建这些智能体工作流的框架...",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "AI智能体"
        },
        {
          "@type": "Thing",
          "name": "智能体AI"
        },
        {
          "@type": "Thing",
          "name": "推理循环"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "在生产或企业环境中部署本地LLM的工程师"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "本地智能体和云端智能体相比有多快？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "这取决于模型、硬件和上下文长度，而且每次工具调用都会增加一次模型调用，所以循环会成倍增加延迟。请在自己的电脑上测量一次短运行。本地推理省去了按token计费的API费用，但硬件和电费依然存在。"
          }
        },
        {
          "@type": "Question",
          "name": "本地智能体可以访问互联网吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以，只要给它一个网页搜索工具。模型运行在你的电脑上，但工具会把查询发送给你选择的搜索服务（例如DuckDuckGo或SerpAPI），因此这个请求确实会离开你的电脑。"
          }
        },
        {
          "@type": "Question",
          "name": "如何防止智能体搞破坏（例如删除文件）？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "在文件系统和网络权限严格受限的容器中运行工具，记录每次工具调用及其输入输出，并在删除文件或发送邮件等破坏性操作之前加入确认步骤。"
          }
        },
        {
          "@type": "Question",
          "name": "可以并行运行多个智能体吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以。为每次运行提供独立的状态（使用checkpointer时还要有`thread_id`）。并行运行共用一个Ollama服务器，因此同时能运行多少个，受显存以及Ollama同时处理的请求数限制；请查阅你所用版本的文档。"
          }
        },
        {
          "@type": "Question",
          "name": "本地智能体需要什么硬件？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "模型大小决定硬件需求。Ollama的qwen3库页面列出的下载大小为：8b是5.2 GB，14b是9.3 GB，30b是19 GB；由于上下文，实际内存占用高于下载大小。先从能正确调用你的工具的最小模型开始。"
          }
        },
        {
          "@type": "Question",
          "name": "哪些Ollama模型可以调用工具？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "在Ollama库中带有“tools”标签的模型。Ollama的工具调用文档使用qwen3，LangChain的Ollama集成文档提到gpt-oss:20b；请在[ollama.com/search?c=tools](https://ollama.com/search?c=tools)查看最新列表。不支持工具的模型无法进行工具调用。"
          }
        },
        {
          "@type": "Question",
          "name": "什么时候用LangGraph而不是LangChain的create_agent？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "先从`langchain.agents`的`create_agent`开始；LangChain称其智能体构建于LangGraph之上。当你需要自定义节点和边、分支、检查点或人工介入暂停时，再直接使用LangGraph。"
          }
        },
        {
          "@type": "Question",
          "name": "LangGraph和LangChain是一回事吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不是。LangGraph是一个独立的低层级编排框架，其文档说明它不依赖LangChain。LangChain的智能体构建于LangGraph之上，两者共享模型和工具集成。"
          }
        },
        {
          "@type": "Question",
          "name": "为什么旧代码使用langgraph.prebuilt.create_react_agent？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "在LangChain 1.0之前，这是推荐的方式。LangChain v1迁移指南现在推荐`langchain.agents.create_agent`，把`prompt`参数改名为`system_prompt`，并把旧函数放到`langchain-classic`中。"
          }
        },
        {
          "@type": "Question",
          "name": "为什么我的智能体会忘记前面的步骤？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama的默认上下文窗口取决于显存：低于24 GiB为4k token，24 GiB起为32k，48 GiB起为256k（docs.ollama.com/context-length）。智能体循环会用工具输出把它占满。请提高`ChatOllama`中的`num_ctx`，或缩短工具输出。Ollama文档建议，智能体等任务至少使用64000个token的上下文。"
          }
        },
        {
          "@type": "Question",
          "name": "本地智能体应该有多少个工具？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "越少越容易。先从少量描述清晰的工具开始，只有在能力不足时才添加，并在每次添加后用自己的提示词检查工具选择。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "本地AI智能体工作流",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "为智能体定义工具",
          "description": "工具 = 智能体可以执行的操作。示例：file_read、web_search、calculator、API调用。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "使用LangGraph构建推理循环",
          "description": "智能体观察状态、推理下一步行动、执行工具、重复直到达到目标。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "与沙箱部署",
          "description": "在Docker容器中运行智能体。限制文件/网络访问。记录所有工具调用以用于安全和审计。"
        }
      ]
    }
  },
  "es": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "Agentes de IA Locales con LangGraph y Ollama: Construye Sistemas de Toma de Decisiones Autónomos",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-es.webp",
    "seoTitle": "Crea Agentes de IA Locales con LangGraph + Ollama (2026)",
    "intro": "Los agentes de IA siguen un bucle: observan el contexto, razonan la siguiente acción, llaman a una herramienta y repiten hasta terminar la tarea. Esta página construye uno con `create_agent` de LangChain (que se ejecuta sobre LangGraph) y un modelo con llamada a herramientas servido por Ollama. Incluye las versiones actuales de los paquetes, un ejemplo de código escrito según la API documentada, cómo limitar el bucle y qué se queda en tu equipo.",
    "metaDescription": "Crea un agente de IA local con LangChain create_agent, LangGraph y Ollama: código actual, modelos con llamada a herramientas, límites de bucle y versiones de paquetes. Python 3.11+.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Un agente de IA es un LLM que llama a herramientas en un bucle. Con `create_agent` de LangChain 1.x (construido sobre LangGraph) y un modelo con llamada a herramientas en Ollama, el modelo se ejecuta en tu propio hardware.** La página ofrece código actual, versiones de paquetes, límites de bucle y los límites de privacidad de las herramientas.",
    "audience": "Ingenieros que despliegan LLMs locales en entornos de producción o empresariales",
    "readTime": "13 min de lectura",
    "educationalLevel": "Advanced",
    "primaryTerm": "agentic AI",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "¿Qué es un agente de IA?",
        "anchor": "#what-is-agent"
      },
      {
        "label": "Agentes vs. cadenas",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "Arquitectura de LangGraph",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "¿Cómo se construye un agente local mínimo?",
        "anchor": "#build-agent"
      },
      {
        "label": "¿Qué versiones de paquetes son actuales?",
        "anchor": "#package-versions"
      },
      {
        "label": "Herramientas y funciones",
        "anchor": "#tools-functions"
      },
      {
        "label": "Razonamiento y planificación",
        "anchor": "#reasoning"
      },
      {
        "label": "Patrones de agentes locales",
        "anchor": "#patterns"
      },
      {
        "label": "Errores comunes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "#common-questions"
      },
      {
        "label": "Contexto regional",
        "anchor": "#regional-context"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Fuentes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un agente de IA combina un LLM, herramientas y un bucle; con create_agent de LangChain y Ollama el modelo se ejecuta en tu propio hardware mientras el bucle decide qué herramienta llamar a continuación."
          },
          {
            "type": "plain-terms",
            "text": "Un agente se diferencia de un chatbot porque puede actuar, mirar el resultado y decidir qué hacer después. LangGraph da a ese bucle una estructura de nodos, aristas y estado, y Ollama ejecuta el modelo en tu propio ordenador, así que la llamada al modelo no necesita una API en la nube. Cualquier herramienta que añadas aún puede llamar a servicios externos."
          }
        ],
        "items": [
          "Un agente es un LLM, un conjunto de herramientas y un bucle: el modelo decide qué herramienta llamar, tu programa la ejecuta y el resultado vuelve al modelo.",
          "API actual: `create_agent` de `langchain.agents` (LangChain 1.x) con `ChatOllama` de `langchain-ollama`. `langgraph.prebuilt.create_react_agent` es la vía anterior a la versión 1.0.",
          "Usa un modelo de Ollama con la etiqueta «tools»; la documentación de llamada a herramientas de Ollama usa qwen3.",
          "El modelo se ejecuta en tu equipo, pero herramientas como la búsqueda web siguen enviando solicitudes a sus propios servicios.",
          "Limita el bucle con `recursion_limit` en la configuración de invoke; `create_agent` se detiene por defecto en 9,999 pasos."
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "¿Cómo funciona un agente de IA?",
        "content": [
          "**Un agente sigue este bucle: (1) observar estado/contexto, (2) el LLM razona sobre la mejor acción, (3) ejecutar la acción (llamada a herramienta), (4) observar el resultado, (5) repetir hasta terminar.**",
          "Ejemplo: agente de investigación con la tarea \"Comparar [Llama 3.2 vs Qwen 3](/es/local-llms/qwen-vs-llama-vs-mistral) en tareas de codificación\".",
          "- Observación: tarea recibida.",
          "- Razonamiento: necesito encontrar benchmarks, buscar puntuaciones HumanEval.",
          "- Acción: usar la herramienta web_search para buscar \"Llama 3.2 HumanEval benchmark\".",
          "- Observación: texto recuperado con puntuaciones.",
          "- Acción: buscar \"Qwen 3 HumanEval\".",
          "- Razonamiento: se encontraron ambos conjuntos de resultados; comparar las puntuaciones y responder.",
          "- Acción final: sintetizar la respuesta y devolver."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-agent-loop-es.svg",
        "imageCaption": "Bucle del agente: observar el contexto, dejar que el modelo razone, llamar a una herramienta, observar el resultado y repetir hasta terminar la tarea.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un agente de IA es un programa que usa un LLM para decidir qué herramienta llamar a continuación, observa el resultado y decide de nuevo, repitiendo hasta que la tarea esté completa."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "La diferencia clave con una cadena es que los agentes usan la salida del LLM para *decidir* qué ocurre a continuación, en lugar de seguir un camino predeterminado."
          }
        ]
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "¿Cuál es la diferencia entre agentes y cadenas?",
        "content": "**Los agentes toman decisiones dinámicas en tiempo de ejecución; las cadenas siguen una secuencia predeterminada. Usa agentes cuando la tarea requiere razonamiento o recuperación de errores — usa cadenas para flujos de trabajo fijos y predecibles.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agents-vs-chains-es.svg",
        "imageCaption": "Comparación entre agentes y cadenas: los agentes usan razonamiento dinámico del LLM con bucles y autocorrección, ideales para tareas de razonamiento complejo; las cadenas siguen secuencias predeterminadas sin bucles, más rápidas pero inflexibles. Elige agentes para tareas que requieren adaptación, cadenas para flujos de trabajo fijos.",
        "callouts": [
          {
            "type": "note",
            "text": "Los agentes son más lentos e impredecibles que las cadenas porque el LLM debe tomar una decisión en cada paso. Si la velocidad es crítica y tu flujo de trabajo es conocido de antemano, usa una cadena."
          }
        ],
        "rows": [
          {
            "Aspecto": "Toma de decisiones",
            "Cadenas": "Secuencia predeterminada",
            "Agentes": "Dinámica, el LLM decide"
          },
          {
            "Aspecto": "Bucles",
            "Cadenas": "Sin bucles",
            "Agentes": "Bucle de razonamiento (repetir hasta terminar)"
          },
          {
            "Aspecto": "Recuperación de errores",
            "Cadenas": "Manejo manual de errores",
            "Agentes": "El LLM puede recuperarse de fallos"
          },
          {
            "Aspecto": "Caso de uso",
            "Cadenas": "Flujos fijos (resumir → email)",
            "Agentes": "Razonamiento complejo (investigación, automatización)"
          },
          {
            "Aspecto": "Complejidad",
            "Cadenas": "Simple, predecible",
            "Agentes": "Complejo, comportamiento impredecible"
          }
        ],
        "columns": [
          "Aspecto",
          "Cadenas",
          "Agentes"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "¿Cómo funciona la arquitectura de LangGraph?",
        "content": [
          "**LangGraph define los agentes como grafos de nodos (funciones) y aristas (transiciones) sobre un estado compartido, y el grafo puede contener ciclos, lo que hace posible el bucle del agente.** Su documentación describe LangGraph como un framework de orquestación de bajo nivel para agentes con estado.",
          "- **Estado:** información que el agente mantiene (contexto, observaciones, decisiones).",
          "- **Nodos:** funciones que procesan el estado (razonamiento del LLM, ejecución de herramientas).",
          "- **Aristas:** transiciones entre nodos (condicionales basadas en la salida del LLM).",
          "- **Herramientas:** funciones que el LLM puede llamar (búsqueda web, ejecución de código, consultas a bases de datos)."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-langgraph-structure-es.svg",
        "imageCaption": "Arquitectura del agente LangGraph con flujo de estado: los nodos representan el razonamiento del LLM y la ejecución de herramientas, las aristas representan transiciones condicionales, y el estado del agente mantiene contexto, observaciones, memoria y estado a lo largo del flujo de trabajo agéntico.",
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph es como un diagrama de flujo donde el LLM decide qué flecha seguir en cada caja de decisión — y puede retroceder cuando algo sale mal."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "¿Cómo se construye un agente local mínimo?",
        "content": [
          "Instala en un entorno de Python 3.11+ con `pip install -U langchain langchain-ollama langgraph`. Descarga un modelo con la etiqueta tools y deja Ollama en marcha: `ollama pull qwen3` (la etiqueta por defecto es 8b, una descarga de 5.2 GB según su página de biblioteca).",
          "El código usa `create_agent` de `langchain.agents`, `ChatOllama` de `langchain-ollama` y el decorador `@tool`. `ChatOllama` se conecta al servidor local de Ollama en su dirección por defecto salvo que definas `base_url`.",
          "PromptQuorum instaló las versiones de la tabla de abajo, comprobó que este código se importa y se construye, y ejecutó su bucle de herramientas con un modelo sustituto; no lo ha ejecutado con un modelo real de Ollama. El código escrito para `langgraph.prebuilt.create_react_agent` usa un argumento `prompt` que en `create_agent` se llama `system_prompt`.",
          "La llamada al modelo se queda en tu servidor de Ollama. Una herramienta como la búsqueda web envía su solicitud a un servicio externo."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "¿Qué versiones de paquetes son actuales?",
        "content": "Últimas versiones según PyPI y la página de releases de GitHub de Ollama al actualizar esta página. langchain 1.6.0 requiere Python 3.11 o superior.",
        "rows": [
          {
            "Paquete": "langchain",
            "Función": "Agentes (create_agent)",
            "Versión": "1.6.0",
            "Publicada": "2026-12-10"
          },
          {
            "Paquete": "langgraph",
            "Función": "Ejecución de grafos",
            "Versión": "1.3.2",
            "Publicada": "2026-12-10"
          },
          {
            "Paquete": "langchain-ollama",
            "Función": "Integración ChatOllama",
            "Versión": "1.2.0",
            "Publicada": "2026-11-23"
          },
          {
            "Paquete": "langgraph-prebuilt",
            "Función": "Paquete antiguo create_react_agent",
            "Versión": "1.1.3",
            "Publicada": "2026-11-19"
          },
          {
            "Paquete": "Ollama",
            "Función": "Servidor de modelos local",
            "Versión": "0.40.22",
            "Publicada": "2026-12-05"
          }
        ],
        "columns": [
          "Paquete",
          "Función",
          "Versión",
          "Publicada"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "¿Qué herramientas pueden usar los agentes?",
        "content": "**Las capacidades de un agente las definen sus herramientas: las funciones que puede llamar. Empieza con pocas herramientas bien descritas y añade más solo cuando falte alguna capacidad.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Muchas herramientas con descripciones que se solapan pueden hacer que el modelo elija la equivocada. Prueba la selección de herramientas con tus propios prompts cada vez que añadas una."
          },
          {
            "type": "practice",
            "text": "Escribe cada descripción de herramienta de forma breve y concreta e indica cuándo usarla. El modelo elige las herramientas según sus descripciones y firmas de función."
          }
        ],
        "items": [
          "**Búsqueda web:** buscar información en internet (DuckDuckGo, Google, Bing).",
          "**Ejecución de código:** ejecutar código Python y devolver resultados.",
          "**Operaciones de archivos:** leer/escribir archivos, listar directorios.",
          "**Consultas a bases de datos:** consultar bases de datos locales o remotas.",
          "**Recuperación de documentos:** buscar en la base de datos vectorial RAG.",
          "**Calculadora:** realizar aritmética y matemáticas simbólicas.",
          "**Email:** enviar mensajes (con cautela, verificar permisos).",
          "**Llamadas a la API:** interactuar con servicios externos."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "¿Cómo razonan y planifican los agentes?",
        "content": [
          "**El razonamiento del agente depende del tamaño del modelo LLM y la calidad del prompt.**",
          "**La calidad del razonamiento depende del modelo y del prompt.** Los modelos difieren en la fiabilidad con que llaman a herramientas, y los modelos pequeños pueden cometer más errores, así que prueba con tus propios prompts el modelo más pequeño que llame bien a tus herramientas antes de subir de tamaño. El modelo también debe admitir llamada a herramientas, indicada por la etiqueta «tools» en la biblioteca de Ollama.",
          "Técnica de prompting: Chain-of-Thought (CoT) ayuda a los agentes a pensar en los pasos antes de decidir. Asegúrate de que [Ollama esté instalado y en ejecución](/es/local-llms/how-to-install-ollama) antes de probar el rendimiento del razonamiento."
        ],
        "codeBlock": "# Ejemplo: prompt de razonamiento CoT para agente\nsystem_prompt = \"\"\"\nYou are a research agent. Break complex tasks into steps:\n1. Identify what information you need\n2. Call appropriate tools to gather information\n3. Analyze results and determine next steps\n4. Return the final answer with sources\nAlways reason step-by-step before calling tools.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ Prompt incorrecto",
            "text": "Eres un asistente de IA útil. Un usuario te pedirá que hagas investigación. Haz lo mejor que puedas."
          },
          {
            "label": "✅ Prompt correcto",
            "text": "Eres un agente de investigación. Para cada tarea: (1) divídela en 2–3 subpreguntas, (2) busca cada una usando la herramienta web_search, (3) sintetiza los hallazgos, (4) cita las fuentes. Explica siempre tu razonamiento antes de llamar a una herramienta. Límite estricto: máximo 10 pasos de razonamiento."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Las instrucciones paso a paso en el prompt del sistema pueden ayudar al modelo a elegir herramientas. Pruébalas con tus propias tareas."
          },
          {
            "type": "warning",
            "text": "Un prompt vago como «sé útil» no da al modelo límites de pasos ni formato de salida. Indica límites, formato de salida y cuándo llamar a cada herramienta."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "¿Qué patrones de agentes locales funcionan mejor?",
        "content": "**Cinco patrones cubren la mayoría de los casos de uso de agentes locales. Elige según si la necesidad principal es razonamiento, ejecución de código, planificación, conversación o automatización.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agent-patterns-es.svg",
        "imageCaption": "Cinco patrones de agentes locales: agentes de investigación para búsqueda de hechos, agentes de código para análisis de datos, agentes de planificación para flujos de trabajo complejos, agentes conversacionales para chatbots y preguntas y respuestas, y automatización de flujos de trabajo para procesamiento de emails y ejecución de tareas. Elige según la necesidad principal.",
        "items": [
          "**Agente de investigación:** busca documentos y la web, sintetiza hallazgos.",
          "**Agente de código:** escribe y ejecuta código para resolver problemas.",
          "**Agente de planificación:** divide tareas complejas en subtareas, delega a otros agentes.",
          "**Agente conversacional:** mantiene memoria, responde preguntas, aprende del feedback.",
          "**Automatización de flujos de trabajo:** lee emails, ejecuta tareas, envía confirmaciones."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "¿Cuáles son los errores más comunes en la implementación de agentes?",
        "content": "**Los fallos habituales son un bucle sin límite, descripciones de herramientas vagas, un modelo sin soporte de herramientas, falta de manejo de errores y poco contexto.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Limita siempre el bucle. Según la documentación de LangChain, `create_agent` se detiene por defecto en 9,999 pasos; pasa un `recursion_limit` menor en la configuración de invoke o usa `ModelCallLimitMiddleware`."
          }
        ],
        "items": [
          "**Sin límite de bucle:** un agente atascado sigue llamando herramientas. Define `config={\"recursion_limit\": N}` con un valor adecuado a tu tarea.",
          "**Modelo sin soporte de herramientas:** la llamada a herramientas solo funciona con modelos que llevan la etiqueta «tools» en la biblioteca de Ollama.",
          "**Descripciones de herramientas vagas:** el modelo elige herramientas por sus descripciones, así que escríbelas con precisión.",
          "**Sin manejo de errores:** las llamadas a herramientas pueden fallar; gestiona las excepciones o devuelve al modelo un mensaje de error claro.",
          "**Contexto demasiado pequeño:** el contexto por defecto de Ollama depende de la VRAM (4k tokens por debajo de 24 GiB, 32k desde 24 GiB, 256k desde 48 GiB, según docs.ollama.com/context-length), y las salidas largas de herramientas lo llenan rápido. Define `num_ctx` en `ChatOllama` si hace falta. La documentación de Ollama recomienda al menos 64000 tokens de contexto para tareas como los agentes."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Preguntas frecuentes sobre agentes de IA locales",
        "callouts": [
          {
            "type": "practice",
            "text": "Prueba los agentes primero con un conteo máximo de iteraciones (por ejemplo, 5 pasos) para detectar errores antes de desplegar en producción donde podrían desperdiciar recursos."
          }
        ],
        "faqs": [
          {
            "q": "¿Qué tan rápidos son los agentes locales frente a los agentes en la nube?",
            "a": "Depende del modelo, del hardware y de la longitud del contexto, y cada llamada a una herramienta añade una llamada al modelo, así que los bucles multiplican la latencia. Cronometra una ejecución corta en tu equipo. La inferencia local elimina las tarifas de API por token, pero no los costes de hardware y electricidad."
          },
          {
            "q": "¿Pueden los agentes locales acceder a internet?",
            "a": "Sí, si les das una herramienta de búsqueda web. El modelo se ejecuta en tu equipo, pero la herramienta envía su consulta al servicio de búsqueda que elijas (por ejemplo DuckDuckGo o SerpAPI), así que esa solicitud sí sale de tu equipo."
          },
          {
            "q": "¿Cómo evito que un agente rompa cosas (por ejemplo, borrar archivos)?",
            "a": "Ejecuta las herramientas en un contenedor con permisos estrictos de sistema de archivos y red, registra cada llamada con sus entradas y salidas y añade una confirmación antes de cualquier acción destructiva, como borrar un archivo o enviar un correo."
          },
          {
            "q": "¿Puedo ejecutar varios agentes en paralelo?",
            "a": "Sí. Da a cada ejecución su propio estado (y un `thread_id` si usas un checkpointer). Las ejecuciones en paralelo comparten un servidor de Ollama, así que cuántas corren a la vez lo limitan tu VRAM y cuántas solicitudes atiende Ollama simultáneamente; consulta su documentación para tu versión."
          },
          {
            "q": "¿Qué hardware necesita un agente local?",
            "a": "El tamaño del modelo fija el hardware. La página de biblioteca de Ollama para qwen3 indica descargas de 5.2 GB (8b), 9.3 GB (14b) y 19 GB (30b); el uso de memoria es mayor que la descarga por el contexto. Empieza con el modelo más pequeño que llame bien a tus herramientas."
          },
          {
            "q": "¿Qué modelos de Ollama pueden llamar herramientas?",
            "a": "Los que llevan la etiqueta «tools» en la biblioteca de Ollama. La documentación de llamada a herramientas de Ollama usa qwen3 y la de la integración de LangChain con Ollama nombra gpt-oss:20b; consulta la lista actual en [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Sin soporte de herramientas, la llamada a herramientas no funcionará."
          },
          {
            "q": "¿Cuándo usar LangGraph en lugar de create_agent de LangChain?",
            "a": "Empieza con `create_agent` de `langchain.agents`; LangChain describe sus agentes como construidos sobre LangGraph. Usa LangGraph directamente cuando necesites nodos y aristas propios, ramificaciones, puntos de control o pausas con intervención humana."
          },
          {
            "q": "¿LangGraph es lo mismo que LangChain?",
            "a": "No. LangGraph es un framework de orquestación de bajo nivel independiente, y su documentación indica que no requiere LangChain. Los agentes de LangChain se construyen sobre LangGraph y ambos comparten integraciones de modelos y herramientas."
          },
          {
            "q": "¿Por qué el código antiguo usa langgraph.prebuilt.create_react_agent?",
            "a": "Antes de LangChain 1.0 era la vía recomendada. La guía de migración a LangChain v1 ahora recomienda `langchain.agents.create_agent`, cambia el nombre del argumento `prompt` a `system_prompt` y mueve la función antigua a `langchain-classic`."
          },
          {
            "q": "¿Por qué mi agente olvida pasos anteriores?",
            "a": "La ventana de contexto por defecto de Ollama depende de la VRAM: 4k tokens por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB (docs.ollama.com/context-length). Los bucles de agente la llenan con salidas de herramientas. Aumenta `num_ctx` en `ChatOllama` o acorta las salidas de las herramientas. La documentación de Ollama recomienda al menos 64000 tokens de contexto para tareas como los agentes."
          },
          {
            "q": "¿Cuántas herramientas debe tener un agente local?",
            "a": "Menos es más fácil. Empieza con pocas herramientas bien descritas, añade más solo cuando falte una capacidad y comprueba la selección de herramientas con tus propios prompts tras cada adición."
          }
        ]
      },
      "quickFacts": {
        "title": "Datos rápidos",
        "items": [
          "**Python:** 3.11 o superior (langchain 1.6.0)",
          "**API de agentes:** `create_agent` en `langchain.agents`; `create_react_agent` es la vía anterior a la 1.0",
          "**Límite de bucle:** el valor por defecto de `create_agent` es 9,999 pasos; define un `recursion_limit` menor",
          "**Contexto por defecto de Ollama:** 4k tokens por debajo de 24 GiB de VRAM, 32k desde 24 GiB, 256k desde 48 GiB",
          "**Requisito del modelo:** un modelo con la etiqueta «tools» en la biblioteca de Ollama"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Contexto regional y regulaciones de despliegue",
        "content": [
          "**Ejecutar el modelo en local puede ayudar con las obligaciones de protección de datos, pero no hace conforme un flujo de trabajo por sí solo.** El RGPD exige protección de datos desde el diseño y seguridad adecuada (artículos 25 y 32). Mantener la inferencia en tu propia infraestructura quita un encargado externo de la llamada al modelo; las herramientas, los registros y el almacenamiento siguen requiriendo revisión. Si hace falta un contrato de encargado del tratamiento depende de cada servicio del flujo.",
          "En Japón, la Ley de Protección de la Información Personal (APPI) regula la transferencia de datos personales a terceros en el extranjero. Procesar en una infraestructura que controlas puede reducir las transferencias transfronterizas; revisa todo tu flujo frente a la ley.",
          "En China, la Ley de Seguridad de Datos y la Ley de Protección de la Información Personal (PIPL) fijan reglas para el tratamiento de datos y las transferencias transfronterizas. Un modelo alojado localmente como [Qwen3](/es/local-llms/qwen-vs-llama-vs-mistral) mantiene la llamada al modelo en tu propia infraestructura; que un flujo cumpla estas leyes depende de los datos y de toda la configuración."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta sección es información general, no asesoramiento jurídico. Consulta tu propio flujo de trabajo con un abogado cualificado."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Framework RTF para prompts de agentes](/es/prompt-engineering/rtf-framework) — Estructura los prompts de sistema del agente con Rol, Tarea y Formato para una selección de herramientas más confiable.",
          "[Agentes locales vs. en la nube](/es/local-llms/local-vs-cloud-agents) — Comparación directa de latencia, costo y privacidad.",
          "[Los mejores frontends de LLM locales](/es/local-llms/best-local-llm-frontends) — Herramientas GUI para probar e interactuar con las salidas del agente.",
          "[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) — Configura el runtime de LLM que impulsa tu agente local.",
          "[API compatible con OpenAI con Ollama](/es/local-llms/local-llm-openai-compatible-api) — Expone tu LLM local a través del formato de API de OpenAI para la integración con LangChain.",
          "[Mejores modelos de código abierto para Ollama](/es/local-llms/top-open-source-models-ollama) — Elige el modelo correcto para los requisitos de razonamiento de tu agente."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — agentes, create_agent, límite de recursión y middleware.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — migración de create_react_agent a create_agent.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — qué es LangGraph (orquestación de bajo nivel, no requiere LangChain).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — instalación de ChatOllama y llamada a herramientas.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — campo tools, mensajes con rol tool y bucle del agente.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — tamaños y etiquetas disponibles de qwen3.",
          "[Ollama context length](https://docs.ollama.com/context-length) — longitud de contexto por defecto según la VRAM.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — el artículo detrás del bucle observar-razonar-actuar."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Agentes de IA Locales con LangGraph y Ollama: Construye Sistemas de Toma de Decisiones Autónomos",
      "description": "Crea un agente de IA local con LangChain create_agent, LangGraph y Ollama: código actual, modelos con llamada a herramientas, límites de bucle y versiones de paquetes. Python 3.11+.",
      "url": "https://www.promptquorum.com/es/local-llms/local-ai-agents-langgraph-ollama",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "proficiencyLevel": "Advanced",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Agentes de IA"
        },
        {
          "@type": "Thing",
          "name": "IA agéntica"
        },
        {
          "@type": "Thing",
          "name": "Bucles de razonamiento"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Ingenieros que despliegan LLMs locales en entornos de producción o empresariales"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué tan rápidos son los agentes locales frente a los agentes en la nube?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende del modelo, del hardware y de la longitud del contexto, y cada llamada a una herramienta añade una llamada al modelo, así que los bucles multiplican la latencia. Cronometra una ejecución corta en tu equipo. La inferencia local elimina las tarifas de API por token, pero no los costes de hardware y electricidad."
          }
        },
        {
          "@type": "Question",
          "name": "¿Pueden los agentes locales acceder a internet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, si les das una herramienta de búsqueda web. El modelo se ejecuta en tu equipo, pero la herramienta envía su consulta al servicio de búsqueda que elijas (por ejemplo DuckDuckGo o SerpAPI), así que esa solicitud sí sale de tu equipo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo evito que un agente rompa cosas (por ejemplo, borrar archivos)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ejecuta las herramientas en un contenedor con permisos estrictos de sistema de archivos y red, registra cada llamada con sus entradas y salidas y añade una confirmación antes de cualquier acción destructiva, como borrar un archivo o enviar un correo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo ejecutar varios agentes en paralelo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Da a cada ejecución su propio estado (y un `thread_id` si usas un checkpointer). Las ejecuciones en paralelo comparten un servidor de Ollama, así que cuántas corren a la vez lo limitan tu VRAM y cuántas solicitudes atiende Ollama simultáneamente; consulta su documentación para tu versión."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué hardware necesita un agente local?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El tamaño del modelo fija el hardware. La página de biblioteca de Ollama para qwen3 indica descargas de 5.2 GB (8b), 9.3 GB (14b) y 19 GB (30b); el uso de memoria es mayor que la descarga por el contexto. Empieza con el modelo más pequeño que llame bien a tus herramientas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué modelos de Ollama pueden llamar herramientas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los que llevan la etiqueta «tools» en la biblioteca de Ollama. La documentación de llamada a herramientas de Ollama usa qwen3 y la de la integración de LangChain con Ollama nombra gpt-oss:20b; consulta la lista actual en [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Sin soporte de herramientas, la llamada a herramientas no funcionará."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuándo usar LangGraph en lugar de create_agent de LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Empieza con `create_agent` de `langchain.agents`; LangChain describe sus agentes como construidos sobre LangGraph. Usa LangGraph directamente cuando necesites nodos y aristas propios, ramificaciones, puntos de control o pausas con intervención humana."
          }
        },
        {
          "@type": "Question",
          "name": "¿LangGraph es lo mismo que LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. LangGraph es un framework de orquestación de bajo nivel independiente, y su documentación indica que no requiere LangChain. Los agentes de LangChain se construyen sobre LangGraph y ambos comparten integraciones de modelos y herramientas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Por qué el código antiguo usa langgraph.prebuilt.create_react_agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Antes de LangChain 1.0 era la vía recomendada. La guía de migración a LangChain v1 ahora recomienda `langchain.agents.create_agent`, cambia el nombre del argumento `prompt` a `system_prompt` y mueve la función antigua a `langchain-classic`."
          }
        },
        {
          "@type": "Question",
          "name": "¿Por qué mi agente olvida pasos anteriores?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La ventana de contexto por defecto de Ollama depende de la VRAM: 4k tokens por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB (docs.ollama.com/context-length). Los bucles de agente la llenan con salidas de herramientas. Aumenta `num_ctx` en `ChatOllama` o acorta las salidas de las herramientas. La documentación de Ollama recomienda al menos 64000 tokens de contexto para tareas como los agentes."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuántas herramientas debe tener un agente local?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Menos es más fácil. Empieza con pocas herramientas bien descritas, añade más solo cuando falte una capacidad y comprueba la selección de herramientas con tus propios prompts tras cada adición."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Flujo de trabajo de agentes de IA locales",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Definir las herramientas para el agente",
          "description": "Herramientas = acciones que el agente puede tomar. Ejemplos: file_read, web_search, calculator, llamadas a la API."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Construir un bucle de razonamiento con LangGraph",
          "description": "El agente observa el estado, razona sobre la siguiente acción, ejecuta la herramienta, repite hasta alcanzar el objetivo."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Desplegar con sandboxing",
          "description": "Ejecuta los agentes en contenedores Docker. Restringe el acceso a archivos y red. Registra todas las llamadas a herramientas para seguridad y auditoría."
        }
      ]
    }
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "وكلاء الذكاء الاصطناعي المحليون باستخدام ⁨LangGraph⁩ و⁨Ollama⁩: بناء أنظمة اتخاذ قرار مستقلة",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-ar.webp",
    "seoTitle": "⁨LangGraph + Ollama⁩: بناء وكلاء ذكاء اصطناعي محليين",
    "intro": "يتبع وكلاء الذكاء الاصطناعي حلقة: يراقبون السياق، ويستدلّون على الإجراء التالي، ويستدعون أداة، ثم يكررون حتى تنتهي المهمة. تبني هذه الصفحة وكيلًا باستخدام `create_agent` من LangChain (الذي يعمل فوق LangGraph) ونموذج يدعم استدعاء الأدوات تقدّمه Ollama. وتعرض إصدارات الحزم الحالية، ومثال شيفرة مكتوبًا وفق الواجهة الموثقة، وكيفية تحديد الحلقة، وما يبقى على جهازك.",
    "metaDescription": "ابنِ وكيل ذكاء اصطناعي محليًا باستخدام LangChain create_agent وLangGraph وOllama: شيفرة حالية، ونماذج تدعم استدعاء الأدوات، وحدود الحلقة، وإصدارات الحزم. يتطلب Python 3.11+.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**وكيل الذكاء الاصطناعي هو نموذج لغوي يستدعي الأدوات داخل حلقة. مع `create_agent` من LangChain 1.x (المبني على LangGraph) ونموذج يدعم استدعاء الأدوات في Ollama، يعمل النموذج على عتادك الخاص.** تقدّم الصفحة الشيفرة الحالية وإصدارات الحزم وحدود الحلقة وحدود الخصوصية في الأدوات.",
    "audience": "المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات",
    "readTime": "13 دقيقة للقراءة",
    "educationalLevel": "Advanced",
    "primaryTerm": "agentic AI",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "ما وكيل الذكاء الاصطناعي؟",
        "anchor": "#what-is-agent"
      },
      {
        "label": "الوكلاء مقابل السلاسل",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "بنية LangGraph",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "كيف تبني وكيلًا محليًا بسيطًا؟",
        "anchor": "#build-agent"
      },
      {
        "label": "ما إصدارات الحزم الحالية؟",
        "anchor": "#package-versions"
      },
      {
        "label": "الأدوات والدوال",
        "anchor": "#tools-functions"
      },
      {
        "label": "الاستدلال والتخطيط",
        "anchor": "#reasoning"
      },
      {
        "label": "أنماط الوكلاء المحليين",
        "anchor": "#patterns"
      },
      {
        "label": "الأخطاء الشائعة",
        "anchor": "#common-mistakes"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "#common-questions"
      },
      {
        "label": "السياق الإقليمي",
        "anchor": "#regional-context"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "#related-reading"
      },
      {
        "label": "المصادر",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يجمع وكيل الذكاء الاصطناعي بين نموذج لغوي وأدوات وحلقة؛ ومع create_agent من LangChain وOllama يعمل النموذج على عتادك الخاص بينما تقرر الحلقة أي أداة تُستدعى تاليًا."
          },
          {
            "type": "plain-terms",
            "text": "يختلف الوكيل عن روبوت الدردشة لأنه يستطيع اتخاذ إجراءات ومراجعة النتيجة وتقرير ما يفعله بعد ذلك. يمنح LangGraph هذه الحلقة بنية من عقد وحواف وحالة، وتشغّل Ollama النموذج على حاسوبك، فلا يحتاج استدعاء النموذج إلى واجهة برمجة سحابية. أما أي أداة تضيفها فقد تستدعي خدمات خارجية."
          }
        ],
        "items": [
          "الوكيل هو نموذج لغوي ومجموعة أدوات وحلقة: يقرر النموذج أي أداة يستدعي، وينفذها برنامجك، وتعود النتيجة إلى النموذج.",
          "الواجهة الحالية: `create_agent` من `langchain.agents` (LangChain 1.x) مع `ChatOllama` من `langchain-ollama`. أما `langgraph.prebuilt.create_react_agent` فهو الطريقة الأقدم قبل الإصدار 1.0.",
          "استخدم نموذجًا في Ollama يحمل الوسم «tools»؛ وتستخدم وثائق استدعاء الأدوات في Ollama النموذج qwen3.",
          "يعمل النموذج على جهازك، لكن أدوات مثل البحث على الويب ما زالت ترسل طلبات إلى خدماتها الخاصة.",
          "حدّد الحلقة باستخدام `recursion_limit` في إعداد الاستدعاء؛ ويتوقف `create_agent` عند 9,999 خطوة افتراضيًا."
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "كيف يعمل وكيل الذكاء الاصطناعي؟",
        "content": [
          "**يتبع الوكيل هذه الحلقة: (1) مراقبة الحالة/السياق، (2) يستدل LLM على أفضل إجراء، (3) تنفيذ الإجراء (استدعاء أداة)، (4) مراقبة النتيجة، (5) التكرار حتى الانتهاء.**",
          "مثال: وكيل بحث مكلَّف بمهمة \"قارن [Llama 3.2 مقابل Qwen 3](/ar/local-llms/qwen-vs-llama-vs-mistral) في مهام البرمجة\".",
          "- المراقبة: استُلمت المهمة.",
          "- الاستدلال: أحتاج إلى إيجاد قياسات الأداء، البحث عن درجات HumanEval.",
          "- الإجراء: استخدام أداة web_search للبحث عن \"Llama 3.2 HumanEval benchmark\".",
          "- المراقبة: استُرجِع نص بالدرجات.",
          "- الإجراء: البحث عن \"Qwen 3 HumanEval\".",
          "- الاستدلال: عُثر على مجموعتي النتائج؛ قارن الدرجات ثم أجب.",
          "- الإجراء النهائي: تركيب الإجابة وإرجاعها."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-agent-loop-es.svg",
        "imageCaption": "حلقة الوكيل: مراقبة السياق، ثم استدلال النموذج، ثم استدعاء أداة، ثم مراقبة النتيجة والتكرار حتى تنتهي المهمة.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "وكيل الذكاء الاصطناعي برنامج يستخدم LLM لتقرير الأداة التي يستدعيها بعد ذلك، ويراقب النتيجة، ويقرر من جديد، مكررًا حتى إتمام المهمة."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "الفرق الرئيسي عن السلسلة هو أن الوكلاء يستخدمون مخرجات LLM *لتقرير* ما يحدث بعد ذلك، بدلًا من اتباع مسار محدد مسبقًا."
          }
        ]
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "ما الفرق بين الوكلاء والسلاسل؟",
        "content": "**يتخذ الوكلاء قرارات ديناميكية وقت التشغيل؛ بينما تتبع السلاسل تسلسلًا محددًا مسبقًا. استخدم الوكلاء عندما تتطلب المهمة استدلالًا أو استرداد أخطاء — واستخدم السلاسل لسير العمل الثابت والمتوقع.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agents-vs-chains-es.svg",
        "imageCaption": "مقارنة بين الوكلاء والسلاسل: يستخدم الوكلاء استدلالًا ديناميكيًا لـ LLM مع حلقات وتصحيح ذاتي، مثالي لمهام الاستدلال المعقدة؛ بينما تتبع السلاسل تسلسلات محددة مسبقًا بلا حلقات، أسرع لكن غير مرنة. اختر الوكلاء للمهام التي تتطلب تكيفًا، والسلاسل لسير العمل الثابت.",
        "callouts": [
          {
            "type": "note",
            "text": "الوكلاء أبطأ وأقل قابلية للتنبؤ من السلاسل لأن LLM يجب أن يتخذ قرارًا في كل خطوة. إذا كانت السرعة حاسمة وسير عملك معروفًا مسبقًا، فاستخدم سلسلة."
          }
        ],
        "rows": [
          {
            "Aspecto": "اتخاذ القرار",
            "Cadenas": "تسلسل محدد مسبقًا",
            "Agentes": "ديناميكي، يقرره LLM"
          },
          {
            "Aspecto": "الحلقات",
            "Cadenas": "بلا حلقات",
            "Agentes": "حلقة استدلال (تكرار حتى الانتهاء)"
          },
          {
            "Aspecto": "استرداد الأخطاء",
            "Cadenas": "معالجة أخطاء يدوية",
            "Agentes": "يمكن لـ LLM التعافي من الإخفاقات"
          },
          {
            "Aspecto": "حالة الاستخدام",
            "Cadenas": "سير عمل ثابت (تلخيص ← بريد إلكتروني)",
            "Agentes": "استدلال معقد (بحث، أتمتة)"
          },
          {
            "Aspecto": "التعقيد",
            "Cadenas": "بسيط، متوقع",
            "Agentes": "معقد، سلوك غير متوقع"
          }
        ],
        "columns": [
          "Aspecto",
          "Cadenas",
          "Agentes"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "كيف تعمل بنية LangGraph؟",
        "content": [
          "**يعرّف LangGraph الوكلاء بأنهم رسوم بيانية من عقد (دوال) وحواف (انتقالات) فوق حالة مشتركة، ويمكن أن يحتوي الرسم على دورات، وهذا ما يجعل حلقة الوكيل ممكنة.** تصف وثائقه LangGraph بأنه إطار تنسيق منخفض المستوى للوكلاء ذوي الحالة.",
          "- **الحالة:** المعلومات التي يحتفظ بها الوكيل (السياق، الملاحظات، القرارات).",
          "- **العُقد:** دوال تعالج الحالة (استدلال LLM، تنفيذ الأدوات).",
          "- **الحواف:** انتقالات بين العُقد (شرطية بناءً على مخرجات LLM).",
          "- **الأدوات:** دوال يمكن لـ LLM استدعاؤها (بحث على الويب، تنفيذ كود، استعلامات قواعد بيانات)."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-langgraph-structure-es.svg",
        "imageCaption": "بنية وكيل LangGraph مع تدفق الحالة: تمثل العُقد استدلال LLM وتنفيذ الأدوات، وتمثل الحواف انتقالات شرطية، وتحتفظ حالة الوكيل بالسياق والملاحظات والذاكرة والحالة عبر سير العمل الوكيلي.",
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph أشبه بمخطط انسيابي يقرر فيه LLM السهم الذي يتبعه عند كل صندوق قرار — ويمكنه التراجع عندما يحدث خطأ."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "كيف تبني وكيلًا محليًا بسيطًا؟",
        "content": [
          "ثبّت في بيئة Python 3.11+ بالأمر `pip install -U langchain langchain-ollama langgraph`. نزّل نموذجًا يحمل الوسم tools وأبقِ Ollama قيد التشغيل: `ollama pull qwen3` (الوسم الافتراضي هو 8b، وحجم تنزيله 5.2 GB وفق صفحته في المكتبة).",
          "تستخدم الشيفرة `create_agent` من `langchain.agents` و`ChatOllama` من `langchain-ollama` والمزخرِف `@tool`. يتصل `ChatOllama` بخادم Ollama المحلي على عنوانه الافتراضي ما لم تضبط `base_url`.",
          "ثبّتت PromptQuorum الإصدارات الواردة في الجدول أدناه، وتأكدت من أن هذه الشيفرة تُستورد وتُبنى، وشغّلت حلقة الأدوات فيها بنموذج بديل؛ ولم تشغّلها مع نموذج Ollama فعلي. الشيفرة المكتوبة لـ `langgraph.prebuilt.create_react_agent` تستخدم المعامل `prompt` الذي يُسمّى `system_prompt` في `create_agent`.",
          "يبقى استدعاء النموذج على خادم Ollama لديك. أما أداة مثل البحث على الويب فترسل طلبها إلى خدمة خارجية."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "ما إصدارات الحزم الحالية؟",
        "content": "أحدث الإصدارات وفق PyPI وصفحة إصدارات Ollama على GitHub عند تحديث هذه الصفحة. يتطلب langchain 1.6.0 إصدار Python 3.11 أو أحدث.",
        "rows": [
          {
            "الحزمة": "langchain",
            "الدور": "الوكلاء (create_agent)",
            "الإصدار": "1.6.0",
            "تاريخ الإصدار": "2026-12-10"
          },
          {
            "الحزمة": "langgraph",
            "الدور": "بيئة تشغيل الرسوم",
            "الإصدار": "1.3.2",
            "تاريخ الإصدار": "2026-12-10"
          },
          {
            "الحزمة": "langchain-ollama",
            "الدور": "تكامل ChatOllama",
            "الإصدار": "1.2.0",
            "تاريخ الإصدار": "2026-11-23"
          },
          {
            "الحزمة": "langgraph-prebuilt",
            "الدور": "حزمة create_react_agent الأقدم",
            "الإصدار": "1.1.3",
            "تاريخ الإصدار": "2026-11-19"
          },
          {
            "الحزمة": "Ollama",
            "الدور": "خادم النماذج المحلي",
            "الإصدار": "0.40.22",
            "تاريخ الإصدار": "2026-12-05"
          }
        ],
        "columns": [
          "الحزمة",
          "الدور",
          "الإصدار",
          "تاريخ الإصدار"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "ما الأدوات التي يمكن للوكلاء استخدامها؟",
        "content": "**تتحدد قدرات الوكيل بأدواته: الدوال التي يستطيع استدعاءها. ابدأ بأدوات قليلة موصوفة جيدًا ولا تضف المزيد إلا عند ظهور نقص في القدرة.**",
        "callouts": [
          {
            "type": "warning",
            "text": "كثرة الأدوات ذات الأوصاف المتداخلة قد تدفع النموذج إلى اختيار الأداة الخطأ. اختبر اختيار الأدوات على موجهاتك كلما أضفت أداة."
          },
          {
            "type": "practice",
            "text": "اكتب وصف كل أداة قصيرًا ومحددًا واذكر متى تُستخدم. يختار النموذج الأدوات من أوصافها وتواقيع دوالها."
          }
        ],
        "items": [
          "**البحث على الويب:** البحث عن المعلومات على الإنترنت (DuckDuckGo، Google، Bing).",
          "**تنفيذ الكود:** تشغيل كود Python وإرجاع النتائج.",
          "**عمليات الملفات:** قراءة/كتابة الملفات، وسرد الأدلة.",
          "**استعلامات قواعد البيانات:** الاستعلام عن قواعد بيانات محلية أو بعيدة.",
          "**استرجاع المستندات:** البحث في قاعدة بيانات متجهات RAG.",
          "**الآلة الحاسبة:** إجراء العمليات الحسابية والرياضيات الرمزية.",
          "**البريد الإلكتروني:** إرسال الرسائل (بحذر، مع التحقق من الأذونات).",
          "**استدعاءات API:** التفاعل مع الخدمات الخارجية."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "كيف يستدل الوكلاء ويخططون؟",
        "content": [
          "**يعتمد استدلال الوكيل على حجم نموذج LLM وجودة المطالبة.**",
          "**تعتمد جودة الاستدلال على النموذج والموجّه.** تختلف النماذج في مدى موثوقية استدعائها للأدوات، وقد ترتكب النماذج الأصغر أخطاء أكثر، لذا اختبر على موجهاتك الخاصة أصغر نموذج يستدعي أدواتك بشكل صحيح قبل الانتقال إلى الأكبر. ويجب أن يدعم النموذج استدعاء الأدوات، ويظهر ذلك بالوسم «tools» في مكتبة Ollama.",
          "تقنية المطالبة: تساعد Chain-of-Thought (CoT) الوكلاء على التفكير في الخطوات قبل اتخاذ القرار. تأكد من أن [Ollama مثبَّت وقيد التشغيل](/ar/local-llms/how-to-install-ollama) قبل اختبار أداء الاستدلال."
        ],
        "codeBlock": "# Ejemplo: prompt de razonamiento CoT para agente\nsystem_prompt = \"\"\"\nYou are a research agent. Break complex tasks into steps:\n1. Identify what information you need\n2. Call appropriate tools to gather information\n3. Analyze results and determine next steps\n4. Return the final answer with sources\nAlways reason step-by-step before calling tools.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ مطالبة خاطئة",
            "text": "أنت مساعد ذكاء اصطناعي مفيد. سيطلب منك مستخدم إجراء بحث. ابذل قصارى جهدك."
          },
          {
            "label": "✅ مطالبة صحيحة",
            "text": "أنت وكيل بحث. لكل مهمة: (1) قسِّمها إلى 2–3 أسئلة فرعية، (2) ابحث عن كل منها باستخدام أداة web_search، (3) ركِّب النتائج، (4) استشهد بالمصادر. اشرح دائمًا استدلالك قبل استدعاء أداة. حد صارم: 10 خطوات استدلال كحد أقصى."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "قد تساعد التعليمات خطوة بخطوة في موجّه النظام على اختيار الأدوات. اختبرها على مهامك."
          },
          {
            "type": "warning",
            "text": "الموجّه الغامض مثل «كن مفيدًا» لا يعطي النموذج حدًا للخطوات ولا صيغة للإخراج. حدّد الحدود وصيغة الإخراج ومتى تُستدعى كل أداة."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "ما أنماط الوكلاء المحليين الأفضل أداءً؟",
        "content": "**تغطي خمسة أنماط معظم حالات استخدام الوكلاء المحليين. اختر بناءً على ما إذا كانت الحاجة الرئيسية هي الاستدلال أو تنفيذ الكود أو التخطيط أو المحادثة أو الأتمتة.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agent-patterns-es.svg",
        "imageCaption": "خمسة أنماط للوكلاء المحليين: وكلاء البحث للبحث عن الحقائق، ووكلاء الكود لتحليل البيانات، ووكلاء التخطيط لسير العمل المعقد، والوكلاء المحادثون لروبوتات الدردشة والأسئلة والأجوبة، وأتمتة سير العمل لمعالجة البريد الإلكتروني وتنفيذ المهام. اختر بناءً على الحاجة الرئيسية.",
        "items": [
          "**وكيل البحث:** يبحث في المستندات والويب، ويركِّب النتائج.",
          "**وكيل الكود:** يكتب وينفذ الكود لحل المشكلات.",
          "**وكيل التخطيط:** يقسِّم المهام المعقدة إلى مهام فرعية، ويفوِّض إلى وكلاء آخرين.",
          "**الوكيل المحادث:** يحتفظ بالذاكرة، ويجيب على الأسئلة، ويتعلم من الملاحظات.",
          "**أتمتة سير العمل:** يقرأ رسائل البريد الإلكتروني، وينفذ المهام، ويرسل التأكيدات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ما الأخطاء الأكثر شيوعًا في تنفيذ الوكلاء؟",
        "content": "**أبرز حالات الفشل: حلقة بلا حد، وأوصاف أدوات غامضة، ونموذج لا يدعم الأدوات، وغياب معالجة الأخطاء، وسياق صغير جدًا.**",
        "callouts": [
          {
            "type": "warning",
            "text": "حدّد الحلقة دائمًا. وفق وثائق LangChain يتوقف `create_agent` عند 9,999 خطوة افتراضيًا؛ مرّر قيمة أقل لـ `recursion_limit` في إعداد الاستدعاء أو استخدم `ModelCallLimitMiddleware`."
          }
        ],
        "items": [
          "**لا حد للحلقة:** الوكيل العالق يواصل استدعاء الأدوات. اضبط `config={\"recursion_limit\": N}` على قيمة تناسب مهمتك.",
          "**نموذج لا يدعم الأدوات:** لا يعمل استدعاء الأدوات إلا مع النماذج التي تحمل الوسم «tools» في مكتبة Ollama.",
          "**أوصاف أدوات غامضة:** يختار النموذج الأدوات من أوصافها، لذا اكتبها بدقة.",
          "**لا معالجة للأخطاء:** قد تفشل استدعاءات الأدوات؛ عالج الاستثناءات أو أعد للنموذج رسالة خطأ واضحة.",
          "**سياق صغير جدًا:** يعتمد سياق Ollama الافتراضي على VRAM (4k رمز دون 24 GiB، و32k ابتداءً من 24 GiB، و256k ابتداءً من 48 GiB، وفق docs.ollama.com/context-length)، وتملؤه مخرجات الأدوات الطويلة بسرعة. اضبط `num_ctx` في `ChatOllama` عند الحاجة. توصي وثائق Ollama بسياق لا يقل عن 64000 رمز لمهام مثل الوكلاء."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "الأسئلة الشائعة حول وكلاء الذكاء الاصطناعي المحليين",
        "callouts": [
          {
            "type": "practice",
            "text": "اختبر الوكلاء أولًا بعدد أقصى من التكرارات (مثلًا، 5 خطوات) لاكتشاف الأخطاء قبل النشر في الإنتاج حيث قد تهدر الموارد."
          }
        ],
        "faqs": [
          {
            "q": "ما سرعة الوكلاء المحليين مقارنة بالوكلاء السحابيين؟",
            "a": "يعتمد ذلك على النموذج والعتاد وطول السياق، وكل استدعاء أداة يضيف استدعاء نموذج، لذا تضاعف الحلقات زمن الاستجابة. قِس تشغيلًا قصيرًا على جهازك. يلغي الاستدلال المحلي رسوم واجهة البرمجة لكل رمز، لكنه لا يلغي تكاليف العتاد والكهرباء."
          },
          {
            "q": "هل يمكن للوكلاء المحليين الوصول إلى الإنترنت؟",
            "a": "نعم، إذا زوّدتهم بأداة بحث على الويب. يعمل النموذج على جهازك، لكن الأداة ترسل استعلامها إلى خدمة البحث التي تختارها (مثل DuckDuckGo أو SerpAPI)، فيغادر هذا الطلب جهازك."
          },
          {
            "q": "كيف أمنع الوكيل من إتلاف الأشياء (مثل حذف الملفات)؟",
            "a": "شغّل الأدوات داخل حاوية بصلاحيات صارمة لنظام الملفات والشبكة، وسجّل كل استدعاء أداة مع مدخلاته ومخرجاته، وأضف خطوة تأكيد قبل أي إجراء مدمّر مثل حذف ملف أو إرسال بريد إلكتروني."
          },
          {
            "q": "هل يمكنني تشغيل عدة وكلاء بالتوازي؟",
            "a": "نعم. امنح كل تشغيل حالته الخاصة (و`thread_id` إذا استخدمت checkpointer). تتشارك التشغيلات المتوازية خادم Ollama واحدًا، لذا يحدّ عددَها المتزامن حجمُ VRAM وعدد الطلبات التي تعالجها Ollama في وقت واحد؛ راجع وثائقها لإصدارك."
          },
          {
            "q": "ما العتاد الذي يحتاجه الوكيل المحلي؟",
            "a": "يحدد حجم النموذج العتاد. تذكر صفحة qwen3 في مكتبة Ollama أحجام تنزيل 5.2 GB (8b) و9.3 GB (14b) و19 GB (30b)؛ ويزيد استخدام الذاكرة عن حجم التنزيل بسبب السياق. ابدأ بأصغر نموذج يستدعي أدواتك بشكل صحيح."
          },
          {
            "q": "أي نماذج Ollama تستطيع استدعاء الأدوات؟",
            "a": "النماذج التي تحمل الوسم «tools» في مكتبة Ollama. تستخدم وثائق استدعاء الأدوات في Ollama النموذج qwen3، وتذكر وثائق تكامل LangChain مع Ollama النموذج gpt-oss:20b؛ راجع القائمة الحالية في [ollama.com/search?c=tools](https://ollama.com/search?c=tools). ومن دون دعم الأدوات لن يعمل استدعاء الأدوات."
          },
          {
            "q": "متى أستخدم LangGraph بدل create_agent من LangChain؟",
            "a": "ابدأ بـ `create_agent` من `langchain.agents`؛ إذ تصف LangChain وكلاءها بأنهم مبنيون على LangGraph. استخدم LangGraph مباشرة عندما تحتاج إلى عقد وحواف مخصصة أو تفرّعات أو نقاط تحقق أو توقفات بتدخل بشري."
          },
          {
            "q": "هل LangGraph هو نفسه LangChain؟",
            "a": "لا. LangGraph إطار تنسيق منخفض المستوى مستقل، وتذكر وثائقه أنه لا يتطلب LangChain. أما وكلاء LangChain فمبنيون على LangGraph، ويتشارك الاثنان تكاملات النماذج والأدوات."
          },
          {
            "q": "لماذا تستخدم الشيفرة القديمة langgraph.prebuilt.create_react_agent؟",
            "a": "قبل LangChain 1.0 كانت الطريقة الموصى بها. ويوصي دليل الانتقال إلى LangChain v1 الآن بـ `langchain.agents.create_agent`، ويعيد تسمية المعامل `prompt` إلى `system_prompt`، وينقل الدالة القديمة إلى `langchain-classic`."
          },
          {
            "q": "لماذا ينسى وكيلي الخطوات السابقة؟",
            "a": "تعتمد نافذة السياق الافتراضية في Ollama على VRAM: 4k رمز دون 24 GiB، و32k ابتداءً من 24 GiB، و256k ابتداءً من 48 GiB (docs.ollama.com/context-length). وتملؤها حلقات الوكيل بمخرجات الأدوات. ارفع `num_ctx` في `ChatOllama` أو اختصر مخرجات الأدوات. توصي وثائق Ollama بسياق لا يقل عن 64000 رمز لمهام مثل الوكلاء."
          },
          {
            "q": "كم أداة ينبغي أن يملك الوكيل المحلي؟",
            "a": "الأقل أسهل. ابدأ بأدوات قليلة موصوفة جيدًا، وأضف المزيد فقط عند ظهور نقص في القدرة، وتحقق من اختيار الأدوات على موجهاتك بعد كل إضافة."
          }
        ]
      },
      "quickFacts": {
        "title": "حقائق سريعة",
        "items": [
          "**Python:** الإصدار 3.11 أو أحدث (langchain 1.6.0)",
          "**واجهة الوكلاء:** `create_agent` في `langchain.agents`؛ و`create_react_agent` هو الطريقة قبل 1.0",
          "**حد الحلقة:** الافتراضي في `create_agent` هو 9,999 خطوة؛ اضبط `recursion_limit` أقل",
          "**سياق Ollama الافتراضي:** 4k رمز دون 24 GiB من VRAM، و32k ابتداءً من 24 GiB، و256k ابتداءً من 48 GiB",
          "**متطلب النموذج:** نموذج يحمل الوسم «tools» في مكتبة Ollama"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "السياق الإقليمي ولوائح النشر",
        "content": [
          "**قد يساعد تشغيل النموذج محليًا في الوفاء بالتزامات حماية البيانات، لكنه لا يجعل سير العمل متوافقًا بحد ذاته.** تشترط اللائحة العامة لحماية البيانات (GDPR) حماية البيانات بالتصميم وأمنًا مناسبًا (المادتان 25 و32). وإبقاء الاستدلال على بنيتك التحتية يزيل جهة معالجة خارجية من استدعاء النموذج، بينما تظل الأدوات والسجلات والتخزين بحاجة إلى مراجعة. وتعتمد الحاجة إلى اتفاقية معالجة بيانات على كل خدمة في سير العمل.",
          "في اليابان ينظّم قانون حماية المعلومات الشخصية (APPI) نقل البيانات الشخصية إلى أطراف ثالثة في الخارج. وقد تقلل المعالجة على بنية تحتية تتحكم بها عمليات النقل عبر الحدود؛ راجع سير عملك كاملًا في ضوء القانون.",
          "في الصين يضع قانون أمن البيانات وقانون حماية المعلومات الشخصية (PIPL) قواعد لمعالجة البيانات ونقلها عبر الحدود. ويُبقي نموذج مستضاف محليًا مثل [Qwen3](/ar/local-llms/qwen-vs-llama-vs-mistral) استدعاء النموذج على بنيتك التحتية؛ أما استيفاء سير العمل لهذه القوانين فيعتمد على البيانات والإعداد كله."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا القسم معلومات عامة وليس استشارة قانونية. اعرض سير عملك على محامٍ مؤهل."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[إطار RTF لمطالبات الوكلاء](/ar/prompt-engineering/rtf-framework) — هيكل مطالبات نظام الوكيل بالدور والمهمة والصيغة لاختيار أدوات أكثر موثوقية.",
          "[الوكلاء المحليون مقابل السحابيين](/ar/local-llms/local-vs-cloud-agents) — مقارنة مباشرة لزمن الاستجابة والتكلفة والخصوصية.",
          "[أفضل واجهات LLM المحلية](/ar/local-llms/best-local-llm-frontends) — أدوات واجهة رسومية لاختبار مخرجات الوكيل والتفاعل معها.",
          "[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — إعداد بيئة تشغيل LLM التي تُشغِّل وكيلك المحلي.",
          "[واجهة API متوافقة مع OpenAI باستخدام Ollama](/ar/local-llms/local-llm-openai-compatible-api) — اعرض LLM المحلي الخاص بك عبر صيغة واجهة OpenAI للتكامل مع LangChain.",
          "[أفضل النماذج مفتوحة المصدر لـ Ollama](/ar/local-llms/top-open-source-models-ollama) — اختر النموذج الصحيح لمتطلبات استدلال وكيلك."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — الوكلاء وcreate_agent وحد التكرار والبرمجيات الوسيطة.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — الانتقال من create_react_agent إلى create_agent.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — ما هو LangGraph (تنسيق منخفض المستوى ولا يتطلب LangChain).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — تثبيت ChatOllama واستدعاء الأدوات.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — الحقل tools ورسائل الدور tool وحلقة الوكيل.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — الأحجام والوسوم المتاحة لـ qwen3.",
          "[Ollama context length](https://docs.ollama.com/context-length) — طول السياق الافتراضي بحسب VRAM.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — الورقة التي تقف وراء حلقة المراقبة والاستدلال والتنفيذ."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "وكلاء الذكاء الاصطناعي المحليون باستخدام ⁨LangGraph⁩ و⁨Ollama⁩: بناء أنظمة اتخاذ قرار مستقلة",
      "description": "ابنِ وكيل ذكاء اصطناعي محليًا باستخدام LangChain create_agent وLangGraph وOllama: شيفرة حالية، ونماذج تدعم استدعاء الأدوات، وحدود الحلقة، وإصدارات الحزم. يتطلب Python 3.11+.",
      "url": "https://www.promptquorum.com/ar/local-llms/local-ai-agents-langgraph-ollama",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "inLanguage": "ar",
      "proficiencyLevel": "Advanced",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "وكلاء الذكاء الاصطناعي"
        },
        {
          "@type": "Thing",
          "name": "الذكاء الاصطناعي الوكيلي"
        },
        {
          "@type": "Thing",
          "name": "حلقات الاستدلال"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ما سرعة الوكلاء المحليين مقارنة بالوكلاء السحابيين؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد ذلك على النموذج والعتاد وطول السياق، وكل استدعاء أداة يضيف استدعاء نموذج، لذا تضاعف الحلقات زمن الاستجابة. قِس تشغيلًا قصيرًا على جهازك. يلغي الاستدلال المحلي رسوم واجهة البرمجة لكل رمز، لكنه لا يلغي تكاليف العتاد والكهرباء."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن للوكلاء المحليين الوصول إلى الإنترنت؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، إذا زوّدتهم بأداة بحث على الويب. يعمل النموذج على جهازك، لكن الأداة ترسل استعلامها إلى خدمة البحث التي تختارها (مثل DuckDuckGo أو SerpAPI)، فيغادر هذا الطلب جهازك."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أمنع الوكيل من إتلاف الأشياء (مثل حذف الملفات)؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "شغّل الأدوات داخل حاوية بصلاحيات صارمة لنظام الملفات والشبكة، وسجّل كل استدعاء أداة مع مدخلاته ومخرجاته، وأضف خطوة تأكيد قبل أي إجراء مدمّر مثل حذف ملف أو إرسال بريد إلكتروني."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني تشغيل عدة وكلاء بالتوازي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. امنح كل تشغيل حالته الخاصة (و`thread_id` إذا استخدمت checkpointer). تتشارك التشغيلات المتوازية خادم Ollama واحدًا، لذا يحدّ عددَها المتزامن حجمُ VRAM وعدد الطلبات التي تعالجها Ollama في وقت واحد؛ راجع وثائقها لإصدارك."
          }
        },
        {
          "@type": "Question",
          "name": "ما العتاد الذي يحتاجه الوكيل المحلي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يحدد حجم النموذج العتاد. تذكر صفحة qwen3 في مكتبة Ollama أحجام تنزيل 5.2 GB (8b) و9.3 GB (14b) و19 GB (30b)؛ ويزيد استخدام الذاكرة عن حجم التنزيل بسبب السياق. ابدأ بأصغر نموذج يستدعي أدواتك بشكل صحيح."
          }
        },
        {
          "@type": "Question",
          "name": "أي نماذج Ollama تستطيع استدعاء الأدوات؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "النماذج التي تحمل الوسم «tools» في مكتبة Ollama. تستخدم وثائق استدعاء الأدوات في Ollama النموذج qwen3، وتذكر وثائق تكامل LangChain مع Ollama النموذج gpt-oss:20b؛ راجع القائمة الحالية في [ollama.com/search?c=tools](https://ollama.com/search?c=tools). ومن دون دعم الأدوات لن يعمل استدعاء الأدوات."
          }
        },
        {
          "@type": "Question",
          "name": "متى أستخدم LangGraph بدل create_agent من LangChain؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ابدأ بـ `create_agent` من `langchain.agents`؛ إذ تصف LangChain وكلاءها بأنهم مبنيون على LangGraph. استخدم LangGraph مباشرة عندما تحتاج إلى عقد وحواف مخصصة أو تفرّعات أو نقاط تحقق أو توقفات بتدخل بشري."
          }
        },
        {
          "@type": "Question",
          "name": "هل LangGraph هو نفسه LangChain؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. LangGraph إطار تنسيق منخفض المستوى مستقل، وتذكر وثائقه أنه لا يتطلب LangChain. أما وكلاء LangChain فمبنيون على LangGraph، ويتشارك الاثنان تكاملات النماذج والأدوات."
          }
        },
        {
          "@type": "Question",
          "name": "لماذا تستخدم الشيفرة القديمة langgraph.prebuilt.create_react_agent؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "قبل LangChain 1.0 كانت الطريقة الموصى بها. ويوصي دليل الانتقال إلى LangChain v1 الآن بـ `langchain.agents.create_agent`، ويعيد تسمية المعامل `prompt` إلى `system_prompt`، وينقل الدالة القديمة إلى `langchain-classic`."
          }
        },
        {
          "@type": "Question",
          "name": "لماذا ينسى وكيلي الخطوات السابقة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تعتمد نافذة السياق الافتراضية في Ollama على VRAM: 4k رمز دون 24 GiB، و32k ابتداءً من 24 GiB، و256k ابتداءً من 48 GiB (docs.ollama.com/context-length). وتملؤها حلقات الوكيل بمخرجات الأدوات. ارفع `num_ctx` في `ChatOllama` أو اختصر مخرجات الأدوات. توصي وثائق Ollama بسياق لا يقل عن 64000 رمز لمهام مثل الوكلاء."
          }
        },
        {
          "@type": "Question",
          "name": "كم أداة ينبغي أن يملك الوكيل المحلي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "الأقل أسهل. ابدأ بأدوات قليلة موصوفة جيدًا، وأضف المزيد فقط عند ظهور نقص في القدرة، وتحقق من اختيار الأدوات على موجهاتك بعد كل إضافة."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "سير عمل وكلاء الذكاء الاصطناعي المحليين",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "تحديد الأدوات للوكيل",
          "description": "الأدوات = الإجراءات التي يمكن للوكيل اتخاذها. أمثلة: file_read، web_search، calculator، استدعاءات API."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "بناء حلقة استدلال باستخدام LangGraph",
          "description": "يراقب الوكيل الحالة، ويستدل على الإجراء التالي، وينفذ الأداة، ويكرر حتى بلوغ الهدف."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "النشر مع العزل الآمن",
          "description": "شغِّل الوكلاء في حاويات Docker. قيِّد الوصول إلى الملفات والشبكة. سجِّل جميع استدعاءات الأدوات للأمان والتدقيق."
        }
      ]
    }
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "title": "Agentes de IA Locais com LangGraph e Ollama: Construa Sistemas de Decisão Autônomos",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-pt.webp",
    "seoTitle": "Crie Agentes de IA Locais com LangGraph + Ollama (2026)",
    "intro": "Agentes de IA seguem um loop: observam o contexto, raciocinam sobre a próxima ação, chamam uma ferramenta e repetem até concluir a tarefa. Esta página constrói um com o `create_agent` do LangChain (que roda sobre o LangGraph) e um modelo com chamada de ferramentas servido pelo Ollama. Traz as versões atuais dos pacotes, um exemplo de código escrito conforme a API documentada, como limitar o loop e o que fica na sua máquina.",
    "metaDescription": "Crie um agente de IA local com LangChain create_agent, LangGraph e Ollama: código atual, modelos com chamada de ferramentas, limites de loop e versões dos pacotes. Python 3.11+.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Um agente de IA é um LLM que chama ferramentas em um loop. Com o `create_agent` do LangChain 1.x (construído sobre o LangGraph) e um modelo com chamada de ferramentas no Ollama, o modelo roda no seu próprio hardware.** A página traz código atual, versões de pacotes, limites de loop e os limites de privacidade das ferramentas.",
    "audience": "Engenheiros que fazem deploy de LLMs locais em ambientes de produção ou empresariais",
    "readTime": "12 min de leitura",
    "educationalLevel": "Advanced",
    "primaryTerm": "Agente de IA local",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#tldr"
      },
      {
        "label": "O que são agentes de IA?",
        "anchor": "#what-are-agents"
      },
      {
        "label": "Agentes vs. Cadeias",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "Arquitetura LangGraph",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "Como construir um agente local mínimo?",
        "anchor": "#build-agent"
      },
      {
        "label": "Quais versões de pacotes são atuais?",
        "anchor": "#package-versions"
      },
      {
        "label": "Ferramentas para agentes",
        "anchor": "#agent-tools"
      },
      {
        "label": "Raciocínio e planejamento",
        "anchor": "#reasoning"
      },
      {
        "label": "Padrões de agentes locais",
        "anchor": "#patterns"
      },
      {
        "label": "Erros comuns",
        "anchor": "#mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Contexto regional",
        "anchor": "#regional-context"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Um agente de IA combina um LLM, ferramentas e um loop; com o create_agent do LangChain e o Ollama, o modelo roda no seu próprio hardware enquanto o loop decide qual ferramenta chamar em seguida."
          },
          {
            "type": "plain-terms",
            "text": "Um agente se diferencia de um chatbot porque pode agir, olhar o resultado e decidir o que fazer depois. O LangGraph dá a esse loop uma estrutura de nós, arestas e estado, e o Ollama executa o modelo no seu próprio computador, então a chamada ao modelo não precisa de API na nuvem. Qualquer ferramenta que você adicionar ainda pode chamar serviços externos."
          }
        ],
        "items": [
          "Um agente é um LLM, um conjunto de ferramentas e um loop: o modelo decide qual ferramenta chamar, seu programa a executa e o resultado volta ao modelo.",
          "API atual: `create_agent` de `langchain.agents` (LangChain 1.x) com `ChatOllama` de `langchain-ollama`. `langgraph.prebuilt.create_react_agent` é o caminho antigo, anterior à versão 1.0.",
          "Use um modelo do Ollama com a tag \"tools\"; a documentação de chamada de ferramentas do Ollama usa o qwen3.",
          "O modelo roda na sua máquina, mas ferramentas como busca na web ainda enviam requisições aos próprios serviços.",
          "Limite o loop com `recursion_limit` na configuração do invoke; o `create_agent` para em 9.999 passos por padrão."
        ]
      },
      "whatIsAgent": {
        "id": "what-are-agents",
        "title": "Como Funciona um Agente de IA?",
        "content": [
          "**Um agente segue este loop: (1) observar o estado/contexto, (2) o LLM raciocina sobre a melhor ação, (3) executar a ação (chamada de ferramenta), (4) observar o resultado, (5) repetir até concluir.**",
          "Exemplo: agente de pesquisa recebe a tarefa \"Compare [Llama 3.2 vs Qwen 3](/pt/local-llms/qwen-vs-llama-vs-mistral) em tarefas de codificação\".",
          "- Observação: tarefa recebida.",
          "- Raciocínio: preciso encontrar benchmarks, buscar pontuações de HumanEval.",
          "- Ação: usar a ferramenta web_search para encontrar \"benchmark HumanEval do Llama 3.2\".",
          "- Observação: texto com pontuações recuperado.",
          "- Ação: buscar \"HumanEval do Qwen 3\".",
          "- Raciocínio: os dois conjuntos de resultados foram encontrados; comparar as pontuações e responder.",
          "- Ação final: sintetizar a resposta e retornar."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-agent-loop-en.svg",
        "imageCaption": "Loop do agente: observar o contexto, deixar o modelo raciocinar, chamar uma ferramenta, observar o resultado e repetir até concluir a tarefa.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Um agente de IA é um programa que usa um LLM para decidir qual ferramenta chamar em seguida, observa o resultado e decide novamente — repetindo até a tarefa ser concluída."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "A principal diferença em relação a uma cadeia é que os agentes usam a saída do LLM para *decidir* o que acontece a seguir, em vez de seguir um caminho predeterminado."
          }
        ]
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "Qual a Diferença Entre Agentes e Cadeias?",
        "content": "**Agentes tomam decisões dinâmicas em tempo real; cadeias seguem uma sequência predeterminada. Use agentes quando a tarefa exigir raciocínio ou recuperação de erros — use cadeias para fluxos de trabalho fixos e previsíveis.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agents-vs-chains-en.svg",
        "imageCaption": "Comparação entre agentes e cadeias: agentes usam raciocínio dinâmico do LLM com loops e autocorreção, ideais para tarefas de raciocínio complexo; cadeias seguem sequências predeterminadas sem loops, mais rápidas porém inflexíveis. Escolha agentes para tarefas que exigem adaptação, cadeias para fluxos de trabalho fixos.",
        "callouts": [
          {
            "type": "note",
            "text": "Agentes são mais lentos e imprevisíveis que cadeias porque o LLM precisa tomar uma decisão a cada etapa. Se a velocidade é crítica e seu fluxo de trabalho já é conhecido, use uma cadeia."
          }
        ],
        "rows": [
          {
            "Aspect": "Tomada de decisão",
            "Chains": "Sequência predeterminada",
            "Agents": "Dinâmica, o LLM decide"
          },
          {
            "Aspect": "Loops",
            "Chains": "Sem loops",
            "Agents": "Loop de raciocínio (repete até concluir)"
          },
          {
            "Aspect": "Recuperação de erros",
            "Chains": "Tratamento manual de erros",
            "Agents": "O LLM pode se recuperar de falhas"
          },
          {
            "Aspect": "Caso de uso",
            "Chains": "Fluxos fixos (resumir → enviar e-mail)",
            "Agents": "Raciocínio complexo (pesquisa, automação)"
          },
          {
            "Aspect": "Complexidade",
            "Chains": "Simples, previsível",
            "Agents": "Complexo, comportamento imprevisível"
          }
        ],
        "columns": [
          "Aspect",
          "Chains",
          "Agents"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "Como Funciona a Arquitetura do LangGraph?",
        "content": [
          "**O LangGraph define agentes como grafos de nós (funções) e arestas (transições) sobre um estado compartilhado, e o grafo pode conter ciclos, o que torna o loop do agente possível.** A documentação descreve o LangGraph como um framework de orquestração de baixo nível para agentes com estado.",
          "- **Estado:** informação que o agente mantém (contexto, observações, decisões).",
          "- **Nós:** funções que processam o estado (raciocínio do LLM, execução de ferramentas).",
          "- **Arestas:** transições entre nós (condicionais, baseadas na saída do LLM).",
          "- **Ferramentas:** funções que o LLM pode chamar (busca na web, execução de código, consultas a banco de dados)."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-langgraph-structure-en.svg",
        "imageCaption": "Arquitetura do agente LangGraph com fluxo de estado: nós representam o raciocínio do LLM e a execução de ferramentas, arestas representam transições condicionais, e o estado do agente mantém contexto, observações, memória e status ao longo do fluxo de trabalho agêntico.",
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "O LangGraph é como um fluxograma em que o LLM decide qual seta seguir em cada caixa de decisão — e pode voltar atrás quando algo dá errado."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "Como construir um agente local mínimo?",
        "content": [
          "Instale em um ambiente Python 3.11+ com `pip install -U langchain langchain-ollama langgraph`. Baixe um modelo com a tag tools e mantenha o Ollama em execução: `ollama pull qwen3` (a tag padrão é 8b, um download de 5.2 GB segundo a página da biblioteca).",
          "O código usa `create_agent` de `langchain.agents`, `ChatOllama` de `langchain-ollama` e o decorador `@tool`. O `ChatOllama` se conecta ao servidor local do Ollama em seu endereço padrão, a menos que você defina `base_url`.",
          "A PromptQuorum instalou as versões da tabela abaixo, confirmou que este código importa e é montado e executou seu loop de ferramentas com um modelo substituto; não o executou com um modelo real do Ollama. Código escrito para `langgraph.prebuilt.create_react_agent` usa um argumento `prompt`, que no `create_agent` se chama `system_prompt`.",
          "A chamada ao modelo fica no seu servidor Ollama. Uma ferramenta como a busca na web envia sua requisição a um serviço externo."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "Quais versões de pacotes são atuais?",
        "content": "Últimas versões segundo o PyPI e a página de releases do GitHub do Ollama na data desta atualização. O langchain 1.6.0 exige Python 3.11 ou superior.",
        "rows": [
          {
            "Pacote": "langchain",
            "Função": "Agentes (create_agent)",
            "Versão": "1.6.0",
            "Lançada": "2026-12-10"
          },
          {
            "Pacote": "langgraph",
            "Função": "Execução de grafos",
            "Versão": "1.3.2",
            "Lançada": "2026-12-10"
          },
          {
            "Pacote": "langchain-ollama",
            "Função": "Integração ChatOllama",
            "Versão": "1.2.0",
            "Lançada": "2026-11-23"
          },
          {
            "Pacote": "langgraph-prebuilt",
            "Função": "Pacote antigo create_react_agent",
            "Versão": "1.1.3",
            "Lançada": "2026-11-19"
          },
          {
            "Pacote": "Ollama",
            "Função": "Servidor de modelos local",
            "Versão": "0.40.22",
            "Lançada": "2026-12-05"
          }
        ],
        "columns": [
          "Pacote",
          "Função",
          "Versão",
          "Lançada"
        ]
      },
      "toolsFunctions": {
        "id": "agent-tools",
        "title": "Quais Ferramentas os Agentes Podem Usar?",
        "content": "**A capacidade de um agente é definida por suas ferramentas: as funções que ele pode chamar. Comece com poucas ferramentas bem descritas e adicione mais só quando faltar uma capacidade.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Muitas ferramentas com descrições sobrepostas podem levar o modelo a escolher a errada. Teste a seleção de ferramentas com seus próprios prompts sempre que adicionar uma."
          },
          {
            "type": "practice",
            "text": "Escreva cada descrição de ferramenta de forma curta e específica e diga quando usá-la. O modelo escolhe ferramentas pelas descrições e assinaturas das funções."
          }
        ],
        "items": [
          "**Busca na web:** pesquisa informações na internet (DuckDuckGo, Google, Bing).",
          "**Execução de código:** executa código Python e retorna resultados.",
          "**Operações de arquivo:** lê/grava arquivos, lista diretórios.",
          "**Consultas a banco de dados:** consulta bancos de dados locais ou remotos.",
          "**Recuperação de documentos:** busca documentos em um banco de dados vetorial RAG.",
          "**Calculadora:** realiza aritmética e matemática simbólica.",
          "**E-mail:** envia mensagens (com cautela, verifique permissões).",
          "**Chamadas de API:** interage com serviços externos."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "Como os Agentes Raciocinam e Planejam?",
        "content": [
          "**O raciocínio do agente depende do tamanho do modelo LLM e da qualidade do prompt.**",
          "**A qualidade do raciocínio depende do modelo e do prompt.** Os modelos diferem na confiabilidade com que chamam ferramentas, e modelos menores podem errar mais; por isso, teste com seus próprios prompts o menor modelo que chama suas ferramentas corretamente antes de aumentar. O modelo também precisa suportar chamada de ferramentas, indicada pela tag \"tools\" na biblioteca do Ollama.",
          "Técnica de prompting: Chain-of-Thought (CoT) ajuda os agentes a pensar nas etapas antes de decidir. Certifique-se de que o [Ollama esteja instalado e em execução](/pt/local-llms/how-to-install-ollama) antes de testar o desempenho de raciocínio."
        ],
        "codeBlock": "# Exemplo: prompt de raciocínio CoT para agente\nsystem_prompt = \"\"\"\nVocê é um agente de pesquisa. Divida tarefas complexas em etapas:\n1. Identifique quais informações você precisa\n2. Chame as ferramentas apropriadas para reunir informações\n3. Analise os resultados e determine os próximos passos\n4. Retorne a resposta final com fontes\nSempre raciocine passo a passo antes de chamar ferramentas.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ Prompt ruim",
            "text": "Você é um assistente de IA prestativo. Um usuário vai pedir para você fazer uma pesquisa. Faça o seu melhor."
          },
          {
            "label": "✅ Prompt bom",
            "text": "Você é um agente de pesquisa. Para cada tarefa: (1) divida em 2–3 subperguntas, (2) busque cada uma usando a ferramenta web_search, (3) sintetize os achados, (4) cite as fontes. Sempre explique seu raciocínio antes de chamar uma ferramenta. Limite rígido: 10 etapas de raciocínio no máximo."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Instruções passo a passo no prompt do sistema podem ajudar o modelo a escolher ferramentas. Teste-as com suas próprias tarefas."
          },
          {
            "type": "warning",
            "text": "Um prompt vago como \"seja útil\" não dá ao modelo limites de passos nem formato de saída. Defina limites, formato de saída e quando chamar cada ferramenta."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "Quais Padrões de Agentes Locais Funcionam Melhor?",
        "content": "**Cinco padrões cobrem a maioria dos casos de uso de agentes locais. Escolha com base na necessidade principal: raciocínio, execução de código, planejamento, conversação ou automação.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agent-patterns-en.svg",
        "imageCaption": "Cinco padrões de agentes locais: agentes de pesquisa para apuração de fatos, agentes de código para análise de dados, agentes de planejamento para fluxos complexos, agentes conversacionais para chatbots e perguntas e respostas, e automação de fluxo de trabalho para processamento de e-mails e execução de tarefas. Escolha com base na necessidade principal.",
        "items": [
          "**Agente de pesquisa:** busca em documentos e na web, sintetiza os achados.",
          "**Agente de código:** escreve e executa código para resolver problemas.",
          "**Agente de planejamento:** divide tarefas complexas em subtarefas, delega a outros agentes.",
          "**Agente conversacional:** mantém memória, responde perguntas, aprende com o feedback.",
          "**Automação de fluxo de trabalho:** lê e-mails, executa tarefas, envia confirmações."
        ]
      },
      "commonMistakes": {
        "id": "mistakes",
        "title": "Quais São os Erros Mais Comuns na Implementação de Agentes?",
        "content": "**Falhas comuns são um loop sem limite, descrições de ferramentas vagas, um modelo sem suporte a ferramentas, falta de tratamento de erros e pouco contexto.**",
        "callouts": [
          {
            "type": "warning",
            "text": "Sempre limite o loop. Segundo a documentação do LangChain, o `create_agent` para em 9.999 passos por padrão; passe um `recursion_limit` menor na configuração do invoke ou use `ModelCallLimitMiddleware`."
          }
        ],
        "items": [
          "**Sem limite de loop:** um agente travado continua chamando ferramentas. Defina `config={\"recursion_limit\": N}` com um valor adequado à sua tarefa.",
          "**Modelo sem suporte a ferramentas:** a chamada de ferramentas só funciona com modelos que têm a tag \"tools\" na biblioteca do Ollama.",
          "**Descrições de ferramentas vagas:** o modelo escolhe ferramentas pelas descrições, então escreva-as com precisão.",
          "**Sem tratamento de erros:** chamadas de ferramentas podem falhar; trate as exceções ou devolva ao modelo uma mensagem de erro clara.",
          "**Contexto pequeno demais:** o contexto padrão do Ollama depende da VRAM (4k tokens abaixo de 24 GiB, 32k a partir de 24 GiB, 256k a partir de 48 GiB, segundo docs.ollama.com/context-length), e saídas longas de ferramentas o enchem rápido. Defina `num_ctx` no `ChatOllama` se necessário. A documentação do Ollama recomenda pelo menos 64000 tokens de contexto para tarefas como agentes."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas Frequentes Sobre Agentes de IA Locais",
        "callouts": [
          {
            "type": "practice",
            "text": "Teste os agentes primeiro com um número máximo de iterações (por exemplo, 5 etapas) para detectar bugs antes de implantar em produção, onde eles poderiam desperdiçar recursos."
          }
        ],
        "faqs": [
          {
            "q": "Qual a velocidade dos agentes locais em comparação com agentes na nuvem?",
            "a": "Depende do modelo, do hardware e do tamanho do contexto, e cada chamada de ferramenta adiciona uma chamada ao modelo, então os loops multiplicam a latência. Cronometre uma execução curta na sua máquina. A inferência local elimina tarifas de API por token, mas não os custos de hardware e energia."
          },
          {
            "q": "Agentes locais podem acessar a internet?",
            "a": "Sim, se você der a eles uma ferramenta de busca na web. O modelo roda na sua máquina, mas a ferramenta envia a consulta ao serviço de busca que você escolher (por exemplo DuckDuckGo ou SerpAPI), então essa requisição sai da sua máquina."
          },
          {
            "q": "Como evito que um agente quebre coisas (por exemplo, apague arquivos)?",
            "a": "Execute as ferramentas em um contêiner com permissões rígidas de sistema de arquivos e rede, registre cada chamada com entradas e saídas e adicione uma confirmação antes de qualquer ação destrutiva, como apagar um arquivo ou enviar um e-mail."
          },
          {
            "q": "Posso executar vários agentes em paralelo?",
            "a": "Sim. Dê a cada execução seu próprio estado (e um `thread_id` se usar um checkpointer). Execuções paralelas compartilham um servidor Ollama, então quantas rodam ao mesmo tempo é limitado pela sua VRAM e por quantas requisições o Ollama atende simultaneamente; consulte a documentação dele para a sua versão."
          },
          {
            "q": "De que hardware um agente local precisa?",
            "a": "O tamanho do modelo define o hardware. A página da biblioteca do Ollama para o qwen3 lista downloads de 5.2 GB (8b), 9.3 GB (14b) e 19 GB (30b); o uso de memória é maior que o download por causa do contexto. Comece com o menor modelo que chama suas ferramentas corretamente."
          },
          {
            "q": "Quais modelos do Ollama chamam ferramentas?",
            "a": "Os que têm a tag \"tools\" na biblioteca do Ollama. A documentação de chamada de ferramentas do Ollama usa o qwen3 e a da integração do LangChain com o Ollama cita o gpt-oss:20b; veja a lista atual em [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Sem suporte a ferramentas, a chamada de ferramentas não funcionará."
          },
          {
            "q": "Quando usar o LangGraph em vez do create_agent do LangChain?",
            "a": "Comece com o `create_agent` de `langchain.agents`; o LangChain descreve seus agentes como construídos sobre o LangGraph. Use o LangGraph diretamente quando precisar de nós e arestas próprios, ramificações, checkpoints ou pausas com intervenção humana."
          },
          {
            "q": "O LangGraph é o mesmo que o LangChain?",
            "a": "Não. O LangGraph é um framework de orquestração de baixo nível separado, e sua documentação afirma que ele não exige o LangChain. Os agentes do LangChain são construídos sobre o LangGraph, e os dois compartilham integrações de modelos e ferramentas."
          },
          {
            "q": "Por que código antigo usa langgraph.prebuilt.create_react_agent?",
            "a": "Antes do LangChain 1.0 era o caminho recomendado. O guia de migração para o LangChain v1 agora recomenda `langchain.agents.create_agent`, renomeia o argumento `prompt` para `system_prompt` e move a função antiga para `langchain-classic`."
          },
          {
            "q": "Por que meu agente esquece passos anteriores?",
            "a": "A janela de contexto padrão do Ollama depende da VRAM: 4k tokens abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB (docs.ollama.com/context-length). Loops de agente a enchem com saídas de ferramentas. Aumente `num_ctx` no `ChatOllama` ou encurte as saídas das ferramentas. A documentação do Ollama recomenda pelo menos 64000 tokens de contexto para tarefas como agentes."
          },
          {
            "q": "Quantas ferramentas um agente local deve ter?",
            "a": "Menos é mais fácil. Comece com poucas ferramentas bem descritas, adicione mais só quando faltar uma capacidade e confira a seleção de ferramentas com seus próprios prompts após cada adição."
          }
        ]
      },
      "quickFacts": {
        "title": "Fatos Rápidos",
        "items": [
          "**Python:** 3.11 ou superior (langchain 1.6.0)",
          "**API de agentes:** `create_agent` em `langchain.agents`; `create_react_agent` é o caminho anterior à 1.0",
          "**Limite de loop:** o padrão do `create_agent` é 9.999 passos; defina um `recursion_limit` menor",
          "**Contexto padrão do Ollama:** 4k tokens abaixo de 24 GiB de VRAM, 32k a partir de 24 GiB, 256k a partir de 48 GiB",
          "**Requisito do modelo:** um modelo com a tag \"tools\" na biblioteca do Ollama"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Contexto regional e conformidade",
        "content": [
          "**Executar o modelo localmente pode ajudar nas obrigações de proteção de dados, mas não torna um fluxo de trabalho conforme por si só.** O GDPR exige proteção de dados desde a concepção e segurança adequada (artigos 25 e 32). Manter a inferência na sua própria infraestrutura tira um operador externo da chamada ao modelo; ferramentas, logs e armazenamento ainda precisam de revisão. Se é necessário um contrato de tratamento de dados depende de cada serviço do fluxo.",
          "No Japão, a Lei de Proteção de Informações Pessoais (APPI) regula a transferência de dados pessoais a terceiros no exterior. Processar em uma infraestrutura que você controla pode reduzir transferências internacionais; verifique todo o seu fluxo em relação à lei.",
          "Na China, a Lei de Segurança de Dados e a Lei de Proteção de Informações Pessoais (PIPL) definem regras para o tratamento de dados e as transferências internacionais. Um modelo hospedado localmente, como o [Qwen3](/pt/local-llms/qwen-vs-llama-vs-mistral), mantém a chamada ao modelo na sua infraestrutura; se um fluxo cumpre essas leis depende dos dados e de toda a configuração."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta seção é informação geral, não aconselhamento jurídico. Consulte um advogado qualificado sobre o seu próprio fluxo de trabalho."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras Relacionadas",
        "items": [
          "[Framework RTF para Prompts de Agentes](/pt/prompt-engineering/rtf-framework) — Estruture prompts de sistema de agentes com Papel, Tarefa e Formato para uma seleção de ferramentas mais confiável.",
          "[Agentes Locais vs. na Nuvem](/pt/local-llms/local-vs-cloud-agents) — Comparação direta de latência, custo e trade-offs de privacidade.",
          "[Melhores Frontends de LLM Local](/pt/local-llms/best-local-llm-frontends) — Ferramentas gráficas para testar e interagir com as saídas dos agentes.",
          "[Como Instalar o Ollama](/pt/local-llms/how-to-install-ollama) — Configure o runtime de LLM que alimenta seu agente local.",
          "[API Compatível com OpenAI Usando o Ollama](/pt/local-llms/local-llm-openai-compatible-api) — Exponha seu LLM local no formato da API da OpenAI para integração com o LangChain.",
          "[Melhores Modelos de Código Aberto para o Ollama](/pt/local-llms/top-open-source-models-ollama) — Escolha o modelo certo para os requisitos de raciocínio do seu agente."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — agentes, create_agent, limite de recursão e middleware.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — migração de create_react_agent para create_agent.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — o que é o LangGraph (orquestração de baixo nível, não exige o LangChain).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — instalação do ChatOllama e chamada de ferramentas.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — campo tools, mensagens com papel tool e o loop do agente.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — tamanhos e tags disponíveis do qwen3.",
          "[Ollama context length](https://docs.ollama.com/context-length) — tamanho de contexto padrão conforme a VRAM.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — o artigo por trás do loop observar-raciocinar-agir."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Agentes de IA Locais com LangGraph e Ollama: Construa Sistemas de Decisão Autônomos",
      "description": "Crie um agente de IA local com LangChain create_agent, LangGraph e Ollama: código atual, modelos com chamada de ferramentas, limites de loop e versões dos pacotes. Python 3.11+.",
      "url": "https://www.promptquorum.com/pt/local-llms/local-ai-agents-langgraph-ollama",
      "inLanguage": "pt-BR",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qual a velocidade dos agentes locais em comparação com agentes na nuvem?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende do modelo, do hardware e do tamanho do contexto, e cada chamada de ferramenta adiciona uma chamada ao modelo, então os loops multiplicam a latência. Cronometre uma execução curta na sua máquina. A inferência local elimina tarifas de API por token, mas não os custos de hardware e energia."
          }
        },
        {
          "@type": "Question",
          "name": "Agentes locais podem acessar a internet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, se você der a eles uma ferramenta de busca na web. O modelo roda na sua máquina, mas a ferramenta envia a consulta ao serviço de busca que você escolher (por exemplo DuckDuckGo ou SerpAPI), então essa requisição sai da sua máquina."
          }
        },
        {
          "@type": "Question",
          "name": "Como evito que um agente quebre coisas (por exemplo, apague arquivos)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Execute as ferramentas em um contêiner com permissões rígidas de sistema de arquivos e rede, registre cada chamada com entradas e saídas e adicione uma confirmação antes de qualquer ação destrutiva, como apagar um arquivo ou enviar um e-mail."
          }
        },
        {
          "@type": "Question",
          "name": "Posso executar vários agentes em paralelo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Dê a cada execução seu próprio estado (e um `thread_id` se usar um checkpointer). Execuções paralelas compartilham um servidor Ollama, então quantas rodam ao mesmo tempo é limitado pela sua VRAM e por quantas requisições o Ollama atende simultaneamente; consulte a documentação dele para a sua versão."
          }
        },
        {
          "@type": "Question",
          "name": "De que hardware um agente local precisa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O tamanho do modelo define o hardware. A página da biblioteca do Ollama para o qwen3 lista downloads de 5.2 GB (8b), 9.3 GB (14b) e 19 GB (30b); o uso de memória é maior que o download por causa do contexto. Comece com o menor modelo que chama suas ferramentas corretamente."
          }
        },
        {
          "@type": "Question",
          "name": "Quais modelos do Ollama chamam ferramentas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Os que têm a tag \"tools\" na biblioteca do Ollama. A documentação de chamada de ferramentas do Ollama usa o qwen3 e a da integração do LangChain com o Ollama cita o gpt-oss:20b; veja a lista atual em [ollama.com/search?c=tools](https://ollama.com/search?c=tools). Sem suporte a ferramentas, a chamada de ferramentas não funcionará."
          }
        },
        {
          "@type": "Question",
          "name": "Quando usar o LangGraph em vez do create_agent do LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Comece com o `create_agent` de `langchain.agents`; o LangChain descreve seus agentes como construídos sobre o LangGraph. Use o LangGraph diretamente quando precisar de nós e arestas próprios, ramificações, checkpoints ou pausas com intervenção humana."
          }
        },
        {
          "@type": "Question",
          "name": "O LangGraph é o mesmo que o LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. O LangGraph é um framework de orquestração de baixo nível separado, e sua documentação afirma que ele não exige o LangChain. Os agentes do LangChain são construídos sobre o LangGraph, e os dois compartilham integrações de modelos e ferramentas."
          }
        },
        {
          "@type": "Question",
          "name": "Por que código antigo usa langgraph.prebuilt.create_react_agent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Antes do LangChain 1.0 era o caminho recomendado. O guia de migração para o LangChain v1 agora recomenda `langchain.agents.create_agent`, renomeia o argumento `prompt` para `system_prompt` e move a função antiga para `langchain-classic`."
          }
        },
        {
          "@type": "Question",
          "name": "Por que meu agente esquece passos anteriores?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A janela de contexto padrão do Ollama depende da VRAM: 4k tokens abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB (docs.ollama.com/context-length). Loops de agente a enchem com saídas de ferramentas. Aumente `num_ctx` no `ChatOllama` ou encurte as saídas das ferramentas. A documentação do Ollama recomenda pelo menos 64000 tokens de contexto para tarefas como agentes."
          }
        },
        {
          "@type": "Question",
          "name": "Quantas ferramentas um agente local deve ter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Menos é mais fácil. Comece com poucas ferramentas bem descritas, adicione mais só quando faltar uma capacidade e confira a seleção de ferramentas com seus próprios prompts após cada adição."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Fluxo de Trabalho de Agentes de IA Locais",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Definir ferramentas para o agente",
          "description": "Ferramentas = ações que o agente pode executar. Exemplos: file_read, web_search, calculator, chamadas de API."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Construir um loop de raciocínio com LangGraph",
          "description": "O agente observa o estado, raciocina sobre a próxima ação, executa a ferramenta e repete até atingir o objetivo."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Implantar com sandboxing",
          "description": "Execute os agentes em containers Docker. Restrinja o acesso a arquivos/rede. Registre todas as chamadas de ferramentas para segurança e auditoria."
        }
      ]
    }
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "고급 기법",
    "title": "LangGraph와 Ollama로 구축하는 로컬 AI 에이전트: 자율 의사결정 시스템 구축 가이드",
    "heroImage": "/images/local-ai-agents-langgraph-ollama-overview-hero-ko.webp",
    "seoTitle": "LangGraph + Ollama로 로컬 AI 에이전트 구축하기 (2026)",
    "intro": "AI 에이전트는 컨텍스트를 관찰하고, 다음 행동을 추론하고, 도구를 호출한 뒤 작업이 끝날 때까지 반복하는 루프를 따릅니다. 이 페이지는 LangChain의 `create_agent`(LangGraph 위에서 동작)와 Ollama가 제공하는 도구 호출 지원 모델로 에이전트를 만듭니다. 현재 패키지 버전, 문서화된 API에 맞춘 코드 예시, 루프를 제한하는 방법, 내 컴퓨터에 남는 것을 설명합니다.",
    "metaDescription": "LangChain create_agent, LangGraph, Ollama로 로컬 AI 에이전트를 만듭니다. 현재 코드, 도구 호출 지원 모델, 루프 제한, 패키지 버전. Python 3.11 이상.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**AI 에이전트는 루프 안에서 도구를 호출하는 LLM입니다. LangChain 1.x의 `create_agent`(LangGraph 기반)와 Ollama의 도구 호출 지원 모델을 쓰면 모델은 내 하드웨어에서 실행됩니다.** 이 페이지는 현재 코드, 패키지 버전, 루프 제한, 도구의 개인정보 한계를 다룹니다.",
    "audience": "프로덕션 또는 엔터프라이즈 환경에서 로컬 LLM을 배포하는 엔지니어",
    "readTime": "13분 읽기",
    "educationalLevel": "Advanced",
    "primaryTerm": "에이전트형 AI",
    "toc": [
      {
        "label": "핵심 요약",
        "anchor": "#key-takeaways"
      },
      {
        "label": "AI 에이전트란 무엇인가?",
        "anchor": "#what-is-agent"
      },
      {
        "label": "에이전트 vs 체인",
        "anchor": "#agent-vs-chains"
      },
      {
        "label": "LangGraph 아키텍처",
        "anchor": "#langgraph-architecture"
      },
      {
        "label": "최소한의 로컬 에이전트는 어떻게 만듭니까?",
        "anchor": "#build-agent"
      },
      {
        "label": "현재 패키지 버전은 무엇입니까?",
        "anchor": "#package-versions"
      },
      {
        "label": "도구와 함수",
        "anchor": "#tools-functions"
      },
      {
        "label": "추론과 계획",
        "anchor": "#reasoning"
      },
      {
        "label": "로컬 에이전트 패턴",
        "anchor": "#patterns"
      },
      {
        "label": "흔한 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#common-questions"
      },
      {
        "label": "지역별 맥락",
        "anchor": "#regional-context"
      },
      {
        "label": "관련 자료",
        "anchor": "#related-reading"
      },
      {
        "label": "출처",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI 에이전트는 LLM, 도구, 루프를 결합한 것으로, LangChain의 create_agent와 Ollama를 쓰면 루프가 다음에 호출할 도구를 정하는 동안 모델은 내 하드웨어에서 실행됩니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트는 챗봇과 달리 행동을 취하고 결과를 확인한 뒤 다음에 할 일을 스스로 정할 수 있습니다. LangGraph는 이 루프에 노드, 엣지, 상태로 이루어진 구조를 주고, Ollama는 내 컴퓨터에서 모델을 실행하므로 모델 호출에는 클라우드 API가 필요 없습니다. 다만 추가한 도구는 여전히 외부 서비스를 호출할 수 있습니다."
          }
        ],
        "items": [
          "에이전트는 LLM, 도구 집합, 루프로 이루어집니다. 모델이 호출할 도구를 정하면 프로그램이 실행하고, 결과가 다시 모델에 전달됩니다.",
          "현재 API: `langchain.agents`의 `create_agent`(LangChain 1.x)와 `langchain-ollama`의 `ChatOllama`. `langgraph.prebuilt.create_react_agent`는 1.0 이전 방식입니다.",
          "Ollama에서 「tools」 태그가 붙은 모델을 사용하십시오. Ollama의 도구 호출 문서는 qwen3를 사용합니다.",
          "모델은 내 컴퓨터에서 실행되지만 웹 검색 같은 도구는 여전히 각자의 서비스로 요청을 보냅니다.",
          "호출 설정의 `recursion_limit`으로 루프를 제한하십시오. `create_agent`는 기본적으로 9,999단계에서 멈춥니다."
        ]
      },
      "whatIsAgent": {
        "id": "what-is-agent",
        "title": "AI 에이전트는 어떻게 작동합니까?",
        "content": [
          "**에이전트는 다음 루프를 따릅니다: (1) 상태/컨텍스트 관찰, (2) LLM이 최적 행동 추론, (3) 행동 실행(도구 호출), (4) 결과 관찰, (5) 완료될 때까지 반복.**",
          "예시: \"코딩 작업에서 [Llama 3.2 vs Qwen 3](/ko/local-llms/qwen-vs-llama-vs-mistral)을 비교해라\"는 작업을 받은 리서치 에이전트.",
          "- 관찰: 작업 수신.",
          "- 추론: 벤치마크를 찾고, HumanEval 점수를 검색해야 함.",
          "- 행동: web_search 도구를 사용하여 \"Llama 3.2 HumanEval benchmark\" 검색.",
          "- 관찰: 점수가 포함된 텍스트 검색됨.",
          "- 행동: \"Qwen 3 HumanEval\" 검색.",
          "- 추론: 두 결과 집합을 모두 찾았으므로 점수를 비교해 답한다.",
          "- 최종 행동: 답변 합성 후 반환."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-agent-loop-en.svg",
        "imageCaption": "에이전트 루프: 컨텍스트를 관찰하고, 모델이 추론하고, 도구를 호출하고, 결과를 관찰하며, 작업이 끝날 때까지 반복합니다.",
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI 에이전트는 LLM을 사용하여 다음에 호출할 도구를 결정하고, 결과를 관찰한 후, 작업이 완료될 때까지 다시 결정을 반복하는 프로그램입니다."
          }
        ],
        "callouts": [
          {
            "type": "tip",
            "text": "체인과의 핵심 차이점은 에이전트가 LLM의 출력을 사용하여 다음에 일어날 일을 *결정*한다는 것이며, 미리 정해진 경로를 따르지 않는다는 점입니다."
          }
        ]
      },
      "agentVsChains": {
        "id": "agent-vs-chains",
        "title": "에이전트와 체인의 차이점은 무엇입니까?",
        "content": "**에이전트는 런타임에 동적으로 결정을 내리고, 체인은 미리 정해진 순서를 따릅니다. 작업에 추론이나 오류 복구가 필요한 경우 에이전트를 사용하고, 고정적이고 예측 가능한 워크플로에는 체인을 사용하십시오.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agents-vs-chains-en.svg",
        "imageCaption": "에이전트 vs 체인 비교: 에이전트는 루프와 자기 수정을 갖춘 동적 LLM 추론을 사용하며 복잡한 추론 작업에 적합하고, 체인은 루프 없이 미리 정해진 순서를 따르며 빠르지만 유연하지 않습니다. 적응이 필요한 작업에는 에이전트를, 고정된 워크플로에는 체인을 선택하십시오.",
        "callouts": [
          {
            "type": "note",
            "text": "에이전트는 각 단계에서 LLM이 결정을 내려야 하기 때문에 체인보다 느리고 예측하기 어렵습니다. 속도가 중요하고 워크플로가 미리 알려진 경우에는 체인을 사용하십시오."
          }
        ],
        "rows": [
          {
            "Aspect": "의사결정",
            "Chains": "미리 정해진 순서",
            "Agents": "동적, LLM이 결정"
          },
          {
            "Aspect": "루프",
            "Chains": "루프 없음",
            "Agents": "추론 루프 (완료까지 반복)"
          },
          {
            "Aspect": "오류 복구",
            "Chains": "수동 오류 처리",
            "Agents": "LLM이 실패에서 복구 가능"
          },
          {
            "Aspect": "사용 사례",
            "Chains": "고정 워크플로 (요약 → 이메일)",
            "Agents": "복잡한 추론 (리서치, 자동화)"
          },
          {
            "Aspect": "복잡도",
            "Chains": "단순하고 예측 가능",
            "Agents": "복잡하고 예측하기 어려운 동작"
          }
        ],
        "columns": [
          "Aspect",
          "Chains",
          "Agents"
        ]
      },
      "langgraphArch": {
        "id": "langgraph-architecture",
        "title": "LangGraph 아키텍처는 어떻게 작동합니까?",
        "content": [
          "**LangGraph는 에이전트를 공유 상태 위의 노드(함수)와 엣지(전이)로 이루어진 그래프로 정의하며, 그래프에는 순환이 포함될 수 있어 에이전트 루프가 가능합니다.** 공식 문서는 LangGraph를 상태를 가진 에이전트를 위한 저수준 오케스트레이션 프레임워크로 설명합니다.",
          "- **상태:** 에이전트가 보유하는 정보(컨텍스트, 관찰, 결정).",
          "- **노드:** 상태를 처리하는 함수(LLM 추론, 도구 실행).",
          "- **엣지:** 노드 간 전환(LLM 출력에 따른 조건부).",
          "- **도구:** LLM이 호출할 수 있는 함수(웹 검색, 코드 실행, 데이터베이스 쿼리)."
        ],
        "image": "/images/local-ai-agents-langgraph-ollama-langgraph-structure-en.svg",
        "imageCaption": "상태 흐름이 포함된 LangGraph 에이전트 아키텍처: 노드는 LLM 추론과 도구 실행을 나타내고, 엣지는 조건부 전환을 나타내며, 에이전트 상태는 에이전트 워크플로 전반에 걸쳐 컨텍스트, 관찰, 메모리, 상태를 유지합니다.",
        "snippetBlocks": [
          {
            "type": "plain-terms",
            "text": "LangGraph는 각 결정 박스에서 LLM이 어느 화살표를 따를지 결정하고, 문제가 생기면 다시 돌아올 수 있는 순서도와 같습니다."
          }
        ]
      },
      "setupAgent": {
        "id": "build-agent",
        "title": "최소한의 로컬 에이전트는 어떻게 만듭니까?",
        "content": [
          "Python 3.11 이상 환경에서 `pip install -U langchain langchain-ollama langgraph`로 설치합니다. tools 태그가 있는 모델을 받고 Ollama를 실행해 두십시오: `ollama pull qwen3`(기본 태그는 8b이며 라이브러리 페이지 기준 다운로드 5.2GB).",
          "코드는 `langchain.agents`의 `create_agent`, `langchain-ollama`의 `ChatOllama`, `@tool` 데코레이터를 사용합니다. `base_url`을 지정하지 않으면 `ChatOllama`는 기본 주소의 로컬 Ollama 서버에 연결합니다.",
          "PromptQuorum은 아래 표의 버전을 설치하고 이 코드가 임포트되고 구성되는지 확인했으며 대체 모델로 도구 루프를 실행했습니다. 실제 Ollama 모델로는 실행하지 않았습니다. 아래 표의 버전에 대한 LangChain 에이전트 문서를 따랐습니다. `langgraph.prebuilt.create_react_agent`용 코드의 `prompt` 인자는 `create_agent`에서 `system_prompt`입니다.",
          "모델 호출은 내 Ollama 서버에 남습니다. 웹 검색 같은 도구는 요청을 외부 서비스로 보냅니다."
        ],
        "codeBlock": "from langchain.agents import create_agent\nfrom langchain.tools import tool\nfrom langchain_ollama import ChatOllama\n\n\n@tool\ndef count_characters(text: str) -> int:\n    \"\"\"Return the number of characters in a text.\"\"\"\n    return len(text)\n\n\n@tool\ndef add(a: float, b: float) -> float:\n    \"\"\"Add two numbers and return the sum.\"\"\"\n    return a + b\n\n\n# Needs a running Ollama server and a model with the \"tools\" tag (ollama pull qwen3)\nllm = ChatOllama(model=\"qwen3\", temperature=0)\n\nagent = create_agent(\n    model=llm,\n    tools=[count_characters, add],\n    system_prompt=(\n        \"You are a careful assistant. Use a tool whenever a question \"\n        \"needs exact counting or arithmetic.\"\n    ),\n)\n\nresult = agent.invoke(\n    {\"messages\": [{\"role\": \"user\",\n                   \"content\": \"How many characters are in 'observability', plus 7.5?\"}]},\n    config={\"recursion_limit\": 12},  # hard cap on graph steps\n)\nprint(result[\"messages\"][-1].content)",
        "codeLanguage": "python"
      },
      "packageVersions": {
        "id": "package-versions",
        "title": "현재 패키지 버전은 무엇입니까?",
        "content": "이 페이지를 업데이트한 시점의 PyPI와 Ollama GitHub 릴리스 페이지 기준 최신 버전입니다. langchain 1.6.0은 Python 3.11 이상이 필요합니다.",
        "rows": [
          {
            "패키지": "langchain",
            "역할": "에이전트(create_agent)",
            "버전": "1.6.0",
            "릴리스일": "2026-12-10"
          },
          {
            "패키지": "langgraph",
            "역할": "그래프 런타임",
            "버전": "1.3.2",
            "릴리스일": "2026-12-10"
          },
          {
            "패키지": "langchain-ollama",
            "역할": "ChatOllama 연동",
            "버전": "1.2.0",
            "릴리스일": "2026-11-23"
          },
          {
            "패키지": "langgraph-prebuilt",
            "역할": "이전 create_react_agent 패키지",
            "버전": "1.1.3",
            "릴리스일": "2026-11-19"
          },
          {
            "패키지": "Ollama",
            "역할": "로컬 모델 서버",
            "버전": "0.40.22",
            "릴리스일": "2026-12-05"
          }
        ],
        "columns": [
          "패키지",
          "역할",
          "버전",
          "릴리스일"
        ]
      },
      "toolsFunctions": {
        "id": "tools-functions",
        "title": "에이전트는 어떤 도구를 사용할 수 있습니까?",
        "content": "**에이전트의 능력은 호출할 수 있는 함수인 도구로 정해집니다. 잘 설명된 소수의 도구로 시작하고, 능력이 부족할 때만 추가하십시오.**",
        "callouts": [
          {
            "type": "warning",
            "text": "설명이 겹치는 도구가 많으면 모델이 잘못된 도구를 고를 수 있습니다. 도구를 추가할 때마다 자신의 프롬프트로 도구 선택을 시험하십시오."
          },
          {
            "type": "practice",
            "text": "각 도구 설명은 짧고 구체적으로 쓰고 언제 사용하는지 밝히십시오. 모델은 설명과 함수 시그니처를 보고 도구를 고릅니다."
          }
        ],
        "items": [
          "**웹 검색:** 인터넷에서 정보를 검색합니다(DuckDuckGo, Google, Bing).",
          "**코드 실행:** Python 코드를 실행하고 결과를 반환합니다.",
          "**파일 작업:** 파일 읽기/쓰기, 디렉토리 목록 조회.",
          "**데이터베이스 쿼리:** 로컬 또는 원격 데이터베이스를 쿼리합니다.",
          "**문서 검색:** RAG 벡터 데이터베이스에서 문서를 검색합니다.",
          "**계산기:** 산술 및 기호 수학을 수행합니다.",
          "**이메일:** 메시지를 전송합니다(주의하여 사용, 권한 확인 필요).",
          "**API 호출:** 외부 서비스와 상호작용합니다."
        ]
      },
      "reasoning": {
        "id": "reasoning",
        "title": "에이전트는 어떻게 추론하고 계획합니까?",
        "content": [
          "**에이전트의 추론 능력은 LLM 모델 크기와 프롬프트 품질에 따라 달라집니다.**",
          "**추론 품질은 모델과 프롬프트에 따라 달라집니다.** 모델마다 도구를 호출하는 신뢰도가 다르고 작은 모델은 실수가 더 많을 수 있으므로, 자신의 프롬프트로 도구를 올바르게 호출하는 가장 작은 모델을 먼저 확인한 뒤 키우십시오. 모델은 도구 호출도 지원해야 하며, Ollama 라이브러리의 「tools」 태그로 확인할 수 있습니다.",
          "프롬프팅 기법: 사고의 연쇄(CoT)는 에이전트가 결정하기 전에 단계별로 생각하는 데 도움이 됩니다. 추론 성능을 테스트하기 전에 [Ollama가 설치되어 실행 중인지](/ko/local-llms/how-to-install-ollama) 확인하십시오."
        ],
        "codeBlock": "# Example: CoT reasoning prompt for agent\nsystem_prompt = \"\"\"\nYou are a research agent. Break complex tasks into steps:\n1. Identify what information you need\n2. Call appropriate tools to gather information\n3. Analyze results and determine next steps\n4. Return the final answer with sources\nAlways reason step-by-step before calling tools.\n\"\"\"",
        "codeLanguage": "python",
        "promptExamples": [
          {
            "label": "❌ 나쁜 프롬프트",
            "text": "당신은 유용한 AI 어시스턴트입니다. 사용자가 리서치를 요청할 것입니다. 최선을 다하십시오."
          },
          {
            "label": "✅ 좋은 프롬프트",
            "text": "당신은 리서치 에이전트입니다. 각 작업마다: (1) 2~3개의 하위 질문으로 분해하고, (2) web_search 도구로 각각 검색하고, (3) 결과를 종합하고, (4) 출처를 인용하십시오. 도구 호출 전 항상 추론을 설명하십시오. 최대 10단계."
          }
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "시스템 프롬프트의 단계별 지침은 모델이 도구를 고르는 데 도움이 될 수 있습니다. 자신의 작업으로 시험하십시오."
          },
          {
            "type": "warning",
            "text": "「도움이 되어라」 같은 모호한 프롬프트는 단계 제한도 출력 형식도 알려 주지 않습니다. 제한, 출력 형식, 각 도구를 호출할 때를 명시하십시오."
          }
        ]
      },
      "patterns": {
        "id": "patterns",
        "title": "가장 잘 작동하는 로컬 에이전트 패턴은 무엇입니까?",
        "content": "**다섯 가지 패턴이 대부분의 로컬 에이전트 사용 사례를 커버합니다. 주요 필요가 추론, 코드 실행, 계획, 대화, 또는 자동화인지에 따라 선택하십시오.**",
        "image": "/images/local-ai-agents-langgraph-ollama-agent-patterns-en.svg",
        "imageCaption": "다섯 가지 로컬 에이전트 패턴: 사실 탐색을 위한 리서치 에이전트, 데이터 분석을 위한 코드 에이전트, 복잡한 워크플로를 위한 계획 에이전트, 챗봇과 Q&A를 위한 대화형 에이전트, 이메일 처리와 작업 실행을 위한 워크플로 자동화. 주요 필요에 따라 선택하십시오.",
        "items": [
          "**리서치 에이전트:** 문서와 웹을 검색하고 결과를 합성합니다.",
          "**코드 에이전트:** 코드를 작성하고 실행하여 문제를 해결합니다.",
          "**계획 에이전트:** 복잡한 작업을 하위 작업으로 분해하고 다른 에이전트에 위임합니다.",
          "**대화형 에이전트:** 메모리를 유지하고, 질문에 답하며, 피드백으로부터 학습합니다.",
          "**워크플로 자동화:** 이메일을 읽고, 작업을 실행하며, 확인을 전송합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "가장 흔한 에이전트 구현 실수는 무엇입니까?",
        "content": "**흔한 실패는 제한 없는 루프, 모호한 도구 설명, 도구를 지원하지 않는 모델, 오류 처리 부재, 너무 작은 컨텍스트입니다.**",
        "callouts": [
          {
            "type": "warning",
            "text": "항상 루프를 제한하십시오. LangChain 문서에 따르면 `create_agent`는 기본적으로 9,999단계에서 멈춥니다. 호출 설정에 더 낮은 `recursion_limit`을 전달하거나 `ModelCallLimitMiddleware`를 사용하십시오."
          }
        ],
        "items": [
          "**루프 제한 없음:** 막힌 에이전트는 도구를 계속 호출합니다. `config={\"recursion_limit\": N}`을 작업에 맞는 값으로 설정하십시오.",
          "**도구를 지원하지 않는 모델:** 도구 호출은 Ollama 라이브러리에서 「tools」 태그가 붙은 모델에서만 동작합니다.",
          "**모호한 도구 설명:** 모델은 설명을 보고 도구를 고르므로 구체적으로 쓰십시오.",
          "**오류 처리 없음:** 도구 호출은 실패할 수 있습니다. 예외를 처리하거나 모델에 명확한 오류 메시지를 돌려주십시오.",
          "**너무 작은 컨텍스트:** Ollama의 기본 컨텍스트는 VRAM에 따라 달라지며(24GiB 미만 4k 토큰, 24GiB 이상 32k, 48GiB 이상 256k, docs.ollama.com/context-length 기준) 긴 도구 출력은 금방 채웁니다. 필요하면 `ChatOllama`에서 `num_ctx`를 설정하십시오. Ollama 문서는 에이전트 같은 작업에는 최소 64000토큰의 컨텍스트를 권장합니다."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "로컬 AI 에이전트에 관한 자주 묻는 질문",
        "callouts": [
          {
            "type": "practice",
            "text": "프로덕션에 배포하기 전에 먼저 최대 반복 횟수를 제한하여(예: 5단계) 에이전트를 테스트하여 버그를 찾아내십시오."
          }
        ],
        "faqs": [
          {
            "q": "로컬 에이전트는 클라우드 에이전트에 비해 얼마나 빠릅니까?",
            "a": "모델, 하드웨어, 컨텍스트 길이에 따라 다르며, 도구 호출마다 모델 호출이 추가되므로 루프는 지연을 곱절로 늘립니다. 내 컴퓨터에서 짧은 실행을 직접 측정하십시오. 로컬 추론은 토큰당 API 요금을 없애지만 하드웨어와 전기 비용은 없애지 않습니다."
          },
          {
            "q": "로컬 에이전트가 인터넷에 접근할 수 있습니까?",
            "a": "웹 검색 도구를 주면 가능합니다. 모델은 내 컴퓨터에서 실행되지만 도구는 선택한 검색 서비스(예: DuckDuckGo, SerpAPI)로 쿼리를 보내므로, 그 요청은 내 컴퓨터 밖으로 나갑니다."
          },
          {
            "q": "에이전트가 파일 삭제 같은 문제를 일으키지 않게 하려면 어떻게 합니까?",
            "a": "파일 시스템과 네트워크 권한을 엄격히 제한한 컨테이너에서 도구를 실행하고, 모든 도구 호출을 입출력과 함께 기록하며, 파일 삭제나 이메일 발송 같은 파괴적 행동 전에 확인 단계를 두십시오."
          },
          {
            "q": "여러 에이전트를 병렬로 실행할 수 있습니까?",
            "a": "가능합니다. 실행마다 별도의 상태(체크포인터를 쓰면 `thread_id`도)를 부여하십시오. 병렬 실행은 하나의 Ollama 서버를 공유하므로 동시에 몇 개를 돌릴 수 있는지는 VRAM과 Ollama가 동시에 처리하는 요청 수에 달려 있습니다. 사용 중인 버전의 문서를 확인하십시오."
          },
          {
            "q": "로컬 에이전트에는 어떤 하드웨어가 필요합니까?",
            "a": "모델 크기가 하드웨어를 결정합니다. Ollama의 qwen3 라이브러리 페이지는 다운로드 크기를 8b 5.2GB, 14b 9.3GB, 30b 19GB로 안내합니다. 컨텍스트 때문에 메모리 사용량은 다운로드 크기보다 큽니다. 도구를 올바르게 호출하는 가장 작은 모델로 시작하십시오."
          },
          {
            "q": "어떤 Ollama 모델이 도구를 호출할 수 있습니까?",
            "a": "Ollama 라이브러리에서 「tools」 태그가 붙은 모델입니다. Ollama의 도구 호출 문서는 qwen3를, LangChain의 Ollama 연동 문서는 gpt-oss:20b를 언급합니다. 최신 목록은 [ollama.com/search?c=tools](https://ollama.com/search?c=tools)에서 확인하십시오. 도구를 지원하지 않으면 도구 호출은 동작하지 않습니다."
          },
          {
            "q": "LangChain의 create_agent 대신 LangGraph를 써야 할 때는 언제입니까?",
            "a": "먼저 `langchain.agents`의 `create_agent`로 시작하십시오. LangChain은 자사 에이전트가 LangGraph 위에 구축되었다고 설명합니다. 직접 만든 노드와 엣지, 분기, 체크포인트, 사람이 개입하는 일시 정지가 필요하면 LangGraph를 직접 사용하십시오."
          },
          {
            "q": "LangGraph와 LangChain은 같은 것입니까?",
            "a": "아닙니다. LangGraph는 독립된 저수준 오케스트레이션 프레임워크이며 공식 문서는 LangChain이 필요하지 않다고 밝힙니다. LangChain 에이전트는 LangGraph 위에 구축되며 둘은 모델과 도구 연동을 공유합니다."
          },
          {
            "q": "오래된 코드가 langgraph.prebuilt.create_react_agent를 쓰는 이유는 무엇입니까?",
            "a": "LangChain 1.0 이전에는 권장 방식이었습니다. LangChain v1 마이그레이션 가이드는 이제 `langchain.agents.create_agent`를 권장하고, `prompt` 인자를 `system_prompt`로 바꾸었으며, 이전 함수를 `langchain-classic`으로 옮겼습니다."
          },
          {
            "q": "에이전트가 이전 단계를 잊는 이유는 무엇입니까?",
            "a": "Ollama의 기본 컨텍스트 창은 VRAM에 따라 달라집니다: 24GiB 미만 4k 토큰, 24GiB 이상 32k, 48GiB 이상 256k(docs.ollama.com/context-length). 에이전트 루프는 도구 출력으로 이를 채웁니다. `ChatOllama`의 `num_ctx`를 늘리거나 도구 출력을 줄이십시오. Ollama 문서는 에이전트 같은 작업에는 최소 64000토큰의 컨텍스트를 권장합니다."
          },
          {
            "q": "로컬 에이전트에는 도구가 몇 개 있어야 합니까?",
            "a": "적을수록 다루기 쉽습니다. 잘 설명된 소수의 도구로 시작하고, 능력이 부족할 때만 추가하며, 추가할 때마다 자신의 프롬프트로 도구 선택을 확인하십시오."
          }
        ]
      },
      "quickFacts": {
        "title": "빠른 정보",
        "items": [
          "**Python:** 3.11 이상(langchain 1.6.0)",
          "**에이전트 API:** `langchain.agents`의 `create_agent`. `create_react_agent`는 1.0 이전 방식",
          "**루프 제한:** `create_agent`의 기본값은 9,999단계. 더 낮은 `recursion_limit`을 설정",
          "**Ollama 기본 컨텍스트:** VRAM 24GiB 미만 4k 토큰, 24GiB 이상 32k, 48GiB 이상 256k",
          "**모델 요건:** Ollama 라이브러리에서 「tools」 태그가 붙은 모델"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "지역별 맥락 및 배포 규정",
        "content": [
          "**모델을 로컬에서 실행하면 개인정보 보호 의무를 이행하는 데 도움이 될 수 있지만, 그것만으로 워크플로가 규정을 준수하게 되지는 않습니다.** GDPR은 설계 단계의 데이터 보호와 적절한 보안(제25조 및 제32조)을 요구합니다. 추론을 자체 인프라에서 수행하면 모델 호출에서 외부 처리자가 하나 줄지만, 도구, 로그, 저장소는 여전히 검토해야 합니다. 데이터 처리 계약이 필요한지는 워크플로의 모든 서비스에 따라 달라집니다.",
          "일본에서는 개인정보보호법(APPI)이 해외 제3자에 대한 개인 데이터 제공을 규율합니다. 직접 통제하는 인프라에서 처리하면 국경 간 이전을 줄일 수 있으므로, 전체 워크플로를 이 법에 비추어 확인하십시오.",
          "중국에서는 데이터안전법과 개인정보보호법(PIPL)이 데이터 처리와 국경 간 이전에 대한 규칙을 정합니다. [Qwen3](/ko/local-llms/qwen-vs-llama-vs-mistral) 같은 로컬 호스팅 모델은 모델 호출을 자체 인프라에 남깁니다. 워크플로가 이 법들을 충족하는지는 데이터와 전체 구성에 달려 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 섹션은 일반 정보이며 법률 자문이 아닙니다. 자신의 워크플로는 자격을 갖춘 변호사와 확인하십시오."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 자료",
        "items": [
          "[에이전트 프롬프트를 위한 RTF 프레임워크](/ko/prompt-engineering/rtf-framework) — 더 신뢰할 수 있는 도구 선택을 위해 역할, 작업, 형식으로 에이전트 시스템 프롬프트를 구조화하십시오.",
          "[로컬 vs 클라우드 에이전트](/ko/local-llms/local-vs-cloud-agents) — 지연, 비용, 개인 정보 보호 트레이드오프의 직접 비교.",
          "[최고의 로컬 LLM 프론트엔드](/ko/local-llms/best-local-llm-frontends) — 에이전트 출력을 테스트하고 상호작용하기 위한 GUI 도구.",
          "[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — 로컬 에이전트를 구동하는 LLM 런타임을 설정하십시오.",
          "[Ollama로 OpenAI 호환 API](/ko/local-llms/local-llm-openai-compatible-api) — LangChain 통합을 위해 OpenAI API 형식으로 로컬 LLM을 노출하십시오.",
          "[Ollama를 위한 최고의 오픈 소스 모델](/ko/local-llms/top-open-source-models-ollama) — 에이전트의 추론 요구 사항에 맞는 올바른 모델을 선택하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LangChain agents documentation](https://docs.langchain.com/oss/python/langchain/agents) — 에이전트, create_agent, 재귀 제한, 미들웨어.",
          "[LangChain v1 migration guide](https://docs.langchain.com/oss/python/migrate/langchain-v1) — create_react_agent에서 create_agent로의 마이그레이션.",
          "[LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) — LangGraph란 무엇인가(저수준 오케스트레이션, LangChain 불필요).",
          "[LangChain ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — ChatOllama 설치와 도구 호출.",
          "[Ollama tool calling](https://docs.ollama.com/capabilities/tool-calling) — tools 필드, tool 역할 메시지, 에이전트 루프.",
          "[Ollama library: qwen3](https://ollama.com/library/qwen3) — qwen3의 사용 가능한 크기와 태그.",
          "[Ollama context length](https://docs.ollama.com/context-length) — VRAM별 기본 컨텍스트 길이.",
          "[Yao et al. (2022), ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629) — 관찰-추론-행동 루프의 바탕이 된 논문."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LangGraph와 Ollama로 구축하는 로컬 AI 에이전트: 자율 의사결정 시스템 구축 가이드",
      "description": "LangChain create_agent, LangGraph, Ollama로 로컬 AI 에이전트를 만듭니다. 현재 코드, 도구 호출 지원 모델, 루프 제한, 패키지 버전. Python 3.11 이상.",
      "url": "https://www.promptquorum.com/ko/local-llms/local-ai-agents-langgraph-ollama",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "proficiencyLevel": "Advanced",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "LangGraph"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "AI Agents"
        },
        {
          "@type": "Thing",
          "name": "Agentic AI"
        },
        {
          "@type": "Thing",
          "name": "Reasoning Loops"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Engineers deploying local LLMs in production or enterprise environments"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "로컬 에이전트는 클라우드 에이전트에 비해 얼마나 빠릅니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "모델, 하드웨어, 컨텍스트 길이에 따라 다르며, 도구 호출마다 모델 호출이 추가되므로 루프는 지연을 곱절로 늘립니다. 내 컴퓨터에서 짧은 실행을 직접 측정하십시오. 로컬 추론은 토큰당 API 요금을 없애지만 하드웨어와 전기 비용은 없애지 않습니다."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 에이전트가 인터넷에 접근할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "웹 검색 도구를 주면 가능합니다. 모델은 내 컴퓨터에서 실행되지만 도구는 선택한 검색 서비스(예: DuckDuckGo, SerpAPI)로 쿼리를 보내므로, 그 요청은 내 컴퓨터 밖으로 나갑니다."
          }
        },
        {
          "@type": "Question",
          "name": "에이전트가 파일 삭제 같은 문제를 일으키지 않게 하려면 어떻게 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "파일 시스템과 네트워크 권한을 엄격히 제한한 컨테이너에서 도구를 실행하고, 모든 도구 호출을 입출력과 함께 기록하며, 파일 삭제나 이메일 발송 같은 파괴적 행동 전에 확인 단계를 두십시오."
          }
        },
        {
          "@type": "Question",
          "name": "여러 에이전트를 병렬로 실행할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "가능합니다. 실행마다 별도의 상태(체크포인터를 쓰면 `thread_id`도)를 부여하십시오. 병렬 실행은 하나의 Ollama 서버를 공유하므로 동시에 몇 개를 돌릴 수 있는지는 VRAM과 Ollama가 동시에 처리하는 요청 수에 달려 있습니다. 사용 중인 버전의 문서를 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 에이전트에는 어떤 하드웨어가 필요합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "모델 크기가 하드웨어를 결정합니다. Ollama의 qwen3 라이브러리 페이지는 다운로드 크기를 8b 5.2GB, 14b 9.3GB, 30b 19GB로 안내합니다. 컨텍스트 때문에 메모리 사용량은 다운로드 크기보다 큽니다. 도구를 올바르게 호출하는 가장 작은 모델로 시작하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "어떤 Ollama 모델이 도구를 호출할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama 라이브러리에서 「tools」 태그가 붙은 모델입니다. Ollama의 도구 호출 문서는 qwen3를, LangChain의 Ollama 연동 문서는 gpt-oss:20b를 언급합니다. 최신 목록은 [ollama.com/search?c=tools](https://ollama.com/search?c=tools)에서 확인하십시오. 도구를 지원하지 않으면 도구 호출은 동작하지 않습니다."
          }
        },
        {
          "@type": "Question",
          "name": "LangChain의 create_agent 대신 LangGraph를 써야 할 때는 언제입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "먼저 `langchain.agents`의 `create_agent`로 시작하십시오. LangChain은 자사 에이전트가 LangGraph 위에 구축되었다고 설명합니다. 직접 만든 노드와 엣지, 분기, 체크포인트, 사람이 개입하는 일시 정지가 필요하면 LangGraph를 직접 사용하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "LangGraph와 LangChain은 같은 것입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아닙니다. LangGraph는 독립된 저수준 오케스트레이션 프레임워크이며 공식 문서는 LangChain이 필요하지 않다고 밝힙니다. LangChain 에이전트는 LangGraph 위에 구축되며 둘은 모델과 도구 연동을 공유합니다."
          }
        },
        {
          "@type": "Question",
          "name": "오래된 코드가 langgraph.prebuilt.create_react_agent를 쓰는 이유는 무엇입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LangChain 1.0 이전에는 권장 방식이었습니다. LangChain v1 마이그레이션 가이드는 이제 `langchain.agents.create_agent`를 권장하고, `prompt` 인자를 `system_prompt`로 바꾸었으며, 이전 함수를 `langchain-classic`으로 옮겼습니다."
          }
        },
        {
          "@type": "Question",
          "name": "에이전트가 이전 단계를 잊는 이유는 무엇입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama의 기본 컨텍스트 창은 VRAM에 따라 달라집니다: 24GiB 미만 4k 토큰, 24GiB 이상 32k, 48GiB 이상 256k(docs.ollama.com/context-length). 에이전트 루프는 도구 출력으로 이를 채웁니다. `ChatOllama`의 `num_ctx`를 늘리거나 도구 출력을 줄이십시오. Ollama 문서는 에이전트 같은 작업에는 최소 64000토큰의 컨텍스트를 권장합니다."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 에이전트에는 도구가 몇 개 있어야 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "적을수록 다루기 쉽습니다. 잘 설명된 소수의 도구로 시작하고, 능력이 부족할 때만 추가하며, 추가할 때마다 자신의 프롬프트로 도구 선택을 확인하십시오."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "로컬 AI 에이전트 워크플로우",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "에이전트를 위한 도구 정의",
          "description": "도구 = 에이전트가 취할 수 있는 행동. 예: file_read, web_search, calculator, API 호출."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "LangGraph로 추론 루프 구축",
          "description": "에이전트가 상태를 관찰하고, 다음 행동을 추론하고, 도구를 실행하며, 목표를 달성할 때까지 반복합니다."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "샌드박싱을 적용해 배포",
          "description": "Docker 컨테이너에서 에이전트를 실행하십시오. 파일/네트워크 접근을 제한하십시오. 안전과 감사를 위해 모든 도구 호출을 로깅하십시오."
        }
      ]
    }
  }
};
