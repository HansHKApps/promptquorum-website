// Refreshed 2026-12-11 (full-depth refresh). Facts: docs.ollama.com, Qwen3 / Qwen3-Coder model cards, llama.cpp llama-cli README.
import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-en.webp",
    "title": "Local LLM Prompt Engineering 2026: Templates & Sampling",
    "seoTitle": "Local LLM Prompt Engineering 2026: Templates & Sampling",
    "intro": "Local models differ from cloud APIs in ways a prompt cannot hide: you control the chat template, the context size and the sampling settings, and each model family documents its own recommended values. This guide covers what to set in Ollama, llama.cpp and LM Studio, how to handle thinking models, how to get structured output, and how to test a prompt on your own examples.",
    "metaDescription": "Prompt engineering for local LLMs: chat templates, system prompts, thinking mode, JSON output and sampling values from Ollama and model-card docs.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**A local model answers well when the runtime applies the right chat template, the context window fits the whole prompt, and the sampling values match the model card. Prompt wording comes after those three settings.**",
    "audience": "People who run local LLMs with Ollama, llama.cpp or LM Studio",
    "readTime": "9 min read",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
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
        "label": "Cloud API vs Local Runtime",
        "anchor": "#differences"
      },
      {
        "label": "Does Chain-of-Thought Still Help?",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "Structured Output (JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "System Prompts and Chat Templates",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "Sampling Values",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Few-Shot Examples",
        "anchor": "#few-shot"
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
        "items": [
          "Read the model card first: it names the chat template, whether the model has a thinking mode and the sampling values the authors recommend (Qwen3, for example, lists temperature 0.6, top_p 0.95, top_k 20 for thinking mode).",
          "Let the runtime apply the chat template. Ollama, LM Studio and llama.cpp read it from the model; do not paste special tokens into prompts by hand.",
          "Set the context size on purpose. Ollama picks a default from your VRAM, and a long prompt with examples can exceed it, so check the allocated size with `ollama ps`.",
          "For JSON, pass a schema in Ollama’s `format` field, describe the schema in the prompt as well, and use a low temperature.",
          "Add examples and chain-of-thought only where a test on your own inputs shows a benefit. Thinking models already reason before they answer."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Local prompt engineering starts with the runtime settings (chat template, context size, sampling values from the model card) and only then with wording, examples and reasoning instructions."
          },
          {
            "type": "plain-terms",
            "text": "In everyday terms: a local model is only as good as the settings around it. Get the template, the memory size and the dial settings right first, then polish the prompt text and test it on your own examples."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Quick Facts",
        "items": [
          "**Ollama sampling defaults (Modelfile reference):** temperature 0.8, top_k 40, top_p 0.9, min_p 0.0, repeat_penalty 1.0 (disabled), num_predict -1.",
          "**Ollama default context (context-length docs):** 4k tokens under 24 GiB VRAM, 32k from 24 to 48 GiB, 256k from 48 GiB. The Modelfile reference still lists num_ctx 2048, so confirm the real value with `ollama ps`.",
          "**Qwen3 model card:** thinking mode temperature 0.6, top_p 0.95, top_k 20, min_p 0; non-thinking mode 0.7, 0.8, 20, 0. The card advises against greedy decoding.",
          "**Qwen3-Coder-30B-A3B-Instruct model card:** temperature 0.7, top_p 0.8, top_k 20, repetition_penalty 1.05.",
          "**llama.cpp llama-cli defaults:** temperature 0.80, top_k 40, top_p 0.95, repeat penalty 1.00; the chat template is read from the model metadata and `--json-schema` constrains the output.",
          "**Chain-of-thought source:** Wei et al. (2022) report their headline result on a 540B-parameter model, so the effect on a small local model is something to test, not assume."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "How Does a Local Runtime Differ From a Cloud API?",
        "rows": [
          {
            "Aspect": "Context window",
            "Cloud API": "Fixed by the provider",
            "Local runtime": "You set it; larger costs memory",
            "What to do": "Set it, verify with `ollama ps`"
          },
          {
            "Aspect": "Chat template",
            "Cloud API": "Applied by the API",
            "Local runtime": "Read from the model metadata",
            "What to do": "Do not hand-write special tokens"
          },
          {
            "Aspect": "Sampling",
            "Cloud API": "Provider defaults",
            "Local runtime": "Differ per tool",
            "What to do": "Start from the model card"
          },
          {
            "Aspect": "Thinking mode",
            "Cloud API": "Provider-defined",
            "Local runtime": "Depends on the model",
            "What to do": "Use `think` where supported"
          },
          {
            "Aspect": "Structured output",
            "Cloud API": "Provider feature",
            "Local runtime": "`format` (Ollama), `--json-schema`",
            "What to do": "Pass a schema, then validate"
          },
          {
            "Aspect": "System prompt",
            "Cloud API": "Request field",
            "Local runtime": "Modelfile or `system` message",
            "What to do": "Keep it short and specific"
          }
        ],
        "columns": [
          "Aspect",
          "Cloud API",
          "Local runtime",
          "What to do"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "Does Chain-of-Thought Still Help Local Models?",
        "content": [
          "**It depends on whether the model already reasons by itself.** Models with a thinking mode, such as Qwen3, produce reasoning before the answer; Ollama exposes it through the `think` option and returns it in `message.thinking`. For them, adding “think step by step” mostly repeats what the model does anyway.",
          "For models without a thinking mode, asking for steps before the final answer can help on arithmetic and multi-step questions. The original chain-of-thought paper (Wei et al., 2022) reported its headline result on a 540B-parameter model, so test the effect on your model and your inputs before relying on it.",
          "Ask for the final answer on its own line (for example “Final answer:”) so a script can parse it, and run the same five to ten questions with and without the instruction. Learn how agents use reasoning to pick tools in [local AI agents with LangGraph and Ollama](/local-llms/local-ai-agents-langgraph-ollama)."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "Suggestion: keep thinking on for multi-step reasoning and planning, and switch it off (`\"think\": false`) for plain extraction or formatting, where the reasoning text only adds length."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "How Do You Get Reliable JSON From a Local Model?",
        "content": [
          "**Pass a JSON schema in Ollama’s `format` field instead of only asking for JSON in the prompt.** Ollama’s documentation says a schema in `format` constrains the response to that structure, and recommends also passing the schema as a string in the prompt to ground the model, plus a low temperature such as 0 for more deterministic output.",
          "llama.cpp offers the same idea through `--json-schema` in llama-cli, and LM Studio lists structured output in its developer docs. Check that your model, version and endpoint support it. For retrieval pipelines that need structured extraction, see [local RAG](/local-llms/local-rag-2026).",
          "A schema fixes the shape of the answer, not the correctness of its values. Validate the content in your own code."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Without a schema, a model may wrap JSON in prose or a Markdown fence. Prompt wording such as “reply with JSON only” reduces this but does not enforce it."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "How Do You Set System Prompts and Templates in Ollama, LM Studio and llama.cpp?",
        "content": [
          "**The system prompt goes into the model’s chat template, and the runtime applies that template for you.** Ollama’s documentation says the `SYSTEM` instruction “specifies the system message to be used in the template, if applicable”, so a template without a system slot may ignore it.",
          "Ollama: save the Modelfile below, run `ollama create py-helper -f Modelfile`, then `ollama run py-helper`. In API calls, send the system prompt as a message with role `system`.",
          "llama.cpp: `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"` sets the system prompt “if applicable, depending on chat template”. The template is read from the model metadata, and `--chat-template` overrides it.",
          "LM Studio: use the system prompt field in the chat settings, or send a `system` message to its OpenAI-compatible server (its docs use `http://localhost:1234/v1` in examples). Compatibility holds for the supported endpoints, so test the calls you rely on."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Warning: if you set `OLLAMA_HOST=0.0.0.0` or otherwise expose the port, anyone who can reach it can use your model. Ollama’s local API does not require authentication ([Ollama docs](https://docs.ollama.com/api/authentication)); use a firewall or an authenticating reverse proxy and treat other local servers the same unless their docs say otherwise."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "Which Sampling Values Should You Use for Local Models?",
        "content": [
          "**Start with the values on the model card and change one setting at a time.** Ollama and llama.cpp ship different defaults (table below), so the same model can behave differently in each tool.",
          "Qwen3 documents separate values for thinking and non-thinking mode and says not to use greedy decoding, which it says “can lead to performance degradation and endless repetitions”. The Qwen3-Coder-30B-A3B-Instruct card lists temperature 0.7, top_p 0.8, top_k 20 and repetition_penalty 1.05.",
          "A lower temperature makes output more repeatable, but a model card that warns against greedy decoding outranks a generic rule such as “use 0 for facts”. Ollama’s structured-output docs suggest 0 only for deterministic JSON."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "Note: repeat_penalty is 1.0 (disabled) in Ollama’s Modelfile reference. Older advice to use 1.1 is a change you make yourself, and only if the model card or your own tests support it."
          }
        ],
        "rows": [
          {
            "Setting": "temperature",
            "Ollama default": "0.8",
            "llama.cpp default": "0.80",
            "Qwen3 card (think / no think)": "0.6 / 0.7"
          },
          {
            "Setting": "top_p",
            "Ollama default": "0.9",
            "llama.cpp default": "0.95",
            "Qwen3 card (think / no think)": "0.95 / 0.8"
          },
          {
            "Setting": "top_k",
            "Ollama default": "40",
            "llama.cpp default": "40",
            "Qwen3 card (think / no think)": "20 / 20"
          },
          {
            "Setting": "repeat penalty",
            "Ollama default": "1.0 (off)",
            "llama.cpp default": "1.00 (off)",
            "Qwen3 card (think / no think)": "not listed"
          }
        ],
        "columns": [
          "Setting",
          "Ollama default",
          "llama.cpp default",
          "Qwen3 card (think / no think)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "When Do Few-Shot Examples Help?",
        "content": [
          "**Examples help most when the output format or the label set is unusual, and they cost context.** A few short, varied examples (an easy case, a hard case, an edge case) show a format better than a long description. There is no fixed number that fits every model: start with two or three and compare with zero-shot on your own test inputs.",
          "Every example consumes context. Aider’s Ollama documentation warns that Ollama discards content beyond its context limit without notice, so check the allocated size with `ollama ps` and raise it with `OLLAMA_CONTEXT_LENGTH` if the prompt is long."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "Tip: vary the examples (one easy, one hard, one edge case) instead of using three similar ones, and keep the label wording identical across examples."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "What Are Common Prompt Engineering Mistakes With Local Models?",
        "items": [
          "**Using one set of sampling values for every model.** Ollama, llama.cpp and each model card differ; read the card.",
          "**Leaving the context at its default for long prompts.** Ollama’s default depends on VRAM; check it with `ollama ps` and set `OLLAMA_CONTEXT_LENGTH` when needed.",
          "**Hand-writing chat-template tokens.** Let the runtime apply the template; override it only with `--chat-template` or a Modelfile `TEMPLATE` when you know the model’s format.",
          "**Asking for JSON in prose only.** Use the `format` schema (Ollama) or `--json-schema` (llama.cpp) and validate the result.",
          "**Changing many things at once.** Change one variable (wording, examples, temperature, thinking) and re-run the same test inputs."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "Test setup: keep five to ten of your own real inputs, store each prompt version next to its outputs, and compare versions on those inputs. This page ran no benchmark of its own, so it claims no accuracy gains."
          }
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Common Questions About Local LLM Prompting",
        "faqs": [
          {
            "q": "Why does a local model ignore my system prompt?",
            "a": "The system message only works if the chat template has a slot for it, and Ollama’s documentation says the `SYSTEM` instruction is used in the template “if applicable”. Check that the model is an instruction-tuned chat model, that the runtime applies its template, and that the whole prompt fits the context. Base models may not follow chat-style instructions."
          },
          {
            "q": "What context size does Ollama use by default?",
            "a": "It depends on VRAM: 4k tokens under 24 GiB, 32k from 24 to 48 GiB and 256k from 48 GiB (docs.ollama.com/context-length). The Modelfile reference lists num_ctx 2048 and Aider’s documentation also describes a 2k default, so the sources conflict. Run `ollama ps` to see the allocated context and set `OLLAMA_CONTEXT_LENGTH` to change it."
          },
          {
            "q": "Should I use “think step by step” with local models?",
            "a": "Only if the model has no thinking mode of its own, and only if a test on your inputs shows it helps. Thinking models such as Qwen3 reason before answering, and Ollama exposes this with the `think` option. The original chain-of-thought paper reported its main result on a 540B-parameter model, so do not assume the same effect on small models."
          },
          {
            "q": "What sampling settings should I use for Qwen3?",
            "a": "Per the Qwen3 model card: thinking mode temperature 0.6, top_p 0.95, top_k 20, min_p 0; non-thinking mode temperature 0.7, top_p 0.8, top_k 20, min_p 0. The card advises against greedy decoding. Check the card of your exact model, because other families publish different values."
          },
          {
            "q": "How do I get valid JSON from Ollama?",
            "a": "Pass a JSON schema in the `format` field of `/api/chat` and describe the schema in the prompt as well. Ollama’s documentation recommends both, plus a low temperature such as 0 for deterministic output. The schema fixes the shape only, so validate the values in your code."
          },
          {
            "q": "How many few-shot examples should I use?",
            "a": "There is no fixed number. Start with two or three short, varied examples, compare with zero-shot on five to ten of your own inputs, and add more only if results improve. Each example uses context, so check that the whole prompt fits."
          },
          {
            "q": "Can I use the same prompt on different local models?",
            "a": "Often, but not always. Chat template, thinking behaviour and recommended sampling values differ by model family, so re-test on the exact model and quantization you run, and again after a model update."
          },
          {
            "q": "Is it safe to expose my local model server to the network?",
            "a": "Not without protection. Ollama’s local API does not require authentication ([Ollama docs](https://docs.ollama.com/api/authentication)), and binding it to 0.0.0.0 lets anyone who can reach the port use it. Keep it on localhost, or put a firewall or an authenticating reverse proxy in front."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Chain-of-Thought Prompting Explained](/prompt-engineering/chain-of-thought-prompting) -- Structured reasoning for better outputs.",
          "[Fine-Tuning Local LLMs With LoRA](/local-llms/fine-tuning-local-llms-lora) -- When to adapt models beyond prompt engineering.",
          "[Local RAG 2026: Retrieval-Augmented Generation](/local-llms/local-rag-2026) -- Add document retrieval to your prompts.",
          "[Local AI Agents With LangGraph & Ollama](/local-llms/local-ai-agents-langgraph-ollama) -- Agents use prompting internally for tool selection.",
          "[How to Install Ollama](/local-llms/how-to-install-ollama) -- Set up your local LLM environment.",
          "[Best Open-Source Local LLMs 2026](/local-llms/top-open-source-models-ollama) -- Choose a model for your prompting needs."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama API authentication](https://docs.ollama.com/api/authentication) — API authentication — the local API needs no authentication.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM, TEMPLATE and parameter defaults (checked against Ollama v0.40.22, released 2026-12-05).",
          "[Ollama context length](https://docs.ollama.com/context-length) — default context by VRAM and how to change it.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — the `format` field and the schema tips.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — the `think` option and `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — sampling values for thinking and non-thinking mode, greedy-decoding warning.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — recommended sampling values.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — flags and defaults (llama.cpp build b13171 was the latest release on 2026-12-11).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — local server endpoints.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — warning about Ollama’s context limit.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — the original chain-of-thought paper."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local LLM Prompt Engineering 2026: Templates & Sampling",
      "description": "Prompt engineering for local LLMs: chat templates, system prompts, thinking mode, JSON output and sampling values from Ollama and model-card docs.",
      "url": "https://www.promptquorum.com/local-llms/prompt-engineering-for-local-models",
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
          "name": "Prompt engineering local LLM"
        },
        {
          "@type": "Thing",
          "name": "Chat templates"
        },
        {
          "@type": "Thing",
          "name": "Ollama system prompt"
        },
        {
          "@type": "Thing",
          "name": "Structured output JSON schema"
        },
        {
          "@type": "Thing",
          "name": "LLM sampling parameters"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Set a System Prompt in Ollama",
      "inLanguage": "en",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Write a Modelfile with a SYSTEM instruction and sampling values",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Create the custom model",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Run the custom model",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Check the allocated context and processor",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "en",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why does a local model ignore my system prompt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The system message only works if the chat template has a slot for it, and Ollama’s documentation says the `SYSTEM` instruction is used in the template “if applicable”. Check that the model is an instruction-tuned chat model, that the runtime applies its template, and that the whole prompt fits the context. Base models may not follow chat-style instructions."
          }
        },
        {
          "@type": "Question",
          "name": "What context size does Ollama use by default?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on VRAM: 4k tokens under 24 GiB, 32k from 24 to 48 GiB and 256k from 48 GiB (docs.ollama.com/context-length). The Modelfile reference lists num_ctx 2048 and Aider’s documentation also describes a 2k default, so the sources conflict. Run `ollama ps` to see the allocated context and set `OLLAMA_CONTEXT_LENGTH` to change it."
          }
        },
        {
          "@type": "Question",
          "name": "Should I use “think step by step” with local models?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only if the model has no thinking mode of its own, and only if a test on your inputs shows it helps. Thinking models such as Qwen3 reason before answering, and Ollama exposes this with the `think` option. The original chain-of-thought paper reported its main result on a 540B-parameter model, so do not assume the same effect on small models."
          }
        },
        {
          "@type": "Question",
          "name": "What sampling settings should I use for Qwen3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Per the Qwen3 model card: thinking mode temperature 0.6, top_p 0.95, top_k 20, min_p 0; non-thinking mode temperature 0.7, top_p 0.8, top_k 20, min_p 0. The card advises against greedy decoding. Check the card of your exact model, because other families publish different values."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get valid JSON from Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pass a JSON schema in the `format` field of `/api/chat` and describe the schema in the prompt as well. Ollama’s documentation recommends both, plus a low temperature such as 0 for deterministic output. The schema fixes the shape only, so validate the values in your code."
          }
        },
        {
          "@type": "Question",
          "name": "How many few-shot examples should I use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There is no fixed number. Start with two or three short, varied examples, compare with zero-shot on five to ten of your own inputs, and add more only if results improve. Each example uses context, so check that the whole prompt fits."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use the same prompt on different local models?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, but not always. Chat template, thinking behaviour and recommended sampling values differ by model family, so re-test on the exact model and quantization you run, and again after a model update."
          }
        },
        {
          "@type": "Question",
          "name": "Is it safe to expose my local model server to the network?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not without protection. Ollama’s local API does not require authentication ([Ollama docs](https://docs.ollama.com/api/authentication)), and binding it to 0.0.0.0 lets anyone who can reach the port use it. Keep it on localhost, or put a firewall or an authenticating reverse proxy in front."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "en",
      "name": "Prompt Engineering Checklist for Local LLMs",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Check the model card",
          "description": "Read the chat template, thinking mode and recommended sampling values of your exact model."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Set the context size",
          "description": "Confirm the allocated context with `ollama ps` and raise it for long prompts."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Constrain the output format",
          "description": "Pass a JSON schema (Ollama `format`, llama.cpp `--json-schema`) and validate the result."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Test on your own inputs",
          "description": "Change one variable at a time and compare versions on five to ten real inputs."
        }
      ]
    }
  },
  de: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-de.webp",
    "title": "Prompt Engineering lokale LLMs 2026: Templates & Sampling",
    "seoTitle": "Prompt Engineering lokale LLMs 2026: Templates & Sampling",
    "intro": "Lokale Modelle unterscheiden sich von Cloud-APIs auf eine Weise, die ein Prompt nicht verdecken kann: Sie steuern Chat-Template, Kontextgröße und Sampling-Einstellungen selbst, und jede Modellfamilie dokumentiert eigene empfohlene Werte. Dieser Leitfaden zeigt, was Sie in Ollama, llama.cpp und LM Studio einstellen, wie Sie mit Thinking-Modellen umgehen, wie Sie strukturierte Ausgaben erhalten und wie Sie einen Prompt an eigenen Beispielen testen.",
    "metaDescription": "Prompt Engineering für lokale LLMs: Chat-Templates, System-Prompts, Thinking-Modus, JSON-Ausgabe und Sampling-Werte laut Ollama- und Modellkarten-Doku.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Ein lokales Modell antwortet gut, wenn die Laufzeitumgebung das richtige Chat-Template anwendet, das Kontextfenster den gesamten Prompt aufnimmt und die Sampling-Werte zur Modellkarte passen. Die Formulierung des Prompts kommt erst nach diesen drei Einstellungen.**",
    "audience": "Personen, die lokale LLMs mit Ollama, llama.cpp oder LM Studio betreiben",
    "readTime": "9 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Schnellfakten",
        "anchor": "#quick-facts"
      },
      {
        "label": "Cloud-API vs. lokale Laufzeit",
        "anchor": "#differences"
      },
      {
        "label": "Hilft Chain-of-Thought noch?",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "Strukturierte Ausgabe (JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "System-Prompts und Chat-Templates",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "Sampling-Werte",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Few-Shot-Beispiele",
        "anchor": "#few-shot"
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
        "items": [
          "Lesen Sie zuerst die Modellkarte: Sie nennt das Chat-Template, ob das Modell einen Thinking-Modus hat und welche Sampling-Werte die Autoren empfehlen (Qwen3 nennt z. B. temperature 0,6, top_p 0,95, top_k 20 für den Thinking-Modus).",
          "Lassen Sie die Laufzeitumgebung das Chat-Template anwenden. Ollama, LM Studio und llama.cpp lesen es aus dem Modell; fügen Sie keine Spezial-Tokens von Hand in Prompts ein.",
          "Legen Sie die Kontextgröße bewusst fest. Ollama wählt einen Standard abhängig vom VRAM, und ein langer Prompt mit Beispielen kann ihn überschreiten; prüfen Sie die zugewiesene Größe mit `ollama ps`.",
          "Für JSON übergeben Sie ein Schema im `format`-Feld von Ollama, beschreiben das Schema zusätzlich im Prompt und nutzen eine niedrige Temperatur.",
          "Setzen Sie Beispiele und Chain-of-Thought nur ein, wenn ein Test mit Ihren eigenen Eingaben einen Nutzen zeigt. Thinking-Modelle denken bereits vor der Antwort."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Prompt Engineering für lokale Modelle beginnt mit den Laufzeit-Einstellungen (Chat-Template, Kontextgröße, Sampling-Werte der Modellkarte) und erst danach mit Formulierung, Beispielen und Denkanweisungen."
          },
          {
            "type": "plain-terms",
            "text": "Einfach gesagt: Ein lokales Modell ist nur so gut wie seine Einstellungen. Stellen Sie zuerst Template, Speichergröße und Reglerwerte richtig ein, verfeinern Sie dann den Prompt-Text und testen Sie ihn an eigenen Beispielen."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Schnellfakten",
        "items": [
          "**Ollama-Sampling-Standardwerte (Modelfile-Referenz):** temperature 0,8, top_k 40, top_p 0,9, min_p 0,0, repeat_penalty 1,0 (deaktiviert), num_predict -1.",
          "**Ollama-Standardkontext (Doku zur Kontextlänge):** 4k Tokens unter 24 GiB VRAM, 32k ab 24 bis 48 GiB, 256k ab 48 GiB. Die Modelfile-Referenz nennt weiterhin num_ctx 2048; bestätigen Sie den tatsächlichen Wert mit `ollama ps`.",
          "**Qwen3-Modellkarte:** Thinking-Modus temperature 0,6, top_p 0,95, top_k 20, min_p 0; Nicht-Thinking-Modus 0,7, 0,8, 20, 0. Die Karte rät von Greedy Decoding ab.",
          "**Modellkarte Qwen3-Coder-30B-A3B-Instruct:** temperature 0,7, top_p 0,8, top_k 20, repetition_penalty 1,05.",
          "**llama.cpp-llama-cli-Standardwerte:** temperature 0,80, top_k 40, top_p 0,95, repeat penalty 1,00; das Chat-Template wird aus den Modell-Metadaten gelesen, und `--json-schema` beschränkt die Ausgabe.",
          "**Quelle zu Chain-of-Thought:** Wei et al. (2022) berichten ihr Hauptergebnis an einem Modell mit 540 Mrd. Parametern; die Wirkung bei einem kleinen lokalen Modell sollten Sie testen, nicht annehmen."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "Wie unterscheidet sich eine lokale Laufzeit von einer Cloud-API?",
        "rows": [
          {
            "Aspekt": "Kontextfenster",
            "Cloud-API": "Vom Anbieter festgelegt",
            "Lokale Laufzeit": "Sie legen es fest; kostet Speicher",
            "Empfehlung": "Festlegen, mit `ollama ps` prüfen"
          },
          {
            "Aspekt": "Chat-Template",
            "Cloud-API": "Von der API angewendet",
            "Lokale Laufzeit": "Aus den Modell-Metadaten gelesen",
            "Empfehlung": "Keine Spezial-Tokens von Hand"
          },
          {
            "Aspekt": "Sampling",
            "Cloud-API": "Anbieter-Standardwerte",
            "Lokale Laufzeit": "Je nach Tool verschieden",
            "Empfehlung": "Von der Modellkarte ausgehen"
          },
          {
            "Aspekt": "Thinking-Modus",
            "Cloud-API": "Vom Anbieter festgelegt",
            "Lokale Laufzeit": "Hängt vom Modell ab",
            "Empfehlung": "`think` nutzen, wo unterstützt"
          },
          {
            "Aspekt": "Strukturierte Ausgabe",
            "Cloud-API": "Anbieter-Funktion",
            "Lokale Laufzeit": "`format` (Ollama), `--json-schema`",
            "Empfehlung": "Schema übergeben, dann validieren"
          },
          {
            "Aspekt": "System-Prompt",
            "Cloud-API": "Request-Feld",
            "Lokale Laufzeit": "Modelfile oder `system`-Nachricht",
            "Empfehlung": "Kurz und konkret halten"
          }
        ],
        "columns": [
          "Aspekt",
          "Cloud-API",
          "Lokale Laufzeit",
          "Empfehlung"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "Hilft Chain-of-Thought bei lokalen Modellen noch?",
        "content": [
          "**Das hängt davon ab, ob das Modell bereits selbst Schlussfolgerungen zieht.** Modelle mit Thinking-Modus wie Qwen3 erzeugen vor der Antwort eine Begründung; Ollama stellt sie über die Option `think` bereit und liefert sie in `message.thinking`. Bei ihnen wiederholt „Denke Schritt für Schritt“ meist nur, was das Modell ohnehin tut.",
          "Bei Modellen ohne Thinking-Modus kann die Bitte um Zwischenschritte vor der Endantwort bei Rechenaufgaben und mehrstufigen Fragen helfen. Die ursprüngliche Chain-of-Thought-Studie (Wei et al., 2022) berichtet ihr Hauptergebnis an einem Modell mit 540 Mrd. Parametern; testen Sie die Wirkung daher an Ihrem Modell und Ihren Eingaben, bevor Sie sich darauf verlassen.",
          "Lassen Sie die Endantwort in einer eigenen Zeile ausgeben (z. B. „Final answer:“), damit ein Skript sie auslesen kann, und führen Sie dieselben fünf bis zehn Fragen mit und ohne die Anweisung aus. Wie Agenten mit Schlussfolgerungen Werkzeuge wählen, zeigt [Lokale KI-Agenten mit LangGraph und Ollama](/de/local-llms/local-ai-agents-langgraph-ollama)."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "Empfehlung: Lassen Sie Thinking für mehrstufiges Schlussfolgern und Planen an und schalten Sie es (`\"think\": false`) für reine Extraktion oder Formatierung aus, wo der Begründungstext nur Länge hinzufügt."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "Wie erhalten Sie zuverlässiges JSON von einem lokalen Modell?",
        "content": [
          "**Übergeben Sie ein JSON-Schema im `format`-Feld von Ollama, statt nur im Prompt um JSON zu bitten.** Laut Ollama-Dokumentation beschränkt ein Schema in `format` die Antwort auf diese Struktur; empfohlen wird außerdem, das Schema als String im Prompt mitzugeben, damit das Modell sich daran orientiert, sowie eine niedrige Temperatur wie 0 für deterministischere Ausgaben.",
          "llama.cpp bietet dieselbe Idee über `--json-schema` in llama-cli, und LM Studio führt strukturierte Ausgabe in seiner Entwickler-Doku auf. Prüfen Sie, ob Ihr Modell, Ihre Version und Ihr Endpunkt dies unterstützen. Für Retrieval-Pipelines mit strukturierter Extraktion siehe [lokales RAG](/de/local-llms/local-rag-2026).",
          "Ein Schema legt die Form der Antwort fest, nicht die Richtigkeit der Werte. Validieren Sie den Inhalt in Ihrem eigenen Code."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Ohne Schema kann ein Modell JSON in Fließtext oder einen Markdown-Block einpacken. Formulierungen wie „Antworte nur mit JSON“ verringern das, erzwingen es aber nicht."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "Wie legen Sie System-Prompts und Templates in Ollama, LM Studio und llama.cpp fest?",
        "content": [
          "**Der System-Prompt wird in das Chat-Template des Modells eingesetzt, und die Laufzeitumgebung wendet dieses Template für Sie an.** Die Ollama-Dokumentation sagt, die `SYSTEM`-Anweisung „specifies the system message to be used in the template, if applicable“; ein Template ohne System-Platz kann sie also ignorieren.",
          "Ollama: Speichern Sie das Modelfile unten, führen Sie `ollama create py-helper -f Modelfile` aus, danach `ollama run py-helper`. In API-Aufrufen senden Sie den System-Prompt als Nachricht mit der Rolle `system`.",
          "llama.cpp: `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"` setzt den System-Prompt „if applicable, depending on chat template“. Das Template wird aus den Modell-Metadaten gelesen, und `--chat-template` überschreibt es.",
          "LM Studio: Nutzen Sie das System-Prompt-Feld in den Chat-Einstellungen oder senden Sie eine `system`-Nachricht an den OpenAI-kompatiblen Server (in der Doku steht in Beispielen `http://localhost:1234/v1`). Die Kompatibilität gilt für die unterstützten Endpunkte; testen Sie daher die Aufrufe, auf die Sie sich verlassen."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Warnung: Wenn Sie `OLLAMA_HOST=0.0.0.0` setzen oder den Port anderweitig freigeben, kann jeder, der ihn erreicht, Ihr Modell nutzen. Die lokale Ollama-API verlangt keine Authentifizierung ([Ollama-Doku](https://docs.ollama.com/api/authentication)); nutzen Sie eine Firewall oder einen authentifizierenden Reverse-Proxy und behandeln Sie andere lokale Server genauso, sofern deren Doku nichts anderes sagt."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "Welche Sampling-Werte sollten Sie für lokale Modelle verwenden?",
        "content": [
          "**Beginnen Sie mit den Werten der Modellkarte und ändern Sie jeweils nur eine Einstellung.** Ollama und llama.cpp liefern unterschiedliche Standardwerte (Tabelle unten), daher kann dasselbe Modell in beiden Tools unterschiedlich reagieren.",
          "Qwen3 dokumentiert getrennte Werte für Thinking- und Nicht-Thinking-Modus und rät von Greedy Decoding ab, das laut Karte „can lead to performance degradation and endless repetitions“. Die Karte von Qwen3-Coder-30B-A3B-Instruct nennt temperature 0,7, top_p 0,8, top_k 20 und repetition_penalty 1,05.",
          "Eine niedrigere Temperatur macht die Ausgabe reproduzierbarer, doch eine Modellkarte, die vor Greedy Decoding warnt, geht einer pauschalen Regel wie „0 für Fakten“ vor. Die Ollama-Doku zu strukturierten Ausgaben empfiehlt 0 nur für deterministisches JSON."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "Hinweis: repeat_penalty ist in Ollamas Modelfile-Referenz 1,0 (deaktiviert). Ältere Empfehlungen für 1,1 müssen Sie selbst einstellen, und nur, wenn Modellkarte oder eigene Tests dafür sprechen."
          }
        ],
        "rows": [
          {
            "Einstellung": "temperature",
            "Ollama-Standard": "0,8",
            "llama.cpp-Standard": "0,80",
            "Qwen3-Karte (Think / ohne)": "0,6 / 0,7"
          },
          {
            "Einstellung": "top_p",
            "Ollama-Standard": "0,9",
            "llama.cpp-Standard": "0,95",
            "Qwen3-Karte (Think / ohne)": "0,95 / 0,8"
          },
          {
            "Einstellung": "top_k",
            "Ollama-Standard": "40",
            "llama.cpp-Standard": "40",
            "Qwen3-Karte (Think / ohne)": "20 / 20"
          },
          {
            "Einstellung": "repeat penalty",
            "Ollama-Standard": "1,0 (aus)",
            "llama.cpp-Standard": "1,00 (aus)",
            "Qwen3-Karte (Think / ohne)": "nicht angegeben"
          }
        ],
        "columns": [
          "Einstellung",
          "Ollama-Standard",
          "llama.cpp-Standard",
          "Qwen3-Karte (Think / ohne)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "Wann helfen Few-Shot-Beispiele?",
        "content": [
          "**Beispiele helfen am meisten, wenn das Ausgabeformat oder die Label-Menge ungewöhnlich ist, und sie kosten Kontext.** Wenige kurze, abwechslungsreiche Beispiele (ein leichter, ein schwerer, ein Grenzfall) zeigen ein Format besser als eine lange Beschreibung. Es gibt keine feste Anzahl für alle Modelle: Beginnen Sie mit zwei oder drei und vergleichen Sie mit Zero-Shot an eigenen Testeingaben.",
          "Jedes Beispiel verbraucht Kontext. Die Ollama-Doku von Aider warnt, dass Ollama Inhalte über dem Kontextlimit ohne Hinweis verwirft; prüfen Sie daher die zugewiesene Größe mit `ollama ps` und erhöhen Sie sie bei langen Prompts mit `OLLAMA_CONTEXT_LENGTH`."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "Tipp: Variieren Sie die Beispiele (ein leichtes, ein schweres, ein Grenzfall) statt drei ähnlicher zu verwenden, und halten Sie die Label-Wörter in allen Beispielen identisch."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Welche Fehler passieren beim Prompt Engineering mit lokalen Modellen häufig?",
        "items": [
          "**Einen Satz Sampling-Werte für alle Modelle verwenden.** Ollama, llama.cpp und jede Modellkarte weichen ab; lesen Sie die Karte.",
          "**Den Kontext bei langen Prompts auf dem Standard belassen.** Ollamas Standard hängt vom VRAM ab; prüfen Sie ihn mit `ollama ps` und setzen Sie bei Bedarf `OLLAMA_CONTEXT_LENGTH`.",
          "**Tokens des Chat-Templates von Hand schreiben.** Lassen Sie die Laufzeitumgebung das Template anwenden; überschreiben Sie es nur mit `--chat-template` oder einem Modelfile-`TEMPLATE`, wenn Sie das Format des Modells kennen.",
          "**JSON nur im Fließtext verlangen.** Nutzen Sie das `format`-Schema (Ollama) oder `--json-schema` (llama.cpp) und validieren Sie das Ergebnis.",
          "**Mehrere Dinge gleichzeitig ändern.** Ändern Sie eine Variable (Formulierung, Beispiele, Temperatur, Thinking) und führen Sie dieselben Testeingaben erneut aus."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "Testaufbau: Halten Sie fünf bis zehn eigene reale Eingaben bereit, speichern Sie jede Prompt-Version neben ihren Ausgaben und vergleichen Sie die Versionen an diesen Eingaben. Diese Seite hat keinen eigenen Benchmark durchgeführt und behauptet daher keine Genauigkeitsgewinne."
          }
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufige Fragen zum Prompting lokaler LLMs",
        "faqs": [
          {
            "q": "Warum ignoriert ein lokales Modell meinen System-Prompt?",
            "a": "Die System-Nachricht wirkt nur, wenn das Chat-Template dafür einen Platz hat; laut Ollama-Dokumentation wird die `SYSTEM`-Anweisung im Template verwendet, „if applicable“. Prüfen Sie, ob das Modell ein instruktionsangepasstes Chat-Modell ist, ob die Laufzeitumgebung sein Template anwendet und ob der gesamte Prompt in den Kontext passt. Basismodelle folgen Chat-Anweisungen womöglich nicht."
          },
          {
            "q": "Welche Kontextgröße nutzt Ollama standardmäßig?",
            "a": "Sie hängt vom VRAM ab: 4k Tokens unter 24 GiB, 32k ab 24 bis 48 GiB und 256k ab 48 GiB (docs.ollama.com/context-length). Die Modelfile-Referenz nennt num_ctx 2048, und auch Aiders Dokumentation beschreibt einen 2k-Standard; die Quellen widersprechen sich also. Mit `ollama ps` sehen Sie den zugewiesenen Kontext, mit `OLLAMA_CONTEXT_LENGTH` ändern Sie ihn."
          },
          {
            "q": "Sollte ich bei lokalen Modellen „Denke Schritt für Schritt“ verwenden?",
            "a": "Nur wenn das Modell keinen eigenen Thinking-Modus hat und ein Test mit Ihren Eingaben einen Nutzen zeigt. Thinking-Modelle wie Qwen3 denken vor der Antwort, und Ollama stellt das über die Option `think` bereit. Die ursprüngliche Chain-of-Thought-Studie berichtet ihr Hauptergebnis an einem Modell mit 540 Mrd. Parametern; nehmen Sie den gleichen Effekt bei kleinen Modellen nicht an."
          },
          {
            "q": "Welche Sampling-Einstellungen sollte ich für Qwen3 nutzen?",
            "a": "Laut Qwen3-Modellkarte: Thinking-Modus temperature 0,6, top_p 0,95, top_k 20, min_p 0; Nicht-Thinking-Modus temperature 0,7, top_p 0,8, top_k 20, min_p 0. Die Karte rät von Greedy Decoding ab. Prüfen Sie die Karte Ihres genauen Modells, denn andere Familien veröffentlichen andere Werte."
          },
          {
            "q": "Wie erhalte ich gültiges JSON von Ollama?",
            "a": "Übergeben Sie ein JSON-Schema im `format`-Feld von `/api/chat` und beschreiben Sie das Schema zusätzlich im Prompt. Die Ollama-Dokumentation empfiehlt beides, dazu eine niedrige Temperatur wie 0 für deterministische Ausgaben. Das Schema legt nur die Form fest; validieren Sie die Werte in Ihrem Code."
          },
          {
            "q": "Wie viele Few-Shot-Beispiele sollte ich verwenden?",
            "a": "Es gibt keine feste Zahl. Beginnen Sie mit zwei oder drei kurzen, abwechslungsreichen Beispielen, vergleichen Sie mit Zero-Shot an fünf bis zehn eigenen Eingaben und ergänzen Sie nur, wenn sich die Ergebnisse verbessern. Jedes Beispiel verbraucht Kontext; prüfen Sie, ob der gesamte Prompt passt."
          },
          {
            "q": "Kann ich denselben Prompt für verschiedene lokale Modelle nutzen?",
            "a": "Oft, aber nicht immer. Chat-Template, Thinking-Verhalten und empfohlene Sampling-Werte unterscheiden sich je nach Modellfamilie; testen Sie daher erneut mit genau dem Modell und der Quantisierung, die Sie betreiben, und nach jedem Modell-Update noch einmal."
          },
          {
            "q": "Ist es sicher, meinen lokalen Modellserver im Netzwerk freizugeben?",
            "a": "Nicht ohne Schutz. Die lokale Ollama-API verlangt keine Authentifizierung ([Ollama-Doku](https://docs.ollama.com/api/authentication)), und bei Bindung an 0.0.0.0 kann jeder, der den Port erreicht, ihn nutzen. Belassen Sie den Server auf localhost oder schalten Sie eine Firewall oder einen authentifizierenden Reverse-Proxy davor."
          },
          {
            "q": "Muss ich beim Prompting lokaler Modelle die DSGVO beachten?",
            "a": "Ja, sobald Prompts, Testbeispiele oder Ausgaben personenbezogene Daten enthalten. Dass das Modell lokal läuft, ändert nichts an den Pflichten für die Verarbeitung, etwa Rechtsgrundlage und Datenminimierung ([DSGVO Art. 5 und 6](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). Verarbeitet ein Dienstleister die Daten in Ihrem Auftrag, etwa ein Hosting-Anbieter, verlangt Art. 28 einen Vertrag zur Auftragsverarbeitung. Lokales Testen hat den Effekt, dass Testprompts nicht an einen Cloud-Modellanbieter gesendet werden, sofern keine Cloud-Funktionen, Plugins oder externe Protokollierung aktiv sind. Dies ist keine Rechtsberatung."
          },
          {
            "q": "Was sollte ein Mittelstandsunternehmen beim Prompting lokaler Modelle beachten?",
            "a": "Lokales Prompting hat den Effekt, dass Sie selbst festlegen, wo Prompts und Protokolle gespeichert werden. Damit liegen auch Zugriffsschutz, Updates, Löschfristen und Dokumentation bei Ihnen. Der [IT-Grundschutz des BSI](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html) ist eine Methode, mit der sich Informationssicherheit systematisch planen lässt; der Betrieb eines Modells auf eigener Hardware erfüllt ihn nicht von selbst. Ob sich die Hardware wirtschaftlich lohnt, hängt von Ihrer Nutzung ab. Dies ist keine Rechtsberatung."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Chain-of-Thought-Prompting erklärt](/de/prompt-engineering/chain-of-thought-prompting) -- Strukturiertes Schlussfolgern für bessere Ausgaben.",
          "[Lokale LLMs mit LoRA feintunen](/de/local-llms/fine-tuning-local-llms-lora) -- Wann Anpassung über Prompt Engineering hinausgeht.",
          "[Lokales RAG 2026: Retrieval-Augmented Generation](/de/local-llms/local-rag-2026) -- Dokumentenabruf zu Ihren Prompts hinzufügen.",
          "[Lokale KI-Agenten mit LangGraph & Ollama](/de/local-llms/local-ai-agents-langgraph-ollama) -- Agenten nutzen Prompting intern zur Werkzeugwahl.",
          "[Ollama installieren](/de/local-llms/how-to-install-ollama) -- Ihre lokale LLM-Umgebung einrichten.",
          "[Beste Open-Source-LLMs für lokalen Einsatz 2026](/de/local-llms/top-open-source-models-ollama) -- Ein Modell für Ihre Prompting-Aufgaben wählen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Ollama: API-Authentifizierung](https://docs.ollama.com/api/authentication) — API-Authentifizierung — die lokale API braucht keine Authentifizierung.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM, TEMPLATE und Parameter-Standardwerte (geprüft gegen Ollama v0.40.22, veröffentlicht am 2026-12-05).",
          "[Ollama context length](https://docs.ollama.com/context-length) — Standardkontext nach VRAM und wie man ihn ändert.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — das `format`-Feld und die Schema-Hinweise.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — die Option `think` und `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — Sampling-Werte für Thinking- und Nicht-Thinking-Modus, Warnung vor Greedy Decoding.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — empfohlene Sampling-Werte.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — Flags und Standardwerte (llama.cpp-Build b13171 war am 2026-12-11 das neueste Release).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — Endpunkte des lokalen Servers.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Warnung zum Kontextlimit von Ollama.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — die ursprüngliche Chain-of-Thought-Studie."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Prompt Engineering lokale LLMs 2026: Templates & Sampling",
      "description": "Prompt Engineering für lokale LLMs: Chat-Templates, System-Prompts, Thinking-Modus, JSON-Ausgabe und Sampling-Werte laut Ollama- und Modellkarten-Doku.",
      "url": "https://www.promptquorum.com/de/local-llms/prompt-engineering-for-local-models",
      "inLanguage": "de",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Prompt Engineering lokale LLMs"
        },
        {
          "@type": "Thing",
          "name": "Chat-Templates"
        },
        {
          "@type": "Thing",
          "name": "Ollama System-Prompt"
        },
        {
          "@type": "Thing",
          "name": "Strukturierte Ausgabe JSON-Schema"
        },
        {
          "@type": "Thing",
          "name": "LLM-Sampling-Parameter"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "So legen Sie einen System-Prompt in Ollama fest",
      "inLanguage": "de",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Ein Modelfile mit SYSTEM-Anweisung und Sampling-Werten schreiben",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Das eigene Modell erstellen",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Das eigene Modell starten",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Zugewiesenen Kontext und Prozessor prüfen",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "de",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Warum ignoriert ein lokales Modell meinen System-Prompt?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die System-Nachricht wirkt nur, wenn das Chat-Template dafür einen Platz hat; laut Ollama-Dokumentation wird die `SYSTEM`-Anweisung im Template verwendet, „if applicable“. Prüfen Sie, ob das Modell ein instruktionsangepasstes Chat-Modell ist, ob die Laufzeitumgebung sein Template anwendet und ob der gesamte Prompt in den Kontext passt. Basismodelle folgen Chat-Anweisungen womöglich nicht."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Kontextgröße nutzt Ollama standardmäßig?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sie hängt vom VRAM ab: 4k Tokens unter 24 GiB, 32k ab 24 bis 48 GiB und 256k ab 48 GiB (docs.ollama.com/context-length). Die Modelfile-Referenz nennt num_ctx 2048, und auch Aiders Dokumentation beschreibt einen 2k-Standard; die Quellen widersprechen sich also. Mit `ollama ps` sehen Sie den zugewiesenen Kontext, mit `OLLAMA_CONTEXT_LENGTH` ändern Sie ihn."
          }
        },
        {
          "@type": "Question",
          "name": "Sollte ich bei lokalen Modellen „Denke Schritt für Schritt“ verwenden?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nur wenn das Modell keinen eigenen Thinking-Modus hat und ein Test mit Ihren Eingaben einen Nutzen zeigt. Thinking-Modelle wie Qwen3 denken vor der Antwort, und Ollama stellt das über die Option `think` bereit. Die ursprüngliche Chain-of-Thought-Studie berichtet ihr Hauptergebnis an einem Modell mit 540 Mrd. Parametern; nehmen Sie den gleichen Effekt bei kleinen Modellen nicht an."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Sampling-Einstellungen sollte ich für Qwen3 nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Laut Qwen3-Modellkarte: Thinking-Modus temperature 0,6, top_p 0,95, top_k 20, min_p 0; Nicht-Thinking-Modus temperature 0,7, top_p 0,8, top_k 20, min_p 0. Die Karte rät von Greedy Decoding ab. Prüfen Sie die Karte Ihres genauen Modells, denn andere Familien veröffentlichen andere Werte."
          }
        },
        {
          "@type": "Question",
          "name": "Wie erhalte ich gültiges JSON von Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Übergeben Sie ein JSON-Schema im `format`-Feld von `/api/chat` und beschreiben Sie das Schema zusätzlich im Prompt. Die Ollama-Dokumentation empfiehlt beides, dazu eine niedrige Temperatur wie 0 für deterministische Ausgaben. Das Schema legt nur die Form fest; validieren Sie die Werte in Ihrem Code."
          }
        },
        {
          "@type": "Question",
          "name": "Wie viele Few-Shot-Beispiele sollte ich verwenden?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es gibt keine feste Zahl. Beginnen Sie mit zwei oder drei kurzen, abwechslungsreichen Beispielen, vergleichen Sie mit Zero-Shot an fünf bis zehn eigenen Eingaben und ergänzen Sie nur, wenn sich die Ergebnisse verbessern. Jedes Beispiel verbraucht Kontext; prüfen Sie, ob der gesamte Prompt passt."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich denselben Prompt für verschiedene lokale Modelle nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oft, aber nicht immer. Chat-Template, Thinking-Verhalten und empfohlene Sampling-Werte unterscheiden sich je nach Modellfamilie; testen Sie daher erneut mit genau dem Modell und der Quantisierung, die Sie betreiben, und nach jedem Modell-Update noch einmal."
          }
        },
        {
          "@type": "Question",
          "name": "Ist es sicher, meinen lokalen Modellserver im Netzwerk freizugeben?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nicht ohne Schutz. Die lokale Ollama-API verlangt keine Authentifizierung ([Ollama-Doku](https://docs.ollama.com/api/authentication)), und bei Bindung an 0.0.0.0 kann jeder, der den Port erreicht, ihn nutzen. Belassen Sie den Server auf localhost oder schalten Sie eine Firewall oder einen authentifizierenden Reverse-Proxy davor."
          }
        },
        {
          "@type": "Question",
          "name": "Muss ich beim Prompting lokaler Modelle die DSGVO beachten?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ja, sobald Prompts, Testbeispiele oder Ausgaben personenbezogene Daten enthalten. Dass das Modell lokal läuft, ändert nichts an den Pflichten für die Verarbeitung, etwa Rechtsgrundlage und Datenminimierung ([DSGVO Art. 5 und 6](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). Verarbeitet ein Dienstleister die Daten in Ihrem Auftrag, etwa ein Hosting-Anbieter, verlangt Art. 28 einen Vertrag zur Auftragsverarbeitung. Lokales Testen hat den Effekt, dass Testprompts nicht an einen Cloud-Modellanbieter gesendet werden, sofern keine Cloud-Funktionen, Plugins oder externe Protokollierung aktiv sind. Dies ist keine Rechtsberatung."
          }
        },
        {
          "@type": "Question",
          "name": "Was sollte ein Mittelstandsunternehmen beim Prompting lokaler Modelle beachten?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Lokales Prompting hat den Effekt, dass Sie selbst festlegen, wo Prompts und Protokolle gespeichert werden. Damit liegen auch Zugriffsschutz, Updates, Löschfristen und Dokumentation bei Ihnen. Der [IT-Grundschutz des BSI](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html) ist eine Methode, mit der sich Informationssicherheit systematisch planen lässt; der Betrieb eines Modells auf eigener Hardware erfüllt ihn nicht von selbst. Ob sich die Hardware wirtschaftlich lohnt, hängt von Ihrer Nutzung ab. Dies ist keine Rechtsberatung."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "de",
      "name": "Prompt-Engineering-Checkliste für lokale LLMs",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Modellkarte prüfen",
          "description": "Chat-Template, Thinking-Modus und empfohlene Sampling-Werte Ihres genauen Modells lesen."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Kontextgröße festlegen",
          "description": "Den zugewiesenen Kontext mit `ollama ps` bestätigen und für lange Prompts erhöhen."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Ausgabeformat beschränken",
          "description": "Ein JSON-Schema übergeben (Ollama `format`, llama.cpp `--json-schema`) und das Ergebnis validieren."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "An eigenen Eingaben testen",
          "description": "Jeweils eine Variable ändern und Versionen an fünf bis zehn realen Eingaben vergleichen."
        }
      ]
    }
  },
  fr: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-fr.webp",
    "title": "Prompt engineering LLM locaux 2026 : templates, sampling",
    "seoTitle": "Prompt engineering LLM locaux 2026 : templates, sampling",
    "intro": "Les modèles locaux diffèrent des API cloud d’une façon qu’un prompt ne peut pas masquer : vous contrôlez le template de chat, la taille du contexte et les paramètres d’échantillonnage, et chaque famille de modèles documente ses propres valeurs recommandées. Ce guide explique quoi régler dans Ollama, llama.cpp et LM Studio, comment traiter les modèles à mode réflexion, comment obtenir une sortie structurée et comment tester un prompt sur vos propres exemples.",
    "metaDescription": "Prompt engineering pour LLM locaux : templates de chat, prompts système, mode réflexion, sortie JSON et valeurs de sampling selon la doc Ollama.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**Un modèle local répond bien lorsque le moteur applique le bon template de chat, que la fenêtre de contexte contient tout le prompt et que les valeurs de sampling suivent la fiche du modèle. La formulation du prompt vient après ces trois réglages.**",
    "audience": "Personnes qui exécutent des LLM locaux avec Ollama, llama.cpp ou LM Studio",
    "readTime": "9 min de lecture",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Faits rapides",
        "anchor": "#quick-facts"
      },
      {
        "label": "API cloud et moteur local",
        "anchor": "#differences"
      },
      {
        "label": "La chaîne de pensée aide-t-elle encore ?",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "Sortie structurée (JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "Prompts système et templates de chat",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "Valeurs de sampling",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Exemples few-shot",
        "anchor": "#few-shot"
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
        "items": [
          "Lisez d’abord la fiche du modèle : elle indique le template de chat, si le modèle a un mode réflexion et les valeurs de sampling recommandées par ses auteurs (Qwen3 indique par exemple temperature 0.6, top_p 0.95, top_k 20 en mode réflexion).",
          "Laissez le moteur appliquer le template de chat. Ollama, LM Studio et llama.cpp le lisent dans le modèle ; n’insérez pas de tokens spéciaux à la main dans les prompts.",
          "Définissez la taille du contexte volontairement. Ollama choisit une valeur par défaut selon votre VRAM, et un long prompt avec exemples peut la dépasser ; vérifiez la taille allouée avec `ollama ps`.",
          "Pour du JSON, transmettez un schéma dans le champ `format` d’Ollama, décrivez aussi le schéma dans le prompt et utilisez une température basse.",
          "N’ajoutez des exemples et de la chaîne de pensée que si un test sur vos propres entrées montre un bénéfice. Les modèles à mode réflexion raisonnent déjà avant de répondre."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Le prompt engineering local commence par les réglages du moteur (template de chat, taille du contexte, valeurs de sampling de la fiche du modèle) et seulement ensuite par la formulation, les exemples et les consignes de raisonnement."
          },
          {
            "type": "plain-terms",
            "text": "En clair : un modèle local vaut ce que valent ses réglages. Réglez d’abord le template, la mémoire et les curseurs, puis peaufinez le texte du prompt et testez-le sur vos propres exemples."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Faits rapides",
        "items": [
          "**Valeurs par défaut de sampling d’Ollama (référence Modelfile) :** temperature 0.8, top_k 40, top_p 0.9, min_p 0.0, repeat_penalty 1.0 (désactivé), num_predict -1.",
          "**Contexte par défaut d’Ollama (doc sur la longueur de contexte) :** 4k tokens sous 24 GiB de VRAM, 32k de 24 à 48 GiB, 256k à partir de 48 GiB. La référence Modelfile indique toujours num_ctx 2048 ; confirmez la valeur réelle avec `ollama ps`.",
          "**Fiche Qwen3 :** mode réflexion temperature 0.6, top_p 0.95, top_k 20, min_p 0 ; mode sans réflexion 0.7, 0.8, 20, 0. La fiche déconseille le décodage glouton.",
          "**Fiche Qwen3-Coder-30B-A3B-Instruct :** temperature 0.7, top_p 0.8, top_k 20, repetition_penalty 1.05.",
          "**Valeurs par défaut de llama-cli (llama.cpp) :** temperature 0.80, top_k 40, top_p 0.95, repeat penalty 1.00 ; le template de chat est lu dans les métadonnées du modèle et `--json-schema` contraint la sortie.",
          "**Source sur la chaîne de pensée :** Wei et al. (2022) présentent leur résultat principal sur un modèle de 540 milliards de paramètres ; l’effet sur un petit modèle local est à tester, pas à supposer."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "En quoi un moteur local diffère-t-il d’une API cloud ?",
        "rows": [
          {
            "Aspect": "Fenêtre de contexte",
            "API cloud": "Fixée par le fournisseur",
            "Moteur local": "Vous la fixez ; coûte de la mémoire",
            "Que faire": "La fixer, vérifier avec `ollama ps`"
          },
          {
            "Aspect": "Template de chat",
            "API cloud": "Appliqué par l’API",
            "Moteur local": "Lu dans les métadonnées du modèle",
            "Que faire": "Pas de tokens spéciaux à la main"
          },
          {
            "Aspect": "Sampling",
            "API cloud": "Valeurs du fournisseur",
            "Moteur local": "Varie selon l’outil",
            "Que faire": "Partir de la fiche du modèle"
          },
          {
            "Aspect": "Mode réflexion",
            "API cloud": "Défini par le fournisseur",
            "Moteur local": "Dépend du modèle",
            "Que faire": "Utiliser `think` si pris en charge"
          },
          {
            "Aspect": "Sortie structurée",
            "API cloud": "Fonction du fournisseur",
            "Moteur local": "`format` (Ollama), `--json-schema`",
            "Que faire": "Passer un schéma, puis valider"
          },
          {
            "Aspect": "Prompt système",
            "API cloud": "Champ de la requête",
            "Moteur local": "Modelfile ou message `system`",
            "Que faire": "Court et précis"
          }
        ],
        "columns": [
          "Aspect",
          "API cloud",
          "Moteur local",
          "Que faire"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "La chaîne de pensée aide-t-elle encore les modèles locaux ?",
        "content": [
          "**Cela dépend de la capacité du modèle à raisonner seul.** Les modèles à mode réflexion, comme Qwen3, produisent un raisonnement avant la réponse ; Ollama l’expose via l’option `think` et le renvoie dans `message.thinking`. Pour eux, ajouter « réfléchis étape par étape » répète surtout ce que le modèle fait déjà.",
          "Pour les modèles sans mode réflexion, demander des étapes avant la réponse finale peut aider sur le calcul et les questions à plusieurs étapes. L’article d’origine sur la chaîne de pensée (Wei et al., 2022) présente son résultat principal sur un modèle de 540 milliards de paramètres ; testez donc l’effet sur votre modèle et vos entrées avant de vous y fier.",
          "Demandez la réponse finale sur une ligne séparée (par exemple « Final answer: ») pour qu’un script puisse l’extraire, et exécutez les mêmes cinq à dix questions avec et sans la consigne. Voir comment les agents raisonnent pour choisir des outils dans [agents IA locaux avec LangGraph et Ollama](/fr/local-llms/local-ai-agents-langgraph-ollama)."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "Suggestion : gardez la réflexion activée pour le raisonnement à plusieurs étapes et la planification, et désactivez-la (`\"think\": false`) pour une simple extraction ou mise en forme, où le texte de raisonnement ne fait qu’allonger la réponse."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "Comment obtenir du JSON fiable d’un modèle local ?",
        "content": [
          "**Transmettez un schéma JSON dans le champ `format` d’Ollama plutôt que de demander seulement du JSON dans le prompt.** La documentation d’Ollama indique qu’un schéma dans `format` contraint la réponse à cette structure et recommande aussi de passer le schéma sous forme de chaîne dans le prompt pour guider le modèle, avec une température basse comme 0 pour une sortie plus déterministe.",
          "llama.cpp propose la même idée via `--json-schema` dans llama-cli, et LM Studio mentionne la sortie structurée dans sa documentation développeur. Vérifiez que votre modèle, votre version et votre point d’accès la prennent en charge. Pour les pipelines de récupération qui extraient des données structurées, voir [RAG local](/fr/local-llms/local-rag-2026).",
          "Un schéma fixe la forme de la réponse, pas l’exactitude de ses valeurs. Validez le contenu dans votre propre code."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Sans schéma, un modèle peut entourer le JSON de texte ou d’un bloc Markdown. Une consigne comme « réponds uniquement en JSON » réduit ce risque sans l’empêcher."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "Comment définir prompts système et templates dans Ollama, LM Studio et llama.cpp ?",
        "content": [
          "**Le prompt système est inséré dans le template de chat du modèle, et le moteur applique ce template pour vous.** La documentation d’Ollama indique que l’instruction `SYSTEM` « specifies the system message to be used in the template, if applicable » ; un template sans emplacement système peut donc l’ignorer.",
          "Ollama : enregistrez le Modelfile ci-dessous, exécutez `ollama create py-helper -f Modelfile`, puis `ollama run py-helper`. Dans les appels d’API, envoyez le prompt système comme message de rôle `system`.",
          "llama.cpp : `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"` définit le prompt système « if applicable, depending on chat template ». Le template est lu dans les métadonnées du modèle et `--chat-template` le remplace.",
          "LM Studio : utilisez le champ de prompt système dans les réglages du chat, ou envoyez un message `system` à son serveur compatible OpenAI (sa documentation utilise `http://localhost:1234/v1` dans ses exemples). La compatibilité vaut pour les points d’accès pris en charge ; testez donc les appels dont vous dépendez."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Avertissement : si vous définissez `OLLAMA_HOST=0.0.0.0` ou exposez le port autrement, toute personne qui l’atteint peut utiliser votre modèle. L’API locale d’Ollama n’exige pas d’authentification ([doc Ollama](https://docs.ollama.com/api/authentication)) ; utilisez un pare-feu ou un reverse proxy authentifiant, et traitez les autres serveurs locaux de la même façon sauf indication contraire de leur documentation."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "Quelles valeurs de sampling utiliser pour les modèles locaux ?",
        "content": [
          "**Partez des valeurs de la fiche du modèle et ne changez qu’un réglage à la fois.** Ollama et llama.cpp ont des valeurs par défaut différentes (tableau ci-dessous) : le même modèle peut donc se comporter différemment d’un outil à l’autre.",
          "Qwen3 documente des valeurs distinctes pour les modes avec et sans réflexion et déconseille le décodage glouton, qui selon la fiche « can lead to performance degradation and endless repetitions ». La fiche de Qwen3-Coder-30B-A3B-Instruct indique temperature 0.7, top_p 0.8, top_k 20 et repetition_penalty 1.05.",
          "Une température plus basse rend la sortie plus reproductible, mais une fiche qui met en garde contre le décodage glouton prime sur une règle générale comme « 0 pour les faits ». La doc d’Ollama sur les sorties structurées ne suggère 0 que pour un JSON déterministe."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "Remarque : repeat_penalty vaut 1.0 (désactivé) dans la référence Modelfile d’Ollama. Les anciens conseils recommandant 1.1 sont un changement à faire vous-même, et seulement si la fiche du modèle ou vos tests le justifient."
          }
        ],
        "rows": [
          {
            "Paramètre": "temperature",
            "Défaut Ollama": "0.8",
            "Défaut llama.cpp": "0.80",
            "Fiche Qwen3 (réfl. / non)": "0.6 / 0.7"
          },
          {
            "Paramètre": "top_p",
            "Défaut Ollama": "0.9",
            "Défaut llama.cpp": "0.95",
            "Fiche Qwen3 (réfl. / non)": "0.95 / 0.8"
          },
          {
            "Paramètre": "top_k",
            "Défaut Ollama": "40",
            "Défaut llama.cpp": "40",
            "Fiche Qwen3 (réfl. / non)": "20 / 20"
          },
          {
            "Paramètre": "repeat penalty",
            "Défaut Ollama": "1.0 (off)",
            "Défaut llama.cpp": "1.00 (off)",
            "Fiche Qwen3 (réfl. / non)": "non indiqué"
          }
        ],
        "columns": [
          "Paramètre",
          "Défaut Ollama",
          "Défaut llama.cpp",
          "Fiche Qwen3 (réfl. / non)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "Quand les exemples few-shot aident-ils ?",
        "content": [
          "**Les exemples aident surtout quand le format de sortie ou l’ensemble des étiquettes est inhabituel, et ils consomment du contexte.** Quelques exemples courts et variés (un cas facile, un cas difficile, un cas limite) montrent un format mieux qu’une longue description. Il n’existe pas de nombre fixe valable pour tous les modèles : commencez avec deux ou trois et comparez au zero-shot sur vos propres entrées de test.",
          "Chaque exemple consomme du contexte. La documentation d’Aider sur Ollama avertit qu’Ollama ignore sans prévenir ce qui dépasse sa limite de contexte ; vérifiez donc la taille allouée avec `ollama ps` et augmentez-la avec `OLLAMA_CONTEXT_LENGTH` si le prompt est long."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "Astuce : variez les exemples (un facile, un difficile, un cas limite) plutôt que d’en utiliser trois semblables, et gardez les mêmes termes d’étiquette dans tous les exemples."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quelles sont les erreurs courantes de prompt engineering avec les modèles locaux ?",
        "items": [
          "**Utiliser les mêmes valeurs de sampling pour tous les modèles.** Ollama, llama.cpp et chaque fiche diffèrent ; lisez la fiche.",
          "**Laisser le contexte par défaut pour de longs prompts.** Le défaut d’Ollama dépend de la VRAM ; vérifiez-le avec `ollama ps` et définissez `OLLAMA_CONTEXT_LENGTH` si besoin.",
          "**Écrire à la main les tokens du template de chat.** Laissez le moteur appliquer le template ; ne le remplacez qu’avec `--chat-template` ou un `TEMPLATE` de Modelfile si vous connaissez le format du modèle.",
          "**Demander du JSON uniquement en prose.** Utilisez le schéma `format` (Ollama) ou `--json-schema` (llama.cpp) et validez le résultat.",
          "**Changer plusieurs choses à la fois.** Modifiez une variable (formulation, exemples, température, réflexion) et relancez les mêmes entrées de test."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "Mise en place du test : gardez cinq à dix entrées réelles de votre cru, conservez chaque version du prompt avec ses sorties et comparez les versions sur ces entrées. Cette page n’a exécuté aucun benchmark et n’affirme donc aucun gain de précision."
          }
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "Considérations régionales pour le prompting en local",
        "content": [
          "**UE (RGPD) :** si vos prompts, exemples de test ou sorties contiennent des données personnelles, le RGPD s'applique aussi à un modèle local, notamment le principe de minimisation des données ([art. 5, par. 1, point c](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). Tester en local a pour effet de ne pas envoyer les prompts de test à un fournisseur de modèle dans le cloud, tant qu'aucune fonction cloud, extension ou journalisation externe n'est active.",
          "**UE (CNIL) :** dans ses [questions-réponses sur l'IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) (18 juillet 2024), la CNIL estime qu'il semble généralement plus opportun et plus sécurisé de privilégier des solutions « sur site » lorsque l'usage prévu consiste à fournir des données personnelles ou des documents sensibles ou stratégiques. Elle note aussi que le coût d'un tel système peut conduire à recourir à un hébergement distant, à encadrer par contrat.",
          "**Japon (APPI) :** la Commission de protection des informations personnelles [rappelait en juin 2023](https://www.ppc.go.jp/files/pdf/230602_alert_generative_AI_service.pdf) (en japonais) qu'une entreprise qui saisit des informations personnelles dans un service d'IA générative doit rester dans la finalité d'utilisation déclarée, et vérifier notamment que le fournisseur n'utilise pas ces données pour l'apprentissage automatique.",
          "**Chine :** la [loi sur la sécurité des données](http://www.npc.gov.cn/npc/c2/c30834/202106/t20210610_311888.html) (en vigueur depuis le 1er septembre 2021) s'applique aux traitements de données effectués en Chine ; elle n'impose pas en soi d'exécuter les modèles sur site. Le transfert d'informations personnelles hors de Chine est soumis aux conditions de l'[article 38 de la loi PIPL](http://www.npc.gov.cn/npc/c2/c30834/202108/t20210820_313088.html) (textes en chinois).",
          "Ces informations sont générales et ne constituent pas un conseil juridique."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes sur le prompting des LLM locaux",
        "faqs": [
          {
            "q": "Pourquoi un modèle local ignore-t-il mon prompt système ?",
            "a": "Le message système n’agit que si le template de chat prévoit un emplacement pour lui ; selon la documentation d’Ollama, l’instruction `SYSTEM` est utilisée dans le template « if applicable ». Vérifiez que le modèle est un modèle de chat adapté aux instructions, que le moteur applique son template et que tout le prompt tient dans le contexte. Les modèles de base peuvent ne pas suivre des instructions de type chat."
          },
          {
            "q": "Quelle taille de contexte Ollama utilise-t-il par défaut ?",
            "a": "Elle dépend de la VRAM : 4k tokens sous 24 GiB, 32k de 24 à 48 GiB et 256k à partir de 48 GiB (docs.ollama.com/context-length). La référence Modelfile indique num_ctx 2048 et la documentation d’Aider décrit aussi un défaut de 2k ; les sources se contredisent donc. Exécutez `ollama ps` pour voir le contexte alloué et définissez `OLLAMA_CONTEXT_LENGTH` pour le modifier."
          },
          {
            "q": "Dois-je utiliser « réfléchis étape par étape » avec les modèles locaux ?",
            "a": "Seulement si le modèle n’a pas de mode réflexion propre, et seulement si un test sur vos entrées montre un bénéfice. Les modèles à réflexion comme Qwen3 raisonnent avant de répondre, et Ollama l’expose avec l’option `think`. L’article d’origine sur la chaîne de pensée présente son résultat principal sur un modèle de 540 milliards de paramètres ; ne supposez pas le même effet sur de petits modèles."
          },
          {
            "q": "Quels réglages de sampling pour Qwen3 ?",
            "a": "Selon la fiche Qwen3 : mode réflexion temperature 0.6, top_p 0.95, top_k 20, min_p 0 ; mode sans réflexion temperature 0.7, top_p 0.8, top_k 20, min_p 0. La fiche déconseille le décodage glouton. Consultez la fiche de votre modèle exact, car d’autres familles publient d’autres valeurs."
          },
          {
            "q": "Comment obtenir du JSON valide avec Ollama ?",
            "a": "Transmettez un schéma JSON dans le champ `format` de `/api/chat` et décrivez aussi le schéma dans le prompt. La documentation d’Ollama recommande les deux, avec une température basse comme 0 pour une sortie déterministe. Le schéma ne fixe que la forme ; validez les valeurs dans votre code."
          },
          {
            "q": "Combien d’exemples few-shot utiliser ?",
            "a": "Il n’y a pas de nombre fixe. Commencez avec deux ou trois exemples courts et variés, comparez au zero-shot sur cinq à dix entrées de votre cru et n’en ajoutez que si les résultats s’améliorent. Chaque exemple consomme du contexte ; vérifiez que tout le prompt tient."
          },
          {
            "q": "Puis-je réutiliser le même prompt sur différents modèles locaux ?",
            "a": "Souvent, mais pas toujours. Le template de chat, le comportement de réflexion et les valeurs de sampling recommandées varient selon la famille de modèles ; retestez donc sur le modèle et la quantification exacts que vous utilisez, et après chaque mise à jour du modèle."
          },
          {
            "q": "Est-il sûr d’exposer mon serveur de modèle local au réseau ?",
            "a": "Pas sans protection. L’API locale d’Ollama n’exige pas d’authentification ([doc Ollama](https://docs.ollama.com/api/authentication)), et une liaison à 0.0.0.0 permet à quiconque atteint le port de l’utiliser. Gardez-le sur localhost ou placez devant lui un pare-feu ou un reverse proxy authentifiant."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures complémentaires",
        "items": [
          "[Le prompting par chaîne de pensée expliqué](/fr/prompt-engineering/chain-of-thought-prompting) -- Raisonnement structuré pour de meilleures sorties.",
          "[Affiner des LLM locaux avec LoRA](/fr/local-llms/fine-tuning-local-llms-lora) -- Quand adapter un modèle au-delà du prompt engineering.",
          "[RAG local 2026 : génération augmentée par récupération](/fr/local-llms/local-rag-2026) -- Ajouter la récupération de documents à vos prompts.",
          "[Agents IA locaux avec LangGraph et Ollama](/fr/local-llms/local-ai-agents-langgraph-ollama) -- Les agents utilisent le prompting en interne pour choisir les outils.",
          "[Installer Ollama](/fr/local-llms/how-to-install-ollama) -- Configurer votre environnement LLM local.",
          "[Meilleurs LLM open source locaux 2026](/fr/local-llms/top-open-source-models-ollama) -- Choisir un modèle pour vos besoins de prompting."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama : authentification de l’API](https://docs.ollama.com/api/authentication) — authentification de l’API — l’API locale n’exige pas d’authentification.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM, TEMPLATE et valeurs par défaut des paramètres (vérifié avec Ollama v0.40.22, publié le 2026-12-05).",
          "[Ollama context length](https://docs.ollama.com/context-length) — contexte par défaut selon la VRAM et comment le modifier.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — le champ `format` et les conseils sur les schémas.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — l’option `think` et `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — valeurs de sampling avec et sans réflexion, avertissement sur le décodage glouton.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — valeurs de sampling recommandées.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — options et valeurs par défaut (le build b13171 de llama.cpp était la dernière version au 2026-12-11).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — points d’accès du serveur local.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — avertissement sur la limite de contexte d’Ollama.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — l’article d’origine sur la chaîne de pensée."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Prompt engineering LLM locaux 2026 : templates, sampling",
      "description": "Prompt engineering pour LLM locaux : templates de chat, prompts système, mode réflexion, sortie JSON et valeurs de sampling selon la doc Ollama.",
      "url": "https://www.promptquorum.com/fr/local-llms/prompt-engineering-for-local-models",
      "inLanguage": "fr",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Prompt engineering LLM local"
        },
        {
          "@type": "Thing",
          "name": "Templates de chat"
        },
        {
          "@type": "Thing",
          "name": "Prompt système Ollama"
        },
        {
          "@type": "Thing",
          "name": "Sortie structurée schéma JSON"
        },
        {
          "@type": "Thing",
          "name": "Paramètres de sampling LLM"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Comment définir un prompt système dans Ollama",
      "inLanguage": "fr",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Écrire un Modelfile avec une instruction SYSTEM et des valeurs de sampling",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Créer le modèle personnalisé",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Exécuter le modèle personnalisé",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Vérifier le contexte alloué et le processeur",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "fr",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Pourquoi un modèle local ignore-t-il mon prompt système ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Le message système n’agit que si le template de chat prévoit un emplacement pour lui ; selon la documentation d’Ollama, l’instruction `SYSTEM` est utilisée dans le template « if applicable ». Vérifiez que le modèle est un modèle de chat adapté aux instructions, que le moteur applique son template et que tout le prompt tient dans le contexte. Les modèles de base peuvent ne pas suivre des instructions de type chat."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle taille de contexte Ollama utilise-t-il par défaut ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Elle dépend de la VRAM : 4k tokens sous 24 GiB, 32k de 24 à 48 GiB et 256k à partir de 48 GiB (docs.ollama.com/context-length). La référence Modelfile indique num_ctx 2048 et la documentation d’Aider décrit aussi un défaut de 2k ; les sources se contredisent donc. Exécutez `ollama ps` pour voir le contexte alloué et définissez `OLLAMA_CONTEXT_LENGTH` pour le modifier."
          }
        },
        {
          "@type": "Question",
          "name": "Dois-je utiliser « réfléchis étape par étape » avec les modèles locaux ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Seulement si le modèle n’a pas de mode réflexion propre, et seulement si un test sur vos entrées montre un bénéfice. Les modèles à réflexion comme Qwen3 raisonnent avant de répondre, et Ollama l’expose avec l’option `think`. L’article d’origine sur la chaîne de pensée présente son résultat principal sur un modèle de 540 milliards de paramètres ; ne supposez pas le même effet sur de petits modèles."
          }
        },
        {
          "@type": "Question",
          "name": "Quels réglages de sampling pour Qwen3 ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Selon la fiche Qwen3 : mode réflexion temperature 0.6, top_p 0.95, top_k 20, min_p 0 ; mode sans réflexion temperature 0.7, top_p 0.8, top_k 20, min_p 0. La fiche déconseille le décodage glouton. Consultez la fiche de votre modèle exact, car d’autres familles publient d’autres valeurs."
          }
        },
        {
          "@type": "Question",
          "name": "Comment obtenir du JSON valide avec Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Transmettez un schéma JSON dans le champ `format` de `/api/chat` et décrivez aussi le schéma dans le prompt. La documentation d’Ollama recommande les deux, avec une température basse comme 0 pour une sortie déterministe. Le schéma ne fixe que la forme ; validez les valeurs dans votre code."
          }
        },
        {
          "@type": "Question",
          "name": "Combien d’exemples few-shot utiliser ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Il n’y a pas de nombre fixe. Commencez avec deux ou trois exemples courts et variés, comparez au zero-shot sur cinq à dix entrées de votre cru et n’en ajoutez que si les résultats s’améliorent. Chaque exemple consomme du contexte ; vérifiez que tout le prompt tient."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je réutiliser le même prompt sur différents modèles locaux ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Souvent, mais pas toujours. Le template de chat, le comportement de réflexion et les valeurs de sampling recommandées varient selon la famille de modèles ; retestez donc sur le modèle et la quantification exacts que vous utilisez, et après chaque mise à jour du modèle."
          }
        },
        {
          "@type": "Question",
          "name": "Est-il sûr d’exposer mon serveur de modèle local au réseau ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pas sans protection. L’API locale d’Ollama n’exige pas d’authentification ([doc Ollama](https://docs.ollama.com/api/authentication)), et une liaison à 0.0.0.0 permet à quiconque atteint le port de l’utiliser. Gardez-le sur localhost ou placez devant lui un pare-feu ou un reverse proxy authentifiant."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "fr",
      "name": "Checklist de prompt engineering pour LLM locaux",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Consulter la fiche du modèle",
          "description": "Lire le template de chat, le mode réflexion et les valeurs de sampling recommandées de votre modèle exact."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Définir la taille du contexte",
          "description": "Confirmer le contexte alloué avec `ollama ps` et l’augmenter pour les longs prompts."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Contraindre le format de sortie",
          "description": "Passer un schéma JSON (Ollama `format`, llama.cpp `--json-schema`) et valider le résultat."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Tester sur vos propres entrées",
          "description": "Changer une variable à la fois et comparer les versions sur cinq à dix entrées réelles."
        }
      ]
    }
  },
  es: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-es.webp",
    "title": "Prompt engineering LLMs locales 2026: plantillas, sampling",
    "seoTitle": "Prompt engineering LLMs locales 2026: plantillas, sampling",
    "intro": "Los modelos locales se diferencian de las APIs en la nube de una forma que un prompt no puede ocultar: tú controlas la plantilla de chat, el tamaño del contexto y los ajustes de muestreo, y cada familia de modelos documenta sus propios valores recomendados. Esta guía explica qué configurar en Ollama, llama.cpp y LM Studio, cómo tratar los modelos con modo de razonamiento, cómo obtener salida estructurada y cómo probar un prompt con tus propios ejemplos.",
    "metaDescription": "Prompt engineering para LLMs locales: plantillas de chat, prompts de sistema, modo de razonamiento, JSON y valores de sampling según la doc de Ollama.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Un modelo local responde bien cuando el entorno aplica la plantilla de chat correcta, la ventana de contexto abarca todo el prompt y los valores de sampling coinciden con la ficha del modelo. La redacción del prompt viene después de esos tres ajustes.**",
    "audience": "Personas que ejecutan LLMs locales con Ollama, llama.cpp o LM Studio",
    "readTime": "9 min de lectura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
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
        "label": "API en la nube vs entorno local",
        "anchor": "#differences"
      },
      {
        "label": "¿Sigue ayudando la cadena de pensamiento?",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "Salida estructurada (JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "Prompts de sistema y plantillas de chat",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "Valores de sampling",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Ejemplos few-shot",
        "anchor": "#few-shot"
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
        "items": [
          "Lee primero la ficha del modelo: indica la plantilla de chat, si el modelo tiene modo de razonamiento y los valores de sampling que recomiendan sus autores (Qwen3, por ejemplo, indica temperature 0.6, top_p 0.95, top_k 20 en modo de razonamiento).",
          "Deja que el entorno aplique la plantilla de chat. Ollama, LM Studio y llama.cpp la leen del modelo; no pegues tokens especiales a mano en los prompts.",
          "Fija el tamaño del contexto a propósito. Ollama elige un valor por defecto según tu VRAM, y un prompt largo con ejemplos puede superarlo; comprueba el tamaño asignado con `ollama ps`.",
          "Para JSON, pasa un esquema en el campo `format` de Ollama, describe también el esquema en el prompt y usa una temperatura baja.",
          "Añade ejemplos y cadena de pensamiento solo cuando una prueba con tus propias entradas muestre un beneficio. Los modelos de razonamiento ya razonan antes de responder."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "El prompt engineering local empieza por los ajustes del entorno (plantilla de chat, tamaño de contexto, valores de sampling de la ficha del modelo) y solo después por la redacción, los ejemplos y las instrucciones de razonamiento."
          },
          {
            "type": "plain-terms",
            "text": "En palabras sencillas: un modelo local es tan bueno como sus ajustes. Configura primero la plantilla, la memoria y los controles, y después pule el texto del prompt y pruébalo con tus propios ejemplos."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Datos rápidos",
        "items": [
          "**Valores por defecto de sampling en Ollama (referencia del Modelfile):** temperature 0.8, top_k 40, top_p 0.9, min_p 0.0, repeat_penalty 1.0 (desactivado), num_predict -1.",
          "**Contexto por defecto de Ollama (doc de longitud de contexto):** 4k tokens por debajo de 24 GiB de VRAM, 32k de 24 a 48 GiB, 256k desde 48 GiB. La referencia del Modelfile aún indica num_ctx 2048; confirma el valor real con `ollama ps`.",
          "**Ficha de Qwen3:** modo de razonamiento temperature 0.6, top_p 0.95, top_k 20, min_p 0; modo sin razonamiento 0.7, 0.8, 20, 0. La ficha desaconseja la decodificación greedy.",
          "**Ficha de Qwen3-Coder-30B-A3B-Instruct:** temperature 0.7, top_p 0.8, top_k 20, repetition_penalty 1.05.",
          "**Valores por defecto de llama-cli (llama.cpp):** temperature 0.80, top_k 40, top_p 0.95, repeat penalty 1.00; la plantilla de chat se lee de los metadatos del modelo y `--json-schema` restringe la salida.",
          "**Fuente sobre cadena de pensamiento:** Wei et al. (2022) presentan su resultado principal con un modelo de 540 000 millones de parámetros; el efecto en un modelo local pequeño hay que probarlo, no suponerlo."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "¿En qué se diferencia un entorno local de una API en la nube?",
        "rows": [
          {
            "Aspecto": "Ventana de contexto",
            "API en la nube": "La fija el proveedor",
            "Entorno local": "La fijas tú; cuesta memoria",
            "Qué hacer": "Fíjala y verifica con `ollama ps`"
          },
          {
            "Aspecto": "Plantilla de chat",
            "API en la nube": "La aplica la API",
            "Entorno local": "Se lee de los metadatos del modelo",
            "Qué hacer": "Sin tokens especiales a mano"
          },
          {
            "Aspecto": "Sampling",
            "API en la nube": "Valores del proveedor",
            "Entorno local": "Varía según la herramienta",
            "Qué hacer": "Parte de la ficha del modelo"
          },
          {
            "Aspecto": "Modo de razonamiento",
            "API en la nube": "Lo define el proveedor",
            "Entorno local": "Depende del modelo",
            "Qué hacer": "Usa `think` si hay soporte"
          },
          {
            "Aspecto": "Salida estructurada",
            "API en la nube": "Función del proveedor",
            "Entorno local": "`format` (Ollama), `--json-schema`",
            "Qué hacer": "Pasa un esquema y valida"
          },
          {
            "Aspecto": "Prompt de sistema",
            "API en la nube": "Campo de la petición",
            "Entorno local": "Modelfile o mensaje `system`",
            "Qué hacer": "Corto y concreto"
          }
        ],
        "columns": [
          "Aspecto",
          "API en la nube",
          "Entorno local",
          "Qué hacer"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "¿Sigue ayudando la cadena de pensamiento con modelos locales?",
        "content": [
          "**Depende de si el modelo ya razona por sí mismo.** Los modelos con modo de razonamiento, como Qwen3, producen un razonamiento antes de la respuesta; Ollama lo expone con la opción `think` y lo devuelve en `message.thinking`. En ellos, añadir «piensa paso a paso» suele repetir lo que el modelo ya hace.",
          "En modelos sin modo de razonamiento, pedir pasos antes de la respuesta final puede ayudar en aritmética y preguntas de varios pasos. El artículo original de cadena de pensamiento (Wei et al., 2022) presenta su resultado principal con un modelo de 540 000 millones de parámetros; prueba el efecto con tu modelo y tus entradas antes de fiarte de él.",
          "Pide la respuesta final en una línea aparte (por ejemplo «Final answer:») para que un script pueda leerla, y ejecuta las mismas cinco a diez preguntas con y sin la instrucción. Cómo razonan los agentes para elegir herramientas: [agentes de IA locales con LangGraph y Ollama](/es/local-llms/local-ai-agents-langgraph-ollama)."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "Sugerencia: deja el razonamiento activado para razonamiento de varios pasos y planificación, y desactívalo (`\"think\": false`) para extracción o formato simples, donde el texto de razonamiento solo alarga la respuesta."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "¿Cómo obtener JSON fiable de un modelo local?",
        "content": [
          "**Pasa un esquema JSON en el campo `format` de Ollama en lugar de pedir JSON solo en el prompt.** La documentación de Ollama dice que un esquema en `format` restringe la respuesta a esa estructura, y recomienda además pasar el esquema como cadena en el prompt para orientar al modelo, junto con una temperatura baja como 0 para una salida más determinista.",
          "llama.cpp ofrece la misma idea con `--json-schema` en llama-cli, y LM Studio incluye la salida estructurada en su documentación para desarrolladores. Comprueba que tu modelo, versión y endpoint la admitan. Para pipelines de recuperación con extracción estructurada, consulta [RAG local](/es/local-llms/local-rag-2026).",
          "Un esquema fija la forma de la respuesta, no la corrección de sus valores. Valida el contenido en tu propio código."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Sin esquema, un modelo puede envolver el JSON en texto o en un bloque Markdown. Frases como «responde solo con JSON» lo reducen, pero no lo garantizan."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "¿Cómo se definen prompts de sistema y plantillas en Ollama, LM Studio y llama.cpp?",
        "content": [
          "**El prompt de sistema se inserta en la plantilla de chat del modelo, y el entorno aplica esa plantilla por ti.** La documentación de Ollama dice que la instrucción `SYSTEM` «specifies the system message to be used in the template, if applicable»; una plantilla sin hueco de sistema puede ignorarla.",
          "Ollama: guarda el Modelfile de abajo, ejecuta `ollama create py-helper -f Modelfile` y luego `ollama run py-helper`. En llamadas a la API, envía el prompt de sistema como mensaje con rol `system`.",
          "llama.cpp: `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"` define el prompt de sistema «if applicable, depending on chat template». La plantilla se lee de los metadatos del modelo y `--chat-template` la sustituye.",
          "LM Studio: usa el campo de prompt de sistema en los ajustes del chat, o envía un mensaje `system` a su servidor compatible con OpenAI (su documentación usa `http://localhost:1234/v1` en los ejemplos). La compatibilidad vale para los endpoints admitidos; prueba las llamadas de las que dependes."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Advertencia: si configuras `OLLAMA_HOST=0.0.0.0` o expones el puerto de otra forma, cualquiera que lo alcance puede usar tu modelo. La API local de Ollama no requiere autenticación ([doc de Ollama](https://docs.ollama.com/api/authentication)); usa un cortafuegos o un proxy inverso con autenticación y trata igual a otros servidores locales salvo que su documentación diga otra cosa."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "¿Qué valores de sampling usar con modelos locales?",
        "content": [
          "**Empieza con los valores de la ficha del modelo y cambia un solo ajuste cada vez.** Ollama y llama.cpp traen valores por defecto distintos (tabla de abajo), así que el mismo modelo puede comportarse de forma diferente en cada herramienta.",
          "Qwen3 documenta valores distintos para modo con y sin razonamiento y dice que no se use la decodificación greedy, que según la ficha «can lead to performance degradation and endless repetitions». La ficha de Qwen3-Coder-30B-A3B-Instruct indica temperature 0.7, top_p 0.8, top_k 20 y repetition_penalty 1.05.",
          "Una temperatura más baja hace la salida más repetible, pero una ficha que advierte contra la decodificación greedy prevalece sobre una regla genérica como «0 para hechos». La doc de salidas estructuradas de Ollama sugiere 0 solo para JSON determinista."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "Nota: repeat_penalty es 1.0 (desactivado) en la referencia del Modelfile de Ollama. Los consejos antiguos de usar 1.1 son un cambio que haces tú, y solo si la ficha del modelo o tus pruebas lo respaldan."
          }
        ],
        "rows": [
          {
            "Ajuste": "temperature",
            "Ollama por defecto": "0.8",
            "llama.cpp por defecto": "0.80",
            "Ficha Qwen3 (razon. / no)": "0.6 / 0.7"
          },
          {
            "Ajuste": "top_p",
            "Ollama por defecto": "0.9",
            "llama.cpp por defecto": "0.95",
            "Ficha Qwen3 (razon. / no)": "0.95 / 0.8"
          },
          {
            "Ajuste": "top_k",
            "Ollama por defecto": "40",
            "llama.cpp por defecto": "40",
            "Ficha Qwen3 (razon. / no)": "20 / 20"
          },
          {
            "Ajuste": "repeat penalty",
            "Ollama por defecto": "1.0 (off)",
            "llama.cpp por defecto": "1.00 (off)",
            "Ficha Qwen3 (razon. / no)": "no indicado"
          }
        ],
        "columns": [
          "Ajuste",
          "Ollama por defecto",
          "llama.cpp por defecto",
          "Ficha Qwen3 (razon. / no)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "¿Cuándo ayudan los ejemplos few-shot?",
        "content": [
          "**Los ejemplos ayudan más cuando el formato de salida o el conjunto de etiquetas es poco habitual, y cuestan contexto.** Unos pocos ejemplos cortos y variados (un caso fácil, uno difícil, uno límite) muestran un formato mejor que una descripción larga. No hay un número fijo válido para todos los modelos: empieza con dos o tres y compara con zero-shot en tus propias entradas de prueba.",
          "Cada ejemplo consume contexto. La documentación de Aider sobre Ollama advierte de que Ollama descarta sin avisar lo que supera su límite de contexto; comprueba el tamaño asignado con `ollama ps` y auméntalo con `OLLAMA_CONTEXT_LENGTH` si el prompt es largo."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "Consejo: varía los ejemplos (uno fácil, uno difícil, uno límite) en vez de usar tres parecidos, y mantén idéntica la redacción de las etiquetas en todos."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "¿Cuáles son los errores comunes de prompt engineering con modelos locales?",
        "items": [
          "**Usar un único conjunto de valores de sampling para todos los modelos.** Ollama, llama.cpp y cada ficha difieren; lee la ficha.",
          "**Dejar el contexto por defecto en prompts largos.** El valor por defecto de Ollama depende de la VRAM; compruébalo con `ollama ps` y define `OLLAMA_CONTEXT_LENGTH` si hace falta.",
          "**Escribir a mano los tokens de la plantilla de chat.** Deja que el entorno aplique la plantilla; sustitúyela solo con `--chat-template` o un `TEMPLATE` de Modelfile si conoces el formato del modelo.",
          "**Pedir JSON solo en texto.** Usa el esquema `format` (Ollama) o `--json-schema` (llama.cpp) y valida el resultado.",
          "**Cambiar varias cosas a la vez.** Cambia una variable (redacción, ejemplos, temperatura, razonamiento) y repite las mismas entradas de prueba."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "Montaje de la prueba: guarda de cinco a diez entradas reales tuyas, conserva cada versión del prompt junto a sus salidas y compara las versiones con esas entradas. Esta página no ejecutó ningún benchmark propio, así que no afirma mejoras de precisión."
          }
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes sobre prompting de LLMs locales",
        "faqs": [
          {
            "q": "¿Por qué un modelo local ignora mi prompt de sistema?",
            "a": "El mensaje de sistema solo funciona si la plantilla de chat tiene un hueco para él; según la documentación de Ollama, la instrucción `SYSTEM` se usa en la plantilla «if applicable». Comprueba que el modelo sea un modelo de chat ajustado a instrucciones, que el entorno aplique su plantilla y que todo el prompt quepa en el contexto. Los modelos base pueden no seguir instrucciones de chat."
          },
          {
            "q": "¿Qué tamaño de contexto usa Ollama por defecto?",
            "a": "Depende de la VRAM: 4k tokens por debajo de 24 GiB, 32k de 24 a 48 GiB y 256k desde 48 GiB (docs.ollama.com/context-length). La referencia del Modelfile indica num_ctx 2048 y la documentación de Aider también describe un valor de 2k, así que las fuentes se contradicen. Ejecuta `ollama ps` para ver el contexto asignado y usa `OLLAMA_CONTEXT_LENGTH` para cambiarlo."
          },
          {
            "q": "¿Debo usar «piensa paso a paso» con modelos locales?",
            "a": "Solo si el modelo no tiene un modo de razonamiento propio y solo si una prueba con tus entradas muestra un beneficio. Los modelos de razonamiento como Qwen3 razonan antes de responder, y Ollama lo expone con la opción `think`. El artículo original de cadena de pensamiento presenta su resultado principal con un modelo de 540 000 millones de parámetros; no supongas el mismo efecto en modelos pequeños."
          },
          {
            "q": "¿Qué ajustes de sampling uso con Qwen3?",
            "a": "Según la ficha de Qwen3: modo de razonamiento temperature 0.6, top_p 0.95, top_k 20, min_p 0; modo sin razonamiento temperature 0.7, top_p 0.8, top_k 20, min_p 0. La ficha desaconseja la decodificación greedy. Consulta la ficha de tu modelo exacto, porque otras familias publican valores distintos."
          },
          {
            "q": "¿Cómo obtengo JSON válido con Ollama?",
            "a": "Pasa un esquema JSON en el campo `format` de `/api/chat` y describe también el esquema en el prompt. La documentación de Ollama recomienda ambas cosas, además de una temperatura baja como 0 para una salida determinista. El esquema solo fija la forma; valida los valores en tu código."
          },
          {
            "q": "¿Cuántos ejemplos few-shot debo usar?",
            "a": "No hay un número fijo. Empieza con dos o tres ejemplos cortos y variados, compara con zero-shot en cinco a diez entradas tuyas y añade más solo si los resultados mejoran. Cada ejemplo consume contexto; comprueba que todo el prompt quepa."
          },
          {
            "q": "¿Puedo usar el mismo prompt en distintos modelos locales?",
            "a": "A menudo, pero no siempre. La plantilla de chat, el comportamiento de razonamiento y los valores de sampling recomendados cambian según la familia de modelos; vuelve a probar con el modelo y la cuantización exactos que ejecutas, y de nuevo tras cada actualización del modelo."
          },
          {
            "q": "¿Es seguro exponer mi servidor de modelos local a la red?",
            "a": "No sin protección. La API local de Ollama no requiere autenticación ([doc de Ollama](https://docs.ollama.com/api/authentication)), y al enlazarlo a 0.0.0.0 cualquiera que alcance el puerto puede usarlo. Mantenlo en localhost o pon delante un cortafuegos o un proxy inverso con autenticación."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Cadena de pensamiento explicada](/es/prompt-engineering/chain-of-thought-prompting) -- Razonamiento estructurado para mejores salidas.",
          "[Fine-tuning de LLMs locales con LoRA](/es/local-llms/fine-tuning-local-llms-lora) -- Cuándo adaptar modelos más allá del prompt engineering.",
          "[RAG local 2026: generación aumentada por recuperación](/es/local-llms/local-rag-2026) -- Añade recuperación de documentos a tus prompts.",
          "[Agentes de IA locales con LangGraph y Ollama](/es/local-llms/local-ai-agents-langgraph-ollama) -- Los agentes usan prompting internamente para elegir herramientas.",
          "[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) -- Configura tu entorno de LLM local.",
          "[Mejores LLMs open source locales 2026](/es/local-llms/top-open-source-models-ollama) -- Elige un modelo para tus necesidades de prompting."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Ollama: autenticación de la API](https://docs.ollama.com/api/authentication) — autenticación de la API — la API local no requiere autenticación.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM, TEMPLATE y valores por defecto de parámetros (verificado con Ollama v0.40.22, publicado el 2026-12-05).",
          "[Ollama context length](https://docs.ollama.com/context-length) — contexto por defecto según VRAM y cómo cambiarlo.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — el campo `format` y los consejos sobre esquemas.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — la opción `think` y `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — valores de sampling con y sin razonamiento, advertencia sobre decodificación greedy.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — valores de sampling recomendados.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — opciones y valores por defecto (la versión b13171 de llama.cpp era la más reciente el 2026-12-11).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — endpoints del servidor local.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — advertencia sobre el límite de contexto de Ollama.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — el artículo original de cadena de pensamiento."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Prompt engineering LLMs locales 2026: plantillas, sampling",
      "description": "Prompt engineering para LLMs locales: plantillas de chat, prompts de sistema, modo de razonamiento, JSON y valores de sampling según la doc de Ollama.",
      "url": "https://www.promptquorum.com/es/local-llms/prompt-engineering-for-local-models",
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
          "name": "Prompt engineering LLM local"
        },
        {
          "@type": "Thing",
          "name": "Plantillas de chat"
        },
        {
          "@type": "Thing",
          "name": "Prompt de sistema en Ollama"
        },
        {
          "@type": "Thing",
          "name": "Salida estructurada con esquema JSON"
        },
        {
          "@type": "Thing",
          "name": "Parámetros de sampling de LLM"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Cómo definir un prompt de sistema en Ollama",
      "inLanguage": "es",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Escribir un Modelfile con instrucción SYSTEM y valores de sampling",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Crear el modelo personalizado",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Ejecutar el modelo personalizado",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Comprobar el contexto asignado y el procesador",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "es",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Por qué un modelo local ignora mi prompt de sistema?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "El mensaje de sistema solo funciona si la plantilla de chat tiene un hueco para él; según la documentación de Ollama, la instrucción `SYSTEM` se usa en la plantilla «if applicable». Comprueba que el modelo sea un modelo de chat ajustado a instrucciones, que el entorno aplique su plantilla y que todo el prompt quepa en el contexto. Los modelos base pueden no seguir instrucciones de chat."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué tamaño de contexto usa Ollama por defecto?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende de la VRAM: 4k tokens por debajo de 24 GiB, 32k de 24 a 48 GiB y 256k desde 48 GiB (docs.ollama.com/context-length). La referencia del Modelfile indica num_ctx 2048 y la documentación de Aider también describe un valor de 2k, así que las fuentes se contradicen. Ejecuta `ollama ps` para ver el contexto asignado y usa `OLLAMA_CONTEXT_LENGTH` para cambiarlo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Debo usar «piensa paso a paso» con modelos locales?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Solo si el modelo no tiene un modo de razonamiento propio y solo si una prueba con tus entradas muestra un beneficio. Los modelos de razonamiento como Qwen3 razonan antes de responder, y Ollama lo expone con la opción `think`. El artículo original de cadena de pensamiento presenta su resultado principal con un modelo de 540 000 millones de parámetros; no supongas el mismo efecto en modelos pequeños."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué ajustes de sampling uso con Qwen3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Según la ficha de Qwen3: modo de razonamiento temperature 0.6, top_p 0.95, top_k 20, min_p 0; modo sin razonamiento temperature 0.7, top_p 0.8, top_k 20, min_p 0. La ficha desaconseja la decodificación greedy. Consulta la ficha de tu modelo exacto, porque otras familias publican valores distintos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo obtengo JSON válido con Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pasa un esquema JSON en el campo `format` de `/api/chat` y describe también el esquema en el prompt. La documentación de Ollama recomienda ambas cosas, además de una temperatura baja como 0 para una salida determinista. El esquema solo fija la forma; valida los valores en tu código."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuántos ejemplos few-shot debo usar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No hay un número fijo. Empieza con dos o tres ejemplos cortos y variados, compara con zero-shot en cinco a diez entradas tuyas y añade más solo si los resultados mejoran. Cada ejemplo consume contexto; comprueba que todo el prompt quepa."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo usar el mismo prompt en distintos modelos locales?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A menudo, pero no siempre. La plantilla de chat, el comportamiento de razonamiento y los valores de sampling recomendados cambian según la familia de modelos; vuelve a probar con el modelo y la cuantización exactos que ejecutas, y de nuevo tras cada actualización del modelo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es seguro exponer mi servidor de modelos local a la red?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No sin protección. La API local de Ollama no requiere autenticación ([doc de Ollama](https://docs.ollama.com/api/authentication)), y al enlazarlo a 0.0.0.0 cualquiera que alcance el puerto puede usarlo. Mantenlo en localhost o pon delante un cortafuegos o un proxy inverso con autenticación."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "es",
      "name": "Lista de comprobación de prompt engineering para LLMs locales",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Consultar la ficha del modelo",
          "description": "Leer la plantilla de chat, el modo de razonamiento y los valores de sampling recomendados de tu modelo exacto."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Fijar el tamaño de contexto",
          "description": "Confirmar el contexto asignado con `ollama ps` y aumentarlo para prompts largos."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Restringir el formato de salida",
          "description": "Pasar un esquema JSON (Ollama `format`, llama.cpp `--json-schema`) y validar el resultado."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Probar con tus propias entradas",
          "description": "Cambiar una variable cada vez y comparar versiones con cinco a diez entradas reales."
        }
      ]
    }
  },
  pt: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-pt.webp",
    "title": "Prompt engineering LLMs locais 2026: templates, sampling",
    "seoTitle": "Prompt engineering LLMs locais 2026: templates, sampling",
    "intro": "Modelos locais diferem das APIs em nuvem de um jeito que um prompt não consegue esconder: você controla o template de chat, o tamanho do contexto e os ajustes de amostragem, e cada família de modelos documenta seus próprios valores recomendados. Este guia mostra o que configurar no Ollama, no llama.cpp e no LM Studio, como lidar com modelos de raciocínio, como obter saída estruturada e como testar um prompt com seus próprios exemplos.",
    "metaDescription": "Prompt engineering para LLMs locais: templates de chat, prompts de sistema, modo de raciocínio, saída JSON e sampling segundo a doc do Ollama.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**Um modelo local responde bem quando o ambiente aplica o template de chat correto, a janela de contexto comporta o prompt inteiro e os valores de sampling seguem o model card. A redação do prompt vem depois desses três ajustes.**",
    "audience": "Pessoas que executam LLMs locais com Ollama, llama.cpp ou LM Studio",
    "readTime": "9 min de leitura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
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
        "label": "API em nuvem vs ambiente local",
        "anchor": "#differences"
      },
      {
        "label": "A cadeia de raciocínio ainda ajuda?",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "Saída estruturada (JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "Prompts de sistema e templates de chat",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "Valores de sampling",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Exemplos few-shot",
        "anchor": "#few-shot"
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
        "items": [
          "Leia primeiro o model card: ele informa o template de chat, se o modelo tem modo de raciocínio e os valores de sampling recomendados pelos autores (o Qwen3, por exemplo, indica temperature 0.6, top_p 0.95, top_k 20 no modo de raciocínio).",
          "Deixe o ambiente aplicar o template de chat. Ollama, LM Studio e llama.cpp o leem do modelo; não cole tokens especiais à mão nos prompts.",
          "Defina o tamanho do contexto de propósito. O Ollama escolhe um padrão conforme a sua VRAM, e um prompt longo com exemplos pode ultrapassá-lo; confira o tamanho alocado com `ollama ps`.",
          "Para JSON, passe um esquema no campo `format` do Ollama, descreva o esquema também no prompt e use temperatura baixa.",
          "Use exemplos e cadeia de raciocínio apenas quando um teste com suas próprias entradas mostrar benefício. Modelos de raciocínio já raciocinam antes de responder."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O prompt engineering local começa pelos ajustes do ambiente (template de chat, tamanho do contexto, valores de sampling do model card) e só depois pela redação, pelos exemplos e pelas instruções de raciocínio."
          },
          {
            "type": "plain-terms",
            "text": "Em termos simples: um modelo local é tão bom quanto seus ajustes. Configure primeiro o template, a memória e os controles, depois refine o texto do prompt e teste com seus próprios exemplos."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "Fatos rápidos",
        "items": [
          "**Padrões de sampling do Ollama (referência do Modelfile):** temperature 0.8, top_k 40, top_p 0.9, min_p 0.0, repeat_penalty 1.0 (desativado), num_predict -1.",
          "**Contexto padrão do Ollama (doc de tamanho de contexto):** 4k tokens abaixo de 24 GiB de VRAM, 32k de 24 a 48 GiB, 256k a partir de 48 GiB. A referência do Modelfile ainda lista num_ctx 2048; confirme o valor real com `ollama ps`.",
          "**Model card do Qwen3:** modo de raciocínio temperature 0.6, top_p 0.95, top_k 20, min_p 0; modo sem raciocínio 0.7, 0.8, 20, 0. O card desaconselha a decodificação greedy.",
          "**Model card do Qwen3-Coder-30B-A3B-Instruct:** temperature 0.7, top_p 0.8, top_k 20, repetition_penalty 1.05.",
          "**Padrões do llama-cli (llama.cpp):** temperature 0.80, top_k 40, top_p 0.95, repeat penalty 1.00; o template de chat é lido dos metadados do modelo e `--json-schema` restringe a saída.",
          "**Fonte sobre cadeia de raciocínio:** Wei et al. (2022) relatam o resultado principal em um modelo de 540 bilhões de parâmetros; o efeito em um modelo local pequeno deve ser testado, não presumido."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "Em que um ambiente local difere de uma API em nuvem?",
        "rows": [
          {
            "Aspecto": "Janela de contexto",
            "API em nuvem": "Definida pelo provedor",
            "Ambiente local": "Você define; custa memória",
            "O que fazer": "Defina e confira com `ollama ps`"
          },
          {
            "Aspecto": "Template de chat",
            "API em nuvem": "Aplicado pela API",
            "Ambiente local": "Lido dos metadados do modelo",
            "O que fazer": "Sem tokens especiais à mão"
          },
          {
            "Aspecto": "Sampling",
            "API em nuvem": "Padrões do provedor",
            "Ambiente local": "Varia por ferramenta",
            "O que fazer": "Parta do model card"
          },
          {
            "Aspecto": "Modo de raciocínio",
            "API em nuvem": "Definido pelo provedor",
            "Ambiente local": "Depende do modelo",
            "O que fazer": "Use `think` quando houver suporte"
          },
          {
            "Aspecto": "Saída estruturada",
            "API em nuvem": "Recurso do provedor",
            "Ambiente local": "`format` (Ollama), `--json-schema`",
            "O que fazer": "Passe um esquema e valide"
          },
          {
            "Aspecto": "Prompt de sistema",
            "API em nuvem": "Campo da requisição",
            "Ambiente local": "Modelfile ou mensagem `system`",
            "O que fazer": "Curto e específico"
          }
        ],
        "columns": [
          "Aspecto",
          "API em nuvem",
          "Ambiente local",
          "O que fazer"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "A cadeia de raciocínio ainda ajuda modelos locais?",
        "content": [
          "**Depende de o modelo já raciocinar sozinho.** Modelos com modo de raciocínio, como o Qwen3, produzem o raciocínio antes da resposta; o Ollama o expõe pela opção `think` e o devolve em `message.thinking`. Para eles, acrescentar “pense passo a passo” em geral só repete o que o modelo já faz.",
          "Em modelos sem modo de raciocínio, pedir etapas antes da resposta final pode ajudar em aritmética e perguntas de vários passos. O artigo original sobre cadeia de raciocínio (Wei et al., 2022) relata o resultado principal em um modelo de 540 bilhões de parâmetros; teste o efeito no seu modelo e nas suas entradas antes de confiar nele.",
          "Peça a resposta final em uma linha própria (por exemplo “Final answer:”) para que um script possa extraí-la, e execute as mesmas cinco a dez perguntas com e sem a instrução. Veja como agentes raciocinam para escolher ferramentas em [agentes de IA locais com LangGraph e Ollama](/pt/local-llms/local-ai-agents-langgraph-ollama)."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "Sugestão: mantenha o raciocínio ligado para raciocínio de vários passos e planejamento, e desligue (`\"think\": false`) para extração ou formatação simples, em que o texto de raciocínio só alonga a resposta."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "Como obter JSON confiável de um modelo local?",
        "content": [
          "**Passe um esquema JSON no campo `format` do Ollama em vez de apenas pedir JSON no prompt.** A documentação do Ollama diz que um esquema em `format` restringe a resposta a essa estrutura e recomenda também passar o esquema como string no prompt para orientar o modelo, além de temperatura baixa, como 0, para saída mais determinística.",
          "O llama.cpp oferece a mesma ideia com `--json-schema` no llama-cli, e o LM Studio lista saída estruturada em sua documentação para desenvolvedores. Verifique se seu modelo, versão e endpoint dão suporte. Para pipelines de recuperação com extração estruturada, veja [RAG local](/pt/local-llms/local-rag-2026).",
          "Um esquema fixa o formato da resposta, não a correção dos valores. Valide o conteúdo no seu próprio código."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Sem esquema, um modelo pode envolver o JSON em texto ou em um bloco Markdown. Frases como “responda apenas com JSON” reduzem isso, mas não o impõem."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "Como definir prompts de sistema e templates no Ollama, LM Studio e llama.cpp?",
        "content": [
          "**O prompt de sistema entra no template de chat do modelo, e o ambiente aplica esse template para você.** A documentação do Ollama diz que a instrução `SYSTEM` “specifies the system message to be used in the template, if applicable”; um template sem espaço para sistema pode ignorá-la.",
          "Ollama: salve o Modelfile abaixo, execute `ollama create py-helper -f Modelfile` e depois `ollama run py-helper`. Em chamadas de API, envie o prompt de sistema como mensagem com papel `system`.",
          "llama.cpp: `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"` define o prompt de sistema “if applicable, depending on chat template”. O template é lido dos metadados do modelo e `--chat-template` o substitui.",
          "LM Studio: use o campo de prompt de sistema nas configurações do chat, ou envie uma mensagem `system` ao servidor compatível com OpenAI (a documentação usa `http://localhost:1234/v1` nos exemplos). A compatibilidade vale para os endpoints suportados; teste as chamadas de que você depende."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "Aviso: se você definir `OLLAMA_HOST=0.0.0.0` ou expuser a porta de outra forma, qualquer pessoa que a alcance poderá usar seu modelo. A API local do Ollama não exige autenticação ([doc do Ollama](https://docs.ollama.com/api/authentication)); use firewall ou um proxy reverso com autenticação e trate outros servidores locais do mesmo modo, salvo se a documentação deles disser o contrário."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "Quais valores de sampling usar em modelos locais?",
        "content": [
          "**Comece pelos valores do model card e altere um ajuste por vez.** Ollama e llama.cpp trazem padrões diferentes (tabela abaixo), então o mesmo modelo pode se comportar de forma distinta em cada ferramenta.",
          "O Qwen3 documenta valores separados para os modos com e sem raciocínio e diz para não usar decodificação greedy, que segundo o card “can lead to performance degradation and endless repetitions”. O card do Qwen3-Coder-30B-A3B-Instruct lista temperature 0.7, top_p 0.8, top_k 20 e repetition_penalty 1.05.",
          "Uma temperatura menor deixa a saída mais repetível, mas um card que alerta contra decodificação greedy vale mais que uma regra genérica como “use 0 para fatos”. A doc de saídas estruturadas do Ollama sugere 0 apenas para JSON determinístico."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "Nota: repeat_penalty é 1.0 (desativado) na referência do Modelfile do Ollama. Conselhos antigos de usar 1.1 são uma mudança que você mesmo faz, e só se o model card ou seus testes a sustentarem."
          }
        ],
        "rows": [
          {
            "Ajuste": "temperature",
            "Padrão do Ollama": "0.8",
            "Padrão do llama.cpp": "0.80",
            "Card Qwen3 (racioc. / sem)": "0.6 / 0.7"
          },
          {
            "Ajuste": "top_p",
            "Padrão do Ollama": "0.9",
            "Padrão do llama.cpp": "0.95",
            "Card Qwen3 (racioc. / sem)": "0.95 / 0.8"
          },
          {
            "Ajuste": "top_k",
            "Padrão do Ollama": "40",
            "Padrão do llama.cpp": "40",
            "Card Qwen3 (racioc. / sem)": "20 / 20"
          },
          {
            "Ajuste": "repeat penalty",
            "Padrão do Ollama": "1.0 (off)",
            "Padrão do llama.cpp": "1.00 (off)",
            "Card Qwen3 (racioc. / sem)": "não informado"
          }
        ],
        "columns": [
          "Ajuste",
          "Padrão do Ollama",
          "Padrão do llama.cpp",
          "Card Qwen3 (racioc. / sem)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "Quando os exemplos few-shot ajudam?",
        "content": [
          "**Exemplos ajudam mais quando o formato de saída ou o conjunto de rótulos é incomum, e eles custam contexto.** Poucos exemplos curtos e variados (um caso fácil, um difícil, um limite) mostram um formato melhor que uma descrição longa. Não há número fixo que sirva a todo modelo: comece com dois ou três e compare com zero-shot nas suas próprias entradas de teste.",
          "Cada exemplo consome contexto. A documentação do Aider sobre o Ollama avisa que o Ollama descarta, sem aviso, o que passa do limite de contexto; confira o tamanho alocado com `ollama ps` e aumente-o com `OLLAMA_CONTEXT_LENGTH` se o prompt for longo."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "Dica: varie os exemplos (um fácil, um difícil, um limite) em vez de usar três parecidos, e mantenha a redação dos rótulos idêntica em todos."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Quais são os erros comuns de prompt engineering com modelos locais?",
        "items": [
          "**Usar o mesmo conjunto de valores de sampling para todos os modelos.** Ollama, llama.cpp e cada model card diferem; leia o card.",
          "**Deixar o contexto no padrão em prompts longos.** O padrão do Ollama depende da VRAM; confira com `ollama ps` e defina `OLLAMA_CONTEXT_LENGTH` quando necessário.",
          "**Escrever à mão os tokens do template de chat.** Deixe o ambiente aplicar o template; substitua-o apenas com `--chat-template` ou um `TEMPLATE` de Modelfile se você conhecer o formato do modelo.",
          "**Pedir JSON só em texto.** Use o esquema `format` (Ollama) ou `--json-schema` (llama.cpp) e valide o resultado.",
          "**Mudar várias coisas de uma vez.** Altere uma variável (redação, exemplos, temperatura, raciocínio) e execute de novo as mesmas entradas de teste."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "Montagem do teste: reúna de cinco a dez entradas reais suas, guarde cada versão do prompt junto com as saídas e compare as versões nessas entradas. Esta página não executou benchmark próprio e, por isso, não afirma ganhos de precisão."
          }
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes sobre prompting de LLMs locais",
        "faqs": [
          {
            "q": "Por que um modelo local ignora meu prompt de sistema?",
            "a": "A mensagem de sistema só funciona se o template de chat tiver um espaço para ela; segundo a documentação do Ollama, a instrução `SYSTEM` é usada no template “if applicable”. Verifique se o modelo é um modelo de chat ajustado a instruções, se o ambiente aplica seu template e se o prompt inteiro cabe no contexto. Modelos base podem não seguir instruções de chat."
          },
          {
            "q": "Qual tamanho de contexto o Ollama usa por padrão?",
            "a": "Depende da VRAM: 4k tokens abaixo de 24 GiB, 32k de 24 a 48 GiB e 256k a partir de 48 GiB (docs.ollama.com/context-length). A referência do Modelfile lista num_ctx 2048 e a documentação do Aider também descreve um padrão de 2k, então as fontes divergem. Execute `ollama ps` para ver o contexto alocado e use `OLLAMA_CONTEXT_LENGTH` para alterá-lo."
          },
          {
            "q": "Devo usar “pense passo a passo” com modelos locais?",
            "a": "Só se o modelo não tiver modo de raciocínio próprio e só se um teste com suas entradas mostrar benefício. Modelos de raciocínio como o Qwen3 raciocinam antes de responder, e o Ollama expõe isso com a opção `think`. O artigo original sobre cadeia de raciocínio relata o resultado principal em um modelo de 540 bilhões de parâmetros; não presuma o mesmo efeito em modelos pequenos."
          },
          {
            "q": "Quais ajustes de sampling usar com o Qwen3?",
            "a": "Segundo o model card do Qwen3: modo de raciocínio temperature 0.6, top_p 0.95, top_k 20, min_p 0; modo sem raciocínio temperature 0.7, top_p 0.8, top_k 20, min_p 0. O card desaconselha a decodificação greedy. Consulte o card do seu modelo exato, pois outras famílias publicam valores diferentes."
          },
          {
            "q": "Como obter JSON válido do Ollama?",
            "a": "Passe um esquema JSON no campo `format` de `/api/chat` e descreva o esquema também no prompt. A documentação do Ollama recomenda ambos, além de temperatura baixa, como 0, para saída determinística. O esquema fixa apenas o formato; valide os valores no seu código."
          },
          {
            "q": "Quantos exemplos few-shot devo usar?",
            "a": "Não há número fixo. Comece com dois ou três exemplos curtos e variados, compare com zero-shot em cinco a dez entradas suas e acrescente mais só se os resultados melhorarem. Cada exemplo consome contexto; confira se o prompt inteiro cabe."
          },
          {
            "q": "Posso usar o mesmo prompt em modelos locais diferentes?",
            "a": "Muitas vezes, mas nem sempre. Template de chat, comportamento de raciocínio e valores de sampling recomendados variam conforme a família do modelo; teste de novo no modelo e na quantização exatos que você executa, e outra vez após cada atualização do modelo."
          },
          {
            "q": "É seguro expor meu servidor de modelo local à rede?",
            "a": "Não sem proteção. A API local do Ollama não exige autenticação ([doc do Ollama](https://docs.ollama.com/api/authentication)), e ao vinculá-lo a 0.0.0.0 qualquer pessoa que alcance a porta pode usá-lo. Mantenha-o em localhost ou coloque na frente um firewall ou um proxy reverso com autenticação."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Cadeia de raciocínio explicada](/pt/prompt-engineering/chain-of-thought-prompting) -- Raciocínio estruturado para saídas melhores.",
          "[Fine-tuning de LLMs locais com LoRA](/pt/local-llms/fine-tuning-local-llms-lora) -- Quando adaptar modelos além do prompt engineering.",
          "[RAG local 2026: geração aumentada por recuperação](/pt/local-llms/local-rag-2026) -- Adicione recuperação de documentos aos seus prompts.",
          "[Agentes de IA locais com LangGraph e Ollama](/pt/local-llms/local-ai-agents-langgraph-ollama) -- Agentes usam prompting internamente para escolher ferramentas.",
          "[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) -- Configure seu ambiente de LLM local.",
          "[Melhores LLMs open source locais 2026](/pt/local-llms/top-open-source-models-ollama) -- Escolha um modelo para suas necessidades de prompting."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Ollama: autenticação da API](https://docs.ollama.com/api/authentication) — autenticação da API — a API local não exige autenticação.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM, TEMPLATE e padrões de parâmetros (verificado com o Ollama v0.40.22, lançado em 2026-12-05).",
          "[Ollama context length](https://docs.ollama.com/context-length) — contexto padrão por VRAM e como alterá-lo.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — o campo `format` e as dicas sobre esquemas.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — a opção `think` e `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — valores de sampling com e sem raciocínio, alerta sobre decodificação greedy.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — valores de sampling recomendados.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — opções e padrões (a build b13171 do llama.cpp era a versão mais recente em 2026-12-11).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — endpoints do servidor local.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — aviso sobre o limite de contexto do Ollama.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — o artigo original sobre cadeia de raciocínio."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Prompt engineering LLMs locais 2026: templates, sampling",
      "description": "Prompt engineering para LLMs locais: templates de chat, prompts de sistema, modo de raciocínio, saída JSON e sampling segundo a doc do Ollama.",
      "url": "https://www.promptquorum.com/pt/local-llms/prompt-engineering-for-local-models",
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
          "name": "Prompt engineering LLM local"
        },
        {
          "@type": "Thing",
          "name": "Templates de chat"
        },
        {
          "@type": "Thing",
          "name": "Prompt de sistema no Ollama"
        },
        {
          "@type": "Thing",
          "name": "Saída estruturada com esquema JSON"
        },
        {
          "@type": "Thing",
          "name": "Parâmetros de sampling de LLM"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Como definir um prompt de sistema no Ollama",
      "inLanguage": "pt-BR",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Escrever um Modelfile com instrução SYSTEM e valores de sampling",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Criar o modelo personalizado",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Executar o modelo personalizado",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Conferir o contexto alocado e o processador",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Por que um modelo local ignora meu prompt de sistema?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A mensagem de sistema só funciona se o template de chat tiver um espaço para ela; segundo a documentação do Ollama, a instrução `SYSTEM` é usada no template “if applicable”. Verifique se o modelo é um modelo de chat ajustado a instruções, se o ambiente aplica seu template e se o prompt inteiro cabe no contexto. Modelos base podem não seguir instruções de chat."
          }
        },
        {
          "@type": "Question",
          "name": "Qual tamanho de contexto o Ollama usa por padrão?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende da VRAM: 4k tokens abaixo de 24 GiB, 32k de 24 a 48 GiB e 256k a partir de 48 GiB (docs.ollama.com/context-length). A referência do Modelfile lista num_ctx 2048 e a documentação do Aider também descreve um padrão de 2k, então as fontes divergem. Execute `ollama ps` para ver o contexto alocado e use `OLLAMA_CONTEXT_LENGTH` para alterá-lo."
          }
        },
        {
          "@type": "Question",
          "name": "Devo usar “pense passo a passo” com modelos locais?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Só se o modelo não tiver modo de raciocínio próprio e só se um teste com suas entradas mostrar benefício. Modelos de raciocínio como o Qwen3 raciocinam antes de responder, e o Ollama expõe isso com a opção `think`. O artigo original sobre cadeia de raciocínio relata o resultado principal em um modelo de 540 bilhões de parâmetros; não presuma o mesmo efeito em modelos pequenos."
          }
        },
        {
          "@type": "Question",
          "name": "Quais ajustes de sampling usar com o Qwen3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Segundo o model card do Qwen3: modo de raciocínio temperature 0.6, top_p 0.95, top_k 20, min_p 0; modo sem raciocínio temperature 0.7, top_p 0.8, top_k 20, min_p 0. O card desaconselha a decodificação greedy. Consulte o card do seu modelo exato, pois outras famílias publicam valores diferentes."
          }
        },
        {
          "@type": "Question",
          "name": "Como obter JSON válido do Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Passe um esquema JSON no campo `format` de `/api/chat` e descreva o esquema também no prompt. A documentação do Ollama recomenda ambos, além de temperatura baixa, como 0, para saída determinística. O esquema fixa apenas o formato; valide os valores no seu código."
          }
        },
        {
          "@type": "Question",
          "name": "Quantos exemplos few-shot devo usar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não há número fixo. Comece com dois ou três exemplos curtos e variados, compare com zero-shot em cinco a dez entradas suas e acrescente mais só se os resultados melhorarem. Cada exemplo consome contexto; confira se o prompt inteiro cabe."
          }
        },
        {
          "@type": "Question",
          "name": "Posso usar o mesmo prompt em modelos locais diferentes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Muitas vezes, mas nem sempre. Template de chat, comportamento de raciocínio e valores de sampling recomendados variam conforme a família do modelo; teste de novo no modelo e na quantização exatos que você executa, e outra vez após cada atualização do modelo."
          }
        },
        {
          "@type": "Question",
          "name": "É seguro expor meu servidor de modelo local à rede?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não sem proteção. A API local do Ollama não exige autenticação ([doc do Ollama](https://docs.ollama.com/api/authentication)), e ao vinculá-lo a 0.0.0.0 qualquer pessoa que alcance a porta pode usá-lo. Mantenha-o em localhost ou coloque na frente um firewall ou um proxy reverso com autenticação."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "pt-BR",
      "name": "Checklist de prompt engineering para LLMs locais",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Consultar o model card",
          "description": "Ler o template de chat, o modo de raciocínio e os valores de sampling recomendados do seu modelo exato."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Definir o tamanho do contexto",
          "description": "Confirmar o contexto alocado com `ollama ps` e aumentá-lo para prompts longos."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Restringir o formato de saída",
          "description": "Passar um esquema JSON (Ollama `format`, llama.cpp `--json-schema`) e validar o resultado."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Testar com suas próprias entradas",
          "description": "Alterar uma variável por vez e comparar versões em cinco a dez entradas reais."
        }
      ]
    }
  },
  ar: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-ar.webp",
    "title": "هندسة الأوامر للنماذج المحلية 2026: القوالب والعينات",
    "seoTitle": "هندسة الأوامر للنماذج المحلية 2026: القوالب والعينات",
    "intro": "تختلف النماذج المحلية عن واجهات السحابة بطريقة لا يستطيع الأمر (prompt) إخفاءها: أنت تتحكم في قالب المحادثة وحجم السياق وإعدادات أخذ العينات، وكل عائلة نماذج توثّق قيمها الموصى بها. يوضح هذا الدليل ما تضبطه في Ollama وllama.cpp وLM Studio، وكيف تتعامل مع نماذج التفكير، وكيف تحصل على مخرجات منظّمة، وكيف تختبر الأمر على أمثلتك الخاصة.",
    "metaDescription": "هندسة الأوامر للنماذج المحلية: قوالب المحادثة وأوامر النظام ووضع التفكير ومخرجات JSON وقيم أخذ العينات وفق وثائق Ollama وبطاقات النماذج.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**يجيب النموذج المحلي جيدًا عندما تطبّق بيئة التشغيل قالب المحادثة الصحيح، وتتسع نافذة السياق للأمر كاملًا، وتطابق قيم أخذ العينات بطاقة النموذج. صياغة الأمر تأتي بعد هذه الإعدادات الثلاثة.**",
    "audience": "من يشغّلون نماذج LLM محلية عبر Ollama أو llama.cpp أو LM Studio",
    "readTime": "9 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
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
        "label": "واجهة السحابة مقابل البيئة المحلية",
        "anchor": "#differences"
      },
      {
        "label": "هل ما زالت سلسلة التفكير مفيدة؟",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "المخرجات المنظّمة (JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "أوامر النظام وقوالب المحادثة",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "قيم أخذ العينات",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "أمثلة few-shot",
        "anchor": "#few-shot"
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
        "items": [
          "اقرأ بطاقة النموذج أولًا: فهي تذكر قالب المحادثة وما إذا كان للنموذج وضع تفكير وقيم أخذ العينات التي يوصي بها مؤلفوه (تذكر Qwen3 مثلًا temperature 0.6 وtop_p 0.95 وtop_k 20 في وضع التفكير).",
          "اترك بيئة التشغيل تطبّق قالب المحادثة. يقرؤه Ollama وLM Studio وllama.cpp من النموذج؛ لا تدرج رموزًا خاصة يدويًا في الأوامر.",
          "حدّد حجم السياق عن قصد. يختار Ollama قيمة افتراضية بحسب VRAM، وقد يتجاوزها أمر طويل مع أمثلة؛ تحقق من الحجم المخصص بـ `ollama ps`.",
          "لمخرجات JSON، مرّر مخططًا في حقل `format` في Ollama، ووصف المخطط أيضًا في الأمر، واستخدم درجة حرارة منخفضة.",
          "أضف الأمثلة وسلسلة التفكير فقط عندما يُظهر اختبار على مدخلاتك فائدة. نماذج التفكير تفكّر أصلًا قبل أن تجيب."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "تبدأ هندسة الأوامر للنماذج المحلية بإعدادات بيئة التشغيل (قالب المحادثة وحجم السياق وقيم أخذ العينات من بطاقة النموذج) ثم تأتي الصياغة والأمثلة وتعليمات التفكير."
          },
          {
            "type": "plain-terms",
            "text": "ببساطة: جودة النموذج المحلي تعتمد على إعداداته. اضبط القالب والذاكرة ومفاتيح التحكم أولًا، ثم حسّن نص الأمر واختبره على أمثلتك الخاصة."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "حقائق سريعة",
        "items": [
          "**القيم الافتراضية لأخذ العينات في Ollama (مرجع Modelfile):** temperature 0.8 وtop_k 40 وtop_p 0.9 وmin_p 0.0 وrepeat_penalty 1.0 (معطّل) وnum_predict -1.",
          "**السياق الافتراضي في Ollama (وثائق طول السياق):** 4k رمز تحت 24 GiB من VRAM، و32k من 24 إلى 48 GiB، و256k من 48 GiB. ما زال مرجع Modelfile يذكر num_ctx 2048، فتحقق من القيمة الفعلية بـ `ollama ps`.",
          "**بطاقة Qwen3:** وضع التفكير temperature 0.6 وtop_p 0.95 وtop_k 20 وmin_p 0؛ وضع عدم التفكير 0.7 و0.8 و20 و0. تنصح البطاقة بعدم استخدام الفك الجشع (greedy decoding).",
          "**بطاقة Qwen3-Coder-30B-A3B-Instruct:** temperature 0.7 وtop_p 0.8 وtop_k 20 وrepetition_penalty 1.05.",
          "**القيم الافتراضية لـ llama-cli في llama.cpp:** temperature 0.80 وtop_k 40 وtop_p 0.95 وrepeat penalty 1.00؛ يُقرأ قالب المحادثة من بيانات النموذج الوصفية ويقيّد `--json-schema` المخرجات.",
          "**مصدر سلسلة التفكير:** يعرض Wei وآخرون (2022) نتيجتهم الرئيسية على نموذج بحجم 540 مليار معامل؛ أثرها على نموذج محلي صغير أمر يجب اختباره لا افتراضه."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "بمَ تختلف بيئة التشغيل المحلية عن واجهة السحابة؟",
        "rows": [
          {
            "الجانب": "نافذة السياق",
            "واجهة السحابة": "يحددها المزوّد",
            "البيئة المحلية": "تحددها أنت؛ تكلّف ذاكرة",
            "ما تفعله": "حدّدها وتحقق بـ `ollama ps`"
          },
          {
            "الجانب": "قالب المحادثة",
            "واجهة السحابة": "تطبّقه الواجهة",
            "البيئة المحلية": "يُقرأ من بيانات النموذج",
            "ما تفعله": "لا رموز خاصة يدويًا"
          },
          {
            "الجانب": "أخذ العينات",
            "واجهة السحابة": "قيم المزوّد",
            "البيئة المحلية": "تختلف حسب الأداة",
            "ما تفعله": "ابدأ من بطاقة النموذج"
          },
          {
            "الجانب": "وضع التفكير",
            "واجهة السحابة": "يحدده المزوّد",
            "البيئة المحلية": "يعتمد على النموذج",
            "ما تفعله": "استخدم `think` حيث يُدعم"
          },
          {
            "الجانب": "المخرجات المنظّمة",
            "واجهة السحابة": "ميزة لدى المزوّد",
            "البيئة المحلية": "`format` (Ollama) و`--json-schema`",
            "ما تفعله": "مرّر مخططًا ثم تحقق"
          },
          {
            "الجانب": "أمر النظام",
            "واجهة السحابة": "حقل في الطلب",
            "البيئة المحلية": "Modelfile أو رسالة `system`",
            "ما تفعله": "اجعله قصيرًا ومحددًا"
          }
        ],
        "columns": [
          "الجانب",
          "واجهة السحابة",
          "البيئة المحلية",
          "ما تفعله"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "هل ما زالت سلسلة التفكير تفيد النماذج المحلية؟",
        "content": [
          "**يعتمد ذلك على ما إذا كان النموذج يفكّر بنفسه أصلًا.** النماذج ذات وضع التفكير، مثل Qwen3، تنتج استدلالًا قبل الإجابة؛ ويعرضه Ollama عبر الخيار `think` ويعيده في `message.thinking`. وبالنسبة لها، فإن إضافة «فكّر خطوة بخطوة» تكرّر في الغالب ما يفعله النموذج أصلًا.",
          "في النماذج التي بلا وضع تفكير، قد يفيد طلب الخطوات قبل الإجابة النهائية في الحساب والأسئلة متعددة الخطوات. تعرض ورقة سلسلة التفكير الأصلية (Wei وآخرون، 2022) نتيجتها الرئيسية على نموذج بحجم 540 مليار معامل، فاختبر الأثر على نموذجك ومدخلاتك قبل الاعتماد عليه.",
          "اطلب الإجابة النهائية في سطر مستقل (مثل «Final answer:») ليتمكن سكربت من استخراجها، ونفّذ الأسئلة نفسها (خمسة إلى عشرة) مع التعليمة وبدونها. لمعرفة كيف تستدل الوكلاء لاختيار الأدوات راجع [وكلاء الذكاء الاصطناعي المحليون مع LangGraph وOllama](/ar/local-llms/local-ai-agents-langgraph-ollama)."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "اقتراح: أبقِ التفكير مفعّلًا للاستدلال متعدد الخطوات والتخطيط، وعطّله (`\"think\": false`) للاستخراج أو التنسيق البسيط حيث لا يضيف نص الاستدلال سوى الطول."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "كيف تحصل على JSON موثوق من نموذج محلي؟",
        "content": [
          "**مرّر مخطط JSON في حقل `format` في Ollama بدلًا من طلب JSON في الأمر فقط.** تذكر وثائق Ollama أن المخطط في `format` يقيّد الإجابة بتلك البنية، وتوصي بتمرير المخطط أيضًا كنص في الأمر لتوجيه النموذج، مع درجة حرارة منخفضة مثل 0 لمخرجات أكثر حتمية.",
          "يوفّر llama.cpp الفكرة نفسها عبر `--json-schema` في llama-cli، ويذكر LM Studio المخرجات المنظّمة في وثائق المطورين. تحقق من أن نموذجك وإصدارك ونقطة النهاية تدعمها. لخطوط الاسترجاع التي تحتاج استخراجًا منظّمًا راجع [RAG المحلي](/ar/local-llms/local-rag-2026).",
          "المخطط يثبّت شكل الإجابة لا صحة قيمها. تحقق من المحتوى في شيفرتك أنت."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "بدون مخطط قد يغلّف النموذج JSON بنص أو بكتلة Markdown. عبارات مثل «أجب بـ JSON فقط» تقلل ذلك لكنها لا تفرضه."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "كيف تضبط أوامر النظام والقوالب في Ollama وLM Studio وllama.cpp؟",
        "content": [
          "**يوضع أمر النظام في قالب المحادثة الخاص بالنموذج، وتطبّق بيئة التشغيل هذا القالب نيابةً عنك.** تقول وثائق Ollama إن تعليمة `SYSTEM` «specifies the system message to be used in the template, if applicable»؛ لذا قد يتجاهلها قالب لا يتضمن موضعًا لرسالة النظام.",
          "Ollama: احفظ ملف Modelfile أدناه ونفّذ `ollama create py-helper -f Modelfile` ثم `ollama run py-helper`. في استدعاءات API أرسل أمر النظام كرسالة بدور `system`.",
          "llama.cpp: الأمر `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"` يضبط أمر النظام «if applicable, depending on chat template». يُقرأ القالب من بيانات النموذج الوصفية ويتجاوزه `--chat-template`.",
          "LM Studio: استخدم حقل أمر النظام في إعدادات المحادثة، أو أرسل رسالة `system` إلى خادمه المتوافق مع OpenAI (تستخدم وثائقه `http://localhost:1234/v1` في الأمثلة). التوافق يشمل نقاط النهاية المدعومة، فاختبر الاستدعاءات التي تعتمد عليها."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "تحذير: إذا ضبطت `OLLAMA_HOST=0.0.0.0` أو عرّضت المنفذ بأي طريقة أخرى، فيمكن لأي شخص يصل إليه استخدام نموذجك. لا تتطلب واجهة Ollama المحلية مصادقة ([وثائق Ollama](https://docs.ollama.com/api/authentication))؛ استخدم جدارًا ناريًا أو وكيلًا عكسيًا يتطلب مصادقة، وعامل الخوادم المحلية الأخرى بالطريقة نفسها ما لم تقل وثائقها خلاف ذلك."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "ما قيم أخذ العينات التي تستخدمها مع النماذج المحلية؟",
        "content": [
          "**ابدأ بقيم بطاقة النموذج وغيّر إعدادًا واحدًا في كل مرة.** يأتي Ollama وllama.cpp بقيم افتراضية مختلفة (الجدول أدناه)، لذا قد يتصرف النموذج نفسه بشكل مختلف في كل أداة.",
          "توثّق Qwen3 قيمًا منفصلة لوضعي التفكير وعدمه وتنصح بعدم استخدام الفك الجشع، الذي تقول البطاقة إنه «can lead to performance degradation and endless repetitions». وتذكر بطاقة Qwen3-Coder-30B-A3B-Instruct القيم temperature 0.7 وtop_p 0.8 وtop_k 20 وrepetition_penalty 1.05.",
          "درجة الحرارة الأقل تجعل المخرجات أكثر تكرارًا للنتيجة نفسها، لكن بطاقة تحذّر من الفك الجشع تتقدّم على قاعدة عامة مثل «استخدم 0 للحقائق». وتقترح وثائق Ollama للمخرجات المنظّمة القيمة 0 لـ JSON الحتمي فقط."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "ملاحظة: قيمة repeat_penalty هي 1.0 (معطّل) في مرجع Modelfile لدى Ollama. النصائح القديمة باستخدام 1.1 تغيير تجريه بنفسك، وفقط إذا دعمته بطاقة النموذج أو اختباراتك."
          }
        ],
        "rows": [
          {
            "الإعداد": "temperature",
            "افتراضي Ollama": "0.8",
            "افتراضي llama.cpp": "0.80",
            "بطاقة Qwen3 (تفكير / بدونه)": "0.6 / 0.7"
          },
          {
            "الإعداد": "top_p",
            "افتراضي Ollama": "0.9",
            "افتراضي llama.cpp": "0.95",
            "بطاقة Qwen3 (تفكير / بدونه)": "0.95 / 0.8"
          },
          {
            "الإعداد": "top_k",
            "افتراضي Ollama": "40",
            "افتراضي llama.cpp": "40",
            "بطاقة Qwen3 (تفكير / بدونه)": "20 / 20"
          },
          {
            "الإعداد": "repeat penalty",
            "افتراضي Ollama": "1.0 (off)",
            "افتراضي llama.cpp": "1.00 (off)",
            "بطاقة Qwen3 (تفكير / بدونه)": "غير مذكور"
          }
        ],
        "columns": [
          "الإعداد",
          "افتراضي Ollama",
          "افتراضي llama.cpp",
          "بطاقة Qwen3 (تفكير / بدونه)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "متى تفيد أمثلة few-shot؟",
        "content": [
          "**تفيد الأمثلة أكثر حين يكون تنسيق المخرجات أو مجموعة التصنيفات غير مألوفة، وهي تستهلك السياق.** بضعة أمثلة قصيرة ومتنوعة (حالة سهلة وأخرى صعبة وأخرى حدّية) تُظهر التنسيق أفضل من وصف طويل. لا يوجد عدد ثابت يناسب كل نموذج: ابدأ بمثالين أو ثلاثة وقارن مع zero-shot على مدخلات اختبارك.",
          "كل مثال يستهلك سياقًا. تحذّر وثائق Aider الخاصة بـ Ollama من أن Ollama يتجاهل دون إشعار ما يتجاوز حد السياق؛ لذا تحقق من الحجم المخصص بـ `ollama ps` وارفعه عبر `OLLAMA_CONTEXT_LENGTH` إن كان الأمر طويلًا."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "نصيحة: نوّع الأمثلة (سهل وصعب وحدّي) بدل استخدام ثلاثة متشابهة، وأبقِ صياغة التصنيفات متطابقة في جميع الأمثلة."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ما الأخطاء الشائعة في هندسة الأوامر مع النماذج المحلية؟",
        "items": [
          "**استخدام مجموعة قيم أخذ عينات واحدة لكل النماذج.** تختلف قيم Ollama وllama.cpp وكل بطاقة؛ اقرأ البطاقة.",
          "**ترك السياق على القيمة الافتراضية مع أوامر طويلة.** تعتمد القيمة الافتراضية في Ollama على VRAM؛ تحقق منها بـ `ollama ps` واضبط `OLLAMA_CONTEXT_LENGTH` عند الحاجة.",
          "**كتابة رموز قالب المحادثة يدويًا.** اترك بيئة التشغيل تطبّق القالب؛ لا تتجاوزه إلا بـ `--chat-template` أو `TEMPLATE` في Modelfile حين تعرف تنسيق النموذج.",
          "**طلب JSON بالنص فقط.** استخدم مخطط `format` (Ollama) أو `--json-schema` (llama.cpp) وتحقق من النتيجة.",
          "**تغيير عدة أشياء دفعة واحدة.** غيّر متغيرًا واحدًا (الصياغة أو الأمثلة أو درجة الحرارة أو التفكير) وأعد تشغيل مدخلات الاختبار نفسها."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "إعداد الاختبار: احتفظ بخمسة إلى عشرة مدخلات حقيقية من عندك، واحفظ كل نسخة من الأمر بجانب مخرجاتها، وقارن النسخ على هذه المدخلات. لم تُجرِ هذه الصفحة اختبار أداء خاصًا بها، ولذلك لا تدّعي أي مكاسب في الدقة."
          }
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "أسئلة شائعة حول كتابة الأوامر للنماذج المحلية",
        "faqs": [
          {
            "q": "لماذا يتجاهل النموذج المحلي أمر النظام الخاص بي؟",
            "a": "تعمل رسالة النظام فقط إذا كان في قالب المحادثة موضع لها، وتقول وثائق Ollama إن تعليمة `SYSTEM` تُستخدم في القالب «if applicable». تحقق من أن النموذج نموذج محادثة مضبوط على التعليمات، وأن بيئة التشغيل تطبّق قالبه، وأن الأمر كاملًا يتسع في السياق. قد لا تتبع النماذج الأساسية تعليمات المحادثة."
          },
          {
            "q": "ما حجم السياق الذي يستخدمه Ollama افتراضيًا؟",
            "a": "يعتمد على VRAM: 4k رمز تحت 24 GiB، و32k من 24 إلى 48 GiB، و256k من 48 GiB (docs.ollama.com/context-length). يذكر مرجع Modelfile القيمة num_ctx 2048، وتصف وثائق Aider أيضًا قيمة افتراضية 2k، فالمصادر متعارضة. نفّذ `ollama ps` لرؤية السياق المخصص واستخدم `OLLAMA_CONTEXT_LENGTH` لتغييره."
          },
          {
            "q": "هل أستخدم «فكّر خطوة بخطوة» مع النماذج المحلية؟",
            "a": "فقط إذا لم يكن للنموذج وضع تفكير خاص به، وفقط إذا أظهر اختبار على مدخلاتك فائدة. نماذج التفكير مثل Qwen3 تفكّر قبل الإجابة، ويعرض Ollama ذلك بالخيار `think`. تعرض ورقة سلسلة التفكير الأصلية نتيجتها الرئيسية على نموذج بحجم 540 مليار معامل، فلا تفترض الأثر نفسه في النماذج الصغيرة."
          },
          {
            "q": "ما إعدادات أخذ العينات التي أستخدمها مع Qwen3؟",
            "a": "وفق بطاقة Qwen3: وضع التفكير temperature 0.6 وtop_p 0.95 وtop_k 20 وmin_p 0؛ وضع عدم التفكير temperature 0.7 وtop_p 0.8 وtop_k 20 وmin_p 0. تنصح البطاقة بعدم استخدام الفك الجشع. راجع بطاقة نموذجك تحديدًا لأن عائلات أخرى تنشر قيمًا مختلفة."
          },
          {
            "q": "كيف أحصل على JSON صالح من Ollama؟",
            "a": "مرّر مخطط JSON في حقل `format` في `/api/chat` ووصف المخطط في الأمر أيضًا. توصي وثائق Ollama بالأمرين مع درجة حرارة منخفضة مثل 0 لمخرجات حتمية. المخطط يثبّت الشكل فقط، فتحقق من القيم في شيفرتك."
          },
          {
            "q": "كم مثال few-shot أستخدم؟",
            "a": "لا يوجد عدد ثابت. ابدأ بمثالين أو ثلاثة قصيرة ومتنوعة، وقارن مع zero-shot على خمسة إلى عشرة مدخلات من عندك، وأضف المزيد فقط إذا تحسنت النتائج. كل مثال يستهلك سياقًا، فتأكد أن الأمر كاملًا يتسع."
          },
          {
            "q": "هل يمكنني استخدام الأمر نفسه مع نماذج محلية مختلفة؟",
            "a": "غالبًا لكن ليس دائمًا. يختلف قالب المحادثة وسلوك التفكير وقيم أخذ العينات الموصى بها بين عائلات النماذج؛ أعد الاختبار على النموذج والتكميم اللذين تشغّلهما بالضبط، وبعد كل تحديث للنموذج."
          },
          {
            "q": "هل من الآمن عرض خادم النموذج المحلي على الشبكة؟",
            "a": "ليس دون حماية. لا تتطلب واجهة Ollama المحلية مصادقة ([وثائق Ollama](https://docs.ollama.com/api/authentication))، وعند ربطه بالعنوان 0.0.0.0 يستطيع أي شخص يصل إلى المنفذ استخدامه. أبقِه على localhost أو ضع أمامه جدارًا ناريًا أو وكيلًا عكسيًا يتطلب مصادقة."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[شرح أوامر سلسلة التفكير](/ar/prompt-engineering/chain-of-thought-prompting) -- استدلال منظّم لمخرجات أفضل.",
          "[ضبط نماذج LLM المحلية بـ LoRA](/ar/local-llms/fine-tuning-local-llms-lora) -- متى تتجاوز تكييف النماذج هندسة الأوامر.",
          "[RAG المحلي 2026: التوليد المعزز بالاسترجاع](/ar/local-llms/local-rag-2026) -- أضف استرجاع المستندات إلى أوامرك.",
          "[وكلاء الذكاء الاصطناعي المحليون مع LangGraph وOllama](/ar/local-llms/local-ai-agents-langgraph-ollama) -- يستخدم الوكلاء كتابة الأوامر داخليًا لاختيار الأدوات.",
          "[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) -- أعدّ بيئة LLM المحلية لديك.",
          "[أفضل نماذج LLM مفتوحة المصدر محليًا 2026](/ar/local-llms/top-open-source-models-ollama) -- اختر نموذجًا يناسب احتياجاتك."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Ollama: مصادقة الواجهة](https://docs.ollama.com/api/authentication) — مصادقة واجهة البرمجة — الواجهة المحلية لا تتطلب مصادقة.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM وTEMPLATE والقيم الافتراضية للمعاملات (تم التحقق مقابل Ollama v0.40.22 الصادر في 2026-12-05).",
          "[Ollama context length](https://docs.ollama.com/context-length) — السياق الافتراضي بحسب VRAM وكيفية تغييره.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — حقل `format` ونصائح المخططات.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — الخيار `think` وحقل `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — قيم أخذ العينات لوضعي التفكير وعدمه وتحذير الفك الجشع.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — قيم أخذ العينات الموصى بها.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — الخيارات والقيم الافتراضية (كان إصدار llama.cpp رقم b13171 الأحدث في 2026-12-11).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — نقاط نهاية الخادم المحلي.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — تحذير بشأن حد السياق في Ollama.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — ورقة سلسلة التفكير الأصلية."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "هندسة الأوامر للنماذج المحلية 2026: القوالب والعينات",
      "description": "هندسة الأوامر للنماذج المحلية: قوالب المحادثة وأوامر النظام ووضع التفكير ومخرجات JSON وقيم أخذ العينات وفق وثائق Ollama وبطاقات النماذج.",
      "url": "https://www.promptquorum.com/ar/local-llms/prompt-engineering-for-local-models",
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
          "name": "هندسة الأوامر للنماذج المحلية"
        },
        {
          "@type": "Thing",
          "name": "قوالب المحادثة"
        },
        {
          "@type": "Thing",
          "name": "أمر النظام في Ollama"
        },
        {
          "@type": "Thing",
          "name": "المخرجات المنظّمة بمخطط JSON"
        },
        {
          "@type": "Thing",
          "name": "معاملات أخذ العينات في LLM"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "كيفية ضبط أمر النظام في Ollama",
      "inLanguage": "ar",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "كتابة Modelfile بتعليمة SYSTEM وقيم أخذ العينات",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "إنشاء النموذج المخصص",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "تشغيل النموذج المخصص",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "التحقق من السياق المخصص والمعالج",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ar",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "لماذا يتجاهل النموذج المحلي أمر النظام الخاص بي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تعمل رسالة النظام فقط إذا كان في قالب المحادثة موضع لها، وتقول وثائق Ollama إن تعليمة `SYSTEM` تُستخدم في القالب «if applicable». تحقق من أن النموذج نموذج محادثة مضبوط على التعليمات، وأن بيئة التشغيل تطبّق قالبه، وأن الأمر كاملًا يتسع في السياق. قد لا تتبع النماذج الأساسية تعليمات المحادثة."
          }
        },
        {
          "@type": "Question",
          "name": "ما حجم السياق الذي يستخدمه Ollama افتراضيًا؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد على VRAM: 4k رمز تحت 24 GiB، و32k من 24 إلى 48 GiB، و256k من 48 GiB (docs.ollama.com/context-length). يذكر مرجع Modelfile القيمة num_ctx 2048، وتصف وثائق Aider أيضًا قيمة افتراضية 2k، فالمصادر متعارضة. نفّذ `ollama ps` لرؤية السياق المخصص واستخدم `OLLAMA_CONTEXT_LENGTH` لتغييره."
          }
        },
        {
          "@type": "Question",
          "name": "هل أستخدم «فكّر خطوة بخطوة» مع النماذج المحلية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "فقط إذا لم يكن للنموذج وضع تفكير خاص به، وفقط إذا أظهر اختبار على مدخلاتك فائدة. نماذج التفكير مثل Qwen3 تفكّر قبل الإجابة، ويعرض Ollama ذلك بالخيار `think`. تعرض ورقة سلسلة التفكير الأصلية نتيجتها الرئيسية على نموذج بحجم 540 مليار معامل، فلا تفترض الأثر نفسه في النماذج الصغيرة."
          }
        },
        {
          "@type": "Question",
          "name": "ما إعدادات أخذ العينات التي أستخدمها مع Qwen3؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "وفق بطاقة Qwen3: وضع التفكير temperature 0.6 وtop_p 0.95 وtop_k 20 وmin_p 0؛ وضع عدم التفكير temperature 0.7 وtop_p 0.8 وtop_k 20 وmin_p 0. تنصح البطاقة بعدم استخدام الفك الجشع. راجع بطاقة نموذجك تحديدًا لأن عائلات أخرى تنشر قيمًا مختلفة."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أحصل على JSON صالح من Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "مرّر مخطط JSON في حقل `format` في `/api/chat` ووصف المخطط في الأمر أيضًا. توصي وثائق Ollama بالأمرين مع درجة حرارة منخفضة مثل 0 لمخرجات حتمية. المخطط يثبّت الشكل فقط، فتحقق من القيم في شيفرتك."
          }
        },
        {
          "@type": "Question",
          "name": "كم مثال few-shot أستخدم؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا يوجد عدد ثابت. ابدأ بمثالين أو ثلاثة قصيرة ومتنوعة، وقارن مع zero-shot على خمسة إلى عشرة مدخلات من عندك، وأضف المزيد فقط إذا تحسنت النتائج. كل مثال يستهلك سياقًا، فتأكد أن الأمر كاملًا يتسع."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني استخدام الأمر نفسه مع نماذج محلية مختلفة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "غالبًا لكن ليس دائمًا. يختلف قالب المحادثة وسلوك التفكير وقيم أخذ العينات الموصى بها بين عائلات النماذج؛ أعد الاختبار على النموذج والتكميم اللذين تشغّلهما بالضبط، وبعد كل تحديث للنموذج."
          }
        },
        {
          "@type": "Question",
          "name": "هل من الآمن عرض خادم النموذج المحلي على الشبكة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ليس دون حماية. لا تتطلب واجهة Ollama المحلية مصادقة ([وثائق Ollama](https://docs.ollama.com/api/authentication))، وعند ربطه بالعنوان 0.0.0.0 يستطيع أي شخص يصل إلى المنفذ استخدامه. أبقِه على localhost أو ضع أمامه جدارًا ناريًا أو وكيلًا عكسيًا يتطلب مصادقة."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "ar",
      "name": "قائمة تحقق لهندسة الأوامر للنماذج المحلية",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "راجع بطاقة النموذج",
          "description": "اقرأ قالب المحادثة ووضع التفكير وقيم أخذ العينات الموصى بها لنموذجك تحديدًا."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "حدّد حجم السياق",
          "description": "تأكد من السياق المخصص بـ `ollama ps` وارفعه للأوامر الطويلة."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "قيّد تنسيق المخرجات",
          "description": "مرّر مخطط JSON (‏`format` في Ollama أو `--json-schema` في llama.cpp) وتحقق من النتيجة."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "اختبر على مدخلاتك",
          "description": "غيّر متغيرًا واحدًا في كل مرة وقارن النسخ على خمسة إلى عشرة مدخلات حقيقية."
        }
      ]
    }
  },
  ja: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-ja.webp",
    "title": "ローカルLLMプロンプト設計2026：テンプレートとサンプリング",
    "seoTitle": "ローカルLLMプロンプト設計2026：テンプレートとサンプリング",
    "intro": "ローカルモデルはクラウドAPIと違い、チャットテンプレート、コンテキストサイズ、サンプリング設定を自分で管理します。モデルファミリーごとに推奨値も公式に示されています。本ガイドでは、Ollama、llama.cpp、LM Studioで何を設定するか、思考モデルの扱い方、構造化出力の得方、自分のサンプルでプロンプトを検証する方法を説明します。",
    "metaDescription": "ローカルLLMのプロンプト設計：チャットテンプレート、システムプロンプト、思考モード、JSON出力、Ollamaとモデルカードのサンプリング値を整理。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**ローカルモデルが良く答えるのは、実行環境が正しいチャットテンプレートを適用し、コンテキストがプロンプト全体に収まり、サンプリング値がモデルカードに合っているときです。プロンプトの文言はこの3つの設定の後に考えます。**",
    "audience": "Ollama、llama.cpp、LM Studioでローカル LLM を動かす方",
    "readTime": "9分で読める",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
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
        "label": "クラウドAPIとローカル実行環境",
        "anchor": "#differences"
      },
      {
        "label": "Chain-of-Thoughtはまだ有効か",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "構造化出力（JSON）",
        "anchor": "#structured-output"
      },
      {
        "label": "システムプロンプトとチャットテンプレート",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "サンプリング値",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Few-Shot例",
        "anchor": "#few-shot"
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
        "items": [
          "最初にモデルカードを読みます。チャットテンプレート、思考モードの有無、作者が推奨するサンプリング値が書かれています（例：Qwen3は思考モードでtemperature 0.6、top_p 0.95、top_k 20）。",
          "チャットテンプレートは実行環境に適用させます。Ollama、LM Studio、llama.cppはモデルから読み込むため、特殊トークンを手で書かないでください。",
          "コンテキストサイズは意図して設定します。OllamaはVRAMに応じた既定値を選び、例示の多い長いプロンプトは超えることがあります。`ollama ps`で割り当てサイズを確認してください。",
          "JSONが必要な場合は、Ollamaの`format`フィールドにスキーマを渡し、プロンプトでもスキーマを説明し、低い温度を使います。",
          "例示やChain-of-Thoughtは、自分の入力でのテストで効果が確認できた場合に限って追加します。思考モデルは回答前にすでに推論します。"
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ローカルLLMのプロンプト設計は、まず実行環境の設定（チャットテンプレート、コンテキストサイズ、モデルカードのサンプリング値）から始め、その後に文言、例示、推論指示を調整します。"
          },
          {
            "type": "plain-terms",
            "text": "簡単に言うと、ローカルモデルの品質は周辺設定で決まります。先にテンプレート、メモリ、各種つまみを整え、そのあとでプロンプトの文面を磨き、自分のサンプルで試します。"
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "クイックファクト",
        "items": [
          "**Ollamaのサンプリング既定値（Modelfileリファレンス）：** temperature 0.8、top_k 40、top_p 0.9、min_p 0.0、repeat_penalty 1.0（無効）、num_predict -1。",
          "**Ollamaの既定コンテキスト（コンテキスト長ドキュメント）：** VRAM 24 GiB未満で4kトークン、24〜48 GiBで32k、48 GiB以上で256k。Modelfileリファレンスは今もnum_ctx 2048と記載しているため、実際の値は`ollama ps`で確認してください。",
          "**Qwen3モデルカード：** 思考モードはtemperature 0.6、top_p 0.95、top_k 20、min_p 0。非思考モードは0.7、0.8、20、0。グリーディデコーディングは推奨されていません。",
          "**Qwen3-Coder-30B-A3B-Instructモデルカード：** temperature 0.7、top_p 0.8、top_k 20、repetition_penalty 1.05。",
          "**llama.cppのllama-cli既定値：** temperature 0.80、top_k 40、top_p 0.95、repeat penalty 1.00。チャットテンプレートはモデルのメタデータから読み込まれ、`--json-schema`で出力を制約できます。",
          "**Chain-of-Thoughtの出典：** Wei et al.（2022）は主要結果を5400億パラメータのモデルで報告しています。小型ローカルモデルでの効果は仮定せず、検証が必要です。"
        ]
      },
      "differences": {
        "id": "differences",
        "title": "ローカル実行環境はクラウドAPIとどう違いますか？",
        "rows": [
          {
            "項目": "コンテキスト",
            "クラウドAPI": "提供元が固定",
            "ローカル環境": "自分で設定、メモリを消費",
            "対応": "設定し`ollama ps`で確認"
          },
          {
            "項目": "チャットテンプレート",
            "クラウドAPI": "API側で適用",
            "ローカル環境": "モデルのメタデータから読込",
            "対応": "特殊トークンを手書きしない"
          },
          {
            "項目": "サンプリング",
            "クラウドAPI": "提供元の既定値",
            "ローカル環境": "ツールごとに異なる",
            "対応": "モデルカードから開始"
          },
          {
            "項目": "思考モード",
            "クラウドAPI": "提供元が定義",
            "ローカル環境": "モデル次第",
            "対応": "対応していれば`think`を使う"
          },
          {
            "項目": "構造化出力",
            "クラウドAPI": "提供元の機能",
            "ローカル環境": "`format`（Ollama）、`--json-schema`",
            "対応": "スキーマを渡して検証"
          },
          {
            "項目": "システムプロンプト",
            "クラウドAPI": "リクエストの項目",
            "ローカル環境": "Modelfileまたは`system`メッセージ",
            "対応": "短く具体的に"
          }
        ],
        "columns": [
          "項目",
          "クラウドAPI",
          "ローカル環境",
          "対応"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "ローカルモデルでChain-of-Thoughtはまだ有効ですか？",
        "content": [
          "**モデルがすでに自分で推論するかどうかによります。** Qwen3のような思考モードを持つモデルは、回答の前に推論を出力します。Ollamaは`think`オプションで有効化し、`message.thinking`で返します。こうしたモデルに「段階的に考えて」と足しても、多くの場合モデルが元々していることの繰り返しです。",
          "思考モードのないモデルでは、最終回答の前に手順を書かせると、計算や多段階の質問で役立つことがあります。元のChain-of-Thought論文（Wei et al., 2022）は主要結果を5400億パラメータのモデルで報告しているため、頼る前に自分のモデルと入力で効果を確かめてください。",
          "スクリプトで取り出せるよう、最終回答を別の行（例：「Final answer:」）に出させ、同じ5〜10問を指示あり・なしで実行します。エージェントがツール選択にどう推論を使うかは[LangGraphとOllamaによるローカルAIエージェント](/ja/local-llms/local-ai-agents-langgraph-ollama)を参照してください。"
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "提案：多段階の推論や計画では思考を有効にし、単純な抽出や整形では`\"think\": false`で無効にします。後者では推論テキストが長さを増やすだけです。"
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "ローカルモデルから信頼できるJSONを得るには？",
        "content": [
          "**プロンプトでJSONを頼むだけでなく、OllamaのformatフィールドにJSONスキーマを渡します。** Ollamaのドキュメントによれば、`format`のスキーマは応答をその構造に制約します。また、モデルを導くためスキーマを文字列としてプロンプトにも含めること、より決定的な出力のためtemperatureを0程度に下げることが推奨されています。",
          "llama.cppはllama-cliの`--json-schema`で同様のことができ、LM Studioも開発者ドキュメントで構造化出力を扱っています。お使いのモデル、バージョン、エンドポイントが対応しているか確認してください。構造化抽出が必要な検索パイプラインは[ローカルRAG](/ja/local-llms/local-rag-2026)を参照してください。",
          "スキーマが保証するのは応答の形であり、値の正しさではありません。内容は自分のコードで検証してください。"
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "スキーマがないと、モデルはJSONを文章やMarkdownのコードブロックで包むことがあります。「JSONのみで答えて」という指示で減りますが、強制はされません。"
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "Ollama、LM Studio、llama.cppでシステムプロンプトとテンプレートを設定するには？",
        "content": [
          "**システムプロンプトはモデルのチャットテンプレートに入り、そのテンプレートは実行環境が適用します。** Ollamaのドキュメントでは、`SYSTEM`命令は「specifies the system message to be used in the template, if applicable」とされています。システム用の枠がないテンプレートでは無視される可能性があります。",
          "Ollama：下のModelfileを保存し、`ollama create py-helper -f Modelfile`を実行してから`ollama run py-helper`を実行します。API呼び出しでは、ロール`system`のメッセージとして送ります。",
          "llama.cpp：`llama-cli -m model.gguf -sys \"You are a Python reviewer.\"`はシステムプロンプトを設定します（「if applicable, depending on chat template」）。テンプレートはモデルのメタデータから読み込まれ、`--chat-template`で上書きできます。",
          "LM Studio：チャット設定のシステムプロンプト欄を使うか、OpenAI互換サーバーに`system`メッセージを送ります（ドキュメントの例では`http://localhost:1234/v1`）。互換性は対応エンドポイントに限られるため、依存する呼び出しは必ずテストしてください。"
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "警告：`OLLAMA_HOST=0.0.0.0`を設定するなどしてポートを公開すると、到達できる誰もがモデルを使えます。OllamaのローカルAPIは認証を要求しません（[Ollamaドキュメント](https://docs.ollama.com/api/authentication)）。ファイアウォールか認証付きリバースプロキシを使い、他のローカルサーバーも、ドキュメントに別の記載がない限り同様に扱ってください。"
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "ローカルモデルではどのサンプリング値を使うべきですか？",
        "content": [
          "**まずモデルカードの値から始め、一度に1つだけ変更します。** Ollamaとllama.cppは既定値が異なる（下表）ため、同じモデルでもツールによって挙動が変わることがあります。",
          "Qwen3は思考モードと非思考モードで別々の値を示し、グリーディデコーディングを使わないよう述べています（カードによれば「can lead to performance degradation and endless repetitions」）。Qwen3-Coder-30B-A3B-Instructのカードはtemperature 0.7、top_p 0.8、top_k 20、repetition_penalty 1.05を示しています。",
          "低い温度は出力を再現しやすくしますが、グリーディデコーディングを戒めるモデルカードは「事実なら0」という一般則より優先されます。Ollamaの構造化出力ドキュメントが0を勧めているのは、決定的なJSONの場合です。"
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "注：OllamaのModelfileリファレンスではrepeat_penaltyは1.0（無効）です。1.1を勧める古い助言は、モデルカードや自分のテストが裏付ける場合に限り、自分で変更する設定です。"
          }
        ],
        "rows": [
          {
            "設定": "temperature",
            "Ollama既定": "0.8",
            "llama.cpp既定": "0.80",
            "Qwen3カード（思考/非思考）": "0.6 / 0.7"
          },
          {
            "設定": "top_p",
            "Ollama既定": "0.9",
            "llama.cpp既定": "0.95",
            "Qwen3カード（思考/非思考）": "0.95 / 0.8"
          },
          {
            "設定": "top_k",
            "Ollama既定": "40",
            "llama.cpp既定": "40",
            "Qwen3カード（思考/非思考）": "20 / 20"
          },
          {
            "設定": "repeat penalty",
            "Ollama既定": "1.0（無効）",
            "llama.cpp既定": "1.00（無効）",
            "Qwen3カード（思考/非思考）": "記載なし"
          }
        ],
        "columns": [
          "設定",
          "Ollama既定",
          "llama.cpp既定",
          "Qwen3カード（思考/非思考）"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "Few-Shot例はいつ役立ちますか？",
        "content": [
          "**出力形式やラベルが特殊な場合に特に役立ちますが、コンテキストを消費します。** 簡単な例、難しい例、境界例といった短く多様な例を少数示すと、長い説明より形式が伝わります。すべてのモデルに通用する固定数はありません。2〜3個から始め、自分のテスト入力でゼロショットと比較してください。",
          "例はそれぞれコンテキストを消費します。AiderのOllamaドキュメントは、Ollamaがコンテキスト上限を超えた内容を通知なく破棄すると警告しています。`ollama ps`で割り当てサイズを確認し、プロンプトが長い場合は`OLLAMA_CONTEXT_LENGTH`で増やしてください。"
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "ヒント：似た例を3つ並べるのではなく、易しい例・難しい例・境界例と変化をつけ、ラベルの表記はすべての例で統一します。"
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "ローカルモデルのプロンプト設計でよくある間違いは？",
        "items": [
          "**すべてのモデルに同じサンプリング値を使う。** Ollama、llama.cpp、各モデルカードで異なります。カードを読んでください。",
          "**長いプロンプトでコンテキストを既定のままにする。** Ollamaの既定はVRAMで決まります。`ollama ps`で確認し、必要なら`OLLAMA_CONTEXT_LENGTH`を設定します。",
          "**チャットテンプレートのトークンを手書きする。** テンプレートは実行環境に適用させ、モデルの形式を理解している場合のみ`--chat-template`やModelfileの`TEMPLATE`で上書きします。",
          "**JSONを文章で頼むだけにする。** `format`スキーマ（Ollama）か`--json-schema`（llama.cpp）を使い、結果を検証します。",
          "**一度に多くを変える。** 変数（文言、例示、温度、思考）は1つだけ変え、同じテスト入力で再実行します。"
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "テストの組み方：自分の実データから5〜10件の入力を用意し、プロンプトの各版を出力と並べて保存し、その入力で版を比較します。本ページは独自のベンチマークを実施していないため、精度向上は主張しません。"
          }
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "プロンプトエンジニアリングの地域別の留意点",
        "content": [
          "**日本（AI事業者ガイドライン）：** 総務省と経済産業省の[AI事業者ガイドライン（第1.2版、2026年3月31日公表）](https://www.soumu.go.jp/main_sosiki/kenkyu/ai_network/02ryutsu20_04000019.html)は、法的拘束力のないソフトローです。自社の利用形態に当てはまる項目を確認してください。",
          "**日本（個人情報保護法）：** 個人情報保護委員会の[注意喚起（2023年6月）](https://www.ppc.go.jp/files/pdf/230602_alert_generative_AI_service.pdf)は、個人情報を含むプロンプトを生成AIサービスに入力する場合、利用目的の達成に必要な範囲内であることを確認するよう求めています。本人の同意なく個人データを入力し、応答結果の出力以外の目的で取り扱われる場合は、同法に違反する可能性があるとしています。手元のモデルで反復テストを行うと、クラウド機能や外部ログを使わない限り、テスト用プロンプトは外部のモデル提供事業者に送信されません。利用目的などの義務はローカル環境でも残ります。",
          "以上は一般的な情報であり、法的助言ではありません。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "ローカルLLMのプロンプトに関するよくある質問",
        "faqs": [
          {
            "q": "ローカルモデルがシステムプロンプトを無視するのはなぜですか？",
            "a": "システムメッセージはチャットテンプレートに枠がある場合にだけ効きます。Ollamaのドキュメントでは、`SYSTEM`命令はテンプレート内で「if applicable」使われます。モデルが指示調整済みのチャットモデルか、実行環境がそのテンプレートを適用しているか、プロンプト全体がコンテキストに収まっているかを確認してください。ベースモデルはチャット形式の指示に従わないことがあります。"
          },
          {
            "q": "Ollamaの既定のコンテキストサイズは？",
            "a": "VRAMによって異なります。24 GiB未満で4kトークン、24〜48 GiBで32k、48 GiB以上で256kです（docs.ollama.com/context-length）。Modelfileリファレンスはnum_ctx 2048と記載し、Aiderのドキュメントも2kの既定を述べているため、情報源が食い違っています。`ollama ps`で割り当てコンテキストを確認し、`OLLAMA_CONTEXT_LENGTH`で変更してください。"
          },
          {
            "q": "ローカルモデルで「段階的に考えて」を使うべきですか？",
            "a": "モデルに独自の思考モードがなく、かつ自分の入力でのテストで効果が確認できた場合のみです。Qwen3のような思考モデルは回答前に推論し、Ollamaは`think`オプションで扱えます。元のChain-of-Thought論文は主要結果を5400億パラメータのモデルで報告しているため、小型モデルで同じ効果があるとは想定しないでください。"
          },
          {
            "q": "Qwen3にはどのサンプリング設定を使えばよいですか？",
            "a": "Qwen3モデルカードによれば、思考モードはtemperature 0.6、top_p 0.95、top_k 20、min_p 0、非思考モードはtemperature 0.7、top_p 0.8、top_k 20、min_p 0です。カードはグリーディデコーディングを勧めていません。ほかのファミリーは別の値を公開しているため、使う正確なモデルのカードを確認してください。"
          },
          {
            "q": "OllamaからJSONを確実に得るには？",
            "a": "`/api/chat`の`format`フィールドにJSONスキーマを渡し、プロンプトでもスキーマを説明します。Ollamaのドキュメントは両方を推奨し、決定的な出力のためtemperatureを0程度に下げることも挙げています。スキーマは形を決めるだけなので、値はコードで検証してください。"
          },
          {
            "q": "Few-Shot例は何個使うべきですか？",
            "a": "固定の数はありません。短く多様な例を2〜3個から始め、自分の入力5〜10件でゼロショットと比べ、結果が良くなる場合のみ増やします。例ごとにコンテキストを消費するため、プロンプト全体が収まるか確認してください。"
          },
          {
            "q": "同じプロンプトを別のローカルモデルでも使えますか？",
            "a": "多くの場合は使えますが、常にではありません。チャットテンプレート、思考の挙動、推奨サンプリング値はモデルファミリーごとに異なります。実際に動かす正確なモデルと量子化で再テストし、モデル更新後にも再確認してください。"
          },
          {
            "q": "ローカルモデルサーバーをネットワークに公開しても安全ですか？",
            "a": "保護なしでは安全ではありません。OllamaのローカルAPIは認証を要求せず（[Ollamaドキュメント](https://docs.ollama.com/api/authentication)）、0.0.0.0にバインドするとポートに到達できる誰でも使えます。localhostのままにするか、ファイアウォールや認証付きリバースプロキシを前段に置いてください。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Chain-of-Thoughtプロンプティング解説](/ja/prompt-engineering/chain-of-thought-prompting) -- より良い出力のための構造化された推論。",
          "[LoRAでローカルLLMをファインチューニング](/ja/local-llms/fine-tuning-local-llms-lora) -- プロンプト設計を超えてモデルを適応させる場面。",
          "[ローカルRAG 2026：検索拡張生成](/ja/local-llms/local-rag-2026) -- プロンプトに文書検索を加える。",
          "[LangGraphとOllamaによるローカルAIエージェント](/ja/local-llms/local-ai-agents-langgraph-ollama) -- エージェントは内部でプロンプトを使ってツールを選ぶ。",
          "[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) -- ローカルLLM環境を整える。",
          "[ローカル向けオープンソースLLM 2026](/ja/local-llms/top-open-source-models-ollama) -- 用途に合うモデルを選ぶ。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Ollama: API認証](https://docs.ollama.com/api/authentication) — API認証 — ローカルAPIは認証を要求しません。",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM、TEMPLATE、パラメータ既定値（Ollama v0.40.22、2026-12-05公開で確認）。",
          "[Ollama context length](https://docs.ollama.com/context-length) — VRAM別の既定コンテキストと変更方法。",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`フィールドとスキーマのヒント。",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — `think`オプションと`message.thinking`。",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — 思考・非思考モードのサンプリング値とグリーディデコーディングの警告。",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — 推奨サンプリング値。",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — フラグと既定値（llama.cppのビルドb13171が2026-12-11時点の最新リリース）。",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — ローカルサーバーのエンドポイント。",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollamaのコンテキスト上限に関する警告。",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — 元のChain-of-Thought論文。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ローカルLLMプロンプト設計2026：テンプレートとサンプリング",
      "description": "ローカルLLMのプロンプト設計：チャットテンプレート、システムプロンプト、思考モード、JSON出力、Ollamaとモデルカードのサンプリング値を整理。",
      "url": "https://www.promptquorum.com/ja/local-llms/prompt-engineering-for-local-models",
      "inLanguage": "ja",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "ローカルLLMのプロンプト設計"
        },
        {
          "@type": "Thing",
          "name": "チャットテンプレート"
        },
        {
          "@type": "Thing",
          "name": "Ollamaのシステムプロンプト"
        },
        {
          "@type": "Thing",
          "name": "JSONスキーマによる構造化出力"
        },
        {
          "@type": "Thing",
          "name": "LLMのサンプリングパラメータ"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Ollamaでシステムプロンプトを設定する方法",
      "inLanguage": "ja",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "SYSTEM命令とサンプリング値を含むModelfileを書く",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "カスタムモデルを作成する",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "カスタムモデルを実行する",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "割り当てコンテキストとプロセッサを確認する",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ja",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ローカルモデルがシステムプロンプトを無視するのはなぜですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "システムメッセージはチャットテンプレートに枠がある場合にだけ効きます。Ollamaのドキュメントでは、`SYSTEM`命令はテンプレート内で「if applicable」使われます。モデルが指示調整済みのチャットモデルか、実行環境がそのテンプレートを適用しているか、プロンプト全体がコンテキストに収まっているかを確認してください。ベースモデルはチャット形式の指示に従わないことがあります。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollamaの既定のコンテキストサイズは？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VRAMによって異なります。24 GiB未満で4kトークン、24〜48 GiBで32k、48 GiB以上で256kです（docs.ollama.com/context-length）。Modelfileリファレンスはnum_ctx 2048と記載し、Aiderのドキュメントも2kの既定を述べているため、情報源が食い違っています。`ollama ps`で割り当てコンテキストを確認し、`OLLAMA_CONTEXT_LENGTH`で変更してください。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルモデルで「段階的に考えて」を使うべきですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "モデルに独自の思考モードがなく、かつ自分の入力でのテストで効果が確認できた場合のみです。Qwen3のような思考モデルは回答前に推論し、Ollamaは`think`オプションで扱えます。元のChain-of-Thought論文は主要結果を5400億パラメータのモデルで報告しているため、小型モデルで同じ効果があるとは想定しないでください。"
          }
        },
        {
          "@type": "Question",
          "name": "Qwen3にはどのサンプリング設定を使えばよいですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Qwen3モデルカードによれば、思考モードはtemperature 0.6、top_p 0.95、top_k 20、min_p 0、非思考モードはtemperature 0.7、top_p 0.8、top_k 20、min_p 0です。カードはグリーディデコーディングを勧めていません。ほかのファミリーは別の値を公開しているため、使う正確なモデルのカードを確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "OllamaからJSONを確実に得るには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "`/api/chat`の`format`フィールドにJSONスキーマを渡し、プロンプトでもスキーマを説明します。Ollamaのドキュメントは両方を推奨し、決定的な出力のためtemperatureを0程度に下げることも挙げています。スキーマは形を決めるだけなので、値はコードで検証してください。"
          }
        },
        {
          "@type": "Question",
          "name": "Few-Shot例は何個使うべきですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "固定の数はありません。短く多様な例を2〜3個から始め、自分の入力5〜10件でゼロショットと比べ、結果が良くなる場合のみ増やします。例ごとにコンテキストを消費するため、プロンプト全体が収まるか確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "同じプロンプトを別のローカルモデルでも使えますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "多くの場合は使えますが、常にではありません。チャットテンプレート、思考の挙動、推奨サンプリング値はモデルファミリーごとに異なります。実際に動かす正確なモデルと量子化で再テストし、モデル更新後にも再確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルモデルサーバーをネットワークに公開しても安全ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "保護なしでは安全ではありません。OllamaのローカルAPIは認証を要求せず（[Ollamaドキュメント](https://docs.ollama.com/api/authentication)）、0.0.0.0にバインドするとポートに到達できる誰でも使えます。localhostのままにするか、ファイアウォールや認証付きリバースプロキシを前段に置いてください。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "ja",
      "name": "ローカルLLMのプロンプト設計チェックリスト",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "モデルカードを確認",
          "description": "使う正確なモデルのチャットテンプレート、思考モード、推奨サンプリング値を読む。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "コンテキストサイズを設定",
          "description": "`ollama ps`で割り当てを確認し、長いプロンプトでは増やす。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "出力形式を制約",
          "description": "JSONスキーマ（Ollamaの`format`、llama.cppの`--json-schema`）を渡し、結果を検証する。"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "自分の入力でテスト",
          "description": "変数を1つずつ変え、実際の入力5〜10件で版を比較する。"
        }
      ]
    }
  },
  zh: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-zh.webp",
    "title": "本地LLM提示词工程2026：聊天模板与采样参数设置",
    "seoTitle": "本地LLM提示词工程2026：聊天模板与采样参数设置",
    "intro": "本地模型与云端API的区别，是提示词无法掩盖的：聊天模板、上下文大小和采样设置都由你自己控制，而每个模型系列都会公布各自的推荐值。本指南说明在Ollama、llama.cpp和LM Studio中应设置什么、如何处理思考型模型、如何获得结构化输出，以及如何用自己的样例测试提示词。",
    "metaDescription": "本地LLM提示词工程：聊天模板、系统提示词、思考模式、JSON结构化输出，以及依据Ollama文档和模型卡整理的采样参数取值、常见错误与测试方法。",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-12",
    "leadAnswerBlock": "**当运行环境应用了正确的聊天模板、上下文窗口能容纳整个提示词、采样参数与模型卡一致时，本地模型才能答得好。提示词措辞排在这三项设置之后。**",
    "audience": "使用Ollama、llama.cpp或LM Studio运行本地LLM的用户",
    "readTime": "阅读约9分钟",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "快速事实",
        "anchor": "#quick-facts"
      },
      {
        "label": "云端API与本地运行环境",
        "anchor": "#differences"
      },
      {
        "label": "思维链还有用吗",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "结构化输出（JSON）",
        "anchor": "#structured-output"
      },
      {
        "label": "系统提示词与聊天模板",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "采样参数",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "少样本示例",
        "anchor": "#few-shot"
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
        "items": [
          "先读模型卡：其中写明聊天模板、模型是否有思考模式，以及作者推荐的采样参数（例如Qwen3在思考模式下为temperature 0.6、top_p 0.95、top_k 20）。",
          "让运行环境应用聊天模板。Ollama、LM Studio和llama.cpp都会从模型中读取模板；不要在提示词里手写特殊token。",
          "有意识地设置上下文大小。Ollama会按显存（VRAM）选择默认值，带示例的长提示词可能超出，请用`ollama ps`检查已分配的大小。",
          "需要JSON时，在Ollama的`format`字段传入模式（schema），同时在提示词中描述该模式，并使用较低的温度。",
          "只有在用自己的输入测试后确认有收益时，才加入示例和思维链。思考型模型在回答前本来就会推理。"
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "本地模型的提示词工程先从运行环境设置（聊天模板、上下文大小、模型卡中的采样参数）开始，之后才是措辞、示例和推理指令。"
          },
          {
            "type": "plain-terms",
            "text": "简单说：本地模型的表现取决于周边设置。先把模板、内存和各项参数调对，再打磨提示词文字，并用自己的样例测试。"
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "快速事实",
        "items": [
          "**Ollama采样默认值（Modelfile参考）：** temperature 0.8、top_k 40、top_p 0.9、min_p 0.0、repeat_penalty 1.0（已禁用）、num_predict -1。",
          "**Ollama默认上下文（上下文长度文档）：** 显存低于24 GiB时为4k tokens，24至48 GiB为32k，48 GiB及以上为256k。Modelfile参考仍写着num_ctx 2048，请用`ollama ps`确认实际值。",
          "**Qwen3模型卡：** 思考模式temperature 0.6、top_p 0.95、top_k 20、min_p 0；非思考模式为0.7、0.8、20、0。模型卡不建议使用贪婪解码。",
          "**Qwen3-Coder-30B-A3B-Instruct模型卡：** temperature 0.7、top_p 0.8、top_k 20、repetition_penalty 1.05。",
          "**llama.cpp的llama-cli默认值：** temperature 0.80、top_k 40、top_p 0.95、repeat penalty 1.00；聊天模板从模型元数据读取，`--json-schema`可约束输出。",
          "**思维链出处：** Wei等人（2022）的主要结果来自一个5400亿参数的模型；对小型本地模型的效果需要测试，而不是想当然。"
        ]
      },
      "differences": {
        "id": "differences",
        "title": "本地运行环境与云端API有何不同？",
        "rows": [
          {
            "方面": "上下文窗口",
            "云端API": "由服务商固定",
            "本地环境": "自行设置，占用内存",
            "建议做法": "设置并用`ollama ps`核对"
          },
          {
            "方面": "聊天模板",
            "云端API": "由API应用",
            "本地环境": "从模型元数据读取",
            "建议做法": "不要手写特殊token"
          },
          {
            "方面": "采样参数",
            "云端API": "服务商默认值",
            "本地环境": "因工具而异",
            "建议做法": "从模型卡出发"
          },
          {
            "方面": "思考模式",
            "云端API": "由服务商定义",
            "本地环境": "取决于模型",
            "建议做法": "支持时使用`think`"
          },
          {
            "方面": "结构化输出",
            "云端API": "服务商功能",
            "本地环境": "`format`（Ollama）、`--json-schema`",
            "建议做法": "传入schema后再校验"
          },
          {
            "方面": "系统提示词",
            "云端API": "请求字段",
            "本地环境": "Modelfile或`system`消息",
            "建议做法": "简短而具体"
          }
        ],
        "columns": [
          "方面",
          "云端API",
          "本地环境",
          "建议做法"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "思维链对本地模型还有用吗？",
        "content": [
          "**这取决于模型本身是否已经会自行推理。** 带思考模式的模型（如Qwen3）会在回答前输出推理过程；Ollama通过`think`选项提供，并在`message.thinking`中返回。对这类模型，再加“请一步一步思考”多半只是重复它原本就在做的事。",
          "对没有思考模式的模型，要求在最终答案前写出步骤，可能对算术和多步问题有帮助。最初的思维链论文（Wei等人，2022）的主要结果来自一个5400亿参数的模型，因此请先在你的模型和输入上测试效果，再决定是否依赖。",
          "让最终答案单独占一行（例如“Final answer:”），便于脚本提取，并用同样的五到十个问题分别在有无该指令时运行。关于智能体如何用推理选择工具，见[使用LangGraph和Ollama的本地AI智能体](/zh/local-llms/local-ai-agents-langgraph-ollama)。"
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "建议：多步推理和规划时保持思考开启；纯提取或格式化任务可用`\"think\": false`关闭，因为推理文字只会增加长度。"
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "如何从本地模型获得可靠的JSON？",
        "content": [
          "**在Ollama的`format`字段传入JSON schema，而不是只在提示词里要求输出JSON。** Ollama文档指出，`format`中的schema会把响应约束到该结构；并建议同时把schema作为字符串放进提示词来引导模型，再配合0之类的低温度获得更确定的输出。",
          "llama.cpp在llama-cli中通过`--json-schema`提供同样的能力，LM Studio的开发者文档也列有结构化输出。请确认你的模型、版本和端点支持它。需要结构化抽取的检索流程见[本地RAG](/zh/local-llms/local-rag-2026)。",
          "schema保证的是回答的形状，而不是取值是否正确。请在自己的代码中校验内容。"
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "没有schema时，模型可能用文字或Markdown代码块包住JSON。“只用JSON回答”这样的措辞能减少这种情况，但不能强制。"
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "如何在Ollama、LM Studio和llama.cpp中设置系统提示词与模板？",
        "content": [
          "**系统提示词会放入模型的聊天模板，该模板由运行环境替你应用。** Ollama文档称`SYSTEM`指令“specifies the system message to be used in the template, if applicable”；没有系统消息位置的模板可能会忽略它。",
          "Ollama：保存下面的Modelfile，运行`ollama create py-helper -f Modelfile`，再运行`ollama run py-helper`。API调用时，把系统提示词作为角色为`system`的消息发送。",
          "llama.cpp：`llama-cli -m model.gguf -sys \"You are a Python reviewer.\"`会设置系统提示词（“if applicable, depending on chat template”）。模板从模型元数据读取，可用`--chat-template`覆盖。",
          "LM Studio：使用聊天设置中的系统提示词栏，或向其兼容OpenAI的服务器发送`system`消息（其文档示例使用`http://localhost:1234/v1`）。兼容性仅限于受支持的端点，请测试你依赖的调用。"
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "警告：如果设置`OLLAMA_HOST=0.0.0.0`或以其他方式暴露端口，任何能访问该端口的人都可以使用你的模型。Ollama的本地API不要求认证（[Ollama文档](https://docs.ollama.com/api/authentication)）；请使用防火墙或带认证的反向代理，并对其他本地服务器同样处理，除非其文档另有说明。"
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "本地模型应该使用哪些采样参数？",
        "content": [
          "**从模型卡给出的值开始，每次只改一个设置。** Ollama和llama.cpp的默认值不同（见下表），因此同一个模型在两个工具中表现可能不一样。",
          "Qwen3分别给出思考模式和非思考模式的取值，并说明不要使用贪婪解码，模型卡称其“can lead to performance degradation and endless repetitions”。Qwen3-Coder-30B-A3B-Instruct的模型卡给出temperature 0.7、top_p 0.8、top_k 20和repetition_penalty 1.05。",
          "较低的温度会让输出更可重复，但警告不要用贪婪解码的模型卡，优先于“事实类用0”这样的通用规则。Ollama的结构化输出文档只在需要确定性JSON时建议使用0。"
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "说明：Ollama的Modelfile参考中repeat_penalty为1.0（已禁用）。旧建议里的1.1需要你自己修改，而且只有在模型卡或你自己的测试支持时才这样做。"
          }
        ],
        "rows": [
          {
            "设置": "temperature",
            "Ollama默认": "0.8",
            "llama.cpp默认": "0.80",
            "Qwen3卡（思考/非思考）": "0.6 / 0.7"
          },
          {
            "设置": "top_p",
            "Ollama默认": "0.9",
            "llama.cpp默认": "0.95",
            "Qwen3卡（思考/非思考）": "0.95 / 0.8"
          },
          {
            "设置": "top_k",
            "Ollama默认": "40",
            "llama.cpp默认": "40",
            "Qwen3卡（思考/非思考）": "20 / 20"
          },
          {
            "设置": "repeat penalty",
            "Ollama默认": "1.0（关）",
            "llama.cpp默认": "1.00（关）",
            "Qwen3卡（思考/非思考）": "未列出"
          }
        ],
        "columns": [
          "设置",
          "Ollama默认",
          "llama.cpp默认",
          "Qwen3卡（思考/非思考）"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "少样本示例什么时候有用？",
        "content": [
          "**当输出格式或标签集合比较特殊时，示例最有帮助，但它们会占用上下文。** 少量简短而多样的示例（一个简单、一个困难、一个边界情况）比长篇描述更能说明格式。没有适用于所有模型的固定数量：先用两三个，并在你自己的测试输入上与零样本对比。",
          "每个示例都会消耗上下文。Aider的Ollama文档警告，Ollama会在不提示的情况下丢弃超出上下文上限的内容；请用`ollama ps`检查已分配大小，提示词较长时用`OLLAMA_CONTEXT_LENGTH`调大。"
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "提示：不要用三个相似的示例，而应变化（一个简单、一个困难、一个边界情况），并保持各示例中标签措辞完全一致。"
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "本地模型提示词工程的常见错误有哪些？",
        "items": [
          "**所有模型都用同一组采样参数。** Ollama、llama.cpp和各模型卡的取值不同，请读模型卡。",
          "**长提示词时沿用默认上下文。** Ollama的默认值取决于显存；用`ollama ps`检查，必要时设置`OLLAMA_CONTEXT_LENGTH`。",
          "**手写聊天模板的token。** 让运行环境应用模板；只有了解模型格式时，才用`--chat-template`或Modelfile的`TEMPLATE`覆盖。",
          "**只用文字要求输出JSON。** 使用`format` schema（Ollama）或`--json-schema`（llama.cpp），并校验结果。",
          "**一次改动太多。** 每次只改一个变量（措辞、示例、温度、思考），并用同样的测试输入重新运行。"
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "测试方法：准备五到十条你自己的真实输入，把每个版本的提示词与输出一起保存，并在这些输入上比较各版本。本页没有运行自己的基准测试，因此不宣称任何准确率提升。"
          }
        ]
      },
      "regionalContext": {
        "id": "regional-context",
        "title": "地区注意事项",
        "content": [
          "**中国（数据安全法）：** [《数据安全法》](http://www.npc.gov.cn/npc/c2/c30834/202106/t20210610_311888.html)自2021年9月1日起施行，适用于在中国境内开展的数据处理活动。该法本身并未要求模型必须在本地部署。",
          "**中国（个人信息保护法）：** 提示词、测试样例或输出中含有个人信息时，适用[《个人信息保护法》](http://www.npc.gov.cn/npc/c2/c30834/202108/t20210820_313088.html)。向境外提供个人信息须满足第三十八条规定的条件；第四十条对关键信息基础设施运营者和处理量达到规定数量的处理者另有境内存储要求。在本地迭代提示词时，只要未启用云端功能、插件或外部日志，测试提示词就不会发送给云端模型提供商。",
          "**中国（生成式人工智能服务）：** [《生成式人工智能服务管理暂行办法》](https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm)适用于向境内公众提供生成式人工智能服务；企业等研发、应用该技术但未向境内公众提供服务的，不适用该办法。其他法律义务仍然适用。",
          "以上为一般信息，不构成法律意见。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "关于本地LLM提示词的常见问题",
        "faqs": [
          {
            "q": "为什么本地模型会忽略我的系统提示词？",
            "a": "只有聊天模板中有对应位置时，系统消息才会生效；Ollama文档称`SYSTEM`指令在模板中“if applicable”才会使用。请确认模型是经过指令微调的聊天模型、运行环境应用了它的模板，并且整个提示词能放进上下文。基础模型可能不遵循聊天式指令。"
          },
          {
            "q": "Ollama默认使用多大的上下文？",
            "a": "取决于显存：低于24 GiB为4k tokens，24至48 GiB为32k，48 GiB及以上为256k（docs.ollama.com/context-length）。Modelfile参考写的是num_ctx 2048，Aider文档也描述了2k的默认值，因此来源之间存在冲突。运行`ollama ps`查看已分配的上下文，并用`OLLAMA_CONTEXT_LENGTH`修改。"
          },
          {
            "q": "本地模型应该用“请一步一步思考”吗？",
            "a": "只有当模型自身没有思考模式，并且用你的输入测试后确认有帮助时才用。Qwen3这类思考型模型会先推理再回答，Ollama通过`think`选项提供该功能。最初的思维链论文的主要结果来自一个5400亿参数的模型，不要假定小模型也有同样效果。"
          },
          {
            "q": "Qwen3应该用哪些采样设置？",
            "a": "按Qwen3模型卡：思考模式temperature 0.6、top_p 0.95、top_k 20、min_p 0；非思考模式temperature 0.7、top_p 0.8、top_k 20、min_p 0。模型卡不建议使用贪婪解码。请查看你所用具体模型的模型卡，因为其他系列公布的取值不同。"
          },
          {
            "q": "如何从Ollama得到有效的JSON？",
            "a": "在`/api/chat`的`format`字段传入JSON schema，并在提示词中也描述该schema。Ollama文档两者都推荐，并建议用0之类的低温度获得确定性输出。schema只固定形状，取值请在代码中校验。"
          },
          {
            "q": "应该用多少个少样本示例？",
            "a": "没有固定数量。先用两三个简短而多样的示例，在五到十条你自己的输入上与零样本比较，只有结果改善才继续增加。每个示例都消耗上下文，请确认整个提示词放得下。"
          },
          {
            "q": "不同本地模型可以用同一个提示词吗？",
            "a": "经常可以，但不总是。聊天模板、思考行为和推荐采样值因模型系列而异；请在你实际运行的模型和量化版本上重新测试，模型更新后也要再测。"
          },
          {
            "q": "把本地模型服务器暴露到网络安全吗？",
            "a": "没有保护就不安全。Ollama的本地API不要求认证（[Ollama文档](https://docs.ollama.com/api/authentication)），绑定到0.0.0.0后，任何能访问该端口的人都可以使用。请保持在localhost，或在前面放置防火墙或带认证的反向代理。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[思维链提示词详解](/zh/prompt-engineering/chain-of-thought-prompting) -- 用结构化推理获得更好的输出。",
          "[用LoRA微调本地LLM](/zh/local-llms/fine-tuning-local-llms-lora) -- 何时需要在提示词工程之外调整模型。",
          "[本地RAG 2026：检索增强生成](/zh/local-llms/local-rag-2026) -- 为提示词加入文档检索。",
          "[使用LangGraph和Ollama的本地AI智能体](/zh/local-llms/local-ai-agents-langgraph-ollama) -- 智能体在内部用提示词选择工具。",
          "[如何安装Ollama](/zh/local-llms/how-to-install-ollama) -- 搭建本地LLM环境。",
          "[2026本地开源LLM推荐](/zh/local-llms/top-open-source-models-ollama) -- 为你的提示词需求选择模型。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Ollama：API认证](https://docs.ollama.com/api/authentication) — API认证 — 本地API不要求认证。",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM、TEMPLATE和参数默认值（对照2026-12-05发布的Ollama v0.40.22核对）。",
          "[Ollama context length](https://docs.ollama.com/context-length) — 按显存划分的默认上下文及修改方法。",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format`字段与schema建议。",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — `think`选项与`message.thinking`。",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — 思考与非思考模式的采样值，以及贪婪解码警告。",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — 推荐采样值。",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — 参数与默认值（llama.cpp构建b13171是2026-12-11的最新版本）。",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — 本地服务器端点。",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — 关于Ollama上下文上限的警告。",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — 最初的思维链论文。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "本地LLM提示词工程2026：聊天模板与采样参数设置",
      "description": "本地LLM提示词工程：聊天模板、系统提示词、思考模式、JSON结构化输出，以及依据Ollama文档和模型卡整理的采样参数取值、常见错误与测试方法。",
      "url": "https://www.promptquorum.com/zh/local-llms/prompt-engineering-for-local-models",
      "inLanguage": "zh",
      "datePublished": "2026-04-04",
      "dateModified": "2026-12-12",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "本地LLM提示词工程"
        },
        {
          "@type": "Thing",
          "name": "聊天模板"
        },
        {
          "@type": "Thing",
          "name": "Ollama系统提示词"
        },
        {
          "@type": "Thing",
          "name": "JSON schema结构化输出"
        },
        {
          "@type": "Thing",
          "name": "LLM采样参数"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "如何在Ollama中设置系统提示词",
      "inLanguage": "zh",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "编写包含SYSTEM指令和采样值的Modelfile",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "创建自定义模型",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "运行自定义模型",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "检查已分配的上下文和处理器",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "zh",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "为什么本地模型会忽略我的系统提示词？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "只有聊天模板中有对应位置时，系统消息才会生效；Ollama文档称`SYSTEM`指令在模板中“if applicable”才会使用。请确认模型是经过指令微调的聊天模型、运行环境应用了它的模板，并且整个提示词能放进上下文。基础模型可能不遵循聊天式指令。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollama默认使用多大的上下文？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "取决于显存：低于24 GiB为4k tokens，24至48 GiB为32k，48 GiB及以上为256k（docs.ollama.com/context-length）。Modelfile参考写的是num_ctx 2048，Aider文档也描述了2k的默认值，因此来源之间存在冲突。运行`ollama ps`查看已分配的上下文，并用`OLLAMA_CONTEXT_LENGTH`修改。"
          }
        },
        {
          "@type": "Question",
          "name": "本地模型应该用“请一步一步思考”吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "只有当模型自身没有思考模式，并且用你的输入测试后确认有帮助时才用。Qwen3这类思考型模型会先推理再回答，Ollama通过`think`选项提供该功能。最初的思维链论文的主要结果来自一个5400亿参数的模型，不要假定小模型也有同样效果。"
          }
        },
        {
          "@type": "Question",
          "name": "Qwen3应该用哪些采样设置？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "按Qwen3模型卡：思考模式temperature 0.6、top_p 0.95、top_k 20、min_p 0；非思考模式temperature 0.7、top_p 0.8、top_k 20、min_p 0。模型卡不建议使用贪婪解码。请查看你所用具体模型的模型卡，因为其他系列公布的取值不同。"
          }
        },
        {
          "@type": "Question",
          "name": "如何从Ollama得到有效的JSON？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "在`/api/chat`的`format`字段传入JSON schema，并在提示词中也描述该schema。Ollama文档两者都推荐，并建议用0之类的低温度获得确定性输出。schema只固定形状，取值请在代码中校验。"
          }
        },
        {
          "@type": "Question",
          "name": "应该用多少个少样本示例？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "没有固定数量。先用两三个简短而多样的示例，在五到十条你自己的输入上与零样本比较，只有结果改善才继续增加。每个示例都消耗上下文，请确认整个提示词放得下。"
          }
        },
        {
          "@type": "Question",
          "name": "不同本地模型可以用同一个提示词吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "经常可以，但不总是。聊天模板、思考行为和推荐采样值因模型系列而异；请在你实际运行的模型和量化版本上重新测试，模型更新后也要再测。"
          }
        },
        {
          "@type": "Question",
          "name": "把本地模型服务器暴露到网络安全吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "没有保护就不安全。Ollama的本地API不要求认证（[Ollama文档](https://docs.ollama.com/api/authentication)），绑定到0.0.0.0后，任何能访问该端口的人都可以使用。请保持在localhost，或在前面放置防火墙或带认证的反向代理。"
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "zh",
      "name": "本地LLM提示词工程检查清单",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "查看模型卡",
          "description": "阅读你所用具体模型的聊天模板、思考模式和推荐采样值。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "设置上下文大小",
          "description": "用`ollama ps`确认已分配的上下文，提示词较长时调大。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "约束输出格式",
          "description": "传入JSON schema（Ollama的`format`、llama.cpp的`--json-schema`）并校验结果。"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "用自己的输入测试",
          "description": "每次只改一个变量，并在五到十条真实输入上比较各版本。"
        }
      ]
    }
  },
  ko: {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Advanced Techniques",
    "heroImage": "/images/prompt-engineering-for-local-models-overview-hero-ko.webp",
    "title": "로컬 LLM 프롬프트 엔지니어링 2026: 템플릿과 샘플링",
    "seoTitle": "로컬 LLM 프롬프트 엔지니어링 2026: 템플릿과 샘플링",
    "intro": "로컬 모델은 클라우드 API와 달리 프롬프트로 가릴 수 없는 차이가 있습니다. 채팅 템플릿, 컨텍스트 크기, 샘플링 설정을 직접 관리하며, 모델 계열마다 권장값이 따로 공개되어 있습니다. 이 가이드는 Ollama, llama.cpp, LM Studio에서 무엇을 설정할지, 사고(thinking) 모델을 어떻게 다룰지, 구조화된 출력을 어떻게 얻을지, 자신의 예시로 프롬프트를 어떻게 테스트할지 설명합니다.",
    "metaDescription": "로컬 LLM 프롬프트 엔지니어링: 채팅 템플릿, 시스템 프롬프트, 사고 모드, JSON 출력, Ollama 문서와 모델 카드의 샘플링 값을 정리합니다.",
    "publishDate": "2026-04-04",
    "dateModified": "2026-12-11",
    "leadAnswerBlock": "**로컬 모델은 실행 환경이 올바른 채팅 템플릿을 적용하고, 컨텍스트 창이 프롬프트 전체를 담고, 샘플링 값이 모델 카드와 맞을 때 잘 답합니다. 프롬프트 문구는 이 세 가지 설정 다음입니다.**",
    "audience": "Ollama, llama.cpp, LM Studio로 로컬 LLM을 실행하는 분",
    "readTime": "9분 읽기",
    "educationalLevel": "Intermediate",
    "primaryTerm": "prompt engineering",
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "빠른 사실",
        "anchor": "#quick-facts"
      },
      {
        "label": "클라우드 API와 로컬 실행 환경",
        "anchor": "#differences"
      },
      {
        "label": "Chain-of-Thought는 아직 유효한가",
        "anchor": "#chain-of-thought"
      },
      {
        "label": "구조화된 출력(JSON)",
        "anchor": "#structured-output"
      },
      {
        "label": "시스템 프롬프트와 채팅 템플릿",
        "anchor": "#system-prompt-formats"
      },
      {
        "label": "샘플링 값",
        "anchor": "#temperature-sampling"
      },
      {
        "label": "Few-Shot 예시",
        "anchor": "#few-shot"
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
        "items": [
          "먼저 모델 카드를 읽으세요. 채팅 템플릿, 사고 모드 유무, 작성자가 권장하는 샘플링 값이 나와 있습니다(예: Qwen3는 사고 모드에서 temperature 0.6, top_p 0.95, top_k 20).",
          "채팅 템플릿은 실행 환경이 적용하게 하세요. Ollama, LM Studio, llama.cpp는 모델에서 템플릿을 읽으므로 특수 토큰을 직접 붙여 넣지 마세요.",
          "컨텍스트 크기는 의도적으로 설정하세요. Ollama는 VRAM에 따라 기본값을 정하며, 예시가 많은 긴 프롬프트는 이를 넘을 수 있습니다. `ollama ps`로 할당 크기를 확인하세요.",
          "JSON이 필요하면 Ollama의 `format` 필드에 스키마를 전달하고, 프롬프트에도 스키마를 설명하며, 낮은 temperature를 사용하세요.",
          "예시와 Chain-of-Thought는 자신의 입력으로 한 테스트에서 이점이 확인될 때만 추가하세요. 사고 모델은 답하기 전에 이미 추론합니다."
        ],
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "로컬 모델의 프롬프트 엔지니어링은 실행 환경 설정(채팅 템플릿, 컨텍스트 크기, 모델 카드의 샘플링 값)에서 시작하고, 그다음에 문구, 예시, 추론 지시를 다룹니다."
          },
          {
            "type": "plain-terms",
            "text": "쉽게 말해 로컬 모델의 품질은 주변 설정에 달려 있습니다. 템플릿, 메모리, 각종 조절값을 먼저 맞춘 뒤 프롬프트 문장을 다듬고 자신의 예시로 테스트하세요."
          }
        ]
      },
      "quickFacts": {
        "id": "quick-facts",
        "title": "빠른 사실",
        "items": [
          "**Ollama 샘플링 기본값(Modelfile 레퍼런스):** temperature 0.8, top_k 40, top_p 0.9, min_p 0.0, repeat_penalty 1.0(비활성), num_predict -1.",
          "**Ollama 기본 컨텍스트(컨텍스트 길이 문서):** VRAM 24 GiB 미만 4k 토큰, 24~48 GiB 32k, 48 GiB 이상 256k. Modelfile 레퍼런스는 여전히 num_ctx 2048로 표기하므로 실제 값은 `ollama ps`로 확인하세요.",
          "**Qwen3 모델 카드:** 사고 모드 temperature 0.6, top_p 0.95, top_k 20, min_p 0. 비사고 모드 0.7, 0.8, 20, 0. 카드는 그리디 디코딩을 권장하지 않습니다.",
          "**Qwen3-Coder-30B-A3B-Instruct 모델 카드:** temperature 0.7, top_p 0.8, top_k 20, repetition_penalty 1.05.",
          "**llama.cpp llama-cli 기본값:** temperature 0.80, top_k 40, top_p 0.95, repeat penalty 1.00. 채팅 템플릿은 모델 메타데이터에서 읽으며 `--json-schema`로 출력을 제한할 수 있습니다.",
          "**Chain-of-Thought 출처:** Wei et al.(2022)은 핵심 결과를 5,400억 파라미터 모델에서 보고했습니다. 작은 로컬 모델에서의 효과는 가정하지 말고 테스트해야 합니다."
        ]
      },
      "differences": {
        "id": "differences",
        "title": "로컬 실행 환경은 클라우드 API와 어떻게 다른가요?",
        "rows": [
          {
            "항목": "컨텍스트 창",
            "클라우드 API": "제공자가 고정",
            "로컬 환경": "직접 설정, 메모리 사용",
            "권장 사항": "설정 후 `ollama ps`로 확인"
          },
          {
            "항목": "채팅 템플릿",
            "클라우드 API": "API가 적용",
            "로컬 환경": "모델 메타데이터에서 읽음",
            "권장 사항": "특수 토큰을 직접 쓰지 않기"
          },
          {
            "항목": "샘플링",
            "클라우드 API": "제공자 기본값",
            "로컬 환경": "도구마다 다름",
            "권장 사항": "모델 카드에서 시작"
          },
          {
            "항목": "사고 모드",
            "클라우드 API": "제공자가 정의",
            "로컬 환경": "모델에 따라 다름",
            "권장 사항": "지원 시 `think` 사용"
          },
          {
            "항목": "구조화된 출력",
            "클라우드 API": "제공자 기능",
            "로컬 환경": "`format`(Ollama), `--json-schema`",
            "권장 사항": "스키마 전달 후 검증"
          },
          {
            "항목": "시스템 프롬프트",
            "클라우드 API": "요청 필드",
            "로컬 환경": "Modelfile 또는 `system` 메시지",
            "권장 사항": "짧고 구체적으로"
          }
        ],
        "columns": [
          "항목",
          "클라우드 API",
          "로컬 환경",
          "권장 사항"
        ]
      },
      "chainOfThought": {
        "id": "chain-of-thought",
        "title": "로컬 모델에서 Chain-of-Thought는 아직 도움이 되나요?",
        "content": [
          "**모델이 이미 스스로 추론하는지에 따라 다릅니다.** Qwen3처럼 사고 모드가 있는 모델은 답변 전에 추론을 생성합니다. Ollama는 `think` 옵션으로 이를 제공하고 `message.thinking`으로 돌려줍니다. 이런 모델에 “단계별로 생각하세요”를 덧붙이면 대개 모델이 원래 하던 일을 반복할 뿐입니다.",
          "사고 모드가 없는 모델에서는 최종 답 전에 단계를 쓰게 하면 산술이나 다단계 질문에 도움이 될 수 있습니다. 원 논문(Wei et al., 2022)은 핵심 결과를 5,400억 파라미터 모델에서 보고했으므로, 의존하기 전에 자신의 모델과 입력으로 효과를 시험하세요.",
          "스크립트가 파싱할 수 있도록 최종 답을 별도 줄(예: “Final answer:”)에 쓰게 하고, 같은 질문 5~10개를 지시가 있을 때와 없을 때 각각 실행하세요. 에이전트가 도구를 고를 때 추론을 쓰는 방식은 [LangGraph와 Ollama로 만드는 로컬 AI 에이전트](/ko/local-llms/local-ai-agents-langgraph-ollama)를 참고하세요."
        ],
        "callouts": [
          {
            "type": "💡",
            "text": "제안: 다단계 추론과 계획에는 사고를 켜 두고, 단순 추출이나 서식 작업에는 `\"think\": false`로 끄세요. 후자에서는 추론 텍스트가 길이만 늘립니다."
          }
        ],
        "codeBlock": "import requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nTHINK = False  # True: Qwen3 reasons first; Ollama returns it in message.thinking\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": THINK,\n    \"messages\": [{\"role\": \"user\", \"content\":\n        \"Solve 17 * 24 step by step, then give the result on a last line starting with 'Final answer:'.\"}],\n    \"options\": {\"temperature\": 0.7, \"top_p\": 0.8, \"top_k\": 20},  # Qwen3 non-thinking values; use 0.6 / 0.95 / 20 when THINK = True\n}, timeout=300)\nmsg = r.json()[\"message\"]\nif THINK:\n    print(\"THINKING:\", msg.get(\"thinking\", \"\"))\nprint(msg[\"content\"])",
        "codeLanguage": "python"
      },
      "structuredOutput": {
        "id": "structured-output",
        "title": "로컬 모델에서 신뢰할 수 있는 JSON을 얻으려면?",
        "content": [
          "**프롬프트에서 JSON만 요청하지 말고 Ollama의 `format` 필드에 JSON 스키마를 전달하세요.** Ollama 문서에 따르면 `format`의 스키마는 응답을 그 구조로 제한합니다. 또한 모델을 안내하도록 스키마를 문자열로 프롬프트에도 넣고, 더 결정적인 출력을 위해 0 같은 낮은 temperature를 쓰라고 권장합니다.",
          "llama.cpp는 llama-cli의 `--json-schema`로 같은 기능을 제공하고, LM Studio도 개발자 문서에 구조화된 출력을 다룹니다. 사용하는 모델, 버전, 엔드포인트가 지원하는지 확인하세요. 구조화된 추출이 필요한 검색 파이프라인은 [로컬 RAG](/ko/local-llms/local-rag-2026)를 참고하세요.",
          "스키마는 응답의 형태를 고정할 뿐 값의 정확성을 보장하지 않습니다. 내용은 자신의 코드에서 검증하세요."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "스키마가 없으면 모델이 JSON을 설명 문장이나 Markdown 코드 블록으로 감쌀 수 있습니다. “JSON으로만 답하세요” 같은 문구는 이를 줄이지만 강제하지는 않습니다."
          }
        ],
        "codeBlock": "import json\nimport requests\n\n# Precondition: Ollama is running and the model is pulled:  ollama pull qwen3:8b\nschema = {\n    \"type\": \"object\",\n    \"properties\": {\n        \"person\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"location\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n        \"organization\": {\"type\": \"array\", \"items\": {\"type\": \"string\"}},\n    },\n    \"required\": [\"person\", \"location\", \"organization\"],\n}\nprompt = (\"Extract the entities from the text. Reply as JSON that matches this schema: \"\n          + json.dumps(schema) + \"\\n\\nText: Ada Lovelace met Charles Babbage in London.\")\n\nr = requests.post(\"http://localhost:11434/api/chat\", json={\n    \"model\": \"qwen3:8b\",\n    \"stream\": False,\n    \"think\": False,\n    \"format\": schema,  # constrains the response to the schema\n    \"messages\": [{\"role\": \"user\", \"content\": prompt}],\n    \"options\": {\"temperature\": 0},\n}, timeout=300)\nprint(json.loads(r.json()[\"message\"][\"content\"]))  # shape is enforced; still validate the values",
        "codeLanguage": "python"
      },
      "systemPromptFormats": {
        "id": "system-prompt-formats",
        "title": "Ollama, LM Studio, llama.cpp에서 시스템 프롬프트와 템플릿은 어떻게 설정하나요?",
        "content": [
          "**시스템 프롬프트는 모델의 채팅 템플릿에 들어가며, 그 템플릿은 실행 환경이 대신 적용합니다.** Ollama 문서는 `SYSTEM` 명령이 “specifies the system message to be used in the template, if applicable”이라고 설명하므로, 시스템 자리가 없는 템플릿에서는 무시될 수 있습니다.",
          "Ollama: 아래 Modelfile을 저장하고 `ollama create py-helper -f Modelfile`을 실행한 뒤 `ollama run py-helper`를 실행하세요. API 호출에서는 시스템 프롬프트를 역할이 `system`인 메시지로 보냅니다.",
          "llama.cpp: `llama-cli -m model.gguf -sys \"You are a Python reviewer.\"`는 시스템 프롬프트를 설정합니다(“if applicable, depending on chat template”). 템플릿은 모델 메타데이터에서 읽고 `--chat-template`으로 덮어씁니다.",
          "LM Studio: 채팅 설정의 시스템 프롬프트 칸을 쓰거나, OpenAI 호환 서버에 `system` 메시지를 보내세요(문서 예시는 `http://localhost:1234/v1` 사용). 호환성은 지원되는 엔드포인트에 한하므로 의존하는 호출은 직접 테스트하세요."
        ],
        "callouts": [
          {
            "type": "⚠️",
            "text": "경고: `OLLAMA_HOST=0.0.0.0`을 설정하거나 다른 방식으로 포트를 노출하면, 접속할 수 있는 누구나 모델을 사용할 수 있습니다. Ollama의 로컬 API는 인증을 요구하지 않습니다([Ollama 문서](https://docs.ollama.com/api/authentication)). 방화벽이나 인증이 있는 리버스 프록시를 사용하고, 다른 로컬 서버도 문서에 달리 적혀 있지 않은 한 같게 취급하세요."
          }
        ],
        "codeBlock": "# Modelfile  (then: ollama create py-helper -f Modelfile)\nFROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20",
        "codeLanguage": "text"
      },
      "temperatureSampling": {
        "id": "temperature-sampling",
        "title": "로컬 모델에는 어떤 샘플링 값을 써야 하나요?",
        "content": [
          "**모델 카드의 값에서 시작하고 한 번에 하나씩만 바꾸세요.** Ollama와 llama.cpp는 기본값이 달라(아래 표) 같은 모델도 도구에 따라 다르게 동작할 수 있습니다.",
          "Qwen3는 사고 모드와 비사고 모드의 값을 따로 제시하고, 그리디 디코딩을 쓰지 말라고 합니다(카드에 따르면 “can lead to performance degradation and endless repetitions”). Qwen3-Coder-30B-A3B-Instruct 카드는 temperature 0.7, top_p 0.8, top_k 20, repetition_penalty 1.05를 제시합니다.",
          "낮은 temperature는 출력을 더 재현 가능하게 하지만, 그리디 디코딩을 경고하는 모델 카드는 “사실에는 0” 같은 일반 규칙보다 우선합니다. Ollama의 구조화 출력 문서는 결정적 JSON이 필요할 때만 0을 제안합니다."
        ],
        "callouts": [
          {
            "type": "📌",
            "text": "참고: Ollama Modelfile 레퍼런스에서 repeat_penalty는 1.0(비활성)입니다. 1.1을 권하는 오래된 조언은 모델 카드나 자신의 테스트가 뒷받침할 때에만 직접 바꾸는 설정입니다."
          }
        ],
        "rows": [
          {
            "설정": "temperature",
            "Ollama 기본": "0.8",
            "llama.cpp 기본": "0.80",
            "Qwen3 카드(사고/비사고)": "0.6 / 0.7"
          },
          {
            "설정": "top_p",
            "Ollama 기본": "0.9",
            "llama.cpp 기본": "0.95",
            "Qwen3 카드(사고/비사고)": "0.95 / 0.8"
          },
          {
            "설정": "top_k",
            "Ollama 기본": "40",
            "llama.cpp 기본": "40",
            "Qwen3 카드(사고/비사고)": "20 / 20"
          },
          {
            "설정": "repeat penalty",
            "Ollama 기본": "1.0(꺼짐)",
            "llama.cpp 기본": "1.00(꺼짐)",
            "Qwen3 카드(사고/비사고)": "명시 없음"
          }
        ],
        "columns": [
          "설정",
          "Ollama 기본",
          "llama.cpp 기본",
          "Qwen3 카드(사고/비사고)"
        ]
      },
      "fewShot": {
        "id": "few-shot",
        "title": "Few-Shot 예시는 언제 도움이 되나요?",
        "content": [
          "**출력 형식이나 라벨 집합이 특이할 때 예시가 가장 도움이 되지만, 컨텍스트를 소비합니다.** 쉬운 사례, 어려운 사례, 경계 사례처럼 짧고 다양한 예시 몇 개가 긴 설명보다 형식을 잘 보여 줍니다. 모든 모델에 맞는 고정 개수는 없습니다. 2~3개로 시작해 자신의 테스트 입력에서 제로샷과 비교하세요.",
          "예시마다 컨텍스트를 소비합니다. Aider의 Ollama 문서는 Ollama가 컨텍스트 한도를 넘는 내용을 알리지 않고 버린다고 경고합니다. `ollama ps`로 할당 크기를 확인하고, 프롬프트가 길면 `OLLAMA_CONTEXT_LENGTH`로 늘리세요."
        ],
        "callouts": [
          {
            "type": "🛠️",
            "text": "팁: 비슷한 예시 세 개 대신 쉬운 것, 어려운 것, 경계 사례로 다양하게 구성하고, 모든 예시에서 라벨 표기를 동일하게 유지하세요."
          }
        ],
        "codeBlock": "Classify the sentiment as positive, negative or neutral. Reply with one word.\n\nText: I love this product!\nLabel: positive\n\nText: Worst experience ever.\nLabel: negative\n\nText: It's okay, nothing special.\nLabel: neutral\n\nText: This is amazing!\nLabel:",
        "codeLanguage": "text"
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "로컬 모델 프롬프트 엔지니어링에서 흔한 실수는 무엇인가요?",
        "items": [
          "**모든 모델에 같은 샘플링 값 사용.** Ollama, llama.cpp, 각 모델 카드가 서로 다릅니다. 카드를 읽으세요.",
          "**긴 프롬프트에서 컨텍스트를 기본값으로 두기.** Ollama 기본값은 VRAM에 따라 다릅니다. `ollama ps`로 확인하고 필요하면 `OLLAMA_CONTEXT_LENGTH`를 설정하세요.",
          "**채팅 템플릿 토큰을 직접 쓰기.** 템플릿은 실행 환경이 적용하게 하고, 모델의 형식을 알 때만 `--chat-template`이나 Modelfile의 `TEMPLATE`로 덮어쓰세요.",
          "**JSON을 문장으로만 요청하기.** `format` 스키마(Ollama)나 `--json-schema`(llama.cpp)를 쓰고 결과를 검증하세요.",
          "**한 번에 여러 가지를 바꾸기.** 변수(문구, 예시, temperature, 사고) 하나만 바꾸고 같은 테스트 입력으로 다시 실행하세요."
        ],
        "callouts": [
          {
            "type": "📍",
            "text": "테스트 구성: 자신의 실제 입력 5~10개를 준비하고, 프롬프트 버전마다 출력을 함께 저장해 그 입력으로 버전을 비교하세요. 이 페이지는 자체 벤치마크를 실행하지 않았으므로 정확도 향상을 주장하지 않습니다."
          }
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "로컬 LLM 프롬프트에 대한 자주 묻는 질문",
        "faqs": [
          {
            "q": "로컬 모델이 시스템 프롬프트를 무시하는 이유는 무엇인가요?",
            "a": "시스템 메시지는 채팅 템플릿에 그 자리가 있을 때만 작동합니다. Ollama 문서에 따르면 `SYSTEM` 명령은 템플릿에서 “if applicable” 사용됩니다. 모델이 지시 튜닝된 채팅 모델인지, 실행 환경이 그 템플릿을 적용하는지, 프롬프트 전체가 컨텍스트에 들어가는지 확인하세요. 베이스 모델은 채팅식 지시를 따르지 않을 수 있습니다."
          },
          {
            "q": "Ollama의 기본 컨텍스트 크기는 얼마인가요?",
            "a": "VRAM에 따라 다릅니다. 24 GiB 미만은 4k 토큰, 24~48 GiB는 32k, 48 GiB 이상은 256k입니다(docs.ollama.com/context-length). Modelfile 레퍼런스는 num_ctx 2048을 적고 Aider 문서도 2k 기본값을 설명하므로 출처가 서로 충돌합니다. `ollama ps`로 할당된 컨텍스트를 확인하고 `OLLAMA_CONTEXT_LENGTH`로 변경하세요."
          },
          {
            "q": "로컬 모델에 “단계별로 생각하세요”를 써야 하나요?",
            "a": "모델에 자체 사고 모드가 없고, 자신의 입력으로 한 테스트에서 도움이 확인될 때만 쓰세요. Qwen3 같은 사고 모델은 답하기 전에 추론하며, Ollama는 `think` 옵션으로 이를 제공합니다. 원 논문은 핵심 결과를 5,400억 파라미터 모델에서 보고했으므로 작은 모델에서도 같은 효과가 있다고 가정하지 마세요."
          },
          {
            "q": "Qwen3에는 어떤 샘플링 설정을 써야 하나요?",
            "a": "Qwen3 모델 카드에 따르면 사고 모드는 temperature 0.6, top_p 0.95, top_k 20, min_p 0이고, 비사고 모드는 temperature 0.7, top_p 0.8, top_k 20, min_p 0입니다. 카드는 그리디 디코딩을 권장하지 않습니다. 다른 계열은 다른 값을 공개하므로 사용하는 정확한 모델의 카드를 확인하세요."
          },
          {
            "q": "Ollama에서 유효한 JSON을 얻으려면?",
            "a": "`/api/chat`의 `format` 필드에 JSON 스키마를 전달하고 프롬프트에서도 스키마를 설명하세요. Ollama 문서는 두 가지를 모두 권장하며, 결정적 출력을 위해 0 같은 낮은 temperature도 권합니다. 스키마는 형태만 고정하므로 값은 코드에서 검증하세요."
          },
          {
            "q": "Few-Shot 예시는 몇 개를 써야 하나요?",
            "a": "고정된 개수는 없습니다. 짧고 다양한 예시 2~3개로 시작해 자신의 입력 5~10개에서 제로샷과 비교하고, 결과가 좋아질 때만 늘리세요. 예시마다 컨텍스트를 쓰므로 프롬프트 전체가 들어가는지 확인하세요."
          },
          {
            "q": "같은 프롬프트를 다른 로컬 모델에도 쓸 수 있나요?",
            "a": "자주 가능하지만 항상은 아닙니다. 채팅 템플릿, 사고 동작, 권장 샘플링 값은 모델 계열마다 다릅니다. 실제로 실행하는 정확한 모델과 양자화로 다시 테스트하고, 모델이 업데이트된 뒤에도 다시 확인하세요."
          },
          {
            "q": "로컬 모델 서버를 네트워크에 공개해도 안전한가요?",
            "a": "보호 없이는 안전하지 않습니다. Ollama의 로컬 API는 인증을 요구하지 않고([Ollama 문서](https://docs.ollama.com/api/authentication)), 0.0.0.0에 바인딩하면 포트에 접속할 수 있는 누구나 사용할 수 있습니다. localhost에 두거나 앞에 방화벽이나 인증이 있는 리버스 프록시를 두세요."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Chain-of-Thought 프롬프팅 설명](/ko/prompt-engineering/chain-of-thought-prompting) -- 더 나은 출력을 위한 구조화된 추론.",
          "[LoRA로 로컬 LLM 파인튜닝](/ko/local-llms/fine-tuning-local-llms-lora) -- 프롬프트 엔지니어링을 넘어 모델을 조정할 때.",
          "[로컬 RAG 2026: 검색 증강 생성](/ko/local-llms/local-rag-2026) -- 프롬프트에 문서 검색을 더하기.",
          "[LangGraph와 Ollama로 만드는 로컬 AI 에이전트](/ko/local-llms/local-ai-agents-langgraph-ollama) -- 에이전트는 내부적으로 프롬프트로 도구를 고릅니다.",
          "[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) -- 로컬 LLM 환경 준비하기.",
          "[2026 로컬 오픈소스 LLM 추천](/ko/local-llms/top-open-source-models-ollama) -- 프롬프트 용도에 맞는 모델 고르기."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ollama: API 인증](https://docs.ollama.com/api/authentication) — API 인증 — 로컬 API는 인증을 요구하지 않습니다.",
          "[Ollama Modelfile reference](https://docs.ollama.com/modelfile) — SYSTEM, TEMPLATE, 파라미터 기본값(2026-12-05 출시된 Ollama v0.40.22 기준으로 확인).",
          "[Ollama context length](https://docs.ollama.com/context-length) — VRAM별 기본 컨텍스트와 변경 방법.",
          "[Ollama structured outputs](https://docs.ollama.com/capabilities/structured-outputs) — `format` 필드와 스키마 팁.",
          "[Ollama thinking](https://docs.ollama.com/capabilities/thinking) — `think` 옵션과 `message.thinking`.",
          "[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B) — 사고/비사고 모드 샘플링 값과 그리디 디코딩 경고.",
          "[Qwen3-Coder-30B-A3B-Instruct model card](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) — 권장 샘플링 값.",
          "[llama.cpp llama-cli README](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md) — 플래그와 기본값(llama.cpp 빌드 b13171이 2026-12-11 기준 최신 릴리스).",
          "[LM Studio OpenAI compatibility](https://lmstudio.ai/docs/developer/openai-compat) — 로컬 서버 엔드포인트.",
          "[Aider: Ollama](https://aider.chat/docs/llms/ollama.html) — Ollama 컨텍스트 한도에 대한 경고.",
          "[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903) — 원 Chain-of-Thought 논문."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "로컬 LLM 프롬프트 엔지니어링 2026: 템플릿과 샘플링",
      "description": "로컬 LLM 프롬프트 엔지니어링: 채팅 템플릿, 시스템 프롬프트, 사고 모드, JSON 출력, Ollama 문서와 모델 카드의 샘플링 값을 정리합니다.",
      "url": "https://www.promptquorum.com/ko/local-llms/prompt-engineering-for-local-models",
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
          "name": "로컬 LLM 프롬프트 엔지니어링"
        },
        {
          "@type": "Thing",
          "name": "채팅 템플릿"
        },
        {
          "@type": "Thing",
          "name": "Ollama 시스템 프롬프트"
        },
        {
          "@type": "Thing",
          "name": "JSON 스키마 구조화 출력"
        },
        {
          "@type": "Thing",
          "name": "LLM 샘플링 파라미터"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "LM Studio"
        },
        {
          "@type": "SoftwareApplication",
          "name": "llama.cpp"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Ollama에서 시스템 프롬프트를 설정하는 방법",
      "inLanguage": "ko",
      "totalTime": "PT5M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "SYSTEM 명령과 샘플링 값이 있는 Modelfile 작성",
          "text": "FROM qwen3:8b\nSYSTEM \"\"\"You are a careful Python reviewer. Answer in English. Show corrected code in one block.\"\"\"\nPARAMETER temperature 0.7\nPARAMETER top_p 0.8\nPARAMETER top_k 20"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "사용자 지정 모델 생성",
          "text": "ollama create py-helper -f Modelfile"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "사용자 지정 모델 실행",
          "text": "ollama run py-helper"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "할당된 컨텍스트와 프로세서 확인",
          "text": "ollama ps"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "ko",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "로컬 모델이 시스템 프롬프트를 무시하는 이유는 무엇인가요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "시스템 메시지는 채팅 템플릿에 그 자리가 있을 때만 작동합니다. Ollama 문서에 따르면 `SYSTEM` 명령은 템플릿에서 “if applicable” 사용됩니다. 모델이 지시 튜닝된 채팅 모델인지, 실행 환경이 그 템플릿을 적용하는지, 프롬프트 전체가 컨텍스트에 들어가는지 확인하세요. 베이스 모델은 채팅식 지시를 따르지 않을 수 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama의 기본 컨텍스트 크기는 얼마인가요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VRAM에 따라 다릅니다. 24 GiB 미만은 4k 토큰, 24~48 GiB는 32k, 48 GiB 이상은 256k입니다(docs.ollama.com/context-length). Modelfile 레퍼런스는 num_ctx 2048을 적고 Aider 문서도 2k 기본값을 설명하므로 출처가 서로 충돌합니다. `ollama ps`로 할당된 컨텍스트를 확인하고 `OLLAMA_CONTEXT_LENGTH`로 변경하세요."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 모델에 “단계별로 생각하세요”를 써야 하나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "모델에 자체 사고 모드가 없고, 자신의 입력으로 한 테스트에서 도움이 확인될 때만 쓰세요. Qwen3 같은 사고 모델은 답하기 전에 추론하며, Ollama는 `think` 옵션으로 이를 제공합니다. 원 논문은 핵심 결과를 5,400억 파라미터 모델에서 보고했으므로 작은 모델에서도 같은 효과가 있다고 가정하지 마세요."
          }
        },
        {
          "@type": "Question",
          "name": "Qwen3에는 어떤 샘플링 설정을 써야 하나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Qwen3 모델 카드에 따르면 사고 모드는 temperature 0.6, top_p 0.95, top_k 20, min_p 0이고, 비사고 모드는 temperature 0.7, top_p 0.8, top_k 20, min_p 0입니다. 카드는 그리디 디코딩을 권장하지 않습니다. 다른 계열은 다른 값을 공개하므로 사용하는 정확한 모델의 카드를 확인하세요."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama에서 유효한 JSON을 얻으려면?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "`/api/chat`의 `format` 필드에 JSON 스키마를 전달하고 프롬프트에서도 스키마를 설명하세요. Ollama 문서는 두 가지를 모두 권장하며, 결정적 출력을 위해 0 같은 낮은 temperature도 권합니다. 스키마는 형태만 고정하므로 값은 코드에서 검증하세요."
          }
        },
        {
          "@type": "Question",
          "name": "Few-Shot 예시는 몇 개를 써야 하나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "고정된 개수는 없습니다. 짧고 다양한 예시 2~3개로 시작해 자신의 입력 5~10개에서 제로샷과 비교하고, 결과가 좋아질 때만 늘리세요. 예시마다 컨텍스트를 쓰므로 프롬프트 전체가 들어가는지 확인하세요."
          }
        },
        {
          "@type": "Question",
          "name": "같은 프롬프트를 다른 로컬 모델에도 쓸 수 있나요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "자주 가능하지만 항상은 아닙니다. 채팅 템플릿, 사고 동작, 권장 샘플링 값은 모델 계열마다 다릅니다. 실제로 실행하는 정확한 모델과 양자화로 다시 테스트하고, 모델이 업데이트된 뒤에도 다시 확인하세요."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 모델 서버를 네트워크에 공개해도 안전한가요?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "보호 없이는 안전하지 않습니다. Ollama의 로컬 API는 인증을 요구하지 않고([Ollama 문서](https://docs.ollama.com/api/authentication)), 0.0.0.0에 바인딩하면 포트에 접속할 수 있는 누구나 사용할 수 있습니다. localhost에 두거나 앞에 방화벽이나 인증이 있는 리버스 프록시를 두세요."
          }
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "inLanguage": "ko",
      "name": "로컬 LLM 프롬프트 엔지니어링 체크리스트",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "모델 카드 확인",
          "description": "사용하는 정확한 모델의 채팅 템플릿, 사고 모드, 권장 샘플링 값을 읽습니다."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "컨텍스트 크기 설정",
          "description": "`ollama ps`로 할당된 컨텍스트를 확인하고 긴 프롬프트에서는 늘립니다."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "출력 형식 제한",
          "description": "JSON 스키마(Ollama `format`, llama.cpp `--json-schema`)를 전달하고 결과를 검증합니다."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "자신의 입력으로 테스트",
          "description": "변수를 하나씩 바꾸고 실제 입력 5~10개에서 버전을 비교합니다."
        }
      ]
    }
  },
}
