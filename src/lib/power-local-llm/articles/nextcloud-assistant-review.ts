// Nextcloud Assistant Review (Nextcloud GmbH). Slug: nextcloud-assistant-review
// Sources read 2026-12-25 (no hands-on testing): nextcloud.com/assistant, admin manual AI pages (overview, app_assistant, app_llm2,
// app_context_agent, app_context_chat, app_stt_whisper2), user manual, github.com/nextcloud/assistant (info.xml, CHANGELOG, issue 454),
// nextcloud-releases/assistant v4.3.0, nextcloud.com/pricing, privacy and impressum pages.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://nextcloud.com/assistant",
    "nugget": {
      "angle": "local AI that can act for you inside Nextcloud",
      "fact": "With the Context Agent app, Chat with AI can carry out instructions across Nextcloud apps (calendar, tasks and more), and the default llm2 model supports tool calling, so this can run on your own server.",
      "sourceUrl": "https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html",
      "readDate": "2027-01-01"
    },
    "title": "Nextcloud Assistant Review: Local AI That Can Act for You",
    "seoTitle": "Nextcloud Assistant Review: Local AI That Can Act for You",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/assistant) is the AI panel inside a Nextcloud server, built by Nextcloud GmbH in Germany. The latest release is [version 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) of 15 December 2026, and code changes were still being merged on 24 December 2026.",
    "metaDescription": "With the Context Agent app, Nextcloud Assistant's chat can create events and tasks, even with a local model. Setup, 12 GB RAM needs and local options.",
    "twitterDescription": "With the Context Agent app, Nextcloud Assistant's chat can create events and tasks, even with a local model. Setup, 12 GB RAM needs and local options.",
    "audience": "Administrators and users of a Nextcloud server who want to know which extra apps and hardware the Assistant needs and where their data goes.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nextcloud Assistant review",
    "targetKeywords": [
      "nextcloud assistant review",
      "nextcloud assistant local llm",
      "nextcloud ai ollama",
      "nextcloud llm2 requirements",
      "self-hosted ai assistant",
      "nextcloud context agent",
      "nextcloud assistant setup"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**With the Context Agent app, Nextcloud Assistant's chat can act for you, creating calendar events and tasks, and it can do this with a local model on your own server.** It is the AI panel inside Nextcloud, not a model: the backend app you choose decides where your text goes.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Nextcloud Assistant run AI locally?",
        "answer": "Yes, it can. With the llm2 app or a self-hosted OpenAI-compatible service, processing stays on your hardware, and with the Context Agent app the chat can also act on your calendar and tasks. With an outside service, the task input is sent to that provider.",
        "bullets": [
          "The app is open source under AGPL-3.0.",
          "You need a running Nextcloud server first.",
          "Questions about your own files and agent actions come from separate apps."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Nextcloud Assistant",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Nextcloud Assistant?",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud Assistant adds AI tasks and a chat to Nextcloud and hands the actual work to whichever backend app the administrator installs."
          },
          {
            "type": "plain-terms",
            "text": "It is the control panel; the engine is a second app, running either on your server or at an outside company."
          }
        ],
        "items": [
          "Current release 4.3.0 of 15 December 2026, last code change 24 December 2026, so no stale-project warning applies.",
          "The local llm2 backend needs an NVIDIA GPU with 8 GB VRAM or a CPU setup, in both cases with at least 12 GB of RAM.",
          "By default, queued AI tasks are processed by background jobs that run every 5 minutes, [per the admin manual](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "Nextcloud's [pricing page](https://nextcloud.com/pricing/) lists the Assistant as part of the Enterprise Ultimate subscription; the app itself is open source.",
          "Made by Nextcloud GmbH, Stuttgart."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published sources only. PromptQuorum has not installed, run or benchmarked Nextcloud Assistant, so output quality and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Nextcloud Assistant",
        "content": "**Plan the backend before you enable the app: without one the Assistant has no tasks to offer.**",
        "items": [
          "What the product page does not list: hardware requirements. They sit in the admin manual, one page per backend app.",
          "Reported problem: an [open issue](https://github.com/nextcloud/assistant/issues/454) from February 2026 has users saying the AI chat never answers with their OpenAI or Ollama setup while other tasks work. These are user reports, not a confirmed defect.",
          "Be careful: with the Context Agent installed, chat instructions can create, change and delete items such as tasks, cards and pages, [per the manual](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "Alternatives: [Khoj](/power-local-llm/khoj-ai-second-brain-review), [Onyx](/power-local-llm/onyx-review) or [Leon AI](/power-local-llm/leon-ai-review).",
          "What this page adds: backend needs, data flow and the pricing-page listing in one place."
        ],
        "note": "Sources read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "What Is Nextcloud Assistant?",
        "content": [
          "**Nextcloud Assistant is a Nextcloud app that opens from the top bar and runs AI tasks on text, audio and images.** It also adds smart pickers in Talk and the Text editor, so results can be inserted where you write.",
          "The app talks to Nextcloud's task processing interface. Backend apps include llm2 for local models, the OpenAI and LocalAI integration for any OpenAI-compatible service, and an IBM watsonx integration. The code is at [nextcloud/assistant](https://github.com/nextcloud/assistant)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it from the Apps page of your Nextcloud server or with one command, then add a backend app.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Web admin",
            "How to get it": "Open the Apps page and enable Assistant"
          },
          {
            "Option": "Command line",
            "How to get it": "`occ app:enable assistant`"
          },
          {
            "Option": "Local models",
            "How to get it": "Add [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html), which runs as an External App"
          },
          {
            "Option": "Website",
            "How to get it": "[nextcloud.com/assistant](https://nextcloud.com/assistant)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/nextcloud/assistant), AGPL-3.0"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "A terminal or server-admin background is needed. Release 4.x targets Nextcloud 35 and 36; the app store lists a 3.5 line for Nextcloud 33 and 34."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Nextcloud Assistant",
        "content": [
          "**Install the app, add one backend, then choose which backend handles each task.**"
        ],
        "numberedItems": [
          "Enable Assistant on the Apps page of a running Nextcloud server, or run `occ app:enable assistant`.",
          "Add a backend: [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) (needs AppAPI 3.1.0 or higher and a deploy daemon) or the OpenAI and LocalAI integration pointed at your own Ollama or LocalAI.",
          "In the admin settings under Artificial intelligence, choose which backend app handles each task type.",
          "For actions in the chat, also install the [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) app.",
          "So tasks do not wait for the background job, set up task processing workers as the [admin manual](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) describes.",
          "Open the assistant with its icon in the top-right navigation bar."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The Assistant itself is light; the hardware demand comes from the backends.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "llm2 on GPU",
            "What the sources say": "NVIDIA GPU, 8 GB VRAM or more, 12 GB RAM, CUDA 12.4+"
          },
          {
            "Item": "llm2 on CPU",
            "What the sources say": "x86_64 with AVX2, 12 GB RAM, 10-20 cores advised"
          },
          {
            "Item": "llm2 deployment",
            "What the sources say": "External App: needs AppAPI 3.1.0+; Nextcloud AIO supported"
          },
          {
            "Item": "Context Agent",
            "What the sources say": "At least 1 GB RAM; model must support tool calling"
          },
          {
            "Item": "Speech-to-text",
            "What the sources say": "NVIDIA GPU with 4 GB VRAM, or CPU"
          }
        ],
        "note": "The llm2 page warns that on CPU the app uses all cores, so a separate machine is usually better, and that it cannot yet be scaled out."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Task",
          "Local backend app"
        ],
        "rows": [
          {
            "Task": "Text and chat",
            "Local backend app": "llm2: Qwen 3.5 9B, Gemma 4 E4B, OLMo 3 7B shipped"
          },
          {
            "Task": "Your own GGUF model",
            "Local backend app": "llm2, which runs on llama.cpp"
          },
          {
            "Task": "Ollama or LocalAI",
            "Local backend app": "OpenAI and LocalAI integration"
          },
          {
            "Task": "Speech-to-text",
            "Local backend app": "stt_whisper2"
          },
          {
            "Task": "Translation",
            "Local backend app": "translate2"
          },
          {
            "Task": "Speech output",
            "Local backend app": "text2speech_kokoro"
          },
          {
            "Task": "Images",
            "Local backend app": "text2image_stablediffusion2 or text2image_flux"
          }
        ],
        "note": "Backends are listed in the [AI overview](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html). Nextcloud says it tests the OpenAI integration only with OpenAI models."
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**What the Assistant offers depends on the backends installed; these are the documented options.**"
        ],
        "items": [
          "**Text tasks.** Free prompts, summaries, headlines, topic extraction, rewording and writing in a given style.",
          "**Chat with memory.** A conversation marked \"Remember this\" is added to long-term memory and can be reviewed in personal settings, [per the user manual](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "**Media.** Transcription, translation, image generation and OCR, each through its own backend app.",
          "**Your files.** Context Chat answers questions about documents stored in Nextcloud.",
          "**Agent and MCP.** The [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) runs actions across Nextcloud apps and also offers its tools as an MCP server."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Book a meeting slot.** With the Context Agent, type “Find a free 1-hour slot for a meeting with me and Marco next week.” ([user manual](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html))",
          "**Keep a to-do list.** “Create a task for grocery shopping with due date tomorrow.”",
          "**Ask your documents.** With Context Chat installed: “What is the company's sick leave process?”",
          "**Write in place.** In Talk or the Text editor, type / followed by ai and insert the result where you are writing."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where data goes depends on the backend you pick for each task type.** The admin manual says apps on your own hardware, such as llm2 and translate2, keep all data on your premises, while integrations with services such as OpenAI or DeepL send the task input there.",
          "The OpenAI and LocalAI integration keeps data on premises only when it points to a self-hosted service. Tasks, including input and output, are stored in the Nextcloud database; the overview page of the manual says they are deleted automatically after 6 months."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements from Nextcloud's documentation, not audit results."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Enabling only the Assistant.** It needs at least one backend app before it can run a task.",
          "**Tasks stay scheduled.** Check that the backend and the task type are enabled and that background jobs run; by default they run every 5 minutes.",
          "**Using a model without tool calling.** The Context Agent needs a model that supports it; the llm2 default does since llm2 2.4.0.",
          "**Running llm2 on the server's own CPU.** The app uses all cores by default, so a separate machine is usually better.",
          "**Expecting equal quality in every language.** The manual says results outside English depend on the model."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Khoj](/power-local-llm/khoj-ai-second-brain-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Personal knowledge assistant without a Nextcloud server"
          },
          {
            "App": "[Onyx](/power-local-llm/onyx-review)",
            "Platforms": "Web, Linux server",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Search and chat across company sources"
          },
          {
            "App": "[Leon AI](/power-local-llm/leon-ai-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted personal assistant with skills"
          }
        ],
        "note": "Pick the Assistant when your files, calendar and chats already live in Nextcloud."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can llm2 run on a Raspberry Pi or an AMD graphics card?",
            "a": "The [llm2 page](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) names NVIDIA GPUs and x86_64 CPUs as supported, so an ARM board or an AMD card is not listed for this backend."
          },
          {
            "q": "Can I use Ollama instead of llm2?",
            "a": "Yes, through the OpenAI and LocalAI integration. The manual adds that Nextcloud tests those tasks only with OpenAI models, so results with other models are [not guaranteed](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)."
          },
          {
            "q": "Can an administrator switch single AI features off?",
            "a": "Yes. Each task type can be disabled in the AI admin settings, and a disabled task is unavailable to the Assistant and to other apps."
          },
          {
            "q": "Which shipped model suits non-English text?",
            "a": "The llm2 page recommends Qwen 3.5 for Asian languages and Gemma 4 for European ones; OLMo 3 is the fully open option and handles text only."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nextcloud Assistant makes sense for teams that already run Nextcloud and want AI next to their files with the choice of a fully local backend. It is the wrong pick if you want a single download that answers out of the box: you need a server, a backend app and, for comfortable local use, a capable machine."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nextcloud Assistant page](https://nextcloud.com/assistant): product description, read 25 December 2026.",
          "[AI overview](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) and [Assistant admin page](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html): backends, data handling, background jobs.",
          "[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) and [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) admin pages: requirements and models.",
          "[Release 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) and [source repository](https://github.com/nextcloud/assistant).",
          "[Pricing page](https://nextcloud.com/pricing/), read 25 December 2026.",
          "[User manual](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html): chat, smart pickers and example prompts, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Khoj Review](/power-local-llm/khoj-ai-second-brain-review): a self-hostable knowledge assistant.",
          "[Onyx Review](/power-local-llm/onyx-review): self-hosted search and chat.",
          "[Leon AI Review](/power-local-llm/leon-ai-review): an open-source personal assistant.",
          "[Local LLM Software Directory](/directory): the full list of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Nextcloud Assistant Review: Local AI That Can Act for You",
      "description": "With the Context Agent app, Nextcloud Assistant's chat can create events and tasks, even with a local model. Setup, 12 GB RAM needs and local options.",
      "url": "https://www.promptquorum.com/power-local-llm/nextcloud-assistant-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Nextcloud administrators and users evaluating a self-hosted AI assistant"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Nextcloud Assistant"
        },
        {
          "@type": "Thing",
          "name": "Nextcloud"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted AI assistant"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/nextcloud-assistant-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Nextcloud Assistant Review",
          "item": "https://www.promptquorum.com/power-local-llm/nextcloud-assistant-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nextcloud Assistant im Check: Lokale KI, die auch handelt",
    "seoTitle": "Nextcloud Assistant im Check: Lokale KI, die auch handelt",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/de/assistant/) ist der KI-Bereich in einem Nextcloud-Server, entwickelt von der Nextcloud GmbH in Deutschland. Die neueste Ausgabe ist [Version 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) vom 15. Dezember 2026, und noch am 24. Dezember 2026 wurden Codeänderungen übernommen.",
    "metaDescription": "Mit Context Agent legt der Chat von Nextcloud Assistant Termine und Aufgaben an, auch mit lokalem Modell. Einrichtung, 12 GB RAM und lokale Optionen.",
    "twitterDescription": "Mit Context Agent legt der Chat von Nextcloud Assistant Termine und Aufgaben an, auch mit lokalem Modell. Einrichtung, 12 GB RAM und lokale Optionen.",
    "audience": "Administratoren und Nutzer eines Nextcloud-Servers, die wissen wollen, welche Zusatz-Apps und Hardware der Assistant braucht und wohin ihre Daten gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nextcloud Assistant Rezension",
    "targetKeywords": [
      "nextcloud assistant test",
      "nextcloud assistant lokales llm",
      "nextcloud ki ollama",
      "nextcloud llm2 anforderungen",
      "selbst gehosteter ki assistent",
      "nextcloud context agent",
      "nextcloud assistant einrichten"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**Mit der App Context Agent kann der Chat von Nextcloud Assistant für Sie handeln, etwa Termine und Aufgaben anlegen, und das auch mit einem lokalen Modell auf Ihrem eigenen Server.** Er ist die KI-Oberfläche in Nextcloud, kein Modell: Die gewählte Backend-App bestimmt, wohin Ihre Texte gehen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Nextcloud Assistant KI lokal aus?",
        "answer": "Ja, das geht. Mit der App llm2 oder einem selbst gehosteten OpenAI-kompatiblen Dienst bleibt die Verarbeitung auf Ihrer Hardware, und mit Context Agent kann der Chat auch in Kalender und Aufgaben handeln. Bei einem externen Dienst gehen die Eingaben an diesen Anbieter.",
        "bullets": [
          "Die App ist Open Source unter AGPL-3.0.",
          "Sie brauchen zuerst einen laufenden Nextcloud-Server.",
          "Fragen zu eigenen Dateien und Agentenaktionen kommen aus separaten Apps."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Nextcloud Assistant installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Nextcloud Assistant?",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was es kann",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud Assistant ergänzt Nextcloud um KI-Aufgaben und einen Chat und überlässt die eigentliche Arbeit der Backend-App, die der Administrator installiert."
          },
          {
            "type": "plain-terms",
            "text": "Er ist das Bedienfeld; der Motor ist eine zweite App, die entweder auf Ihrem Server oder bei einem externen Unternehmen läuft."
          }
        ],
        "items": [
          "Aktuelle Version 4.3.0 vom 15. Dezember 2026, letzte Codeänderung am 24. Dezember 2026; ein Hinweis auf ein veraltetes Projekt entfällt daher.",
          "Das lokale Backend llm2 braucht eine NVIDIA-GPU mit 8 GB VRAM oder einen CPU-Betrieb, in beiden Fällen mit mindestens 12 GB RAM.",
          "Wartende KI-Aufgaben werden standardmäßig von Hintergrundjobs abgearbeitet, die [laut Administrationshandbuch](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) alle 5 Minuten laufen.",
          "Die [Preisseite](https://nextcloud.com/pricing/) von Nextcloud führt den Assistant im Abonnement Enterprise Ultimate auf; die App selbst ist Open Source.",
          "Entwickelt von der Nextcloud GmbH, Stuttgart."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nur auf veröffentlichten Quellen beruhend. PromptQuorum hat Nextcloud Assistant nicht installiert, ausgeführt oder gemessen; Ergebnisqualität und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Nextcloud Assistant installieren",
        "content": "**Planen Sie das Backend, bevor Sie die App aktivieren: Ohne Backend hat der Assistant keine Aufgaben anzubieten.**",
        "items": [
          "Was die Produktseite nicht nennt: Hardwareanforderungen. Sie stehen im Administrationshandbuch, je Backend-App auf einer eigenen Seite.",
          "Gemeldetes Problem: In einem [offenen Issue](https://github.com/nextcloud/assistant/issues/454) von Februar 2026 berichten Nutzer, dass der KI-Chat mit ihrer OpenAI- oder Ollama-Konfiguration nie antwortet, während andere Aufgaben funktionieren. Das sind Nutzerberichte, kein bestätigter Fehler.",
          "Vorsicht: Ist der Context Agent installiert, können Chat-Anweisungen [laut Handbuch](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html) Einträge wie Aufgaben, Karten und Seiten anlegen, ändern und löschen.",
          "Alternativen: [Khoj](/de/power-local-llm/khoj-ai-second-brain-review), [Onyx](/de/power-local-llm/onyx-review) oder [Leon AI](/de/power-local-llm/leon-ai-review).",
          "Was diese Seite ergänzt: Backend-Bedarf, Datenfluss und die Angabe der Preisseite an einer Stelle."
        ],
        "note": "Quellen gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "Was ist Nextcloud Assistant?",
        "content": [
          "**Nextcloud Assistant ist eine Nextcloud-App, die sich aus der oberen Leiste öffnet und KI-Aufgaben zu Text, Audio und Bildern ausführt.** Außerdem fügt sie in Talk und im Texteditor Smart Picker hinzu, sodass Ergebnisse direkt beim Schreiben eingefügt werden.",
          "Die App nutzt die Task-Processing-Schnittstelle von Nextcloud. Zu den Backends gehören llm2 für lokale Modelle, die OpenAI- und LocalAI-Integration für jeden OpenAI-kompatiblen Dienst und eine IBM-watsonx-Integration. Der Code liegt unter [nextcloud/assistant](https://github.com/nextcloud/assistant)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie die App über die Apps-Seite Ihres Nextcloud-Servers oder mit einem Befehl und ergänzen Sie danach ein Backend.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Web-Verwaltung",
            "So erhalten Sie es": "Apps-Seite öffnen und Assistant aktivieren"
          },
          {
            "Option": "Kommandozeile",
            "So erhalten Sie es": "`occ app:enable assistant`"
          },
          {
            "Option": "Lokale Modelle",
            "So erhalten Sie es": "[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) ergänzen (läuft als External App)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[nextcloud.com/de/assistant](https://nextcloud.com/de/assistant/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/nextcloud/assistant), AGPL-3.0"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "Kenntnisse in Terminal oder Serververwaltung sind nötig. Die Reihe 4.x zielt auf Nextcloud 35 und 36; der App Store führt für Nextcloud 33 und 34 eine Reihe 3.5."
      },
      "setup": {
        "id": "setup",
        "title": "Nextcloud Assistant einrichten",
        "content": [
          "**App installieren, ein Backend hinzufügen und dann festlegen, welches Backend welche Aufgabe übernimmt.**"
        ],
        "numberedItems": [
          "Aktivieren Sie Assistant auf der Apps-Seite eines laufenden Nextcloud-Servers oder mit `occ app:enable assistant`.",
          "Fügen Sie ein Backend hinzu: [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) (braucht AppAPI ab 3.1.0 und einen Deploy-Daemon) oder die OpenAI- und LocalAI-Integration mit Ihrem eigenen Ollama oder LocalAI.",
          "Wählen Sie in den Administrationseinstellungen unter „Künstliche Intelligenz“, welche Backend-App welchen Aufgabentyp übernimmt.",
          "Für Aktionen im Chat installieren Sie zusätzlich die App [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html).",
          "Damit Aufgaben nicht auf den Hintergrundjob warten, richten Sie Worker für die Aufgabenverarbeitung ein, wie im [Administrationshandbuch](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) beschrieben.",
          "Öffnen Sie den Assistenten über das Symbol oben rechts in der Navigationsleiste."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Der Assistant selbst ist genügsam; der Hardwarebedarf kommt von den Backends.**"
        ],
        "columns": [
          "Punkt",
          "Angabe der Quellen"
        ],
        "rows": [
          {
            "Punkt": "llm2 mit GPU",
            "Angabe der Quellen": "NVIDIA-GPU ab 8 GB VRAM, 12 GB RAM, CUDA 12.4+"
          },
          {
            "Punkt": "llm2 nur CPU",
            "Angabe der Quellen": "x86_64 mit AVX2, 12 GB RAM, 10-20 Kerne empfohlen"
          },
          {
            "Punkt": "llm2 Betrieb",
            "Angabe der Quellen": "External App: AppAPI 3.1.0+; Nextcloud AIO geht"
          },
          {
            "Punkt": "Context Agent",
            "Angabe der Quellen": "Mind. 1 GB RAM; Modell muss Tool Calling können"
          },
          {
            "Punkt": "Spracherkennung",
            "Angabe der Quellen": "NVIDIA-GPU mit 4 GB VRAM oder CPU"
          }
        ],
        "note": "Die llm2-Seite warnt, dass die App auf der CPU alle Kerne belegt, weshalb meist ein eigener Rechner besser ist, und dass sie noch nicht horizontal skaliert werden kann."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Aufgabe",
          "Lokale Backend-App"
        ],
        "rows": [
          {
            "Aufgabe": "Text und Chat",
            "Lokale Backend-App": "llm2: Qwen 3.5 9B, Gemma 4 E4B, OLMo 3 7B dabei"
          },
          {
            "Aufgabe": "Eigenes GGUF-Modell",
            "Lokale Backend-App": "llm2 auf Basis von llama.cpp"
          },
          {
            "Aufgabe": "Ollama oder LocalAI",
            "Lokale Backend-App": "OpenAI- und LocalAI-Integration"
          },
          {
            "Aufgabe": "Sprache zu Text",
            "Lokale Backend-App": "stt_whisper2"
          },
          {
            "Aufgabe": "Übersetzung",
            "Lokale Backend-App": "translate2"
          },
          {
            "Aufgabe": "Sprachausgabe",
            "Lokale Backend-App": "text2speech_kokoro"
          },
          {
            "Aufgabe": "Bilder",
            "Lokale Backend-App": "text2image_stablediffusion2 oder text2image_flux"
          }
        ],
        "note": "Die Backends stehen in der [KI-Übersicht](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html). Nextcloud testet die OpenAI-Integration nach eigener Angabe nur mit OpenAI-Modellen."
      },
      "features": {
        "id": "key-features",
        "title": "Was es kann",
        "content": [
          "**Was der Assistant anbietet, hängt von den installierten Backends ab; dies sind die dokumentierten Möglichkeiten.**"
        ],
        "items": [
          "**Textaufgaben.** Freie Prompts, Zusammenfassungen, Überschriften, Themenextraktion, Umformulieren und Schreiben in einem vorgegebenen Stil.",
          "**Chat mit Gedächtnis.** Eine Unterhaltung mit „Remember this“ geht ins Langzeitgedächtnis ein und lässt sich [laut Benutzerhandbuch](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html) in den persönlichen Einstellungen einsehen.",
          "**Medien.** Transkription, Übersetzung, Bildgenerierung und OCR, jeweils über eine eigene Backend-App.",
          "**Ihre Dateien.** Context Chat beantwortet Fragen zu Dokumenten, die in Nextcloud liegen.",
          "**Agent und MCP.** Der [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) führt Aktionen über Nextcloud-Apps hinweg aus und stellt seine Werkzeuge auch als MCP-Server bereit."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Termin finden.** Mit Context Agent: „Find a free 1-hour slot for a meeting with me and Marco next week.“ ([Benutzerhandbuch](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html))",
          "**Aufgaben führen.** „Create a task for grocery shopping with due date tomorrow.“",
          "**Dokumente befragen.** Mit Context Chat: „What is the company's sick leave process?“",
          "**Direkt schreiben.** In Talk oder im Texteditor / und dann ai eingeben und das Ergebnis an Ort und Stelle einfügen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin Daten gehen, hängt vom Backend ab, das Sie je Aufgabentyp wählen.** Laut Administrationshandbuch halten Apps auf eigener Hardware wie llm2 und translate2 alle Daten in Ihren Räumen, während Integrationen mit Diensten wie OpenAI oder DeepL die Eingabe dorthin senden.",
          "Die OpenAI- und LocalAI-Integration behält Daten nur dann im Haus, wenn sie auf einen selbst betriebenen Dienst zeigt. Aufgaben samt Ein- und Ausgabe werden in der Nextcloud-Datenbank gespeichert; laut Übersichtsseite des Handbuchs werden sie nach 6 Monaten automatisch gelöscht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben aus der Nextcloud-Dokumentation, keine Prüfergebnisse."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nur den Assistant aktivieren.** Ohne mindestens eine Backend-App kann er keine Aufgabe ausführen.",
          "**Aufgaben bleiben eingeplant.** Prüfen Sie, ob Backend und Aufgabentyp aktiv sind und Hintergrundjobs laufen; standardmäßig alle 5 Minuten.",
          "**Modell ohne Tool-Aufrufe.** Context Agent braucht ein Modell mit Tool-Calling; das Standardmodell von llm2 kann das seit llm2 2.4.0.",
          "**llm2 auf der CPU des Servers.** Die App nutzt standardmäßig alle Kerne, ein eigener Rechner ist meist besser.",
          "**Gleiche Qualität in jeder Sprache erwarten.** Laut Handbuch hängt das Ergebnis außerhalb des Englischen vom Modell ab."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtiger Unterschied"
        ],
        "rows": [
          {
            "App": "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Gratis / AGPL-3.0",
            "Wichtiger Unterschied": "Persönlicher Wissensassistent ohne Nextcloud-Server"
          },
          {
            "App": "[Onyx](/de/power-local-llm/onyx-review)",
            "Plattformen": "Web, Linux-Server",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtiger Unterschied": "Suche und Chat über Firmenquellen"
          },
          {
            "App": "[Leon AI](/de/power-local-llm/leon-ai-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / MIT",
            "Wichtiger Unterschied": "Selbst gehosteter persönlicher Assistent mit Skills"
          }
        ],
        "note": "Der Assistant passt, wenn Dateien, Kalender und Chats ohnehin in Nextcloud liegen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft llm2 auf einem Raspberry Pi oder einer AMD-Grafikkarte?",
            "a": "Die [llm2-Seite](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) nennt NVIDIA-GPUs und x86_64-CPUs als unterstützt; ein ARM-Board oder eine AMD-Karte ist für dieses Backend nicht aufgeführt."
          },
          {
            "q": "Kann ich Ollama statt llm2 verwenden?",
            "a": "Ja, über die OpenAI- und LocalAI-Integration. Laut Handbuch testet Nextcloud diese Aufgaben allerdings nur mit OpenAI-Modellen; Ergebnisse mit anderen Modellen sind [nicht garantiert](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)."
          },
          {
            "q": "Kann ein Administrator einzelne KI-Funktionen abschalten?",
            "a": "Ja. Jeder Aufgabentyp lässt sich in den KI-Verwaltungseinstellungen deaktivieren und steht dann weder dem Assistant noch anderen Apps zur Verfügung."
          },
          {
            "q": "Welches mitgelieferte Modell eignet sich für deutsche Texte?",
            "a": "Die llm2-Seite empfiehlt Gemma 4 für europäische und Qwen 3.5 für asiatische Sprachen; OLMo 3 ist die vollständig offene Variante und verarbeitet nur Text."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Nextcloud Assistant lohnt sich für Teams, die Nextcloud bereits betreiben und KI direkt bei ihren Dateien wollen, mit der Wahl eines vollständig lokalen Backends. Wer einen einzigen Download sucht, der sofort antwortet, liegt hier falsch: Nötig sind ein Server, eine Backend-App und für angenehme lokale Nutzung ein leistungsfähiger Rechner."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Seite zu Nextcloud Assistant](https://nextcloud.com/de/assistant/): Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[KI-Überblick](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) und [Administrationsseite zum Assistant](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html): Backends, Datenverarbeitung, Hintergrundjobs.",
          "Administrationsseiten zu [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) und [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html): Anforderungen und Modelle.",
          "[Version 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) und [Quellcode-Repository](https://github.com/nextcloud/assistant).",
          "[Preisseite](https://nextcloud.com/pricing/), gelesen am 25. Dezember 2026.",
          "[Benutzerhandbuch](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html): Chat, Smart Picker und Beispieleingaben, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Khoj-Rezension](/de/power-local-llm/khoj-ai-second-brain-review): ein selbst hostbarer Wissensassistent.",
          "[Onyx-Rezension](/de/power-local-llm/onyx-review): selbst gehostete Suche und Chat.",
          "[Leon-AI-Rezension](/de/power-local-llm/leon-ai-review): ein quelloffener persönlicher Assistent.",
          "[Verzeichnis lokaler KI-Software](/de/directory): die vollständige Liste lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Avis Nextcloud Assistant : une IA locale qui peut agir",
    "seoTitle": "Avis Nextcloud Assistant : une IA locale qui peut agir",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/fr/assistant/) est le panneau d’IA d’un serveur Nextcloud, développé par Nextcloud GmbH en Allemagne. La dernière publication est la [version 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) du 15 décembre 2026, et des modifications de code étaient encore intégrées le 24 décembre 2026.",
    "metaDescription": "Avec Context Agent, le chat de Nextcloud Assistant crée événements et tâches, même avec un modèle local. Installation, 12 Go de RAM et options locales.",
    "twitterDescription": "Avec Context Agent, le chat de Nextcloud Assistant crée événements et tâches, même avec un modèle local. Installation, 12 Go de RAM et options locales.",
    "audience": "Administrateurs et utilisateurs d’un serveur Nextcloud qui veulent savoir quelles applications et quel matériel l’Assistant exige, et où vont leurs données.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Nextcloud Assistant",
    "targetKeywords": [
      "avis nextcloud assistant",
      "nextcloud assistant llm local",
      "ia nextcloud ollama",
      "configuration llm2 nextcloud",
      "assistant ia auto-hébergé",
      "nextcloud context agent",
      "installer nextcloud assistant"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**Avec l’application Context Agent, le chat de Nextcloud Assistant peut agir pour vous, créer des événements et des tâches, y compris avec un modèle local sur votre propre serveur.** C’est le panneau d’IA de Nextcloud, pas un modèle : l’application moteur choisie détermine où vont vos textes.",
    "quickAnswerTop": {
      "fr": {
        "question": "Nextcloud Assistant exécute-t-il l’IA en local ?",
        "answer": "Oui, c’est possible. Avec l’application llm2 ou un service compatible OpenAI que vous hébergez, le traitement reste sur votre matériel, et avec Context Agent le chat peut aussi agir sur votre agenda et vos tâches. Avec un service externe, les saisies sont envoyées à ce fournisseur.",
        "bullets": [
          "L’application est open source sous licence AGPL-3.0.",
          "Il faut d’abord un serveur Nextcloud en service.",
          "Les questions sur vos fichiers et les actions d’agent viennent d’applications distinctes."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Nextcloud Assistant",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Nextcloud Assistant ?",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "Installation",
        "anchor": "setup"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud Assistant ajoute des tâches d’IA et un chat à Nextcloud et confie le travail réel à l’application moteur installée par l’administrateur."
          },
          {
            "type": "plain-terms",
            "text": "C’est le tableau de commande ; le moteur est une seconde application, sur votre serveur ou chez une entreprise externe."
          }
        ],
        "items": [
          "Version actuelle 4.3.0 du 15 décembre 2026, dernière modification du code le 24 décembre 2026 : aucun avertissement de projet délaissé ne s’applique.",
          "Le moteur local llm2 demande un GPU NVIDIA avec 8 Go de VRAM ou un fonctionnement sur CPU, avec au moins 12 Go de RAM dans les deux cas.",
          "Par défaut, les tâches d’IA en attente sont traitées par des tâches de fond lancées toutes les 5 minutes, [selon le manuel d’administration](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "La [page des tarifs](https://nextcloud.com/pricing/) de Nextcloud place l’Assistant dans l’abonnement Enterprise Ultimate ; l’application elle-même est open source.",
          "Développé par Nextcloud GmbH, à Stuttgart."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des sources publiées. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Nextcloud Assistant : la qualité et la vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Nextcloud Assistant",
        "content": "**Préparez le moteur avant d’activer l’application : sans lui, l’Assistant n’a aucune tâche à proposer.**",
        "items": [
          "Ce que la page produit n’indique pas : la configuration matérielle. Elle figure dans le manuel d’administration, une page par application moteur.",
          "Problème signalé : dans un [ticket ouvert](https://github.com/nextcloud/assistant/issues/454) depuis février 2026, des utilisateurs indiquent que le chat d’IA ne répond jamais avec leur configuration OpenAI ou Ollama alors que les autres tâches fonctionnent. Il s’agit de témoignages, pas d’un défaut confirmé.",
          "Prudence : avec Context Agent installé, des instructions dans le chat peuvent créer, modifier et supprimer des éléments tels que tâches, cartes et pages, [d’après le manuel](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "Alternatives : [Khoj](/fr/power-local-llm/khoj-ai-second-brain-review), [Onyx](/fr/power-local-llm/onyx-review) ou [Leon AI](/fr/power-local-llm/leon-ai-review).",
          "Ce que cette page apporte : les besoins des moteurs, le flux de données et la mention tarifaire au même endroit."
        ],
        "note": "Sources consultées le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "Qu’est-ce que Nextcloud Assistant ?",
        "content": [
          "**Nextcloud Assistant est une application Nextcloud qui s’ouvre depuis la barre du haut et exécute des tâches d’IA sur du texte, de l’audio et des images.** Elle ajoute aussi des sélecteurs intelligents dans Talk et l’éditeur de texte pour insérer les résultats là où vous écrivez.",
          "L’application passe par l’interface de traitement des tâches de Nextcloud. Parmi les moteurs : llm2 pour les modèles locaux, l’intégration OpenAI et LocalAI pour tout service compatible OpenAI, et une intégration IBM watsonx. Le code se trouve dans [nextcloud/assistant](https://github.com/nextcloud/assistant)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": [
          "**Installez-la depuis la page Applications de votre serveur Nextcloud ou avec une commande, puis ajoutez un moteur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Interface web",
            "Comment l’obtenir": "Page Applications, activer Assistant"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "`occ app:enable assistant`"
          },
          {
            "Option": "Modèles locaux",
            "Comment l’obtenir": "Ajouter [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html), une External App"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[nextcloud.com/fr/assistant](https://nextcloud.com/fr/assistant/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/nextcloud/assistant), AGPL-3.0"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "Des notions de terminal ou d’administration serveur sont nécessaires. La série 4.x vise Nextcloud 35 et 36 ; le magasin d’applications liste une série 3.5 pour Nextcloud 33 et 34."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Nextcloud Assistant",
        "content": [
          "**Installez l’application, ajoutez un moteur, puis choisissez quel moteur traite chaque tâche.**"
        ],
        "numberedItems": [
          "Activez Assistant sur la page Applications d’un serveur Nextcloud en service, ou lancez `occ app:enable assistant`.",
          "Ajoutez un moteur : [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) (AppAPI 3.1.0 ou plus et un démon de déploiement requis) ou l’intégration OpenAI et LocalAI reliée à votre Ollama ou LocalAI.",
          "Dans les réglages d’administration, sous Intelligence artificielle, choisissez l’application moteur de chaque type de tâche.",
          "Pour les actions dans le chat, installez aussi l’application [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html).",
          "Pour que les tâches n’attendent pas le traitement en arrière-plan, configurez des workers comme l’indique le [manuel d’administration](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "Ouvrez l’assistant avec son icône en haut à droite de la barre de navigation."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**L’Assistant est léger ; les exigences matérielles viennent des moteurs.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "llm2 sur GPU",
            "Ce que disent les sources": "GPU NVIDIA 8 Go VRAM min., 12 Go RAM, CUDA 12.4+"
          },
          {
            "Élément": "llm2 sur CPU",
            "Ce que disent les sources": "x86_64 AVX2, 12 Go RAM, 10-20 cœurs conseillés"
          },
          {
            "Élément": "Déploiement llm2",
            "Ce que disent les sources": "External App : AppAPI 3.1.0+ ; AIO pris en charge"
          },
          {
            "Élément": "Context Agent",
            "Ce que disent les sources": "1 Go de RAM min. ; modèle avec appel d’outils"
          },
          {
            "Élément": "Parole vers texte",
            "Ce que disent les sources": "GPU NVIDIA 4 Go de VRAM, ou CPU"
          }
        ],
        "note": "La page llm2 prévient que sur CPU l’application occupe tous les cœurs, si bien qu’une machine séparée est souvent préférable, et qu’elle ne peut pas encore être répartie sur plusieurs instances."
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Tâche",
          "Application locale"
        ],
        "rows": [
          {
            "Tâche": "Texte et chat",
            "Application locale": "llm2 : Qwen 3.5 9B, Gemma 4 E4B, OLMo 3 7B fournis"
          },
          {
            "Tâche": "Votre modèle GGUF",
            "Application locale": "llm2, basé sur llama.cpp"
          },
          {
            "Tâche": "Ollama ou LocalAI",
            "Application locale": "Intégration OpenAI et LocalAI"
          },
          {
            "Tâche": "Transcription",
            "Application locale": "stt_whisper2"
          },
          {
            "Tâche": "Traduction",
            "Application locale": "translate2"
          },
          {
            "Tâche": "Synthèse vocale",
            "Application locale": "text2speech_kokoro"
          },
          {
            "Tâche": "Images",
            "Application locale": "text2image_stablediffusion2 ou text2image_flux"
          }
        ],
        "note": "Les moteurs figurent dans la [vue d’ensemble de l’IA](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html). Nextcloud indique ne tester l’intégration OpenAI qu’avec les modèles d’OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Ce qu’il fait",
        "content": [
          "**Ce que l’Assistant propose dépend des moteurs installés ; voici les options documentées.**"
        ],
        "items": [
          "**Tâches de texte.** Requêtes libres, résumés, titres, extraction de sujets, reformulation et rédaction dans un style donné.",
          "**Chat avec mémoire.** Une conversation marquée « Remember this » rejoint la mémoire à long terme et reste consultable dans les paramètres personnels, [selon le manuel utilisateur](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "**Médias.** Transcription, traduction, génération d’images et OCR, chacune via son application moteur.",
          "**Vos fichiers.** Context Chat répond aux questions sur les documents stockés dans Nextcloud.",
          "**Agent et MCP.** [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) exécute des actions dans les applications Nextcloud et expose aussi ses outils comme serveur MCP."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Trouver un créneau.** Avec Context Agent : « Find a free 1-hour slot for a meeting with me and Marco next week. » ([manuel utilisateur](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html))",
          "**Tenir une liste de tâches.** « Create a task for grocery shopping with due date tomorrow. »",
          "**Interroger vos documents.** Avec Context Chat : « What is the company's sick leave process? »",
          "**Écrire sur place.** Dans Talk ou l’éditeur de texte, tapez / puis ai et insérez le résultat là où vous écrivez."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination des données dépend du moteur choisi pour chaque type de tâche.** Le manuel d’administration indique que les applications sur votre matériel, comme llm2 et translate2, gardent toutes les données chez vous, tandis que les intégrations avec des services comme OpenAI ou DeepL leur envoient le contenu de la tâche.",
          "L’intégration OpenAI et LocalAI ne garde les données chez vous que si elle vise un service auto-hébergé. Les tâches, entrée et résultat compris, sont enregistrées dans la base Nextcloud ; la page de vue d’ensemble du manuel indique une suppression automatique après 6 mois."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des affirmations de la documentation Nextcloud, pas les résultats d’un audit."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**N’activer qu’Assistant.** Sans au moins une application moteur, il ne peut exécuter aucune tâche.",
          "**Tâches bloquées en attente.** Vérifiez que le moteur et le type de tâche sont activés et que les tâches de fond tournent ; par défaut toutes les 5 minutes.",
          "**Modèle sans appel d’outils.** Context Agent exige un modèle qui le prend en charge ; le modèle par défaut de llm2 le fait depuis llm2 2.4.0.",
          "**llm2 sur le processeur du serveur.** L’application utilise tous les cœurs par défaut ; une machine dédiée est généralement préférable.",
          "**Attendre la même qualité dans toutes les langues.** Selon le manuel, hors anglais le résultat dépend du modèle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Assistant de connaissances sans serveur Nextcloud"
          },
          {
            "App": "[Onyx](/fr/power-local-llm/onyx-review)",
            "Plateformes": "Web, serveur Linux",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence clé": "Recherche et chat sur les sources d’entreprise"
          },
          {
            "App": "[Leon AI](/fr/power-local-llm/leon-ai-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Assistant personnel auto-hébergé à compétences"
          }
        ],
        "note": "Choisissez l’Assistant si vos fichiers, agendas et discussions sont déjà dans Nextcloud."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "llm2 fonctionne-t-il sur un Raspberry Pi ou une carte graphique AMD ?",
            "a": "La [page llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) cite les GPU NVIDIA et les processeurs x86_64 ; ni carte ARM ni carte AMD n’est listée pour ce moteur."
          },
          {
            "q": "Puis-je utiliser Ollama à la place de llm2 ?",
            "a": "Oui, via l’intégration OpenAI et LocalAI. Le manuel précise que Nextcloud ne teste ces tâches qu’avec des modèles OpenAI : les résultats avec d’autres modèles ne sont [pas garantis](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)."
          },
          {
            "q": "Un administrateur peut-il désactiver certaines fonctions d’IA ?",
            "a": "Oui. Chaque type de tâche se désactive dans les réglages d’IA et devient indisponible pour l’Assistant comme pour les autres applications."
          },
          {
            "q": "Quel modèle fourni convient aux textes en français ?",
            "a": "La page llm2 recommande Gemma 4 pour les langues européennes et Qwen 3.5 pour les langues asiatiques ; OLMo 3, entièrement ouvert, ne traite que le texte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Nextcloud Assistant convient aux équipes déjà sur Nextcloud qui veulent une IA à côté de leurs fichiers, avec la possibilité d’un moteur entièrement local. Ce n’est pas le bon choix si vous cherchez un seul téléchargement prêt à répondre : il faut un serveur, une application moteur et, pour un usage local confortable, une machine solide."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page Nextcloud Assistant](https://nextcloud.com/fr/assistant/) : description du produit, consultée le 25 décembre 2026.",
          "[Vue d’ensemble de l’IA](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) et [page d’administration de l’Assistant](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html) : moteurs, données, tâches de fond.",
          "Pages d’administration [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) et [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) : prérequis et modèles.",
          "[Version 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) et [dépôt source](https://github.com/nextcloud/assistant).",
          "[Page des tarifs](https://nextcloud.com/pricing/), consultée le 25 décembre 2026.",
          "[Manuel utilisateur](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html) : chat, sélecteurs intelligents et exemples de requêtes, consulté le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) : un assistant de connaissances auto-hébergeable.",
          "[Avis sur Onyx](/fr/power-local-llm/onyx-review) : recherche et chat auto-hébergés.",
          "[Avis sur Leon AI](/fr/power-local-llm/leon-ai-review) : un assistant personnel open source.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) : la liste complète des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nextcloud Assistant reseña: IA local que actúa por ti",
    "seoTitle": "Nextcloud Assistant reseña: IA local que actúa por ti",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/es/assistant/) es el panel de IA dentro de un servidor Nextcloud, creado por Nextcloud GmbH en Alemania. La última publicación es la [versión 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) del 15 de diciembre de 2026, y el 24 de diciembre de 2026 aún se integraban cambios de código.",
    "metaDescription": "Con Context Agent, el chat de Nextcloud Assistant crea eventos y tareas, incluso con un modelo local. Instalación, 12 GB de RAM y opciones locales.",
    "twitterDescription": "Con Context Agent, el chat de Nextcloud Assistant crea eventos y tareas, incluso con un modelo local. Instalación, 12 GB de RAM y opciones locales.",
    "audience": "Administradores y usuarios de un servidor Nextcloud que quieren saber qué apps y hardware necesita el Assistant y adónde van sus datos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Nextcloud Assistant",
    "targetKeywords": [
      "nextcloud assistant reseña",
      "nextcloud assistant llm local",
      "ia en nextcloud ollama",
      "requisitos llm2 nextcloud",
      "asistente de ia autoalojado",
      "nextcloud context agent",
      "instalar nextcloud assistant"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**Con la app Context Agent, el chat de Nextcloud Assistant puede actuar por ti, creando eventos y tareas, también con un modelo local en tu propio servidor.** Es el panel de IA de Nextcloud, no un modelo: la app motor que elijas decide adónde van tus textos.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Nextcloud Assistant ejecuta la IA en local?",
        "answer": "Sí, puede. Con la app llm2 o un servicio compatible con OpenAI que alojes tú, el procesamiento se queda en tu hardware, y con Context Agent el chat también puede actuar en tu calendario y tus tareas. Con un servicio externo, lo que escribes se envía a ese proveedor.",
        "bullets": [
          "La app es de código abierto con licencia AGPL-3.0.",
          "Primero necesitas un servidor Nextcloud en marcha.",
          "Las preguntas sobre tus archivos y las acciones de agente vienen de apps aparte."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Nextcloud Assistant",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Nextcloud Assistant?",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud Assistant añade tareas de IA y un chat a Nextcloud y delega el trabajo real en la app motor que instale el administrador."
          },
          {
            "type": "plain-terms",
            "text": "Es el panel de control; el motor es una segunda app, en tu servidor o en una empresa externa."
          }
        ],
        "items": [
          "Versión actual 4.3.0 del 15 de diciembre de 2026 y último cambio de código el 24 de diciembre de 2026, por lo que no hay aviso de proyecto abandonado.",
          "El motor local llm2 necesita una GPU NVIDIA con 8 GB de VRAM o funcionar en CPU, en ambos casos con al menos 12 GB de RAM.",
          "Por defecto, las tareas de IA en cola las procesan trabajos en segundo plano que se ejecutan cada 5 minutos, [según el manual de administración](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "La [página de precios](https://nextcloud.com/pricing/) de Nextcloud incluye el Assistant en la suscripción Enterprise Ultimate; la app en sí es de código abierto.",
          "Desarrollado por Nextcloud GmbH, en Stuttgart."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en fuentes publicadas. PromptQuorum no ha instalado, ejecutado ni medido Nextcloud Assistant; la calidad y la velocidad no están evaluadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Nextcloud Assistant",
        "content": "**Planifica el motor antes de activar la app: sin él, el Assistant no tiene tareas que ofrecer.**",
        "items": [
          "Lo que la página del producto no indica: los requisitos de hardware. Están en el manual de administración, una página por app motor.",
          "Problema notificado: en una [incidencia abierta](https://github.com/nextcloud/assistant/issues/454) de febrero de 2026, usuarios cuentan que el chat de IA nunca responde con su configuración de OpenAI u Ollama mientras otras tareas funcionan. Son testimonios de usuarios, no un fallo confirmado.",
          "Cuidado: con Context Agent instalado, las órdenes en el chat pueden crear, cambiar y borrar elementos como tareas, tarjetas y páginas, [según el manual](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "Alternativas: [Khoj](/es/power-local-llm/khoj-ai-second-brain-review), [Onyx](/es/power-local-llm/onyx-review) o [Leon AI](/es/power-local-llm/leon-ai-review).",
          "Lo que añade esta página: las necesidades de cada motor, el flujo de datos y el dato de precios en un solo lugar."
        ],
        "note": "Fuentes consultadas el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "¿Qué es Nextcloud Assistant?",
        "content": [
          "**Nextcloud Assistant es una app de Nextcloud que se abre desde la barra superior y ejecuta tareas de IA sobre texto, audio e imágenes.** También añade selectores inteligentes en Talk y en el editor de texto para insertar los resultados donde escribes.",
          "La app usa la interfaz de procesamiento de tareas de Nextcloud. Entre los motores están llm2 para modelos locales, la integración con OpenAI y LocalAI para cualquier servicio compatible con OpenAI y una integración con IBM watsonx. El código está en [nextcloud/assistant](https://github.com/nextcloud/assistant)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instálala desde la página de aplicaciones de tu servidor Nextcloud o con un comando, y añade después un motor.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Panel web",
            "Cómo obtenerlo": "Página de apps y activar Assistant"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo obtenerlo": "`occ app:enable assistant`"
          },
          {
            "Opción": "Modelos locales",
            "Cómo obtenerlo": "Añadir [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html), una External App"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[nextcloud.com/es/assistant](https://nextcloud.com/es/assistant/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/nextcloud/assistant), AGPL-3.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "Hace falta manejo de terminal o de administración de servidores. La serie 4.x es para Nextcloud 35 y 36; la tienda de apps lista una serie 3.5 para Nextcloud 33 y 34."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Nextcloud Assistant",
        "content": [
          "**Instala la app, añade un motor y elige qué motor atiende cada tarea.**"
        ],
        "numberedItems": [
          "Activa Assistant en la página Aplicaciones de un servidor Nextcloud en marcha, o ejecuta `occ app:enable assistant`.",
          "Añade un motor: [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) (necesita AppAPI 3.1.0 o superior y un demonio de despliegue) o la integración OpenAI y LocalAI apuntando a tu Ollama o LocalAI.",
          "En los ajustes de administración, en Inteligencia artificial, elige la app motor de cada tipo de tarea.",
          "Para ejecutar acciones en el chat, instala además la app [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html).",
          "Para que las tareas no esperen al trabajo en segundo plano, configura workers como indica el [manual de administración](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "Abre el asistente con su icono en la parte superior derecha de la barra de navegación."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El Assistant en sí es ligero; la exigencia de hardware viene de los motores.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "llm2 con GPU",
            "Qué dicen las fuentes": "GPU NVIDIA 8 GB VRAM o más, 12 GB RAM, CUDA 12.4+"
          },
          {
            "Elemento": "llm2 solo CPU",
            "Qué dicen las fuentes": "x86_64 con AVX2, 12 GB RAM, 10-20 núcleos"
          },
          {
            "Elemento": "Despliegue llm2",
            "Qué dicen las fuentes": "External App: AppAPI 3.1.0+; admite Nextcloud AIO"
          },
          {
            "Elemento": "Context Agent",
            "Qué dicen las fuentes": "1 GB de RAM mín.; modelo con llamada a herramientas"
          },
          {
            "Elemento": "Voz a texto",
            "Qué dicen las fuentes": "GPU NVIDIA con 4 GB de VRAM, o CPU"
          }
        ],
        "note": "La página de llm2 advierte que en CPU la app usa todos los núcleos, así que suele convenir una máquina aparte, y que aún no se puede escalar a varias instancias."
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Tarea",
          "App motor local"
        ],
        "rows": [
          {
            "Tarea": "Texto y chat",
            "App motor local": "llm2: incluye Qwen 3.5 9B, Gemma 4 E4B y OLMo 3 7B"
          },
          {
            "Tarea": "Tu propio modelo GGUF",
            "App motor local": "llm2, basado en llama.cpp"
          },
          {
            "Tarea": "Ollama o LocalAI",
            "App motor local": "Integración OpenAI y LocalAI"
          },
          {
            "Tarea": "Voz a texto",
            "App motor local": "stt_whisper2"
          },
          {
            "Tarea": "Traducción",
            "App motor local": "translate2"
          },
          {
            "Tarea": "Texto a voz",
            "App motor local": "text2speech_kokoro"
          },
          {
            "Tarea": "Imágenes",
            "App motor local": "text2image_stablediffusion2 o text2image_flux"
          }
        ],
        "note": "Los motores figuran en el [resumen de IA](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html). Nextcloud indica que solo prueba la integración OpenAI con modelos de OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Lo que ofrece el Assistant depende de los motores instalados; estas son las opciones documentadas.**"
        ],
        "items": [
          "**Tareas de texto.** Peticiones libres, resúmenes, titulares, extracción de temas, reformulación y redacción con un estilo dado.",
          "**Chat con memoria.** Una conversación marcada como \"Remember this\" pasa a la memoria a largo plazo y puede revisarse en los ajustes personales, [según el manual de usuario](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "**Multimedia.** Transcripción, traducción, generación de imágenes y OCR, cada una con su propia app motor.",
          "**Tus archivos.** Context Chat responde preguntas sobre documentos guardados en Nextcloud.",
          "**Agente y MCP.** [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) ejecuta acciones en las apps de Nextcloud y también ofrece sus herramientas como servidor MCP."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Encontrar un hueco.** Con Context Agent: «Find a free 1-hour slot for a meeting with me and Marco next week.» ([manual de usuario](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html))",
          "**Llevar una lista de tareas.** «Create a task for grocery shopping with due date tomorrow.»",
          "**Preguntar a tus documentos.** Con Context Chat: «What is the company's sick leave process?»",
          "**Escribir en el sitio.** En Talk o en el editor de texto, escribe / y después ai e inserta el resultado donde estás escribiendo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Adónde van los datos depende del motor que elijas para cada tipo de tarea.** El manual de administración dice que las apps que corren en tu hardware, como llm2 y translate2, mantienen todos los datos en tus instalaciones, mientras que las integraciones con servicios como OpenAI o DeepL envían allí el contenido de la tarea.",
          "La integración con OpenAI y LocalAI solo conserva los datos en casa si apunta a un servicio autoalojado. Las tareas, con su entrada y resultado, se guardan en la base de datos de Nextcloud; la página de resumen del manual indica que se borran automáticamente a los 6 meses."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones de la documentación de Nextcloud, no resultados de una auditoría."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Activar solo Assistant.** Sin al menos una app motor no puede ejecutar ninguna tarea.",
          "**Las tareas se quedan programadas.** Comprueba que el motor y el tipo de tarea estén activos y que corran los trabajos en segundo plano; por defecto, cada 5 minutos.",
          "**Modelo sin llamada a herramientas.** Context Agent la necesita; el modelo por defecto de llm2 la admite desde llm2 2.4.0.",
          "**llm2 en la CPU del servidor.** La app usa todos los núcleos por defecto; suele ser mejor una máquina aparte.",
          "**Esperar la misma calidad en todos los idiomas.** Según el manual, fuera del inglés el resultado depende del modelo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Asistente de conocimiento sin servidor Nextcloud"
          },
          {
            "App": "[Onyx](/es/power-local-llm/onyx-review)",
            "Plataformas": "Web, servidor Linux",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia clave": "Búsqueda y chat sobre fuentes de empresa"
          },
          {
            "App": "[Leon AI](/es/power-local-llm/leon-ai-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Asistente personal autoalojado con habilidades"
          }
        ],
        "note": "El Assistant encaja cuando tus archivos, calendario y chats ya están en Nextcloud."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿llm2 funciona en una Raspberry Pi o una tarjeta gráfica AMD?",
            "a": "La [página de llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) cita GPU NVIDIA y CPU x86_64; ni una placa ARM ni una tarjeta AMD aparecen para este motor."
          },
          {
            "q": "¿Puedo usar Ollama en lugar de llm2?",
            "a": "Sí, mediante la integración con OpenAI y LocalAI. El manual añade que Nextcloud solo prueba esas tareas con modelos de OpenAI, así que con otros modelos [no hay garantía](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)."
          },
          {
            "q": "¿Puede un administrador desactivar funciones de IA concretas?",
            "a": "Sí. Cada tipo de tarea se desactiva en los ajustes de IA y deja de estar disponible para el Assistant y para otras apps."
          },
          {
            "q": "¿Qué modelo incluido conviene para texto en español?",
            "a": "La página de llm2 recomienda Gemma 4 para idiomas europeos y Qwen 3.5 para asiáticos; OLMo 3 es la opción totalmente abierta y solo procesa texto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Nextcloud Assistant tiene sentido para equipos que ya usan Nextcloud y quieren IA junto a sus archivos, con la opción de un motor totalmente local. No es la elección si buscas una sola descarga que responda al instante: necesitas un servidor, una app motor y, para un uso local cómodo, un equipo potente."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de Nextcloud Assistant](https://nextcloud.com/es/assistant/): descripción del producto, consultada el 25 de diciembre de 2026.",
          "[Resumen de IA](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) y [página de administración del Assistant](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html): motores, datos, trabajos en segundo plano.",
          "Páginas de administración de [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) y [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html): requisitos y modelos.",
          "[Versión 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) y [repositorio](https://github.com/nextcloud/assistant).",
          "[Página de precios](https://nextcloud.com/pricing/), consultada el 25 de diciembre de 2026.",
          "[Manual de usuario](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html): chat, selectores inteligentes y ejemplos, consultado el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Khoj](/es/power-local-llm/khoj-ai-second-brain-review): un asistente de conocimiento autoalojable.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review): búsqueda y chat autoalojados.",
          "[Reseña de Leon AI](/es/power-local-llm/leon-ai-review): un asistente personal de código abierto.",
          "[Directorio de software de IA local](/es/directory): la lista completa de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nextcloud Assistant análise: IA local que age por você",
    "seoTitle": "Nextcloud Assistant análise: IA local que age por você",
    "intro": "O [Nextcloud Assistant](https://nextcloud.com/assistant/) é o painel de IA dentro de um servidor Nextcloud, feito pela Nextcloud GmbH, da Alemanha. A publicação mais recente é a [versão 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0), de 15 de dezembro de 2026, e em 24 de dezembro de 2026 ainda entravam mudanças de código.",
    "metaDescription": "Com o Context Agent, o chat do Nextcloud Assistant cria eventos e tarefas, até com modelo local. Instalação, 12 GB de RAM e opções locais explicadas.",
    "twitterDescription": "Com o Context Agent, o chat do Nextcloud Assistant cria eventos e tarefas, até com modelo local. Instalação, 12 GB de RAM e opções locais explicadas.",
    "audience": "Administradores e usuários de um servidor Nextcloud que querem saber quais apps e qual hardware o Assistant exige e para onde vão os dados.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Nextcloud Assistant",
    "targetKeywords": [
      "nextcloud assistant análise",
      "nextcloud assistant llm local",
      "ia no nextcloud ollama",
      "requisitos llm2 nextcloud",
      "assistente de ia auto-hospedado",
      "nextcloud context agent",
      "instalar nextcloud assistant"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**Com o app Context Agent, o chat do Nextcloud Assistant pode agir por você, criando eventos e tarefas, inclusive com um modelo local no seu próprio servidor.** É o painel de IA do Nextcloud, não um modelo: o app motor escolhido decide para onde vão seus textos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Nextcloud Assistant roda IA localmente?",
        "answer": "Sim, pode. Com o app llm2 ou um serviço compatível com OpenAI hospedado por você, o processamento fica no seu hardware, e com o Context Agent o chat também pode agir no calendário e nas tarefas. Com um serviço externo, o que você digita é enviado a esse provedor.",
        "bullets": [
          "O app é de código aberto sob a licença AGPL-3.0.",
          "Antes é preciso ter um servidor Nextcloud funcionando.",
          "Perguntas sobre seus arquivos e ações de agente vêm de apps separados."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Nextcloud Assistant",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Nextcloud Assistant?",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Instalação",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Nextcloud Assistant adiciona tarefas de IA e um chat ao Nextcloud e entrega o trabalho real ao app motor que o administrador instalar."
          },
          {
            "type": "plain-terms",
            "text": "Ele é o painel de controle; o motor é um segundo app, no seu servidor ou em uma empresa externa."
          }
        ],
        "items": [
          "Versão atual 4.3.0, de 15 de dezembro de 2026, e última mudança de código em 24 de dezembro de 2026, portanto não há aviso de projeto parado.",
          "O motor local llm2 precisa de uma GPU NVIDIA com 8 GB de VRAM ou rodar na CPU, nos dois casos com pelo menos 12 GB de RAM.",
          "Por padrão, tarefas de IA na fila são processadas por rotinas em segundo plano executadas a cada 5 minutos, [segundo o manual de administração](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "A [página de preços](https://nextcloud.com/pricing/) da Nextcloud coloca o Assistant na assinatura Enterprise Ultimate; o app em si é de código aberto.",
          "Desenvolvido pela Nextcloud GmbH, em Stuttgart."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em fontes publicadas. O PromptQuorum não instalou, executou nem mediu o Nextcloud Assistant; qualidade e velocidade não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Nextcloud Assistant",
        "content": "**Planeje o motor antes de ativar o app: sem ele, o Assistant não tem tarefas para oferecer.**",
        "items": [
          "O que a página do produto não informa: os requisitos de hardware. Eles estão no manual de administração, uma página por app motor.",
          "Problema relatado: em um [chamado aberto](https://github.com/nextcloud/assistant/issues/454) desde fevereiro de 2026, usuários contam que o chat de IA nunca responde com sua configuração de OpenAI ou Ollama enquanto outras tarefas funcionam. São relatos de usuários, não um defeito confirmado.",
          "Atenção: com o Context Agent instalado, comandos no chat podem criar, alterar e excluir itens como tarefas, cartões e páginas, [segundo o manual](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "Alternativas: [Khoj](/pt/power-local-llm/khoj-ai-second-brain-review), [Onyx](/pt/power-local-llm/onyx-review) ou [Leon AI](/pt/power-local-llm/leon-ai-review).",
          "O que esta página acrescenta: as exigências dos motores, o fluxo de dados e a informação de preços em um só lugar."
        ],
        "note": "Fontes lidas em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "O que é o Nextcloud Assistant?",
        "content": [
          "**O Nextcloud Assistant é um app do Nextcloud que abre pela barra superior e executa tarefas de IA com texto, áudio e imagens.** Ele também adiciona seletores inteligentes no Talk e no editor de texto, para inserir resultados onde você escreve.",
          "O app usa a interface de processamento de tarefas do Nextcloud. Entre os motores estão o llm2 para modelos locais, a integração OpenAI e LocalAI para qualquer serviço compatível com OpenAI e uma integração com IBM watsonx. O código está em [nextcloud/assistant](https://github.com/nextcloud/assistant)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale pela página de apps do seu servidor Nextcloud ou com um comando e depois adicione um motor.**"
        ],
        "columns": [
          "Opção",
          "Como conseguir"
        ],
        "rows": [
          {
            "Opção": "Painel web",
            "Como conseguir": "Abrir Apps e ativar o Assistant"
          },
          {
            "Opção": "Linha de comando",
            "Como conseguir": "`occ app:enable assistant`"
          },
          {
            "Opção": "Modelos locais",
            "Como conseguir": "Adicionar o [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html), uma External App"
          },
          {
            "Opção": "Site",
            "Como conseguir": "[nextcloud.com/assistant](https://nextcloud.com/assistant/)"
          },
          {
            "Opção": "Código-fonte",
            "Como conseguir": "[GitHub](https://github.com/nextcloud/assistant), AGPL-3.0"
          },
          {
            "Opção": "Privacidade",
            "Como conseguir": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "É preciso ter noção de terminal ou de administração de servidor. A série 4.x atende Nextcloud 35 e 36; a loja de apps lista uma série 3.5 para Nextcloud 33 e 34."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Nextcloud Assistant",
        "content": [
          "**Instale o app, adicione um motor e escolha qual motor cuida de cada tarefa.**"
        ],
        "numberedItems": [
          "Ative o Assistant na página Aplicativos de um servidor Nextcloud em funcionamento, ou execute `occ app:enable assistant`.",
          "Adicione um motor: [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) (exige AppAPI 3.1.0 ou superior e um daemon de implantação) ou a integração OpenAI e LocalAI apontando para o seu Ollama ou LocalAI.",
          "Nas configurações de administração, em Inteligência artificial, escolha o app motor de cada tipo de tarefa.",
          "Para ações no chat, instale também o app [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html).",
          "Para as tarefas não esperarem o trabalho em segundo plano, configure workers como descreve o [manual de administração](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "Abra o assistente pelo ícone no canto superior direito da barra de navegação."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O Assistant em si é leve; a exigência de hardware vem dos motores.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "llm2 com GPU",
            "O que dizem as fontes": "GPU NVIDIA com 8 GB VRAM+, 12 GB RAM, CUDA 12.4+"
          },
          {
            "Item": "llm2 só CPU",
            "O que dizem as fontes": "x86_64 com AVX2, 12 GB RAM, 10-20 núcleos"
          },
          {
            "Item": "Implantação llm2",
            "O que dizem as fontes": "External App: AppAPI 3.1.0+; suporta Nextcloud AIO"
          },
          {
            "Item": "Context Agent",
            "O que dizem as fontes": "Mín. 1 GB de RAM; modelo com chamada de ferramentas"
          },
          {
            "Item": "Voz para texto",
            "O que dizem as fontes": "GPU NVIDIA com 4 GB de VRAM, ou CPU"
          }
        ],
        "note": "A página do llm2 avisa que na CPU o app usa todos os núcleos, então uma máquina separada costuma ser melhor, e que ele ainda não pode ser escalado em várias instâncias."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Tarefa",
          "App motor local"
        ],
        "rows": [
          {
            "Tarefa": "Texto e chat",
            "App motor local": "llm2: traz Qwen 3.5 9B, Gemma 4 E4B e OLMo 3 7B"
          },
          {
            "Tarefa": "Seu próprio modelo GGUF",
            "App motor local": "llm2, baseado em llama.cpp"
          },
          {
            "Tarefa": "Ollama ou LocalAI",
            "App motor local": "Integração OpenAI e LocalAI"
          },
          {
            "Tarefa": "Fala para texto",
            "App motor local": "stt_whisper2"
          },
          {
            "Tarefa": "Tradução",
            "App motor local": "translate2"
          },
          {
            "Tarefa": "Texto para fala",
            "App motor local": "text2speech_kokoro"
          },
          {
            "Tarefa": "Imagens",
            "App motor local": "text2image_stablediffusion2 ou text2image_flux"
          }
        ],
        "note": "Os motores estão na [visão geral de IA](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html). A Nextcloud informa que testa a integração OpenAI apenas com modelos da OpenAI."
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**O que o Assistant oferece depende dos motores instalados; estas são as opções documentadas.**"
        ],
        "items": [
          "**Tarefas de texto.** Pedidos livres, resumos, títulos, extração de tópicos, reformulação e escrita em um estilo definido.",
          "**Chat com memória.** Uma conversa marcada com \"Remember this\" entra na memória de longo prazo e pode ser revista nas configurações pessoais, [segundo o manual do usuário](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "**Mídia.** Transcrição, tradução, geração de imagens e OCR, cada uma com seu próprio app motor.",
          "**Seus arquivos.** O Context Chat responde perguntas sobre documentos guardados no Nextcloud.",
          "**Agente e MCP.** O [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) executa ações nos apps do Nextcloud e também oferece suas ferramentas como servidor MCP."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Achar um horário.** Com o Context Agent: “Find a free 1-hour slot for a meeting with me and Marco next week.” ([manual do usuário](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html))",
          "**Manter uma lista de tarefas.** “Create a task for grocery shopping with due date tomorrow.”",
          "**Perguntar aos seus documentos.** Com o Context Chat: “What is the company's sick leave process?”",
          "**Escrever no lugar.** No Talk ou no editor de texto, digite / e depois ai e insira o resultado onde está escrevendo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Para onde os dados vão depende do motor escolhido para cada tipo de tarefa.** O manual de administração diz que apps no seu próprio hardware, como llm2 e translate2, mantêm todos os dados nas suas instalações, enquanto integrações com serviços como OpenAI ou DeepL enviam para lá o conteúdo da tarefa.",
          "A integração OpenAI e LocalAI só mantém os dados em casa quando aponta para um serviço auto-hospedado. As tarefas, com entrada e resultado, ficam no banco de dados do Nextcloud; a página de visão geral do manual informa exclusão automática após 6 meses."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações da documentação da Nextcloud, não resultados de auditoria."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Ativar só o Assistant.** Sem pelo menos um app motor ele não executa nenhuma tarefa.",
          "**Tarefas ficam agendadas.** Confira se o motor e o tipo de tarefa estão ativos e se os trabalhos em segundo plano rodam; por padrão, a cada 5 minutos.",
          "**Modelo sem chamada de ferramentas.** O Context Agent precisa dela; o modelo padrão do llm2 oferece desde o llm2 2.4.0.",
          "**llm2 na CPU do servidor.** O app usa todos os núcleos por padrão; uma máquina separada costuma ser melhor.",
          "**Esperar a mesma qualidade em todos os idiomas.** Segundo o manual, fora do inglês o resultado depende do modelo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Assistente de conhecimento sem servidor Nextcloud"
          },
          {
            "App": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Plataformas": "Web, servidor Linux",
            "Preço / licença": "Freemium / núcleo MIT",
            "Diferença principal": "Busca e chat em fontes da empresa"
          },
          {
            "App": "[Leon AI](/pt/power-local-llm/leon-ai-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Diferença principal": "Assistente pessoal auto-hospedado com habilidades"
          }
        ],
        "note": "O Assistant faz sentido quando seus arquivos, agenda e conversas já estão no Nextcloud."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O llm2 roda em um Raspberry Pi ou em placa de vídeo AMD?",
            "a": "A [página do llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) cita GPUs NVIDIA e CPUs x86_64; nem placa ARM nem placa AMD aparecem para esse motor."
          },
          {
            "q": "Posso usar o Ollama no lugar do llm2?",
            "a": "Sim, pela integração OpenAI e LocalAI. O manual acrescenta que a Nextcloud testa essas tarefas só com modelos da OpenAI, então com outros modelos [não há garantia](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)."
          },
          {
            "q": "Um administrador pode desligar funções de IA específicas?",
            "a": "Sim. Cada tipo de tarefa pode ser desativado nas configurações de IA e deixa de estar disponível para o Assistant e para outros apps."
          },
          {
            "q": "Qual modelo incluído serve para textos em português?",
            "a": "A página do llm2 recomenda Gemma 4 para idiomas europeus e Qwen 3.5 para asiáticos; o OLMo 3 é a opção totalmente aberta e processa apenas texto."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Nextcloud Assistant faz sentido para equipes que já usam Nextcloud e querem IA junto dos arquivos, com a opção de um motor totalmente local. Não é a escolha para quem quer um único download que responda na hora: são necessários um servidor, um app motor e, para uso local confortável, uma máquina forte."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do Nextcloud Assistant](https://nextcloud.com/assistant/): descrição do produto, lida em 25 de dezembro de 2026.",
          "[Visão geral de IA](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) e [página de administração do Assistant](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html): motores, dados, rotinas em segundo plano.",
          "Páginas de administração do [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) e do [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html): requisitos e modelos.",
          "[Versão 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) e [repositório](https://github.com/nextcloud/assistant).",
          "[Página de preços](https://nextcloud.com/pricing/), lida em 25 de dezembro de 2026.",
          "[Manual do usuário](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html): chat, seletores inteligentes e exemplos, lido em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Khoj](/pt/power-local-llm/khoj-ai-second-brain-review): um assistente de conhecimento auto-hospedável.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review): busca e chat auto-hospedados.",
          "[Análise do Leon AI](/pt/power-local-llm/leon-ai-review): um assistente pessoal de código aberto.",
          "[Diretório de software de IA local](/pt/directory): a lista completa de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nextcloud Assistantレビュー：動くローカルAI",
    "seoTitle": "Nextcloud Assistantレビュー：動くローカルAI",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/assistant/) は、ドイツのNextcloud GmbHが開発する、Nextcloudサーバー内のAIパネルです。最新リリースは2026年12月15日の[バージョン4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0)で、2026年12月24日にもコード変更が取り込まれていました。",
    "metaDescription": "Context Agentを入れるとNextcloud Assistantのチャットが予定やタスクを作成でき、ローカルモデルでも使えます。導入手順、12GBのRAM要件、ローカルの選択肢を解説します。",
    "twitterDescription": "Context Agentを入れるとNextcloud Assistantのチャットが予定やタスクを作成でき、ローカルモデルでも使えます。導入手順、12GBのRAM要件、ローカルの選択肢を解説します。",
    "audience": "Assistantに必要な追加アプリとハードウェア、データの行き先を知りたいNextcloudの管理者と利用者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nextcloud Assistant レビュー",
    "targetKeywords": [
      "nextcloud assistant レビュー",
      "nextcloud ローカルLLM",
      "nextcloud ai ollama",
      "llm2 動作要件",
      "セルフホスト AIアシスタント",
      "nextcloud context agent",
      "nextcloud assistant 導入"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**Context Agentアプリを入れると、Nextcloud Assistantのチャットが予定やタスクの作成を代行でき、自社サーバー上のローカルモデルでも利用できます。** これはNextcloudのAI操作画面であってモデルではなく、文章の送り先は選ぶバックエンドアプリで決まります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Nextcloud AssistantはAIをローカルで動かせますか？",
        "answer": "はい、可能です。llm2アプリや自分でホストするOpenAI互換サービスなら処理は自分のハードウェア内にとどまり、Context Agentを入れればチャットからカレンダーやタスクも操作できます。外部サービスを使う場合、入力内容はその事業者に送られます。",
        "bullets": [
          "アプリはAGPL-3.0のオープンソースです。",
          "先に稼働中のNextcloudサーバーが必要です。",
          "ファイルへの質問とエージェント操作は別アプリの機能です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Nextcloud Assistant を導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Nextcloud Assistant とは",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "できること",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud AssistantはNextcloudにAIタスクとチャットを追加し、実際の処理は管理者が入れたバックエンドアプリに任せます。"
          },
          {
            "type": "plain-terms",
            "text": "いわば操作盤で、エンジンは別のアプリです。それは自社サーバーか外部の会社で動きます。"
          }
        ],
        "items": [
          "現行版は2026年12月15日の4.3.0、最終コード変更は2026年12月24日で、放置プロジェクトの警告は不要です。",
          "ローカル用llm2はVRAM 8GBのNVIDIA GPUかCPU動作が必要で、どちらもRAM 12GB以上です。",
          "[管理者マニュアル](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)によると、待機中のAIタスクは標準では5分ごとに動くバックグラウンドジョブが処理します。",
          "Nextcloudの[料金ページ](https://nextcloud.com/pricing/)は、AssistantをEnterprise Ultimateプランに含めています。アプリ自体はオープンソースです。",
          "開発元はシュトゥットガルトのNextcloud GmbHです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報のみに基づきます。PromptQuorumはNextcloud Assistantを導入・実行・計測していないため、出力品質と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nextcloud Assistant を導入する前に",
        "content": "**アプリを有効にする前にバックエンドを決めてください。バックエンドがなければ、実行できるタスクはありません。**",
        "items": [
          "製品ページに書かれていないこと：ハードウェア要件。バックエンドアプリごとに管理者マニュアルに記載されています。",
          "報告されている問題：2026年2月からの[未解決の課題](https://github.com/nextcloud/assistant/issues/454)では、他のタスクは動くのに、OpenAIやOllamaの構成でAIチャットが応答しないと利用者が報告しています。利用者の報告で、確認済みの不具合ではありません。",
          "注意：[利用者マニュアル](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)によると、Context Agentを入れるとチャットの指示でタスク、カード、ページなどを作成・変更・削除できます。",
          "代替候補：[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)、[Onyx](/ja/power-local-llm/onyx-review)、[Leon AI](/ja/power-local-llm/leon-ai-review)。",
          "このページの独自点：バックエンドの要件、データの流れ、料金ページの記載を一か所にまとめています。"
        ],
        "note": "情報源は2026年12月25日に確認しました。"
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "Nextcloud Assistant とは",
        "content": [
          "**Nextcloud Assistantは上部バーから開くNextcloudアプリで、テキスト・音声・画像のAIタスクを実行します。** TalkやTextエディタにはスマートピッカーが追加され、書いている場所へ結果を挿入できます。",
          "このアプリはNextcloudのタスク処理インターフェースを使います。バックエンドには、ローカルモデル用のllm2、OpenAI互換サービス向けのOpenAI／LocalAI連携、IBM watsonx連携などがあります。コードは[nextcloud/assistant](https://github.com/nextcloud/assistant)で公開されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Nextcloudのアプリ画面かコマンド一つで導入し、その後バックエンドを追加します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Web管理画面",
            "入手方法": "アプリ画面でAssistantを有効化"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "`occ app:enable assistant`"
          },
          {
            "項目": "ローカルモデル",
            "入手方法": "External Appの[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)を追加"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[nextcloud.com/assistant](https://nextcloud.com/assistant/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/nextcloud/assistant)、AGPL-3.0"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "端末操作かサーバー管理の知識が必要です。4.x系はNextcloud 35と36向けで、アプリストアにはNextcloud 33と34向けの3.5系も掲載されています。"
      },
      "setup": {
        "id": "setup",
        "title": "Nextcloud Assistantの導入手順",
        "content": [
          "**アプリを入れ、バックエンドを1つ追加し、タスクごとに使うバックエンドを選びます。**"
        ],
        "numberedItems": [
          "稼働中のNextcloudサーバーのアプリ画面でAssistantを有効にするか、`occ app:enable assistant`を実行します。",
          "バックエンドを追加します。[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)（AppAPI 3.1.0以上とデプロイデーモンが必要）か、自分のOllamaやLocalAIに接続するOpenAI・LocalAI連携です。",
          "管理設定の「人工知能」で、タスクの種類ごとに担当するバックエンドアプリを選びます。",
          "チャットから操作を実行するには[Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)アプリも入れます。",
          "バックグラウンドジョブ待ちを避けるには、[管理者マニュアル](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)の手順でタスク処理ワーカーを設定します。",
          "ナビゲーションバー右上のアイコンからアシスタントを開きます。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**Assistant本体は軽く、ハードウェアを要するのはバックエンドです。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "llm2（GPU）",
            "情報源の記載": "NVIDIA VRAM 8GB以上、RAM 12GB、CUDA 12.4+"
          },
          {
            "項目": "llm2（CPU）",
            "情報源の記載": "x86_64とAVX2、RAM 12GB、10～20コア推奨"
          },
          {
            "項目": "llm2の配置",
            "情報源の記載": "External App：AppAPI 3.1.0以上、AIO対応"
          },
          {
            "項目": "Context Agent",
            "情報源の記載": "RAM 1GB以上、ツール呼び出し対応モデル"
          },
          {
            "項目": "音声認識",
            "情報源の記載": "VRAM 4GBのNVIDIA GPUまたはCPU"
          }
        ],
        "note": "llm2のページは、CPU動作では全コアを使うため別マシンが望ましいことと、現時点ではスケールできないことを注意しています。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "タスク",
          "ローカルのバックエンド"
        ],
        "rows": [
          {
            "タスク": "テキストとチャット",
            "ローカルのバックエンド": "llm2（Qwen 3.5 9B、Gemma 4 E4B、OLMo 3 7B同梱）"
          },
          {
            "タスク": "手持ちのGGUFモデル",
            "ローカルのバックエンド": "llama.cppで動くllm2"
          },
          {
            "タスク": "OllamaやLocalAI",
            "ローカルのバックエンド": "OpenAI・LocalAI連携"
          },
          {
            "タスク": "文字起こし",
            "ローカルのバックエンド": "stt_whisper2"
          },
          {
            "タスク": "翻訳",
            "ローカルのバックエンド": "translate2"
          },
          {
            "タスク": "音声合成",
            "ローカルのバックエンド": "text2speech_kokoro"
          },
          {
            "タスク": "画像生成",
            "ローカルのバックエンド": "text2image_stablediffusion2、text2image_flux"
          }
        ],
        "note": "バックエンドは[AI概要](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)に一覧があります。NextcloudはOpenAI連携をOpenAIのモデルでのみテストしているとしています。"
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**Assistantで使える機能は導入したバックエンドによります。以下は文書に記載された機能です。**"
        ],
        "items": [
          "**テキスト処理。** 自由な指示、要約、見出し作成、話題抽出、言い換え、指定した文体での作文。",
          "**記憶つきチャット。** 「Remember this」を付けた会話は長期記憶に加わり、個人設定で確認できます（[利用者マニュアル](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)）。",
          "**メディア。** 文字起こし、翻訳、画像生成、OCR。それぞれ専用のバックエンドアプリを使います。",
          "**自分のファイル。** Context ChatはNextcloudに保存した文書についての質問に答えます。",
          "**エージェントとMCP。** [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)はNextcloudの各アプリを操作し、同じツールをMCPサーバーとしても公開します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**空き時間を探す。** Context Agentで「Find a free 1-hour slot for a meeting with me and Marco next week.」と入力します（[ユーザーマニュアル](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)）。",
          "**タスクを管理する。** 「Create a task for grocery shopping with due date tomorrow.」",
          "**社内文書に質問する。** Context Chat導入時は「What is the company's sick leave process?」。",
          "**その場で書く。** Talkやテキストエディタで / に続けて ai と入力し、結果を書いている場所に挿入します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**データの行き先は、タスク種類ごとに選ぶバックエンドで決まります。** 管理者マニュアルによると、llm2やtranslate2のように自前の機器で動くアプリはすべてのデータを施設内に保ち、OpenAIやDeepLなどの連携はタスクの入力をそのサービスへ送ります。",
          "OpenAI／LocalAI連携がデータを施設内に保つのは、自己運用のサービスを接続先にした場合だけです。入力と出力を含むタスクはNextcloudのデータベースに保存され、マニュアルの概要ページでは6か月後に自動削除とされています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはNextcloudの文書の記載であり、監査結果ではありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Assistantだけを有効にする。** バックエンドアプリが1つもないとタスクは実行できません。",
          "**タスクが予約のまま進まない。** バックエンドとタスク種類が有効か、バックグラウンドジョブが動いているかを確認します。初期設定では5分ごとです。",
          "**ツール呼び出し非対応のモデルを使う。** Context Agentには対応モデルが必要で、llm2の既定モデルはllm2 2.4.0から対応しています。",
          "**llm2をサーバーのCPUで動かす。** 初期状態で全コアを使うため、通常は別のマシンが適しています。",
          "**どの言語でも同じ品質を期待する。** マニュアルによれば、英語以外の結果はモデル次第です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)",
            "対応環境": "Mac、Windows、Linux、Web",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "Nextcloudサーバー不要の知識アシスタント"
          },
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応環境": "Web、Linuxサーバー",
            "価格／ライセンス": "フリーミアム／中核はMIT",
            "主な違い": "社内情報源を横断する検索とチャット"
          },
          {
            "アプリ": "[Leon AI](/ja/power-local-llm/leon-ai-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "スキル式のセルフホスト個人アシスタント"
          }
        ],
        "note": "ファイル、予定、会話がすでにNextcloudにあるならAssistantが向いています。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "llm2はRaspberry PiやAMDのGPUで動きますか？",
            "a": "[llm2のページ](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)が対応として挙げるのはNVIDIA GPUとx86_64 CPUで、ARMボードやAMDカードはこのバックエンドの対象に記載されていません。"
          },
          {
            "q": "llm2の代わりにOllamaを使えますか？",
            "a": "OpenAI／LocalAI連携を通じて使えます。ただしNextcloudがこのタスクを検証しているのはOpenAIのモデルのみで、他のモデルでの結果は[保証されません](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)。"
          },
          {
            "q": "管理者は特定のAI機能だけを止められますか？",
            "a": "できます。AIの管理設定でタスク種類ごとに無効化でき、無効にした機能はAssistantからも他のアプリからも使えません。"
          },
          {
            "q": "日本語の文章には同梱モデルのどれが向きますか？",
            "a": "llm2のページは、アジアの言語にQwen 3.5、欧州の言語にGemma 4を勧めています。OLMo 3は完全にオープンなモデルで、テキストのみ対応です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Nextcloud Assistantは、すでにNextcloudを運用し、ファイルのそばでAIを使いたいチームに向きます。完全ローカルのバックエンドも選べます。ダウンロードしてすぐ答える単体アプリを求める人には合いません。サーバー、バックエンドアプリ、そして快適なローカル利用には性能のある機器が必要です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Nextcloud Assistantの製品ページ](https://nextcloud.com/assistant/)：製品説明、2026年12月25日閲覧。",
          "[AI概要](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)と[Assistantの管理ページ](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html)：バックエンド、データの扱い、バックグラウンドジョブ。",
          "[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)と[Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)の管理ページ：要件とモデル。",
          "[バージョン4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0)と[ソースリポジトリ](https://github.com/nextcloud/assistant)。",
          "[料金ページ](https://nextcloud.com/pricing/)、2026年12月25日閲覧。",
          "[ユーザーマニュアル](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)：チャット、スマートピッカー、入力例（2027年1月1日閲覧）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Khojレビュー](/ja/power-local-llm/khoj-ai-second-brain-review)：セルフホストできる知識アシスタント。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review)：セルフホストの検索とチャット。",
          "[Leon AIレビュー](/ja/power-local-llm/leon-ai-review)：オープンソースの個人アシスタント。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全リスト。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nextcloud Assistant评测：能办事的本地AI",
    "seoTitle": "Nextcloud Assistant评测：能办事的本地AI",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/assistant/)是Nextcloud服务器内置的AI面板，由德国的Nextcloud GmbH开发。最新发布是2026年12月15日的[4.3.0版](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0)，2026年12月24日仍有代码合并。",
    "metaDescription": "安装Context Agent后，Nextcloud Assistant的聊天可以创建日程和任务，使用本地模型也行。本文说明安装步骤、12 GB内存要求、本地后端选择、使用示例和常见错误。",
    "twitterDescription": "安装Context Agent后，Nextcloud Assistant的聊天可以创建日程和任务，使用本地模型也行。本文说明安装步骤、12 GB内存要求、本地后端选择、使用示例和常见错误。",
    "audience": "想了解Assistant需要哪些附加应用和硬件、数据流向何处的Nextcloud管理员与用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nextcloud Assistant 评测",
    "targetKeywords": [
      "nextcloud assistant 评测",
      "nextcloud 本地大模型",
      "nextcloud ai ollama",
      "llm2 配置要求",
      "自托管 AI 助手",
      "nextcloud context agent",
      "nextcloud assistant 安装"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**安装Context Agent应用后，Nextcloud Assistant的聊天可以替你办事，例如创建日程和任务，并且可以用自己服务器上的本地模型完成。** 它是Nextcloud里的AI操作界面而不是模型：所选后端应用决定你的文本去向。",
    "quickAnswerTop": {
      "zh": {
        "question": "Nextcloud Assistant能在本地运行AI吗？",
        "answer": "可以。使用llm2应用或自行托管的OpenAI兼容服务时，处理过程留在你的硬件上；装上Context Agent后，聊天还能操作日历和任务。若使用外部服务，任务输入会发送给该服务商。",
        "bullets": [
          "应用以AGPL-3.0开源。",
          "前提是已有运行中的Nextcloud服务器。",
          "文件问答和代理操作由单独的应用提供。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Nextcloud Assistant 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Nextcloud Assistant 是什么？",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud Assistant为Nextcloud增加AI任务和聊天，实际运算交给管理员安装的后端应用。"
          },
          {
            "type": "plain-terms",
            "text": "它是控制面板，引擎是另一个应用，运行在你的服务器或外部公司那里。"
          }
        ],
        "items": [
          "当前版本4.3.0（2026年12月15日），最后一次代码改动为2026年12月24日，因此不适用项目停滞警告。",
          "本地后端llm2需要8 GB显存的NVIDIA显卡或用CPU运行，两种方式都要求至少12 GB内存。",
          "[管理员手册](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)称，默认情况下排队的AI任务由每5分钟运行一次的后台作业处理。",
          "Nextcloud的[定价页面](https://nextcloud.com/pricing/)将Assistant列入Enterprise Ultimate订阅；应用本身开源。",
          "开发方为位于斯图加特的Nextcloud GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据公开资料。PromptQuorum未安装、运行或测速Nextcloud Assistant，因此不评价输出质量和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Nextcloud Assistant 之前",
        "content": "**启用应用前先规划后端：没有后端，Assistant没有任何任务可用。**",
        "items": [
          "产品页面没有写的内容：硬件要求。它们按后端应用分别列在管理员手册中。",
          "已报告的问题：一个自2026年2月起[仍开放的议题](https://github.com/nextcloud/assistant/issues/454)中，有用户称在OpenAI或Ollama配置下AI聊天始终没有回复，其他任务正常。这是用户反馈，并非已确认的缺陷。",
          "注意：[用户手册](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)说明，装上Context Agent后，聊天指令可以创建、修改和删除任务、卡片、页面等内容。",
          "替代方案：[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)、[Onyx](/zh/power-local-llm/onyx-review)或[Leon AI](/zh/power-local-llm/leon-ai-review)。",
          "本页补充：把后端要求、数据流向和定价页面信息集中在一处。"
        ],
        "note": "资料查阅日期：2026年12月25日。"
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "Nextcloud Assistant 是什么？",
        "content": [
          "**Nextcloud Assistant是从顶部栏打开的Nextcloud应用，可对文本、音频和图片执行AI任务。** 它还在Talk和文本编辑器中提供智能选择器，可把结果直接插入正在编辑的位置。",
          "该应用通过Nextcloud的任务处理接口工作。后端包括用于本地模型的llm2、连接任意兼容OpenAI服务的OpenAI与LocalAI集成，以及IBM watsonx集成。代码位于[nextcloud/assistant](https://github.com/nextcloud/assistant)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在Nextcloud服务器的应用页面或用一条命令安装，然后再添加后端。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "网页管理端",
            "获取方式": "在应用页面启用Assistant"
          },
          {
            "项目": "命令行",
            "获取方式": "`occ app:enable assistant`"
          },
          {
            "项目": "本地模型",
            "获取方式": "添加[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)（External App）"
          },
          {
            "项目": "官网",
            "获取方式": "[nextcloud.com/assistant](https://nextcloud.com/assistant/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/nextcloud/assistant)，AGPL-3.0"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "需要具备终端或服务器管理基础。4.x系列面向Nextcloud 35和36；应用商店另为Nextcloud 33和34列出3.5系列。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装Nextcloud Assistant",
        "content": [
          "**安装应用，添加一个后端，再为每类任务指定后端。**"
        ],
        "numberedItems": [
          "在运行中的Nextcloud服务器“应用”页面启用Assistant，或执行`occ app:enable assistant`。",
          "添加后端：[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)（需要AppAPI 3.1.0或更高版本以及部署守护进程），或将OpenAI与LocalAI集成指向你自己的Ollama或LocalAI。",
          "在管理设置的“人工智能”中，为每种任务类型选择后端应用。",
          "如需在聊天中执行操作，再安装[Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)应用。",
          "为避免任务等待后台作业，按[管理员手册](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)设置任务处理worker。",
          "点击导航栏右上角的图标打开助手。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**Assistant本身很轻，硬件要求来自后端。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "llm2（GPU）",
            "来源说明": "NVIDIA显卡显存8 GB以上，内存12 GB，CUDA 12.4+"
          },
          {
            "项目": "llm2（CPU）",
            "来源说明": "x86_64支持AVX2，内存12 GB，建议10-20核"
          },
          {
            "项目": "llm2部署",
            "来源说明": "External App：需AppAPI 3.1.0+，支持AIO"
          },
          {
            "项目": "Context Agent",
            "来源说明": "内存至少1 GB，模型须支持工具调用"
          },
          {
            "项目": "语音转文字",
            "来源说明": "4 GB显存的NVIDIA显卡或CPU"
          }
        ],
        "note": "llm2页面提醒：用CPU运行时会占满所有核心，通常最好单独用一台机器，而且目前无法横向扩展。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "任务",
          "本地后端应用"
        ],
        "rows": [
          {
            "任务": "文本与聊天",
            "本地后端应用": "llm2：自带Qwen 3.5 9B、Gemma 4 E4B、OLMo 3 7B"
          },
          {
            "任务": "自备GGUF模型",
            "本地后端应用": "基于llama.cpp的llm2"
          },
          {
            "任务": "Ollama或LocalAI",
            "本地后端应用": "OpenAI与LocalAI集成"
          },
          {
            "任务": "语音转文字",
            "本地后端应用": "stt_whisper2"
          },
          {
            "任务": "翻译",
            "本地后端应用": "translate2"
          },
          {
            "任务": "语音合成",
            "本地后端应用": "text2speech_kokoro"
          },
          {
            "任务": "图像",
            "本地后端应用": "text2image_stablediffusion2或text2image_flux"
          }
        ],
        "note": "后端清单见[AI概览](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)。Nextcloud表示仅用OpenAI的模型测试过OpenAI集成。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**Assistant能做什么取决于已安装的后端，以下是文档记载的功能。**"
        ],
        "items": [
          "**文本任务。** 自由提问、摘要、拟标题、提取主题、改写以及按给定风格写作。",
          "**带记忆的聊天。** 标记为“Remember this”的对话会进入长期记忆，可在个人设置中查看（见[用户手册](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)）。",
          "**多媒体。** 转写、翻译、图像生成和OCR，各由相应的后端应用完成。",
          "**你的文件。** Context Chat可回答关于Nextcloud中文档的问题。",
          "**代理与MCP。** [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)可在Nextcloud各应用中执行操作，并把这些工具以MCP服务器形式提供。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**找空闲时间。** 装有Context Agent时输入“Find a free 1-hour slot for a meeting with me and Marco next week.”（[用户手册](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)）",
          "**管理待办。** “Create a task for grocery shopping with due date tomorrow.”",
          "**向文档提问。** 装有Context Chat时：“What is the company's sick leave process?”",
          "**就地写作。** 在Talk或文本编辑器中输入 / 再输入 ai，把结果插入正在编辑的位置。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**数据流向取决于你为每类任务选择的后端。** 管理员手册称，llm2、translate2等在自有硬件上运行的应用把所有数据留在本地，而与OpenAI、DeepL等服务的集成会把任务输入发送过去。",
          "OpenAI与LocalAI集成只有在连接自托管服务时数据才留在本地。任务及其输入输出保存在Nextcloud数据库中，手册概览页称6个月后自动删除。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是Nextcloud文档的说法，并非审计结论。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**只启用Assistant。** 没有至少一个后端应用，任何任务都无法运行。",
          "**任务一直处于排队状态。** 检查后端和任务类型是否启用、后台作业是否运行；默认每5分钟运行一次。",
          "**使用不支持工具调用的模型。** Context Agent需要支持工具调用的模型；llm2默认模型自llm2 2.4.0起支持。",
          "**在服务器CPU上跑llm2。** 该应用默认占用全部核心，通常放在单独机器上更好。",
          "**期望各语言质量相同。** 手册称英语以外的效果取决于模型。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格／许可证": "免费／AGPL-3.0",
            "主要区别": "无需Nextcloud服务器的知识助手"
          },
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "网页、Linux服务器",
            "价格／许可证": "免费增值／核心MIT",
            "主要区别": "跨企业数据源的搜索与聊天"
          },
          {
            "应用": "[Leon AI](/zh/power-local-llm/leon-ai-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "基于技能的自托管个人助手"
          }
        ],
        "note": "若文件、日历和聊天本来就在Nextcloud中，Assistant更合适。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "llm2能在树莓派或AMD显卡上运行吗？",
            "a": "[llm2页面](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)列出的支持对象是NVIDIA显卡和x86_64处理器，ARM开发板和AMD显卡未在该后端中列出。"
          },
          {
            "q": "能用Ollama代替llm2吗？",
            "a": "可以，通过OpenAI与LocalAI集成实现。手册同时说明Nextcloud仅用OpenAI模型测试这些任务，其他模型的效果[不作保证](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)。"
          },
          {
            "q": "管理员能单独关闭某些AI功能吗？",
            "a": "可以。在AI管理设置中按任务类型停用，停用后Assistant和其他应用都无法使用。"
          },
          {
            "q": "处理中文文本该选哪个内置模型？",
            "a": "llm2页面建议亚洲语言用Qwen 3.5，欧洲语言用Gemma 4；OLMo 3是完全开放的选项，仅支持文本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Nextcloud Assistant适合已在用Nextcloud、希望AI紧邻文件的团队，并且可以选择完全本地的后端。如果你想要下载即可对话的单一应用，它并不合适：需要服务器、后端应用，要在本地流畅使用还需要性能较好的机器。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Nextcloud Assistant产品页](https://nextcloud.com/assistant/)：产品介绍，2026年12月25日查阅。",
          "[AI概览](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)与[Assistant管理页面](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html)：后端、数据处理、后台作业。",
          "[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)与[Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)管理页面：要求与模型。",
          "[4.3.0版](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0)与[源代码仓库](https://github.com/nextcloud/assistant)。",
          "[定价页面](https://nextcloud.com/pricing/)，2026年12月25日查阅。",
          "[用户手册](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)：聊天、智能选择器和示例指令（2027年1月1日查阅）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Khoj评测](/zh/power-local-llm/khoj-ai-second-brain-review)：可自托管的知识助手。",
          "[Onyx评测](/zh/power-local-llm/onyx-review)：自托管搜索与聊天。",
          "[Leon AI评测](/zh/power-local-llm/leon-ai-review)：开源个人助手。",
          "[本地AI软件目录](/zh/directory)：本地AI工具完整列表。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Nextcloud Assistant: ذكاء محلي ينفّذ المهام",
    "seoTitle": "مراجعة Nextcloud Assistant: ذكاء محلي ينفّذ المهام",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/assistant/) هو لوحة الذكاء الاصطناعي داخل خادم Nextcloud، من تطوير شركة Nextcloud GmbH في ألمانيا. أحدث إصدار هو [4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) بتاريخ 15 ديسمبر 2026، وكانت تعديلات الشيفرة لا تزال تُدمج في 24 ديسمبر 2026.",
    "metaDescription": "مع تطبيق Context Agent تستطيع محادثة Nextcloud Assistant إنشاء المواعيد والمهام حتى بنموذج محلي. خطوات التثبيت وذاكرة 12 GB والخيارات المحلية.",
    "twitterDescription": "مع تطبيق Context Agent تستطيع محادثة Nextcloud Assistant إنشاء المواعيد والمهام حتى بنموذج محلي. خطوات التثبيت وذاكرة 12 GB والخيارات المحلية.",
    "audience": "مسؤولو خوادم Nextcloud ومستخدموها الذين يريدون معرفة التطبيقات والعتاد المطلوبين ووجهة بياناتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Nextcloud Assistant",
    "targetKeywords": [
      "مراجعة nextcloud assistant",
      "nextcloud نموذج محلي",
      "nextcloud ollama",
      "متطلبات llm2",
      "مساعد ذكاء اصطناعي ذاتي الاستضافة",
      "nextcloud context agent",
      "تثبيت nextcloud assistant"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**مع تطبيق Context Agent تستطيع محادثة Nextcloud Assistant أن تنفّذ عنك، فتنشئ المواعيد والمهام، ويمكنها ذلك بنموذج محلي على خادمك.** إنه لوحة الذكاء الاصطناعي داخل Nextcloud وليس نموذجاً: التطبيق الخلفي الذي تختاره يحدد وجهة نصوصك.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Nextcloud Assistant الذكاء الاصطناعي محلياً؟",
        "answer": "نعم، يمكنه ذلك. مع تطبيق llm2 أو خدمة متوافقة مع OpenAI تستضيفها بنفسك تبقى المعالجة على عتادك، ومع Context Agent تتصرف المحادثة أيضاً في التقويم والمهام. أما مع خدمة خارجية فيُرسل المُدخل إلى ذلك المزوّد.",
        "bullets": [
          "التطبيق مفتوح المصدر بترخيص AGPL-3.0.",
          "تحتاج أولاً إلى خادم Nextcloud يعمل.",
          "الأسئلة عن ملفاتك وإجراءات الوكيل تأتي من تطبيقات منفصلة."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Nextcloud Assistant",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Nextcloud Assistant؟",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "التثبيت",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يضيف Nextcloud Assistant مهام الذكاء الاصطناعي ومحادثة إلى Nextcloud ويترك العمل الفعلي للتطبيق الخلفي الذي يثبّته المسؤول."
          },
          {
            "type": "plain-terms",
            "text": "هو لوحة التحكم، أما المحرك فتطبيق ثانٍ يعمل على خادمك أو لدى شركة خارجية."
          }
        ],
        "items": [
          "الإصدار الحالي 4.3.0 بتاريخ 15 ديسمبر 2026 وآخر تعديل للشيفرة في 24 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "يحتاج المحرك المحلي llm2 إلى معالج رسوميات NVIDIA بذاكرة 8 GB أو التشغيل على المعالج المركزي، وفي الحالتين 12 GB من الذاكرة على الأقل.",
          "بحسب [دليل المسؤول](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) تُعالَج المهام المنتظرة افتراضياً بوظائف خلفية تعمل كل 5 دقائق.",
          "تُدرج [صفحة الأسعار](https://nextcloud.com/pricing/) في Nextcloud المساعد ضمن اشتراك Enterprise Ultimate؛ أما التطبيق نفسه فمفتوح المصدر.",
          "من تطوير Nextcloud GmbH في شتوتغارت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "المراجعة مبنية على مصادر منشورة فقط. لم يثبّت PromptQuorum التطبيق أو يشغّله أو يقِس أداءه، لذا لا تقييم للجودة أو السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Nextcloud Assistant",
        "content": "**خطّط للتطبيق الخلفي قبل تفعيل المساعد: من دونه لا توجد مهام يقدّمها.**",
        "items": [
          "ما لا تذكره صفحة المنتج: متطلبات العتاد. تجدها في دليل المسؤول، صفحة لكل تطبيق خلفي.",
          "مشكلة مُبلَّغ عنها: في [بلاغ مفتوح](https://github.com/nextcloud/assistant/issues/454) منذ فبراير 2026 يقول مستخدمون إن المحادثة لا ترد أبداً مع إعدادهم لـ OpenAI أو Ollama بينما تعمل المهام الأخرى. هذه بلاغات مستخدمين وليست عيباً مؤكداً.",
          "انتبه: عند تثبيت Context Agent يمكن لأوامر المحادثة إنشاء عناصر مثل المهام والبطاقات والصفحات وتعديلها وحذفها، [بحسب الدليل](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "البدائل: [Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) أو [Onyx](/ar/power-local-llm/onyx-review) أو [Leon AI](/ar/power-local-llm/leon-ai-review).",
          "ما تضيفه هذه الصفحة: متطلبات المحركات ومسار البيانات وما تقوله صفحة الأسعار في مكان واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "ما هو Nextcloud Assistant؟",
        "content": [
          "**Nextcloud Assistant تطبيق في Nextcloud يُفتح من الشريط العلوي وينفّذ مهام ذكاء اصطناعي على النص والصوت والصور.** كما يضيف أدوات اختيار ذكية في Talk ومحرر النصوص لإدراج النتائج حيث تكتب.",
          "يعمل التطبيق عبر واجهة معالجة المهام في Nextcloud. من المحركات llm2 للنماذج المحلية، وتكامل OpenAI وLocalAI لأي خدمة متوافقة مع OpenAI، وتكامل IBM watsonx. الشيفرة في [nextcloud/assistant](https://github.com/nextcloud/assistant)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّته من صفحة التطبيقات في خادم Nextcloud أو بأمر واحد، ثم أضف تطبيقاً خلفياً.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "لوحة الويب",
            "كيفية الحصول عليه": "افتح صفحة التطبيقات وفعّل Assistant"
          },
          {
            "الخيار": "سطر الأوامر",
            "كيفية الحصول عليه": "`occ app:enable assistant`"
          },
          {
            "الخيار": "نماذج محلية",
            "كيفية الحصول عليه": "أضف [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) كتطبيق خارجي"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[nextcloud.com/assistant](https://nextcloud.com/assistant/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[GitHub](https://github.com/nextcloud/assistant) بترخيص AGPL-3.0"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "يلزم إلمام بسطر الأوامر أو إدارة الخوادم. تستهدف السلسلة 4.x إصداري Nextcloud 35 و36، ويُدرج متجر التطبيقات سلسلة 3.5 للإصدارين 33 و34."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Nextcloud Assistant",
        "content": [
          "**ثبّت التطبيق وأضف محرّكاً واحداً ثم حدّد المحرّك المسؤول عن كل مهمة.**"
        ],
        "numberedItems": [
          "فعّل Assistant من صفحة التطبيقات في خادم Nextcloud عامل، أو نفّذ `occ app:enable assistant`.",
          "أضف محرّكاً: [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) (يتطلب AppAPI 3.1.0 أو أحدث وخدمة نشر) أو تكامل OpenAI وLocalAI موجّهاً إلى Ollama أو LocalAI لديك.",
          "في إعدادات الإدارة ضمن الذكاء الاصطناعي اختر التطبيق الخلفي لكل نوع مهمة.",
          "لتنفيذ الإجراءات من المحادثة ثبّت أيضاً تطبيق [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html).",
          "كي لا تنتظر المهام عمل الخلفية، أعدّ عمّال معالجة المهام كما يشرح [دليل المسؤول](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html).",
          "افتح المساعد من أيقونته أعلى يمين شريط التنقل."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**المساعد نفسه خفيف؛ متطلبات العتاد تأتي من المحركات.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "llm2 على GPU",
            "ما تقوله المصادر": "NVIDIA بذاكرة 8 GB فأكثر و12 GB RAM وCUDA 12.4+"
          },
          {
            "البند": "llm2 على CPU",
            "ما تقوله المصادر": "x86_64 مع AVX2 و12 GB RAM و10-20 نواة"
          },
          {
            "البند": "نشر llm2",
            "ما تقوله المصادر": "تطبيق خارجي: AppAPI 3.1.0+ ويدعم AIO"
          },
          {
            "البند": "Context Agent",
            "ما تقوله المصادر": "ذاكرة 1 GB على الأقل ونموذج يدعم استدعاء الأدوات"
          },
          {
            "البند": "تحويل الكلام لنص",
            "ما تقوله المصادر": "NVIDIA بذاكرة 4 GB أو المعالج المركزي"
          }
        ],
        "note": "تحذّر صفحة llm2 من أن التطبيق يستهلك كل الأنوية على المعالج المركزي، لذا يُفضّل جهاز منفصل عادةً، وأنه لا يمكن توسيعه على عدة نسخ بعد."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المهمة",
          "التطبيق المحلي"
        ],
        "rows": [
          {
            "المهمة": "النص والمحادثة",
            "التطبيق المحلي": "llm2 مع Qwen 3.5 9B وGemma 4 E4B وOLMo 3 7B"
          },
          {
            "المهمة": "نموذج GGUF خاص بك",
            "التطبيق المحلي": "llm2 المبني على llama.cpp"
          },
          {
            "المهمة": "Ollama أو LocalAI",
            "التطبيق المحلي": "تكامل OpenAI وLocalAI"
          },
          {
            "المهمة": "تحويل الكلام إلى نص",
            "التطبيق المحلي": "stt_whisper2"
          },
          {
            "المهمة": "الترجمة",
            "التطبيق المحلي": "translate2"
          },
          {
            "المهمة": "تحويل النص إلى كلام",
            "التطبيق المحلي": "text2speech_kokoro"
          },
          {
            "المهمة": "الصور",
            "التطبيق المحلي": "text2image_stablediffusion2 أو text2image_flux"
          }
        ],
        "note": "المحرّكات مدرجة في [نظرة الذكاء الاصطناعي العامة](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html). وتقول Nextcloud إنها تختبر تكامل OpenAI بنماذج OpenAI فقط."
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**ما يقدمه المساعد يتوقف على المحركات المثبتة؛ وهذه الخيارات الموثقة.**"
        ],
        "items": [
          "**مهام النص.** طلبات حرة وملخصات وعناوين واستخراج موضوعات وإعادة صياغة وكتابة بأسلوب محدد.",
          "**محادثة مع ذاكرة.** المحادثة المعلَّمة بـ \"Remember this\" تُضاف إلى الذاكرة الطويلة ويمكن مراجعتها في الإعدادات الشخصية، [بحسب دليل المستخدم](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html).",
          "**الوسائط.** التفريغ والترجمة وتوليد الصور وOCR، لكل منها تطبيق خلفي خاص.",
          "**ملفاتك.** يجيب Context Chat عن أسئلة حول المستندات المخزنة في Nextcloud.",
          "**الوكيل وMCP.** ينفّذ [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) إجراءات عبر تطبيقات Nextcloud ويتيح أدواته أيضاً كخادم MCP."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**إيجاد وقت فارغ.** مع Context Agent اكتب: \"Find a free 1-hour slot for a meeting with me and Marco next week.\" ([دليل المستخدم](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html))",
          "**إدارة قائمة المهام.** \"Create a task for grocery shopping with due date tomorrow.\"",
          "**سؤال المستندات.** مع Context Chat: \"What is the company's sick leave process?\"",
          "**الكتابة في المكان.** في Talk أو محرر النص اكتب / ثم ai وأدرج النتيجة حيث تكتب."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وجهة البيانات تتوقف على المحرك الذي تختاره لكل نوع مهمة.** يقول دليل المسؤول إن التطبيقات التي تعمل على عتادك مثل llm2 وtranslate2 تُبقي كل البيانات لديك، بينما ترسل التكاملات مع خدمات مثل OpenAI أو DeepL محتوى المهمة إليها.",
          "لا يُبقي تكامل OpenAI وLocalAI البيانات لديك إلا إذا وُجّه إلى خدمة مستضافة ذاتياً. تُحفظ المهام بمدخلاتها ومخرجاتها في قاعدة بيانات Nextcloud، وتذكر صفحة النظرة العامة في الدليل أنها تُحذف تلقائياً بعد 6 أشهر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات من توثيق Nextcloud وليست نتائج تدقيق."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تفعيل Assistant وحده.** لا يستطيع تنفيذ أي مهمة من دون تطبيق خلفي واحد على الأقل.",
          "**المهام تبقى مجدولة.** تأكد من تفعيل المحرّك ونوع المهمة ومن عمل مهام الخلفية، وهي تعمل افتراضياً كل 5 دقائق.",
          "**نموذج لا يدعم استدعاء الأدوات.** يحتاج Context Agent إليه، والنموذج الافتراضي في llm2 يدعمه منذ llm2 2.4.0.",
          "**تشغيل llm2 على معالج الخادم.** يستخدم التطبيق كل الأنوية افتراضياً، وجهاز منفصل أفضل عادةً.",
          "**توقّع الجودة نفسها بكل اللغات.** يقول الدليل إن النتائج خارج الإنجليزية تتوقف على النموذج."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "مساعد معرفة دون خادم Nextcloud"
          },
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "الويب وخادم Linux",
            "السعر / الترخيص": "فريميوم / نواة MIT",
            "الفرق الرئيسي": "بحث ومحادثة عبر مصادر الشركة"
          },
          {
            "التطبيق": "[Leon AI](/ar/power-local-llm/leon-ai-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مساعد شخصي ذاتي الاستضافة بمهارات"
          }
        ],
        "note": "يناسبك المساعد إذا كانت ملفاتك وتقويمك ومحادثاتك في Nextcloud أصلاً."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل llm2 على Raspberry Pi أو بطاقة AMD؟",
            "a": "تذكر [صفحة llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) معالجات NVIDIA الرسومية ومعالجات x86_64؛ لا ترد لوحة ARM ولا بطاقة AMD لهذا المحرك."
          },
          {
            "q": "هل يمكنني استخدام Ollama بدلاً من llm2؟",
            "a": "نعم عبر تكامل OpenAI وLocalAI. ويضيف الدليل أن Nextcloud تختبر هذه المهام بنماذج OpenAI فقط، فلا [ضمان](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html) مع نماذج أخرى."
          },
          {
            "q": "هل يستطيع المسؤول إيقاف ميزات بعينها؟",
            "a": "نعم. يمكن تعطيل كل نوع مهمة من إعدادات الذكاء الاصطناعي فلا يعود متاحاً للمساعد ولا للتطبيقات الأخرى."
          },
          {
            "q": "أي نموذج مرفق يناسب النصوص غير الإنجليزية؟",
            "a": "توصي صفحة llm2 بـ Qwen 3.5 للغات الآسيوية وGemma 4 للأوروبية؛ أما OLMo 3 فمفتوح بالكامل ويعالج النص فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Nextcloud Assistant الفرق التي تشغّل Nextcloud وتريد ذكاءً اصطناعياً بجوار ملفاتها مع إمكانية اختيار محرك محلي بالكامل. ولا يناسب من يريد تنزيلاً واحداً يجيب فوراً: يلزم خادم وتطبيق خلفي، ولاستخدام محلي مريح جهاز قوي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة Nextcloud Assistant](https://nextcloud.com/assistant/): وصف المنتج، قُرئت في 25 ديسمبر 2026.",
          "[نظرة عامة على الذكاء الاصطناعي](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html) و[صفحة إدارة المساعد](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html): المحركات والبيانات ووظائف الخلفية.",
          "صفحتا إدارة [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) و[Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html): المتطلبات والنماذج.",
          "[الإصدار 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0) و[مستودع الشيفرة](https://github.com/nextcloud/assistant).",
          "[صفحة الأسعار](https://nextcloud.com/pricing/)، قُرئت في 25 ديسمبر 2026.",
          "[دليل المستخدم](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html): المحادثة والمنتقيات الذكية وأمثلة الأوامر، قُرئ في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Khoj](/ar/power-local-llm/khoj-ai-second-brain-review): مساعد معرفة قابل للاستضافة الذاتية.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review): بحث ومحادثة باستضافة ذاتية.",
          "[مراجعة Leon AI](/ar/power-local-llm/leon-ai-review): مساعد شخصي مفتوح المصدر.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Nextcloud Assistant 리뷰: 일하는 로컬 AI",
    "seoTitle": "Nextcloud Assistant 리뷰: 일하는 로컬 AI",
    "intro": "[Nextcloud Assistant](https://nextcloud.com/assistant/)는 Nextcloud 서버 안의 AI 패널로, 독일 Nextcloud GmbH가 개발합니다. 최신 릴리스는 2026년 12월 15일의 [버전 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0)이며, 2026년 12월 24일에도 코드 변경이 병합되었습니다.",
    "metaDescription": "Context Agent 앱을 설치하면 Nextcloud Assistant 채팅이 일정과 할 일을 만들며 로컬 모델로도 됩니다. 설치 절차, RAM 12GB 요건, 로컬 백엔드를 설명합니다.",
    "twitterDescription": "Context Agent 앱을 설치하면 Nextcloud Assistant 채팅이 일정과 할 일을 만들며 로컬 모델로도 됩니다. 설치 절차, RAM 12GB 요건, 로컬 백엔드를 설명합니다.",
    "audience": "Assistant에 필요한 추가 앱과 하드웨어, 데이터가 어디로 가는지 알고 싶은 Nextcloud 관리자와 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Nextcloud Assistant 리뷰",
    "targetKeywords": [
      "nextcloud assistant 리뷰",
      "nextcloud 로컬 LLM",
      "nextcloud ai ollama",
      "llm2 요구 사항",
      "셀프 호스팅 AI 비서",
      "nextcloud context agent",
      "nextcloud assistant 설치"
    ],
    "current_models_mentioned": [
      "Qwen 3.5 9B",
      "Gemma 4 E4B",
      "OLMo 3 7B"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "x86_64 CPU"
    ],
    "leadAnswerBlock": "**Context Agent 앱을 설치하면 Nextcloud Assistant의 채팅이 일정과 할 일을 대신 만들 수 있으며, 자체 서버의 로컬 모델로도 가능합니다.** 이는 Nextcloud의 AI 화면이지 모델이 아니며, 선택한 백엔드 앱에 따라 글의 전송 위치가 정해집니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Nextcloud Assistant는 AI를 로컬에서 실행합니까?",
        "answer": "가능합니다. llm2 앱이나 직접 호스팅하는 OpenAI 호환 서비스를 쓰면 처리가 자체 하드웨어에서 이뤄지고, Context Agent를 설치하면 채팅으로 캘린더와 할 일도 다룰 수 있습니다. 외부 서비스를 쓰면 입력 내용이 해당 업체로 전송됩니다.",
        "bullets": [
          "앱은 AGPL-3.0 오픈소스입니다.",
          "먼저 가동 중인 Nextcloud 서버가 있어야 합니다.",
          "파일 질문과 에이전트 동작은 별도 앱의 기능입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Nextcloud Assistant 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Nextcloud Assistant란?",
        "anchor": "what-is-nextcloud-assistant"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nextcloud Assistant는 Nextcloud에 AI 작업과 채팅을 더하고, 실제 처리는 관리자가 설치한 백엔드 앱에 맡깁니다."
          },
          {
            "type": "plain-terms",
            "text": "조작판에 해당하며, 엔진은 자체 서버나 외부 회사에서 도는 두 번째 앱입니다."
          }
        ],
        "items": [
          "현재 버전은 2026년 12월 15일의 4.3.0이고 마지막 코드 변경은 2026년 12월 24일이어서 방치 프로젝트 경고는 해당하지 않습니다.",
          "로컬 백엔드 llm2는 VRAM 8GB의 NVIDIA GPU 또는 CPU 구동이 필요하며, 두 경우 모두 RAM 12GB 이상입니다.",
          "[관리자 매뉴얼](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)에 따르면 대기 중인 AI 작업은 기본적으로 5분마다 도는 백그라운드 작업이 처리합니다.",
          "Nextcloud [요금 페이지](https://nextcloud.com/pricing/)는 Assistant를 Enterprise Ultimate 구독에 포함해 안내합니다. 앱 자체는 오픈소스입니다.",
          "개발사는 슈투트가르트의 Nextcloud GmbH입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료만을 근거로 합니다. PromptQuorum은 Nextcloud Assistant를 설치, 실행, 측정하지 않았으므로 출력 품질과 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nextcloud Assistant 설치 전에",
        "content": "**앱을 켜기 전에 백엔드를 정하십시오. 백엔드가 없으면 Assistant가 제공할 작업이 없습니다.**",
        "items": [
          "제품 페이지에 없는 내용: 하드웨어 요구 사항. 백엔드 앱별로 관리자 매뉴얼에 실려 있습니다.",
          "보고된 문제: 2026년 2월부터 [열려 있는 이슈](https://github.com/nextcloud/assistant/issues/454)에서, 다른 작업은 되는데 OpenAI나 Ollama 구성에서는 AI 채팅이 응답하지 않는다고 사용자들이 보고합니다. 사용자 보고이며 확인된 결함은 아닙니다.",
          "주의: [사용자 매뉴얼](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)에 따르면 Context Agent를 설치하면 채팅 지시로 할 일, 카드, 페이지 등을 만들고 바꾸고 삭제할 수 있습니다.",
          "대안: [Khoj](/ko/power-local-llm/khoj-ai-second-brain-review), [Onyx](/ko/power-local-llm/onyx-review), [Leon AI](/ko/power-local-llm/leon-ai-review).",
          "이 페이지가 더하는 것: 백엔드 요구 사항, 데이터 흐름, 요금 페이지 표기를 한곳에 모았습니다."
        ],
        "note": "출처는 2026년 12월 25일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-nextcloud-assistant",
        "title": "Nextcloud Assistant란?",
        "content": [
          "**Nextcloud Assistant는 상단 바에서 열어 텍스트, 음성, 이미지에 AI 작업을 실행하는 Nextcloud 앱입니다.** Talk와 텍스트 편집기에는 스마트 피커가 추가되어 작성 중인 위치에 결과를 넣을 수 있습니다.",
          "이 앱은 Nextcloud의 작업 처리 인터페이스를 사용합니다. 백엔드로는 로컬 모델용 llm2, OpenAI 호환 서비스를 위한 OpenAI·LocalAI 연동, IBM watsonx 연동 등이 있습니다. 코드는 [nextcloud/assistant](https://github.com/nextcloud/assistant)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Nextcloud 서버의 앱 페이지나 명령 한 줄로 설치한 뒤 백엔드를 추가합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹 관리 화면",
            "받는 방법": "앱 페이지에서 Assistant 활성화"
          },
          {
            "항목": "명령줄",
            "받는 방법": "`occ app:enable assistant`"
          },
          {
            "항목": "로컬 모델",
            "받는 방법": "External App인 [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html) 추가"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[nextcloud.com/assistant](https://nextcloud.com/assistant/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/nextcloud/assistant), AGPL-3.0"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[nextcloud.com/privacy](https://nextcloud.com/privacy/)"
          }
        ],
        "note": "터미널 또는 서버 관리 지식이 필요합니다. 4.x 계열은 Nextcloud 35와 36용이며, 앱 스토어에는 Nextcloud 33과 34용 3.5 계열도 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Nextcloud Assistant 설치 방법",
        "content": [
          "**앱을 설치하고 백엔드를 하나 추가한 뒤 작업별 백엔드를 지정합니다.**"
        ],
        "numberedItems": [
          "실행 중인 Nextcloud 서버의 앱 페이지에서 Assistant를 활성화하거나 `occ app:enable assistant`를 실행합니다.",
          "백엔드를 추가합니다. [llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)(AppAPI 3.1.0 이상과 배포 데몬 필요) 또는 직접 운영하는 Ollama나 LocalAI에 연결하는 OpenAI·LocalAI 통합입니다.",
          "관리 설정의 ‘인공지능’에서 작업 유형마다 담당할 백엔드 앱을 선택합니다.",
          "채팅에서 동작을 실행하려면 [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) 앱도 설치합니다.",
          "작업이 백그라운드 작업을 기다리지 않도록 [관리자 매뉴얼](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)에 따라 작업 처리 워커를 설정합니다.",
          "내비게이션 바 오른쪽 위의 아이콘으로 어시스턴트를 엽니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**Assistant 자체는 가볍고, 하드웨어 부담은 백엔드에서 옵니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "llm2 GPU",
            "출처의 설명": "NVIDIA VRAM 8GB 이상, RAM 12GB, CUDA 12.4+"
          },
          {
            "항목": "llm2 CPU",
            "출처의 설명": "AVX2 지원 x86_64, RAM 12GB, 10-20코어 권장"
          },
          {
            "항목": "llm2 배포",
            "출처의 설명": "External App: AppAPI 3.1.0+, AIO 지원"
          },
          {
            "항목": "Context Agent",
            "출처의 설명": "RAM 1GB 이상, 도구 호출 지원 모델"
          },
          {
            "항목": "음성 인식",
            "출처의 설명": "VRAM 4GB NVIDIA GPU 또는 CPU"
          }
        ],
        "note": "llm2 페이지는 CPU로 구동하면 모든 코어를 사용하므로 별도 장비가 낫고, 아직 여러 인스턴스로 확장할 수 없다고 안내합니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "작업",
          "로컬 백엔드 앱"
        ],
        "rows": [
          {
            "작업": "텍스트와 채팅",
            "로컬 백엔드 앱": "llm2: Qwen 3.5 9B, Gemma 4 E4B, OLMo 3 7B 포함"
          },
          {
            "작업": "직접 준비한 GGUF 모델",
            "로컬 백엔드 앱": "llama.cpp 기반의 llm2"
          },
          {
            "작업": "Ollama 또는 LocalAI",
            "로컬 백엔드 앱": "OpenAI·LocalAI 통합"
          },
          {
            "작업": "음성 인식",
            "로컬 백엔드 앱": "stt_whisper2"
          },
          {
            "작업": "번역",
            "로컬 백엔드 앱": "translate2"
          },
          {
            "작업": "음성 합성",
            "로컬 백엔드 앱": "text2speech_kokoro"
          },
          {
            "작업": "이미지",
            "로컬 백엔드 앱": "text2image_stablediffusion2 또는 text2image_flux"
          }
        ],
        "note": "백엔드 목록은 [AI 개요](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)에 있습니다. Nextcloud는 OpenAI 통합을 OpenAI 모델로만 테스트한다고 밝힙니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**Assistant가 제공하는 기능은 설치한 백엔드에 달려 있으며, 아래는 문서에 있는 항목입니다.**"
        ],
        "items": [
          "**텍스트 작업.** 자유 프롬프트, 요약, 제목 생성, 주제 추출, 문장 다듬기, 지정한 문체로 작성.",
          "**기억하는 채팅.** \"Remember this\"를 켠 대화는 장기 기억에 저장되고 개인 설정에서 확인할 수 있습니다([사용자 매뉴얼](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)).",
          "**미디어.** 받아쓰기, 번역, 이미지 생성, OCR. 각각 전용 백엔드 앱을 사용합니다.",
          "**내 파일.** Context Chat은 Nextcloud에 저장된 문서에 관한 질문에 답합니다.",
          "**에이전트와 MCP.** [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html)는 Nextcloud 앱 전반에서 작업을 실행하고, 그 도구를 MCP 서버로도 제공합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**빈 시간 찾기.** Context Agent 설치 후 “Find a free 1-hour slot for a meeting with me and Marco next week.”라고 입력합니다([사용자 매뉴얼](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html)).",
          "**할 일 관리.** “Create a task for grocery shopping with due date tomorrow.”",
          "**문서에 질문하기.** Context Chat 설치 시 “What is the company's sick leave process?”",
          "**바로 쓰기.** Talk나 텍스트 편집기에서 / 다음에 ai를 입력해 결과를 작성 중인 위치에 넣습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**데이터의 행선지는 작업 유형마다 고른 백엔드에 달려 있습니다.** 관리자 매뉴얼에 따르면 llm2와 translate2처럼 자체 하드웨어에서 도는 앱은 모든 데이터를 사내에 두고, OpenAI나 DeepL 같은 서비스 연동은 작업 입력을 그쪽으로 보냅니다.",
          "OpenAI·LocalAI 연동은 직접 호스팅한 서비스를 가리킬 때만 데이터가 사내에 남습니다. 입력과 출력을 포함한 작업은 Nextcloud 데이터베이스에 저장되며, 매뉴얼의 개요 페이지는 6개월 뒤 자동 삭제된다고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nextcloud 문서의 설명이며 감사 결과가 아닙니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Assistant만 활성화하기.** 백엔드 앱이 하나도 없으면 어떤 작업도 실행되지 않습니다.",
          "**작업이 예약 상태에 머무름.** 백엔드와 작업 유형이 켜져 있고 백그라운드 작업이 도는지 확인하십시오. 기본값은 5분 간격입니다.",
          "**도구 호출을 지원하지 않는 모델 사용.** Context Agent에는 지원 모델이 필요하며 llm2 기본 모델은 llm2 2.4.0부터 지원합니다.",
          "**서버 CPU에서 llm2 실행.** 기본적으로 모든 코어를 사용하므로 별도 장비가 대체로 낫습니다.",
          "**모든 언어에서 같은 품질 기대.** 매뉴얼에 따르면 영어 이외의 결과는 모델에 달려 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "Nextcloud 서버 없이 쓰는 지식 비서"
          },
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "플랫폼": "웹, Linux 서버",
            "가격 / 라이선스": "부분 유료 / 코어 MIT",
            "핵심 차이": "사내 자료 전반의 검색과 채팅"
          },
          {
            "앱": "[Leon AI](/ko/power-local-llm/leon-ai-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "스킬 기반 셀프 호스팅 개인 비서"
          }
        ],
        "note": "파일, 일정, 대화가 이미 Nextcloud에 있다면 Assistant가 맞습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "llm2는 Raspberry Pi나 AMD 그래픽카드에서 실행됩니까?",
            "a": "[llm2 페이지](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)는 지원 대상으로 NVIDIA GPU와 x86_64 CPU를 명시하며, ARM 보드와 AMD 카드는 이 백엔드에 나열되어 있지 않습니다."
          },
          {
            "q": "llm2 대신 Ollama를 쓸 수 있습니까?",
            "a": "OpenAI·LocalAI 연동으로 가능합니다. 다만 Nextcloud는 이 작업을 OpenAI 모델로만 테스트하므로 다른 모델의 결과는 [보장되지 않습니다](https://docs.nextcloud.com/server/latest/admin_manual/ai/ai_as_a_service.html)."
          },
          {
            "q": "관리자가 특정 AI 기능만 끌 수 있습니까?",
            "a": "가능합니다. AI 관리 설정에서 작업 유형별로 비활성화하면 Assistant와 다른 앱 모두에서 사용할 수 없습니다."
          },
          {
            "q": "한국어 글에는 어떤 기본 모델이 적합합니까?",
            "a": "llm2 페이지는 아시아 언어에 Qwen 3.5, 유럽 언어에 Gemma 4를 권합니다. OLMo 3는 완전 공개 모델이며 텍스트만 처리합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Nextcloud Assistant는 이미 Nextcloud를 운영하며 파일 옆에서 AI를 쓰려는 팀에 맞고, 완전한 로컬 백엔드도 선택할 수 있습니다. 내려받자마자 답하는 단일 앱을 원한다면 맞지 않습니다. 서버와 백엔드 앱이 필요하며, 로컬에서 편하게 쓰려면 성능 좋은 장비가 있어야 합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Nextcloud Assistant 제품 페이지](https://nextcloud.com/assistant/): 제품 설명, 2026년 12월 25일 확인.",
          "[AI 개요](https://docs.nextcloud.com/server/latest/admin_manual/ai/overview.html)와 [Assistant 관리 페이지](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_assistant.html): 백엔드, 데이터 처리, 백그라운드 작업.",
          "[llm2](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_llm2.html)와 [Context Agent](https://docs.nextcloud.com/server/latest/admin_manual/ai/app_context_agent.html) 관리 페이지: 요구 사항과 모델.",
          "[버전 4.3.0](https://github.com/nextcloud-releases/assistant/releases/tag/v4.3.0)과 [소스 저장소](https://github.com/nextcloud/assistant).",
          "[요금 페이지](https://nextcloud.com/pricing/), 2026년 12월 25일 확인.",
          "[사용자 매뉴얼](https://docs.nextcloud.com/server/latest/user_manual/en/ai_assistant.html): 채팅, 스마트 피커, 입력 예시(2027년 1월 1일 확인)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Khoj 리뷰](/ko/power-local-llm/khoj-ai-second-brain-review): 직접 호스팅할 수 있는 지식 비서.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review): 셀프 호스팅 검색과 채팅.",
          "[Leon AI 리뷰](/ko/power-local-llm/leon-ai-review): 오픈소스 개인 비서.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
