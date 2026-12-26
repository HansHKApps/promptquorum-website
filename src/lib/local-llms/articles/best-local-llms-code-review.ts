// Slug: best-local-llms-code-review

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "freshness_tier": "semi_annual",
    "next_refresh_due": "2027-06-11",
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Local LLMs for Code Review in 2026: Models, Licences and Reported Scores",
    "dateModified": "2026-12-11",
    "last_full_refresh": "2026-12-11",
    "next_seo_review_due": "2027-01-15",
    "last_seo_review": "2026-12-11",
    "seoTitle": "Local LLMs for Code Review 2026: Models, Licences, Reported Scores",
    "intro": "**We found no public benchmark that measures how well local models review code, so this page lists open-weights coding models with their licences, sizes and vendor-reported agentic-coding scores instead of a ranking.** Four of the cards we checked list a SWE-bench Verified score: Qwen3.6-35B-A3B (73.4, per Qwen), Qwen3-Coder-Next (70.6, per Qwen), Devstral Small 2 (68.0, per Mistral) and gpt-oss-20b (53.2, per OpenAI's card), each with its own scaffold or settings; try two or three on your own diffs.",
    "metaDescription": "Local coding models for code review: licences, sizes, Ollama downloads and vendor-reported SWE-bench scores, plus what those scores do not measure.",
    "heroImage": "/images/best-local-llms-code-review-hero-en.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**We found no public benchmark that measures how well local models review code, so this page lists open-weights coding models with their licences, sizes and vendor-reported agentic-coding scores instead of a ranking.** Four of the cards we checked list a SWE-bench Verified score: Qwen3.6-35B-A3B (73.4, per Qwen), Qwen3-Coder-Next (70.6, per Qwen), Devstral Small 2 (68.0, per Mistral) and gpt-oss-20b (53.2, per OpenAI's card), each with its own scaffold or settings; try two or three on your own diffs.",
    "audience": "Developers familiar with Ollama or LM Studio optimizing local LLM workflows",
    "readTime": "8 min read",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Model Comparison Table",
        "anchor": "#model-comparison"
      },
      {
        "label": "What the Scores Measure",
        "anchor": "#scores"
      },
      {
        "label": "Memory and Download Size",
        "anchor": "#memory"
      },
      {
        "label": "Setup: Local Code Review Script",
        "anchor": "#setup"
      },
      {
        "label": "Common Mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Related Reading",
        "anchor": "#related-reading"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Key Takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "We found no public benchmark that measures code review quality for local models, so this page compares open-weights coding models by licence, size and the SWE-bench scores their makers report, and recommends testing two or three on your own diffs."
          },
          {
            "type": "plain-terms",
            "text": "The scores quoted for coding models measure whether an AI agent can fix real software issues, which is related to code review but not the same task. Treat them as a rough signal from the model makers, then try a candidate on your own code before you rely on it."
          }
        ],
        "items": [
          "**No review benchmark:** the scores below measure agents resolving GitHub issues (SWE-bench), reported by the model makers. We did not run them.",
          "**Qwen3.8-27B and Qwen4-35B-A3B:** both Apache 2.0. Qwen reports 61.7 on SWE-bench Pro for Qwen3.8-27B (18 GB Ollama download); Qwen4-35B-A3B (37 GB) has no SWE-bench score on its card.",
          "**Qwen3.6-35B-A3B:** Apache 2.0, 35B total / 3B active parameters, 73.4 on SWE-bench Verified per Qwen.",
          "**Devstral Small 2:** Apache 2.0, 24B parameters, 68.0 on SWE-bench Verified per Mistral; 15 GB Ollama download.",
          "**Scaffolds differ:** each vendor used its own agent setup, so 73.4, 70.6, 68.0 and 53.2 are not a head-to-head result.",
          "**Memory:** Ollama downloads for the listed models range from 14 GB to 65 GB; context length adds to that.",
          "**Method:** try two or three models on your own diffs and compare the findings by hand.",
          "**Role:** treat model output as suggestions; a human still reviews and tests the change."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "Model Comparison Table",
        "rows": [
          {
            "Model": "Qwen3.8-27B",
            "Parameters": "27B",
            "Licence": "Apache 2.0",
            "Ollama download": "18 GB",
            "Reported score": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "Model": "Qwen4-35B-A3B",
            "Parameters": "35B / 3B active + 20B embeddings",
            "Licence": "Apache 2.0",
            "Ollama download": "37 GB",
            "Reported score": "—"
          },
          {
            "Model": "Qwen3.6-35B-A3B",
            "Parameters": "35B / 3B active",
            "Licence": "Apache 2.0",
            "Ollama download": "23 GB",
            "Reported score": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "Model": "Devstral Small 2",
            "Parameters": "24B",
            "Licence": "Apache 2.0",
            "Ollama download": "15 GB",
            "Reported score": "SWE-V 68.0 (Mistral)"
          },
          {
            "Model": "Qwen3-Coder-30B-A3B",
            "Parameters": "30.5B / 3.3B active",
            "Licence": "Apache 2.0",
            "Ollama download": "19 GB",
            "Reported score": "—"
          },
          {
            "Model": "Qwen3-Coder-Next",
            "Parameters": "80B / 3B active",
            "Licence": "Apache 2.0",
            "Ollama download": "52 GB",
            "Reported score": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "Model": "gpt-oss-20b",
            "Parameters": "21B / 3.6B active",
            "Licence": "Apache 2.0",
            "Ollama download": "14 GB",
            "Reported score": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "Model": "gpt-oss-120b",
            "Parameters": "117B / 5.1B active",
            "Licence": "Apache 2.0",
            "Ollama download": "65 GB",
            "Reported score": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "Model": "Qwen2.5-Coder-32B",
            "Parameters": "32.8B",
            "Licence": "Apache 2.0",
            "Ollama download": "20 GB",
            "Reported score": "—"
          },
          {
            "Model": "Llama 3.3 70B",
            "Parameters": "70B",
            "Licence": "Llama 3.3 Community",
            "Ollama download": "43 GB",
            "Reported score": "—"
          }
        ],
        "columns": [
          "Model",
          "Parameters",
          "Licence",
          "Ollama download",
          "Reported score"
        ],
        "note": "\"—\" means the card we cite shows no SWE-bench score. The gpt-oss cells repeat entries from the Hugging Face cards (20b with reasoning set to medium). SWE-V = SWE-bench Verified, Pro = SWE-bench Pro; scores come from each vendor and use different agent scaffolds. Dates and sources are listed under Sources."
      },
      "scores": {
        "id": "scores",
        "title": "What the Scores Measure",
        "items": [
          "**Task:** SWE-bench Verified measures whether an agent resolves real GitHub issues in a test harness ([swebench.com](https://www.swebench.com/)). It does not measure how many bugs a model finds when it reviews a diff.",
          "**Source and harness:** Qwen reports its Qwen3.6-35B-A3B scores with an internal agent scaffold (bash and file-edit tools, 200K context), per that model card. Mistral publishes 68.0 for Devstral Small 2 on its own card, and the Qwen3-Coder-Next card lists 70.6. The 70.6, 73.4 and 68.0 figures come from different scaffolds, so do not compare them as equals.",
          "**Newer is not always higher:** on the same Qwen card, Qwen3.5-27B is listed at 75.0 on SWE-bench Verified, above Qwen3.6-35B-A3B at 73.4.",
          "**Not coding-specific:** gpt-oss-20b and gpt-oss-120b are general reasoning models from OpenAI. Their Hugging Face cards list evaluation results, including SWE-bench Verified 53.2 for gpt-oss-20b (reasoning set to medium) and SWE-bench Pro 16.2 for gpt-oss-120b; we did not check the settings behind the 120b figure.",
          "**Older models:** Qwen2.5-Coder-32B (Apache 2.0) and Llama 3.3 70B (Llama 3.3 Community Licence) are kept as reference points; we cite no score for them.",
          "**Licences:** Apache 2.0 permits commercial use, modification and redistribution under its conditions, such as keeping notices. The Llama 3.3 Community Licence has its own terms; read the licence text, this is not legal advice."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memory and Download Size",
        "items": [
          "**Download size is a floor, not a budget.** The Ollama sizes in the table are model files at the default tag. Running the model also needs memory for the context (KV cache) and the runtime.",
          "**Our calculation:** file size is roughly parameters times bits per weight divided by 8. For 24B parameters at about 4.9 bits per weight that is about 14.7 GB, close to the 15 GB Ollama lists for Devstral Small 2.",
          "**Vendor statements:** Mistral says Devstral Small 2 is light enough for a single RTX 4090 or a Mac with 32 GB RAM; OpenAI says gpt-oss-20b runs within 16 GB of memory and gpt-oss-120b fits a single 80 GB GPU.",
          "**Mixture-of-experts models:** \"35B / 3B active\" means all 35B parameters must be stored, but about 3B are used per token. Memory follows the total, not the active count.",
          "**Context:** Ollama picks a default context length from available VRAM (docs.ollama.com/context-length), so set it explicitly for long diffs. See [LLM Quantization Explained](/local-llms/llm-quantization-explained) for file sizes by quantization level."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Setup: Local Code Review Script",
        "numberedItems": [
          "Install [Ollama](https://ollama.com/download) (latest release v0.40.22) and download a model with `ollama pull devstral-small-2`.",
          "Save the Python script below as `review.py`. It sends the staged git diff to the local Ollama API with an explicit `num_ctx` so a long diff is not cut off.",
          "Run `git add` for your change, then `python review.py`. Read each finding and check it against the code.",
          "Start as an advisory step. Add it to a pre-commit hook or CI only after you have compared its findings with human review on your own code."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollama listens on 127.0.0.1 by default. If you set `OLLAMA_HOST=0.0.0.0` to share it, be aware that Ollama's local API does not require authentication ([docs](https://docs.ollama.com/api/authentication)): anyone who can reach the port can use it. Keep it behind a firewall or an authenticating proxy."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Reading a SWE-bench score as a code review score. The benchmark measures issue fixing by an agent, not review quality.",
          "Comparing scores from different vendors as if they came from one test. Each vendor used its own scaffold.",
          "Leaving the context length at its default for large diffs. Set `num_ctx` explicitly or the input may be truncated; memory use grows with it.",
          "Treating findings as facts. Models can report bugs that do not exist and miss real ones; we have not measured either rate.",
          "Assuming \"open weights\" means any use is allowed. Read the licence text of the exact model you deploy."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm) -- IDE tools such as Cline for connecting a local model to VS Code or JetBrains",
          "[Local AI Code Review vs. CodeRabbit](/local-llms/local-ai-code-review-vs-coderabbit) -- wiring local models into PR-Agent as a self-hosted alternative to a SaaS review bot, and its limits",
          "[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) -- coding models across size tiers",
          "[LLM Quantization Explained](/local-llms/llm-quantization-explained) -- what Q4_K_M and other levels mean for file size",
          "[How to Run 70B Models on Consumer Hardware](/local-llms/70b-models-consumer-hardware) -- memory needs for 70B-class models",
          "[Local LLM OpenAI-Compatible API](/local-llms/local-llm-openai-compatible-api) -- connect a local model to editors and CI",
          "[Best Local LLMs 2026](/local-llms/best-local-llms) -- models across all task types",
          "[Troubleshooting Local LLM Setup](/local-llms/troubleshooting-local-llm-setup) -- fixing out-of-memory errors"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which local model is best for code review?",
            "a": "We found no public benchmark that ranks local models on code review, so we do not name a winner. Four of the cards we checked list a SWE-bench Verified score: Qwen3.6-35B-A3B (73.4, per Qwen), Qwen3-Coder-Next (70.6, per Qwen), Devstral Small 2 (68.0, per Mistral) and gpt-oss-20b (53.2, per OpenAI's card), measured with different scaffolds or settings. Test two or three on your own diffs."
          },
          {
            "q": "Is a SWE-bench score a code review score?",
            "a": "No. SWE-bench Verified measures whether an agent resolves real GitHub issues in a test harness. Code review means finding problems in a diff, which is a related but different task."
          },
          {
            "q": "How much memory do I need?",
            "a": "The default Ollama downloads in the table range from 14 GB (gpt-oss-20b) to 65 GB (gpt-oss-120b). Add memory for context and the runtime. Mistral states that Devstral Small 2 runs on a single RTX 4090 or a Mac with 32 GB RAM."
          },
          {
            "q": "Can I use these models on commercial code?",
            "a": "Apache 2.0 permits commercial use, modification and redistribution under its conditions, such as keeping notices. The Llama 3.3 Community Licence has its own terms. Read the licence of the exact model; this is not legal advice."
          },
          {
            "q": "How do I stop long diffs from being cut off?",
            "a": "Set `num_ctx` in the request, as in the script above. Without it, Ollama chooses a default context length from your VRAM (4k below 24 GiB, 32k from 24 GiB, 256k from 48 GiB, per docs.ollama.com/context-length). A larger context uses more memory."
          },
          {
            "q": "Will the model invent bugs?",
            "a": "It can. Language models can report problems that do not exist and miss real ones. We have not measured error rates, so verify each finding with tests or by reading the code, and keep a human reviewer."
          },
          {
            "q": "Does my code leave my machine?",
            "a": "With the script above, the diff goes to the Ollama server on your own machine (127.0.0.1:11434 by default). It leaves your machine only if you point the script at another host or use a cloud-hosted model tag, so check what any tool you add sends and where."
          },
          {
            "q": "What prompt should I use for code review?",
            "a": "Name the issue types and the output format, for example: \"Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.\" Pass related files or type definitions when the diff alone lacks context."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- Licence, size and the SWE-bench Pro score quoted here (retrieved 2026-12-26). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- Licence and parameter counts (retrieved 2026-12-26). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- Licence, parameters, context length and the SWE-bench scores quoted here (retrieved 2026-12-11).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- Licence, 24B size, 256k context and the 68.0% SWE-bench Verified score (retrieved 2026-12-11).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- Licence, 30.5B total / 3.3B active parameters, native context (retrieved 2026-12-11).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- Licence, 80B total / 3B active parameters (retrieved 2026-12-11).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- Licence, parameter counts and memory notes for gpt-oss-120b and gpt-oss-20b (retrieved 2026-12-11).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- Default download sizes of the listed models (retrieved 2026-12-11).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- Default context length by VRAM (retrieved 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, released 2026-12-05.",
          "[SWE-bench](https://www.swebench.com/) -- Description of the SWE-bench benchmark.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Licence and model details for Qwen2.5-Coder-32B-Instruct (retrieved 2026-12-11).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Licence and terms for Llama 3.3 70B Instruct (gated access; retrieved 2026-12-11)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/local-llms/best-local-llms-code-review",
      "headline": "Local LLMs for Code Review in 2026: Models, Licences and Reported Scores",
      "description": "Local coding models for code review: licences, sizes, Ollama downloads and vendor-reported SWE-bench scores, plus what those scores do not measure.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "en",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "Which local model is best for code review?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We found no public benchmark that ranks local models on code review, so we do not name a winner. Four of the cards we checked list a SWE-bench Verified score: Qwen3.6-35B-A3B (73.4, per Qwen), Qwen3-Coder-Next (70.6, per Qwen), Devstral Small 2 (68.0, per Mistral) and gpt-oss-20b (53.2, per OpenAI's card), measured with different scaffolds or settings. Test two or three on your own diffs."
          }
        },
        {
          "@type": "Question",
          "name": "Is a SWE-bench score a code review score?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. SWE-bench Verified measures whether an agent resolves real GitHub issues in a test harness. Code review means finding problems in a diff, which is a related but different task."
          }
        },
        {
          "@type": "Question",
          "name": "How much memory do I need?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The default Ollama downloads in the table range from 14 GB (gpt-oss-20b) to 65 GB (gpt-oss-120b). Add memory for context and the runtime. Mistral states that Devstral Small 2 runs on a single RTX 4090 or a Mac with 32 GB RAM."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use these models on commercial code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0 permits commercial use, modification and redistribution under its conditions, such as keeping notices. The Llama 3.3 Community Licence has its own terms. Read the licence of the exact model; this is not legal advice."
          }
        },
        {
          "@type": "Question",
          "name": "How do I stop long diffs from being cut off?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Set `num_ctx` in the request, as in the script above. Without it, Ollama chooses a default context length from your VRAM (4k below 24 GiB, 32k from 24 GiB, 256k from 48 GiB, per docs.ollama.com/context-length). A larger context uses more memory."
          }
        },
        {
          "@type": "Question",
          "name": "Will the model invent bugs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It can. Language models can report problems that do not exist and miss real ones. We have not measured error rates, so verify each finding with tests or by reading the code, and keep a human reviewer."
          }
        },
        {
          "@type": "Question",
          "name": "Does my code leave my machine?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "With the script above, the diff goes to the Ollama server on your own machine (127.0.0.1:11434 by default). It leaves your machine only if you point the script at another host or use a cloud-hosted model tag, so check what any tool you add sends and where."
          }
        },
        {
          "@type": "Question",
          "name": "What prompt should I use for code review?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Name the issue types and the output format, for example: \"Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.\" Pass related files or type definitions when the diff alone lacks context."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Run a Local Code Review Script with Ollama",
      "inLanguage": "en",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Install Ollama and download a model",
          "text": "Install Ollama (ollama.com/download) (latest release v0.40.22) and download a model with ollama pull devstral-small-2."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Save the review script",
          "text": "Save the Python script below as review.py. It sends the staged git diff to the local Ollama API with an explicit num_ctx so a long diff is not cut off."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Stage your change and run the script",
          "text": "Run git add for your change, then python review.py. Read each finding and check it against the code."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Use it as an advisory step first",
          "text": "Start as an advisory step. Add it to a pre-commit hook or CI only after you have compared its findings with human review on your own code."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Open-weights coding models for local code review",
      "inLanguage": "en",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B, Apache 2.0, 18 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings, Apache 2.0, 37 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active, Apache 2.0, 23 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B, Apache 2.0, 15 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active, Apache 2.0, 19 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active, Apache 2.0, 52 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active, Apache 2.0, 14 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active, Apache 2.0, 65 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B, Apache 2.0, 20 GB Ollama download."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B, Llama 3.3 Community, 43 GB Ollama download."
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "LLM locales para revisión de código en 2026: modelos, licencias y puntuaciones publicadas",
    "seoTitle": "LLM locales para revisión de código 2026: modelos, licencias, puntuaciones",
    "intro": "**No encontramos ningún benchmark público que mida cómo revisan código los modelos locales, así que esta página enumera modelos de código de pesos abiertos con su licencia, tamaño y las puntuaciones de agentes que publican sus fabricantes, sin establecer un ranking.** En cuatro de las fichas que comprobamos figura una puntuación SWE-bench Verified: Qwen3.6-35B-A3B (73.4 según Qwen), Qwen3-Coder-Next (70.6 según Qwen), Devstral Small 2 (68.0 según Mistral) y gpt-oss-20b (53.2 según la ficha de OpenAI), cada una con su propio entorno o ajustes; prueba dos o tres con tus propios diffs.",
    "metaDescription": "Modelos de código locales para revisión de código: licencias, tamaños, descargas en Ollama y puntuaciones SWE-bench de los fabricantes, y lo que no miden.",
    "heroImage": "/images/best-local-llms-code-review-hero-es.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**No encontramos ningún benchmark público que mida cómo revisan código los modelos locales, así que esta página enumera modelos de código de pesos abiertos con su licencia, tamaño y las puntuaciones de agentes que publican sus fabricantes, sin establecer un ranking.** En cuatro de las fichas que comprobamos figura una puntuación SWE-bench Verified: Qwen3.6-35B-A3B (73.4 según Qwen), Qwen3-Coder-Next (70.6 según Qwen), Devstral Small 2 (68.0 según Mistral) y gpt-oss-20b (53.2 según la ficha de OpenAI), cada una con su propio entorno o ajustes; prueba dos o tres con tus propios diffs.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Tabla comparativa de modelos",
        "anchor": "#model-comparison"
      },
      {
        "label": "Qué miden las puntuaciones",
        "anchor": "#scores"
      },
      {
        "label": "Memoria y tamaño de descarga",
        "anchor": "#memory"
      },
      {
        "label": "Configuración: script de revisión local",
        "anchor": "#setup"
      },
      {
        "label": "Errores comunes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "#faq"
      },
      {
        "label": "Fuentes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "No encontramos ningún benchmark público que mida la calidad de revisión de código de los modelos locales; esta página compara modelos de código de pesos abiertos por licencia, tamaño y puntuaciones SWE-bench de sus fabricantes, y recomienda probar dos o tres con tus propios diffs."
          },
          {
            "type": "plain-terms",
            "text": "Las puntuaciones citadas miden si un agente de IA sabe resolver problemas reales de software, una tarea parecida a la revisión de código pero no idéntica. Tómalas como una señal aproximada de los fabricantes y prueba un candidato con tu código antes de fiarte."
          }
        ],
        "items": [
          "**Sin benchmark de revisión:** las puntuaciones de abajo miden agentes que resuelven issues de GitHub (SWE-bench), publicadas por los fabricantes. No las hemos ejecutado.",
          "**Qwen3.8-27B y Qwen4-35B-A3B:** ambos Apache 2.0. Qwen publica 61.7 en SWE-bench Pro para Qwen3.8-27B (descarga de 18 GB en Ollama); la ficha de Qwen4-35B-A3B (37 GB) no muestra ninguna puntuación SWE-bench.",
          "**Qwen3.6-35B-A3B:** Apache 2.0, 35B parámetros en total / 3B activos, 73.4 en SWE-bench Verified según Qwen.",
          "**Devstral Small 2:** Apache 2.0, 24B parámetros, 68.0 en SWE-bench Verified según Mistral; descarga de 15 GB en Ollama.",
          "**Entornos distintos:** cada fabricante usó su propio agente; 73.4, 70.6, 68.0 y 53.2 no son un resultado cara a cara.",
          "**Memoria:** las descargas de Ollama de los modelos listados van de 14 GB a 65 GB; la longitud de contexto se suma.",
          "**Método:** prueba dos o tres modelos con tus propios diffs y compara los hallazgos a mano.",
          "**Papel:** trata la salida como sugerencias; una persona sigue revisando y probando el cambio."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "Tabla comparativa de modelos",
        "rows": [
          {
            "Modelo": "Qwen3.8-27B",
            "Parámetros": "27B",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "18 GB",
            "Puntuación publicada": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "Modelo": "Qwen4-35B-A3B",
            "Parámetros": "35B / 3B active + 20B embeddings",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "37 GB",
            "Puntuación publicada": "—"
          },
          {
            "Modelo": "Qwen3.6-35B-A3B",
            "Parámetros": "35B / 3B active",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "23 GB",
            "Puntuación publicada": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "Modelo": "Devstral Small 2",
            "Parámetros": "24B",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "15 GB",
            "Puntuación publicada": "SWE-V 68.0 (Mistral)"
          },
          {
            "Modelo": "Qwen3-Coder-30B-A3B",
            "Parámetros": "30.5B / 3.3B active",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "19 GB",
            "Puntuación publicada": "—"
          },
          {
            "Modelo": "Qwen3-Coder-Next",
            "Parámetros": "80B / 3B active",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "52 GB",
            "Puntuación publicada": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "Modelo": "gpt-oss-20b",
            "Parámetros": "21B / 3.6B active",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "14 GB",
            "Puntuación publicada": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "Modelo": "gpt-oss-120b",
            "Parámetros": "117B / 5.1B active",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "65 GB",
            "Puntuación publicada": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "Modelo": "Qwen2.5-Coder-32B",
            "Parámetros": "32.8B",
            "Licencia": "Apache 2.0",
            "Descarga en Ollama": "20 GB",
            "Puntuación publicada": "—"
          },
          {
            "Modelo": "Llama 3.3 70B",
            "Parámetros": "70B",
            "Licencia": "Llama 3.3 Community",
            "Descarga en Ollama": "43 GB",
            "Puntuación publicada": "—"
          }
        ],
        "columns": [
          "Modelo",
          "Parámetros",
          "Licencia",
          "Descarga en Ollama",
          "Puntuación publicada"
        ],
        "note": "«—» significa que la ficha citada no muestra ninguna puntuación SWE-bench. Las celdas de gpt-oss reproducen entradas de las fichas de Hugging Face (20b con razonamiento en medium). SWE-V = SWE-bench Verified, Pro = SWE-bench Pro; las puntuaciones son de cada fabricante y usan agentes distintos. Las fechas y fuentes están en Fuentes."
      },
      "scores": {
        "id": "scores",
        "title": "Qué miden las puntuaciones",
        "items": [
          "**Tarea:** SWE-bench Verified mide si un agente resuelve issues reales de GitHub en un entorno de pruebas ([swebench.com](https://www.swebench.com/)). No mide cuántos errores encuentra un modelo al revisar un diff.",
          "**Fuente y entorno:** según la ficha de Qwen3.6-35B-A3B, Qwen publica sus puntuaciones con un agente interno (herramientas de bash y edición de archivos, contexto de 200K). Mistral publica el 68.0 de Devstral Small 2 en su propia ficha y la ficha de Qwen3-Coder-Next indica 70.6. Las cifras 70.6, 73.4 y 68.0 proceden de entornos distintos, así que no las compares como equivalentes.",
          "**Más nuevo no siempre es más alto:** en la misma ficha de Qwen, Qwen3.5-27B aparece con 75.0 en SWE-bench Verified, por encima de Qwen3.6-35B-A3B con 73.4.",
          "**No especializados en código:** gpt-oss-20b y gpt-oss-120b son modelos de razonamiento generales de OpenAI. Sus fichas de Hugging Face enumeran resultados de evaluación, entre ellos SWE-bench Verified 53.2 para gpt-oss-20b (razonamiento en medium) y SWE-bench Pro 16.2 para gpt-oss-120b; no comprobamos los ajustes detrás de la cifra del 120b.",
          "**Modelos más antiguos:** Qwen2.5-Coder-32B (Apache 2.0) y Llama 3.3 70B (Llama 3.3 Community License) se mantienen como referencia; no citamos puntuación para ellos.",
          "**Licencias:** Apache 2.0 permite el uso comercial, la modificación y la redistribución bajo sus condiciones, como conservar los avisos. La Llama 3.3 Community License tiene sus propios términos; lee el texto de la licencia, esto no es asesoramiento legal."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memoria y tamaño de descarga",
        "items": [
          "**El tamaño de descarga es un mínimo, no un presupuesto.** Los tamaños de Ollama de la tabla son archivos del modelo en la etiqueta predeterminada. Al ejecutarlo se necesita además memoria para el contexto (caché KV) y el entorno.",
          "**Nuestro cálculo:** el tamaño del archivo es aproximadamente parámetros por bits por peso dividido entre 8. Para 24B parámetros a unos 4.9 bits por peso salen unos 14.7 GB, cerca de los 15 GB que Ollama indica para Devstral Small 2.",
          "**Declaraciones de los fabricantes:** Mistral dice que Devstral Small 2 es lo bastante ligero para una sola RTX 4090 o un Mac con 32 GB de RAM; OpenAI dice que gpt-oss-20b funciona con 16 GB de memoria y que gpt-oss-120b cabe en una sola GPU de 80 GB.",
          "**Modelos de mezcla de expertos:** «35B / 3B activos» significa que hay que almacenar los 35B parámetros, pero se usan unos 3B por token. La memoria sigue al total, no al número activo.",
          "**Contexto:** Ollama elige una longitud de contexto predeterminada según la VRAM disponible (docs.ollama.com/context-length), así que fíjala explícitamente para diffs largos. Consulta [Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) para ver tamaños por nivel."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configuración: script de revisión local",
        "numberedItems": [
          "Instala [Ollama](https://ollama.com/download) (última versión v0.40.22) y descarga un modelo con `ollama pull devstral-small-2`.",
          "Guarda el script de Python de abajo como `review.py`. Envía el diff de Git en staging a la API local de Ollama con un `num_ctx` explícito para que un diff largo no se corte.",
          "Ejecuta `git add` con tu cambio y luego `python review.py`. Lee cada hallazgo y compruébalo en el código.",
          "Empieza como paso consultivo. Añádelo a un hook de pre-commit o a CI solo después de comparar sus hallazgos con una revisión humana sobre tu propio código."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollama escucha por defecto en 127.0.0.1. Si configuras `OLLAMA_HOST=0.0.0.0` para compartirlo, ten en cuenta que la API local de Ollama no requiere autenticación ([documentación](https://docs.ollama.com/api/authentication)): cualquiera que alcance el puerto puede usarla. Mantenla tras un cortafuegos o un proxy con autenticación."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Leer una puntuación SWE-bench como puntuación de revisión de código. El benchmark mide la resolución de issues por un agente, no la calidad de la revisión.",
          "Comparar puntuaciones de distintos fabricantes como si vinieran de una sola prueba. Cada uno usó su propio montaje.",
          "Dejar la longitud de contexto por defecto con diffs grandes. Fija `num_ctx` explícitamente o la entrada puede truncarse; el uso de memoria crece con ella.",
          "Tratar los hallazgos como hechos. Los modelos pueden señalar errores que no existen y pasar por alto otros reales; no hemos medido ninguna de las dos tasas.",
          "Suponer que «pesos abiertos» permite cualquier uso. Lee el texto de la licencia del modelo exacto que despliegas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejor asistente de código con IA para LLM local](/es/local-llms/best-ai-coding-assistant-local-llm) -- herramientas de IDE como Cline para conectar un modelo local a VS Code o JetBrains",
          "[Revisión de código con IA local vs CodeRabbit](/es/local-llms/local-ai-code-review-vs-coderabbit) -- conectar modelos locales a PR-Agent como alternativa autoalojada a un bot SaaS, y sus límites",
          "[Mejores LLM locales para programar](/es/local-llms/best-local-llms-for-coding) -- modelos de código por tamaños",
          "[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) -- qué significan Q4_K_M y otros niveles para el tamaño de archivo",
          "[Cómo ejecutar modelos de 70B en hardware de consumo](/es/local-llms/70b-models-consumer-hardware) -- necesidades de memoria de modelos de clase 70B",
          "[LLM local con API compatible con OpenAI](/es/local-llms/local-llm-openai-compatible-api) -- conectar un modelo local a editores y CI",
          "[Mejores LLM locales 2026](/es/local-llms/best-local-llms) -- modelos para todo tipo de tareas",
          "[Solución de problemas de LLM local](/es/local-llms/troubleshooting-local-llm-setup) -- resolver errores de memoria insuficiente"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué modelo local es mejor para revisar código?",
            "a": "No encontramos ningún benchmark público que clasifique modelos locales en revisión de código, así que no nombramos un ganador. En cuatro de las fichas que comprobamos figura una puntuación SWE-bench Verified: Qwen3.6-35B-A3B (73.4 según Qwen), Qwen3-Coder-Next (70.6 según Qwen), Devstral Small 2 (68.0 según Mistral) y gpt-oss-20b (53.2 según la ficha de OpenAI), medidas con entornos o ajustes distintos. Prueba dos o tres con tus diffs."
          },
          {
            "q": "¿Es una puntuación SWE-bench una puntuación de revisión de código?",
            "a": "No. SWE-bench Verified mide si un agente resuelve issues reales de GitHub en un entorno de pruebas. Revisar código es encontrar problemas en un diff, una tarea relacionada pero distinta."
          },
          {
            "q": "¿Cuánta memoria necesito?",
            "a": "Las descargas predeterminadas de Ollama de la tabla van de 14 GB (gpt-oss-20b) a 65 GB (gpt-oss-120b). Suma memoria para el contexto y el entorno. Mistral indica que Devstral Small 2 funciona en una sola RTX 4090 o un Mac con 32 GB de RAM."
          },
          {
            "q": "¿Puedo usar estos modelos con código comercial?",
            "a": "Apache 2.0 permite el uso comercial, la modificación y la redistribución bajo sus condiciones, como conservar los avisos. La Llama 3.3 Community License tiene sus propios términos. Lee la licencia del modelo exacto; esto no es asesoramiento legal."
          },
          {
            "q": "¿Cómo evito que se corten los diffs largos?",
            "a": "Fija `num_ctx` en la petición, como en el script de arriba. Sin él, Ollama elige una longitud de contexto predeterminada según tu VRAM (4k por debajo de 24 GiB, 32k desde 24 GiB, 256k desde 48 GiB, según docs.ollama.com/context-length). Un contexto mayor usa más memoria."
          },
          {
            "q": "¿Puede el modelo inventar errores?",
            "a": "Sí puede. Los modelos de lenguaje pueden señalar problemas que no existen y pasar por alto otros reales. No hemos medido tasas de error; verifica cada hallazgo con pruebas o leyendo el código, y mantén a un revisor humano."
          },
          {
            "q": "¿Sale mi código de mi equipo?",
            "a": "Con el script de arriba, el diff va al servidor de Ollama de tu propio equipo (127.0.0.1:11434 por defecto). Solo sale si apuntas el script a otro host o usas una etiqueta de modelo alojado en la nube; comprueba qué envía y adónde cualquier herramienta que añadas."
          },
          {
            "q": "¿Qué prompt debo usar para la revisión de código?",
            "a": "Indica los tipos de problema y el formato de salida, por ejemplo: «Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.» Adjunta archivos relacionados o definiciones de tipos cuando el diff solo no dé contexto suficiente."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- Licencia, tamaño y la puntuación SWE-bench Pro citada aquí (consultado el 2026-12-26). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- Licencia y número de parámetros (consultado el 2026-12-26). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- Licencia, parámetros, longitud de contexto y puntuaciones SWE-bench citadas aquí (consultado el 2026-12-11).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- Licencia, tamaño de 24B, contexto de 256k y puntuación SWE-bench Verified de 68.0 % (consultado el 2026-12-11).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- Licencia, 30.5B parámetros en total / 3.3B activos, contexto nativo (consultado el 2026-12-11).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- Licencia, 80B parámetros en total / 3B activos (consultado el 2026-12-11).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- Licencia, número de parámetros y notas de memoria de gpt-oss-120b y gpt-oss-20b (consultado el 2026-12-11).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- Tamaños de descarga predeterminados de los modelos listados (consultado el 2026-12-11).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- Longitud de contexto predeterminada según la VRAM (consultado el 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, publicada el 2026-12-05.",
          "[SWE-bench](https://www.swebench.com/) -- Descripción del benchmark SWE-bench.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Licencia y detalles del modelo Qwen2.5-Coder-32B-Instruct (consultado el 2026-12-11).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Licencia y condiciones de Llama 3.3 70B Instruct (acceso bajo solicitud; consultado el 2026-12-11)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/es/local-llms/best-local-llms-code-review",
      "headline": "LLM locales para revisión de código en 2026: modelos, licencias y puntuaciones publicadas",
      "description": "Modelos de código locales para revisión de código: licencias, tamaños, descargas en Ollama y puntuaciones SWE-bench de los fabricantes, y lo que no miden.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "es",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "¿Qué modelo local es mejor para revisar código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No encontramos ningún benchmark público que clasifique modelos locales en revisión de código, así que no nombramos un ganador. En cuatro de las fichas que comprobamos figura una puntuación SWE-bench Verified: Qwen3.6-35B-A3B (73.4 según Qwen), Qwen3-Coder-Next (70.6 según Qwen), Devstral Small 2 (68.0 según Mistral) y gpt-oss-20b (53.2 según la ficha de OpenAI), medidas con entornos o ajustes distintos. Prueba dos o tres con tus diffs."
          }
        },
        {
          "@type": "Question",
          "name": "¿Es una puntuación SWE-bench una puntuación de revisión de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. SWE-bench Verified mide si un agente resuelve issues reales de GitHub en un entorno de pruebas. Revisar código es encontrar problemas en un diff, una tarea relacionada pero distinta."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuánta memoria necesito?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Las descargas predeterminadas de Ollama de la tabla van de 14 GB (gpt-oss-20b) a 65 GB (gpt-oss-120b). Suma memoria para el contexto y el entorno. Mistral indica que Devstral Small 2 funciona en una sola RTX 4090 o un Mac con 32 GB de RAM."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo usar estos modelos con código comercial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0 permite el uso comercial, la modificación y la redistribución bajo sus condiciones, como conservar los avisos. La Llama 3.3 Community License tiene sus propios términos. Lee la licencia del modelo exacto; esto no es asesoramiento legal."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo evito que se corten los diffs largos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fija `num_ctx` en la petición, como en el script de arriba. Sin él, Ollama elige una longitud de contexto predeterminada según tu VRAM (4k por debajo de 24 GiB, 32k desde 24 GiB, 256k desde 48 GiB, según docs.ollama.com/context-length). Un contexto mayor usa más memoria."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puede el modelo inventar errores?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí puede. Los modelos de lenguaje pueden señalar problemas que no existen y pasar por alto otros reales. No hemos medido tasas de error; verifica cada hallazgo con pruebas o leyendo el código, y mantén a un revisor humano."
          }
        },
        {
          "@type": "Question",
          "name": "¿Sale mi código de mi equipo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Con el script de arriba, el diff va al servidor de Ollama de tu propio equipo (127.0.0.1:11434 por defecto). Solo sale si apuntas el script a otro host o usas una etiqueta de modelo alojado en la nube; comprueba qué envía y adónde cualquier herramienta que añadas."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué prompt debo usar para la revisión de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Indica los tipos de problema y el formato de salida, por ejemplo: «Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.» Adjunta archivos relacionados o definiciones de tipos cuando el diff solo no dé contexto suficiente."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Cómo ejecutar un script de revisión de código local con Ollama",
      "inLanguage": "es",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Instala Ollama y descarga un modelo",
          "text": "Instala Ollama (ollama.com/download) (última versión v0.40.22) y descarga un modelo con ollama pull devstral-small-2."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Guarda el script de revisión",
          "text": "Guarda el script de Python de abajo como review.py. Envía el diff de Git en staging a la API local de Ollama con un num_ctx explícito para que un diff largo no se corte."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Prepara tu cambio y ejecuta el script",
          "text": "Ejecuta git add con tu cambio y luego python review.py. Lee cada hallazgo y compruébalo en el código."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Úsalo primero como paso consultivo",
          "text": "Empieza como paso consultivo. Añádelo a un hook de pre-commit o a CI solo después de comparar sus hallazgos con una revisión humana sobre tu propio código."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Modelos de código de pesos abiertos para revisión de código local",
      "inLanguage": "es",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B, Apache 2.0, descarga de 18 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings, Apache 2.0, descarga de 37 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active, Apache 2.0, descarga de 23 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B, Apache 2.0, descarga de 15 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active, Apache 2.0, descarga de 19 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active, Apache 2.0, descarga de 52 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active, Apache 2.0, descarga de 14 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active, Apache 2.0, descarga de 65 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B, Apache 2.0, descarga de 20 GB en Ollama."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B, Llama 3.3 Community, descarga de 43 GB en Ollama."
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "نماذج LLM المحلية لمراجعة الشيفرة في 2026: النماذج والتراخيص والدرجات المعلنة",
    "seoTitle": "نماذج LLM المحلية لمراجعة الشيفرة 2026: النماذج والتراخيص والدرجات المعلنة",
    "intro": "**لم نجد اختبارًا عامًا يقيس جودة مراجعة النماذج المحلية للشيفرة، لذلك تعرض هذه الصفحة نماذج برمجة مفتوحة الأوزان مع تراخيصها وأحجامها ودرجات الوكلاء التي أعلنتها الشركات المطورة، بدل ترتيب.** في أربع من البطاقات التي فحصناها درجة SWE-bench Verified: Qwen3.6-35B-A3B (73.4 بحسب Qwen) وQwen3-Coder-Next (70.6 بحسب Qwen) وDevstral Small 2 (68.0 بحسب Mistral) وgpt-oss-20b (53.2 بحسب بطاقة OpenAI)، ولكلٍّ منها إعداد اختبار خاص؛ جرّب نموذجين أو ثلاثة على فروق الشيفرة (diffs) الخاصة بك.",
    "metaDescription": "نماذج برمجة محلية لمراجعة الشيفرة: التراخيص والأحجام وتنزيلات Ollama ودرجات SWE-bench التي تعلنها الشركات، وما لا تقيسه هذه الدرجات.",
    "heroImage": "/images/best-local-llms-code-review-hero-ar.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**لم نجد اختبارًا عامًا يقيس جودة مراجعة النماذج المحلية للشيفرة، لذلك تعرض هذه الصفحة نماذج برمجة مفتوحة الأوزان مع تراخيصها وأحجامها ودرجات الوكلاء التي أعلنتها الشركات المطورة، بدل ترتيب.** في أربع من البطاقات التي فحصناها درجة SWE-bench Verified: Qwen3.6-35B-A3B (73.4 بحسب Qwen) وQwen3-Coder-Next (70.6 بحسب Qwen) وDevstral Small 2 (68.0 بحسب Mistral) وgpt-oss-20b (53.2 بحسب بطاقة OpenAI)، ولكلٍّ منها إعداد اختبار خاص؛ جرّب نموذجين أو ثلاثة على فروق الشيفرة (diffs) الخاصة بك.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "جدول مقارنة النماذج",
        "anchor": "#model-comparison"
      },
      {
        "label": "ماذا تقيس الدرجات",
        "anchor": "#scores"
      },
      {
        "label": "الذاكرة وحجم التنزيل",
        "anchor": "#memory"
      },
      {
        "label": "الإعداد: سكربت مراجعة محلي",
        "anchor": "#setup"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "#common-mistakes"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "#related-reading"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "#faq"
      },
      {
        "label": "المصادر",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "لم نجد اختبارًا عامًا يقيس جودة مراجعة الشيفرة للنماذج المحلية؛ لذلك تقارن هذه الصفحة نماذج البرمجة مفتوحة الأوزان بحسب الترخيص والحجم ودرجات SWE-bench التي تعلنها شركاتها، وتوصي بتجربة نموذجين أو ثلاثة على فروق الشيفرة الخاصة بك."
          },
          {
            "type": "plain-terms",
            "text": "تقيس الدرجات المذكورة ما إذا كان وكيل ذكاء اصطناعي قادرًا على إصلاح مشكلات برمجية حقيقية، وهي مهمة قريبة من مراجعة الشيفرة لكنها ليست المهمة نفسها. اعتبرها إشارة تقريبية من الشركات المطورة، ثم جرّب المرشح على شيفرتك قبل الاعتماد عليه."
          }
        ],
        "items": [
          "**لا اختبار خاصًّا بالمراجعة:** الدرجات أدناه تقيس وكلاء يحلّون مشكلات GitHub (SWE-bench) وتعلنها الشركات المطورة. لم نشغّلها نحن.",
          "**Qwen3.8-27B وQwen4-35B-A3B:** كلاهما بترخيص Apache 2.0. تعلن Qwen القيمة 61.7 في SWE-bench Pro للنموذج Qwen3.8-27B (تنزيل Ollama بحجم 18 GB)، أما بطاقة Qwen4-35B-A3B (37 GB) فلا تعرض أي درجة SWE-bench.",
          "**Qwen3.6-35B-A3B:** ترخيص Apache 2.0، ‏35B معامل إجمالًا / 3B نشطة، والقيمة 73.4 في SWE-bench Verified بحسب Qwen.",
          "**Devstral Small 2:** ترخيص Apache 2.0، ‏24B معامل، والقيمة 68.0 في SWE-bench Verified بحسب Mistral؛ تنزيل Ollama بحجم 15 GB.",
          "**إعدادات مختلفة:** استخدمت كل شركة إعداد وكيل خاصًا بها؛ فالقيم 73.4 و70.6 و68.0 و53.2 ليست مقارنة مباشرة.",
          "**الذاكرة:** تتراوح تنزيلات Ollama للنماذج المدرجة بين 14 GB و65 GB، ويُضاف إليها طول السياق.",
          "**الطريقة:** جرّب نموذجين أو ثلاثة على فروق الشيفرة الخاصة بك وقارن الملاحظات يدويًّا.",
          "**الدور:** تعامل مع المخرجات على أنها اقتراحات؛ يبقى مراجع بشري يفحص التغيير ويختبره."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "جدول مقارنة النماذج",
        "rows": [
          {
            "النموذج": "Qwen3.8-27B",
            "المعاملات": "27B",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "18 GB",
            "الدرجة المعلنة": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "النموذج": "Qwen4-35B-A3B",
            "المعاملات": "35B / 3B active + 20B embeddings",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "37 GB",
            "الدرجة المعلنة": "—"
          },
          {
            "النموذج": "Qwen3.6-35B-A3B",
            "المعاملات": "35B / 3B active",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "23 GB",
            "الدرجة المعلنة": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "النموذج": "Devstral Small 2",
            "المعاملات": "24B",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "15 GB",
            "الدرجة المعلنة": "SWE-V 68.0 (Mistral)"
          },
          {
            "النموذج": "Qwen3-Coder-30B-A3B",
            "المعاملات": "30.5B / 3.3B active",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "19 GB",
            "الدرجة المعلنة": "—"
          },
          {
            "النموذج": "Qwen3-Coder-Next",
            "المعاملات": "80B / 3B active",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "52 GB",
            "الدرجة المعلنة": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "النموذج": "gpt-oss-20b",
            "المعاملات": "21B / 3.6B active",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "14 GB",
            "الدرجة المعلنة": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "النموذج": "gpt-oss-120b",
            "المعاملات": "117B / 5.1B active",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "65 GB",
            "الدرجة المعلنة": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "النموذج": "Qwen2.5-Coder-32B",
            "المعاملات": "32.8B",
            "الترخيص": "Apache 2.0",
            "تنزيل Ollama": "20 GB",
            "الدرجة المعلنة": "—"
          },
          {
            "النموذج": "Llama 3.3 70B",
            "المعاملات": "70B",
            "الترخيص": "Llama 3.3 Community",
            "تنزيل Ollama": "43 GB",
            "الدرجة المعلنة": "—"
          }
        ],
        "columns": [
          "النموذج",
          "المعاملات",
          "الترخيص",
          "تنزيل Ollama",
          "الدرجة المعلنة"
        ],
        "note": "تعني «—» أن البطاقة التي نستشهد بها لا تعرض أي درجة SWE-bench. تعرض خلايا gpt-oss إدخالات من بطاقات Hugging Face (20b مع الاستدلال على medium). SWE-V = SWE-bench Verified، وPro = SWE-bench Pro؛ الدرجات من الشركات نفسها وبإعدادات وكلاء مختلفة. التواريخ والمصادر مذكورة في قسم المصادر."
      },
      "scores": {
        "id": "scores",
        "title": "ماذا تقيس الدرجات",
        "items": [
          "**المهمة:** يقيس SWE-bench Verified ما إذا كان وكيل يحلّ مشكلات GitHub حقيقية داخل بيئة اختبار ([swebench.com](https://www.swebench.com/)). ولا يقيس عدد الأخطاء التي يجدها نموذج عند مراجعة diff.",
          "**المصدر وبيئة الاختبار:** بحسب بطاقة Qwen3.6-35B-A3B، تعلن Qwen درجاتها بإعداد وكيل داخلي (أدوات bash وتحرير الملفات وسياق 200K). وتنشر Mistral القيمة 68.0 لـ Devstral Small 2 في بطاقتها، وتذكر بطاقة Qwen3-Coder-Next القيمة 70.6. القيم 70.6 و73.4 و68.0 جاءت من إعدادات مختلفة، فلا تقارنها على أنها متكافئة.",
          "**الأحدث ليس دائمًا الأعلى:** في بطاقة Qwen نفسها، يظهر Qwen3.5-27B بالقيمة 75.0 في SWE-bench Verified، أعلى من Qwen3.6-35B-A3B بالقيمة 73.4.",
          "**ليست متخصصة في البرمجة:** gpt-oss-20b وgpt-oss-120b نموذجا استدلال عامان من OpenAI. تعرض بطاقتاهما على Hugging Face نتائج تقييم، منها SWE-bench Verified بقيمة 53.2 لـ gpt-oss-20b (الاستدلال على medium) وSWE-bench Pro بقيمة 16.2 لـ gpt-oss-120b؛ ولم نتحقق من الإعدادات وراء قيمة 120b.",
          "**نماذج أقدم:** نُبقي Qwen2.5-Coder-32B (ترخيص Apache 2.0) وLlama 3.3 70B (ترخيص Llama 3.3 Community License) كنقاط مرجعية؛ ولا نذكر لهما درجة.",
          "**التراخيص:** يسمح Apache 2.0 بالاستخدام التجاري والتعديل وإعادة التوزيع وفق شروطه، مثل الإبقاء على الإشعارات. أما Llama 3.3 Community License فله شروطه الخاصة؛ اقرأ نص الترخيص، وهذا ليس استشارة قانونية."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "الذاكرة وحجم التنزيل",
        "items": [
          "**حجم التنزيل حدّ أدنى لا ميزانية.** أحجام Ollama في الجدول هي ملفات النموذج بالوسم الافتراضي. يحتاج التشغيل أيضًا إلى ذاكرة للسياق (ذاكرة KV المؤقتة) وللبيئة التشغيلية.",
          "**حسابنا:** حجم الملف تقريبًا المعاملات × البتات لكل وزن ÷ 8. لـ 24B معامل بنحو 4.9 بت لكل وزن يكون الناتج نحو 14.7 GB، وهو قريب من 15 GB التي تذكرها Ollama لـ Devstral Small 2.",
          "**تصريحات الشركات:** تقول Mistral إن Devstral Small 2 خفيف بما يكفي لبطاقة RTX 4090 واحدة أو لجهاز Mac بذاكرة 32 GB؛ وتقول OpenAI إن gpt-oss-20b يعمل ضمن ذاكرة 16 GB وإن gpt-oss-120b يتسع لوحدة معالجة رسومية واحدة بسعة 80 GB.",
          "**نماذج مزيج الخبراء:** تعني «35B / 3B نشطة» أن المعاملات الـ 35B كلها يجب تخزينها، لكن نحو 3B فقط تُستخدم لكل رمز (token). تتبع الذاكرة العدد الإجمالي لا النشط.",
          "**السياق:** تختار Ollama طول سياق افتراضيًّا بحسب VRAM المتاحة (docs.ollama.com/context-length)، لذا حدّده صراحةً مع فروق الشيفرة الطويلة. راجع [شرح تكميم نماذج LLM](/ar/local-llms/llm-quantization-explained) لأحجام الملفات بحسب مستوى التكميم."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "الإعداد: سكربت مراجعة محلي",
        "numberedItems": [
          "ثبّت [Ollama](https://ollama.com/download) (أحدث إصدار v0.40.22) ونزّل نموذجًا بالأمر `ollama pull devstral-small-2`.",
          "احفظ سكربت Python أدناه باسم `review.py`. يرسل diff المرحَّل في Git إلى واجهة Ollama المحلية مع `num_ctx` صريح حتى لا يُقتطع diff طويل.",
          "نفّذ `git add` لتغييرك ثم `python review.py`. اقرأ كل ملاحظة وتحقق منها في الشيفرة.",
          "ابدأ بخطوة استشارية. أضف السكربت إلى pre-commit hook أو إلى CI بعد أن تقارن ملاحظاته بمراجعة بشرية على شيفرتك."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "تستمع Ollama افتراضيًّا على 127.0.0.1. إذا ضبطت `OLLAMA_HOST=0.0.0.0` لمشاركتها، فاعلم أن واجهة Ollama المحلية لا تتطلب مصادقة ([الوثائق](https://docs.ollama.com/api/authentication))؛ يمكن لأي شخص يصل إلى المنفذ استخدامها. أبقِها خلف جدار ناري أو وكيل يفرض المصادقة."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "قراءة درجة SWE-bench على أنها درجة مراجعة شيفرة. الاختبار يقيس إصلاح المشكلات بواسطة وكيل لا جودة المراجعة.",
          "مقارنة درجات شركات مختلفة كأنها من اختبار واحد. استخدمت كل شركة إعدادها الخاص.",
          "ترك طول السياق على الافتراضي مع فروق كبيرة. حدّد `num_ctx` صراحةً وإلا قد يُقتطع الإدخال؛ ويزداد استهلاك الذاكرة معه.",
          "معاملة الملاحظات كحقائق. قد تبلّغ النماذج عن أخطاء غير موجودة وتفوّت أخرى حقيقية؛ لم نقِس أيًّا من النسبتين.",
          "افتراض أن «الأوزان المفتوحة» تعني السماح بأي استخدام. اقرأ نص ترخيص النموذج الذي تنشره بالتحديد."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل مساعد برمجة بالذكاء الاصطناعي لنماذج LLM المحلية](/ar/local-llms/best-ai-coding-assistant-local-llm) -- أدوات IDE مثل Cline لربط نموذج محلي بـ VS Code أو JetBrains",
          "[مراجعة الشيفرة بذكاء اصطناعي محلي مقابل CodeRabbit](/ar/local-llms/local-ai-code-review-vs-coderabbit) -- ربط نماذج محلية بـ PR-Agent كبديل مستضاف ذاتيًّا لبوت SaaS، وحدود ذلك",
          "[أفضل نماذج LLM المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) -- نماذج برمجة بفئات أحجام مختلفة",
          "[شرح تكميم نماذج LLM](/ar/local-llms/llm-quantization-explained) -- ما تعنيه Q4_K_M وغيرها من المستويات لحجم الملف",
          "[تشغيل نماذج 70B على عتاد استهلاكي](/ar/local-llms/70b-models-consumer-hardware) -- احتياجات الذاكرة لنماذج فئة 70B",
          "[LLM محلي بواجهة متوافقة مع OpenAI](/ar/local-llms/local-llm-openai-compatible-api) -- ربط نموذج محلي بالمحررات وCI",
          "[أفضل نماذج LLM المحلية 2026](/ar/local-llms/best-local-llms) -- نماذج لجميع أنواع المهام",
          "[استكشاف أخطاء إعداد LLM المحلي](/ar/local-llms/troubleshooting-local-llm-setup) -- إصلاح أخطاء نفاد الذاكرة"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما النموذج المحلي الأنسب لمراجعة الشيفرة؟",
            "a": "لم نجد اختبارًا عامًا يرتّب النماذج المحلية في مراجعة الشيفرة، لذلك لا نسمّي فائزًا. في أربع من البطاقات التي فحصناها درجة SWE-bench Verified: Qwen3.6-35B-A3B (73.4 بحسب Qwen) وQwen3-Coder-Next (70.6 بحسب Qwen) وDevstral Small 2 (68.0 بحسب Mistral) وgpt-oss-20b (53.2 بحسب بطاقة OpenAI)، بإعدادات قياس مختلفة. جرّب نموذجين أو ثلاثة على فروق الشيفرة الخاصة بك."
          },
          {
            "q": "هل درجة SWE-bench هي درجة مراجعة شيفرة؟",
            "a": "لا. يقيس SWE-bench Verified ما إذا كان وكيل يحلّ مشكلات GitHub حقيقية داخل بيئة اختبار. أما مراجعة الشيفرة فهي إيجاد المشكلات في diff، وهي مهمة قريبة لكنها مختلفة."
          },
          {
            "q": "كم من الذاكرة أحتاج؟",
            "a": "تتراوح تنزيلات Ollama الافتراضية في الجدول بين 14 GB (gpt-oss-20b) و65 GB (gpt-oss-120b). أضف ذاكرة للسياق وللبيئة التشغيلية. تذكر Mistral أن Devstral Small 2 يعمل على بطاقة RTX 4090 واحدة أو على جهاز Mac بذاكرة 32 GB."
          },
          {
            "q": "هل يمكنني استخدام هذه النماذج مع شيفرة تجارية؟",
            "a": "يسمح Apache 2.0 بالاستخدام التجاري والتعديل وإعادة التوزيع وفق شروطه، مثل الإبقاء على الإشعارات. أما Llama 3.3 Community License فله شروطه الخاصة. اقرأ ترخيص النموذج بالتحديد؛ وهذا ليس استشارة قانونية."
          },
          {
            "q": "كيف أمنع اقتطاع فروق الشيفرة الطويلة؟",
            "a": "حدّد `num_ctx` في الطلب كما في السكربت أعلاه. بدونه تختار Ollama طول سياق افتراضيًّا بحسب VRAM لديك (4k تحت 24 GiB، و32k من 24 GiB، و256k من 48 GiB بحسب docs.ollama.com/context-length). وكلما كبر السياق زاد استهلاك الذاكرة."
          },
          {
            "q": "هل يمكن أن يخترع النموذج أخطاء؟",
            "a": "نعم، يمكن. قد تبلّغ النماذج اللغوية عن مشكلات غير موجودة وتفوّت مشكلات حقيقية. لم نقِس معدلات الخطأ؛ تحقق من كل ملاحظة بالاختبارات أو بقراءة الشيفرة، وأبقِ مراجعًا بشريًّا."
          },
          {
            "q": "هل تغادر شيفرتي جهازي؟",
            "a": "مع السكربت أعلاه يذهب diff إلى خادم Ollama على جهازك أنت (127.0.0.1:11434 افتراضيًّا). ولا يغادر الجهاز إلا إذا وجّهت السكربت إلى مضيف آخر أو استخدمت وسم نموذج مستضافًا في السحابة؛ تحقق مما ترسله أي أداة تضيفها وإلى أين."
          },
          {
            "q": "ما التعليمة (prompt) التي أستخدمها لمراجعة الشيفرة؟",
            "a": "حدّد أنواع المشكلات وصيغة المخرجات، مثلًا: \"Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.\" أرفق الملفات ذات الصلة أو تعريفات الأنواع حين لا يكفي diff وحده."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- الترخيص والحجم ودرجة SWE-bench Pro المذكورة هنا (تم الاطلاع في 2026-12-26). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- الترخيص وعدد المعاملات (تم الاطلاع في 2026-12-26). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- الترخيص والمعاملات وطول السياق ودرجات SWE-bench المذكورة هنا (تم الاطلاع في 2026-12-11).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- الترخيص وحجم 24B وسياق 256k ودرجة SWE-bench Verified البالغة 68.0 % (تم الاطلاع في 2026-12-11).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- الترخيص، ‏30.5B معامل إجمالًا / 3.3B نشطة، والسياق الأصلي (تم الاطلاع في 2026-12-11).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- الترخيص، ‏80B معامل إجمالًا / 3B نشطة (تم الاطلاع في 2026-12-11).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- الترخيص وعدد المعاملات وملاحظات الذاكرة لـ gpt-oss-120b وgpt-oss-20b (تم الاطلاع في 2026-12-11).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- أحجام التنزيل الافتراضية للنماذج المدرجة (تم الاطلاع في 2026-12-11).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- طول السياق الافتراضي بحسب VRAM (تم الاطلاع في 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22، صدر في 2026-12-05.",
          "[SWE-bench](https://www.swebench.com/) -- وصف اختبار SWE-bench.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- الترخيص وتفاصيل النموذج Qwen2.5-Coder-32B-Instruct (تم الاطلاع في 2026-12-11).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- الترخيص وشروط Llama 3.3 70B Instruct (الوصول بعد طلب؛ تم الاطلاع في 2026-12-11)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/ar/local-llms/best-local-llms-code-review",
      "headline": "نماذج LLM المحلية لمراجعة الشيفرة في 2026: النماذج والتراخيص والدرجات المعلنة",
      "description": "نماذج برمجة محلية لمراجعة الشيفرة: التراخيص والأحجام وتنزيلات Ollama ودرجات SWE-bench التي تعلنها الشركات، وما لا تقيسه هذه الدرجات.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "ar",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "ما النموذج المحلي الأنسب لمراجعة الشيفرة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لم نجد اختبارًا عامًا يرتّب النماذج المحلية في مراجعة الشيفرة، لذلك لا نسمّي فائزًا. في أربع من البطاقات التي فحصناها درجة SWE-bench Verified: Qwen3.6-35B-A3B (73.4 بحسب Qwen) وQwen3-Coder-Next (70.6 بحسب Qwen) وDevstral Small 2 (68.0 بحسب Mistral) وgpt-oss-20b (53.2 بحسب بطاقة OpenAI)، بإعدادات قياس مختلفة. جرّب نموذجين أو ثلاثة على فروق الشيفرة الخاصة بك."
          }
        },
        {
          "@type": "Question",
          "name": "هل درجة SWE-bench هي درجة مراجعة شيفرة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. يقيس SWE-bench Verified ما إذا كان وكيل يحلّ مشكلات GitHub حقيقية داخل بيئة اختبار. أما مراجعة الشيفرة فهي إيجاد المشكلات في diff، وهي مهمة قريبة لكنها مختلفة."
          }
        },
        {
          "@type": "Question",
          "name": "كم من الذاكرة أحتاج؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "تتراوح تنزيلات Ollama الافتراضية في الجدول بين 14 GB (gpt-oss-20b) و65 GB (gpt-oss-120b). أضف ذاكرة للسياق وللبيئة التشغيلية. تذكر Mistral أن Devstral Small 2 يعمل على بطاقة RTX 4090 واحدة أو على جهاز Mac بذاكرة 32 GB."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني استخدام هذه النماذج مع شيفرة تجارية؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يسمح Apache 2.0 بالاستخدام التجاري والتعديل وإعادة التوزيع وفق شروطه، مثل الإبقاء على الإشعارات. أما Llama 3.3 Community License فله شروطه الخاصة. اقرأ ترخيص النموذج بالتحديد؛ وهذا ليس استشارة قانونية."
          }
        },
        {
          "@type": "Question",
          "name": "كيف أمنع اقتطاع فروق الشيفرة الطويلة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "حدّد `num_ctx` في الطلب كما في السكربت أعلاه. بدونه تختار Ollama طول سياق افتراضيًّا بحسب VRAM لديك (4k تحت 24 GiB، و32k من 24 GiB، و256k من 48 GiB بحسب docs.ollama.com/context-length). وكلما كبر السياق زاد استهلاك الذاكرة."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكن أن يخترع النموذج أخطاء؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "نعم، يمكن. قد تبلّغ النماذج اللغوية عن مشكلات غير موجودة وتفوّت مشكلات حقيقية. لم نقِس معدلات الخطأ؛ تحقق من كل ملاحظة بالاختبارات أو بقراءة الشيفرة، وأبقِ مراجعًا بشريًّا."
          }
        },
        {
          "@type": "Question",
          "name": "هل تغادر شيفرتي جهازي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "مع السكربت أعلاه يذهب diff إلى خادم Ollama على جهازك أنت (127.0.0.1:11434 افتراضيًّا). ولا يغادر الجهاز إلا إذا وجّهت السكربت إلى مضيف آخر أو استخدمت وسم نموذج مستضافًا في السحابة؛ تحقق مما ترسله أي أداة تضيفها وإلى أين."
          }
        },
        {
          "@type": "Question",
          "name": "ما التعليمة (prompt) التي أستخدمها لمراجعة الشيفرة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "حدّد أنواع المشكلات وصيغة المخرجات، مثلًا: \"Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.\" أرفق الملفات ذات الصلة أو تعريفات الأنواع حين لا يكفي diff وحده."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "كيف تشغّل سكربت مراجعة شيفرة محليًّا باستخدام Ollama",
      "inLanguage": "ar",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "ثبّت Ollama ونزّل نموذجًا",
          "text": "ثبّت Ollama (ollama.com/download) (أحدث إصدار v0.40.22) ونزّل نموذجًا بالأمر ollama pull devstral-small-2."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "احفظ سكربت المراجعة",
          "text": "احفظ سكربت Python أدناه باسم review.py. يرسل diff المرحَّل في Git إلى واجهة Ollama المحلية مع num_ctx صريح حتى لا يُقتطع diff طويل."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "أضف تغييرك إلى المرحلة وشغّل السكربت",
          "text": "نفّذ git add لتغييرك ثم python review.py. اقرأ كل ملاحظة وتحقق منها في الشيفرة."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "استخدمه أولًا كخطوة استشارية",
          "text": "ابدأ بخطوة استشارية. أضف السكربت إلى pre-commit hook أو إلى CI بعد أن تقارن ملاحظاته بمراجعة بشرية على شيفرتك."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "نماذج برمجة مفتوحة الأوزان لمراجعة الشيفرة محليًّا",
      "inLanguage": "ar",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B، Apache 2.0، تنزيل Ollama بحجم 18 GB."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings، Apache 2.0، تنزيل Ollama بحجم 37 GB."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active، Apache 2.0، تنزيل Ollama بحجم 23 GB."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B، Apache 2.0، تنزيل Ollama بحجم 15 GB."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active، Apache 2.0، تنزيل Ollama بحجم 19 GB."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active، Apache 2.0، تنزيل Ollama بحجم 52 GB."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active، Apache 2.0، تنزيل Ollama بحجم 14 GB."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active، Apache 2.0، تنزيل Ollama بحجم 65 GB."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B، Apache 2.0، تنزيل Ollama بحجم 20 GB."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B، Llama 3.3 Community، تنزيل Ollama بحجم 43 GB."
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "Lokale LLMs für Code Review 2026: Modelle, Lizenzen und gemeldete Benchmark-Werte",
    "seoTitle": "Lokale LLMs für Code Review 2026: Modelle, Lizenzen, gemeldete Werte",
    "intro": "**Wir haben keinen öffentlichen Benchmark gefunden, der misst, wie gut lokale Modelle Code prüfen; diese Seite listet deshalb Open-Weights-Coding-Modelle mit Lizenz, Größe und den vom Hersteller gemeldeten Agenten-Werten statt einer Rangliste.** Auf vier der geprüften Karten steht ein SWE-bench-Verified-Wert: Qwen3.6-35B-A3B (73,4 laut Qwen), Qwen3-Coder-Next (70,6 laut Qwen), Devstral Small 2 (68,0 laut Mistral) und gpt-oss-20b (53,2 laut OpenAI-Karte), jeweils mit eigenem Testaufbau oder eigenen Einstellungen; testen Sie zwei oder drei an Ihren eigenen Diffs.",
    "metaDescription": "Lokale Coding-Modelle für Code Review: Lizenzen, Größen, Ollama-Downloads und vom Hersteller gemeldete SWE-bench-Werte – und was diese Werte nicht messen.",
    "heroImage": "/images/best-local-llms-code-review-hero-de.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Wir haben keinen öffentlichen Benchmark gefunden, der misst, wie gut lokale Modelle Code prüfen; diese Seite listet deshalb Open-Weights-Coding-Modelle mit Lizenz, Größe und den vom Hersteller gemeldeten Agenten-Werten statt einer Rangliste.** Auf vier der geprüften Karten steht ein SWE-bench-Verified-Wert: Qwen3.6-35B-A3B (73,4 laut Qwen), Qwen3-Coder-Next (70,6 laut Qwen), Devstral Small 2 (68,0 laut Mistral) und gpt-oss-20b (53,2 laut OpenAI-Karte), jeweils mit eigenem Testaufbau oder eigenen Einstellungen; testen Sie zwei oder drei an Ihren eigenen Diffs.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Modellvergleich",
        "anchor": "#model-comparison"
      },
      {
        "label": "Was die Werte messen",
        "anchor": "#scores"
      },
      {
        "label": "Speicher und Download-Größe",
        "anchor": "#memory"
      },
      {
        "label": "Setup: lokales Code-Review-Skript",
        "anchor": "#setup"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "#related-reading"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "#faq"
      },
      {
        "label": "Quellen",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Wir haben keinen öffentlichen Benchmark gefunden, der die Code-Review-Qualität lokaler Modelle misst; diese Seite vergleicht Open-Weights-Coding-Modelle daher nach Lizenz, Größe und den vom Hersteller gemeldeten SWE-bench-Werten und empfiehlt, zwei oder drei Modelle an eigenen Diffs zu testen."
          },
          {
            "type": "plain-terms",
            "text": "Die genannten Werte zeigen, ob ein KI-Agent echte Software-Probleme beheben kann. Das ist mit Code Review verwandt, aber nicht dieselbe Aufgabe. Verstehen Sie sie als grobes Signal der Modellhersteller und probieren Sie Kandidaten an Ihrem eigenen Code aus, bevor Sie sich darauf verlassen."
          }
        ],
        "items": [
          "**Kein Review-Benchmark:** Die Werte unten messen Agenten, die GitHub-Issues lösen (SWE-bench), gemeldet von den Modellherstellern. Wir haben sie nicht selbst gemessen.",
          "**Qwen3.8-27B und Qwen4-35B-A3B:** beide Apache 2.0. Qwen meldet für Qwen3.8-27B 61,7 auf SWE-bench Pro (18 GB Ollama-Download); die Model Card von Qwen4-35B-A3B (37 GB) nennt keinen SWE-bench-Wert.",
          "**Qwen3.6-35B-A3B:** Apache 2.0, 35B Parameter gesamt / 3B aktiv, 73,4 auf SWE-bench Verified laut Qwen.",
          "**Devstral Small 2:** Apache 2.0, 24B Parameter, 68,0 auf SWE-bench Verified laut Mistral; 15 GB Ollama-Download.",
          "**Unterschiedliche Testaufbauten:** Jeder Hersteller nutzte sein eigenes Agenten-Setup; 73,4, 70,6, 68,0 und 53,2 sind kein direkter Vergleich.",
          "**Speicher:** Die Ollama-Downloads der gelisteten Modelle liegen zwischen 14 GB und 65 GB; die Kontextlänge kommt hinzu.",
          "**Vorgehen:** Testen Sie zwei oder drei Modelle an eigenen Diffs und vergleichen Sie die Befunde von Hand.",
          "**Rolle:** Behandeln Sie die Ausgabe als Vorschläge; ein Mensch prüft und testet die Änderung weiterhin."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "Modellvergleich",
        "rows": [
          {
            "Modell": "Qwen3.8-27B",
            "Parameter": "27B",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "18 GB",
            "Gemeldeter Wert": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "Modell": "Qwen4-35B-A3B",
            "Parameter": "35B / 3B active + 20B embeddings",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "37 GB",
            "Gemeldeter Wert": "—"
          },
          {
            "Modell": "Qwen3.6-35B-A3B",
            "Parameter": "35B / 3B active",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "23 GB",
            "Gemeldeter Wert": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "Modell": "Devstral Small 2",
            "Parameter": "24B",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "15 GB",
            "Gemeldeter Wert": "SWE-V 68.0 (Mistral)"
          },
          {
            "Modell": "Qwen3-Coder-30B-A3B",
            "Parameter": "30.5B / 3.3B active",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "19 GB",
            "Gemeldeter Wert": "—"
          },
          {
            "Modell": "Qwen3-Coder-Next",
            "Parameter": "80B / 3B active",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "52 GB",
            "Gemeldeter Wert": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "Modell": "gpt-oss-20b",
            "Parameter": "21B / 3.6B active",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "14 GB",
            "Gemeldeter Wert": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "Modell": "gpt-oss-120b",
            "Parameter": "117B / 5.1B active",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "65 GB",
            "Gemeldeter Wert": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "Modell": "Qwen2.5-Coder-32B",
            "Parameter": "32.8B",
            "Lizenz": "Apache 2.0",
            "Ollama-Download": "20 GB",
            "Gemeldeter Wert": "—"
          },
          {
            "Modell": "Llama 3.3 70B",
            "Parameter": "70B",
            "Lizenz": "Llama 3.3 Community",
            "Ollama-Download": "43 GB",
            "Gemeldeter Wert": "—"
          }
        ],
        "columns": [
          "Modell",
          "Parameter",
          "Lizenz",
          "Ollama-Download",
          "Gemeldeter Wert"
        ],
        "note": "„—“ heißt: Die zitierte Modellkarte zeigt keinen SWE-bench-Wert. Die gpt-oss-Zellen geben Einträge der Hugging-Face-Karten wieder (20b mit Reasoning auf „medium“). SWE-V = SWE-bench Verified, Pro = SWE-bench Pro; die Werte stammen von den Herstellern und nutzen unterschiedliche Agenten-Setups. Daten und Quellen stehen unter Quellen."
      },
      "scores": {
        "id": "scores",
        "title": "Was die Werte messen",
        "items": [
          "**Aufgabe:** SWE-bench Verified misst, ob ein Agent echte GitHub-Issues in einer Testumgebung löst ([swebench.com](https://www.swebench.com/)). Es misst nicht, wie viele Fehler ein Modell beim Prüfen eines Diffs findet.",
          "**Quelle und Testaufbau:** Qwen meldet die Werte für Qwen3.6-35B-A3B laut Modellkarte mit einem internen Agenten-Setup (Bash- und Datei-Editier-Werkzeuge, 200K Kontext). Mistral veröffentlicht die 68,0 für Devstral Small 2 auf der eigenen Karte, die Karte von Qwen3-Coder-Next nennt 70,6. Die Werte 70,6, 73,4 und 68,0 stammen aus unterschiedlichen Setups; vergleichen Sie sie nicht als gleichwertig.",
          "**Neuer heißt nicht immer höher:** Auf derselben Qwen-Karte steht Qwen3.5-27B mit 75,0 auf SWE-bench Verified, über Qwen3.6-35B-A3B mit 73,4.",
          "**Nicht auf Coding spezialisiert:** gpt-oss-20b und gpt-oss-120b sind allgemeine Reasoning-Modelle von OpenAI. Ihre Hugging-Face-Karten listen Evaluierungsergebnisse, darunter SWE-bench Verified 53,2 für gpt-oss-20b (Reasoning auf „medium“) und SWE-bench Pro 16,2 für gpt-oss-120b; die Einstellungen hinter dem 120b-Wert haben wir nicht geprüft.",
          "**Ältere Modelle:** Qwen2.5-Coder-32B (Apache 2.0) und Llama 3.3 70B (Llama 3.3 Community License) dienen als Referenzpunkte; wir nennen dafür keinen Wert.",
          "**Lizenzen:** Apache 2.0 erlaubt kommerzielle Nutzung, Änderung und Weitergabe unter den Bedingungen der Lizenz, etwa dem Beibehalten von Hinweisen. Die Llama 3.3 Community License hat eigene Bedingungen; lesen Sie den Lizenztext. Das ist keine Rechtsberatung."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Speicher und Download-Größe",
        "items": [
          "**Die Download-Größe ist eine Untergrenze, kein Budget.** Die Ollama-Größen in der Tabelle sind Modelldateien im Standard-Tag. Beim Betrieb braucht das Modell zusätzlich Speicher für den Kontext (KV-Cache) und die Laufzeit.",
          "**Unsere Rechnung:** Die Dateigröße beträgt grob Parameter mal Bits pro Gewicht geteilt durch 8. Bei 24B Parametern und etwa 4,9 Bit pro Gewicht ergibt das etwa 14,7 GB, nahe an den 15 GB, die Ollama für Devstral Small 2 nennt.",
          "**Herstellerangaben:** Mistral sagt, Devstral Small 2 sei leicht genug für eine einzelne RTX 4090 oder einen Mac mit 32 GB RAM; OpenAI sagt, gpt-oss-20b laufe mit 16 GB Speicher und gpt-oss-120b passe auf eine einzelne 80-GB-GPU.",
          "**Mixture-of-Experts-Modelle:** „35B / 3B aktiv“ bedeutet: Alle 35B Parameter müssen gespeichert werden, pro Token werden aber etwa 3B genutzt. Der Speicherbedarf folgt der Gesamtzahl, nicht der aktiven Zahl.",
          "**Kontext:** Ollama wählt die Standard-Kontextlänge nach verfügbarem VRAM (docs.ollama.com/context-length); setzen Sie sie bei langen Diffs deshalb ausdrücklich. Dateigrößen je Quantisierungsstufe finden Sie unter [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained)."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Setup: lokales Code-Review-Skript",
        "numberedItems": [
          "Installieren Sie [Ollama](https://ollama.com/download) (aktuelle Version v0.40.22) und laden Sie ein Modell mit `ollama pull devstral-small-2`.",
          "Speichern Sie das Python-Skript unten als `review.py`. Es sendet den gestagten Git-Diff mit ausdrücklichem `num_ctx` an die lokale Ollama-API, damit ein langer Diff nicht abgeschnitten wird.",
          "Führen Sie `git add` für Ihre Änderung aus und dann `python review.py`. Lesen Sie jeden Befund und prüfen Sie ihn am Code.",
          "Beginnen Sie mit einem beratenden Schritt. Nehmen Sie das Skript erst in einen Pre-Commit-Hook oder in CI auf, nachdem Sie die Befunde an Ihrem Code mit menschlichem Review verglichen haben."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollama lauscht standardmäßig auf 127.0.0.1. Wenn Sie `OLLAMA_HOST=0.0.0.0` setzen, um den Dienst freizugeben, beachten Sie: Die lokale API von Ollama erfordert keine Authentifizierung ([Doku](https://docs.ollama.com/api/authentication)); jeder, der den Port erreicht, kann sie nutzen. Betreiben Sie sie hinter einer Firewall oder einem authentifizierenden Proxy."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Einen SWE-bench-Wert als Code-Review-Wert lesen. Der Benchmark misst das Beheben von Issues durch einen Agenten, nicht die Review-Qualität.",
          "Werte verschiedener Hersteller vergleichen, als stammten sie aus einem Test. Jeder Hersteller nutzte sein eigenes Setup.",
          "Die Kontextlänge bei großen Diffs auf dem Standard lassen. Setzen Sie `num_ctx` ausdrücklich, sonst kann die Eingabe abgeschnitten werden; der Speicherbedarf wächst mit.",
          "Befunde als Tatsachen behandeln. Modelle können Fehler melden, die es nicht gibt, und echte übersehen; beide Raten haben wir nicht gemessen.",
          "Annehmen, „Open Weights“ erlaube jede Nutzung. Lesen Sie den Lizenztext des konkreten Modells, das Sie einsetzen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Bester KI-Coding-Assistent für lokale LLMs](/de/local-llms/best-ai-coding-assistant-local-llm) -- IDE-Werkzeuge wie Cline, um ein lokales Modell mit VS Code oder JetBrains zu verbinden",
          "[Lokales KI-Code-Review vs. CodeRabbit](/de/local-llms/local-ai-code-review-vs-coderabbit) -- lokale Modelle in PR-Agent einbinden als selbst gehostete Alternative zu einem SaaS-Review-Bot, samt Grenzen",
          "[Beste lokale LLMs für Coding](/de/local-llms/best-local-llms-for-coding) -- Coding-Modelle über mehrere Größenstufen",
          "[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) -- was Q4_K_M und andere Stufen für die Dateigröße bedeuten",
          "[70B-Modelle auf Consumer-Hardware ausführen](/de/local-llms/70b-models-consumer-hardware) -- Speicherbedarf für Modelle der 70B-Klasse",
          "[Lokale LLM mit OpenAI-kompatibler API](/de/local-llms/local-llm-openai-compatible-api) -- ein lokales Modell mit Editoren und CI verbinden",
          "[Beste lokale LLMs 2026](/de/local-llms/best-local-llms) -- Modelle für alle Aufgabentypen",
          "[Fehlerbehebung beim lokalen LLM-Setup](/de/local-llms/troubleshooting-local-llm-setup) -- Out-of-Memory-Fehler beheben"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welches lokale Modell ist für Code Review am besten geeignet?",
            "a": "Wir haben keinen öffentlichen Benchmark gefunden, der lokale Modelle nach Code Review ordnet, deshalb nennen wir keinen Sieger. Auf vier der geprüften Karten steht ein SWE-bench-Verified-Wert: Qwen3.6-35B-A3B (73,4 laut Qwen), Qwen3-Coder-Next (70,6 laut Qwen), Devstral Small 2 (68,0 laut Mistral) und gpt-oss-20b (53,2 laut OpenAI-Karte), gemessen mit unterschiedlichen Setups oder Einstellungen. Testen Sie zwei oder drei an eigenen Diffs."
          },
          {
            "q": "Ist ein SWE-bench-Wert ein Code-Review-Wert?",
            "a": "Nein. SWE-bench Verified misst, ob ein Agent echte GitHub-Issues in einer Testumgebung löst. Code Review heißt, Probleme in einem Diff zu finden – eine verwandte, aber andere Aufgabe."
          },
          {
            "q": "Wie viel Speicher brauche ich?",
            "a": "Die Standard-Downloads bei Ollama liegen in der Tabelle zwischen 14 GB (gpt-oss-20b) und 65 GB (gpt-oss-120b). Rechnen Sie Speicher für Kontext und Laufzeit hinzu. Mistral gibt an, dass Devstral Small 2 auf einer einzelnen RTX 4090 oder einem Mac mit 32 GB RAM läuft."
          },
          {
            "q": "Darf ich diese Modelle für kommerziellen Code nutzen?",
            "a": "Apache 2.0 erlaubt kommerzielle Nutzung, Änderung und Weitergabe unter den Bedingungen der Lizenz, etwa dem Beibehalten von Hinweisen. Die Llama 3.3 Community License hat eigene Bedingungen. Lesen Sie die Lizenz des konkreten Modells; das ist keine Rechtsberatung."
          },
          {
            "q": "Wie verhindere ich, dass lange Diffs abgeschnitten werden?",
            "a": "Setzen Sie `num_ctx` in der Anfrage, wie im Skript oben. Ohne Angabe wählt Ollama die Standard-Kontextlänge nach Ihrem VRAM (4k unter 24 GiB, 32k ab 24 GiB, 256k ab 48 GiB laut docs.ollama.com/context-length). Ein größerer Kontext braucht mehr Speicher."
          },
          {
            "q": "Erfindet das Modell Fehler?",
            "a": "Es kann. Sprachmodelle können Probleme melden, die es nicht gibt, und echte übersehen. Wir haben keine Fehlerquoten gemessen; prüfen Sie jeden Befund mit Tests oder am Code und behalten Sie einen menschlichen Reviewer."
          },
          {
            "q": "Verlässt mein Code meinen Rechner?",
            "a": "Mit dem Skript oben geht der Diff an den Ollama-Server auf Ihrem eigenen Rechner (standardmäßig 127.0.0.1:11434). Er verlässt den Rechner nur, wenn Sie das Skript auf einen anderen Host richten oder ein Cloud-Modell-Tag nutzen; prüfen Sie bei jedem zusätzlichen Werkzeug, was es wohin sendet."
          },
          {
            "q": "Welchen Prompt sollte ich für Code Review verwenden?",
            "a": "Nennen Sie Problemtypen und Ausgabeformat, zum Beispiel: „Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.“ Geben Sie verwandte Dateien oder Typdefinitionen mit, wenn der Diff allein Kontext vermissen lässt."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- Lizenz, Größe und der hier zitierte SWE-bench-Pro-Wert (abgerufen am 2026-12-26). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- Lizenz und Parameterzahlen (abgerufen am 2026-12-26). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- Lizenz, Parameter, Kontextlänge und die hier zitierten SWE-bench-Werte (abgerufen am 2026-12-11).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- Lizenz, Größe von 24B, 256k Kontext und der SWE-bench-Verified-Wert von 68,0 % (abgerufen am 2026-12-11).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- Lizenz, 30,5B gesamt / 3,3B aktive Parameter, native Kontextlänge (abgerufen am 2026-12-11).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- Lizenz, 80B gesamt / 3B aktive Parameter (abgerufen am 2026-12-11).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- Lizenz, Parameterzahlen und Speicherhinweise für gpt-oss-120b und gpt-oss-20b (abgerufen am 2026-12-11).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- Standard-Downloadgrößen der gelisteten Modelle (abgerufen am 2026-12-11).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- Standard-Kontextlänge nach VRAM (abgerufen am 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, veröffentlicht am 2026-12-05.",
          "[SWE-bench](https://www.swebench.com/) -- Beschreibung des SWE-bench-Benchmarks.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Lizenz und Modellangaben für Qwen2.5-Coder-32B-Instruct (abgerufen am 2026-12-11).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Lizenz und Bedingungen für Llama 3.3 70B Instruct (Zugriff nur nach Freigabe; abgerufen am 2026-12-11)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/de/local-llms/best-local-llms-code-review",
      "headline": "Lokale LLMs für Code Review 2026: Modelle, Lizenzen und gemeldete Benchmark-Werte",
      "description": "Lokale Coding-Modelle für Code Review: Lizenzen, Größen, Ollama-Downloads und vom Hersteller gemeldete SWE-bench-Werte – und was diese Werte nicht messen.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "de",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "Welches lokale Modell ist für Code Review am besten geeignet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Wir haben keinen öffentlichen Benchmark gefunden, der lokale Modelle nach Code Review ordnet, deshalb nennen wir keinen Sieger. Auf vier der geprüften Karten steht ein SWE-bench-Verified-Wert: Qwen3.6-35B-A3B (73,4 laut Qwen), Qwen3-Coder-Next (70,6 laut Qwen), Devstral Small 2 (68,0 laut Mistral) und gpt-oss-20b (53,2 laut OpenAI-Karte), gemessen mit unterschiedlichen Setups oder Einstellungen. Testen Sie zwei oder drei an eigenen Diffs."
          }
        },
        {
          "@type": "Question",
          "name": "Ist ein SWE-bench-Wert ein Code-Review-Wert?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. SWE-bench Verified misst, ob ein Agent echte GitHub-Issues in einer Testumgebung löst. Code Review heißt, Probleme in einem Diff zu finden – eine verwandte, aber andere Aufgabe."
          }
        },
        {
          "@type": "Question",
          "name": "Wie viel Speicher brauche ich?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Die Standard-Downloads bei Ollama liegen in der Tabelle zwischen 14 GB (gpt-oss-20b) und 65 GB (gpt-oss-120b). Rechnen Sie Speicher für Kontext und Laufzeit hinzu. Mistral gibt an, dass Devstral Small 2 auf einer einzelnen RTX 4090 oder einem Mac mit 32 GB RAM läuft."
          }
        },
        {
          "@type": "Question",
          "name": "Darf ich diese Modelle für kommerziellen Code nutzen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0 erlaubt kommerzielle Nutzung, Änderung und Weitergabe unter den Bedingungen der Lizenz, etwa dem Beibehalten von Hinweisen. Die Llama 3.3 Community License hat eigene Bedingungen. Lesen Sie die Lizenz des konkreten Modells; das ist keine Rechtsberatung."
          }
        },
        {
          "@type": "Question",
          "name": "Wie verhindere ich, dass lange Diffs abgeschnitten werden?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Setzen Sie `num_ctx` in der Anfrage, wie im Skript oben. Ohne Angabe wählt Ollama die Standard-Kontextlänge nach Ihrem VRAM (4k unter 24 GiB, 32k ab 24 GiB, 256k ab 48 GiB laut docs.ollama.com/context-length). Ein größerer Kontext braucht mehr Speicher."
          }
        },
        {
          "@type": "Question",
          "name": "Erfindet das Modell Fehler?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Es kann. Sprachmodelle können Probleme melden, die es nicht gibt, und echte übersehen. Wir haben keine Fehlerquoten gemessen; prüfen Sie jeden Befund mit Tests oder am Code und behalten Sie einen menschlichen Reviewer."
          }
        },
        {
          "@type": "Question",
          "name": "Verlässt mein Code meinen Rechner?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Mit dem Skript oben geht der Diff an den Ollama-Server auf Ihrem eigenen Rechner (standardmäßig 127.0.0.1:11434). Er verlässt den Rechner nur, wenn Sie das Skript auf einen anderen Host richten oder ein Cloud-Modell-Tag nutzen; prüfen Sie bei jedem zusätzlichen Werkzeug, was es wohin sendet."
          }
        },
        {
          "@type": "Question",
          "name": "Welchen Prompt sollte ich für Code Review verwenden?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nennen Sie Problemtypen und Ausgabeformat, zum Beispiel: „Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.“ Geben Sie verwandte Dateien oder Typdefinitionen mit, wenn der Diff allein Kontext vermissen lässt."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "So führen Sie ein lokales Code-Review-Skript mit Ollama aus",
      "inLanguage": "de",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Ollama installieren und ein Modell laden",
          "text": "Installieren Sie Ollama (ollama.com/download) (aktuelle Version v0.40.22) und laden Sie ein Modell mit ollama pull devstral-small-2."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Das Review-Skript speichern",
          "text": "Speichern Sie das Python-Skript unten als review.py. Es sendet den gestagten Git-Diff mit ausdrücklichem num_ctx an die lokale Ollama-API, damit ein langer Diff nicht abgeschnitten wird."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Änderung stagen und das Skript ausführen",
          "text": "Führen Sie git add für Ihre Änderung aus und dann python review.py. Lesen Sie jeden Befund und prüfen Sie ihn am Code."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Zunächst nur beratend einsetzen",
          "text": "Beginnen Sie mit einem beratenden Schritt. Nehmen Sie das Skript erst in einen Pre-Commit-Hook oder in CI auf, nachdem Sie die Befunde an Ihrem Code mit menschlichem Review verglichen haben."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Open-Weights-Coding-Modelle für lokales Code Review",
      "inLanguage": "de",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B, Apache 2.0, 18 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings, Apache 2.0, 37 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active, Apache 2.0, 23 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B, Apache 2.0, 15 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active, Apache 2.0, 19 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active, Apache 2.0, 52 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active, Apache 2.0, 14 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active, Apache 2.0, 65 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B, Apache 2.0, 20 GB Ollama-Download."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B, Llama 3.3 Community, 43 GB Ollama-Download."
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "LLM locaux pour la revue de code en 2026 : modèles, licences et scores publiés",
    "seoTitle": "LLM locaux pour la revue de code 2026 : modèles, licences, scores publiés",
    "intro": "**Nous n’avons trouvé aucun benchmark public mesurant la qualité de la revue de code des modèles locaux ; cette page présente donc des modèles de code à poids ouverts avec leur licence, leur taille et les scores d’agents publiés par leurs éditeurs, sans classement.** Sur quatre des fiches vérifiées figure un score SWE-bench Verified : Qwen3.6-35B-A3B (73.4 selon Qwen), Qwen3-Coder-Next (70.6 selon Qwen), Devstral Small 2 (68.0 selon Mistral) et gpt-oss-20b (53.2 selon la fiche d’OpenAI), chacun avec son propre montage ou ses réglages ; testez-en deux ou trois sur vos propres diffs.",
    "metaDescription": "Modèles de code locaux pour la revue de code : licences, tailles, téléchargements Ollama et scores SWE-bench publiés par les éditeurs, et ce qu’ils ne mesurent pas.",
    "heroImage": "/images/best-local-llms-code-review-hero-fr.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Nous n’avons trouvé aucun benchmark public mesurant la qualité de la revue de code des modèles locaux ; cette page présente donc des modèles de code à poids ouverts avec leur licence, leur taille et les scores d’agents publiés par leurs éditeurs, sans classement.** Sur quatre des fiches vérifiées figure un score SWE-bench Verified : Qwen3.6-35B-A3B (73.4 selon Qwen), Qwen3-Coder-Next (70.6 selon Qwen), Devstral Small 2 (68.0 selon Mistral) et gpt-oss-20b (53.2 selon la fiche d’OpenAI), chacun avec son propre montage ou ses réglages ; testez-en deux ou trois sur vos propres diffs.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Tableau comparatif des modèles",
        "anchor": "#model-comparison"
      },
      {
        "label": "Ce que mesurent les scores",
        "anchor": "#scores"
      },
      {
        "label": "Mémoire et taille de téléchargement",
        "anchor": "#memory"
      },
      {
        "label": "Mise en place : script de revue locale",
        "anchor": "#setup"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Lectures associées",
        "anchor": "#related-reading"
      },
      {
        "label": "FAQ",
        "anchor": "#faq"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nous n’avons trouvé aucun benchmark public mesurant la qualité de la revue de code des modèles locaux ; cette page compare donc des modèles de code à poids ouverts par licence, taille et scores SWE-bench publiés par leurs éditeurs, et recommande d’en tester deux ou trois sur vos propres diffs."
          },
          {
            "type": "plain-terms",
            "text": "Les scores cités mesurent si un agent d’IA sait corriger de vrais problèmes logiciels, une tâche proche de la revue de code mais pas identique. Voyez-y un signal approximatif des éditeurs, puis essayez un candidat sur votre code avant de vous y fier."
          }
        ],
        "items": [
          "**Pas de benchmark de revue :** les scores ci-dessous mesurent des agents qui résolvent des tickets GitHub (SWE-bench), publiés par les éditeurs. Nous ne les avons pas exécutés.",
          "**Qwen3.8-27B et Qwen4-35B-A3B :** tous deux sous Apache 2.0. Qwen annonce 61.7 sur SWE-bench Pro pour Qwen3.8-27B (téléchargement Ollama de 18 GB) ; la fiche de Qwen4-35B-A3B (37 GB) n’affiche aucun score SWE-bench.",
          "**Qwen3.6-35B-A3B :** Apache 2.0, 35B de paramètres au total / 3B actifs, 73.4 sur SWE-bench Verified selon Qwen.",
          "**Devstral Small 2 :** Apache 2.0, 24B de paramètres, 68.0 sur SWE-bench Verified selon Mistral ; téléchargement Ollama de 15 GB.",
          "**Montages différents :** chaque éditeur a utilisé son propre agent ; 73.4, 70.6, 68.0 et 53.2 ne forment pas un duel direct.",
          "**Mémoire :** les téléchargements Ollama des modèles listés vont de 14 GB à 65 GB ; la longueur de contexte s’y ajoute.",
          "**Méthode :** testez deux ou trois modèles sur vos propres diffs et comparez les remarques à la main.",
          "**Rôle :** considérez la sortie comme des suggestions ; une personne relit et teste toujours la modification."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "Tableau comparatif des modèles",
        "rows": [
          {
            "Modèle": "Qwen3.8-27B",
            "Paramètres": "27B",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "18 GB",
            "Score publié": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "Modèle": "Qwen4-35B-A3B",
            "Paramètres": "35B / 3B active + 20B embeddings",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "37 GB",
            "Score publié": "—"
          },
          {
            "Modèle": "Qwen3.6-35B-A3B",
            "Paramètres": "35B / 3B active",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "23 GB",
            "Score publié": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "Modèle": "Devstral Small 2",
            "Paramètres": "24B",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "15 GB",
            "Score publié": "SWE-V 68.0 (Mistral)"
          },
          {
            "Modèle": "Qwen3-Coder-30B-A3B",
            "Paramètres": "30.5B / 3.3B active",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "19 GB",
            "Score publié": "—"
          },
          {
            "Modèle": "Qwen3-Coder-Next",
            "Paramètres": "80B / 3B active",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "52 GB",
            "Score publié": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "Modèle": "gpt-oss-20b",
            "Paramètres": "21B / 3.6B active",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "14 GB",
            "Score publié": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "Modèle": "gpt-oss-120b",
            "Paramètres": "117B / 5.1B active",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "65 GB",
            "Score publié": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "Modèle": "Qwen2.5-Coder-32B",
            "Paramètres": "32.8B",
            "Licence": "Apache 2.0",
            "Téléchargement Ollama": "20 GB",
            "Score publié": "—"
          },
          {
            "Modèle": "Llama 3.3 70B",
            "Paramètres": "70B",
            "Licence": "Llama 3.3 Community",
            "Téléchargement Ollama": "43 GB",
            "Score publié": "—"
          }
        ],
        "columns": [
          "Modèle",
          "Paramètres",
          "Licence",
          "Téléchargement Ollama",
          "Score publié"
        ],
        "note": "« — » signifie que la fiche citée n’affiche aucun score SWE-bench. Les cellules gpt-oss reprennent des entrées des fiches Hugging Face (20b avec raisonnement sur medium). SWE-V = SWE-bench Verified, Pro = SWE-bench Pro ; les scores viennent des éditeurs et reposent sur des agents différents. Dates et sources figurent sous Sources."
      },
      "scores": {
        "id": "scores",
        "title": "Ce que mesurent les scores",
        "items": [
          "**Tâche :** SWE-bench Verified mesure si un agent résout de vrais tickets GitHub dans un banc de test ([swebench.com](https://www.swebench.com/)). Il ne mesure pas combien de bugs un modèle trouve en relisant un diff.",
          "**Source et banc de test :** selon la fiche de Qwen3.6-35B-A3B, Qwen publie ses scores avec un agent interne (outils bash et d’édition de fichiers, contexte de 200K). Mistral publie le 68.0 de Devstral Small 2 sur sa propre fiche, et la fiche de Qwen3-Coder-Next indique 70.6. Les chiffres 70.6, 73.4 et 68.0 viennent de montages différents : ne les comparez pas comme équivalents.",
          "**Plus récent ne veut pas dire plus haut :** sur la même fiche Qwen, Qwen3.5-27B affiche 75.0 sur SWE-bench Verified, au-dessus de Qwen3.6-35B-A3B à 73.4.",
          "**Pas spécialisés en code :** gpt-oss-20b et gpt-oss-120b sont des modèles de raisonnement généralistes d’OpenAI. Leurs fiches Hugging Face listent des résultats d’évaluation, dont SWE-bench Verified 53.2 pour gpt-oss-20b (raisonnement réglé sur medium) et SWE-bench Pro 16.2 pour gpt-oss-120b ; nous n’avons pas vérifié les réglages derrière le chiffre du 120b.",
          "**Modèles plus anciens :** Qwen2.5-Coder-32B (Apache 2.0) et Llama 3.3 70B (Llama 3.3 Community License) servent de repères ; nous ne citons aucun score pour eux.",
          "**Licences :** Apache 2.0 autorise l’usage commercial, la modification et la redistribution selon ses conditions, comme la conservation des mentions. La Llama 3.3 Community License a ses propres termes ; lisez le texte de la licence, ceci n’est pas un avis juridique."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Mémoire et taille de téléchargement",
        "items": [
          "**La taille de téléchargement est un plancher, pas un budget.** Les tailles Ollama du tableau sont celles des fichiers du tag par défaut. L’exécution demande en plus de la mémoire pour le contexte (cache KV) et l’environnement.",
          "**Notre calcul :** la taille du fichier vaut environ paramètres fois bits par poids divisé par 8. Pour 24B de paramètres à environ 4.9 bits par poids, cela donne environ 14.7 GB, proche des 15 GB qu’Ollama indique pour Devstral Small 2.",
          "**Déclarations des éditeurs :** Mistral indique que Devstral Small 2 est assez léger pour une seule RTX 4090 ou un Mac avec 32 GB de RAM ; OpenAI indique que gpt-oss-20b tourne dans 16 GB de mémoire et que gpt-oss-120b tient sur un seul GPU de 80 GB.",
          "**Modèles à experts (MoE) :** « 35B / 3B actifs » signifie que les 35B paramètres doivent être stockés, mais qu’environ 3B servent par token. La mémoire suit le total, pas le nombre actif.",
          "**Contexte :** Ollama choisit une longueur de contexte par défaut selon la VRAM disponible (docs.ollama.com/context-length) ; fixez-la explicitement pour les longs diffs. Voir [La quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) pour les tailles par niveau."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Mise en place : script de revue locale",
        "numberedItems": [
          "Installez [Ollama](https://ollama.com/download) (dernière version v0.40.22) et téléchargez un modèle avec `ollama pull devstral-small-2`.",
          "Enregistrez le script Python ci-dessous sous `review.py`. Il envoie le diff Git indexé à l’API Ollama locale avec un `num_ctx` explicite pour qu’un long diff ne soit pas tronqué.",
          "Lancez `git add` pour votre modification, puis `python review.py`. Lisez chaque remarque et vérifiez-la dans le code.",
          "Commencez par une étape consultative. N’ajoutez le script à un hook pre-commit ou à la CI qu’après avoir comparé ses remarques à une relecture humaine sur votre propre code."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollama écoute par défaut sur 127.0.0.1. Si vous définissez `OLLAMA_HOST=0.0.0.0` pour le partager, sachez que l’API locale d’Ollama n’exige pas d’authentification ([doc](https://docs.ollama.com/api/authentication)) : toute personne qui atteint le port peut l’utiliser. Placez-la derrière un pare-feu ou un proxy d’authentification."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "items": [
          "Lire un score SWE-bench comme un score de revue de code. Le benchmark mesure la correction de tickets par un agent, pas la qualité de relecture.",
          "Comparer des scores d’éditeurs différents comme s’ils venaient d’un seul test. Chacun a utilisé son propre montage.",
          "Laisser la longueur de contexte par défaut pour de gros diffs. Fixez `num_ctx` explicitement, sinon l’entrée peut être tronquée ; la mémoire utilisée augmente avec elle.",
          "Prendre les remarques pour des faits. Les modèles peuvent signaler des bugs inexistants et en manquer de réels ; nous n’avons mesuré aucun de ces taux.",
          "Croire que « poids ouverts » autorise tout usage. Lisez le texte de la licence du modèle exact que vous déployez."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Meilleur assistant de code IA pour LLM local](/fr/local-llms/best-ai-coding-assistant-local-llm) -- outils IDE comme Cline pour relier un modèle local à VS Code ou JetBrains",
          "[Revue de code IA locale vs CodeRabbit](/fr/local-llms/local-ai-code-review-vs-coderabbit) -- brancher des modèles locaux sur PR-Agent comme alternative auto-hébergée à un bot SaaS, et ses limites",
          "[Meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding) -- modèles de code par taille",
          "[La quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) -- ce que Q4_K_M et les autres niveaux changent à la taille des fichiers",
          "[Exécuter des modèles 70B sur du matériel grand public](/fr/local-llms/70b-models-consumer-hardware) -- besoins en mémoire des modèles de classe 70B",
          "[LLM local avec API compatible OpenAI](/fr/local-llms/local-llm-openai-compatible-api) -- relier un modèle local aux éditeurs et à la CI",
          "[Meilleurs LLM locaux 2026](/fr/local-llms/best-local-llms) -- modèles pour tous les types de tâches",
          "[Dépannage d’une installation de LLM local](/fr/local-llms/troubleshooting-local-llm-setup) -- résoudre les erreurs de mémoire insuffisante"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quel modèle local convient le mieux à la revue de code ?",
            "a": "Nous n’avons trouvé aucun benchmark public classant les modèles locaux en revue de code ; nous ne désignons donc pas de gagnant. Quatre des fiches vérifiées affichent un score SWE-bench Verified : Qwen3.6-35B-A3B (73.4 selon Qwen), Qwen3-Coder-Next (70.6 selon Qwen), Devstral Small 2 (68.0 selon Mistral) et gpt-oss-20b (53.2 selon la fiche d’OpenAI), mesurés avec des montages ou réglages différents. Testez-en deux ou trois sur vos diffs."
          },
          {
            "q": "Un score SWE-bench est-il un score de revue de code ?",
            "a": "Non. SWE-bench Verified mesure si un agent résout de vrais tickets GitHub dans un banc de test. Relire du code consiste à trouver des problèmes dans un diff, une tâche voisine mais différente."
          },
          {
            "q": "De quelle quantité de mémoire ai-je besoin ?",
            "a": "Les téléchargements Ollama par défaut du tableau vont de 14 GB (gpt-oss-20b) à 65 GB (gpt-oss-120b). Ajoutez la mémoire du contexte et de l’environnement. Mistral indique que Devstral Small 2 tourne sur une seule RTX 4090 ou un Mac avec 32 GB de RAM."
          },
          {
            "q": "Puis-je utiliser ces modèles sur du code commercial ?",
            "a": "Apache 2.0 autorise l’usage commercial, la modification et la redistribution selon ses conditions, comme la conservation des mentions. La Llama 3.3 Community License a ses propres termes. Lisez la licence du modèle exact ; ceci n’est pas un avis juridique."
          },
          {
            "q": "Comment éviter que les longs diffs soient tronqués ?",
            "a": "Fixez `num_ctx` dans la requête, comme dans le script ci-dessus. Sans cela, Ollama choisit une longueur de contexte par défaut selon votre VRAM (4k sous 24 GiB, 32k à partir de 24 GiB, 256k à partir de 48 GiB, selon docs.ollama.com/context-length). Un contexte plus grand consomme plus de mémoire."
          },
          {
            "q": "Le modèle peut-il inventer des bugs ?",
            "a": "Oui, c’est possible. Les modèles de langage peuvent signaler des problèmes inexistants et en manquer de réels. Nous n’avons pas mesuré de taux d’erreur ; vérifiez chaque remarque par des tests ou en lisant le code, et gardez un relecteur humain."
          },
          {
            "q": "Mon code quitte-t-il ma machine ?",
            "a": "Avec le script ci-dessus, le diff est envoyé au serveur Ollama de votre propre machine (127.0.0.1:11434 par défaut). Il ne la quitte que si vous visez un autre hôte ou un tag de modèle hébergé dans le cloud ; vérifiez ce que chaque outil ajouté envoie et où."
          },
          {
            "q": "Quel prompt utiliser pour la revue de code ?",
            "a": "Indiquez les types de problèmes et le format de sortie, par exemple : « Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so. » Joignez les fichiers liés ou les définitions de types quand le diff seul manque de contexte."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- Licence, taille et score SWE-bench Pro cité ici (consulté le 2026-12-26). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- Licence et nombre de paramètres (consulté le 2026-12-26). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- Licence, paramètres, longueur de contexte et scores SWE-bench cités ici (consulté le 2026-12-11).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- Licence, taille de 24B, contexte de 256k et score SWE-bench Verified de 68.0 % (consulté le 2026-12-11).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- Licence, 30.5B de paramètres au total / 3.3B actifs, contexte natif (consulté le 2026-12-11).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- Licence, 80B de paramètres au total / 3B actifs (consulté le 2026-12-11).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- Licence, nombres de paramètres et notes mémoire pour gpt-oss-120b et gpt-oss-20b (consulté le 2026-12-11).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- Tailles de téléchargement par défaut des modèles listés (consulté le 2026-12-11).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- Longueur de contexte par défaut selon la VRAM (consulté le 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, publiée le 2026-12-05.",
          "[SWE-bench](https://www.swebench.com/) -- Description du benchmark SWE-bench.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Licence et détails du modèle Qwen2.5-Coder-32B-Instruct (consulté le 2026-12-11).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Licence et conditions de Llama 3.3 70B Instruct (accès sur demande ; consulté le 2026-12-11)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/fr/local-llms/best-local-llms-code-review",
      "headline": "LLM locaux pour la revue de code en 2026 : modèles, licences et scores publiés",
      "description": "Modèles de code locaux pour la revue de code : licences, tailles, téléchargements Ollama et scores SWE-bench publiés par les éditeurs, et ce qu’ils ne mesurent pas.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "fr",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "Quel modèle local convient le mieux à la revue de code ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nous n’avons trouvé aucun benchmark public classant les modèles locaux en revue de code ; nous ne désignons donc pas de gagnant. Quatre des fiches vérifiées affichent un score SWE-bench Verified : Qwen3.6-35B-A3B (73.4 selon Qwen), Qwen3-Coder-Next (70.6 selon Qwen), Devstral Small 2 (68.0 selon Mistral) et gpt-oss-20b (53.2 selon la fiche d’OpenAI), mesurés avec des montages ou réglages différents. Testez-en deux ou trois sur vos diffs."
          }
        },
        {
          "@type": "Question",
          "name": "Un score SWE-bench est-il un score de revue de code ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. SWE-bench Verified mesure si un agent résout de vrais tickets GitHub dans un banc de test. Relire du code consiste à trouver des problèmes dans un diff, une tâche voisine mais différente."
          }
        },
        {
          "@type": "Question",
          "name": "De quelle quantité de mémoire ai-je besoin ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Les téléchargements Ollama par défaut du tableau vont de 14 GB (gpt-oss-20b) à 65 GB (gpt-oss-120b). Ajoutez la mémoire du contexte et de l’environnement. Mistral indique que Devstral Small 2 tourne sur une seule RTX 4090 ou un Mac avec 32 GB de RAM."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je utiliser ces modèles sur du code commercial ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0 autorise l’usage commercial, la modification et la redistribution selon ses conditions, comme la conservation des mentions. La Llama 3.3 Community License a ses propres termes. Lisez la licence du modèle exact ; ceci n’est pas un avis juridique."
          }
        },
        {
          "@type": "Question",
          "name": "Comment éviter que les longs diffs soient tronqués ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fixez `num_ctx` dans la requête, comme dans le script ci-dessus. Sans cela, Ollama choisit une longueur de contexte par défaut selon votre VRAM (4k sous 24 GiB, 32k à partir de 24 GiB, 256k à partir de 48 GiB, selon docs.ollama.com/context-length). Un contexte plus grand consomme plus de mémoire."
          }
        },
        {
          "@type": "Question",
          "name": "Le modèle peut-il inventer des bugs ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Oui, c’est possible. Les modèles de langage peuvent signaler des problèmes inexistants et en manquer de réels. Nous n’avons pas mesuré de taux d’erreur ; vérifiez chaque remarque par des tests ou en lisant le code, et gardez un relecteur humain."
          }
        },
        {
          "@type": "Question",
          "name": "Mon code quitte-t-il ma machine ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Avec le script ci-dessus, le diff est envoyé au serveur Ollama de votre propre machine (127.0.0.1:11434 par défaut). Il ne la quitte que si vous visez un autre hôte ou un tag de modèle hébergé dans le cloud ; vérifiez ce que chaque outil ajouté envoie et où."
          }
        },
        {
          "@type": "Question",
          "name": "Quel prompt utiliser pour la revue de code ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Indiquez les types de problèmes et le format de sortie, par exemple : « Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so. » Joignez les fichiers liés ou les définitions de types quand le diff seul manque de contexte."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Comment lancer un script de revue de code local avec Ollama",
      "inLanguage": "fr",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Installer Ollama et télécharger un modèle",
          "text": "Installez Ollama (ollama.com/download) (dernière version v0.40.22) et téléchargez un modèle avec ollama pull devstral-small-2."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Enregistrer le script de revue",
          "text": "Enregistrez le script Python ci-dessous sous review.py. Il envoie le diff Git indexé à l’API Ollama locale avec un num_ctx explicite pour qu’un long diff ne soit pas tronqué."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Indexer votre modification et lancer le script",
          "text": "Lancez git add pour votre modification, puis python review.py. Lisez chaque remarque et vérifiez-la dans le code."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "L’utiliser d’abord à titre consultatif",
          "text": "Commencez par une étape consultative. N’ajoutez le script à un hook pre-commit ou à la CI qu’après avoir comparé ses remarques à une relecture humaine sur votre propre code."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Modèles de code à poids ouverts pour la revue de code locale",
      "inLanguage": "fr",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B, Apache 2.0, téléchargement Ollama de 18 GB."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings, Apache 2.0, téléchargement Ollama de 37 GB."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active, Apache 2.0, téléchargement Ollama de 23 GB."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B, Apache 2.0, téléchargement Ollama de 15 GB."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active, Apache 2.0, téléchargement Ollama de 19 GB."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active, Apache 2.0, téléchargement Ollama de 52 GB."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active, Apache 2.0, téléchargement Ollama de 14 GB."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active, Apache 2.0, téléchargement Ollama de 65 GB."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B, Apache 2.0, téléchargement Ollama de 20 GB."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B, Llama 3.3 Community, téléchargement Ollama de 43 GB."
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "2026年のコードレビュー向けローカルLLM：モデル、ライセンス、公表スコア",
    "seoTitle": "コードレビュー向けローカルLLM 2026：モデル・ライセンス・公表スコア",
    "intro": "**ローカルモデルのコードレビュー品質を測る公開ベンチマークは見つからなかったため、本ページは順位付けではなく、オープンウェイトのコーディングモデルをライセンス、サイズ、各社が公表したエージェント系スコアで整理します。** 確認した4枚のモデルカードにSWE-bench Verifiedのスコアがありました。Qwen3.6-35B-A3B（Qwen公表で73.4）、Qwen3-Coder-Next（Qwen公表で70.6）、Devstral Small 2（Mistral公表で68.0）、gpt-oss-20b（OpenAIのカードで53.2）で、それぞれ測定構成が異なります。自分のdiffで2〜3モデルを試してください。",
    "metaDescription": "コードレビュー向けローカルコーディングモデル：ライセンス、サイズ、Ollamaのダウンロード容量、各社公表のSWE-benchスコアと、その限界。",
    "heroImage": "/images/best-local-llms-code-review-hero-ja.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**ローカルモデルのコードレビュー品質を測る公開ベンチマークは見つからなかったため、本ページは順位付けではなく、オープンウェイトのコーディングモデルをライセンス、サイズ、各社が公表したエージェント系スコアで整理します。** 確認した4枚のモデルカードにSWE-bench Verifiedのスコアがありました。Qwen3.6-35B-A3B（Qwen公表で73.4）、Qwen3-Coder-Next（Qwen公表で70.6）、Devstral Small 2（Mistral公表で68.0）、gpt-oss-20b（OpenAIのカードで53.2）で、それぞれ測定構成が異なります。自分のdiffで2〜3モデルを試してください。",
    "readTime": "8分で読める",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "モデル比較表",
        "anchor": "#model-comparison"
      },
      {
        "label": "スコアが測るもの",
        "anchor": "#scores"
      },
      {
        "label": "メモリとダウンロード容量",
        "anchor": "#memory"
      },
      {
        "label": "セットアップ：ローカルレビュー用スクリプト",
        "anchor": "#setup"
      },
      {
        "label": "よくある間違い",
        "anchor": "#common-mistakes"
      },
      {
        "label": "関連記事",
        "anchor": "#related-reading"
      },
      {
        "label": "よくある質問",
        "anchor": "#faq"
      },
      {
        "label": "出典",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ローカルモデルのコードレビュー品質を測る公開ベンチマークは見つからなかったため、本ページはオープンウェイトのコーディングモデルをライセンス、サイズ、各社公表のSWE-benchスコアで比較し、自分のdiffで2〜3モデルを試すことを勧めます。"
          },
          {
            "type": "plain-terms",
            "text": "引用するスコアは、AIエージェントが実際のソフトウェアの問題を修正できるかを測るもので、コードレビューと関連はあるものの同じ作業ではありません。モデル提供元による大まかな目安として扱い、頼る前に自分のコードで試してください。"
          }
        ],
        "items": [
          "**レビュー用ベンチマークはない：** 下のスコアはGitHub issueを解決するエージェントを測るもの（SWE-bench）で、モデル提供元が公表した値です。当サイトでは実行していません。",
          "**Qwen3.8-27BとQwen4-35B-A3B：** いずれもApache 2.0。QwenはQwen3.8-27BのSWE-bench Proを61.7と公表しています（Ollamaのダウンロードは18 GB）。Qwen4-35B-A3B（37 GB）のカードにはSWE-benchのスコアがありません。",
          "**Qwen3.6-35B-A3B：** Apache 2.0、総パラメータ35B／アクティブ3B、Qwen公表でSWE-bench Verified 73.4。",
          "**Devstral Small 2：** Apache 2.0、24Bパラメータ、Mistral公表でSWE-bench Verified 68.0。Ollamaのダウンロードは15 GB。",
          "**構成が異なる：** 各社が独自のエージェント構成を使ったため、73.4、70.6、68.0、53.2は直接の比較結果ではありません。",
          "**メモリ：** 掲載モデルのOllamaダウンロード容量は14 GB〜65 GBで、コンテキスト長の分が加わります。",
          "**進め方：** 自分のdiffで2〜3モデルを試し、指摘内容を手で比較します。",
          "**役割：** 出力は提案として扱い、変更の確認とテストは人が行います。"
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "モデル比較表",
        "rows": [
          {
            "モデル": "Qwen3.8-27B",
            "パラメータ": "27B",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "18 GB",
            "公表スコア": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "モデル": "Qwen4-35B-A3B",
            "パラメータ": "35B / 3B active + 20B embeddings",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "37 GB",
            "公表スコア": "—"
          },
          {
            "モデル": "Qwen3.6-35B-A3B",
            "パラメータ": "35B / 3B active",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "23 GB",
            "公表スコア": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "モデル": "Devstral Small 2",
            "パラメータ": "24B",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "15 GB",
            "公表スコア": "SWE-V 68.0 (Mistral)"
          },
          {
            "モデル": "Qwen3-Coder-30B-A3B",
            "パラメータ": "30.5B / 3.3B active",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "19 GB",
            "公表スコア": "—"
          },
          {
            "モデル": "Qwen3-Coder-Next",
            "パラメータ": "80B / 3B active",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "52 GB",
            "公表スコア": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "モデル": "gpt-oss-20b",
            "パラメータ": "21B / 3.6B active",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "14 GB",
            "公表スコア": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "モデル": "gpt-oss-120b",
            "パラメータ": "117B / 5.1B active",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "65 GB",
            "公表スコア": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "モデル": "Qwen2.5-Coder-32B",
            "パラメータ": "32.8B",
            "ライセンス": "Apache 2.0",
            "Ollamaの容量": "20 GB",
            "公表スコア": "—"
          },
          {
            "モデル": "Llama 3.3 70B",
            "パラメータ": "70B",
            "ライセンス": "Llama 3.3 Community",
            "Ollamaの容量": "43 GB",
            "公表スコア": "—"
          }
        ],
        "columns": [
          "モデル",
          "パラメータ",
          "ライセンス",
          "Ollamaの容量",
          "公表スコア"
        ],
        "note": "「—」は、引用したモデルカードにSWE-benchのスコアがないことを示します。gpt-ossのセルはHugging Faceのカードの記載です（20bは推論設定medium）。SWE-V＝SWE-bench Verified、Pro＝SWE-bench Pro。スコアは各社の公表値で、エージェント構成が異なります。日付と出典は「出典」に記載しています。"
      },
      "scores": {
        "id": "scores",
        "title": "スコアが測るもの",
        "items": [
          "**タスク：** SWE-bench Verifiedは、エージェントがテスト環境で実際のGitHub issueを解決できるかを測ります（[swebench.com](https://www.swebench.com/)）。diffをレビューしたときにモデルが何件のバグを見つけるかは測っていません。",
          "**出典と測定環境：** Qwen3.6-35B-A3Bのモデルカードによると、Qwenは社内のエージェント構成（bashとファイル編集ツール、200Kコンテキスト）でスコアを公表しています。MistralはDevstral Small 2の68.0を自社のカードで公表し、Qwen3-Coder-Nextのカードには70.6が載っています。70.6、73.4、68.0は異なる構成による値のため、同等として比較しないでください。",
          "**新しいほど高いとは限らない：** 同じQwenのカードでは、Qwen3.5-27BがSWE-bench Verified 75.0で、73.4のQwen3.6-35B-A3Bを上回っています。",
          "**コーディング特化ではない：** gpt-oss-20bとgpt-oss-120bはOpenAIの汎用推論モデルです。Hugging Faceのカードには評価結果が載っており、gpt-oss-20bはSWE-bench Verified 53.2（推論設定はmedium）、gpt-oss-120bはSWE-bench Pro 16.2です。120bの値の設定は確認していません。",
          "**旧モデル：** Qwen2.5-Coder-32B（Apache 2.0）とLlama 3.3 70B（Llama 3.3 Community License）は参考として残しています。スコアは引用していません。",
          "**ライセンス：** Apache 2.0は、告知の保持などの条件のもとで商用利用、改変、再配布を認めています。Llama 3.3 Community Licenseには独自の条件があります。ライセンス本文を確認してください。法的助言ではありません。"
        ]
      },
      "memory": {
        "id": "memory",
        "title": "メモリとダウンロード容量",
        "items": [
          "**ダウンロード容量は下限であり、予算ではありません。** 表のOllama容量は標準タグのモデルファイルです。実行にはさらにコンテキスト（KVキャッシュ）と実行環境の分のメモリが必要です。",
          "**当サイトの計算：** ファイルサイズは、おおよそパラメータ数×1重みあたりのビット数÷8です。24Bパラメータ、約4.9ビット／重みなら約14.7 GBで、OllamaがDevstral Small 2に記載する15 GBに近い値です。",
          "**提供元の説明：** Mistralは、Devstral Small 2はRTX 4090 1枚または32 GB RAMのMacで動かせる軽さだと述べています。OpenAIは、gpt-oss-20bは16 GBのメモリで動作し、gpt-oss-120bは80 GBのGPU 1枚に収まると述べています。",
          "**Mixture-of-Expertsモデル：** 「35B／アクティブ3B」は、35Bすべてのパラメータを保存する必要があり、トークンごとに使うのは約3Bという意味です。メモリは総数に従い、アクティブ数には従いません。",
          "**コンテキスト：** Ollamaは利用可能なVRAMに応じて標準のコンテキスト長を決めます（docs.ollama.com/context-length）。長いdiffでは明示的に指定してください。量子化レベル別のファイルサイズは[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)を参照してください。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ：ローカルレビュー用スクリプト",
        "numberedItems": [
          "[Ollama](https://ollama.com/download)（最新リリースはv0.40.22）をインストールし、`ollama pull devstral-small-2`でモデルを取得します。",
          "下のPythonスクリプトを`review.py`として保存します。ステージ済みのgit diffを、明示的な`num_ctx`付きでローカルのOllama APIに送るため、長いdiffが途中で切れません。",
          "変更に`git add`をしてから`python review.py`を実行します。各指摘を読み、コードで確認してください。",
          "まずは参考情報として使います。自分のコードで人によるレビューと指摘を比べてから、pre-commitフックやCIに組み込んでください。"
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollamaは標準で127.0.0.1で待ち受けます。共有のために`OLLAMA_HOST=0.0.0.0`を設定する場合、OllamaのローカルAPIは認証を必要としない点に注意してください（[ドキュメント](https://docs.ollama.com/api/authentication)）。ポートに到達できる人なら誰でも使えます。ファイアウォールまたは認証付きプロキシの内側で運用してください。"
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "SWE-benchのスコアをコードレビューのスコアとして読む。このベンチマークはエージェントによるissue修正を測るもので、レビュー品質ではありません。",
          "提供元の異なるスコアを1つのテスト結果のように比べる。各社が独自の構成を使っています。",
          "大きなdiffでコンテキスト長を標準のままにする。`num_ctx`を明示しないと入力が切り捨てられる場合があり、メモリ使用量も増えます。",
          "指摘を事実として扱う。モデルは存在しないバグを報告したり、実在するバグを見逃したりします。どちらの割合も当サイトでは測っていません。",
          "「オープンウェイト」なら何に使ってもよいと考える。導入するモデルのライセンス本文を確認してください。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLM向けベストAIコーディングアシスタント](/ja/local-llms/best-ai-coding-assistant-local-llm) -- Clineなど、ローカルモデルをVS CodeやJetBrainsにつなぐIDEツール",
          "[ローカルAIコードレビューとCodeRabbitの比較](/ja/local-llms/local-ai-code-review-vs-coderabbit) -- ローカルモデルをPR-Agentにつなぎ、SaaSのレビューボットの自己ホスト代替とする方法と限界",
          "[コーディング向けベストローカルLLM](/ja/local-llms/best-local-llms-for-coding) -- サイズ帯別のコーディングモデル",
          "[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) -- Q4_K_Mなどのレベルがファイルサイズに与える影響",
          "[一般向けハードウェアで70Bモデルを動かす](/ja/local-llms/70b-models-consumer-hardware) -- 70B級モデルのメモリ要件",
          "[ローカルLLMのOpenAI互換API](/ja/local-llms/local-llm-openai-compatible-api) -- ローカルモデルをエディタやCIにつなぐ",
          "[ベストローカルLLM 2026](/ja/local-llms/best-local-llms) -- 用途別のモデル一覧",
          "[ローカルLLMセットアップのトラブルシューティング](/ja/local-llms/troubleshooting-local-llm-setup) -- メモリ不足エラーの解決"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "コードレビューに向いているローカルモデルはどれですか？",
            "a": "ローカルモデルをコードレビューで順位付けする公開ベンチマークは見つからなかったため、1位は挙げません。確認した4枚のカードにSWE-bench Verifiedのスコアがあります。Qwen3.6-35B-A3B（Qwen公表で73.4）、Qwen3-Coder-Next（Qwen公表で70.6）、Devstral Small 2（Mistral公表で68.0）、gpt-oss-20b（OpenAIのカードで53.2）で、測定構成や設定は異なります。自分のdiffで2〜3モデルを試してください。"
          },
          {
            "q": "SWE-benchのスコアはコードレビューのスコアですか？",
            "a": "いいえ。SWE-bench Verifiedは、エージェントがテスト環境で実際のGitHub issueを解決できるかを測ります。コードレビューはdiffの問題点を見つける作業で、関連はありますが別のタスクです。"
          },
          {
            "q": "どのくらいのメモリが必要ですか？",
            "a": "表のOllama標準ダウンロードは、14 GB（gpt-oss-20b）から65 GB（gpt-oss-120b）までです。これにコンテキストと実行環境の分を加えてください。Mistralは、Devstral Small 2はRTX 4090 1枚または32 GB RAMのMacで動くと述べています。"
          },
          {
            "q": "これらのモデルを商用コードに使えますか？",
            "a": "Apache 2.0は、告知の保持などの条件のもとで商用利用、改変、再配布を認めています。Llama 3.3 Community Licenseには独自の条件があります。使用するモデルのライセンスを確認してください。法的助言ではありません。"
          },
          {
            "q": "長いdiffが途中で切れるのを防ぐには？",
            "a": "上のスクリプトのように、リクエストで`num_ctx`を指定します。指定しない場合、OllamaはVRAMに応じて標準のコンテキスト長を選びます（24 GiB未満は4k、24 GiB以上は32k、48 GiB以上は256k。docs.ollama.com/context-lengthによる）。コンテキストを大きくするとメモリ使用量も増えます。"
          },
          {
            "q": "モデルは存在しないバグを作り出しますか？",
            "a": "起こりえます。言語モデルは存在しない問題を報告したり、実際の問題を見逃したりします。当サイトでは誤り率を測っていません。各指摘をテストやコードの確認で検証し、人によるレビューを残してください。"
          },
          {
            "q": "コードは自分のマシンの外に出ますか？",
            "a": "上のスクリプトでは、diffは自分のマシン上のOllamaサーバー（標準では127.0.0.1:11434）に送られます。別のホストを指定した場合やクラウドホスト型のモデルタグを使った場合にのみ外に出ます。追加するツールが何をどこへ送るか確認してください。"
          },
          {
            "q": "コードレビューにはどんなプロンプトを使えばよいですか？",
            "a": "問題の種類と出力形式を指定します。例：「Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.」diffだけでは文脈が足りない場合は、関連ファイルや型定義も渡してください。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- ライセンス、サイズ、本文で引用したSWE-bench Proスコア（2026-12-26閲覧）。 [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- ライセンスとパラメータ数（2026-12-26閲覧）。 [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- ライセンス、パラメータ、コンテキスト長、本文で引用したSWE-benchスコア（2026-12-11閲覧）。",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- ライセンス、24Bのサイズ、256kコンテキスト、SWE-bench Verified 68.0 %のスコア（2026-12-11閲覧）。",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- ライセンス、総30.5B／アクティブ3.3Bパラメータ、ネイティブのコンテキスト長（2026-12-11閲覧）。",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- ライセンス、総80B／アクティブ3Bパラメータ（2026-12-11閲覧）。",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- gpt-oss-120bとgpt-oss-20bのライセンス、パラメータ数、メモリに関する記載（2026-12-11閲覧）。",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- 掲載モデルの標準ダウンロード容量（2026-12-11閲覧）。",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- VRAM別の標準コンテキスト長（2026-12-11閲覧）。",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22、2026-12-05リリース。",
          "[SWE-bench](https://www.swebench.com/) -- SWE-benchベンチマークの説明。",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Qwen2.5-Coder-32B-Instructのライセンスとモデルの詳細（2026-12-11閲覧）。",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Llama 3.3 70B Instructのライセンスと条件（利用には申請が必要、2026-12-11閲覧）。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/ja/local-llms/best-local-llms-code-review",
      "headline": "2026年のコードレビュー向けローカルLLM：モデル、ライセンス、公表スコア",
      "description": "コードレビュー向けローカルコーディングモデル：ライセンス、サイズ、Ollamaのダウンロード容量、各社公表のSWE-benchスコアと、その限界。",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "ja",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "コードレビューに向いているローカルモデルはどれですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ローカルモデルをコードレビューで順位付けする公開ベンチマークは見つからなかったため、1位は挙げません。確認した4枚のカードにSWE-bench Verifiedのスコアがあります。Qwen3.6-35B-A3B（Qwen公表で73.4）、Qwen3-Coder-Next（Qwen公表で70.6）、Devstral Small 2（Mistral公表で68.0）、gpt-oss-20b（OpenAIのカードで53.2）で、測定構成や設定は異なります。自分のdiffで2〜3モデルを試してください。"
          }
        },
        {
          "@type": "Question",
          "name": "SWE-benchのスコアはコードレビューのスコアですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。SWE-bench Verifiedは、エージェントがテスト環境で実際のGitHub issueを解決できるかを測ります。コードレビューはdiffの問題点を見つける作業で、関連はありますが別のタスクです。"
          }
        },
        {
          "@type": "Question",
          "name": "どのくらいのメモリが必要ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "表のOllama標準ダウンロードは、14 GB（gpt-oss-20b）から65 GB（gpt-oss-120b）までです。これにコンテキストと実行環境の分を加えてください。Mistralは、Devstral Small 2はRTX 4090 1枚または32 GB RAMのMacで動くと述べています。"
          }
        },
        {
          "@type": "Question",
          "name": "これらのモデルを商用コードに使えますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0は、告知の保持などの条件のもとで商用利用、改変、再配布を認めています。Llama 3.3 Community Licenseには独自の条件があります。使用するモデルのライセンスを確認してください。法的助言ではありません。"
          }
        },
        {
          "@type": "Question",
          "name": "長いdiffが途中で切れるのを防ぐには？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "上のスクリプトのように、リクエストで`num_ctx`を指定します。指定しない場合、OllamaはVRAMに応じて標準のコンテキスト長を選びます（24 GiB未満は4k、24 GiB以上は32k、48 GiB以上は256k。docs.ollama.com/context-lengthによる）。コンテキストを大きくするとメモリ使用量も増えます。"
          }
        },
        {
          "@type": "Question",
          "name": "モデルは存在しないバグを作り出しますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "起こりえます。言語モデルは存在しない問題を報告したり、実際の問題を見逃したりします。当サイトでは誤り率を測っていません。各指摘をテストやコードの確認で検証し、人によるレビューを残してください。"
          }
        },
        {
          "@type": "Question",
          "name": "コードは自分のマシンの外に出ますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "上のスクリプトでは、diffは自分のマシン上のOllamaサーバー（標準では127.0.0.1:11434）に送られます。別のホストを指定した場合やクラウドホスト型のモデルタグを使った場合にのみ外に出ます。追加するツールが何をどこへ送るか確認してください。"
          }
        },
        {
          "@type": "Question",
          "name": "コードレビューにはどんなプロンプトを使えばよいですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "問題の種類と出力形式を指定します。例：「Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.」diffだけでは文脈が足りない場合は、関連ファイルや型定義も渡してください。"
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Ollamaでローカルのコードレビュー用スクリプトを動かす方法",
      "inLanguage": "ja",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Ollamaをインストールしてモデルを取得する",
          "text": "Ollama (ollama.com/download)（最新リリースはv0.40.22）をインストールし、ollama pull devstral-small-2でモデルを取得します。"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "レビュー用スクリプトを保存する",
          "text": "下のPythonスクリプトをreview.pyとして保存します。ステージ済みのgit diffを、明示的なnum_ctx付きでローカルのOllama APIに送るため、長いdiffが途中で切れません。"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "変更をステージしてスクリプトを実行する",
          "text": "変更にgit addをしてからpython review.pyを実行します。各指摘を読み、コードで確認してください。"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "まずは参考情報として使う",
          "text": "まずは参考情報として使います。自分のコードで人によるレビューと指摘を比べてから、pre-commitフックやCIに組み込んでください。"
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "ローカルコードレビュー向けオープンウェイトのコーディングモデル",
      "inLanguage": "ja",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B、Apache 2.0、Ollamaのダウンロード容量18 GB。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings、Apache 2.0、Ollamaのダウンロード容量37 GB。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active、Apache 2.0、Ollamaのダウンロード容量23 GB。"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B、Apache 2.0、Ollamaのダウンロード容量15 GB。"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active、Apache 2.0、Ollamaのダウンロード容量19 GB。"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active、Apache 2.0、Ollamaのダウンロード容量52 GB。"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active、Apache 2.0、Ollamaのダウンロード容量14 GB。"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active、Apache 2.0、Ollamaのダウンロード容量65 GB。"
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B、Apache 2.0、Ollamaのダウンロード容量20 GB。"
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B、Llama 3.3 Community、Ollamaのダウンロード容量43 GB。"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "2026年代码评审用本地LLM：模型、许可证与已公布得分",
    "seoTitle": "代码评审本地LLM 2026：模型、许可证与公布得分",
    "intro": "**我们没有找到衡量本地模型代码评审能力的公开基准测试，因此本页不做排名，而是列出开放权重编程模型的许可证、体积和厂商公布的智能体得分。** 我们查看的模型卡中有四张列出了SWE-bench Verified得分：Qwen3.6-35B-A3B（Qwen公布73.4）、Qwen3-Coder-Next（Qwen公布70.6）、Devstral Small 2（Mistral公布68.0）和gpt-oss-20b（OpenAI模型卡53.2），各自的测试配置不同；请用自己的diff测试两到三个。",
    "metaDescription": "代码评审可用的本地编程模型：许可证、体积、Ollama下载大小和厂商公布的SWE-bench得分，以及这些得分没有衡量的内容。",
    "heroImage": "/images/best-local-llms-code-review-hero-zh.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**我们没有找到衡量本地模型代码评审能力的公开基准测试，因此本页不做排名，而是列出开放权重编程模型的许可证、体积和厂商公布的智能体得分。** 我们查看的模型卡中有四张列出了SWE-bench Verified得分：Qwen3.6-35B-A3B（Qwen公布73.4）、Qwen3-Coder-Next（Qwen公布70.6）、Devstral Small 2（Mistral公布68.0）和gpt-oss-20b（OpenAI模型卡53.2），各自的测试配置不同；请用自己的diff测试两到三个。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "模型对比表",
        "anchor": "#model-comparison"
      },
      {
        "label": "得分衡量什么",
        "anchor": "#scores"
      },
      {
        "label": "内存与下载大小",
        "anchor": "#memory"
      },
      {
        "label": "配置：本地评审脚本",
        "anchor": "#setup"
      },
      {
        "label": "常见错误",
        "anchor": "#common-mistakes"
      },
      {
        "label": "相关阅读",
        "anchor": "#related-reading"
      },
      {
        "label": "常见问题",
        "anchor": "#faq"
      },
      {
        "label": "来源",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "我们没有找到衡量本地模型代码评审质量的公开基准测试；本页按许可证、体积和厂商公布的SWE-bench得分对比开放权重编程模型，并建议用自己的diff测试两到三个模型。"
          },
          {
            "type": "plain-terms",
            "text": "文中引用的得分衡量的是AI智能体能否修复真实的软件问题，与代码评审相关，但并不是同一项任务。请把它们当作模型厂商给出的粗略信号，并先在自己的代码上试用候选模型，再决定是否依赖。"
          }
        ],
        "items": [
          "**没有评审类基准：** 下列得分衡量的是智能体解决GitHub issue的能力（SWE-bench），由模型厂商公布。我们没有自行运行。",
          "**Qwen3.8-27B与Qwen4-35B-A3B：** 均为Apache 2.0。Qwen公布Qwen3.8-27B的SWE-bench Pro为61.7（Ollama下载18 GB）；Qwen4-35B-A3B（37 GB）的模型卡未列出SWE-bench得分。",
          "**Qwen3.6-35B-A3B：** Apache 2.0，总参数35B／激活3B，Qwen公布SWE-bench Verified为73.4。",
          "**Devstral Small 2：** Apache 2.0，24B参数，Mistral公布SWE-bench Verified为68.0；Ollama下载15 GB。",
          "**配置不同：** 各厂商使用各自的智能体配置，因此73.4、70.6、68.0和53.2并非直接对比结果。",
          "**内存：** 所列模型的Ollama下载大小在14 GB到65 GB之间，上下文长度还要额外占用内存。",
          "**方法：** 用自己的diff测试两到三个模型，并手动比较它们的发现。",
          "**角色：** 把输出当作建议；变更仍需由人审查和测试。"
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "模型对比表",
        "rows": [
          {
            "模型": "Qwen3.8-27B",
            "参数": "27B",
            "许可证": "Apache 2.0",
            "Ollama下载": "18 GB",
            "公布得分": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "模型": "Qwen4-35B-A3B",
            "参数": "35B / 3B active + 20B embeddings",
            "许可证": "Apache 2.0",
            "Ollama下载": "37 GB",
            "公布得分": "—"
          },
          {
            "模型": "Qwen3.6-35B-A3B",
            "参数": "35B / 3B active",
            "许可证": "Apache 2.0",
            "Ollama下载": "23 GB",
            "公布得分": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "模型": "Devstral Small 2",
            "参数": "24B",
            "许可证": "Apache 2.0",
            "Ollama下载": "15 GB",
            "公布得分": "SWE-V 68.0 (Mistral)"
          },
          {
            "模型": "Qwen3-Coder-30B-A3B",
            "参数": "30.5B / 3.3B active",
            "许可证": "Apache 2.0",
            "Ollama下载": "19 GB",
            "公布得分": "—"
          },
          {
            "模型": "Qwen3-Coder-Next",
            "参数": "80B / 3B active",
            "许可证": "Apache 2.0",
            "Ollama下载": "52 GB",
            "公布得分": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "模型": "gpt-oss-20b",
            "参数": "21B / 3.6B active",
            "许可证": "Apache 2.0",
            "Ollama下载": "14 GB",
            "公布得分": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "模型": "gpt-oss-120b",
            "参数": "117B / 5.1B active",
            "许可证": "Apache 2.0",
            "Ollama下载": "65 GB",
            "公布得分": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "模型": "Qwen2.5-Coder-32B",
            "参数": "32.8B",
            "许可证": "Apache 2.0",
            "Ollama下载": "20 GB",
            "公布得分": "—"
          },
          {
            "模型": "Llama 3.3 70B",
            "参数": "70B",
            "许可证": "Llama 3.3 Community",
            "Ollama下载": "43 GB",
            "公布得分": "—"
          }
        ],
        "columns": [
          "模型",
          "参数",
          "许可证",
          "Ollama下载",
          "公布得分"
        ],
        "note": "“—”表示所引用的模型卡没有列出SWE-bench得分。gpt-oss的单元格取自Hugging Face模型卡的条目（20b的推理设为medium）。SWE-V＝SWE-bench Verified，Pro＝SWE-bench Pro；得分来自各厂商，使用的智能体配置不同。日期与来源见“来源”。"
      },
      "scores": {
        "id": "scores",
        "title": "得分衡量什么",
        "items": [
          "**任务：** SWE-bench Verified衡量智能体能否在测试环境中解决真实的GitHub issue（[swebench.com](https://www.swebench.com/)）。它不衡量模型评审diff时能发现多少缺陷。",
          "**来源与测试配置：** 根据Qwen3.6-35B-A3B的模型卡，Qwen使用内部智能体配置（bash和文件编辑工具，200K上下文）公布得分。Mistral在自家模型卡上公布了Devstral Small 2的68.0，Qwen3-Coder-Next的模型卡列出70.6。70.6、73.4和68.0来自不同配置，请勿视为同等条件下的对比。",
          "**更新不一定更高：** 在同一张Qwen模型卡上，Qwen3.5-27B的SWE-bench Verified为75.0，高于Qwen3.6-35B-A3B的73.4。",
          "**并非专为编程设计：** gpt-oss-20b和gpt-oss-120b是OpenAI的通用推理模型。它们在Hugging Face的模型卡列出了评测结果，包括gpt-oss-20b的SWE-bench Verified 53.2（推理设为medium）和gpt-oss-120b的SWE-bench Pro 16.2；我们没有核对120b数值背后的设置。",
          "**较早的模型：** Qwen2.5-Coder-32B（Apache 2.0）和Llama 3.3 70B（Llama 3.3 Community License）仅作参照；我们没有为它们引用得分。",
          "**许可证：** Apache 2.0在满足其条件（例如保留声明）的前提下允许商用、修改和再分发。Llama 3.3 Community License有自己的条款；请阅读许可证原文。本文不构成法律意见。"
        ]
      },
      "memory": {
        "id": "memory",
        "title": "内存与下载大小",
        "items": [
          "**下载大小是下限，不是预算。** 表中的Ollama大小是默认标签下的模型文件。运行时还需要为上下文（KV缓存）和运行环境预留内存。",
          "**我们的计算：** 文件大小约等于参数量乘以每个权重的比特数再除以8。24B参数、约4.9比特每权重，约为14.7 GB，与Ollama为Devstral Small 2列出的15 GB接近。",
          "**厂商说明：** Mistral表示Devstral Small 2足够轻量，可在单张RTX 4090或32 GB内存的Mac上运行；OpenAI表示gpt-oss-20b可在16 GB内存内运行，gpt-oss-120b可放入单张80 GB GPU。",
          "**混合专家（MoE）模型：** “35B／激活3B”表示35B参数都需要存储，但每个token只使用约3B。内存需求取决于总参数量，而不是激活参数量。",
          "**上下文：** Ollama会根据可用显存选择默认上下文长度（docs.ollama.com/context-length），处理长diff时请显式设置。各量化等级的文件大小见[LLM量化详解](/zh/local-llms/llm-quantization-explained)。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "配置：本地评审脚本",
        "numberedItems": [
          "安装[Ollama](https://ollama.com/download)（最新版本v0.40.22），并用`ollama pull devstral-small-2`下载模型。",
          "把下面的Python脚本保存为`review.py`。它会把已暂存的git diff连同显式的`num_ctx`发送到本地Ollama API，避免长diff被截断。",
          "对你的改动执行`git add`，然后运行`python review.py`。逐条阅读发现的问题，并在代码中核实。",
          "先把它作为参考步骤。只有在你的代码上对比过它的发现与人工评审之后，再把它加入pre-commit钩子或CI。"
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollama默认监听127.0.0.1。如果为了共享而设置`OLLAMA_HOST=0.0.0.0`，请注意Ollama的本地API不要求身份验证（[文档](https://docs.ollama.com/api/authentication)）：任何能访问该端口的人都可以使用。请将其置于防火墙或带身份验证的代理之后。"
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "把SWE-bench得分当作代码评审得分。该基准衡量的是智能体修复issue的能力，而非评审质量。",
          "把不同厂商的得分当作同一次测试的结果来比较。各厂商使用各自的配置。",
          "处理大diff时沿用默认上下文长度。请显式设置`num_ctx`，否则输入可能被截断；内存占用也会随之增加。",
          "把模型的发现当作事实。模型可能报告不存在的缺陷，也可能漏掉真实缺陷；这两种比例我们都没有测量。",
          "以为“开放权重”就意味着可以随意使用。请阅读你所部署的具体模型的许可证原文。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地LLM的最佳AI编程助手](/zh/local-llms/best-ai-coding-assistant-local-llm) -- Cline等IDE工具，用于把本地模型接入VS Code或JetBrains",
          "[本地AI代码评审与CodeRabbit对比](/zh/local-llms/local-ai-code-review-vs-coderabbit) -- 把本地模型接入PR-Agent，作为SaaS评审机器人的自托管替代方案及其局限",
          "[编程用最佳本地LLM](/zh/local-llms/best-local-llms-for-coding) -- 各体积档位的编程模型",
          "[LLM量化详解](/zh/local-llms/llm-quantization-explained) -- Q4_K_M等量化等级对文件大小的影响",
          "[在消费级硬件上运行70B模型](/zh/local-llms/70b-models-consumer-hardware) -- 70B级模型的内存需求",
          "[本地LLM的OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api) -- 把本地模型接入编辑器和CI",
          "[2026年最佳本地LLM](/zh/local-llms/best-local-llms) -- 覆盖各类任务的模型",
          "[本地LLM配置故障排查](/zh/local-llms/troubleshooting-local-llm-setup) -- 解决内存不足错误"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "哪个本地模型最适合代码评审？",
            "a": "我们没有找到对本地模型代码评审能力排名的公开基准测试，所以不指定“冠军”。在我们查看的模型卡中，有四张列出了SWE-bench Verified得分：Qwen3.6-35B-A3B（Qwen公布73.4）、Qwen3-Coder-Next（Qwen公布70.6）、Devstral Small 2（Mistral公布68.0）和gpt-oss-20b（OpenAI模型卡53.2），测试配置或设置不同。请用自己的diff测试两到三个。"
          },
          {
            "q": "SWE-bench得分就是代码评审得分吗？",
            "a": "不是。SWE-bench Verified衡量智能体能否在测试环境中解决真实的GitHub issue。代码评审是在diff中发现问题，是相关但不同的任务。"
          },
          {
            "q": "我需要多少内存？",
            "a": "表中Ollama默认下载大小从14 GB（gpt-oss-20b）到65 GB（gpt-oss-120b）不等。还需要为上下文和运行环境预留内存。Mistral表示Devstral Small 2可在单张RTX 4090或32 GB内存的Mac上运行。"
          },
          {
            "q": "这些模型可以用于商业代码吗？",
            "a": "Apache 2.0在满足其条件（例如保留声明）的前提下允许商用、修改和再分发。Llama 3.3 Community License有自己的条款。请阅读具体模型的许可证；本文不构成法律意见。"
          },
          {
            "q": "如何避免长diff被截断？",
            "a": "像上面的脚本那样在请求中设置`num_ctx`。不设置时，Ollama会根据显存选择默认上下文长度（24 GiB以下为4k，24 GiB起为32k，48 GiB起为256k，依据docs.ollama.com/context-length）。上下文越大，占用的内存越多。"
          },
          {
            "q": "模型会编造缺陷吗？",
            "a": "有可能。语言模型可能报告不存在的问题，也可能漏掉真实的问题。我们没有测量错误率；请用测试或阅读代码来核实每一条发现，并保留人工评审。"
          },
          {
            "q": "我的代码会离开我的电脑吗？",
            "a": "使用上面的脚本时，diff会发送到你自己电脑上的Ollama服务（默认127.0.0.1:11434）。只有当你把脚本指向其他主机，或使用云端托管的模型标签时，数据才会离开本机；请检查你添加的任何工具会发送什么、发往哪里。"
          },
          {
            "q": "代码评审应该使用什么提示词？",
            "a": "写明问题类型和输出格式，例如：“Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.” 如果仅凭diff上下文不足，请一并提供相关文件或类型定义。"
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- 许可证、大小以及此处引用的SWE-bench Pro得分（2026-12-26查阅）。 [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- 许可证与参数量（2026-12-26查阅）。 [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- 许可证、参数、上下文长度以及此处引用的SWE-bench得分（2026-12-11查阅）。",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- 许可证、24B体积、256k上下文和SWE-bench Verified 68.0 %的得分（2026-12-11查阅）。",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- 许可证、总参数30.5B／激活3.3B、原生上下文长度（2026-12-11查阅）。",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- 许可证、总参数80B／激活3B（2026-12-11查阅）。",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- gpt-oss-120b与gpt-oss-20b的许可证、参数量和内存说明（2026-12-11查阅）。",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- 所列模型的默认下载大小（2026-12-11查阅）。",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- 按显存划分的默认上下文长度（2026-12-11查阅）。",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22，发布于2026-12-05。",
          "[SWE-bench](https://www.swebench.com/) -- SWE-bench基准的说明。",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Qwen2.5-Coder-32B-Instruct的许可证和模型详情（2026-12-11查阅）。",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Llama 3.3 70B Instruct的许可证和条款（需申请访问，2026-12-11查阅）。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/zh/local-llms/best-local-llms-code-review",
      "headline": "2026年代码评审用本地LLM：模型、许可证与已公布得分",
      "description": "代码评审可用的本地编程模型：许可证、体积、Ollama下载大小和厂商公布的SWE-bench得分，以及这些得分没有衡量的内容。",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "zh",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "哪个本地模型最适合代码评审？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "我们没有找到对本地模型代码评审能力排名的公开基准测试，所以不指定“冠军”。在我们查看的模型卡中，有四张列出了SWE-bench Verified得分：Qwen3.6-35B-A3B（Qwen公布73.4）、Qwen3-Coder-Next（Qwen公布70.6）、Devstral Small 2（Mistral公布68.0）和gpt-oss-20b（OpenAI模型卡53.2），测试配置或设置不同。请用自己的diff测试两到三个。"
          }
        },
        {
          "@type": "Question",
          "name": "SWE-bench得分就是代码评审得分吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不是。SWE-bench Verified衡量智能体能否在测试环境中解决真实的GitHub issue。代码评审是在diff中发现问题，是相关但不同的任务。"
          }
        },
        {
          "@type": "Question",
          "name": "我需要多少内存？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "表中Ollama默认下载大小从14 GB（gpt-oss-20b）到65 GB（gpt-oss-120b）不等。还需要为上下文和运行环境预留内存。Mistral表示Devstral Small 2可在单张RTX 4090或32 GB内存的Mac上运行。"
          }
        },
        {
          "@type": "Question",
          "name": "这些模型可以用于商业代码吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0在满足其条件（例如保留声明）的前提下允许商用、修改和再分发。Llama 3.3 Community License有自己的条款。请阅读具体模型的许可证；本文不构成法律意见。"
          }
        },
        {
          "@type": "Question",
          "name": "如何避免长diff被截断？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "像上面的脚本那样在请求中设置`num_ctx`。不设置时，Ollama会根据显存选择默认上下文长度（24 GiB以下为4k，24 GiB起为32k，48 GiB起为256k，依据docs.ollama.com/context-length）。上下文越大，占用的内存越多。"
          }
        },
        {
          "@type": "Question",
          "name": "模型会编造缺陷吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "有可能。语言模型可能报告不存在的问题，也可能漏掉真实的问题。我们没有测量错误率；请用测试或阅读代码来核实每一条发现，并保留人工评审。"
          }
        },
        {
          "@type": "Question",
          "name": "我的代码会离开我的电脑吗？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "使用上面的脚本时，diff会发送到你自己电脑上的Ollama服务（默认127.0.0.1:11434）。只有当你把脚本指向其他主机，或使用云端托管的模型标签时，数据才会离开本机；请检查你添加的任何工具会发送什么、发往哪里。"
          }
        },
        {
          "@type": "Question",
          "name": "代码评审应该使用什么提示词？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "写明问题类型和输出格式，例如：“Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.” 如果仅凭diff上下文不足，请一并提供相关文件或类型定义。"
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "如何用Ollama运行本地代码评审脚本",
      "inLanguage": "zh",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "安装Ollama并下载模型",
          "text": "安装Ollama (ollama.com/download)（最新版本v0.40.22），并用ollama pull devstral-small-2下载模型。"
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "保存评审脚本",
          "text": "把下面的Python脚本保存为review.py。它会把已暂存的git diff连同显式的num_ctx发送到本地Ollama API，避免长diff被截断。"
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "暂存改动并运行脚本",
          "text": "对你的改动执行git add，然后运行python review.py。逐条阅读发现的问题，并在代码中核实。"
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "先作为参考步骤使用",
          "text": "先把它作为参考步骤。只有在你的代码上对比过它的发现与人工评审之后，再把它加入pre-commit钩子或CI。"
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "适合本地代码评审的开放权重编程模型",
      "inLanguage": "zh",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B，Apache 2.0，Ollama下载18 GB。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings，Apache 2.0，Ollama下载37 GB。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active，Apache 2.0，Ollama下载23 GB。"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B，Apache 2.0，Ollama下载15 GB。"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active，Apache 2.0，Ollama下载19 GB。"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active，Apache 2.0，Ollama下载52 GB。"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active，Apache 2.0，Ollama下载14 GB。"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active，Apache 2.0，Ollama下载65 GB。"
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B，Apache 2.0，Ollama下载20 GB。"
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B，Llama 3.3 Community，Ollama下载43 GB。"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "LLMs locais para revisão de código em 2026: modelos, licenças e pontuações divulgadas",
    "seoTitle": "LLMs locais para revisão de código 2026: modelos, licenças, pontuações",
    "intro": "**Não encontramos nenhum benchmark público que meça como modelos locais revisam código; por isso esta página lista modelos de código de pesos abertos com licença, tamanho e as pontuações de agentes divulgadas por seus fabricantes, sem montar um ranking.** Em quatro das fichas que conferimos há uma pontuação SWE-bench Verified: Qwen3.6-35B-A3B (73.4, segundo a Qwen), Qwen3-Coder-Next (70.6, segundo a Qwen), Devstral Small 2 (68.0, segundo a Mistral) e gpt-oss-20b (53.2, segundo a ficha da OpenAI), cada uma com seu próprio ambiente ou configuração; teste dois ou três nos seus próprios diffs.",
    "metaDescription": "Modelos de código locais para revisão de código: licenças, tamanhos, downloads no Ollama e pontuações SWE-bench dos fabricantes, e o que elas não medem.",
    "heroImage": "/images/best-local-llms-code-review-hero-pt.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Não encontramos nenhum benchmark público que meça como modelos locais revisam código; por isso esta página lista modelos de código de pesos abertos com licença, tamanho e as pontuações de agentes divulgadas por seus fabricantes, sem montar um ranking.** Em quatro das fichas que conferimos há uma pontuação SWE-bench Verified: Qwen3.6-35B-A3B (73.4, segundo a Qwen), Qwen3-Coder-Next (70.6, segundo a Qwen), Devstral Small 2 (68.0, segundo a Mistral) e gpt-oss-20b (53.2, segundo a ficha da OpenAI), cada uma com seu próprio ambiente ou configuração; teste dois ou três nos seus próprios diffs.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Tabela comparativa de modelos",
        "anchor": "#model-comparison"
      },
      {
        "label": "O que as pontuações medem",
        "anchor": "#scores"
      },
      {
        "label": "Memória e tamanho do download",
        "anchor": "#memory"
      },
      {
        "label": "Configuração: script de revisão local",
        "anchor": "#setup"
      },
      {
        "label": "Erros comuns",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "#faq"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Não encontramos nenhum benchmark público que meça a qualidade de revisão de código de modelos locais; esta página compara modelos de código de pesos abertos por licença, tamanho e pontuações SWE-bench divulgadas pelos fabricantes, e recomenda testar dois ou três nos seus próprios diffs."
          },
          {
            "type": "plain-terms",
            "text": "As pontuações citadas medem se um agente de IA consegue resolver problemas reais de software, tarefa parecida com a revisão de código, mas não idêntica. Trate-as como um sinal aproximado dos fabricantes e teste um candidato no seu código antes de confiar nele."
          }
        ],
        "items": [
          "**Sem benchmark de revisão:** as pontuações abaixo medem agentes que resolvem issues do GitHub (SWE-bench), divulgadas pelos fabricantes. Nós não as executamos.",
          "**Qwen3.8-27B e Qwen4-35B-A3B:** ambos Apache 2.0. A Qwen divulga 61.7 no SWE-bench Pro para o Qwen3.8-27B (download de 18 GB no Ollama); o card do Qwen4-35B-A3B (37 GB) não mostra pontuação SWE-bench.",
          "**Qwen3.6-35B-A3B:** Apache 2.0, 35B parâmetros no total / 3B ativos, 73.4 no SWE-bench Verified segundo a Qwen.",
          "**Devstral Small 2:** Apache 2.0, 24B parâmetros, 68.0 no SWE-bench Verified segundo a Mistral; download de 15 GB no Ollama.",
          "**Ambientes diferentes:** cada fabricante usou seu próprio agente; 73.4, 70.6, 68.0 e 53.2 não são um confronto direto.",
          "**Memória:** os downloads do Ollama dos modelos listados vão de 14 GB a 65 GB; o tamanho do contexto se soma.",
          "**Método:** teste dois ou três modelos nos seus próprios diffs e compare os achados manualmente.",
          "**Papel:** trate a saída como sugestões; uma pessoa continua revisando e testando a mudança."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "Tabela comparativa de modelos",
        "rows": [
          {
            "Modelo": "Qwen3.8-27B",
            "Parâmetros": "27B",
            "Licença": "Apache 2.0",
            "Download no Ollama": "18 GB",
            "Pontuação divulgada": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "Modelo": "Qwen4-35B-A3B",
            "Parâmetros": "35B / 3B active + 20B embeddings",
            "Licença": "Apache 2.0",
            "Download no Ollama": "37 GB",
            "Pontuação divulgada": "—"
          },
          {
            "Modelo": "Qwen3.6-35B-A3B",
            "Parâmetros": "35B / 3B active",
            "Licença": "Apache 2.0",
            "Download no Ollama": "23 GB",
            "Pontuação divulgada": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "Modelo": "Devstral Small 2",
            "Parâmetros": "24B",
            "Licença": "Apache 2.0",
            "Download no Ollama": "15 GB",
            "Pontuação divulgada": "SWE-V 68.0 (Mistral)"
          },
          {
            "Modelo": "Qwen3-Coder-30B-A3B",
            "Parâmetros": "30.5B / 3.3B active",
            "Licença": "Apache 2.0",
            "Download no Ollama": "19 GB",
            "Pontuação divulgada": "—"
          },
          {
            "Modelo": "Qwen3-Coder-Next",
            "Parâmetros": "80B / 3B active",
            "Licença": "Apache 2.0",
            "Download no Ollama": "52 GB",
            "Pontuação divulgada": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "Modelo": "gpt-oss-20b",
            "Parâmetros": "21B / 3.6B active",
            "Licença": "Apache 2.0",
            "Download no Ollama": "14 GB",
            "Pontuação divulgada": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "Modelo": "gpt-oss-120b",
            "Parâmetros": "117B / 5.1B active",
            "Licença": "Apache 2.0",
            "Download no Ollama": "65 GB",
            "Pontuação divulgada": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "Modelo": "Qwen2.5-Coder-32B",
            "Parâmetros": "32.8B",
            "Licença": "Apache 2.0",
            "Download no Ollama": "20 GB",
            "Pontuação divulgada": "—"
          },
          {
            "Modelo": "Llama 3.3 70B",
            "Parâmetros": "70B",
            "Licença": "Llama 3.3 Community",
            "Download no Ollama": "43 GB",
            "Pontuação divulgada": "—"
          }
        ],
        "columns": [
          "Modelo",
          "Parâmetros",
          "Licença",
          "Download no Ollama",
          "Pontuação divulgada"
        ],
        "note": "“—” significa que a ficha citada não traz nenhuma pontuação SWE-bench. As células do gpt-oss reproduzem entradas das fichas do Hugging Face (20b com raciocínio em medium). SWE-V = SWE-bench Verified, Pro = SWE-bench Pro; as pontuações vêm de cada fabricante e usam agentes diferentes. Datas e fontes estão em Fontes."
      },
      "scores": {
        "id": "scores",
        "title": "O que as pontuações medem",
        "items": [
          "**Tarefa:** o SWE-bench Verified mede se um agente resolve issues reais do GitHub em um ambiente de teste ([swebench.com](https://www.swebench.com/)). Ele não mede quantos bugs um modelo encontra ao revisar um diff.",
          "**Fonte e ambiente:** segundo a ficha do Qwen3.6-35B-A3B, a Qwen divulga suas pontuações com um agente interno (ferramentas de bash e edição de arquivos, contexto de 200K). A Mistral divulga o 68.0 do Devstral Small 2 na própria ficha, e a ficha do Qwen3-Coder-Next traz 70.6. Os números 70.6, 73.4 e 68.0 vêm de ambientes diferentes, então não os compare como equivalentes.",
          "**Mais novo nem sempre é mais alto:** na mesma ficha da Qwen, o Qwen3.5-27B aparece com 75.0 no SWE-bench Verified, acima do Qwen3.6-35B-A3B com 73.4.",
          "**Sem foco em código:** gpt-oss-20b e gpt-oss-120b são modelos de raciocínio gerais da OpenAI. Suas fichas no Hugging Face listam resultados de avaliação, entre eles SWE-bench Verified 53.2 para o gpt-oss-20b (raciocínio em medium) e SWE-bench Pro 16.2 para o gpt-oss-120b; não conferimos as configurações por trás do valor do 120b.",
          "**Modelos mais antigos:** Qwen2.5-Coder-32B (Apache 2.0) e Llama 3.3 70B (Llama 3.3 Community License) ficam como referência; não citamos pontuação para eles.",
          "**Licenças:** a Apache 2.0 permite uso comercial, modificação e redistribuição sob suas condições, como manter os avisos. A Llama 3.3 Community License tem termos próprios; leia o texto da licença, isto não é aconselhamento jurídico."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "Memória e tamanho do download",
        "items": [
          "**O tamanho do download é um piso, não um orçamento.** Os tamanhos do Ollama na tabela são arquivos do modelo na tag padrão. Para rodar, o modelo precisa ainda de memória para o contexto (cache KV) e o ambiente de execução.",
          "**Nosso cálculo:** o tamanho do arquivo é, grosso modo, parâmetros vezes bits por peso dividido por 8. Para 24B parâmetros a cerca de 4.9 bits por peso, dá cerca de 14.7 GB, próximo dos 15 GB que o Ollama lista para o Devstral Small 2.",
          "**Declarações dos fabricantes:** a Mistral diz que o Devstral Small 2 é leve o bastante para uma única RTX 4090 ou um Mac com 32 GB de RAM; a OpenAI diz que o gpt-oss-20b roda em 16 GB de memória e que o gpt-oss-120b cabe em uma única GPU de 80 GB.",
          "**Modelos de mistura de especialistas:** “35B / 3B ativos” significa que todos os 35B parâmetros precisam ser armazenados, mas cerca de 3B são usados por token. A memória acompanha o total, não o número ativo.",
          "**Contexto:** o Ollama escolhe um tamanho de contexto padrão conforme a VRAM disponível (docs.ollama.com/context-length); defina-o explicitamente para diffs longos. Veja [Quantização de LLMs explicada](/pt/local-llms/llm-quantization-explained) para tamanhos por nível."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configuração: script de revisão local",
        "numberedItems": [
          "Instale o [Ollama](https://ollama.com/download) (versão mais recente v0.40.22) e baixe um modelo com `ollama pull devstral-small-2`.",
          "Salve o script Python abaixo como `review.py`. Ele envia o diff do Git em staging para a API local do Ollama com `num_ctx` explícito, para que um diff longo não seja cortado.",
          "Rode `git add` na sua mudança e depois `python review.py`. Leia cada achado e confira no código.",
          "Comece como etapa consultiva. Só inclua o script em um hook de pre-commit ou no CI depois de comparar os achados com a revisão humana no seu próprio código."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "O Ollama escuta por padrão em 127.0.0.1. Se você definir `OLLAMA_HOST=0.0.0.0` para compartilhá-lo, saiba que a API local do Ollama não exige autenticação ([documentação](https://docs.ollama.com/api/authentication)): qualquer pessoa que alcance a porta pode usá-la. Mantenha-a atrás de um firewall ou de um proxy com autenticação."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Ler uma pontuação SWE-bench como pontuação de revisão de código. O benchmark mede a correção de issues por um agente, não a qualidade da revisão.",
          "Comparar pontuações de fabricantes diferentes como se viessem de um único teste. Cada um usou sua própria montagem.",
          "Deixar o tamanho de contexto no padrão com diffs grandes. Defina `num_ctx` explicitamente ou a entrada pode ser truncada; o uso de memória cresce junto.",
          "Tratar achados como fatos. Modelos podem apontar bugs que não existem e deixar passar bugs reais; não medimos nenhuma dessas taxas.",
          "Supor que “pesos abertos” permite qualquer uso. Leia o texto da licença do modelo exato que você implanta."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Melhor assistente de código com IA para LLM local](/pt/local-llms/best-ai-coding-assistant-local-llm) -- ferramentas de IDE como Cline para conectar um modelo local ao VS Code ou JetBrains",
          "[Revisão de código com IA local vs CodeRabbit](/pt/local-llms/local-ai-code-review-vs-coderabbit) -- ligar modelos locais ao PR-Agent como alternativa auto-hospedada a um bot SaaS, e seus limites",
          "[Melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding) -- modelos de código por faixa de tamanho",
          "[Quantização de LLMs explicada](/pt/local-llms/llm-quantization-explained) -- o que Q4_K_M e outros níveis significam para o tamanho do arquivo",
          "[Como rodar modelos de 70B em hardware de consumo](/pt/local-llms/70b-models-consumer-hardware) -- necessidades de memória de modelos da classe 70B",
          "[LLM local com API compatível com OpenAI](/pt/local-llms/local-llm-openai-compatible-api) -- conectar um modelo local a editores e CI",
          "[Melhores LLMs locais 2026](/pt/local-llms/best-local-llms) -- modelos para todos os tipos de tarefa",
          "[Solução de problemas de LLM local](/pt/local-llms/troubleshooting-local-llm-setup) -- corrigir erros de memória insuficiente"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual modelo local é melhor para revisão de código?",
            "a": "Não encontramos nenhum benchmark público que classifique modelos locais em revisão de código, então não apontamos um vencedor. Em quatro das fichas que conferimos há uma pontuação SWE-bench Verified: Qwen3.6-35B-A3B (73.4, segundo a Qwen), Qwen3-Coder-Next (70.6, segundo a Qwen), Devstral Small 2 (68.0, segundo a Mistral) e gpt-oss-20b (53.2, segundo a ficha da OpenAI), medidas com ambientes ou configurações diferentes. Teste dois ou três nos seus diffs."
          },
          {
            "q": "Uma pontuação SWE-bench é uma pontuação de revisão de código?",
            "a": "Não. O SWE-bench Verified mede se um agente resolve issues reais do GitHub em um ambiente de teste. Revisar código é encontrar problemas em um diff, uma tarefa relacionada, mas diferente."
          },
          {
            "q": "De quanta memória eu preciso?",
            "a": "Os downloads padrão do Ollama na tabela vão de 14 GB (gpt-oss-20b) a 65 GB (gpt-oss-120b). Some a memória do contexto e do ambiente de execução. A Mistral afirma que o Devstral Small 2 roda em uma única RTX 4090 ou em um Mac com 32 GB de RAM."
          },
          {
            "q": "Posso usar esses modelos em código comercial?",
            "a": "A Apache 2.0 permite uso comercial, modificação e redistribuição sob suas condições, como manter os avisos. A Llama 3.3 Community License tem termos próprios. Leia a licença do modelo exato; isto não é aconselhamento jurídico."
          },
          {
            "q": "Como evito que diffs longos sejam cortados?",
            "a": "Defina `num_ctx` na requisição, como no script acima. Sem isso, o Ollama escolhe um tamanho de contexto padrão conforme sua VRAM (4k abaixo de 24 GiB, 32k a partir de 24 GiB, 256k a partir de 48 GiB, segundo docs.ollama.com/context-length). Um contexto maior usa mais memória."
          },
          {
            "q": "O modelo pode inventar bugs?",
            "a": "Pode. Modelos de linguagem podem apontar problemas que não existem e deixar passar problemas reais. Não medimos taxas de erro; verifique cada achado com testes ou lendo o código, e mantenha um revisor humano."
          },
          {
            "q": "Meu código sai da minha máquina?",
            "a": "Com o script acima, o diff vai para o servidor Ollama na sua própria máquina (127.0.0.1:11434 por padrão). Ele só sai se você apontar o script para outro host ou usar uma tag de modelo hospedado na nuvem; confira o que cada ferramenta adicionada envia e para onde."
          },
          {
            "q": "Qual prompt devo usar para revisão de código?",
            "a": "Indique os tipos de problema e o formato de saída, por exemplo: “Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.” Inclua arquivos relacionados ou definições de tipos quando o diff sozinho não der contexto suficiente."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- Licença, tamanho e a pontuação SWE-bench Pro citada aqui (consultado em 2026-12-26). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- Licença e número de parâmetros (consultado em 2026-12-26). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- Licença, parâmetros, tamanho de contexto e pontuações SWE-bench citadas aqui (consultado em 2026-12-11).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- Licença, tamanho de 24B, contexto de 256k e pontuação SWE-bench Verified de 68.0 % (consultado em 2026-12-11).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- Licença, 30.5B parâmetros no total / 3.3B ativos, contexto nativo (consultado em 2026-12-11).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- Licença, 80B parâmetros no total / 3B ativos (consultado em 2026-12-11).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- Licença, contagem de parâmetros e notas de memória do gpt-oss-120b e do gpt-oss-20b (consultado em 2026-12-11).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- Tamanhos de download padrão dos modelos listados (consultado em 2026-12-11).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- Tamanho de contexto padrão conforme a VRAM (consultado em 2026-12-11).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, lançado em 2026-12-05.",
          "[SWE-bench](https://www.swebench.com/) -- Descrição do benchmark SWE-bench.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Licença e detalhes do modelo Qwen2.5-Coder-32B-Instruct (consultado em 2026-12-11).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Licença e termos do Llama 3.3 70B Instruct (acesso sob solicitação; consultado em 2026-12-11)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/pt/local-llms/best-local-llms-code-review",
      "headline": "LLMs locais para revisão de código em 2026: modelos, licenças e pontuações divulgadas",
      "description": "Modelos de código locais para revisão de código: licenças, tamanhos, downloads no Ollama e pontuações SWE-bench dos fabricantes, e o que elas não medem.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "pt-BR",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "Qual modelo local é melhor para revisão de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não encontramos nenhum benchmark público que classifique modelos locais em revisão de código, então não apontamos um vencedor. Em quatro das fichas que conferimos há uma pontuação SWE-bench Verified: Qwen3.6-35B-A3B (73.4, segundo a Qwen), Qwen3-Coder-Next (70.6, segundo a Qwen), Devstral Small 2 (68.0, segundo a Mistral) e gpt-oss-20b (53.2, segundo a ficha da OpenAI), medidas com ambientes ou configurações diferentes. Teste dois ou três nos seus diffs."
          }
        },
        {
          "@type": "Question",
          "name": "Uma pontuação SWE-bench é uma pontuação de revisão de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. O SWE-bench Verified mede se um agente resolve issues reais do GitHub em um ambiente de teste. Revisar código é encontrar problemas em um diff, uma tarefa relacionada, mas diferente."
          }
        },
        {
          "@type": "Question",
          "name": "De quanta memória eu preciso?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Os downloads padrão do Ollama na tabela vão de 14 GB (gpt-oss-20b) a 65 GB (gpt-oss-120b). Some a memória do contexto e do ambiente de execução. A Mistral afirma que o Devstral Small 2 roda em uma única RTX 4090 ou em um Mac com 32 GB de RAM."
          }
        },
        {
          "@type": "Question",
          "name": "Posso usar esses modelos em código comercial?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Apache 2.0 permite uso comercial, modificação e redistribuição sob suas condições, como manter os avisos. A Llama 3.3 Community License tem termos próprios. Leia a licença do modelo exato; isto não é aconselhamento jurídico."
          }
        },
        {
          "@type": "Question",
          "name": "Como evito que diffs longos sejam cortados?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Defina `num_ctx` na requisição, como no script acima. Sem isso, o Ollama escolhe um tamanho de contexto padrão conforme sua VRAM (4k abaixo de 24 GiB, 32k a partir de 24 GiB, 256k a partir de 48 GiB, segundo docs.ollama.com/context-length). Um contexto maior usa mais memória."
          }
        },
        {
          "@type": "Question",
          "name": "O modelo pode inventar bugs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pode. Modelos de linguagem podem apontar problemas que não existem e deixar passar problemas reais. Não medimos taxas de erro; verifique cada achado com testes ou lendo o código, e mantenha um revisor humano."
          }
        },
        {
          "@type": "Question",
          "name": "Meu código sai da minha máquina?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Com o script acima, o diff vai para o servidor Ollama na sua própria máquina (127.0.0.1:11434 por padrão). Ele só sai se você apontar o script para outro host ou usar uma tag de modelo hospedado na nuvem; confira o que cada ferramenta adicionada envia e para onde."
          }
        },
        {
          "@type": "Question",
          "name": "Qual prompt devo usar para revisão de código?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Indique os tipos de problema e o formato de saída, por exemplo: “Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.” Inclua arquivos relacionados ou definições de tipos quando o diff sozinho não der contexto suficiente."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Como rodar um script de revisão de código local com o Ollama",
      "inLanguage": "pt-BR",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Instale o Ollama e baixe um modelo",
          "text": "Instale o Ollama (ollama.com/download) (versão mais recente v0.40.22) e baixe um modelo com ollama pull devstral-small-2."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Salve o script de revisão",
          "text": "Salve o script Python abaixo como review.py. Ele envia o diff do Git em staging para a API local do Ollama com num_ctx explícito, para que um diff longo não seja cortado."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Adicione sua mudança ao stage e rode o script",
          "text": "Rode git add na sua mudança e depois python review.py. Leia cada achado e confira no código."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Use primeiro como etapa consultiva",
          "text": "Comece como etapa consultiva. Só inclua o script em um hook de pre-commit ou no CI depois de comparar os achados com a revisão humana no seu próprio código."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Modelos de código de pesos abertos para revisão de código local",
      "inLanguage": "pt-BR",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B, Apache 2.0, download de 18 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings, Apache 2.0, download de 37 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active, Apache 2.0, download de 23 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B, Apache 2.0, download de 15 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active, Apache 2.0, download de 19 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active, Apache 2.0, download de 52 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active, Apache 2.0, download de 14 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active, Apache 2.0, download de 65 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B, Apache 2.0, download de 20 GB no Ollama."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B, Llama 3.3 Community, download de 43 GB no Ollama."
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "theme": "Models by Use Case",
    "title": "2026년 코드 리뷰용 로컬 LLM: 모델, 라이선스, 공개된 점수",
    "seoTitle": "코드 리뷰용 로컬 LLM 2026: 모델, 라이선스, 공개 점수",
    "intro": "**로컬 모델의 코드 리뷰 품질을 재는 공개 벤치마크를 찾지 못했으므로, 이 페이지는 순위 대신 오픈 웨이트 코딩 모델을 라이선스, 크기, 제작사가 공개한 에이전트 점수로 정리합니다.** 확인한 모델 카드 중 네 곳에 SWE-bench Verified 점수가 있습니다. Qwen3.6-35B-A3B(Qwen 공개 73.4), Qwen3-Coder-Next(Qwen 공개 70.6), Devstral Small 2(Mistral 공개 68.0), gpt-oss-20b(OpenAI 카드 53.2)이며 측정 구성은 각각 다릅니다. 자신의 diff로 두세 개 모델을 시험해 보시기 바랍니다.",
    "metaDescription": "코드 리뷰용 로컬 코딩 모델: 라이선스, 크기, Ollama 다운로드 용량, 제작사가 공개한 SWE-bench 점수와 그 한계.",
    "heroImage": "/images/best-local-llms-code-review-hero-ko.webp",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**로컬 모델의 코드 리뷰 품질을 재는 공개 벤치마크를 찾지 못했으므로, 이 페이지는 순위 대신 오픈 웨이트 코딩 모델을 라이선스, 크기, 제작사가 공개한 에이전트 점수로 정리합니다.** 확인한 모델 카드 중 네 곳에 SWE-bench Verified 점수가 있습니다. Qwen3.6-35B-A3B(Qwen 공개 73.4), Qwen3-Coder-Next(Qwen 공개 70.6), Devstral Small 2(Mistral 공개 68.0), gpt-oss-20b(OpenAI 카드 53.2)이며 측정 구성은 각각 다릅니다. 자신의 diff로 두세 개 모델을 시험해 보시기 바랍니다.",
    "readTime": "8분 읽기",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Code Review LLM",
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "모델 비교표",
        "anchor": "#model-comparison"
      },
      {
        "label": "점수가 측정하는 것",
        "anchor": "#scores"
      },
      {
        "label": "메모리와 다운로드 용량",
        "anchor": "#memory"
      },
      {
        "label": "설정: 로컬 리뷰 스크립트",
        "anchor": "#setup"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "관련 글",
        "anchor": "#related-reading"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#faq"
      },
      {
        "label": "출처",
        "anchor": "#sources"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "로컬 모델의 코드 리뷰 품질을 재는 공개 벤치마크를 찾지 못했으므로, 이 페이지는 오픈 웨이트 코딩 모델을 라이선스, 크기, 제작사가 공개한 SWE-bench 점수로 비교하고 자신의 diff로 두세 개 모델을 시험할 것을 권합니다."
          },
          {
            "type": "plain-terms",
            "text": "인용한 점수는 AI 에이전트가 실제 소프트웨어 문제를 고칠 수 있는지를 재는 것으로, 코드 리뷰와 관련은 있지만 같은 작업은 아닙니다. 모델 제작사가 제시한 대략적인 신호로 보고, 의존하기 전에 자신의 코드로 후보를 시험하시기 바랍니다."
          }
        ],
        "items": [
          "**리뷰용 벤치마크 없음:** 아래 점수는 GitHub 이슈를 해결하는 에이전트를 재는 것(SWE-bench)이며 모델 제작사가 공개한 값입니다. 저희가 직접 실행하지 않았습니다.",
          "**Qwen3.8-27B와 Qwen4-35B-A3B:** 둘 다 Apache 2.0입니다. Qwen은 Qwen3.8-27B의 SWE-bench Pro를 61.7로 공개했고(Ollama 다운로드 18 GB), Qwen4-35B-A3B(37 GB) 카드에는 SWE-bench 점수가 없습니다.",
          "**Qwen3.6-35B-A3B:** Apache 2.0, 전체 35B / 활성 3B 파라미터, Qwen 공개 SWE-bench Verified 73.4.",
          "**Devstral Small 2:** Apache 2.0, 24B 파라미터, Mistral 공개 SWE-bench Verified 68.0, Ollama 다운로드 15 GB.",
          "**구성이 다름:** 제작사마다 자체 에이전트 구성을 썼으므로 73.4, 70.6, 68.0, 53.2는 직접 비교 결과가 아닙니다.",
          "**메모리:** 나열된 모델의 Ollama 다운로드 용량은 14 GB에서 65 GB이며, 여기에 컨텍스트 길이만큼이 더해집니다.",
          "**방법:** 자신의 diff로 두세 개 모델을 시험하고 지적 사항을 직접 비교합니다.",
          "**역할:** 출력은 제안으로 취급하고, 변경 사항의 검토와 테스트는 사람이 계속 맡습니다."
        ]
      },
      "model-comparison": {
        "id": "model-comparison",
        "title": "모델 비교표",
        "rows": [
          {
            "모델": "Qwen3.8-27B",
            "파라미터": "27B",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "18 GB",
            "공개 점수": "SWE-Pro 61.7 (Qwen)"
          },
          {
            "모델": "Qwen4-35B-A3B",
            "파라미터": "35B / 3B active + 20B embeddings",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "37 GB",
            "공개 점수": "—"
          },
          {
            "모델": "Qwen3.6-35B-A3B",
            "파라미터": "35B / 3B active",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "23 GB",
            "공개 점수": "SWE-V 73.4, Pro 49.5 (Qwen)"
          },
          {
            "모델": "Devstral Small 2",
            "파라미터": "24B",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "15 GB",
            "공개 점수": "SWE-V 68.0 (Mistral)"
          },
          {
            "모델": "Qwen3-Coder-30B-A3B",
            "파라미터": "30.5B / 3.3B active",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "19 GB",
            "공개 점수": "—"
          },
          {
            "모델": "Qwen3-Coder-Next",
            "파라미터": "80B / 3B active",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "52 GB",
            "공개 점수": "SWE-V 70.6, Pro 44.3 (Qwen)"
          },
          {
            "모델": "gpt-oss-20b",
            "파라미터": "21B / 3.6B active",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "14 GB",
            "공개 점수": "SWE-V 53.2 (OpenAI card)"
          },
          {
            "모델": "gpt-oss-120b",
            "파라미터": "117B / 5.1B active",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "65 GB",
            "공개 점수": "SWE-Pro 16.2 (OpenAI card)"
          },
          {
            "모델": "Qwen2.5-Coder-32B",
            "파라미터": "32.8B",
            "라이선스": "Apache 2.0",
            "Ollama 용량": "20 GB",
            "공개 점수": "—"
          },
          {
            "모델": "Llama 3.3 70B",
            "파라미터": "70B",
            "라이선스": "Llama 3.3 Community",
            "Ollama 용량": "43 GB",
            "공개 점수": "—"
          }
        ],
        "columns": [
          "모델",
          "파라미터",
          "라이선스",
          "Ollama 용량",
          "공개 점수"
        ],
        "note": "“—”는 인용한 모델 카드에 SWE-bench 점수가 없다는 뜻입니다. gpt-oss 셀은 Hugging Face 카드의 항목입니다(20b는 추론 설정 medium). SWE-V = SWE-bench Verified, Pro = SWE-bench Pro이며, 점수는 각 제작사가 공개한 값으로 에이전트 구성이 서로 다릅니다. 날짜와 출처는 출처 항목에 있습니다."
      },
      "scores": {
        "id": "scores",
        "title": "점수가 측정하는 것",
        "items": [
          "**과제:** SWE-bench Verified는 에이전트가 테스트 환경에서 실제 GitHub 이슈를 해결하는지를 측정합니다([swebench.com](https://www.swebench.com/)). diff를 리뷰할 때 모델이 버그를 몇 개 찾는지는 측정하지 않습니다.",
          "**출처와 측정 환경:** Qwen3.6-35B-A3B 모델 카드에 따르면 Qwen은 내부 에이전트 구성(bash와 파일 편집 도구, 200K 컨텍스트)으로 점수를 공개했습니다. Mistral은 Devstral Small 2의 68.0을 자사 카드에 공개했고, Qwen3-Coder-Next 카드에는 70.6이 있습니다. 70.6, 73.4, 68.0은 서로 다른 구성의 값이므로 동등하게 비교하지 마십시오.",
          "**최신이 항상 높은 것은 아님:** 같은 Qwen 카드에서 Qwen3.5-27B는 SWE-bench Verified 75.0으로, 73.4인 Qwen3.6-35B-A3B보다 높습니다.",
          "**코딩 특화 아님:** gpt-oss-20b와 gpt-oss-120b는 OpenAI의 범용 추론 모델입니다. Hugging Face 카드에는 평가 결과가 있으며, gpt-oss-20b는 SWE-bench Verified 53.2(추론 설정 medium), gpt-oss-120b는 SWE-bench Pro 16.2입니다. 120b 값의 설정은 확인하지 않았습니다.",
          "**이전 모델:** Qwen2.5-Coder-32B(Apache 2.0)와 Llama 3.3 70B(Llama 3.3 Community License)는 참고용으로 남겼으며 점수는 인용하지 않습니다.",
          "**라이선스:** Apache 2.0은 고지 유지 등 조건 아래 상업적 이용, 수정, 재배포를 허용합니다. Llama 3.3 Community License에는 별도 조건이 있으니 라이선스 원문을 읽으시기 바랍니다. 법률 자문이 아닙니다."
        ]
      },
      "memory": {
        "id": "memory",
        "title": "메모리와 다운로드 용량",
        "items": [
          "**다운로드 용량은 하한선이지 예산이 아닙니다.** 표의 Ollama 용량은 기본 태그의 모델 파일 크기입니다. 실행에는 컨텍스트(KV 캐시)와 런타임용 메모리가 추가로 필요합니다.",
          "**저희의 계산:** 파일 크기는 대략 파라미터 수 × 가중치당 비트 수 ÷ 8입니다. 24B 파라미터를 가중치당 약 4.9비트로 계산하면 약 14.7 GB로, Ollama가 Devstral Small 2에 표기한 15 GB에 가깝습니다.",
          "**제작사 설명:** Mistral은 Devstral Small 2가 RTX 4090 한 장 또는 RAM 32 GB의 Mac에서 돌릴 수 있을 만큼 가볍다고 밝혔습니다. OpenAI는 gpt-oss-20b가 16 GB 메모리 안에서 동작하고 gpt-oss-120b가 80 GB GPU 한 장에 들어간다고 밝혔습니다.",
          "**Mixture-of-Experts 모델:** “35B / 활성 3B”는 35B 파라미터를 모두 저장해야 하지만 토큰당 약 3B만 사용한다는 뜻입니다. 메모리는 활성 수가 아니라 전체 수를 따릅니다.",
          "**컨텍스트:** Ollama는 사용 가능한 VRAM에 따라 기본 컨텍스트 길이를 정합니다(docs.ollama.com/context-length). 긴 diff에는 명시적으로 지정하십시오. 양자화 수준별 파일 크기는 [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)을 참고하십시오."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "설정: 로컬 리뷰 스크립트",
        "numberedItems": [
          "[Ollama](https://ollama.com/download)(최신 릴리스 v0.40.22)를 설치하고 `ollama pull devstral-small-2`로 모델을 내려받습니다.",
          "아래 Python 스크립트를 `review.py`로 저장합니다. 스테이징된 git diff를 명시적인 `num_ctx`와 함께 로컬 Ollama API로 보내므로 긴 diff가 잘리지 않습니다.",
          "변경 사항에 `git add`를 한 뒤 `python review.py`를 실행합니다. 각 지적 사항을 읽고 코드에서 확인하십시오.",
          "먼저 참고용 단계로 사용합니다. 자신의 코드에서 사람의 리뷰와 지적 사항을 비교해 본 뒤에 pre-commit 훅이나 CI에 추가하십시오."
        ],
        "codeBlock": "import json\nimport subprocess\nimport urllib.request\n\ndiff = subprocess.run([\"git\", \"diff\", \"--staged\"], capture_output=True, text=True).stdout\npayload = {\n    \"model\": \"devstral-small-2\",\n    \"stream\": False,\n    \"options\": {\"num_ctx\": 32768},\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"You are a careful code reviewer.\"},\n        {\"role\": \"user\", \"content\": \"Review this diff for bugs, security issues and unclear logic. \"\n            \"For each finding give file, line, severity (high/medium/low) and a suggested fix. \"\n            \"If you find nothing, say so.\\n\\n\" + diff},\n    ],\n}\nreq = urllib.request.Request(\n    \"http://127.0.0.1:11434/api/chat\",\n    data=json.dumps(payload).encode(),\n    headers={\"Content-Type\": \"application/json\"},\n)\nprint(json.load(urllib.request.urlopen(req))[\"message\"][\"content\"])",
        "codeLanguage": "python",
        "note": "Ollama는 기본적으로 127.0.0.1에서 수신합니다. 공유하려고 `OLLAMA_HOST=0.0.0.0`을 설정한다면, Ollama의 로컬 API는 인증을 요구하지 않는다는 점에 유의하십시오([문서](https://docs.ollama.com/api/authentication)). 해당 포트에 접근할 수 있는 누구나 사용할 수 있습니다. 방화벽 뒤나 인증 프록시 뒤에 두십시오."
      },
      "common-mistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "SWE-bench 점수를 코드 리뷰 점수로 읽는 것. 이 벤치마크는 에이전트의 이슈 해결을 측정하며 리뷰 품질을 측정하지 않습니다.",
          "서로 다른 제작사의 점수를 하나의 시험 결과처럼 비교하는 것. 제작사마다 자체 구성을 사용했습니다.",
          "큰 diff에서 컨텍스트 길이를 기본값으로 두는 것. `num_ctx`를 명시하지 않으면 입력이 잘릴 수 있으며, 메모리 사용량도 함께 늘어납니다.",
          "지적 사항을 사실로 받아들이는 것. 모델은 존재하지 않는 버그를 보고하거나 실제 버그를 놓칠 수 있으며, 저희는 두 비율 모두 측정하지 않았습니다.",
          "“오픈 웨이트”면 어떤 용도로든 써도 된다고 가정하는 것. 배포하는 모델의 라이선스 원문을 읽으십시오."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM용 최고의 AI 코딩 어시스턴트](/ko/local-llms/best-ai-coding-assistant-local-llm) -- Cline처럼 로컬 모델을 VS Code나 JetBrains에 연결하는 IDE 도구",
          "[로컬 AI 코드 리뷰 vs CodeRabbit](/ko/local-llms/local-ai-code-review-vs-coderabbit) -- 로컬 모델을 PR-Agent에 연결해 SaaS 리뷰 봇의 자체 호스팅 대안으로 쓰는 방법과 한계",
          "[코딩용 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding) -- 크기 구간별 코딩 모델",
          "[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) -- Q4_K_M 등 수준이 파일 크기에 미치는 영향",
          "[일반 소비자용 하드웨어에서 70B 모델 실행하기](/ko/local-llms/70b-models-consumer-hardware) -- 70B급 모델의 메모리 요구 사항",
          "[로컬 LLM OpenAI 호환 API](/ko/local-llms/local-llm-openai-compatible-api) -- 로컬 모델을 에디터와 CI에 연결",
          "[최고의 로컬 LLM 2026](/ko/local-llms/best-local-llms) -- 모든 작업 유형별 모델",
          "[로컬 LLM 설정 문제 해결](/ko/local-llms/troubleshooting-local-llm-setup) -- 메모리 부족 오류 해결"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "코드 리뷰에는 어떤 로컬 모델이 좋습니까?",
            "a": "로컬 모델을 코드 리뷰로 순위 매기는 공개 벤치마크를 찾지 못했으므로 우승자를 지목하지 않습니다. 저희가 확인한 카드 중 네 곳에 SWE-bench Verified 점수가 있습니다. Qwen3.6-35B-A3B(Qwen 공개 73.4), Qwen3-Coder-Next(Qwen 공개 70.6), Devstral Small 2(Mistral 공개 68.0), gpt-oss-20b(OpenAI 카드 53.2)이며, 측정 구성이나 설정은 서로 다릅니다. 자신의 diff로 두세 개를 시험해 보십시오."
          },
          {
            "q": "SWE-bench 점수는 코드 리뷰 점수입니까?",
            "a": "아닙니다. SWE-bench Verified는 에이전트가 테스트 환경에서 실제 GitHub 이슈를 해결하는지를 측정합니다. 코드 리뷰는 diff에서 문제를 찾는 일로, 관련은 있지만 다른 작업입니다."
          },
          {
            "q": "메모리는 얼마나 필요합니까?",
            "a": "표의 Ollama 기본 다운로드는 14 GB(gpt-oss-20b)에서 65 GB(gpt-oss-120b)까지입니다. 여기에 컨텍스트와 런타임용 메모리를 더하십시오. Mistral은 Devstral Small 2가 RTX 4090 한 장 또는 RAM 32 GB의 Mac에서 실행된다고 밝혔습니다."
          },
          {
            "q": "이 모델들을 상용 코드에 사용할 수 있습니까?",
            "a": "Apache 2.0은 고지 유지 등 조건 아래 상업적 이용, 수정, 재배포를 허용합니다. Llama 3.3 Community License에는 별도 조건이 있습니다. 사용할 모델의 라이선스를 확인하십시오. 법률 자문이 아닙니다."
          },
          {
            "q": "긴 diff가 잘리는 것을 어떻게 막습니까?",
            "a": "위 스크립트처럼 요청에 `num_ctx`를 지정하십시오. 지정하지 않으면 Ollama가 VRAM에 따라 기본 컨텍스트 길이를 고릅니다(24 GiB 미만은 4k, 24 GiB부터 32k, 48 GiB부터 256k, docs.ollama.com/context-length 기준). 컨텍스트가 클수록 메모리를 더 사용합니다."
          },
          {
            "q": "모델이 없는 버그를 지어낼 수 있습니까?",
            "a": "그럴 수 있습니다. 언어 모델은 존재하지 않는 문제를 보고하거나 실제 문제를 놓칠 수 있습니다. 저희는 오류율을 측정하지 않았으므로 각 지적 사항을 테스트나 코드 확인으로 검증하고 사람 리뷰어를 유지하십시오."
          },
          {
            "q": "제 코드가 제 컴퓨터 밖으로 나갑니까?",
            "a": "위 스크립트에서는 diff가 자신의 컴퓨터에 있는 Ollama 서버(기본 127.0.0.1:11434)로 전송됩니다. 스크립트를 다른 호스트로 지정하거나 클라우드 호스팅 모델 태그를 사용할 때만 밖으로 나갑니다. 추가하는 도구가 무엇을 어디로 보내는지 확인하십시오."
          },
          {
            "q": "코드 리뷰에는 어떤 프롬프트를 쓰면 됩니까?",
            "a": "문제 유형과 출력 형식을 지정하십시오. 예: “Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.” diff만으로 맥락이 부족하면 관련 파일이나 타입 정의를 함께 전달하십시오."
          }
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Qwen3.8-27B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.8-27B) -- 라이선스, 크기, 여기에 인용한 SWE-bench Pro 점수 (2026-12-26 확인). [Ollama](https://ollama.com/library/qwen3.8).",
          "[Qwen4-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B) -- 라이선스와 파라미터 수 (2026-12-26 확인). [Ollama](https://ollama.com/library/qwen4).",
          "[Qwen3.6-35B-A3B model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) -- 라이선스, 파라미터, 컨텍스트 길이, 여기에 인용한 SWE-bench 점수(2026-12-11 확인).",
          "[Devstral Small 2 model card (Hugging Face)](https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512) -- 라이선스, 24B 크기, 256k 컨텍스트, SWE-bench Verified 68.0 % 점수(2026-12-11 확인).",
          "[Qwen3-Coder-30B-A3B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct) -- 라이선스, 전체 30.5B / 활성 3.3B 파라미터, 기본 컨텍스트 길이(2026-12-11 확인).",
          "[Qwen3-Coder-Next model card (Hugging Face)](https://huggingface.co/Qwen/Qwen3-Coder-Next) -- 라이선스, 전체 80B / 활성 3B 파라미터(2026-12-11 확인).",
          "[gpt-oss-120b model card (Hugging Face)](https://huggingface.co/openai/gpt-oss-120b) -- gpt-oss-120b와 gpt-oss-20b의 라이선스, 파라미터 수, 메모리 관련 설명(2026-12-11 확인).",
          "[Ollama library: qwen3.6, devstral-small-2, qwen3-coder, gpt-oss, qwen2.5-coder, llama3.3](https://ollama.com/library) -- 나열한 모델의 기본 다운로드 용량(2026-12-11 확인).",
          "[Ollama documentation: context length](https://docs.ollama.com/context-length) -- VRAM별 기본 컨텍스트 길이(2026-12-11 확인).",
          "[Ollama releases (GitHub)](https://github.com/ollama/ollama/releases) -- Ollama v0.40.22, 2026-12-05 릴리스.",
          "[SWE-bench](https://www.swebench.com/) -- SWE-bench 벤치마크 설명.",
          "[Qwen2.5-Coder-32B-Instruct model card (Hugging Face)](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) -- Qwen2.5-Coder-32B-Instruct의 라이선스와 모델 세부 정보(2026-12-11 확인).",
          "[Llama 3.3 70B Instruct model card (Hugging Face)](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- Llama 3.3 70B Instruct의 라이선스와 약관(접근 신청 필요, 2026-12-11 확인)."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "url": "https://www.promptquorum.com/ko/local-llms/best-local-llms-code-review",
      "headline": "2026년 코드 리뷰용 로컬 LLM: 모델, 라이선스, 공개된 점수",
      "description": "코드 리뷰용 로컬 코딩 모델: 라이선스, 크기, Ollama 다운로드 용량, 제작사가 공개한 SWE-bench 점수와 그 한계.",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "inLanguage": "ko",
      "proficiencyLevel": "Intermediate",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Code review LLM"
        },
        {
          "@type": "Thing",
          "name": "Qwen3.6-35B-A3B"
        },
        {
          "@type": "Thing",
          "name": "Devstral Small 2"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "SWE-bench"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways",
          "h2"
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
          "name": "코드 리뷰에는 어떤 로컬 모델이 좋습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "로컬 모델을 코드 리뷰로 순위 매기는 공개 벤치마크를 찾지 못했으므로 우승자를 지목하지 않습니다. 저희가 확인한 카드 중 네 곳에 SWE-bench Verified 점수가 있습니다. Qwen3.6-35B-A3B(Qwen 공개 73.4), Qwen3-Coder-Next(Qwen 공개 70.6), Devstral Small 2(Mistral 공개 68.0), gpt-oss-20b(OpenAI 카드 53.2)이며, 측정 구성이나 설정은 서로 다릅니다. 자신의 diff로 두세 개를 시험해 보십시오."
          }
        },
        {
          "@type": "Question",
          "name": "SWE-bench 점수는 코드 리뷰 점수입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아닙니다. SWE-bench Verified는 에이전트가 테스트 환경에서 실제 GitHub 이슈를 해결하는지를 측정합니다. 코드 리뷰는 diff에서 문제를 찾는 일로, 관련은 있지만 다른 작업입니다."
          }
        },
        {
          "@type": "Question",
          "name": "메모리는 얼마나 필요합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "표의 Ollama 기본 다운로드는 14 GB(gpt-oss-20b)에서 65 GB(gpt-oss-120b)까지입니다. 여기에 컨텍스트와 런타임용 메모리를 더하십시오. Mistral은 Devstral Small 2가 RTX 4090 한 장 또는 RAM 32 GB의 Mac에서 실행된다고 밝혔습니다."
          }
        },
        {
          "@type": "Question",
          "name": "이 모델들을 상용 코드에 사용할 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apache 2.0은 고지 유지 등 조건 아래 상업적 이용, 수정, 재배포를 허용합니다. Llama 3.3 Community License에는 별도 조건이 있습니다. 사용할 모델의 라이선스를 확인하십시오. 법률 자문이 아닙니다."
          }
        },
        {
          "@type": "Question",
          "name": "긴 diff가 잘리는 것을 어떻게 막습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "위 스크립트처럼 요청에 `num_ctx`를 지정하십시오. 지정하지 않으면 Ollama가 VRAM에 따라 기본 컨텍스트 길이를 고릅니다(24 GiB 미만은 4k, 24 GiB부터 32k, 48 GiB부터 256k, docs.ollama.com/context-length 기준). 컨텍스트가 클수록 메모리를 더 사용합니다."
          }
        },
        {
          "@type": "Question",
          "name": "모델이 없는 버그를 지어낼 수 있습니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "그럴 수 있습니다. 언어 모델은 존재하지 않는 문제를 보고하거나 실제 문제를 놓칠 수 있습니다. 저희는 오류율을 측정하지 않았으므로 각 지적 사항을 테스트나 코드 확인으로 검증하고 사람 리뷰어를 유지하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "제 코드가 제 컴퓨터 밖으로 나갑니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "위 스크립트에서는 diff가 자신의 컴퓨터에 있는 Ollama 서버(기본 127.0.0.1:11434)로 전송됩니다. 스크립트를 다른 호스트로 지정하거나 클라우드 호스팅 모델 태그를 사용할 때만 밖으로 나갑니다. 추가하는 도구가 무엇을 어디로 보내는지 확인하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "코드 리뷰에는 어떤 프롬프트를 쓰면 됩니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "문제 유형과 출력 형식을 지정하십시오. 예: “Review this diff for bugs, security issues and unclear logic. For each finding give file, line, severity and a suggested fix. If you find nothing, say so.” diff만으로 맥락이 부족하면 관련 파일이나 타입 정의를 함께 전달하십시오."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Ollama로 로컬 코드 리뷰 스크립트를 실행하는 방법",
      "inLanguage": "ko",
      "totalTime": "PT20M",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Ollama를 설치하고 모델 내려받기",
          "text": "Ollama (ollama.com/download)(최신 릴리스 v0.40.22)를 설치하고 ollama pull devstral-small-2로 모델을 내려받습니다."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "리뷰 스크립트 저장하기",
          "text": "아래 Python 스크립트를 review.py로 저장합니다. 스테이징된 git diff를 명시적인 num_ctx와 함께 로컬 Ollama API로 보내므로 긴 diff가 잘리지 않습니다."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "변경 사항을 스테이징하고 스크립트 실행하기",
          "text": "변경 사항에 git add를 한 뒤 python review.py를 실행합니다. 각 지적 사항을 읽고 코드에서 확인하십시오."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "먼저 참고용 단계로 사용하기",
          "text": "먼저 참고용 단계로 사용합니다. 자신의 코드에서 사람의 리뷰와 지적 사항을 비교해 본 뒤에 pre-commit 훅이나 CI에 추가하십시오."
        }
      ]
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "로컬 코드 리뷰용 오픈 웨이트 코딩 모델",
      "inLanguage": "ko",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Qwen3.8-27B",
          "description": "27B, Apache 2.0, Ollama 다운로드 18 GB."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Qwen4-35B-A3B",
          "description": "35B / 3B active + 20B embeddings, Apache 2.0, Ollama 다운로드 37 GB."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Qwen3.6-35B-A3B",
          "description": "35B / 3B active, Apache 2.0, Ollama 다운로드 23 GB."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Devstral Small 2",
          "description": "24B, Apache 2.0, Ollama 다운로드 15 GB."
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Qwen3-Coder-30B-A3B",
          "description": "30.5B / 3.3B active, Apache 2.0, Ollama 다운로드 19 GB."
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Qwen3-Coder-Next",
          "description": "80B / 3B active, Apache 2.0, Ollama 다운로드 52 GB."
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "gpt-oss-20b",
          "description": "21B / 3.6B active, Apache 2.0, Ollama 다운로드 14 GB."
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "gpt-oss-120b",
          "description": "117B / 5.1B active, Apache 2.0, Ollama 다운로드 65 GB."
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Qwen2.5-Coder-32B",
          "description": "32.8B, Apache 2.0, Ollama 다운로드 20 GB."
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Llama 3.3 70B",
          "description": "70B, Llama 3.3 Community, Ollama 다운로드 43 GB."
        }
      ]
    }
  },
}
