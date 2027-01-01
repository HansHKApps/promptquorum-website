// CodeCompanion.nvim Review: AI coding assistant plugin for Neovim (olimorris, Apache-2.0)
// Slug: codecompanion-nvim-review
// Companion to: eca-review, opencode-review, cline-review, devoxxgenie-review
// Sources (read 2026-12-25, no hands-on testing): GitHub olimorris/codecompanion.nvim (README, releases, doc/installation.md, config.lua),
// codecompanion.olimorris.dev (getting started, running local models, tool approvals, installation).
// Latest release v20.7.0 (2026-12-22). No privacy policy or impressum found, so no HQ flag.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://codecompanion.olimorris.dev/installation",
    "nugget": {
      "angle": "Codex and local Ollama models inside Neovim",
      "fact": "The plugin connects Neovim to agents such as Claude Code and Codex over the Agent Client Protocol and to local models through an Ollama adapter.",
      "sourceUrl": "https://codecompanion.olimorris.dev/getting-started",
      "readDate": "2027-01-01"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "CodeCompanion.nvim Review: Codex and Ollama in Neovim",
    "seoTitle": "CodeCompanion.nvim Review: Codex and Ollama in Neovim",
    "intro": "CodeCompanion.nvim is an Apache-2.0 AI coding plugin for Neovim by Oli Morris, with a [documentation site](https://codecompanion.olimorris.dev) and code on [GitHub](https://github.com/olimorris/codecompanion.nvim).",
    "metaDescription": "CodeCompanion.nvim review: chat, inline edits and agent tools in Neovim, with Claude Code, Codex or a local Ollama model. Setup and defaults.",
    "twitterDescription": "CodeCompanion.nvim review: run Codex, Claude Code or a local Ollama model inside Neovim. Install, adapter settings and common mistakes.",
    "audience": "Neovim users who want an AI assistant with their own choice of model and need to know the defaults and permissions first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CodeCompanion.nvim review",
    "targetKeywords": [
      "CodeCompanion.nvim review",
      "codecompanion neovim",
      "codecompanion ollama",
      "codecompanion setup",
      "neovim ai plugin local llm",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvim brings chat, inline edits and agent tools into Neovim, and works with Claude Code or Codex over the Agent Client Protocol as well as with local Ollama models, according to its documentation.** Chat uses GitHub Copilot until you set another adapter.",
    "quickAnswerTop": {
      "en": {
        "question": "Can CodeCompanion.nvim use a local model?",
        "answer": "Yes. It ships an Ollama adapter, and llama.cpp, LM Studio and vLLM connect through an OpenAI-compatible adapter, according to the [local model guide](https://codecompanion.olimorris.dev/guides/running-local-models).",
        "bullets": [
          "Release 20.7.0, published 22 December 2026.",
          "Needs Neovim 0.12 or later.",
          "Apache-2.0; model providers may charge separately."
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
        "label": "Before You Install CodeCompanion.nvim",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is CodeCompanion.nvim?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up CodeCompanion.nvim",
        "anchor": "setup"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Skip It, and Open Points",
        "anchor": "limits"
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
            "text": "CodeCompanion.nvim is a Neovim plugin that connects the editor to language models and coding agents."
          },
          {
            "type": "plain-terms",
            "text": "You keep working in Neovim and ask a model about your code, or let it propose and make edits."
          }
        ],
        "items": [
          "Maker’s description: an AI coding assistant for Neovim.",
          "Adapters for cloud providers and Ollama, plus agents such as Claude Code and Codex over the Agent Client Protocol.",
          "Latest release: [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "MCP support, a prompt library, rules, skills and a code review view."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s documentation and code; not hands-on tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install CodeCompanion.nvim",
        "content": "**Set the adapter, the model and the version before your first request.**",
        "items": [
          "Default provider: chat uses GitHub Copilot unless you change it ([getting started](https://codecompanion.olimorris.dev/getting-started), [config](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). Set the adapter for each interaction you want local.",
          "Name the model: without one, the Ollama adapter picks an installed model, and the [guide](https://codecompanion.olimorris.dev/guides/running-local-models) says the pick is not predictable.",
          "Version pin: the [install snippets](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md) named `^19.0.0` while the latest release was 20.7.0. [Version 20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0) lists breaking changes, so choose the range on purpose.",
          "Permissions: in [Auto mode](https://codecompanion.olimorris.dev/guides/tool-approvals) edits are written without a confirmation step, and YOLO mode runs every tool, including shell commands.",
          "Not a sandbox: the [same guide](https://codecompanion.olimorris.dev/guides/tool-approvals) says permission rules are not a security boundary and do not apply to external agents."
        ],
        "note": "Read on 25 December 2026. Releases are frequent, so check the current pages."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is CodeCompanion.nvim?",
        "content": [
          "**CodeCompanion.nvim is a plugin that puts a chat buffer and an inline editing command inside Neovim.** You share a file, a selection or diagnostics with the model, and add tools when it should read or change files.",
          "Proposed edits are shown as a diff in Ask mode, and a code review view lets you accept, revert or comment on the changes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**You install it with a Neovim plugin manager and configure it in Lua.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Plugin manager",
            "How to get it": "Snippets for vim.pack, lazy.nvim and packer: [installation](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "Option": "Local model",
            "How to get it": "[Ollama](https://ollama.com) running with a pulled model"
          },
          {
            "Option": "Check setup",
            "How to get it": "Run `:checkhealth codecompanion`"
          },
          {
            "Option": "Start a chat",
            "How to get it": "Run `:CodeCompanionChat`"
          },
          {
            "Option": "Website",
            "How to get it": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "This is for people who already edit their Neovim configuration."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The plugin itself has small requirements; a local model adds its own hardware needs.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Neovim",
            "What the sources say": "0.12 or later"
          },
          {
            "Item": "Tools",
            "What the sources say": "curl and plenary.nvim"
          },
          {
            "Item": "Optional",
            "What the sources say": "Tree-sitter yaml parser, ripgrep"
          },
          {
            "Item": "Local model",
            "What the sources say": "Ollama, or an OpenAI-compatible server"
          },
          {
            "Item": "Agent tasks",
            "What the sources say": "Maker suggests 20B parameters or more"
          }
        ],
        "note": "The model needs tool calling support for file and agent tools."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up CodeCompanion.nvim",
        "content": [
          "**The steps follow the installation and getting started pages.**"
        ],
        "numberedItems": [
          "Check you have Neovim 0.12 or later, curl and plenary.nvim.",
          "Install with vim.pack, lazy.nvim or packer and choose the version range on purpose.",
          "Call `require(\"codecompanion\").setup()` and set the adapter for `chat` and `inline`.",
          "Run `:checkhealth codecompanion`.",
          "Open a chat with `:CodeCompanionChat` and add a selection with `:CodeCompanionChat Add`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Ollama is built in; other local servers use the OpenAI-compatible adapter.**"
        ],
        "items": [
          "**Ollama:** set both interactions, for example `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp, LM Studio, vLLM:** through `openai_compatible`.",
          "**Switching models:** press `ga` in the chat buffer."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "content": [
          "**Each item comes from the documentation.**"
        ],
        "items": [
          "**Chat buffer:** several chats at once, with editor context and slash commands.",
          "**Inline edits:** change a selection and accept or undo the diff.",
          "**Agents:** Claude Code, Codex, OpenCode and others over the Agent Client Protocol.",
          "**Tools and MCP:** read, edit and run commands with approvals, plus MCP servers.",
          "**Project rules:** reads rule files such as `CLAUDE.md` and supports skills."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Ask about code.** Share a file, selection or diagnostics in the chat.",
          "**Edit in place.** `:CodeCompanion` changes a selection and shows a diff.",
          "**Run an agent.** Point the chat adapter at `claude_code` or `codex`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving the default.** Without an adapter setting, chat goes to GitHub Copilot.",
          "**No model named for Ollama.** The guide says the automatic pick is not predictable.",
          "**Old version pin.** The install snippets named `^19.0.0` while the latest release was 20.7.0.",
          "**Small local models with tools.** The maker warns they often call the wrong tool or stop partway."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**What leaves your machine depends on the adapter and tools you pick.** A cloud adapter or agent receives the code and messages in the request.",
          "The maker says a local model keeps your code on your machine and needs no API key ([guide](https://codecompanion.olimorris.dev/guides/running-local-models)). Web search and page fetching reach outside services."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Who Should Skip It, and Open Points",
        "items": [
          "**Not for** people who want a ready-made editor without Lua configuration.",
          "**Small local models:** the maker warns they often call the wrong tool or stop partway.",
          "**Some templates:** a few local models need a workaround for system messages once tools are added."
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
            "App": "[ECA](/power-local-llm/eca-review)",
            "Platforms": "Mac, Win, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Coding server that also works with other editors"
          },
          {
            "App": "[OpenCode](/power-local-llm/opencode-review)",
            "Platforms": "Mac, Win, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Terminal coding agent"
          },
          {
            "App": "[Cline](/power-local-llm/cline-review)",
            "Platforms": "Mac, Win, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent extension for VS Code"
          },
          {
            "App": "[DevoxxGenie](/power-local-llm/devoxxgenie-review)",
            "Platforms": "Mac, Win, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Plugin for JetBrains IDEs"
          }
        ],
        "note": "Pick by the editor you use."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is CodeCompanion.nvim free?",
            "a": "The plugin is Apache-2.0. Cloud models, agents or a Copilot plan may cost money."
          },
          {
            "q": "Does it work without GitHub Copilot?",
            "a": "Yes. Set another adapter, such as Ollama or a provider with an API key."
          },
          {
            "q": "Can it change files by itself?",
            "a": "With tools enabled it can, subject to the approval mode you choose."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CodeCompanion.nvim suits Neovim users who want to choose the model and keep control over tools. Before the first request, change the Copilot default if needed, name your local model, check the version range and stay in Ask mode until you trust the setup."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — features, providers and licence.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — version and dates.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — requirements and install snippets.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — default adapter and first steps.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — Ollama setup and limits.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — approval modes and permission rules.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — default adapter and tool settings."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ECA](/power-local-llm/eca-review) — a coding server for several editors.",
          "[OpenCode](/power-local-llm/opencode-review) — a terminal coding agent.",
          "[Cline](/power-local-llm/cline-review) — an agent inside VS Code.",
          "[DevoxxGenie](/power-local-llm/devoxxgenie-review) — an assistant inside JetBrains IDEs.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "CodeCompanion.nvim Review: Codex and Ollama in Neovim",
      "description": "CodeCompanion.nvim review: chat, inline edits and agent tools in Neovim, with Claude Code, Codex or a local Ollama model. Setup and defaults.",
      "url": "https://www.promptquorum.com/power-local-llm/codecompanion-nvim-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "CodeCompanion.nvim"
        },
        {
          "@type": "Thing",
          "name": "Neovim"
        },
        {
          "@type": "Thing",
          "name": "AI coding assistant"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/codecompanion-nvim-review"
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
          "name": "CodeCompanion.nvim Review",
          "item": "https://www.promptquorum.com/power-local-llm/codecompanion-nvim-review"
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
    "title": "CodeCompanion.nvim Review: Codex und Ollama in Neovim",
    "seoTitle": "CodeCompanion.nvim Review: Codex und Ollama in Neovim",
    "intro": "CodeCompanion.nvim ist ein KI-Coding-Plugin für Neovim von Oli Morris unter Apache-2.0, mit [Dokumentationsseite](https://codecompanion.olimorris.dev) und Code auf [GitHub](https://github.com/olimorris/codecompanion.nvim). Diese Rezension stützt sich auf diese Quellen, gelesen am 25.",
    "metaDescription": "CodeCompanion.nvim Review: Chat, Inline-Änderungen und Agenten in Neovim mit Claude Code, Codex oder lokalem Ollama-Modell. Einrichtung und Standards.",
    "twitterDescription": "CodeCompanion.nvim Review: Codex, Claude Code oder ein lokales Ollama-Modell in Neovim. Installation, Adapter und häufige Fehler.",
    "audience": "Neovim-Nutzer, die ihr Modell selbst wählen wollen und zuerst Voreinstellungen und Berechtigungen kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CodeCompanion.nvim Rezension",
    "targetKeywords": [
      "CodeCompanion.nvim Rezension",
      "codecompanion neovim",
      "codecompanion ollama",
      "codecompanion einrichten",
      "neovim ki plugin lokales llm",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvim bringt Chat, Inline-Änderungen und Agentenwerkzeuge nach Neovim und arbeitet laut Dokumentation mit Claude Code oder Codex über das Agent Client Protocol sowie mit lokalen Ollama-Modellen.** Der Chat nutzt GitHub Copilot, bis Sie einen anderen Adapter setzen.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann CodeCompanion.nvim ein lokales Modell nutzen?",
        "answer": "Ja. Ein Ollama-Adapter ist enthalten; llama.cpp, LM Studio und vLLM werden über einen OpenAI-kompatiblen Adapter verbunden, so die [Anleitung für lokale Modelle](https://codecompanion.olimorris.dev/guides/running-local-models).",
        "bullets": [
          "Version 20.7.0, erschienen am 22. Dezember 2026.",
          "Benötigt Neovim 0.12 oder neuer.",
          "Apache-2.0; Modellanbieter können separat abrechnen."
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
        "label": "Vor der Installation von CodeCompanion.nvim",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist CodeCompanion.nvim?",
        "anchor": "what-is"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "CodeCompanion.nvim einrichten",
        "anchor": "setup"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es nicht passt und offene Punkte",
        "anchor": "limits"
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
            "text": "CodeCompanion.nvim ist ein Neovim-Plugin, das den Editor mit Sprachmodellen und Coding-Agenten verbindet."
          },
          {
            "type": "plain-terms",
            "text": "Sie bleiben in Neovim und fragen ein Modell zu Ihrem Code oder lassen es Änderungen vorschlagen und ausführen."
          }
        ],
        "items": [
          "Beschreibung des Entwicklers: ein KI-Coding-Assistent für Neovim.",
          "Adapter für Cloud-Anbieter und Ollama sowie Agenten wie Claude Code und Codex über das Agent Client Protocol.",
          "Aktuelle Version: [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "MCP-Unterstützung, Prompt-Bibliothek, Regeln, Skills und eine Code-Review-Ansicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Dokumentation und Quellcode des Projekts; nicht praktisch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von CodeCompanion.nvim",
        "content": "**Legen Sie Adapter, Modell und Version vor der ersten Anfrage fest.**",
        "items": [
          "Standardanbieter: Der Chat nutzt GitHub Copilot, solange Sie nichts ändern ([Einstieg](https://codecompanion.olimorris.dev/getting-started), [Konfiguration](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). Setzen Sie den Adapter für jede Funktion, die lokal laufen soll.",
          "Modell benennen: Ohne Angabe wählt der Ollama-Adapter ein installiertes Modell, laut [Anleitung](https://codecompanion.olimorris.dev/guides/running-local-models) nicht vorhersehbar.",
          "Versionsvorgabe: Die [Installationsbeispiele](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md) nannten `^19.0.0`, während 20.7.0 die neueste Version war. [Version 20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0) listet inkompatible Änderungen; wählen Sie den Bereich bewusst.",
          "Berechtigungen: Im [Auto-Modus](https://codecompanion.olimorris.dev/guides/tool-approvals) werden Änderungen ohne Bestätigung geschrieben, und der YOLO-Modus führt jedes Werkzeug aus, auch Shell-Befehle.",
          "Keine Sandbox: Laut [derselben Anleitung](https://codecompanion.olimorris.dev/guides/tool-approvals) sind Berechtigungsregeln keine Sicherheitsgrenze und gelten nicht für externe Agenten."
        ],
        "note": "Gelesen am 25. Dezember 2026. Neue Versionen erscheinen häufig, prüfen Sie die aktuellen Seiten."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist CodeCompanion.nvim?",
        "content": [
          "**CodeCompanion.nvim ist ein Plugin mit Chat-Puffer und Inline-Befehl direkt in Neovim.** Sie teilen eine Datei, Auswahl oder Diagnosemeldungen mit dem Modell und geben Werkzeuge frei, wenn es lesen oder ändern soll.",
          "Im Ask-Modus werden Änderungen als Diff gezeigt; eine Review-Ansicht lässt Sie Änderungen annehmen, zurücknehmen oder kommentieren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Installiert wird mit einem Neovim-Plugin-Manager, konfiguriert in Lua.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Plugin-Manager",
            "Bezugsweg": "Beispiele für vim.pack, lazy.nvim, packer: [Installation](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "Option": "Lokales Modell",
            "Bezugsweg": "Laufendes [Ollama](https://ollama.com) mit geladenem Modell"
          },
          {
            "Option": "Einrichtung prüfen",
            "Bezugsweg": "`:checkhealth codecompanion` ausführen"
          },
          {
            "Option": "Chat starten",
            "Bezugsweg": "`:CodeCompanionChat` ausführen"
          },
          {
            "Option": "Website",
            "Bezugsweg": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "Geeignet für alle, die ihre Neovim-Konfiguration ohnehin selbst bearbeiten."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Das Plugin selbst braucht wenig; ein lokales Modell stellt eigene Hardwareanforderungen.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Neovim",
            "Angaben der Quellen": "0.12 oder neuer"
          },
          {
            "Punkt": "Werkzeuge",
            "Angaben der Quellen": "curl und plenary.nvim"
          },
          {
            "Punkt": "Optional",
            "Angaben der Quellen": "Tree-sitter-Parser für yaml, ripgrep"
          },
          {
            "Punkt": "Lokales Modell",
            "Angaben der Quellen": "Ollama oder OpenAI-kompatibler Server"
          },
          {
            "Punkt": "Agentenaufgaben",
            "Angaben der Quellen": "Entwickler rät zu ab 20B Parametern"
          }
        ],
        "note": "Für Datei- und Agentenwerkzeuge muss das Modell Werkzeugaufrufe unterstützen."
      },
      "setup": {
        "id": "setup",
        "title": "CodeCompanion.nvim einrichten",
        "content": [
          "**Die Schritte folgen den Seiten zu Installation und erstem Start.**"
        ],
        "numberedItems": [
          "Neovim 0.12 oder neuer, curl und plenary.nvim prüfen.",
          "Mit vim.pack, lazy.nvim oder packer installieren und den Versionsbereich bewusst wählen.",
          "`require(\"codecompanion\").setup()` aufrufen und den Adapter für `chat` und `inline` setzen.",
          "`:checkhealth codecompanion` ausführen.",
          "Mit `:CodeCompanionChat` einen Chat öffnen und eine Auswahl mit `:CodeCompanionChat Add` hinzufügen."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Ollama ist eingebaut; andere lokale Server nutzen den OpenAI-kompatiblen Adapter.**"
        ],
        "items": [
          "**Ollama:** beide Interaktionen setzen, etwa `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp, LM Studio, vLLM:** über `openai_compatible`.",
          "**Modellwechsel:** `ga` im Chat-Puffer."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "content": [
          "**Jeder Punkt stammt aus der Dokumentation.**"
        ],
        "items": [
          "**Chat-Puffer:** mehrere Chats parallel, mit Editor-Kontext und Slash-Befehlen.",
          "**Inline-Änderungen:** eine Auswahl ändern und den Diff annehmen oder verwerfen.",
          "**Agenten:** Claude Code, Codex, OpenCode und weitere über das Agent Client Protocol.",
          "**Werkzeuge und MCP:** Lesen, Ändern, Befehle mit Freigaben sowie MCP-Server.",
          "**Projektregeln:** liest Regeldateien wie `CLAUDE.md` und unterstützt Skills."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Zum Code fragen.** Datei, Auswahl oder Diagnosen im Chat teilen.",
          "**Direkt ändern.** `:CodeCompanion` ändert eine Auswahl und zeigt ein Diff.",
          "**Agenten starten.** Den Chat-Adapter auf `claude_code` oder `codex` setzen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Standard belassen.** Ohne Adapter-Einstellung geht der Chat an GitHub Copilot.",
          "**Kein Modell für Ollama genannt.** Laut Anleitung ist die automatische Wahl nicht vorhersehbar.",
          "**Alte Versionsvorgabe.** Die Installationsschnipsel nannten `^19.0.0`, während 20.7.0 die neueste Version war.",
          "**Kleine lokale Modelle mit Werkzeugen.** Laut Hersteller rufen sie oft das falsche Werkzeug auf oder brechen ab."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Was Ihren Rechner verlässt, hängt von Adapter und Werkzeugen ab.** Ein Cloud-Adapter oder Agent erhält Code und Nachrichten der Anfrage.",
          "Laut Entwickler bleibt Ihr Code bei einem lokalen Modell auf dem Rechner, ohne API-Schlüssel ([Anleitung](https://codecompanion.olimorris.dev/guides/running-local-models)). Websuche und Seitenabruf erreichen externe Dienste."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Für wen es nicht passt und offene Punkte",
        "items": [
          "**Nicht für** alle, die einen fertigen Editor ohne Lua-Konfiguration wollen.",
          "**Kleine lokale Modelle:** Laut Entwickler rufen sie oft das falsche Werkzeug auf oder brechen ab.",
          "**Manche Vorlagen:** Einige lokale Modelle brauchen mit Werkzeugen einen Umweg für Systemnachrichten."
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[ECA](/de/power-local-llm/eca-review)",
            "Plattformen": "Mac, Win, Linux",
            "Preis / Lizenz": "Free / Apache-2.0",
            "Wichtigster Unterschied": "Coding-Server, auch für andere Editoren"
          },
          {
            "App": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Plattformen": "Mac, Win, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Coding-Agent im Terminal"
          },
          {
            "App": "[Cline](/de/power-local-llm/cline-review)",
            "Plattformen": "Mac, Win, Linux",
            "Preis / Lizenz": "Free / Apache-2.0",
            "Wichtigster Unterschied": "Agenten-Erweiterung für VS Code"
          },
          {
            "App": "[DevoxxGenie](/de/power-local-llm/devoxxgenie-review)",
            "Plattformen": "Mac, Win, Linux",
            "Preis / Lizenz": "Free / MIT",
            "Wichtigster Unterschied": "Plugin für JetBrains-IDEs"
          }
        ],
        "note": "Wählen Sie nach Ihrem Editor."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist CodeCompanion.nvim kostenlos?",
            "a": "Das Plugin steht unter Apache-2.0. Cloud-Modelle, Agenten oder ein Copilot-Abo können Geld kosten."
          },
          {
            "q": "Funktioniert es ohne GitHub Copilot?",
            "a": "Ja. Stellen Sie einen anderen Adapter ein, etwa Ollama oder einen Anbieter mit API-Schlüssel."
          },
          {
            "q": "Kann es selbst Dateien ändern?",
            "a": "Mit aktivierten Werkzeugen ja, abhängig vom gewählten Freigabemodus."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "CodeCompanion.nvim passt zu Neovim-Nutzern, die das Modell selbst wählen und Werkzeuge kontrollieren wollen. Ändern Sie vor der ersten Anfrage bei Bedarf den Copilot-Standard, benennen Sie Ihr lokales Modell, prüfen Sie den Versionsbereich und bleiben Sie im Ask-Modus, bis Sie dem Aufbau vertrauen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — Funktionen, Anbieter und Lizenz.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — Versionen und Daten.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — Voraussetzungen und Installationsbeispiele.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — Standardadapter und erste Schritte.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — Ollama-Einrichtung und Grenzen.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — Freigabemodi und Berechtigungsregeln.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — Standardadapter und Werkzeugeinstellungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ECA](/de/power-local-llm/eca-review) — ein Coding-Server für mehrere Editoren.",
          "[OpenCode](/de/power-local-llm/opencode-review) — ein Coding-Agent im Terminal.",
          "[Cline](/de/power-local-llm/cline-review) — ein Agent in VS Code.",
          "[DevoxxGenie](/de/power-local-llm/devoxxgenie-review) — ein Assistent in JetBrains-IDEs.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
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
    "title": "CodeCompanion.nvim Review : Codex et Ollama dans Neovim",
    "seoTitle": "CodeCompanion.nvim Review : Codex et Ollama dans Neovim",
    "intro": "CodeCompanion.nvim est une extension de code assisté par IA pour Neovim, créée par Oli Morris sous Apache-2.0, avec un [site de documentation](https://codecompanion.olimorris.dev) et le code sur [GitHub](https://github.com/olimorris/codecompanion.nvim).",
    "metaDescription": "CodeCompanion.nvim Review : chat, éditions en ligne et agents dans Neovim avec Claude Code, Codex ou un modèle Ollama local. Installation et défauts.",
    "twitterDescription": "CodeCompanion.nvim Review : Codex, Claude Code ou un modèle Ollama local dans Neovim. Installation, adaptateurs et erreurs fréquentes.",
    "audience": "Utilisateurs de Neovim qui veulent choisir leur modèle et connaître d’abord les réglages par défaut et les permissions.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis CodeCompanion.nvim",
    "targetKeywords": [
      "avis CodeCompanion.nvim",
      "codecompanion neovim",
      "codecompanion ollama",
      "configurer codecompanion",
      "plugin neovim ia llm local",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvim apporte chat, éditions en ligne et outils d’agent à Neovim et fonctionne, selon sa documentation, avec Claude Code ou Codex via l’Agent Client Protocol comme avec des modèles Ollama locaux.** Le chat utilise GitHub Copilot tant que vous ne choisissez pas un autre adaptateur.",
    "quickAnswerTop": {
      "fr": {
        "question": "CodeCompanion.nvim peut-il utiliser un modèle local ?",
        "answer": "Oui. Un adaptateur Ollama est fourni, et llama.cpp, LM Studio et vLLM passent par un adaptateur compatible OpenAI, selon le [guide des modèles locaux](https://codecompanion.olimorris.dev/guides/running-local-models).",
        "bullets": [
          "Version 20.7.0, publiée le 22 décembre 2026.",
          "Neovim 0.12 ou plus récent requis.",
          "Apache-2.0 ; les fournisseurs de modèles peuvent facturer à part."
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
        "label": "Avant d’installer CodeCompanion.nvim",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que CodeCompanion.nvim ?",
        "anchor": "what-is"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Installer CodeCompanion.nvim",
        "anchor": "setup"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Ce que les sources confirment",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui ce n’est pas adapté, et points ouverts",
        "anchor": "limits"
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
        "label": "Lectures connexes",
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
            "text": "CodeCompanion.nvim est une extension Neovim qui relie l’éditeur à des modèles de langage et à des agents de code."
          },
          {
            "type": "plain-terms",
            "text": "Vous restez dans Neovim et interrogez un modèle sur votre code, ou le laissez proposer et faire des modifications."
          }
        ],
        "items": [
          "Description de l’auteur : un assistant de code IA pour Neovim.",
          "Adaptateurs pour les fournisseurs cloud et Ollama, et agents comme Claude Code et Codex via l’Agent Client Protocol.",
          "Dernière version : [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "Prise en charge de MCP, bibliothèque de prompts, règles, skills et vue de relecture du code."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après la documentation et le code du projet ; non testé en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer CodeCompanion.nvim",
        "content": "**Choisissez l’adaptateur, le modèle et la version avant votre première requête.**",
        "items": [
          "Fournisseur par défaut : le chat utilise GitHub Copilot tant que vous ne changez rien ([démarrage](https://codecompanion.olimorris.dev/getting-started), [configuration](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). Réglez l’adaptateur pour chaque usage voulu en local.",
          "Nommez le modèle : sans cela, l’adaptateur Ollama en choisit un parmi ceux installés, et le [guide](https://codecompanion.olimorris.dev/guides/running-local-models) dit que ce choix est imprévisible.",
          "Version : les [exemples d’installation](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md) indiquaient `^19.0.0` alors que la dernière version était la 20.7.0. La [version 20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0) annonce des ruptures de compatibilité : choisissez la plage en connaissance de cause.",
          "Permissions : en [mode Auto](https://codecompanion.olimorris.dev/guides/tool-approvals), les modifications sont écrites sans confirmation, et le mode YOLO exécute tous les outils, commandes shell comprises.",
          "Pas un bac à sable : selon le [même guide](https://codecompanion.olimorris.dev/guides/tool-approvals), les règles de permission ne sont pas une barrière de sécurité et ne s’appliquent pas aux agents externes."
        ],
        "note": "Lu le 25 décembre 2026. Les versions sortent souvent, consultez les pages actuelles."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que CodeCompanion.nvim ?",
        "content": [
          "**CodeCompanion.nvim place un tampon de chat et une commande de modification en ligne dans Neovim.** Vous partagez un fichier, une sélection ou des diagnostics, et ajoutez des outils quand le modèle doit lire ou modifier.",
          "En mode Ask, les modifications s’affichent en diff, et une vue de relecture permet de les accepter, annuler ou commenter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": [
          "**On l’installe avec un gestionnaire d’extensions Neovim et on la configure en Lua.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Gestionnaire",
            "Comment l’obtenir": "Exemples pour vim.pack, lazy.nvim, packer : [installation](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "Option": "Modèle local",
            "Comment l’obtenir": "[Ollama](https://ollama.com) lancé avec un modèle téléchargé"
          },
          {
            "Option": "Vérifier",
            "Comment l’obtenir": "Lancez `:checkhealth codecompanion`"
          },
          {
            "Option": "Ouvrir un chat",
            "Comment l’obtenir": "Lancez `:CodeCompanionChat`"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "Pour les personnes qui modifient déjà leur configuration Neovim."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**L’extension demande peu ; un modèle local ajoute ses propres besoins matériels.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Neovim",
            "Ce que disent les sources": "0.12 ou plus récent"
          },
          {
            "Élément": "Outils",
            "Ce que disent les sources": "curl et plenary.nvim"
          },
          {
            "Élément": "Facultatif",
            "Ce que disent les sources": "Analyseur yaml Tree-sitter, ripgrep"
          },
          {
            "Élément": "Modèle local",
            "Ce que disent les sources": "Ollama ou serveur compatible OpenAI"
          },
          {
            "Élément": "Tâches d’agent",
            "Ce que disent les sources": "L’auteur conseille 20B paramètres ou plus"
          }
        ],
        "note": "Le modèle doit gérer les appels d’outils pour les fichiers et les agents."
      },
      "setup": {
        "id": "setup",
        "title": "Installer CodeCompanion.nvim",
        "content": [
          "**Les étapes suivent les pages d’installation et de démarrage.**"
        ],
        "numberedItems": [
          "Vérifiez Neovim 0.12 ou plus, curl et plenary.nvim.",
          "Installez avec vim.pack, lazy.nvim ou packer en choisissant la plage de versions.",
          "Appelez `require(\"codecompanion\").setup()` et réglez l’adaptateur pour `chat` et `inline`.",
          "Lancez `:checkhealth codecompanion`.",
          "Ouvrez un chat avec `:CodeCompanionChat` et ajoutez une sélection avec `:CodeCompanionChat Add`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Ollama est intégré ; les autres serveurs locaux passent par l’adaptateur compatible OpenAI.**"
        ],
        "items": [
          "**Ollama :** réglez les deux interactions, par exemple `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp, LM Studio, vLLM :** via `openai_compatible`.",
          "**Changer de modèle :** `ga` dans le tampon de chat."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que les sources confirment",
        "content": [
          "**Chaque élément vient de la documentation.**"
        ],
        "items": [
          "**Chat :** plusieurs discussions, avec contexte de l’éditeur et commandes slash.",
          "**Modifications en ligne :** transformer une sélection puis accepter ou annuler le diff.",
          "**Agents :** Claude Code, Codex, OpenCode et d’autres via l’Agent Client Protocol.",
          "**Outils et MCP :** lire, modifier, lancer des commandes avec accord, et serveurs MCP.",
          "**Règles du projet :** lit des fichiers comme `CLAUDE.md` et gère les skills."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Interroger le code.** Partagez un fichier, une sélection ou des diagnostics.",
          "**Modifier sur place.** `:CodeCompanion` change une sélection et montre un diff.",
          "**Lancer un agent.** Pointez l’adaptateur du chat vers `claude_code` ou `codex`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Garder le défaut.** Sans réglage d’adaptateur, le chat part vers GitHub Copilot.",
          "**Aucun modèle nommé pour Ollama.** Selon le guide, le choix automatique n’est pas prévisible.",
          "**Ancienne contrainte de version.** Les extraits d’installation indiquaient `^19.0.0` alors que la dernière version était 20.7.0.",
          "**Petits modèles locaux avec outils.** L’auteur avertit qu’ils appellent souvent le mauvais outil ou s’arrêtent."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Ce qui quitte votre machine dépend de l’adaptateur et des outils choisis.** Un adaptateur cloud ou un agent reçoit le code et les messages de la requête.",
          "Selon l’auteur, un modèle local garde votre code sur votre machine, sans clé API ([guide](https://codecompanion.olimorris.dev/guides/running-local-models)). La recherche web et la lecture de pages contactent des services externes."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Pour qui ce n’est pas adapté, et points ouverts",
        "items": [
          "**Pas pour** ceux qui veulent un éditeur prêt à l’emploi sans configuration Lua.",
          "**Petits modèles locaux :** l’auteur prévient qu’ils se trompent souvent d’outil ou s’arrêtent en route.",
          "**Certains gabarits :** quelques modèles locaux exigent un contournement pour les messages système."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[ECA](/fr/power-local-llm/eca-review)",
            "Plateformes": "Mac, Win, Linux",
            "Prix / licence": "Free / Apache-2.0",
            "Différence principale": "Serveur de code pour d’autres éditeurs aussi"
          },
          {
            "Application": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "Plateformes": "Mac, Win, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Agent de code en terminal"
          },
          {
            "Application": "[Cline](/fr/power-local-llm/cline-review)",
            "Plateformes": "Mac, Win, Linux",
            "Prix / licence": "Free / Apache-2.0",
            "Différence principale": "Extension d’agent pour VS Code"
          },
          {
            "Application": "[DevoxxGenie](/fr/power-local-llm/devoxxgenie-review)",
            "Plateformes": "Mac, Win, Linux",
            "Prix / licence": "Free / MIT",
            "Différence principale": "Extension pour les IDE JetBrains"
          }
        ],
        "note": "Choisissez selon votre éditeur."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "CodeCompanion.nvim est-il gratuit ?",
            "a": "L’extension est sous Apache-2.0. Les modèles cloud, les agents ou un abonnement Copilot peuvent être payants."
          },
          {
            "q": "Fonctionne-t-il sans GitHub Copilot ?",
            "a": "Oui. Réglez un autre adaptateur, comme Ollama ou un fournisseur avec clé API."
          },
          {
            "q": "Peut-il modifier des fichiers seul ?",
            "a": "Avec les outils activés, oui, selon le mode d’approbation choisi."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "CodeCompanion.nvim convient aux utilisateurs de Neovim qui veulent choisir le modèle et contrôler les outils. Avant la première requête, changez au besoin le défaut Copilot, nommez votre modèle local, vérifiez la plage de versions et restez en mode Ask tant que vous n’avez pas confiance."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — fonctions, fournisseurs et licence.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — versions et dates.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — prérequis et exemples d’installation.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — adaptateur par défaut et premiers pas.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — configuration Ollama et limites.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — modes d’approbation et règles.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — adaptateur par défaut et réglages des outils."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures connexes",
        "items": [
          "[ECA](/fr/power-local-llm/eca-review) — un serveur de code pour plusieurs éditeurs.",
          "[OpenCode](/fr/power-local-llm/opencode-review) — un agent de code en terminal.",
          "[Cline](/fr/power-local-llm/cline-review) — un agent dans VS Code.",
          "[DevoxxGenie](/fr/power-local-llm/devoxxgenie-review) — un assistant dans les IDE JetBrains.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "CodeCompanion.nvim Review: Codex y Ollama en Neovim",
    "seoTitle": "CodeCompanion.nvim Review: Codex y Ollama en Neovim",
    "intro": "CodeCompanion.nvim es un plugin de programación con IA para Neovim, de Oli Morris, con licencia Apache-2.0, [sitio de documentación](https://codecompanion.olimorris.dev) y código en [GitHub](https://github.com/olimorris/codecompanion.nvim).",
    "metaDescription": "CodeCompanion.nvim Review: chat, ediciones en línea y agentes en Neovim con Claude Code, Codex o un modelo Ollama local. Instalación y ajustes.",
    "twitterDescription": "CodeCompanion.nvim Review: Codex, Claude Code o un modelo Ollama local dentro de Neovim. Instalación, adaptadores y errores comunes.",
    "audience": "Usuarios de Neovim que quieren elegir su modelo y conocer antes los valores por defecto y los permisos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de CodeCompanion.nvim",
    "targetKeywords": [
      "análisis de CodeCompanion.nvim",
      "codecompanion neovim",
      "codecompanion ollama",
      "configurar codecompanion",
      "plugin neovim ia llm local",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvim lleva chat, ediciones en línea y herramientas de agente a Neovim y, según su documentación, funciona con Claude Code o Codex mediante el Agent Client Protocol y con modelos Ollama locales.** El chat usa GitHub Copilot hasta que elijas otro adaptador.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede CodeCompanion.nvim usar un modelo local?",
        "answer": "Sí. Incluye un adaptador para Ollama, y llama.cpp, LM Studio y vLLM se conectan con un adaptador compatible con OpenAI, según la [guía de modelos locales](https://codecompanion.olimorris.dev/guides/running-local-models).",
        "bullets": [
          "Versión 20.7.0, publicada el 22 de diciembre de 2026.",
          "Requiere Neovim 0.12 o posterior.",
          "Apache-2.0; los proveedores de modelos pueden cobrar aparte."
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
        "label": "Antes de instalar CodeCompanion.nvim",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es CodeCompanion.nvim?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo instalar CodeCompanion.nvim",
        "anchor": "setup"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Quién no debería usarlo y puntos abiertos",
        "anchor": "limits"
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
            "text": "CodeCompanion.nvim es un plugin de Neovim que conecta el editor con modelos de lenguaje y agentes de código."
          },
          {
            "type": "plain-terms",
            "text": "Usted sigue en Neovim y pregunta a un modelo sobre su código, o deja que proponga y haga cambios."
          }
        ],
        "items": [
          "Descripción del autor: un asistente de código con IA para Neovim.",
          "Adaptadores para proveedores en la nube y Ollama, y agentes como Claude Code y Codex mediante Agent Client Protocol.",
          "Última versión: [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "Compatible con MCP, biblioteca de prompts, reglas, skills y vista de revisión de código."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la documentación y el código del proyecto; no probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar CodeCompanion.nvim",
        "content": "**Fije el adaptador, el modelo y la versión antes de su primera petición.**",
        "items": [
          "Proveedor por defecto: el chat usa GitHub Copilot si no lo cambia ([primeros pasos](https://codecompanion.olimorris.dev/getting-started), [configuración](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). Ajuste el adaptador para cada uso que quiera local.",
          "Indique el modelo: si no, el adaptador de Ollama elige uno instalado, y la [guía](https://codecompanion.olimorris.dev/guides/running-local-models) dice que la elección no es predecible.",
          "Versión: los [ejemplos de instalación](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md) indicaban `^19.0.0` cuando la última versión era la 20.7.0. La [versión 20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0) anuncia cambios incompatibles; elija el rango a propósito.",
          "Permisos: en [modo Auto](https://codecompanion.olimorris.dev/guides/tool-approvals) los cambios se escriben sin confirmación, y el modo YOLO ejecuta todas las herramientas, incluidas órdenes de shell.",
          "No es un aislamiento: según la [misma guía](https://codecompanion.olimorris.dev/guides/tool-approvals), las reglas de permisos no son una barrera de seguridad y no se aplican a agentes externos."
        ],
        "note": "Leído el 25 de diciembre de 2026. Salen versiones a menudo; consulte las páginas actuales."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es CodeCompanion.nvim?",
        "content": [
          "**CodeCompanion.nvim coloca un búfer de chat y un comando de edición en línea dentro de Neovim.** Usted comparte un archivo, una selección o los diagnósticos, y añade herramientas cuando el modelo deba leer o cambiar.",
          "En modo Ask los cambios se muestran como diff, y una vista de revisión permite aceptarlos, revertirlos o comentarlos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Se instala con un gestor de plugins de Neovim y se configura en Lua.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Gestor de plugins",
            "Cómo conseguirlo": "Ejemplos para vim.pack, lazy.nvim, packer: [instalación](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "Opción": "Modelo local",
            "Cómo conseguirlo": "[Ollama](https://ollama.com) en marcha con un modelo descargado"
          },
          {
            "Opción": "Comprobar",
            "Cómo conseguirlo": "Ejecute `:checkhealth codecompanion`"
          },
          {
            "Opción": "Abrir un chat",
            "Cómo conseguirlo": "Ejecute `:CodeCompanionChat`"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "Para quienes ya editan su configuración de Neovim."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El plugin pide poco; un modelo local añade sus propias exigencias de hardware.**"
        ],
        "columns": [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Neovim",
            "Lo que dicen las fuentes": "0.12 o posterior"
          },
          {
            "Elemento": "Herramientas",
            "Lo que dicen las fuentes": "curl y plenary.nvim"
          },
          {
            "Elemento": "Opcional",
            "Lo que dicen las fuentes": "Analizador yaml de Tree-sitter, ripgrep"
          },
          {
            "Elemento": "Modelo local",
            "Lo que dicen las fuentes": "Ollama o servidor compatible con OpenAI"
          },
          {
            "Elemento": "Tareas de agente",
            "Lo que dicen las fuentes": "El autor sugiere 20B parámetros o más"
          }
        ],
        "note": "El modelo debe admitir llamadas a herramientas para archivos y agentes."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar CodeCompanion.nvim",
        "content": [
          "**Los pasos siguen las páginas de instalación y primeros pasos.**"
        ],
        "numberedItems": [
          "Comprueba Neovim 0.12 o posterior, curl y plenary.nvim.",
          "Instala con vim.pack, lazy.nvim o packer y elige a conciencia el rango de versiones.",
          "Llama a `require(\"codecompanion\").setup()` y define el adaptador de `chat` e `inline`.",
          "Ejecuta `:checkhealth codecompanion`.",
          "Abre un chat con `:CodeCompanionChat` y añade una selección con `:CodeCompanionChat Add`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Ollama viene integrado; otros servidores locales usan el adaptador compatible con OpenAI.**"
        ],
        "items": [
          "**Ollama:** define ambas interacciones, por ejemplo `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp, LM Studio, vLLM:** mediante `openai_compatible`.",
          "**Cambiar de modelo:** pulsa `ga` en el búfer del chat."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "content": [
          "**Cada punto procede de la documentación.**"
        ],
        "items": [
          "**Chat:** varias conversaciones, con contexto del editor y comandos slash.",
          "**Ediciones en línea:** cambiar una selección y aceptar o deshacer el diff.",
          "**Agentes:** Claude Code, Codex, OpenCode y otros mediante Agent Client Protocol.",
          "**Herramientas y MCP:** leer, editar y ejecutar con aprobación, además de servidores MCP.",
          "**Reglas del proyecto:** lee archivos como `CLAUDE.md` y admite skills."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Preguntar sobre código.** Comparte un archivo, selección o diagnósticos.",
          "**Editar en el sitio.** `:CodeCompanion` cambia una selección y muestra el diff.",
          "**Usar un agente.** Apunta el adaptador del chat a `claude_code` o `codex`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Dejar el valor por defecto.** Sin ajuste de adaptador, el chat va a GitHub Copilot.",
          "**No nombrar el modelo de Ollama.** Según la guía, la elección automática no es predecible.",
          "**Versión fijada antigua.** Los fragmentos de instalación indicaban `^19.0.0` cuando la última versión era 20.7.0.",
          "**Modelos locales pequeños con herramientas.** El autor avisa de que a menudo llaman a la herramienta equivocada o se detienen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Lo que sale de su equipo depende del adaptador y las herramientas que elija.** Un adaptador en la nube o un agente recibe el código y los mensajes de la petición.",
          "Según el autor, un modelo local mantiene su código en su equipo y no pide clave de API ([guía](https://codecompanion.olimorris.dev/guides/running-local-models)). La búsqueda web y la lectura de páginas contactan servicios externos."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Quién no debería usarlo y puntos abiertos",
        "items": [
          "**No es para** quien quiera un editor listo sin configuración en Lua.",
          "**Modelos locales pequeños:** el autor avisa de que a menudo eligen mal la herramienta o se detienen.",
          "**Algunas plantillas:** ciertos modelos locales necesitan un apaño para los mensajes de sistema."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[ECA](/es/power-local-llm/eca-review)",
            "Plataformas": "Mac, Win, Linux",
            "Precio / licencia": "Free / Apache-2.0",
            "Diferencia clave": "Servidor de código, también para otros editores"
          },
          {
            "Aplicación": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Win, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Agente de código en terminal"
          },
          {
            "Aplicación": "[Cline](/es/power-local-llm/cline-review)",
            "Plataformas": "Mac, Win, Linux",
            "Precio / licencia": "Free / Apache-2.0",
            "Diferencia clave": "Extensión de agente para VS Code"
          },
          {
            "Aplicación": "[DevoxxGenie](/es/power-local-llm/devoxxgenie-review)",
            "Plataformas": "Mac, Win, Linux",
            "Precio / licencia": "Free / MIT",
            "Diferencia clave": "Plugin para los IDE de JetBrains"
          }
        ],
        "note": "Elija según su editor."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis CodeCompanion.nvim?",
            "a": "El plugin es Apache-2.0. Los modelos en la nube, los agentes o un plan de Copilot pueden costar dinero."
          },
          {
            "q": "¿Funciona sin GitHub Copilot?",
            "a": "Sí. Ajuste otro adaptador, como Ollama o un proveedor con clave de API."
          },
          {
            "q": "¿Puede cambiar archivos por sí solo?",
            "a": "Con herramientas activadas sí, según el modo de aprobación elegido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "CodeCompanion.nvim encaja con usuarios de Neovim que quieren elegir el modelo y controlar las herramientas. Antes de la primera petición, cambie el valor Copilot si hace falta, indique su modelo local, revise el rango de versiones y siga en modo Ask hasta confiar en la configuración."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — funciones, proveedores y licencia.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — versiones y fechas.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — requisitos y ejemplos de instalación.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — adaptador por defecto y primeros pasos.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — configuración de Ollama y límites.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — modos de aprobación y reglas.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — adaptador por defecto y ajustes de herramientas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[ECA](/es/power-local-llm/eca-review) — un servidor de código para varios editores.",
          "[OpenCode](/es/power-local-llm/opencode-review) — un agente de código en terminal.",
          "[Cline](/es/power-local-llm/cline-review) — un agente dentro de VS Code.",
          "[DevoxxGenie](/es/power-local-llm/devoxxgenie-review) — un asistente en los IDE de JetBrains.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "CodeCompanion.nvim Review: Codex e Ollama no Neovim",
    "seoTitle": "CodeCompanion.nvim Review: Codex e Ollama no Neovim",
    "intro": "O CodeCompanion.nvim é um plugin de programação com IA para Neovim, de Oli Morris, sob Apache-2.0, com [site de documentação](https://codecompanion.olimorris.dev) e código no [GitHub](https://github.com/olimorris/codecompanion.nvim).",
    "metaDescription": "CodeCompanion.nvim Review: chat, edições no lugar e agentes no Neovim com Claude Code, Codex ou modelo Ollama local. Instalação e padrões.",
    "twitterDescription": "CodeCompanion.nvim Review: Codex, Claude Code ou um modelo Ollama local no Neovim. Instalação, adaptadores e erros comuns.",
    "audience": "Usuários de Neovim que querem escolher o modelo e conhecer antes os padrões e as permissões.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do CodeCompanion.nvim",
    "targetKeywords": [
      "análise do CodeCompanion.nvim",
      "codecompanion neovim",
      "codecompanion ollama",
      "configurar codecompanion",
      "plugin neovim ia llm local",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O CodeCompanion.nvim leva chat, edições no lugar e ferramentas de agente ao Neovim e, segundo a documentação, funciona com Claude Code ou Codex pelo Agent Client Protocol e com modelos Ollama locais.** O chat usa o GitHub Copilot até você definir outro adaptador.",
    "quickAnswerTop": {
      "pt": {
        "question": "O CodeCompanion.nvim pode usar um modelo local?",
        "answer": "Sim. Há um adaptador para Ollama, e llama.cpp, LM Studio e vLLM se conectam por um adaptador compatível com OpenAI, segundo o [guia de modelos locais](https://codecompanion.olimorris.dev/guides/running-local-models).",
        "bullets": [
          "Versão 20.7.0, publicada em 22 de dezembro de 2026.",
          "Requer Neovim 0.12 ou mais novo.",
          "Apache-2.0; provedores de modelos podem cobrar à parte."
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
        "label": "Antes de instalar o CodeCompanion.nvim",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o CodeCompanion.nvim?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como instalar o CodeCompanion.nvim",
        "anchor": "setup"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Quem deve evitar e pontos em aberto",
        "anchor": "limits"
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
        "label": "Leituras relacionadas",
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
            "text": "O CodeCompanion.nvim é um plugin de Neovim que conecta o editor a modelos de linguagem e agentes de código."
          },
          {
            "type": "plain-terms",
            "text": "Você continua no Neovim e pergunta a um modelo sobre seu código, ou deixa que ele proponha e faça mudanças."
          }
        ],
        "items": [
          "Descrição do autor: um assistente de código com IA para Neovim.",
          "Adaptadores para provedores na nuvem e Ollama, além de agentes como Claude Code e Codex pelo Agent Client Protocol.",
          "Versão mais recente: [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "Suporte a MCP, biblioteca de prompts, regras, skills e uma tela de revisão de código."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado na documentação e no código do projeto; não testado na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o CodeCompanion.nvim",
        "content": "**Defina adaptador, modelo e versão antes do primeiro pedido.**",
        "items": [
          "Provedor padrão: o chat usa o GitHub Copilot até você mudar ([primeiros passos](https://codecompanion.olimorris.dev/getting-started), [configuração](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). Ajuste o adaptador de cada uso que deva ser local.",
          "Informe o modelo: sem isso, o adaptador do Ollama escolhe um instalado, e o [guia](https://codecompanion.olimorris.dev/guides/running-local-models) diz que a escolha não é previsível.",
          "Versão: os [exemplos de instalação](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md) indicavam `^19.0.0` quando a versão mais recente era a 20.7.0. A [versão 20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0) lista mudanças incompatíveis; escolha a faixa de propósito.",
          "Permissões: no [modo Auto](https://codecompanion.olimorris.dev/guides/tool-approvals) as alterações são gravadas sem confirmação, e o modo YOLO executa todas as ferramentas, inclusive comandos de shell.",
          "Não é uma sandbox: segundo o [mesmo guia](https://codecompanion.olimorris.dev/guides/tool-approvals), as regras de permissão não são uma barreira de segurança e não valem para agentes externos."
        ],
        "note": "Lido em 25 de dezembro de 2026. Saem versões com frequência; consulte as páginas atuais."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o CodeCompanion.nvim?",
        "content": [
          "**O CodeCompanion.nvim coloca um buffer de chat e um comando de edição dentro do Neovim.** Você compartilha um arquivo, uma seleção ou os diagnósticos e libera ferramentas quando o modelo precisa ler ou alterar.",
          "No modo Ask as mudanças aparecem como diff, e uma tela de revisão permite aceitá-las, revertê-las ou comentá-las."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instala-se com um gerenciador de plugins do Neovim e configura-se em Lua.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Gerenciador",
            "Como obter": "Exemplos para vim.pack, lazy.nvim, packer: [instalação](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "Opção": "Modelo local",
            "Como obter": "[Ollama](https://ollama.com) rodando com um modelo baixado"
          },
          {
            "Opção": "Conferir",
            "Como obter": "Execute `:checkhealth codecompanion`"
          },
          {
            "Opção": "Abrir um chat",
            "Como obter": "Execute `:CodeCompanionChat`"
          },
          {
            "Opção": "Site",
            "Como obter": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "Para quem já edita a própria configuração do Neovim."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O plugin pede pouco; um modelo local traz suas próprias exigências de hardware.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Neovim",
            "O que dizem as fontes": "0.12 ou mais novo"
          },
          {
            "Item": "Ferramentas",
            "O que dizem as fontes": "curl e plenary.nvim"
          },
          {
            "Item": "Opcional",
            "O que dizem as fontes": "Parser yaml do Tree-sitter, ripgrep"
          },
          {
            "Item": "Modelo local",
            "O que dizem as fontes": "Ollama ou servidor compatível com OpenAI"
          },
          {
            "Item": "Tarefas de agente",
            "O que dizem as fontes": "Autor sugere 20B parâmetros ou mais"
          }
        ],
        "note": "O modelo precisa aceitar chamadas de ferramentas para arquivos e agentes."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o CodeCompanion.nvim",
        "content": [
          "**Os passos seguem as páginas de instalação e primeiros passos.**"
        ],
        "numberedItems": [
          "Confira Neovim 0.12 ou mais recente, curl e plenary.nvim.",
          "Instale com vim.pack, lazy.nvim ou packer e escolha a faixa de versões com cuidado.",
          "Chame `require(\"codecompanion\").setup()` e defina o adaptador de `chat` e `inline`.",
          "Rode `:checkhealth codecompanion`.",
          "Abra um chat com `:CodeCompanionChat` e adicione uma seleção com `:CodeCompanionChat Add`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**O Ollama já vem incluído; outros servidores locais usam o adaptador compatível com OpenAI.**"
        ],
        "items": [
          "**Ollama:** defina as duas interações, por exemplo `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp, LM Studio, vLLM:** via `openai_compatible`.",
          "**Trocar de modelo:** pressione `ga` no buffer do chat."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "content": [
          "**Cada item vem da documentação.**"
        ],
        "items": [
          "**Chat:** várias conversas, com contexto do editor e comandos slash.",
          "**Edições no código:** alterar uma seleção e aceitar ou desfazer o diff.",
          "**Agentes:** Claude Code, Codex, OpenCode e outros pelo Agent Client Protocol.",
          "**Ferramentas e MCP:** ler, editar e executar com aprovação, além de servidores MCP.",
          "**Regras do projeto:** lê arquivos como `CLAUDE.md` e aceita skills."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Perguntar sobre o código.** Compartilhe um arquivo, seleção ou diagnósticos.",
          "**Editar no lugar.** `:CodeCompanion` muda uma seleção e mostra o diff.",
          "**Rodar um agente.** Aponte o adaptador do chat para `claude_code` ou `codex`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Manter o padrão.** Sem ajuste de adaptador, o chat vai para o GitHub Copilot.",
          "**Não nomear o modelo do Ollama.** Segundo o guia, a escolha automática não é previsível.",
          "**Versão fixada antiga.** Os trechos de instalação citavam `^19.0.0` quando a última versão era a 20.7.0.",
          "**Modelos locais pequenos com ferramentas.** O autor avisa que eles costumam chamar a ferramenta errada ou parar no meio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O que sai da sua máquina depende do adaptador e das ferramentas escolhidos.** Um adaptador na nuvem ou um agente recebe o código e as mensagens do pedido.",
          "Segundo o autor, um modelo local mantém o código na sua máquina e dispensa chave de API ([guia](https://codecompanion.olimorris.dev/guides/running-local-models)). Busca na web e leitura de páginas acessam serviços externos."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Quem deve evitar e pontos em aberto",
        "items": [
          "**Não é para** quem quer um editor pronto sem configuração em Lua.",
          "**Modelos locais pequenos:** o autor avisa que muitas vezes erram a ferramenta ou param no meio.",
          "**Alguns modelos de prompt:** certos modelos locais exigem um ajuste para mensagens de sistema."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[ECA](/pt/power-local-llm/eca-review)",
            "Plataformas": "Mac, Win, Linux",
            "Preço / licença": "Free / Apache-2.0",
            "Principal diferença": "Servidor de código também para outros editores"
          },
          {
            "Aplicativo": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Plataformas": "Mac, Win, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Agente de código no terminal"
          },
          {
            "Aplicativo": "[Cline](/pt/power-local-llm/cline-review)",
            "Plataformas": "Mac, Win, Linux",
            "Preço / licença": "Free / Apache-2.0",
            "Principal diferença": "Extensão de agente para VS Code"
          },
          {
            "Aplicativo": "[DevoxxGenie](/pt/power-local-llm/devoxxgenie-review)",
            "Plataformas": "Mac, Win, Linux",
            "Preço / licença": "Free / MIT",
            "Principal diferença": "Plugin para as IDEs da JetBrains"
          }
        ],
        "note": "Escolha pelo editor que você usa."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O CodeCompanion.nvim é gratuito?",
            "a": "O plugin é Apache-2.0. Modelos na nuvem, agentes ou um plano do Copilot podem custar dinheiro."
          },
          {
            "q": "Funciona sem o GitHub Copilot?",
            "a": "Sim. Configure outro adaptador, como Ollama ou um provedor com chave de API."
          },
          {
            "q": "Ele altera arquivos sozinho?",
            "a": "Com ferramentas ativadas, sim, conforme o modo de aprovação escolhido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O CodeCompanion.nvim serve a usuários de Neovim que querem escolher o modelo e controlar as ferramentas. Antes do primeiro pedido, troque o padrão Copilot se for o caso, informe seu modelo local, confira a faixa de versões e fique no modo Ask até confiar na configuração."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — recursos, provedores e licença.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — versões e datas.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — requisitos e exemplos de instalação.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — adaptador padrão e primeiros passos.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — configuração do Ollama e limites.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — modos de aprovação e regras.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — adaptador padrão e ajustes de ferramentas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[ECA](/pt/power-local-llm/eca-review) — um servidor de código para vários editores.",
          "[OpenCode](/pt/power-local-llm/opencode-review) — um agente de código no terminal.",
          "[Cline](/pt/power-local-llm/cline-review) — um agente dentro do VS Code.",
          "[DevoxxGenie](/pt/power-local-llm/devoxxgenie-review) — um assistente nas IDEs da JetBrains.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "CodeCompanion.nvimレビュー：Codex対応",
    "seoTitle": "CodeCompanion.nvimレビュー：Codex対応",
    "intro": "CodeCompanion.nvimはOli Morris氏によるNeovim向けのAIコーディングプラグインで、ライセンスはApache-2.0です。[ドキュメントサイト](https://codecompanion.olimorris.dev)と[GitHub](https://github.com/olimorris/codecompanion.nvim)があります。本記事は2026年12月25日に確認したこれらの資料に基づきます。",
    "metaDescription": "CodeCompanion.nvimレビュー：Neovimでチャット、編集、エージェント。Claude Code、Codex、ローカルOllamaに対応。導入と既定設定。",
    "twitterDescription": "CodeCompanion.nvimレビュー：NeovimでCodexやローカルOllamaを利用。導入、アダプター設定、よくある間違い。",
    "audience": "モデルを自分で選びたく、初期設定と権限を先に知っておきたいNeovim利用者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CodeCompanion.nvim レビュー",
    "targetKeywords": [
      "CodeCompanion.nvim レビュー",
      "codecompanion neovim",
      "codecompanion ollama",
      "codecompanion 設定",
      "neovim ai プラグイン ローカルllm",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvimはNeovimにチャット、インライン編集、エージェントツールを追加し、ドキュメントによるとAgent Client Protocol経由のClaude CodeやCodexにも、ローカルのOllamaモデルにも対応します。**別のアダプターを設定するまで、チャットはGitHub Copilotを使います。",
    "quickAnswerTop": {
      "ja": {
        "question": "CodeCompanion.nvimはローカルモデルを使えますか？",
        "answer": "使えます。[ローカルモデルのガイド](https://codecompanion.olimorris.dev/guides/running-local-models)によると、Ollama用アダプターがあり、llama.cpp、LM Studio、vLLMはOpenAI互換アダプターで接続します。",
        "bullets": [
          "2026年12月22日公開のバージョン20.7.0。",
          "Neovim 0.12以降が必要。",
          "Apache-2.0。モデル提供元の料金は別の場合があります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "CodeCompanion.nvimをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "CodeCompanion.nvimとは？",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "CodeCompanion.nvimの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できること",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向かない人と未確認の点",
        "anchor": "limits"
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
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "出典",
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
            "text": "CodeCompanion.nvimは、エディタを言語モデルやコーディングエージェントにつなぐNeovimプラグインです。"
          },
          {
            "type": "plain-terms",
            "text": "Neovimのまま、コードについてモデルに質問したり、変更の提案や実行を任せたりできます。"
          }
        ],
        "items": [
          "開発者の説明：Neovim向けのAIコーディングアシスタント。",
          "クラウド各社とOllamaのアダプターに加え、Agent Client Protocol経由でClaude CodeやCodexなどのエージェントに対応。",
          "最新版：[20.7.0](https://github.com/olimorris/codecompanion.nvim/releases)。",
          "MCP対応、プロンプトライブラリ、ルール、スキル、コードレビュー画面。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトのドキュメントとコードに基づく内容で、実機テストはしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CodeCompanion.nvimをインストールする前に",
        "content": "**最初の依頼の前に、アダプター、モデル、バージョンを決めてください。**",
        "items": [
          "既定の接続先：変更しない限りチャットはGitHub Copilotを使います（[入門](https://codecompanion.olimorris.dev/getting-started)、[設定](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)）。ローカルにしたい用途ごとにアダプターを指定します。",
          "モデル指定：指定がないとOllamaアダプターが導入済みモデルから選び、[ガイド](https://codecompanion.olimorris.dev/guides/running-local-models)はその選択が予測できないとしています。",
          "バージョン指定：[インストール例](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md)は`^19.0.0`でしたが、最新版は20.7.0でした。[20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0)には互換性のない変更があるため、範囲を意識して選びます。",
          "権限：[Autoモード](https://codecompanion.olimorris.dev/guides/tool-approvals)では確認なしで編集が書き込まれ、YOLOモードはシェルコマンドを含む全ツールを実行します。",
          "サンドボックスではない：[同じガイド](https://codecompanion.olimorris.dev/guides/tool-approvals)によると、権限ルールはセキュリティ境界ではなく、外部エージェントには適用されません。"
        ],
        "note": "2026年12月25日に確認しました。更新が頻繁なため、最新のページを確認してください。"
      },
      "overview": {
        "id": "what-is",
        "title": "CodeCompanion.nvimとは？",
        "content": [
          "**CodeCompanion.nvimは、Neovim内にチャットバッファとインライン編集コマンドを追加します。** ファイル、選択範囲、診断結果をモデルに渡し、読み書きさせるときはツールを追加します。",
          "Askモードでは変更がdiffで表示され、コードレビュー画面で承認、取り消し、コメントができます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Neovimのプラグインマネージャーで導入し、Luaで設定します。**"
        ],
        "columns": [
          "項目",
          "入手先・手順"
        ],
        "rows": [
          {
            "項目": "プラグインマネージャー",
            "入手先・手順": "vim.pack、lazy.nvim、packerの例：[導入](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "項目": "ローカルモデル",
            "入手先・手順": "モデル取得済みの[Ollama](https://ollama.com)を起動"
          },
          {
            "項目": "設定の確認",
            "入手先・手順": "`:checkhealth codecompanion`を実行"
          },
          {
            "項目": "チャット開始",
            "入手先・手順": "`:CodeCompanionChat`を実行"
          },
          {
            "項目": "公式サイト",
            "入手先・手順": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "Neovimの設定を自分で編集している人向けです。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**プラグイン本体の条件は少なく、ローカルモデルには別途ハードウェアが必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Neovim",
            "情報源の記載": "0.12以降"
          },
          {
            "項目": "必要ツール",
            "情報源の記載": "curlとplenary.nvim"
          },
          {
            "項目": "任意",
            "情報源の記載": "Tree-sitterのyamlパーサー、ripgrep"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "OllamaかOpenAI互換サーバー"
          },
          {
            "項目": "エージェント作業",
            "情報源の記載": "開発者は20B以上を目安に"
          }
        ],
        "note": "ファイルやエージェントのツールには、ツール呼び出し対応モデルが必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "CodeCompanion.nvimの導入手順",
        "content": [
          "**手順はインストールと入門のページに沿っています。**"
        ],
        "numberedItems": [
          "Neovim 0.12以降、curl、plenary.nvimを確認します。",
          "vim.pack、lazy.nvim、packerで導入し、バージョン範囲を意識して選びます。",
          "`require(\"codecompanion\").setup()`を呼び、`chat`と`inline`のアダプターを設定します。",
          "`:checkhealth codecompanion`を実行します。",
          "`:CodeCompanionChat`でチャットを開き、`:CodeCompanionChat Add`で選択範囲を追加します。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**Ollamaは内蔵対応で、他のローカルサーバーはOpenAI互換アダプターを使います。**"
        ],
        "items": [
          "**Ollama：**両方の操作に指定します。例：`adapter = { name = \"ollama\", model = \"qwen3:8b\" }`。",
          "**llama.cpp、LM Studio、vLLM：**`openai_compatible`経由。",
          "**モデル切替：**チャットバッファで`ga`を押します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できること",
        "content": [
          "**各項目はドキュメントに基づきます。**"
        ],
        "items": [
          "**チャット：** 複数の会話、エディタのコンテキスト、スラッシュコマンド。",
          "**インライン編集：** 選択範囲を変更し、diffを承認または取り消し。",
          "**エージェント：** Agent Client ProtocolでClaude Code、Codex、OpenCodeなど。",
          "**ツールとMCP：** 承認付きの読み取り、編集、コマンド実行、MCPサーバー。",
          "**プロジェクトルール：** `CLAUDE.md`などを読み込み、スキルに対応。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**コードについて質問。**ファイル、選択範囲、診断情報を渡します。",
          "**その場で編集。**`:CodeCompanion`が選択範囲を変更し差分を示します。",
          "**エージェント実行。**チャットのアダプターを`claude_code`か`codex`にします。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**既定のまま使う。**アダプター未設定だとチャットはGitHub Copilotに送られます。",
          "**Ollamaのモデル未指定。**ガイドによると自動選択は予測できません。",
          "**古いバージョン指定。**導入例は`^19.0.0`でしたが、最新は20.7.0でした。",
          "**小型ローカルモデルでツール。**作者は、誤ったツールを呼んだり途中で止まったりしがちと注意しています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**端末の外に出る内容は、選んだアダプターとツールで決まります。** クラウドのアダプターやエージェントには、依頼に含まれるコードとメッセージが届きます。",
          "開発者によると、ローカルモデルならコードは手元に残り、APIキーも不要です（[ガイド](https://codecompanion.olimorris.dev/guides/running-local-models)）。Web検索やページ取得は外部サービスに接続します。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "向かない人と未確認の点",
        "items": [
          "**向かない人：** Lua設定なしで使える完成品エディタを求める場合。",
          "**小さなローカルモデル：** 開発者は、ツールの誤用や途中停止が多いと注意しています。",
          "**一部のテンプレート：** 一部モデルではシステムメッセージの回避策が必要です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[ECA](/ja/power-local-llm/eca-review)",
            "対応環境": "Mac, Win, Linux",
            "価格・ライセンス": "Free / Apache-2.0",
            "主な違い": "他のエディタでも使えるコーディングサーバー"
          },
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "対応環境": "Mac, Win, Linux",
            "価格・ライセンス": "Freemium / MIT",
            "主な違い": "ターミナルで動くコーディングエージェント"
          },
          {
            "アプリ": "[Cline](/ja/power-local-llm/cline-review)",
            "対応環境": "Mac, Win, Linux",
            "価格・ライセンス": "Free / Apache-2.0",
            "主な違い": "VS Code向けのエージェント拡張"
          },
          {
            "アプリ": "[DevoxxGenie](/ja/power-local-llm/devoxxgenie-review)",
            "対応環境": "Mac, Win, Linux",
            "価格・ライセンス": "Free / MIT",
            "主な違い": "JetBrains IDE向けプラグイン"
          }
        ],
        "note": "使うエディタで選んでください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "CodeCompanion.nvimは無料ですか？",
            "a": "プラグインはApache-2.0です。クラウドモデル、エージェント、Copilotの契約には費用がかかる場合があります。"
          },
          {
            "q": "GitHub Copilotなしで使えますか？",
            "a": "使えます。OllamaやAPIキーを使う別のアダプターを設定してください。"
          },
          {
            "q": "ファイルを自動で変更しますか？",
            "a": "ツールを有効にすると可能で、選んだ承認モードに従います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "CodeCompanion.nvimは、モデルを自分で選び、ツールを管理したいNeovim利用者に向きます。最初の依頼の前に、必要ならCopilotの既定を変更し、ローカルモデルを指定し、バージョン範囲を確認して、設定に慣れるまではAskモードを使ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — 機能、接続先、ライセンス。",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — バージョンと日付。",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — 必要環境と導入例。",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — 既定のアダプターと最初の手順。",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — Ollamaの設定と制限。",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — 承認モードと権限ルール。",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — 既定のアダプターとツール設定。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ECA](/ja/power-local-llm/eca-review) — 複数のエディタで使えるコーディングサーバー。",
          "[OpenCode](/ja/power-local-llm/opencode-review) — ターミナル向けコーディングエージェント。",
          "[Cline](/ja/power-local-llm/cline-review) — VS Code内で動くエージェント。",
          "[DevoxxGenie](/ja/power-local-llm/devoxxgenie-review) — JetBrains IDE内のアシスタント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ."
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
    "title": "CodeCompanion.nvim 评测：接入 Codex",
    "seoTitle": "CodeCompanion.nvim 评测：接入 Codex",
    "intro": "CodeCompanion.nvim 是 Oli Morris 开发的 Neovim AI 编程插件，采用 Apache-2.0 许可证，提供[文档网站](https://codecompanion.olimorris.dev)和 [GitHub 代码](https://github.com/olimorris/codecompanion.nvim)。",
    "metaDescription": "CodeCompanion.nvim 评测：Neovim 中的聊天、内联编辑与智能体，支持 Claude Code、Codex 或本地 Ollama。安装与默认设置。",
    "twitterDescription": "CodeCompanion.nvim 评测：在 Neovim 中运行 Codex 或本地 Ollama。安装、适配器设置与常见错误。",
    "audience": "希望自己选择模型，并想先了解默认设置和权限的 Neovim 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CodeCompanion.nvim 评测",
    "targetKeywords": [
      "CodeCompanion.nvim 评测",
      "codecompanion neovim",
      "codecompanion ollama",
      "codecompanion 配置",
      "neovim ai 插件 本地大模型",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvim 为 Neovim 带来聊天、内联编辑和智能体工具；据其文档，它既可通过 Agent Client Protocol 使用 Claude Code 或 Codex，也支持本地 Ollama 模型。**在你设置其他适配器前，聊天使用 GitHub Copilot。",
    "quickAnswerTop": {
      "zh": {
        "question": "CodeCompanion.nvim 能使用本地模型吗？",
        "answer": "可以。按照[本地模型指南](https://codecompanion.olimorris.dev/guides/running-local-models)，插件自带 Ollama 适配器，llama.cpp、LM Studio 和 vLLM 通过兼容 OpenAI 的适配器连接。",
        "bullets": [
          "20.7.0 版于 2026年12月22日发布。",
          "需要 Neovim 0.12 或更高版本。",
          "Apache-2.0；模型服务商可能另行收费。"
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
        "label": "安装 CodeCompanion.nvim 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "CodeCompanion.nvim 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "如何安装 CodeCompanion.nvim",
        "anchor": "setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "资料可以确认的内容",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "不适合谁，以及未解问题",
        "anchor": "limits"
      },
      {
        "label": "同类与替代方案",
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
        "label": "资料来源",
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
            "text": "CodeCompanion.nvim 是把编辑器连接到语言模型和编程代理的 Neovim 插件。"
          },
          {
            "type": "plain-terms",
            "text": "你继续在 Neovim 里工作，向模型询问代码问题，或让它提出并执行修改。"
          }
        ],
        "items": [
          "作者的描述：Neovim 的 AI 编程助手。",
          "提供云端服务商与 Ollama 适配器，并通过 Agent Client Protocol 接入 Claude Code、Codex 等代理。",
          "最新版本：[20.7.0](https://github.com/olimorris/codecompanion.nvim/releases)。",
          "支持 MCP、提示词库、规则、技能和代码审查视图。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目文档和代码，未做实际测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 CodeCompanion.nvim 之前",
        "content": "**发出第一个请求前，先确定适配器、模型和版本。**",
        "items": [
          "默认服务：不修改时聊天使用 GitHub Copilot（[入门](https://codecompanion.olimorris.dev/getting-started)、[配置](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)）。需要本地运行的用途请逐项设置适配器。",
          "指定模型：不指定时 Ollama 适配器会从已安装模型中挑选，[指南](https://codecompanion.olimorris.dev/guides/running-local-models)称结果不可预测。",
          "版本写法：[安装示例](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md)写的是 `^19.0.0`，而最新版是 20.7.0。[20.0.0 版](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0)列有不兼容变更，请有意识地选择版本范围。",
          "权限：[Auto 模式](https://codecompanion.olimorris.dev/guides/tool-approvals)下修改不经确认直接写入，YOLO 模式会运行所有工具，包括 shell 命令。",
          "并非沙箱：[同一指南](https://codecompanion.olimorris.dev/guides/tool-approvals)称权限规则不是安全边界，且不适用于外部代理。"
        ],
        "note": "查阅日期为 2026年12月25日。版本更新频繁，请查看最新页面。"
      },
      "overview": {
        "id": "what-is",
        "title": "CodeCompanion.nvim 是什么？",
        "content": [
          "**CodeCompanion.nvim 在 Neovim 中提供聊天缓冲区和行内编辑命令。** 你可以把文件、选区或诊断信息交给模型，需要它读写时再添加工具。",
          "Ask 模式下修改以 diff 显示，代码审查视图可接受、撤销或评论改动。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过 Neovim 插件管理器安装，用 Lua 配置。**"
        ],
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "插件管理器",
            "获取方法": "vim.pack、lazy.nvim、packer 示例：[安装](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "项目": "本地模型",
            "获取方法": "运行 [Ollama](https://ollama.com) 并拉取模型"
          },
          {
            "项目": "检查配置",
            "获取方法": "运行 `:checkhealth codecompanion`"
          },
          {
            "项目": "开始聊天",
            "获取方法": "运行 `:CodeCompanionChat`"
          },
          {
            "项目": "官网",
            "获取方法": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "适合本来就自己编辑 Neovim 配置的人。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**插件本身要求不高，本地模型另有硬件需求。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "Neovim",
            "资料说明": "0.12 或更高"
          },
          {
            "项目": "工具",
            "资料说明": "curl 和 plenary.nvim"
          },
          {
            "项目": "可选",
            "资料说明": "Tree-sitter yaml 解析器、ripgrep"
          },
          {
            "项目": "本地模型",
            "资料说明": "Ollama 或兼容 OpenAI 的服务器"
          },
          {
            "项目": "代理任务",
            "资料说明": "作者建议 200 亿参数及以上"
          }
        ],
        "note": "使用文件和代理工具时，模型需支持工具调用。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 CodeCompanion.nvim",
        "content": [
          "**步骤依据安装与入门页面。**"
        ],
        "numberedItems": [
          "确认有 Neovim 0.12 或更新、curl 和 plenary.nvim。",
          "用 vim.pack、lazy.nvim 或 packer 安装，并有意识地选择版本范围。",
          "调用 `require(\"codecompanion\").setup()`，为 `chat` 和 `inline` 设置适配器。",
          "运行 `:checkhealth codecompanion`。",
          "用 `:CodeCompanionChat` 打开聊天，用 `:CodeCompanionChat Add` 添加选区。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**内置 Ollama；其他本地服务器走 OpenAI 兼容适配器。**"
        ],
        "items": [
          "**Ollama：**两种交互都设置，例如 `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`。",
          "**llama.cpp、LM Studio、vLLM：**通过 `openai_compatible`。",
          "**切换模型：**在聊天缓冲区按 `ga`。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料可以确认的内容",
        "content": [
          "**各项均来自文档。**"
        ],
        "items": [
          "**聊天：** 可同时开多个会话，支持编辑器上下文和斜杠命令。",
          "**行内编辑：** 修改选区后接受或撤销 diff。",
          "**代理：** 通过 Agent Client Protocol 使用 Claude Code、Codex、OpenCode 等。",
          "**工具与 MCP：** 经批准后读取、编辑、运行命令，并支持 MCP 服务器。",
          "**项目规则：** 读取 `CLAUDE.md` 等规则文件，支持技能。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**就代码提问。**在聊天中附上文件、选区或诊断信息。",
          "**原地编辑。**`:CodeCompanion` 修改选区并显示差异。",
          "**运行智能体。**把聊天适配器指向 `claude_code` 或 `codex`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**沿用默认。**不设置适配器时聊天会发往 GitHub Copilot。",
          "**未指定 Ollama 模型。**指南称自动选择不可预测。",
          "**旧版本限定。**安装代码片段写的是 `^19.0.0`，而最新版本是 20.7.0。",
          "**小型本地模型配工具。**作者提醒常调用错误工具或中途停止。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**哪些内容离开本机，取决于所选适配器和工具。** 云端适配器或代理会收到请求中的代码和消息。",
          "作者称本地模型让代码留在本机，也不需要 API 密钥（[指南](https://codecompanion.olimorris.dev/guides/running-local-models)）。网页搜索和抓取会访问外部服务。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "不适合谁，以及未解问题",
        "items": [
          "**不适合**想要免 Lua 配置、开箱即用编辑器的人。",
          "**小型本地模型：** 作者提醒它们常选错工具或中途停止。",
          "**部分对话模板：** 个别本地模型加入工具后需要处理系统消息。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[ECA](/zh/power-local-llm/eca-review)",
            "平台": "Mac, Win, Linux",
            "价格 / 许可证": "Free / Apache-2.0",
            "主要区别": "也支持其他编辑器的编程服务器"
          },
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "平台": "Mac, Win, Linux",
            "价格 / 许可证": "Freemium / MIT",
            "主要区别": "终端编程代理"
          },
          {
            "应用": "[Cline](/zh/power-local-llm/cline-review)",
            "平台": "Mac, Win, Linux",
            "价格 / 许可证": "Free / Apache-2.0",
            "主要区别": "VS Code 的代理扩展"
          },
          {
            "应用": "[DevoxxGenie](/zh/power-local-llm/devoxxgenie-review)",
            "平台": "Mac, Win, Linux",
            "价格 / 许可证": "Free / MIT",
            "主要区别": "面向 JetBrains IDE 的插件"
          }
        ],
        "note": "请按所用编辑器选择。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "CodeCompanion.nvim 免费吗？",
            "a": "插件采用 Apache-2.0。云端模型、代理或 Copilot 订阅可能收费。"
          },
          {
            "q": "没有 GitHub Copilot 能用吗？",
            "a": "可以。改用其他适配器，例如 Ollama 或带 API 密钥的服务商。"
          },
          {
            "q": "它会自己修改文件吗？",
            "a": "启用工具后可以，具体取决于所选审批模式。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "CodeCompanion.nvim 适合想自己选模型并掌控工具的 Neovim 用户。首次请求前，按需改掉 Copilot 默认项，指定本地模型，确认版本范围，并在熟悉配置前保持 Ask 模式。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — 功能、服务商和许可证。",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — 版本与日期。",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — 运行要求与安装示例。",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — 默认适配器与入门步骤。",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — Ollama 设置与限制。",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — 审批模式与权限规则。",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — 默认适配器与工具设置。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ECA](/zh/power-local-llm/eca-review) — 支持多种编辑器的编程服务器。",
          "[OpenCode](/zh/power-local-llm/opencode-review) — 终端编程代理。",
          "[Cline](/zh/power-local-llm/cline-review) — VS Code 中的代理。",
          "[DevoxxGenie](/zh/power-local-llm/devoxxgenie-review) — JetBrains IDE 中的助手。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录."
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
    "title": "مراجعة CodeCompanion.nvim: Codex وOllama داخل Neovim",
    "seoTitle": "مراجعة CodeCompanion.nvim: Codex وOllama داخل Neovim",
    "intro": "CodeCompanion.nvim إضافة برمجة بالذكاء الاصطناعي لمحرر Neovim من Oli Morris برخصة Apache-2.0، ولها [موقع توثيق](https://codecompanion.olimorris.dev) وشيفرة على [GitHub](https://github.com/olimorris/codecompanion.nvim).",
    "metaDescription": "مراجعة CodeCompanion.nvim: دردشة وتحرير ووكلاء في Neovim مع Claude Code أو Codex أو نموذج Ollama محلي. الإعداد والافتراضيات.",
    "twitterDescription": "مراجعة CodeCompanion.nvim: شغّل Codex أو نموذج Ollama محليًا داخل Neovim. التثبيت وإعداد المحولات والأخطاء الشائعة.",
    "audience": "مستخدمو Neovim الذين يريدون اختيار النموذج ومعرفة الإعدادات الافتراضية والصلاحيات أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة CodeCompanion.nvim",
    "targetKeywords": [
      "مراجعة CodeCompanion.nvim",
      "codecompanion neovim",
      "codecompanion ollama",
      "إعداد codecompanion",
      "إضافة neovim للذكاء الاصطناعي المحلي",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**يضيف CodeCompanion.nvim الدردشة والتحرير المباشر وأدوات الوكلاء إلى Neovim، ويعمل بحسب وثائقه مع Claude Code أو Codex عبر Agent Client Protocol ومع نماذج Ollama المحلية.** وتستخدم الدردشة GitHub Copilot إلى أن تختار محولًا آخر.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تستطيع CodeCompanion.nvim استخدام نموذج محلي؟",
        "answer": "نعم. تتضمن موصِّلًا لـ Ollama، وتتصل llama.cpp وLM Studio وvLLM عبر موصِّل متوافق مع OpenAI، وفق [دليل النماذج المحلية](https://codecompanion.olimorris.dev/guides/running-local-models).",
        "bullets": [
          "الإصدار 20.7.0 المنشور في 22 ديسمبر 2026.",
          "تتطلب Neovim 0.12 أو أحدث.",
          "رخصة Apache-2.0؛ وقد يفرض مزودو النماذج رسومًا منفصلة."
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
        "label": "قبل تثبيت CodeCompanion.nvim",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو CodeCompanion.nvim؟",
        "anchor": "what-is"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "طريقة إعداد CodeCompanion.nvim",
        "anchor": "setup"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن لا يناسب، ونقاط مفتوحة",
        "anchor": "limits"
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
            "text": "CodeCompanion.nvim إضافة لمحرر Neovim تصله بالنماذج اللغوية ووكلاء البرمجة."
          },
          {
            "type": "plain-terms",
            "text": "تبقى في Neovim وتسأل نموذجًا عن شيفرتك، أو تتركه يقترح التعديلات وينفذها."
          }
        ],
        "items": [
          "وصف المطور: مساعد برمجة بالذكاء الاصطناعي لمحرر Neovim.",
          "موصِّلات للمزودين السحابيين وOllama، ووكلاء مثل Claude Code وCodex عبر Agent Client Protocol.",
          "أحدث إصدار: [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "دعم MCP ومكتبة مطالبات وقواعد ومهارات وعرض لمراجعة الشيفرة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى وثائق المشروع وشيفرته؛ ولم يُختبر عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت CodeCompanion.nvim",
        "content": "**حدّد الموصِّل والنموذج والإصدار قبل أول طلب.**",
        "items": [
          "المزود الافتراضي: تستخدم المحادثة GitHub Copilot ما لم تغيّره ([البدء](https://codecompanion.olimorris.dev/getting-started)، [الإعدادات](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). اضبط الموصِّل لكل استخدام تريده محليًا.",
          "سمِّ النموذج: من دون ذلك يختار موصِّل Ollama نموذجًا مثبتًا، ويقول [الدليل](https://codecompanion.olimorris.dev/guides/running-local-models) إن الاختيار غير متوقع.",
          "الإصدار: ذكرت [أمثلة التثبيت](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md) `^19.0.0` بينما كان أحدث إصدار 20.7.0. يذكر [الإصدار 20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0) تغييرات غير متوافقة، فاختر النطاق عن قصد.",
          "الصلاحيات: في [وضع Auto](https://codecompanion.olimorris.dev/guides/tool-approvals) تُكتب التعديلات دون تأكيد، ويشغّل وضع YOLO كل الأدوات بما فيها أوامر الصدفة.",
          "ليست بيئة معزولة: يقول [الدليل نفسه](https://codecompanion.olimorris.dev/guides/tool-approvals) إن قواعد الصلاحيات ليست حدًا أمنيًا ولا تسري على الوكلاء الخارجيين."
        ],
        "note": "قُرئت في 25 ديسمبر 2026. تصدر الإصدارات كثيرًا، فراجع الصفحات الحالية."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو CodeCompanion.nvim؟",
        "content": [
          "**تضع CodeCompanion.nvim نافذة محادثة وأمرًا للتعديل المباشر داخل Neovim.** تشارك ملفًا أو تحديدًا أو رسائل التشخيص، وتضيف الأدوات حين يلزم القراءة أو التعديل.",
          "في وضع Ask تظهر التعديلات على شكل فروق، ويتيح عرض المراجعة قبولها أو التراجع عنها أو التعليق عليها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليه",
        "content": [
          "**تُثبَّت بمدير إضافات Neovim وتُضبط بلغة Lua.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "مدير الإضافات",
            "طريقة الحصول": "أمثلة لـ vim.pack وlazy.nvim وpacker: [التثبيت](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "الخيار": "نموذج محلي",
            "طريقة الحصول": "[Ollama](https://ollama.com) قيد التشغيل مع نموذج منزَّل"
          },
          {
            "الخيار": "فحص الإعداد",
            "طريقة الحصول": "شغّل `:checkhealth codecompanion`"
          },
          {
            "الخيار": "بدء محادثة",
            "طريقة الحصول": "شغّل `:CodeCompanionChat`"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "تناسب من يعدّلون إعدادات Neovim بأنفسهم."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**متطلبات الإضافة قليلة، أما النموذج المحلي فله متطلبات عتاد خاصة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Neovim",
            "ما تقوله المصادر": "0.12 أو أحدث"
          },
          {
            "البند": "الأدوات",
            "ما تقوله المصادر": "curl وplenary.nvim"
          },
          {
            "البند": "اختياري",
            "ما تقوله المصادر": "محلل yaml من Tree-sitter وripgrep"
          },
          {
            "البند": "نموذج محلي",
            "ما تقوله المصادر": "Ollama أو خادم متوافق مع OpenAI"
          },
          {
            "البند": "مهام الوكيل",
            "ما تقوله المصادر": "ينصح المطور بـ 20B معامل فأكثر"
          }
        ],
        "note": "يجب أن يدعم النموذج استدعاء الأدوات لاستخدام أدوات الملفات والوكيل."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد CodeCompanion.nvim",
        "content": [
          "**الخطوات من صفحتي التثبيت والبدء.**"
        ],
        "numberedItems": [
          "تأكد من وجود Neovim 0.12 أو أحدث وcurl وplenary.nvim.",
          "ثبّت عبر vim.pack أو lazy.nvim أو packer واختر نطاق الإصدارات بعناية.",
          "استدعِ `require(\"codecompanion\").setup()` وحدد المحول لكل من `chat` و`inline`.",
          "شغّل `:checkhealth codecompanion`.",
          "افتح دردشة بـ `:CodeCompanionChat` وأضف تحديدًا بـ `:CodeCompanionChat Add`."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**Ollama مدمج؛ والخوادم المحلية الأخرى تستخدم المحول المتوافق مع OpenAI.**"
        ],
        "items": [
          "**Ollama:** اضبط التفاعلين، مثلًا `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp وLM Studio وvLLM:** عبر `openai_compatible`.",
          "**تبديل النموذج:** اضغط `ga` في مخزن الدردشة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "content": [
          "**كل بند مأخوذ من الوثائق.**"
        ],
        "items": [
          "**المحادثة:** عدة محادثات مع سياق المحرر وأوامر الشرطة المائلة.",
          "**التعديل المباشر:** غيّر تحديدًا ثم اقبل الفروق أو تراجع عنها.",
          "**الوكلاء:** Claude Code وCodex وOpenCode وغيرها عبر Agent Client Protocol.",
          "**الأدوات وMCP:** القراءة والتعديل وتشغيل الأوامر بموافقة، مع خوادم MCP.",
          "**قواعد المشروع:** تقرأ ملفات مثل `CLAUDE.md` وتدعم المهارات."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**اسأل عن الشيفرة.** شارك ملفًا أو تحديدًا أو تشخيصات.",
          "**حرّر في مكانه.** يغيّر `:CodeCompanion` التحديد ويعرض الفرق.",
          "**شغّل وكيلًا.** وجّه محول الدردشة إلى `claude_code` أو `codex`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ترك الافتراضي.** دون إعداد محول تذهب الدردشة إلى GitHub Copilot.",
          "**عدم تسمية نموذج Ollama.** يقول الدليل إن الاختيار التلقائي غير متوقع.",
          "**تقييد بإصدار قديم.** كانت مقاطع التثبيت تذكر `^19.0.0` بينما أحدث إصدار 20.7.0.",
          "**نماذج محلية صغيرة مع أدوات.** يحذّر المطوّر من أنها كثيرًا ما تستدعي أداة خاطئة أو تتوقف."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**ما يغادر جهازك يعتمد على الموصِّل والأدوات التي تختارها.** يتلقى الموصِّل السحابي أو الوكيل الشيفرة والرسائل الواردة في الطلب.",
          "يقول المطور إن النموذج المحلي يبقي شيفرتك على جهازك ولا يحتاج مفتاح API ([الدليل](https://codecompanion.olimorris.dev/guides/running-local-models)). أما البحث في الويب وجلب الصفحات فيتصلان بخدمات خارجية."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "لمن لا يناسب، ونقاط مفتوحة",
        "items": [
          "**لا تناسب** من يريد محررًا جاهزًا دون إعداد بلغة Lua.",
          "**النماذج المحلية الصغيرة:** ينبه المطور إلى أنها كثيرًا ما تختار أداة خاطئة أو تتوقف.",
          "**بعض القوالب:** تحتاج نماذج محلية معينة إلى حل بديل لرسائل النظام."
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
            "التطبيق": "[ECA](/ar/power-local-llm/eca-review)",
            "المنصات": "Mac, Win, Linux",
            "السعر / الترخيص": "Free / Apache-2.0",
            "الفرق الرئيسي": "خادم برمجة يعمل مع محررات أخرى أيضًا"
          },
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "المنصات": "Mac, Win, Linux",
            "السعر / الترخيص": "Freemium / MIT",
            "الفرق الرئيسي": "وكيل برمجة في الطرفية"
          },
          {
            "التطبيق": "[Cline](/ar/power-local-llm/cline-review)",
            "المنصات": "Mac, Win, Linux",
            "السعر / الترخيص": "Free / Apache-2.0",
            "الفرق الرئيسي": "إضافة وكيل لمحرر VS Code"
          },
          {
            "التطبيق": "[DevoxxGenie](/ar/power-local-llm/devoxxgenie-review)",
            "المنصات": "Mac, Win, Linux",
            "السعر / الترخيص": "Free / MIT",
            "الفرق الرئيسي": "إضافة لبيئات JetBrains"
          }
        ],
        "note": "اختر حسب المحرر الذي تستخدمه."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل CodeCompanion.nvim مجانية؟",
            "a": "الإضافة برخصة Apache-2.0. قد تكلّف النماذج السحابية أو الوكلاء أو اشتراك Copilot مالًا."
          },
          {
            "q": "هل تعمل دون GitHub Copilot؟",
            "a": "نعم. اضبط موصِّلًا آخر مثل Ollama أو مزودًا بمفتاح API."
          },
          {
            "q": "هل تعدّل الملفات بنفسها؟",
            "a": "يمكنها ذلك عند تفعيل الأدوات، وفق وضع الموافقة الذي تختاره."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب CodeCompanion.nvim مستخدمي Neovim الذين يريدون اختيار النموذج والتحكم في الأدوات. قبل أول طلب، غيّر إعداد Copilot الافتراضي عند الحاجة، وسمِّ نموذجك المحلي، وتحقق من نطاق الإصدار، وابقَ في وضع Ask حتى تثق بالإعداد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — الميزات والمزودون والترخيص.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — الإصدارات وتواريخها.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — المتطلبات وأمثلة التثبيت.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — الموصِّل الافتراضي والخطوات الأولى.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — إعداد Ollama وحدوده.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — أوضاع الموافقة وقواعد الصلاحيات.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — الموصِّل الافتراضي وإعدادات الأدوات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[ECA](/ar/power-local-llm/eca-review) — خادم برمجة لعدة محررات.",
          "[OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة في الطرفية.",
          "[Cline](/ar/power-local-llm/cline-review) — وكيل داخل VS Code.",
          "[DevoxxGenie](/ar/power-local-llm/devoxxgenie-review) — مساعد داخل بيئات JetBrains.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "CodeCompanion.nvim 리뷰: Codex·Ollama",
    "seoTitle": "CodeCompanion.nvim 리뷰: Codex·Ollama",
    "intro": "CodeCompanion.nvim은 Oli Morris가 만든 Neovim용 AI 코딩 플러그인으로, 라이선스는 Apache-2.0입니다. [문서 사이트](https://codecompanion.olimorris.dev)와 [GitHub 코드](https://github.com/olimorris/codecompanion.nvim)가 있습니다.",
    "metaDescription": "CodeCompanion.nvim 리뷰: Neovim의 채팅, 인라인 편집, 에이전트. Claude Code, Codex, 로컬 Ollama 지원. 설치와 기본값.",
    "twitterDescription": "CodeCompanion.nvim 리뷰: Neovim에서 Codex나 로컬 Ollama 사용. 설치, 어댑터 설정, 흔한 실수.",
    "audience": "모델을 직접 고르고 싶고 기본값과 권한을 먼저 알고 싶은 Neovim 사용자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CodeCompanion.nvim 리뷰",
    "targetKeywords": [
      "CodeCompanion.nvim 리뷰",
      "codecompanion neovim",
      "codecompanion ollama",
      "codecompanion 설정",
      "neovim ai 플러그인 로컬 llm",
      "codecompanion vs avante",
      "codecompanion mcp"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**CodeCompanion.nvim은 Neovim에 채팅, 인라인 편집, 에이전트 도구를 더하며, 문서에 따르면 Agent Client Protocol로 Claude Code나 Codex를, 로컬로는 Ollama 모델을 사용할 수 있습니다.** 다른 어댑터를 설정하기 전까지 채팅은 GitHub Copilot을 사용합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "CodeCompanion.nvim에서 로컬 모델을 쓸 수 있습니까?",
        "answer": "가능합니다. [로컬 모델 안내](https://codecompanion.olimorris.dev/guides/running-local-models)에 따르면 Ollama 어댑터가 포함되어 있고, llama.cpp, LM Studio, vLLM은 OpenAI 호환 어댑터로 연결합니다.",
        "bullets": [
          "2026년 12월 22일에 공개된 20.7.0 버전.",
          "Neovim 0.12 이상이 필요합니다.",
          "Apache-2.0이며 모델 제공업체 요금은 별도일 수 있습니다."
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
        "label": "CodeCompanion.nvim 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "CodeCompanion.nvim란 무엇입니까?",
        "anchor": "what-is"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "시스템 요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "CodeCompanion.nvim 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "자료에서 확인되는 내용",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "맞지 않는 사용자와 미확인 사항",
        "anchor": "limits"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
            "text": "CodeCompanion.nvim은 편집기를 언어 모델과 코딩 에이전트에 연결하는 Neovim 플러그인입니다."
          },
          {
            "type": "plain-terms",
            "text": "Neovim을 그대로 쓰면서 모델에게 코드를 묻거나, 수정 제안과 적용을 맡길 수 있습니다."
          }
        ],
        "items": [
          "개발자 설명: Neovim용 AI 코딩 도우미.",
          "클라우드 제공업체와 Ollama 어댑터, Agent Client Protocol을 통한 Claude Code·Codex 등의 에이전트.",
          "최신 릴리스: [20.7.0](https://github.com/olimorris/codecompanion.nvim/releases).",
          "MCP 지원, 프롬프트 라이브러리, 규칙, 스킬, 코드 리뷰 화면."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 문서와 코드를 바탕으로 하며 직접 테스트하지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CodeCompanion.nvim 설치 전에",
        "content": "**첫 요청 전에 어댑터, 모델, 버전을 정하세요.**",
        "items": [
          "기본 제공업체: 바꾸지 않으면 채팅은 GitHub Copilot을 씁니다([시작하기](https://codecompanion.olimorris.dev/getting-started), [설정](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua)). 로컬로 쓸 용도마다 어댑터를 지정하세요.",
          "모델 지정: 지정하지 않으면 Ollama 어댑터가 설치된 모델 중에서 고르며, [안내](https://codecompanion.olimorris.dev/guides/running-local-models)는 그 선택을 예측할 수 없다고 합니다.",
          "버전 지정: [설치 예시](https://github.com/olimorris/codecompanion.nvim/blob/main/doc/installation.md)는 `^19.0.0`이었지만 최신 릴리스는 20.7.0이었습니다. [20.0.0](https://github.com/olimorris/codecompanion.nvim/releases/tag/v20.0.0)에는 호환되지 않는 변경이 있으니 범위를 의식해서 고르세요.",
          "권한: [Auto 모드](https://codecompanion.olimorris.dev/guides/tool-approvals)에서는 확인 없이 편집이 저장되고, YOLO 모드는 셸 명령을 포함한 모든 도구를 실행합니다.",
          "샌드박스가 아닙니다: [같은 안내](https://codecompanion.olimorris.dev/guides/tool-approvals)에 따르면 권한 규칙은 보안 경계가 아니며 외부 에이전트에는 적용되지 않습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 릴리스가 잦으므로 최신 페이지를 확인하세요."
      },
      "overview": {
        "id": "what-is",
        "title": "CodeCompanion.nvim란 무엇입니까?",
        "content": [
          "**CodeCompanion.nvim은 Neovim 안에 채팅 버퍼와 인라인 편집 명령을 제공합니다.** 파일, 선택 영역, 진단 정보를 모델에 전달하고, 읽거나 고치게 할 때 도구를 추가합니다.",
          "Ask 모드에서는 변경 내용이 diff로 표시되며, 코드 리뷰 화면에서 승인, 되돌리기, 댓글이 가능합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Neovim 플러그인 관리자로 설치하고 Lua로 설정합니다.**"
        ],
        "columns": [
          "옵션",
          "받는 방법"
        ],
        "rows": [
          {
            "옵션": "플러그인 관리자",
            "받는 방법": "vim.pack, lazy.nvim, packer 예시: [설치](https://codecompanion.olimorris.dev/installation)"
          },
          {
            "옵션": "로컬 모델",
            "받는 방법": "모델을 받은 [Ollama](https://ollama.com) 실행"
          },
          {
            "옵션": "설정 확인",
            "받는 방법": "`:checkhealth codecompanion` 실행"
          },
          {
            "옵션": "채팅 시작",
            "받는 방법": "`:CodeCompanionChat` 실행"
          },
          {
            "옵션": "웹사이트",
            "받는 방법": "[codecompanion.olimorris.dev](https://codecompanion.olimorris.dev)"
          }
        ],
        "note": "이미 Neovim 설정을 직접 편집하는 사람에게 맞습니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "시스템 요구 사항",
        "content": [
          "**플러그인 요구 사항은 적지만 로컬 모델에는 별도의 하드웨어가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "Neovim",
            "자료의 설명": "0.12 이상"
          },
          {
            "항목": "도구",
            "자료의 설명": "curl과 plenary.nvim"
          },
          {
            "항목": "선택",
            "자료의 설명": "Tree-sitter yaml 파서, ripgrep"
          },
          {
            "항목": "로컬 모델",
            "자료의 설명": "Ollama 또는 OpenAI 호환 서버"
          },
          {
            "항목": "에이전트 작업",
            "자료의 설명": "개발자는 20B 이상을 권장"
          }
        ],
        "note": "파일·에이전트 도구를 쓰려면 모델이 도구 호출을 지원해야 합니다."
      },
      "setup": {
        "id": "setup",
        "title": "CodeCompanion.nvim 설치 방법",
        "content": [
          "**단계는 설치 및 시작 문서를 따릅니다.**"
        ],
        "numberedItems": [
          "Neovim 0.12 이상, curl, plenary.nvim을 확인합니다.",
          "vim.pack, lazy.nvim, packer로 설치하고 버전 범위를 신중히 고릅니다.",
          "`require(\"codecompanion\").setup()`을 호출하고 `chat`과 `inline`의 어댑터를 설정합니다.",
          "`:checkhealth codecompanion`을 실행합니다.",
          "`:CodeCompanionChat`으로 채팅을 열고 `:CodeCompanionChat Add`로 선택 영역을 추가합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**Ollama는 내장되어 있고, 다른 로컬 서버는 OpenAI 호환 어댑터를 씁니다.**"
        ],
        "items": [
          "**Ollama:** 두 상호작용 모두 설정합니다. 예: `adapter = { name = \"ollama\", model = \"qwen3:8b\" }`.",
          "**llama.cpp, LM Studio, vLLM:** `openai_compatible` 사용.",
          "**모델 전환:** 채팅 버퍼에서 `ga`를 누릅니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 확인되는 내용",
        "content": [
          "**각 항목은 문서에서 가져왔습니다.**"
        ],
        "items": [
          "**채팅:** 여러 대화, 편집기 컨텍스트, 슬래시 명령.",
          "**인라인 편집:** 선택 영역을 바꾸고 diff를 승인하거나 취소.",
          "**에이전트:** Agent Client Protocol로 Claude Code, Codex, OpenCode 등.",
          "**도구와 MCP:** 승인 후 읽기, 편집, 명령 실행, MCP 서버.",
          "**프로젝트 규칙:** `CLAUDE.md` 같은 규칙 파일을 읽고 스킬을 지원."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**코드 질문.** 파일, 선택 영역, 진단을 채팅에 공유합니다.",
          "**제자리 편집.** `:CodeCompanion`이 선택 영역을 바꾸고 diff를 보여 줍니다.",
          "**에이전트 실행.** 채팅 어댑터를 `claude_code`나 `codex`로 지정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**기본값 그대로.** 어댑터를 설정하지 않으면 채팅이 GitHub Copilot으로 갑니다.",
          "**Ollama 모델 미지정.** 가이드에 따르면 자동 선택은 예측할 수 없습니다.",
          "**오래된 버전 고정.** 설치 예시는 `^19.0.0`이었지만 최신 릴리스는 20.7.0이었습니다.",
          "**작은 로컬 모델과 도구.** 개발자는 잘못된 도구를 호출하거나 중간에 멈추는 경우가 많다고 경고합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**컴퓨터 밖으로 나가는 내용은 고른 어댑터와 도구에 달려 있습니다.** 클라우드 어댑터나 에이전트는 요청에 담긴 코드와 메시지를 받습니다.",
          "개발자에 따르면 로컬 모델은 코드를 내 컴퓨터에 남기며 API 키가 필요 없습니다([안내](https://codecompanion.olimorris.dev/guides/running-local-models)). 웹 검색과 페이지 가져오기는 외부 서비스에 접속합니다."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "맞지 않는 사용자와 미확인 사항",
        "items": [
          "**맞지 않는 경우:** Lua 설정 없이 바로 쓰는 편집기를 원하는 사람.",
          "**작은 로컬 모델:** 개발자는 잘못된 도구를 부르거나 중간에 멈추는 일이 잦다고 경고합니다.",
          "**일부 템플릿:** 몇몇 로컬 모델은 시스템 메시지 우회 설정이 필요합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[ECA](/ko/power-local-llm/eca-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "Free / Apache-2.0",
            "주요 차이": "다른 편집기도 지원하는 코딩 서버"
          },
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "Freemium / MIT",
            "주요 차이": "터미널 코딩 에이전트"
          },
          {
            "앱": "[Cline](/ko/power-local-llm/cline-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "Free / Apache-2.0",
            "주요 차이": "VS Code용 에이전트 확장"
          },
          {
            "앱": "[DevoxxGenie](/ko/power-local-llm/devoxxgenie-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "Free / MIT",
            "주요 차이": "JetBrains IDE용 플러그인"
          }
        ],
        "note": "쓰는 편집기에 따라 고르세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "CodeCompanion.nvim은 무료입니까?",
            "a": "플러그인은 Apache-2.0입니다. 클라우드 모델, 에이전트, Copilot 요금제는 비용이 들 수 있습니다."
          },
          {
            "q": "GitHub Copilot 없이 쓸 수 있습니까?",
            "a": "네. Ollama나 API 키를 쓰는 제공업체 등 다른 어댑터를 설정하세요."
          },
          {
            "q": "파일을 스스로 고칠 수 있습니까?",
            "a": "도구를 켜면 가능하며, 선택한 승인 모드를 따릅니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "CodeCompanion.nvim은 모델을 직접 고르고 도구를 통제하려는 Neovim 사용자에게 맞습니다. 첫 요청 전에 필요하면 Copilot 기본값을 바꾸고, 로컬 모델을 지정하고, 버전 범위를 확인한 뒤 설정이 익숙해질 때까지 Ask 모드를 유지하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[CodeCompanion.nvim repository and README](https://github.com/olimorris/codecompanion.nvim) — 기능, 제공업체, 라이선스.",
          "[Releases](https://github.com/olimorris/codecompanion.nvim/releases) — 버전과 날짜.",
          "[Installation guide](https://codecompanion.olimorris.dev/installation) — 요구 사항과 설치 예시.",
          "[Getting started](https://codecompanion.olimorris.dev/getting-started) — 기본 어댑터와 첫 단계.",
          "[Running local models](https://codecompanion.olimorris.dev/guides/running-local-models) — Ollama 설정과 제한.",
          "[Controlling tool approvals](https://codecompanion.olimorris.dev/guides/tool-approvals) — 승인 모드와 권한 규칙.",
          "[Default configuration in the source code](https://github.com/olimorris/codecompanion.nvim/blob/main/lua/codecompanion/config.lua) — 기본 어댑터와 도구 설정."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ECA](/ko/power-local-llm/eca-review) — 여러 편집기를 위한 코딩 서버.",
          "[OpenCode](/ko/power-local-llm/opencode-review) — 터미널 코딩 에이전트.",
          "[Cline](/ko/power-local-llm/cline-review) — VS Code 안의 에이전트.",
          "[DevoxxGenie](/ko/power-local-llm/devoxxgenie-review) — JetBrains IDE 안의 도우미.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  }
}
