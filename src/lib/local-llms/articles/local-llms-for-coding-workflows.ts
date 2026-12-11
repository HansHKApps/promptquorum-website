// Refreshed 2026-12-11 (full-depth refresh). Facts: Ollama library pages, Qwen3-Coder model card, GitHub API (last update dates), tool docs.
import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "freshness_tier": "monthly",
    "next_refresh_due": "2027-01-15",
    "last_full_refresh": "2026-12-11",
    "next_seo_review_due": "2027-01-15",
    "last_seo_review": "2026-12-11",
    "current_models_mentioned": [
      "Qwen3-Coder 30B-A3B",
      "gpt-oss 20B",
      "Devstral Small 2 24B"
    ],
    "current_benchmarks_used": [],
    "current_hardware_mentioned": [],
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-en.webp",
    "title": "Local LLMs for Coding 2026: Models, Editors & Workflows",
    "seoTitle": "Local LLMs for Coding 2026: Models, Editors & Workflows",
    "intro": "A local coding assistant is a model that runs on your own computer plus an editor tool that sends it your code and prompts. This guide lists coding models available in Ollama, shows how to connect Continue, Cline and Aider, says which of these tools still receive updates, and covers prompts for code generation, review and tests. It carries no benchmark scores, because we ran none.",
    "metaDescription": "Local LLMs for coding: models in Ollama, setup with Continue, Cline and Aider, last update per tool, plus prompts for code generation, review and tests.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**A local coding setup combines a coding-capable model served by Ollama with an editor tool such as Continue or Cline, and it needs a context window you set on purpose. Check each tool’s last update before you build on it: Aider has had no update since May 22, 2026, and Roo Code was shut down on May 15, 2026.**",
    "audience": "Developers setting up a local coding assistant with Ollama",
    "readTime": "9 min read",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Which Models Can You Run for Coding?",
        "anchor": "#best-models"
      },
      {
        "label": "Local Setup With Ollama",
        "anchor": "#local-setup"
      },
      {
        "label": "Editor Integration With Continue",
        "anchor": "#ide-integration"
      },
      {
        "label": "Agent Tools and Their Update Status",
        "anchor": "#agent-tools"
      },
      {
        "label": "Code Generation",
        "anchor": "#code-generation"
      },
      {
        "label": "Code Review",
        "anchor": "#code-review"
      },
      {
        "label": "Test Generation",
        "anchor": "#test-generation"
      },
      {
        "label": "Common Mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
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
        "callouts": [
          {
            "type": "warning",
            "text": "Warning: Aider has had no update since May 22, 2026 (more than six months), so it may be unmaintained; check its repository before relying on it. Roo Code’s repository was archived by its owner on May 15, 2026, and its README states that the extension was shut down."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "A local coding setup pairs a coding-capable model served by Ollama with an editor tool such as Continue or Cline, with the context window set on purpose and each tool’s last update checked."
          },
          {
            "type": "plain-terms",
            "text": "In everyday terms: you run an AI model on your own computer and let a plug-in in your editor talk to it. It can draft code, review it and write tests, but you still review the result, and you should check that the plug-in itself is still being maintained."
          }
        ],
        "items": [
          "**Models:** Ollama’s library lists Qwen3-Coder 30B (19 GB download, 256K context), gpt-oss 20B (14 GB, 128K) and Devstral Small 2 24B (15 GB, 384K). Download size is not the memory you need while the model runs.",
          "**Tools:** Continue, Cline, Kilo Code and OpenCode were updated in the last few days before this check (Dec 9, 2026 to Dec 11, 2026). Aider has had no update since May 22, 2026; Roo Code was shut down on May 15, 2026.",
          "**Context:** agent tools send file contents and history with every request. Set `OLLAMA_CONTEXT_LENGTH` and confirm the allocated size with `ollama ps`.",
          "**Privacy:** prompts go to the Ollama server on your machine, but an editor extension can have its own cloud features or telemetry. Check each tool’s settings before you use proprietary code.",
          "**Review:** treat generated code like any contribution: read it, run the tests, and do not merge it unread. This page publishes no benchmark scores of its own."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "Which Models Can You Run Locally for Coding?",
        "content": [
          "**Ollama’s library lists several coding-capable models that run locally; the three below are the ones this page checked against their library pages.** All three list tool-calling support, which agent tools such as Cline use.",
          "This page does not rank them. We ran no benchmark, and earlier SWE-bench and HumanEval figures were removed because they were not tied to a dated primary source. Choose the largest model that fits your memory with the context you need, then test it on a real task from your own repository."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Note: “Download” is the file size shown on Ollama’s library page, not the memory needed at run time. Larger context windows use more memory (Ollama’s context-length docs). Licences are taken from the Hugging Face model cards (Qwen3-Coder-30B-A3B-Instruct, gpt-oss, Devstral Small 2), not from Ollama’s library pages. Apache-2.0 permits use, modification and distribution under its conditions, so read the licence text for your case."
          }
        ],
        "rows": [
          {
            "Model": "Qwen3-Coder 30B-A3B",
            "Ollama tag": "`qwen3-coder:30b`",
            "Download": "19 GB",
            "Context": "256K",
            "Licence": "Apache-2.0"
          },
          {
            "Model": "gpt-oss 20B",
            "Ollama tag": "`gpt-oss:20b`",
            "Download": "14 GB",
            "Context": "128K",
            "Licence": "Apache-2.0"
          },
          {
            "Model": "Devstral Small 2 (24B)",
            "Ollama tag": "`devstral-small-2:24b`",
            "Download": "15 GB",
            "Context": "384K",
            "Licence": "Apache-2.0"
          }
        ],
        "columns": [
          "Model",
          "Ollama tag",
          "Download",
          "Context",
          "Licence"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "How Do You Run a Coding Model With Ollama?",
        "content": [
          "**Pull a model, start the server with a context length you choose, and check the result with `ollama ps`.** Ollama’s docs say its default context depends on VRAM (4k under 24 GiB, 32k from 24 to 48 GiB, 256k from 48 GiB) and that `OLLAMA_CONTEXT_LENGTH` changes it; Aider’s docs describe a 2k default, so the sources conflict and you should verify the real value.",
          "If you use the Ollama desktop app, set the context length with the slider in its settings instead of `ollama serve`. On Windows, set the environment variable with `setx` and restart the shell. Install steps are in [how to install Ollama](/local-llms/how-to-install-ollama)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Warning: do not bind the server to `0.0.0.0` or open its port unless you add protection. Ollama’s local API does not require authentication ([Ollama docs](https://docs.ollama.com/api/authentication)), so anyone who can reach the port can use your model; use a firewall or an authenticating reverse proxy."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "How Do You Connect Continue to Ollama?",
        "content": [
          "**Add an Ollama model to Continue’s `config.yaml` with `provider: ollama` and the model tag.** Continue’s configuration reference lists the roles `chat`, `autocomplete`, `embed`, `rerank`, `edit`, `apply` and `summarize`; the default roles are `chat`, `edit`, `apply` and `summarize`.",
          "For tab autocomplete, give a model the `autocomplete` role only if its model card says it supports fill-in-the-middle; this page did not verify that for the models above. Setup details for Cursor and VS Code are in [local LLMs with VS Code and Cursor](/local-llms/local-llms-with-vscode-cursor)."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "Which Agent Tools Still Receive Updates?",
        "content": [
          "**Continue, Cline, Kilo Code and OpenCode had updates within the last week before this check; Aider and Roo Code did not.** The date is the newer of the latest GitHub release and the last push, read from the GitHub API on Dec 11, 2026. Aider’s latest release, v0.86.0, is dated Aug 9, 2025.",
          "Stale means no upstream update for more than three months; Aider and Roo Code are both past six months."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Warning: Aider has had no update since May 22, 2026 (more than six months), so it may be unmaintained; check its repository before relying on it. Roo Code’s repository was archived by its owner on May 15, 2026, and its README states that the extension was shut down."
          }
        ],
        "rows": [
          {
            "Tool": "[Continue](https://github.com/continuedev/continue)",
            "Last upstream update": "Dec 9, 2026",
            "Status": "Active; Apache-2.0"
          },
          {
            "Tool": "[Cline](https://github.com/cline/cline)",
            "Last upstream update": "Dec 11, 2026",
            "Status": "Active; Apache-2.0"
          },
          {
            "Tool": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "Last upstream update": "Dec 11, 2026",
            "Status": "Active; MIT"
          },
          {
            "Tool": "[OpenCode](https://github.com/anomalyco/opencode)",
            "Last upstream update": "Dec 11, 2026",
            "Status": "Active; MIT"
          },
          {
            "Tool": "[Aider](https://github.com/Aider-AI/aider)",
            "Last upstream update": "May 22, 2026",
            "Status": "Warning: no update for 6+ months"
          },
          {
            "Tool": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Last upstream update": "May 15, 2026",
            "Status": "Archived; extension shut down"
          }
        ],
        "columns": [
          "Tool",
          "Last upstream update",
          "Status"
        ],
        "items": [
          "**Cline:** in Cline’s settings choose the Ollama provider, set the base URL to `http://localhost:11434` and pick the model. Its docs suggest enabling “Use Compact Prompt”, keeping tasks focused and starting a new task when the context grows.",
          "**Aider (see the warning above):** export `OLLAMA_API_BASE=http://127.0.0.1:11434`, then run `aider --model ollama_chat/qwen3-coder:30b`. Its docs recommend the `ollama_chat/` prefix and a larger context set on the Ollama side.",
          "**Roo Code:** its README names ZooCode, a community fork, and Cline as alternatives. This page has not reviewed ZooCode."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "How Do You Generate Code With a Local Model?",
        "content": [
          "**Give the model the signature, types, a docstring and an example, and say what output you want back.** Short, specific prompts with a stated output format are easier to check than open requests. For wording, sampling and templates see [prompt engineering for local models](/local-llms/prompt-engineering-for-local-models)."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Key insight: a function signature plus one example input and output tells the model more than a paragraph of prose."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "Weak prompt",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "Better prompt",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "How Do You Review Code With a Local Model?",
        "content": [
          "**Paste the diff or function and ask for specific checks: bugs, error handling, security issues, naming.** A model sees only what you give it, so include the surrounding types and the intended behaviour."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Warning: a model reviewing a snippet cannot see your whole system. Use it as an extra pair of eyes next to linters, tests and human review, not instead of them."
          }
        ],
        "items": [
          "Prompt: “Review this function for bugs, unhandled errors and security issues. List each finding with the line and a fix.”",
          "Ask for findings as a list so you can check each one against the code.",
          "Verify every suggested change yourself; models can report problems that do not exist."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "How Do You Generate Tests With a Local Model?",
        "content": [
          "**Give the function and ask for tests in your framework, naming the cases you want: normal, edge and error cases.** Run the generated tests, and read them: a test that always passes proves nothing. Example request: “Write pytest tests for this function: three normal cases, three edge cases, two error cases.”"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "Best practice: run the tests before and after changing the code, and check that at least one generated test fails when you break the function on purpose."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "What Are Common Mistakes With Local Coding Setups?",
        "items": [
          "**Building on an unmaintained tool.** Check the last upstream update before you adopt a tool; Aider and Roo Code are flagged above.",
          "**Using the default context for agent work.** Agents send many files; set `OLLAMA_CONTEXT_LENGTH` and check `ollama ps`.",
          "**Merging generated code unread.** Review it and run the tests.",
          "**Assuming privacy from the model alone.** The model runs locally, but extensions, telemetry or cloud options in the editor tool may still send data; check the settings.",
          "**Exposing Ollama to the network.** Ollama’s local API does not require authentication; keep it on localhost or add protection."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which local LLM should I use for coding?",
            "a": "Ollama’s library lists Qwen3-Coder 30B, gpt-oss 20B and Devstral Small 2 24B as local options (see the table above). This page does not rank them because it ran no benchmarks. Pick the largest one that fits your memory with the context you need, and test it on a real task from your own repository."
          },
          {
            "q": "Which editor tool should I use with Ollama?",
            "a": "Continue, Cline, Kilo Code and OpenCode had updates within the last week before this check. Continue, Cline and Aider document an Ollama setup (Continue: `provider: ollama`; Cline: the Ollama provider with `http://localhost:11434`; Aider: `ollama_chat/<model>`). Choose by workflow, such as editor extension or terminal, and check the last update date first."
          },
          {
            "q": "Is Roo Code still maintained?",
            "a": "No. Its GitHub repository was archived by the owner on May 15, 2026, and the README states that the extension was shut down. The README names ZooCode, a community fork, and Cline as alternatives."
          },
          {
            "q": "Is Aider still maintained?",
            "a": "Its last push on GitHub was May 22, 2026 and its latest release, v0.86.0, is dated Aug 9, 2025. That is more than six months without an update, so it may be unmaintained; check the repository before relying on it."
          },
          {
            "q": "How much context do coding agents need?",
            "a": "There is no single number. Agent tools send file contents and history with each request. Ollama’s default depends on VRAM (4k under 24 GiB, 32k from 24 to 48 GiB, 256k from 48 GiB), while Aider’s docs describe a 2k default, so the sources conflict. Set `OLLAMA_CONTEXT_LENGTH`, verify with `ollama ps`, and keep tasks focused as Cline’s docs advise."
          },
          {
            "q": "Does my code stay private with a local model?",
            "a": "Prompts go to the Ollama server on your own machine, so they are not sent to a model provider by that route. The editor extension can still have its own cloud features or telemetry, so read each tool’s settings and privacy documentation before you use proprietary code."
          },
          {
            "q": "Can a local model replace a cloud coding assistant?",
            "a": "It depends on the task, the model and your hardware, and this page has no benchmark comparison to settle it. A local setup avoids sending prompts to a model provider but is limited by your hardware; try it on a representative task from your repository and compare."
          },
          {
            "q": "Is it safe to expose Ollama to my network?",
            "a": "Not without protection. Ollama’s local API does not require authentication ([Ollama docs](https://docs.ollama.com/api/authentication)), and binding it to 0.0.0.0 lets anyone who can reach the port use it. Keep it on localhost, or put a firewall or an authenticating reverse proxy in front."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm) — Compare Cursor, Continue and other editor tools.",
          "[Local AI Code Review vs. CodeRabbit](/local-llms/local-ai-code-review-vs-coderabbit) — Self-hosted review pipeline compared with a SaaS review bot.",
          "[Local LLMs With VS Code and Cursor](/local-llms/local-llms-with-vscode-cursor) — Setup guide for both editors.",
          "[Prompt Engineering for Local Models](/local-llms/prompt-engineering-for-local-models) — Templates, sampling and structured output.",
          "[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) — Model comparison for coding.",
          "[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — GPU and memory requirements.",
          "[Local RAG for Code Search](/local-llms/local-rag-2026) — Search existing code by meaning.",
          "[Private Local AI for Business](/local-llms/private-local-ai-for-business) — Deployment and compliance considerations."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama API authentication](https://docs.ollama.com/api/authentication) — API authentication — the local API needs no authentication.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — model card — licence.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — model card — licence.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — tags, download sizes and context windows.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — tags, sizes and context window.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — tags, sizes, context and capabilities.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — licence, parameter counts and context length.",
          "[Ollama context length](https://docs.ollama.com/context-length) — default context by VRAM and `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — config.yaml fields and roles.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — Ollama provider setup and context advice.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollama setup and the 2k context warning.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — archive banner and shutdown notice.",
          "GitHub API, read on Dec 11, 2026: latest release and last push of [continuedev/continue](https://github.com/continuedev/continue), [cline/cline](https://github.com/cline/cline), [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode), [anomalyco/opencode](https://github.com/anomalyco/opencode), [Aider-AI/aider](https://github.com/Aider-AI/aider) and [RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local LLMs for Coding 2026: Models, Editors & Workflows",
      "description": "Local LLMs for coding: models in Ollama, setup with Continue, Cline and Aider, last update per tool, plus prompts for code generation, review and tests.",
      "url": "https://www.promptquorum.com/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "en",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Local LLM coding assistant"
        },
        {
          "@type": "Thing",
          "name": "Ollama coding models"
        },
        {
          "@type": "Thing",
          "name": "Continue Ollama setup"
        },
        {
          "@type": "Thing",
          "name": "Cline Ollama setup"
        },
        {
          "@type": "Thing",
          "name": "Local code review and test generation"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers setting up a local coding assistant with Ollama"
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
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which local LLM should I use for coding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama’s library lists Qwen3-Coder 30B, gpt-oss 20B and Devstral Small 2 24B as local options (see the table above). This page does not rank them because it ran no benchmarks. Pick the largest one that fits your memory with the context you need, and test it on a real task from your own repository."
          }
        },
        {
          "@type": "Question",
          "name": "Which editor tool should I use with Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue, Cline, Kilo Code and OpenCode had updates within the last week before this check. Continue, Cline and Aider document an Ollama setup (Continue: `provider: ollama`; Cline: the Ollama provider with `http://localhost:11434`; Aider: `ollama_chat/<model>`). Choose by workflow, such as editor extension or terminal, and check the last update date first."
          }
        },
        {
          "@type": "Question",
          "name": "Is Roo Code still maintained?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Its GitHub repository was archived by the owner on May 15, 2026, and the README states that the extension was shut down. The README names ZooCode, a community fork, and Cline as alternatives."
          }
        },
        {
          "@type": "Question",
          "name": "Is Aider still maintained?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Its last push on GitHub was May 22, 2026 and its latest release, v0.86.0, is dated Aug 9, 2025. That is more than six months without an update, so it may be unmaintained; check the repository before relying on it."
          }
        },
        {
          "@type": "Question",
          "name": "How much context do coding agents need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no single number. Agent tools send file contents and history with each request. Ollama’s default depends on VRAM (4k under 24 GiB, 32k from 24 to 48 GiB, 256k from 48 GiB), while Aider’s docs describe a 2k default, so the sources conflict. Set `OLLAMA_CONTEXT_LENGTH`, verify with `ollama ps`, and keep tasks focused as Cline’s docs advise."
          }
        },
        {
          "@type": "Question",
          "name": "Does my code stay private with a local model?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Prompts go to the Ollama server on your own machine, so they are not sent to a model provider by that route. The editor extension can still have its own cloud features or telemetry, so read each tool’s settings and privacy documentation before you use proprietary code."
          }
        },
        {
          "@type": "Question",
          "name": "Can a local model replace a cloud coding assistant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the task, the model and your hardware, and this page has no benchmark comparison to settle it. A local setup avoids sending prompts to a model provider but is limited by your hardware; try it on a representative task from your repository and compare."
          }
        },
        {
          "@type": "Question",
          "name": "Is it safe to expose Ollama to my network?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not without protection. Ollama’s local API does not require authentication ([Ollama docs](https://docs.ollama.com/api/authentication)), and binding it to 0.0.0.0 lets anyone who can reach the port use it. Keep it on localhost, or put a firewall or an authenticating reverse proxy in front."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Run a Local Coding Model With Ollama and Continue",
      "inLanguage": "en",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Download a coding model",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Start Ollama with a larger context window",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Check the allocated context and GPU use",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Add the model to Continue’s config.yaml",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  de: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-de.webp",
    "title": "Lokale LLMs zum Programmieren 2026: Modelle, Editoren",
    "seoTitle": "Lokale LLMs zum Programmieren 2026: Modelle, Editoren",
    "intro": "Ein lokaler Coding-Assistent besteht aus einem Modell, das auf Ihrem eigenen Rechner läuft, und einem Editor-Tool, das ihm Ihren Code und Ihre Prompts schickt. Dieser Leitfaden listet Coding-Modelle in Ollama auf, zeigt, wie Sie Continue, Cline und Aider anbinden, sagt, welche dieser Tools noch Updates erhalten, und behandelt Prompts für Codegenerierung, Review und Tests. Benchmark-Werte enthält er keine, weil wir keine gemessen haben.",
    "metaDescription": "Lokale LLMs zum Programmieren: Modelle in Ollama, Einrichtung mit Continue, Cline, Aider, letztes Update je Tool, Prompts für Code, Review und Tests.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Ein lokales Coding-Setup kombiniert ein von Ollama bereitgestelltes, codefähiges Modell mit einem Editor-Tool wie Continue oder Cline und braucht ein bewusst gesetztes Kontextfenster. Prüfen Sie das letzte Update jedes Tools, bevor Sie darauf aufbauen: Aider hat seit 22. Mai 2026 kein Update erhalten, und Roo Code wurde am 15. Mai 2026 eingestellt.**",
    "audience": "Entwicklerinnen und Entwickler, die einen lokalen Coding-Assistenten mit Ollama einrichten",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Welche Modelle laufen lokal zum Programmieren?",
        "anchor": "#best-models"
      },
      {
        "label": "Lokale Einrichtung mit Ollama",
        "anchor": "#local-setup"
      },
      {
        "label": "Editor-Anbindung mit Continue",
        "anchor": "#ide-integration"
      },
      {
        "label": "Agenten-Tools und ihr Update-Status",
        "anchor": "#agent-tools"
      },
      {
        "label": "Codegenerierung",
        "anchor": "#code-generation"
      },
      {
        "label": "Code-Review",
        "anchor": "#code-review"
      },
      {
        "label": "Testgenerierung",
        "anchor": "#test-generation"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Weiterführende Artikel",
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
        "callouts": [
          {
            "type": "warning",
            "text": "Warnung: Aider hat seit 22. Mai 2026 kein Update erhalten (mehr als sechs Monate) und wird möglicherweise nicht mehr gepflegt; prüfen Sie das Repository, bevor Sie sich darauf verlassen. Das Repository von Roo Code wurde vom Eigentümer am 15. Mai 2026 archiviert, und laut README wurde die Erweiterung eingestellt."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ein lokales Coding-Setup kombiniert ein von Ollama bereitgestelltes, codefähiges Modell mit einem Editor-Tool wie Continue oder Cline, mit bewusst gesetztem Kontextfenster und geprüftem letztem Update jedes Tools."
          },
          {
            "type": "plain-terms",
            "text": "Einfach gesagt: Sie betreiben ein KI-Modell auf Ihrem eigenen Rechner, und ein Plug-in im Editor spricht mit ihm. Es kann Code entwerfen, prüfen und Tests schreiben, doch das Ergebnis prüfen weiterhin Sie, und Sie sollten kontrollieren, ob das Plug-in selbst noch gepflegt wird."
          }
        ],
        "items": [
          "**Modelle:** Die Ollama-Bibliothek listet Qwen3-Coder 30B (19 GB Download, 256K Kontext), gpt-oss 20B (14 GB, 128K) und Devstral Small 2 24B (15 GB, 384K). Die Download-Größe ist nicht der Speicher, den Sie während des Betriebs brauchen.",
          "**Tools:** Continue, Cline, Kilo Code und OpenCode wurden in den Tagen vor dieser Prüfung aktualisiert (9. Dez. 2026 bis 11. Dez. 2026). Aider hat seit 22. Mai 2026 kein Update erhalten; Roo Code wurde am 15. Mai 2026 eingestellt.",
          "**Kontext:** Agenten-Tools senden mit jeder Anfrage Dateiinhalte und Verlauf. Setzen Sie `OLLAMA_CONTEXT_LENGTH` und bestätigen Sie die zugewiesene Größe mit `ollama ps`.",
          "**Datenschutz:** Prompts gehen an den Ollama-Server auf Ihrem Rechner, aber eine Editor-Erweiterung kann eigene Cloud-Funktionen oder Telemetrie haben. Prüfen Sie die Einstellungen jedes Tools, bevor Sie proprietären Code verwenden.",
          "**Review:** Behandeln Sie generierten Code wie jeden Beitrag: lesen, Tests ausführen, nicht ungelesen übernehmen. Diese Seite veröffentlicht keine eigenen Benchmark-Werte."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "Welche Modelle laufen lokal zum Programmieren?",
        "content": [
          "**Die Ollama-Bibliothek listet mehrere codefähige Modelle, die lokal laufen; die drei unten hat diese Seite anhand ihrer Bibliotheksseiten geprüft.** Alle drei nennen Tool-Calling-Unterstützung, die Agenten-Tools wie Cline nutzen.",
          "Diese Seite erstellt keine Rangliste. Wir haben keinen Benchmark ausgeführt, und frühere SWE-bench- und HumanEval-Werte wurden entfernt, weil sie nicht an eine datierte Primärquelle gebunden waren. Wählen Sie das größte Modell, das mit dem benötigten Kontext in Ihren Speicher passt, und testen Sie es an einer realen Aufgabe aus Ihrem eigenen Repository."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Hinweis: „Download“ ist die auf der Ollama-Bibliotheksseite angegebene Dateigröße, nicht der Speicherbedarf im Betrieb. Größere Kontextfenster brauchen mehr Speicher (Ollama-Doku zur Kontextlänge). Lizenzen stammen aus den Hugging-Face-Modellkarten, nicht von den Ollama-Bibliotheksseiten. Apache-2.0 erlaubt Nutzung, Änderung und Weitergabe unter seinen Bedingungen, lesen Sie daher den Lizenztext für Ihren Fall."
          }
        ],
        "rows": [
          {
            "Modell": "Qwen3-Coder 30B-A3B",
            "Ollama-Tag": "`qwen3-coder:30b`",
            "Download": "19 GB",
            "Kontext": "256K",
            "Lizenz": "Apache-2.0"
          },
          {
            "Modell": "gpt-oss 20B",
            "Ollama-Tag": "`gpt-oss:20b`",
            "Download": "14 GB",
            "Kontext": "128K",
            "Lizenz": "Apache-2.0"
          },
          {
            "Modell": "Devstral Small 2 (24B)",
            "Ollama-Tag": "`devstral-small-2:24b`",
            "Download": "15 GB",
            "Kontext": "384K",
            "Lizenz": "Apache-2.0"
          }
        ],
        "columns": [
          "Modell",
          "Ollama-Tag",
          "Download",
          "Kontext",
          "Lizenz"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "Wie betreiben Sie ein Coding-Modell mit Ollama?",
        "content": [
          "**Laden Sie ein Modell, starten Sie den Server mit einer selbst gewählten Kontextlänge und prüfen Sie das Ergebnis mit `ollama ps`.** Laut Ollama-Doku hängt der Standardkontext vom VRAM ab (4k unter 24 GiB, 32k ab 24 bis 48 GiB, 256k ab 48 GiB), und `OLLAMA_CONTEXT_LENGTH` ändert ihn; die Aider-Doku beschreibt einen 2k-Standard, die Quellen widersprechen sich also, und Sie sollten den tatsächlichen Wert prüfen.",
          "Nutzen Sie die Ollama-Desktop-App, stellen Sie die Kontextlänge mit dem Schieberegler in den Einstellungen statt mit `ollama serve` ein. Unter Windows setzen Sie die Umgebungsvariable mit `setx` und starten die Shell neu. Installationsschritte stehen in [Ollama installieren](/de/local-llms/how-to-install-ollama)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Warnung: Binden Sie den Server nicht an `0.0.0.0` und öffnen Sie seinen Port nicht ohne zusätzlichen Schutz. Die lokale Ollama-API verlangt keine Authentifizierung ([Ollama-Doku](https://docs.ollama.com/api/authentication)), jeder, der den Port erreicht, kann Ihr Modell nutzen; verwenden Sie eine Firewall oder einen authentifizierenden Reverse-Proxy."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "Wie verbinden Sie Continue mit Ollama?",
        "content": [
          "**Fügen Sie der `config.yaml` von Continue ein Ollama-Modell mit `provider: ollama` und dem Modell-Tag hinzu.** Die Konfigurationsreferenz von Continue nennt die Rollen `chat`, `autocomplete`, `embed`, `rerank`, `edit`, `apply` und `summarize`; die Standardrollen sind `chat`, `edit`, `apply` und `summarize`.",
          "Für Tab-Autovervollständigung geben Sie einem Modell die Rolle `autocomplete` nur, wenn seine Modellkarte Fill-in-the-Middle unterstützt; diese Seite hat das für die obigen Modelle nicht geprüft. Details zu Cursor und VS Code stehen in [lokale LLMs mit VS Code und Cursor](/de/local-llms/local-llms-with-vscode-cursor)."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "Welche Agenten-Tools erhalten noch Updates?",
        "content": [
          "**Continue, Cline, Kilo Code und OpenCode hatten in der Woche vor dieser Prüfung Updates; Aider und Roo Code nicht.** Das Datum ist das neuere von letztem GitHub-Release und letztem Push, gelesen über die GitHub-API am 11. Dez. 2026. Das letzte Aider-Release v0.86.0 stammt vom 9. Aug. 2025.",
          "Veraltet heißt: kein Upstream-Update seit mehr als drei Monaten; Aider und Roo Code liegen beide über sechs Monaten."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Warnung: Aider hat seit 22. Mai 2026 kein Update erhalten (mehr als sechs Monate) und wird möglicherweise nicht mehr gepflegt; prüfen Sie das Repository, bevor Sie sich darauf verlassen. Das Repository von Roo Code wurde vom Eigentümer am 15. Mai 2026 archiviert, und laut README wurde die Erweiterung eingestellt."
          }
        ],
        "rows": [
          {
            "Tool": "[Continue](https://github.com/continuedev/continue)",
            "Letztes Upstream-Update": "9. Dez. 2026",
            "Status": "Aktiv; Apache-2.0"
          },
          {
            "Tool": "[Cline](https://github.com/cline/cline)",
            "Letztes Upstream-Update": "11. Dez. 2026",
            "Status": "Aktiv; Apache-2.0"
          },
          {
            "Tool": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "Letztes Upstream-Update": "11. Dez. 2026",
            "Status": "Aktiv; MIT"
          },
          {
            "Tool": "[OpenCode](https://github.com/anomalyco/opencode)",
            "Letztes Upstream-Update": "11. Dez. 2026",
            "Status": "Aktiv; MIT"
          },
          {
            "Tool": "[Aider](https://github.com/Aider-AI/aider)",
            "Letztes Upstream-Update": "22. Mai 2026",
            "Status": "Warnung: 6+ Monate ohne Update"
          },
          {
            "Tool": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Letztes Upstream-Update": "15. Mai 2026",
            "Status": "Archiviert; Erweiterung eingestellt"
          }
        ],
        "columns": [
          "Tool",
          "Letztes Upstream-Update",
          "Status"
        ],
        "items": [
          "**Cline:** Wählen Sie in den Cline-Einstellungen den Ollama-Anbieter, setzen Sie die Basis-URL auf `http://localhost:11434` und wählen Sie das Modell. Die Doku empfiehlt, „Use Compact Prompt“ zu aktivieren, Aufgaben fokussiert zu halten und bei wachsendem Kontext eine neue Aufgabe zu beginnen.",
          "**Aider (siehe Warnung oben):** Exportieren Sie `OLLAMA_API_BASE=http://127.0.0.1:11434` und starten Sie `aider --model ollama_chat/qwen3-coder:30b`. Die Doku empfiehlt das Präfix `ollama_chat/` und einen größeren Kontext auf Ollama-Seite.",
          "**Roo Code:** Das README nennt ZooCode, einen Community-Fork, und Cline als Alternativen. ZooCode hat diese Seite nicht geprüft."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "Wie generieren Sie Code mit einem lokalen Modell?",
        "content": [
          "**Geben Sie dem Modell Signatur, Typen, Docstring und ein Beispiel und sagen Sie, welche Ausgabe Sie zurückwollen.** Kurze, konkrete Prompts mit angegebenem Ausgabeformat lassen sich leichter prüfen als offene Anfragen. Zu Formulierung, Sampling und Templates siehe [Prompt Engineering für lokale Modelle](/de/local-llms/prompt-engineering-for-local-models)."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Wichtig: Eine Funktionssignatur samt einem Beispiel für Ein- und Ausgabe sagt dem Modell mehr als ein Absatz Fließtext."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "Schwacher Prompt",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "Besserer Prompt",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "Wie prüfen Sie Code mit einem lokalen Modell?",
        "content": [
          "**Fügen Sie den Diff oder die Funktion ein und bitten Sie um konkrete Prüfungen: Fehler, Fehlerbehandlung, Sicherheitsprobleme, Benennung.** Ein Modell sieht nur, was Sie ihm geben; nehmen Sie daher umgebende Typen und das beabsichtigte Verhalten auf."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Warnung: Ein Modell, das ein Snippet prüft, sieht nicht Ihr gesamtes System. Nutzen Sie es als zusätzliches Augenpaar neben Lintern, Tests und menschlichem Review, nicht stattdessen."
          }
        ],
        "items": [
          "Prompt: „Prüfe diese Funktion auf Fehler, unbehandelte Fehlerfälle und Sicherheitsprobleme. Nenne jeden Befund mit Zeile und Korrektur.“",
          "Lassen Sie die Befunde als Liste ausgeben, damit Sie jeden einzelnen am Code prüfen können.",
          "Prüfen Sie jede vorgeschlagene Änderung selbst; Modelle können Probleme melden, die es nicht gibt."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "Wie generieren Sie Tests mit einem lokalen Modell?",
        "content": [
          "**Geben Sie die Funktion und bitten Sie um Tests in Ihrem Framework, mit benannten Fällen: normale Fälle, Grenzfälle und Fehlerfälle.** Führen Sie die generierten Tests aus und lesen Sie sie: Ein Test, der immer besteht, beweist nichts. Beispielanfrage: „Schreibe pytest-Tests für diese Funktion: drei normale Fälle, drei Grenzfälle, zwei Fehlerfälle.“"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "Bewährte Praxis: Führen Sie die Tests vor und nach der Codeänderung aus und prüfen Sie, dass mindestens ein generierter Test fehlschlägt, wenn Sie die Funktion absichtlich kaputt machen."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Welche Fehler passieren bei lokalen Coding-Setups häufig?",
        "items": [
          "**Auf ein nicht gepflegtes Tool aufbauen.** Prüfen Sie das letzte Upstream-Update, bevor Sie ein Tool einsetzen; Aider und Roo Code sind oben markiert.",
          "**Den Standardkontext bei Agenten-Arbeit belassen.** Agenten senden viele Dateien; setzen Sie `OLLAMA_CONTEXT_LENGTH` und prüfen Sie `ollama ps`.",
          "**Generierten Code ungelesen übernehmen.** Prüfen Sie ihn und führen Sie die Tests aus.",
          "**Datenschutz allein vom Modell ableiten.** Das Modell läuft lokal, doch Erweiterungen, Telemetrie oder Cloud-Optionen im Editor-Tool können weiterhin Daten senden; prüfen Sie die Einstellungen.",
          "**Ollama im Netzwerk freigeben.** Die lokale Ollama-API verlangt keine Authentifizierung; belassen Sie es auf localhost oder sichern Sie es ab."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welches lokale LLM sollte ich zum Programmieren nutzen?",
            "a": "Die Ollama-Bibliothek listet Qwen3-Coder 30B, gpt-oss 20B und Devstral Small 2 24B als lokale Optionen (siehe Tabelle oben). Diese Seite erstellt keine Rangliste, weil sie keine Benchmarks ausgeführt hat. Wählen Sie das größte Modell, das mit dem benötigten Kontext in Ihren Speicher passt, und testen Sie es an einer realen Aufgabe aus Ihrem Repository."
          },
          {
            "q": "Welches Editor-Tool sollte ich mit Ollama nutzen?",
            "a": "Continue, Cline, Kilo Code und OpenCode hatten in der Woche vor dieser Prüfung Updates. Continue, Cline und Aider dokumentieren eine Ollama-Einrichtung (Continue: `provider: ollama`; Cline: Ollama-Anbieter mit `http://localhost:11434`; Aider: `ollama_chat/<model>`). Wählen Sie nach Arbeitsweise, etwa Editor-Erweiterung oder Terminal, und prüfen Sie zuerst das Datum des letzten Updates."
          },
          {
            "q": "Wird Roo Code noch gepflegt?",
            "a": "Nein. Das GitHub-Repository wurde vom Eigentümer am 15. Mai 2026 archiviert, und laut README wurde die Erweiterung eingestellt. Das README nennt ZooCode, einen Community-Fork, und Cline als Alternativen."
          },
          {
            "q": "Wird Aider noch gepflegt?",
            "a": "Der letzte Push auf GitHub war am 22. Mai 2026, und das letzte Release v0.86.0 stammt vom 9. Aug. 2025. Das sind mehr als sechs Monate ohne Update, das Projekt wird daher möglicherweise nicht mehr gepflegt; prüfen Sie das Repository, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Wie viel Kontext brauchen Coding-Agenten?",
            "a": "Es gibt keine einzelne Zahl. Agenten-Tools senden mit jeder Anfrage Dateiinhalte und Verlauf. Ollamas Standard hängt vom VRAM ab (4k unter 24 GiB, 32k ab 24 bis 48 GiB, 256k ab 48 GiB), die Aider-Doku beschreibt dagegen einen 2k-Standard; die Quellen widersprechen sich. Setzen Sie `OLLAMA_CONTEXT_LENGTH`, prüfen Sie mit `ollama ps` und halten Sie Aufgaben fokussiert, wie die Cline-Doku rät."
          },
          {
            "q": "Bleibt mein Code mit einem lokalen Modell privat?",
            "a": "Prompts gehen an den Ollama-Server auf Ihrem eigenen Rechner und werden auf diesem Weg nicht an einen Modellanbieter geschickt. Die Editor-Erweiterung kann dennoch eigene Cloud-Funktionen oder Telemetrie haben; lesen Sie die Einstellungen und Datenschutzhinweise jedes Tools, bevor Sie proprietären Code verwenden."
          },
          {
            "q": "Kann ein lokales Modell einen Cloud-Coding-Assistenten ersetzen?",
            "a": "Das hängt von Aufgabe, Modell und Hardware ab, und diese Seite hat keinen Benchmark-Vergleich, der es klärt. Ein lokales Setup vermeidet das Senden von Prompts an einen Modellanbieter, ist aber durch Ihre Hardware begrenzt; probieren Sie es an einer repräsentativen Aufgabe aus Ihrem Repository und vergleichen Sie."
          },
          {
            "q": "Ist es sicher, Ollama im Netzwerk freizugeben?",
            "a": "Nicht ohne Schutz. Die lokale Ollama-API verlangt keine Authentifizierung ([Ollama-Doku](https://docs.ollama.com/api/authentication)), und bei Bindung an 0.0.0.0 kann jeder, der den Port erreicht, es nutzen. Belassen Sie es auf localhost oder schalten Sie eine Firewall oder einen authentifizierenden Reverse-Proxy davor."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Bester KI-Coding-Assistent für lokale LLMs](/de/local-llms/best-ai-coding-assistant-local-llm) — Cursor, Continue und weitere Editor-Tools im Vergleich.",
          "[Lokales KI-Code-Review vs. CodeRabbit](/de/local-llms/local-ai-code-review-vs-coderabbit) — Selbst gehostete Review-Pipeline im Vergleich zu einem SaaS-Review-Bot.",
          "[Lokale LLMs mit VS Code und Cursor](/de/local-llms/local-llms-with-vscode-cursor) — Einrichtungsanleitung für beide Editoren.",
          "[Prompt Engineering für lokale Modelle](/de/local-llms/prompt-engineering-for-local-models) — Templates, Sampling und strukturierte Ausgabe.",
          "[Beste lokale LLMs zum Programmieren](/de/local-llms/best-local-llms-for-coding) — Modellvergleich für Coding.",
          "[Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) — GPU- und Speicheranforderungen.",
          "[Lokales RAG für die Codesuche](/de/local-llms/local-rag-2026) — Vorhandenen Code nach Bedeutung durchsuchen.",
          "[Private lokale KI für Unternehmen](/de/local-llms/private-local-ai-for-business) — Hinweise zu Betrieb und Compliance."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Ollama: API-Authentifizierung](https://docs.ollama.com/api/authentication) — API-Authentifizierung — die lokale API braucht keine Authentifizierung.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — Modellkarte — Lizenz.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — Modellkarte — Lizenz.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — Tags, Download-Größen und Kontextfenster.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — Tags, Größen und Kontextfenster.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — Tags, Größen, Kontext und Fähigkeiten.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — Lizenz, Parameterzahlen und Kontextlänge.",
          "[Ollama context length](https://docs.ollama.com/context-length) — Standardkontext nach VRAM und `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — config.yaml-Felder und Rollen.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — Einrichtung des Ollama-Anbieters und Kontext-Hinweise.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollama-Einrichtung und Warnung zum 2k-Kontext.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — Archiv-Banner und Einstellungshinweis.",
          "GitHub-API, gelesen am 11. Dez. 2026: letztes Release und letzter Push von [continuedev/continue](https://github.com/continuedev/continue), [cline/cline](https://github.com/cline/cline), [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode), [anomalyco/opencode](https://github.com/anomalyco/opencode), [Aider-AI/aider](https://github.com/Aider-AI/aider) und [RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Lokale LLMs zum Programmieren 2026: Modelle, Editoren",
      "description": "Lokale LLMs zum Programmieren: Modelle in Ollama, Einrichtung mit Continue, Cline, Aider, letztes Update je Tool, Prompts für Code, Review und Tests.",
      "url": "https://www.promptquorum.com/de/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "de",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Lokaler KI-Coding-Assistent"
        },
        {
          "@type": "Thing",
          "name": "Ollama-Coding-Modelle"
        },
        {
          "@type": "Thing",
          "name": "Continue-Ollama-Einrichtung"
        },
        {
          "@type": "Thing",
          "name": "Cline-Ollama-Einrichtung"
        },
        {
          "@type": "Thing",
          "name": "Lokales Code-Review und Testgenerierung"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Entwicklerinnen und Entwickler, die einen lokalen Coding-Assistenten mit Ollama einrichten"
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
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Welches lokale LLM sollte ich zum Programmieren nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Ollama-Bibliothek listet Qwen3-Coder 30B, gpt-oss 20B und Devstral Small 2 24B als lokale Optionen (siehe Tabelle oben). Diese Seite erstellt keine Rangliste, weil sie keine Benchmarks ausgeführt hat. Wählen Sie das größte Modell, das mit dem benötigten Kontext in Ihren Speicher passt, und testen Sie es an einer realen Aufgabe aus Ihrem Repository."
          }
        },
        {
          "@type": "Question",
          "name": "Welches Editor-Tool sollte ich mit Ollama nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue, Cline, Kilo Code und OpenCode hatten in der Woche vor dieser Prüfung Updates. Continue, Cline und Aider dokumentieren eine Ollama-Einrichtung (Continue: `provider: ollama`; Cline: Ollama-Anbieter mit `http://localhost:11434`; Aider: `ollama_chat/<model>`). Wählen Sie nach Arbeitsweise, etwa Editor-Erweiterung oder Terminal, und prüfen Sie zuerst das Datum des letzten Updates."
          }
        },
        {
          "@type": "Question",
          "name": "Wird Roo Code noch gepflegt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Das GitHub-Repository wurde vom Eigentümer am 15. Mai 2026 archiviert, und laut README wurde die Erweiterung eingestellt. Das README nennt ZooCode, einen Community-Fork, und Cline als Alternativen."
          }
        },
        {
          "@type": "Question",
          "name": "Wird Aider noch gepflegt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Der letzte Push auf GitHub war am 22. Mai 2026, und das letzte Release v0.86.0 stammt vom 9. Aug. 2025. Das sind mehr als sechs Monate ohne Update, das Projekt wird daher möglicherweise nicht mehr gepflegt; prüfen Sie das Repository, bevor Sie sich darauf verlassen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie viel Kontext brauchen Coding-Agenten?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es gibt keine einzelne Zahl. Agenten-Tools senden mit jeder Anfrage Dateiinhalte und Verlauf. Ollamas Standard hängt vom VRAM ab (4k unter 24 GiB, 32k ab 24 bis 48 GiB, 256k ab 48 GiB), die Aider-Doku beschreibt dagegen einen 2k-Standard; die Quellen widersprechen sich. Setzen Sie `OLLAMA_CONTEXT_LENGTH`, prüfen Sie mit `ollama ps` und halten Sie Aufgaben fokussiert, wie die Cline-Doku rät."
          }
        },
        {
          "@type": "Question",
          "name": "Bleibt mein Code mit einem lokalen Modell privat?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Prompts gehen an den Ollama-Server auf Ihrem eigenen Rechner und werden auf diesem Weg nicht an einen Modellanbieter geschickt. Die Editor-Erweiterung kann dennoch eigene Cloud-Funktionen oder Telemetrie haben; lesen Sie die Einstellungen und Datenschutzhinweise jedes Tools, bevor Sie proprietären Code verwenden."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ein lokales Modell einen Cloud-Coding-Assistenten ersetzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt von Aufgabe, Modell und Hardware ab, und diese Seite hat keinen Benchmark-Vergleich, der es klärt. Ein lokales Setup vermeidet das Senden von Prompts an einen Modellanbieter, ist aber durch Ihre Hardware begrenzt; probieren Sie es an einer repräsentativen Aufgabe aus Ihrem Repository und vergleichen Sie."
          }
        },
        {
          "@type": "Question",
          "name": "Ist es sicher, Ollama im Netzwerk freizugeben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nicht ohne Schutz. Die lokale Ollama-API verlangt keine Authentifizierung ([Ollama-Doku](https://docs.ollama.com/api/authentication)), und bei Bindung an 0.0.0.0 kann jeder, der den Port erreicht, es nutzen. Belassen Sie es auf localhost oder schalten Sie eine Firewall oder einen authentifizierenden Reverse-Proxy davor."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "So betreiben Sie ein lokales Coding-Modell mit Ollama und Continue",
      "inLanguage": "de",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Ein Coding-Modell herunterladen",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Ollama mit größerem Kontextfenster starten",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Zugewiesenen Kontext und GPU-Nutzung prüfen",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Das Modell in die config.yaml von Continue eintragen",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  fr: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-fr.webp",
    "title": "LLM locaux pour coder 2026 : modèles, éditeurs, workflows",
    "seoTitle": "LLM locaux pour coder 2026 : modèles, éditeurs, workflows",
    "intro": "Un assistant de code local, c’est un modèle qui tourne sur votre propre ordinateur et un outil d’éditeur qui lui envoie votre code et vos prompts. Ce guide liste des modèles de code disponibles dans Ollama, montre comment connecter Continue, Cline et Aider, indique lesquels de ces outils reçoivent encore des mises à jour et couvre les prompts pour la génération de code, la revue et les tests. Il ne contient aucun score de benchmark, car nous n’en avons exécuté aucun.",
    "metaDescription": "LLM locaux pour coder : modèles Ollama, configuration avec Continue, Cline et Aider, dernière mise à jour par outil, prompts de génération, revue et tests.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Une configuration de code locale associe un modèle capable de coder, servi par Ollama, à un outil d’éditeur comme Continue ou Cline, avec une fenêtre de contexte définie volontairement. Vérifiez la dernière mise à jour de chaque outil avant de vous appuyer dessus : Aider n’a reçu aucune mise à jour depuis le 22 mai 2026, et Roo Code a été arrêté le 15 mai 2026.**",
    "audience": "Développeurs qui configurent un assistant de code local avec Ollama",
    "readTime": "9 min de lecture",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Quels modèles exécuter pour coder ?",
        "anchor": "#best-models"
      },
      {
        "label": "Installation locale avec Ollama",
        "anchor": "#local-setup"
      },
      {
        "label": "Intégration à l’éditeur avec Continue",
        "anchor": "#ide-integration"
      },
      {
        "label": "Outils d’agent et état des mises à jour",
        "anchor": "#agent-tools"
      },
      {
        "label": "Génération de code",
        "anchor": "#code-generation"
      },
      {
        "label": "Revue de code",
        "anchor": "#code-review"
      },
      {
        "label": "Génération de tests",
        "anchor": "#test-generation"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Lectures complémentaires",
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
        "callouts": [
          {
            "type": "warning",
            "text": "Avertissement : Aider n’a reçu aucune mise à jour depuis le 22 mai 2026 (plus de six mois) et n’est peut-être plus maintenu ; vérifiez son dépôt avant de vous y fier. Le dépôt de Roo Code a été archivé par son propriétaire le 15 mai 2026, et son README indique que l’extension a été arrêtée."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Une configuration de code locale associe un modèle capable de coder, servi par Ollama, à un outil d’éditeur comme Continue ou Cline, avec une fenêtre de contexte définie volontairement et la dernière mise à jour de chaque outil vérifiée."
          },
          {
            "type": "plain-terms",
            "text": "En clair : vous exécutez un modèle d’IA sur votre propre ordinateur et un module de votre éditeur lui parle. Il peut rédiger du code, le relire et écrire des tests, mais vous relisez toujours le résultat, et vous devez vérifier que le module lui-même est encore maintenu."
          }
        ],
        "items": [
          "**Modèles :** la bibliothèque d’Ollama liste Qwen3-Coder 30B (téléchargement de 19 Go, contexte 256K), gpt-oss 20B (14 Go, 128K) et Devstral Small 2 24B (15 Go, 384K). La taille de téléchargement n’est pas la mémoire nécessaire pendant l’exécution.",
          "**Outils :** Continue, Cline, Kilo Code et OpenCode ont été mis à jour dans les jours précédant cette vérification (du 9 déc. 2026 au 11 déc. 2026). Aider n’a reçu aucune mise à jour depuis le 22 mai 2026 ; Roo Code a été arrêté le 15 mai 2026.",
          "**Contexte :** les outils d’agent envoient le contenu des fichiers et l’historique à chaque requête. Définissez `OLLAMA_CONTEXT_LENGTH` et confirmez la taille allouée avec `ollama ps`.",
          "**Confidentialité :** les prompts vont au serveur Ollama de votre machine, mais une extension d’éditeur peut avoir ses propres fonctions cloud ou sa télémétrie. Vérifiez les réglages de chaque outil avant d’utiliser du code propriétaire.",
          "**Relecture :** traitez le code généré comme toute contribution : lisez-le, exécutez les tests et ne le fusionnez pas sans l’avoir lu. Cette page ne publie aucun score de benchmark propre."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "Quels modèles exécuter en local pour coder ?",
        "content": [
          "**La bibliothèque d’Ollama liste plusieurs modèles capables de coder qui tournent en local ; les trois ci-dessous sont ceux que cette page a vérifiés sur leurs pages de bibliothèque.** Tous trois indiquent la prise en charge des appels d’outils, utilisés par des outils d’agent comme Cline.",
          "Cette page ne les classe pas. Nous n’avons exécuté aucun benchmark, et les anciens chiffres SWE-bench et HumanEval ont été retirés faute de source primaire datée. Choisissez le plus grand modèle qui tient dans votre mémoire avec le contexte voulu, puis testez-le sur une vraie tâche de votre propre dépôt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Remarque : « Téléchargement » est la taille de fichier affichée sur la page de bibliothèque d’Ollama, pas la mémoire nécessaire à l’exécution. Les fenêtres de contexte plus grandes consomment plus de mémoire (doc d’Ollama sur la longueur de contexte). Les licences proviennent des fiches de modèle Hugging Face (Qwen3-Coder-30B-A3B-Instruct, gpt-oss, Devstral Small 2), pas des pages de bibliothèque d’Ollama. Apache-2.0 permet l’utilisation, la modification et la distribution sous ses conditions, lisez donc le texte de la licence pour votre cas."
          }
        ],
        "rows": [
          {
            "Modèle": "Qwen3-Coder 30B-A3B",
            "Tag Ollama": "`qwen3-coder:30b`",
            "Téléchargement": "19 Go",
            "Contexte": "256K",
            "Licence": "Apache-2.0"
          },
          {
            "Modèle": "gpt-oss 20B",
            "Tag Ollama": "`gpt-oss:20b`",
            "Téléchargement": "14 Go",
            "Contexte": "128K",
            "Licence": "Apache-2.0"
          },
          {
            "Modèle": "Devstral Small 2 (24B)",
            "Tag Ollama": "`devstral-small-2:24b`",
            "Téléchargement": "15 Go",
            "Contexte": "384K",
            "Licence": "Apache-2.0"
          }
        ],
        "columns": [
          "Modèle",
          "Tag Ollama",
          "Téléchargement",
          "Contexte",
          "Licence"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "Comment exécuter un modèle de code avec Ollama ?",
        "content": [
          "**Téléchargez un modèle, démarrez le serveur avec la longueur de contexte de votre choix et vérifiez le résultat avec `ollama ps`.** La doc d’Ollama indique que son contexte par défaut dépend de la VRAM (4k sous 24 GiB, 32k de 24 à 48 GiB, 256k à partir de 48 GiB) et que `OLLAMA_CONTEXT_LENGTH` le modifie ; la doc d’Aider décrit un défaut de 2k, les sources se contredisent donc et il faut vérifier la valeur réelle.",
          "Si vous utilisez l’application de bureau Ollama, réglez la longueur de contexte avec le curseur de ses paramètres plutôt qu’avec `ollama serve`. Sous Windows, définissez la variable d’environnement avec `setx` et redémarrez le shell. Les étapes d’installation sont dans [installer Ollama](/fr/local-llms/how-to-install-ollama)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Avertissement : ne liez pas le serveur à `0.0.0.0` et n’ouvrez pas son port sans protection supplémentaire. L’API locale d’Ollama n’exige pas d’authentification ([doc Ollama](https://docs.ollama.com/api/authentication)) : toute personne qui atteint le port peut utiliser votre modèle ; utilisez un pare-feu ou un reverse proxy authentifiant."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "Comment connecter Continue à Ollama ?",
        "content": [
          "**Ajoutez un modèle Ollama au `config.yaml` de Continue avec `provider: ollama` et le tag du modèle.** La référence de configuration de Continue liste les rôles `chat`, `autocomplete`, `embed`, `rerank`, `edit`, `apply` et `summarize` ; les rôles par défaut sont `chat`, `edit`, `apply` et `summarize`.",
          "Pour l’autocomplétion par tabulation, ne donnez le rôle `autocomplete` à un modèle que si sa fiche indique la prise en charge du fill-in-the-middle ; cette page ne l’a pas vérifié pour les modèles ci-dessus. Les détails pour Cursor et VS Code sont dans [LLM locaux avec VS Code et Cursor](/fr/local-llms/local-llms-with-vscode-cursor)."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "Quels outils d’agent reçoivent encore des mises à jour ?",
        "content": [
          "**Continue, Cline, Kilo Code et OpenCode ont eu des mises à jour dans la semaine précédant cette vérification ; Aider et Roo Code non.** La date est la plus récente entre la dernière version GitHub et le dernier push, lue via l’API GitHub le 11 déc. 2026. La dernière version d’Aider, v0.86.0, date du 9 août 2025.",
          "Obsolète signifie aucune mise à jour amont depuis plus de trois mois ; Aider et Roo Code dépassent tous deux six mois."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Avertissement : Aider n’a reçu aucune mise à jour depuis le 22 mai 2026 (plus de six mois) et n’est peut-être plus maintenu ; vérifiez son dépôt avant de vous y fier. Le dépôt de Roo Code a été archivé par son propriétaire le 15 mai 2026, et son README indique que l’extension a été arrêtée."
          }
        ],
        "rows": [
          {
            "Outil": "[Continue](https://github.com/continuedev/continue)",
            "Dernière mise à jour amont": "9 déc. 2026",
            "Statut": "Actif ; Apache-2.0"
          },
          {
            "Outil": "[Cline](https://github.com/cline/cline)",
            "Dernière mise à jour amont": "11 déc. 2026",
            "Statut": "Actif ; Apache-2.0"
          },
          {
            "Outil": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "Dernière mise à jour amont": "11 déc. 2026",
            "Statut": "Actif ; MIT"
          },
          {
            "Outil": "[OpenCode](https://github.com/anomalyco/opencode)",
            "Dernière mise à jour amont": "11 déc. 2026",
            "Statut": "Actif ; MIT"
          },
          {
            "Outil": "[Aider](https://github.com/Aider-AI/aider)",
            "Dernière mise à jour amont": "22 mai 2026",
            "Statut": "Alerte : 6+ mois sans mise à jour"
          },
          {
            "Outil": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Dernière mise à jour amont": "15 mai 2026",
            "Statut": "Archivé ; extension arrêtée"
          }
        ],
        "columns": [
          "Outil",
          "Dernière mise à jour amont",
          "Statut"
        ],
        "items": [
          "**Cline :** dans les paramètres de Cline, choisissez le fournisseur Ollama, définissez l’URL de base sur `http://localhost:11434` et choisissez le modèle. Sa doc suggère d’activer « Use Compact Prompt », de garder des tâches ciblées et de démarrer une nouvelle tâche quand le contexte grandit.",
          "**Aider (voir l’avertissement ci-dessus) :** exportez `OLLAMA_API_BASE=http://127.0.0.1:11434`, puis lancez `aider --model ollama_chat/qwen3-coder:30b`. Sa doc recommande le préfixe `ollama_chat/` et un contexte plus grand côté Ollama.",
          "**Roo Code :** son README cite ZooCode, un fork communautaire, et Cline comme alternatives. Cette page n’a pas examiné ZooCode."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "Comment générer du code avec un modèle local ?",
        "content": [
          "**Donnez au modèle la signature, les types, une docstring et un exemple, et indiquez la sortie attendue.** Des prompts courts et précis avec un format de sortie indiqué sont plus faciles à vérifier que des demandes ouvertes. Pour la formulation, le sampling et les templates, voir [prompt engineering pour modèles locaux](/fr/local-llms/prompt-engineering-for-local-models)."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "À retenir : une signature de fonction avec un exemple d’entrée et de sortie en dit plus au modèle qu’un paragraphe de prose."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "Prompt faible",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "Meilleur prompt",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "Comment relire du code avec un modèle local ?",
        "content": [
          "**Collez le diff ou la fonction et demandez des vérifications précises : bogues, gestion des erreurs, problèmes de sécurité, nommage.** Un modèle ne voit que ce que vous lui donnez ; incluez donc les types voisins et le comportement attendu."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Avertissement : un modèle qui relit un extrait ne voit pas tout votre système. Utilisez-le comme une paire d’yeux supplémentaire à côté des linters, des tests et de la relecture humaine, pas à leur place."
          }
        ],
        "items": [
          "Prompt : « Relis cette fonction : bogues, erreurs non gérées, problèmes de sécurité. Liste chaque constat avec la ligne et une correction. »",
          "Demandez les constats sous forme de liste pour pouvoir vérifier chacun dans le code.",
          "Vérifiez vous-même chaque modification proposée ; les modèles peuvent signaler des problèmes inexistants."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "Comment générer des tests avec un modèle local ?",
        "content": [
          "**Donnez la fonction et demandez des tests dans votre framework, en nommant les cas : normaux, limites et erreurs.** Exécutez les tests générés et lisez-les : un test qui réussit toujours ne prouve rien. Exemple de demande : « Écris des tests pytest pour cette fonction : trois cas normaux, trois cas limites, deux cas d’erreur. »"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "Bonne pratique : exécutez les tests avant et après avoir modifié le code, et vérifiez qu’au moins un test généré échoue quand vous cassez volontairement la fonction."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quelles sont les erreurs courantes des configurations de code locales ?",
        "items": [
          "**S’appuyer sur un outil non maintenu.** Vérifiez la dernière mise à jour amont avant d’adopter un outil ; Aider et Roo Code sont signalés plus haut.",
          "**Garder le contexte par défaut pour un travail d’agent.** Les agents envoient beaucoup de fichiers ; définissez `OLLAMA_CONTEXT_LENGTH` et vérifiez `ollama ps`.",
          "**Fusionner du code généré sans le lire.** Relisez-le et exécutez les tests.",
          "**Supposer la confidentialité du seul fait du modèle.** Le modèle tourne en local, mais les extensions, la télémétrie ou les options cloud de l’outil d’éditeur peuvent quand même envoyer des données ; vérifiez les réglages.",
          "**Exposer Ollama au réseau.** L’API locale d’Ollama n’exige pas d’authentification ; gardez-le sur localhost ou protégez-le."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel LLM local utiliser pour coder ?",
            "a": "La bibliothèque d’Ollama liste Qwen3-Coder 30B, gpt-oss 20B et Devstral Small 2 24B comme options locales (voir le tableau ci-dessus). Cette page ne les classe pas, faute de benchmarks exécutés. Choisissez le plus grand qui tient dans votre mémoire avec le contexte voulu et testez-le sur une vraie tâche de votre dépôt."
          },
          {
            "q": "Quel outil d’éditeur utiliser avec Ollama ?",
            "a": "Continue, Cline, Kilo Code et OpenCode ont eu des mises à jour dans la semaine précédant cette vérification. Continue, Cline et Aider documentent une configuration Ollama (Continue : `provider: ollama` ; Cline : fournisseur Ollama avec `http://localhost:11434` ; Aider : `ollama_chat/<model>`). Choisissez selon votre façon de travailler, extension d’éditeur ou terminal, et vérifiez d’abord la date de dernière mise à jour."
          },
          {
            "q": "Roo Code est-il encore maintenu ?",
            "a": "Non. Son dépôt GitHub a été archivé par le propriétaire le 15 mai 2026, et le README indique que l’extension a été arrêtée. Le README cite ZooCode, un fork communautaire, et Cline comme alternatives."
          },
          {
            "q": "Aider est-il encore maintenu ?",
            "a": "Son dernier push sur GitHub date du 22 mai 2026 et sa dernière version, v0.86.0, du 9 août 2025. Cela fait plus de six mois sans mise à jour : il n’est peut-être plus maintenu ; vérifiez le dépôt avant de vous y fier."
          },
          {
            "q": "De quel contexte les agents de code ont-ils besoin ?",
            "a": "Il n’y a pas de chiffre unique. Les outils d’agent envoient le contenu des fichiers et l’historique à chaque requête. Le défaut d’Ollama dépend de la VRAM (4k sous 24 GiB, 32k de 24 à 48 GiB, 256k à partir de 48 GiB), tandis que la doc d’Aider décrit un défaut de 2k ; les sources se contredisent. Définissez `OLLAMA_CONTEXT_LENGTH`, vérifiez avec `ollama ps` et gardez des tâches ciblées, comme le conseille la doc de Cline."
          },
          {
            "q": "Mon code reste-t-il privé avec un modèle local ?",
            "a": "Les prompts vont au serveur Ollama de votre propre machine et ne sont donc pas envoyés à un fournisseur de modèle par cette voie. L’extension d’éditeur peut toutefois avoir ses propres fonctions cloud ou sa télémétrie ; lisez les réglages et la documentation de confidentialité de chaque outil avant d’utiliser du code propriétaire."
          },
          {
            "q": "Un modèle local peut-il remplacer un assistant de code cloud ?",
            "a": "Cela dépend de la tâche, du modèle et de votre matériel, et cette page n’a pas de comparaison de benchmarks pour trancher. Une configuration locale évite d’envoyer les prompts à un fournisseur de modèle mais reste limitée par votre matériel ; essayez-la sur une tâche représentative de votre dépôt et comparez."
          },
          {
            "q": "Est-il sûr d’exposer Ollama au réseau ?",
            "a": "Pas sans protection. L’API locale d’Ollama n’exige pas d’authentification ([doc Ollama](https://docs.ollama.com/api/authentication)), et une liaison à 0.0.0.0 permet à quiconque atteint le port de l’utiliser. Gardez-le sur localhost ou placez devant lui un pare-feu ou un reverse proxy authentifiant."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures complémentaires",
        "items": [
          "[Meilleur assistant de code IA pour LLM locaux](/fr/local-llms/best-ai-coding-assistant-local-llm) — Comparer Cursor, Continue et d’autres outils d’éditeur.",
          "[Revue de code IA locale vs CodeRabbit](/fr/local-llms/local-ai-code-review-vs-coderabbit) — Pipeline de revue auto-hébergé comparé à un bot SaaS.",
          "[LLM locaux avec VS Code et Cursor](/fr/local-llms/local-llms-with-vscode-cursor) — Guide d’installation pour les deux éditeurs.",
          "[Prompt engineering pour modèles locaux](/fr/local-llms/prompt-engineering-for-local-models) — Templates, sampling et sortie structurée.",
          "[Meilleurs LLM locaux pour coder](/fr/local-llms/best-local-llms-for-coding) — Comparatif de modèles pour le code.",
          "[Guide matériel pour LLM locaux](/fr/local-llms/local-llm-hardware-guide) — Besoins en GPU et en mémoire.",
          "[RAG local pour la recherche de code](/fr/local-llms/local-rag-2026) — Chercher dans le code existant par le sens.",
          "[IA locale privée pour l’entreprise](/fr/local-llms/private-local-ai-for-business) — Déploiement et conformité."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama : authentification de l’API](https://docs.ollama.com/api/authentication) — authentification de l’API — l’API locale n’exige pas d’authentification.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — fiche du modèle — licence.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — fiche du modèle — licence.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — tags, tailles de téléchargement et fenêtres de contexte.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — tags, tailles et fenêtre de contexte.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — tags, tailles, contexte et capacités.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — licence, nombre de paramètres et longueur de contexte.",
          "[Ollama context length](https://docs.ollama.com/context-length) — contexte par défaut selon la VRAM et `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — champs et rôles de config.yaml.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — configuration du fournisseur Ollama et conseils de contexte.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — configuration d’Ollama et avertissement sur le contexte de 2k.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — bannière d’archivage et avis d’arrêt.",
          "API GitHub, lue le 11 déc. 2026 : dernière version et dernier push de [continuedev/continue](https://github.com/continuedev/continue), [cline/cline](https://github.com/cline/cline), [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode), [anomalyco/opencode](https://github.com/anomalyco/opencode), [Aider-AI/aider](https://github.com/Aider-AI/aider) et [RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LLM locaux pour coder 2026 : modèles, éditeurs, workflows",
      "description": "LLM locaux pour coder : modèles Ollama, configuration avec Continue, Cline et Aider, dernière mise à jour par outil, prompts de génération, revue et tests.",
      "url": "https://www.promptquorum.com/fr/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "fr",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Assistant de code IA local"
        },
        {
          "@type": "Thing",
          "name": "Modèles de code Ollama"
        },
        {
          "@type": "Thing",
          "name": "Configuration Continue avec Ollama"
        },
        {
          "@type": "Thing",
          "name": "Configuration Cline avec Ollama"
        },
        {
          "@type": "Thing",
          "name": "Revue de code et génération de tests en local"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Développeurs qui configurent un assistant de code local avec Ollama"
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
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Quel LLM local utiliser pour coder ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La bibliothèque d’Ollama liste Qwen3-Coder 30B, gpt-oss 20B et Devstral Small 2 24B comme options locales (voir le tableau ci-dessus). Cette page ne les classe pas, faute de benchmarks exécutés. Choisissez le plus grand qui tient dans votre mémoire avec le contexte voulu et testez-le sur une vraie tâche de votre dépôt."
          }
        },
        {
          "@type": "Question",
          "name": "Quel outil d’éditeur utiliser avec Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue, Cline, Kilo Code et OpenCode ont eu des mises à jour dans la semaine précédant cette vérification. Continue, Cline et Aider documentent une configuration Ollama (Continue : `provider: ollama` ; Cline : fournisseur Ollama avec `http://localhost:11434` ; Aider : `ollama_chat/<model>`). Choisissez selon votre façon de travailler, extension d’éditeur ou terminal, et vérifiez d’abord la date de dernière mise à jour."
          }
        },
        {
          "@type": "Question",
          "name": "Roo Code est-il encore maintenu ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. Son dépôt GitHub a été archivé par le propriétaire le 15 mai 2026, et le README indique que l’extension a été arrêtée. Le README cite ZooCode, un fork communautaire, et Cline comme alternatives."
          }
        },
        {
          "@type": "Question",
          "name": "Aider est-il encore maintenu ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Son dernier push sur GitHub date du 22 mai 2026 et sa dernière version, v0.86.0, du 9 août 2025. Cela fait plus de six mois sans mise à jour : il n’est peut-être plus maintenu ; vérifiez le dépôt avant de vous y fier."
          }
        },
        {
          "@type": "Question",
          "name": "De quel contexte les agents de code ont-ils besoin ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Il n’y a pas de chiffre unique. Les outils d’agent envoient le contenu des fichiers et l’historique à chaque requête. Le défaut d’Ollama dépend de la VRAM (4k sous 24 GiB, 32k de 24 à 48 GiB, 256k à partir de 48 GiB), tandis que la doc d’Aider décrit un défaut de 2k ; les sources se contredisent. Définissez `OLLAMA_CONTEXT_LENGTH`, vérifiez avec `ollama ps` et gardez des tâches ciblées, comme le conseille la doc de Cline."
          }
        },
        {
          "@type": "Question",
          "name": "Mon code reste-t-il privé avec un modèle local ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les prompts vont au serveur Ollama de votre propre machine et ne sont donc pas envoyés à un fournisseur de modèle par cette voie. L’extension d’éditeur peut toutefois avoir ses propres fonctions cloud ou sa télémétrie ; lisez les réglages et la documentation de confidentialité de chaque outil avant d’utiliser du code propriétaire."
          }
        },
        {
          "@type": "Question",
          "name": "Un modèle local peut-il remplacer un assistant de code cloud ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cela dépend de la tâche, du modèle et de votre matériel, et cette page n’a pas de comparaison de benchmarks pour trancher. Une configuration locale évite d’envoyer les prompts à un fournisseur de modèle mais reste limitée par votre matériel ; essayez-la sur une tâche représentative de votre dépôt et comparez."
          }
        },
        {
          "@type": "Question",
          "name": "Est-il sûr d’exposer Ollama au réseau ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pas sans protection. L’API locale d’Ollama n’exige pas d’authentification ([doc Ollama](https://docs.ollama.com/api/authentication)), et une liaison à 0.0.0.0 permet à quiconque atteint le port de l’utiliser. Gardez-le sur localhost ou placez devant lui un pare-feu ou un reverse proxy authentifiant."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Comment exécuter un modèle de code local avec Ollama et Continue",
      "inLanguage": "fr",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Télécharger un modèle de code",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Démarrer Ollama avec une fenêtre de contexte plus grande",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Vérifier le contexte alloué et l’utilisation du GPU",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Ajouter le modèle au config.yaml de Continue",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  ja: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-ja.webp",
    "title": "ローカルLLMでコーディング2026：モデルとエディタ",
    "seoTitle": "ローカルLLMでコーディング2026：モデルとエディタ",
    "intro": "ローカルのコーディングアシスタントとは、自分のPCで動くモデルと、コードやプロンプトをそのモデルに送るエディタ用ツールの組み合わせです。本ガイドでは、Ollamaで使えるコーディング向けモデルを一覧し、Continue、Cline、Aiderの接続方法、これらのツールが今も更新されているか、コード生成・レビュー・テストのプロンプトを説明します。ベンチマーク結果は自分で測定していないため掲載していません。",
    "metaDescription": "ローカルLLMでコーディング：Ollamaのモデル、Continue・Cline・Aiderの設定、各ツールの最終更新日、コード生成・レビュー・テストのプロンプトを解説。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**ローカルのコーディング環境は、Ollamaが提供するコード対応モデルと、ContinueやClineなどのエディタ用ツールを組み合わせ、コンテキストウィンドウを意図して設定します。ツールに依存する前に最終更新を確認してください。Aiderは2026年5月22日以降更新がなく、Roo Codeは2026年5月15日に終了しました。**",
    "audience": "Ollamaでローカルのコーディングアシスタントを構築する開発者",
    "readTime": "9分で読める",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "コーディング用にどのモデルを動かせるか",
        "anchor": "#best-models"
      },
      {
        "label": "Ollamaでのローカル設定",
        "anchor": "#local-setup"
      },
      {
        "label": "Continueによるエディタ連携",
        "anchor": "#ide-integration"
      },
      {
        "label": "エージェントツールと更新状況",
        "anchor": "#agent-tools"
      },
      {
        "label": "コード生成",
        "anchor": "#code-generation"
      },
      {
        "label": "コードレビュー",
        "anchor": "#code-review"
      },
      {
        "label": "テスト生成",
        "anchor": "#test-generation"
      },
      {
        "label": "よくある間違い",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "関連記事",
        "anchor": "#related-reading"
      },
      {
        "label": "出典",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "callouts": [
          {
            "type": "warning",
            "text": "警告：Aiderは2026年5月22日以降更新がなく（6か月以上）、保守されていない可能性があります。依存する前にリポジトリを確認してください。Roo Codeのリポジトリは2026年5月15日にオーナーによってアーカイブされ、READMEには拡張機能が終了したと記載されています。"
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ローカルのコーディング環境は、Ollamaが提供するコード対応モデルとContinueやClineのようなエディタ用ツールを組み合わせ、コンテキストウィンドウを意図して設定し、各ツールの最終更新を確認します。"
          },
          {
            "type": "plain-terms",
            "text": "簡単に言うと、AIモデルを自分のPCで動かし、エディタのプラグインがそれと対話します。コードの下書き、レビュー、テスト作成はできますが、結果は自分で確認し、プラグイン自体が保守されているかも確かめてください。"
          }
        ],
        "items": [
          "**モデル：** OllamaライブラリにはQwen3-Coder 30B（ダウンロード19 GB、コンテキスト256K）、gpt-oss 20B（14 GB、128K）、Devstral Small 2 24B（15 GB、384K）が載っています。ダウンロードサイズは実行時に必要なメモリではありません。",
          "**ツール：** Continue、Cline、Kilo Code、OpenCodeは今回の確認の直前数日以内に更新されています（2026年12月9日〜2026年12月11日）。Aiderは2026年5月22日以降更新がなく、Roo Codeは2026年5月15日に終了しました。",
          "**コンテキスト：** エージェントツールは毎回ファイル内容と履歴を送ります。`OLLAMA_CONTEXT_LENGTH`を設定し、`ollama ps`で割り当てサイズを確認してください。",
          "**プライバシー：** プロンプトは自分のマシン上のOllamaサーバーに送られますが、エディタ拡張には独自のクラウド機能やテレメトリがある場合があります。社外秘のコードを使う前に各ツールの設定を確認してください。",
          "**レビュー：** 生成コードは他の貢献と同様に扱い、読み、テストを実行し、読まずにマージしないでください。本ページは独自のベンチマーク結果を掲載しません。"
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "コーディング用にローカルで動かせるモデルは？",
        "content": [
          "**Ollamaライブラリにはローカルで動くコード対応モデルが複数ありますが、下の3つは本ページがライブラリページで確認したものです。** 3つともツール呼び出しへの対応が記載されており、Clineなどのエージェントツールが利用します。",
          "本ページは順位付けをしません。ベンチマークは実施しておらず、以前のSWE-benchやHumanEvalの数値は日付付きの一次情報に結び付いていなかったため削除しました。必要なコンテキストでメモリに収まる最大のモデルを選び、自分のリポジトリの実際のタスクで試してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "注：「ダウンロード」はOllamaライブラリページに表示されるファイルサイズで、実行時に必要なメモリではありません。コンテキストウィンドウが大きいほどメモリを使います（Ollamaのコンテキスト長ドキュメント）。ライセンスはHugging Faceのモデルカード（Qwen3-Coder-30B-A3B-Instruct、gpt-oss、Devstral Small 2）によるもので、Ollamaのライブラリページによるものではありません。Apache-2.0は条件のもとで利用・改変・配布を認めるため、自分のケースについてライセンス本文を読んでください。"
          }
        ],
        "rows": [
          {
            "モデル": "Qwen3-Coder 30B-A3B",
            "Ollamaタグ": "`qwen3-coder:30b`",
            "ダウンロード": "19 GB",
            "コンテキスト": "256K",
            "ライセンス": "Apache-2.0"
          },
          {
            "モデル": "gpt-oss 20B",
            "Ollamaタグ": "`gpt-oss:20b`",
            "ダウンロード": "14 GB",
            "コンテキスト": "128K",
            "ライセンス": "Apache-2.0"
          },
          {
            "モデル": "Devstral Small 2 (24B)",
            "Ollamaタグ": "`devstral-small-2:24b`",
            "ダウンロード": "15 GB",
            "コンテキスト": "384K",
            "ライセンス": "Apache-2.0"
          }
        ],
        "columns": [
          "モデル",
          "Ollamaタグ",
          "ダウンロード",
          "コンテキスト",
          "ライセンス"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "Ollamaでコーディングモデルを動かすには？",
        "content": [
          "**モデルを取得し、選んだコンテキスト長でサーバーを起動し、`ollama ps`で結果を確認します。** Ollamaのドキュメントでは既定のコンテキストはVRAMで決まり（24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256k）、`OLLAMA_CONTEXT_LENGTH`で変更できます。Aiderのドキュメントは2kの既定を述べており、情報源が食い違うため実際の値を確認してください。",
          "Ollamaのデスクトップアプリを使う場合は、`ollama serve`ではなく設定のスライダーでコンテキスト長を設定します。Windowsでは`setx`で環境変数を設定し、シェルを再起動します。インストール手順は[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama)を参照してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "警告：追加の保護なしにサーバーを`0.0.0.0`にバインドしたり、ポートを公開したりしないでください。OllamaのローカルAPIは認証を要求せず（[Ollamaドキュメント](https://docs.ollama.com/api/authentication)）、ポートに到達できる誰もがモデルを使えます。ファイアウォールか認証付きリバースプロキシを使ってください。"
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "ContinueをOllamaに接続するには？",
        "content": [
          "**Continueの`config.yaml`に、`provider: ollama`とモデルタグを指定してOllamaモデルを追加します。** Continueの設定リファレンスには、ロール`chat`、`autocomplete`、`embed`、`rerank`、`edit`、`apply`、`summarize`が挙げられており、既定のロールは`chat`、`edit`、`apply`、`summarize`です。",
          "タブ補完では、モデルカードがfill-in-the-middleへの対応を示している場合にのみ`autocomplete`ロールを与えてください。本ページは上記のモデルについてこれを確認していません。CursorとVS Codeの詳細は[VS CodeとCursorでローカルLLMを使う](/ja/local-llms/local-llms-with-vscode-cursor)を参照してください。"
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "今も更新されているエージェントツールは？",
        "content": [
          "**Continue、Cline、Kilo Code、OpenCodeは今回の確認の直前1週間以内に更新されています。AiderとRoo Codeはそうではありません。** 日付はGitHubの最新リリースと最終pushのうち新しい方で、2026年12月11日にGitHub APIから取得しました。Aiderの最新リリースv0.86.0は2025年8月9日付けです。",
          "古いとは、上流の更新が3か月以上ないことを指します。AiderとRoo Codeはどちらも6か月を超えています。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "警告：Aiderは2026年5月22日以降更新がなく（6か月以上）、保守されていない可能性があります。依存する前にリポジトリを確認してください。Roo Codeのリポジトリは2026年5月15日にオーナーによってアーカイブされ、READMEには拡張機能が終了したと記載されています。"
          }
        ],
        "rows": [
          {
            "ツール": "[Continue](https://github.com/continuedev/continue)",
            "最終上流更新": "2026年12月9日",
            "状態": "更新あり；Apache-2.0"
          },
          {
            "ツール": "[Cline](https://github.com/cline/cline)",
            "最終上流更新": "2026年12月11日",
            "状態": "更新あり；Apache-2.0"
          },
          {
            "ツール": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "最終上流更新": "2026年12月11日",
            "状態": "更新あり；MIT"
          },
          {
            "ツール": "[OpenCode](https://github.com/anomalyco/opencode)",
            "最終上流更新": "2026年12月11日",
            "状態": "更新あり；MIT"
          },
          {
            "ツール": "[Aider](https://github.com/Aider-AI/aider)",
            "最終上流更新": "2026年5月22日",
            "状態": "警告：6か月以上更新なし"
          },
          {
            "ツール": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "最終上流更新": "2026年5月15日",
            "状態": "アーカイブ済み；拡張機能終了"
          }
        ],
        "columns": [
          "ツール",
          "最終上流更新",
          "状態"
        ],
        "items": [
          "**Cline：** Clineの設定でOllamaプロバイダーを選び、ベースURLを`http://localhost:11434`にしてモデルを選びます。ドキュメントは「Use Compact Prompt」の有効化、タスクを絞ること、コンテキストが大きくなったら新しいタスクを始めることを勧めています。",
          "**Aider（上の警告を参照）：** `OLLAMA_API_BASE=http://127.0.0.1:11434`をexportし、`aider --model ollama_chat/qwen3-coder:30b`を実行します。ドキュメントは`ollama_chat/`プレフィックスと、Ollama側での大きめのコンテキスト設定を勧めています。",
          "**Roo Code：** READMEは代替としてコミュニティ製フォークのZooCodeとClineを挙げています。本ページはZooCodeを評価していません。"
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "ローカルモデルでコードを生成するには？",
        "content": [
          "**モデルにシグネチャ、型、docstring、例を渡し、欲しい出力を指定します。** 出力形式を示した短く具体的なプロンプトは、漠然とした依頼より確認しやすくなります。文言、サンプリング、テンプレートは[ローカルモデルのプロンプト設計](/ja/local-llms/prompt-engineering-for-local-models)を参照してください。"
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "要点：入力と出力の例を添えた関数シグネチャは、段落の説明文より多くをモデルに伝えます。"
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "弱いプロンプト",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "より良いプロンプト",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "ローカルモデルでコードをレビューするには？",
        "content": [
          "**差分や関数を貼り付け、バグ、エラー処理、セキュリティ上の問題、命名など具体的な確認項目を依頼します。** モデルが見られるのは渡した内容だけなので、周辺の型や意図する動作も含めてください。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "警告：スニペットをレビューするモデルはシステム全体を見られません。リンター、テスト、人によるレビューの代わりではなく、追加の目として使ってください。"
          }
        ],
        "items": [
          "プロンプト：「この関数のバグ、未処理のエラー、セキュリティ上の問題を確認してください。各指摘に行番号と修正案を付けてください。」",
          "指摘を一覧で出力させ、それぞれをコードで確認できるようにします。",
          "提案された変更は必ず自分で確認してください。モデルは存在しない問題を報告することがあります。"
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "ローカルモデルでテストを生成するには？",
        "content": [
          "**関数を渡し、通常・境界・エラーのケースを指定して、使用しているフレームワークでのテストを依頼します。** 生成されたテストは実行して読んでください。常に成功するテストは何も証明しません。依頼例：「この関数のpytestテストを書いてください。通常3件、境界3件、エラー2件。」"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "ベストプラクティス：コードの変更前後にテストを実行し、関数をわざと壊したときに生成テストが少なくとも1件失敗することを確認します。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ローカルのコーディング環境でよくある間違いは？",
        "items": [
          "**保守されていないツールに依存する。** ツールを採用する前に最終上流更新を確認してください。AiderとRoo Codeは上で警告しています。",
          "**エージェント作業で既定のコンテキストを使う。** エージェントは多くのファイルを送ります。`OLLAMA_CONTEXT_LENGTH`を設定し`ollama ps`で確認します。",
          "**生成コードを読まずにマージする。** レビューしてテストを実行します。",
          "**モデルだけでプライバシーが守られると考える。** モデルはローカルで動きますが、エディタツールの拡張、テレメトリ、クラウドオプションはデータを送ることがあります。設定を確認してください。",
          "**Ollamaをネットワークに公開する。** OllamaのローカルAPIは認証を要求しません。localhostのままにするか、保護を追加してください。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "コーディングにはどのローカルLLMを使うべきですか？",
            "a": "Ollamaライブラリには、ローカルの選択肢としてQwen3-Coder 30B、gpt-oss 20B、Devstral Small 2 24Bが載っています（上の表を参照）。本ページはベンチマークを実施していないため順位付けをしません。必要なコンテキストでメモリに収まる最大のものを選び、自分のリポジトリの実際のタスクで試してください。"
          },
          {
            "q": "Ollamaにはどのエディタツールを使うべきですか？",
            "a": "Continue、Cline、Kilo Code、OpenCodeは今回の確認の直前1週間以内に更新されています。Continue、Cline、AiderはOllamaの設定方法を文書化しています（Continue：`provider: ollama`、Cline：Ollamaプロバイダーと`http://localhost:11434`、Aider：`ollama_chat/<model>`）。エディタ拡張かターミナルかなど作業スタイルで選び、先に最終更新日を確認してください。"
          },
          {
            "q": "Roo Codeはまだ保守されていますか？",
            "a": "いいえ。GitHubリポジトリは2026年5月15日にオーナーによってアーカイブされ、READMEには拡張機能が終了したと記載されています。READMEは代替としてコミュニティ製フォークのZooCodeとClineを挙げています。"
          },
          {
            "q": "Aiderはまだ保守されていますか？",
            "a": "GitHubでの最終pushは2026年5月22日、最新リリースv0.86.0は2025年8月9日付けです。6か月以上更新がないため保守されていない可能性があります。依存する前にリポジトリを確認してください。"
          },
          {
            "q": "コーディングエージェントにはどれくらいのコンテキストが必要ですか？",
            "a": "単一の数値はありません。エージェントツールは毎回ファイル内容と履歴を送ります。Ollamaの既定はVRAMで決まり（24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256k）、Aiderのドキュメントは2kの既定を述べているため情報源が食い違います。`OLLAMA_CONTEXT_LENGTH`を設定し、`ollama ps`で確認し、Clineのドキュメントが勧めるようにタスクを絞ってください。"
          },
          {
            "q": "ローカルモデルならコードは非公開のままですか？",
            "a": "プロンプトは自分のマシン上のOllamaサーバーに送られるため、この経路ではモデル提供元には送信されません。ただしエディタ拡張には独自のクラウド機能やテレメトリがある場合があります。社外秘のコードを使う前に、各ツールの設定とプライバシー文書を読んでください。"
          },
          {
            "q": "ローカルモデルはクラウドのコーディングアシスタントの代わりになりますか？",
            "a": "タスク、モデル、ハードウェアによります。本ページには決め手となるベンチマーク比較はありません。ローカル構成はモデル提供元へのプロンプト送信を避けられますが、ハードウェアに制約されます。自分のリポジトリの代表的なタスクで試して比較してください。"
          },
          {
            "q": "Ollamaをネットワークに公開しても安全ですか？",
            "a": "保護なしでは安全ではありません。OllamaのローカルAPIは認証を要求せず（[Ollamaドキュメント](https://docs.ollama.com/api/authentication)）、0.0.0.0にバインドするとポートに到達できる誰でも使えます。localhostのままにするか、ファイアウォールや認証付きリバースプロキシを前段に置いてください。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLM向けの最適なAIコーディングアシスタント](/ja/local-llms/best-ai-coding-assistant-local-llm) — Cursor、Continueなどのエディタツールを比較。",
          "[ローカルAIコードレビューとCodeRabbit](/ja/local-llms/local-ai-code-review-vs-coderabbit) — セルフホストのレビューパイプラインとSaaSレビューボットの比較。",
          "[VS CodeとCursorでローカルLLMを使う](/ja/local-llms/local-llms-with-vscode-cursor) — 両エディタの設定ガイド。",
          "[ローカルモデルのプロンプト設計](/ja/local-llms/prompt-engineering-for-local-models) — テンプレート、サンプリング、構造化出力。",
          "[コーディング向けの最適なローカルLLM](/ja/local-llms/best-local-llms-for-coding) — コーディング向けモデルの比較。",
          "[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — GPUとメモリの要件。",
          "[コード検索のためのローカルRAG](/ja/local-llms/local-rag-2026) — 既存コードを意味で検索する。",
          "[企業向けプライベートローカルAI](/ja/local-llms/private-local-ai-for-business) — 導入とコンプライアンス。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Ollama: API認証](https://docs.ollama.com/api/authentication) — API認証 — ローカルAPIは認証を要求しません。",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — モデルカード — ライセンス。",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — モデルカード — ライセンス。",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — タグ、ダウンロードサイズ、コンテキストウィンドウ。",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — タグ、サイズ、コンテキストウィンドウ。",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — タグ、サイズ、コンテキスト、機能。",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — ライセンス、パラメータ数、コンテキスト長。",
          "[Ollama context length](https://docs.ollama.com/context-length) — VRAM別の既定コンテキストと`OLLAMA_CONTEXT_LENGTH`。",
          "[Continue configuration reference](https://docs.continue.dev/reference) — config.yamlのフィールドとロール。",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — Ollamaプロバイダーの設定とコンテキストの助言。",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollamaの設定と2kコンテキストの警告。",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — アーカイブバナーと終了のお知らせ。",
          "GitHub API（2026年12月11日取得）：[continuedev/continue](https://github.com/continuedev/continue)、[cline/cline](https://github.com/cline/cline)、[Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode)、[anomalyco/opencode](https://github.com/anomalyco/opencode)、[Aider-AI/aider](https://github.com/Aider-AI/aider)、[RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)の最新リリースと最終push。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ローカルLLMでコーディング2026：モデルとエディタ",
      "description": "ローカルLLMでコーディング：Ollamaのモデル、Continue・Cline・Aiderの設定、各ツールの最終更新日、コード生成・レビュー・テストのプロンプトを解説。",
      "url": "https://www.promptquorum.com/ja/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "ja",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "ローカルAIコーディングアシスタント"
        },
        {
          "@type": "Thing",
          "name": "Ollamaのコーディングモデル"
        },
        {
          "@type": "Thing",
          "name": "ContinueとOllamaの設定"
        },
        {
          "@type": "Thing",
          "name": "ClineとOllamaの設定"
        },
        {
          "@type": "Thing",
          "name": "ローカルでのコードレビューとテスト生成"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Ollamaでローカルのコーディングアシスタントを構築する開発者"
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
      "inLanguage": "ja",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "コーディングにはどのローカルLLMを使うべきですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollamaライブラリには、ローカルの選択肢としてQwen3-Coder 30B、gpt-oss 20B、Devstral Small 2 24Bが載っています（上の表を参照）。本ページはベンチマークを実施していないため順位付けをしません。必要なコンテキストでメモリに収まる最大のものを選び、自分のリポジトリの実際のタスクで試してください。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollamaにはどのエディタツールを使うべきですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue、Cline、Kilo Code、OpenCodeは今回の確認の直前1週間以内に更新されています。Continue、Cline、AiderはOllamaの設定方法を文書化しています（Continue：`provider: ollama`、Cline：Ollamaプロバイダーと`http://localhost:11434`、Aider：`ollama_chat/<model>`）。エディタ拡張かターミナルかなど作業スタイルで選び、先に最終更新日を確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "Roo Codeはまだ保守されていますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。GitHubリポジトリは2026年5月15日にオーナーによってアーカイブされ、READMEには拡張機能が終了したと記載されています。READMEは代替としてコミュニティ製フォークのZooCodeとClineを挙げています。"
          }
        },
        {
          "@type": "Question",
          "name": "Aiderはまだ保守されていますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GitHubでの最終pushは2026年5月22日、最新リリースv0.86.0は2025年8月9日付けです。6か月以上更新がないため保守されていない可能性があります。依存する前にリポジトリを確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "コーディングエージェントにはどれくらいのコンテキストが必要ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "単一の数値はありません。エージェントツールは毎回ファイル内容と履歴を送ります。Ollamaの既定はVRAMで決まり（24 GiB未満で4k、24〜48 GiBで32k、48 GiB以上で256k）、Aiderのドキュメントは2kの既定を述べているため情報源が食い違います。`OLLAMA_CONTEXT_LENGTH`を設定し、`ollama ps`で確認し、Clineのドキュメントが勧めるようにタスクを絞ってください。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルモデルならコードは非公開のままですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "プロンプトは自分のマシン上のOllamaサーバーに送られるため、この経路ではモデル提供元には送信されません。ただしエディタ拡張には独自のクラウド機能やテレメトリがある場合があります。社外秘のコードを使う前に、各ツールの設定とプライバシー文書を読んでください。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルモデルはクラウドのコーディングアシスタントの代わりになりますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "タスク、モデル、ハードウェアによります。本ページには決め手となるベンチマーク比較はありません。ローカル構成はモデル提供元へのプロンプト送信を避けられますが、ハードウェアに制約されます。自分のリポジトリの代表的なタスクで試して比較してください。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollamaをネットワークに公開しても安全ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "保護なしでは安全ではありません。OllamaのローカルAPIは認証を要求せず（[Ollamaドキュメント](https://docs.ollama.com/api/authentication)）、0.0.0.0にバインドするとポートに到達できる誰でも使えます。localhostのままにするか、ファイアウォールや認証付きリバースプロキシを前段に置いてください。"
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "OllamaとContinueでローカルのコーディングモデルを動かす方法",
      "inLanguage": "ja",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "コーディングモデルをダウンロードする",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "より大きなコンテキストでOllamaを起動する",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "割り当てコンテキストとGPU使用を確認する",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Continueのconfig.yamlにモデルを追加する",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  zh: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-zh.webp",
    "title": "本地LLM编程2026：Ollama模型、编辑器与工作流程指南",
    "seoTitle": "本地LLM编程2026：Ollama模型、编辑器与工作流程指南",
    "intro": "本地编程助手由两部分组成：在你自己电脑上运行的模型，以及把代码和提示词发给它的编辑器工具。本指南列出Ollama中可用的编程模型，说明如何连接Continue、Cline和Aider，指出这些工具是否仍在更新，并介绍代码生成、代码审查和测试的提示词。文中没有基准测试分数，因为我们没有做过测试。",
    "metaDescription": "本地LLM编程：Ollama中的模型、Continue、Cline和Aider的配置、各工具的最近更新日期，以及代码生成、审查和测试的提示词，并说明哪些工具已停止维护或可能无人维护。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**本地编程环境由Ollama提供的编程模型与Continue或Cline等编辑器工具组成，并需要你有意设置上下文窗口。依赖某个工具之前先查看它的最近更新：Aider自2026年5月22日起没有更新，Roo Code已于2026年5月15日停止运营。**",
    "audience": "使用Ollama搭建本地编程助手的开发者",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "可以在本地用哪些模型编程？",
        "anchor": "#best-models"
      },
      {
        "label": "使用Ollama进行本地设置",
        "anchor": "#local-setup"
      },
      {
        "label": "用Continue接入编辑器",
        "anchor": "#ide-integration"
      },
      {
        "label": "智能体工具及其更新状态",
        "anchor": "#agent-tools"
      },
      {
        "label": "代码生成",
        "anchor": "#code-generation"
      },
      {
        "label": "代码审查",
        "anchor": "#code-review"
      },
      {
        "label": "测试生成",
        "anchor": "#test-generation"
      },
      {
        "label": "常见错误",
        "anchor": "#common-mistakes"
      },
      {
        "label": "常见问题",
        "anchor": "#faq"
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
        "callouts": [
          {
            "type": "warning",
            "text": "警告：Aider自2026年5月22日起没有更新（超过六个月），可能已无人维护；依赖前请先查看其仓库。Roo Code的仓库已于2026年5月15日被所有者归档，其README称该扩展已停止运营。"
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "本地编程环境由Ollama提供的编程模型与Continue或Cline等编辑器工具组成，有意设置上下文窗口，并核对每个工具的最近更新。"
          },
          {
            "type": "plain-terms",
            "text": "简单说：你在自己的电脑上运行AI模型，编辑器里的插件与它对话。它可以起草代码、审查代码、编写测试，但结果仍需你自己检查，也要确认插件本身是否还有人维护。"
          }
        ],
        "items": [
          "**模型：** Ollama库列出了Qwen3-Coder 30B（下载19 GB，上下文256K）、gpt-oss 20B（14 GB，128K）和Devstral Small 2 24B（15 GB，384K）。下载大小不等于运行时所需的内存。",
          "**工具：** Continue、Cline、Kilo Code和OpenCode在本次核查前几天内均有更新（2026年12月9日至2026年12月11日）。Aider自2026年5月22日起没有更新；Roo Code已于2026年5月15日停止运营。",
          "**上下文：** 智能体工具每次请求都会发送文件内容和历史记录。请设置`OLLAMA_CONTEXT_LENGTH`，并用`ollama ps`确认已分配的大小。",
          "**隐私：** 提示词发送到你本机的Ollama服务器，但编辑器扩展可能有自己的云功能或遥测。使用专有代码之前，请检查各工具的设置。",
          "**审查：** 把生成的代码当作任何一份贡献：阅读、运行测试，不要不看就合并。本页不发布自己的基准测试分数。"
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "可以在本地用哪些模型编程？",
        "content": [
          "**Ollama库列出了多个可在本地运行的编程模型；下面三个是本页对照其库页面核实过的。** 三者都标注了工具调用支持，Cline等智能体工具会用到。",
          "本页不对它们排名。我们没有做基准测试，之前的SWE-bench和HumanEval数字因没有对应的带日期的一手来源而被移除。请选择在所需上下文下内存放得下的最大模型，并在你自己仓库的真实任务上试用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "说明：“下载”是Ollama库页面显示的文件大小，不是运行时所需的内存。更大的上下文窗口会占用更多内存（Ollama的上下文长度文档）。许可证取自Hugging Face模型卡片（Qwen3-Coder-30B-A3B-Instruct、gpt-oss、Devstral Small 2），而非Ollama库页面。Apache-2.0在其条件下允许使用、修改和分发，请针对你的情况阅读许可证文本。"
          }
        ],
        "rows": [
          {
            "模型": "Qwen3-Coder 30B-A3B",
            "Ollama标签": "`qwen3-coder:30b`",
            "下载": "19 GB",
            "上下文": "256K",
            "许可证": "Apache-2.0"
          },
          {
            "模型": "gpt-oss 20B",
            "Ollama标签": "`gpt-oss:20b`",
            "下载": "14 GB",
            "上下文": "128K",
            "许可证": "Apache-2.0"
          },
          {
            "模型": "Devstral Small 2 (24B)",
            "Ollama标签": "`devstral-small-2:24b`",
            "下载": "15 GB",
            "上下文": "384K",
            "许可证": "Apache-2.0"
          }
        ],
        "columns": [
          "模型",
          "Ollama标签",
          "下载",
          "上下文",
          "许可证"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "如何用Ollama运行编程模型？",
        "content": [
          "**拉取模型，用你选定的上下文长度启动服务器，并用`ollama ps`检查结果。** Ollama文档称其默认上下文取决于显存（低于24 GiB为4k，24至48 GiB为32k，48 GiB及以上为256k），并可用`OLLAMA_CONTEXT_LENGTH`修改；Aider文档则描述2k的默认值，来源互相冲突，请核实实际值。",
          "如果使用Ollama桌面应用，请用其设置中的滑块设置上下文长度，而不是`ollama serve`。在Windows上用`setx`设置环境变量并重启shell。安装步骤见[如何安装Ollama](/zh/local-llms/how-to-install-ollama)。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "警告：没有额外保护时，不要把服务器绑定到`0.0.0.0`或开放其端口。Ollama的本地API不要求认证（[Ollama文档](https://docs.ollama.com/api/authentication)），任何能访问该端口的人都可以使用你的模型；请使用防火墙或带认证的反向代理。"
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "如何把Continue连接到Ollama？",
        "content": [
          "**在Continue的`config.yaml`中添加一个Ollama模型，指定`provider: ollama`和模型标签。** Continue的配置参考列出了角色`chat`、`autocomplete`、`embed`、`rerank`、`edit`、`apply`和`summarize`；默认角色是`chat`、`edit`、`apply`和`summarize`。",
          "对于Tab自动补全，只有当模型卡说明支持fill-in-the-middle时，才给模型分配`autocomplete`角色；本页没有对上述模型核实这一点。Cursor和VS Code的细节见[在VS Code和Cursor中使用本地LLM](/zh/local-llms/local-llms-with-vscode-cursor)。"
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "哪些智能体工具仍在更新？",
        "content": [
          "**Continue、Cline、Kilo Code和OpenCode在本次核查前一周内都有更新；Aider和Roo Code没有。** 日期取GitHub最新发布与最后一次推送中较新的一个，于2026年12月11日通过GitHub API读取。Aider最新发布v0.86.0的日期是2025年8月9日。",
          "“过时”指上游超过三个月没有更新；Aider和Roo Code都已超过六个月。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "警告：Aider自2026年5月22日起没有更新（超过六个月），可能已无人维护；依赖前请先查看其仓库。Roo Code的仓库已于2026年5月15日被所有者归档，其README称该扩展已停止运营。"
          }
        ],
        "rows": [
          {
            "工具": "[Continue](https://github.com/continuedev/continue)",
            "上游最近更新": "2026年12月9日",
            "状态": "活跃；Apache-2.0"
          },
          {
            "工具": "[Cline](https://github.com/cline/cline)",
            "上游最近更新": "2026年12月11日",
            "状态": "活跃；Apache-2.0"
          },
          {
            "工具": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "上游最近更新": "2026年12月11日",
            "状态": "活跃；MIT"
          },
          {
            "工具": "[OpenCode](https://github.com/anomalyco/opencode)",
            "上游最近更新": "2026年12月11日",
            "状态": "活跃；MIT"
          },
          {
            "工具": "[Aider](https://github.com/Aider-AI/aider)",
            "上游最近更新": "2026年5月22日",
            "状态": "警告：6个月以上无更新"
          },
          {
            "工具": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "上游最近更新": "2026年5月15日",
            "状态": "已归档；扩展已停止"
          }
        ],
        "columns": [
          "工具",
          "上游最近更新",
          "状态"
        ],
        "items": [
          "**Cline：** 在Cline设置中选择Ollama提供方，把基础URL设为`http://localhost:11434`并选择模型。其文档建议启用“Use Compact Prompt”，保持任务聚焦，并在上下文变大时开始新任务。",
          "**Aider（见上方警告）：** 导出`OLLAMA_API_BASE=http://127.0.0.1:11434`，然后运行`aider --model ollama_chat/qwen3-coder:30b`。其文档推荐`ollama_chat/`前缀，并在Ollama一侧设置更大的上下文。",
          "**Roo Code：** 其README列出社区分支ZooCode和Cline作为替代。本页没有评测ZooCode。"
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "如何用本地模型生成代码？",
        "content": [
          "**给模型函数签名、类型、docstring和一个示例，并说明你想要的输出。** 带有输出格式说明的简短具体的提示词，比开放式请求更容易检查。措辞、采样和模板见[本地模型的提示词工程](/zh/local-llms/prompt-engineering-for-local-models)。"
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "要点：带有输入输出示例的函数签名，比一段文字描述更能说明问题。"
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "较弱的提示词",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "更好的提示词",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "如何用本地模型审查代码？",
        "content": [
          "**粘贴diff或函数，并提出具体的检查项：缺陷、错误处理、安全问题、命名。** 模型只能看到你提供的内容，因此请附上周边的类型和预期行为。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "警告：审查代码片段的模型看不到你的整个系统。把它当作linter、测试和人工审查之外的额外一双眼睛，而不是替代。"
          }
        ],
        "items": [
          "提示词：“审查这个函数的缺陷、未处理的错误和安全问题。列出每个发现，并给出行号和修复建议。”",
          "让模型以列表形式给出发现，便于逐条对照代码检查。",
          "亲自验证每一处建议的修改；模型可能报告并不存在的问题。"
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "如何用本地模型生成测试？",
        "content": [
          "**提供函数，并要求用你的框架写测试，点明用例：正常、边界和错误情况。** 运行生成的测试并阅读它们：一个永远通过的测试什么也证明不了。示例请求：“为这个函数写pytest测试：三个正常用例、三个边界用例、两个错误用例。”"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "最佳实践：在修改代码前后运行测试，并确认故意破坏函数时至少有一个生成的测试会失败。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "本地编程环境有哪些常见错误？",
        "items": [
          "**依赖无人维护的工具。** 采用工具前先查看上游最近更新；Aider和Roo Code已在上文标出。",
          "**智能体工作使用默认上下文。** 智能体会发送大量文件；请设置`OLLAMA_CONTEXT_LENGTH`并检查`ollama ps`。",
          "**不看就合并生成的代码。** 先审查并运行测试。",
          "**仅凭模型就假定隐私无忧。** 模型在本地运行，但编辑器工具的扩展、遥测或云选项仍可能发送数据；请检查设置。",
          "**把Ollama暴露到网络。** Ollama的本地API不要求认证；请保持在localhost或加以保护。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "编程应该用哪个本地LLM？",
            "a": "Ollama库列出Qwen3-Coder 30B、gpt-oss 20B和Devstral Small 2 24B作为本地选项（见上表）。本页没有做基准测试，因此不排名。请选择在所需上下文下内存放得下的最大模型，并在你仓库的真实任务上试用。"
          },
          {
            "q": "配合Ollama应该用哪个编辑器工具？",
            "a": "Continue、Cline、Kilo Code和OpenCode在本次核查前一周内都有更新。Continue、Cline和Aider都有Ollama的配置文档（Continue：`provider: ollama`；Cline：Ollama提供方与`http://localhost:11434`；Aider：`ollama_chat/<model>`）。请按工作方式选择，例如编辑器扩展或终端，并先查看最近更新日期。"
          },
          {
            "q": "Roo Code还有人维护吗？",
            "a": "没有。其GitHub仓库已于2026年5月15日被所有者归档，README称该扩展已停止运营。README列出社区分支ZooCode和Cline作为替代。"
          },
          {
            "q": "Aider还有人维护吗？",
            "a": "其GitHub最后一次推送是2026年5月22日，最新发布v0.86.0的日期是2025年8月9日。已超过六个月没有更新，因此可能已无人维护；依赖前请先查看仓库。"
          },
          {
            "q": "编程智能体需要多少上下文？",
            "a": "没有单一数字。智能体工具每次请求都会发送文件内容和历史记录。Ollama的默认值取决于显存（低于24 GiB为4k，24至48 GiB为32k，48 GiB及以上为256k），而Aider文档描述的是2k默认值，来源互相冲突。请设置`OLLAMA_CONTEXT_LENGTH`，用`ollama ps`核实，并按Cline文档的建议保持任务聚焦。"
          },
          {
            "q": "用本地模型，我的代码会保持私密吗？",
            "a": "提示词发送到你本机的Ollama服务器，因此这条路径不会把它们发给模型提供方。但编辑器扩展可能有自己的云功能或遥测；使用专有代码前，请阅读各工具的设置和隐私文档。"
          },
          {
            "q": "本地模型能取代云端编程助手吗？",
            "a": "这取决于任务、模型和你的硬件，本页没有可以下结论的基准对比。本地方案避免把提示词发给模型提供方，但受你的硬件限制；请在你仓库的代表性任务上试用并比较。"
          },
          {
            "q": "把Ollama暴露到网络安全吗？",
            "a": "没有保护就不安全。Ollama的本地API不要求认证（[Ollama文档](https://docs.ollama.com/api/authentication)），绑定到0.0.0.0后，任何能访问该端口的人都可以使用。请保持在localhost，或在前面放置防火墙或带认证的反向代理。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[适合本地LLM的最佳AI编程助手](/zh/local-llms/best-ai-coding-assistant-local-llm) — 比较Cursor、Continue等编辑器工具。",
          "[本地AI代码审查与CodeRabbit](/zh/local-llms/local-ai-code-review-vs-coderabbit) — 自托管审查流程与SaaS审查机器人的对比。",
          "[在VS Code和Cursor中使用本地LLM](/zh/local-llms/local-llms-with-vscode-cursor) — 两个编辑器的设置指南。",
          "[本地模型的提示词工程](/zh/local-llms/prompt-engineering-for-local-models) — 模板、采样与结构化输出。",
          "[适合编程的最佳本地LLM](/zh/local-llms/best-local-llms-for-coding) — 编程模型对比。",
          "[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — GPU与内存要求。",
          "[用于代码搜索的本地RAG](/zh/local-llms/local-rag-2026) — 按语义搜索现有代码。",
          "[企业私有本地AI](/zh/local-llms/private-local-ai-for-business) — 部署与合规。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Ollama：API认证](https://docs.ollama.com/api/authentication) — API认证 — 本地API不要求认证。",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — 模型卡片 — 许可证。",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — 模型卡片 — 许可证。",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — 标签、下载大小和上下文窗口。",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — 标签、大小和上下文窗口。",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — 标签、大小、上下文和功能。",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — 许可证、参数量和上下文长度。",
          "[Ollama context length](https://docs.ollama.com/context-length) — 按显存划分的默认上下文与`OLLAMA_CONTEXT_LENGTH`。",
          "[Continue configuration reference](https://docs.continue.dev/reference) — config.yaml字段与角色。",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — Ollama提供方设置与上下文建议。",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollama设置与2k上下文警告。",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — 归档横幅与停止运营说明。",
          "GitHub API（2026年12月11日读取）：[continuedev/continue](https://github.com/continuedev/continue)、[cline/cline](https://github.com/cline/cline)、[Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode)、[anomalyco/opencode](https://github.com/anomalyco/opencode)、[Aider-AI/aider](https://github.com/Aider-AI/aider)和[RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)的最新发布与最后一次推送。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "本地LLM编程2026：Ollama模型、编辑器与工作流程指南",
      "description": "本地LLM编程：Ollama中的模型、Continue、Cline和Aider的配置、各工具的最近更新日期，以及代码生成、审查和测试的提示词，并说明哪些工具已停止维护或可能无人维护。",
      "url": "https://www.promptquorum.com/zh/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "zh",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "本地AI编程助手"
        },
        {
          "@type": "Thing",
          "name": "Ollama编程模型"
        },
        {
          "@type": "Thing",
          "name": "Continue与Ollama配置"
        },
        {
          "@type": "Thing",
          "name": "Cline与Ollama配置"
        },
        {
          "@type": "Thing",
          "name": "本地代码审查与测试生成"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "使用Ollama搭建本地编程助手的开发者"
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
      "inLanguage": "zh",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "编程应该用哪个本地LLM？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama库列出Qwen3-Coder 30B、gpt-oss 20B和Devstral Small 2 24B作为本地选项（见上表）。本页没有做基准测试，因此不排名。请选择在所需上下文下内存放得下的最大模型，并在你仓库的真实任务上试用。"
          }
        },
        {
          "@type": "Question",
          "name": "配合Ollama应该用哪个编辑器工具？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue、Cline、Kilo Code和OpenCode在本次核查前一周内都有更新。Continue、Cline和Aider都有Ollama的配置文档（Continue：`provider: ollama`；Cline：Ollama提供方与`http://localhost:11434`；Aider：`ollama_chat/<model>`）。请按工作方式选择，例如编辑器扩展或终端，并先查看最近更新日期。"
          }
        },
        {
          "@type": "Question",
          "name": "Roo Code还有人维护吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "没有。其GitHub仓库已于2026年5月15日被所有者归档，README称该扩展已停止运营。README列出社区分支ZooCode和Cline作为替代。"
          }
        },
        {
          "@type": "Question",
          "name": "Aider还有人维护吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "其GitHub最后一次推送是2026年5月22日，最新发布v0.86.0的日期是2025年8月9日。已超过六个月没有更新，因此可能已无人维护；依赖前请先查看仓库。"
          }
        },
        {
          "@type": "Question",
          "name": "编程智能体需要多少上下文？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "没有单一数字。智能体工具每次请求都会发送文件内容和历史记录。Ollama的默认值取决于显存（低于24 GiB为4k，24至48 GiB为32k，48 GiB及以上为256k），而Aider文档描述的是2k默认值，来源互相冲突。请设置`OLLAMA_CONTEXT_LENGTH`，用`ollama ps`核实，并按Cline文档的建议保持任务聚焦。"
          }
        },
        {
          "@type": "Question",
          "name": "用本地模型，我的代码会保持私密吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "提示词发送到你本机的Ollama服务器，因此这条路径不会把它们发给模型提供方。但编辑器扩展可能有自己的云功能或遥测；使用专有代码前，请阅读各工具的设置和隐私文档。"
          }
        },
        {
          "@type": "Question",
          "name": "本地模型能取代云端编程助手吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "这取决于任务、模型和你的硬件，本页没有可以下结论的基准对比。本地方案避免把提示词发给模型提供方，但受你的硬件限制；请在你仓库的代表性任务上试用并比较。"
          }
        },
        {
          "@type": "Question",
          "name": "把Ollama暴露到网络安全吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "没有保护就不安全。Ollama的本地API不要求认证（[Ollama文档](https://docs.ollama.com/api/authentication)），绑定到0.0.0.0后，任何能访问该端口的人都可以使用。请保持在localhost，或在前面放置防火墙或带认证的反向代理。"
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "如何用Ollama和Continue运行本地编程模型",
      "inLanguage": "zh",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "下载编程模型",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "以更大的上下文窗口启动Ollama",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "检查已分配的上下文和GPU使用",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "把模型添加到Continue的config.yaml",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  es: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-es.webp",
    "title": "LLMs locales para programar 2026: modelos y editores",
    "seoTitle": "LLMs locales para programar 2026: modelos y editores",
    "intro": "Un asistente de código local es un modelo que se ejecuta en tu propio ordenador más una herramienta del editor que le envía tu código y tus prompts. Esta guía enumera modelos de código disponibles en Ollama, muestra cómo conectar Continue, Cline y Aider, indica cuáles de estas herramientas siguen recibiendo actualizaciones y cubre prompts para generar código, revisarlo y crear pruebas. No incluye puntuaciones de benchmarks porque no ejecutamos ninguno.",
    "metaDescription": "LLMs locales para programar: modelos en Ollama, configuración con Continue, Cline y Aider, última actualización por herramienta y prompts para código.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Una configuración de código local combina un modelo capaz de programar, servido por Ollama, con una herramienta de editor como Continue o Cline, y necesita una ventana de contexto fijada a propósito. Comprueba la última actualización de cada herramienta antes de basarte en ella: Aider no recibe actualizaciones desde el 22 may 2026 y Roo Code se cerró el 15 may 2026.**",
    "audience": "Desarrolladores que configuran un asistente de código local con Ollama",
    "readTime": "9 min de lectura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "¿Qué modelos puedes ejecutar para programar?",
        "anchor": "#best-models"
      },
      {
        "label": "Configuración local con Ollama",
        "anchor": "#local-setup"
      },
      {
        "label": "Integración con el editor mediante Continue",
        "anchor": "#ide-integration"
      },
      {
        "label": "Herramientas de agente y estado de actualización",
        "anchor": "#agent-tools"
      },
      {
        "label": "Generación de código",
        "anchor": "#code-generation"
      },
      {
        "label": "Revisión de código",
        "anchor": "#code-review"
      },
      {
        "label": "Generación de pruebas",
        "anchor": "#test-generation"
      },
      {
        "label": "Errores comunes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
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
        "callouts": [
          {
            "type": "warning",
            "text": "Advertencia: Aider no recibe ninguna actualización desde el 22 may 2026 (más de seis meses), así que puede estar sin mantenimiento; revisa su repositorio antes de depender de él. El repositorio de Roo Code fue archivado por su propietario el 15 may 2026 y su README indica que la extensión se cerró."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Una configuración de código local combina un modelo capaz de programar, servido por Ollama, con una herramienta de editor como Continue o Cline, con la ventana de contexto fijada a propósito y la última actualización de cada herramienta comprobada."
          },
          {
            "type": "plain-terms",
            "text": "En palabras sencillas: ejecutas un modelo de IA en tu propio ordenador y un complemento de tu editor habla con él. Puede redactar código, revisarlo y escribir pruebas, pero tú sigues revisando el resultado, y conviene comprobar que el propio complemento aún tiene mantenimiento."
          }
        ],
        "items": [
          "**Modelos:** la biblioteca de Ollama lista Qwen3-Coder 30B (descarga de 19 GB, contexto 256K), gpt-oss 20B (14 GB, 128K) y Devstral Small 2 24B (15 GB, 384K). El tamaño de descarga no es la memoria que necesitas mientras el modelo se ejecuta.",
          "**Herramientas:** Continue, Cline, Kilo Code y OpenCode se actualizaron en los días previos a esta comprobación (del 9 dic 2026 al 11 dic 2026). Aider no recibe actualizaciones desde el 22 may 2026; Roo Code se cerró el 15 may 2026.",
          "**Contexto:** las herramientas de agente envían contenido de archivos e historial con cada petición. Define `OLLAMA_CONTEXT_LENGTH` y confirma el tamaño asignado con `ollama ps`.",
          "**Privacidad:** los prompts van al servidor Ollama de tu máquina, pero una extensión del editor puede tener sus propias funciones en la nube o telemetría. Revisa los ajustes de cada herramienta antes de usar código propietario.",
          "**Revisión:** trata el código generado como cualquier contribución: léelo, ejecuta las pruebas y no lo integres sin leerlo. Esta página no publica puntuaciones de benchmarks propias."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "¿Qué modelos puedes ejecutar en local para programar?",
        "content": [
          "**La biblioteca de Ollama lista varios modelos capaces de programar que se ejecutan en local; los tres de abajo son los que esta página comprobó en sus páginas de la biblioteca.** Los tres indican compatibilidad con llamadas a herramientas, que usan herramientas de agente como Cline.",
          "Esta página no los clasifica. No ejecutamos ningún benchmark y se retiraron las cifras anteriores de SWE-bench y HumanEval porque no estaban ligadas a una fuente primaria fechada. Elige el modelo más grande que quepa en tu memoria con el contexto que necesitas y pruébalo con una tarea real de tu propio repositorio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nota: «Descarga» es el tamaño de archivo que muestra la página de la biblioteca de Ollama, no la memoria necesaria en ejecución. Las ventanas de contexto mayores usan más memoria (doc de Ollama sobre longitud de contexto). Las licencias proceden de las fichas de modelo de Hugging Face (Qwen3-Coder-30B-A3B-Instruct, gpt-oss, Devstral Small 2), no de las páginas de la biblioteca de Ollama. Apache-2.0 permite uso, modificación y distribución bajo sus condiciones, así que lee el texto de la licencia para tu caso."
          }
        ],
        "rows": [
          {
            "Modelo": "Qwen3-Coder 30B-A3B",
            "Etiqueta de Ollama": "`qwen3-coder:30b`",
            "Descarga": "19 GB",
            "Contexto": "256K",
            "Licencia": "Apache-2.0"
          },
          {
            "Modelo": "gpt-oss 20B",
            "Etiqueta de Ollama": "`gpt-oss:20b`",
            "Descarga": "14 GB",
            "Contexto": "128K",
            "Licencia": "Apache-2.0"
          },
          {
            "Modelo": "Devstral Small 2 (24B)",
            "Etiqueta de Ollama": "`devstral-small-2:24b`",
            "Descarga": "15 GB",
            "Contexto": "384K",
            "Licencia": "Apache-2.0"
          }
        ],
        "columns": [
          "Modelo",
          "Etiqueta de Ollama",
          "Descarga",
          "Contexto",
          "Licencia"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "¿Cómo ejecutas un modelo de código con Ollama?",
        "content": [
          "**Descarga un modelo, inicia el servidor con la longitud de contexto que elijas y comprueba el resultado con `ollama ps`.** La doc de Ollama dice que su contexto por defecto depende de la VRAM (4k por debajo de 24 GiB, 32k de 24 a 48 GiB, 256k desde 48 GiB) y que `OLLAMA_CONTEXT_LENGTH` lo cambia; la doc de Aider describe un valor de 2k, así que las fuentes se contradicen y debes verificar el valor real.",
          "Si usas la app de escritorio de Ollama, ajusta la longitud de contexto con el control deslizante de sus ajustes en lugar de `ollama serve`. En Windows, define la variable de entorno con `setx` y reinicia el shell. Los pasos de instalación están en [cómo instalar Ollama](/es/local-llms/how-to-install-ollama)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Advertencia: no enlaces el servidor a `0.0.0.0` ni abras su puerto sin protección adicional. La API local de Ollama no requiere autenticación ([doc de Ollama](https://docs.ollama.com/api/authentication)), así que cualquiera que alcance el puerto puede usar tu modelo; usa un cortafuegos o un proxy inverso con autenticación."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "¿Cómo conectas Continue con Ollama?",
        "content": [
          "**Añade un modelo de Ollama al `config.yaml` de Continue con `provider: ollama` y la etiqueta del modelo.** La referencia de configuración de Continue lista los roles `chat`, `autocomplete`, `embed`, `rerank`, `edit`, `apply` y `summarize`; los roles por defecto son `chat`, `edit`, `apply` y `summarize`.",
          "Para el autocompletado con tabulador, asigna el rol `autocomplete` a un modelo solo si su ficha indica compatibilidad con fill-in-the-middle; esta página no lo verificó para los modelos anteriores. Los detalles de Cursor y VS Code están en [LLMs locales con VS Code y Cursor](/es/local-llms/local-llms-with-vscode-cursor)."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "¿Qué herramientas de agente siguen recibiendo actualizaciones?",
        "content": [
          "**Continue, Cline, Kilo Code y OpenCode tuvieron actualizaciones en la semana previa a esta comprobación; Aider y Roo Code no.** La fecha es la más reciente entre la última versión de GitHub y el último push, leída en la API de GitHub el 11 dic 2026. La última versión de Aider, v0.86.0, es del 9 ago 2025.",
          "Obsoleta significa sin actualización upstream desde hace más de tres meses; Aider y Roo Code superan ambos los seis meses."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Advertencia: Aider no recibe ninguna actualización desde el 22 may 2026 (más de seis meses), así que puede estar sin mantenimiento; revisa su repositorio antes de depender de él. El repositorio de Roo Code fue archivado por su propietario el 15 may 2026 y su README indica que la extensión se cerró."
          }
        ],
        "rows": [
          {
            "Herramienta": "[Continue](https://github.com/continuedev/continue)",
            "Última actualización upstream": "9 dic 2026",
            "Estado": "Activa; Apache-2.0"
          },
          {
            "Herramienta": "[Cline](https://github.com/cline/cline)",
            "Última actualización upstream": "11 dic 2026",
            "Estado": "Activa; Apache-2.0"
          },
          {
            "Herramienta": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "Última actualización upstream": "11 dic 2026",
            "Estado": "Activa; MIT"
          },
          {
            "Herramienta": "[OpenCode](https://github.com/anomalyco/opencode)",
            "Última actualización upstream": "11 dic 2026",
            "Estado": "Activa; MIT"
          },
          {
            "Herramienta": "[Aider](https://github.com/Aider-AI/aider)",
            "Última actualización upstream": "22 may 2026",
            "Estado": "Aviso: 6+ meses sin actualizar"
          },
          {
            "Herramienta": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Última actualización upstream": "15 may 2026",
            "Estado": "Archivada; extensión cerrada"
          }
        ],
        "columns": [
          "Herramienta",
          "Última actualización upstream",
          "Estado"
        ],
        "items": [
          "**Cline:** en los ajustes de Cline elige el proveedor Ollama, pon la URL base `http://localhost:11434` y selecciona el modelo. Su doc sugiere activar «Use Compact Prompt», mantener tareas acotadas y empezar una tarea nueva cuando el contexto crece.",
          "**Aider (ver la advertencia de arriba):** exporta `OLLAMA_API_BASE=http://127.0.0.1:11434` y ejecuta `aider --model ollama_chat/qwen3-coder:30b`. Su doc recomienda el prefijo `ollama_chat/` y un contexto mayor en el lado de Ollama.",
          "**Roo Code:** su README cita ZooCode, un fork de la comunidad, y Cline como alternativas. Esta página no ha revisado ZooCode."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "¿Cómo generas código con un modelo local?",
        "content": [
          "**Dale al modelo la firma, los tipos, una docstring y un ejemplo, e indica qué salida quieres.** Los prompts cortos y concretos con un formato de salida indicado son más fáciles de comprobar que las peticiones abiertas. Para redacción, sampling y plantillas, consulta [prompt engineering para modelos locales](/es/local-llms/prompt-engineering-for-local-models)."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Idea clave: una firma de función con un ejemplo de entrada y salida dice más al modelo que un párrafo de texto."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "Prompt débil",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "Mejor prompt",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "¿Cómo revisas código con un modelo local?",
        "content": [
          "**Pega el diff o la función y pide comprobaciones concretas: errores, manejo de errores, problemas de seguridad, nombres.** Un modelo solo ve lo que le das; incluye los tipos cercanos y el comportamiento previsto."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Advertencia: un modelo que revisa un fragmento no ve todo tu sistema. Úsalo como un par de ojos extra junto a linters, pruebas y revisión humana, no en su lugar."
          }
        ],
        "items": [
          "Prompt: «Revisa esta función en busca de errores, fallos sin gestionar y problemas de seguridad. Lista cada hallazgo con la línea y una corrección.»",
          "Pide los hallazgos en forma de lista para comprobar cada uno contra el código.",
          "Verifica tú mismo cada cambio sugerido; los modelos pueden señalar problemas que no existen."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "¿Cómo generas pruebas con un modelo local?",
        "content": [
          "**Dale la función y pide pruebas en tu framework, nombrando los casos: normales, límite y de error.** Ejecuta las pruebas generadas y léelas: una prueba que siempre pasa no demuestra nada. Ejemplo de petición: «Escribe pruebas pytest para esta función: tres casos normales, tres casos límite, dos casos de error.»"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "Buena práctica: ejecuta las pruebas antes y después de cambiar el código, y comprueba que al menos una prueba generada falla cuando rompes la función a propósito."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "¿Cuáles son los errores comunes en configuraciones de código locales?",
        "items": [
          "**Basarse en una herramienta sin mantenimiento.** Comprueba la última actualización upstream antes de adoptar una herramienta; Aider y Roo Code están señaladas arriba.",
          "**Usar el contexto por defecto en trabajo con agentes.** Los agentes envían muchos archivos; define `OLLAMA_CONTEXT_LENGTH` y comprueba `ollama ps`.",
          "**Integrar código generado sin leerlo.** Revísalo y ejecuta las pruebas.",
          "**Dar por hecha la privacidad solo por el modelo.** El modelo se ejecuta en local, pero las extensiones, la telemetría o las opciones en la nube de la herramienta del editor aún pueden enviar datos; revisa los ajustes.",
          "**Exponer Ollama a la red.** La API local de Ollama no requiere autenticación; mantenlo en localhost o protégelo."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué LLM local debo usar para programar?",
            "a": "La biblioteca de Ollama lista Qwen3-Coder 30B, gpt-oss 20B y Devstral Small 2 24B como opciones locales (ver la tabla de arriba). Esta página no los clasifica porque no ejecutó benchmarks. Elige el más grande que quepa en tu memoria con el contexto necesario y pruébalo con una tarea real de tu repositorio."
          },
          {
            "q": "¿Qué herramienta de editor debo usar con Ollama?",
            "a": "Continue, Cline, Kilo Code y OpenCode tuvieron actualizaciones en la semana previa a esta comprobación. Continue, Cline y Aider documentan una configuración con Ollama (Continue: `provider: ollama`; Cline: proveedor Ollama con `http://localhost:11434`; Aider: `ollama_chat/<model>`). Elige según tu forma de trabajar, extensión de editor o terminal, y comprueba primero la fecha de la última actualización."
          },
          {
            "q": "¿Roo Code sigue con mantenimiento?",
            "a": "No. Su repositorio de GitHub fue archivado por el propietario el 15 may 2026 y el README indica que la extensión se cerró. El README cita ZooCode, un fork de la comunidad, y Cline como alternativas."
          },
          {
            "q": "¿Aider sigue con mantenimiento?",
            "a": "Su último push en GitHub fue el 22 may 2026 y su última versión, v0.86.0, es del 9 ago 2025. Son más de seis meses sin actualización, así que puede estar sin mantenimiento; revisa el repositorio antes de depender de él."
          },
          {
            "q": "¿Cuánto contexto necesitan los agentes de código?",
            "a": "No hay una cifra única. Las herramientas de agente envían contenido de archivos e historial con cada petición. El valor por defecto de Ollama depende de la VRAM (4k por debajo de 24 GiB, 32k de 24 a 48 GiB, 256k desde 48 GiB), mientras que la doc de Aider describe uno de 2k; las fuentes se contradicen. Define `OLLAMA_CONTEXT_LENGTH`, verifica con `ollama ps` y mantén las tareas acotadas, como aconseja la doc de Cline."
          },
          {
            "q": "¿Mi código sigue siendo privado con un modelo local?",
            "a": "Los prompts van al servidor Ollama de tu propia máquina, por lo que por esa vía no se envían a un proveedor de modelos. La extensión del editor aún puede tener funciones en la nube o telemetría propias; lee los ajustes y la documentación de privacidad de cada herramienta antes de usar código propietario."
          },
          {
            "q": "¿Puede un modelo local sustituir a un asistente de código en la nube?",
            "a": "Depende de la tarea, el modelo y tu hardware, y esta página no tiene una comparación de benchmarks que lo resuelva. Una configuración local evita enviar prompts a un proveedor de modelos, pero está limitada por tu hardware; pruébala con una tarea representativa de tu repositorio y compara."
          },
          {
            "q": "¿Es seguro exponer Ollama a mi red?",
            "a": "No sin protección. La API local de Ollama no requiere autenticación ([doc de Ollama](https://docs.ollama.com/api/authentication)), y al enlazarlo a 0.0.0.0 cualquiera que alcance el puerto puede usarlo. Mantenlo en localhost o pon delante un cortafuegos o un proxy inverso con autenticación."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejor asistente de código con IA para LLMs locales](/es/local-llms/best-ai-coding-assistant-local-llm) — Compara Cursor, Continue y otras herramientas de editor.",
          "[Revisión de código con IA local vs CodeRabbit](/es/local-llms/local-ai-code-review-vs-coderabbit) — Canal de revisión autoalojado frente a un bot SaaS.",
          "[LLMs locales con VS Code y Cursor](/es/local-llms/local-llms-with-vscode-cursor) — Guía de configuración para ambos editores.",
          "[Prompt engineering para modelos locales](/es/local-llms/prompt-engineering-for-local-models) — Plantillas, sampling y salida estructurada.",
          "[Mejores LLMs locales para programar](/es/local-llms/best-local-llms-for-coding) — Comparativa de modelos para código.",
          "[Guía de hardware para LLMs locales](/es/local-llms/local-llm-hardware-guide) — Requisitos de GPU y memoria.",
          "[RAG local para buscar en código](/es/local-llms/local-rag-2026) — Busca en el código existente por significado.",
          "[IA local privada para empresas](/es/local-llms/private-local-ai-for-business) — Despliegue y cumplimiento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Ollama: autenticación de la API](https://docs.ollama.com/api/authentication) — autenticación de la API — la API local no requiere autenticación.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — ficha del modelo — licencia.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — ficha del modelo — licencia.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — etiquetas, tamaños de descarga y ventanas de contexto.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — etiquetas, tamaños y ventana de contexto.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — etiquetas, tamaños, contexto y capacidades.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — licencia, número de parámetros y longitud de contexto.",
          "[Ollama context length](https://docs.ollama.com/context-length) — contexto por defecto según VRAM y `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — campos y roles de config.yaml.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — configuración del proveedor Ollama y consejos de contexto.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — configuración de Ollama y advertencia del contexto de 2k.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — banner de archivo y aviso de cierre.",
          "API de GitHub, leída el 11 dic 2026: última versión y último push de [continuedev/continue](https://github.com/continuedev/continue), [cline/cline](https://github.com/cline/cline), [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode), [anomalyco/opencode](https://github.com/anomalyco/opencode), [Aider-AI/aider](https://github.com/Aider-AI/aider) y [RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LLMs locales para programar 2026: modelos y editores",
      "description": "LLMs locales para programar: modelos en Ollama, configuración con Continue, Cline y Aider, última actualización por herramienta y prompts para código.",
      "url": "https://www.promptquorum.com/es/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "es",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Asistente de código local con IA"
        },
        {
          "@type": "Thing",
          "name": "Modelos de código en Ollama"
        },
        {
          "@type": "Thing",
          "name": "Configuración de Continue con Ollama"
        },
        {
          "@type": "Thing",
          "name": "Configuración de Cline con Ollama"
        },
        {
          "@type": "Thing",
          "name": "Revisión de código y generación de pruebas en local"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Desarrolladores que configuran un asistente de código local con Ollama"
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
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Qué LLM local debo usar para programar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "La biblioteca de Ollama lista Qwen3-Coder 30B, gpt-oss 20B y Devstral Small 2 24B como opciones locales (ver la tabla de arriba). Esta página no los clasifica porque no ejecutó benchmarks. Elige el más grande que quepa en tu memoria con el contexto necesario y pruébalo con una tarea real de tu repositorio."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué herramienta de editor debo usar con Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue, Cline, Kilo Code y OpenCode tuvieron actualizaciones en la semana previa a esta comprobación. Continue, Cline y Aider documentan una configuración con Ollama (Continue: `provider: ollama`; Cline: proveedor Ollama con `http://localhost:11434`; Aider: `ollama_chat/<model>`). Elige según tu forma de trabajar, extensión de editor o terminal, y comprueba primero la fecha de la última actualización."
          }
        },
        {
          "@type": "Question",
          "name": "¿Roo Code sigue con mantenimiento?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Su repositorio de GitHub fue archivado por el propietario el 15 may 2026 y el README indica que la extensión se cerró. El README cita ZooCode, un fork de la comunidad, y Cline como alternativas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Aider sigue con mantenimiento?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Su último push en GitHub fue el 22 may 2026 y su última versión, v0.86.0, es del 9 ago 2025. Son más de seis meses sin actualización, así que puede estar sin mantenimiento; revisa el repositorio antes de depender de él."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánto contexto necesitan los agentes de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No hay una cifra única. Las herramientas de agente envían contenido de archivos e historial con cada petición. El valor por defecto de Ollama depende de la VRAM (4k por debajo de 24 GiB, 32k de 24 a 48 GiB, 256k desde 48 GiB), mientras que la doc de Aider describe uno de 2k; las fuentes se contradicen. Define `OLLAMA_CONTEXT_LENGTH`, verifica con `ollama ps` y mantén las tareas acotadas, como aconseja la doc de Cline."
          }
        },
        {
          "@type": "Question",
          "name": "¿Mi código sigue siendo privado con un modelo local?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Los prompts van al servidor Ollama de tu propia máquina, por lo que por esa vía no se envían a un proveedor de modelos. La extensión del editor aún puede tener funciones en la nube o telemetría propias; lee los ajustes y la documentación de privacidad de cada herramienta antes de usar código propietario."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puede un modelo local sustituir a un asistente de código en la nube?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende de la tarea, el modelo y tu hardware, y esta página no tiene una comparación de benchmarks que lo resuelva. Una configuración local evita enviar prompts a un proveedor de modelos, pero está limitada por tu hardware; pruébala con una tarea representativa de tu repositorio y compara."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es seguro exponer Ollama a mi red?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No sin protección. La API local de Ollama no requiere autenticación ([doc de Ollama](https://docs.ollama.com/api/authentication)), y al enlazarlo a 0.0.0.0 cualquiera que alcance el puerto puede usarlo. Mantenlo en localhost o pon delante un cortafuegos o un proxy inverso con autenticación."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Cómo ejecutar un modelo de código local con Ollama y Continue",
      "inLanguage": "es",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Descargar un modelo de código",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Iniciar Ollama con una ventana de contexto mayor",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Comprobar el contexto asignado y el uso de GPU",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Añadir el modelo al config.yaml de Continue",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  ar: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-ar.webp",
    "title": "نماذج LLM المحلية للبرمجة 2026: النماذج والمحررات",
    "seoTitle": "نماذج LLM المحلية للبرمجة 2026: النماذج والمحررات",
    "intro": "المساعد البرمجي المحلي هو نموذج يعمل على حاسوبك مع أداة في المحرر ترسل إليه شيفرتك وأوامرك. يسرد هذا الدليل نماذج برمجة متاحة في Ollama، ويوضح كيفية ربط Continue وCline وAider، ويبيّن أيٌّ من هذه الأدوات ما زال يتلقى تحديثات، ويغطي أوامر توليد الشيفرة ومراجعتها وكتابة الاختبارات. لا يتضمن أي نتائج اختبارات أداء لأننا لم نجرِ أيًّا منها.",
    "metaDescription": "نماذج LLM المحلية للبرمجة: النماذج في Ollama والإعداد مع Continue وCline وAider وتاريخ آخر تحديث لكل أداة وأوامر توليد الشيفرة ومراجعتها واختبارها.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**يجمع إعداد البرمجة المحلي بين نموذج قادر على البرمجة يقدّمه Ollama وأداة محرر مثل Continue أو Cline، ويحتاج إلى نافذة سياق تحددها عن قصد. تحقق من آخر تحديث لكل أداة قبل الاعتماد عليها: لم يتلقَّ Aider أي تحديث منذ 22 مايو 2026، وأُوقف Roo Code في 15 مايو 2026.**",
    "audience": "المطورون الذين يعدّون مساعدًا برمجيًا محليًا باستخدام Ollama",
    "readTime": "9 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "أي النماذج يمكنك تشغيلها للبرمجة؟",
        "anchor": "#best-models"
      },
      {
        "label": "الإعداد المحلي مع Ollama",
        "anchor": "#local-setup"
      },
      {
        "label": "التكامل مع المحرر عبر Continue",
        "anchor": "#ide-integration"
      },
      {
        "label": "أدوات الوكلاء وحالة تحديثها",
        "anchor": "#agent-tools"
      },
      {
        "label": "توليد الشيفرة",
        "anchor": "#code-generation"
      },
      {
        "label": "مراجعة الشيفرة",
        "anchor": "#code-review"
      },
      {
        "label": "توليد الاختبارات",
        "anchor": "#test-generation"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "#common-mistakes"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "#faq"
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
        "callouts": [
          {
            "type": "warning",
            "text": "تحذير: لم يتلقَّ Aider أي تحديث منذ 22 مايو 2026 (أكثر من ستة أشهر)، فقد يكون غير مصان؛ تحقق من مستودعه قبل الاعتماد عليه. أرشف مالك مستودع Roo Code المستودع في 15 مايو 2026، ويذكر ملف README أن الإضافة أُوقفت."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يجمع إعداد البرمجة المحلي بين نموذج قادر على البرمجة يقدّمه Ollama وأداة محرر مثل Continue أو Cline، مع نافذة سياق محددة عن قصد والتحقق من آخر تحديث لكل أداة."
          },
          {
            "type": "plain-terms",
            "text": "ببساطة: تشغّل نموذج ذكاء اصطناعي على حاسوبك وتتحدث إليه إضافة في محررك. يمكنه صياغة الشيفرة ومراجعتها وكتابة الاختبارات، لكنك تراجع النتيجة بنفسك، ومن الجيد التحقق من أن الإضافة نفسها ما زالت مصانة."
          }
        ],
        "items": [
          "**النماذج:** تسرد مكتبة Ollama النماذج Qwen3-Coder 30B (تنزيل 19 GB وسياق 256K) وgpt-oss 20B (14 GB و128K) وDevstral Small 2 24B (15 GB و384K). حجم التنزيل ليس الذاكرة التي تحتاجها أثناء التشغيل.",
          "**الأدوات:** حُدّثت Continue وCline وKilo Code وOpenCode في الأيام التي سبقت هذا الفحص (من 9 ديسمبر 2026 إلى 11 ديسمبر 2026). لم يتلقَّ Aider أي تحديث منذ 22 مايو 2026؛ وأُوقف Roo Code في 15 مايو 2026.",
          "**السياق:** ترسل أدوات الوكلاء محتوى الملفات والسجل مع كل طلب. اضبط `OLLAMA_CONTEXT_LENGTH` وتأكد من الحجم المخصص بـ `ollama ps`.",
          "**الخصوصية:** تذهب الأوامر إلى خادم Ollama على جهازك، لكن إضافة المحرر قد تملك ميزات سحابية أو قياسًا عن بُعد خاصًا بها. راجع إعدادات كل أداة قبل استخدام شيفرة مملوكة.",
          "**المراجعة:** عامل الشيفرة المولَّدة كأي مساهمة: اقرأها وشغّل الاختبارات ولا تدمجها دون قراءة. لا تنشر هذه الصفحة نتائج اختبارات أداء خاصة بها."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "أي النماذج يمكنك تشغيلها محليًا للبرمجة؟",
        "content": [
          "**تسرد مكتبة Ollama عدة نماذج قادرة على البرمجة تعمل محليًا؛ النماذج الثلاثة أدناه هي التي راجعتها هذه الصفحة في صفحاتها بالمكتبة.** تذكر الثلاثة دعم استدعاء الأدوات الذي تستخدمه أدوات الوكلاء مثل Cline.",
          "لا ترتّب هذه الصفحة النماذج. لم نجرِ أي اختبار أداء، وأُزيلت أرقام SWE-bench وHumanEval السابقة لأنها لم تكن مرتبطة بمصدر أولي مؤرَّخ. اختر أكبر نموذج يتسع في ذاكرتك مع السياق الذي تحتاجه، ثم جرّبه على مهمة حقيقية من مستودعك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ملاحظة: «التنزيل» هو حجم الملف المعروض في صفحة مكتبة Ollama، وليس الذاكرة اللازمة أثناء التشغيل. نوافذ السياق الأكبر تستهلك ذاكرة أكثر (وثائق Ollama عن طول السياق). التراخيص مأخوذة من بطاقات نماذج Hugging Face (Qwen3-Coder-30B-A3B-Instruct وgpt-oss وDevstral Small 2) وليست من صفحات مكتبة Ollama. Apache-2.0 يسمح بالاستخدام والتعديل والتوزيع وفق شروطه، فاقرأ نص الترخيص لحالتك."
          }
        ],
        "rows": [
          {
            "النموذج": "Qwen3-Coder 30B-A3B",
            "وسم Ollama": "`qwen3-coder:30b`",
            "التنزيل": "19 GB",
            "السياق": "256K",
            "الترخيص": "Apache-2.0"
          },
          {
            "النموذج": "gpt-oss 20B",
            "وسم Ollama": "`gpt-oss:20b`",
            "التنزيل": "14 GB",
            "السياق": "128K",
            "الترخيص": "Apache-2.0"
          },
          {
            "النموذج": "Devstral Small 2 (24B)",
            "وسم Ollama": "`devstral-small-2:24b`",
            "التنزيل": "15 GB",
            "السياق": "384K",
            "الترخيص": "Apache-2.0"
          }
        ],
        "columns": [
          "النموذج",
          "وسم Ollama",
          "التنزيل",
          "السياق",
          "الترخيص"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "كيف تشغّل نموذج برمجة باستخدام Ollama؟",
        "content": [
          "**نزّل نموذجًا، وابدأ الخادم بطول سياق تختاره، وتحقق من النتيجة بـ `ollama ps`.** تقول وثائق Ollama إن سياقه الافتراضي يعتمد على VRAM (4k تحت 24 GiB، و32k من 24 إلى 48 GiB، و256k من 48 GiB) وإن `OLLAMA_CONTEXT_LENGTH` يغيّره؛ وتصف وثائق Aider قيمة افتراضية 2k، فالمصادر متعارضة وعليك التحقق من القيمة الفعلية.",
          "إذا كنت تستخدم تطبيق Ollama المكتبي، فاضبط طول السياق بالمنزلق في إعداداته بدل `ollama serve`. في Windows اضبط متغير البيئة بـ `setx` وأعد تشغيل الصدفة. خطوات التثبيت في [كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تحذير: لا تربط الخادم بالعنوان `0.0.0.0` ولا تفتح منفذه دون حماية إضافية. لا تتطلب واجهة Ollama المحلية مصادقة ([وثائق Ollama](https://docs.ollama.com/api/authentication))، لذا يستطيع أي شخص يصل إلى المنفذ استخدام نموذجك؛ استخدم جدارًا ناريًا أو وكيلًا عكسيًا يتطلب مصادقة."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "كيف تربط Continue بـ Ollama؟",
        "content": [
          "**أضف نموذج Ollama إلى ملف `config.yaml` في Continue مع `provider: ollama` ووسم النموذج.** يسرد مرجع إعدادات Continue الأدوار `chat` و`autocomplete` و`embed` و`rerank` و`edit` و`apply` و`summarize`؛ والأدوار الافتراضية هي `chat` و`edit` و`apply` و`summarize`.",
          "للإكمال التلقائي بزر Tab، امنح النموذج دور `autocomplete` فقط إذا ذكرت بطاقته دعم fill-in-the-middle؛ لم تتحقق هذه الصفحة من ذلك للنماذج أعلاه. تفاصيل Cursor وVS Code في [نماذج LLM المحلية مع VS Code وCursor](/ar/local-llms/local-llms-with-vscode-cursor)."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "أي أدوات الوكلاء ما زالت تتلقى تحديثات؟",
        "content": [
          "**حصلت Continue وCline وKilo Code وOpenCode على تحديثات خلال الأسبوع الذي سبق هذا الفحص؛ أما Aider وRoo Code فلا.** التاريخ هو الأحدث بين آخر إصدار على GitHub وآخر دفع (push)، قُرئ من واجهة GitHub البرمجية في 11 ديسمبر 2026. آخر إصدار لـ Aider، v0.86.0، مؤرّخ في 9 أغسطس 2025.",
          "المقصود بالمتقادم عدم وجود تحديث من المصدر منذ أكثر من ثلاثة أشهر؛ وكلٌّ من Aider وRoo Code تجاوز ستة أشهر."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "تحذير: لم يتلقَّ Aider أي تحديث منذ 22 مايو 2026 (أكثر من ستة أشهر)، فقد يكون غير مصان؛ تحقق من مستودعه قبل الاعتماد عليه. أرشف مالك مستودع Roo Code المستودع في 15 مايو 2026، ويذكر ملف README أن الإضافة أُوقفت."
          }
        ],
        "rows": [
          {
            "الأداة": "[Continue](https://github.com/continuedev/continue)",
            "آخر تحديث من المصدر": "9 ديسمبر 2026",
            "الحالة": "نشطة؛ Apache-2.0"
          },
          {
            "الأداة": "[Cline](https://github.com/cline/cline)",
            "آخر تحديث من المصدر": "11 ديسمبر 2026",
            "الحالة": "نشطة؛ Apache-2.0"
          },
          {
            "الأداة": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "آخر تحديث من المصدر": "11 ديسمبر 2026",
            "الحالة": "نشطة؛ MIT"
          },
          {
            "الأداة": "[OpenCode](https://github.com/anomalyco/opencode)",
            "آخر تحديث من المصدر": "11 ديسمبر 2026",
            "الحالة": "نشطة؛ MIT"
          },
          {
            "الأداة": "[Aider](https://github.com/Aider-AI/aider)",
            "آخر تحديث من المصدر": "22 مايو 2026",
            "الحالة": "تحذير: 6+ أشهر بلا تحديث"
          },
          {
            "الأداة": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "آخر تحديث من المصدر": "15 مايو 2026",
            "الحالة": "مؤرشفة؛ الإضافة أُوقفت"
          }
        ],
        "columns": [
          "الأداة",
          "آخر تحديث من المصدر",
          "الحالة"
        ],
        "items": [
          "**Cline:** في إعدادات Cline اختر مزوّد Ollama واضبط عنوان URL الأساسي على `http://localhost:11434` واختر النموذج. تقترح وثائقه تفعيل «Use Compact Prompt» وإبقاء المهام مركّزة وبدء مهمة جديدة عندما يكبر السياق.",
          "**Aider (انظر التحذير أعلاه):** صدّر `OLLAMA_API_BASE=http://127.0.0.1:11434` ثم نفّذ `aider --model ollama_chat/qwen3-coder:30b`. توصي وثائقه بالبادئة `ollama_chat/` وبسياق أكبر من جهة Ollama.",
          "**Roo Code:** يذكر ملف README الخاص به ZooCode، وهو تفرّع من المجتمع، وCline كبديلين. لم تراجع هذه الصفحة ZooCode."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "كيف تولّد الشيفرة بنموذج محلي؟",
        "content": [
          "**أعطِ النموذج التوقيع والأنواع ووصف الدالة (docstring) ومثالًا، وحدّد المخرجات التي تريدها.** الأوامر القصيرة المحددة مع تنسيق مخرجات مذكور أسهل في التحقق من الطلبات المفتوحة. للصياغة وأخذ العينات والقوالب راجع [هندسة الأوامر للنماذج المحلية](/ar/local-llms/prompt-engineering-for-local-models)."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "فكرة أساسية: توقيع الدالة مع مثال للمدخلات والمخرجات يخبر النموذج أكثر من فقرة نثرية."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "أمر ضعيف",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "أمر أفضل",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "كيف تراجع الشيفرة بنموذج محلي؟",
        "content": [
          "**الصق الفرق (diff) أو الدالة واطلب فحوصات محددة: الأخطاء ومعالجة الأخطاء ومشكلات الأمان والتسمية.** لا يرى النموذج إلا ما تعطيه إياه؛ فضمّن الأنواع المحيطة والسلوك المقصود."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "تحذير: النموذج الذي يراجع مقتطفًا لا يرى نظامك كله. استخدمه كزوج عيون إضافي بجانب أدوات الفحص والاختبارات والمراجعة البشرية، لا بدلًا منها."
          }
        ],
        "items": [
          "الأمر: «راجع هذه الدالة بحثًا عن أخطاء وحالات خطأ غير معالجة ومشكلات أمان. اذكر كل ملاحظة مع السطر والإصلاح.»",
          "اطلب الملاحظات في قائمة لتتحقق من كل واحدة منها في الشيفرة.",
          "تحقق بنفسك من كل تغيير مقترح؛ فقد تُبلّغ النماذج عن مشكلات غير موجودة."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "كيف تولّد الاختبارات بنموذج محلي؟",
        "content": [
          "**أعطِ الدالة واطلب اختبارات في إطار عملك مع تسمية الحالات: عادية وحدّية وحالات خطأ.** شغّل الاختبارات المولَّدة واقرأها: اختبار ينجح دائمًا لا يثبت شيئًا. مثال على الطلب: «اكتب اختبارات pytest لهذه الدالة: ثلاث حالات عادية وثلاث حدّية وحالتا خطأ.»"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "أفضل ممارسة: شغّل الاختبارات قبل تعديل الشيفرة وبعده، وتأكد أن اختبارًا مولَّدًا واحدًا على الأقل يفشل عندما تكسر الدالة عمدًا."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ما الأخطاء الشائعة في إعدادات البرمجة المحلية؟",
        "items": [
          "**البناء على أداة غير مصانة.** تحقق من آخر تحديث من المصدر قبل اعتماد أداة؛ وقد وُسم Aider وRoo Code أعلاه.",
          "**استخدام السياق الافتراضي في عمل الوكلاء.** يرسل الوكلاء ملفات كثيرة؛ اضبط `OLLAMA_CONTEXT_LENGTH` وافحص `ollama ps`.",
          "**دمج شيفرة مولَّدة دون قراءتها.** راجعها وشغّل الاختبارات.",
          "**افتراض الخصوصية من النموذج وحده.** يعمل النموذج محليًا، لكن الإضافات أو القياس عن بُعد أو الخيارات السحابية في أداة المحرر قد ترسل بيانات؛ راجع الإعدادات.",
          "**عرض Ollama على الشبكة.** لا تتطلب واجهة Ollama المحلية مصادقة؛ أبقِه على localhost أو احمِه."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "أي نموذج LLM محلي أستخدم للبرمجة؟",
            "a": "تسرد مكتبة Ollama النماذج Qwen3-Coder 30B وgpt-oss 20B وDevstral Small 2 24B كخيارات محلية (انظر الجدول أعلاه). لا ترتّبها هذه الصفحة لأنها لم تجرِ اختبارات أداء. اختر أكبرها اتساعًا في ذاكرتك مع السياق المطلوب وجرّبه على مهمة حقيقية من مستودعك."
          },
          {
            "q": "أي أداة محرر أستخدم مع Ollama؟",
            "a": "حصلت Continue وCline وKilo Code وOpenCode على تحديثات خلال الأسبوع الذي سبق هذا الفحص. توثّق Continue وCline وAider إعدادًا مع Ollama (Continue: `provider: ollama`؛ Cline: مزوّد Ollama مع `http://localhost:11434`؛ Aider: ‏`ollama_chat/<model>`). اختر بحسب أسلوب عملك، إضافة محرر أو طرفية، وتحقق أولًا من تاريخ آخر تحديث."
          },
          {
            "q": "هل ما زال Roo Code مصانًا؟",
            "a": "لا. أرشف المالك مستودعه على GitHub في 15 مايو 2026، ويذكر README أن الإضافة أُوقفت. ويذكر README الأداة ZooCode، وهي تفرّع من المجتمع، وCline كبديلين."
          },
          {
            "q": "هل ما زال Aider مصانًا؟",
            "a": "كان آخر دفع له على GitHub في 22 مايو 2026، وآخر إصدار له v0.86.0 مؤرّخ في 9 أغسطس 2025. هذه أكثر من ستة أشهر بلا تحديث، فقد يكون غير مصان؛ تحقق من المستودع قبل الاعتماد عليه."
          },
          {
            "q": "كم من السياق تحتاج وكلاء البرمجة؟",
            "a": "لا يوجد رقم واحد. ترسل أدوات الوكلاء محتوى الملفات والسجل مع كل طلب. يعتمد الافتراضي في Ollama على VRAM (4k تحت 24 GiB، و32k من 24 إلى 48 GiB، و256k من 48 GiB)، بينما تصف وثائق Aider قيمة 2k؛ فالمصادر متعارضة. اضبط `OLLAMA_CONTEXT_LENGTH` وتحقق بـ `ollama ps` وأبقِ المهام مركّزة كما تنصح وثائق Cline."
          },
          {
            "q": "هل تبقى شيفرتي خاصة مع نموذج محلي؟",
            "a": "تذهب الأوامر إلى خادم Ollama على جهازك، فلا تُرسل بهذا المسار إلى مزوّد نموذج. غير أن إضافة المحرر قد تملك ميزات سحابية أو قياسًا عن بُعد خاصًا بها؛ فاقرأ إعدادات كل أداة ووثائق خصوصيتها قبل استخدام شيفرة مملوكة."
          },
          {
            "q": "هل يمكن لنموذج محلي أن يحل محل مساعد برمجة سحابي؟",
            "a": "يعتمد ذلك على المهمة والنموذج وعتادك، وليس في هذه الصفحة مقارنة اختبارات أداء تحسم الأمر. يتجنب الإعداد المحلي إرسال الأوامر إلى مزوّد نموذج لكنه محدود بعتادك؛ جرّبه على مهمة تمثيلية من مستودعك وقارن."
          },
          {
            "q": "هل من الآمن عرض Ollama على شبكتي؟",
            "a": "ليس دون حماية. لا تتطلب واجهة Ollama المحلية مصادقة ([وثائق Ollama](https://docs.ollama.com/api/authentication))، وعند ربطه بالعنوان 0.0.0.0 يستطيع أي شخص يصل إلى المنفذ استخدامه. أبقِه على localhost أو ضع أمامه جدارًا ناريًا أو وكيلًا عكسيًا يتطلب مصادقة."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل مساعد برمجة بالذكاء الاصطناعي لنماذج LLM المحلية](/ar/local-llms/best-ai-coding-assistant-local-llm) — قارن Cursor وContinue وأدوات محررات أخرى.",
          "[مراجعة الشيفرة بالذكاء الاصطناعي محليًا مقابل CodeRabbit](/ar/local-llms/local-ai-code-review-vs-coderabbit) — مسار مراجعة مستضاف ذاتيًا مقابل روبوت مراجعة SaaS.",
          "[نماذج LLM المحلية مع VS Code وCursor](/ar/local-llms/local-llms-with-vscode-cursor) — دليل الإعداد للمحررين.",
          "[هندسة الأوامر للنماذج المحلية](/ar/local-llms/prompt-engineering-for-local-models) — القوالب وأخذ العينات والمخرجات المنظّمة.",
          "[أفضل نماذج LLM المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) — مقارنة النماذج للبرمجة.",
          "[دليل عتاد نماذج LLM المحلية](/ar/local-llms/local-llm-hardware-guide) — متطلبات وحدة المعالجة الرسومية والذاكرة.",
          "[RAG المحلي للبحث في الشيفرة](/ar/local-llms/local-rag-2026) — ابحث في الشيفرة الحالية بالمعنى.",
          "[ذكاء اصطناعي محلي خاص للأعمال](/ar/local-llms/private-local-ai-for-business) — النشر والامتثال."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Ollama: مصادقة الواجهة](https://docs.ollama.com/api/authentication) — مصادقة واجهة البرمجة — الواجهة المحلية لا تتطلب مصادقة.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — بطاقة النموذج — الترخيص.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — بطاقة النموذج — الترخيص.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — الوسوم وأحجام التنزيل ونوافذ السياق.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — الوسوم والأحجام ونافذة السياق.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — الوسوم والأحجام والسياق والقدرات.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — الترخيص وعدد المعاملات وطول السياق.",
          "[Ollama context length](https://docs.ollama.com/context-length) — السياق الافتراضي بحسب VRAM والمتغير `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — حقول config.yaml والأدوار.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — إعداد مزوّد Ollama ونصائح السياق.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — إعداد Ollama وتحذير سياق 2k.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — شريط الأرشفة وإشعار الإيقاف.",
          "واجهة GitHub البرمجية، قُرئت في 11 ديسمبر 2026: آخر إصدار وآخر دفع لكلٍّ من [continuedev/continue](https://github.com/continuedev/continue) و[cline/cline](https://github.com/cline/cline) و[Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode) و[anomalyco/opencode](https://github.com/anomalyco/opencode) و[Aider-AI/aider](https://github.com/Aider-AI/aider) و[RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "نماذج LLM المحلية للبرمجة 2026: النماذج والمحررات",
      "description": "نماذج LLM المحلية للبرمجة: النماذج في Ollama والإعداد مع Continue وCline وAider وتاريخ آخر تحديث لكل أداة وأوامر توليد الشيفرة ومراجعتها واختبارها.",
      "url": "https://www.promptquorum.com/ar/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "ar",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "مساعد برمجة محلي بالذكاء الاصطناعي"
        },
        {
          "@type": "Thing",
          "name": "نماذج البرمجة في Ollama"
        },
        {
          "@type": "Thing",
          "name": "إعداد Continue مع Ollama"
        },
        {
          "@type": "Thing",
          "name": "إعداد Cline مع Ollama"
        },
        {
          "@type": "Thing",
          "name": "مراجعة الشيفرة وتوليد الاختبارات محليًا"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "المطورون الذين يعدّون مساعدًا برمجيًا محليًا باستخدام Ollama"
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
      "inLanguage": "ar",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "أي نموذج LLM محلي أستخدم للبرمجة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تسرد مكتبة Ollama النماذج Qwen3-Coder 30B وgpt-oss 20B وDevstral Small 2 24B كخيارات محلية (انظر الجدول أعلاه). لا ترتّبها هذه الصفحة لأنها لم تجرِ اختبارات أداء. اختر أكبرها اتساعًا في ذاكرتك مع السياق المطلوب وجرّبه على مهمة حقيقية من مستودعك."
          }
        },
        {
          "@type": "Question",
          "name": "أي أداة محرر أستخدم مع Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "حصلت Continue وCline وKilo Code وOpenCode على تحديثات خلال الأسبوع الذي سبق هذا الفحص. توثّق Continue وCline وAider إعدادًا مع Ollama (Continue: `provider: ollama`؛ Cline: مزوّد Ollama مع `http://localhost:11434`؛ Aider: ‏`ollama_chat/<model>`). اختر بحسب أسلوب عملك، إضافة محرر أو طرفية، وتحقق أولًا من تاريخ آخر تحديث."
          }
        },
        {
          "@type": "Question",
          "name": "هل ما زال Roo Code مصانًا؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. أرشف المالك مستودعه على GitHub في 15 مايو 2026، ويذكر README أن الإضافة أُوقفت. ويذكر README الأداة ZooCode، وهي تفرّع من المجتمع، وCline كبديلين."
          }
        },
        {
          "@type": "Question",
          "name": "هل ما زال Aider مصانًا؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "كان آخر دفع له على GitHub في 22 مايو 2026، وآخر إصدار له v0.86.0 مؤرّخ في 9 أغسطس 2025. هذه أكثر من ستة أشهر بلا تحديث، فقد يكون غير مصان؛ تحقق من المستودع قبل الاعتماد عليه."
          }
        },
        {
          "@type": "Question",
          "name": "كم من السياق تحتاج وكلاء البرمجة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا يوجد رقم واحد. ترسل أدوات الوكلاء محتوى الملفات والسجل مع كل طلب. يعتمد الافتراضي في Ollama على VRAM (4k تحت 24 GiB، و32k من 24 إلى 48 GiB، و256k من 48 GiB)، بينما تصف وثائق Aider قيمة 2k؛ فالمصادر متعارضة. اضبط `OLLAMA_CONTEXT_LENGTH` وتحقق بـ `ollama ps` وأبقِ المهام مركّزة كما تنصح وثائق Cline."
          }
        },
        {
          "@type": "Question",
          "name": "هل تبقى شيفرتي خاصة مع نموذج محلي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تذهب الأوامر إلى خادم Ollama على جهازك، فلا تُرسل بهذا المسار إلى مزوّد نموذج. غير أن إضافة المحرر قد تملك ميزات سحابية أو قياسًا عن بُعد خاصًا بها؛ فاقرأ إعدادات كل أداة ووثائق خصوصيتها قبل استخدام شيفرة مملوكة."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن لنموذج محلي أن يحل محل مساعد برمجة سحابي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد ذلك على المهمة والنموذج وعتادك، وليس في هذه الصفحة مقارنة اختبارات أداء تحسم الأمر. يتجنب الإعداد المحلي إرسال الأوامر إلى مزوّد نموذج لكنه محدود بعتادك؛ جرّبه على مهمة تمثيلية من مستودعك وقارن."
          }
        },
        {
          "@type": "Question",
          "name": "هل من الآمن عرض Ollama على شبكتي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ليس دون حماية. لا تتطلب واجهة Ollama المحلية مصادقة ([وثائق Ollama](https://docs.ollama.com/api/authentication))، وعند ربطه بالعنوان 0.0.0.0 يستطيع أي شخص يصل إلى المنفذ استخدامه. أبقِه على localhost أو ضع أمامه جدارًا ناريًا أو وكيلًا عكسيًا يتطلب مصادقة."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "كيفية تشغيل نموذج برمجة محلي باستخدام Ollama وContinue",
      "inLanguage": "ar",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "تنزيل نموذج برمجة",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "تشغيل Ollama بنافذة سياق أكبر",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "التحقق من السياق المخصص واستخدام GPU",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "إضافة النموذج إلى config.yaml في Continue",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  pt: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-pt.webp",
    "title": "LLMs locais para programar 2026: modelos, editores, fluxos",
    "seoTitle": "LLMs locais para programar 2026: modelos, editores, fluxos",
    "intro": "Um assistente de código local é um modelo que roda no seu próprio computador mais uma ferramenta do editor que envia a ele seu código e seus prompts. Este guia lista modelos de código disponíveis no Ollama, mostra como conectar Continue, Cline e Aider, informa quais dessas ferramentas ainda recebem atualizações e cobre prompts para gerar, revisar e testar código. Não traz pontuações de benchmark, porque não executamos nenhum.",
    "metaDescription": "LLMs locais para programar: modelos no Ollama, configuração com Continue, Cline e Aider, última atualização por ferramenta e prompts para código e testes.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Uma configuração de código local combina um modelo capaz de programar, servido pelo Ollama, com uma ferramenta de editor como Continue ou Cline, e precisa de uma janela de contexto definida de propósito. Confira a última atualização de cada ferramenta antes de se basear nela: o Aider não recebe atualização desde 22 de mai. de 2026, e o Roo Code foi encerrado em 15 de mai. de 2026.**",
    "audience": "Desenvolvedores que configuram um assistente de código local com Ollama",
    "readTime": "9 min de leitura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Quais modelos você pode executar para programar?",
        "anchor": "#best-models"
      },
      {
        "label": "Configuração local com Ollama",
        "anchor": "#local-setup"
      },
      {
        "label": "Integração com o editor via Continue",
        "anchor": "#ide-integration"
      },
      {
        "label": "Ferramentas de agente e status de atualização",
        "anchor": "#agent-tools"
      },
      {
        "label": "Geração de código",
        "anchor": "#code-generation"
      },
      {
        "label": "Revisão de código",
        "anchor": "#code-review"
      },
      {
        "label": "Geração de testes",
        "anchor": "#test-generation"
      },
      {
        "label": "Erros comuns",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "#related-reading"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "callouts": [
          {
            "type": "warning",
            "text": "Aviso: o Aider não recebe atualização desde 22 de mai. de 2026 (mais de seis meses) e pode estar sem manutenção; confira o repositório antes de depender dele. O repositório do Roo Code foi arquivado pelo proprietário em 15 de mai. de 2026, e o README afirma que a extensão foi encerrada."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Uma configuração de código local combina um modelo capaz de programar, servido pelo Ollama, com uma ferramenta de editor como Continue ou Cline, com a janela de contexto definida de propósito e a última atualização de cada ferramenta verificada."
          },
          {
            "type": "plain-terms",
            "text": "Em termos simples: você roda um modelo de IA no seu próprio computador e um plug-in do editor conversa com ele. Ele pode rascunhar código, revisá-lo e escrever testes, mas você ainda revisa o resultado, e deve verificar se o próprio plug-in continua mantido."
          }
        ],
        "items": [
          "**Modelos:** a biblioteca do Ollama lista Qwen3-Coder 30B (download de 19 GB, contexto 256K), gpt-oss 20B (14 GB, 128K) e Devstral Small 2 24B (15 GB, 384K). O tamanho do download não é a memória de que você precisa durante a execução.",
          "**Ferramentas:** Continue, Cline, Kilo Code e OpenCode foram atualizados nos dias anteriores a esta verificação (9 de dez. de 2026 a 11 de dez. de 2026). O Aider não recebe atualização desde 22 de mai. de 2026; o Roo Code foi encerrado em 15 de mai. de 2026.",
          "**Contexto:** ferramentas de agente enviam conteúdo de arquivos e histórico a cada requisição. Defina `OLLAMA_CONTEXT_LENGTH` e confirme o tamanho alocado com `ollama ps`.",
          "**Privacidade:** os prompts vão para o servidor Ollama na sua máquina, mas uma extensão do editor pode ter recursos próprios na nuvem ou telemetria. Confira as configurações de cada ferramenta antes de usar código proprietário.",
          "**Revisão:** trate o código gerado como qualquer contribuição: leia, execute os testes e não o integre sem ler. Esta página não publica pontuações de benchmark próprias."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "Quais modelos você pode executar localmente para programar?",
        "content": [
          "**A biblioteca do Ollama lista vários modelos capazes de programar que rodam localmente; os três abaixo são os que esta página verificou em suas páginas da biblioteca.** Os três informam suporte a chamadas de ferramentas, usadas por ferramentas de agente como o Cline.",
          "Esta página não os classifica. Não executamos benchmark, e as cifras anteriores de SWE-bench e HumanEval foram removidas porque não estavam ligadas a uma fonte primária datada. Escolha o maior modelo que caiba na sua memória com o contexto de que precisa e teste-o em uma tarefa real do seu próprio repositório."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nota: “Download” é o tamanho de arquivo exibido na página da biblioteca do Ollama, não a memória necessária na execução. Janelas de contexto maiores usam mais memória (doc do Ollama sobre tamanho de contexto). As licenças vêm das fichas de modelo do Hugging Face (Qwen3-Coder-30B-A3B-Instruct, gpt-oss, Devstral Small 2), não das páginas da biblioteca do Ollama. Apache-2.0 permite uso, modificação e distribuição sob suas condições, então leia o texto da licença para o seu caso."
          }
        ],
        "rows": [
          {
            "Modelo": "Qwen3-Coder 30B-A3B",
            "Tag do Ollama": "`qwen3-coder:30b`",
            "Download": "19 GB",
            "Contexto": "256K",
            "Licença": "Apache-2.0"
          },
          {
            "Modelo": "gpt-oss 20B",
            "Tag do Ollama": "`gpt-oss:20b`",
            "Download": "14 GB",
            "Contexto": "128K",
            "Licença": "Apache-2.0"
          },
          {
            "Modelo": "Devstral Small 2 (24B)",
            "Tag do Ollama": "`devstral-small-2:24b`",
            "Download": "15 GB",
            "Contexto": "384K",
            "Licença": "Apache-2.0"
          }
        ],
        "columns": [
          "Modelo",
          "Tag do Ollama",
          "Download",
          "Contexto",
          "Licença"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "Como executar um modelo de código com o Ollama?",
        "content": [
          "**Baixe um modelo, inicie o servidor com o tamanho de contexto que você escolher e confira o resultado com `ollama ps`.** A doc do Ollama diz que o contexto padrão depende da VRAM (4k abaixo de 24 GiB, 32k de 24 a 48 GiB, 256k a partir de 48 GiB) e que `OLLAMA_CONTEXT_LENGTH` o altera; a doc do Aider descreve um padrão de 2k, então as fontes divergem e você deve verificar o valor real.",
          "Se usar o app de desktop do Ollama, ajuste o tamanho de contexto com o controle deslizante nas configurações em vez de `ollama serve`. No Windows, defina a variável de ambiente com `setx` e reinicie o shell. Os passos de instalação estão em [como instalar o Ollama](/pt/local-llms/how-to-install-ollama)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Aviso: não vincule o servidor a `0.0.0.0` nem abra sua porta sem proteção adicional. A API local do Ollama não exige autenticação ([doc do Ollama](https://docs.ollama.com/api/authentication)), então qualquer pessoa que alcance a porta pode usar seu modelo; use firewall ou um proxy reverso com autenticação."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "Como conectar o Continue ao Ollama?",
        "content": [
          "**Adicione um modelo do Ollama ao `config.yaml` do Continue com `provider: ollama` e a tag do modelo.** A referência de configuração do Continue lista os papéis `chat`, `autocomplete`, `embed`, `rerank`, `edit`, `apply` e `summarize`; os papéis padrão são `chat`, `edit`, `apply` e `summarize`.",
          "Para autocompletar com Tab, atribua o papel `autocomplete` a um modelo apenas se o model card dele indicar suporte a fill-in-the-middle; esta página não verificou isso para os modelos acima. Detalhes de Cursor e VS Code estão em [LLMs locais com VS Code e Cursor](/pt/local-llms/local-llms-with-vscode-cursor)."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "Quais ferramentas de agente ainda recebem atualizações?",
        "content": [
          "**Continue, Cline, Kilo Code e OpenCode tiveram atualizações na semana anterior a esta verificação; Aider e Roo Code não.** A data é a mais recente entre a última release do GitHub e o último push, lida na API do GitHub em 11 de dez. de 2026. A última release do Aider, v0.86.0, é de 9 de ago. de 2025.",
          "Desatualizada significa sem atualização upstream há mais de três meses; Aider e Roo Code passam ambos de seis meses."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Aviso: o Aider não recebe atualização desde 22 de mai. de 2026 (mais de seis meses) e pode estar sem manutenção; confira o repositório antes de depender dele. O repositório do Roo Code foi arquivado pelo proprietário em 15 de mai. de 2026, e o README afirma que a extensão foi encerrada."
          }
        ],
        "rows": [
          {
            "Ferramenta": "[Continue](https://github.com/continuedev/continue)",
            "Última atualização upstream": "9 de dez. de 2026",
            "Status": "Ativa; Apache-2.0"
          },
          {
            "Ferramenta": "[Cline](https://github.com/cline/cline)",
            "Última atualização upstream": "11 de dez. de 2026",
            "Status": "Ativa; Apache-2.0"
          },
          {
            "Ferramenta": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "Última atualização upstream": "11 de dez. de 2026",
            "Status": "Ativa; MIT"
          },
          {
            "Ferramenta": "[OpenCode](https://github.com/anomalyco/opencode)",
            "Última atualização upstream": "11 de dez. de 2026",
            "Status": "Ativa; MIT"
          },
          {
            "Ferramenta": "[Aider](https://github.com/Aider-AI/aider)",
            "Última atualização upstream": "22 de mai. de 2026",
            "Status": "Aviso: 6+ meses sem atualização"
          },
          {
            "Ferramenta": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Última atualização upstream": "15 de mai. de 2026",
            "Status": "Arquivada; extensão encerrada"
          }
        ],
        "columns": [
          "Ferramenta",
          "Última atualização upstream",
          "Status"
        ],
        "items": [
          "**Cline:** nas configurações do Cline, escolha o provedor Ollama, defina a URL base como `http://localhost:11434` e selecione o modelo. A doc sugere ativar “Use Compact Prompt”, manter tarefas focadas e iniciar uma nova tarefa quando o contexto crescer.",
          "**Aider (veja o aviso acima):** exporte `OLLAMA_API_BASE=http://127.0.0.1:11434` e execute `aider --model ollama_chat/qwen3-coder:30b`. A doc recomenda o prefixo `ollama_chat/` e um contexto maior no lado do Ollama.",
          "**Roo Code:** o README cita o ZooCode, um fork da comunidade, e o Cline como alternativas. Esta página não analisou o ZooCode."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "Como gerar código com um modelo local?",
        "content": [
          "**Dê ao modelo a assinatura, os tipos, uma docstring e um exemplo, e diga qual saída você quer.** Prompts curtos e específicos com formato de saída indicado são mais fáceis de conferir do que pedidos abertos. Para redação, sampling e templates, veja [prompt engineering para modelos locais](/pt/local-llms/prompt-engineering-for-local-models)."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "Ideia central: uma assinatura de função com um exemplo de entrada e saída diz mais ao modelo do que um parágrafo de texto."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "Prompt fraco",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "Prompt melhor",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "Como revisar código com um modelo local?",
        "content": [
          "**Cole o diff ou a função e peça verificações específicas: bugs, tratamento de erros, problemas de segurança, nomes.** Um modelo vê apenas o que você dá a ele; inclua os tipos ao redor e o comportamento esperado."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Aviso: um modelo que revisa um trecho não enxerga todo o seu sistema. Use-o como um par de olhos extra ao lado de linters, testes e revisão humana, não no lugar deles."
          }
        ],
        "items": [
          "Prompt: “Revise esta função em busca de bugs, erros não tratados e problemas de segurança. Liste cada achado com a linha e uma correção.”",
          "Peça os achados em lista para conferir cada um no código.",
          "Verifique você mesmo cada mudança sugerida; modelos podem apontar problemas que não existem."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "Como gerar testes com um modelo local?",
        "content": [
          "**Dê a função e peça testes no seu framework, nomeando os casos: normais, limites e de erro.** Execute os testes gerados e leia-os: um teste que sempre passa não prova nada. Exemplo de pedido: “Escreva testes pytest para esta função: três casos normais, três casos limite, dois casos de erro.”"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "Boa prática: execute os testes antes e depois de alterar o código e confira que pelo menos um teste gerado falha quando você quebra a função de propósito."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quais são os erros comuns em configurações de código locais?",
        "items": [
          "**Basear-se em uma ferramenta sem manutenção.** Confira a última atualização upstream antes de adotar uma ferramenta; Aider e Roo Code estão sinalizados acima.",
          "**Usar o contexto padrão em trabalho com agentes.** Agentes enviam muitos arquivos; defina `OLLAMA_CONTEXT_LENGTH` e confira `ollama ps`.",
          "**Integrar código gerado sem ler.** Revise e execute os testes.",
          "**Presumir privacidade só pelo modelo.** O modelo roda localmente, mas extensões, telemetria ou opções de nuvem da ferramenta do editor ainda podem enviar dados; confira as configurações.",
          "**Expor o Ollama à rede.** A API local do Ollama não exige autenticação; mantenha-o em localhost ou proteja-o."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual LLM local devo usar para programar?",
            "a": "A biblioteca do Ollama lista Qwen3-Coder 30B, gpt-oss 20B e Devstral Small 2 24B como opções locais (veja a tabela acima). Esta página não os classifica porque não executou benchmarks. Escolha o maior que caiba na sua memória com o contexto necessário e teste-o em uma tarefa real do seu repositório."
          },
          {
            "q": "Qual ferramenta de editor devo usar com o Ollama?",
            "a": "Continue, Cline, Kilo Code e OpenCode tiveram atualizações na semana anterior a esta verificação. Continue, Cline e Aider documentam uma configuração com Ollama (Continue: `provider: ollama`; Cline: provedor Ollama com `http://localhost:11434`; Aider: `ollama_chat/<model>`). Escolha pelo seu fluxo de trabalho, extensão de editor ou terminal, e confira primeiro a data da última atualização."
          },
          {
            "q": "O Roo Code ainda tem manutenção?",
            "a": "Não. Seu repositório no GitHub foi arquivado pelo proprietário em 15 de mai. de 2026, e o README afirma que a extensão foi encerrada. O README cita o ZooCode, um fork da comunidade, e o Cline como alternativas."
          },
          {
            "q": "O Aider ainda tem manutenção?",
            "a": "Seu último push no GitHub foi em 22 de mai. de 2026 e sua última release, v0.86.0, é de 9 de ago. de 2025. São mais de seis meses sem atualização, então pode estar sem manutenção; confira o repositório antes de depender dele."
          },
          {
            "q": "De quanto contexto os agentes de código precisam?",
            "a": "Não há um número único. Ferramentas de agente enviam conteúdo de arquivos e histórico a cada requisição. O padrão do Ollama depende da VRAM (4k abaixo de 24 GiB, 32k de 24 a 48 GiB, 256k a partir de 48 GiB), enquanto a doc do Aider descreve um padrão de 2k; as fontes divergem. Defina `OLLAMA_CONTEXT_LENGTH`, verifique com `ollama ps` e mantenha as tarefas focadas, como a doc do Cline aconselha."
          },
          {
            "q": "Meu código continua privado com um modelo local?",
            "a": "Os prompts vão para o servidor Ollama na sua própria máquina, então por esse caminho não são enviados a um provedor de modelo. A extensão do editor ainda pode ter recursos próprios na nuvem ou telemetria; leia as configurações e a documentação de privacidade de cada ferramenta antes de usar código proprietário."
          },
          {
            "q": "Um modelo local pode substituir um assistente de código na nuvem?",
            "a": "Depende da tarefa, do modelo e do seu hardware, e esta página não tem comparação de benchmarks que resolva isso. Uma configuração local evita enviar prompts a um provedor de modelo, mas é limitada pelo seu hardware; experimente em uma tarefa representativa do seu repositório e compare."
          },
          {
            "q": "É seguro expor o Ollama à minha rede?",
            "a": "Não sem proteção. A API local do Ollama não exige autenticação ([doc do Ollama](https://docs.ollama.com/api/authentication)), e ao vinculá-lo a 0.0.0.0 qualquer pessoa que alcance a porta pode usá-lo. Mantenha-o em localhost ou coloque na frente um firewall ou um proxy reverso com autenticação."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Melhor assistente de código com IA para LLMs locais](/pt/local-llms/best-ai-coding-assistant-local-llm) — Compare Cursor, Continue e outras ferramentas de editor.",
          "[Revisão de código com IA local vs CodeRabbit](/pt/local-llms/local-ai-code-review-vs-coderabbit) — Pipeline de revisão auto-hospedado versus um bot SaaS.",
          "[LLMs locais com VS Code e Cursor](/pt/local-llms/local-llms-with-vscode-cursor) — Guia de configuração para os dois editores.",
          "[Prompt engineering para modelos locais](/pt/local-llms/prompt-engineering-for-local-models) — Templates, sampling e saída estruturada.",
          "[Melhores LLMs locais para programar](/pt/local-llms/best-local-llms-for-coding) — Comparação de modelos para código.",
          "[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) — Requisitos de GPU e memória.",
          "[RAG local para busca em código](/pt/local-llms/local-rag-2026) — Pesquise o código existente por significado.",
          "[IA local privada para empresas](/pt/local-llms/private-local-ai-for-business) — Implantação e conformidade."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Ollama: autenticação da API](https://docs.ollama.com/api/authentication) — autenticação da API — a API local não exige autenticação.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — ficha do modelo — licença.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — ficha do modelo — licença.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — tags, tamanhos de download e janelas de contexto.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — tags, tamanhos e janela de contexto.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — tags, tamanhos, contexto e capacidades.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — licença, número de parâmetros e tamanho de contexto.",
          "[Ollama context length](https://docs.ollama.com/context-length) — contexto padrão por VRAM e `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — campos e papéis do config.yaml.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — configuração do provedor Ollama e dicas de contexto.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — configuração do Ollama e aviso sobre o contexto de 2k.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — banner de arquivamento e aviso de encerramento.",
          "API do GitHub, lida em 11 de dez. de 2026: última release e último push de [continuedev/continue](https://github.com/continuedev/continue), [cline/cline](https://github.com/cline/cline), [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode), [anomalyco/opencode](https://github.com/anomalyco/opencode), [Aider-AI/aider](https://github.com/Aider-AI/aider) e [RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LLMs locais para programar 2026: modelos, editores, fluxos",
      "description": "LLMs locais para programar: modelos no Ollama, configuração com Continue, Cline e Aider, última atualização por ferramenta e prompts para código e testes.",
      "url": "https://www.promptquorum.com/pt/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "pt-BR",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Assistente de código local com IA"
        },
        {
          "@type": "Thing",
          "name": "Modelos de código no Ollama"
        },
        {
          "@type": "Thing",
          "name": "Configuração do Continue com Ollama"
        },
        {
          "@type": "Thing",
          "name": "Configuração do Cline com Ollama"
        },
        {
          "@type": "Thing",
          "name": "Revisão de código e geração de testes locais"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Desenvolvedores que configuram um assistente de código local com Ollama"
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
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Qual LLM local devo usar para programar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A biblioteca do Ollama lista Qwen3-Coder 30B, gpt-oss 20B e Devstral Small 2 24B como opções locais (veja a tabela acima). Esta página não os classifica porque não executou benchmarks. Escolha o maior que caiba na sua memória com o contexto necessário e teste-o em uma tarefa real do seu repositório."
          }
        },
        {
          "@type": "Question",
          "name": "Qual ferramenta de editor devo usar com o Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue, Cline, Kilo Code e OpenCode tiveram atualizações na semana anterior a esta verificação. Continue, Cline e Aider documentam uma configuração com Ollama (Continue: `provider: ollama`; Cline: provedor Ollama com `http://localhost:11434`; Aider: `ollama_chat/<model>`). Escolha pelo seu fluxo de trabalho, extensão de editor ou terminal, e confira primeiro a data da última atualização."
          }
        },
        {
          "@type": "Question",
          "name": "O Roo Code ainda tem manutenção?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. Seu repositório no GitHub foi arquivado pelo proprietário em 15 de mai. de 2026, e o README afirma que a extensão foi encerrada. O README cita o ZooCode, um fork da comunidade, e o Cline como alternativas."
          }
        },
        {
          "@type": "Question",
          "name": "O Aider ainda tem manutenção?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Seu último push no GitHub foi em 22 de mai. de 2026 e sua última release, v0.86.0, é de 9 de ago. de 2025. São mais de seis meses sem atualização, então pode estar sem manutenção; confira o repositório antes de depender dele."
          }
        },
        {
          "@type": "Question",
          "name": "De quanto contexto os agentes de código precisam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não há um número único. Ferramentas de agente enviam conteúdo de arquivos e histórico a cada requisição. O padrão do Ollama depende da VRAM (4k abaixo de 24 GiB, 32k de 24 a 48 GiB, 256k a partir de 48 GiB), enquanto a doc do Aider descreve um padrão de 2k; as fontes divergem. Defina `OLLAMA_CONTEXT_LENGTH`, verifique com `ollama ps` e mantenha as tarefas focadas, como a doc do Cline aconselha."
          }
        },
        {
          "@type": "Question",
          "name": "Meu código continua privado com um modelo local?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Os prompts vão para o servidor Ollama na sua própria máquina, então por esse caminho não são enviados a um provedor de modelo. A extensão do editor ainda pode ter recursos próprios na nuvem ou telemetria; leia as configurações e a documentação de privacidade de cada ferramenta antes de usar código proprietário."
          }
        },
        {
          "@type": "Question",
          "name": "Um modelo local pode substituir um assistente de código na nuvem?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende da tarefa, do modelo e do seu hardware, e esta página não tem comparação de benchmarks que resolva isso. Uma configuração local evita enviar prompts a um provedor de modelo, mas é limitada pelo seu hardware; experimente em uma tarefa representativa do seu repositório e compare."
          }
        },
        {
          "@type": "Question",
          "name": "É seguro expor o Ollama à minha rede?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não sem proteção. A API local do Ollama não exige autenticação ([doc do Ollama](https://docs.ollama.com/api/authentication)), e ao vinculá-lo a 0.0.0.0 qualquer pessoa que alcance a porta pode usá-lo. Mantenha-o em localhost ou coloque na frente um firewall ou um proxy reverso com autenticação."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Como executar um modelo de código local com Ollama e Continue",
      "inLanguage": "pt-BR",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Baixar um modelo de código",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Iniciar o Ollama com uma janela de contexto maior",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Conferir o contexto alocado e o uso da GPU",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Adicionar o modelo ao config.yaml do Continue",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
  ko: {
    "freshness_tier": "monthly",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/local-llms-for-coding-workflows-generation-workflow-hero-ko.webp",
    "title": "로컬 LLM 코딩 2026: 모델, 에디터, 워크플로",
    "seoTitle": "로컬 LLM 코딩 2026: 모델, 에디터, 워크플로",
    "intro": "로컬 코딩 어시스턴트는 내 컴퓨터에서 실행되는 모델과, 코드와 프롬프트를 그 모델에 보내는 에디터 도구로 이루어집니다. 이 가이드는 Ollama에서 쓸 수 있는 코딩 모델을 나열하고, Continue, Cline, Aider를 연결하는 방법, 이 도구들이 아직 업데이트되는지, 코드 생성·리뷰·테스트용 프롬프트를 설명합니다. 직접 측정하지 않았으므로 벤치마크 점수는 싣지 않았습니다.",
    "metaDescription": "로컬 LLM 코딩: Ollama 모델, Continue·Cline·Aider 설정, 도구별 최근 업데이트 날짜, 코드 생성·리뷰·테스트용 프롬프트를 정리합니다.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**로컬 코딩 환경은 Ollama가 제공하는 코딩 가능 모델과 Continue나 Cline 같은 에디터 도구를 조합하며, 컨텍스트 창을 의도적으로 설정해야 합니다. 도구에 의존하기 전에 각 도구의 최근 업데이트를 확인하세요. Aider는 2026년 5월 22일 이후 업데이트가 없고, Roo Code는 2026년 5월 15일에 종료되었습니다.**",
    "audience": "Ollama로 로컬 코딩 어시스턴트를 구성하는 개발자",
    "readTime": "9분 읽기",
    "educationalLevel": "Intermediate",
    "primaryTerm": "coding with local LLMs",
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "코딩용으로 어떤 모델을 실행할 수 있나요?",
        "anchor": "#best-models"
      },
      {
        "label": "Ollama로 로컬 설정하기",
        "anchor": "#local-setup"
      },
      {
        "label": "Continue로 에디터 연동하기",
        "anchor": "#ide-integration"
      },
      {
        "label": "에이전트 도구와 업데이트 상태",
        "anchor": "#agent-tools"
      },
      {
        "label": "코드 생성",
        "anchor": "#code-generation"
      },
      {
        "label": "코드 리뷰",
        "anchor": "#code-review"
      },
      {
        "label": "테스트 생성",
        "anchor": "#test-generation"
      },
      {
        "label": "흔한 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "관련 글",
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
        "callouts": [
          {
            "type": "warning",
            "text": "경고: Aider는 2026년 5월 22일 이후 업데이트가 없어(6개월 이상) 유지보수가 중단되었을 수 있습니다. 의존하기 전에 저장소를 확인하세요. Roo Code의 저장소는 2026년 5월 15일에 소유자가 보관(archive) 처리했고, README에는 확장이 종료되었다고 적혀 있습니다."
          }
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "로컬 코딩 환경은 Ollama가 제공하는 코딩 가능 모델과 Continue나 Cline 같은 에디터 도구를 조합하고, 컨텍스트 창을 의도적으로 설정하며, 각 도구의 최근 업데이트를 확인합니다."
          },
          {
            "type": "plain-terms",
            "text": "쉽게 말해 AI 모델을 내 컴퓨터에서 실행하고 에디터의 플러그인이 그 모델과 대화합니다. 코드 초안 작성, 리뷰, 테스트 작성은 가능하지만 결과는 직접 검토해야 하고, 플러그인 자체가 아직 유지보수되는지도 확인해야 합니다."
          }
        ],
        "items": [
          "**모델:** Ollama 라이브러리에는 Qwen3-Coder 30B(다운로드 19 GB, 컨텍스트 256K), gpt-oss 20B(14 GB, 128K), Devstral Small 2 24B(15 GB, 384K)가 있습니다. 다운로드 크기는 실행 중에 필요한 메모리가 아닙니다.",
          "**도구:** Continue, Cline, Kilo Code, OpenCode는 이번 확인 직전 며칠 안에 업데이트되었습니다(2026년 12월 9일~2026년 12월 11일). Aider는 2026년 5월 22일 이후 업데이트가 없고, Roo Code는 2026년 5월 15일에 종료되었습니다.",
          "**컨텍스트:** 에이전트 도구는 요청마다 파일 내용과 기록을 보냅니다. `OLLAMA_CONTEXT_LENGTH`를 설정하고 `ollama ps`로 할당된 크기를 확인하세요.",
          "**개인정보:** 프롬프트는 내 컴퓨터의 Ollama 서버로 가지만, 에디터 확장에는 자체 클라우드 기능이나 텔레메트리가 있을 수 있습니다. 비공개 코드를 쓰기 전에 각 도구의 설정을 확인하세요.",
          "**리뷰:** 생성된 코드는 다른 기여와 똑같이 다루세요. 읽고, 테스트를 실행하고, 읽지 않은 채 병합하지 마세요. 이 페이지는 자체 벤치마크 점수를 게시하지 않습니다."
        ]
      },
      "bestModels": {
        "id": "best-models",
        "title": "코딩용으로 로컬에서 어떤 모델을 실행할 수 있나요?",
        "content": [
          "**Ollama 라이브러리에는 로컬에서 실행되는 코딩 가능 모델이 여럿 있으며, 아래 세 가지는 이 페이지가 라이브러리 페이지에서 확인한 모델입니다.** 세 모델 모두 도구 호출 지원이 표시되어 있으며, Cline 같은 에이전트 도구가 이를 사용합니다.",
          "이 페이지는 순위를 매기지 않습니다. 벤치마크를 실행하지 않았고, 이전의 SWE-bench·HumanEval 수치는 날짜가 있는 1차 출처와 연결되지 않아 삭제했습니다. 필요한 컨텍스트에서 메모리에 들어가는 가장 큰 모델을 고르고, 자신의 저장소에서 실제 작업으로 시험하세요."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "참고: “다운로드”는 Ollama 라이브러리 페이지에 표시된 파일 크기이며 실행 시 필요한 메모리가 아닙니다. 컨텍스트 창이 클수록 메모리를 더 씁니다(Ollama 컨텍스트 길이 문서). 라이선스는 Hugging Face 모델 카드(Qwen3-Coder-30B-A3B-Instruct, gpt-oss, Devstral Small 2)에서 가져왔으며 Ollama 라이브러리 페이지가 아닙니다. Apache-2.0은 조건에 따라 사용·수정·배포를 허용하므로 자신의 경우에 대해 라이선스 본문을 읽으세요."
          }
        ],
        "rows": [
          {
            "모델": "Qwen3-Coder 30B-A3B",
            "Ollama 태그": "`qwen3-coder:30b`",
            "다운로드": "19 GB",
            "컨텍스트": "256K",
            "라이선스": "Apache-2.0"
          },
          {
            "모델": "gpt-oss 20B",
            "Ollama 태그": "`gpt-oss:20b`",
            "다운로드": "14 GB",
            "컨텍스트": "128K",
            "라이선스": "Apache-2.0"
          },
          {
            "모델": "Devstral Small 2 (24B)",
            "Ollama 태그": "`devstral-small-2:24b`",
            "다운로드": "15 GB",
            "컨텍스트": "384K",
            "라이선스": "Apache-2.0"
          }
        ],
        "columns": [
          "모델",
          "Ollama 태그",
          "다운로드",
          "컨텍스트",
          "라이선스"
        ]
      },
      "localSetup": {
        "id": "local-setup",
        "title": "Ollama로 코딩 모델을 실행하려면?",
        "content": [
          "**모델을 받고, 선택한 컨텍스트 길이로 서버를 시작한 뒤 `ollama ps`로 결과를 확인하세요.** Ollama 문서에 따르면 기본 컨텍스트는 VRAM에 따라 달라지고(24 GiB 미만 4k, 24~48 GiB 32k, 48 GiB 이상 256k) `OLLAMA_CONTEXT_LENGTH`로 바꿀 수 있습니다. Aider 문서는 2k 기본값을 설명하므로 출처가 충돌합니다. 실제 값을 확인하세요.",
          "Ollama 데스크톱 앱을 쓴다면 `ollama serve` 대신 설정의 슬라이더로 컨텍스트 길이를 정하세요. Windows에서는 `setx`로 환경 변수를 설정하고 셸을 다시 시작합니다. 설치 방법은 [Ollama 설치 방법](/ko/local-llms/how-to-install-ollama)에 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "경고: 추가 보호 없이 서버를 `0.0.0.0`에 바인딩하거나 포트를 열지 마세요. Ollama의 로컬 API는 인증을 요구하지 않아([Ollama 문서](https://docs.ollama.com/api/authentication)), 포트에 접속할 수 있는 누구나 모델을 사용할 수 있습니다. 방화벽이나 인증이 있는 리버스 프록시를 사용하세요."
          }
        ],
        "codeBlock": "# macOS / Linux shell. Precondition: Ollama is installed.\nollama pull qwen3-coder:30b   # 19 GB download according to Ollama's library page\n\n# Quit any running Ollama app or service first, then start the server with a larger context window:\nOLLAMA_CONTEXT_LENGTH=32768 ollama serve\n\n# In a second terminal: run the model once, then check its context size and GPU use\nollama run qwen3-coder:30b \"Write a Python function that merges two sorted lists.\"\nollama ps",
        "codeLanguage": "bash"
      },
      "ideIntegration": {
        "id": "ide-integration",
        "title": "Continue를 Ollama에 연결하려면?",
        "content": [
          "**Continue의 `config.yaml`에 `provider: ollama`와 모델 태그를 지정해 Ollama 모델을 추가하세요.** Continue 설정 레퍼런스에는 역할 `chat`, `autocomplete`, `embed`, `rerank`, `edit`, `apply`, `summarize`가 나와 있으며, 기본 역할은 `chat`, `edit`, `apply`, `summarize`입니다.",
          "탭 자동완성은 모델 카드가 fill-in-the-middle 지원을 밝힌 경우에만 `autocomplete` 역할을 지정하세요. 이 페이지는 위 모델들에 대해 이를 확인하지 않았습니다. Cursor와 VS Code 세부 내용은 [VS Code와 Cursor에서 쓰는 로컬 LLM](/ko/local-llms/local-llms-with-vscode-cursor)을 참고하세요."
        ],
        "codeBlock": "# Continue config.yaml  (the Ollama server must be running)\nname: Local coding\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen3-Coder 30B (Ollama)\n    provider: ollama\n    model: qwen3-coder:30b\n    # apiBase: http://<remote-host>:11434   # only for a remote Ollama server\n    roles:\n      - chat\n      - edit\n      - apply",
        "codeLanguage": "yaml"
      },
      "agentTools": {
        "id": "agent-tools",
        "title": "어떤 에이전트 도구가 아직 업데이트되나요?",
        "content": [
          "**Continue, Cline, Kilo Code, OpenCode는 이번 확인 직전 일주일 안에 업데이트되었고, Aider와 Roo Code는 그렇지 않습니다.** 날짜는 GitHub 최신 릴리스와 마지막 push 중 더 최근 것이며, 2026년 12월 11일에 GitHub API로 읽었습니다. Aider의 최신 릴리스 v0.86.0은 2025년 8월 9일자입니다.",
          "오래됨은 상위(upstream) 업데이트가 3개월 넘게 없다는 뜻이며, Aider와 Roo Code는 모두 6개월을 넘었습니다."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "경고: Aider는 2026년 5월 22일 이후 업데이트가 없어(6개월 이상) 유지보수가 중단되었을 수 있습니다. 의존하기 전에 저장소를 확인하세요. Roo Code의 저장소는 2026년 5월 15일에 소유자가 보관(archive) 처리했고, README에는 확장이 종료되었다고 적혀 있습니다."
          }
        ],
        "rows": [
          {
            "도구": "[Continue](https://github.com/continuedev/continue)",
            "최근 업스트림 업데이트": "2026년 12월 9일",
            "상태": "활성; Apache-2.0"
          },
          {
            "도구": "[Cline](https://github.com/cline/cline)",
            "최근 업스트림 업데이트": "2026년 12월 11일",
            "상태": "활성; Apache-2.0"
          },
          {
            "도구": "[Kilo Code](https://github.com/Kilo-Org/kilocode)",
            "최근 업스트림 업데이트": "2026년 12월 11일",
            "상태": "활성; MIT"
          },
          {
            "도구": "[OpenCode](https://github.com/anomalyco/opencode)",
            "최근 업스트림 업데이트": "2026년 12월 11일",
            "상태": "활성; MIT"
          },
          {
            "도구": "[Aider](https://github.com/Aider-AI/aider)",
            "최근 업스트림 업데이트": "2026년 5월 22일",
            "상태": "경고: 6개월 이상 업데이트 없음"
          },
          {
            "도구": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "최근 업스트림 업데이트": "2026년 5월 15일",
            "상태": "보관됨; 확장 종료"
          }
        ],
        "columns": [
          "도구",
          "최근 업스트림 업데이트",
          "상태"
        ],
        "items": [
          "**Cline:** Cline 설정에서 Ollama 제공자를 고르고, 기본 URL을 `http://localhost:11434`로 설정한 뒤 모델을 선택합니다. 문서는 “Use Compact Prompt” 활성화, 작업 범위 좁히기, 컨텍스트가 커지면 새 작업 시작을 권합니다.",
          "**Aider(위 경고 참고):** `OLLAMA_API_BASE=http://127.0.0.1:11434`를 export하고 `aider --model ollama_chat/qwen3-coder:30b`를 실행하세요. 문서는 `ollama_chat/` 접두사와 Ollama 쪽의 더 큰 컨텍스트를 권합니다.",
          "**Roo Code:** README는 대안으로 커뮤니티 포크인 ZooCode와 Cline을 언급합니다. 이 페이지는 ZooCode를 검토하지 않았습니다."
        ]
      },
      "codeGeneration": {
        "id": "code-generation",
        "title": "로컬 모델로 코드를 생성하려면?",
        "content": [
          "**모델에 시그니처, 타입, docstring, 예시를 주고 원하는 출력을 말하세요.** 출력 형식을 밝힌 짧고 구체적인 프롬프트는 열린 요청보다 검증하기 쉽습니다. 문구, 샘플링, 템플릿은 [로컬 모델 프롬프트 엔지니어링](/ko/local-llms/prompt-engineering-for-local-models)을 참고하세요."
        ],
        "callouts": [
          {
            "type": "insight",
            "text": "핵심: 입출력 예시가 있는 함수 시그니처는 한 문단의 설명보다 모델에 더 많은 것을 알려 줍니다."
          }
        ],
        "codeBlock": "Implement this function. Return only the code in one block, with type hints.\n\ndef merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int]:\n    \"\"\"Merge two sorted lists into one sorted list.\n\n    Example: merge_sorted_arrays([1, 3], [2, 4]) == [1, 2, 3, 4]\n    \"\"\"",
        "codeLanguage": "text",
        "promptExamples": [
          {
            "label": "약한 프롬프트",
            "text": "Generate code for merging arrays"
          },
          {
            "label": "더 나은 프롬프트",
            "text": "Implement merge_sorted_arrays(arr1: list[int], arr2: list[int]) -> list[int] with a two-pointer approach. Return only the code in one block."
          }
        ]
      },
      "codeReview": {
        "id": "code-review",
        "title": "로컬 모델로 코드를 리뷰하려면?",
        "content": [
          "**diff나 함수를 붙여 넣고 버그, 오류 처리, 보안 문제, 이름 짓기 같은 구체적 점검을 요청하세요.** 모델은 준 내용만 볼 수 있으므로 주변 타입과 의도한 동작을 포함하세요."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "경고: 스니펫을 리뷰하는 모델은 시스템 전체를 보지 못합니다. 린터, 테스트, 사람의 리뷰를 대체하지 말고 추가 점검 수단으로 쓰세요."
          }
        ],
        "items": [
          "프롬프트: “이 함수의 버그, 처리되지 않은 오류, 보안 문제를 검토하세요. 각 발견에 줄 번호와 수정안을 붙이세요.”",
          "발견 사항을 목록으로 받아 각각을 코드와 대조하세요.",
          "제안된 변경은 직접 검증하세요. 모델은 존재하지 않는 문제를 보고할 수 있습니다."
        ]
      },
      "testGeneration": {
        "id": "test-generation",
        "title": "로컬 모델로 테스트를 생성하려면?",
        "content": [
          "**함수를 주고 사용하는 프레임워크로 테스트를 요청하며, 정상·경계·오류 케이스를 명시하세요.** 생성된 테스트를 실행하고 읽어 보세요. 항상 통과하는 테스트는 아무것도 증명하지 않습니다. 요청 예: “이 함수의 pytest 테스트를 작성하세요. 정상 3개, 경계 3개, 오류 2개.”"
        ],
        "callouts": [
          {
            "type": "practice",
            "text": "모범 사례: 코드를 바꾸기 전후에 테스트를 실행하고, 함수를 일부러 망가뜨렸을 때 생성된 테스트가 최소 하나는 실패하는지 확인하세요."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "로컬 코딩 환경에서 흔한 실수는 무엇인가요?",
        "items": [
          "**유지보수되지 않는 도구에 의존하기.** 도구를 채택하기 전에 최근 업스트림 업데이트를 확인하세요. Aider와 Roo Code는 위에 표시했습니다.",
          "**에이전트 작업에 기본 컨텍스트 쓰기.** 에이전트는 많은 파일을 보냅니다. `OLLAMA_CONTEXT_LENGTH`를 설정하고 `ollama ps`를 확인하세요.",
          "**생성된 코드를 읽지 않고 병합하기.** 검토하고 테스트를 실행하세요.",
          "**모델만으로 개인정보가 보호된다고 가정하기.** 모델은 로컬에서 실행되지만 에디터 도구의 확장, 텔레메트리, 클라우드 옵션은 여전히 데이터를 보낼 수 있습니다. 설정을 확인하세요.",
          "**Ollama를 네트워크에 노출하기.** 로컬 API가 인증을 요구하지 않으므로 localhost에 두거나 보호 장치를 추가하세요."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "코딩에는 어떤 로컬 LLM을 써야 하나요?",
            "a": "Ollama 라이브러리는 로컬 선택지로 Qwen3-Coder 30B, gpt-oss 20B, Devstral Small 2 24B를 나열합니다(위 표 참고). 이 페이지는 벤치마크를 실행하지 않았으므로 순위를 매기지 않습니다. 필요한 컨텍스트에서 메모리에 들어가는 가장 큰 모델을 골라 자신의 저장소의 실제 작업으로 시험하세요."
          },
          {
            "q": "Ollama와 함께 어떤 에디터 도구를 써야 하나요?",
            "a": "Continue, Cline, Kilo Code, OpenCode는 이번 확인 직전 일주일 안에 업데이트되었습니다. Continue, Cline, Aider는 Ollama 설정을 문서화하고 있습니다(Continue: `provider: ollama`, Cline: Ollama 제공자와 `http://localhost:11434`, Aider: `ollama_chat/<model>`). 에디터 확장이나 터미널 같은 작업 방식에 따라 고르고, 먼저 최근 업데이트 날짜를 확인하세요."
          },
          {
            "q": "Roo Code는 아직 유지보수되나요?",
            "a": "아니요. GitHub 저장소는 2026년 5월 15일에 소유자가 보관 처리했고, README에는 확장이 종료되었다고 적혀 있습니다. README는 대안으로 커뮤니티 포크인 ZooCode와 Cline을 언급합니다."
          },
          {
            "q": "Aider는 아직 유지보수되나요?",
            "a": "GitHub의 마지막 push는 2026년 5월 22일이고, 최신 릴리스 v0.86.0은 2025년 8월 9일자입니다. 6개월 넘게 업데이트가 없으므로 유지보수가 중단되었을 수 있습니다. 의존하기 전에 저장소를 확인하세요."
          },
          {
            "q": "코딩 에이전트에는 컨텍스트가 얼마나 필요한가요?",
            "a": "단일한 수치는 없습니다. 에이전트 도구는 요청마다 파일 내용과 기록을 보냅니다. Ollama의 기본값은 VRAM에 따라 다르고(24 GiB 미만 4k, 24~48 GiB 32k, 48 GiB 이상 256k), Aider 문서는 2k 기본값을 설명하므로 출처가 충돌합니다. `OLLAMA_CONTEXT_LENGTH`를 설정하고 `ollama ps`로 확인하며, Cline 문서의 권고대로 작업 범위를 좁히세요."
          },
          {
            "q": "로컬 모델이면 내 코드는 비공개로 유지되나요?",
            "a": "프롬프트는 내 컴퓨터의 Ollama 서버로 가므로 이 경로로는 모델 제공자에게 전송되지 않습니다. 다만 에디터 확장에는 자체 클라우드 기능이나 텔레메트리가 있을 수 있으므로, 비공개 코드를 쓰기 전에 각 도구의 설정과 개인정보 문서를 읽으세요."
          },
          {
            "q": "로컬 모델이 클라우드 코딩 어시스턴트를 대체할 수 있나요?",
            "a": "작업, 모델, 하드웨어에 따라 다르며, 이 페이지에는 이를 판가름할 벤치마크 비교가 없습니다. 로컬 구성은 모델 제공자에게 프롬프트를 보내지 않아도 되지만 하드웨어의 제약을 받습니다. 자신의 저장소의 대표적인 작업으로 시험해 비교하세요."
          },
          {
            "q": "Ollama를 네트워크에 노출해도 안전한가요?",
            "a": "보호 없이는 안전하지 않습니다. Ollama의 로컬 API는 인증을 요구하지 않고([Ollama 문서](https://docs.ollama.com/api/authentication)), 0.0.0.0에 바인딩하면 포트에 접속할 수 있는 누구나 사용할 수 있습니다. localhost에 두거나 앞에 방화벽이나 인증이 있는 리버스 프록시를 두세요."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM에 가장 좋은 AI 코딩 어시스턴트](/ko/local-llms/best-ai-coding-assistant-local-llm) — Cursor, Continue 등 에디터 도구 비교.",
          "[로컬 AI 코드 리뷰 vs CodeRabbit](/ko/local-llms/local-ai-code-review-vs-coderabbit) — 셀프 호스팅 리뷰 파이프라인과 SaaS 리뷰 봇 비교.",
          "[VS Code와 Cursor에서 쓰는 로컬 LLM](/ko/local-llms/local-llms-with-vscode-cursor) — 두 에디터의 설정 가이드.",
          "[로컬 모델 프롬프트 엔지니어링](/ko/local-llms/prompt-engineering-for-local-models) — 템플릿, 샘플링, 구조화된 출력.",
          "[코딩에 가장 좋은 로컬 LLM](/ko/local-llms/best-local-llms-for-coding) — 코딩용 모델 비교.",
          "[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — GPU와 메모리 요구 사항.",
          "[코드 검색을 위한 로컬 RAG](/ko/local-llms/local-rag-2026) — 기존 코드를 의미로 검색.",
          "[기업용 프라이빗 로컬 AI](/ko/local-llms/private-local-ai-for-business) — 배포와 규정 준수."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ollama: API 인증](https://docs.ollama.com/api/authentication) — API 인증 — 로컬 API는 인증을 요구하지 않습니다.",
          "[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) — 모델 카드 — 라이선스.",
          "[Devstral-Small-2-24B-Instruct-2512](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) — 모델 카드 — 라이선스.",
          "[Ollama: qwen3-coder](https://ollama.com/library/qwen3-coder) — 태그, 다운로드 크기, 컨텍스트 창.",
          "[Ollama: gpt-oss](https://ollama.com/library/gpt-oss) — 태그, 크기, 컨텍스트 창.",
          "[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) — 태그, 크기, 컨텍스트, 기능.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — 라이선스, 파라미터 수, 컨텍스트 길이.",
          "[Ollama context length](https://docs.ollama.com/context-length) — VRAM별 기본 컨텍스트와 `OLLAMA_CONTEXT_LENGTH`.",
          "[Continue configuration reference](https://docs.continue.dev/reference) — config.yaml 필드와 역할.",
          "[Cline: Ollama](https://docs.cline.bot/provider-config/ollama) — Ollama 제공자 설정과 컨텍스트 조언.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollama 설정과 2k 컨텍스트 경고.",
          "[Roo Code repository](https://github.com/RooCodeInc/Roo-Code) — 보관 배너와 종료 공지.",
          "GitHub API(2026년 12월 11일 조회): [continuedev/continue](https://github.com/continuedev/continue), [cline/cline](https://github.com/cline/cline), [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode), [anomalyco/opencode](https://github.com/anomalyco/opencode), [Aider-AI/aider](https://github.com/Aider-AI/aider), [RooCodeInc/Roo-Code](https://github.com/RooCodeInc/Roo-Code)의 최신 릴리스와 마지막 push."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "로컬 LLM 코딩 2026: 모델, 에디터, 워크플로",
      "description": "로컬 LLM 코딩: Ollama 모델, Continue·Cline·Aider 설정, 도구별 최근 업데이트 날짜, 코드 생성·리뷰·테스트용 프롬프트를 정리합니다.",
      "url": "https://www.promptquorum.com/ko/local-llms/local-llms-for-coding-workflows",
      "inLanguage": "ko",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-11",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "로컬 AI 코딩 어시스턴트"
        },
        {
          "@type": "Thing",
          "name": "Ollama 코딩 모델"
        },
        {
          "@type": "Thing",
          "name": "Continue와 Ollama 설정"
        },
        {
          "@type": "Thing",
          "name": "Cline과 Ollama 설정"
        },
        {
          "@type": "Thing",
          "name": "로컬 코드 리뷰와 테스트 생성"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Cline"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Aider"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Roo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Kilo Code"
        },
        {
          "@type": "SoftwareApplication",
          "name": "OpenCode"
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Ollama로 로컬 코딩 어시스턴트를 구성하는 개발자"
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
      "inLanguage": "ko",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "코딩에는 어떤 로컬 LLM을 써야 하나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama 라이브러리는 로컬 선택지로 Qwen3-Coder 30B, gpt-oss 20B, Devstral Small 2 24B를 나열합니다(위 표 참고). 이 페이지는 벤치마크를 실행하지 않았으므로 순위를 매기지 않습니다. 필요한 컨텍스트에서 메모리에 들어가는 가장 큰 모델을 골라 자신의 저장소의 실제 작업으로 시험하세요."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama와 함께 어떤 에디터 도구를 써야 하나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Continue, Cline, Kilo Code, OpenCode는 이번 확인 직전 일주일 안에 업데이트되었습니다. Continue, Cline, Aider는 Ollama 설정을 문서화하고 있습니다(Continue: `provider: ollama`, Cline: Ollama 제공자와 `http://localhost:11434`, Aider: `ollama_chat/<model>`). 에디터 확장이나 터미널 같은 작업 방식에 따라 고르고, 먼저 최근 업데이트 날짜를 확인하세요."
          }
        },
        {
          "@type": "Question",
          "name": "Roo Code는 아직 유지보수되나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. GitHub 저장소는 2026년 5월 15일에 소유자가 보관 처리했고, README에는 확장이 종료되었다고 적혀 있습니다. README는 대안으로 커뮤니티 포크인 ZooCode와 Cline을 언급합니다."
          }
        },
        {
          "@type": "Question",
          "name": "Aider는 아직 유지보수되나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GitHub의 마지막 push는 2026년 5월 22일이고, 최신 릴리스 v0.86.0은 2025년 8월 9일자입니다. 6개월 넘게 업데이트가 없으므로 유지보수가 중단되었을 수 있습니다. 의존하기 전에 저장소를 확인하세요."
          }
        },
        {
          "@type": "Question",
          "name": "코딩 에이전트에는 컨텍스트가 얼마나 필요한가요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "단일한 수치는 없습니다. 에이전트 도구는 요청마다 파일 내용과 기록을 보냅니다. Ollama의 기본값은 VRAM에 따라 다르고(24 GiB 미만 4k, 24~48 GiB 32k, 48 GiB 이상 256k), Aider 문서는 2k 기본값을 설명하므로 출처가 충돌합니다. `OLLAMA_CONTEXT_LENGTH`를 설정하고 `ollama ps`로 확인하며, Cline 문서의 권고대로 작업 범위를 좁히세요."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 모델이면 내 코드는 비공개로 유지되나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "프롬프트는 내 컴퓨터의 Ollama 서버로 가므로 이 경로로는 모델 제공자에게 전송되지 않습니다. 다만 에디터 확장에는 자체 클라우드 기능이나 텔레메트리가 있을 수 있으므로, 비공개 코드를 쓰기 전에 각 도구의 설정과 개인정보 문서를 읽으세요."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 모델이 클라우드 코딩 어시스턴트를 대체할 수 있나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "작업, 모델, 하드웨어에 따라 다르며, 이 페이지에는 이를 판가름할 벤치마크 비교가 없습니다. 로컬 구성은 모델 제공자에게 프롬프트를 보내지 않아도 되지만 하드웨어의 제약을 받습니다. 자신의 저장소의 대표적인 작업으로 시험해 비교하세요."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama를 네트워크에 노출해도 안전한가요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "보호 없이는 안전하지 않습니다. Ollama의 로컬 API는 인증을 요구하지 않고([Ollama 문서](https://docs.ollama.com/api/authentication)), 0.0.0.0에 바인딩하면 포트에 접속할 수 있는 누구나 사용할 수 있습니다. localhost에 두거나 앞에 방화벽이나 인증이 있는 리버스 프록시를 두세요."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Ollama와 Continue로 로컬 코딩 모델을 실행하는 방법",
      "inLanguage": "ko",
      "totalTime": "PT15M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "코딩 모델 다운로드",
          "text": "ollama pull qwen3-coder:30b"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "더 큰 컨텍스트 창으로 Ollama 시작",
          "text": "OLLAMA_CONTEXT_LENGTH=32768 ollama serve"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "할당된 컨텍스트와 GPU 사용 확인",
          "text": "ollama ps"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Continue의 config.yaml에 모델 추가",
          "text": "provider: ollama, model: qwen3-coder:30b"
        }
      ]
    }
  },
}
