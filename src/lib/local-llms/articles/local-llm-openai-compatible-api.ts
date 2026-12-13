// Auto-generated from src/lib/local-llms/content.ts
// Slug: local-llm-openai-compatible-api
// Refreshed: 2026-12-11

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "LM Studio, Ollama, vLLM & llama.cpp OpenAI-Compatible API: Python, Node.js, Aider, Cline & Roo Code (2026)",
    "seoTitle": "LM Studio & Ollama OpenAI-Compatible API Guide (2026)",
    "intro": "LM Studio (localhost:1234), Ollama (localhost:11434), vLLM (localhost:8000) and the llama.cpp llama-server (localhost:8080 when started with --port 8080) all serve REST endpoints in the OpenAI format. This page lists the endpoints each project documents, with runnable Python and Node.js examples. With the OpenAI Python or Node.js SDK you point base_url at the local server and pass a placeholder api_key. Coding tools such as Aider, Cline and Roo Code take the same base URL. Where the servers differ (supported endpoints, authentication, tool calling), the differences are listed per tool and taken from each project's documentation.",
    "metaDescription": "Use the OpenAI SDK with LM Studio (1234), Ollama (11434), vLLM (8000) and llama-server (8080): endpoints, Python, Node.js, streaming, coding-tool setup.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-en.webp",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LM Studio, Ollama, vLLM and the llama.cpp llama-server expose OpenAI-format REST endpoints on localhost. To use a local model with the official OpenAI Python or Node.js SDK, set base_url to the local server (for Ollama: http://localhost:11434/v1) and pass a placeholder api_key.**",
    "audience": "Beginners running their first local LLM on consumer hardware",
    "dateModified": "2026-12-13",
    "readTime": "11 min read",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "OpenAI-compatible API",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Quick Facts",
        "anchor": "#quick-facts"
      },
      {
        "label": "What Is OpenAI Compatibility?",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Ollama API Endpoint",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python: Using the OpenAI Library",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js: OpenAI SDK",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio: OpenAI-Compatible Server",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript: Browser Usage",
        "anchor": "#javascript-browser"
      },
      {
        "label": "Advanced: Streaming Responses",
        "anchor": "#streaming-responses"
      },
      {
        "label": "Advanced: Function Calling",
        "anchor": "#function-calling"
      },
      {
        "label": "Aider, Cline & Roo Code Setup",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "Local LLM OpenAI APIs by Region",
        "anchor": "#regional-context"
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
            "text": "LM Studio, Ollama, vLLM and llama-server serve an OpenAI-compatible REST API on localhost, so code written for the OpenAI Python or Node.js SDK usually needs only a new base_url and a placeholder api_key to talk to a local model."
          },
          {
            "type": "plain-terms",
            "text": "If you have code that calls OpenAI's API, you can point it at a program running on your own computer instead. You change the address (base_url) and the key; the request and response shapes stay the same. Each server supports a different subset of the API, so check its documentation for the parameters you use."
          }
        ],
        "items": [
          "Ollama serves OpenAI-style endpoints at `http://localhost:11434/v1`: chat completions, completions, models, embeddings and responses (stateless only).",
          "In the OpenAI Python library set `base_url=\"http://localhost:11434/v1\"` and any placeholder `api_key`; Ollama ignores the key.",
          "The same pattern works in Node.js and with LM Studio (port 1234), vLLM (port 8000) and llama-server (port 8080 when started with `--port 8080`).",
          "Compatibility is partial: each project documents fields it does not support (Ollama, for example, does not support `tool_choice` or logprobs), so test the parameters you rely on.",
          "Streaming and tool calling are documented for these servers; tool calling also depends on the model you load.",
          "Aider, Cline and Roo Code accept the same base URL. Aider has had no update since May 22, 2026 and the Roo Code repository is archived, so check both before relying on them."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ Quick Facts",
        "content": [
          "**Ollama API:** `http://localhost:11434/v1` -- chat completions, completions, embeddings, models and responses (no stateful responses). Latest release v0.40.22, December 5, 2026.",
          "**LM Studio API:** `http://localhost:1234/v1` -- chat completions, completions, embeddings, models and responses. Latest changelog entry December 9, 2026.",
          "**vLLM API:** `http://localhost:8000/v1` -- started with `vllm serve <model>`. Latest release v0.35.0, December 8, 2026.",
          "**llama.cpp API:** `http://localhost:8080/v1` -- started with `llama-server -m model.gguf --port 8080`. Latest release December 4, 2026.",
          "**Code change:** two lines -- `base_url` and `api_key`. Parameters a server does not support can still need changes.",
          "**AI coding tools:** Aider, Cline and Roo Code take the same base_url. Last updates: Cline December 11, 2026, Aider May 22, 2026 (stale), Roo Code May 15, 2026 (repository archived).",
          "**Authentication:** Ollama ignores the key; LM Studio authentication is off by default; vLLM and llama-server accept `--api-key`. Beyond localhost, add a reverse proxy with authentication.",
          "**Model for code examples:** Qwen3 8B (`qwen3:8b`, 5.2 GB download, tools-capable per the Ollama library) or Llama 3.2 3B (`llama3.2:3b`, about 2.0 GB)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "What Does OpenAI-Compatible Mean?",
        "content": [
          "**OpenAI-compatible means the API endpoint returns responses in the same format as OpenAI's API.** This allows any library or tool built for OpenAI to work with local models by pointing to a different URL. Learn how [Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio) compare in their implementation of this standard.",
          "Example: The OpenAI Python library sends requests like this:",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "Ollama's API accepts the same request shape at `localhost:11434/v1/chat/completions` for the supported endpoints (see the compatibility notes in Sources) and returns the response in OpenAI's format:",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "Because the format is shared, you do not need to learn a new API or rewrite most of your code.",
          "---",
          "🔍 **Did You Know:** The OpenAI API format is widely imitated. Ollama, LM Studio, vLLM and llama.cpp document OpenAI-compatible endpoints, and Anthropic and Google offer compatibility layers too. Anthropic says its layer is \"primarily intended to test and compare model capabilities\" and is \"not considered a long-term or production-ready solution for most use cases\" ([source](https://platform.claude.com/docs/en/api/openai-sdk)); Google says its OpenAI library support is \"still in beta\" ([source](https://aistudio.google.com/docs/openai)). Every implementation covers only a subset of the format, so test the parameters you rely on."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-en.webp",
        "imageCaption": "Switching from OpenAI to Ollama requires changing 2 lines -- base_url and api_key -- most other code stays the same."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "What Is Ollama's API Endpoint?",
        "content": "**When you run `ollama serve`, Ollama starts a REST API at `http://localhost:11434`.** The OpenAI-compatible endpoints are:",
        "rows": [
          {
            "Endpoint": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "Description": "Matches `/chat/completions` from OpenAI"
          },
          {
            "Endpoint": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "Description": "Matches `/completions` from OpenAI"
          },
          {
            "Endpoint": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "Description": "Convert text to vectors"
          },
          {
            "Endpoint": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "Description": "List available models"
          },
          {
            "Endpoint": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "Description": "Stateless only (no previous_response_id)"
          }
        ],
        "columns": [
          "Endpoint",
          "URL",
          "Description"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-en.webp",
        "imageCaption": "Ollama receives the OpenAI-formatted request on your own machine and runs inference there -- the response returns in the same OpenAI-compatible format. Requests go to the local server; downloading a model still needs internet."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "How to Use Ollama API With Python (OpenAI Library)?",
        "content": [
          "**Install the OpenAI library and point it to localhost.**",
          "🔍 **Pro Tip:** Set `OPENAI_BASE_URL=http://localhost:11434/v1` as an environment variable. Many tools (LangChain, LlamaIndex, aider) read this variable automatically — no code changes needed. You can switch between OpenAI and Ollama by changing a single env var."
        ],
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "How to Use Ollama API With Node.js?",
        "content": "**Install the OpenAI SDK and connect it to your local Ollama instance.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "How to Use LM Studio OpenAI-Compatible Server (localhost:1234)",
        "content": [
          "**LM Studio serves OpenAI-compatible endpoints at `http://localhost:1234/v1`.** Download a model, open the Developer tab and switch on \"Start server\" (or run `lms server start` in a terminal). LM Studio documents `/v1/models`, `/v1/chat/completions`, `/v1/completions`, `/v1/embeddings` and `/v1/responses`. Authentication is off by default; if you turn it on in Server Settings, every request needs an API token sent as `Authorization: Bearer <token>`, so a placeholder key no longer works.",
          "The same Python and Node.js code works with LM Studio -- change only the port. vLLM starts with `vllm serve Qwen/Qwen3-8B` (port 8000) and llama.cpp with `llama-server -m model.gguf --port 8080` (port 8080). LM Studio suits users who want visual model browsing; Ollama is a common choice for scripting and automation."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "Platform": "[LM Studio](https://lmstudio.ai)",
            "Port": "localhost:1234",
            "Best For": "GUI users, visual model management",
            "GPU Required": "No (CPU works)",
            "Last update": "December 9, 2026"
          },
          {
            "Platform": "[Ollama](https://ollama.com)",
            "Port": "localhost:11434",
            "Best For": "Scripting, automation, production",
            "GPU Required": "No (CPU works)",
            "Last update": "v0.40.22 · December 5, 2026"
          },
          {
            "Platform": "[vLLM](https://github.com/vllm-project/vllm)",
            "Port": "localhost:8000",
            "Best For": "Multi-GPU, high-throughput servers",
            "GPU Required": "Recommended",
            "Last update": "v0.35.0 · December 8, 2026"
          },
          {
            "Platform": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "Port": "localhost:8080 (--port 8080)",
            "Best For": "Lightweight C++ server, GGUF models",
            "GPU Required": "No (CPU works)",
            "Last update": "December 4, 2026"
          }
        ],
        "columns": [
          "Platform",
          "Port",
          "Best For",
          "GPU Required",
          "Last update"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "How to Use Ollama API From JavaScript in the Browser?",
        "content": [
          "**Calling Ollama from browser-side JavaScript requires the browser and server to be on the same machine (or allow CORS).** For security, browser requests to localhost work only if the JavaScript is served from localhost. Check [Best Local LLM Frontends](/local-llms/best-local-llm-frontends) for browser-ready UIs that handle this seamlessly.",
          "If you need to call Ollama from a browser on a different IP, set up a CORS proxy or use a server-side middleware."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "How Do You Stream Responses Token-by-Token?",
        "content": "**Streaming lets you display responses as they are generated, token by token, instead of waiting for the entire response.** Streaming works with all local models via the OpenAI-compatible API.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "Can Your Local Model Call Functions?",
        "content": [
          "**Yes, function calling works with local models via the OpenAI API.** You define a function schema, and the model can respond with arguments to pass to your function. This enables [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) to integrate with your tool ecosystem.",
          "Tool calling depends on the model and the server. The Ollama library marks models that support tools with a \"tools\" capability tag (for example `qwen3:8b` on [ollama.com/library/qwen3](https://ollama.com/library/qwen3)); check the tag on the model you pull. Small models can return malformed arguments, so validate the JSON before running a function. vLLM needs the start-up options `--enable-auto-tool-choice` and `--tool-call-parser` for tool calling; see its documentation.",
          "The Model Context Protocol (MCP) is a separate open protocol for connecting tools to AI applications. It does not change the endpoints on this page: an MCP-capable client can pass the tools it discovers to a model behind an OpenAI-compatible server as `tools` definitions, so the example below still applies.",
          "When using OpenAI-compatible APIs locally, structured output and JSON mode work the same way as with cloud APIs. For enforcing schema compliance and format control across local and cloud models, see [structured output and JSON mode](https://www.promptquorum.com/prompt-engineering/structured-output-and-json-mode).",
          "OpenAI-compatible APIs accept the same prompt formats as the cloud versions — system messages, user messages, and structured output. The full library of [prompt engineering techniques](https://www.promptquorum.com/prompt-engineering) applies directly to local API calls."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "How Do You Connect Aider, Cline, or Roo Code to a Local Model?",
        "content": [
          "⚠️ **Warning:** Aider has had no update on GitHub since May 22, 2026 (latest release v0.86.0, August 9, 2025) and the Roo Code repository is archived (last update May 15, 2026). Both may be unmaintained -- check before relying on them. Cline was last updated on December 11, 2026.",
          "**Point Aider, Cline, or Roo Code at the same OpenAI-compatible base_url used elsewhere in this guide -- `http://localhost:11434/v1` for Ollama or `http://localhost:1234/v1` for LM Studio -- and use any string as the API key.** All three tools support a generic \"OpenAI Compatible\" provider mode built for exactly this case.",
          "Cline and Roo Code (a Cline fork) share the same configuration pattern: open the extension settings in VS Code, select the OpenAI Compatible API provider, enter the Base URL and any API key, then enter the exact model name shown in `ollama list` or the LM Studio model browser.",
          "Aider connects through the same OpenAI-compatible layer using the `OPENAI_API_BASE` and `OPENAI_API_KEY` environment variables (or their equivalent command-line flags), pointed at your local server. Aider also has native Ollama support through its own provider prefix -- check Aider's current documentation for the preferred method, since exact flag names change between releases.",
          "Use these tools with local models if you want zero API costs during development, your codebase should stay on your machine, or you are testing prompts before switching to a cloud model. For long-context reasoning that a small local model cannot hold accurately, use a cloud model or a larger local model that fits your hardware."
        ],
        "rows": [
          {
            "Tool": "[Cline](https://cline.bot)",
            "Config Location": "VS Code extension settings → API Provider → OpenAI Compatible",
            "Local Base URL": "http://localhost:11434/v1 (Ollama) or :1234/v1 (LM Studio)",
            "Last update": "December 11, 2026"
          },
          {
            "Tool": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Config Location": "VS Code extension settings → API Provider (same pattern as Cline)",
            "Local Base URL": "http://localhost:11434/v1 (Ollama) or :1234/v1 (LM Studio)",
            "Last update": "archived · May 15, 2026"
          },
          {
            "Tool": "[Aider](https://aider.chat)",
            "Config Location": "OPENAI_API_BASE / OPENAI_API_KEY environment variables or CLI flags",
            "Local Base URL": "http://localhost:11434/v1 (Ollama) or :1234/v1 (LM Studio)",
            "Last update": "May 22, 2026 (stale)"
          }
        ],
        "columns": [
          "Tool",
          "Config Location",
          "Local Base URL",
          "Last update"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Local LLM OpenAI APIs by Region",
        "content": [
          "**EU / GDPR:** When a model runs on your own machine, prompts go to a process on that machine instead of a cloud API, which reduces what personal data is shared with third parties (a data-minimisation measure under GDPR Article 5). This does not by itself make a deployment GDPR-compliant: purpose, legal basis, logging and access control still apply. If you build AI systems for EU customers, check the EU AI Act timetable separately; this page does not cover it.",
          "**Japan / APPI:** Whether sending personal data to a cloud provider counts as a third-party provision or a cross-border transfer under Japan's Act on the Protection of Personal Information depends on the contract and the facts. Processing on a machine you operate removes that sending step, but your duties for the data you hold remain. Speed depends on your hardware, so measure Qwen3 8B (5.2 GB download per the Ollama library) on your own machine.",
          "**China / data rules:** Chinese rules on personal information and data export (Personal Information Protection Law, Data Security Law, Cybersecurity Law) can apply when data leaves the country. Running inference on a machine inside your own network means prompts are not sent to an overseas API. Whether a specific deployment meets a localisation requirement is a legal question that this page does not answer.",
          "This section is general information, not legal advice."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "What Are Common Mistakes With Local LLM OpenAI APIs?",
        "items": [
          "**Treating the placeholder key as protection.** Ollama ignores the api_key value, and LM Studio ignores it while authentication is off, so the placeholder protects nothing: anyone who can reach the port can use the server. If you turn on LM Studio authentication or start vLLM or llama-server with `--api-key`, the real key or token must be sent.",
          "**Not realizing the model name matters.** If you call `/chat/completions` with `model=\"gpt-4\"` but have only pulled `llama3.2:3b` in Ollama, the request will fail. Use the exact model names from `ollama list`.",
          "**Assuming Ollama needs internet.** Once a model is pulled, the local API does not need an internet connection. But if your Python code tries to reach OpenAI's servers first (by default), it will fail. Always set `base_url` explicitly.",
          "**CORS errors from browser.** If you call Ollama from a browser-side script and get a CORS error, it means the browser blocked the request for security. See [Local LLMs with VS Code and Cursor](/local-llms/local-llms-with-vscode-cursor) for editor-based solutions that bypass CORS.",
          "**Not setting stream=True when expecting streaming.** If you want token-by-token responses, you must explicitly set `stream=True` in the request. By default, it waits for the full response.",
          "**Using a 3B model for everything.** Many tutorials use Llama 3.2 3B because it downloads at about 2.0 GB. If your hardware allows it, try `qwen3:8b` (5.2 GB download) with the same API code. Use 3B models mainly to test the API integration.",
          "**Not setting `OLLAMA_NUM_PARALLEL` for concurrent requests.** By default Ollama handles few parallel requests per model. For multi-user apps or parallel test suites, set `OLLAMA_NUM_PARALLEL=4` (or higher) to handle concurrent API calls. Without this, requests can queue and latency can spike.",
          "---",
          "⚠️ **Warning:** Ollama's API has NO authentication by default. If you expose it to your network (`OLLAMA_HOST=0.0.0.0`), anyone on that network can send requests, load models, and consume GPU resources. For multi-user or production setups, place a reverse proxy (nginx, Caddy) with authentication in front of Ollama — never expose port 11434 directly to the internet."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Common Questions About Local LLM APIs",
        "faqs": [
          {
            "q": "Do I need to modify my OpenAI code to use Ollama?",
            "a": "No. Set `base_url=\"http://localhost:11434/v1\"` and `api_key=\"ollama\"`. Everything else stays the same. If you have code using the OpenAI library, swap these two lines and it works with your local model."
          },
          {
            "q": "Can I use the API from a different computer on my network?",
            "a": "Yes. By default, Ollama listens on localhost only. To allow network access, set the environment variable `OLLAMA_HOST=0.0.0.0:11434` before running Ollama. Then point your code to `http://<machine-ip>:11434/v1`. Be careful with security -- use a firewall if this is production."
          },
          {
            "q": "Does LM Studio have an OpenAI-compatible API?",
            "a": "Yes. LM Studio serves OpenAI-compatible endpoints at `http://localhost:1234/v1` (including `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` and `/v1/responses`). Open the Developer tab and switch on \"Start server\", or run `lms server start`. Use the same Python or Node.js code as with Ollama -- only the port changes."
          },
          {
            "q": "Can I call multiple models simultaneously?",
            "a": "If you have them loaded in Ollama, yes. But note that running two models simultaneously doubles VRAM usage. You must have enough GPU memory."
          },
          {
            "q": "Is the API authenticated?",
            "a": "Not by default. Ollama's local server ignores the api_key value, so anyone who can reach the port can use it. LM Studio has authentication off by default and can require an API token (Server Settings); vLLM and llama-server accept an `--api-key` option. If you expose any of them beyond localhost, put a reverse proxy with authentication in front."
          },
          {
            "q": "How do I use streaming with the Ollama OpenAI API?",
            "a": "Set stream=True in your OpenAI library call. Ollama returns server-sent events (SSE) with each token. In Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "Does Ollama support function calling / tool use via the API?",
            "a": "Yes, for models with the \"tools\" capability tag in the Ollama library (for example `qwen3:8b`). Pass `tools=[...]` as with OpenAI. Ollama's compatibility documentation lists tools as supported for chat completions but not `tool_choice`. Small models can return malformed arguments, so validate them before running a function."
          },
          {
            "q": "What is MCP and how does it relate to the OpenAI-compatible API?",
            "a": "MCP (Model Context Protocol) is a separate open protocol for connecting tools and data sources to AI applications. It does not replace the OpenAI-compatible endpoints: an MCP-capable client can pass the tools it discovers to a local model as `tools` definitions, so the function-calling example on this page still applies. For simple integrations, plain function calling is enough."
          },
          {
            "q": "What is the difference between Ollama /api/generate and /v1/chat/completions?",
            "a": "/api/generate is Ollama's native single-turn endpoint. /v1/chat/completions is the OpenAI-compatible multi-turn endpoint. Use /v1/chat/completions for all new projects -- it supports conversation history and is compatible with OpenAI libraries."
          },
          {
            "q": "Can I use vLLM as an OpenAI-compatible API?",
            "a": "Yes. Start it with `vllm serve Qwen/Qwen3-8B`; it then serves OpenAI-compatible endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) at http://localhost:8000/v1 by default. Use the same client code as with Ollama and the model name you served. A GPU is recommended."
          },
          {
            "q": "How do I use the Ollama API with the Node.js openai package?",
            "a": "Import OpenAI from openai. Set baseURL: \"http://localhost:11434/v1\" and apiKey: \"ollama\" in the constructor, then call client.chat.completions.create() as with the OpenAI API. Change base_url and api_key, and check the compatibility notes in Sources for unsupported features."
          },
          {
            "q": "How do I switch between Ollama and OpenAI in the same codebase?",
            "a": "Use an environment variable: set USE_LOCAL=true for Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") and USE_LOCAL=false for OpenAI. The OpenAI Python library accepts base_url as a constructor argument. Set USE_LOCAL=false in production to switch to OpenAI without changing any other code."
          },
          {
            "q": "Can I use the OpenAI-compatible API with LangChain?",
            "a": "Yes. Use ChatOpenAI with base_url=\"http://localhost:11434/v1\" and api_key=\"ollama\". Basic chat, streaming and embeddings calls usually work with only that change; tool calling, structured output and some other parameters depend on the model and server, so test your own chain. LangChain also has a dedicated ChatOllama class for Ollama-specific features."
          },
          {
            "q": "How do I use llama.cpp's llama-server as an OpenAI-compatible API?",
            "a": "Run `llama-server -m model.gguf --port 8080`, then set base_url to `http://localhost:8080/v1` and use any placeholder api_key. The llama.cpp server documentation lists an `--api-key` option if you want to require a key."
          },
          {
            "q": "How do I use Aider with a local model via Ollama or LM Studio?",
            "a": "Set the `OPENAI_API_BASE` and `OPENAI_API_KEY` environment variables (or the matching CLI flags) to http://localhost:11434/v1 (Ollama) or http://localhost:1234/v1 (LM Studio), with any string as the key. Aider also has native Ollama support through its own provider prefix; check its documentation for the current method. Aider has had no GitHub update since May 22, 2026, so confirm it works with your setup."
          },
          {
            "q": "Can Cline or Roo Code use local models through LM Studio or Ollama?",
            "a": "Yes. Both VS Code extensions include an OpenAI Compatible provider option in their settings. Enter http://localhost:11434/v1 (Ollama) or http://localhost:1234/v1 (LM Studio) as the Base URL, any string as the API key, and the exact model name. Roo Code is a Cline fork; its GitHub repository is archived (last update May 15, 2026), while Cline was last updated on December 11, 2026."
          },
          {
            "q": "How do I set up LM Studio as a local OpenAI API server?",
            "a": "Open LM Studio, download and load a model, open the Developer tab and switch on \"Start server\" (or run `lms server start`). The server answers at http://localhost:1234/v1. Install the SDK (`pip install openai`), then: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` and call `client.chat.completions.create()` as with OpenAI. If you enabled authentication, use your API token as the key."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[How to Install Ollama](/local-llms/how-to-install-ollama) -- Setup Ollama to expose the API.",
          "[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio) -- Both expose OpenAI-compatible APIs.",
          "[Local LLMs for Coding Workflows](/local-llms/local-llms-for-coding-workflows) -- Using Aider, Cline, and other AI coding tools with local models.",
          "[Best Local LLM Frontends](/local-llms/best-local-llm-frontends) -- UIs that use this API internally.",
          "[Local LLMs with VS Code and Cursor](/local-llms/local-llms-with-vscode-cursor) -- Code editors that use this API.",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Different backends that expose this API.",
          "[Local LLM Developer Stack](/local-llms/local-llm-developer-stack) -- For a complete 3-tier stack (CLI → API → production) beyond API compatibility setup.",
          "[Structured Output and JSON Mode](/prompt-engineering/structured-output-and-json-mode) -- Using the API to enforce output format.",
          "[Prompt Chaining](/prompt-engineering/prompt-chaining) -- Building multi-step API pipelines with local models.",
          "[Constrained Prompting](/prompt-engineering/constrained-prompting) -- API-level format enforcement.",
          "[Headless Local LLMs: Running Models Without a UI (2026)](/local-llms/headless-local-llms) -- headless local LLM deployment"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (Documentation); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (release December 5, 2026); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (Documentation); [changelog](https://lmstudio.ai/changelog) (December 9, 2026)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (Documentation); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (release December 8, 2026)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (Documentation); [releases](https://github.com/ggml-org/llama.cpp/releases) (December 4, 2026)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (December 11, 2026); Aider: [repository](https://github.com/Aider-AI/aider) (May 22, 2026); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (May 15, 2026)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LM Studio, Ollama, vLLM & llama.cpp OpenAI-Compatible API: Python, Node.js, Aider, Cline & Roo Code (2026)",
      "description": "Use the OpenAI SDK with LM Studio (1234), Ollama (11434), vLLM (8000) and llama-server (8080): endpoints, Python, Node.js, streaming, coding-tool setup.",
      "url": "https://www.promptquorum.com/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Beginners running their first local LLM on consumer hardware"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "local LLM inference"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "OpenAI Python Library"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Beginner to Advanced",
      "proficiencyLevel": "Intermediate"
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need to modify my OpenAI code to use Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Set `base_url=\"http://localhost:11434/v1\"` and `api_key=\"ollama\"`. Everything else stays the same. If you have code using the OpenAI library, swap these two lines and it works with your local model."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the API from a different computer on my network?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. By default, Ollama listens on localhost only. To allow network access, set the environment variable `OLLAMA_HOST=0.0.0.0:11434` before running Ollama. Then point your code to `http://<machine-ip>:11434/v1`. Be careful with security -- use a firewall if this is production."
          }
        },
        {
          "@type": "Question",
          "name": "Does LM Studio have an OpenAI-compatible API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. LM Studio serves OpenAI-compatible endpoints at `http://localhost:1234/v1` (including `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` and `/v1/responses`). Open the Developer tab and switch on \"Start server\", or run `lms server start`. Use the same Python or Node.js code as with Ollama -- only the port changes."
          }
        },
        {
          "@type": "Question",
          "name": "Can I call multiple models simultaneously?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If you have them loaded in Ollama, yes. But note that running two models simultaneously doubles VRAM usage. You must have enough GPU memory."
          }
        },
        {
          "@type": "Question",
          "name": "Is the API authenticated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not by default. Ollama's local server ignores the api_key value, so anyone who can reach the port can use it. LM Studio has authentication off by default and can require an API token (Server Settings); vLLM and llama-server accept an `--api-key` option. If you expose any of them beyond localhost, put a reverse proxy with authentication in front."
          }
        },
        {
          "@type": "Question",
          "name": "How do I use streaming with the Ollama OpenAI API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Set stream=True in your OpenAI library call. Ollama returns server-sent events (SSE) with each token. In Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "Does Ollama support function calling / tool use via the API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, for models with the \"tools\" capability tag in the Ollama library (for example `qwen3:8b`). Pass `tools=[...]` as with OpenAI. Ollama's compatibility documentation lists tools as supported for chat completions but not `tool_choice`. Small models can return malformed arguments, so validate them before running a function."
          }
        },
        {
          "@type": "Question",
          "name": "What is MCP and how does it relate to the OpenAI-compatible API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP (Model Context Protocol) is a separate open protocol for connecting tools and data sources to AI applications. It does not replace the OpenAI-compatible endpoints: an MCP-capable client can pass the tools it discovers to a local model as `tools` definitions, so the function-calling example on this page still applies. For simple integrations, plain function calling is enough."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between Ollama /api/generate and /v1/chat/completions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate is Ollama's native single-turn endpoint. /v1/chat/completions is the OpenAI-compatible multi-turn endpoint. Use /v1/chat/completions for all new projects -- it supports conversation history and is compatible with OpenAI libraries."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use vLLM as an OpenAI-compatible API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Start it with `vllm serve Qwen/Qwen3-8B`; it then serves OpenAI-compatible endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) at http://localhost:8000/v1 by default. Use the same client code as with Ollama and the model name you served. A GPU is recommended."
          }
        },
        {
          "@type": "Question",
          "name": "How do I use the Ollama API with the Node.js openai package?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Import OpenAI from openai. Set baseURL: \"http://localhost:11434/v1\" and apiKey: \"ollama\" in the constructor, then call client.chat.completions.create() as with the OpenAI API. Change base_url and api_key, and check the compatibility notes in Sources for unsupported features."
          }
        },
        {
          "@type": "Question",
          "name": "How do I switch between Ollama and OpenAI in the same codebase?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use an environment variable: set USE_LOCAL=true for Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") and USE_LOCAL=false for OpenAI. The OpenAI Python library accepts base_url as a constructor argument. Set USE_LOCAL=false in production to switch to OpenAI without changing any other code."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the OpenAI-compatible API with LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Use ChatOpenAI with base_url=\"http://localhost:11434/v1\" and api_key=\"ollama\". Basic chat, streaming and embeddings calls usually work with only that change; tool calling, structured output and some other parameters depend on the model and server, so test your own chain. LangChain also has a dedicated ChatOllama class for Ollama-specific features."
          }
        },
        {
          "@type": "Question",
          "name": "How do I use llama.cpp's llama-server as an OpenAI-compatible API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Run `llama-server -m model.gguf --port 8080`, then set base_url to `http://localhost:8080/v1` and use any placeholder api_key. The llama.cpp server documentation lists an `--api-key` option if you want to require a key."
          }
        },
        {
          "@type": "Question",
          "name": "How do I use Aider with a local model via Ollama or LM Studio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Set the `OPENAI_API_BASE` and `OPENAI_API_KEY` environment variables (or the matching CLI flags) to http://localhost:11434/v1 (Ollama) or http://localhost:1234/v1 (LM Studio), with any string as the key. Aider also has native Ollama support through its own provider prefix; check its documentation for the current method. Aider has had no GitHub update since May 22, 2026, so confirm it works with your setup."
          }
        },
        {
          "@type": "Question",
          "name": "Can Cline or Roo Code use local models through LM Studio or Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Both VS Code extensions include an OpenAI Compatible provider option in their settings. Enter http://localhost:11434/v1 (Ollama) or http://localhost:1234/v1 (LM Studio) as the Base URL, any string as the API key, and the exact model name. Roo Code is a Cline fork; its GitHub repository is archived (last update May 15, 2026), while Cline was last updated on December 11, 2026."
          }
        },
        {
          "@type": "Question",
          "name": "How do I set up LM Studio as a local OpenAI API server?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Open LM Studio, download and load a model, open the Developer tab and switch on \"Start server\" (or run `lms server start`). The server answers at http://localhost:1234/v1. Install the SDK (`pip install openai`), then: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` and call `client.chat.completions.create()` as with OpenAI. If you enabled authentication, use your API token as the key."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Use LM Studio or Ollama With the OpenAI-Compatible API",
      "description": "Connect Python or Node.js to LM Studio (localhost:1234) or Ollama (localhost:11434) using the OpenAI SDK.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Install the OpenAI SDK",
          "text": "Run pip install openai (Python) or npm install openai (Node.js). No platform-specific package needed."
        },
        {
          "@type": "HowToStep",
          "name": "Start LM Studio or Ollama",
          "text": "For LM Studio: load a model, open the Developer tab and start the server (port 1234). For Ollama: run ollama serve (port 11434). Both start automatically on their respective ports."
        },
        {
          "@type": "HowToStep",
          "name": "Set base_url and api_key",
          "text": "LM Studio: base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\". Ollama: base_url=\"http://localhost:11434/v1\", api_key=\"ollama\". The api_key is ignored locally but required by the SDK."
        },
        {
          "@type": "HowToStep",
          "name": "Call chat.completions.create",
          "text": "Use client.chat.completions.create(model=\"model-name\", messages=[...]) -- the same call shape as the OpenAI API. The model name must match what is loaded in LM Studio or installed in Ollama."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Local LLM OpenAI-Compatible API Ports: LM Studio, Ollama, vLLM, and llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Start in the Developer tab or with lms server start; GUI-based model management; no GPU required; OpenAI-compatible API"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- Start with ollama serve; best for scripting and automation; no GPU required; OpenAI-compatible API"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- Start with vllm serve <model>; GPU recommended; high-throughput production use"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- Start with llama-server -m model.gguf --port 8080; lightweight C++ server for GGUF models"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Chat Completions endpoint",
          "description": "POST /v1/chat/completions -- the same endpoint path across LM Studio, Ollama, vLLM, and llama-server; comparable client code works with all four"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "The slide deck below covers: the OpenAI-compatible API standard, Ollama endpoint setup, Python and Node.js integration in 3 steps, streaming, function calling, and regional compliance (EU GDPR, Japan APPI, China CAC). Download the PDF as a Local LLM API integration reference card."
  },
  "de": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "LM Studio, Ollama, vLLM & llama.cpp OpenAI-kompatible API: Python, Node.js, Aider, Cline & Roo Code (2026)",
    "seoTitle": "LM Studio & Ollama: OpenAI-kompatible API-Anleitung (2026)",
    "intro": "LM Studio (localhost:1234), Ollama (localhost:11434), vLLM (localhost:8000) und der llama-server von llama.cpp (localhost:8080, wenn mit --port 8080 gestartet) stellen REST-Endpoints im OpenAI-Format bereit. Diese Seite listet die Endpoints, die jedes Projekt dokumentiert, mit lauffähigen Python- und Node.js-Beispielen. Mit dem OpenAI-SDK für Python oder Node.js setzen Sie base_url auf den lokalen Server und übergeben einen Platzhalter als api_key. Coding-Tools wie Aider, Cline und Roo Code nutzen dieselbe Base URL. Wo sich die Server unterscheiden (unterstützte Endpoints, Authentifizierung, Tool Calling), steht es pro Tool und beruht auf der Dokumentation des jeweiligen Projekts.",
    "metaDescription": "OpenAI-SDK mit LM Studio (1234), Ollama (11434), vLLM (8000) und llama-server (8080): Endpoints, Python, Node.js, Streaming, Einrichtung von Coding-Tools.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-de.webp",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LM Studio, Ollama, vLLM und der llama-server von llama.cpp stellen REST-Endpoints im OpenAI-Format auf localhost bereit. Um ein lokales Modell mit dem offiziellen OpenAI-SDK für Python oder Node.js zu nutzen, setzen Sie base_url auf den lokalen Server (bei Ollama: http://localhost:11434/v1) und übergeben einen Platzhalter als api_key.**",
    "audience": "Einsteiger, die ihr erstes lokales LLM auf Standard-Hardware betreiben",
    "dateModified": "2026-12-13",
    "readTime": "11 Min. Lesezeit",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "OpenAI-compatible API",
    "toc": [
      {
        "label": "Wichtige Erkenntnisse",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Schnelle Fakten",
        "anchor": "#quick-facts"
      },
      {
        "label": "Was ist OpenAI-Kompatibilität?",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Ollama API Endpoint",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python: OpenAI Bibliothek nutzen",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js: OpenAI SDK",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio: OpenAI-kompatibler Server",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript: Browser Nutzung",
        "anchor": "#javascript-browser"
      },
      {
        "label": "Fortgeschrittenes: Streaming Responses",
        "anchor": "#streaming-responses"
      },
      {
        "label": "Fortgeschrittenes: Function Calling",
        "anchor": "#function-calling"
      },
      {
        "label": "Aider, Cline & Roo Code Setup",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "Lokale LLM OpenAI APIs nach Region",
        "anchor": "#regional-context"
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
            "text": "LM Studio, Ollama, vLLM und llama-server stellen eine OpenAI-kompatible REST-API auf localhost bereit; Code für das OpenAI-SDK (Python oder Node.js) braucht meist nur eine neue base_url und einen Platzhalter-api_key, um mit einem lokalen Modell zu sprechen."
          },
          {
            "type": "plain-terms",
            "text": "Wenn Sie Code haben, der die OpenAI-API aufruft, können Sie ihn stattdessen auf ein Programm auf Ihrem eigenen Rechner richten. Sie ändern die Adresse (base_url) und den Schlüssel; die Form von Anfrage und Antwort bleibt gleich. Jeder Server unterstützt nur einen Teil der API, prüfen Sie daher in der Dokumentation, ob die genutzten Parameter dabei sind."
          }
        ],
        "items": [
          "Ollama stellt OpenAI-artige Endpoints unter `http://localhost:11434/v1` bereit: Chat Completions, Completions, Models, Embeddings und Responses (nur zustandslos).",
          "Setzen Sie in der OpenAI-Python-Bibliothek `base_url=\"http://localhost:11434/v1\"` und einen beliebigen Platzhalter als `api_key`; Ollama ignoriert den Schlüssel.",
          "Dasselbe Muster funktioniert in Node.js sowie mit LM Studio (Port 1234), vLLM (Port 8000) und llama-server (Port 8080, wenn mit `--port 8080` gestartet).",
          "Die Kompatibilität ist teilweise: Jedes Projekt dokumentiert Felder, die es nicht unterstützt (Ollama etwa kein `tool_choice` und keine Logprobs); testen Sie die Parameter, auf die Sie sich verlassen.",
          "Streaming und Tool Calling sind für diese Server dokumentiert; Tool Calling hängt zusätzlich vom geladenen Modell ab.",
          "Aider, Cline und Roo Code akzeptieren dieselbe Base URL. Aider hat seit 22. Mai 2026 kein Update erhalten und das Roo-Code-Repository ist archiviert; prüfen Sie beide, bevor Sie sich darauf verlassen."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ Schnelle Fakten",
        "content": [
          "**Ollama-API:** `http://localhost:11434/v1` -- Chat Completions, Completions, Embeddings, Models und Responses (keine zustandsbehafteten Responses). Neueste Version v0.40.22, 5. Dezember 2026.",
          "**LM-Studio-API:** `http://localhost:1234/v1` -- Chat Completions, Completions, Embeddings, Models und Responses. Neuester Changelog-Eintrag 9. Dezember 2026.",
          "**vLLM-API:** `http://localhost:8000/v1` -- gestartet mit `vllm serve <model>`. Neueste Version v0.35.0, 8. Dezember 2026.",
          "**llama.cpp-API:** `http://localhost:8080/v1` -- gestartet mit `llama-server -m model.gguf --port 8080`. Neueste Version 4. Dezember 2026.",
          "**Code-Änderung:** zwei Zeilen -- `base_url` und `api_key`. Parameter, die ein Server nicht unterstützt, können weitere Anpassungen nötig machen.",
          "**KI-Coding-Tools:** Aider, Cline und Roo Code nutzen dieselbe base_url. Letzte Updates: Cline 11. Dezember 2026, Aider 22. Mai 2026 (veraltet), Roo Code 15. Mai 2026 (Repository archiviert).",
          "**Authentifizierung:** Ollama ignoriert den Schlüssel; die Authentifizierung von LM Studio ist standardmäßig aus; vLLM und llama-server akzeptieren `--api-key`. Außerhalb von localhost einen Reverse Proxy mit Authentifizierung vorschalten.",
          "**Modell für die Codebeispiele:** Qwen3 8B (`qwen3:8b`, 5,2 GB Download, laut Ollama-Bibliothek mit Tool-Unterstützung) oder Llama 3.2 3B (`llama3.2:3b`, etwa 2,0 GB)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "Was bedeutet OpenAI-kompatibel?",
        "content": [
          "**OpenAI-kompatibel bedeutet, dass der API-Endpoint Responses in gleichem Format wie OpenAI API zurückgibt.** Dies ermöglicht jeder Bibliothek oder jedem Tool, das für OpenAI gebaut wurde, mit lokalen Modellen zu arbeiten, indem nur auf andere URL gezeigt wird. Erfahren Sie, wie [Ollama vs LM Studio](/de/local-llms/ollama-vs-lm-studio) diese Standard-Implementierung vergleichen.",
          "Beispiel: OpenAI Python Bibliothek sendet Requests so:",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "Ollamas API akzeptiert für die unterstützten Endpoints dieselbe Anfrageform unter `localhost:11434/v1/chat/completions` (siehe die Kompatibilitätshinweise in den Quellen) und liefert die Antwort im OpenAI-Format:",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "Da das Format gemeinsam genutzt wird, müssen Sie keine neue API lernen oder den Großteil Ihres Codes umschreiben.",
          "---",
          "🔍 **Wussten Sie?** Das OpenAI-API-Format wird vielfach nachgebildet. Ollama, LM Studio, vLLM und llama.cpp dokumentieren OpenAI-kompatible Endpoints, und auch Anthropic und Google bieten Kompatibilitätsschichten an. Anthropic beschreibt seine Schicht als vor allem zum Testen und Vergleichen von Modellfähigkeiten gedacht und für die meisten Anwendungsfälle nicht als langfristige oder produktionsreife Lösung ([Quelle](https://platform.claude.com/docs/en/api/openai-sdk)); Google bezeichnet die Unterstützung der OpenAI-Bibliotheken als noch in der Beta ([Quelle](https://aistudio.google.com/docs/openai)). Jede Implementierung deckt nur einen Teil des Formats ab; testen Sie daher die Parameter, auf die Sie sich verlassen."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-de.webp",
        "imageCaption": "Wechsel von OpenAI zu Ollama erfordert 2 Zeilen ändern -- base_url und api_key -- der Rest des Codes bleibt größtenteils gleich."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "Was ist Ollamas API Endpoint?",
        "content": "**Wenn Sie `ollama serve` laufen lassen, startet Ollama eine REST API unter `http://localhost:11434`.** OpenAI-kompatible Endpoints sind:",
        "rows": [
          {
            "Endpoint": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "Beschreibung": "Entspricht `/chat/completions` von OpenAI"
          },
          {
            "Endpoint": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "Beschreibung": "Entspricht `/completions` von OpenAI"
          },
          {
            "Endpoint": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "Beschreibung": "Konvertiert Text zu Vektoren"
          },
          {
            "Endpoint": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "Beschreibung": "Listet verfügbare Modelle"
          },
          {
            "Endpoint": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "Beschreibung": "Nur zustandslos (kein previous_response_id)"
          }
        ],
        "columns": [
          "Endpoint",
          "URL",
          "Beschreibung"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-de.webp",
        "imageCaption": "Ollama nimmt die Anfrage im OpenAI-Format auf Ihrem eigenen Rechner entgegen und führt die Inferenz dort aus -- die Antwort kommt im selben OpenAI-kompatiblen Format zurück. Anfragen gehen an den lokalen Server; das Herunterladen eines Modells braucht weiterhin Internet."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "Wie nutze ich Ollama API mit Python (OpenAI Bibliothek)?",
        "content": [
          "**Installieren Sie OpenAI Bibliothek und zeigen Sie auf localhost.**",
          "🔍 **Pro Tipp:** Setzen Sie `OPENAI_BASE_URL=http://localhost:11434/v1` als Umgebungsvariable. Viele Tools (LangChain, LlamaIndex, aider) lesen diese Variable automatisch — keine Code-Änderungen nötig. Sie können zwischen OpenAI und Ollama wechseln, indem Sie nur eine env var ändern."
        ],
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "Wie nutze ich Ollama API mit Node.js?",
        "content": "**Installieren Sie OpenAI SDK und verbinden Sie es mit lokaler Ollama Instance.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "Wie nutze ich LM Studio OpenAI-kompatibler Server (localhost:1234)",
        "content": [
          "**LM Studio stellt OpenAI-kompatible Endpoints unter `http://localhost:1234/v1` bereit.** Laden Sie ein Modell herunter, öffnen Sie den Tab „Developer“ und schalten Sie „Start server“ ein (oder führen Sie `lms server start` im Terminal aus). LM Studio dokumentiert `/v1/models`, `/v1/chat/completions`, `/v1/completions`, `/v1/embeddings` und `/v1/responses`. Die Authentifizierung ist standardmäßig aus; schalten Sie sie in den Server Settings ein, braucht jede Anfrage einen API-Token im Header `Authorization: Bearer <token>`, ein Platzhalter-Schlüssel funktioniert dann nicht mehr.",
          "Derselbe Python- und Node.js-Code funktioniert mit LM Studio -- ändern Sie nur den Port. vLLM startet mit `vllm serve Qwen/Qwen3-8B` (Port 8000) und llama.cpp mit `llama-server -m model.gguf --port 8080` (Port 8080). LM Studio eignet sich für alle, die Modelle visuell durchsuchen möchten; Ollama ist eine gängige Wahl für Skripting und Automatisierung."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "Plattform": "[LM Studio](https://lmstudio.ai)",
            "Port": "localhost:1234",
            "Beste für": "GUI Nutzer, visuelles Modell-Management",
            "GPU erforderlich": "Nein (CPU funktioniert)",
            "Letztes Update": "9. Dezember 2026"
          },
          {
            "Plattform": "[Ollama](https://ollama.com)",
            "Port": "localhost:11434",
            "Beste für": "Scripting, Automatisierung, Produktion",
            "GPU erforderlich": "Nein (CPU funktioniert)",
            "Letztes Update": "v0.40.22 · 5. Dezember 2026"
          },
          {
            "Plattform": "[vLLM](https://github.com/vllm-project/vllm)",
            "Port": "localhost:8000",
            "Beste für": "Multi-GPU, hochdurchsatzige Server",
            "GPU erforderlich": "Empfohlen",
            "Letztes Update": "v0.35.0 · 8. Dezember 2026"
          },
          {
            "Plattform": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "Port": "localhost:8080 (--port 8080)",
            "Beste für": "Schlanker C++-Server, GGUF-Modelle",
            "GPU erforderlich": "Nein (CPU funktioniert)",
            "Letztes Update": "4. Dezember 2026"
          }
        ],
        "columns": [
          "Plattform",
          "Port",
          "Beste für",
          "GPU erforderlich",
          "Letztes Update"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "Wie nutze ich Ollama API von JavaScript im Browser?",
        "content": [
          "**Ollama vom Browser-JavaScript aufrufen erfordert, dass Browser und Server auf gleicher Maschine sind (oder CORS erlaubt).** Aus Sicherheitsgründen funktionieren Browser-Requests zu localhost nur, wenn JavaScript auch von localhost serviert wird. Schauen Sie [beste lokale LLM Frontends](/local-llms/best-local-llm-frontends) für Browser-ready UIs, die dies nahtlos handhaben.",
          "Wenn Sie Ollama von Browser auf anderem IP aufrufen müssen, richten Sie CORS Proxy oder Server-seitigen Middleware auf."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "Wie streame ich Responses Token-für-Token?",
        "content": "**Streaming lässt Sie Responses anzeigen, während sie generiert werden, Token für Token, anstatt auf ganze Response zu warten.** Seit May 2026 funktioniert Streaming mit allen lokalen Modellen via OpenAI-kompatible API.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "Kann mein lokales Modell Funktionen aufrufen?",
        "content": [
          "**Ja, Function Calling funktioniert mit lokalen Modellen via OpenAI API.** Sie definieren Funktions-Schema und Modell kann mit Argumenten zum Aufrufen antworten. Dies ermöglicht [beste lokale LLMs zum Codieren](/local-llms/best-local-llms-for-coding) sich in Ihr Tool-Ökosystem zu integrieren.",
          "Tool Calling hängt vom Modell und vom Server ab. Die Ollama-Bibliothek kennzeichnet Modelle mit Tool-Unterstützung mit dem Capability-Tag „tools“ (zum Beispiel `qwen3:8b` auf [ollama.com/library/qwen3](https://ollama.com/library/qwen3)); prüfen Sie den Tag beim Modell, das Sie laden. Kleine Modelle können fehlerhafte Argumente liefern, validieren Sie das JSON also, bevor Sie eine Funktion ausführen. vLLM braucht für Tool Calling die Startoptionen `--enable-auto-tool-choice` und `--tool-call-parser`; siehe dessen Dokumentation.",
          "Das Model Context Protocol (MCP) ist ein eigenes offenes Protokoll, um Tools mit KI-Anwendungen zu verbinden. Es ändert die Endpoints dieser Seite nicht: Ein MCP-fähiger Client kann die gefundenen Tools als `tools`-Definitionen an ein Modell hinter einem OpenAI-kompatiblen Server übergeben, das Beispiel unten gilt also weiterhin.",
          "Wenn Sie OpenAI-kompatible APIs lokal nutzen, funktionieren structured Output und JSON Mode gleich wie bei Cloud APIs. Für Schema Compliance und Format Kontrolle über lokale und Cloud Modelle, siehe [strukturierte Output und JSON Mode](https://www.promptquorum.com/prompt-engineering/structured-output-and-json-mode).",
          "OpenAI-kompatible APIs akzeptieren gleiche Prompt Formate wie Cloud Versionen — System Messages, User Messages, und Structured Output. Ganze Bibliothek von [Prompt Engineering Techniken](https://www.promptquorum.com/prompt-engineering) wendet sich direkt auf lokale API Aufrufe an."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "Wie verbinde ich Aider, Cline oder Roo Code mit einem lokalen Modell?",
        "content": [
          "⚠️ **Warnung:** Aider hat auf GitHub seit 22. Mai 2026 kein Update erhalten (letzte Version v0.86.0, 9. August 2025) und das Roo-Code-Repository ist archiviert (letztes Update 15. Mai 2026). Beide sind möglicherweise nicht mehr gepflegt -- prüfen Sie das, bevor Sie sich darauf verlassen. Cline wurde zuletzt am 11. Dezember 2026 aktualisiert.",
          "**Zeigen Sie Aider, Cline oder Roo Code auf dieselbe OpenAI-kompatible base_url, die auch sonst in diesem Guide verwendet wird -- `http://localhost:11434/v1` für Ollama oder `http://localhost:1234/v1` für LM Studio -- und nutzen Sie eine beliebige Zeichenfolge als API-Key.** Alle drei Tools unterstützen einen generischen \"OpenAI Compatible\"-Provider-Modus genau für diesen Fall.",
          "Cline und Roo Code (ein Cline-Fork) teilen dasselbe Konfigurationsmuster: Öffnen Sie die Erweiterungseinstellungen in VS Code, wählen Sie den OpenAI-Compatible-API-Provider, geben Sie Base URL und einen beliebigen API-Key ein, und tragen Sie den exakten Modellnamen aus `ollama list` oder dem LM-Studio-Modell-Browser ein.",
          "Aider verbindet sich über dieselbe OpenAI-kompatible Schicht mithilfe der Umgebungsvariablen `OPENAI_API_BASE` und `OPENAI_API_KEY` (oder der entsprechenden Kommandozeilen-Flags), die auf Ihren lokalen Server zeigen. Aider hat zudem native Ollama-Unterstützung über einen eigenen Provider-Präfix -- prüfen Sie die aktuelle Aider-Dokumentation für die bevorzugte Methode, da sich exakte Flag-Namen zwischen Releases ändern.",
          "Nutzen Sie diese Tools mit lokalen Modellen, wenn Sie in der Entwicklung keine API-Kosten wollen, Ihr Code auf Ihrem Rechner bleiben soll oder Sie Prompts testen, bevor Sie auf ein Cloud-Modell wechseln. Für langes Kontext-Reasoning, das ein kleines lokales Modell nicht zuverlässig leistet, nehmen Sie ein Cloud-Modell oder ein größeres lokales Modell, das zu Ihrer Hardware passt."
        ],
        "rows": [
          {
            "Tool": "[Cline](https://cline.bot)",
            "Konfigurationsort": "VS Code Erweiterungseinstellungen → API Provider → OpenAI Compatible",
            "Lokale Base URL": "http://localhost:11434/v1 (Ollama) oder :1234/v1 (LM Studio)",
            "Letztes Update": "11. Dezember 2026"
          },
          {
            "Tool": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Konfigurationsort": "VS Code Erweiterungseinstellungen → API Provider (gleiches Muster wie Cline)",
            "Lokale Base URL": "http://localhost:11434/v1 (Ollama) oder :1234/v1 (LM Studio)",
            "Letztes Update": "archiviert · 15. Mai 2026"
          },
          {
            "Tool": "[Aider](https://aider.chat)",
            "Konfigurationsort": "OPENAI_API_BASE / OPENAI_API_KEY Umgebungsvariablen oder CLI-Flags",
            "Lokale Base URL": "http://localhost:11434/v1 (Ollama) oder :1234/v1 (LM Studio)",
            "Letztes Update": "22. Mai 2026 (veraltet)"
          }
        ],
        "columns": [
          "Tool",
          "Konfigurationsort",
          "Lokale Base URL",
          "Letztes Update"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Lokale LLM OpenAI APIs nach Region",
        "content": [
          "**EU / DSGVO:** Läuft ein Modell auf Ihrem eigenen Rechner, gehen Prompts an einen Prozess auf diesem Rechner statt an eine Cloud-API; dadurch werden weniger personenbezogene Daten an Dritte weitergegeben (eine Maßnahme zur Datenminimierung nach Art. 5 DSGVO). Das allein macht einen Einsatz nicht DSGVO-konform: Zweck, Rechtsgrundlage, Protokollierung und Zugriffskontrolle bleiben relevant. Wer KI-Systeme für EU-Kunden baut, sollte den Zeitplan des EU AI Act gesondert prüfen; diese Seite behandelt ihn nicht.",
          "**Japan / APPI:** Ob die Übermittlung personenbezogener Daten an einen Cloud-Anbieter nach Japans Gesetz zum Schutz personenbezogener Informationen als Weitergabe an Dritte oder grenzüberschreitende Übermittlung gilt, hängt von Vertrag und Sachverhalt ab. Die Verarbeitung auf einem selbst betriebenen Rechner entfällt dieser Übermittlungsschritt, Ihre Pflichten für die gehaltenen Daten bleiben aber bestehen. Die Geschwindigkeit hängt von Ihrer Hardware ab; messen Sie Qwen3 8B (5,2 GB Download laut Ollama-Bibliothek) auf Ihrem eigenen Rechner.",
          "**China / Datenregeln:** Chinesische Regeln zu personenbezogenen Daten und Datenexport (Personal Information Protection Law, Data Security Law, Cybersecurity Law) können greifen, wenn Daten das Land verlassen. Läuft die Inferenz auf einem Rechner in Ihrem eigenen Netzwerk, werden Prompts nicht an eine ausländische API gesendet. Ob ein konkreter Einsatz eine Lokalisierungsanforderung erfüllt, ist eine Rechtsfrage, die diese Seite nicht beantwortet.",
          "Dieser Abschnitt ist eine allgemeine Information und keine Rechtsberatung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Was sind häufige Fehler mit lokalen LLM OpenAI APIs?",
        "items": [
          "**Den Platzhalter-Schlüssel für einen Schutz halten.** Ollama ignoriert den api_key-Wert, und LM Studio ignoriert ihn, solange die Authentifizierung aus ist; der Platzhalter schützt also nichts: Jeder, der den Port erreicht, kann den Server nutzen. Schalten Sie die Authentifizierung in LM Studio ein oder starten Sie vLLM bzw. llama-server mit `--api-key`, muss der echte Schlüssel oder Token gesendet werden.",
          "**Nicht realisieren, dass Modellname zählt.** Wenn Sie `/chat/completions` mit `model=\"gpt-4\"` aufrufen aber nur `llama3.2:3b` in Ollama gepullt haben, schlägt Request fehl. Verwenden Sie exakte Modellnamen von `ollama list`.",
          "**Annehmen, Ollama brauche Internet.** Sobald ein Modell geladen ist, braucht die lokale API keine Internetverbindung. Wenn Ihr Python-Code aber zuerst die OpenAI-Server erreichen will (Standard), schlägt es fehl. Setzen Sie `base_url` immer explizit.",
          "**CORS Fehler vom Browser.** Wenn Sie Ollama von Browser-Skript aufrufen und CORS Fehler bekommen, hat Browser Request aus Sicherheit blockiert. Siehe [Lokale LLMs mit VS Code und Cursor](/local-llms/local-llms-with-vscode-cursor) für Editor-basierte Lösungen, die CORS umgehen.",
          "**Nicht stream=True setzen wenn Streaming erwartet.** Wenn Sie Token-für-Token Responses wollen, müssen Sie explizit `stream=True` setzen. Default wartet auf ganze Response.",
          "**Für alles ein 3B-Modell nutzen.** Viele Tutorials verwenden Llama 3.2 3B, weil es nur etwa 2,0 GB groß ist. Erlaubt Ihre Hardware es, probieren Sie `qwen3:8b` (5,2 GB Download) mit demselben API-Code. 3B-Modelle eignen sich vor allem, um die API-Anbindung zu testen.",
          "**`OLLAMA_NUM_PARALLEL` für gleichzeitige Requests nicht setzen.** Standardmäßig bearbeitet Ollama pro Modell nur wenige parallele Requests. Für Multi-User-Apps oder parallele Test-Suites setzen Sie `OLLAMA_NUM_PARALLEL=4` (oder höher), um gleichzeitige API-Aufrufe zu bewältigen. Ohne das können Requests in der Warteschlange landen und die Latenz steigen.",
          "---",
          "⚠️ **Warnung:** Ollama API hat KEINE Authentifizierung by default. Wenn Sie es für Netzwerk freigeben (`OLLAMA_HOST=0.0.0.0`), jeder auf dem Netzwerk kann Requests senden, Modelle laden, und GPU Ressourcen verbrauchen. Für Multi-User oder Produktions Setups, stellen Sie Reverse Proxy (nginx, Caddy) mit Authentifizierung vor Ollama -- geben Sie Port 11434 niemals direkt an Internet frei."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Häufig gestellte Fragen über lokale LLM APIs",
        "faqs": [
          {
            "q": "Muss ich meinen OpenAI Code ändern um Ollama zu nutzen?",
            "a": "Nein. Setzen Sie `base_url=\"http://localhost:11434/v1\"` und `api_key=\"ollama\"`. Alles andere bleibt gleich. Wenn Sie Code mit OpenAI Bibliothek haben, tauschen Sie diese zwei Zeilen aus und es funktioniert mit Ihrem lokalen Modell."
          },
          {
            "q": "Kann ich API von anderem Computer auf meinem Netzwerk nutzen?",
            "a": "Ja. Default hört Ollama nur auf localhost. Um Netzwerk Zugang zu erlauben, setzen Sie Umgebungsvariable `OLLAMA_HOST=0.0.0.0:11434` bevor Sie Ollama laufen lassen. Dann zeigen Sie Ihren Code auf `http://<machine-ip>:11434/v1`. Seien Sie mit Sicherheit vorsichtig -- nutzen Sie Firewall wenn das Produktion ist."
          },
          {
            "q": "Hat LM Studio eine OpenAI-kompatible API?",
            "a": "Ja. LM Studio stellt OpenAI-kompatible Endpoints unter `http://localhost:1234/v1` bereit (u. a. `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` und `/v1/responses`). Öffnen Sie den Tab „Developer“ und schalten Sie „Start server“ ein, oder führen Sie `lms server start` aus. Nutzen Sie denselben Python- oder Node.js-Code wie bei Ollama -- nur der Port ändert sich."
          },
          {
            "q": "Kann ich mehrere Modelle gleichzeitig aufrufen?",
            "a": "Wenn Sie sie in Ollama geladen haben, ja. Aber beachten Sie, dass zwei Modelle gleichzeitig laufen VRAM Nutzung verdoppelt. Sie müssen genug GPU Speicher haben."
          },
          {
            "q": "Ist die API authentifiziert?",
            "a": "Standardmäßig nicht. Ollamas lokaler Server ignoriert den api_key-Wert, sodass jeder, der den Port erreicht, ihn nutzen kann. LM Studio hat die Authentifizierung standardmäßig aus und kann einen API-Token verlangen (Server Settings); vLLM und llama-server kennen die Option `--api-key`. Wenn Sie einen davon über localhost hinaus freigeben, schalten Sie einen Reverse Proxy mit Authentifizierung davor."
          },
          {
            "q": "Wie nutze ich Streaming mit Ollama OpenAI API?",
            "a": "Setzen Sie stream=True in Ihrem OpenAI Bibliotheks Aufruf. Ollama gibt Server-Sent Events (SSE) mit jedem Token zurück. In Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "Unterstützt Ollama Function Calling / Tool Use über die API?",
            "a": "Ja, bei Modellen mit dem Capability-Tag „tools“ in der Ollama-Bibliothek (zum Beispiel `qwen3:8b`). Übergeben Sie `tools=[...]` wie bei OpenAI. Laut Ollamas Kompatibilitätsdokumentation werden Tools bei Chat Completions unterstützt, `tool_choice` dagegen nicht. Kleine Modelle können fehlerhafte Argumente liefern; validieren Sie sie, bevor Sie eine Funktion ausführen."
          },
          {
            "q": "Was ist MCP und wie hängt es mit der OpenAI-kompatiblen API zusammen?",
            "a": "MCP (Model Context Protocol) ist ein eigenes offenes Protokoll, um Tools und Datenquellen mit KI-Anwendungen zu verbinden. Es ersetzt die OpenAI-kompatiblen Endpoints nicht: Ein MCP-fähiger Client kann die gefundenen Tools als `tools`-Definitionen an ein lokales Modell übergeben, das Function-Calling-Beispiel dieser Seite gilt also weiterhin. Für einfache Integrationen genügt reines Function Calling."
          },
          {
            "q": "Unterschied zwischen Ollama /api/generate und /v1/chat/completions?",
            "a": "/api/generate ist Ollamas natives Single-Turn Endpoint. /v1/chat/completions ist OpenAI-kompatibles Multi-Turn Endpoint. Nutzen Sie /v1/chat/completions für alle neuen Projekte -- es unterstützt Konversations-History und ist kompatibel mit OpenAI Bibliotheken."
          },
          {
            "q": "Kann ich vLLM als OpenAI-kompatible API nutzen?",
            "a": "Ja. Starten Sie es mit `vllm serve Qwen/Qwen3-8B`; es stellt dann OpenAI-kompatible Endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) standardmäßig unter http://localhost:8000/v1 bereit. Nutzen Sie denselben Client-Code wie bei Ollama und den Modellnamen, den Sie gestartet haben. Eine GPU wird empfohlen."
          },
          {
            "q": "Wie nutze ich Ollama API mit Node.js openai Package?",
            "a": "Importieren Sie OpenAI aus openai. Setzen Sie im Konstruktor baseURL: \"http://localhost:11434/v1\" und apiKey: \"ollama\" und rufen Sie dann client.chat.completions.create() wie bei der OpenAI-API auf. Ändern Sie base_url und api_key und prüfen Sie die Kompatibilitätshinweise in den Quellen auf nicht unterstützte Funktionen."
          },
          {
            "q": "Wie wechsle ich zwischen Ollama und OpenAI in gleicher Codebase?",
            "a": "Nutzen Sie Umgebungsvariable: Setzen Sie USE_LOCAL=true für Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") und USE_LOCAL=false für OpenAI. OpenAI Python Bibliothek akzeptiert base_url als Constructor Argument. Setzen Sie USE_LOCAL=false in Produktion um zu OpenAI zu wechseln ohne Code zu ändern."
          },
          {
            "q": "Kann ich OpenAI-kompatible API mit LangChain nutzen?",
            "a": "Ja. Nutzen Sie ChatOpenAI mit base_url=\"http://localhost:11434/v1\" und api_key=\"ollama\". Einfache Chat-, Streaming- und Embedding-Aufrufe funktionieren damit meist ohne weitere Änderung; Tool-Aufrufe, strukturierte Ausgaben und weitere Parameter hängen von Modell und Server ab, testen Sie daher Ihre eigene Kette. LangChain bietet zusätzlich die Klasse ChatOllama für Ollama-spezifische Funktionen."
          },
          {
            "q": "Wie nutze ich den llama-server von llama.cpp als OpenAI-kompatible API?",
            "a": "Führen Sie `llama-server -m model.gguf --port 8080` aus, setzen Sie dann base_url auf `http://localhost:8080/v1` und einen beliebigen Platzhalter als api_key. Die Server-Dokumentation von llama.cpp nennt die Option `--api-key`, falls Sie einen Schlüssel verlangen wollen."
          },
          {
            "q": "Wie nutze ich Aider mit einem lokalen Modell über Ollama oder LM Studio?",
            "a": "Setzen Sie die Umgebungsvariablen `OPENAI_API_BASE` und `OPENAI_API_KEY` (oder die passenden CLI-Flags) auf http://localhost:11434/v1 (Ollama) bzw. http://localhost:1234/v1 (LM Studio), mit beliebigem Schlüssel. Aider hat auch eine native Ollama-Unterstützung über ein eigenes Provider-Präfix; die aktuelle Methode steht in der Aider-Dokumentation. Aider hat auf GitHub seit 22. Mai 2026 kein Update erhalten; prüfen Sie, ob es mit Ihrem Setup funktioniert."
          },
          {
            "q": "Können Cline oder Roo Code lokale Modelle über LM Studio oder Ollama nutzen?",
            "a": "Ja. Beide VS-Code-Erweiterungen haben in den Einstellungen eine Option „OpenAI Compatible“. Tragen Sie http://localhost:11434/v1 (Ollama) bzw. http://localhost:1234/v1 (LM Studio) als Base URL ein, einen beliebigen API-Schlüssel und den genauen Modellnamen. Roo Code ist ein Cline-Fork; sein GitHub-Repository ist archiviert (letztes Update 15. Mai 2026), Cline wurde zuletzt am 11. Dezember 2026 aktualisiert."
          },
          {
            "q": "Wie richte ich LM Studio als lokalen OpenAI-API-Server ein?",
            "a": "Öffnen Sie LM Studio, laden Sie ein Modell herunter und laden Sie es, öffnen Sie den Tab „Developer“ und schalten Sie „Start server“ ein (oder führen Sie `lms server start` aus). Der Server antwortet unter http://localhost:1234/v1. Installieren Sie das SDK (`pip install openai`), dann: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` und rufen Sie `client.chat.completions.create()` wie bei OpenAI auf. Haben Sie die Authentifizierung aktiviert, verwenden Sie Ihren API-Token als Schlüssel."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Lektüre",
        "items": [
          "[Wie installiere ich Ollama](/local-llms/how-to-install-ollama) -- Ollama Setup um API freizugeben.",
          "[Ollama vs LM Studio](/local-llms/ollama-vs-lm-studio) -- Beide geben OpenAI-kompatible APIs frei.",
          "[Lokale LLMs für Coding-Workflows](/local-llms/local-llms-for-coding-workflows) -- Aider, Cline und andere KI-Coding-Tools mit lokalen Modellen nutzen.",
          "[Beste lokale LLM Frontends](/local-llms/best-local-llm-frontends) -- UIs die diese API intern nutzen.",
          "[Lokale LLMs mit VS Code und Cursor](/local-llms/local-llms-with-vscode-cursor) -- Code Editoren die diese API nutzen.",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Unterschiedliche Backends die diese API freigeben.",
          "[Lokaler LLM Entwickler Stack](/local-llms/local-llm-developer-stack) -- Für kompletten 3-Tier Stack (CLI → API → Produktion) über API Kompatibilität Setup hinaus.",
          "[Strukturierte Output und JSON Mode](/prompt-engineering/structured-output-and-json-mode) -- Nutze API um Output Format durchzusetzen.",
          "[Prompt Chaining](/prompt-engineering/prompt-chaining) -- Baue Multi-Step API Pipelines mit lokalen Modellen.",
          "[Constrained Prompting](/prompt-engineering/constrained-prompting) -- API-Level Format Enforcement.",
          "[Headless Local LLMs: Modelle ohne Benutzeroberfläche ausführen (2026)](/de/local-llms/headless-local-llms) -- Headless lokale LLM Bereitstellung"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (Dokumentation); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (Release 5. Dezember 2026); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (Dokumentation); [changelog](https://lmstudio.ai/changelog) (9. Dezember 2026)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (Dokumentation); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (Release 8. Dezember 2026)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (Dokumentation); [releases](https://github.com/ggml-org/llama.cpp/releases) (4. Dezember 2026)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (11. Dezember 2026); Aider: [repository](https://github.com/Aider-AI/aider) (22. Mai 2026); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (15. Mai 2026)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LM Studio, Ollama, vLLM & llama.cpp OpenAI-kompatible API: Python, Node.js, Aider, Cline & Roo Code (2026)",
      "description": "OpenAI-SDK mit LM Studio (1234), Ollama (11434), vLLM (8000) und llama-server (8080): Endpoints, Python, Node.js, Streaming, Einrichtung von Coding-Tools.",
      "url": "https://www.promptquorum.com/de/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Einsteiger, die ihr erstes lokales LLM auf Standard-Hardware betreiben"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "lokale LLM Inferenz"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "OpenAI Python Bibliothek"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Beginner to Advanced",
      "proficiencyLevel": "Intermediate"
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "So nutzen Sie LM Studio oder Ollama mit der OpenAI-kompatiblen API",
      "description": "Verbinden Sie Python oder Node.js mit LM Studio (localhost:1234) oder Ollama (localhost:11434) über das OpenAI SDK.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "OpenAI SDK installieren",
          "text": "Führen Sie pip install openai (Python) oder npm install openai (Node.js) aus. Kein plattformspezifisches Paket erforderlich."
        },
        {
          "@type": "HowToStep",
          "name": "LM Studio oder Ollama starten",
          "text": "Für LM Studio: Modell laden, im Tab „Developer“ den Server starten (Port 1234). Für Ollama: ollama serve ausführen (Port 11434). Beide laufen anschließend auf ihrem jeweiligen Port."
        },
        {
          "@type": "HowToStep",
          "name": "base_url und api_key setzen",
          "text": "LM Studio: base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\". Ollama: base_url=\"http://localhost:11434/v1\", api_key=\"ollama\". Der api_key wird lokal ignoriert, ist aber vom SDK erforderlich."
        },
        {
          "@type": "HowToStep",
          "name": "chat.completions.create aufrufen",
          "text": "Nutzen Sie client.chat.completions.create(model=\"model-name\", messages=[...]) -- dieselbe Aufrufstruktur wie beim OpenAI API Aufruf. Der Modellname muss dem in LM Studio geladenen bzw. in Ollama installierten Modell entsprechen."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Lokale LLM OpenAI-kompatible API Ports: LM Studio, Ollama, vLLM und llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Start im Tab „Developer“ oder mit lms server start; GUI-basiertes Modell-Management; keine GPU erforderlich; OpenAI-kompatible API"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- Start mit ollama serve; ideal für Skripting und Automatisierung; keine GPU erforderlich; OpenAI-kompatible API"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- Start mit vllm serve <model>; GPU empfohlen; Produktionseinsatz mit hohem Durchsatz"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- Start mit llama-server -m model.gguf --port 8080; schlanker C++-Server für GGUF-Modelle"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Chat Completions Endpoint",
          "description": "POST /v1/chat/completions -- derselbe Endpoint-Pfad bei LM Studio, Ollama, vLLM und llama-server; vergleichbarer Client-Code funktioniert mit allen vier"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "Die Präsentation unten behandelt: den OpenAI-kompatiblen API-Standard, Ollama-Endpoint-Setup, Python- und Node.js-Integration in 3 Schritten, Streaming, Function Calling und regionale Compliance (EU DSGVO, Japan APPI, China CAC). PDF als lokale LLM-API-Integrations-Referenzkarte herunterladen.",
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Muss ich meinen OpenAI Code ändern um Ollama zu nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. Setzen Sie `base_url=\"http://localhost:11434/v1\"` und `api_key=\"ollama\"`. Alles andere bleibt gleich. Wenn Sie Code mit OpenAI Bibliothek haben, tauschen Sie diese zwei Zeilen aus und es funktioniert mit Ihrem lokalen Modell."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich API von anderem Computer auf meinem Netzwerk nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Default hört Ollama nur auf localhost. Um Netzwerk Zugang zu erlauben, setzen Sie Umgebungsvariable `OLLAMA_HOST=0.0.0.0:11434` bevor Sie Ollama laufen lassen. Dann zeigen Sie Ihren Code auf `http://<machine-ip>:11434/v1`. Seien Sie mit Sicherheit vorsichtig -- nutzen Sie Firewall wenn das Produktion ist."
          }
        },
        {
          "@type": "Question",
          "name": "Hat LM Studio eine OpenAI-kompatible API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. LM Studio stellt OpenAI-kompatible Endpoints unter `http://localhost:1234/v1` bereit (u. a. `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` und `/v1/responses`). Öffnen Sie den Tab „Developer“ und schalten Sie „Start server“ ein, oder führen Sie `lms server start` aus. Nutzen Sie denselben Python- oder Node.js-Code wie bei Ollama -- nur der Port ändert sich."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich mehrere Modelle gleichzeitig aufrufen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Wenn Sie sie in Ollama geladen haben, ja. Aber beachten Sie, dass zwei Modelle gleichzeitig laufen VRAM Nutzung verdoppelt. Sie müssen genug GPU Speicher haben."
          }
        },
        {
          "@type": "Question",
          "name": "Ist die API authentifiziert?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Standardmäßig nicht. Ollamas lokaler Server ignoriert den api_key-Wert, sodass jeder, der den Port erreicht, ihn nutzen kann. LM Studio hat die Authentifizierung standardmäßig aus und kann einen API-Token verlangen (Server Settings); vLLM und llama-server kennen die Option `--api-key`. Wenn Sie einen davon über localhost hinaus freigeben, schalten Sie einen Reverse Proxy mit Authentifizierung davor."
          }
        },
        {
          "@type": "Question",
          "name": "Wie nutze ich Streaming mit Ollama OpenAI API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Setzen Sie stream=True in Ihrem OpenAI Bibliotheks Aufruf. Ollama gibt Server-Sent Events (SSE) mit jedem Token zurück. In Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "Unterstützt Ollama Function Calling / Tool Use über die API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja, bei Modellen mit dem Capability-Tag „tools“ in der Ollama-Bibliothek (zum Beispiel `qwen3:8b`). Übergeben Sie `tools=[...]` wie bei OpenAI. Laut Ollamas Kompatibilitätsdokumentation werden Tools bei Chat Completions unterstützt, `tool_choice` dagegen nicht. Kleine Modelle können fehlerhafte Argumente liefern; validieren Sie sie, bevor Sie eine Funktion ausführen."
          }
        },
        {
          "@type": "Question",
          "name": "Was ist MCP und wie hängt es mit der OpenAI-kompatiblen API zusammen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP (Model Context Protocol) ist ein eigenes offenes Protokoll, um Tools und Datenquellen mit KI-Anwendungen zu verbinden. Es ersetzt die OpenAI-kompatiblen Endpoints nicht: Ein MCP-fähiger Client kann die gefundenen Tools als `tools`-Definitionen an ein lokales Modell übergeben, das Function-Calling-Beispiel dieser Seite gilt also weiterhin. Für einfache Integrationen genügt reines Function Calling."
          }
        },
        {
          "@type": "Question",
          "name": "Unterschied zwischen Ollama /api/generate und /v1/chat/completions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate ist Ollamas natives Single-Turn Endpoint. /v1/chat/completions ist OpenAI-kompatibles Multi-Turn Endpoint. Nutzen Sie /v1/chat/completions für alle neuen Projekte -- es unterstützt Konversations-History und ist kompatibel mit OpenAI Bibliotheken."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich vLLM als OpenAI-kompatible API nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Starten Sie es mit `vllm serve Qwen/Qwen3-8B`; es stellt dann OpenAI-kompatible Endpoints (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) standardmäßig unter http://localhost:8000/v1 bereit. Nutzen Sie denselben Client-Code wie bei Ollama und den Modellnamen, den Sie gestartet haben. Eine GPU wird empfohlen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie nutze ich Ollama API mit Node.js openai Package?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Importieren Sie OpenAI aus openai. Setzen Sie im Konstruktor baseURL: \"http://localhost:11434/v1\" und apiKey: \"ollama\" und rufen Sie dann client.chat.completions.create() wie bei der OpenAI-API auf. Ändern Sie base_url und api_key und prüfen Sie die Kompatibilitätshinweise in den Quellen auf nicht unterstützte Funktionen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie wechsle ich zwischen Ollama und OpenAI in gleicher Codebase?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nutzen Sie Umgebungsvariable: Setzen Sie USE_LOCAL=true für Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") und USE_LOCAL=false für OpenAI. OpenAI Python Bibliothek akzeptiert base_url als Constructor Argument. Setzen Sie USE_LOCAL=false in Produktion um zu OpenAI zu wechseln ohne Code zu ändern."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich OpenAI-kompatible API mit LangChain nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Nutzen Sie ChatOpenAI mit base_url=\"http://localhost:11434/v1\" und api_key=\"ollama\". Einfache Chat-, Streaming- und Embedding-Aufrufe funktionieren damit meist ohne weitere Änderung; Tool-Aufrufe, strukturierte Ausgaben und weitere Parameter hängen von Modell und Server ab, testen Sie daher Ihre eigene Kette. LangChain bietet zusätzlich die Klasse ChatOllama für Ollama-spezifische Funktionen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie nutze ich den llama-server von llama.cpp als OpenAI-kompatible API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Führen Sie `llama-server -m model.gguf --port 8080` aus, setzen Sie dann base_url auf `http://localhost:8080/v1` und einen beliebigen Platzhalter als api_key. Die Server-Dokumentation von llama.cpp nennt die Option `--api-key`, falls Sie einen Schlüssel verlangen wollen."
          }
        },
        {
          "@type": "Question",
          "name": "Wie nutze ich Aider mit einem lokalen Modell über Ollama oder LM Studio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Setzen Sie die Umgebungsvariablen `OPENAI_API_BASE` und `OPENAI_API_KEY` (oder die passenden CLI-Flags) auf http://localhost:11434/v1 (Ollama) bzw. http://localhost:1234/v1 (LM Studio), mit beliebigem Schlüssel. Aider hat auch eine native Ollama-Unterstützung über ein eigenes Provider-Präfix; die aktuelle Methode steht in der Aider-Dokumentation. Aider hat auf GitHub seit 22. Mai 2026 kein Update erhalten; prüfen Sie, ob es mit Ihrem Setup funktioniert."
          }
        },
        {
          "@type": "Question",
          "name": "Können Cline oder Roo Code lokale Modelle über LM Studio oder Ollama nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja. Beide VS-Code-Erweiterungen haben in den Einstellungen eine Option „OpenAI Compatible“. Tragen Sie http://localhost:11434/v1 (Ollama) bzw. http://localhost:1234/v1 (LM Studio) als Base URL ein, einen beliebigen API-Schlüssel und den genauen Modellnamen. Roo Code ist ein Cline-Fork; sein GitHub-Repository ist archiviert (letztes Update 15. Mai 2026), Cline wurde zuletzt am 11. Dezember 2026 aktualisiert."
          }
        },
        {
          "@type": "Question",
          "name": "Wie richte ich LM Studio als lokalen OpenAI-API-Server ein?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Öffnen Sie LM Studio, laden Sie ein Modell herunter und laden Sie es, öffnen Sie den Tab „Developer“ und schalten Sie „Start server“ ein (oder führen Sie `lms server start` aus). Der Server antwortet unter http://localhost:1234/v1. Installieren Sie das SDK (`pip install openai`), dann: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` und rufen Sie `client.chat.completions.create()` wie bei OpenAI auf. Haben Sie die Authentifizierung aktiviert, verwenden Sie Ihren API-Token als Schlüssel."
          }
        }
      ]
    }
  },
  "fr": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Outils & Interfaces",
    "title": "LM Studio, Ollama, vLLM & llama.cpp : API compatible OpenAI — Python, Node.js, Aider, Cline & Roo Code (2026)",
    "seoTitle": "API compatible OpenAI : LM Studio & Ollama, guide (2026)",
    "intro": "LM Studio (localhost:1234), Ollama (localhost:11434), vLLM (localhost:8000) et le llama-server de llama.cpp (localhost:8080 lorsqu'il est lancé avec --port 8080) exposent tous des endpoints REST au format OpenAI. Cette page liste les endpoints documentés par chaque projet, avec des exemples Python et Node.js exécutables. Avec le SDK OpenAI pour Python ou Node.js, vous pointez base_url vers le serveur local et passez une api_key factice. Des outils de code comme Aider, Cline et Roo Code utilisent la même base URL. Les différences entre serveurs (endpoints pris en charge, authentification, appel d'outils) sont indiquées outil par outil, d'après la documentation de chaque projet.",
    "metaDescription": "SDK OpenAI avec LM Studio (1234), Ollama (11434), vLLM (8000) et llama-server (8080) : endpoints, Python, Node.js, streaming, configuration des outils de code.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-fr.webp",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-13",
    "readTime": "11 min de lecture",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "API compatible OpenAI",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Faits essentiels",
        "anchor": "#quick-facts"
      },
      {
        "label": "Qu'est-ce que la compatibilité OpenAI ?",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Endpoint API Ollama",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python : utiliser la bibliothèque OpenAI",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js : SDK OpenAI",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio : serveur compatible OpenAI",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript : utilisation dans le navigateur",
        "anchor": "#javascript-browser"
      },
      {
        "label": "Avancé : réponses en streaming",
        "anchor": "#streaming-responses"
      },
      {
        "label": "Avancé : appels de fonctions",
        "anchor": "#function-calling"
      },
      {
        "label": "Configurer Aider, Cline & Roo Code",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "API LLM locaux par région",
        "anchor": "#regional-context"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "#common-questions"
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
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LM Studio, Ollama, vLLM et llama-server exposent une API REST compatible OpenAI sur localhost ; le code écrit pour le SDK OpenAI (Python ou Node.js) n'a généralement besoin que d'une nouvelle base_url et d'une api_key factice pour dialoguer avec un modèle local."
          },
          {
            "type": "plain-terms",
            "text": "Si vous avez du code qui appelle l'API d'OpenAI, vous pouvez le diriger vers un programme qui tourne sur votre propre ordinateur. Vous changez l'adresse (base_url) et la clé ; la forme des requêtes et des réponses reste la même. Chaque serveur ne prend en charge qu'une partie de l'API : vérifiez dans sa documentation que les paramètres que vous utilisez en font partie."
          }
        ],
        "items": [
          "Ollama expose des endpoints de type OpenAI sur `http://localhost:11434/v1` : chat completions, completions, models, embeddings et responses (sans état uniquement).",
          "Dans la bibliothèque Python OpenAI, définissez `base_url=\"http://localhost:11434/v1\"` et une `api_key` factice ; Ollama ignore la clé.",
          "Le même schéma fonctionne en Node.js et avec LM Studio (port 1234), vLLM (port 8000) et llama-server (port 8080 lorsqu'il est lancé avec `--port 8080`).",
          "La compatibilité est partielle : chaque projet documente les champs qu'il ne prend pas en charge (Ollama, par exemple, ne gère ni `tool_choice` ni les logprobs) ; testez les paramètres dont vous dépendez.",
          "Le streaming et l'appel d'outils sont documentés pour ces serveurs ; l'appel d'outils dépend aussi du modèle chargé.",
          "Aider, Cline et Roo Code acceptent la même base URL. Aider n'a reçu aucune mise à jour depuis le 22 mai 2026 et le dépôt de Roo Code est archivé : vérifiez les deux avant de vous y fier."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ Faits essentiels",
        "content": [
          "**API Ollama :** `http://localhost:11434/v1` -- chat completions, completions, embeddings, models et responses (pas de responses avec état). Dernière version v0.40.22, 5 décembre 2026.",
          "**API LM Studio :** `http://localhost:1234/v1` -- chat completions, completions, embeddings, models et responses. Dernière entrée du changelog : 9 décembre 2026.",
          "**API vLLM :** `http://localhost:8000/v1` -- lancée avec `vllm serve <model>`. Dernière version v0.35.0, 8 décembre 2026.",
          "**API llama.cpp :** `http://localhost:8080/v1` -- lancée avec `llama-server -m model.gguf --port 8080`. Dernière version 4 décembre 2026.",
          "**Changement de code :** deux lignes -- `base_url` et `api_key`. Les paramètres qu'un serveur ne gère pas peuvent exiger d'autres modifications.",
          "**Outils de code IA :** Aider, Cline et Roo Code utilisent la même base_url. Dernières mises à jour : Cline 11 décembre 2026, Aider 22 mai 2026 (obsolète), Roo Code 15 mai 2026 (dépôt archivé).",
          "**Authentification :** Ollama ignore la clé ; l'authentification de LM Studio est désactivée par défaut ; vLLM et llama-server acceptent `--api-key`. Au-delà de localhost, ajoutez un reverse proxy avec authentification.",
          "**Modèle des exemples de code :** Qwen3 8B (`qwen3:8b`, 5.2 Go à télécharger, compatible outils selon la bibliothèque Ollama) ou Llama 3.2 3B (`llama3.2:3b`, environ 2.0 Go)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "Que signifie « compatible OpenAI » ?",
        "content": [
          "**Compatible OpenAI signifie que l'endpoint API retourne des réponses dans le même format que l'API OpenAI.** Tout outil ou bibliothèque conçu pour OpenAI fonctionne avec des modèles locaux en changeant simplement l'URL. Découvrez comment [Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio) implémentent ce standard.",
          "Exemple : la bibliothèque Python OpenAI envoie des requêtes ainsi :",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "L'API d'Ollama accepte la même forme de requête sur `localhost:11434/v1/chat/completions` pour les endpoints pris en charge (voir les notes de compatibilité dans les sources) et renvoie la réponse au format OpenAI :",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "Le format étant partagé, vous n'avez pas besoin d'apprendre une nouvelle API ni de réécrire l'essentiel de votre code.",
          "---",
          "🔍 **Le saviez-vous ?** Le format de l'API OpenAI est largement imité. Ollama, LM Studio, vLLM et llama.cpp documentent des endpoints compatibles OpenAI, et Anthropic comme Google proposent aussi des couches de compatibilité. Anthropic décrit la sienne comme destinée avant tout à tester et comparer les capacités des modèles, et non comme une solution durable ou prête pour la production dans la plupart des cas ([source](https://platform.claude.com/docs/en/api/openai-sdk)) ; Google indique que la prise en charge des bibliothèques OpenAI est encore en bêta ([source](https://aistudio.google.com/docs/openai)). Chaque implémentation ne couvre qu'une partie du format : testez les paramètres dont vous dépendez."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-fr.webp",
        "imageCaption": "Passer d'OpenAI à Ollama nécessite de changer 2 lignes -- base_url et api_key -- le reste du code reste globalement le même."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "Quel est l'endpoint API d'Ollama ?",
        "content": "**En exécutant `ollama serve`, Ollama démarre une API REST sur `http://localhost:11434`.** Les endpoints compatibles OpenAI sont :",
        "rows": [
          {
            "Point de terminaison": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "Description": "Correspond à `/chat/completions` d'OpenAI"
          },
          {
            "Point de terminaison": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "Description": "Correspond à `/completions` d'OpenAI"
          },
          {
            "Point de terminaison": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "Description": "Convertit du texte en vecteurs"
          },
          {
            "Point de terminaison": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "Description": "Liste les modèles disponibles"
          },
          {
            "Point de terminaison": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "Description": "Sans état uniquement (pas de previous_response_id)"
          }
        ],
        "columns": [
          "Point de terminaison",
          "URL",
          "Description"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-fr.webp",
        "imageCaption": "Ollama reçoit la requête au format OpenAI sur votre propre machine et y exécute l'inférence -- la réponse revient dans le même format compatible OpenAI. Les requêtes vont au serveur local ; le téléchargement d'un modèle nécessite toujours internet."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "Comment utiliser l'API Ollama avec Python (bibliothèque OpenAI) ?",
        "content": "**Installez la bibliothèque OpenAI et pointez-la sur localhost.**",
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "Comment utiliser l'API Ollama avec Node.js ?",
        "content": "**Installez le SDK OpenAI et connectez-le à votre instance Ollama locale.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "Comment utiliser le serveur compatible OpenAI de LM Studio (localhost:1234) ?",
        "content": [
          "**LM Studio expose des endpoints compatibles OpenAI sur `http://localhost:1234/v1`.** Téléchargez un modèle, ouvrez l'onglet Developer et activez « Start server » (ou lancez `lms server start` dans un terminal). LM Studio documente `/v1/models`, `/v1/chat/completions`, `/v1/completions`, `/v1/embeddings` et `/v1/responses`. L'authentification est désactivée par défaut ; si vous l'activez dans Server Settings, chaque requête exige un jeton d'API envoyé via `Authorization: Bearer <token>`, et une clé factice ne suffit plus.",
          "Le même code Python et Node.js fonctionne avec LM Studio -- changez seulement le port. vLLM se lance avec `vllm serve Qwen/Qwen3-8B` (port 8000) et llama.cpp avec `llama-server -m model.gguf --port 8080` (port 8080). LM Studio convient à ceux qui veulent parcourir les modèles visuellement ; Ollama est un choix courant pour le scripting et l'automatisation."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "Plateforme": "[LM Studio](https://lmstudio.ai)",
            "Port": "localhost:1234",
            "Idéal pour": "Utilisateurs GUI, gestion visuelle des modèles",
            "GPU requis": "Non (CPU fonctionne)",
            "Dernière mise à jour": "9 décembre 2026"
          },
          {
            "Plateforme": "[Ollama](https://ollama.com)",
            "Port": "localhost:11434",
            "Idéal pour": "Scripts, automatisation, production",
            "GPU requis": "Non (CPU fonctionne)",
            "Dernière mise à jour": "v0.40.22 · 5 décembre 2026"
          },
          {
            "Plateforme": "[vLLM](https://github.com/vllm-project/vllm)",
            "Port": "localhost:8000",
            "Idéal pour": "Multi-GPU, serveurs haute performance",
            "GPU requis": "Recommandé",
            "Dernière mise à jour": "v0.35.0 · 8 décembre 2026"
          },
          {
            "Plateforme": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "Port": "localhost:8080 (--port 8080)",
            "Idéal pour": "Serveur C++ léger, modèles GGUF",
            "GPU requis": "Non (CPU fonctionne)",
            "Dernière mise à jour": "4 décembre 2026"
          }
        ],
        "columns": [
          "Plateforme",
          "Port",
          "Idéal pour",
          "GPU requis",
          "Dernière mise à jour"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "Comment utiliser l'API Ollama depuis JavaScript dans le navigateur ?",
        "content": [
          "**L'appel d'Ollama depuis JavaScript côté navigateur nécessite que le navigateur et le serveur soient sur la même machine (ou que CORS soit autorisé).** Pour des raisons de sécurité, les requêtes vers localhost ne fonctionnent que si le JavaScript est servi depuis localhost. Consultez les [Meilleures interfaces LLM locaux](/fr/local-llms/best-local-llm-frontends) pour des UI prêtes pour le navigateur.",
          "Pour appeler Ollama depuis un navigateur sur une IP différente, configurez un proxy CORS ou utilisez un middleware côté serveur."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "Comment diffuser les réponses token par token ?",
        "content": "**Le streaming permet d'afficher les réponses au fur et à mesure de leur génération, token par token, sans attendre la réponse complète.** Le streaming fonctionne avec tous les modèles locaux via l'API compatible OpenAI.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "Votre modèle local peut-il appeler des fonctions ?",
        "content": [
          "**Oui, les appels de fonctions fonctionnent avec les modèles locaux via l'API OpenAI.** Vous définissez un schéma de fonction et le modèle peut répondre avec des arguments. Cela permet aux [Meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding) de s'intégrer à votre écosystème d'outils.",
          "L'appel d'outils dépend du modèle et du serveur. La bibliothèque Ollama marque les modèles compatibles outils avec l'étiquette de capacité « tools » (par exemple `qwen3:8b` sur [ollama.com/library/qwen3](https://ollama.com/library/qwen3)) ; vérifiez l'étiquette du modèle que vous téléchargez. Les petits modèles peuvent renvoyer des arguments mal formés : validez le JSON avant d'exécuter une fonction. vLLM exige les options de démarrage `--enable-auto-tool-choice` et `--tool-call-parser` pour l'appel d'outils ; consultez sa documentation.",
          "Le Model Context Protocol (MCP) est un protocole ouvert distinct pour relier des outils à des applications d'IA. Il ne change pas les endpoints de cette page : un client compatible MCP peut transmettre les outils découverts à un modèle derrière un serveur compatible OpenAI sous forme de définitions `tools`, de sorte que l'exemple ci-dessous reste valable.",
          "Les APIs compatibles avec OpenAI acceptent les mêmes formats de prompt que les versions cloud — messages système, messages utilisateur et sortie structurée. La bibliothèque complète des [techniques de prompt engineering](https://www.promptquorum.com/prompt-engineering) s'applique directement aux appels d'API locaux."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "Comment connecter Aider, Cline ou Roo Code à un modèle local ?",
        "content": [
          "⚠️ **Avertissement :** Aider n'a reçu aucune mise à jour sur GitHub depuis le 22 mai 2026 (dernière version v0.86.0, 9 août 2025) et le dépôt de Roo Code est archivé (dernière mise à jour 15 mai 2026). Les deux risquent de ne plus être maintenus -- vérifiez avant de vous y fier. Cline a été mis à jour pour la dernière fois le 11 décembre 2026.",
          "**Pointez Aider, Cline ou Roo Code vers la même base_url compatible OpenAI utilisée ailleurs dans ce guide -- `http://localhost:11434/v1` pour Ollama ou `http://localhost:1234/v1` pour LM Studio -- et utilisez n'importe quelle chaîne comme clé API.** Les trois outils proposent un mode de fournisseur générique « OpenAI Compatible » conçu exactement pour ce cas.",
          "Cline et Roo Code (un fork de Cline) partagent le même schéma de configuration : ouvrez les paramètres de l'extension dans VS Code, sélectionnez le fournisseur API OpenAI Compatible, saisissez la Base URL et une clé API quelconque, puis indiquez le nom exact du modèle affiché par `ollama list` ou le navigateur de modèles de LM Studio.",
          "Aider se connecte via la même couche compatible OpenAI grâce aux variables d'environnement `OPENAI_API_BASE` et `OPENAI_API_KEY` (ou aux options en ligne de commande équivalentes), pointées vers votre serveur local. Aider dispose aussi d'une prise en charge native d'Ollama via son propre préfixe de fournisseur -- consultez la documentation actuelle d'Aider pour la méthode recommandée, les noms exacts des options changeant d'une version à l'autre.",
          "Utilisez ces outils avec des modèles locaux si vous voulez zéro coût d'API pendant le développement, que votre code reste sur votre machine, ou que vous testez des prompts avant de passer à un modèle cloud. Pour un raisonnement à long contexte qu'un petit modèle local ne tient pas de façon fiable, utilisez un modèle cloud ou un modèle local plus grand adapté à votre matériel."
        ],
        "rows": [
          {
            "Outil": "[Cline](https://cline.bot)",
            "Emplacement de configuration": "Paramètres de l'extension VS Code → API Provider → OpenAI Compatible",
            "Base URL locale": "http://localhost:11434/v1 (Ollama) ou :1234/v1 (LM Studio)",
            "Dernière mise à jour": "11 décembre 2026"
          },
          {
            "Outil": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Emplacement de configuration": "Paramètres de l'extension VS Code → API Provider (même schéma que Cline)",
            "Base URL locale": "http://localhost:11434/v1 (Ollama) ou :1234/v1 (LM Studio)",
            "Dernière mise à jour": "archivé · 15 mai 2026"
          },
          {
            "Outil": "[Aider](https://aider.chat)",
            "Emplacement de configuration": "Variables d'environnement OPENAI_API_BASE / OPENAI_API_KEY ou options CLI",
            "Base URL locale": "http://localhost:11434/v1 (Ollama) ou :1234/v1 (LM Studio)",
            "Dernière mise à jour": "22 mai 2026 (obsolète)"
          }
        ],
        "columns": [
          "Outil",
          "Emplacement de configuration",
          "Base URL locale",
          "Dernière mise à jour"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "API LLM locaux par région",
        "content": [
          "**UE / RGPD :** Lorsqu'un modèle tourne sur votre propre machine, les prompts vont à un processus local plutôt qu'à une API cloud, ce qui réduit les données personnelles partagées avec des tiers (une mesure de minimisation des données au sens de l'article 5 du RGPD). Cela ne rend pas à lui seul un déploiement conforme au RGPD : finalité, base légale, journalisation et contrôle d'accès restent applicables. Si vous concevez des systèmes d'IA pour des clients de l'UE, vérifiez séparément le calendrier du règlement européen sur l'IA ; cette page ne le couvre pas.",
          "**Japon / APPI :** La question de savoir si l'envoi de données personnelles à un fournisseur cloud constitue une fourniture à un tiers ou un transfert transfrontalier au sens de la loi japonaise sur la protection des informations personnelles dépend du contrat et des faits. Un traitement sur une machine que vous exploitez supprime cette étape d'envoi, mais vos obligations sur les données que vous détenez demeurent. La vitesse dépend de votre matériel : mesurez Qwen3 8B (5.2 Go à télécharger selon la bibliothèque Ollama) sur votre propre machine.",
          "**Chine / règles sur les données :** Les règles chinoises sur les informations personnelles et l'export de données (Personal Information Protection Law, Data Security Law, Cybersecurity Law) peuvent s'appliquer lorsque des données quittent le pays. Une inférence sur une machine de votre propre réseau signifie que les prompts ne sont pas envoyés à une API à l'étranger. Savoir si un déploiement précis satisfait une exigence de localisation est une question juridique à laquelle cette page ne répond pas.",
          "Cette section est une information générale, pas un conseil juridique."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quelles sont les erreurs courantes avec les API OpenAI de LLM locaux ?",
        "items": [
          "**Prendre la clé factice pour une protection.** Ollama ignore la valeur d'api_key, et LM Studio l'ignore tant que l'authentification est désactivée : la clé factice ne protège rien, et toute personne qui atteint le port peut utiliser le serveur. Si vous activez l'authentification de LM Studio ou lancez vLLM ou llama-server avec `--api-key`, la vraie clé ou le vrai jeton doit être envoyé.",
          "**Ne pas réaliser que le nom du modèle est important.** Si vous appelez `/chat/completions` avec `model=\"gpt-4\"` mais n'avez téléchargé que `llama3.2:3b` dans Ollama, la requête échouera. Utilisez les noms exacts de `ollama list`.",
          "**Supposer qu'Ollama nécessite internet.** Une fois un modèle téléchargé, l'API locale n'a pas besoin de connexion internet. Mais si votre code Python tente d'abord d'atteindre les serveurs OpenAI, il échouera. Définissez toujours `base_url` explicitement.",
          "**Erreurs CORS depuis le navigateur.** Si vous appelez Ollama depuis un script côté navigateur et obtenez une erreur CORS, le navigateur a bloqué la requête. Voir [LLM locaux avec VS Code et Cursor](/fr/local-llms/local-llms-with-vscode-cursor) pour des solutions.",
          "**Ne pas définir stream=True pour le streaming.** Si vous souhaitez des réponses token par token, vous devez explicitement définir `stream=True`.",
          "**Supposer qu'il n'y a jamais d'authentification.** Ollama démarre généralement sans authentification, lié à localhost par défaut. Ajoutez un reverse proxy et une authentification si vous exposez l'API au-delà de localhost -- vLLM prend en charge l'authentification par clé API et LM Studio peut être exposé publiquement.",
          "**Utiliser un modèle 3B pour tout.** Beaucoup de tutoriels emploient Llama 3.2 3B car il se télécharge à environ 2.0 Go. Si votre matériel le permet, essayez `qwen3:8b` (5.2 Go à télécharger) avec le même code d'API. Réservez les modèles 3B surtout au test de l'intégration.",
          "---",
          "⚠️ **Avertissement :** l'API d'Ollama n'a AUCUNE authentification par défaut. Si vous l'exposez sur votre réseau (`OLLAMA_HOST=0.0.0.0`), toute personne sur ce réseau peut envoyer des requêtes, charger des modèles et consommer des ressources GPU. Pour un usage multi-utilisateurs ou en production, placez un reverse proxy (nginx, Caddy) avec authentification devant Ollama -- n'exposez jamais le port 11434 directement sur internet."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Questions fréquentes sur les API LLM locaux",
        "faqs": [
          {
            "q": "Dois-je modifier mon code OpenAI pour utiliser Ollama ?",
            "a": "Non. Définissez `base_url=\"http://localhost:11434/v1\"` et `api_key=\"ollama\"`. Tout le reste reste globalement le même. Si vous avez du code utilisant la bibliothèque OpenAI, échangez ces deux lignes et il fonctionne avec votre modèle local."
          },
          {
            "q": "Puis-je utiliser l'API depuis un autre ordinateur sur mon réseau ?",
            "a": "Oui. Par défaut, Ollama écoute uniquement sur localhost. Pour autoriser l'accès réseau, définissez la variable d'environnement `OLLAMA_HOST=0.0.0.0:11434` avant de lancer Ollama. Pointez ensuite votre code sur `http://<ip-machine>:11434/v1`. Utilisez un pare-feu en production."
          },
          {
            "q": "LM Studio dispose-t-il d'une API compatible OpenAI ?",
            "a": "Oui. LM Studio expose des endpoints compatibles OpenAI sur `http://localhost:1234/v1` (dont `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` et `/v1/responses`). Ouvrez l'onglet Developer et activez « Start server », ou lancez `lms server start`. Utilisez le même code Python ou Node.js qu'avec Ollama -- seul le port change."
          },
          {
            "q": "Puis-je appeler plusieurs modèles simultanément ?",
            "a": "Si vous les avez chargés dans Ollama, oui. Exécuter deux modèles simultanément double l'utilisation de VRAM. Vous devez disposer de suffisamment de mémoire GPU."
          },
          {
            "q": "L'API est-elle authentifiée ?",
            "a": "Pas par défaut. Le serveur local d'Ollama ignore la valeur d'api_key : toute personne qui atteint le port peut l'utiliser. L'authentification de LM Studio est désactivée par défaut et peut exiger un jeton d'API (Server Settings) ; vLLM et llama-server acceptent une option `--api-key`. Si vous en exposez un au-delà de localhost, placez devant lui un reverse proxy avec authentification."
          },
          {
            "q": "Comment utiliser le streaming avec l'API OpenAI d'Ollama ?",
            "a": "Définissez stream=True dans votre appel à la bibliothèque OpenAI. Ollama retourne des server-sent events (SSE) pour chaque token. En Python : for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "Ollama prend-il en charge les appels de fonctions / l'usage d'outils via l'API ?",
            "a": "Oui, pour les modèles portant l'étiquette de capacité « tools » dans la bibliothèque Ollama (par exemple `qwen3:8b`). Passez `tools=[...]` comme avec OpenAI. La documentation de compatibilité d'Ollama indique que les outils sont pris en charge pour les chat completions, mais pas `tool_choice`. Les petits modèles peuvent renvoyer des arguments mal formés ; validez-les avant d'exécuter une fonction."
          },
          {
            "q": "Qu'est-ce que MCP et quel est son lien avec l'API compatible OpenAI ?",
            "a": "MCP (Model Context Protocol) est un protocole ouvert distinct pour relier des outils et des sources de données à des applications d'IA. Il ne remplace pas les endpoints compatibles OpenAI : un client compatible MCP peut transmettre les outils découverts à un modèle local sous forme de définitions `tools`, donc l'exemple d'appel de fonctions de cette page reste valable. Pour des intégrations simples, l'appel de fonctions seul suffit."
          },
          {
            "q": "Quelle est la différence entre Ollama /api/generate et /v1/chat/completions ?",
            "a": "/api/generate est l'endpoint natif à un tour d'Ollama. /v1/chat/completions est l'endpoint compatible OpenAI multi-tours. Utilisez /v1/chat/completions pour tous les nouveaux projets -- il supporte l'historique de conversation et est compatible avec les bibliothèques OpenAI."
          },
          {
            "q": "Puis-je utiliser vLLM comme API compatible OpenAI ?",
            "a": "Oui. Lancez-le avec `vllm serve Qwen/Qwen3-8B` ; il expose alors des endpoints compatibles OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) sur http://localhost:8000/v1 par défaut. Utilisez le même code client qu'avec Ollama et le nom du modèle servi. Un GPU est recommandé."
          },
          {
            "q": "Comment utiliser l'API Ollama avec le package Node.js openai ?",
            "a": "Importez OpenAI depuis openai. Définissez baseURL: \"http://localhost:11434/v1\" et apiKey: \"ollama\" dans le constructeur, puis appelez client.chat.completions.create() comme avec l'API OpenAI. Changez base_url et api_key, et consultez les notes de compatibilité dans les sources pour les fonctions non prises en charge."
          },
          {
            "q": "Comment basculer entre Ollama et OpenAI dans le même code ?",
            "a": "Utilisez une variable d'environnement : définissez USE_LOCAL=true pour Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") et USE_LOCAL=false pour OpenAI. La bibliothèque Python OpenAI accepte base_url comme argument de constructeur."
          },
          {
            "q": "Puis-je utiliser l'API compatible OpenAI avec LangChain ?",
            "a": "Oui. Utilisez ChatOpenAI avec base_url=\"http://localhost:11434/v1\" et api_key=\"ollama\". Les appels simples de chat, de streaming et d'embeddings fonctionnent en général avec ce seul changement ; l'appel d'outils, les sorties structurées et d'autres paramètres dépendent du modèle et du serveur, testez donc votre propre chaîne. LangChain propose aussi une classe ChatOllama dédiée pour les fonctions propres à Ollama."
          },
          {
            "q": "Comment utiliser le llama-server de llama.cpp comme API compatible OpenAI ?",
            "a": "Lancez `llama-server -m model.gguf --port 8080`, puis définissez base_url sur `http://localhost:8080/v1` et une api_key factice. La documentation du serveur llama.cpp mentionne une option `--api-key` si vous voulez exiger une clé."
          },
          {
            "q": "Comment utiliser Aider avec un modèle local via Ollama ou LM Studio ?",
            "a": "Définissez les variables d'environnement `OPENAI_API_BASE` et `OPENAI_API_KEY` (ou les options de ligne de commande équivalentes) sur http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio), avec n'importe quelle chaîne comme clé. Aider gère aussi Ollama nativement via son propre préfixe de fournisseur ; consultez sa documentation pour la méthode actuelle. Aider n'a reçu aucune mise à jour sur GitHub depuis le 22 mai 2026 : vérifiez qu'il fonctionne avec votre configuration."
          },
          {
            "q": "Cline ou Roo Code peuvent-ils utiliser des modèles locaux via LM Studio ou Ollama ?",
            "a": "Oui. Les deux extensions VS Code proposent une option « OpenAI Compatible » dans leurs paramètres. Saisissez http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio) comme Base URL, n'importe quelle chaîne comme clé d'API et le nom exact du modèle. Roo Code est un fork de Cline ; son dépôt GitHub est archivé (dernière mise à jour 15 mai 2026), tandis que Cline a été mis à jour pour la dernière fois le 11 décembre 2026."
          },
          {
            "q": "Comment configurer LM Studio comme serveur d'API OpenAI local ?",
            "a": "Ouvrez LM Studio, téléchargez et chargez un modèle, ouvrez l'onglet Developer et activez « Start server » (ou lancez `lms server start`). Le serveur répond sur http://localhost:1234/v1. Installez le SDK (`pip install openai`), puis : `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` et appelez `client.chat.completions.create()` comme avec OpenAI. Si vous avez activé l'authentification, utilisez votre jeton d'API comme clé."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures complémentaires",
        "items": [
          "[Comment installer Ollama](/fr/local-llms/how-to-install-ollama) -- Configurer Ollama pour exposer l'API.",
          "[Ollama vs LM Studio](/fr/local-llms/ollama-vs-lm-studio) -- Les deux exposent des API compatibles OpenAI.",
          "[LLM locaux pour les workflows de code](/fr/local-llms/local-llms-for-coding-workflows) -- Utiliser Aider, Cline et d'autres outils de codage IA avec des modèles locaux.",
          "[Meilleures interfaces LLM locaux](/fr/local-llms/best-local-llm-frontends) -- Interfaces qui utilisent cette API en interne.",
          "[LLM locaux avec VS Code et Cursor](/fr/local-llms/local-llms-with-vscode-cursor) -- Éditeurs de code qui utilisent cette API.",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Différents backends exposant cette API.",
          "[Stack développeur LLM local](/fr/local-llms/local-llm-developer-stack) -- Pour une stack complète 3 niveaux au-delà de la compatibilité API.",
          "[LLMs Headless locaux : exécuter des modèles sans interface utilisateur (2026)](/fr/local-llms/headless-local-llms) -- déploiement LLM local headless"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (documentation); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (version 5 décembre 2026); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (documentation); [changelog](https://lmstudio.ai/changelog) (9 décembre 2026)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (documentation); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (version 8 décembre 2026)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (documentation); [releases](https://github.com/ggml-org/llama.cpp/releases) (4 décembre 2026)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (11 décembre 2026); Aider: [repository](https://github.com/Aider-AI/aider) (22 mai 2026); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (15 mai 2026)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LM Studio, Ollama, vLLM & llama.cpp : API compatible OpenAI — Python, Node.js, Aider, Cline & Roo Code (2026)",
      "description": "SDK OpenAI avec LM Studio (1234), Ollama (11434), vLLM (8000) et llama-server (8080) : endpoints, Python, Node.js, streaming, configuration des outils de code.",
      "url": "https://www.promptquorum.com/fr/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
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
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "API OpenAI"
        },
        {
          "@type": "Thing",
          "name": "inférence LLM locale"
        },
        {
          "@type": "Thing",
          "name": "API REST"
        },
        {
          "@type": "Thing",
          "name": "Bibliothèque Python OpenAI"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "audience": {
        "@type": "Audience",
        "audienceType": "Débutants qui font tourner leur premier LLM local sur du matériel grand public"
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Dois-je modifier mon code OpenAI pour utiliser Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. Définissez `base_url=\"http://localhost:11434/v1\"` et `api_key=\"ollama\"`. Tout le reste reste globalement le même. Si vous avez du code utilisant la bibliothèque OpenAI, échangez ces deux lignes et il fonctionne avec votre modèle local."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je utiliser l'API depuis un autre ordinateur sur mon réseau ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Par défaut, Ollama écoute uniquement sur localhost. Pour autoriser l'accès réseau, définissez la variable d'environnement `OLLAMA_HOST=0.0.0.0:11434` avant de lancer Ollama. Pointez ensuite votre code sur `http://<ip-machine>:11434/v1`. Utilisez un pare-feu en production."
          }
        },
        {
          "@type": "Question",
          "name": "LM Studio dispose-t-il d'une API compatible OpenAI ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. LM Studio expose des endpoints compatibles OpenAI sur `http://localhost:1234/v1` (dont `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` et `/v1/responses`). Ouvrez l'onglet Developer et activez « Start server », ou lancez `lms server start`. Utilisez le même code Python ou Node.js qu'avec Ollama -- seul le port change."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je appeler plusieurs modèles simultanément ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Si vous les avez chargés dans Ollama, oui. Exécuter deux modèles simultanément double l'utilisation de VRAM. Vous devez disposer de suffisamment de mémoire GPU."
          }
        },
        {
          "@type": "Question",
          "name": "L'API est-elle authentifiée ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pas par défaut. Le serveur local d'Ollama ignore la valeur d'api_key : toute personne qui atteint le port peut l'utiliser. L'authentification de LM Studio est désactivée par défaut et peut exiger un jeton d'API (Server Settings) ; vLLM et llama-server acceptent une option `--api-key`. Si vous en exposez un au-delà de localhost, placez devant lui un reverse proxy avec authentification."
          }
        },
        {
          "@type": "Question",
          "name": "Comment utiliser le streaming avec l'API OpenAI d'Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Définissez stream=True dans votre appel à la bibliothèque OpenAI. Ollama retourne des server-sent events (SSE) pour chaque token. En Python : for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama prend-il en charge les appels de fonctions / l'usage d'outils via l'API ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui, pour les modèles portant l'étiquette de capacité « tools » dans la bibliothèque Ollama (par exemple `qwen3:8b`). Passez `tools=[...]` comme avec OpenAI. La documentation de compatibilité d'Ollama indique que les outils sont pris en charge pour les chat completions, mais pas `tool_choice`. Les petits modèles peuvent renvoyer des arguments mal formés ; validez-les avant d'exécuter une fonction."
          }
        },
        {
          "@type": "Question",
          "name": "Qu'est-ce que MCP et quel est son lien avec l'API compatible OpenAI ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP (Model Context Protocol) est un protocole ouvert distinct pour relier des outils et des sources de données à des applications d'IA. Il ne remplace pas les endpoints compatibles OpenAI : un client compatible MCP peut transmettre les outils découverts à un modèle local sous forme de définitions `tools`, donc l'exemple d'appel de fonctions de cette page reste valable. Pour des intégrations simples, l'appel de fonctions seul suffit."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la différence entre Ollama /api/generate et /v1/chat/completions ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate est l'endpoint natif à un tour d'Ollama. /v1/chat/completions est l'endpoint compatible OpenAI multi-tours. Utilisez /v1/chat/completions pour tous les nouveaux projets -- il supporte l'historique de conversation et est compatible avec les bibliothèques OpenAI."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je utiliser vLLM comme API compatible OpenAI ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Lancez-le avec `vllm serve Qwen/Qwen3-8B` ; il expose alors des endpoints compatibles OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) sur http://localhost:8000/v1 par défaut. Utilisez le même code client qu'avec Ollama et le nom du modèle servi. Un GPU est recommandé."
          }
        },
        {
          "@type": "Question",
          "name": "Comment utiliser l'API Ollama avec le package Node.js openai ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Importez OpenAI depuis openai. Définissez baseURL: \"http://localhost:11434/v1\" et apiKey: \"ollama\" dans le constructeur, puis appelez client.chat.completions.create() comme avec l'API OpenAI. Changez base_url et api_key, et consultez les notes de compatibilité dans les sources pour les fonctions non prises en charge."
          }
        },
        {
          "@type": "Question",
          "name": "Comment basculer entre Ollama et OpenAI dans le même code ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Utilisez une variable d'environnement : définissez USE_LOCAL=true pour Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") et USE_LOCAL=false pour OpenAI. La bibliothèque Python OpenAI accepte base_url comme argument de constructeur."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je utiliser l'API compatible OpenAI avec LangChain ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Utilisez ChatOpenAI avec base_url=\"http://localhost:11434/v1\" et api_key=\"ollama\". Les appels simples de chat, de streaming et d'embeddings fonctionnent en général avec ce seul changement ; l'appel d'outils, les sorties structurées et d'autres paramètres dépendent du modèle et du serveur, testez donc votre propre chaîne. LangChain propose aussi une classe ChatOllama dédiée pour les fonctions propres à Ollama."
          }
        },
        {
          "@type": "Question",
          "name": "Comment utiliser le llama-server de llama.cpp comme API compatible OpenAI ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Lancez `llama-server -m model.gguf --port 8080`, puis définissez base_url sur `http://localhost:8080/v1` et une api_key factice. La documentation du serveur llama.cpp mentionne une option `--api-key` si vous voulez exiger une clé."
          }
        },
        {
          "@type": "Question",
          "name": "Comment utiliser Aider avec un modèle local via Ollama ou LM Studio ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Définissez les variables d'environnement `OPENAI_API_BASE` et `OPENAI_API_KEY` (ou les options de ligne de commande équivalentes) sur http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio), avec n'importe quelle chaîne comme clé. Aider gère aussi Ollama nativement via son propre préfixe de fournisseur ; consultez sa documentation pour la méthode actuelle. Aider n'a reçu aucune mise à jour sur GitHub depuis le 22 mai 2026 : vérifiez qu'il fonctionne avec votre configuration."
          }
        },
        {
          "@type": "Question",
          "name": "Cline ou Roo Code peuvent-ils utiliser des modèles locaux via LM Studio ou Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui. Les deux extensions VS Code proposent une option « OpenAI Compatible » dans leurs paramètres. Saisissez http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio) comme Base URL, n'importe quelle chaîne comme clé d'API et le nom exact du modèle. Roo Code est un fork de Cline ; son dépôt GitHub est archivé (dernière mise à jour 15 mai 2026), tandis que Cline a été mis à jour pour la dernière fois le 11 décembre 2026."
          }
        },
        {
          "@type": "Question",
          "name": "Comment configurer LM Studio comme serveur d'API OpenAI local ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ouvrez LM Studio, téléchargez et chargez un modèle, ouvrez l'onglet Developer et activez « Start server » (ou lancez `lms server start`). Le serveur répond sur http://localhost:1234/v1. Installez le SDK (`pip install openai`), puis : `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` et appelez `client.chat.completions.create()` comme avec OpenAI. Si vous avez activé l'authentification, utilisez votre jeton d'API comme clé."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Comment utiliser LM Studio ou Ollama avec l'API compatible OpenAI",
      "description": "Connectez Python ou Node.js à LM Studio (localhost:1234) ou Ollama (localhost:11434) avec le SDK OpenAI.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Installer le SDK OpenAI",
          "text": "Exécutez pip install openai (Python) ou npm install openai (Node.js). Aucun package spécifique à la plateforme nécessaire."
        },
        {
          "@type": "HowToStep",
          "name": "Démarrer LM Studio ou Ollama",
          "text": "Pour LM Studio : chargez un modèle, ouvrez l'onglet Developer et démarrez le serveur (port 1234). Pour Ollama : lancez ollama serve (port 11434). Les deux écoutent ensuite sur leur port respectif."
        },
        {
          "@type": "HowToStep",
          "name": "Définir base_url et api_key",
          "text": "LM Studio : base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\". Ollama : base_url=\"http://localhost:11434/v1\", api_key=\"ollama\"."
        },
        {
          "@type": "HowToStep",
          "name": "Appeler chat.completions.create",
          "text": "Utilisez client.chat.completions.create(model=\"nom-modele\", messages=[...]) -- la même structure d'appel que l'API OpenAI. Le nom du modèle doit correspondre à celui chargé dans LM Studio ou installé dans Ollama."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Ports des API LLM locales compatibles OpenAI : LM Studio, Ollama, vLLM et llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Démarrage dans l'onglet Developer ou avec lms server start ; gestion visuelle des modèles ; GPU non requis ; API compatible OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- Démarrer avec ollama serve ; idéal pour scripts et automatisation ; GPU non requis ; API compatible OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- Démarrage avec vllm serve <model> ; GPU recommandé ; production à haut débit"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- Démarrage avec llama-server -m model.gguf --port 8080 ; serveur C++ léger pour modèles GGUF"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Endpoint Chat Completions",
          "description": "POST /v1/chat/completions -- même chemin d'endpoint sur LM Studio, Ollama, vLLM et llama-server ; un code client comparable fonctionne avec les quatre"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "La présentation ci-dessous couvre : le standard API compatible OpenAI, la configuration de l'endpoint Ollama, l'intégration Python et Node.js en 3 étapes, le streaming, les appels de fonctions et la conformité régionale (RGPD UE, APPI Japon, CAC Chine). Téléchargez le PDF comme référence d'intégration API LLM locale.",
    "leadAnswerBlock": "**LM Studio, Ollama, vLLM et le llama-server de llama.cpp exposent des endpoints REST au format OpenAI sur localhost. Pour utiliser un modèle local avec le SDK OpenAI officiel pour Python ou Node.js, définissez base_url sur le serveur local (pour Ollama : http://localhost:11434/v1) et passez une api_key factice.**",
    "audience": "Débutants qui font tourner leur premier LLM local sur du matériel grand public"
  },
  "ja": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "ツール＆インターフェース",
    "title": "LM Studio・Ollama・vLLM・llama.cppのOpenAI互換API：Python、Node.js、Aider、Cline、Roo Code（2026）",
    "seoTitle": "LM Studio・OllamaのOpenAI互換APIガイド（2026）",
    "intro": "LM Studio（localhost:1234）、Ollama（localhost:11434）、vLLM（localhost:8000）、llama.cppのllama-server（--port 8080で起動した場合はlocalhost:8080）は、いずれもOpenAI形式のRESTエンドポイントを提供します。このページでは、各プロジェクトが文書化しているエンドポイントを、実行できるPythonとNode.jsの例とともに整理します。PythonまたはNode.jsのOpenAI SDKでは、base_urlをローカルサーバーに向け、api_keyにはダミーの値を渡します。Aider、Cline、Roo Codeなどのコーディングツールも同じBase URLを使います。サーバー間の違い（対応エンドポイント、認証、ツール呼び出し）は、各プロジェクトのドキュメントに基づいてツールごとに記載しています。",
    "metaDescription": "LM Studio(1234)、Ollama(11434)、vLLM(8000)、llama-server(8080)でOpenAI SDKを使う方法。エンドポイント、Python、Node.js、ストリーミング、コーディングツール設定。",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-ja.webp",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-13",
    "readTime": "11分で読める",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "OpenAI互換API",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "クイックファクト",
        "anchor": "#quick-facts"
      },
      {
        "label": "OpenAI互換とは？",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "OllamaのAPIエンドポイント",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python：OpenAIライブラリの使い方",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js：OpenAI SDK",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio：OpenAI互換サーバー",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript：ブラウザからの利用",
        "anchor": "#javascript-browser"
      },
      {
        "label": "上級：ストリーミングレスポンス",
        "anchor": "#streaming-responses"
      },
      {
        "label": "上級：Function Calling",
        "anchor": "#function-calling"
      },
      {
        "label": "Aider・Cline・Roo Codeの設定",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "ローカルLLM OpenAI APIの地域別状況",
        "anchor": "#regional-context"
      },
      {
        "label": "よくある間違い",
        "anchor": "#common-mistakes"
      },
      {
        "label": "よくある質問",
        "anchor": "#common-questions"
      },
      {
        "label": "関連記事",
        "anchor": "#related-reading"
      },
      {
        "label": "参考資料",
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
            "text": "LM Studio、Ollama、vLLM、llama-serverはlocalhostでOpenAI互換のREST APIを提供するため、OpenAI SDK（PythonまたはNode.js）向けのコードは、多くの場合base_urlとダミーのapi_keyを変えるだけでローカルモデルと通信できます。"
          },
          {
            "type": "plain-terms",
            "text": "OpenAIのAPIを呼び出すコードがあれば、代わりに自分のPC上で動くプログラムへ向けられます。変えるのはアドレス（base_url）とキーだけで、リクエストとレスポンスの形は同じです。ただし各サーバーが対応するのはAPIの一部です。使うパラメータが対応しているか、ドキュメントで確認してください。"
          }
        ],
        "items": [
          "Ollamaは`http://localhost:11434/v1`でOpenAI形式のエンドポイントを提供します：chat completions、completions、models、embeddings、responses（ステートレスのみ）。",
          "OpenAIのPythonライブラリでは`base_url=\"http://localhost:11434/v1\"`と任意のダミー`api_key`を設定します。Ollamaはキーを無視します。",
          "同じ方法がNode.jsでも、LM Studio（ポート1234）、vLLM（ポート8000）、llama-server（`--port 8080`で起動した場合はポート8080）でも使えます。",
          "互換性は部分的です。各プロジェクトが非対応のフィールドを文書化しています（たとえばOllamaは`tool_choice`とlogprobsに非対応）。依存するパラメータは必ず試してください。",
          "ストリーミングとツール呼び出しはこれらのサーバーで文書化されています。ツール呼び出しは読み込むモデルにも依存します。",
          "Aider、Cline、Roo Codeは同じBase URLを使えます。Aiderは2026年5月22日以降更新がなく、Roo Codeのリポジトリはアーカイブ済みです。どちらも利用前に確認してください。"
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ クイックファクト",
        "content": [
          "**Ollama API：** `http://localhost:11434/v1` -- chat completions、completions、embeddings、models、responses（ステートフルなresponsesは非対応）。最新リリースはv0.40.22（2026年12月5日）。",
          "**LM Studio API：** `http://localhost:1234/v1` -- chat completions、completions、embeddings、models、responses。最新のチェンジログは2026年12月9日。",
          "**vLLM API：** `http://localhost:8000/v1` -- `vllm serve <model>`で起動。最新リリースはv0.35.0（2026年12月8日）。",
          "**llama.cpp API：** `http://localhost:8080/v1` -- `llama-server -m model.gguf --port 8080`で起動。最新リリースは2026年12月4日。",
          "**コード変更：** 2行 -- `base_url`と`api_key`。サーバーが非対応のパラメータは別途修正が必要な場合があります。",
          "**AIコーディングツール：** Aider、Cline、Roo Codeは同じbase_urlを使います。最終更新：Cline 2026年12月11日、Aider 2026年5月22日（更新停止）、Roo Code 2026年5月15日（リポジトリはアーカイブ済み）。",
          "**認証：** Ollamaはキーを無視します。LM Studioの認証は既定でオフです。vLLMとllama-serverは`--api-key`に対応しています。localhost以外に公開する場合は、認証付きのリバースプロキシを置いてください。",
          "**コード例のモデル：** Qwen3 8B（`qwen3:8b`、ダウンロード5.2 GB、Ollamaライブラリ上でツール対応）またはLlama 3.2 3B（`llama3.2:3b`、約2.0 GB）。"
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "OpenAI互換とはどういう意味か？",
        "content": [
          "**OpenAI互換とは、APIエンドポイントがOpenAI APIと同じ形式でレスポンスを返すことを意味します。** URLを変更するだけで、OpenAI向けに作られたライブラリやツールがローカルモデルでも動作します。このAPI標準の実装における[Ollama vs LM Studio](/ja/local-llms/ollama-vs-lm-studio)の違いも参照ください。",
          "OpenAI Pythonライブラリはこのような形式でリクエストを送信します：",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "OllamaのAPIは、対応エンドポイントについて`localhost:11434/v1/chat/completions`で同じ形のリクエストを受け付け（出典内の互換性に関する記載を参照）、OpenAI形式でレスポンスを返します。",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "形式が共有されているため、新しいAPIを学んだりコードの大部分を書き直したりする必要はありません。",
          "---",
          "🔍 **豆知識：** OpenAI APIの形式は広く模倣されています。Ollama、LM Studio、vLLM、llama.cppはOpenAI互換エンドポイントを文書化しており、AnthropicとGoogleも互換レイヤーを提供しています。Anthropicは自社のレイヤーを、主にモデルの能力をテスト・比較するためのもので、多くの用途では長期的・本番向けの解決策とは見なされないと説明しています（[出典](https://platform.claude.com/docs/en/api/openai-sdk)）。GoogleはOpenAIライブラリのサポートをまだベータ版としています（[出典](https://aistudio.google.com/docs/openai)）。どの実装もフォーマットの一部にしか対応していないため、依存するパラメータは必ず試してください。"
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-ja.webp",
        "imageCaption": "OpenAIからOllamaへの切り替えに必要な変更は2行のみ -- base_urlとapi_key。他のコードはすべてそのまま。"
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "OllamaのAPIエンドポイントとは？",
        "content": "**`ollama serve`を実行すると、Ollamaは`http://localhost:11434`にREST APIを起動します。** OpenAI互換エンドポイントは以下の通りです：",
        "rows": [
          {
            "エンドポイント": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "説明": "OpenAIの`/chat/completions`に対応"
          },
          {
            "エンドポイント": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "説明": "OpenAIの`/completions`に対応"
          },
          {
            "エンドポイント": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "説明": "テキストをベクトルに変換"
          },
          {
            "エンドポイント": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "説明": "利用可能なモデルを一覧表示"
          },
          {
            "エンドポイント": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "説明": "ステートレスのみ（previous_response_idは非対応）"
          }
        ],
        "columns": [
          "エンドポイント",
          "URL",
          "説明"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-ja.webp",
        "imageCaption": "Ollamaは自分のマシン上でOpenAI形式のリクエストを受け取り、そこで推論を実行します。レスポンスは同じOpenAI互換形式で返ります。リクエストはローカルサーバーに送られますが、モデルのダウンロードにはインターネットが必要です。"
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "PythonでOllama APIを使う方法（OpenAIライブラリ）",
        "content": "**OpenAIライブラリをインストールし、localhostに向けるだけです。**",
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "Node.jsでOllama APIを使う方法",
        "content": "**OpenAI SDKをインストールし、ローカルOllamaインスタンスに接続します。**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "LM StudioのOpenAI互換サーバー（localhost:1234）の使い方",
        "content": [
          "**LM Studioは`http://localhost:1234/v1`でOpenAI互換エンドポイントを提供します。** モデルをダウンロードし、Developerタブを開いて「Start server」をオンにします（またはターミナルで`lms server start`を実行）。LM Studioは`/v1/models`、`/v1/chat/completions`、`/v1/completions`、`/v1/embeddings`、`/v1/responses`を文書化しています。認証は既定でオフです。Server Settingsでオンにすると、すべてのリクエストに`Authorization: Bearer <token>`の形でAPIトークンが必要になり、ダミーのキーは使えなくなります。",
          "LM Studioでも同じPythonとNode.jsのコードが動きます。変えるのはポートだけです。vLLMは`vllm serve Qwen/Qwen3-8B`（ポート8000）、llama.cppは`llama-server -m model.gguf --port 8080`（ポート8080）で起動します。LM Studioはモデルを画面で選びたい方向け、Ollamaはスクリプトや自動化でよく選ばれます。"
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "プラットフォーム": "[LM Studio](https://lmstudio.ai)",
            "ポート": "localhost:1234",
            "最適用途": "GUIユーザー、ビジュアルモデル管理",
            "GPU必要": "不要（CPUで動作）",
            "最終更新": "2026年12月9日"
          },
          {
            "プラットフォーム": "[Ollama](https://ollama.com)",
            "ポート": "localhost:11434",
            "最適用途": "スクリプト、自動化、本番環境",
            "GPU必要": "不要（CPUで動作）",
            "最終更新": "v0.40.22 · 2026年12月5日"
          },
          {
            "プラットフォーム": "[vLLM](https://github.com/vllm-project/vllm)",
            "ポート": "localhost:8000",
            "最適用途": "マルチGPU、高スループットサーバー",
            "GPU必要": "推奨",
            "最終更新": "v0.35.0 · 2026年12月8日"
          },
          {
            "プラットフォーム": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "ポート": "localhost:8080 (--port 8080)",
            "最適用途": "軽量C++サーバー、GGUFモデル",
            "GPU必要": "不要（CPUで動作）",
            "最終更新": "2026年12月4日"
          }
        ],
        "columns": [
          "プラットフォーム",
          "ポート",
          "最適用途",
          "GPU必要",
          "最終更新"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "ブラウザのJavaScriptからOllama APIを呼び出す方法",
        "content": [
          "**ブラウザ側JavaScriptからOllamaを呼び出すには、ブラウザとサーバーが同じマシンにある（またはCORSを許可する）必要があります。** セキュリティ上、localhostへのブラウザリクエストはJavaScriptもlocalhostから配信される場合のみ動作します。[ベストなローカルLLMフロントエンド](/ja/local-llms/best-local-llm-frontends)ではCORSを処理するブラウザ対応UIを紹介しています。",
          "別のIPのブラウザからOllamaを呼び出す場合はCORSプロキシまたはサーバー側ミドルウェアを設定してください。"
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "レスポンスをtoken単位でストリーミングする方法",
        "content": "**ストリーミングを使うと、レスポンス全体を待つことなく、生成されるにつれてtoken単位で表示できます。** OpenAI互換APIを通じてすべてのローカルモデルでストリーミングが動作します。",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "ローカルモデルはFunction Callingに対応していますか？",
        "content": [
          "**はい、Function CallingはOpenAI APIを通じてローカルモデルで動作します。** 関数スキーマを定義すると、モデルはその関数に渡す引数でレスポンスを返せます。これにより[コーディング向けベストローカルLLM](/ja/local-llms/best-local-llms-for-coding)をツールエコシステムと統合できます。",
          "ツール呼び出しはモデルとサーバーに依存します。Ollamaライブラリでは、ツールに対応するモデルに「tools」という機能タグが付きます（例：[ollama.com/library/qwen3](https://ollama.com/library/qwen3)の`qwen3:8b`）。取得するモデルのタグを確認してください。小さいモデルは不正な引数を返すことがあるため、関数を実行する前にJSONを検証してください。vLLMでツール呼び出しを使うには、起動オプション`--enable-auto-tool-choice`と`--tool-call-parser`が必要です。ドキュメントを参照してください。",
          "Model Context Protocol（MCP）は、ツールをAIアプリケーションにつなぐ別個のオープンなプロトコルです。このページのエンドポイントは変わりません。MCP対応クライアントは、見つけたツールを`tools`定義としてOpenAI互換サーバー上のモデルに渡せるため、下の例はそのまま使えます。",
          "OpenAI互換APIはクラウド版と同じプロンプト形式を受け入れます — システムメッセージ、ユーザーメッセージ、構造化出力。[プロンプトエンジニアリング技法](https://www.promptquorum.com/prompt-engineering)の完全なライブラリがローカルAPI呼び出しに直接適用されます。"
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "Aider・Cline・Roo Codeをローカルモデルに接続する方法は？",
        "content": [
          "⚠️ **警告：** AiderはGitHubで2026年5月22日以降更新がなく（最新リリースv0.86.0は2025年8月9日）、Roo Codeのリポジトリはアーカイブ済みです（最終更新2026年5月15日）。どちらもメンテナンスされていない可能性があります。利用前に確認してください。Clineの最終更新は2026年12月11日です。",
          "**Aider・Cline・Roo Codeを、このガイドで使っているのと同じOpenAI互換base_url -- Ollamaなら`http://localhost:11434/v1`、LM Studioなら`http://localhost:1234/v1` -- に向け、APIキーには任意の文字列を使用します。** 3つのツールすべてに、まさにこの用途向けの汎用「OpenAI Compatible」プロバイダーモードが用意されています。",
          "ClineとRoo Code（Clineのフォーク）は同じ設定パターンを共有します：VS Codeの拡張機能設定を開き、OpenAI Compatible APIプロバイダーを選択し、Base URLと任意のAPIキーを入力、`ollama list`またはLM Studioのモデルブラウザに表示される正確なモデル名を入力します。",
          "Aiderも同じOpenAI互換レイヤーを使用し、`OPENAI_API_BASE`と`OPENAI_API_KEY`環境変数（または対応するコマンドラインフラグ）をローカルサーバーに向けて接続します。Aiderには独自のプロバイダープレフィックスによるネイティブOllamaサポートもあります -- フラグ名はバージョンごとに変わるため、推奨方法は最新のAiderドキュメントで確認してください。",
          "これらのツールをローカルモデルで使うのは、開発中のAPI費用をゼロにしたい、コードを自分のマシンから出したくない、クラウドモデルへ切り替える前にプロンプトを試したい場合です。小さなローカルモデルでは正確に扱えない長文脈の推論には、クラウドモデルか、ハードウェアに収まるより大きなローカルモデルを使ってください。"
        ],
        "rows": [
          {
            "ツール": "[Cline](https://cline.bot)",
            "設定場所": "VS Code拡張機能設定 → API Provider → OpenAI Compatible",
            "ローカルBase URL": "http://localhost:11434/v1（Ollama）または:1234/v1（LM Studio）",
            "最終更新": "2026年12月11日"
          },
          {
            "ツール": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "設定場所": "VS Code拡張機能設定 → API Provider（Clineと同じパターン）",
            "ローカルBase URL": "http://localhost:11434/v1（Ollama）または:1234/v1（LM Studio）",
            "最終更新": "アーカイブ済み · 2026年5月15日"
          },
          {
            "ツール": "[Aider](https://aider.chat)",
            "設定場所": "OPENAI_API_BASE / OPENAI_API_KEY 環境変数またはCLIフラグ",
            "ローカルBase URL": "http://localhost:11434/v1（Ollama）または:1234/v1（LM Studio）",
            "最終更新": "2026年5月22日 (更新停止)"
          }
        ],
        "columns": [
          "ツール",
          "設定場所",
          "ローカルBase URL",
          "最終更新"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "ローカルLLM OpenAI APIの地域別状況",
        "content": [
          "**EU / GDPR：** モデルを自分のマシンで動かすと、プロンプトはクラウドAPIではなくそのマシン上のプロセスに送られ、第三者と共有される個人データが減ります（GDPR第5条のデータ最小化に沿った措置）。ただし、それだけでGDPRに準拠したことにはなりません。目的、法的根拠、ログ、アクセス制御は引き続き必要です。EUの顧客向けにAIシステムを作る場合は、EU AI法のスケジュールを別途確認してください。このページでは扱いません。",
          "**日本 / 個人情報保護法：** 個人データをクラウド事業者に送ることが、日本の個人情報保護法上の第三者提供や外国への提供に当たるかは、契約と事実関係によります。自社で運用するマシンで処理すれば、その送信の段階はなくなりますが、保有するデータに対する義務は残ります。速度はハードウェアによるため、Qwen3 8B（Ollamaライブラリ上でダウンロード5.2 GB）を自分のマシンで計測してください。",
          "**中国 / データ関連規制：** 個人情報やデータの越境に関する中国の規則（個人情報保護法、データ安全法、サイバーセキュリティ法）は、データが国外に出る場合に適用されることがあります。自社ネットワーク内のマシンで推論すれば、プロンプトは海外のAPIに送られません。個別の導入が現地保存要件を満たすかどうかは法的な判断であり、このページでは答えません。",
          "このセクションは一般的な情報であり、法的助言ではありません。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ローカルLLM OpenAI APIでよくある間違いは？",
        "items": [
          "**ダミーのキーを防御と考えてしまう。** Ollamaはapi_keyの値を無視し、LM Studioも認証がオフの間は無視します。ダミーのキーは何も守りません。ポートに到達できる人は誰でもサーバーを使えます。LM Studioの認証をオンにした場合や、vLLM・llama-serverを`--api-key`付きで起動した場合は、本物のキーまたはトークンを送る必要があります。",
          "**モデル名が重要であることに気づかない。** `model=\"gpt-4\"`で呼び出してもOllamaに`llama3.2:3b`しかプルされていなければリクエストは失敗します。`ollama list`から正確なモデル名を使用してください。",
          "**Ollamaにインターネットが必要だと思い込む。** モデルを取得したあとは、ローカルAPIにインターネット接続は不要です。ただしPythonコードがデフォルトでOpenAIのサーバーに接続しようとすると失敗します。`base_url`は必ず明示的に設定してください。",
          "**ブラウザからのCORSエラー。** ブラウザ側スクリプトからOllamaを呼び出してCORSエラーが出た場合、セキュリティ上ブロックされています。[VS Code・CursorでのローカルLLM](/ja/local-llms/local-llms-with-vscode-cursor)でエディタベースの解決策を参照。",
          "**ストリーミング時にstream=Trueを設定しない。** token単位のレスポンスには`stream=True`を明示的に設定する必要があります。デフォルトは完全なレスポンスを待ちます。",
          "**認証が常にないと思い込む。** Ollamaは通常、認証なしでlocalhostにバインドされた状態で起動します。localhostを超えて公開する場合はリバースプロキシと認証を追加してください。vLLMはAPIキー認証に対応しており、LM Studioは公開設定も可能です。",
          "**何でも3Bモデルで済ませる。** 多くのチュートリアルはダウンロードが約2.0 GBのLlama 3.2 3Bを使います。ハードウェアに余裕があれば、同じAPIコードで`qwen3:8b`（ダウンロード5.2 GB）を試してください。3Bモデルは主にAPI連携のテスト用です。",
          "---",
          "⚠️ **警告：** OllamaのAPIはデフォルトで認証機能がありません。ネットワークに公開すると（`OLLAMA_HOST=0.0.0.0`）、そのネットワーク上の誰でもリクエストを送信し、モデルを読み込み、GPUリソースを消費できてしまいます。マルチユーザーや本番環境では、Ollamaの前に認証付きのリバースプロキシ（nginx、Caddyなど）を配置してください -- ポート11434を直接インターネットに公開しないでください。"
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "ローカルLLM APIについてのよくある質問",
        "faqs": [
          {
            "q": "OllamaでOpenAIのコードを変更する必要がありますか？",
            "a": "不要です。`base_url=\"http://localhost:11434/v1\"`と`api_key=\"ollama\"`を設定するだけ。他はすべてそのままで動作します。"
          },
          {
            "q": "ネットワーク上の別のコンピューターからAPIを使用できますか？",
            "a": "はい。デフォルトではOllamaはlocalhostのみ。`OLLAMA_HOST=0.0.0.0:11434`を設定してから起動し、コードを`http://<マシンIP>:11434/v1`に向けてください。本番環境ではファイアウォールを設定してください。"
          },
          {
            "q": "LM StudioにはOpenAI互換APIがありますか？",
            "a": "はい。LM Studioは`http://localhost:1234/v1`でOpenAI互換エンドポイント（`/v1/chat/completions`、`/v1/embeddings`、`/v1/models`、`/v1/responses`など）を提供します。Developerタブを開いて「Start server」をオンにするか、`lms server start`を実行します。Ollamaと同じPythonまたはNode.jsのコードが使え、変わるのはポートだけです。"
          },
          {
            "q": "複数のモデルを同時に呼び出せますか？",
            "a": "Ollamaに読み込まれていれば可能です。ただし2つのモデルを同時に実行するとVRAM使用量が約2倍になります。"
          },
          {
            "q": "APIは認証されていますか？",
            "a": "既定では認証されていません。Ollamaのローカルサーバーはapi_keyの値を無視するため、ポートに到達できる人は誰でも使えます。LM Studioは認証が既定でオフで、APIトークンを必須にできます（Server Settings）。vLLMとllama-serverは`--api-key`オプションに対応しています。いずれかをlocalhost以外に公開する場合は、認証付きのリバースプロキシを前段に置いてください。"
          },
          {
            "q": "OllamaのOpenAI APIでストリーミングを使う方法は？",
            "a": "OpenAIライブラリの呼び出しでstream=Trueを設定します。Ollamaは各tokenのSSEを返します。Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)。"
          },
          {
            "q": "OllamaはAPIを通じたFunction Callingに対応していますか？",
            "a": "はい。Ollamaライブラリで「tools」の機能タグが付いたモデル（例：`qwen3:8b`）が対象です。OpenAIと同様に`tools=[...]`を渡します。Ollamaの互換性ドキュメントでは、chat completionsでtoolsは対応、`tool_choice`は非対応とされています。小さいモデルは不正な引数を返すことがあるため、関数を実行する前に検証してください。"
          },
          {
            "q": "MCPとは何で、OpenAI互換APIとどう関係しますか？",
            "a": "MCP（Model Context Protocol）は、ツールやデータソースをAIアプリケーションにつなぐ別個のオープンなプロトコルです。OpenAI互換エンドポイントを置き換えるものではありません。MCP対応クライアントは、見つけたツールを`tools`定義としてローカルモデルに渡せるため、このページのFunction Callingの例はそのまま使えます。単純な連携であればFunction Callingだけで十分です。"
          },
          {
            "q": "Ollamaの/api/generateと/v1/chat/completionsの違いは？",
            "a": "/api/generateはOllama独自の1ターンエンドポイント。/v1/chat/completionsはOpenAI互換のマルチターンエンドポイント。新しいプロジェクトでは/v1/chat/completionsを使用してください。"
          },
          {
            "q": "vLLMをOpenAI互換APIとして使えますか？",
            "a": "はい。`vllm serve Qwen/Qwen3-8B`で起動すると、既定でhttp://localhost:8000/v1にOpenAI互換エンドポイント（`/v1/chat/completions`、`/v1/completions`、`/v1/embeddings`、`/v1/responses`、`/v1/models`）を提供します。Ollamaと同じクライアントコードに、起動したモデル名を指定して使います。GPUを推奨します。"
          },
          {
            "q": "Node.jsのopenaiパッケージでOllama APIを使う方法は？",
            "a": "openaiからOpenAIをインポートし、コンストラクターでbaseURL: \"http://localhost:11434/v1\"とapiKey: \"ollama\"を設定して、OpenAI APIと同様にclient.chat.completions.create()を呼び出します。変えるのはbase_urlとapi_keyで、非対応の機能は出典内の互換性に関する記載で確認してください。"
          },
          {
            "q": "同じコードベースでOllamaとOpenAIを切り替えるには？",
            "a": "環境変数を使用します：USE_LOCAL=trueでOllama（base_url localhost:11434/v1、api_key \"ollama\"）、USE_LOCAL=falseでOpenAI。Python OpenAIライブラリはbase_urlをコンストラクタ引数として受け付けます。"
          },
          {
            "q": "OpenAI互換APIはLangChainで使えますか？",
            "a": "はい。ChatOpenAIにbase_url=\"http://localhost:11434/v1\"とapi_key=\"ollama\"を設定します。基本的なチャット、ストリーミング、埋め込みの呼び出しは、多くの場合この変更だけで動作します。ツール呼び出し、構造化出力、その他のパラメータはモデルとサーバーに依存するため、ご自身のチェーンで試してください。LangChainにはOllama固有の機能向けにChatOllamaクラスもあります。"
          },
          {
            "q": "llama.cppのllama-serverをOpenAI互換APIとして使うには？",
            "a": "`llama-server -m model.gguf --port 8080`を実行し、base_urlを`http://localhost:8080/v1`、api_keyを任意のダミー値に設定します。キーを必須にしたい場合は、llama.cppのサーバードキュメントに`--api-key`オプションの記載があります。"
          },
          {
            "q": "OllamaやLM StudioのローカルモデルをAiderで使うには？",
            "a": "環境変数`OPENAI_API_BASE`と`OPENAI_API_KEY`（または同等のCLIフラグ）を、http://localhost:11434/v1（Ollama）またはhttp://localhost:1234/v1（LM Studio）と任意の文字列に設定します。Aiderには独自のプロバイダープレフィックスによるOllama対応もあります。現在の方法はAiderのドキュメントを確認してください。AiderはGitHubで2026年5月22日以降更新がないため、ご利用の環境で動作するか確認してください。"
          },
          {
            "q": "ClineやRoo CodeでLM StudioやOllamaのローカルモデルを使えますか？",
            "a": "はい。どちらのVS Code拡張にも設定に「OpenAI Compatible」オプションがあります。Base URLにhttp://localhost:11434/v1（Ollama）またはhttp://localhost:1234/v1（LM Studio）、APIキーに任意の文字列、モデル名に正確な名前を入力します。Roo CodeはClineのフォークで、GitHubリポジトリはアーカイブ済みです（最終更新2026年5月15日）。Clineの最終更新は2026年12月11日です。"
          },
          {
            "q": "LM StudioをローカルのOpenAI APIサーバーとして設定するには？",
            "a": "LM Studioを開き、モデルをダウンロードして読み込み、Developerタブで「Start server」をオンにします（または`lms server start`を実行）。サーバーはhttp://localhost:1234/v1で応答します。SDKをインストールし（`pip install openai`）、`client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")`のあとOpenAIと同様に`client.chat.completions.create()`を呼び出します。認証を有効にした場合は、APIトークンをキーとして使ってください。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) -- APIを公開するためのOllamaセットアップ。",
          "[Ollama vs LM Studio](/ja/local-llms/ollama-vs-lm-studio) -- 両方ともOpenAI互換APIを公開しています。",
          "[コーディングワークフロー向けローカルLLM](/ja/local-llms/local-llms-for-coding-workflows) -- Aider・Cline等のAIコーディングツールをローカルモデルで使う方法。",
          "[ベストなローカルLLMフロントエンド](/ja/local-llms/best-local-llm-frontends) -- このAPIを内部で使用するUI。",
          "[VS Code・CursorでのローカルLLM](/ja/local-llms/local-llms-with-vscode-cursor) -- このAPIを使用するコードエディタ。",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- このAPIを公開する異なるバックエンド。",
          "[ローカルLLM開発者スタック](/ja/local-llms/local-llm-developer-stack) -- API互換性設定を超えた完全な3層スタック。",
          "[Headless Local LLMs: UIなしでモデルを実行する (2026)](/ja/local-llms/headless-local-llms) -- ヘッドレスローカルLLMデプロイメント"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "参考資料",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (ドキュメント); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (リリース 2026年12月5日); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (ドキュメント); [changelog](https://lmstudio.ai/changelog) (2026年12月9日)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (ドキュメント); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (リリース 2026年12月8日)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (ドキュメント); [releases](https://github.com/ggml-org/llama.cpp/releases) (2026年12月4日)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (2026年12月11日); Aider: [repository](https://github.com/Aider-AI/aider) (2026年5月22日); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (2026年5月15日)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LM Studio・Ollama・vLLM・llama.cppのOpenAI互換API：Python、Node.js、Aider、Cline、Roo Code（2026）",
      "description": "LM Studio(1234)、Ollama(11434)、vLLM(8000)、llama-server(8080)でOpenAI SDKを使う方法。エンドポイント、Python、Node.js、ストリーミング、コーディングツール設定。",
      "url": "https://www.promptquorum.com/ja/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "ローカルLLM推論"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "OpenAI Pythonライブラリ"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "audience": {
        "@type": "Audience",
        "audienceType": "一般的なPCで初めてローカルLLMを動かす初心者"
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "OllamaでOpenAIのコードを変更する必要がありますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不要です。`base_url=\"http://localhost:11434/v1\"`と`api_key=\"ollama\"`を設定するだけ。他はすべてそのままで動作します。"
          }
        },
        {
          "@type": "Question",
          "name": "ネットワーク上の別のコンピューターからAPIを使用できますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。デフォルトではOllamaはlocalhostのみ。`OLLAMA_HOST=0.0.0.0:11434`を設定してから起動し、コードを`http://<マシンIP>:11434/v1`に向けてください。本番環境ではファイアウォールを設定してください。"
          }
        },
        {
          "@type": "Question",
          "name": "LM StudioにはOpenAI互換APIがありますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。LM Studioは`http://localhost:1234/v1`でOpenAI互換エンドポイント（`/v1/chat/completions`、`/v1/embeddings`、`/v1/models`、`/v1/responses`など）を提供します。Developerタブを開いて「Start server」をオンにするか、`lms server start`を実行します。Ollamaと同じPythonまたはNode.jsのコードが使え、変わるのはポートだけです。"
          }
        },
        {
          "@type": "Question",
          "name": "複数のモデルを同時に呼び出せますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollamaに読み込まれていれば可能です。ただし2つのモデルを同時に実行するとVRAM使用量が約2倍になります。"
          }
        },
        {
          "@type": "Question",
          "name": "APIは認証されていますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "既定では認証されていません。Ollamaのローカルサーバーはapi_keyの値を無視するため、ポートに到達できる人は誰でも使えます。LM Studioは認証が既定でオフで、APIトークンを必須にできます（Server Settings）。vLLMとllama-serverは`--api-key`オプションに対応しています。いずれかをlocalhost以外に公開する場合は、認証付きのリバースプロキシを前段に置いてください。"
          }
        },
        {
          "@type": "Question",
          "name": "OllamaのOpenAI APIでストリーミングを使う方法は？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "OpenAIライブラリの呼び出しでstream=Trueを設定します。Ollamaは各tokenのSSEを返します。Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)。"
          }
        },
        {
          "@type": "Question",
          "name": "OllamaはAPIを通じたFunction Callingに対応していますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。Ollamaライブラリで「tools」の機能タグが付いたモデル（例：`qwen3:8b`）が対象です。OpenAIと同様に`tools=[...]`を渡します。Ollamaの互換性ドキュメントでは、chat completionsでtoolsは対応、`tool_choice`は非対応とされています。小さいモデルは不正な引数を返すことがあるため、関数を実行する前に検証してください。"
          }
        },
        {
          "@type": "Question",
          "name": "MCPとは何で、OpenAI互換APIとどう関係しますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP（Model Context Protocol）は、ツールやデータソースをAIアプリケーションにつなぐ別個のオープンなプロトコルです。OpenAI互換エンドポイントを置き換えるものではありません。MCP対応クライアントは、見つけたツールを`tools`定義としてローカルモデルに渡せるため、このページのFunction Callingの例はそのまま使えます。単純な連携であればFunction Callingだけで十分です。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollamaの/api/generateと/v1/chat/completionsの違いは？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generateはOllama独自の1ターンエンドポイント。/v1/chat/completionsはOpenAI互換のマルチターンエンドポイント。新しいプロジェクトでは/v1/chat/completionsを使用してください。"
          }
        },
        {
          "@type": "Question",
          "name": "vLLMをOpenAI互換APIとして使えますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。`vllm serve Qwen/Qwen3-8B`で起動すると、既定でhttp://localhost:8000/v1にOpenAI互換エンドポイント（`/v1/chat/completions`、`/v1/completions`、`/v1/embeddings`、`/v1/responses`、`/v1/models`）を提供します。Ollamaと同じクライアントコードに、起動したモデル名を指定して使います。GPUを推奨します。"
          }
        },
        {
          "@type": "Question",
          "name": "Node.jsのopenaiパッケージでOllama APIを使う方法は？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "openaiからOpenAIをインポートし、コンストラクターでbaseURL: \"http://localhost:11434/v1\"とapiKey: \"ollama\"を設定して、OpenAI APIと同様にclient.chat.completions.create()を呼び出します。変えるのはbase_urlとapi_keyで、非対応の機能は出典内の互換性に関する記載で確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "同じコードベースでOllamaとOpenAIを切り替えるには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "環境変数を使用します：USE_LOCAL=trueでOllama（base_url localhost:11434/v1、api_key \"ollama\"）、USE_LOCAL=falseでOpenAI。Python OpenAIライブラリはbase_urlをコンストラクタ引数として受け付けます。"
          }
        },
        {
          "@type": "Question",
          "name": "OpenAI互換APIはLangChainで使えますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。ChatOpenAIにbase_url=\"http://localhost:11434/v1\"とapi_key=\"ollama\"を設定します。基本的なチャット、ストリーミング、埋め込みの呼び出しは、多くの場合この変更だけで動作します。ツール呼び出し、構造化出力、その他のパラメータはモデルとサーバーに依存するため、ご自身のチェーンで試してください。LangChainにはOllama固有の機能向けにChatOllamaクラスもあります。"
          }
        },
        {
          "@type": "Question",
          "name": "llama.cppのllama-serverをOpenAI互換APIとして使うには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "`llama-server -m model.gguf --port 8080`を実行し、base_urlを`http://localhost:8080/v1`、api_keyを任意のダミー値に設定します。キーを必須にしたい場合は、llama.cppのサーバードキュメントに`--api-key`オプションの記載があります。"
          }
        },
        {
          "@type": "Question",
          "name": "OllamaやLM StudioのローカルモデルをAiderで使うには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "環境変数`OPENAI_API_BASE`と`OPENAI_API_KEY`（または同等のCLIフラグ）を、http://localhost:11434/v1（Ollama）またはhttp://localhost:1234/v1（LM Studio）と任意の文字列に設定します。Aiderには独自のプロバイダープレフィックスによるOllama対応もあります。現在の方法はAiderのドキュメントを確認してください。AiderはGitHubで2026年5月22日以降更新がないため、ご利用の環境で動作するか確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "ClineやRoo CodeでLM StudioやOllamaのローカルモデルを使えますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "はい。どちらのVS Code拡張にも設定に「OpenAI Compatible」オプションがあります。Base URLにhttp://localhost:11434/v1（Ollama）またはhttp://localhost:1234/v1（LM Studio）、APIキーに任意の文字列、モデル名に正確な名前を入力します。Roo CodeはClineのフォークで、GitHubリポジトリはアーカイブ済みです（最終更新2026年5月15日）。Clineの最終更新は2026年12月11日です。"
          }
        },
        {
          "@type": "Question",
          "name": "LM StudioをローカルのOpenAI APIサーバーとして設定するには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LM Studioを開き、モデルをダウンロードして読み込み、Developerタブで「Start server」をオンにします（または`lms server start`を実行）。サーバーはhttp://localhost:1234/v1で応答します。SDKをインストールし（`pip install openai`）、`client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")`のあとOpenAIと同様に`client.chat.completions.create()`を呼び出します。認証を有効にした場合は、APIトークンをキーとして使ってください。"
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "LM StudioまたはOllamaでOpenAI互換APIを使う方法",
      "description": "OpenAI SDKを使ってPythonまたはNode.jsをLM Studio（localhost:1234）またはOllama（localhost:11434）に接続します。",
      "step": [
        {
          "@type": "HowToStep",
          "name": "OpenAI SDKのインストール",
          "text": "pip install openai（Python）またはnpm install openai（Node.js）を実行。プラットフォーム固有のパッケージは不要です。"
        },
        {
          "@type": "HowToStep",
          "name": "LM StudioまたはOllamaを起動",
          "text": "LM Studioの場合：モデルを読み込み、Developerタブでサーバーを起動します（ポート1234）。Ollamaの場合：ollama serveを実行します（ポート11434）。どちらもそれぞれのポートで待ち受けます。"
        },
        {
          "@type": "HowToStep",
          "name": "base_urlとapi_keyの設定",
          "text": "LM Studio：base_url=\"http://localhost:1234/v1\"、api_key=\"lm-studio\"。Ollama：base_url=\"http://localhost:11434/v1\"、api_key=\"ollama\"。"
        },
        {
          "@type": "HowToStep",
          "name": "chat.completions.createを呼び出す",
          "text": "client.chat.completions.create(model=\"モデル名\", messages=[...])を使用 -- OpenAI APIと同じ呼び出し構造です。モデル名はLM Studioに表示されているものまたはollamaにインストールされているものを使用してください。"
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "ローカルLLMのOpenAI互換APIポート：LM Studio、Ollama、vLLM、llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Developerタブまたはlms server startで起動。GUIでのモデル管理。GPU不要。OpenAI互換API"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- ollama serveで起動；スクリプト・自動化に最適；GPU不要；OpenAI互換API"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- vllm serve <model>で起動。GPU推奨。高スループットの本番用途"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- llama-server -m model.gguf --port 8080で起動。GGUFモデル向けの軽量C++サーバー"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Chat Completionsエンドポイント",
          "description": "POST /v1/chat/completions -- LM Studio、Ollama、vLLM、llama-serverで共通のエンドポイントパス。同等のクライアントコードが4つすべてで動作"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "以下のスライドは、OpenAI互換APIの標準、Ollamaエンドポイントのセットアップ、3ステップのPythonおよびNode.js統合、ストリーミング、Function Calling、地域コンプライアンス（EU GDPR・日本APPI・中国CAC）を解説します。ローカルLLM API統合リファレンスカードとしてPDFをダウンロード。",
    "leadAnswerBlock": "**LM Studio、Ollama、vLLM、llama.cppのllama-serverは、localhost上でOpenAI形式のRESTエンドポイントを提供します。公式のOpenAI SDK（PythonまたはNode.js）でローカルモデルを使うには、base_urlをローカルサーバー（Ollamaの場合はhttp://localhost:11434/v1）に設定し、api_keyにダミーの値を渡します。**",
    "audience": "一般的なPCで初めてローカルLLMを動かす初心者"
  },
  "zh": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "工具与接口",
    "title": "LM Studio、Ollama、vLLM 与 llama.cpp 的 OpenAI 兼容 API：Python、Node.js、Aider、Cline 与 Roo Code（2026）",
    "seoTitle": "LM Studio 与 Ollama 的 OpenAI 兼容 API 指南（2026）",
    "intro": "LM Studio（localhost:1234）、Ollama（localhost:11434）、vLLM（localhost:8000）以及 llama.cpp 的 llama-server（使用 --port 8080 启动时为 localhost:8080）都提供 OpenAI 格式的 REST 端点。本页列出各项目在文档中说明的端点，并给出可运行的 Python 和 Node.js 示例。使用 Python 或 Node.js 的 OpenAI SDK 时，把 base_url 指向本地服务器，并传入一个占位的 api_key。Aider、Cline、Roo Code 等编程工具使用同一个 Base URL。各服务器之间的差异（支持的端点、身份验证、工具调用）按工具逐项列出，依据各项目的文档。",
    "metaDescription": "在 LM Studio(1234)、Ollama(11434)、vLLM(8000) 和 llama-server(8080) 上使用 OpenAI SDK：端点、Python、Node.js、流式传输与编程工具配置。",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-zh.webp",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-13",
    "readTime": "阅读约11分钟",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "OpenAI兼容API",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "快速要点",
        "anchor": "#quick-facts"
      },
      {
        "label": "什么是OpenAI兼容性？",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Ollama API端点",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python：使用官方OpenAI库",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js：OpenAI SDK",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio：OpenAI兼容服务器",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript：浏览器端使用",
        "anchor": "#javascript-browser"
      },
      {
        "label": "进阶：流式响应",
        "anchor": "#streaming-responses"
      },
      {
        "label": "进阶：函数调用",
        "anchor": "#function-calling"
      },
      {
        "label": "配置Aider、Cline与Roo Code",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "各地区本地LLM OpenAI API",
        "anchor": "#regional-context"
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
        "label": "相关阅读",
        "anchor": "#related-reading"
      },
      {
        "label": "参考资料",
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
            "text": "LM Studio、Ollama、vLLM 和 llama-server 都在 localhost 上提供 OpenAI 兼容的 REST API，因此为 OpenAI SDK（Python 或 Node.js）编写的代码通常只需更换 base_url 并传入占位 api_key，就能与本地模型通信。"
          },
          {
            "type": "plain-terms",
            "text": "如果你已有调用 OpenAI API 的代码，可以改为让它指向自己电脑上运行的程序。你只需更改地址（base_url）和密钥，请求与响应的格式保持不变。每个服务器只支持 API 的一部分，请在其文档中确认你用到的参数是否在内。"
          }
        ],
        "items": [
          "Ollama 在 `http://localhost:11434/v1` 提供 OpenAI 风格的端点：chat completions、completions、models、embeddings 和 responses（仅无状态）。",
          "在 OpenAI Python 库中设置 `base_url=\"http://localhost:11434/v1\"` 和任意占位 `api_key`；Ollama 会忽略该密钥。",
          "同样的方式适用于 Node.js，也适用于 LM Studio（端口 1234）、vLLM（端口 8000）和 llama-server（使用 `--port 8080` 启动时为端口 8080）。",
          "兼容性是部分的：各项目都会说明自己不支持的字段（例如 Ollama 不支持 `tool_choice` 和 logprobs），请测试你依赖的参数。",
          "这些服务器都有流式传输和工具调用的文档；工具调用还取决于所加载的模型。",
          "Aider、Cline 和 Roo Code 都接受同一个 Base URL。Aider 自 2026年5月22日 起没有更新，Roo Code 的仓库已归档，使用前请先核实。"
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ 快速要点",
        "content": [
          "**Ollama API：** `http://localhost:11434/v1` -- chat completions、completions、embeddings、models 和 responses（不支持有状态 responses）。最新版本 v0.40.22，2026年12月5日。",
          "**LM Studio API：** `http://localhost:1234/v1` -- chat completions、completions、embeddings、models 和 responses。最新更新日志条目：2026年12月9日。",
          "**vLLM API：** `http://localhost:8000/v1` -- 用 `vllm serve <model>` 启动。最新版本 v0.35.0，2026年12月8日。",
          "**llama.cpp API：** `http://localhost:8080/v1` -- 用 `llama-server -m model.gguf --port 8080` 启动。最新版本：2026年12月4日。",
          "**代码改动：** 两行 -- `base_url` 和 `api_key`。服务器不支持的参数仍可能需要额外修改。",
          "**AI 编程工具：** Aider、Cline 和 Roo Code 使用同一个 base_url。最近更新：Cline 2026年12月11日，Aider 2026年5月22日（已停更），Roo Code 2026年5月15日（仓库已归档）。",
          "**身份验证：** Ollama 忽略密钥；LM Studio 的身份验证默认关闭；vLLM 和 llama-server 支持 `--api-key`。若要在 localhost 之外提供服务，请在前面加带身份验证的反向代理。",
          "**代码示例所用模型：** Qwen3 8B（`qwen3:8b`，下载 5.2 GB，据 Ollama 库支持工具）或 Llama 3.2 3B（`llama3.2:3b`，约 2.0 GB）。"
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "什么是OpenAI兼容API？",
        "content": [
          "**OpenAI兼容意味着API端点以与OpenAI API相同的格式返回响应。** 只需将URL指向本地，任何为OpenAI构建的库或工具都能与本地模型配合使用。了解[Ollama vs LM Studio](/zh/local-llms/ollama-vs-lm-studio)如何实现此标准。",
          "OpenAI Python库发送如下请求：",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "对于受支持的端点，Ollama 的 API 在 `localhost:11434/v1/chat/completions` 接受相同形式的请求（请参阅来源中的兼容性说明），并以 OpenAI 格式返回响应：",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "由于格式共享，您无需学习新API或重写大部分代码。",
          "---",
          "🔍 **你知道吗？** OpenAI API 格式被广泛模仿。Ollama、LM Studio、vLLM 和 llama.cpp 都在文档中说明了 OpenAI 兼容端点，Anthropic 和 Google 也提供兼容层。Anthropic 表示其兼容层主要用于测试和比较模型能力，对大多数用例而言并不是长期或可用于生产的方案（[来源](https://platform.claude.com/docs/en/api/openai-sdk)）；Google 表示其对 OpenAI 库的支持仍处于测试阶段（[来源](https://aistudio.google.com/docs/openai)）。每种实现都只覆盖该格式的一部分，请测试你依赖的参数。"
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-zh.webp",
        "imageCaption": "从OpenAI切换到Ollama只需修改2行——base_url和api_key——其他所有代码保持不变。"
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "Ollama的API端点是什么？",
        "content": "**运行`ollama serve`时，Ollama在`http://localhost:11434`启动REST API。** OpenAI兼容端点如下：",
        "rows": [
          {
            "端点类型": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "说明": "对应OpenAI的`/chat/completions`"
          },
          {
            "端点类型": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "说明": "对应OpenAI的`/completions`"
          },
          {
            "端点类型": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "说明": "将文本转换为向量"
          },
          {
            "端点类型": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "说明": "列出可用模型"
          },
          {
            "端点类型": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "说明": "仅无状态（不支持 previous_response_id）"
          }
        ],
        "columns": [
          "端点类型",
          "URL",
          "说明"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-zh.webp",
        "imageCaption": "Ollama 在你自己的机器上接收 OpenAI 格式的请求并在本地执行推理，响应以相同的 OpenAI 兼容格式返回。请求发送到本地服务器；下载模型仍然需要联网。"
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "如何在Python中使用Ollama API（OpenAI库）？",
        "content": "**安装OpenAI库并将其指向localhost即可。**",
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "如何在Node.js中使用Ollama API？",
        "content": "**安装OpenAI SDK并将其连接到本地Ollama实例。**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "如何使用LM Studio的OpenAI兼容服务器（localhost:1234）？",
        "content": [
          "**LM Studio 在 `http://localhost:1234/v1` 提供 OpenAI 兼容端点。** 下载一个模型，打开 Developer 标签页并打开“Start server”（或在终端运行 `lms server start`）。LM Studio 在文档中列出 `/v1/models`、`/v1/chat/completions`、`/v1/completions`、`/v1/embeddings` 和 `/v1/responses`。身份验证默认关闭；如果在 Server Settings 中打开，每个请求都需要以 `Authorization: Bearer <token>` 发送 API 令牌，占位密钥将不再有效。",
          "同样的 Python 和 Node.js 代码也适用于 LM Studio -- 只需更改端口。vLLM 用 `vllm serve Qwen/Qwen3-8B` 启动（端口 8000），llama.cpp 用 `llama-server -m model.gguf --port 8080` 启动（端口 8080）。LM Studio 适合想以图形界面浏览模型的用户；Ollama 常用于脚本和自动化。"
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "平台": "[LM Studio](https://lmstudio.ai)",
            "端口": "localhost:1234",
            "最适用途": "GUI用户，可视化模型管理",
            "需要GPU": "否（CPU可运行）",
            "最近更新": "2026年12月9日"
          },
          {
            "平台": "[Ollama](https://ollama.com)",
            "端口": "localhost:11434",
            "最适用途": "脚本、自动化、生产环境",
            "需要GPU": "否（CPU可运行）",
            "最近更新": "v0.40.22 · 2026年12月5日"
          },
          {
            "平台": "[vLLM](https://github.com/vllm-project/vllm)",
            "端口": "localhost:8000",
            "最适用途": "多GPU、高吞吐量服务器",
            "需要GPU": "推荐",
            "最近更新": "v0.35.0 · 2026年12月8日"
          },
          {
            "平台": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "端口": "localhost:8080 (--port 8080)",
            "最适用途": "轻量 C++ 服务器，GGUF 模型",
            "需要GPU": "否（CPU可运行）",
            "最近更新": "2026年12月4日"
          }
        ],
        "columns": [
          "平台",
          "端口",
          "最适用途",
          "需要GPU",
          "最近更新"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "如何从浏览器端JavaScript调用Ollama API？",
        "content": [
          "**从浏览器端JavaScript调用Ollama需要浏览器和服务器在同一台机器上（或允许CORS）。** 出于安全原因，对localhost的浏览器请求仅在JavaScript也从localhost提供时才有效。查看[最佳本地LLM界面](/zh/local-llms/best-local-llm-frontends)了解处理此问题的浏览器就绪UI。",
          "如需从不同IP的浏览器调用Ollama，请设置CORS代理或使用服务器端中间件。"
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "如何逐token流式传输响应？",
        "content": "**流式传输让您可以在响应生成时逐token显示，而无需等待完整响应。** 流式传输可通过OpenAI兼容API与所有本地模型配合使用。",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "本地模型可以调用函数吗？",
        "content": [
          "**是的，函数调用通过OpenAI API在本地模型上可用。** 您定义函数schema，模型可以返回传递给函数的参数。这使[最佳本地LLM编程助手](/zh/local-llms/best-local-llms-for-coding)能够集成到您的工具生态系统中。",
          "工具调用取决于模型和服务器。Ollama 库用“tools”能力标签标出支持工具的模型（例如 [ollama.com/library/qwen3](https://ollama.com/library/qwen3) 上的 `qwen3:8b`）；请检查你所拉取模型的标签。小模型可能返回格式错误的参数，因此在执行函数之前请先验证 JSON。vLLM 的工具调用需要启动选项 `--enable-auto-tool-choice` 和 `--tool-call-parser`，请参阅其文档。",
          "Model Context Protocol（MCP）是另一个用于把工具接入 AI 应用的开放协议。它不会改变本页的端点：支持 MCP 的客户端可以把发现的工具作为 `tools` 定义传给 OpenAI 兼容服务器背后的模型，因此下面的示例依然适用。",
          "与OpenAI兼容的API接受与云版本相同的提示词格式——系统消息、用户消息和结构化输出。完整的[提示词工程技术](https://www.promptquorum.com/prompt-engineering)库直接适用于本地API调用。"
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "如何将Aider、Cline或Roo Code连接到本地模型？",
        "content": [
          "⚠️ **警告：** Aider 在 GitHub 上自 2026年5月22日 起没有更新（最新版本 v0.86.0，2025年8月9日），Roo Code 仓库已归档（最近更新 2026年5月15日）。两者都可能已无人维护 -- 使用前请先核实。Cline 最近一次更新是 2026年12月11日。",
          "**将Aider、Cline或Roo Code指向本文档中使用的同一个OpenAI兼容base_url——Ollama为`http://localhost:11434/v1`，LM Studio为`http://localhost:1234/v1`——API密钥可使用任意字符串。** 这三款工具都提供专为此场景设计的通用\"OpenAI Compatible\"提供商模式。",
          "Cline和Roo Code（Cline的分支）采用相同的配置模式：在VS Code中打开扩展设置，选择OpenAI Compatible API提供商，输入Base URL和任意API密钥，然后输入`ollama list`或LM Studio模型浏览器中显示的确切模型名称。",
          "Aider通过相同的OpenAI兼容层连接，使用`OPENAI_API_BASE`和`OPENAI_API_KEY`环境变量（或对应的命令行参数）指向本地服务器。Aider还通过自己的提供商前缀提供原生Ollama支持——具体参数名称在不同版本间可能变化，请以Aider官方文档中当前推荐的方法为准。",
          "如果你希望开发期间零 API 费用、代码留在自己的机器上，或想在切换到云端模型之前测试提示词，可以让这些工具搭配本地模型。对于小型本地模型无法可靠处理的长上下文推理，请使用云端模型，或使用适合你硬件的更大本地模型。"
        ],
        "rows": [
          {
            "工具": "[Cline](https://cline.bot)",
            "配置位置": "VS Code扩展设置 → API Provider → OpenAI Compatible",
            "本地Base URL": "http://localhost:11434/v1（Ollama）或:1234/v1（LM Studio）",
            "最近更新": "2026年12月11日"
          },
          {
            "工具": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "配置位置": "VS Code扩展设置 → API Provider（与Cline相同模式）",
            "本地Base URL": "http://localhost:11434/v1（Ollama）或:1234/v1（LM Studio）",
            "最近更新": "已归档 · 2026年5月15日"
          },
          {
            "工具": "[Aider](https://aider.chat)",
            "配置位置": "OPENAI_API_BASE / OPENAI_API_KEY 环境变量或CLI参数",
            "本地Base URL": "http://localhost:11434/v1（Ollama）或:1234/v1（LM Studio）",
            "最近更新": "2026年5月22日 (已停更)"
          }
        ],
        "columns": [
          "工具",
          "配置位置",
          "本地Base URL",
          "最近更新"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "各地区本地LLM OpenAI API",
        "content": [
          "**欧盟 / GDPR：** 模型在你自己的机器上运行时，提示词发送到该机器上的进程而不是云端 API，从而减少与第三方共享的个人数据（属于 GDPR 第 5 条数据最小化的一项措施）。这本身并不意味着部署符合 GDPR：目的、法律依据、日志和访问控制仍然适用。如果你为欧盟客户构建 AI 系统，请另行核对欧盟《人工智能法》的时间表；本页不涉及。",
          "**日本 / APPI：** 把个人数据发送给云服务商是否构成日本《个人信息保护法》下的向第三方提供或跨境提供，取决于合同和具体事实。在你自己运营的机器上处理可以省去这一发送环节，但你对所持数据的义务依然存在。速度取决于你的硬件，请在自己的机器上实测 Qwen3 8B（据 Ollama 库下载 5.2 GB）。",
          "**中国 / 数据规则：** 中国关于个人信息和数据出境的规则（《个人信息保护法》《数据安全法》《网络安全法》）在数据离开境内时可能适用。在自己网络内的机器上做推理，意味着提示词不会发送到境外 API。具体部署是否满足本地化要求属于法律问题，本页不作回答。",
          "本节为一般性信息，不构成法律意见。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "使用本地LLM OpenAI API有哪些常见错误？",
        "items": [
          "**把占位密钥当成保护。** Ollama 会忽略 api_key 的值，LM Studio 在身份验证关闭时也会忽略，因此占位密钥起不到任何保护作用：能访问该端口的人都可以使用这个服务器。如果你打开了 LM Studio 的身份验证，或用 `--api-key` 启动 vLLM 或 llama-server，就必须发送真实的密钥或令牌。",
          "**没意识到模型名称很重要。** 如果您用`model=\"gpt-4\"`调用但Ollama只有`llama3.2:3b`，请求将失败。使用`ollama list`中的确切模型名称。",
          "**认为Ollama需要联网。** 模型拉取完成后，本地API不需要联网。但如果您的Python代码默认尝试连接OpenAI服务器，它会失败。请始终明确设置`base_url`。",
          "**浏览器CORS错误。** 从浏览器端脚本调用Ollama出现CORS错误时，表示浏览器出于安全原因阻止了请求。参见[VS Code和Cursor使用本地LLM](/zh/local-llms/local-llms-with-vscode-cursor)了解基于编辑器的解决方案。",
          "**期望流式传输时未设置stream=True。** 如需逐token响应，必须显式设置`stream=True`。默认情况下等待完整响应。",
          "**认为完全不存在身份验证。** Ollama通常在无身份验证的情况下启动，默认绑定到localhost。如果要将其暴露到localhost之外，请添加反向代理和身份验证——vLLM支持API密钥认证，LM Studio也可以配置为公开访问。",
          "**什么都用 3B 模型。** 许多教程使用 Llama 3.2 3B，因为它只需下载约 2.0 GB。如果硬件允许，可以用相同的 API 代码试试 `qwen3:8b`（下载 5.2 GB）。3B 模型主要用于测试 API 集成。",
          "---",
          "⚠️ **警告：** Ollama的API默认没有任何身份验证。如果将其暴露到网络（`OLLAMA_HOST=0.0.0.0`），该网络上的任何人都可以发送请求、加载模型并消耗GPU资源。对于多用户或生产环境，请在Ollama前面部署带身份验证的反向代理（nginx、Caddy等）——切勿将11434端口直接暴露到互联网。"
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "关于本地LLM API的常见问题",
        "faqs": [
          {
            "q": "使用Ollama需要修改OpenAI代码吗？",
            "a": "不需要。设置`base_url=\"http://localhost:11434/v1\"`和`api_key=\"ollama\"`。其他一切保持不变。"
          },
          {
            "q": "可以从网络上的另一台计算机使用API吗？",
            "a": "可以。默认情况下Ollama仅监听localhost。设置`OLLAMA_HOST=0.0.0.0:11434`后启动Ollama，将代码指向`http://<机器IP>:11434/v1`。生产环境请配置防火墙。"
          },
          {
            "q": "LM Studio 有 OpenAI 兼容 API 吗？",
            "a": "有。LM Studio 在 `http://localhost:1234/v1` 提供 OpenAI 兼容端点（包括 `/v1/chat/completions`、`/v1/embeddings`、`/v1/models` 和 `/v1/responses`）。打开 Developer 标签页并打开“Start server”，或运行 `lms server start`。使用与 Ollama 相同的 Python 或 Node.js 代码 -- 只需更改端口。"
          },
          {
            "q": "可以同时调用多个模型吗？",
            "a": "如果模型已加载到Ollama，可以。同时运行两个模型会使VRAM使用量翻倍，需要足够的GPU内存。"
          },
          {
            "q": "API 需要认证吗？",
            "a": "默认不需要。Ollama 的本地服务器会忽略 api_key 的值，因此能访问该端口的人都可以使用。LM Studio 的身份验证默认关闭，可以要求使用 API 令牌（Server Settings）；vLLM 和 llama-server 支持 `--api-key` 选项。如果要在 localhost 之外开放其中任何一个，请在前面加带身份验证的反向代理。"
          },
          {
            "q": "如何使用Ollama OpenAI API进行流式传输？",
            "a": "在OpenAI库调用中设置stream=True。Ollama为每个token返回server-sent events（SSE）。Python示例：for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)。"
          },
          {
            "q": "Ollama 是否通过 API 支持函数调用？",
            "a": "支持，适用于在 Ollama 库中带有“tools”能力标签的模型（例如 `qwen3:8b`）。像使用 OpenAI 一样传入 `tools=[...]`。Ollama 的兼容性文档指出，chat completions 支持 tools，但不支持 `tool_choice`。小模型可能返回格式错误的参数，请在执行函数之前验证。"
          },
          {
            "q": "什么是 MCP？它与 OpenAI 兼容 API 有什么关系？",
            "a": "MCP（Model Context Protocol）是另一个用于把工具和数据源接入 AI 应用的开放协议。它不会取代 OpenAI 兼容端点：支持 MCP 的客户端可以把发现的工具作为 `tools` 定义传给本地模型，因此本页的函数调用示例依然适用。对于简单的集成，直接使用函数调用就足够了。"
          },
          {
            "q": "Ollama /api/generate与/v1/chat/completions有什么区别？",
            "a": "/api/generate是Ollama原生的单轮端点。/v1/chat/completions是OpenAI兼容的多轮端点。所有新项目请使用/v1/chat/completions。"
          },
          {
            "q": "可以将 vLLM 用作 OpenAI 兼容 API 吗？",
            "a": "可以。用 `vllm serve Qwen/Qwen3-8B` 启动后，它默认在 http://localhost:8000/v1 提供 OpenAI 兼容端点（`/v1/chat/completions`、`/v1/completions`、`/v1/embeddings`、`/v1/responses`、`/v1/models`）。使用与 Ollama 相同的客户端代码，并填入你启动的模型名称。建议使用 GPU。"
          },
          {
            "q": "如何使用Node.js openai包调用Ollama API？",
            "a": "从 openai 导入 OpenAI。在构造函数中设置 baseURL: \"http://localhost:11434/v1\" 和 apiKey: \"ollama\"，然后像使用 OpenAI API 一样调用 client.chat.completions.create()。更改 base_url 和 api_key，并在来源中的兼容性说明里查看不支持的功能。"
          },
          {
            "q": "如何在同一代码库中切换Ollama和OpenAI？",
            "a": "使用环境变量：USE_LOCAL=true时使用Ollama（base_url localhost:11434/v1，api_key \"ollama\"），false时使用OpenAI。无需其他代码更改。"
          },
          {
            "q": "可以在LangChain中使用OpenAI兼容API吗？",
            "a": "可以。使用 ChatOpenAI 并设置 base_url=\"http://localhost:11434/v1\" 和 api_key=\"ollama\"。基本的聊天、流式传输和嵌入调用通常只需这一处更改即可工作；工具调用、结构化输出和其他一些参数取决于模型和服务器，请测试你自己的链。LangChain 还提供专用的 ChatOllama 类，用于 Ollama 特有的功能。"
          },
          {
            "q": "如何把 llama.cpp 的 llama-server 用作 OpenAI 兼容 API？",
            "a": "运行 `llama-server -m model.gguf --port 8080`，然后把 base_url 设为 `http://localhost:8080/v1`，并使用任意占位 api_key。如果想要求密钥，llama.cpp 的服务器文档中列有 `--api-key` 选项。"
          },
          {
            "q": "如何通过 Ollama 或 LM Studio 在 Aider 中使用本地模型？",
            "a": "把环境变量 `OPENAI_API_BASE` 和 `OPENAI_API_KEY`（或对应的命令行参数）设为 http://localhost:11434/v1（Ollama）或 http://localhost:1234/v1（LM Studio），密钥可用任意字符串。Aider 还通过自己的提供商前缀原生支持 Ollama；当前的方法请查看 Aider 文档。Aider 在 GitHub 上自 2026年5月22日 起没有更新，请确认它能在你的环境中正常工作。"
          },
          {
            "q": "Cline 或 Roo Code 可以通过 LM Studio 或 Ollama 使用本地模型吗？",
            "a": "可以。两个 VS Code 扩展的设置中都有“OpenAI Compatible”选项。把 http://localhost:11434/v1（Ollama）或 http://localhost:1234/v1（LM Studio）填为 Base URL，API 密钥用任意字符串，并填写准确的模型名称。Roo Code 是 Cline 的分支，其 GitHub 仓库已归档（最近更新 2026年5月15日），而 Cline 最近一次更新是 2026年12月11日。"
          },
          {
            "q": "如何把 LM Studio 设置为本地 OpenAI API 服务器？",
            "a": "打开 LM Studio，下载并加载一个模型，打开 Developer 标签页并打开“Start server”（或运行 `lms server start`）。服务器在 http://localhost:1234/v1 响应。安装 SDK（`pip install openai`），然后：`client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")`，并像使用 OpenAI 一样调用 `client.chat.completions.create()`。如果启用了身份验证，请把你的 API 令牌用作密钥。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[如何安装Ollama](/zh/local-llms/how-to-install-ollama) -- 设置Ollama以公开API。",
          "[Ollama vs LM Studio](/zh/local-llms/ollama-vs-lm-studio) -- 两者均公开OpenAI兼容API。",
          "[编程工作流的本地LLM](/zh/local-llms/local-llms-for-coding-workflows) -- 在本地模型中使用Aider、Cline等AI编程工具。",
          "[最佳本地LLM界面](/zh/local-llms/best-local-llm-frontends) -- 内部使用此API的UI。",
          "[VS Code和Cursor使用本地LLM](/zh/local-llms/local-llms-with-vscode-cursor) -- 使用此API的代码编辑器。",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- 公开此API的不同后端。",
          "[本地LLM开发者技术栈](/zh/local-llms/local-llm-developer-stack) -- 超越API兼容设置的完整三层技术栈。",
          "[Headless本地LLMs: 无界面运行模型 (2026)](/zh/local-llms/headless-local-llms) -- 无界面本地LLM部署"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "参考资料",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (文档); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (版本 2026年12月5日); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (文档); [changelog](https://lmstudio.ai/changelog) (2026年12月9日)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (文档); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (版本 2026年12月8日)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (文档); [releases](https://github.com/ggml-org/llama.cpp/releases) (2026年12月4日)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (2026年12月11日); Aider: [repository](https://github.com/Aider-AI/aider) (2026年5月22日); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (2026年5月15日)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LM Studio、Ollama、vLLM 与 llama.cpp 的 OpenAI 兼容 API：Python、Node.js、Aider、Cline 与 Roo Code（2026）",
      "description": "在 LM Studio(1234)、Ollama(11434)、vLLM(8000) 和 llama-server(8080) 上使用 OpenAI SDK：端点、Python、Node.js、流式传输与编程工具配置。",
      "url": "https://www.promptquorum.com/zh/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "本地LLM推理"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "OpenAI Python库"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "audience": {
        "@type": "Audience",
        "audienceType": "在普通消费级硬件上运行首个本地 LLM 的初学者"
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "使用Ollama需要修改OpenAI代码吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不需要。设置`base_url=\"http://localhost:11434/v1\"`和`api_key=\"ollama\"`。其他一切保持不变。"
          }
        },
        {
          "@type": "Question",
          "name": "可以从网络上的另一台计算机使用API吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以。默认情况下Ollama仅监听localhost。设置`OLLAMA_HOST=0.0.0.0:11434`后启动Ollama，将代码指向`http://<机器IP>:11434/v1`。生产环境请配置防火墙。"
          }
        },
        {
          "@type": "Question",
          "name": "LM Studio 有 OpenAI 兼容 API 吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "有。LM Studio 在 `http://localhost:1234/v1` 提供 OpenAI 兼容端点（包括 `/v1/chat/completions`、`/v1/embeddings`、`/v1/models` 和 `/v1/responses`）。打开 Developer 标签页并打开“Start server”，或运行 `lms server start`。使用与 Ollama 相同的 Python 或 Node.js 代码 -- 只需更改端口。"
          }
        },
        {
          "@type": "Question",
          "name": "可以同时调用多个模型吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "如果模型已加载到Ollama，可以。同时运行两个模型会使VRAM使用量翻倍，需要足够的GPU内存。"
          }
        },
        {
          "@type": "Question",
          "name": "API 需要认证吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "默认不需要。Ollama 的本地服务器会忽略 api_key 的值，因此能访问该端口的人都可以使用。LM Studio 的身份验证默认关闭，可以要求使用 API 令牌（Server Settings）；vLLM 和 llama-server 支持 `--api-key` 选项。如果要在 localhost 之外开放其中任何一个，请在前面加带身份验证的反向代理。"
          }
        },
        {
          "@type": "Question",
          "name": "如何使用Ollama OpenAI API进行流式传输？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "在OpenAI库调用中设置stream=True。Ollama为每个token返回server-sent events（SSE）。Python示例：for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollama 是否通过 API 支持函数调用？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "支持，适用于在 Ollama 库中带有“tools”能力标签的模型（例如 `qwen3:8b`）。像使用 OpenAI 一样传入 `tools=[...]`。Ollama 的兼容性文档指出，chat completions 支持 tools，但不支持 `tool_choice`。小模型可能返回格式错误的参数，请在执行函数之前验证。"
          }
        },
        {
          "@type": "Question",
          "name": "什么是 MCP？它与 OpenAI 兼容 API 有什么关系？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP（Model Context Protocol）是另一个用于把工具和数据源接入 AI 应用的开放协议。它不会取代 OpenAI 兼容端点：支持 MCP 的客户端可以把发现的工具作为 `tools` 定义传给本地模型，因此本页的函数调用示例依然适用。对于简单的集成，直接使用函数调用就足够了。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollama /api/generate与/v1/chat/completions有什么区别？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate是Ollama原生的单轮端点。/v1/chat/completions是OpenAI兼容的多轮端点。所有新项目请使用/v1/chat/completions。"
          }
        },
        {
          "@type": "Question",
          "name": "可以将 vLLM 用作 OpenAI 兼容 API 吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以。用 `vllm serve Qwen/Qwen3-8B` 启动后，它默认在 http://localhost:8000/v1 提供 OpenAI 兼容端点（`/v1/chat/completions`、`/v1/completions`、`/v1/embeddings`、`/v1/responses`、`/v1/models`）。使用与 Ollama 相同的客户端代码，并填入你启动的模型名称。建议使用 GPU。"
          }
        },
        {
          "@type": "Question",
          "name": "如何使用Node.js openai包调用Ollama API？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "从 openai 导入 OpenAI。在构造函数中设置 baseURL: \"http://localhost:11434/v1\" 和 apiKey: \"ollama\"，然后像使用 OpenAI API 一样调用 client.chat.completions.create()。更改 base_url 和 api_key，并在来源中的兼容性说明里查看不支持的功能。"
          }
        },
        {
          "@type": "Question",
          "name": "如何在同一代码库中切换Ollama和OpenAI？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "使用环境变量：USE_LOCAL=true时使用Ollama（base_url localhost:11434/v1，api_key \"ollama\"），false时使用OpenAI。无需其他代码更改。"
          }
        },
        {
          "@type": "Question",
          "name": "可以在LangChain中使用OpenAI兼容API吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以。使用 ChatOpenAI 并设置 base_url=\"http://localhost:11434/v1\" 和 api_key=\"ollama\"。基本的聊天、流式传输和嵌入调用通常只需这一处更改即可工作；工具调用、结构化输出和其他一些参数取决于模型和服务器，请测试你自己的链。LangChain 还提供专用的 ChatOllama 类，用于 Ollama 特有的功能。"
          }
        },
        {
          "@type": "Question",
          "name": "如何把 llama.cpp 的 llama-server 用作 OpenAI 兼容 API？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "运行 `llama-server -m model.gguf --port 8080`，然后把 base_url 设为 `http://localhost:8080/v1`，并使用任意占位 api_key。如果想要求密钥，llama.cpp 的服务器文档中列有 `--api-key` 选项。"
          }
        },
        {
          "@type": "Question",
          "name": "如何通过 Ollama 或 LM Studio 在 Aider 中使用本地模型？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "把环境变量 `OPENAI_API_BASE` 和 `OPENAI_API_KEY`（或对应的命令行参数）设为 http://localhost:11434/v1（Ollama）或 http://localhost:1234/v1（LM Studio），密钥可用任意字符串。Aider 还通过自己的提供商前缀原生支持 Ollama；当前的方法请查看 Aider 文档。Aider 在 GitHub 上自 2026年5月22日 起没有更新，请确认它能在你的环境中正常工作。"
          }
        },
        {
          "@type": "Question",
          "name": "Cline 或 Roo Code 可以通过 LM Studio 或 Ollama 使用本地模型吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "可以。两个 VS Code 扩展的设置中都有“OpenAI Compatible”选项。把 http://localhost:11434/v1（Ollama）或 http://localhost:1234/v1（LM Studio）填为 Base URL，API 密钥用任意字符串，并填写准确的模型名称。Roo Code 是 Cline 的分支，其 GitHub 仓库已归档（最近更新 2026年5月15日），而 Cline 最近一次更新是 2026年12月11日。"
          }
        },
        {
          "@type": "Question",
          "name": "如何把 LM Studio 设置为本地 OpenAI API 服务器？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "打开 LM Studio，下载并加载一个模型，打开 Developer 标签页并打开“Start server”（或运行 `lms server start`）。服务器在 http://localhost:1234/v1 响应。安装 SDK（`pip install openai`），然后：`client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")`，并像使用 OpenAI 一样调用 `client.chat.completions.create()`。如果启用了身份验证，请把你的 API 令牌用作密钥。"
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "如何将LM Studio或Ollama与OpenAI兼容API配合使用",
      "description": "使用OpenAI SDK将Python或Node.js连接到LM Studio（localhost:1234）或Ollama（localhost:11434）。",
      "step": [
        {
          "@type": "HowToStep",
          "name": "安装OpenAI SDK",
          "text": "运行pip install openai（Python）或npm install openai（Node.js）。无需特定平台的软件包。"
        },
        {
          "@type": "HowToStep",
          "name": "启动LM Studio或Ollama",
          "text": "对于 LM Studio：加载模型，在 Developer 标签页启动服务器（端口 1234）。对于 Ollama：运行 ollama serve（端口 11434）。两者随后各自在自己的端口上监听。"
        },
        {
          "@type": "HowToStep",
          "name": "设置base_url和api_key",
          "text": "LM Studio：base_url=\"http://localhost:1234/v1\"，api_key=\"lm-studio\"。Ollama：base_url=\"http://localhost:11434/v1\"，api_key=\"ollama\"。"
        },
        {
          "@type": "HowToStep",
          "name": "调用chat.completions.create",
          "text": "使用client.chat.completions.create(model=\"模型名\", messages=[...])——调用结构与OpenAI API相同。模型名必须与LM Studio中加载的或Ollama中安装的一致。"
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "本地 LLM 的 OpenAI 兼容 API 端口：LM Studio、Ollama、vLLM 和 llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- 在 Developer 标签页或用 lms server start 启动；图形界面管理模型；无需 GPU；OpenAI 兼容 API"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- 通过ollama serve启动；适合脚本和自动化；无需GPU；OpenAI兼容API"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- 用 vllm serve <model> 启动；建议使用 GPU；高吞吐量生产用途"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- 用 llama-server -m model.gguf --port 8080 启动；面向 GGUF 模型的轻量 C++ 服务器"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Chat Completions端点",
          "description": "POST /v1/chat/completions -- LM Studio、Ollama、vLLM 和 llama-server 使用相同的端点路径；类似的客户端代码适用于全部四者"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "以下幻灯片涵盖：OpenAI兼容API标准、Ollama端点设置、3步完成Python和Node.js集成、流式传输、函数调用以及地区合规性（数据安全法、亚太跨境数据、企业部署）。将PDF下载为本地LLM API集成参考卡。",
    "leadAnswerBlock": "**LM Studio、Ollama、vLLM 和 llama.cpp 的 llama-server 都在 localhost 上提供 OpenAI 格式的 REST 端点。要用官方 OpenAI SDK（Python 或 Node.js）调用本地模型，把 base_url 设为本地服务器（Ollama 为 http://localhost:11434/v1），并传入占位的 api_key。**",
    "audience": "在普通消费级硬件上运行首个本地 LLM 的初学者"
  },
  "es": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "API compatible con OpenAI de LM Studio, Ollama, vLLM y llama.cpp: Python, Node.js, Aider, Cline y Roo Code (2026)",
    "seoTitle": "API compatible con OpenAI: LM Studio y Ollama (2026)",
    "intro": "LM Studio (localhost:1234), Ollama (localhost:11434), vLLM (localhost:8000) y el llama-server de llama.cpp (localhost:8080 cuando se inicia con --port 8080) sirven endpoints REST en formato OpenAI. Esta página enumera los endpoints que documenta cada proyecto, con ejemplos ejecutables en Python y Node.js. Con el SDK de OpenAI para Python o Node.js apuntas base_url al servidor local y pasas una api_key de relleno. Herramientas de código como Aider, Cline y Roo Code usan la misma base URL. Donde los servidores difieren (endpoints compatibles, autenticación, llamadas a herramientas), las diferencias se indican por herramienta según la documentación de cada proyecto.",
    "metaDescription": "SDK de OpenAI con LM Studio (1234), Ollama (11434), vLLM (8000) y llama-server (8080): endpoints, Python, Node.js, streaming y configuración de herramientas de código.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-es.webp",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LM Studio, Ollama, vLLM y el llama-server de llama.cpp exponen endpoints REST en formato OpenAI en localhost. Para usar un modelo local con el SDK oficial de OpenAI para Python o Node.js, define base_url con el servidor local (en Ollama: http://localhost:11434/v1) y pasa una api_key de relleno.**",
    "audience": "Principiantes que ejecutan su primer LLM local en hardware de consumo",
    "dateModified": "2026-12-13",
    "readTime": "11 min de lectura",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "OpenAI-compatible API",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Datos rápidos",
        "anchor": "#quick-facts"
      },
      {
        "label": "¿Qué es la compatibilidad con OpenAI?",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Endpoint de la API de Ollama",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python: uso de la biblioteca oficial de OpenAI",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js: SDK de OpenAI",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio: servidor compatible con OpenAI",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript: uso en el navegador",
        "anchor": "#javascript-browser"
      },
      {
        "label": "Avanzado: respuestas en streaming",
        "anchor": "#streaming-responses"
      },
      {
        "label": "Avanzado: function calling",
        "anchor": "#function-calling"
      },
      {
        "label": "Configurar Aider, Cline y Roo Code",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "APIs de LLMs locales por región",
        "anchor": "#regional-context"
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
        "label": "Lectura relacionada",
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
            "text": "LM Studio, Ollama, vLLM y llama-server sirven una API REST compatible con OpenAI en localhost, así que el código escrito para el SDK de OpenAI (Python o Node.js) suele necesitar solo una nueva base_url y una api_key de relleno para hablar con un modelo local."
          },
          {
            "type": "plain-terms",
            "text": "Si tienes código que llama a la API de OpenAI, puedes apuntarlo a un programa que se ejecuta en tu propio ordenador. Cambias la dirección (base_url) y la clave; la forma de las peticiones y respuestas sigue igual. Cada servidor admite solo una parte de la API, así que comprueba en su documentación que los parámetros que usas están incluidos."
          }
        ],
        "items": [
          "Ollama sirve endpoints de estilo OpenAI en `http://localhost:11434/v1`: chat completions, completions, models, embeddings y responses (solo sin estado).",
          "En la biblioteca Python de OpenAI define `base_url=\"http://localhost:11434/v1\"` y cualquier `api_key` de relleno; Ollama ignora la clave.",
          "El mismo patrón funciona en Node.js y con LM Studio (puerto 1234), vLLM (puerto 8000) y llama-server (puerto 8080 cuando se inicia con `--port 8080`).",
          "La compatibilidad es parcial: cada proyecto documenta los campos que no admite (Ollama, por ejemplo, no admite `tool_choice` ni logprobs); prueba los parámetros de los que dependes.",
          "El streaming y las llamadas a herramientas están documentados para estos servidores; las llamadas a herramientas dependen además del modelo que cargues.",
          "Aider, Cline y Roo Code aceptan la misma base URL. Aider no ha recibido ninguna actualización desde el 22 de mayo de 2026 y el repositorio de Roo Code está archivado: revisa ambos antes de depender de ellos."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ Datos rápidos",
        "content": [
          "**API de Ollama:** `http://localhost:11434/v1` -- chat completions, completions, embeddings, models y responses (sin responses con estado). Última versión v0.40.22, 5 de diciembre de 2026.",
          "**API de LM Studio:** `http://localhost:1234/v1` -- chat completions, completions, embeddings, models y responses. Última entrada del changelog: 9 de diciembre de 2026.",
          "**API de vLLM:** `http://localhost:8000/v1` -- se inicia con `vllm serve <model>`. Última versión v0.35.0, 8 de diciembre de 2026.",
          "**API de llama.cpp:** `http://localhost:8080/v1` -- se inicia con `llama-server -m model.gguf --port 8080`. Última versión 4 de diciembre de 2026.",
          "**Cambio de código:** dos líneas -- `base_url` y `api_key`. Los parámetros que un servidor no admite pueden requerir más cambios.",
          "**Herramientas de código con IA:** Aider, Cline y Roo Code usan la misma base_url. Últimas actualizaciones: Cline 11 de diciembre de 2026, Aider 22 de mayo de 2026 (desactualizado), Roo Code 15 de mayo de 2026 (repositorio archivado).",
          "**Autenticación:** Ollama ignora la clave; la autenticación de LM Studio viene desactivada por defecto; vLLM y llama-server aceptan `--api-key`. Fuera de localhost, añade un proxy inverso con autenticación.",
          "**Modelo de los ejemplos de código:** Qwen3 8B (`qwen3:8b`, 5.2 GB de descarga, con soporte de herramientas según la biblioteca de Ollama) o Llama 3.2 3B (`llama3.2:3b`, unos 2.0 GB)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "¿Qué significa compatible con OpenAI?",
        "content": [
          "**Compatible con OpenAI significa que el endpoint de la API devuelve respuestas en el mismo formato que la API de OpenAI.** Esto permite que cualquier biblioteca o herramienta construida para OpenAI funcione con modelos locales simplemente apuntando a una URL diferente. Consulta cómo [Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio) comparan su implementación de este estándar.",
          "Ejemplo: la biblioteca Python de OpenAI envía peticiones así:",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "La API de Ollama acepta la misma forma de petición en `localhost:11434/v1/chat/completions` para los endpoints admitidos (consulta las notas de compatibilidad en las fuentes) y devuelve la respuesta en formato OpenAI:",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "Como el formato es compartido, no necesitas aprender una nueva API ni reescribir la mayor parte de tu código.",
          "---",
          "🔍 **¿Sabías que?** El formato de la API de OpenAI se imita ampliamente. Ollama, LM Studio, vLLM y llama.cpp documentan endpoints compatibles con OpenAI, y Anthropic y Google también ofrecen capas de compatibilidad. Anthropic describe la suya como pensada sobre todo para probar y comparar capacidades de modelos, y no como una solución a largo plazo ni lista para producción en la mayoría de los casos ([fuente](https://platform.claude.com/docs/en/api/openai-sdk)); Google indica que su soporte de las bibliotecas de OpenAI sigue en beta ([fuente](https://aistudio.google.com/docs/openai)). Cada implementación cubre solo una parte del formato: prueba los parámetros de los que dependes."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-es.webp",
        "imageCaption": "Cambiar de OpenAI a Ollama requiere modificar 2 líneas -- base_url y api_key -- el resto del código permanece prácticamente igual."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "¿Cuál es el endpoint de la API de Ollama?",
        "content": "**Al ejecutar `ollama serve`, Ollama inicia una API REST en `http://localhost:11434`.** Los endpoints compatibles con OpenAI son:",
        "rows": [
          {
            "Endpoint": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "Descripción": "Equivale a `/chat/completions` de OpenAI"
          },
          {
            "Endpoint": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "Descripción": "Equivale a `/completions` de OpenAI"
          },
          {
            "Endpoint": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "Descripción": "Convierte texto en vectores"
          },
          {
            "Endpoint": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "Descripción": "Lista los modelos disponibles"
          },
          {
            "Endpoint": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "Descripción": "Solo sin estado (sin previous_response_id)"
          }
        ],
        "columns": [
          "Endpoint",
          "URL",
          "Descripción"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-es.webp",
        "imageCaption": "Ollama recibe la petición en formato OpenAI en tu propio equipo y ejecuta allí la inferencia -- la respuesta vuelve en el mismo formato compatible con OpenAI. Las peticiones van al servidor local; descargar un modelo sigue necesitando internet."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "¿Cómo usar la API de Ollama con Python (biblioteca OpenAI)?",
        "content": [
          "**Instala la biblioteca de OpenAI y apúntala a localhost.**",
          "🔍 **Consejo profesional:** Establece `OPENAI_BASE_URL=http://localhost:11434/v1` como variable de entorno. Muchas herramientas (LangChain, LlamaIndex, aider) leen esta variable automáticamente — sin cambios de código. Puedes cambiar entre OpenAI y Ollama modificando solo una variable de entorno."
        ],
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "¿Cómo usar la API de Ollama con Node.js?",
        "content": "**Instala el SDK de OpenAI y conéctalo a tu instancia local de Ollama.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "Cómo usar el servidor compatible con OpenAI de LM Studio (localhost:1234)",
        "content": [
          "**LM Studio sirve endpoints compatibles con OpenAI en `http://localhost:1234/v1`.** Descarga un modelo, abre la pestaña Developer y activa «Start server» (o ejecuta `lms server start` en una terminal). LM Studio documenta `/v1/models`, `/v1/chat/completions`, `/v1/completions`, `/v1/embeddings` y `/v1/responses`. La autenticación viene desactivada por defecto; si la activas en Server Settings, cada petición necesita un token de API enviado como `Authorization: Bearer <token>`, y una clave de relleno deja de servir.",
          "El mismo código Python y Node.js funciona con LM Studio -- cambia solo el puerto. vLLM se inicia con `vllm serve Qwen/Qwen3-8B` (puerto 8000) y llama.cpp con `llama-server -m model.gguf --port 8080` (puerto 8080). LM Studio encaja si quieres explorar modelos de forma visual; Ollama es una opción habitual para scripting y automatización."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "Plataforma": "[LM Studio](https://lmstudio.ai)",
            "Puerto": "localhost:1234",
            "Ideal para": "Usuarios GUI, gestión visual de modelos",
            "GPU requerida": "No (CPU funciona)",
            "Última actualización": "9 de diciembre de 2026"
          },
          {
            "Plataforma": "[Ollama](https://ollama.com)",
            "Puerto": "localhost:11434",
            "Ideal para": "Scripts, automatización, producción",
            "GPU requerida": "No (CPU funciona)",
            "Última actualización": "v0.40.22 · 5 de diciembre de 2026"
          },
          {
            "Plataforma": "[vLLM](https://github.com/vllm-project/vllm)",
            "Puerto": "localhost:8000",
            "Ideal para": "Multi-GPU, servidores de alto rendimiento",
            "GPU requerida": "Recomendada",
            "Última actualización": "v0.35.0 · 8 de diciembre de 2026"
          },
          {
            "Plataforma": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "Puerto": "localhost:8080 (--port 8080)",
            "Ideal para": "Servidor C++ ligero, modelos GGUF",
            "GPU requerida": "No (CPU funciona)",
            "Última actualización": "4 de diciembre de 2026"
          }
        ],
        "columns": [
          "Plataforma",
          "Puerto",
          "Ideal para",
          "GPU requerida",
          "Última actualización"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "¿Cómo usar la API de Ollama desde JavaScript en el navegador?",
        "content": [
          "**Llamar a Ollama desde JavaScript del lado del navegador requiere que el navegador y el servidor estén en la misma máquina (o que CORS esté permitido).** Por seguridad, las peticiones del navegador a localhost solo funcionan si el JavaScript también se sirve desde localhost. Consulta [Los mejores frontends de LLMs locales](/es/local-llms/best-local-llm-frontends) para UIs listas para el navegador que gestionan esto de forma transparente.",
          "Si necesitas llamar a Ollama desde un navegador en una IP diferente, configura un proxy CORS o usa un middleware del lado del servidor."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "¿Cómo hacer streaming de respuestas token a token?",
        "content": "**El streaming te permite mostrar las respuestas a medida que se generan, token a token, en lugar de esperar a la respuesta completa.** El streaming funciona con todos los modelos locales a través de la API compatible con OpenAI.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "¿Tu modelo local puede llamar funciones?",
        "content": [
          "**Sí, el function calling funciona con modelos locales a través de la API de OpenAI.** Defines un esquema de función y el modelo puede responder con argumentos para pasarle a tu función. Esto permite que los [mejores LLMs locales para programación](/es/local-llms/best-local-llms-for-coding) se integren con tu ecosistema de herramientas.",
          "Las llamadas a herramientas dependen del modelo y del servidor. La biblioteca de Ollama marca los modelos con soporte de herramientas con la etiqueta de capacidad «tools» (por ejemplo `qwen3:8b` en [ollama.com/library/qwen3](https://ollama.com/library/qwen3)); comprueba la etiqueta del modelo que descargues. Los modelos pequeños pueden devolver argumentos mal formados: valida el JSON antes de ejecutar una función. vLLM necesita las opciones de arranque `--enable-auto-tool-choice` y `--tool-call-parser` para las llamadas a herramientas; consulta su documentación.",
          "El Model Context Protocol (MCP) es un protocolo abierto aparte para conectar herramientas con aplicaciones de IA. No cambia los endpoints de esta página: un cliente compatible con MCP puede pasar las herramientas que descubre a un modelo tras un servidor compatible con OpenAI como definiciones `tools`, así que el ejemplo de abajo sigue siendo válido.",
          "Al usar APIs compatibles con OpenAI localmente, la salida estructurada y el modo JSON funcionan igual que con las APIs en la nube. Para aplicar conformidad de esquemas y control de formato en modelos locales y en la nube, consulta [salida estructurada y modo JSON](https://www.promptquorum.com/prompt-engineering/structured-output-and-json-mode).",
          "Las APIs compatibles con OpenAI aceptan los mismos formatos de prompt que las versiones en la nube — mensajes de sistema, mensajes de usuario y salida estructurada. La biblioteca completa de [técnicas de prompt engineering](https://www.promptquorum.com/prompt-engineering) se aplica directamente a las llamadas de API locales."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "¿Cómo conectar Aider, Cline o Roo Code a un modelo local?",
        "content": [
          "⚠️ **Advertencia:** Aider no ha recibido ninguna actualización en GitHub desde el 22 de mayo de 2026 (última versión v0.86.0, 9 de agosto de 2025) y el repositorio de Roo Code está archivado (última actualización 15 de mayo de 2026). Ambos podrían no tener mantenimiento -- compruébalo antes de depender de ellos. Cline se actualizó por última vez el 11 de diciembre de 2026.",
          "**Apunta Aider, Cline o Roo Code al mismo base_url compatible con OpenAI usado en el resto de esta guía -- `http://localhost:11434/v1` para Ollama o `http://localhost:1234/v1` para LM Studio -- y usa cualquier cadena como API key.** Las tres herramientas incluyen un modo de proveedor genérico \"OpenAI Compatible\" pensado exactamente para este caso.",
          "Cline y Roo Code (un fork de Cline) comparten el mismo patrón de configuración: abre los ajustes de la extensión en VS Code, selecciona el proveedor API OpenAI Compatible, introduce la Base URL y cualquier API key, y añade el nombre exacto del modelo que aparece en `ollama list` o en el explorador de modelos de LM Studio.",
          "Aider se conecta a través de la misma capa compatible con OpenAI usando las variables de entorno `OPENAI_API_BASE` y `OPENAI_API_KEY` (o las opciones de línea de comandos equivalentes) apuntando a tu servidor local. Aider también tiene soporte nativo para Ollama mediante su propio prefijo de proveedor -- consulta la documentación actual de Aider para el método preferido, ya que los nombres exactos de las opciones cambian entre versiones.",
          "Usa estas herramientas con modelos locales si quieres cero costes de API durante el desarrollo, que tu código se quede en tu máquina o probar prompts antes de pasar a un modelo en la nube. Para razonamiento de contexto largo que un modelo local pequeño no sostiene con fiabilidad, usa un modelo en la nube o un modelo local más grande que quepa en tu hardware."
        ],
        "rows": [
          {
            "Herramienta": "[Cline](https://cline.bot)",
            "Ubicación de configuración": "Ajustes de la extensión VS Code → API Provider → OpenAI Compatible",
            "Base URL local": "http://localhost:11434/v1 (Ollama) o :1234/v1 (LM Studio)",
            "Última actualización": "11 de diciembre de 2026"
          },
          {
            "Herramienta": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Ubicación de configuración": "Ajustes de la extensión VS Code → API Provider (mismo patrón que Cline)",
            "Base URL local": "http://localhost:11434/v1 (Ollama) o :1234/v1 (LM Studio)",
            "Última actualización": "archivado · 15 de mayo de 2026"
          },
          {
            "Herramienta": "[Aider](https://aider.chat)",
            "Ubicación de configuración": "Variables de entorno OPENAI_API_BASE / OPENAI_API_KEY u opciones CLI",
            "Base URL local": "http://localhost:11434/v1 (Ollama) o :1234/v1 (LM Studio)",
            "Última actualización": "22 de mayo de 2026 (desactualizado)"
          }
        ],
        "columns": [
          "Herramienta",
          "Ubicación de configuración",
          "Base URL local",
          "Última actualización"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "APIs de LLMs locales compatibles con OpenAI por región",
        "content": [
          "**UE / RGPD:** Cuando un modelo se ejecuta en tu propio equipo, los prompts van a un proceso de esa máquina en lugar de a una API en la nube, lo que reduce los datos personales compartidos con terceros (una medida de minimización de datos según el artículo 5 del RGPD). Eso por sí solo no hace que un despliegue cumpla el RGPD: la finalidad, la base jurídica, los registros y el control de acceso siguen aplicándose. Si construyes sistemas de IA para clientes de la UE, revisa por separado el calendario del Reglamento de IA de la UE; esta página no lo cubre.",
          "**Japón / APPI:** Que enviar datos personales a un proveedor en la nube cuente como provisión a un tercero o como transferencia transfronteriza según la ley japonesa de protección de la información personal depende del contrato y de los hechos. Procesar en una máquina que operas elimina ese paso de envío, pero tus obligaciones sobre los datos que conservas siguen vigentes. La velocidad depende de tu hardware: mide Qwen3 8B (5.2 GB de descarga según la biblioteca de Ollama) en tu propio equipo.",
          "**China / normas de datos:** Las normas chinas sobre información personal y exportación de datos (Personal Information Protection Law, Data Security Law, Cybersecurity Law) pueden aplicarse cuando los datos salen del país. Ejecutar la inferencia en una máquina de tu propia red significa que los prompts no se envían a una API en el extranjero. Si un despliegue concreto cumple un requisito de localización es una cuestión jurídica que esta página no responde.",
          "Esta sección es información general, no asesoramiento jurídico."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "¿Cuáles son los errores comunes con las APIs de LLMs locales compatibles con OpenAI?",
        "items": [
          "**Tomar la clave de relleno por una protección.** Ollama ignora el valor de api_key, y LM Studio lo ignora mientras la autenticación está desactivada, así que la clave de relleno no protege nada: cualquiera que alcance el puerto puede usar el servidor. Si activas la autenticación de LM Studio o inicias vLLM o llama-server con `--api-key`, hay que enviar la clave o el token real.",
          "**No darse cuenta de que el nombre del modelo importa.** Si llamas a `/chat/completions` con `model=\"gpt-4\"` pero solo has descargado `llama3.2:3b` en Ollama, la petición fallará. Usa los nombres exactos de modelo de `ollama list`.",
          "**Asumir que Ollama necesita internet.** Una vez descargado un modelo, la API local no necesita conexión a internet. Pero si tu código Python intenta conectarse primero a los servidores de OpenAI (por defecto), fallará. Establece siempre `base_url` explícitamente.",
          "**Errores CORS desde el navegador.** Si llamas a Ollama desde un script del lado del navegador y obtienes un error CORS, significa que el navegador bloqueó la petición por seguridad. Consulta [LLMs locales con VS Code y Cursor](/es/local-llms/local-llms-with-vscode-cursor) para soluciones basadas en editores que evitan CORS.",
          "**No establecer stream=True cuando se espera streaming.** Si quieres respuestas token a token, debes establecer explícitamente `stream=True` en la petición. Por defecto, espera la respuesta completa.",
          "**Usar un modelo de 3B para todo.** Muchos tutoriales usan Llama 3.2 3B porque se descarga en unos 2.0 GB. Si tu hardware lo permite, prueba `qwen3:8b` (5.2 GB de descarga) con el mismo código de API. Usa los modelos de 3B sobre todo para probar la integración.",
          "**No establecer `OLLAMA_NUM_PARALLEL` para peticiones concurrentes.** Por defecto, Ollama atiende pocas peticiones en paralelo por modelo. Para apps multiusuario o suites de pruebas paralelas, establece `OLLAMA_NUM_PARALLEL=4` (o más) para manejar llamadas de API concurrentes. Sin esto, las peticiones pueden encolarse y la latencia puede aumentar.",
          "---",
          "⚠️ **Advertencia:** La API de Ollama NO tiene autenticación por defecto. Si la expones a tu red (`OLLAMA_HOST=0.0.0.0`), cualquier persona en esa red puede enviar peticiones, cargar modelos y consumir recursos de GPU. Para configuraciones multiusuario o de producción, coloca un reverse proxy (nginx, Caddy) con autenticación delante de Ollama — nunca expongas el puerto 11434 directamente a internet."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Preguntas frecuentes sobre las APIs de LLMs locales",
        "faqs": [
          {
            "q": "¿Necesito modificar mi código de OpenAI para usar Ollama?",
            "a": "No. Establece `base_url=\"http://localhost:11434/v1\"` y `api_key=\"ollama\"`. Todo lo demás permanece igual. Si tienes código que usa la biblioteca de OpenAI, cambia estas dos líneas y funcionará con tu modelo local."
          },
          {
            "q": "¿Puedo usar la API desde otro ordenador en mi red?",
            "a": "Sí. Por defecto, Ollama escucha solo en localhost. Para permitir el acceso en red, establece la variable de entorno `OLLAMA_HOST=0.0.0.0:11434` antes de ejecutar Ollama. Luego apunta tu código a `http://<ip-de-la-máquina>:11434/v1`. Ten cuidado con la seguridad -- usa un firewall si es producción."
          },
          {
            "q": "¿LM Studio tiene una API compatible con OpenAI?",
            "a": "Sí. LM Studio sirve endpoints compatibles con OpenAI en `http://localhost:1234/v1` (entre ellos `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` y `/v1/responses`). Abre la pestaña Developer y activa «Start server», o ejecuta `lms server start`. Usa el mismo código Python o Node.js que con Ollama -- solo cambia el puerto."
          },
          {
            "q": "¿Puedo llamar a varios modelos simultáneamente?",
            "a": "Si los tienes cargados en Ollama, sí. Pero ten en cuenta que ejecutar dos modelos simultáneamente duplica el uso de VRAM. Debes tener suficiente memoria GPU."
          },
          {
            "q": "¿La API está autenticada?",
            "a": "No por defecto. El servidor local de Ollama ignora el valor de api_key, así que cualquiera que alcance el puerto puede usarlo. LM Studio tiene la autenticación desactivada por defecto y puede exigir un token de API (Server Settings); vLLM y llama-server aceptan una opción `--api-key`. Si expones alguno más allá de localhost, pon delante un proxy inverso con autenticación."
          },
          {
            "q": "¿Cómo uso el streaming con la API OpenAI de Ollama?",
            "a": "Establece stream=True en tu llamada a la biblioteca de OpenAI. Ollama devuelve server-sent events (SSE) con cada token. En Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "¿Ollama soporta function calling / uso de herramientas a través de la API?",
            "a": "Sí, para los modelos con la etiqueta de capacidad «tools» en la biblioteca de Ollama (por ejemplo `qwen3:8b`). Pasa `tools=[...]` como con OpenAI. La documentación de compatibilidad de Ollama indica que las herramientas se admiten en chat completions, pero no `tool_choice`. Los modelos pequeños pueden devolver argumentos mal formados; valídalos antes de ejecutar una función."
          },
          {
            "q": "¿Qué es MCP y cómo se relaciona con la API compatible con OpenAI?",
            "a": "MCP (Model Context Protocol) es un protocolo abierto aparte para conectar herramientas y fuentes de datos con aplicaciones de IA. No sustituye los endpoints compatibles con OpenAI: un cliente compatible con MCP puede pasar las herramientas que descubre a un modelo local como definiciones `tools`, así que el ejemplo de function calling de esta página sigue valiendo. Para integraciones simples basta con function calling."
          },
          {
            "q": "¿Cuál es la diferencia entre /api/generate y /v1/chat/completions de Ollama?",
            "a": "/api/generate es el endpoint nativo de un solo turno de Ollama. /v1/chat/completions es el endpoint compatible con OpenAI de múltiples turnos. Usa /v1/chat/completions para todos los proyectos nuevos -- soporta historial de conversación y es compatible con las bibliotecas de OpenAI."
          },
          {
            "q": "¿Puedo usar vLLM como API compatible con OpenAI?",
            "a": "Sí. Inícialo con `vllm serve Qwen/Qwen3-8B`; entonces sirve endpoints compatibles con OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) en http://localhost:8000/v1 por defecto. Usa el mismo código de cliente que con Ollama y el nombre del modelo que serviste. Se recomienda una GPU."
          },
          {
            "q": "¿Cómo uso la API de Ollama con el paquete Node.js openai?",
            "a": "Importa OpenAI desde openai. Define baseURL: \"http://localhost:11434/v1\" y apiKey: \"ollama\" en el constructor y luego llama a client.chat.completions.create() como con la API de OpenAI. Cambia base_url y api_key, y revisa las notas de compatibilidad en las fuentes para las funciones no admitidas."
          },
          {
            "q": "¿Cómo cambio entre Ollama y OpenAI en el mismo código?",
            "a": "Usa una variable de entorno: establece USE_LOCAL=true para Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") y USE_LOCAL=false para OpenAI. La biblioteca Python de OpenAI acepta base_url como argumento del constructor. Establece USE_LOCAL=false en producción para cambiar a OpenAI sin modificar ningún otro código."
          },
          {
            "q": "¿Puedo usar la API compatible con OpenAI con LangChain?",
            "a": "Sí. Usa ChatOpenAI con base_url=\"http://localhost:11434/v1\" y api_key=\"ollama\". Las llamadas básicas de chat, streaming y embeddings suelen funcionar solo con ese cambio; las llamadas a herramientas, la salida estructurada y otros parámetros dependen del modelo y del servidor, así que prueba tu propia cadena. LangChain también tiene una clase ChatOllama dedicada para funciones específicas de Ollama."
          },
          {
            "q": "¿Cómo uso el llama-server de llama.cpp como API compatible con OpenAI?",
            "a": "Ejecuta `llama-server -m model.gguf --port 8080`, luego define base_url como `http://localhost:8080/v1` y cualquier api_key de relleno. La documentación del servidor de llama.cpp menciona una opción `--api-key` si quieres exigir una clave."
          },
          {
            "q": "¿Cómo uso Aider con un modelo local a través de Ollama o LM Studio?",
            "a": "Define las variables de entorno `OPENAI_API_BASE` y `OPENAI_API_KEY` (o las opciones de línea de comandos equivalentes) como http://localhost:11434/v1 (Ollama) o http://localhost:1234/v1 (LM Studio), con cualquier cadena como clave. Aider también tiene soporte nativo de Ollama mediante su propio prefijo de proveedor; consulta su documentación para el método actual. Aider no ha recibido ninguna actualización en GitHub desde el 22 de mayo de 2026, así que comprueba que funciona con tu configuración."
          },
          {
            "q": "¿Pueden Cline o Roo Code usar modelos locales a través de LM Studio u Ollama?",
            "a": "Sí. Ambas extensiones de VS Code incluyen una opción «OpenAI Compatible» en sus ajustes. Introduce http://localhost:11434/v1 (Ollama) o http://localhost:1234/v1 (LM Studio) como Base URL, cualquier cadena como clave de API y el nombre exacto del modelo. Roo Code es un fork de Cline; su repositorio de GitHub está archivado (última actualización 15 de mayo de 2026), mientras que Cline se actualizó por última vez el 11 de diciembre de 2026."
          },
          {
            "q": "¿Cómo configuro LM Studio como servidor de API local compatible con OpenAI?",
            "a": "Abre LM Studio, descarga y carga un modelo, abre la pestaña Developer y activa «Start server» (o ejecuta `lms server start`). El servidor responde en http://localhost:1234/v1. Instala el SDK (`pip install openai`) y luego: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` y llama a `client.chat.completions.create()` como con OpenAI. Si activaste la autenticación, usa tu token de API como clave."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectura relacionada",
        "items": [
          "[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) -- Configura Ollama para exponer la API.",
          "[Ollama vs LM Studio](/es/local-llms/ollama-vs-lm-studio) -- Ambos exponen APIs compatibles con OpenAI.",
          "[LLMs locales para flujos de trabajo de código](/es/local-llms/local-llms-for-coding-workflows) -- Usar Aider, Cline y otras herramientas de código con IA con modelos locales.",
          "[Los mejores frontends de LLMs locales](/es/local-llms/best-local-llm-frontends) -- Interfaces que usan esta API internamente.",
          "[LLMs locales con VS Code y Cursor](/es/local-llms/local-llms-with-vscode-cursor) -- Editores de código que usan esta API.",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Diferentes backends que exponen esta API.",
          "[Stack de desarrollo local LLM](/es/local-llms/local-llm-developer-stack) -- Para un stack completo de 3 niveles (CLI → API → producción) más allá de la configuración de compatibilidad de API.",
          "[Salida estructurada y modo JSON](/prompt-engineering/structured-output-and-json-mode) -- Usar la API para aplicar el formato de salida.",
          "[Prompt Chaining](/prompt-engineering/prompt-chaining) -- Construir pipelines de API de múltiples pasos con modelos locales.",
          "[Constrained Prompting](/prompt-engineering/constrained-prompting) -- Aplicación de formato a nivel de API.",
          "[LLMs locales headless: ejecutar modelos sin interfaz de usuario (2026)](/es/local-llms/headless-local-llms) -- despliegue headless de LLMs locales"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (documentación); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (versión 5 de diciembre de 2026); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (documentación); [changelog](https://lmstudio.ai/changelog) (9 de diciembre de 2026)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (documentación); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (versión 8 de diciembre de 2026)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (documentación); [releases](https://github.com/ggml-org/llama.cpp/releases) (4 de diciembre de 2026)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (11 de diciembre de 2026); Aider: [repository](https://github.com/Aider-AI/aider) (22 de mayo de 2026); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (15 de mayo de 2026)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "API compatible con OpenAI de LM Studio, Ollama, vLLM y llama.cpp: Python, Node.js, Aider, Cline y Roo Code (2026)",
      "description": "SDK de OpenAI con LM Studio (1234), Ollama (11434), vLLM (8000) y llama-server (8080): endpoints, Python, Node.js, streaming y configuración de herramientas de código.",
      "url": "https://www.promptquorum.com/es/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "Principiantes que ejecutan su primer LLM local en hardware de consumo"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "inferencia de LLM local"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "Biblioteca Python de OpenAI"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "educationalLevel": "Beginner to Advanced",
      "proficiencyLevel": "Intermediate"
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Necesito modificar mi código de OpenAI para usar Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Establece `base_url=\"http://localhost:11434/v1\"` y `api_key=\"ollama\"`. Todo lo demás permanece igual. Si tienes código que usa la biblioteca de OpenAI, cambia estas dos líneas y funcionará con tu modelo local."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo usar la API desde otro ordenador en mi red?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Por defecto, Ollama escucha solo en localhost. Para permitir el acceso en red, establece la variable de entorno `OLLAMA_HOST=0.0.0.0:11434` antes de ejecutar Ollama. Luego apunta tu código a `http://<ip-de-la-máquina>:11434/v1`. Ten cuidado con la seguridad -- usa un firewall si es producción."
          }
        },
        {
          "@type": "Question",
          "name": "¿LM Studio tiene una API compatible con OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. LM Studio sirve endpoints compatibles con OpenAI en `http://localhost:1234/v1` (entre ellos `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` y `/v1/responses`). Abre la pestaña Developer y activa «Start server», o ejecuta `lms server start`. Usa el mismo código Python o Node.js que con Ollama -- solo cambia el puerto."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo llamar a varios modelos simultáneamente?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Si los tienes cargados en Ollama, sí. Pero ten en cuenta que ejecutar dos modelos simultáneamente duplica el uso de VRAM. Debes tener suficiente memoria GPU."
          }
        },
        {
          "@type": "Question",
          "name": "¿La API está autenticada?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No por defecto. El servidor local de Ollama ignora el valor de api_key, así que cualquiera que alcance el puerto puede usarlo. LM Studio tiene la autenticación desactivada por defecto y puede exigir un token de API (Server Settings); vLLM y llama-server aceptan una opción `--api-key`. Si expones alguno más allá de localhost, pon delante un proxy inverso con autenticación."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo uso el streaming con la API OpenAI de Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Establece stream=True en tu llamada a la biblioteca de OpenAI. Ollama devuelve server-sent events (SSE) con cada token. En Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "¿Ollama soporta function calling / uso de herramientas a través de la API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí, para los modelos con la etiqueta de capacidad «tools» en la biblioteca de Ollama (por ejemplo `qwen3:8b`). Pasa `tools=[...]` como con OpenAI. La documentación de compatibilidad de Ollama indica que las herramientas se admiten en chat completions, pero no `tool_choice`. Los modelos pequeños pueden devolver argumentos mal formados; valídalos antes de ejecutar una función."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué es MCP y cómo se relaciona con la API compatible con OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP (Model Context Protocol) es un protocolo abierto aparte para conectar herramientas y fuentes de datos con aplicaciones de IA. No sustituye los endpoints compatibles con OpenAI: un cliente compatible con MCP puede pasar las herramientas que descubre a un modelo local como definiciones `tools`, así que el ejemplo de function calling de esta página sigue valiendo. Para integraciones simples basta con function calling."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la diferencia entre /api/generate y /v1/chat/completions de Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate es el endpoint nativo de un solo turno de Ollama. /v1/chat/completions es el endpoint compatible con OpenAI de múltiples turnos. Usa /v1/chat/completions para todos los proyectos nuevos -- soporta historial de conversación y es compatible con las bibliotecas de OpenAI."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo usar vLLM como API compatible con OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Inícialo con `vllm serve Qwen/Qwen3-8B`; entonces sirve endpoints compatibles con OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) en http://localhost:8000/v1 por defecto. Usa el mismo código de cliente que con Ollama y el nombre del modelo que serviste. Se recomienda una GPU."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo uso la API de Ollama con el paquete Node.js openai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Importa OpenAI desde openai. Define baseURL: \"http://localhost:11434/v1\" y apiKey: \"ollama\" en el constructor y luego llama a client.chat.completions.create() como con la API de OpenAI. Cambia base_url y api_key, y revisa las notas de compatibilidad en las fuentes para las funciones no admitidas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo cambio entre Ollama y OpenAI en el mismo código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usa una variable de entorno: establece USE_LOCAL=true para Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") y USE_LOCAL=false para OpenAI. La biblioteca Python de OpenAI acepta base_url como argumento del constructor. Establece USE_LOCAL=false en producción para cambiar a OpenAI sin modificar ningún otro código."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo usar la API compatible con OpenAI con LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Usa ChatOpenAI con base_url=\"http://localhost:11434/v1\" y api_key=\"ollama\". Las llamadas básicas de chat, streaming y embeddings suelen funcionar solo con ese cambio; las llamadas a herramientas, la salida estructurada y otros parámetros dependen del modelo y del servidor, así que prueba tu propia cadena. LangChain también tiene una clase ChatOllama dedicada para funciones específicas de Ollama."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo uso el llama-server de llama.cpp como API compatible con OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ejecuta `llama-server -m model.gguf --port 8080`, luego define base_url como `http://localhost:8080/v1` y cualquier api_key de relleno. La documentación del servidor de llama.cpp menciona una opción `--api-key` si quieres exigir una clave."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo uso Aider con un modelo local a través de Ollama o LM Studio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Define las variables de entorno `OPENAI_API_BASE` y `OPENAI_API_KEY` (o las opciones de línea de comandos equivalentes) como http://localhost:11434/v1 (Ollama) o http://localhost:1234/v1 (LM Studio), con cualquier cadena como clave. Aider también tiene soporte nativo de Ollama mediante su propio prefijo de proveedor; consulta su documentación para el método actual. Aider no ha recibido ninguna actualización en GitHub desde el 22 de mayo de 2026, así que comprueba que funciona con tu configuración."
          }
        },
        {
          "@type": "Question",
          "name": "¿Pueden Cline o Roo Code usar modelos locales a través de LM Studio u Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Ambas extensiones de VS Code incluyen una opción «OpenAI Compatible» en sus ajustes. Introduce http://localhost:11434/v1 (Ollama) o http://localhost:1234/v1 (LM Studio) como Base URL, cualquier cadena como clave de API y el nombre exacto del modelo. Roo Code es un fork de Cline; su repositorio de GitHub está archivado (última actualización 15 de mayo de 2026), mientras que Cline se actualizó por última vez el 11 de diciembre de 2026."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo configuro LM Studio como servidor de API local compatible con OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Abre LM Studio, descarga y carga un modelo, abre la pestaña Developer y activa «Start server» (o ejecuta `lms server start`). El servidor responde en http://localhost:1234/v1. Instala el SDK (`pip install openai`) y luego: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` y llama a `client.chat.completions.create()` como con OpenAI. Si activaste la autenticación, usa tu token de API como clave."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Cómo usar LM Studio u Ollama con la API compatible con OpenAI",
      "description": "Conecta Python o Node.js a LM Studio (localhost:1234) u Ollama (localhost:11434) usando el SDK de OpenAI.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Instala el SDK de OpenAI",
          "text": "Ejecuta pip install openai (Python) o npm install openai (Node.js). No se necesita ningún paquete específico de plataforma."
        },
        {
          "@type": "HowToStep",
          "name": "Inicia LM Studio u Ollama",
          "text": "Para LM Studio: carga un modelo, abre la pestaña Developer e inicia el servidor (puerto 1234). Para Ollama: ejecuta ollama serve (puerto 11434). Ambos escuchan después en su puerto respectivo."
        },
        {
          "@type": "HowToStep",
          "name": "Establece base_url y api_key",
          "text": "LM Studio: base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\". Ollama: base_url=\"http://localhost:11434/v1\", api_key=\"ollama\". La api_key se ignora localmente pero la requiere el SDK."
        },
        {
          "@type": "HowToStep",
          "name": "Llama a chat.completions.create",
          "text": "Usa client.chat.completions.create(model=\"nombre-del-modelo\", messages=[...]) -- la misma estructura de llamada que la API de OpenAI. El nombre del modelo debe coincidir con el cargado en LM Studio o instalado en Ollama."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Puertos de las APIs de LLM locales compatibles con OpenAI: LM Studio, Ollama, vLLM y llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Se inicia en la pestaña Developer o con lms server start; gestión visual de modelos; no requiere GPU; API compatible con OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- Iniciar con ollama serve; ideal para scripts y automatización; no requiere GPU; API compatible con OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- Se inicia con vllm serve <model>; GPU recomendada; producción de alto rendimiento"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- Se inicia con llama-server -m model.gguf --port 8080; servidor C++ ligero para modelos GGUF"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Endpoint Chat Completions",
          "description": "POST /v1/chat/completions -- la misma ruta de endpoint en LM Studio, Ollama, vLLM y llama-server; un código de cliente comparable funciona con los cuatro"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "La presentación a continuación cubre: el estándar de API compatible con OpenAI, la configuración del endpoint de Ollama, la integración de Python y Node.js en 3 pasos, el streaming, el function calling y el cumplimiento normativo regional (RGPD UE, APPI Japón, CAC China). Descarga el PDF como tarjeta de referencia de integración de API de LLM local."
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "واجهة API المتوافقة مع OpenAI في LM Studio وOllama وvLLM وllama.cpp: Python وNode.js وAider وCline وRoo Code (2026)",
    "seoTitle": "دليل واجهة OpenAI المتوافقة في LM Studio وOllama (2026)",
    "intro": "يقدّم كل من LM Studio (localhost:1234) وOllama (localhost:11434) وvLLM (localhost:8000) وllama-server من llama.cpp (localhost:8080 عند التشغيل مع --port 8080) نقاط نهاية REST بصيغة OpenAI. تعرض هذه الصفحة نقاط النهاية التي يوثّقها كل مشروع مع أمثلة قابلة للتشغيل بلغتَي Python وNode.js. مع OpenAI SDK لـ Python أو Node.js توجّه base_url إلى الخادم المحلي وتمرّر api_key بقيمة بديلة. وتستخدم أدوات البرمجة مثل Aider وCline وRoo Code عنوان Base URL نفسه. وتُذكر الفروق بين الخوادم (نقاط النهاية المدعومة والمصادقة واستدعاء الأدوات) لكل أداة استنادًا إلى وثائق كل مشروع.",
    "metaDescription": "استخدم OpenAI SDK مع LM Studio (1234) وOllama (11434) وvLLM (8000) وllama-server (8080): نقاط النهاية وPython وNode.js والبث وإعداد أدوات البرمجة.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-ar.webp",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**يوفّر LM Studio وOllama وvLLM وllama-server من llama.cpp نقاط نهاية REST بصيغة OpenAI على localhost. لاستخدام نموذج محلي مع OpenAI SDK الرسمي لـ Python أو Node.js، اضبط base_url على الخادم المحلي (في Ollama: http://localhost:11434/v1) ومرّر api_key بقيمة بديلة.**",
    "audience": "المبتدئون الذين يشغّلون أول نموذج LLM محلي على عتاد استهلاكي",
    "dateModified": "2026-12-13",
    "readTime": "11 دقائق للقراءة",
    "educationalLevel": "Beginner to Advanced",
    "primaryTerm": "OpenAI-compatible API",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "حقائق سريعة",
        "anchor": "#quick-facts"
      },
      {
        "label": "ما المقصود بالتوافق مع OpenAI؟",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "endpoint واجهة Ollama",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python: استخدام مكتبة OpenAI الرسمية",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js: SDK الخاص بـ OpenAI",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio: خادم متوافق مع OpenAI",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript: الاستخدام في المتصفح",
        "anchor": "#javascript-browser"
      },
      {
        "label": "متقدم: الاستجابات المتدفقة",
        "anchor": "#streaming-responses"
      },
      {
        "label": "متقدم: استدعاء الدوال",
        "anchor": "#function-calling"
      },
      {
        "label": "إعداد Aider و Cline و Roo Code",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "واجهات نماذج LLM المحلية حسب المنطقة",
        "anchor": "#regional-context"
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
            "text": "يوفّر LM Studio وOllama وvLLM وllama-server واجهة REST متوافقة مع OpenAI على localhost، لذا يحتاج الكود المكتوب لـ OpenAI SDK (Python أو Node.js) عادةً إلى base_url جديد وapi_key بقيمة بديلة فقط للتخاطب مع نموذج محلي."
          },
          {
            "type": "plain-terms",
            "text": "إن كان لديك كود يستدعي واجهة OpenAI API، فيمكنك توجيهه إلى برنامج يعمل على حاسوبك بدلًا من ذلك. تغيّر العنوان (base_url) والمفتاح؛ أما شكل الطلب والاستجابة فيبقى كما هو. ولكل خادم جزء مختلف من الواجهة يدعمه، فتحقّق من وثائقه أن المعاملات التي تستخدمها مدعومة."
          }
        ],
        "items": [
          "يقدّم Ollama نقاط نهاية بنمط OpenAI على `http://localhost:11434/v1`: chat completions وcompletions وmodels وembeddings وresponses (بلا حالة فقط).",
          "في مكتبة OpenAI لـ Python اضبط `base_url=\"http://localhost:11434/v1\"` وأي `api_key` بديل؛ يتجاهل Ollama المفتاح.",
          "يعمل النمط نفسه في Node.js ومع LM Studio (المنفذ 1234) وvLLM (المنفذ 8000) وllama-server (المنفذ 8080 عند التشغيل مع `--port 8080`).",
          "التوافق جزئي: يوثّق كل مشروع الحقول التي لا يدعمها (فمثلًا لا يدعم Ollama `tool_choice` ولا logprobs)، فاختبر المعاملات التي تعتمد عليها.",
          "البث واستدعاء الأدوات موثّقان لهذه الخوادم؛ ويعتمد استدعاء الأدوات أيضًا على النموذج الذي تحمّله.",
          "تقبل أدوات Aider وCline وRoo Code عنوان Base URL نفسه. لم يتلقَّ Aider أي تحديث منذ 22 مايو 2026، ومستودع Roo Code مؤرشف، فتحقّق منهما قبل الاعتماد عليهما."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ حقائق سريعة",
        "content": [
          "**واجهة Ollama:** `http://localhost:11434/v1` -- chat completions وcompletions وembeddings وmodels وresponses (من دون responses ذات حالة). أحدث إصدار v0.40.22، 5 ديسمبر 2026.",
          "**واجهة LM Studio:** `http://localhost:1234/v1` -- chat completions وcompletions وembeddings وmodels وresponses. أحدث إدخال في سجل التغييرات: 9 ديسمبر 2026.",
          "**واجهة vLLM:** `http://localhost:8000/v1` -- تُشغَّل بالأمر `vllm serve <model>`. أحدث إصدار v0.35.0، 8 ديسمبر 2026.",
          "**واجهة llama.cpp:** `http://localhost:8080/v1` -- تُشغَّل بالأمر `llama-server -m model.gguf --port 8080`. أحدث إصدار: 4 ديسمبر 2026.",
          "**تغيير الكود:** سطران -- `base_url` و`api_key`. وقد تحتاج المعاملات التي لا يدعمها الخادم إلى تعديلات إضافية.",
          "**أدوات البرمجة بالذكاء الاصطناعي:** تستخدم Aider وCline وRoo Code قيمة base_url نفسها. آخر التحديثات: Cline 11 ديسمبر 2026، وAider 22 مايو 2026 (متوقف)، وRoo Code 15 مايو 2026 (المستودع مؤرشف).",
          "**المصادقة:** يتجاهل Ollama المفتاح؛ والمصادقة في LM Studio معطّلة افتراضيًا؛ ويقبل vLLM وllama-server الخيار `--api-key`. وخارج localhost أضف وكيلًا عكسيًا مع مصادقة.",
          "**النموذج المستخدم في أمثلة الكود:** Qwen3 8B (`qwen3:8b`، حجم التنزيل 5.2 GB، ويدعم الأدوات بحسب مكتبة Ollama) أو Llama 3.2 3B (`llama3.2:3b`، نحو 2.0 GB)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "ماذا يعني متوافق مع OpenAI؟",
        "content": [
          "**متوافق مع OpenAI يعني أن endpoint الواجهة يعيد الاستجابات بالتنسيق نفسه الذي تستخدمه واجهة OpenAI.** يتيح ذلك لأي مكتبة أو أداة مبنية لـ OpenAI أن تعمل مع النماذج المحلية بمجرد توجيهها إلى عنوان URL مختلف. اطّلع على كيفية مقارنة [Ollama مقابل LM Studio](/ar/local-llms/ollama-vs-lm-studio) في تطبيقهما لهذا المعيار.",
          "مثال: ترسل مكتبة Python الخاصة بـ OpenAI الطلبات هكذا:",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "تقبل واجهة Ollama شكل الطلب نفسه على `localhost:11434/v1/chat/completions` لنقاط النهاية المدعومة (راجع ملاحظات التوافق في المصادر) وتعيد الاستجابة بصيغة OpenAI:",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "بما أن التنسيق مشترك، فلا حاجة لتعلّم واجهة جديدة أو إعادة كتابة معظم شيفرتك.",
          "---",
          "🔍 **هل تعلم؟** صيغة OpenAI API تُقلَّد على نطاق واسع. يوثّق Ollama وLM Studio وvLLM وllama.cpp نقاط نهاية متوافقة مع OpenAI، وتقدّم Anthropic وGoogle طبقات توافق أيضًا. تصف Anthropic طبقتها بأنها مخصّصة أساسًا لاختبار قدرات النماذج ومقارنتها، وأنها لا تُعدّ حلًا طويل الأمد أو جاهزًا للإنتاج في معظم الحالات ([المصدر](https://platform.claude.com/docs/en/api/openai-sdk))؛ وتذكر Google أن دعمها لمكتبات OpenAI لا يزال في مرحلة تجريبية ([المصدر](https://aistudio.google.com/docs/openai)). يغطي كل تطبيق جزءًا من الصيغة فقط، فاختبر المعاملات التي تعتمد عليها."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-ar.webp",
        "imageCaption": "يتطلب التبديل من OpenAI إلى Ollama تعديل سطرين -- base_url و api_key -- وتبقى بقية الشيفرة كما هي في الغالب."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "ما هو endpoint واجهة Ollama؟",
        "content": "**عند تشغيل `ollama serve`، يبدأ Ollama واجهة REST API على `http://localhost:11434`.** الـ endpoints المتوافقة مع OpenAI هي:",
        "rows": [
          {
            "نقطة النهاية": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "الوصف": "يكافئ `/chat/completions` الخاصة بـ OpenAI"
          },
          {
            "نقطة النهاية": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "الوصف": "يكافئ `/completions` الخاصة بـ OpenAI"
          },
          {
            "نقطة النهاية": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "الوصف": "يحوّل النص إلى متجهات"
          },
          {
            "نقطة النهاية": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "الوصف": "يسرد النماذج المتاحة"
          },
          {
            "نقطة النهاية": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "الوصف": "بلا حالة فقط (لا يدعم previous_response_id)"
          }
        ],
        "columns": [
          "نقطة النهاية",
          "URL",
          "الوصف"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-ar.webp",
        "imageCaption": "يستقبل Ollama الطلب بصيغة OpenAI على جهازك ويشغّل الاستدلال هناك، وتعود الاستجابة بالصيغة المتوافقة مع OpenAI نفسها. تذهب الطلبات إلى الخادم المحلي، أما تنزيل النموذج فما زال يحتاج إلى الإنترنت."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "كيف تستخدم واجهة Ollama مع Python (مكتبة OpenAI)؟",
        "content": [
          "**ثبّت مكتبة OpenAI ووجّهها إلى localhost.**",
          "🔍 **نصيحة احترافية:** عيّن `OPENAI_BASE_URL=http://localhost:11434/v1` كمتغيّر بيئة. تقرأ العديد من الأدوات (LangChain و LlamaIndex و aider) هذا المتغيّر تلقائياً — دون أي تغييرات برمجية. يمكنك التبديل بين OpenAI و Ollama عبر تعديل متغيّر بيئة واحد فقط."
        ],
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "كيف تستخدم واجهة Ollama مع Node.js؟",
        "content": "**ثبّت SDK الخاص بـ OpenAI واربطه بنسخة Ollama المحلية لديك.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "كيف تستخدم خادم LM Studio المتوافق مع OpenAI (localhost:1234)",
        "content": [
          "**يقدّم LM Studio نقاط نهاية متوافقة مع OpenAI على `http://localhost:1234/v1`.** نزّل نموذجًا، وافتح تبويب Developer وفعّل \"Start server\" (أو شغّل `lms server start` في الطرفية). يوثّق LM Studio المسارات `/v1/models` و`/v1/chat/completions` و`/v1/completions` و`/v1/embeddings` و`/v1/responses`. المصادقة معطّلة افتراضيًا؛ وإذا فعّلتها في Server Settings احتاج كل طلب إلى رمز API يُرسل بالصيغة `Authorization: Bearer <token>`، ولن يعمل المفتاح البديل بعد ذلك.",
          "يعمل كود Python وNode.js نفسه مع LM Studio -- غيّر المنفذ فقط. يبدأ vLLM بالأمر `vllm serve Qwen/Qwen3-8B` (المنفذ 8000) ويبدأ llama.cpp بالأمر `llama-server -m model.gguf --port 8080` (المنفذ 8080). يناسب LM Studio من يريد تصفّح النماذج بصريًا؛ ويُعدّ Ollama خيارًا شائعًا للبرمجة النصية والأتمتة."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "المنصة": "[LM Studio](https://lmstudio.ai)",
            "المنفذ": "localhost:1234",
            "الأنسب لـ": "مستخدمو الواجهة الرسومية، الإدارة البصرية للنماذج",
            "يتطلب GPU": "لا (يعمل على CPU)",
            "آخر تحديث": "9 ديسمبر 2026"
          },
          {
            "المنصة": "[Ollama](https://ollama.com)",
            "المنفذ": "localhost:11434",
            "الأنسب لـ": "النصوص البرمجية، الأتمتة، الإنتاج",
            "يتطلب GPU": "لا (يعمل على CPU)",
            "آخر تحديث": "v0.40.22 · 5 ديسمبر 2026"
          },
          {
            "المنصة": "[vLLM](https://github.com/vllm-project/vllm)",
            "المنفذ": "localhost:8000",
            "الأنسب لـ": "تعدد وحدات GPU، خوادم عالية الأداء",
            "يتطلب GPU": "مُوصى بها",
            "آخر تحديث": "v0.35.0 · 8 ديسمبر 2026"
          },
          {
            "المنصة": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "المنفذ": "localhost:8080 (--port 8080)",
            "الأنسب لـ": "خادم C++ خفيف، نماذج GGUF",
            "يتطلب GPU": "لا (يعمل على CPU)",
            "آخر تحديث": "4 ديسمبر 2026"
          }
        ],
        "columns": [
          "المنصة",
          "المنفذ",
          "الأنسب لـ",
          "يتطلب GPU",
          "آخر تحديث"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "كيف تستخدم واجهة Ollama من JavaScript في المتصفح؟",
        "content": [
          "**يتطلب استدعاء Ollama من JavaScript على جانب المتصفح أن يكون المتصفح والخادم على الجهاز نفسه (أو أن يكون CORS مسموحاً).** لأسباب أمنية، لا تعمل طلبات المتصفح إلى localhost إلا إذا كان JavaScript يُقدَّم أيضاً من localhost. اطّلع على [أفضل واجهات نماذج LLM المحلية](/ar/local-llms/best-local-llm-frontends) للحصول على واجهات جاهزة للمتصفح تتعامل مع ذلك بشفافية.",
          "إذا كنت بحاجة إلى استدعاء Ollama من متصفح على عنوان IP مختلف، فاضبط proxy لـ CORS أو استخدم middleware على جانب الخادم."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "كيف تبث الاستجابات token بـ token؟",
        "content": "**يتيح لك البث المتدفق عرض الاستجابات أثناء توليدها، token بـ token، بدلاً من انتظار الاستجابة الكاملة.** يعمل البث المتدفق مع جميع النماذج المحلية عبر الواجهة المتوافقة مع OpenAI.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "هل يستطيع نموذجك المحلي استدعاء الدوال؟",
        "content": [
          "**نعم، يعمل استدعاء الدوال مع النماذج المحلية عبر واجهة OpenAI.** تُعرّف مخطط دالة، ويستطيع النموذج الرد بوسائط لتمريرها إلى دالتك. يتيح ذلك لـ [أفضل نماذج LLM المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) أن تتكامل مع منظومة أدواتك.",
          "يعتمد استدعاء الأدوات على النموذج والخادم. تضع مكتبة Ollama وسم القدرة \"tools\" على النماذج التي تدعم الأدوات (مثل `qwen3:8b` على [ollama.com/library/qwen3](https://ollama.com/library/qwen3))؛ تحقّق من الوسم على النموذج الذي تسحبه. قد تعيد النماذج الصغيرة وسائط بصيغة خاطئة، فتحقّق من JSON قبل تنفيذ أي دالة. ويحتاج vLLM إلى خياري التشغيل `--enable-auto-tool-choice` و`--tool-call-parser` لاستدعاء الأدوات؛ راجع وثائقه.",
          "بروتوكول Model Context Protocol (MCP) بروتوكول مفتوح مستقل لربط الأدوات بتطبيقات الذكاء الاصطناعي. وهو لا يغيّر نقاط النهاية في هذه الصفحة: يمكن لعميل يدعم MCP تمرير الأدوات التي يكتشفها إلى نموذج خلف خادم متوافق مع OpenAI بوصفها تعريفات `tools`، ولذلك يبقى المثال أدناه صالحًا.",
          "عند استخدام الواجهات المتوافقة مع OpenAI محلياً، يعمل الإخراج المنظَّم ووضع JSON تماماً كما هو الحال مع الواجهات السحابية. لفرض مطابقة المخطط والتحكم في التنسيق على النماذج المحلية والسحابية، اطّلع على [الإخراج المنظَّم ووضع JSON](https://www.promptquorum.com/prompt-engineering/structured-output-and-json-mode).",
          "تقبل الواجهات المتوافقة مع OpenAI تنسيقات الـ prompt نفسها التي تقبلها الإصدارات السحابية — رسائل النظام ورسائل المستخدم والإخراج المنظَّم. تنطبق المكتبة الكاملة لـ [تقنيات هندسة الـ prompt](https://www.promptquorum.com/prompt-engineering) مباشرة على استدعاءات الواجهة المحلية."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "كيف تربط Aider أو Cline أو Roo Code بنموذج محلي؟",
        "content": [
          "⚠️ **تحذير:** لم يتلقَّ Aider أي تحديث على GitHub منذ 22 مايو 2026 (آخر إصدار v0.86.0 في 9 أغسطس 2025)، ومستودع Roo Code مؤرشف (آخر تحديث 15 مايو 2026). قد يكون كلاهما بلا صيانة -- تحقّق قبل الاعتماد عليهما. وآخر تحديث لـ Cline كان في 11 ديسمبر 2026.",
          "**وجّه Aider أو Cline أو Roo Code إلى base_url نفسه المتوافق مع OpenAI المستخدم في بقية هذا الدليل -- `http://localhost:11434/v1` لـ Ollama أو `http://localhost:1234/v1` لـ LM Studio -- واستخدم أي سلسلة نصية كمفتاح API.** تتيح الأدوات الثلاث جميعها وضع مزوّد عام \"OpenAI Compatible\" مصمَّم تحديداً لهذه الحالة.",
          "تشترك Cline و Roo Code (وهي نسخة مشتقة من Cline) في نمط الإعداد نفسه: افتح إعدادات الإضافة في VS Code، واختر مزوّد OpenAI Compatible API، وأدخل Base URL وأي مفتاح API، ثم أدخل اسم النموذج الدقيق كما يظهر في `ollama list` أو في متصفح النماذج الخاص بـ LM Studio.",
          "تتصل Aider عبر الطبقة المتوافقة مع OpenAI نفسها باستخدام متغيّرَي البيئة `OPENAI_API_BASE` و `OPENAI_API_KEY` (أو خيارات سطر الأوامر المكافئة) الموجَّهة إلى خادمك المحلي. تملك Aider أيضاً دعماً أصلياً لـ Ollama عبر بادئة مزوّد خاصة بها -- راجع توثيق Aider الحالي للطريقة المفضَّلة، لأن أسماء الخيارات الدقيقة تتغيّر بين الإصدارات.",
          "استخدم هذه الأدوات مع النماذج المحلية إذا أردت تكلفة API صفرية أثناء التطوير، أو كان يجب أن يبقى كودك على جهازك، أو كنت تختبر الموجّهات قبل الانتقال إلى نموذج سحابي. أما الاستدلال ذو السياق الطويل الذي لا يستطيع نموذج محلي صغير التعامل معه بدقة، فاستخدم نموذجًا سحابيًا أو نموذجًا محليًا أكبر يناسب عتادك."
        ],
        "rows": [
          {
            "الأداة": "[Cline](https://cline.bot)",
            "موقع الإعداد": "إعدادات إضافة VS Code ← API Provider ← OpenAI Compatible",
            "Base URL المحلي": "http://localhost:11434/v1 (Ollama) أو :1234/v1 (LM Studio)",
            "آخر تحديث": "11 ديسمبر 2026"
          },
          {
            "الأداة": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "موقع الإعداد": "إعدادات إضافة VS Code ← API Provider (النمط نفسه لـ Cline)",
            "Base URL المحلي": "http://localhost:11434/v1 (Ollama) أو :1234/v1 (LM Studio)",
            "آخر تحديث": "مؤرشف · 15 مايو 2026"
          },
          {
            "الأداة": "[Aider](https://aider.chat)",
            "موقع الإعداد": "متغيّرا البيئة OPENAI_API_BASE / OPENAI_API_KEY أو خيارات CLI",
            "Base URL المحلي": "http://localhost:11434/v1 (Ollama) أو :1234/v1 (LM Studio)",
            "آخر تحديث": "22 مايو 2026 (متوقف)"
          }
        ],
        "columns": [
          "الأداة",
          "موقع الإعداد",
          "Base URL المحلي",
          "آخر تحديث"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "واجهات نماذج LLM المحلية المتوافقة مع OpenAI حسب المنطقة",
        "content": [
          "**الاتحاد الأوروبي / GDPR:** عندما يعمل النموذج على جهازك، تُرسل الموجّهات إلى عملية على هذا الجهاز بدلًا من واجهة سحابية، فيقل ما يُشارك من بيانات شخصية مع أطراف ثالثة (وهو إجراء لتقليل البيانات بموجب المادة 5 من GDPR). لا يجعل ذلك وحده النشر متوافقًا مع GDPR: فالغرض والأساس القانوني والسجلات والتحكم في الوصول تظل سارية. وإذا كنت تبني أنظمة ذكاء اصطناعي لعملاء في الاتحاد الأوروبي فراجع الجدول الزمني لقانون الذكاء الاصطناعي الأوروبي على حدة؛ فهذه الصفحة لا تغطيه.",
          "**اليابان / APPI:** يعتمد تحديد ما إذا كان إرسال البيانات الشخصية إلى مزوّد سحابي يُعدّ تقديمًا إلى طرف ثالث أو نقلًا عبر الحدود بموجب قانون حماية المعلومات الشخصية الياباني على العقد والوقائع. والمعالجة على جهاز تشغّله بنفسك تلغي خطوة الإرسال هذه، لكن التزاماتك تجاه البيانات التي تحتفظ بها تبقى قائمة. تعتمد السرعة على عتادك، فقِس Qwen3 8B (حجم التنزيل 5.2 GB بحسب مكتبة Ollama) على جهازك.",
          "**الصين / قواعد البيانات:** قد تسري القواعد الصينية الخاصة بالمعلومات الشخصية وتصدير البيانات (قانون حماية المعلومات الشخصية وقانون أمن البيانات وقانون الأمن السيبراني) عندما تغادر البيانات البلاد. وتشغيل الاستدلال على جهاز داخل شبكتك يعني أن الموجّهات لا تُرسل إلى واجهة في الخارج. أما هل يستوفي نشر معيّن شرط التوطين فمسألة قانونية لا تجيب عنها هذه الصفحة.",
          "هذا القسم معلومات عامة وليس استشارة قانونية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ما هي الأخطاء الشائعة مع واجهات نماذج LLM المحلية المتوافقة مع OpenAI؟",
        "items": [
          "**اعتبار المفتاح البديل حماية.** يتجاهل Ollama قيمة api_key، ويتجاهلها LM Studio ما دامت المصادقة معطّلة، لذا لا يحمي المفتاح البديل شيئًا: فكل من يستطيع الوصول إلى المنفذ يمكنه استخدام الخادم. وإذا فعّلت المصادقة في LM Studio أو شغّلت vLLM أو llama-server مع `--api-key`، فيجب إرسال المفتاح أو الرمز الحقيقي.",
          "**عدم إدراك أن اسم النموذج مهم.** إذا استدعيت `/chat/completions` بـ `model=\"gpt-4\"` بينما لم تنزّل سوى `llama3.2:3b` في Ollama، سيفشل الطلب. استخدم أسماء النماذج الدقيقة من `ollama list`.",
          "**افتراض أن Ollama يحتاج إلى الإنترنت.** بعد سحب النموذج لا تحتاج الواجهة المحلية إلى اتصال بالإنترنت. لكن إذا حاولت شيفرة Python لديك الاتصال بخوادم OpenAI أولاً (افتراضياً)، فستفشل. عيّن `base_url` صراحةً دائماً.",
          "**أخطاء CORS من المتصفح.** إذا استدعيت Ollama من نص برمجي على جانب المتصفح وحصلت على خطأ CORS، فهذا يعني أن المتصفح حظر الطلب لأسباب أمنية. اطّلع على [نماذج LLM المحلية مع VS Code و Cursor](/ar/local-llms/local-llms-with-vscode-cursor) للحصول على حلول قائمة على المحرر تتجاوز CORS.",
          "**عدم تعيين stream=True عند توقّع البث المتدفق.** إذا أردت استجابات token بـ token، فيجب أن تعيّن `stream=True` صراحةً في الطلب. افتراضياً، ينتظر الاستجابة الكاملة.",
          "**استخدام نموذج 3B لكل شيء.** تستخدم كثير من الدروس Llama 3.2 3B لأن حجم تنزيله نحو 2.0 GB. إن سمح عتادك فجرّب `qwen3:8b` (حجم التنزيل 5.2 GB) بكود API نفسه. واستخدم نماذج 3B أساسًا لاختبار تكامل الواجهة.",
          "**عدم تعيين `OLLAMA_NUM_PARALLEL` للطلبات المتزامنة.** افتراضياً، يعالج Ollama عدداً قليلاً من الطلبات المتوازية لكل نموذج. للتطبيقات متعددة المستخدمين أو مجموعات الاختبار المتوازية، عيّن `OLLAMA_NUM_PARALLEL=4` (أو أكثر) للتعامل مع استدعاءات الواجهة المتزامنة. بدون ذلك، قد تُصطفّ الطلبات وقد يرتفع زمن الاستجابة.",
          "---",
          "⚠️ **تحذير:** لا تملك واجهة Ollama أي مصادقة افتراضياً. إذا كشفتها لشبكتك (`OLLAMA_HOST=0.0.0.0`)، فيمكن لأي شخص على تلك الشبكة إرسال الطلبات وتحميل النماذج واستهلاك موارد GPU. للإعدادات متعددة المستخدمين أو الإنتاجية، ضع reverse proxy (nginx أو Caddy) مع مصادقة أمام Ollama — لا تكشف المنفذ 11434 مباشرة للإنترنت أبداً."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "الأسئلة الشائعة حول واجهات نماذج LLM المحلية",
        "faqs": [
          {
            "q": "هل أحتاج إلى تعديل شيفرة OpenAI الخاصة بي لاستخدام Ollama؟",
            "a": "لا. عيّن `base_url=\"http://localhost:11434/v1\"` و `api_key=\"ollama\"`. يبقى كل ما عداهما كما هو. إذا كانت لديك شيفرة تستخدم مكتبة OpenAI، فغيّر هذين السطرين وستعمل مع نموذجك المحلي."
          },
          {
            "q": "هل يمكنني استخدام الواجهة من حاسوب آخر على شبكتي؟",
            "a": "نعم. افتراضياً، يستمع Ollama على localhost فقط. للسماح بالوصول عبر الشبكة، عيّن متغيّر البيئة `OLLAMA_HOST=0.0.0.0:11434` قبل تشغيل Ollama. ثم وجّه شيفرتك إلى `http://<عنوان-ip-الجهاز>:11434/v1`. انتبه للأمان -- استخدم جدار حماية إن كان الإعداد إنتاجياً."
          },
          {
            "q": "هل يملك LM Studio واجهة متوافقة مع OpenAI؟",
            "a": "نعم. يقدّم LM Studio نقاط نهاية متوافقة مع OpenAI على `http://localhost:1234/v1` (بما فيها `/v1/chat/completions` و`/v1/embeddings` و`/v1/models` و`/v1/responses`). افتح تبويب Developer وفعّل \"Start server\"، أو شغّل `lms server start`. استخدم كود Python أو Node.js نفسه كما مع Ollama -- المنفذ وحده يتغيّر."
          },
          {
            "q": "هل يمكنني استدعاء عدة نماذج في وقت واحد؟",
            "a": "إذا كانت محمَّلة في Ollama، فنعم. لكن انتبه إلى أن تشغيل نموذجين في وقت واحد يضاعف استخدام VRAM. يجب أن تتوفر لديك ذاكرة GPU كافية."
          },
          {
            "q": "هل الواجهة مصادَق عليها؟",
            "a": "ليس افتراضيًا. يتجاهل خادم Ollama المحلي قيمة api_key، لذا يستطيع كل من يصل إلى المنفذ استخدامه. المصادقة في LM Studio معطّلة افتراضيًا ويمكن اشتراط رمز API (Server Settings)؛ ويقبل vLLM وllama-server الخيار `--api-key`. وإذا عرّضت أيًّا منها خارج localhost فضع أمامه وكيلًا عكسيًا مع مصادقة."
          },
          {
            "q": "كيف أستخدم البث المتدفق مع واجهة OpenAI الخاصة بـ Ollama؟",
            "a": "عيّن stream=True في استدعائك لمكتبة OpenAI. يعيد Ollama server-sent events (SSE) مع كل token. في Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "هل يدعم Ollama استدعاء الدوال / استخدام الأدوات عبر الواجهة؟",
            "a": "نعم، للنماذج التي تحمل وسم القدرة \"tools\" في مكتبة Ollama (مثل `qwen3:8b`). مرّر `tools=[...]` كما مع OpenAI. وتذكر وثائق التوافق في Ollama أن tools مدعومة في chat completions بينما `tool_choice` غير مدعوم. قد تعيد النماذج الصغيرة وسائط بصيغة خاطئة، فتحقّق منها قبل تنفيذ الدالة."
          },
          {
            "q": "ما هو MCP وكيف يرتبط بالواجهة المتوافقة مع OpenAI؟",
            "a": "MCP (Model Context Protocol) بروتوكول مفتوح مستقل لربط الأدوات ومصادر البيانات بتطبيقات الذكاء الاصطناعي. وهو لا يحلّ محل نقاط النهاية المتوافقة مع OpenAI: يمكن لعميل يدعم MCP تمرير الأدوات التي يكتشفها إلى نموذج محلي بوصفها تعريفات `tools`، لذا يبقى مثال استدعاء الدوال في هذه الصفحة صالحًا. وللتكاملات البسيطة يكفي استدعاء الدوال."
          },
          {
            "q": "ما الفرق بين /api/generate و /v1/chat/completions في Ollama؟",
            "a": "/api/generate هو endpoint Ollama الأصلي ذو الدور الواحد. أما /v1/chat/completions فهو endpoint المتوافق مع OpenAI متعدد الأدوار. استخدم /v1/chat/completions لجميع المشاريع الجديدة -- فهو يدعم سجل المحادثة ومتوافق مع مكتبات OpenAI."
          },
          {
            "q": "هل يمكنني استخدام vLLM كواجهة متوافقة مع OpenAI؟",
            "a": "نعم. شغّله بالأمر `vllm serve Qwen/Qwen3-8B`؛ فيقدّم نقاط نهاية متوافقة مع OpenAI (`/v1/chat/completions` و`/v1/completions` و`/v1/embeddings` و`/v1/responses` و`/v1/models`) على http://localhost:8000/v1 افتراضيًا. استخدم كود العميل نفسه كما مع Ollama مع اسم النموذج الذي شغّلته. ويُوصى باستخدام GPU."
          },
          {
            "q": "كيف أستخدم واجهة Ollama مع حزمة Node.js openai؟",
            "a": "استورد OpenAI من openai. اضبط baseURL: \"http://localhost:11434/v1\" وapiKey: \"ollama\" في المُنشئ، ثم استدعِ client.chat.completions.create() كما مع واجهة OpenAI. غيّر base_url وapi_key، وراجع ملاحظات التوافق في المصادر لمعرفة الميزات غير المدعومة."
          },
          {
            "q": "كيف أبدّل بين Ollama و OpenAI في الشيفرة نفسها؟",
            "a": "استخدم متغيّر بيئة: عيّن USE_LOCAL=true لـ Ollama (base_url http://localhost:11434/v1، api_key \"ollama\") و USE_LOCAL=false لـ OpenAI. تقبل مكتبة Python الخاصة بـ OpenAI الـ base_url كوسيط للمُنشئ. عيّن USE_LOCAL=false في الإنتاج للتبديل إلى OpenAI دون تعديل أي شيفرة أخرى."
          },
          {
            "q": "هل يمكنني استخدام الواجهة المتوافقة مع OpenAI مع LangChain؟",
            "a": "نعم. استخدم ChatOpenAI مع base_url=\"http://localhost:11434/v1\" وapi_key=\"ollama\". تعمل استدعاءات المحادثة الأساسية والبث والتضمينات عادةً بهذا التغيير وحده؛ أما استدعاء الأدوات والمخرجات المنظّمة وبعض المعاملات الأخرى فتعتمد على النموذج والخادم، فاختبر سلسلتك الخاصة. ولدى LangChain أيضًا فئة ChatOllama مخصصة لميزات Ollama الخاصة."
          },
          {
            "q": "كيف أستخدم llama-server من llama.cpp كواجهة متوافقة مع OpenAI؟",
            "a": "شغّل `llama-server -m model.gguf --port 8080`، ثم اضبط base_url على `http://localhost:8080/v1` واستخدم أي api_key بديل. وتذكر وثائق خادم llama.cpp الخيار `--api-key` إن أردت اشتراط مفتاح."
          },
          {
            "q": "كيف أستخدم Aider مع نموذج محلي عبر Ollama أو LM Studio؟",
            "a": "اضبط متغيرَي البيئة `OPENAI_API_BASE` و`OPENAI_API_KEY` (أو خيارات سطر الأوامر المقابلة) على http://localhost:11434/v1 (Ollama) أو http://localhost:1234/v1 (LM Studio) مع أي سلسلة كمفتاح. ولدى Aider أيضًا دعم أصلي لـ Ollama عبر بادئة المزوّد الخاصة به؛ راجع وثائقه للطريقة الحالية. لم يتلقَّ Aider أي تحديث على GitHub منذ 22 مايو 2026، فتأكد أنه يعمل مع إعدادك."
          },
          {
            "q": "هل يمكن لـ Cline أو Roo Code استخدام نماذج محلية عبر LM Studio أو Ollama؟",
            "a": "نعم. تتضمن إضافتا VS Code كلتاهما خيار \"OpenAI Compatible\" في الإعدادات. أدخل http://localhost:11434/v1 (Ollama) أو http://localhost:1234/v1 (LM Studio) كعنوان Base URL، وأي سلسلة كمفتاح API، والاسم الدقيق للنموذج. Roo Code تفرّع من Cline ومستودعه على GitHub مؤرشف (آخر تحديث 15 مايو 2026)، بينما كان آخر تحديث لـ Cline في 11 ديسمبر 2026."
          },
          {
            "q": "كيف أُعدّ LM Studio كخادم واجهة OpenAI محلي؟",
            "a": "افتح LM Studio ونزّل نموذجًا وحمّله، ثم افتح تبويب Developer وفعّل \"Start server\" (أو شغّل `lms server start`). يستجيب الخادم على http://localhost:1234/v1. ثبّت الـ SDK (`pip install openai`) ثم: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` واستدعِ `client.chat.completions.create()` كما مع OpenAI. وإذا فعّلت المصادقة فاستخدم رمز API كمفتاح."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) -- اضبط Ollama لكشف الواجهة.",
          "[Ollama مقابل LM Studio](/ar/local-llms/ollama-vs-lm-studio) -- كلاهما يكشف عن واجهات متوافقة مع OpenAI.",
          "[نماذج LLM المحلية لسير عمل البرمجة](/ar/local-llms/local-llms-for-coding-workflows) -- استخدام Aider و Cline وأدوات برمجة أخرى بالذكاء الاصطناعي مع النماذج المحلية.",
          "[أفضل واجهات نماذج LLM المحلية](/ar/local-llms/best-local-llm-frontends) -- واجهات تستخدم هذه الواجهة داخلياً.",
          "[نماذج LLM المحلية مع VS Code و Cursor](/ar/local-llms/local-llms-with-vscode-cursor) -- محررات شيفرة تستخدم هذه الواجهة.",
          "[Text-Generation-WebUI مقابل vLLM مقابل llama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- خلفيات مختلفة تكشف عن هذه الواجهة.",
          "[حزمة تطوير نماذج LLM المحلية](/ar/local-llms/local-llm-developer-stack) -- للحصول على حزمة كاملة من 3 مستويات (CLI ← API ← الإنتاج) تتجاوز إعداد توافق الواجهة.",
          "[الإخراج المنظَّم ووضع JSON](/prompt-engineering/structured-output-and-json-mode) -- استخدام الواجهة لفرض تنسيق الإخراج.",
          "[Prompt Chaining](/prompt-engineering/prompt-chaining) -- بناء خطوط معالجة واجهة متعددة الخطوات بنماذج محلية.",
          "[Constrained Prompting](/prompt-engineering/constrained-prompting) -- فرض التنسيق على مستوى الواجهة.",
          "[نماذج LLM المحلية بلا واجهة (headless): تشغيل النماذج دون واجهة مستخدم (2026)](/ar/local-llms/headless-local-llms) -- نشر نماذج LLM المحلية بلا واجهة"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (الوثائق); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (الإصدار 5 ديسمبر 2026); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (الوثائق); [changelog](https://lmstudio.ai/changelog) (9 ديسمبر 2026)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (الوثائق); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (الإصدار 8 ديسمبر 2026)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (الوثائق); [releases](https://github.com/ggml-org/llama.cpp/releases) (4 ديسمبر 2026)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (11 ديسمبر 2026); Aider: [repository](https://github.com/Aider-AI/aider) (22 مايو 2026); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (15 مايو 2026)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "واجهة API المتوافقة مع OpenAI في LM Studio وOllama وvLLM وllama.cpp: Python وNode.js وAider وCline وRoo Code (2026)",
      "description": "استخدم OpenAI SDK مع LM Studio (1234) وOllama (11434) وvLLM (8000) وllama-server (8080): نقاط النهاية وPython وNode.js والبث وإعداد أدوات البرمجة.",
      "url": "https://www.promptquorum.com/ar/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
      "inLanguage": "ar",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "المبتدئون الذين يشغّلون أول نموذج LLM محلي على عتاد استهلاكي"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "الاستدلال المحلي لنماذج LLM"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "مكتبة Python الخاصة بـ OpenAI"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "educationalLevel": "Beginner to Advanced",
      "proficiencyLevel": "Intermediate"
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "هل أحتاج إلى تعديل شيفرة OpenAI الخاصة بي لاستخدام Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. عيّن `base_url=\"http://localhost:11434/v1\"` و `api_key=\"ollama\"`. يبقى كل ما عداهما كما هو. إذا كانت لديك شيفرة تستخدم مكتبة OpenAI، فغيّر هذين السطرين وستعمل مع نموذجك المحلي."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني استخدام الواجهة من حاسوب آخر على شبكتي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. افتراضياً، يستمع Ollama على localhost فقط. للسماح بالوصول عبر الشبكة، عيّن متغيّر البيئة `OLLAMA_HOST=0.0.0.0:11434` قبل تشغيل Ollama. ثم وجّه شيفرتك إلى `http://<عنوان-ip-الجهاز>:11434/v1`. انتبه للأمان -- استخدم جدار حماية إن كان الإعداد إنتاجياً."
          }
        },
        {
          "@type": "Question",
          "name": "هل يملك LM Studio واجهة متوافقة مع OpenAI؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. يقدّم LM Studio نقاط نهاية متوافقة مع OpenAI على `http://localhost:1234/v1` (بما فيها `/v1/chat/completions` و`/v1/embeddings` و`/v1/models` و`/v1/responses`). افتح تبويب Developer وفعّل \"Start server\"، أو شغّل `lms server start`. استخدم كود Python أو Node.js نفسه كما مع Ollama -- المنفذ وحده يتغيّر."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني استدعاء عدة نماذج في وقت واحد؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "إذا كانت محمَّلة في Ollama، فنعم. لكن انتبه إلى أن تشغيل نموذجين في وقت واحد يضاعف استخدام VRAM. يجب أن تتوفر لديك ذاكرة GPU كافية."
          }
        },
        {
          "@type": "Question",
          "name": "هل الواجهة مصادَق عليها؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ليس افتراضيًا. يتجاهل خادم Ollama المحلي قيمة api_key، لذا يستطيع كل من يصل إلى المنفذ استخدامه. المصادقة في LM Studio معطّلة افتراضيًا ويمكن اشتراط رمز API (Server Settings)؛ ويقبل vLLM وllama-server الخيار `--api-key`. وإذا عرّضت أيًّا منها خارج localhost فضع أمامه وكيلًا عكسيًا مع مصادقة."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أستخدم البث المتدفق مع واجهة OpenAI الخاصة بـ Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "عيّن stream=True في استدعائك لمكتبة OpenAI. يعيد Ollama server-sent events (SSE) مع كل token. في Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "هل يدعم Ollama استدعاء الدوال / استخدام الأدوات عبر الواجهة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، للنماذج التي تحمل وسم القدرة \"tools\" في مكتبة Ollama (مثل `qwen3:8b`). مرّر `tools=[...]` كما مع OpenAI. وتذكر وثائق التوافق في Ollama أن tools مدعومة في chat completions بينما `tool_choice` غير مدعوم. قد تعيد النماذج الصغيرة وسائط بصيغة خاطئة، فتحقّق منها قبل تنفيذ الدالة."
          }
        },
        {
          "@type": "Question",
          "name": "ما هو MCP وكيف يرتبط بالواجهة المتوافقة مع OpenAI؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP (Model Context Protocol) بروتوكول مفتوح مستقل لربط الأدوات ومصادر البيانات بتطبيقات الذكاء الاصطناعي. وهو لا يحلّ محل نقاط النهاية المتوافقة مع OpenAI: يمكن لعميل يدعم MCP تمرير الأدوات التي يكتشفها إلى نموذج محلي بوصفها تعريفات `tools`، لذا يبقى مثال استدعاء الدوال في هذه الصفحة صالحًا. وللتكاملات البسيطة يكفي استدعاء الدوال."
          }
        },
        {
          "@type": "Question",
          "name": "ما الفرق بين /api/generate و /v1/chat/completions في Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate هو endpoint Ollama الأصلي ذو الدور الواحد. أما /v1/chat/completions فهو endpoint المتوافق مع OpenAI متعدد الأدوار. استخدم /v1/chat/completions لجميع المشاريع الجديدة -- فهو يدعم سجل المحادثة ومتوافق مع مكتبات OpenAI."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني استخدام vLLM كواجهة متوافقة مع OpenAI؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. شغّله بالأمر `vllm serve Qwen/Qwen3-8B`؛ فيقدّم نقاط نهاية متوافقة مع OpenAI (`/v1/chat/completions` و`/v1/completions` و`/v1/embeddings` و`/v1/responses` و`/v1/models`) على http://localhost:8000/v1 افتراضيًا. استخدم كود العميل نفسه كما مع Ollama مع اسم النموذج الذي شغّلته. ويُوصى باستخدام GPU."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أستخدم واجهة Ollama مع حزمة Node.js openai؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "استورد OpenAI من openai. اضبط baseURL: \"http://localhost:11434/v1\" وapiKey: \"ollama\" في المُنشئ، ثم استدعِ client.chat.completions.create() كما مع واجهة OpenAI. غيّر base_url وapi_key، وراجع ملاحظات التوافق في المصادر لمعرفة الميزات غير المدعومة."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أبدّل بين Ollama و OpenAI في الشيفرة نفسها؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "استخدم متغيّر بيئة: عيّن USE_LOCAL=true لـ Ollama (base_url http://localhost:11434/v1، api_key \"ollama\") و USE_LOCAL=false لـ OpenAI. تقبل مكتبة Python الخاصة بـ OpenAI الـ base_url كوسيط للمُنشئ. عيّن USE_LOCAL=false في الإنتاج للتبديل إلى OpenAI دون تعديل أي شيفرة أخرى."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني استخدام الواجهة المتوافقة مع OpenAI مع LangChain؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. استخدم ChatOpenAI مع base_url=\"http://localhost:11434/v1\" وapi_key=\"ollama\". تعمل استدعاءات المحادثة الأساسية والبث والتضمينات عادةً بهذا التغيير وحده؛ أما استدعاء الأدوات والمخرجات المنظّمة وبعض المعاملات الأخرى فتعتمد على النموذج والخادم، فاختبر سلسلتك الخاصة. ولدى LangChain أيضًا فئة ChatOllama مخصصة لميزات Ollama الخاصة."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أستخدم llama-server من llama.cpp كواجهة متوافقة مع OpenAI؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "شغّل `llama-server -m model.gguf --port 8080`، ثم اضبط base_url على `http://localhost:8080/v1` واستخدم أي api_key بديل. وتذكر وثائق خادم llama.cpp الخيار `--api-key` إن أردت اشتراط مفتاح."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أستخدم Aider مع نموذج محلي عبر Ollama أو LM Studio؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "اضبط متغيرَي البيئة `OPENAI_API_BASE` و`OPENAI_API_KEY` (أو خيارات سطر الأوامر المقابلة) على http://localhost:11434/v1 (Ollama) أو http://localhost:1234/v1 (LM Studio) مع أي سلسلة كمفتاح. ولدى Aider أيضًا دعم أصلي لـ Ollama عبر بادئة المزوّد الخاصة به؛ راجع وثائقه للطريقة الحالية. لم يتلقَّ Aider أي تحديث على GitHub منذ 22 مايو 2026، فتأكد أنه يعمل مع إعدادك."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن لـ Cline أو Roo Code استخدام نماذج محلية عبر LM Studio أو Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم. تتضمن إضافتا VS Code كلتاهما خيار \"OpenAI Compatible\" في الإعدادات. أدخل http://localhost:11434/v1 (Ollama) أو http://localhost:1234/v1 (LM Studio) كعنوان Base URL، وأي سلسلة كمفتاح API، والاسم الدقيق للنموذج. Roo Code تفرّع من Cline ومستودعه على GitHub مؤرشف (آخر تحديث 15 مايو 2026)، بينما كان آخر تحديث لـ Cline في 11 ديسمبر 2026."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أُعدّ LM Studio كخادم واجهة OpenAI محلي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "افتح LM Studio ونزّل نموذجًا وحمّله، ثم افتح تبويب Developer وفعّل \"Start server\" (أو شغّل `lms server start`). يستجيب الخادم على http://localhost:1234/v1. ثبّت الـ SDK (`pip install openai`) ثم: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` واستدعِ `client.chat.completions.create()` كما مع OpenAI. وإذا فعّلت المصادقة فاستخدم رمز API كمفتاح."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "inLanguage": "ar",
      "name": "كيفية استخدام LM Studio أو Ollama مع الواجهة المتوافقة مع OpenAI",
      "description": "اربط Python أو Node.js بـ LM Studio (localhost:1234) أو Ollama (localhost:11434) باستخدام SDK الخاص بـ OpenAI.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "ثبّت SDK الخاص بـ OpenAI",
          "text": "شغّل pip install openai (Python) أو npm install openai (Node.js). لا حاجة لأي حزمة خاصة بمنصة معينة."
        },
        {
          "@type": "HowToStep",
          "name": "ابدأ LM Studio أو Ollama",
          "text": "مع LM Studio: حمّل نموذجًا وشغّل الخادم من تبويب Developer (المنفذ 1234). مع Ollama: شغّل ollama serve (المنفذ 11434). ويستمع كلاهما بعد ذلك على منفذه."
        },
        {
          "@type": "HowToStep",
          "name": "عيّن base_url و api_key",
          "text": "LM Studio: base_url=\"http://localhost:1234/v1\"، api_key=\"lm-studio\". Ollama: base_url=\"http://localhost:11434/v1\"، api_key=\"ollama\". يُتجاهَل api_key محلياً لكن يتطلبه الـ SDK."
        },
        {
          "@type": "HowToStep",
          "name": "استدعِ chat.completions.create",
          "text": "استخدم client.chat.completions.create(model=\"اسم-النموذج\", messages=[...]) -- بنية الاستدعاء نفسها المستخدمة مع واجهة OpenAI. يجب أن يطابق اسم النموذج النموذج المحمَّل في LM Studio أو المثبَّت في Ollama."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "ar",
      "name": "منافذ واجهات LLM المحلية المتوافقة مع OpenAI: LM Studio وOllama وvLLM وllama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- يبدأ من تبويب Developer أو بالأمر lms server start؛ إدارة النماذج بواجهة رسومية؛ لا يتطلب GPU؛ واجهة متوافقة مع OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- البدء بـ ollama serve؛ مثالي للنصوص البرمجية والأتمتة؛ لا يتطلب GPU؛ واجهة متوافقة مع OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- يبدأ بالأمر vllm serve <model>؛ يُوصى بـ GPU؛ للإنتاج عالي الإنتاجية"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- يبدأ بالأمر llama-server -m model.gguf --port 8080؛ خادم C++ خفيف لنماذج GGUF"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "endpoint Chat Completions",
          "description": "POST /v1/chat/completions -- مسار نقطة النهاية نفسه في LM Studio وOllama وvLLM وllama-server؛ ويعمل كود عميل مماثل مع الأربعة"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "يغطي العرض التقديمي أدناه: معيار الواجهة المتوافقة مع OpenAI، وإعداد endpoint الخاص بـ Ollama، وتكامل Python و Node.js في 3 خطوات، والبث المتدفق، واستدعاء الدوال، والامتثال التنظيمي الإقليمي (اللائحة العامة لحماية البيانات في الاتحاد الأوروبي، و APPI اليابان، و CAC الصين). نزّل ملف PDF كبطاقة مرجعية لتكامل واجهة نموذج LLM المحلي."
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "API compatível com OpenAI no LM Studio, Ollama, vLLM e llama.cpp: Python, Node.js, Aider, Cline e Roo Code (2026)",
    "seoTitle": "API compatível com OpenAI: LM Studio e Ollama (2026)",
    "intro": "LM Studio (localhost:1234), Ollama (localhost:11434), vLLM (localhost:8000) e o llama-server do llama.cpp (localhost:8080 quando iniciado com --port 8080) oferecem endpoints REST no formato da OpenAI. Esta página lista os endpoints que cada projeto documenta, com exemplos executáveis em Python e Node.js. Com o SDK da OpenAI para Python ou Node.js, você aponta base_url para o servidor local e passa uma api_key de preenchimento. Ferramentas de código como Aider, Cline e Roo Code usam a mesma Base URL. Onde os servidores diferem (endpoints compatíveis, autenticação, chamada de ferramentas), as diferenças aparecem por ferramenta, com base na documentação de cada projeto.",
    "metaDescription": "Use o SDK da OpenAI com LM Studio (1234), Ollama (11434), vLLM (8000) e llama-server (8080): endpoints, Python, Node.js, streaming e configuração de ferramentas de código.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-pt.webp",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LM Studio, Ollama, vLLM e o llama-server do llama.cpp expõem endpoints REST no formato da OpenAI em localhost. Para usar um modelo local com o SDK oficial da OpenAI para Python ou Node.js, defina base_url com o servidor local (no Ollama: http://localhost:11434/v1) e passe uma api_key de preenchimento.**",
    "audience": "Iniciantes que rodam o primeiro LLM local em hardware comum",
    "dateModified": "2026-12-13",
    "readTime": "11 min de leitura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "API compatível com OpenAI para LLM local",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Fatos rápidos",
        "anchor": "#quick-facts"
      },
      {
        "label": "O que é compatibilidade com OpenAI?",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Endpoint da API do Ollama",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python: usando a biblioteca oficial da OpenAI",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js: SDK da OpenAI",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio: servidor compatível com OpenAI",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript: uso no navegador",
        "anchor": "#javascript-browser"
      },
      {
        "label": "Avançado: respostas em streaming",
        "anchor": "#streaming-responses"
      },
      {
        "label": "Avançado: function calling",
        "anchor": "#function-calling"
      },
      {
        "label": "Configurar Aider, Cline e Roo Code",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "APIs de LLMs locais por região",
        "anchor": "#regional-context"
      },
      {
        "label": "Erros comuns",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "#common-questions"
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
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "API compatível com OpenAI no LM Studio, Ollama, vLLM e llama.cpp: Python, Node.js, Aider, Cline e Roo Code (2026)",
      "description": "Use o SDK da OpenAI com LM Studio (1234), Ollama (11434), vLLM (8000) e llama-server (8080): endpoints, Python, Node.js, streaming e configuração de ferramentas de código.",
      "url": "https://www.promptquorum.com/pt/local-llms/local-llm-openai-compatible-api",
      "inLanguage": "pt-BR",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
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
      "proficiencyLevel": "Intermediate",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "audience": {
        "@type": "Audience",
        "audienceType": "Iniciantes que rodam o primeiro LLM local em hardware comum"
      }
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Preciso modificar meu código OpenAI para usar o Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. Defina base_url=\"http://localhost:11434/v1\" e api_key=\"ollama\". O restante permanece igual. Se você já tem código com a biblioteca OpenAI, basta trocar essas duas linhas e ele funciona com seu modelo local."
          }
        },
        {
          "@type": "Question",
          "name": "Posso usar a API do Ollama a partir de outro computador na minha rede?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Por padrão, o Ollama escuta apenas em localhost. Defina OLLAMA_HOST=0.0.0.0:11434 antes de executar o Ollama para permitir acesso pela rede. Aponte o código para http://<ip-da-maquina>:11434/v1. Adicione um firewall ou proxy reverso por segurança."
          }
        },
        {
          "@type": "Question",
          "name": "O LM Studio tem uma API compatível com OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. O LM Studio oferece endpoints compatíveis com OpenAI em `http://localhost:1234/v1` (incluindo `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` e `/v1/responses`). Abra a aba Developer e ative \"Start server\", ou execute `lms server start`. Use o mesmo código Python ou Node.js do Ollama -- só a porta muda."
          }
        },
        {
          "@type": "Question",
          "name": "Posso chamar vários modelos simultaneamente via API do Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Se ambos os modelos estiverem carregados no Ollama, sim. Executar dois modelos simultaneamente aproximadamente dobra o uso de VRAM. Certifique-se de ter memória de GPU suficiente antes de carregar vários modelos ao mesmo tempo."
          }
        },
        {
          "@type": "Question",
          "name": "A API é autenticada?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não por padrão. O servidor local do Ollama ignora o valor de api_key, então qualquer pessoa que alcance a porta pode usá-lo. O LM Studio vem com a autenticação desativada e pode exigir um token de API (Server Settings); vLLM e llama-server aceitam a opção `--api-key`. Se você expuser qualquer um deles além do localhost, coloque um proxy reverso com autenticação na frente."
          }
        },
        {
          "@type": "Question",
          "name": "Como uso streaming com a API OpenAI do Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Defina stream=True na sua chamada da biblioteca OpenAI. O Ollama retorna eventos enviados pelo servidor (SSE) com cada token. Em Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "O Ollama suporta function calling / uso de ferramentas via API?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim, para modelos com a tag de capacidade \"tools\" na biblioteca do Ollama (por exemplo `qwen3:8b`). Passe `tools=[...]` como na OpenAI. A documentação de compatibilidade do Ollama lista tools como suportadas em chat completions, mas não `tool_choice`. Modelos pequenos podem devolver argumentos malformados; valide-os antes de executar uma função."
          }
        },
        {
          "@type": "Question",
          "name": "O que é MCP e como ele se relaciona com a API compatível com OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP (Model Context Protocol) é um protocolo aberto separado para conectar ferramentas e fontes de dados a aplicativos de IA. Ele não substitui os endpoints compatíveis com OpenAI: um cliente com suporte a MCP pode passar as ferramentas que descobre a um modelo local como definições `tools`, então o exemplo de function calling desta página continua valendo. Para integrações simples, function calling basta."
          }
        },
        {
          "@type": "Question",
          "name": "Qual a diferença entre /api/generate e /v1/chat/completions do Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate é o endpoint nativo de turno único do Ollama. /v1/chat/completions é o endpoint multi-turno compatível com OpenAI. Use /v1/chat/completions para todos os novos projetos -- ele suporta histórico de conversa e é compatível com bibliotecas OpenAI."
          }
        },
        {
          "@type": "Question",
          "name": "Posso usar o vLLM como uma API compatível com OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Inicie com `vllm serve Qwen/Qwen3-8B`; ele passa a oferecer endpoints compatíveis com OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) em http://localhost:8000/v1 por padrão. Use o mesmo código de cliente do Ollama e o nome do modelo que você iniciou. Recomenda-se uma GPU."
          }
        },
        {
          "@type": "Question",
          "name": "Como uso a API do Ollama com o pacote openai do Node.js?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Importe OpenAI de openai. Defina baseURL: \"http://localhost:11434/v1\" e apiKey: \"ollama\" no construtor e depois chame client.chat.completions.create() como na API da OpenAI. Mude base_url e api_key e confira as notas de compatibilidade nas fontes para recursos não suportados."
          }
        },
        {
          "@type": "Question",
          "name": "Como alterno entre Ollama e OpenAI na mesma base de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use uma variável de ambiente: defina USE_LOCAL=true para o Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") e USE_LOCAL=false para a OpenAI. A biblioteca Python da OpenAI aceita base_url como argumento do construtor."
          }
        },
        {
          "@type": "Question",
          "name": "Posso usar a API compatível com OpenAI com o LangChain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Use ChatOpenAI com base_url=\"http://localhost:11434/v1\" e api_key=\"ollama\". Chamadas básicas de chat, streaming e embeddings costumam funcionar só com essa mudança; chamada de ferramentas, saída estruturada e outros parâmetros dependem do modelo e do servidor, então teste a sua própria cadeia. O LangChain também tem uma classe ChatOllama dedicada para recursos específicos do Ollama."
          }
        },
        {
          "@type": "Question",
          "name": "Como uso o llama-server do llama.cpp como API compatível com OpenAI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Execute `llama-server -m model.gguf --port 8080`, depois defina base_url como `http://localhost:8080/v1` e use qualquer api_key de preenchimento. A documentação do servidor do llama.cpp lista a opção `--api-key` caso você queira exigir uma chave."
          }
        },
        {
          "@type": "Question",
          "name": "Como uso o Aider com um modelo local via Ollama ou LM Studio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Defina as variáveis de ambiente `OPENAI_API_BASE` e `OPENAI_API_KEY` (ou as opções de linha de comando equivalentes) como http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio), com qualquer texto como chave. O Aider também tem suporte nativo ao Ollama por meio de um prefixo de provedor próprio; consulte a documentação dele para o método atual. O Aider não recebe atualização no GitHub desde 22 de maio de 2026, então confirme se funciona na sua configuração."
          }
        },
        {
          "@type": "Question",
          "name": "O Cline ou o Roo Code podem usar modelos locais através do LM Studio ou Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. As duas extensões do VS Code têm uma opção \"OpenAI Compatible\" nas configurações. Informe http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio) como Base URL, qualquer texto como chave de API e o nome exato do modelo. O Roo Code é um fork do Cline; o repositório dele no GitHub está arquivado (última atualização 15 de maio de 2026), enquanto o Cline foi atualizado pela última vez em 11 de dezembro de 2026."
          }
        },
        {
          "@type": "Question",
          "name": "Como configuro o LM Studio como servidor de API OpenAI local?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Abra o LM Studio, baixe e carregue um modelo, abra a aba Developer e ative \"Start server\" (ou execute `lms server start`). O servidor responde em http://localhost:1234/v1. Instale o SDK (`pip install openai`) e depois: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` e chame `client.chat.completions.create()` como na OpenAI. Se você ativou a autenticação, use seu token de API como chave."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Como usar o LM Studio ou Ollama com a API compatível com OpenAI",
      "description": "Conecte Python ou Node.js ao LM Studio (localhost:1234) ou Ollama (localhost:11434) usando o SDK da OpenAI.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Instalar o SDK da OpenAI",
          "text": "Execute pip install openai (Python) ou npm install openai (Node.js). Nenhum pacote específico de plataforma é necessário."
        },
        {
          "@type": "HowToStep",
          "name": "Iniciar o LM Studio ou Ollama",
          "text": "No LM Studio: carregue um modelo, abra a aba Developer e inicie o servidor (porta 1234). No Ollama: execute ollama serve (porta 11434). Os dois passam a escutar na respectiva porta."
        },
        {
          "@type": "HowToStep",
          "name": "Definir base_url e api_key",
          "text": "LM Studio: base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\". Ollama: base_url=\"http://localhost:11434/v1\", api_key=\"ollama\". O api_key é ignorado localmente, mas é exigido pelo SDK."
        },
        {
          "@type": "HowToStep",
          "name": "Chamar chat.completions.create",
          "text": "Use client.chat.completions.create(model=\"model-name\", messages=[...]) -- a mesma estrutura de chamada da API OpenAI. O nome do modelo deve corresponder ao que está carregado no LM Studio ou instalado no Ollama."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Portas das APIs de LLM locais compatíveis com OpenAI: LM Studio, Ollama, vLLM e llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Inicie na aba Developer ou com lms server start; gerenciamento visual de modelos; GPU não necessária; API compatível com OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- Inicie com ollama serve; ideal para scripts e automação; sem necessidade de GPU; API compatível com OpenAI"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- Inicie com vllm serve <model>; GPU recomendada; produção de alto throughput"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- Inicie com llama-server -m model.gguf --port 8080; servidor C++ leve para modelos GGUF"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Endpoint Chat Completions",
          "description": "POST /v1/chat/completions -- o mesmo caminho de endpoint no LM Studio, Ollama, vLLM e llama-server; código de cliente comparável funciona nos quatro"
        }
      ]
    },
    "gammaEmbedUrl": "/presentations/local-llm-openai-compatible-api-static.html",
    "gammaDescription": "O conjunto de slides abaixo cobre: o padrão de API compatível com OpenAI, configuração do endpoint do Ollama, integração de Python e Node.js em 3 passos, streaming, function calling e conformidade regional (LGPD Brasil, GDPR UE, APPI Japão). Baixe o PDF como cartão de referência de integração de API de LLM local.",
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "LM Studio, Ollama, vLLM e llama-server oferecem uma API REST compatível com OpenAI em localhost, então o código escrito para o SDK da OpenAI (Python ou Node.js) costuma precisar só de uma nova base_url e de uma api_key de preenchimento para falar com um modelo local."
          },
          {
            "type": "plain-terms",
            "text": "Se você tem código que chama a API da OpenAI, pode apontá-lo para um programa rodando no seu próprio computador. Você troca o endereço (base_url) e a chave; o formato das requisições e respostas continua igual. Cada servidor suporta apenas uma parte da API, então confira na documentação dele se os parâmetros que você usa estão incluídos."
          }
        ],
        "items": [
          "O Ollama oferece endpoints no estilo OpenAI em `http://localhost:11434/v1`: chat completions, completions, models, embeddings e responses (somente sem estado).",
          "Na biblioteca Python da OpenAI, defina `base_url=\"http://localhost:11434/v1\"` e qualquer `api_key` de preenchimento; o Ollama ignora a chave.",
          "O mesmo padrão funciona em Node.js e com LM Studio (porta 1234), vLLM (porta 8000) e llama-server (porta 8080 quando iniciado com `--port 8080`).",
          "A compatibilidade é parcial: cada projeto documenta os campos que não suporta (o Ollama, por exemplo, não suporta `tool_choice` nem logprobs); teste os parâmetros dos quais você depende.",
          "Streaming e chamada de ferramentas estão documentados para esses servidores; a chamada de ferramentas também depende do modelo carregado.",
          "Aider, Cline e Roo Code aceitam a mesma Base URL. O Aider não recebe atualização desde 22 de maio de 2026 e o repositório do Roo Code está arquivado; confira os dois antes de depender deles."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ Fatos rápidos",
        "content": [
          "**API do Ollama:** `http://localhost:11434/v1` -- chat completions, completions, embeddings, models e responses (sem responses com estado). Versão mais recente v0.40.22, 5 de dezembro de 2026.",
          "**API do LM Studio:** `http://localhost:1234/v1` -- chat completions, completions, embeddings, models e responses. Entrada mais recente do changelog: 9 de dezembro de 2026.",
          "**API do vLLM:** `http://localhost:8000/v1` -- iniciada com `vllm serve <model>`. Versão mais recente v0.35.0, 8 de dezembro de 2026.",
          "**API do llama.cpp:** `http://localhost:8080/v1` -- iniciada com `llama-server -m model.gguf --port 8080`. Versão mais recente: 4 de dezembro de 2026.",
          "**Mudança de código:** duas linhas -- `base_url` e `api_key`. Parâmetros que um servidor não suporta ainda podem exigir ajustes.",
          "**Ferramentas de código com IA:** Aider, Cline e Roo Code usam a mesma base_url. Últimas atualizações: Cline 11 de dezembro de 2026, Aider 22 de maio de 2026 (desatualizado), Roo Code 15 de maio de 2026 (repositório arquivado).",
          "**Autenticação:** o Ollama ignora a chave; a autenticação do LM Studio vem desativada por padrão; vLLM e llama-server aceitam `--api-key`. Fora do localhost, adicione um proxy reverso com autenticação.",
          "**Modelo dos exemplos de código:** Qwen3 8B (`qwen3:8b`, download de 5.2 GB, com suporte a ferramentas segundo a biblioteca do Ollama) ou Llama 3.2 3B (`llama3.2:3b`, cerca de 2.0 GB)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "O que significa ser compatível com OpenAI?",
        "content": [
          "**Compatível com OpenAI significa que o endpoint da API devolve respostas no mesmo formato da API da OpenAI.** Isso permite que qualquer biblioteca ou ferramenta criada para a OpenAI funcione com modelos locais apenas apontando para outra URL. Veja como [Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio) se comparam na implementação desse padrão.",
          "Exemplo: a biblioteca Python da OpenAI envia requisições assim:",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "A API do Ollama aceita o mesmo formato de requisição em `localhost:11434/v1/chat/completions` para os endpoints suportados (veja as notas de compatibilidade nas fontes) e devolve a resposta no formato da OpenAI:",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "Como o formato é compartilhado, você não precisa aprender uma API nova nem reescrever a maior parte do código.",
          "---",
          "🔍 **Você sabia?** O formato da API da OpenAI é amplamente imitado. Ollama, LM Studio, vLLM e llama.cpp documentam endpoints compatíveis com OpenAI, e Anthropic e Google também oferecem camadas de compatibilidade. A Anthropic descreve a sua como voltada principalmente a testar e comparar capacidades de modelos, e não como uma solução de longo prazo ou pronta para produção na maioria dos casos ([fonte](https://platform.claude.com/docs/en/api/openai-sdk)); o Google diz que o suporte às bibliotecas da OpenAI ainda está em beta ([fonte](https://aistudio.google.com/docs/openai)). Cada implementação cobre só uma parte do formato; teste os parâmetros dos quais você depende."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-pt.webp",
        "imageCaption": "Trocar a OpenAI pelo Ollama exige mudar 2 linhas -- base_url e api_key -- e o restante do código continua praticamente igual."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "Qual é o endpoint da API do Ollama?",
        "content": "**Ao executar `ollama serve`, o Ollama inicia uma API REST em `http://localhost:11434`.** Os endpoints compatíveis com OpenAI são:",
        "rows": [
          {
            "Endpoint": "Chat Completions",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "Descrição": "Equivale a `/chat/completions` da OpenAI"
          },
          {
            "Endpoint": "Text Completions",
            "URL": "POST http://localhost:11434/v1/completions",
            "Descrição": "Equivale a `/completions` da OpenAI"
          },
          {
            "Endpoint": "Embeddings",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "Descrição": "Converte texto em vetores"
          },
          {
            "Endpoint": "List Models",
            "URL": "GET http://localhost:11434/v1/models",
            "Descrição": "Lista os modelos disponíveis"
          },
          {
            "Endpoint": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "Descrição": "Somente sem estado (sem previous_response_id)"
          }
        ],
        "columns": [
          "Endpoint",
          "URL",
          "Descrição"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-pt.webp",
        "imageCaption": "O Ollama recebe a requisição no formato OpenAI na sua própria máquina e executa a inferência lá -- a resposta volta no mesmo formato compatível com OpenAI. As requisições vão para o servidor local; baixar um modelo ainda exige internet."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "Como usar a API do Ollama com Python (biblioteca OpenAI)?",
        "content": [
          "**Instale a biblioteca da OpenAI e aponte-a para o localhost.**",
          "🔍 **Dica profissional:** defina `OPENAI_BASE_URL=http://localhost:11434/v1` como variável de ambiente. Muitas ferramentas (LangChain, LlamaIndex, aider) leem essa variável automaticamente -- sem mudar o código. Você alterna entre a OpenAI e o Ollama mudando uma única variável de ambiente."
        ],
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "Como usar a API do Ollama com Node.js?",
        "content": "**Instale o SDK da OpenAI e conecte-o à sua instância local do Ollama.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "Como usar o servidor compatível com OpenAI do LM Studio (localhost:1234)",
        "content": [
          "**O LM Studio oferece endpoints compatíveis com OpenAI em `http://localhost:1234/v1`.** Baixe um modelo, abra a aba Developer e ative \"Start server\" (ou execute `lms server start` no terminal). O LM Studio documenta `/v1/models`, `/v1/chat/completions`, `/v1/completions`, `/v1/embeddings` e `/v1/responses`. A autenticação vem desativada por padrão; se você a ativar em Server Settings, toda requisição precisa de um token de API enviado como `Authorization: Bearer <token>`, e uma chave de preenchimento deixa de funcionar.",
          "O mesmo código Python e Node.js funciona com o LM Studio -- mude apenas a porta. O vLLM inicia com `vllm serve Qwen/Qwen3-8B` (porta 8000) e o llama.cpp com `llama-server -m model.gguf --port 8080` (porta 8080). O LM Studio serve a quem quer navegar pelos modelos de forma visual; o Ollama é uma escolha comum para scripts e automação."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "Plataforma": "[LM Studio](https://lmstudio.ai)",
            "Porta": "localhost:1234",
            "Ideal para": "Usuários de GUI, gerenciamento visual de modelos",
            "GPU necessária": "No (CPU works)",
            "undefined": "December 9, 2026",
            "Última atualização": "9 de dezembro de 2026"
          },
          {
            "Plataforma": "[Ollama](https://ollama.com)",
            "Porta": "localhost:11434",
            "Ideal para": "Scripts, automação, produção",
            "GPU necessária": "No (CPU works)",
            "undefined": "v0.40.22 · December 5, 2026",
            "Última atualização": "v0.40.22 · 5 de dezembro de 2026"
          },
          {
            "Plataforma": "[vLLM](https://github.com/vllm-project/vllm)",
            "Porta": "localhost:8000",
            "Ideal para": "Multi-GPU, servidores de alto throughput",
            "GPU necessária": "Recommended",
            "undefined": "v0.35.0 · December 8, 2026",
            "Última atualização": "v0.35.0 · 8 de dezembro de 2026"
          },
          {
            "Plataforma": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "Porta": "localhost:8080 (--port 8080)",
            "Ideal para": "Servidor C++ leve, modelos GGUF",
            "GPU necessária": "No (CPU works)",
            "Última atualização": "4 de dezembro de 2026"
          }
        ],
        "columns": [
          "Plataforma",
          "Porta",
          "Ideal para",
          "GPU necessária",
          "Última atualização"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "Como usar a API do Ollama em JavaScript no navegador?",
        "content": [
          "**Chamar o Ollama a partir de JavaScript no navegador exige que navegador e servidor estejam na mesma máquina (ou que o CORS seja permitido).** Por segurança, requisições do navegador para o localhost só funcionam se o JavaScript também for servido do localhost. Veja [Melhores frontends para LLMs locais](/pt/local-llms/best-local-llm-frontends) para interfaces prontas para o navegador que cuidam disso.",
          "Se você precisa chamar o Ollama de um navegador em outro IP, configure um proxy CORS ou use um middleware no servidor."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "Como receber respostas token a token (streaming)?",
        "content": "**O streaming permite exibir as respostas conforme são geradas, token a token, em vez de esperar pela resposta inteira.** O streaming funciona com os modelos locais pela API compatível com OpenAI.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "Seu modelo local consegue chamar funções?",
        "content": [
          "**Sim, o function calling funciona com modelos locais pela API da OpenAI.** Você define um esquema de função e o modelo pode responder com argumentos para repassar à sua função. Isso permite que os [melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding) se integrem ao seu ecossistema de ferramentas.",
          "A chamada de ferramentas depende do modelo e do servidor. A biblioteca do Ollama marca os modelos com suporte a ferramentas com a tag de capacidade \"tools\" (por exemplo `qwen3:8b` em [ollama.com/library/qwen3](https://ollama.com/library/qwen3)); confira a tag do modelo que você baixar. Modelos pequenos podem devolver argumentos malformados, então valide o JSON antes de executar uma função. O vLLM exige as opções de inicialização `--enable-auto-tool-choice` e `--tool-call-parser` para chamada de ferramentas; consulte a documentação dele.",
          "O Model Context Protocol (MCP) é um protocolo aberto separado para conectar ferramentas a aplicativos de IA. Ele não muda os endpoints desta página: um cliente com suporte a MCP pode passar as ferramentas que descobre a um modelo atrás de um servidor compatível com OpenAI como definições `tools`, então o exemplo abaixo continua valendo.",
          "Ao usar APIs compatíveis com OpenAI localmente, saída estruturada e modo JSON funcionam como nas APIs de nuvem. Para impor conformidade de esquema e controle de formato em modelos locais e na nuvem, veja [saída estruturada e modo JSON](https://www.promptquorum.com/prompt-engineering/structured-output-and-json-mode).",
          "APIs compatíveis com OpenAI aceitam os mesmos formatos de prompt das versões na nuvem -- mensagens de sistema, de usuário e saída estruturada. Toda a biblioteca de [técnicas de prompt engineering](https://www.promptquorum.com/prompt-engineering) se aplica diretamente às chamadas de API locais."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "Como conectar Aider, Cline ou Roo Code a um modelo local?",
        "content": [
          "⚠️ **Aviso:** o Aider não recebe atualização no GitHub desde 22 de maio de 2026 (última versão v0.86.0, 9 de agosto de 2025) e o repositório do Roo Code está arquivado (última atualização 15 de maio de 2026). Os dois podem estar sem manutenção -- confira antes de depender deles. O Cline foi atualizado pela última vez em 11 de dezembro de 2026.",
          "**Aponte Aider, Cline ou Roo Code para a mesma base_url compatível com OpenAI usada no restante deste guia -- `http://localhost:11434/v1` para o Ollama ou `http://localhost:1234/v1` para o LM Studio -- e use qualquer texto como chave de API.** As três ferramentas têm um modo de provedor genérico \"OpenAI Compatible\" pensado exatamente para esse caso.",
          "Cline e Roo Code (um fork do Cline) compartilham o mesmo padrão de configuração: abra as configurações da extensão no VS Code, selecione o provedor de API OpenAI Compatible, informe a Base URL e qualquer chave de API, e depois o nome exato do modelo exibido em `ollama list` ou no navegador de modelos do LM Studio.",
          "O Aider se conecta pela mesma camada compatível com OpenAI usando as variáveis de ambiente `OPENAI_API_BASE` e `OPENAI_API_KEY` (ou as opções de linha de comando equivalentes) apontando para o seu servidor local. O Aider também tem suporte nativo ao Ollama por meio de um prefixo de provedor próprio -- consulte a documentação atual do Aider para o método preferido, pois os nomes exatos das opções mudam entre versões.",
          "Use essas ferramentas com modelos locais se você quer zero custo de API durante o desenvolvimento, precisa que seu código fique na sua máquina ou está testando prompts antes de migrar para um modelo na nuvem. Para raciocínio de contexto longo que um modelo local pequeno não sustenta com precisão, use um modelo na nuvem ou um modelo local maior que caiba no seu hardware."
        ],
        "rows": [
          {
            "Ferramenta": "[Cline](https://cline.bot)",
            "Local da configuração": "Configurações da extensão do VS Code → API Provider → OpenAI Compatible",
            "Base URL local": "http://localhost:11434/v1 (Ollama) or :1234/v1 (LM Studio)",
            "undefined": "December 11, 2026",
            "Última atualização": "11 de dezembro de 2026"
          },
          {
            "Ferramenta": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "Local da configuração": "Configurações da extensão do VS Code → API Provider (mesmo padrão do Cline)",
            "Base URL local": "http://localhost:11434/v1 (Ollama) or :1234/v1 (LM Studio)",
            "undefined": "archived · May 15, 2026",
            "Última atualização": "arquivado · 15 de maio de 2026"
          },
          {
            "Ferramenta": "[Aider](https://aider.chat)",
            "Local da configuração": "Variáveis de ambiente OPENAI_API_BASE / OPENAI_API_KEY ou opções de CLI",
            "Base URL local": "http://localhost:11434/v1 (Ollama) or :1234/v1 (LM Studio)",
            "undefined": "May 22, 2026 (stale)",
            "Última atualização": "22 de maio de 2026 (desatualizado)"
          }
        ],
        "columns": [
          "Ferramenta",
          "Local da configuração",
          "Base URL local",
          "Última atualização"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "APIs de LLMs locais compatíveis com OpenAI por região",
        "content": [
          "**Brasil / LGPD:** quando um modelo roda na sua própria máquina, os prompts vão para um processo local em vez de uma API na nuvem, o que reduz os dados pessoais compartilhados com terceiros (uma medida de minimização de dados, princípio da necessidade na Lei nº 13.709/2018). Isso, por si só, não torna uma implantação conforme à LGPD: finalidade, base legal, registros e controle de acesso continuam valendo. Esta seção é informação geral, não aconselhamento jurídico.",
          "**UE / GDPR:** com a inferência numa máquina sua, os prompts não são enviados a uma API de nuvem, o que pode reduzir a troca de dados pessoais com terceiros (minimização de dados, art. 5º do GDPR). Isso não garante conformidade por si só: finalidade, base legal, registros e controle de acesso seguem aplicáveis. Se você cria sistemas de IA para clientes da UE, confira separadamente o cronograma do AI Act europeu; esta página não o cobre.",
          "**Global:** a API compatível com OpenAI permite migrar entre modelos locais e de nuvem com poucas mudanças de código, mas cada servidor suporta apenas parte da API; teste os parâmetros dos quais você depende. Esta seção é informação geral, não aconselhamento jurídico.",
          "Para outras jurisdições, consulte a legislação local aplicável; esta página não a cobre."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quais são os erros comuns com APIs de LLMs locais compatíveis com OpenAI?",
        "items": [
          "**Tratar a chave de preenchimento como proteção.** O Ollama ignora o valor de api_key, e o LM Studio o ignora enquanto a autenticação está desativada, então a chave de preenchimento não protege nada: qualquer pessoa que alcance a porta pode usar o servidor. Se você ativar a autenticação do LM Studio ou iniciar vLLM ou llama-server com `--api-key`, a chave ou o token real precisa ser enviado.",
          "**Não perceber que o nome do modelo importa.** Se você chamar `/chat/completions` com `model=\"gpt-4\"` mas só tiver baixado `llama3.2:3b` no Ollama, a requisição falha. Use os nomes exatos de `ollama list`.",
          "**Achar que o Ollama precisa de internet.** Depois que um modelo é baixado, a API local não precisa de conexão com a internet. Mas se o seu código Python tentar primeiro os servidores da OpenAI (o padrão), vai falhar. Sempre defina `base_url` explicitamente.",
          "**Erros de CORS no navegador.** Se você chama o Ollama de um script no navegador e recebe um erro de CORS, o navegador bloqueou a requisição por segurança. Veja [LLMs locais com VS Code e Cursor](/pt/local-llms/local-llms-with-vscode-cursor) para soluções baseadas em editor que evitam o CORS.",
          "**Não definir stream=True quando espera streaming.** Para receber respostas token a token, você precisa definir `stream=True` explicitamente. Por padrão, a chamada espera a resposta completa.",
          "**Usar um modelo 3B para tudo.** Muitos tutoriais usam o Llama 3.2 3B porque o download é de cerca de 2.0 GB. Se o seu hardware permitir, experimente `qwen3:8b` (download de 5.2 GB) com o mesmo código de API. Use modelos 3B principalmente para testar a integração com a API.",
          "**Não definir `OLLAMA_NUM_PARALLEL` para requisições simultâneas.** Por padrão, o Ollama atende poucas requisições paralelas por modelo. Para apps multiusuário ou suítes de teste paralelas, defina `OLLAMA_NUM_PARALLEL=4` (ou mais) para atender chamadas simultâneas de API. Sem isso, as requisições podem entrar em fila e a latência pode aumentar.",
          "---",
          "⚠️ **Aviso:** a API do Ollama NÃO tem autenticação por padrão. Se você a expuser à sua rede (`OLLAMA_HOST=0.0.0.0`), qualquer pessoa nessa rede pode enviar requisições, carregar modelos e consumir recursos de GPU. Para configurações multiusuário ou de produção, coloque um proxy reverso (nginx, Caddy) com autenticação na frente do Ollama -- nunca exponha a porta 11434 diretamente à internet."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "Perguntas frequentes sobre APIs de LLMs locais",
        "faqs": [
          {
            "q": "Preciso modificar meu código OpenAI para usar o Ollama?",
            "a": "Não. Defina base_url=\"http://localhost:11434/v1\" e api_key=\"ollama\". O restante permanece igual. Se você já tem código com a biblioteca OpenAI, basta trocar essas duas linhas e ele funciona com seu modelo local."
          },
          {
            "q": "Posso usar a API do Ollama a partir de outro computador na minha rede?",
            "a": "Sim. Por padrão, o Ollama escuta apenas em localhost. Defina OLLAMA_HOST=0.0.0.0:11434 antes de executar o Ollama para permitir acesso pela rede. Aponte o código para http://<ip-da-maquina>:11434/v1. Adicione um firewall ou proxy reverso por segurança."
          },
          {
            "q": "O LM Studio tem uma API compatível com OpenAI?",
            "a": "Sim. O LM Studio oferece endpoints compatíveis com OpenAI em `http://localhost:1234/v1` (incluindo `/v1/chat/completions`, `/v1/embeddings`, `/v1/models` e `/v1/responses`). Abra a aba Developer e ative \"Start server\", ou execute `lms server start`. Use o mesmo código Python ou Node.js do Ollama -- só a porta muda."
          },
          {
            "q": "Posso chamar vários modelos simultaneamente via API do Ollama?",
            "a": "Se ambos os modelos estiverem carregados no Ollama, sim. Executar dois modelos simultaneamente aproximadamente dobra o uso de VRAM. Certifique-se de ter memória de GPU suficiente antes de carregar vários modelos ao mesmo tempo."
          },
          {
            "q": "A API é autenticada?",
            "a": "Não por padrão. O servidor local do Ollama ignora o valor de api_key, então qualquer pessoa que alcance a porta pode usá-lo. O LM Studio vem com a autenticação desativada e pode exigir um token de API (Server Settings); vLLM e llama-server aceitam a opção `--api-key`. Se você expuser qualquer um deles além do localhost, coloque um proxy reverso com autenticação na frente."
          },
          {
            "q": "Como uso streaming com a API OpenAI do Ollama?",
            "a": "Defina stream=True na sua chamada da biblioteca OpenAI. O Ollama retorna eventos enviados pelo servidor (SSE) com cada token. Em Python: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "O Ollama suporta function calling / uso de ferramentas via API?",
            "a": "Sim, para modelos com a tag de capacidade \"tools\" na biblioteca do Ollama (por exemplo `qwen3:8b`). Passe `tools=[...]` como na OpenAI. A documentação de compatibilidade do Ollama lista tools como suportadas em chat completions, mas não `tool_choice`. Modelos pequenos podem devolver argumentos malformados; valide-os antes de executar uma função."
          },
          {
            "q": "O que é MCP e como ele se relaciona com a API compatível com OpenAI?",
            "a": "MCP (Model Context Protocol) é um protocolo aberto separado para conectar ferramentas e fontes de dados a aplicativos de IA. Ele não substitui os endpoints compatíveis com OpenAI: um cliente com suporte a MCP pode passar as ferramentas que descobre a um modelo local como definições `tools`, então o exemplo de function calling desta página continua valendo. Para integrações simples, function calling basta."
          },
          {
            "q": "Qual a diferença entre /api/generate e /v1/chat/completions do Ollama?",
            "a": "/api/generate é o endpoint nativo de turno único do Ollama. /v1/chat/completions é o endpoint multi-turno compatível com OpenAI. Use /v1/chat/completions para todos os novos projetos -- ele suporta histórico de conversa e é compatível com bibliotecas OpenAI."
          },
          {
            "q": "Posso usar o vLLM como uma API compatível com OpenAI?",
            "a": "Sim. Inicie com `vllm serve Qwen/Qwen3-8B`; ele passa a oferecer endpoints compatíveis com OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`) em http://localhost:8000/v1 por padrão. Use o mesmo código de cliente do Ollama e o nome do modelo que você iniciou. Recomenda-se uma GPU."
          },
          {
            "q": "Como uso a API do Ollama com o pacote openai do Node.js?",
            "a": "Importe OpenAI de openai. Defina baseURL: \"http://localhost:11434/v1\" e apiKey: \"ollama\" no construtor e depois chame client.chat.completions.create() como na API da OpenAI. Mude base_url e api_key e confira as notas de compatibilidade nas fontes para recursos não suportados."
          },
          {
            "q": "Como alterno entre Ollama e OpenAI na mesma base de código?",
            "a": "Use uma variável de ambiente: defina USE_LOCAL=true para o Ollama (base_url http://localhost:11434/v1, api_key \"ollama\") e USE_LOCAL=false para a OpenAI. A biblioteca Python da OpenAI aceita base_url como argumento do construtor."
          },
          {
            "q": "Posso usar a API compatível com OpenAI com o LangChain?",
            "a": "Sim. Use ChatOpenAI com base_url=\"http://localhost:11434/v1\" e api_key=\"ollama\". Chamadas básicas de chat, streaming e embeddings costumam funcionar só com essa mudança; chamada de ferramentas, saída estruturada e outros parâmetros dependem do modelo e do servidor, então teste a sua própria cadeia. O LangChain também tem uma classe ChatOllama dedicada para recursos específicos do Ollama."
          },
          {
            "q": "Como uso o llama-server do llama.cpp como API compatível com OpenAI?",
            "a": "Execute `llama-server -m model.gguf --port 8080`, depois defina base_url como `http://localhost:8080/v1` e use qualquer api_key de preenchimento. A documentação do servidor do llama.cpp lista a opção `--api-key` caso você queira exigir uma chave."
          },
          {
            "q": "Como uso o Aider com um modelo local via Ollama ou LM Studio?",
            "a": "Defina as variáveis de ambiente `OPENAI_API_BASE` e `OPENAI_API_KEY` (ou as opções de linha de comando equivalentes) como http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio), com qualquer texto como chave. O Aider também tem suporte nativo ao Ollama por meio de um prefixo de provedor próprio; consulte a documentação dele para o método atual. O Aider não recebe atualização no GitHub desde 22 de maio de 2026, então confirme se funciona na sua configuração."
          },
          {
            "q": "O Cline ou o Roo Code podem usar modelos locais através do LM Studio ou Ollama?",
            "a": "Sim. As duas extensões do VS Code têm uma opção \"OpenAI Compatible\" nas configurações. Informe http://localhost:11434/v1 (Ollama) ou http://localhost:1234/v1 (LM Studio) como Base URL, qualquer texto como chave de API e o nome exato do modelo. O Roo Code é um fork do Cline; o repositório dele no GitHub está arquivado (última atualização 15 de maio de 2026), enquanto o Cline foi atualizado pela última vez em 11 de dezembro de 2026."
          },
          {
            "q": "Como configuro o LM Studio como servidor de API OpenAI local?",
            "a": "Abra o LM Studio, baixe e carregue um modelo, abra a aba Developer e ative \"Start server\" (ou execute `lms server start`). O servidor responde em http://localhost:1234/v1. Instale o SDK (`pip install openai`) e depois: `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` e chame `client.chat.completions.create()` como na OpenAI. Se você ativou a autenticação, use seu token de API como chave."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) -- Configure o Ollama para expor a API.",
          "[Ollama vs LM Studio](/pt/local-llms/ollama-vs-lm-studio) -- Ambos expõem APIs compatíveis com OpenAI.",
          "[LLMs locais para fluxos de trabalho de código](/pt/local-llms/local-llms-for-coding-workflows) -- Usando Aider, Cline e outras ferramentas de código com IA com modelos locais.",
          "[Melhores frontends para LLMs locais](/pt/local-llms/best-local-llm-frontends) -- Interfaces que usam essa API internamente.",
          "[LLMs locais com VS Code e Cursor](/pt/local-llms/local-llms-with-vscode-cursor) -- Editores de código que usam essa API.",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- Diferentes backends que expõem essa API.",
          "[Stack de desenvolvimento com LLM local](/pt/local-llms/local-llm-developer-stack) -- Para uma stack completa de 3 camadas (CLI → API → produção) além da configuração de compatibilidade da API.",
          "[Saída estruturada e modo JSON](/prompt-engineering/structured-output-and-json-mode) -- Usando a API para impor o formato de saída.",
          "[Prompt Chaining](/prompt-engineering/prompt-chaining) -- Criando pipelines de API de várias etapas com modelos locais.",
          "[Constrained Prompting](/prompt-engineering/constrained-prompting) -- Imposição de formato no nível da API.",
          "[LLMs locais headless: executando modelos sem interface (2026)](/pt/local-llms/headless-local-llms) -- implantação headless de LLMs locais"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (documentação); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (versão 5 de dezembro de 2026); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (documentação); [changelog](https://lmstudio.ai/changelog) (9 de dezembro de 2026)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (documentação); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (versão 8 de dezembro de 2026)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (documentação); [releases](https://github.com/ggml-org/llama.cpp/releases) (4 de dezembro de 2026)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (11 de dezembro de 2026); Aider: [repository](https://github.com/Aider-AI/aider) (22 de maio de 2026); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (15 de maio de 2026)"
        ]
      }
    }
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "도구 및 인터페이스",
    "title": "LM Studio, Ollama, vLLM, llama.cpp OpenAI 호환 API: Python, Node.js, Aider, Cline, Roo Code (2026)",
    "seoTitle": "LM Studio·Ollama OpenAI 호환 API 가이드 (2026)",
    "intro": "LM Studio(localhost:1234), Ollama(localhost:11434), vLLM(localhost:8000), llama.cpp의 llama-server(--port 8080으로 시작하면 localhost:8080)는 모두 OpenAI 형식의 REST 엔드포인트를 제공합니다. 이 페이지는 각 프로젝트가 문서화한 엔드포인트를 실행 가능한 Python 및 Node.js 예제와 함께 정리합니다. Python 또는 Node.js용 OpenAI SDK에서는 base_url을 로컬 서버로 지정하고 api_key에는 임의의 값을 전달합니다. Aider, Cline, Roo Code 같은 코딩 도구도 동일한 Base URL을 사용합니다. 서버 간 차이(지원 엔드포인트, 인증, 도구 호출)는 각 프로젝트의 문서를 바탕으로 도구별로 정리했습니다.",
    "metaDescription": "LM Studio(1234), Ollama(11434), vLLM(8000), llama-server(8080)에서 OpenAI SDK 사용하기: 엔드포인트, Python, Node.js, 스트리밍, 코딩 도구 설정.",
    "heroImage": "/images/local-llm-openai-compatible-api-one-line-change-hero-ko.webp",
    "publishDate": "2026-04-04",
    "leadAnswerBlock": "**LM Studio, Ollama, vLLM, llama.cpp의 llama-server는 localhost에서 OpenAI 형식의 REST 엔드포인트를 제공합니다. 공식 OpenAI SDK(Python 또는 Node.js)로 로컬 모델을 사용하려면 base_url을 로컬 서버(Ollama의 경우 http://localhost:11434/v1)로 설정하고 api_key에 임의의 값을 전달합니다.**",
    "audience": "일반 하드웨어에서 첫 로컬 LLM을 실행하는 입문자",
    "dateModified": "2026-12-13",
    "readTime": "11분 읽기",
    "educationalLevel": "초급에서 고급까지",
    "primaryTerm": "OpenAI 호환 API",
    "toc": [
      {
        "label": "핵심 요약",
        "anchor": "#key-takeaways"
      },
      {
        "label": "빠른 정보",
        "anchor": "#quick-facts"
      },
      {
        "label": "OpenAI 호환성이란?",
        "anchor": "#what-is-openai-compatibility"
      },
      {
        "label": "Ollama API 엔드포인트",
        "anchor": "#ollama-api-endpoint"
      },
      {
        "label": "Python: 공식 OpenAI 라이브러리 사용법",
        "anchor": "#python-openai-library"
      },
      {
        "label": "Node.js: OpenAI SDK",
        "anchor": "#nodejs-openai"
      },
      {
        "label": "LM Studio: OpenAI 호환 서버",
        "anchor": "#lm-studio-api"
      },
      {
        "label": "JavaScript: 브라우저 사용법",
        "anchor": "#javascript-browser"
      },
      {
        "label": "고급: 스트리밍 응답",
        "anchor": "#streaming-responses"
      },
      {
        "label": "고급: 함수 호출",
        "anchor": "#function-calling"
      },
      {
        "label": "Aider, Cline, Roo Code 설정",
        "anchor": "#ai-coding-tools"
      },
      {
        "label": "지역별 로컬 LLM OpenAI API",
        "anchor": "#regional-context"
      },
      {
        "label": "자주 발생하는 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#common-questions"
      },
      {
        "label": "관련 문서",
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
            "text": "LM Studio, Ollama, vLLM, llama-server는 localhost에서 OpenAI 호환 REST API를 제공하므로, OpenAI SDK(Python 또는 Node.js)용으로 작성한 코드는 대개 base_url과 임의의 api_key만 바꾸면 로컬 모델과 통신할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "OpenAI API를 호출하는 코드가 있다면 대신 내 컴퓨터에서 실행 중인 프로그램을 가리키게 할 수 있습니다. 주소(base_url)와 키만 바꾸면 되고 요청과 응답의 형태는 그대로입니다. 다만 각 서버는 API의 일부만 지원하므로, 사용하는 파라미터가 포함되어 있는지 문서에서 확인하십시오."
          }
        ],
        "items": [
          "Ollama는 `http://localhost:11434/v1`에서 OpenAI 방식의 엔드포인트를 제공합니다: chat completions, completions, models, embeddings, responses(상태 비저장만 해당).",
          "OpenAI Python 라이브러리에서 `base_url=\"http://localhost:11434/v1\"`과 임의의 `api_key`를 설정합니다. Ollama는 키를 무시합니다.",
          "같은 방식이 Node.js, LM Studio(포트 1234), vLLM(포트 8000), llama-server(`--port 8080`으로 시작하면 포트 8080)에서도 동작합니다.",
          "호환성은 부분적입니다. 각 프로젝트가 지원하지 않는 필드를 문서화하고 있으므로(예: Ollama는 `tool_choice`와 logprobs 미지원) 의존하는 파라미터를 직접 테스트하십시오.",
          "스트리밍과 도구 호출은 이 서버들에서 문서화되어 있으며, 도구 호출은 불러온 모델에도 좌우됩니다.",
          "Aider, Cline, Roo Code는 동일한 Base URL을 받습니다. Aider는 2026년 5월 22일 이후 업데이트가 없고 Roo Code 저장소는 보관(archived) 상태이므로 사용 전에 확인하십시오."
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "⚡ 핵심 정보",
        "content": [
          "**Ollama API:** `http://localhost:11434/v1` -- chat completions, completions, embeddings, models, responses(상태 저장 responses 미지원). 최신 릴리스 v0.40.22, 2026년 12월 5일.",
          "**LM Studio API:** `http://localhost:1234/v1` -- chat completions, completions, embeddings, models, responses. 최신 변경 로그 항목: 2026년 12월 9일.",
          "**vLLM API:** `http://localhost:8000/v1` -- `vllm serve <model>`로 시작. 최신 릴리스 v0.35.0, 2026년 12월 8일.",
          "**llama.cpp API:** `http://localhost:8080/v1` -- `llama-server -m model.gguf --port 8080`로 시작. 최신 릴리스: 2026년 12월 4일.",
          "**코드 변경:** 두 줄 -- `base_url`과 `api_key`. 서버가 지원하지 않는 파라미터는 추가 수정이 필요할 수 있습니다.",
          "**AI 코딩 도구:** Aider, Cline, Roo Code는 동일한 base_url을 사용합니다. 마지막 업데이트: Cline 2026년 12월 11일, Aider 2026년 5월 22일(업데이트 중단), Roo Code 2026년 5월 15일(저장소 보관됨).",
          "**인증:** Ollama는 키를 무시합니다. LM Studio의 인증은 기본적으로 꺼져 있습니다. vLLM과 llama-server는 `--api-key`를 지원합니다. localhost 밖으로 노출할 때는 인증이 있는 리버스 프록시를 추가하십시오.",
          "**코드 예제용 모델:** Qwen3 8B(`qwen3:8b`, 다운로드 5.2 GB, Ollama 라이브러리 기준 도구 지원) 또는 Llama 3.2 3B(`llama3.2:3b`, 약 2.0 GB)."
        ]
      },
      "whatIsOpenAI": {
        "id": "what-is-openai-compatibility",
        "title": "OpenAI 호환이란 무엇을 의미합니까?",
        "content": [
          "**OpenAI 호환이란 API 엔드포인트가 OpenAI API와 동일한 형식으로 응답을 반환한다는 의미입니다.** 이를 통해 OpenAI용으로 만들어진 모든 라이브러리나 도구가 다른 URL을 가리키는 것만으로 로컬 모델과 함께 작동할 수 있습니다. 이 표준의 구현 방식에서 [Ollama vs LM Studio](/ko/local-llms/ollama-vs-lm-studio)가 어떻게 다른지 알아보세요.",
          "예시: OpenAI Python 라이브러리는 다음과 같이 요청을 보냅니다:",
          "```\nPOST /chat/completions\n{\n  \"model\": \"gpt-4o\",\n  \"messages\": [...],\n  \"temperature\": 0.7\n}\n```",
          "Ollama의 API는 지원되는 엔드포인트에 대해 `localhost:11434/v1/chat/completions`에서 같은 형태의 요청을 받고(출처의 호환성 안내 참조) OpenAI 형식으로 응답을 반환합니다.",
          "```\n{\n  \"choices\": [{\"message\": {\"content\": \"...\"}}],\n  \"usage\": {\"prompt_tokens\": 10, \"completion_tokens\": 20}\n}\n```",
          "형식을 공유하기 때문에 새로운 API를 배울 필요도, 코드 대부분을 다시 작성할 필요도 없습니다.",
          "---",
          "🔍 **알고 계셨습니까?** OpenAI API 형식은 널리 모방되고 있습니다. Ollama, LM Studio, vLLM, llama.cpp는 OpenAI 호환 엔드포인트를 문서화하고 있으며 Anthropic과 Google도 호환 계층을 제공합니다. Anthropic은 자사 계층이 주로 모델 기능을 테스트하고 비교하기 위한 것이며 대부분의 용도에서 장기적이거나 프로덕션에 적합한 솔루션으로 간주되지 않는다고 설명합니다([출처](https://platform.claude.com/docs/en/api/openai-sdk)). Google은 OpenAI 라이브러리 지원이 아직 베타라고 밝힙니다([출처](https://aistudio.google.com/docs/openai)). 모든 구현이 형식의 일부만 다루므로 의존하는 파라미터를 테스트하십시오."
        ],
        "image": "/images/local-llm-openai-compatible-api-one-line-change-hero-ko.webp",
        "imageCaption": "OpenAI에서 Ollama로 전환하려면 base_url과 api_key 두 줄만 변경하면 됩니다. 나머지 코드는 그대로 유지됩니다."
      },
      "ollamaEndpoint": {
        "id": "ollama-api-endpoint",
        "title": "Ollama의 API 엔드포인트는 무엇입니까?",
        "content": "**`ollama serve`를 실행하면 Ollama가 `http://localhost:11434`에서 REST API를 시작합니다.** OpenAI 호환 엔드포인트는 다음과 같습니다:",
        "rows": [
          {
            "엔드포인트": "채팅 완성",
            "URL": "POST http://localhost:11434/v1/chat/completions",
            "설명": "OpenAI의 `/chat/completions`와 일치"
          },
          {
            "엔드포인트": "텍스트 완성",
            "URL": "POST http://localhost:11434/v1/completions",
            "설명": "OpenAI의 `/completions`와 일치"
          },
          {
            "엔드포인트": "임베딩",
            "URL": "POST http://localhost:11434/v1/embeddings",
            "설명": "텍스트를 벡터로 변환"
          },
          {
            "엔드포인트": "모델 목록",
            "URL": "GET http://localhost:11434/v1/models",
            "설명": "사용 가능한 모델 목록 조회"
          },
          {
            "엔드포인트": "Responses",
            "URL": "POST http://localhost:11434/v1/responses",
            "설명": "상태 비저장만 지원(previous_response_id 미지원)"
          }
        ],
        "columns": [
          "엔드포인트",
          "URL",
          "설명"
        ],
        "image": "/images/local-llm-openai-compatible-api-api-request-flow-hero-ko.webp",
        "imageCaption": "Ollama는 내 컴퓨터에서 OpenAI 형식의 요청을 받아 그곳에서 추론을 실행하며, 응답은 같은 OpenAI 호환 형식으로 반환됩니다. 요청은 로컬 서버로 전달되지만 모델 다운로드에는 여전히 인터넷이 필요합니다."
      },
      "pythonOpenAI": {
        "id": "python-openai-library",
        "title": "Python에서 Ollama API를 사용하는 방법(OpenAI 라이브러리)?",
        "content": [
          "**OpenAI 라이브러리를 설치하고 localhost를 가리키도록 설정하면 됩니다.**",
          "🔍 **전문가 팁:** `OPENAI_BASE_URL=http://localhost:11434/v1`을 환경 변수로 설정하세요. 많은 도구(LangChain, LlamaIndex, aider)가 이 변수를 자동으로 읽습니다. 코드를 변경할 필요 없이 환경 변수 하나만 바꿔서 OpenAI와 Ollama를 전환할 수 있습니다."
        ],
        "codeBlock": "# 1. Install the OpenAI library and pull a model\n#    pip install openai\n#    ollama pull qwen3:8b\n\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:11434/v1\",\n    api_key=\"ollama\",  # placeholder; Ollama ignores it\n)\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # 5.2 GB download, tools-capable\n    # model=\"llama3.2:3b\",  # lightweight alternative (about 2.0 GB)\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python"
      },
      "nodejs": {
        "id": "nodejs-openai",
        "title": "Node.js에서 Ollama API를 사용하는 방법은?",
        "content": "**OpenAI SDK를 설치하고 로컬 Ollama 인스턴스에 연결하면 됩니다.**",
        "codeBlock": "// 1. Install: npm install openai   (save this file as app.mjs, run: node app.mjs)\n// 2. Pull a model: ollama pull qwen3:8b\nimport OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"http://localhost:11434/v1\",\n  apiKey: \"ollama\", // placeholder; Ollama ignores it\n});\n\nconst response = await client.chat.completions.create({\n  model: \"qwen3:8b\", // 5.2 GB download, tools-capable\n  // model: \"llama3.2:3b\", // lightweight alternative (about 2.0 GB)\n  messages: [{ role: \"user\", content: \"What is 2+2?\" }],\n});\n\nconsole.log(response.choices[0].message.content);",
        "codeLanguage": "javascript"
      },
      "lmStudio": {
        "id": "lm-studio-api",
        "title": "LM Studio OpenAI 호환 서버 사용법(localhost:1234)",
        "content": [
          "**LM Studio는 `http://localhost:1234/v1`에서 OpenAI 호환 엔드포인트를 제공합니다.** 모델을 다운로드하고 Developer 탭을 열어 \"Start server\"를 켜십시오(또는 터미널에서 `lms server start` 실행). LM Studio는 `/v1/models`, `/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`를 문서화하고 있습니다. 인증은 기본적으로 꺼져 있으며, Server Settings에서 켜면 모든 요청에 `Authorization: Bearer <token>` 형태로 API 토큰이 필요하고 임의의 키는 더 이상 통하지 않습니다.",
          "LM Studio에서도 동일한 Python 및 Node.js 코드가 동작합니다 -- 포트만 바꾸십시오. vLLM은 `vllm serve Qwen/Qwen3-8B`(포트 8000), llama.cpp는 `llama-server -m model.gguf --port 8080`(포트 8080)으로 시작합니다. LM Studio는 모델을 화면에서 둘러보려는 사용자에게, Ollama는 스크립팅과 자동화에 흔히 쓰입니다."
        ],
        "codeBlock": "# Python: connect to LM Studio (localhost:1234)\nfrom openai import OpenAI\n\nclient = OpenAI(\n    base_url=\"http://localhost:1234/v1\",\n    api_key=\"lm-studio\",  # placeholder while authentication is off; use your API token if it is on\n)\n\nresponse = client.chat.completions.create(\n    model=\"llama-3.2-3b-instruct\",  # exact model identifier shown in LM Studio\n    messages=[{\"role\": \"user\", \"content\": \"What is 2+2?\"}],\n)\n\nprint(response.choices[0].message.content)",
        "codeLanguage": "python",
        "rows": [
          {
            "플랫폼": "[LM Studio](https://lmstudio.ai)",
            "포트": "localhost:1234",
            "적합한 용도": "GUI 사용자, 시각적 모델 관리",
            "GPU 필요": "아니오 (CPU 가능)",
            "마지막 업데이트": "2026년 12월 9일"
          },
          {
            "플랫폼": "[Ollama](https://ollama.com)",
            "포트": "localhost:11434",
            "적합한 용도": "스크립팅, 자동화, 프로덕션",
            "GPU 필요": "아니오 (CPU 가능)",
            "마지막 업데이트": "v0.40.22 · 2026년 12월 5일"
          },
          {
            "플랫폼": "[vLLM](https://github.com/vllm-project/vllm)",
            "포트": "localhost:8000",
            "적합한 용도": "다중 GPU, 고처리량 서버",
            "GPU 필요": "권장",
            "마지막 업데이트": "v0.35.0 · 2026년 12월 8일"
          },
          {
            "플랫폼": "[llama.cpp](https://github.com/ggml-org/llama.cpp)",
            "포트": "localhost:8080 (--port 8080)",
            "적합한 용도": "경량 C++ 서버, GGUF 모델",
            "GPU 필요": "아니오 (CPU 가능)",
            "마지막 업데이트": "2026년 12월 4일"
          }
        ],
        "columns": [
          "플랫폼",
          "포트",
          "적합한 용도",
          "GPU 필요",
          "마지막 업데이트"
        ]
      },
      "javascript": {
        "id": "javascript-browser",
        "title": "브라우저 JavaScript에서 Ollama API를 사용하는 방법은?",
        "content": [
          "**브라우저 측 JavaScript에서 Ollama를 호출하려면 브라우저와 서버가 같은 머신에 있어야 하거나 CORS를 허용해야 합니다.** 보안상의 이유로 localhost에 대한 브라우저 요청은 JavaScript가 localhost에서 제공될 때만 작동합니다. CORS를 원활하게 처리하는 브라우저용 UI는 [최고의 로컬 LLM 프론트엔드](/ko/local-llms/best-local-llm-frontends)를 확인하세요.",
          "다른 IP의 브라우저에서 Ollama를 호출해야 하는 경우 CORS 프록시를 설정하거나 서버 측 미들웨어를 사용하세요."
        ],
        "codeBlock": "// Browser-side JavaScript (page served from localhost, Ollama on localhost:11434)\nfetch(\"http://localhost:11434/v1/chat/completions\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({\n    model: \"qwen3:8b\", // or \"llama3.2:3b\" for a lighter model\n    messages: [{ role: \"user\", content: \"What is 2+2?\" }]\n  })\n})\n  .then(res => res.json())\n  .then(data => console.log(data.choices[0].message.content))",
        "codeLanguage": "javascript"
      },
      "streaming": {
        "id": "streaming-responses",
        "title": "토큰별 응답 스트리밍 방법은?",
        "content": "**스트리밍을 사용하면 전체 응답을 기다리지 않고 생성되는 대로 토큰 단위로 응답을 표시할 수 있습니다.** 스트리밍은 OpenAI 호환 API를 통한 모든 로컬 모델에서 작동합니다.",
        "codeBlock": "# Python: streaming example\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\nstream = client.chat.completions.create(\n    model=\"qwen3:8b\",\n    messages=[{\"role\": \"user\", \"content\": \"Count to 10\"}],\n    stream=True,\n)\n\nfor chunk in stream:\n    if chunk.choices and chunk.choices[0].delta.content:\n        print(chunk.choices[0].delta.content, end=\"\", flush=True)",
        "codeLanguage": "python"
      },
      "functionCalling": {
        "id": "function-calling",
        "title": "로컬 모델에서 함수를 호출할 수 있습니까?",
        "content": [
          "**네, OpenAI API를 통해 로컬 모델에서 함수 호출이 가능합니다.** 함수 스키마를 정의하면 모델이 함수에 전달할 인수로 응답할 수 있습니다. 이를 통해 [코딩을 위한 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding)이 도구 생태계와 통합될 수 있습니다.",
          "도구 호출은 모델과 서버에 따라 달라집니다. Ollama 라이브러리는 도구를 지원하는 모델에 \"tools\" 기능 태그를 표시합니다(예: [ollama.com/library/qwen3](https://ollama.com/library/qwen3)의 `qwen3:8b`). 받으려는 모델의 태그를 확인하십시오. 작은 모델은 잘못된 형식의 인수를 반환할 수 있으므로 함수를 실행하기 전에 JSON을 검증하십시오. vLLM에서 도구 호출을 쓰려면 시작 옵션 `--enable-auto-tool-choice`와 `--tool-call-parser`가 필요합니다. 해당 문서를 참조하십시오.",
          "Model Context Protocol(MCP)은 도구를 AI 애플리케이션에 연결하기 위한 별도의 오픈 프로토콜입니다. 이 페이지의 엔드포인트는 바뀌지 않습니다. MCP를 지원하는 클라이언트는 찾아낸 도구를 `tools` 정의로 OpenAI 호환 서버 뒤의 모델에 전달할 수 있으므로 아래 예제는 그대로 적용됩니다.",
          "OpenAI 호환 API를 로컬에서 사용할 때 구조화된 출력과 JSON 모드는 클라우드 API와 동일한 방식으로 작동합니다. 로컬 및 클라우드 모델에서 스키마 준수 및 형식 제어를 위해 [구조화된 출력 및 JSON 모드](https://www.promptquorum.com/prompt-engineering/structured-output-and-json-mode)를 참조하세요.",
          "OpenAI 호환 API는 클라우드 버전과 동일한 프롬프트 형식을 수용합니다. 시스템 메시지, 사용자 메시지, 구조화된 출력이 모두 포함됩니다. [프롬프트 엔지니어링 기법](https://www.promptquorum.com/prompt-engineering)의 전체 라이브러리가 로컬 API 호출에 직접 적용됩니다."
        ],
        "codeBlock": "# Example: a local model calls a weather function\nfrom openai import OpenAI\n\nclient = OpenAI(base_url=\"http://localhost:11434/v1\", api_key=\"ollama\")\n\ntools = [{\n    \"type\": \"function\",\n    \"function\": {\n        \"name\": \"get_weather\",\n        \"description\": \"Get current weather\",\n        \"parameters\": {\n            \"type\": \"object\",\n            \"properties\": {\"location\": {\"type\": \"string\"}},\n            \"required\": [\"location\"],\n        },\n    },\n}]\n\nresponse = client.chat.completions.create(\n    model=\"qwen3:8b\",  # needs the \"tools\" capability\n    messages=[{\"role\": \"user\", \"content\": \"What is the weather in SF?\"}],\n    tools=tools,\n)\n\n# Check whether the model returned a function call\nmessage = response.choices[0].message\nif message.tool_calls:\n    call = message.tool_calls[0]\n    print(f\"Call function: {call.function.name} with {call.function.arguments}\")",
        "codeLanguage": "python"
      },
      "aiCodingTools": {
        "id": "ai-coding-tools",
        "title": "Aider, Cline, Roo Code를 로컬 모델에 연결하는 방법은?",
        "content": [
          "⚠️ **경고:** Aider는 GitHub에서 2026년 5월 22일 이후 업데이트가 없고(최신 릴리스 v0.86.0, 2025년 8월 9일) Roo Code 저장소는 보관(archived) 상태입니다(마지막 업데이트 2026년 5월 15일). 둘 다 유지보수되지 않을 수 있으니 사용 전에 확인하십시오. Cline의 마지막 업데이트는 2026년 12월 11일입니다.",
          "**Aider, Cline, Roo Code를 이 가이드의 다른 부분에서 사용한 것과 동일한 OpenAI 호환 base_url -- Ollama는 `http://localhost:11434/v1`, LM Studio는 `http://localhost:1234/v1` -- 로 지정하고, API 키에는 임의의 문자열을 사용하면 됩니다.** 세 도구 모두 이러한 용도를 위해 만들어진 범용 \"OpenAI Compatible\" 제공자 모드를 지원합니다.",
          "Cline과 Roo Code(Cline의 포크)는 동일한 설정 패턴을 공유합니다. VS Code에서 확장 프로그램 설정을 열고, OpenAI Compatible API 제공자를 선택한 다음, Base URL과 임의의 API 키를 입력하고, `ollama list` 또는 LM Studio 모델 브라우저에 표시된 정확한 모델 이름을 입력하면 됩니다.",
          "Aider는 동일한 OpenAI 호환 계층을 사용하여 `OPENAI_API_BASE`와 `OPENAI_API_KEY` 환경 변수(또는 이에 상응하는 명령줄 플래그)를 로컬 서버로 지정하는 방식으로 연결됩니다. Aider는 자체 제공자 접두사를 통한 네이티브 Ollama 지원도 갖추고 있습니다. 정확한 플래그 이름은 버전마다 달라지므로 현재 권장되는 방법은 Aider의 최신 문서를 확인하시기 바랍니다.",
          "개발 중 API 비용을 없애고 싶거나, 코드가 내 컴퓨터를 벗어나지 않아야 하거나, 클라우드 모델로 바꾸기 전에 프롬프트를 시험하려는 경우 이 도구들을 로컬 모델과 함께 사용하십시오. 작은 로컬 모델이 정확하게 처리하지 못하는 긴 컨텍스트 추론에는 클라우드 모델이나 하드웨어에 맞는 더 큰 로컬 모델을 사용하십시오."
        ],
        "rows": [
          {
            "도구": "[Cline](https://cline.bot)",
            "설정 위치": "VS Code 확장 설정 → API Provider → OpenAI Compatible",
            "로컬 Base URL": "http://localhost:11434/v1 (Ollama) 또는 :1234/v1 (LM Studio)",
            "마지막 업데이트": "2026년 12월 11일"
          },
          {
            "도구": "[Roo Code](https://github.com/RooCodeInc/Roo-Code)",
            "설정 위치": "VS Code 확장 설정 → API Provider (Cline과 동일한 패턴)",
            "로컬 Base URL": "http://localhost:11434/v1 (Ollama) 또는 :1234/v1 (LM Studio)",
            "마지막 업데이트": "보관됨 · 2026년 5월 15일"
          },
          {
            "도구": "[Aider](https://aider.chat)",
            "설정 위치": "OPENAI_API_BASE / OPENAI_API_KEY 환경 변수 또는 CLI 플래그",
            "로컬 Base URL": "http://localhost:11434/v1 (Ollama) 또는 :1234/v1 (LM Studio)",
            "마지막 업데이트": "2026년 5월 22일 (업데이트 중단)"
          }
        ],
        "columns": [
          "도구",
          "설정 위치",
          "로컬 Base URL",
          "마지막 업데이트"
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "지역별 로컬 LLM OpenAI API",
        "content": [
          "**EU / GDPR:** 모델을 내 컴퓨터에서 실행하면 프롬프트가 클라우드 API가 아니라 해당 컴퓨터의 프로세스로 전달되어 제3자와 공유되는 개인정보가 줄어듭니다(GDPR 제5조 데이터 최소화 조치). 그렇다고 이것만으로 GDPR을 준수하는 것은 아닙니다. 목적, 법적 근거, 로그, 접근 통제는 여전히 적용됩니다. EU 고객을 위한 AI 시스템을 만든다면 EU AI Act 일정을 별도로 확인하십시오. 이 페이지는 다루지 않습니다.",
          "**일본 / APPI:** 개인정보를 클라우드 사업자에게 보내는 것이 일본 개인정보보호법상 제3자 제공 또는 국외 이전에 해당하는지는 계약과 사실관계에 따라 달라집니다. 직접 운영하는 컴퓨터에서 처리하면 그 전송 단계가 사라지지만, 보유한 데이터에 대한 의무는 그대로 남습니다. 속도는 하드웨어에 따라 다르므로 Qwen3 8B(Ollama 라이브러리 기준 다운로드 5.2 GB)를 직접 측정하십시오.",
          "**중국 / 데이터 규정:** 개인정보와 데이터 반출에 관한 중국 규정(개인정보보호법, 데이터안전법, 사이버보안법)은 데이터가 국경을 벗어날 때 적용될 수 있습니다. 자체 네트워크 안의 컴퓨터에서 추론하면 프롬프트가 해외 API로 전송되지 않습니다. 특정 배포가 현지 저장 요건을 충족하는지는 법적 판단의 문제이며 이 페이지에서는 답하지 않습니다.",
          "이 섹션은 일반 정보이며 법률 자문이 아닙니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "로컬 LLM OpenAI API에서 자주 발생하는 실수는?",
        "items": [
          "**임의의 키를 보호 수단으로 착각하는 경우.** Ollama는 api_key 값을 무시하고, LM Studio도 인증이 꺼져 있는 동안에는 무시하므로 임의의 키는 아무것도 보호하지 않습니다. 포트에 접근할 수 있는 사람은 누구나 서버를 사용할 수 있습니다. LM Studio 인증을 켜거나 vLLM 또는 llama-server를 `--api-key`로 시작했다면 실제 키나 토큰을 보내야 합니다.",
          "**모델 이름이 중요하다는 것을 인식하지 못하는 경우.** `/chat/completions`를 `model=\"gpt-4\"`로 호출했지만 Ollama에 `llama3.2:3b`만 풀링되어 있다면 요청이 실패합니다. `ollama list`에서 정확한 모델 이름을 사용하세요.",
          "**Ollama가 인터넷이 필요하다고 가정하는 경우.** 모델을 받은 뒤에는 로컬 API에 인터넷 연결이 필요하지 않습니다. 하지만 Python 코드가 기본적으로 OpenAI 서버에 먼저 접근하려 하면 실패합니다. 항상 `base_url`을 명시적으로 설정하세요.",
          "**브라우저에서의 CORS 오류.** 브라우저 측 스크립트에서 Ollama를 호출할 때 CORS 오류가 발생하면 보안 이유로 브라우저가 요청을 차단한 것입니다. CORS를 우회하는 에디터 기반 솔루션은 [VS Code 및 Cursor로 로컬 LLM 사용하기](/ko/local-llms/local-llms-with-vscode-cursor)를 참조하세요.",
          "**스트리밍을 원할 때 stream=True를 설정하지 않는 경우.** 토큰별 응답을 원한다면 요청에 `stream=True`를 명시적으로 설정해야 합니다. 기본값은 전체 응답을 기다립니다.",
          "**모든 것을 3B 모델로 처리하는 경우.** 많은 튜토리얼이 다운로드가 약 2.0 GB인 Llama 3.2 3B를 사용합니다. 하드웨어가 허용한다면 같은 API 코드로 `qwen3:8b`(다운로드 5.2 GB)를 시험해 보십시오. 3B 모델은 주로 API 연동 테스트용으로 사용하십시오.",
          "**동시 요청을 위해 `OLLAMA_NUM_PARALLEL`을 설정하지 않는 경우.** 기본적으로 Ollama는 모델당 소수의 병렬 요청만 처리합니다. 다중 사용자 앱이나 병렬 테스트 스위트의 경우 동시 API 호출을 처리하기 위해 `OLLAMA_NUM_PARALLEL=4`(또는 더 높게)를 설정하세요. 이를 설정하지 않으면 요청이 대기열에 쌓이고 지연 시간이 급증할 수 있습니다.",
          "---",
          "⚠️ **경고:** Ollama의 API는 기본적으로 인증이 없습니다. 네트워크에 노출하면(`OLLAMA_HOST=0.0.0.0`) 해당 네트워크의 누구나 요청을 보내고, 모델을 불러오고, GPU 리소스를 소비할 수 있습니다. 다중 사용자 또는 프로덕션 설정의 경우 인증이 있는 리버스 프록시(nginx, Caddy)를 Ollama 앞에 배치하세요. 포트 11434를 인터넷에 직접 노출하지 마세요."
        ]
      },
      "faqSection": {
        "id": "common-questions",
        "title": "로컬 LLM API에 관한 자주 묻는 질문",
        "faqs": [
          {
            "q": "Ollama를 사용하기 위해 OpenAI 코드를 수정해야 합니까?",
            "a": "아니요. `base_url=\"http://localhost:11434/v1\"`와 `api_key=\"ollama\"`를 설정하면 됩니다. 나머지는 그대로 유지됩니다. OpenAI 라이브러리를 사용하는 코드가 있다면 이 두 줄을 교체하면 로컬 모델에서 작동합니다."
          },
          {
            "q": "네트워크의 다른 컴퓨터에서 API를 사용할 수 있습니까?",
            "a": "네. 기본적으로 Ollama는 localhost에서만 수신합니다. 네트워크 접근을 허용하려면 Ollama를 실행하기 전에 환경 변수 `OLLAMA_HOST=0.0.0.0:11434`를 설정하세요. 그런 다음 코드에서 `http://<machine-ip>:11434/v1`로 연결하면 됩니다. 보안에 주의하세요. 프로덕션 환경이라면 방화벽을 사용하세요."
          },
          {
            "q": "LM Studio에는 OpenAI 호환 API가 있습니까?",
            "a": "예. LM Studio는 `http://localhost:1234/v1`에서 OpenAI 호환 엔드포인트(`/v1/chat/completions`, `/v1/embeddings`, `/v1/models`, `/v1/responses` 포함)를 제공합니다. Developer 탭을 열어 \"Start server\"를 켜거나 `lms server start`를 실행하십시오. Ollama와 동일한 Python 또는 Node.js 코드를 사용하며 포트만 바뀝니다."
          },
          {
            "q": "여러 모델을 동시에 호출할 수 있습니까?",
            "a": "Ollama에 로드되어 있다면 가능합니다. 하지만 두 모델을 동시에 실행하면 VRAM 사용량이 두 배가 됩니다. 충분한 GPU 메모리가 있어야 합니다."
          },
          {
            "q": "API에 인증이 있습니까?",
            "a": "기본적으로는 없습니다. Ollama의 로컬 서버는 api_key 값을 무시하므로 포트에 접근할 수 있는 누구나 사용할 수 있습니다. LM Studio는 인증이 기본적으로 꺼져 있으며 API 토큰을 필수로 설정할 수 있습니다(Server Settings). vLLM과 llama-server는 `--api-key` 옵션을 지원합니다. 이 중 어느 것이든 localhost 밖으로 노출한다면 인증이 있는 리버스 프록시를 앞에 두십시오."
          },
          {
            "q": "Ollama OpenAI API에서 스트리밍을 사용하는 방법은?",
            "a": "OpenAI 라이브러리 호출에서 stream=True를 설정하세요. Ollama는 각 토큰과 함께 서버 전송 이벤트(SSE)를 반환합니다. Python에서: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          },
          {
            "q": "Ollama가 API를 통한 함수 호출/도구 사용을 지원합니까?",
            "a": "예. Ollama 라이브러리에서 \"tools\" 기능 태그가 있는 모델(예: `qwen3:8b`)이 대상입니다. OpenAI와 같이 `tools=[...]`를 전달하십시오. Ollama의 호환성 문서에 따르면 chat completions에서 tools는 지원되지만 `tool_choice`는 지원되지 않습니다. 작은 모델은 잘못된 형식의 인수를 반환할 수 있으므로 함수를 실행하기 전에 검증하십시오."
          },
          {
            "q": "MCP란 무엇이며 OpenAI 호환 API와 어떤 관계가 있습니까?",
            "a": "MCP(Model Context Protocol)는 도구와 데이터 소스를 AI 애플리케이션에 연결하기 위한 별도의 오픈 프로토콜입니다. OpenAI 호환 엔드포인트를 대체하지 않습니다. MCP를 지원하는 클라이언트는 찾아낸 도구를 `tools` 정의로 로컬 모델에 전달할 수 있으므로 이 페이지의 함수 호출 예제는 그대로 적용됩니다. 간단한 연동에는 함수 호출만으로 충분합니다."
          },
          {
            "q": "Ollama /api/generate와 /v1/chat/completions의 차이점은?",
            "a": "/api/generate는 Ollama의 네이티브 단일 턴 엔드포인트입니다. /v1/chat/completions는 OpenAI 호환 다중 턴 엔드포인트입니다. 모든 새 프로젝트에서는 /v1/chat/completions를 사용하세요. 대화 기록을 지원하며 OpenAI 라이브러리와 호환됩니다."
          },
          {
            "q": "vLLM을 OpenAI 호환 API로 사용할 수 있습니까?",
            "a": "예. `vllm serve Qwen/Qwen3-8B`로 시작하면 기본적으로 http://localhost:8000/v1에서 OpenAI 호환 엔드포인트(`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`)를 제공합니다. Ollama와 같은 클라이언트 코드에 시작한 모델 이름을 사용하십시오. GPU를 권장합니다."
          },
          {
            "q": "Node.js openai 패키지로 Ollama API를 사용하는 방법은?",
            "a": "openai에서 OpenAI를 가져옵니다. 생성자에서 baseURL: \"http://localhost:11434/v1\"과 apiKey: \"ollama\"를 설정한 뒤 OpenAI API와 같이 client.chat.completions.create()를 호출하십시오. base_url과 api_key를 바꾸고, 지원되지 않는 기능은 출처의 호환성 안내에서 확인하십시오."
          },
          {
            "q": "동일한 코드베이스에서 Ollama와 OpenAI를 어떻게 전환합니까?",
            "a": "환경 변수를 사용하세요. Ollama의 경우 USE_LOCAL=true를 설정하고(base_url http://localhost:11434/v1, api_key \"ollama\"), OpenAI의 경우 USE_LOCAL=false를 설정합니다. OpenAI Python 라이브러리는 생성자 인수로 base_url을 수용합니다. 프로덕션에서 USE_LOCAL=false로 설정하면 다른 코드를 변경하지 않고도 OpenAI로 전환됩니다."
          },
          {
            "q": "LangChain과 함께 OpenAI 호환 API를 사용할 수 있습니까?",
            "a": "네. ChatOpenAI에 base_url=\"http://localhost:11434/v1\"과 api_key=\"ollama\"를 설정하십시오. 기본적인 채팅, 스트리밍, 임베딩 호출은 대개 이 변경만으로 동작합니다. 도구 호출, 구조화된 출력 및 일부 다른 파라미터는 모델과 서버에 따라 달라지므로 직접 만든 체인을 테스트하십시오. LangChain에는 Ollama 전용 기능을 위한 ChatOllama 클래스도 있습니다."
          },
          {
            "q": "llama.cpp의 llama-server를 OpenAI 호환 API로 사용하려면 어떻게 합니까?",
            "a": "`llama-server -m model.gguf --port 8080`을 실행한 다음 base_url을 `http://localhost:8080/v1`로, api_key를 임의의 값으로 설정하십시오. 키를 필수로 하려면 llama.cpp 서버 문서에 `--api-key` 옵션이 나와 있습니다."
          },
          {
            "q": "Ollama나 LM Studio를 통해 Aider에서 로컬 모델을 사용하는 방법은?",
            "a": "환경 변수 `OPENAI_API_BASE`와 `OPENAI_API_KEY`(또는 해당 CLI 플래그)를 http://localhost:11434/v1(Ollama) 또는 http://localhost:1234/v1(LM Studio)과 임의의 문자열로 설정하십시오. Aider는 자체 공급자 접두사를 통한 Ollama 기본 지원도 있으니 현재 방법은 Aider 문서를 확인하십시오. Aider는 GitHub에서 2026년 5월 22일 이후 업데이트가 없으므로 사용 환경에서 동작하는지 확인하십시오."
          },
          {
            "q": "Cline이나 Roo Code에서 LM Studio나 Ollama를 통해 로컬 모델을 사용할 수 있습니까?",
            "a": "예. 두 VS Code 확장 모두 설정에 \"OpenAI Compatible\" 옵션이 있습니다. Base URL에 http://localhost:11434/v1(Ollama) 또는 http://localhost:1234/v1(LM Studio), API 키에 임의의 문자열, 모델 이름에 정확한 이름을 입력하십시오. Roo Code는 Cline의 포크이며 GitHub 저장소는 보관(archived) 상태입니다(마지막 업데이트 2026년 5월 15일). Cline의 마지막 업데이트는 2026년 12월 11일입니다."
          },
          {
            "q": "LM Studio를 로컬 OpenAI API 서버로 설정하는 방법은?",
            "a": "LM Studio를 열고 모델을 다운로드해 불러온 뒤 Developer 탭에서 \"Start server\"를 켜십시오(또는 `lms server start` 실행). 서버는 http://localhost:1234/v1에서 응답합니다. SDK를 설치하고(`pip install openai`) `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` 후 OpenAI와 같이 `client.chat.completions.create()`를 호출하십시오. 인증을 켰다면 API 토큰을 키로 사용하십시오."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 문서",
        "items": [
          "[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) -- API를 노출하기 위한 Ollama 설정.",
          "[Ollama vs LM Studio](/ko/local-llms/ollama-vs-lm-studio) -- 둘 다 OpenAI 호환 API를 제공합니다.",
          "[코딩 워크플로를 위한 로컬 LLM](/ko/local-llms/local-llms-for-coding-workflows) -- Aider, Cline 등 AI 코딩 도구를 로컬 모델과 함께 사용하는 방법.",
          "[최고의 로컬 LLM 프론트엔드](/ko/local-llms/best-local-llm-frontends) -- 이 API를 내부적으로 사용하는 UI.",
          "[VS Code 및 Cursor로 로컬 LLM 사용하기](/ko/local-llms/local-llms-with-vscode-cursor) -- 이 API를 사용하는 코드 에디터.",
          "[Text-Generation-WebUI vs vLLM vs llama.cpp](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) -- 이 API를 노출하는 다양한 백엔드.",
          "[로컬 LLM 개발자 스택](/ko/local-llms/local-llm-developer-stack) -- API 호환성 설정을 넘어선 완전한 3계층 스택(CLI → API → 프로덕션).",
          "[구조화된 출력 및 JSON 모드](/ko/prompt-engineering/structured-output-and-json-mode) -- API를 사용하여 출력 형식을 강제하는 방법.",
          "[프롬프트 체이닝](/ko/prompt-engineering/prompt-chaining) -- 로컬 모델로 다단계 API 파이프라인 구축.",
          "[제약 프롬프팅](/ko/prompt-engineering/constrained-prompting) -- API 수준의 형식 강제.",
          "[헤드리스 로컬 LLM: UI 없이 모델 실행하기 (2026)](/ko/local-llms/headless-local-llms) -- 헤드리스 로컬 LLM 배포"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "Ollama: [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility) (문서); [v0.40.22](https://github.com/ollama/ollama/releases/tag/v0.40.22) (릴리스 2026년 12월 5일); [qwen3 tags](https://ollama.com/library/qwen3)",
          "LM Studio: [OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat), [Server](https://lmstudio.ai/docs/developer/core/server), [Authentication](https://lmstudio.ai/docs/developer/core/authentication) (문서); [changelog](https://lmstudio.ai/changelog) (2026년 12월 9일)",
          "vLLM: [OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/) (문서); [v0.35.0](https://github.com/vllm-project/vllm/releases/tag/v0.35.0) (릴리스 2026년 12월 8일)",
          "llama.cpp: [server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) (문서); [releases](https://github.com/ggml-org/llama.cpp/releases) (2026년 12월 4일)",
          "Anthropic: [OpenAI SDK compatibility](https://platform.claude.com/docs/en/api/openai-sdk); Google: [OpenAI compatibility](https://aistudio.google.com/docs/openai)",
          "OpenAI: [openai-python](https://github.com/openai/openai-python); Cline: [releases](https://github.com/cline/cline/releases) (2026년 12월 11일); Aider: [repository](https://github.com/Aider-AI/aider) (2026년 5월 22일); Roo Code: [repository](https://github.com/RooCodeInc/Roo-Code) (2026년 5월 15일)"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "LM Studio 또는 Ollama를 OpenAI 호환 API로 사용하는 방법",
      "description": "OpenAI SDK를 사용하여 Python 또는 Node.js를 LM Studio(localhost:1234) 또는 Ollama(localhost:11434)에 연결합니다.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "OpenAI SDK 설치",
          "text": "pip install openai(Python) 또는 npm install openai(Node.js)를 실행하세요. 플랫폼별 패키지는 필요하지 않습니다."
        },
        {
          "@type": "HowToStep",
          "name": "LM Studio 또는 Ollama 시작",
          "text": "LM Studio의 경우: 모델을 불러오고 Developer 탭에서 서버를 시작합니다(포트 1234). Ollama의 경우: ollama serve를 실행합니다(포트 11434). 둘 다 각자의 포트에서 대기합니다."
        },
        {
          "@type": "HowToStep",
          "name": "base_url과 api_key 설정",
          "text": "LM Studio: base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\". Ollama: base_url=\"http://localhost:11434/v1\", api_key=\"ollama\". api_key는 로컬에서는 무시되지만 SDK에서 요구됩니다."
        },
        {
          "@type": "HowToStep",
          "name": "chat.completions.create 호출",
          "text": "client.chat.completions.create(model=\"model-name\", messages=[...])를 사용하세요. OpenAI API 호출과 동일한 구조입니다. 모델 이름은 LM Studio에 로드되었거나 Ollama에 설치된 모델과 일치해야 합니다."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "로컬 LLM OpenAI 호환 API 포트: LM Studio, Ollama, vLLM, llama.cpp",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LM Studio",
          "description": "localhost:1234/v1 -- Developer 탭 또는 lms server start로 시작; GUI 기반 모델 관리; GPU 불필요; OpenAI 호환 API"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ollama",
          "description": "localhost:11434/v1 -- ollama serve로 시작; 스크립팅과 자동화에 최적; GPU 불필요; OpenAI 호환 API"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "vLLM",
          "description": "localhost:8000/v1 -- vllm serve <model>로 시작; GPU 권장; 높은 처리량의 프로덕션 용도"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "llama.cpp (llama-server)",
          "description": "localhost:8080/v1 -- llama-server -m model.gguf --port 8080으로 시작; GGUF 모델용 경량 C++ 서버"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Chat Completions 엔드포인트",
          "description": "POST /v1/chat/completions -- LM Studio, Ollama, vLLM, llama-server가 동일한 엔드포인트 경로를 사용; 비슷한 클라이언트 코드가 네 가지 모두에서 동작"
        }
      ]
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LM Studio, Ollama, vLLM, llama.cpp OpenAI 호환 API: Python, Node.js, Aider, Cline, Roo Code (2026)",
      "description": "LM Studio(1234), Ollama(11434), vLLM(8000), llama-server(8080)에서 OpenAI SDK 사용하기: 엔드포인트, Python, Node.js, 스트리밍, 코딩 도구 설정.",
      "url": "https://www.promptquorum.com/ko/local-llms/local-llm-openai-compatible-api",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-13",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "일반 하드웨어에서 첫 로컬 LLM을 실행하는 입문자"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "OpenAI API"
        },
        {
          "@type": "Thing",
          "name": "local LLM inference"
        },
        {
          "@type": "Thing",
          "name": "REST API"
        },
        {
          "@type": "Thing",
          "name": "OpenAI Python Library"
        },
        {
          "@type": "Thing",
          "name": "Aider"
        },
        {
          "@type": "Thing",
          "name": "Cline"
        },
        {
          "@type": "Thing",
          "name": "Roo Code"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
        ]
      },
      "educationalLevel": "Beginner to Advanced",
      "proficiencyLevel": "Intermediate"
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Ollama를 사용하기 위해 OpenAI 코드를 수정해야 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. `base_url=\"http://localhost:11434/v1\"`와 `api_key=\"ollama\"`를 설정하면 됩니다. 나머지는 그대로 유지됩니다. OpenAI 라이브러리를 사용하는 코드가 있다면 이 두 줄을 교체하면 로컬 모델에서 작동합니다."
          }
        },
        {
          "@type": "Question",
          "name": "네트워크의 다른 컴퓨터에서 API를 사용할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "네. 기본적으로 Ollama는 localhost에서만 수신합니다. 네트워크 접근을 허용하려면 Ollama를 실행하기 전에 환경 변수 `OLLAMA_HOST=0.0.0.0:11434`를 설정하세요. 그런 다음 코드에서 `http://<machine-ip>:11434/v1`로 연결하면 됩니다. 보안에 주의하세요. 프로덕션 환경이라면 방화벽을 사용하세요."
          }
        },
        {
          "@type": "Question",
          "name": "LM Studio에는 OpenAI 호환 API가 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "예. LM Studio는 `http://localhost:1234/v1`에서 OpenAI 호환 엔드포인트(`/v1/chat/completions`, `/v1/embeddings`, `/v1/models`, `/v1/responses` 포함)를 제공합니다. Developer 탭을 열어 \"Start server\"를 켜거나 `lms server start`를 실행하십시오. Ollama와 동일한 Python 또는 Node.js 코드를 사용하며 포트만 바뀝니다."
          }
        },
        {
          "@type": "Question",
          "name": "여러 모델을 동시에 호출할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama에 로드되어 있다면 가능합니다. 하지만 두 모델을 동시에 실행하면 VRAM 사용량이 두 배가 됩니다. 충분한 GPU 메모리가 있어야 합니다."
          }
        },
        {
          "@type": "Question",
          "name": "API에 인증이 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "기본적으로는 없습니다. Ollama의 로컬 서버는 api_key 값을 무시하므로 포트에 접근할 수 있는 누구나 사용할 수 있습니다. LM Studio는 인증이 기본적으로 꺼져 있으며 API 토큰을 필수로 설정할 수 있습니다(Server Settings). vLLM과 llama-server는 `--api-key` 옵션을 지원합니다. 이 중 어느 것이든 localhost 밖으로 노출한다면 인증이 있는 리버스 프록시를 앞에 두십시오."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama OpenAI API에서 스트리밍을 사용하는 방법은?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "OpenAI 라이브러리 호출에서 stream=True를 설정하세요. Ollama는 각 토큰과 함께 서버 전송 이벤트(SSE)를 반환합니다. Python에서: for chunk in client.chat.completions.create(stream=True, ...): print(chunk.choices[0].delta.content)."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama가 API를 통한 함수 호출/도구 사용을 지원합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "예. Ollama 라이브러리에서 \"tools\" 기능 태그가 있는 모델(예: `qwen3:8b`)이 대상입니다. OpenAI와 같이 `tools=[...]`를 전달하십시오. Ollama의 호환성 문서에 따르면 chat completions에서 tools는 지원되지만 `tool_choice`는 지원되지 않습니다. 작은 모델은 잘못된 형식의 인수를 반환할 수 있으므로 함수를 실행하기 전에 검증하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "MCP란 무엇이며 OpenAI 호환 API와 어떤 관계가 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MCP(Model Context Protocol)는 도구와 데이터 소스를 AI 애플리케이션에 연결하기 위한 별도의 오픈 프로토콜입니다. OpenAI 호환 엔드포인트를 대체하지 않습니다. MCP를 지원하는 클라이언트는 찾아낸 도구를 `tools` 정의로 로컬 모델에 전달할 수 있으므로 이 페이지의 함수 호출 예제는 그대로 적용됩니다. 간단한 연동에는 함수 호출만으로 충분합니다."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama /api/generate와 /v1/chat/completions의 차이점은?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "/api/generate는 Ollama의 네이티브 단일 턴 엔드포인트입니다. /v1/chat/completions는 OpenAI 호환 다중 턴 엔드포인트입니다. 모든 새 프로젝트에서는 /v1/chat/completions를 사용하세요. 대화 기록을 지원하며 OpenAI 라이브러리와 호환됩니다."
          }
        },
        {
          "@type": "Question",
          "name": "vLLM을 OpenAI 호환 API로 사용할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "예. `vllm serve Qwen/Qwen3-8B`로 시작하면 기본적으로 http://localhost:8000/v1에서 OpenAI 호환 엔드포인트(`/v1/chat/completions`, `/v1/completions`, `/v1/embeddings`, `/v1/responses`, `/v1/models`)를 제공합니다. Ollama와 같은 클라이언트 코드에 시작한 모델 이름을 사용하십시오. GPU를 권장합니다."
          }
        },
        {
          "@type": "Question",
          "name": "Node.js openai 패키지로 Ollama API를 사용하는 방법은?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "openai에서 OpenAI를 가져옵니다. 생성자에서 baseURL: \"http://localhost:11434/v1\"과 apiKey: \"ollama\"를 설정한 뒤 OpenAI API와 같이 client.chat.completions.create()를 호출하십시오. base_url과 api_key를 바꾸고, 지원되지 않는 기능은 출처의 호환성 안내에서 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "동일한 코드베이스에서 Ollama와 OpenAI를 어떻게 전환합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "환경 변수를 사용하세요. Ollama의 경우 USE_LOCAL=true를 설정하고(base_url http://localhost:11434/v1, api_key \"ollama\"), OpenAI의 경우 USE_LOCAL=false를 설정합니다. OpenAI Python 라이브러리는 생성자 인수로 base_url을 수용합니다. 프로덕션에서 USE_LOCAL=false로 설정하면 다른 코드를 변경하지 않고도 OpenAI로 전환됩니다."
          }
        },
        {
          "@type": "Question",
          "name": "LangChain과 함께 OpenAI 호환 API를 사용할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "네. ChatOpenAI에 base_url=\"http://localhost:11434/v1\"과 api_key=\"ollama\"를 설정하십시오. 기본적인 채팅, 스트리밍, 임베딩 호출은 대개 이 변경만으로 동작합니다. 도구 호출, 구조화된 출력 및 일부 다른 파라미터는 모델과 서버에 따라 달라지므로 직접 만든 체인을 테스트하십시오. LangChain에는 Ollama 전용 기능을 위한 ChatOllama 클래스도 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "llama.cpp의 llama-server를 OpenAI 호환 API로 사용하려면 어떻게 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "`llama-server -m model.gguf --port 8080`을 실행한 다음 base_url을 `http://localhost:8080/v1`로, api_key를 임의의 값으로 설정하십시오. 키를 필수로 하려면 llama.cpp 서버 문서에 `--api-key` 옵션이 나와 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama나 LM Studio를 통해 Aider에서 로컬 모델을 사용하는 방법은?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "환경 변수 `OPENAI_API_BASE`와 `OPENAI_API_KEY`(또는 해당 CLI 플래그)를 http://localhost:11434/v1(Ollama) 또는 http://localhost:1234/v1(LM Studio)과 임의의 문자열로 설정하십시오. Aider는 자체 공급자 접두사를 통한 Ollama 기본 지원도 있으니 현재 방법은 Aider 문서를 확인하십시오. Aider는 GitHub에서 2026년 5월 22일 이후 업데이트가 없으므로 사용 환경에서 동작하는지 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "Cline이나 Roo Code에서 LM Studio나 Ollama를 통해 로컬 모델을 사용할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "예. 두 VS Code 확장 모두 설정에 \"OpenAI Compatible\" 옵션이 있습니다. Base URL에 http://localhost:11434/v1(Ollama) 또는 http://localhost:1234/v1(LM Studio), API 키에 임의의 문자열, 모델 이름에 정확한 이름을 입력하십시오. Roo Code는 Cline의 포크이며 GitHub 저장소는 보관(archived) 상태입니다(마지막 업데이트 2026년 5월 15일). Cline의 마지막 업데이트는 2026년 12월 11일입니다."
          }
        },
        {
          "@type": "Question",
          "name": "LM Studio를 로컬 OpenAI API 서버로 설정하는 방법은?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LM Studio를 열고 모델을 다운로드해 불러온 뒤 Developer 탭에서 \"Start server\"를 켜십시오(또는 `lms server start` 실행). 서버는 http://localhost:1234/v1에서 응답합니다. SDK를 설치하고(`pip install openai`) `client = OpenAI(base_url=\"http://localhost:1234/v1\", api_key=\"lm-studio\")` 후 OpenAI와 같이 `client.chat.completions.create()`를 호출하십시오. 인증을 켰다면 API 토큰을 키로 사용하십시오."
          }
        }
      ]
    }
  }
};
