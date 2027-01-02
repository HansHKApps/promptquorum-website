// Synthadoc Review: Local Mode Needs a GPU, Default Is Cloud
// Slug: synthadoc-review
// Companion to: atomic-review, basic-memory-review, open-notebook-review
// Sources (all read 2026-12-25, no hands-on testing): axoviq.com/resources/synthadoc (product page), axoviq.com/privacy and axoviq.com/company,
// GitHub axoviq-ai/synthadoc (README, release v1.6.0 of 2026-12-22, LICENSE AGPL-3.0, open issues 679-681), PyPI synthadoc 1.6.0 (2026-12-22).
// HQ: privacy policy says the company is based in Toronto, Canada (no imprint page exists: /imprint, /impressum, /terms are 404). No founder badge.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://axoviq.com/resources/synthadoc",
    nugget: {
      angle: "a wiki from your documents with source-line citations",
      fact: "Per the README, Synthadoc puts a file-and-line citation on each claim and offers an on-demand check that the cited lines support it.",
      sourceUrl: "https://github.com/axoviq-ai/synthadoc#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc Review: Turn Documents Into a Cited Wiki",
    seoTitle: "Synthadoc Review: Turn Documents Into a Cited Wiki",
    intro: "Synthadoc is a [self-hosted LLM wiki engine](https://axoviq.com/resources/synthadoc) from Axoviq Technologies Inc. that compiles your documents into a linked Markdown wiki with a citation to the source lines behind claims. Version [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) was released on 30 December 2026 under the AGPL-3.0 licence.",
    metaDescription: "Synthadoc review: turn PDFs, Office files and web pages into a linked Markdown wiki with source-line citations, using cloud models or local Ollama.",
    twitterDescription: "Turn your documents into a linked Markdown wiki with source-line citations. Self-hosted, AGPL-3.0, with cloud or Ollama models.",
    audience: "People who want to turn their own documents into a cited wiki and need to know about models, hardware and data.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "synthadoc review",
    targetKeywords: [
      "synthadoc review",
      "synthadoc",
      "synthadoc install",
      "synthadoc ollama",
      "llm wiki",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadoc turns your PDFs, Office files and web pages into a linked Markdown wiki that cites the source lines behind its claims.** Its [README](https://github.com/axoviq-ai/synthadoc#readme) uses the Gemini Flash cloud model by default; you can run it with local Ollama, and the README says that local model needs a GPU.",
    quickAnswerTop: {
      en: {
        question: "Do your documents stay on your computer with Synthadoc?",
        answer: "The wiki is plain Markdown on your disk, but the text of your sources and questions goes to the model provider you configure. The [README](https://github.com/axoviq-ai/synthadoc#readme) names Gemini Flash as the default and says nothing else is cloud-dependent; choose Ollama to keep that step local.",
        bullets: [
          "Every claim carries a citation to a source line.",
          "Reads PDF, Word, PowerPoint, spreadsheets, web pages, images and video.",
          "AGPL-3.0 licence; version 1.6.1 dates from 30 December 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Synthadoc",
        anchor: "before-you-install"
      },
      {
        label: "What Is Synthadoc?",
        anchor: "what-is-synthadoc"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Synthadoc",
        anchor: "setup-guide"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadoc turns your documents into a linked Markdown wiki and cites the source lines behind each claim."
          },
          {
            type: "plain-terms",
            text: "You install it with pip or Docker, pick a language model, add documents and ask questions in a web page, the terminal or Obsidian."
          }
        ],
        items: [
          "Maintenance: version 1.6.1 was released on 30 December 2026.",
          "Models: Gemini, Groq, Anthropic, OpenAI, DeepSeek, MiniMax, Qwen, Kimi or Ollama, plus the Claude Code and Opencode command-line tools.",
          "Setup: Python 3.11 or newer, or a Docker image; a terminal is required.",
          "Interfaces: command line, web page, Obsidian plugin and an MCP server."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not installed, run or benchmarked Synthadoc; statements come from the maker’s own pages and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Synthadoc",
        content: "**Before you install it, decide which model provider may read your documents and whether your hardware can run a local model.**",
        items: [
          "Model choice: the [README](https://github.com/axoviq-ai/synthadoc#readme) defaults to the Gemini Flash cloud model, and for Ollama it says the local model needs a GPU.",
          "Speed and open issues: the README measured about 15 minutes for one query on an i7 laptop without a GPU. Release 1.6.1 closed [issues 679 to 681](https://github.com/axoviq-ai/synthadoc/issues) on staged pages and re-ingested sources; [issue 692](https://github.com/axoviq-ai/synthadoc/issues/692), open when read, says restore --force can overwrite a wiki while its server runs.",
          "Be careful: sign-in is off by default, so keep the port on 127.0.0.1 as the README’s Docker command does; the AGPL-3.0 licence applies, so read it before you use Synthadoc in a company.",
          "Alternatives: [Atomic](/power-local-llm/atomic-review) for a note app with tagging, [Basic Memory](/power-local-llm/basic-memory-review) for Markdown memory over MCP, [Open Notebook](/power-local-llm/open-notebook-review) for a self-hosted notebook."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "What Is Synthadoc?",
        content: [
          "**Synthadoc is a knowledge compiler: instead of searching document chunks when you ask, a language model writes and cross-links wiki pages when you add a source.** According to the [README](https://github.com/axoviq-ai/synthadoc#readme), it flags contradictions and orphan pages, logs every ingest and cost event in an audit database and stores the result as plain Markdown that Obsidian or any editor can open.",
          "It comes from Axoviq Technologies Inc., which describes itself as an agentic AI company. The README labels version 1.6.1 Community Edition and describes no paid edition."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Synthadoc installs from the command line with pip or as a Docker image; the README names no installer file.** Read the README steps before you run them."
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "pip",
            "How to get it": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/), Python 3.11 or newer"
          },
          {
            Option: "Docker",
            "How to get it": "Image chenp/synthadoc for amd64 and arm64 on Docker Hub"
          },
          {
            Option: "Obsidian",
            "How to get it": "Plugin bundled in the package and added to new wikis"
          },
          {
            Option: "Price",
            "How to get it": "The software is free; model providers bill their own use"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub repository](https://github.com/axoviq-ai/synthadoc), AGPL-3.0"
          },
          {
            Option: "Website",
            "How to get it": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "After installing, the README creates a wiki with synthadoc install and starts the engine with synthadoc serve, which listens on localhost port 7070. The semantic-search add-on downloads a local embedding model of about 65 MB once, according to the product page."
      },
      setup: {
        id: "setup-guide",
        title: "How to Set Up Synthadoc",
        content: [
          "**Install the package, try the demo wiki, then build your own, following the [README](https://github.com/axoviq-ai/synthadoc#readme).**"
        ],
        numberedItems: [
          "Install with `pip install \"synthadoc[vectors]\"` (Python 3.11 or newer), or use the Docker image.",
          "Create the demo wiki with `synthadoc install history-of-computing --target ~/wikis --demo`; browsing it needs no API key.",
          "Start it with `synthadoc serve -w history-of-computing`; it listens on localhost port 7070 by default.",
          "Set an API key, or point `[agents]` in the wiki's `.synthadoc/config.toml` at Ollama, and restart.",
          "Create your own wiki with `synthadoc install my-wiki --target ~/wikis --domain \"your topic\"`.",
          "Put files in `raw_sources/`, run `synthadoc ingest raw_sources/ --batch`, then `synthadoc lint run` and ask with `synthadoc query`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**Synthadoc itself needs Python or a container runtime; a local model sets the hardware bar.**"
        ],
        items: [
          "**Software:** Python 3.11 or newer for pip; Docker Engine, Docker Desktop, Apple container or WSL containers for the image (amd64 and arm64).",
          "**Cloud models:** the README says wiki queries run fine with a cloud provider without a GPU.",
          "**Local models:** the README says the Ollama model needs a GPU; the [guide](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) adds that Ollama uses Metal only on Apple Silicon Macs."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        content: [
          "**Ollama is a supported provider and needs no API key.**"
        ],
        items: [
          "**Setting:** choose Ollama in the wiki's config file; the README also suggests turning model thinking off.",
          "**Apple Silicon:** the [guide](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) estimates one to three minutes per query; it is the maker's estimate, not a measurement.",
          "**Search:** the optional semantic-search add-on downloads a local embedding model of about 65 MB once, per the product page."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The README describes these features.**"
        ],
        items: [
          "**Inputs.** PDF, spreadsheets, PowerPoint, web pages, images, videos, Word files, text files and AI session transcripts.",
          "**Citations.** A file-and-line marker on each claim, plus an on-demand check that the cited lines support it.",
          "**Maintenance.** Nine workflows for contradictions, orphan pages and broken citations; each previews a change and waits for your confirmation.",
          "**Search.** Keyword search with optional semantic search; the README says Chinese, Japanese and Korean text stays on keyword search.",
          "**Interfaces.** Command line, web page, Obsidian plugin, REST API and a 12-tool MCP server.",
          "**Team use.** Version 1.6.0 adds opt-in sign-in with four roles, API keys and HTTPS.",
          "**New in 1.6.1.** A beta Python client SDK for a shared server, and a --refresh option that rebuilds pages from a changed web source for review ([release notes](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**These examples come from the project's documentation and are not a test result.**"
        ],
        items: [
          "**Ask a question:** `synthadoc query \"What does the report say about pricing?\"` answers with citations.",
          "**Add a web page:** `synthadoc ingest \"https://example.com/report\"`.",
          "**Keep it current:** add `--refresh` to rebuild pages from a changed URL, then approve them in the Review tab.",
          "**Use it from Claude or other tools:** connect the built-in MCP server."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The README says your data stays on your machine except for the calls to the language model you choose.** With a cloud provider such as the default Gemini Flash, the text of your sources and your questions go to that provider; with Ollama, which the README says runs locally, they stay on your computer.",
          "Request traces are written to a file on your machine, and the README says sending them to a backend is not supported yet. The Axoviq [privacy policy](https://axoviq.com/privacy) covers the website and report forms and does not say whether the software sends telemetry."
        ],
        callouts: [
          {
            type: "note",
            text: "This describes the documentation as read on 1 January 2027."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting review by default.** Template installs stage new pages; other installs write straight into the wiki until you turn review on.",
          "**Restoring over a running wiki.** Stop the server before `restore --force` ([issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**Opening the port without sign-in.** Accounts exist only after you set the enforce option; keep the server on localhost until then.",
          "**Putting API keys on the command line.** The Docker steps put them in a `.env` file ([Docker guide](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**Running a local model without a GPU.** Answers can take many minutes; use a GPU or a cloud model."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Atomic](/power-local-llm/atomic-review)",
            Platforms: "Mac, Windows, Linux, iPhone, self-hosted",
            "Price / license": "Freemium / MIT",
            "Key difference": "Open-source knowledge base that tags and links Markdown notes"
          },
          {
            App: "[Basic Memory](/power-local-llm/basic-memory-review)",
            Platforms: "Mac, Windows, Linux, Web",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Keeps an assistant’s memory as Markdown files, served over MCP"
          },
          {
            App: "[Open Notebook](/power-local-llm/open-notebook-review)",
            Platforms: "Mac, Windows, Linux via Docker",
            "Price / license": "Free / MIT",
            "Key difference": "Self-hosted research notebook with cited answers"
          }
        ],
        note: "Check current platforms and licence terms on each project’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Synthadoc free?",
            a: "The software is free to install under AGPL-3.0, and cloud providers charge for their own use. The README reports about 4 cents to ingest 17 pages with a small cloud model, a figure the maker measured."
          },
          {
            q: "Does it work with Obsidian?",
            a: "Yes, according to the README: the plugin is bundled and installed into new wikis, and the wiki is a folder of Markdown files that Obsidian can open."
          },
          {
            q: "Can a team share one wiki?",
            a: "From version 1.6.0, yes: sign-in with four roles, API keys and HTTPS are opt-in. Until you set the enforce option, no accounts exist."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Synthadoc suits a person comfortable with a terminal who keeps many documents and wants a cited wiki with an audit log, maintenance workflows and many model providers. Decide on the model first: the default sends source text to a cloud provider, and local Ollama needs a graphics processor. Keep sign-in or a localhost-only port in place, and check the telemetry question with the maker if it matters to you."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Synthadoc product page](https://axoviq.com/resources/synthadoc) — description and install options, checked 25 December 2026.",
          "[GitHub README](https://github.com/axoviq-ai/synthadoc#readme), read 1 January 2027 — features, model defaults, Ollama note and Docker steps.",
          "[Release v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1), 30 December 2026.",
          "[Quick-start guide](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — Ollama without a GPU.",
          "[GitHub issues](https://github.com/axoviq-ai/synthadoc/issues) — issues 679 to 681 (closed) and 692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — package page.",
          "[Axoviq privacy policy](https://axoviq.com/privacy) — company location and scope of the policy."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Atomic Review](/power-local-llm/atomic-review) — an open-source knowledge base.",
          "[Basic Memory Review](/power-local-llm/basic-memory-review) — Markdown memory over MCP.",
          "[Open Notebook Review](/power-local-llm/open-notebook-review) — a self-hosted notebook.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Synthadoc Review: Turn Documents Into a Cited Wiki",
      description: "Synthadoc review: turn PDFs, Office files and web pages into a linked Markdown wiki with source-line citations, using cloud models or local Ollama.",
      url: "https://www.promptquorum.com/power-local-llm/synthadoc-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "People who want a cited, self-maintaining Markdown wiki built from their own documents"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Synthadoc",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Windows, macOS, Linux",
          softwareVersion: "1.6.0",
          url: "https://axoviq.com/resources/synthadoc"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/synthadoc-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Synthadoc Review",
          item: "https://www.promptquorum.com/power-local-llm/synthadoc-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc Rezension: Wiki mit Quellen aus Ihren Dokumenten",
    seoTitle: "Synthadoc Rezension: Wiki mit Quellen aus Ihren Dokumenten",
    intro: "Synthadoc ist eine [selbst gehostete LLM-Wiki-Engine](https://axoviq.com/resources/synthadoc) von Axoviq Technologies Inc., die Ihre Dokumente zu einem verlinkten Markdown-Wiki mit Verweisen auf die Quellzeilen verarbeitet. Version [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) erschien am 30. Dezember 2026 unter der Lizenz AGPL-3.0.",
    metaDescription: "Synthadoc Rezension: PDFs, Office-Dateien und Webseiten werden zum verlinkten Markdown-Wiki mit Quellzeilen, mit Cloud-Modellen oder lokalem Ollama.",
    twitterDescription: "Aus Dokumenten wird ein verlinktes Markdown-Wiki mit Quellzeilen. Selbst gehostet, AGPL-3.0, mit Cloud- oder Ollama-Modellen.",
    audience: "Wer aus eigenen Dokumenten ein Wiki mit Quellenangaben machen und Modelle, Hardware und Datenfluss kennen will.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "synthadoc rezension",
    targetKeywords: [
      "synthadoc rezension",
      "synthadoc",
      "synthadoc installieren",
      "synthadoc ollama",
      "llm wiki",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadoc macht aus Ihren PDFs, Office-Dateien und Webseiten ein verlinktes Markdown-Wiki, das die Quellzeilen zu seinen Aussagen nennt.** Laut [README](https://github.com/axoviq-ai/synthadoc#readme) ist standardmäßig das Cloud-Modell Gemini Flash eingestellt; mit lokalem Ollama läuft es ebenfalls, doch dafür braucht das Modell laut README eine GPU.",
    quickAnswerTop: {
      de: {
        question: "Bleiben Ihre Dokumente mit Synthadoc auf Ihrem Computer?",
        answer: "Das Wiki besteht aus Markdown-Dateien auf Ihrer Festplatte, doch der Text Ihrer Quellen und Fragen geht an den eingestellten Modellanbieter. Die [README](https://github.com/axoviq-ai/synthadoc#readme) nennt Gemini Flash als Standard und sonst keine Cloud-Abhängigkeit; wählen Sie Ollama, damit dieser Schritt lokal bleibt.",
        bullets: [
          "Jede Aussage trägt eine Quellenangabe mit Zeile.",
          "Liest PDF, Word, PowerPoint, Tabellen, Webseiten, Bilder und Video.",
          "Lizenz AGPL-3.0; Version 1.6.1 stammt vom 30. Dezember 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Synthadoc installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Synthadoc?",
        anchor: "what-is-synthadoc"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Synthadoc einrichten",
        anchor: "setup-guide"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadoc macht aus Ihren Dokumenten ein verlinktes Markdown-Wiki und nennt zu jeder Aussage die Quellzeilen."
          },
          {
            type: "plain-terms",
            text: "Sie installieren es mit pip oder Docker, wählen ein Sprachmodell, fügen Dokumente hinzu und fragen im Browser, im Terminal oder in Obsidian."
          }
        ],
        items: [
          "Pflege: Version 1.6.1 erschien am 30. Dezember 2026.",
          "Modelle: Gemini, Groq, Anthropic, OpenAI, DeepSeek, MiniMax, Qwen, Kimi oder Ollama, dazu die Kommandozeilenwerkzeuge Claude Code und Opencode.",
          "Einrichtung: Python 3.11 oder neuer oder ein Docker-Image; ein Terminal ist nötig.",
          "Oberflächen: Kommandozeile, Webseite, Obsidian-Plugin und ein MCP-Server."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Synthadoc nicht installiert, ausgeführt oder gemessen; die Aussagen stammen von den eigenen Seiten und dem Repository der Hersteller."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Synthadoc installieren",
        content: "**Klären Sie vor der Installation, welcher Modellanbieter Ihre Dokumente lesen darf und ob Ihre Hardware ein lokales Modell trägt.**",
        items: [
          "Modellwahl: Die [README](https://github.com/axoviq-ai/synthadoc#readme) nutzt standardmäßig das Cloud-Modell Gemini Flash und sagt zu Ollama, das lokale Modell brauche eine GPU.",
          "Tempo und offene Punkte: Die README maß etwa 15 Minuten für eine Anfrage auf einem i7-Laptop ohne GPU. Version 1.6.1 hat die [Issues 679 bis 681](https://github.com/axoviq-ai/synthadoc/issues) zu vorgemerkten Seiten und neu eingelesenen Quellen geschlossen; das beim Lesen offene [Issue 692](https://github.com/axoviq-ai/synthadoc/issues/692) meldet, dass restore --force ein Wiki bei laufendem Server überschreiben kann.",
          "Vorsicht: Die Anmeldung ist standardmäßig aus, halten Sie den Port also wie der Docker-Befehl der README auf 127.0.0.1; es gilt die Lizenz AGPL-3.0, lesen Sie sie vor dem Einsatz im Unternehmen.",
          "Alternativen: [Atomic](/de/power-local-llm/atomic-review) als Notiz-App mit Verschlagwortung, [Basic Memory](/de/power-local-llm/basic-memory-review) für Markdown-Gedächtnis über MCP, [Open Notebook](/de/power-local-llm/open-notebook-review) als selbst gehostetes Notizbuch."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "Was ist Synthadoc?",
        content: [
          "**Synthadoc ist ein Wissenskompilierer: Statt beim Fragen Dokumentabschnitte zu suchen, schreibt und verknüpft ein Sprachmodell Wiki-Seiten, sobald Sie eine Quelle hinzufügen.** Laut [README](https://github.com/axoviq-ai/synthadoc#readme) markiert es Widersprüche und verwaiste Seiten, protokolliert jeden Import und jede Kostenbuchung in einer Audit-Datenbank und speichert das Ergebnis als Markdown, das Obsidian oder jeder Editor öffnet.",
          "Es stammt von Axoviq Technologies Inc., die sich als Unternehmen für agentische KI beschreibt. Die README bezeichnet Version 1.6.1 als Community Edition und beschreibt keine kostenpflichtige Edition."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Synthadoc wird über die Kommandozeile mit pip oder als Docker-Image installiert; die README nennt keine Installationsdatei.** Lesen Sie die Schritte der README, bevor Sie sie ausführen."
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "pip",
            "So erhalten Sie es": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/), Python 3.11 oder neuer"
          },
          {
            Option: "Docker",
            "So erhalten Sie es": "Image chenp/synthadoc für amd64 und arm64 auf Docker Hub"
          },
          {
            Option: "Obsidian",
            "So erhalten Sie es": "Plugin im Paket enthalten und in neue Wikis eingebaut"
          },
          {
            Option: "Preis",
            "So erhalten Sie es": "Die Software ist kostenlos; Modellanbieter berechnen ihre Nutzung selbst"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[GitHub-Repository](https://github.com/axoviq-ai/synthadoc), AGPL-3.0"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "Nach der Installation legt die README mit synthadoc install ein Wiki an und startet die Engine mit synthadoc serve, die auf localhost Port 7070 lauscht. Die Zusatzfunktion für semantische Suche lädt laut Produktseite einmalig ein lokales Embedding-Modell von etwa 65 MB."
      },
      setup: {
        id: "setup-guide",
        title: "Synthadoc einrichten",
        content: [
          "**Paket installieren, das Demo-Wiki ausprobieren und dann ein eigenes anlegen, wie in der [README](https://github.com/axoviq-ai/synthadoc#readme) beschrieben.**"
        ],
        numberedItems: [
          "Installieren Sie mit `pip install \"synthadoc[vectors]\"` (Python 3.11 oder neuer) oder nutzen Sie das Docker-Image.",
          "Legen Sie das Demo-Wiki an: `synthadoc install history-of-computing --target ~/wikis --demo`; zum Durchsehen braucht es keinen API-Schlüssel.",
          "Starten Sie es mit `synthadoc serve -w history-of-computing`; standardmäßig lauscht es auf localhost, Port 7070.",
          "Setzen Sie einen API-Schlüssel oder stellen Sie `[agents]` in `.synthadoc/config.toml` auf Ollama um und starten neu.",
          "Legen Sie ein eigenes Wiki an: `synthadoc install my-wiki --target ~/wikis --domain \"Ihr Thema\"`.",
          "Dateien in `raw_sources/` legen, `synthadoc ingest raw_sources/ --batch` und `synthadoc lint run` ausführen, dann mit `synthadoc query` fragen."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**Synthadoc selbst braucht Python oder eine Container-Laufzeit; erst ein lokales Modell setzt die Hardware-Latte.**"
        ],
        items: [
          "**Software:** Python 3.11 oder neuer für pip; Docker Engine, Docker Desktop, Apple container oder WSL-Container für das Image (amd64 und arm64).",
          "**Cloud-Modelle:** Laut README laufen Wiki-Anfragen mit Cloud-Anbieter gut ohne GPU.",
          "**Lokale Modelle:** Laut README braucht das Ollama-Modell eine GPU; laut [Anleitung](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) nutzt Ollama Metal nur auf Macs mit Apple Silicon."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Ollama ist ein unterstützter Anbieter und braucht keinen API-Schlüssel.**"
        ],
        items: [
          "**Einstellung:** Ollama in der Konfigurationsdatei des Wikis wählen; die README rät außerdem, das „Thinking“ des Modells abzuschalten.",
          "**Apple Silicon:** Die [Anleitung](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) schätzt ein bis drei Minuten pro Anfrage; das ist eine Schätzung des Herstellers, keine Messung.",
          "**Suche:** Die optionale semantische Suche lädt laut Produktseite einmalig ein lokales Embedding-Modell von etwa 65 MB."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen beschreibt die README.**"
        ],
        items: [
          "**Eingaben.** PDF, Tabellen, PowerPoint, Webseiten, Bilder, Videos, Word-Dateien, Textdateien und KI-Sitzungsprotokolle.",
          "**Quellenangaben.** Eine Datei-und-Zeilen-Markierung bei jeder Aussage und eine Prüfung auf Abruf, ob die genannten Zeilen sie stützen.",
          "**Pflege.** Neun Abläufe für Widersprüche, verwaiste Seiten und defekte Zitate; jeder zeigt die Änderung vorab und wartet auf Ihre Bestätigung.",
          "**Suche.** Stichwortsuche mit optionaler semantischer Suche; laut README bleiben chinesische, japanische und koreanische Texte bei der Stichwortsuche.",
          "**Oberflächen.** Kommandozeile, Webseite, Obsidian-Plugin, REST-API und ein MCP-Server mit 12 Werkzeugen.",
          "**Teamnutzung.** Version 1.6.0 bringt eine zuschaltbare Anmeldung mit vier Rollen, API-Schlüssel und HTTPS.",
          "**Neu in 1.6.1.** Ein Python-Client-SDK (Beta) für einen gemeinsamen Server und die Option --refresh, die Seiten aus einer geänderten Webquelle zur Prüfung neu erstellt ([Versionshinweise](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Die Beispiele stammen aus der Projektdokumentation und sind kein Testergebnis.**"
        ],
        items: [
          "**Fragen:** `synthadoc query \"Was sagt der Bericht zu Preisen?\"` antwortet mit Quellenangaben.",
          "**Webseite hinzufügen:** `synthadoc ingest \"https://example.com/report\"`.",
          "**Aktuell halten:** mit `--refresh` Seiten aus geänderter URL neu erstellen und im Review-Tab freigeben.",
          "**Aus Claude und anderen Werkzeugen:** den eingebauten MCP-Server verbinden."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut README bleiben Ihre Daten auf Ihrem Rechner, abgesehen von den Aufrufen an das gewählte Sprachmodell.** Bei einem Cloud-Anbieter wie dem Standard Gemini Flash gehen der Text Ihrer Quellen und Ihre Fragen an diesen Anbieter; mit Ollama, das laut README lokal läuft, bleiben sie auf Ihrem Computer.",
          "Anfrage-Traces werden in eine Datei auf Ihrem Rechner geschrieben; laut README wird das Senden an ein Backend noch nicht unterstützt. Die [Datenschutzerklärung](https://axoviq.com/privacy) von Axoviq gilt für die Website und Meldeformulare und sagt nicht, ob die Software Telemetrie sendet."
        ],
        callouts: [
          {
            type: "note",
            text: "Das beschreibt die Dokumentation mit Stand vom 1. Januar 2027."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Eine Prüfung als Standard erwarten.** Installationen aus Vorlagen merken neue Seiten vor, andere schreiben direkt ins Wiki, bis Sie die Prüfung einschalten.",
          "**Über ein laufendes Wiki zurücksichern.** Vor `restore --force` den Server stoppen ([Issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**Den Port ohne Anmeldung öffnen.** Konten gibt es erst nach der Enforce-Option; bis dahin auf localhost lassen.",
          "**API-Schlüssel in die Kommandozeile schreiben.** Die Docker-Schritte legen sie in eine `.env`-Datei ([Docker-Anleitung](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**Lokales Modell ohne GPU betreiben.** Antworten können viele Minuten dauern; GPU oder Cloud-Modell nutzen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Atomic](/de/power-local-llm/atomic-review)",
            Plattformen: "Mac, Windows, Linux, iPhone, selbst gehostet",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Quelloffene Wissensbasis, die Markdown-Notizen verschlagwortet und verknüpft"
          },
          {
            App: "[Basic Memory](/de/power-local-llm/basic-memory-review)",
            Plattformen: "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Hält das Gedächtnis eines Assistenten als Markdown-Dateien, bereitgestellt über MCP"
          },
          {
            App: "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            Plattformen: "Mac, Windows, Linux über Docker",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Selbst gehostetes Recherche-Notizbuch mit Quellenangaben"
          }
        ],
        note: "Prüfen Sie aktuelle Plattformen und Lizenzbedingungen jeweils auf der Seite des Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Synthadoc kostenlos?",
            a: "Die Software ist unter AGPL-3.0 kostenlos installierbar, Cloud-Anbieter berechnen ihre eigene Nutzung. Die README nennt etwa 4 Cent für den Import von 17 Seiten mit einem kleinen Cloud-Modell, eine vom Hersteller gemessene Zahl."
          },
          {
            q: "Funktioniert es mit Obsidian?",
            a: "Ja, laut README: Das Plugin ist enthalten und wird in neue Wikis eingebaut, und das Wiki ist ein Ordner mit Markdown-Dateien, den Obsidian öffnen kann."
          },
          {
            q: "Kann ein Team ein Wiki teilen?",
            a: "Ab Version 1.6.0 ja: Anmeldung mit vier Rollen, API-Schlüssel und HTTPS sind zuschaltbar. Solange Sie die Option enforce nicht setzen, gibt es keine Konten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Synthadoc passt zu Menschen, die mit dem Terminal vertraut sind, viele Dokumente haben und ein Wiki mit Quellenangaben, Audit-Protokoll, Pflege-Abläufen und vielen Modellanbietern wollen. Entscheiden Sie zuerst über das Modell: Die Voreinstellung sendet Quelltext an einen Cloud-Anbieter, lokales Ollama braucht einen Grafikprozessor. Lassen Sie die Anmeldung an oder den Port auf localhost, und klären Sie die Telemetriefrage mit dem Hersteller, wenn sie Ihnen wichtig ist."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Synthadoc-Produktseite](https://axoviq.com/resources/synthadoc) — Beschreibung und Installation, geprüft am 25. Dezember 2026.",
          "[GitHub-README](https://github.com/axoviq-ai/synthadoc#readme), gelesen am 1. Januar 2027 — Funktionen, Modellvorgaben, Ollama-Hinweis und Docker-Schritte.",
          "[Release v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1), 30. Dezember 2026.",
          "[Quick-Start-Anleitung](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — Ollama ohne GPU.",
          "[GitHub-Issues](https://github.com/axoviq-ai/synthadoc/issues) — Issues 679 bis 681 (geschlossen) und 692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — Paketseite.",
          "[Datenschutzerklärung von Axoviq](https://axoviq.com/privacy) — Firmensitz und Geltungsbereich."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Atomic Rezension](/de/power-local-llm/atomic-review) — eine quelloffene Wissensbasis.",
          "[Basic Memory Rezension](/de/power-local-llm/basic-memory-review) — Markdown-Gedächtnis über MCP.",
          "[Open Notebook Rezension](/de/power-local-llm/open-notebook-review) — ein selbst gehostetes Notizbuch.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc Reseña: tus documentos en una wiki con citas",
    seoTitle: "Synthadoc Reseña: tus documentos en una wiki con citas",
    intro: "Synthadoc es un [motor de wiki con LLM autoalojado](https://axoviq.com/resources/synthadoc) de Axoviq Technologies Inc. que compila tus documentos en una wiki Markdown enlazada, con referencias a las líneas de la fuente. La versión [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) salió el 30 de diciembre de 2026 con licencia AGPL-3.0.",
    metaDescription: "Reseña de Synthadoc: PDF, archivos Office y páginas web se convierten en una wiki Markdown enlazada que cita las líneas fuente, con nube u Ollama.",
    twitterDescription: "Tus documentos, en una wiki Markdown enlazada que cita las líneas fuente. Autoalojada, AGPL-3.0, con nube u Ollama.",
    audience: "Quienes quieren convertir sus documentos en una wiki con citas y conocer modelos, hardware y flujo de datos.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña synthadoc",
    targetKeywords: [
      "reseña synthadoc",
      "synthadoc",
      "instalar synthadoc",
      "synthadoc ollama",
      "wiki con llm",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadoc convierte tus PDF, archivos de Office y páginas web en una wiki Markdown enlazada que cita las líneas fuente de sus afirmaciones.** El [README](https://github.com/axoviq-ai/synthadoc#readme) usa por defecto el modelo en la nube Gemini Flash; también puede funcionar con Ollama en local, y el README dice que ese modelo local necesita GPU.",
    quickAnswerTop: {
      es: {
        question: "¿Se quedan tus documentos en tu ordenador con Synthadoc?",
        answer: "La wiki son archivos Markdown en tu disco, pero el texto de tus fuentes y preguntas va al proveedor de modelos que configures. El [README](https://github.com/axoviq-ai/synthadoc#readme) nombra Gemini Flash como predeterminado y no indica otra dependencia de la nube; elige Ollama para que ese paso siga siendo local.",
        bullets: [
          "Cada afirmación lleva una cita a una línea de la fuente.",
          "Lee PDF, Word, PowerPoint, hojas de cálculo, páginas web, imágenes y vídeo.",
          "Licencia AGPL-3.0; la versión 1.6.1 es del 30 de diciembre de 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Synthadoc",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Synthadoc?",
        anchor: "what-is-synthadoc"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Synthadoc",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadoc convierte tus documentos en una wiki Markdown enlazada y cita las líneas de origen de cada afirmación."
          },
          {
            type: "plain-terms",
            text: "Lo instalas con pip o Docker, eliges un modelo de lenguaje, añades documentos y preguntas en una página web, en el terminal o en Obsidian."
          }
        ],
        items: [
          "Mantenimiento: la versión 1.6.1 salió el 30 de diciembre de 2026.",
          "Modelos: Gemini, Groq, Anthropic, OpenAI, DeepSeek, MiniMax, Qwen, Kimi u Ollama, más las herramientas de línea de comandos Claude Code y Opencode.",
          "Instalación: Python 3.11 o superior, o una imagen de Docker; hace falta un terminal.",
          "Interfaces: línea de comandos, página web, complemento de Obsidian y un servidor MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha instalado, ejecutado ni medido Synthadoc; las afirmaciones proceden de las páginas y el repositorio de sus creadores."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Synthadoc",
        content: "**Antes de instalarlo, decide qué proveedor de modelos puede leer tus documentos y si tu equipo puede ejecutar un modelo local.**",
        items: [
          "Elección de modelo: el [README](https://github.com/axoviq-ai/synthadoc#readme) usa por defecto el modelo en la nube Gemini Flash y dice que el modelo local de Ollama necesita GPU.",
          "Velocidad y puntos abiertos: el README midió unos 15 minutos por consulta en un portátil i7 sin GPU. La versión 1.6.1 cerró las [issues 679 a 681](https://github.com/axoviq-ai/synthadoc/issues) sobre páginas en espera y fuentes reimportadas; la [issue 692](https://github.com/axoviq-ai/synthadoc/issues/692), abierta al leerla, indica que restore --force puede sobrescribir una wiki con su servidor en marcha.",
          "Precaución: el inicio de sesión viene desactivado, así que mantén el puerto en 127.0.0.1 como hace el comando de Docker del README; se aplica la licencia AGPL-3.0, léela antes de usar Synthadoc en una empresa.",
          "Alternativas: [Atomic](/es/power-local-llm/atomic-review) como app de notas con etiquetado, [Basic Memory](/es/power-local-llm/basic-memory-review) para memoria en Markdown por MCP, [Open Notebook](/es/power-local-llm/open-notebook-review) como cuaderno autoalojado."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "¿Qué es Synthadoc?",
        content: [
          "**Synthadoc es un compilador de conocimiento: en lugar de buscar fragmentos de documentos al preguntar, un modelo de lenguaje escribe y enlaza páginas wiki cuando añades una fuente.** Según el [README](https://github.com/axoviq-ai/synthadoc#readme), señala contradicciones y páginas huérfanas, registra cada ingesta y cada coste en una base de auditoría y guarda el resultado como Markdown que Obsidian o cualquier editor puede abrir.",
          "Procede de Axoviq Technologies Inc., que se describe como una empresa de IA agéntica. El README etiqueta la versión 1.6.1 como Community Edition y no describe ninguna edición de pago."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Synthadoc se instala desde la línea de comandos con pip o como imagen de Docker; el README no menciona ningún archivo instalador.** Lee los pasos del README antes de ejecutarlos."
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "pip",
            "Cómo obtenerlo": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/), Python 3.11 o superior"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "Imagen chenp/synthadoc para amd64 y arm64 en Docker Hub"
          },
          {
            "Opción": "Obsidian",
            "Cómo obtenerlo": "Complemento incluido en el paquete y añadido a las wikis nuevas"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "El software es gratuito; los proveedores de modelos cobran su propio uso"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[Repositorio de GitHub](https://github.com/axoviq-ai/synthadoc), AGPL-3.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "Tras instalarlo, el README crea una wiki con synthadoc install y arranca el motor con synthadoc serve, que escucha en localhost, puerto 7070. Según la página del producto, el complemento de búsqueda semántica descarga una sola vez un modelo de embeddings local de unos 65 MB."
      },
      setup: {
        id: "setup-guide",
        title: "Cómo configurar Synthadoc",
        content: [
          "**Instala el paquete, prueba la wiki de demostración y crea la tuya, como indica el [README](https://github.com/axoviq-ai/synthadoc#readme).**"
        ],
        numberedItems: [
          "Instala con `pip install \"synthadoc[vectors]\"` (Python 3.11 o superior) o usa la imagen Docker.",
          "Crea la wiki de demostración con `synthadoc install history-of-computing --target ~/wikis --demo`; para verla no hace falta clave API.",
          "Iníciala con `synthadoc serve -w history-of-computing`; por defecto escucha en localhost, puerto 7070.",
          "Añade una clave API o apunta `[agents]` de `.synthadoc/config.toml` a Ollama y reinicia.",
          "Crea tu wiki con `synthadoc install my-wiki --target ~/wikis --domain \"tu tema\"`.",
          "Pon archivos en `raw_sources/`, ejecuta `synthadoc ingest raw_sources/ --batch`, luego `synthadoc lint run` y pregunta con `synthadoc query`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Synthadoc solo pide Python o un motor de contenedores; el modelo local marca el hardware.**"
        ],
        items: [
          "**Software:** Python 3.11 o superior para pip; Docker Engine, Docker Desktop, Apple container o contenedores WSL para la imagen (amd64 y arm64).",
          "**Modelos en la nube:** según el README, las consultas funcionan bien con un proveedor en la nube sin GPU.",
          "**Modelos locales:** el README dice que el modelo de Ollama necesita GPU; según la [guía](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md), Ollama usa Metal solo en Mac con Apple Silicon."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Ollama es un proveedor admitido y no necesita clave API.**"
        ],
        items: [
          "**Ajuste:** elige Ollama en el archivo de configuración de la wiki; el README aconseja además desactivar el razonamiento del modelo.",
          "**Apple Silicon:** la [guía](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) estima de uno a tres minutos por consulta; es una estimación del desarrollador, no una medición.",
          "**Búsqueda:** la búsqueda semántica opcional descarga una vez un modelo local de unos 65 MB, según la página del producto."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**El README describe estas funciones.**"
        ],
        items: [
          "**Entradas.** PDF, hojas de cálculo, PowerPoint, páginas web, imágenes, vídeos, archivos de Word, archivos de texto y transcripciones de sesiones de IA.",
          "**Citas.** Una marca de archivo y línea en cada afirmación, más una comprobación bajo demanda de que las líneas citadas la respaldan.",
          "**Mantenimiento.** Nueve flujos para contradicciones, páginas huérfanas y citas rotas; cada uno muestra el cambio antes y espera tu confirmación.",
          "**Búsqueda.** Búsqueda por palabras clave con búsqueda semántica opcional; según el README, el texto en chino, japonés y coreano se queda en la búsqueda por palabras clave.",
          "**Interfaces.** Línea de comandos, página web, complemento de Obsidian, API REST y un servidor MCP de 12 herramientas.",
          "**Uso en equipo.** La versión 1.6.0 añade inicio de sesión opcional con cuatro roles, claves de API y HTTPS.",
          "**Nuevo en 1.6.1.** Un SDK cliente de Python (beta) para un servidor compartido y la opción --refresh, que reconstruye para revisión las páginas de una fuente web modificada ([notas de versión](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Vienen de la documentación del proyecto y no son resultados de una prueba.**"
        ],
        items: [
          "**Preguntar:** `synthadoc query \"¿Qué dice el informe sobre precios?\"` responde con citas.",
          "**Añadir una web:** `synthadoc ingest \"https://example.com/report\"`.",
          "**Mantenerla al día:** añade `--refresh` para reconstruir las páginas de una URL cambiada y apruébalas en la pestaña Review.",
          "**Desde Claude y otras herramientas:** conecta el servidor MCP integrado."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El README dice que tus datos se quedan en tu máquina salvo las llamadas al modelo de lenguaje que elijas.** Con un proveedor en la nube como el predeterminado Gemini Flash, el texto de tus fuentes y tus preguntas van a ese proveedor; con Ollama, que según el README se ejecuta en local, se quedan en tu ordenador.",
          "Las trazas de las consultas se escriben en un archivo en tu equipo, y el README dice que enviarlas a un backend aún no está admitido. La [política de privacidad](https://axoviq.com/privacy) de Axoviq cubre la web y los formularios de reporte y no dice si el software envía telemetría."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto describe la documentación tal como se leyó el 1 de enero de 2027."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar revisión por defecto.** Las instalaciones con plantilla dejan las páginas en espera; las demás escriben directo hasta que actives la revisión.",
          "**Restaurar sobre una wiki activa.** Detén el servidor antes de `restore --force` ([issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**Abrir el puerto sin inicio de sesión.** Las cuentas solo existen tras activar enforce; mientras tanto, quédate en localhost.",
          "**Poner claves API en la línea de comandos.** Los pasos de Docker las guardan en un archivo `.env` ([guía Docker](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**Usar un modelo local sin GPU.** Las respuestas pueden tardar muchos minutos; usa GPU o un modelo en la nube."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Atomic](/es/power-local-llm/atomic-review)",
            Plataformas: "Mac, Windows, Linux, iPhone, autoalojado",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Base de conocimiento de código abierto que etiqueta y enlaza notas Markdown"
          },
          {
            App: "[Basic Memory](/es/power-local-llm/basic-memory-review)",
            Plataformas: "Mac, Windows, Linux, Web",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia clave": "Guarda la memoria de un asistente como archivos Markdown, servida por MCP"
          },
          {
            App: "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            Plataformas: "Mac, Windows, Linux con Docker",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Cuaderno de investigación autoalojado con respuestas citadas"
          }
        ],
        note: "Consulta las plataformas y condiciones de licencia actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis Synthadoc?",
            a: "El software se instala gratis con licencia AGPL-3.0 y los proveedores en la nube cobran su propio uso. El README indica unos 4 céntimos por ingerir 17 páginas con un modelo pequeño en la nube, una cifra medida por el creador."
          },
          {
            q: "¿Funciona con Obsidian?",
            a: "Sí, según el README: el complemento viene incluido y se añade a las wikis nuevas, y la wiki es una carpeta de archivos Markdown que Obsidian puede abrir."
          },
          {
            q: "¿Puede un equipo compartir una wiki?",
            a: "Desde la versión 1.6.0, sí: inicio de sesión con cuatro roles, claves de API y HTTPS son opcionales. Mientras no actives la opción enforce, no existen cuentas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Synthadoc conviene a quien se maneja con la terminal, tiene muchos documentos y quiere una wiki con citas, registro de auditoría, flujos de mantenimiento y muchos proveedores de modelos. Decide primero el modelo: el ajuste por defecto envía el texto fuente a un proveedor en la nube y Ollama en local necesita un procesador gráfico. Mantén el inicio de sesión o el puerto solo en localhost y pregunta al desarrollador por la telemetría si te importa."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página del producto](https://axoviq.com/resources/synthadoc) — descripción e instalación, consultada el 25 de diciembre de 2026.",
          "[README en GitHub](https://github.com/axoviq-ai/synthadoc#readme), leído el 1 de enero de 2027 — funciones, modelo por defecto, nota sobre Ollama y Docker.",
          "[Versión v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1), 30 de diciembre de 2026.",
          "[Guía de inicio](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — Ollama sin GPU.",
          "[Issues de GitHub](https://github.com/axoviq-ai/synthadoc/issues) — issues 679 a 681 (cerradas) y 692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — página del paquete.",
          "[Política de privacidad de Axoviq](https://axoviq.com/privacy) — sede y alcance."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Atomic](/es/power-local-llm/atomic-review) — una base de conocimiento de código abierto.",
          "[Reseña de Basic Memory](/es/power-local-llm/basic-memory-review) — memoria Markdown por MCP.",
          "[Reseña de Open Notebook](/es/power-local-llm/open-notebook-review) — un cuaderno autoalojado.",
          "[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc Avis : vos documents en wiki avec sources",
    seoTitle: "Synthadoc Avis : vos documents en wiki avec sources",
    intro: "Synthadoc est un [moteur de wiki LLM auto-hébergé](https://axoviq.com/resources/synthadoc) d’Axoviq Technologies Inc. qui compile vos documents en un wiki Markdown lié, avec des renvois aux lignes sources. La version [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) est sortie le 30 décembre 2026 sous licence AGPL-3.0.",
    metaDescription: "Avis Synthadoc : PDF, fichiers Office et pages web deviennent un wiki Markdown lié qui cite les lignes sources, avec modèles cloud ou Ollama local.",
    twitterDescription: "Vos documents deviennent un wiki Markdown lié qui cite les lignes sources. Auto-hébergé, AGPL-3.0, cloud ou Ollama.",
    audience: "Les personnes qui veulent transformer leurs documents en wiki sourcé et connaître modèles, matériel et flux de données.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis synthadoc",
    targetKeywords: [
      "avis synthadoc",
      "synthadoc",
      "installer synthadoc",
      "synthadoc ollama",
      "wiki llm",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadoc transforme vos PDF, fichiers Office et pages web en un wiki Markdown lié qui cite les lignes sources de ses affirmations.** Le [README](https://github.com/axoviq-ai/synthadoc#readme) utilise par défaut le modèle cloud Gemini Flash ; on peut aussi employer Ollama en local, mais le README indique que ce modèle local exige un GPU.",
    quickAnswerTop: {
      fr: {
        question: "Vos documents restent-ils sur votre ordinateur avec Synthadoc ?",
        answer: "Le wiki est du Markdown sur votre disque, mais le texte de vos sources et de vos questions part chez le fournisseur de modèle configuré. Le [README](https://github.com/axoviq-ai/synthadoc#readme) cite Gemini Flash par défaut et aucune autre dépendance au cloud ; choisissez Ollama pour garder cette étape en local.",
        bullets: [
          "Chaque affirmation porte une citation vers une ligne source.",
          "Lit PDF, Word, PowerPoint, tableurs, pages web, images et vidéo.",
          "Licence AGPL-3.0 ; la version 1.6.1 date du 30 décembre 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Synthadoc",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Synthadoc ?",
        anchor: "what-is-synthadoc"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configurer Synthadoc",
        anchor: "setup-guide"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-model-support"
      },
      {
        label: "Fonctionnalités",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Lectures associées",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadoc transforme vos documents en wiki Markdown lié et cite les lignes sources de chaque affirmation."
          },
          {
            type: "plain-terms",
            text: "Vous l’installez avec pip ou Docker, choisissez un modèle de langage, ajoutez des documents et posez vos questions dans une page web, le terminal ou Obsidian."
          }
        ],
        items: [
          "Maintenance : la version 1.6.1 est sortie le 30 décembre 2026.",
          "Modèles : Gemini, Groq, Anthropic, OpenAI, DeepSeek, MiniMax, Qwen, Kimi ou Ollama, plus les outils en ligne de commande Claude Code et Opencode.",
          "Installation : Python 3.11 ou plus récent, ou une image Docker ; un terminal est nécessaire.",
          "Interfaces : ligne de commande, page web, extension Obsidian et serveur MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Synthadoc ; les affirmations viennent des pages et du dépôt de ses auteurs."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Synthadoc",
        content: "**Avant l’installation, décidez quel fournisseur de modèle peut lire vos documents et si votre matériel peut faire tourner un modèle local.**",
        items: [
          "Choix du modèle : le [README](https://github.com/axoviq-ai/synthadoc#readme) utilise par défaut le modèle cloud Gemini Flash et précise que le modèle local d’Ollama exige un GPU.",
          "Vitesse et points ouverts : le README a mesuré environ 15 minutes par requête sur un portable i7 sans GPU. La version 1.6.1 a clos les [issues 679 à 681](https://github.com/axoviq-ai/synthadoc/issues) sur les pages en attente et les sources réimportées ; l’[issue 692](https://github.com/axoviq-ai/synthadoc/issues/692), ouverte à la lecture, indique que restore --force peut écraser un wiki pendant que son serveur tourne.",
          "Prudence : la connexion est désactivée par défaut, gardez donc le port sur 127.0.0.1 comme la commande Docker du README ; la licence AGPL-3.0 s’applique, lisez-la avant un usage en entreprise.",
          "Alternatives : [Atomic](/fr/power-local-llm/atomic-review) comme app de notes avec étiquetage, [Basic Memory](/fr/power-local-llm/basic-memory-review) pour une mémoire Markdown via MCP, [Open Notebook](/fr/power-local-llm/open-notebook-review) comme carnet auto-hébergé."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "Qu’est-ce que Synthadoc ?",
        content: [
          "**Synthadoc est un compilateur de connaissances : au lieu de chercher des extraits de documents au moment de la question, un modèle de langage écrit et relie des pages de wiki quand vous ajoutez une source.** Selon le [README](https://github.com/axoviq-ai/synthadoc#readme), il signale les contradictions et les pages orphelines, consigne chaque import et chaque coût dans une base d’audit et stocke le résultat en Markdown, lisible par Obsidian ou tout éditeur.",
          "Il vient d’Axoviq Technologies Inc., qui se présente comme une entreprise d’IA agentique. Le README qualifie la version 1.6.1 de Community Edition et ne décrit aucune édition payante."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Synthadoc s’installe en ligne de commande avec pip ou sous forme d’image Docker ; le README ne mentionne aucun fichier d’installation.** Lisez les étapes du README avant de les exécuter."
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "pip",
            "Comment l’obtenir": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/), Python 3.11 ou plus récent"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "Image chenp/synthadoc pour amd64 et arm64 sur Docker Hub"
          },
          {
            Option: "Obsidian",
            "Comment l’obtenir": "Extension incluse dans le paquet et ajoutée aux nouveaux wikis"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Le logiciel est gratuit ; les fournisseurs de modèles facturent leur propre usage"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[Dépôt GitHub](https://github.com/axoviq-ai/synthadoc), AGPL-3.0"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "Après l’installation, le README crée un wiki avec synthadoc install et lance le moteur avec synthadoc serve, qui écoute sur localhost, port 7070. Selon la page produit, le module de recherche sémantique télécharge une seule fois un modèle d’embedding local d’environ 65 Mo."
      },
      setup: {
        id: "setup-guide",
        title: "Configurer Synthadoc",
        content: [
          "**Installez le paquet, essayez le wiki de démonstration puis créez le vôtre, comme le décrit le [README](https://github.com/axoviq-ai/synthadoc#readme).**"
        ],
        numberedItems: [
          "Installez avec `pip install \"synthadoc[vectors]\"` (Python 3.11 ou plus) ou utilisez l’image Docker.",
          "Créez le wiki de démonstration avec `synthadoc install history-of-computing --target ~/wikis --demo` ; le parcourir ne demande pas de clé API.",
          "Démarrez-le avec `synthadoc serve -w history-of-computing` ; il écoute par défaut sur localhost, port 7070.",
          "Ajoutez une clé API, ou pointez `[agents]` du fichier `.synthadoc/config.toml` vers Ollama, puis redémarrez.",
          "Créez votre wiki avec `synthadoc install my-wiki --target ~/wikis --domain \"votre sujet\"`.",
          "Placez des fichiers dans `raw_sources/`, lancez `synthadoc ingest raw_sources/ --batch`, puis `synthadoc lint run` et interrogez avec `synthadoc query`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Synthadoc ne demande que Python ou un moteur de conteneurs ; c’est le modèle local qui fixe le matériel.**"
        ],
        items: [
          "**Logiciel :** Python 3.11 ou plus pour pip ; Docker Engine, Docker Desktop, Apple container ou conteneurs WSL pour l’image (amd64 et arm64).",
          "**Modèles cloud :** selon le README, les requêtes fonctionnent bien avec un fournisseur cloud sans GPU.",
          "**Modèles locaux :** le README dit que le modèle Ollama exige un GPU ; selon le [guide](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md), Ollama n’utilise Metal que sur les Mac Apple Silicon."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Ollama est un fournisseur pris en charge et ne demande pas de clé API.**"
        ],
        items: [
          "**Réglage :** choisissez Ollama dans le fichier de configuration du wiki ; le README conseille aussi de désactiver la réflexion du modèle.",
          "**Apple Silicon :** le [guide](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) estime une à trois minutes par requête ; c’est une estimation de l’éditeur, pas une mesure.",
          "**Recherche :** l’option de recherche sémantique télécharge une fois un modèle local d’environ 65 Mo, selon la page produit."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctionnalités",
        content: [
          "**Le README décrit ces fonctions.**"
        ],
        items: [
          "**Entrées.** PDF, tableurs, PowerPoint, pages web, images, vidéos, fichiers Word, fichiers texte et transcriptions de sessions d’IA.",
          "**Citations.** Un repère fichier-et-ligne sur chaque affirmation, et une vérification à la demande que les lignes citées l’étayent.",
          "**Maintenance.** Neuf flux pour les contradictions, les pages orphelines et les citations cassées ; chacun montre le changement avant et attend votre confirmation.",
          "**Recherche.** Recherche par mots-clés avec recherche sémantique en option ; selon le README, le texte chinois, japonais et coréen reste en recherche par mots-clés.",
          "**Interfaces.** Ligne de commande, page web, extension Obsidian, API REST et serveur MCP de 12 outils.",
          "**Usage en équipe.** La version 1.6.0 ajoute une connexion facultative avec quatre rôles, des clés d’API et HTTPS.",
          "**Nouveau en 1.6.1.** Un SDK Python client (bêta) pour un serveur partagé et une option --refresh qui reconstruit pour relecture les pages issues d’une source web modifiée ([notes de version](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Ces exemples viennent de la documentation du projet et ne sont pas des résultats de test.**"
        ],
        items: [
          "**Poser une question :** `synthadoc query \"Que dit le rapport sur les prix ?\"` répond avec des citations.",
          "**Ajouter une page web :** `synthadoc ingest \"https://example.com/report\"`.",
          "**Rester à jour :** ajoutez `--refresh` pour reconstruire les pages d’une URL modifiée, puis validez-les dans l’onglet Review.",
          "**Depuis Claude et d’autres outils :** connectez le serveur MCP intégré."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le README affirme que vos données restent sur votre machine, hors les appels au modèle de langage que vous choisissez.** Avec un fournisseur cloud comme Gemini Flash par défaut, le texte de vos sources et vos questions partent chez ce fournisseur ; avec Ollama, qui tourne en local selon le README, ils restent sur votre ordinateur.",
          "Les traces des requêtes sont écrites dans un fichier sur votre machine, et le README indique que leur envoi vers un backend n’est pas encore pris en charge. La [politique de confidentialité](https://axoviq.com/privacy) d’Axoviq couvre le site et les formulaires de signalement et ne dit pas si le logiciel envoie de la télémétrie."
        ],
        callouts: [
          {
            type: "note",
            text: "Ceci décrit la documentation telle que lue le 1er janvier 2027."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Attendre une relecture par défaut.** Les installations à partir d’un modèle mettent les pages en attente ; les autres écrivent directement tant que vous n’activez pas la relecture.",
          "**Restaurer sur un wiki actif.** Arrêtez le serveur avant `restore --force` ([issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**Ouvrir le port sans authentification.** Les comptes n’existent qu’après l’option enforce ; restez sur localhost avant.",
          "**Mettre les clés API dans la ligne de commande.** Les étapes Docker les placent dans un fichier `.env` ([guide Docker](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**Lancer un modèle local sans GPU.** Les réponses peuvent prendre de longues minutes ; utilisez un GPU ou un modèle cloud."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            App: "[Atomic](/fr/power-local-llm/atomic-review)",
            Plateformes: "Mac, Windows, Linux, iPhone, auto-hébergé",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Base de connaissances open source qui étiquette et relie des notes Markdown"
          },
          {
            App: "[Basic Memory](/fr/power-local-llm/basic-memory-review)",
            Plateformes: "Mac, Windows, Linux, Web",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Garde la mémoire d’un assistant en fichiers Markdown, servie via MCP"
          },
          {
            App: "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            Plateformes: "Mac, Windows, Linux via Docker",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Carnet de recherche auto-hébergé avec réponses citées"
          }
        ],
        note: "Vérifiez les plateformes et conditions de licence actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Synthadoc est-il gratuit ?",
            a: "Le logiciel s’installe gratuitement sous AGPL-3.0 et les fournisseurs cloud facturent leur propre usage. Le README indique environ 4 centimes pour importer 17 pages avec un petit modèle cloud, un chiffre mesuré par l’éditeur."
          },
          {
            q: "Fonctionne-t-il avec Obsidian ?",
            a: "Oui, d’après le README : l’extension est incluse et ajoutée aux nouveaux wikis, et le wiki est un dossier de fichiers Markdown qu’Obsidian peut ouvrir."
          },
          {
            q: "Une équipe peut-elle partager un wiki ?",
            a: "Depuis la version 1.6.0, oui : connexion avec quatre rôles, clés d’API et HTTPS sont facultatives. Tant que vous n’activez pas l’option enforce, aucun compte n’existe."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Synthadoc convient à qui est à l’aise avec un terminal, possède beaucoup de documents et veut un wiki sourcé avec journal d’audit, maintenance et nombreux fournisseurs de modèles. Choisissez d’abord le modèle : le réglage par défaut envoie le texte source à un fournisseur cloud, et Ollama en local demande un processeur graphique. Gardez l’authentification ou un port limité à localhost, et posez la question de la télémétrie à l’éditeur si elle compte pour vous."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page produit Synthadoc](https://axoviq.com/resources/synthadoc) — description et installation, vérifiée le 25 décembre 2026.",
          "[README GitHub](https://github.com/axoviq-ai/synthadoc#readme), lu le 1er janvier 2027 — fonctions, modèle par défaut, note Ollama et Docker.",
          "[Version v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1), 30 décembre 2026.",
          "[Guide de démarrage](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — Ollama sans GPU.",
          "[Issues GitHub](https://github.com/axoviq-ai/synthadoc/issues) — issues 679 à 681 (closes) et 692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — page du paquet.",
          "[Politique de confidentialité d’Axoviq](https://axoviq.com/privacy) — siège et portée."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis Atomic](/fr/power-local-llm/atomic-review) — une base de connaissances open source.",
          "[Avis Basic Memory](/fr/power-local-llm/basic-memory-review) — mémoire Markdown via MCP.",
          "[Avis Open Notebook](/fr/power-local-llm/open-notebook-review) — un carnet auto-hébergé.",
          "[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadocレビュー：文書を出典付きWikiに変換",
    seoTitle: "Synthadocレビュー：文書を出典付きWikiに変換",
    intro: "SynthadocはAxoviq Technologies Inc.の[自己ホスト型LLM Wikiエンジン](https://axoviq.com/resources/synthadoc)で、文書を出典の行への参照を持つリンク付きMarkdown Wikiにまとめます。バージョン[1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1)は2026年12月30日にAGPL-3.0で公開されました。",
    metaDescription: "Synthadocレビュー。PDFやOfficeファイル、Webページを、出典の行番号を示すリンク付きMarkdown Wikiに変換します。クラウドモデルでもローカルのOllamaでも使え、自分で運用できます。",
    twitterDescription: "文書を出典行付きのMarkdown Wikiに。自己ホスト型、AGPL-3.0、クラウドまたはOllamaに対応。",
    audience: "自分の文書を出典付きのWikiにしたく、モデル、ハードウェア、データの流れを知りたい人。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "synthadoc レビュー",
    targetKeywords: [
      "synthadoc レビュー",
      "synthadoc",
      "synthadoc インストール",
      "synthadoc ollama",
      "llm wiki",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadocは、PDFやOfficeファイル、Webページを、主張の根拠となる行を示すリンク付きMarkdown Wikiに変換します。** [README](https://github.com/axoviq-ai/synthadoc#readme)の標準はクラウドモデルのGemini Flashです。ローカルのOllamaでも動かせますが、READMEはそのローカルモデルにGPUが必要としています。",
    quickAnswerTop: {
      ja: {
        question: "Synthadocでは文書はパソコン内に留まりますか。",
        answer: "WikiはディスクにあるMarkdownファイルですが、情報源のテキストと質問は設定したモデル提供元に送られます。[README](https://github.com/axoviq-ai/synthadoc#readme)は標準としてGemini Flashを挙げ、ほかにクラウド依存はないと述べています。この工程をローカルに保つにはOllamaを選んでください。",
        bullets: [
          "各記述に出典の行への引用が付きます。",
          "PDF、Word、PowerPoint、表計算、Webページ、画像、動画を読めます。",
          "ライセンスはAGPL-3.0、バージョン1.6.1は2026年12月30日付です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Synthadocをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Synthadocとは",
        anchor: "what-is-synthadoc"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Synthadocの設定手順",
        anchor: "setup-guide"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替アプリ",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadocは文書をリンク付きのMarkdown Wikiに変え、各記述の出典行を示します。"
          },
          {
            type: "plain-terms",
            text: "pipまたはDockerで導入し、言語モデルを選び、文書を追加して、Web画面・ターミナル・Obsidianで質問します。"
          }
        ],
        items: [
          "メンテナンス：バージョン1.6.1は2026年12月30日に公開されました。",
          "モデル：Gemini、Groq、Anthropic、OpenAI、DeepSeek、MiniMax、Qwen、Kimi、Ollama、およびClaude CodeとOpencodeのコマンドラインツールです。",
          "導入：Python 3.11以降またはDockerイメージで、ターミナルが必要です。",
          "インターフェース：コマンドライン、Web画面、Obsidianプラグイン、MCPサーバーです。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはSynthadocをインストール、実行、測定していません。記述は開発元のページとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Synthadocをインストールする前に",
        content: "**導入前に、どのモデル提供元に文書を読ませるか、お使いのハードウェアでローカルモデルが動くかを決めてください。**",
        items: [
          "モデルの選択：[README](https://github.com/axoviq-ai/synthadoc#readme)の標準はクラウドモデルのGemini Flashで、OllamaのローカルモデルにはGPUが必要としています。",
          "速度と未解決の点：READMEはGPUなしのi7ノートで1回の質問に約15分かかったとしています。1.6.1で保留ページと再取り込みに関する[issue 679〜681](https://github.com/axoviq-ai/synthadoc/issues)は解決されました。確認時点で未解決の[issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)は、サーバー稼働中にrestore --forceがWikiを上書きできると報告しています。",
          "注意点：ログインは初期状態でオフなので、READMEのDockerコマンドと同様にポートは127.0.0.1に限定してください。ライセンスはAGPL-3.0なので、会社で使う前に条件を読んでください。",
          "代替：タグ付けができるノートアプリの[Atomic](/ja/power-local-llm/atomic-review)、MCP経由のMarkdown記憶の[Basic Memory](/ja/power-local-llm/basic-memory-review)、自己ホスト型ノートブックの[Open Notebook](/ja/power-local-llm/open-notebook-review)。"
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "Synthadocとは",
        content: [
          "**Synthadocは知識コンパイラです。質問のたびに文書の断片を検索するのではなく、情報源を追加した時点で言語モデルがWikiページを書き、相互にリンクします。** [README](https://github.com/axoviq-ai/synthadoc#readme)によると、矛盾や孤立ページにフラグを立て、取り込みとコストをすべて監査用データベースに記録し、結果をObsidianや任意のエディターで開けるMarkdownとして保存します。",
          "Axoviq Technologies Inc.が公開しており、同社はエージェント型AIの企業と自己紹介しています。READMEはバージョン1.6.1をCommunity Editionと表記し、有料版については記載していません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Synthadocはコマンドラインからpipで、またはDockerイメージとして導入します。READMEにインストーラーファイルの記載はありません。** READMEの手順は実行前に読んでください。"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "pip",
            "入手方法": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/)、Python 3.11以降"
          },
          {
            "項目": "Docker",
            "入手方法": "Docker Hubのchenp/synthadocイメージ（amd64とarm64）"
          },
          {
            "項目": "Obsidian",
            "入手方法": "パッケージに同梱され、新しいWikiに追加されます"
          },
          {
            "項目": "価格",
            "入手方法": "ソフトウェアは無料。モデル提供元は各自の利用分を請求します"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHubリポジトリ](https://github.com/axoviq-ai/synthadoc)、AGPL-3.0"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "導入後、READMEはsynthadoc installでWikiを作り、synthadoc serveでエンジンを起動します。エンジンはlocalhostのポート7070で待ち受けます。製品ページによると、セマンティック検索の追加機能は約65 MBのローカル埋め込みモデルを一度だけダウンロードします。"
      },
      setup: {
        id: "setup-guide",
        title: "Synthadocの設定手順",
        content: [
          "**パッケージを入れ、デモWikiを試してから自分のWikiを作ります。[README](https://github.com/axoviq-ai/synthadoc#readme)の手順です。**"
        ],
        numberedItems: [
          "`pip install \"synthadoc[vectors]\"`（Python 3.11以上）で導入するか、Dockerイメージを使います。",
          "`synthadoc install history-of-computing --target ~/wikis --demo`でデモWikiを作ります。閲覧にAPIキーは不要です。",
          "`synthadoc serve -w history-of-computing`で起動します。既定はlocalhostのポート7070です。",
          "APIキーを設定するか、`.synthadoc/config.toml`の`[agents]`をOllamaに変えて再起動します。",
          "`synthadoc install my-wiki --target ~/wikis --domain \"テーマ\"`で自分のWikiを作ります。",
          "`raw_sources/`にファイルを置き、`synthadoc ingest raw_sources/ --batch`、`synthadoc lint run`を実行し、`synthadoc query`で質問します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**Synthadoc本体はPythonかコンテナ実行環境があれば動きます。必要な性能はローカルモデル次第です。**"
        ],
        items: [
          "**ソフトウェア：** pipはPython 3.11以上。イメージはDocker Engine、Docker Desktop、Apple container、WSLコンテナ（amd64とarm64）。",
          "**クラウドモデル：** READMEによると、クラウド提供元ならGPUなしでも質問は問題なく動きます。",
          "**ローカルモデル：** READMEはOllamaのモデルにGPUが必要とし、[ガイド](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)はOllamaがMetalを使うのはApple SiliconのMacのみとしています。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        content: [
          "**Ollamaは対応する提供元で、APIキーは不要です。**"
        ],
        items: [
          "**設定：** Wikiの設定ファイルでOllamaを選びます。READMEはモデルの思考機能を切ることも勧めています。",
          "**Apple Silicon：** [ガイド](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)は1回の質問に1〜3分と見積もっています。開発元の推定で、実測ではありません。",
          "**検索：** 任意の意味検索は、製品ページによると約65MBのローカル埋め込みモデルを一度だけ取得します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下の機能はREADMEに記載されています。**"
        ],
        items: [
          "**入力。** PDF、表計算、PowerPoint、Webページ、画像、動画、Word、テキスト、AIセッションの記録。",
          "**引用。** 各記述にファイルと行のマーカーが付き、引用行がその記述を裏付けるかをオンデマンドで確認できます。",
          "**メンテナンス。** 矛盾、孤立ページ、壊れた引用を扱う9つのワークフロー。変更を事前に表示し、確認を待ってから書き込みます。",
          "**検索。** キーワード検索と任意のセマンティック検索があります。READMEによると、中国語・日本語・韓国語のテキストはキーワード検索のままです。日本語の文書では、言い換えを含む意味検索は期待できません。",
          "**インターフェース。** コマンドライン、Web画面、Obsidianプラグイン、REST API、12ツールのMCPサーバー。",
          "**チーム利用。** バージョン1.6.0で、4つのロール、APIキー、HTTPSを備えた任意のログインが加わりました。",
          "**1.6.1の新機能。** 共有サーバー向けのPythonクライアントSDK（ベータ）と、変更されたWebソースのページを再作成してレビューに回す--refreshオプション（[リリースノート](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1)）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**以下はプロジェクトのドキュメントの例で、テスト結果ではありません。**"
        ],
        items: [
          "**質問する：** `synthadoc query \"報告書は価格について何と言っていますか\"`が出典付きで答えます。",
          "**Webページを追加：** `synthadoc ingest \"https://example.com/report\"`。",
          "**最新に保つ：** `--refresh`で変更されたURLのページを作り直し、Reviewタブで承認します。",
          "**Claudeなどから使う：** 内蔵のMCPサーバーを接続します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**READMEによると、データは選んだ言語モデルへの呼び出しを除き、お使いのマシン内に留まります。** 標準のGemini Flashのようなクラウド提供元を使うと、情報源のテキストと質問はその提供元に送られます。READMEによればローカルで動くOllamaなら、自分のパソコンから出ません。",
          "リクエストのトレースは端末内のファイルに書き込まれ、READMEはバックエンドへの送信はまだ対応していないとしています。Axoviqの[プライバシーポリシー](https://axoviq.com/privacy)はウェブサイトと報告フォームが対象で、ソフトウェアがテレメトリーを送るかどうかは述べていません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは2027年1月1日に確認したドキュメントに基づく内容です。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**標準でレビューされると思う。** テンプレートから作ると新規ページは保留されますが、それ以外はレビューを有効にするまで直接書き込まれます。",
          "**稼働中のWikiに復元する。** `restore --force`の前にサーバーを止めます（[issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)）。",
          "**サインインなしでポートを公開する。** アカウントはenforce設定後にのみ存在します。それまではlocalhostにします。",
          "**APIキーをコマンドラインに書く。** Dockerの手順では`.env`ファイルに置きます（[Dockerガイド](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)）。",
          "**GPUなしでローカルモデルを動かす。** 回答に何分もかかることがあります。GPUかクラウドモデルを使ってください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替アプリ",
        columns: [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Atomic](/ja/power-local-llm/atomic-review)",
            "対応OS": "Mac、Windows、Linux、iPhone、自己ホスト",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "Markdownノートにタグ付けとリンクを行うオープンソースの知識ベース"
          },
          {
            "アプリ": "[Basic Memory](/ja/power-local-llm/basic-memory-review)",
            "対応OS": "Mac、Windows、Linux、Web",
            "価格 / ライセンス": "フリーミアム / AGPL-3.0",
            "主な違い": "アシスタントの記憶をMarkdownファイルで保持し、MCPで提供"
          },
          {
            "アプリ": "[Open Notebook](/ja/power-local-llm/open-notebook-review)",
            "対応OS": "Mac、Windows、Linux（Docker経由）",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "出典付き回答を返す自己ホスト型リサーチノート"
          }
        ],
        note: "現在の対応OSとライセンス条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Synthadocは無料ですか。",
            a: "ソフトウェアはAGPL-3.0で無料で導入でき、クラウド提供元は各自の利用分を請求します。READMEは小型のクラウドモデルで17ページを取り込む費用を約4セントと記しており、これは開発元の測定値です。"
          },
          {
            q: "Obsidianで使えますか。",
            a: "READMEによると使えます。プラグインは同梱され、新しいWikiに追加されます。WikiはMarkdownファイルのフォルダーなので、Obsidianで開けます。"
          },
          {
            q: "チームでWikiを共有できますか。",
            a: "バージョン1.6.0から可能です。4つのロールによるログイン、APIキー、HTTPSは任意です。enforceオプションを設定するまでアカウントは存在しません。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Synthadocは、ターミナルに慣れ、多くの文書を持ち、出典付きWikiと監査ログ、保守フロー、多数のモデル提供元を求める人に向いています。まずモデルを決めてください。標準設定は原文をクラウド事業者に送り、ローカルのOllamaにはGPUが必要です。サインインを有効にするかポートをlocalhostに限り、テレメトリーが重要なら開発元に確認してください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Synthadoc製品ページ](https://axoviq.com/resources/synthadoc) — 説明と導入方法、2026年12月25日確認。",
          "[GitHubのREADME](https://github.com/axoviq-ai/synthadoc#readme)、2027年1月1日確認 — 機能、標準モデル、Ollamaの注記、Docker手順。",
          "[リリースv1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1)、2026年12月30日。",
          "[クイックスタートガイド](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — GPUなしのOllama。",
          "[GitHub issues](https://github.com/axoviq-ai/synthadoc/issues) — 679〜681（解決済み）と692。",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — パッケージページ。",
          "[Axoviqのプライバシーポリシー](https://axoviq.com/privacy) — 所在地と適用範囲。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Atomicレビュー](/ja/power-local-llm/atomic-review) — オープンソースの知識ベース。",
          "[Basic Memoryレビュー](/ja/power-local-llm/basic-memory-review) — MCP経由のMarkdown記憶。",
          "[Open Notebookレビュー](/ja/power-local-llm/open-notebook-review) — 自己ホスト型ノートブック。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc Análise: seus documentos em wiki com citações",
    seoTitle: "Synthadoc Análise: seus documentos em wiki com citações",
    intro: "O Synthadoc é um [motor de wiki com LLM auto-hospedado](https://axoviq.com/resources/synthadoc) da Axoviq Technologies Inc. que compila seus documentos em uma wiki Markdown interligada, com referência às linhas da fonte. A versão [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) saiu em 30 de dezembro de 2026 sob a licença AGPL-3.0.",
    metaDescription: "Análise do Synthadoc: PDFs, arquivos Office e páginas web viram uma wiki Markdown interligada que cita as linhas da fonte, com nuvem ou Ollama.",
    twitterDescription: "Seus documentos viram uma wiki Markdown interligada que cita as linhas da fonte. Auto-hospedada, AGPL-3.0, nuvem ou Ollama.",
    audience: "Quem quer transformar seus documentos em uma wiki com citações e conhecer modelos, hardware e fluxo de dados.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise synthadoc",
    targetKeywords: [
      "análise synthadoc",
      "synthadoc",
      "instalar synthadoc",
      "synthadoc ollama",
      "wiki com llm",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**O Synthadoc transforma seus PDFs, arquivos do Office e páginas web em uma wiki Markdown interligada que cita as linhas da fonte das afirmações.** O [README](https://github.com/axoviq-ai/synthadoc#readme) usa por padrão o modelo em nuvem Gemini Flash; também dá para rodar com o Ollama local, e o README diz que esse modelo local precisa de GPU.",
    quickAnswerTop: {
      pt: {
        question: "Seus documentos ficam no seu computador com o Synthadoc?",
        answer: "A wiki são arquivos Markdown no seu disco, mas o texto das suas fontes e perguntas vai para o provedor de modelos que você configurar. O [README](https://github.com/axoviq-ai/synthadoc#readme) cita o Gemini Flash como padrão e nenhuma outra dependência da nuvem; escolha o Ollama para manter essa etapa local.",
        bullets: [
          "Cada afirmação traz uma citação de uma linha da fonte.",
          "Lê PDF, Word, PowerPoint, planilhas, páginas da web, imagens e vídeo.",
          "Licença AGPL-3.0; a versão 1.6.1 é de 30 de dezembro de 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Synthadoc",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Synthadoc?",
        anchor: "what-is-synthadoc"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Synthadoc",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Synthadoc transforma seus documentos em uma wiki Markdown ligada e cita as linhas de origem de cada afirmação."
          },
          {
            type: "plain-terms",
            text: "Você instala com pip ou Docker, escolhe um modelo de linguagem, adiciona documentos e pergunta em uma página web, no terminal ou no Obsidian."
          }
        ],
        items: [
          "Manutenção: a versão 1.6.1 saiu em 30 de dezembro de 2026.",
          "Modelos: Gemini, Groq, Anthropic, OpenAI, DeepSeek, MiniMax, Qwen, Kimi ou Ollama, além das ferramentas de linha de comando Claude Code e Opencode.",
          "Instalação: Python 3.11 ou mais recente, ou uma imagem Docker; é preciso usar o terminal.",
          "Interfaces: linha de comando, página web, plugin do Obsidian e um servidor MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não instalou, executou nem mediu o Synthadoc; as afirmações vêm das páginas e do repositório dos criadores."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Synthadoc",
        content: "**Antes de instalar, decida qual provedor de modelos pode ler seus documentos e se o seu hardware roda um modelo local.**",
        items: [
          "Escolha do modelo: o [README](https://github.com/axoviq-ai/synthadoc#readme) usa por padrão o modelo em nuvem Gemini Flash e diz que o modelo local do Ollama precisa de GPU.",
          "Velocidade e pontos em aberto: o README mediu cerca de 15 minutos por consulta em um notebook i7 sem GPU. A versão 1.6.1 fechou as [issues 679 a 681](https://github.com/axoviq-ai/synthadoc/issues) sobre páginas em espera e fontes reimportadas; a [issue 692](https://github.com/axoviq-ai/synthadoc/issues/692), aberta na leitura, informa que restore --force pode sobrescrever uma wiki com o servidor rodando.",
          "Cuidado: o login vem desativado, então mantenha a porta em 127.0.0.1 como faz o comando Docker do README; vale a licença AGPL-3.0, leia-a antes de usar o Synthadoc em uma empresa.",
          "Alternativas: [Atomic](/pt/power-local-llm/atomic-review) como app de notas com marcação, [Basic Memory](/pt/power-local-llm/basic-memory-review) para memória em Markdown via MCP, [Open Notebook](/pt/power-local-llm/open-notebook-review) como caderno auto-hospedado."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "O que é o Synthadoc?",
        content: [
          "**O Synthadoc é um compilador de conhecimento: em vez de buscar trechos de documentos na hora da pergunta, um modelo de linguagem escreve e liga páginas de wiki quando você adiciona uma fonte.** Segundo o [README](https://github.com/axoviq-ai/synthadoc#readme), ele sinaliza contradições e páginas órfãs, registra cada importação e cada custo em um banco de auditoria e guarda o resultado como Markdown que o Obsidian ou qualquer editor abre.",
          "Ele vem da Axoviq Technologies Inc., que se descreve como uma empresa de IA agêntica. O README rotula a versão 1.6.1 como Community Edition e não descreve nenhuma edição paga."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Synthadoc é instalado pela linha de comando com pip ou como imagem Docker; o README não cita nenhum arquivo instalador.** Leia os passos do README antes de executá-los."
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "pip",
            "Como obter": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/), Python 3.11 ou mais recente"
          },
          {
            "Opção": "Docker",
            "Como obter": "Imagem chenp/synthadoc para amd64 e arm64 no Docker Hub"
          },
          {
            "Opção": "Obsidian",
            "Como obter": "Plugin incluído no pacote e adicionado às wikis novas"
          },
          {
            "Opção": "Preço",
            "Como obter": "O software é gratuito; os provedores de modelos cobram o próprio uso"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório no GitHub](https://github.com/axoviq-ai/synthadoc), AGPL-3.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "Depois de instalar, o README cria uma wiki com synthadoc install e inicia o motor com synthadoc serve, que escuta em localhost, porta 7070. Segundo a página do produto, o complemento de busca semântica baixa uma única vez um modelo de embeddings local de cerca de 65 MB."
      },
      setup: {
        id: "setup-guide",
        title: "Como configurar o Synthadoc",
        content: [
          "**Instale o pacote, experimente a wiki de demonstração e crie a sua, como descreve o [README](https://github.com/axoviq-ai/synthadoc#readme).**"
        ],
        numberedItems: [
          "Instale com `pip install \"synthadoc[vectors]\"` (Python 3.11 ou superior) ou use a imagem Docker.",
          "Crie a wiki de demonstração com `synthadoc install history-of-computing --target ~/wikis --demo`; para navegar não precisa de chave de API.",
          "Inicie com `synthadoc serve -w history-of-computing`; por padrão ele escuta em localhost, porta 7070.",
          "Adicione uma chave de API ou aponte `[agents]` em `.synthadoc/config.toml` para o Ollama e reinicie.",
          "Crie sua wiki com `synthadoc install my-wiki --target ~/wikis --domain \"seu tema\"`.",
          "Coloque arquivos em `raw_sources/`, rode `synthadoc ingest raw_sources/ --batch`, depois `synthadoc lint run` e pergunte com `synthadoc query`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O Synthadoc só pede Python ou um motor de contêineres; quem define o hardware é o modelo local.**"
        ],
        items: [
          "**Software:** Python 3.11 ou superior para pip; Docker Engine, Docker Desktop, Apple container ou contêineres WSL para a imagem (amd64 e arm64).",
          "**Modelos em nuvem:** segundo o README, as consultas funcionam bem com um provedor em nuvem sem GPU.",
          "**Modelos locais:** o README diz que o modelo do Ollama precisa de GPU; segundo o [guia](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md), o Ollama usa Metal só em Macs com Apple Silicon."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Suporte a modelos locais",
        content: [
          "**O Ollama é um provedor suportado e não precisa de chave de API.**"
        ],
        items: [
          "**Ajuste:** escolha o Ollama no arquivo de configuração da wiki; o README também sugere desligar o raciocínio do modelo.",
          "**Apple Silicon:** o [guia](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) estima de um a três minutos por consulta; é uma estimativa do desenvolvedor, não uma medição.",
          "**Busca:** a busca semântica opcional baixa uma vez um modelo local de cerca de 65 MB, segundo a página do produto."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**O README descreve estes recursos.**"
        ],
        items: [
          "**Entradas.** PDF, planilhas, PowerPoint, páginas da web, imagens, vídeos, arquivos do Word, arquivos de texto e transcrições de sessões de IA.",
          "**Citações.** Uma marca de arquivo e linha em cada afirmação, mais uma verificação sob demanda de que as linhas citadas a sustentam.",
          "**Manutenção.** Nove fluxos para contradições, páginas órfãs e citações quebradas; cada um mostra a mudança antes e espera sua confirmação.",
          "**Busca.** Busca por palavras-chave com busca semântica opcional; segundo o README, o texto em chinês, japonês e coreano fica na busca por palavras-chave.",
          "**Interfaces.** Linha de comando, página web, plugin do Obsidian, API REST e um servidor MCP de 12 ferramentas.",
          "**Uso em equipe.** A versão 1.6.0 traz login opcional com quatro papéis, chaves de API e HTTPS.",
          "**Novo na 1.6.1.** Um SDK cliente em Python (beta) para um servidor compartilhado e a opção --refresh, que recria para revisão as páginas de uma fonte web alterada ([notas da versão](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Vêm da documentação do projeto e não são resultado de teste.**"
        ],
        items: [
          "**Perguntar:** `synthadoc query \"O que o relatório diz sobre preços?\"` responde com citações.",
          "**Adicionar uma página:** `synthadoc ingest \"https://example.com/report\"`.",
          "**Manter atualizado:** adicione `--refresh` para recriar as páginas de uma URL alterada e aprove-as na aba Review.",
          "**De dentro do Claude e outras ferramentas:** conecte o servidor MCP embutido."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O README diz que seus dados ficam na sua máquina, exceto as chamadas ao modelo de linguagem que você escolher.** Com um provedor em nuvem como o Gemini Flash padrão, o texto das suas fontes e as suas perguntas vão para esse provedor; com o Ollama, que segundo o README roda localmente, ficam no seu computador.",
          "Os rastros das requisições são gravados em um arquivo no seu computador, e o README diz que enviá-los a um backend ainda não é suportado. A [política de privacidade](https://axoviq.com/privacy) da Axoviq cobre o site e os formulários de relato e não informa se o software envia telemetria."
        ],
        callouts: [
          {
            type: "note",
            text: "Isto descreve a documentação como lida em 1º de janeiro de 2027."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar revisão por padrão.** Instalações com modelo de domínio deixam páginas em espera; as demais gravam direto até você ativar a revisão.",
          "**Restaurar sobre uma wiki ativa.** Pare o servidor antes de `restore --force` ([issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**Abrir a porta sem login.** Contas só existem após a opção enforce; até lá, fique em localhost.",
          "**Colocar chaves de API na linha de comando.** Os passos com Docker as guardam em um arquivo `.env` ([guia Docker](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**Rodar modelo local sem GPU.** As respostas podem levar muitos minutos; use GPU ou um modelo em nuvem."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Atomic](/pt/power-local-llm/atomic-review)",
            Plataformas: "Mac, Windows, Linux, iPhone, auto-hospedado",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Base de conhecimento de código aberto que marca e liga notas Markdown"
          },
          {
            App: "[Basic Memory](/pt/power-local-llm/basic-memory-review)",
            Plataformas: "Mac, Windows, Linux, Web",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Guarda a memória de um assistente como arquivos Markdown, servida via MCP"
          },
          {
            App: "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            Plataformas: "Mac, Windows, Linux via Docker",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Caderno de pesquisa auto-hospedado com respostas citadas"
          }
        ],
        note: "Confira plataformas e termos de licença atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Synthadoc é gratuito?",
            a: "O software é gratuito para instalar sob a AGPL-3.0 e os provedores em nuvem cobram o próprio uso. O README informa cerca de 4 centavos para importar 17 páginas com um modelo pequeno em nuvem, um valor medido pelo criador."
          },
          {
            q: "Funciona com o Obsidian?",
            a: "Sim, segundo o README: o plugin vem incluído e é adicionado às wikis novas, e a wiki é uma pasta de arquivos Markdown que o Obsidian abre."
          },
          {
            q: "Uma equipe pode compartilhar uma wiki?",
            a: "A partir da versão 1.6.0, sim: login com quatro papéis, chaves de API e HTTPS são opcionais. Enquanto você não ativar a opção enforce, não existem contas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Synthadoc serve a quem se vira no terminal, tem muitos documentos e quer uma wiki com citações, log de auditoria, fluxos de manutenção e muitos provedores de modelos. Decida primeiro o modelo: o padrão envia o texto das fontes a um provedor em nuvem, e o Ollama local precisa de processador gráfico. Mantenha o login ou a porta só em localhost e pergunte ao desenvolvedor sobre telemetria se isso importar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página do produto](https://axoviq.com/resources/synthadoc) — descrição e instalação, verificada em 25 de dezembro de 2026.",
          "[README no GitHub](https://github.com/axoviq-ai/synthadoc#readme), lido em 1º de janeiro de 2027 — recursos, modelo padrão, nota sobre Ollama e Docker.",
          "[Versão v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1), 30 de dezembro de 2026.",
          "[Guia de início](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — Ollama sem GPU.",
          "[Issues no GitHub](https://github.com/axoviq-ai/synthadoc/issues) — issues 679 a 681 (fechadas) e 692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — página do pacote.",
          "[Política de privacidade da Axoviq](https://axoviq.com/privacy) — sede e alcance."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Atomic](/pt/power-local-llm/atomic-review) — uma base de conhecimento de código aberto.",
          "[Análise do Basic Memory](/pt/power-local-llm/basic-memory-review) — memória Markdown via MCP.",
          "[Análise do Open Notebook](/pt/power-local-llm/open-notebook-review) — um caderno auto-hospedado.",
          "[Diretório de software de LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Synthadoc: حوّل مستنداتك إلى ويكي بمصادر",
    seoTitle: "مراجعة Synthadoc: حوّل مستنداتك إلى ويكي بمصادر",
    intro: "Synthadoc [محرك ويكي ذاتي الاستضافة يعمل بنموذج لغوي](https://axoviq.com/resources/synthadoc) من Axoviq Technologies Inc.، يحوّل مستنداتك إلى ويكي Markdown مترابط يشير إلى أسطر المصدر. صدر الإصدار [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) في 30 ديسمبر 2026 بترخيص AGPL-3.0.",
    metaDescription: "مراجعة Synthadoc: تحويل ملفات PDF وOffice وصفحات الويب إلى ويكي Markdown مترابط يشير إلى أسطر المصدر، بنماذج سحابية أو Ollama محلي.",
    twitterDescription: "حوّل مستنداتك إلى ويكي Markdown مترابط يشير إلى أسطر المصدر. استضافة ذاتية وترخيص AGPL-3.0.",
    audience: "من يريد تحويل مستنداته إلى ويكي بمصادر ومعرفة النماذج والعتاد ومسار البيانات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة synthadoc",
    targetKeywords: [
      "مراجعة synthadoc",
      "synthadoc",
      "تثبيت synthadoc",
      "synthadoc ollama",
      "llm wiki",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**يحوّل Synthadoc ملفات PDF وOffice وصفحات الويب إلى ويكي Markdown مترابط يذكر أسطر المصدر لادعاءاته.** يستخدم [README](https://github.com/axoviq-ai/synthadoc#readme) افتراضيًا النموذج السحابي Gemini Flash، ويمكن تشغيله أيضًا مع Ollama محليًا، لكن README يقول إن النموذج المحلي يحتاج إلى GPU.",
    quickAnswerTop: {
      ar: {
        question: "هل تبقى مستنداتك على حاسوبك مع Synthadoc؟",
        answer: "الويكي ملفات Markdown على قرصك، لكن نص مصادرك وأسئلتك يذهب إلى مزوّد النماذج الذي تضبطه. يذكر [README](https://github.com/axoviq-ai/synthadoc#readme) نموذج Gemini Flash افتراضياً ولا يذكر اعتماداً آخر على السحابة؛ اختر Ollama لتبقى هذه الخطوة محلية.",
        bullets: [
          "كل عبارة تحمل إشارة إلى سطر في المصدر.",
          "يقرأ PDF وWord وPowerPoint والجداول وصفحات الويب والصور والفيديو.",
          "ترخيص AGPL-3.0؛ الإصدار 1.6.1 بتاريخ 30 ديسمبر 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Synthadoc",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Synthadoc؟",
        anchor: "what-is-synthadoc"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Synthadoc",
        anchor: "setup-guide"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يحوّل Synthadoc مستنداتك إلى ويكي Markdown مترابط ويذكر أسطر المصدر خلف كل عبارة."
          },
          {
            type: "plain-terms",
            text: "تثبّته عبر pip أو Docker، وتختار نموذجاً لغوياً، وتضيف المستندات، ثم تسأل في صفحة ويب أو في الطرفية أو في Obsidian."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 1.6.1 في 30 ديسمبر 2026.",
          "النماذج: Gemini وGroq وAnthropic وOpenAI وDeepSeek وMiniMax وQwen وKimi أو Ollama، إضافة إلى أداتي سطر الأوامر Claude Code وOpencode.",
          "الإعداد: Python 3.11 أو أحدث، أو صورة Docker؛ والطرفية مطلوبة.",
          "الواجهات: سطر الأوامر وصفحة ويب وإضافة Obsidian وخادم MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تثبّت PromptQuorum أداة Synthadoc ولم تشغّلها ولم تقِس أداءها؛ والعبارات مأخوذة من صفحات الجهة المطوّرة ومستودعها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Synthadoc",
        content: "**قبل التثبيت، قرّر أي مزوّد نماذج يجوز له قراءة مستنداتك وهل يستطيع جهازك تشغيل نموذج محلي.**",
        items: [
          "اختيار النموذج: يستخدم [README](https://github.com/axoviq-ai/synthadoc#readme) افتراضيًا النموذج السحابي Gemini Flash، ويقول إن النموذج المحلي في Ollama يحتاج إلى GPU.",
          "السرعة والنقاط المفتوحة: قاس README نحو 15 دقيقة لاستعلام واحد على حاسوب i7 محمول دون GPU. أغلق الإصدار 1.6.1 [المشكلات 679 إلى 681](https://github.com/axoviq-ai/synthadoc/issues) الخاصة بالصفحات المعلّقة وإعادة استيراد المصادر؛ أما [المشكلة 692](https://github.com/axoviq-ai/synthadoc/issues/692) المفتوحة عند القراءة فتقول إن restore --force قد يكتب فوق الويكي أثناء تشغيل خادمه.",
          "تنبيه: تسجيل الدخول معطّل افتراضياً، فأبقِ المنفذ على 127.0.0.1 كما يفعل أمر Docker في README؛ وتسري رخصة AGPL-3.0، فاقرأها قبل استخدام Synthadoc في شركة.",
          "البدائل: [Atomic](/ar/power-local-llm/atomic-review) تطبيق ملاحظات مع وسوم، و[Basic Memory](/ar/power-local-llm/basic-memory-review) لذاكرة Markdown عبر MCP، و[Open Notebook](/ar/power-local-llm/open-notebook-review) دفتر ذاتي الاستضافة."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "ما هو Synthadoc؟",
        content: [
          "**Synthadoc مُصرّف معرفة: بدلاً من البحث في مقاطع المستندات عند السؤال، يكتب نموذج لغوي صفحات ويكي ويربط بينها عند إضافة مصدر.** وفق [README](https://github.com/axoviq-ai/synthadoc#readme)، يشير إلى التناقضات والصفحات اليتيمة، ويسجل كل إدخال وكل تكلفة في قاعدة بيانات تدقيق، ويحفظ النتيجة بصيغة Markdown يفتحها Obsidian أو أي محرر.",
          "يأتي من Axoviq Technologies Inc.، التي تصف نفسها بأنها شركة ذكاء اصطناعي وكيلي. يصف README الإصدار 1.6.1 بأنه Community Edition ولا يذكر نسخة مدفوعة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يُثبَّت Synthadoc من سطر الأوامر عبر pip أو كصورة Docker؛ ولا يذكر README أي ملف مثبّت.** اقرأ خطوات README قبل تنفيذها."
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "pip",
            "طريقة الحصول عليه": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/)، مع Python 3.11 أو أحدث"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول عليه": "صورة chenp/synthadoc لمعماريتي amd64 وarm64 على Docker Hub"
          },
          {
            "الخيار": "Obsidian",
            "طريقة الحصول عليه": "إضافة مضمّنة في الحزمة وتُضاف إلى الويكي الجديدة"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "البرنامج مجاني؛ ويحاسب مزوّدو النماذج على استخدامهم"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[مستودع GitHub](https://github.com/axoviq-ai/synthadoc)، رخصة AGPL-3.0"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "بعد التثبيت ينشئ README ويكي بالأمر synthadoc install ويشغّل المحرك بالأمر synthadoc serve الذي يستمع على localhost المنفذ 7070. وفق صفحة المنتج، تنزّل إضافة البحث الدلالي مرة واحدة نموذج تضمين محلياً بحجم نحو 65 MB."
      },
      setup: {
        id: "setup-guide",
        title: "كيفية إعداد Synthadoc",
        content: [
          "**ثبّت الحزمة وجرّب ويكي العرض ثم أنشئ ويكي خاصًا بك، كما في [README](https://github.com/axoviq-ai/synthadoc#readme).**"
        ],
        numberedItems: [
          "ثبّت بالأمر `pip install \"synthadoc[vectors]\"` (Python 3.11 أو أحدث) أو استخدم صورة Docker.",
          "أنشئ ويكي العرض بالأمر `synthadoc install history-of-computing --target ~/wikis --demo`؛ ولا يحتاج التصفح إلى مفتاح API.",
          "شغّله بالأمر `synthadoc serve -w history-of-computing`؛ ويستمع افتراضيًا على localhost بالمنفذ 7070.",
          "أضف مفتاح API أو وجّه `[agents]` في `.synthadoc/config.toml` إلى Ollama ثم أعد التشغيل.",
          "أنشئ ويكي خاصًا بك بالأمر `synthadoc install my-wiki --target ~/wikis --domain \"موضوعك\"`.",
          "ضع الملفات في `raw_sources/` وشغّل `synthadoc ingest raw_sources/ --batch` ثم `synthadoc lint run` واسأل بالأمر `synthadoc query`."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يحتاج Synthadoc نفسه إلى Python أو بيئة حاويات فقط؛ والنموذج المحلي هو ما يحدد العتاد.**"
        ],
        items: [
          "**البرمجيات:** Python 3.11 أو أحدث لـ pip؛ وDocker Engine أو Docker Desktop أو Apple container أو حاويات WSL للصورة (amd64 وarm64).",
          "**النماذج السحابية:** يقول README إن الاستعلامات تعمل جيدًا مع مزوّد سحابي دون GPU.",
          "**النماذج المحلية:** يقول README إن نموذج Ollama يحتاج إلى GPU، ويقول [الدليل](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) إن Ollama يستخدم Metal على أجهزة Mac بمعالجات Apple Silicon فقط."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        content: [
          "**Ollama مزوّد مدعوم ولا يحتاج إلى مفتاح API.**"
        ],
        items: [
          "**الإعداد:** اختر Ollama في ملف إعدادات الويكي؛ وينصح README أيضًا بإيقاف تفكير النموذج.",
          "**Apple Silicon:** يقدّر [الدليل](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) من دقيقة إلى ثلاث دقائق لكل استعلام؛ وهو تقدير المطوّر لا قياس.",
          "**البحث:** ينزّل البحث الدلالي الاختياري نموذج تضمين محليًا بحجم نحو 65 ميغابايت مرة واحدة، وفق صفحة المنتج."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**يصف README هذه الميزات.**"
        ],
        items: [
          "**المدخلات.** PDF والجداول وPowerPoint وصفحات الويب والصور والفيديو وملفات Word والملفات النصية وسجلات جلسات الذكاء الاصطناعي.",
          "**الاستشهادات.** علامة ملف وسطر عند كل عبارة، مع فحص عند الطلب لمعرفة هل تدعمها الأسطر المذكورة.",
          "**الصيانة.** تسعة مسارات للتناقضات والصفحات اليتيمة والاستشهادات المعطوبة؛ يعرض كل منها التغيير مسبقاً وينتظر تأكيدك.",
          "**البحث.** بحث بالكلمات المفتاحية مع بحث دلالي اختياري؛ يقول README إن النص الصيني والياباني والكوري يبقى على البحث بالكلمات المفتاحية.",
          "**الواجهات.** سطر الأوامر وصفحة ويب وإضافة Obsidian وواجهة REST وخادم MCP بـ12 أداة.",
          "**الاستخدام الجماعي.** يضيف الإصدار 1.6.0 تسجيل دخول اختيارياً بأربعة أدوار ومفاتيح API وHTTPS.",
          "**الجديد في 1.6.1.** حزمة SDK تجريبية بلغة Python لخادم مشترك، وخيار --refresh لإعادة بناء صفحات مصدر ويب تغيّر ثم مراجعتها ([ملاحظات الإصدار](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**هذه من وثائق المشروع وليست نتيجة اختبار.**"
        ],
        items: [
          "**اطرح سؤالًا:** `synthadoc query \"ماذا يقول التقرير عن الأسعار؟\"` يجيب مع الاستشهادات.",
          "**أضف صفحة ويب:** `synthadoc ingest \"https://example.com/report\"`.",
          "**أبقه محدّثًا:** أضف `--refresh` لإعادة بناء صفحات رابط تغيّر ثم اعتمدها في تبويب Review.",
          "**من Claude وأدوات أخرى:** اربط خادم MCP المدمج."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول README إن بياناتك تبقى على جهازك باستثناء الاستدعاءات إلى النموذج اللغوي الذي تختاره.** مع مزوّد سحابي مثل Gemini Flash الافتراضي، يذهب نص مصادرك وأسئلتك إلى ذلك المزوّد؛ ومع Ollama، الذي يعمل محلياً وفق README، تبقى على حاسوبك.",
          "تُكتب سجلات تتبّع الطلبات في ملف على جهازك، ويقول README إن إرسالها إلى خادم خلفي غير مدعوم بعد. وتشمل [سياسة خصوصية](https://axoviq.com/privacy) Axoviq الموقع ونماذج الإبلاغ ولا تذكر ما إذا كان البرنامج يرسل قياسًا عن بُعد."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا يصف الوثائق كما قُرئت في 1 يناير 2027."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع المراجعة افتراضيًا.** التثبيت من قالب يعلّق الصفحات الجديدة؛ وغيره يكتب مباشرة حتى تفعّل المراجعة.",
          "**الاستعادة فوق ويكي يعمل.** أوقف الخادم قبل `restore --force` ([المشكلة 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**فتح المنفذ دون تسجيل دخول.** لا توجد حسابات إلا بعد خيار enforce؛ فابقَ على localhost قبل ذلك.",
          "**كتابة مفاتيح API في سطر الأوامر.** خطوات Docker تضعها في ملف `.env` ([دليل Docker](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**تشغيل نموذج محلي دون GPU.** قد تستغرق الإجابات دقائق طويلة؛ استخدم GPU أو نموذجًا سحابيًا."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "أهم فرق"
        ],
        rows: [
          {
            "التطبيق": "[Atomic](/ar/power-local-llm/atomic-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وذاتي الاستضافة",
            "السعر / الرخصة": "مجاني جزئياً / MIT",
            "أهم فرق": "قاعدة معرفة مفتوحة المصدر تضع وسوماً وروابط لملاحظات Markdown"
          },
          {
            "التطبيق": "[Basic Memory](/ar/power-local-llm/basic-memory-review)",
            "المنصات": "Mac وWindows وLinux وويب",
            "السعر / الرخصة": "مجاني جزئياً / AGPL-3.0",
            "أهم فرق": "يحفظ ذاكرة المساعد كملفات Markdown ويقدمها عبر MCP"
          },
          {
            "التطبيق": "[Open Notebook](/ar/power-local-llm/open-notebook-review)",
            "المنصات": "Mac وWindows وLinux عبر Docker",
            "السعر / الرخصة": "مجاني / MIT",
            "أهم فرق": "دفتر بحث ذاتي الاستضافة مع إجابات موثّقة"
          }
        ],
        note: "تحقق من المنصات وشروط الترخيص الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Synthadoc مجاني؟",
            a: "البرنامج مجاني للتثبيت برخصة AGPL-3.0، ويحاسب المزوّدون السحابيون على استخدامهم. يذكر README نحو 4 سنتات لإدخال 17 صفحة بنموذج سحابي صغير، وهو رقم قاسته الجهة المطوّرة."
          },
          {
            q: "هل يعمل مع Obsidian؟",
            a: "نعم، وفق README: الإضافة مضمّنة وتُضاف إلى الويكي الجديدة، والويكي مجلد من ملفات Markdown يفتحه Obsidian."
          },
          {
            q: "هل يستطيع فريق مشاركة ويكي واحدة؟",
            a: "من الإصدار 1.6.0 نعم: تسجيل الدخول بأربعة أدوار ومفاتيح API وHTTPS اختيارية. وما لم تفعّل خيار enforce فلا توجد حسابات."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Synthadoc من يتقن الطرفية ولديه مستندات كثيرة ويريد ويكي بمصادر وسجل تدقيق ومسارات صيانة ومزوّدي نماذج متعددين. قرّر النموذج أولًا: الإعداد الافتراضي يرسل النص المصدر إلى مزوّد سحابي، وOllama المحلي يحتاج إلى معالج رسوميات. أبقِ تسجيل الدخول أو المنفذ على localhost، واسأل المطوّر عن القياس عن بُعد إن كان مهمًا لك."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[صفحة منتج Synthadoc](https://axoviq.com/resources/synthadoc) — الوصف وطرق التثبيت، فُحصت في 25 ديسمبر 2026.",
          "[ملف README على GitHub](https://github.com/axoviq-ai/synthadoc#readme)، قُرئ في 1 يناير 2027 — الميزات والنموذج الافتراضي وملاحظة Ollama وخطوات Docker.",
          "[الإصدار v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1)، 30 ديسمبر 2026.",
          "[دليل البدء السريع](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — Ollama دون GPU.",
          "[المشكلات على GitHub](https://github.com/axoviq-ai/synthadoc/issues) — 679 إلى 681 (مغلقة) و692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — صفحة الحزمة.",
          "[سياسة خصوصية Axoviq](https://axoviq.com/privacy) — مقر الشركة ونطاق السياسة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Atomic](/ar/power-local-llm/atomic-review) — قاعدة معرفة مفتوحة المصدر.",
          "[مراجعة Basic Memory](/ar/power-local-llm/basic-memory-review) — ذاكرة Markdown عبر MCP.",
          "[مراجعة Open Notebook](/ar/power-local-llm/open-notebook-review) — دفتر ذاتي الاستضافة.",
          "[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc评测：把文档编译成带出处的维基知识库",
    seoTitle: "Synthadoc评测：把文档编译成带出处的维基知识库",
    intro: "Synthadoc 是 Axoviq Technologies Inc. 推出的[自托管 LLM 维基引擎](https://axoviq.com/resources/synthadoc)，把文档编译成互相链接、并指向来源行的 Markdown 维基。[1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) 版于2026年12月30日发布，采用 AGPL-3.0 许可证。",
    metaDescription: "Synthadoc评测：把 PDF、Office 文件和网页编译成带来源行号的互链 Markdown 维基，可用云端模型或本地 Ollama，自行托管。",
    twitterDescription: "把文档变成带来源行号的 Markdown 维基。自托管，AGPL-3.0，支持云端或 Ollama 模型。",
    audience: "想把自己的文档变成带引用的维基，并了解模型、硬件和数据去向的人。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "synthadoc 评测",
    targetKeywords: [
      "synthadoc 评测",
      "synthadoc",
      "synthadoc 安装",
      "synthadoc ollama",
      "llm wiki",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadoc 把你的 PDF、Office 文件和网页编译成互链的 Markdown 维基，并为论断标注来源行。** [README](https://github.com/axoviq-ai/synthadoc#readme) 默认使用云端模型 Gemini Flash；也可用本地 Ollama 运行，但 README 指出该本地模型需要显卡（GPU）。",
    quickAnswerTop: {
      zh: {
        question: "用 Synthadoc 时文档会留在你的电脑上吗？",
        answer: "维基是你磁盘上的 Markdown 文件，但来源文本和你的提问会发送给你配置的模型提供商。[README](https://github.com/axoviq-ai/synthadoc#readme) 把 Gemini Flash 列为默认，并称除此之外没有云依赖；选择 Ollama 可让这一步留在本地。",
        bullets: [
          "每条结论都带有指向源文件某一行的引用。",
          "可读取 PDF、Word、PowerPoint、表格、网页、图片和视频。",
          "AGPL-3.0 许可证；1.6.1 版日期为2026年12月30日。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Synthadoc 之前",
        anchor: "before-you-install"
      },
      {
        label: "Synthadoc 是什么",
        anchor: "what-is-synthadoc"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Synthadoc",
        anchor: "setup-guide"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadoc 把你的文档变成互相链接的 Markdown 维基，并标明每条结论的源文件行。"
          },
          {
            type: "plain-terms",
            text: "用 pip 或 Docker 安装，选一个语言模型，添加文档，然后在网页、终端或 Obsidian 中提问。"
          }
        ],
        items: [
          "维护：1.6.1 版于2026年12月30日发布。",
          "模型：Gemini、Groq、Anthropic、OpenAI、DeepSeek、MiniMax、Qwen、Kimi 或 Ollama，另有 Claude Code 和 Opencode 命令行工具。",
          "安装：Python 3.11 或更高版本，或 Docker 镜像；需要使用终端。",
          "界面：命令行、网页、Obsidian 插件和 MCP 服务器。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 没有安装、运行或测量过 Synthadoc；文中说法来自开发方的页面和仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Synthadoc 之前",
        content: "**安装之前，先决定哪个模型提供商可以读取你的文档，以及你的硬件能否运行本地模型。**",
        items: [
          "模型选择：[README](https://github.com/axoviq-ai/synthadoc#readme) 默认使用云端模型 Gemini Flash，并指出 Ollama 的本地模型需要 GPU。",
          "速度与未决问题：README 在无 GPU 的 i7 笔记本上测得单次提问约15分钟。1.6.1 版已关闭关于暂存页和重新导入来源的 [issue 679 至 681](https://github.com/axoviq-ai/synthadoc/issues)；查阅时仍开放的 [issue 692](https://github.com/axoviq-ai/synthadoc/issues/692) 称，服务器运行时执行 restore --force 会覆盖维基。",
          "需要留意：登录默认关闭，因此应像 README 的 Docker 命令那样把端口限制在 127.0.0.1；适用 AGPL-3.0 许可，在公司使用前请先阅读。",
          "替代方案：带标签功能的笔记应用[Atomic](/zh/power-local-llm/atomic-review)、通过 MCP 提供 Markdown 记忆的[Basic Memory](/zh/power-local-llm/basic-memory-review)、自托管笔记本[Open Notebook](/zh/power-local-llm/open-notebook-review)。"
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "Synthadoc 是什么",
        content: [
          "**Synthadoc 是一个知识编译器：它不是在提问时检索文档片段，而是在你添加来源时由语言模型编写并互相链接维基页面。** 据 [README](https://github.com/axoviq-ai/synthadoc#readme)，它会标出矛盾和孤立页面，把每次导入和费用记入审计数据库，并把结果存为 Markdown，Obsidian 或任何编辑器都能打开。",
          "它由 Axoviq Technologies Inc. 推出，该公司自称是一家智能体 AI 公司。README 把 1.6.1 版标为 Community Edition，没有描述付费版本。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Synthadoc 通过命令行用 pip 安装，或以 Docker 镜像运行；README 没有提到安装程序文件。** 执行前请先阅读 README 中的步骤。"
        ],
        columns: [
          "选项",
          "获取方式"
        ],
        rows: [
          {
            "选项": "pip",
            "获取方式": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/)，需要 Python 3.11 或更高版本"
          },
          {
            "选项": "Docker",
            "获取方式": "Docker Hub 上的 chenp/synthadoc 镜像（amd64 与 arm64）"
          },
          {
            "选项": "Obsidian",
            "获取方式": "插件随软件包提供，并加入新建的维基"
          },
          {
            "选项": "价格",
            "获取方式": "软件免费；模型提供商按各自用量收费"
          },
          {
            "选项": "源代码",
            "获取方式": "[GitHub 仓库](https://github.com/axoviq-ai/synthadoc)，AGPL-3.0"
          },
          {
            "选项": "官网",
            "获取方式": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "安装后，README 用 synthadoc install 创建维基，再用 synthadoc serve 启动引擎，引擎监听 localhost 的 7070 端口。据产品页，语义搜索附加组件会一次性下载约 65 MB 的本地嵌入模型。"
      },
      setup: {
        id: "setup-guide",
        title: "如何设置 Synthadoc",
        content: [
          "**先安装软件包并试用演示维基，再创建自己的维基，步骤见 [README](https://github.com/axoviq-ai/synthadoc#readme)。**"
        ],
        numberedItems: [
          "用 `pip install \"synthadoc[vectors]\"`（Python 3.11 及以上）安装，或使用 Docker 镜像。",
          "用 `synthadoc install history-of-computing --target ~/wikis --demo` 创建演示维基；浏览无需 API 密钥。",
          "用 `synthadoc serve -w history-of-computing` 启动，默认监听 localhost 的7070端口。",
          "设置 API 密钥，或把 `.synthadoc/config.toml` 中的 `[agents]` 指向 Ollama 后重启。",
          "用 `synthadoc install my-wiki --target ~/wikis --domain \"你的主题\"` 创建自己的维基。",
          "把文件放入 `raw_sources/`，运行 `synthadoc ingest raw_sources/ --batch` 和 `synthadoc lint run`，再用 `synthadoc query` 提问。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**Synthadoc 本身只需 Python 或容器运行环境；硬件门槛由本地模型决定。**"
        ],
        items: [
          "**软件：** pip 安装需要 Python 3.11 及以上；镜像支持 Docker Engine、Docker Desktop、Apple container 或 WSL 容器（amd64 和 arm64）。",
          "**云端模型：** README 称使用云端提供商时无 GPU 也能正常查询。",
          "**本地模型：** README 称 Ollama 模型需要 GPU；[指南](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)称 Ollama 仅在 Apple Silicon Mac 上使用 Metal。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        content: [
          "**Ollama 是受支持的提供商，无需 API 密钥。**"
        ],
        items: [
          "**设置：** 在维基配置文件中选择 Ollama；README 还建议关闭模型的思考模式。",
          "**Apple Silicon：** [指南](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)估计每次提问需一到三分钟；这是开发方的估算，并非实测。",
          "**检索：** 据产品页，可选的语义检索会一次性下载约 65 MB 的本地嵌入模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能均见于 README。**"
        ],
        items: [
          "**输入。** PDF、表格、PowerPoint、网页、图片、视频、Word 文件、文本文件和 AI 会话记录。",
          "**引用。** 每条结论带文件和行号标记，并可按需检查所引用的行是否真的支持该结论。",
          "**维护。** 针对矛盾、孤立页面和失效引用的九个工作流；每个都会先预览改动，等你确认后再写入。",
          "**搜索。** 关键词搜索，另有可选的语义搜索；README 称中文、日文和韩文文本仍使用关键词搜索。",
          "**界面。** 命令行、网页、Obsidian 插件、REST API 和含 12 个工具的 MCP 服务器。",
          "**团队使用。** 1.6.0 版新增可选登录，含四种角色、API 密钥和 HTTPS。",
          "**1.6.1 新增。** 面向共享服务器的 Python 客户端 SDK（测试版），以及 --refresh 选项，可针对已变化的网页来源重建页面并送审（[发布说明](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1)）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**以下示例来自项目文档，并非测试结果。**"
        ],
        items: [
          "**提问：** `synthadoc query \"报告对价格怎么说？\"` 会带引用回答。",
          "**添加网页：** `synthadoc ingest \"https://example.com/report\"`。",
          "**保持更新：** 加上 `--refresh` 重建已变化网址的页面，再在 Review 标签中批准。",
          "**在 Claude 等工具中使用：** 连接内置的 MCP 服务器。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**README 称，除调用你所选的语言模型外，数据都留在你的设备上。** 使用默认的 Gemini Flash 等云端提供商时，来源文本和你的提问会发给该提供商；使用据 README 在本地运行的 Ollama，则留在你的电脑上。",
          "请求追踪记录写入你电脑上的文件，README 称尚不支持将其发送到后端。Axoviq 的[隐私政策](https://axoviq.com/privacy)适用于网站和反馈表单，没有说明软件是否发送遥测数据。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上依据2027年1月1日查阅的文档。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为默认有审核。** 用模板安装时新页面会暂存；其他安装方式在开启审核前直接写入维基。",
          "**在服务器运行时恢复备份。** 执行 `restore --force` 前先停止服务器（[issue 692](https://github.com/axoviq-ai/synthadoc/issues/692)）。",
          "**未开启登录就开放端口。** 只有设置 enforce 后才有账户；在此之前只监听 localhost。",
          "**把 API 密钥写在命令行。** Docker 步骤把密钥放在 `.env` 文件中（[Docker 指南](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)）。",
          "**无 GPU 运行本地模型。** 回答可能要几分钟甚至更久；请使用 GPU 或云端模型。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Atomic](/zh/power-local-llm/atomic-review)",
            "平台": "Mac、Windows、Linux、iPhone、自托管",
            "价格 / 许可": "免费增值 / MIT",
            "主要区别": "开源知识库，为 Markdown 笔记打标签并建立链接"
          },
          {
            "应用": "[Basic Memory](/zh/power-local-llm/basic-memory-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格 / 许可": "免费增值 / AGPL-3.0",
            "主要区别": "把助手的记忆存为 Markdown 文件，通过 MCP 提供"
          },
          {
            "应用": "[Open Notebook](/zh/power-local-llm/open-notebook-review)",
            "平台": "Mac、Windows、Linux（经 Docker）",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "自托管研究笔记本，回答带引用"
          }
        ],
        note: "当前平台和许可证条款请以各项目页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Synthadoc 免费吗？",
            a: "软件以 AGPL-3.0 许可免费安装，云端提供商按各自用量收费。README 给出用小型云端模型导入 17 页约需 4 美分，这是开发方的测量值。"
          },
          {
            q: "能配合 Obsidian 使用吗？",
            a: "可以，据 README：插件随包提供并加入新建的维基，维基是一个 Markdown 文件夹，Obsidian 可以直接打开。"
          },
          {
            q: "团队可以共用一个维基吗？",
            a: "从 1.6.0 版起可以：四种角色的登录、API 密钥和 HTTPS 都是可选的。在设置 enforce 选项之前，不存在任何账户。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Synthadoc 适合习惯使用终端、文档很多、希望拥有带引用、审计日志、维护流程和多种模型提供商的维基的人。请先决定模型：默认设置会把原文发送给云端提供商，本地 Ollama 需要图形处理器。保持登录认证或仅监听 localhost；若在意遥测，请向开发方确认。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Synthadoc 产品页](https://axoviq.com/resources/synthadoc)——介绍与安装方式，2026年12月25日核对。",
          "[GitHub README](https://github.com/axoviq-ai/synthadoc#readme)，2027年1月1日查阅——功能、默认模型、Ollama 说明与 Docker 步骤。",
          "[v1.6.1 发布页](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1)，2026年12月30日。",
          "[快速入门指南](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)——无 GPU 时的 Ollama。",
          "[GitHub issues](https://github.com/axoviq-ai/synthadoc/issues)——679 至 681（已关闭）和 692。",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/)——软件包页面。",
          "[Axoviq 隐私政策](https://axoviq.com/privacy)——公司所在地与适用范围。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Atomic 评测](/zh/power-local-llm/atomic-review) — 一个开源知识库。",
          "[Basic Memory 评测](/zh/power-local-llm/basic-memory-review) — 通过 MCP 提供 Markdown 记忆。",
          "[Open Notebook 评测](/zh/power-local-llm/open-notebook-review) — 一个自托管笔记本。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Synthadoc 리뷰: 문서를 출처가 달린 위키로",
    seoTitle: "Synthadoc 리뷰: 문서를 출처가 달린 위키로",
    intro: "Synthadoc은 Axoviq Technologies Inc.의 [자체 호스팅 LLM 위키 엔진](https://axoviq.com/resources/synthadoc)으로, 문서를 출처 줄을 가리키는 연결된 Markdown 위키로 엮습니다. [1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1) 버전은 2026년 12월 30일 AGPL-3.0으로 공개되었습니다.",
    metaDescription: "Synthadoc 리뷰: PDF, Office 파일, 웹페이지를 출처 줄을 표시하는 연결된 Markdown 위키로 만듭니다. 클라우드 모델이나 로컬 Ollama를 씁니다.",
    twitterDescription: "문서를 출처 줄이 달린 Markdown 위키로. 자체 호스팅, AGPL-3.0, 클라우드나 Ollama 모델.",
    audience: "내 문서를 출처가 달린 위키로 만들고 모델, 하드웨어, 데이터 흐름을 알고 싶은 사람.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "synthadoc 리뷰",
    targetKeywords: [
      "synthadoc 리뷰",
      "synthadoc",
      "synthadoc 설치",
      "synthadoc ollama",
      "llm wiki",
      "karpathy llm wiki",
      "obsidian llm wiki"
    ],
    current_models_mentioned: [
      "Gemini Flash",
      "Ollama",
      "qwen3.5:4b"
    ],
    current_hardware_mentioned: [
      "Windows",
      "Mac",
      "Linux"
    ],
    leadAnswerBlock: "**Synthadoc은 PDF, Office 파일, 웹페이지를 주장마다 근거 줄을 표시하는 연결된 Markdown 위키로 만듭니다.** [README](https://github.com/axoviq-ai/synthadoc#readme)의 기본값은 클라우드 모델 Gemini Flash이며, 로컬 Ollama로도 실행할 수 있지만 README는 그 로컬 모델에 GPU가 필요하다고 합니다.",
    quickAnswerTop: {
      ko: {
        question: "Synthadoc을 쓰면 문서가 내 컴퓨터에 남나요?",
        answer: "위키는 디스크에 있는 Markdown 파일이지만, 자료의 텍스트와 질문은 설정한 모델 제공업체로 전송됩니다. [README](https://github.com/axoviq-ai/synthadoc#readme)는 Gemini Flash를 기본으로 들고 그 밖의 클라우드 의존은 없다고 밝힙니다. 이 단계를 로컬에 두려면 Ollama를 선택하십시오.",
        bullets: [
          "모든 서술에 원문 줄 인용이 달립니다.",
          "PDF, Word, PowerPoint, 스프레드시트, 웹 페이지, 이미지, 동영상을 읽습니다.",
          "AGPL-3.0 라이선스이며 1.6.1 버전은 2026년 12월 30일자입니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Synthadoc 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Synthadoc이란",
        anchor: "what-is-synthadoc"
      },
      {
        label: "구하는 방법",
        anchor: "get-it"
      },
      {
        label: "Synthadoc 설정 방법",
        anchor: "setup-guide"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 앱과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Synthadoc은 문서를 링크된 Markdown 위키로 만들고 각 서술의 원문 줄을 표시합니다."
          },
          {
            type: "plain-terms",
            text: "pip 또는 Docker로 설치하고 언어 모델을 고른 뒤 문서를 추가하면 웹 페이지, 터미널, Obsidian에서 질문할 수 있습니다."
          }
        ],
        items: [
          "유지보수: 1.6.1 버전이 2026년 12월 30일에 공개되었습니다.",
          "모델: Gemini, Groq, Anthropic, OpenAI, DeepSeek, MiniMax, Qwen, Kimi 또는 Ollama와 Claude Code, Opencode 명령줄 도구입니다.",
          "설치: Python 3.11 이상 또는 Docker 이미지이며 터미널이 필요합니다.",
          "인터페이스: 명령줄, 웹 페이지, Obsidian 플러그인, MCP 서버입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Synthadoc을 설치, 실행, 측정하지 않았으며 서술은 개발사의 페이지와 저장소에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Synthadoc 설치 전에",
        content: "**설치하기 전에 어떤 모델 제공업체가 문서를 읽어도 되는지, 내 하드웨어에서 로컬 모델이 돌아가는지 정하십시오.**",
        items: [
          "모델 선택: [README](https://github.com/axoviq-ai/synthadoc#readme)의 기본값은 클라우드 모델 Gemini Flash이며 Ollama의 로컬 모델에는 GPU가 필요하다고 합니다.",
          "속도와 남은 문제: README는 GPU 없는 i7 노트북에서 질문 하나에 약 15분이 걸렸다고 측정했습니다. 1.6.1에서 대기 페이지와 소스 다시 가져오기에 관한 [이슈 679~681](https://github.com/axoviq-ai/synthadoc/issues)은 해결되었고, 확인 시점에 열려 있던 [이슈 692](https://github.com/axoviq-ai/synthadoc/issues/692)는 서버가 실행 중일 때 restore --force가 위키를 덮어쓸 수 있다고 알립니다.",
          "주의: 로그인은 기본적으로 꺼져 있으므로 README의 Docker 명령처럼 포트를 127.0.0.1에 두십시오. AGPL-3.0 라이선스가 적용되므로 회사에서 쓰기 전에 읽어 보십시오.",
          "대안: 태그 기능이 있는 노트 앱 [Atomic](/ko/power-local-llm/atomic-review), MCP로 Markdown 기억을 제공하는 [Basic Memory](/ko/power-local-llm/basic-memory-review), 자체 호스팅 노트북 [Open Notebook](/ko/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-synthadoc",
        title: "Synthadoc이란",
        content: [
          "**Synthadoc은 지식 컴파일러입니다. 질문할 때 문서 조각을 검색하는 대신, 자료를 추가하는 시점에 언어 모델이 위키 페이지를 쓰고 서로 연결합니다.** [README](https://github.com/axoviq-ai/synthadoc#readme)에 따르면 모순과 고아 페이지를 표시하고, 모든 가져오기와 비용을 감사 데이터베이스에 기록하며, 결과를 Obsidian이나 어떤 편집기로도 열 수 있는 Markdown으로 저장합니다.",
          "Axoviq Technologies Inc.가 공개하며, 이 회사는 스스로를 에이전트형 AI 기업이라고 소개합니다. README는 버전 1.6.1을 Community Edition으로 표기하고 유료 버전은 설명하지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "구하는 방법",
        content: [
          "**Synthadoc은 명령줄에서 pip으로 설치하거나 Docker 이미지로 실행하며, README에는 설치 파일이 언급되어 있지 않습니다.** README의 단계는 실행하기 전에 읽으십시오."
        ],
        columns: [
          "항목",
          "구하는 방법"
        ],
        rows: [
          {
            "항목": "pip",
            "구하는 방법": "[pip install \"synthadoc[vectors]\"](https://pypi.org/project/synthadoc/), Python 3.11 이상"
          },
          {
            "항목": "Docker",
            "구하는 방법": "Docker Hub의 chenp/synthadoc 이미지(amd64, arm64)"
          },
          {
            "항목": "Obsidian",
            "구하는 방법": "패키지에 포함되며 새 위키에 추가됩니다"
          },
          {
            "항목": "가격",
            "구하는 방법": "소프트웨어는 무료이며 모델 제공업체는 각자 사용량을 청구합니다"
          },
          {
            "항목": "소스 코드",
            "구하는 방법": "[GitHub 저장소](https://github.com/axoviq-ai/synthadoc), AGPL-3.0"
          },
          {
            "항목": "웹사이트",
            "구하는 방법": "[axoviq.com/resources/synthadoc](https://axoviq.com/resources/synthadoc)"
          },
          {
            "항목": "개인정보 처리방침",
            "구하는 방법": "[axoviq.com/privacy](https://axoviq.com/privacy)"
          }
        ],
        note: "설치 후 README는 synthadoc install로 위키를 만들고 synthadoc serve로 엔진을 시작하며, 엔진은 localhost의 7070 포트에서 대기합니다. 제품 페이지에 따르면 시맨틱 검색 추가 기능은 약 65 MB의 로컬 임베딩 모델을 한 번 내려받습니다."
      },
      setup: {
        id: "setup-guide",
        title: "Synthadoc 설정 방법",
        content: [
          "**패키지를 설치해 데모 위키를 써 본 뒤 내 위키를 만듭니다. [README](https://github.com/axoviq-ai/synthadoc#readme)의 절차입니다.**"
        ],
        numberedItems: [
          "`pip install \"synthadoc[vectors]\"`(Python 3.11 이상)로 설치하거나 Docker 이미지를 사용합니다.",
          "`synthadoc install history-of-computing --target ~/wikis --demo`로 데모 위키를 만듭니다. 둘러보는 데 API 키는 필요 없습니다.",
          "`synthadoc serve -w history-of-computing`으로 시작합니다. 기본은 localhost 7070 포트입니다.",
          "API 키를 넣거나 `.synthadoc/config.toml`의 `[agents]`를 Ollama로 바꾸고 다시 시작합니다.",
          "`synthadoc install my-wiki --target ~/wikis --domain \"주제\"`로 내 위키를 만듭니다.",
          "파일을 `raw_sources/`에 넣고 `synthadoc ingest raw_sources/ --batch`, `synthadoc lint run`을 실행한 뒤 `synthadoc query`로 묻습니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**Synthadoc 자체는 Python이나 컨테이너 런타임이면 되고, 하드웨어 기준은 로컬 모델이 정합니다.**"
        ],
        items: [
          "**소프트웨어:** pip는 Python 3.11 이상, 이미지는 Docker Engine, Docker Desktop, Apple container, WSL 컨테이너(amd64·arm64).",
          "**클라우드 모델:** README에 따르면 클라우드 제공업체를 쓰면 GPU 없이도 질의가 잘 됩니다.",
          "**로컬 모델:** README는 Ollama 모델에 GPU가 필요하다고 하며, [안내](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)는 Ollama가 Apple Silicon Mac에서만 Metal을 쓴다고 합니다."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        content: [
          "**Ollama는 지원 제공업체이며 API 키가 필요 없습니다.**"
        ],
        items: [
          "**설정:** 위키 설정 파일에서 Ollama를 고릅니다. README는 모델의 사고 기능을 끄는 것도 권합니다.",
          "**Apple Silicon:** [안내](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md)는 질문당 1~3분으로 추정합니다. 측정이 아닌 개발사 추정치입니다.",
          "**검색:** 제품 페이지에 따르면 선택형 의미 검색은 약 65MB의 로컬 임베딩 모델을 한 번 내려받습니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**아래 기능은 README에 설명되어 있습니다.**"
        ],
        items: [
          "**입력.** PDF, 스프레드시트, PowerPoint, 웹 페이지, 이미지, 동영상, Word 파일, 텍스트 파일, AI 세션 기록.",
          "**인용.** 각 서술에 파일과 줄 표시가 붙고, 인용한 줄이 그 서술을 뒷받침하는지 요청 시 확인할 수 있습니다.",
          "**유지보수.** 모순, 고아 페이지, 깨진 인용을 다루는 아홉 가지 작업 흐름이며, 각각 변경을 미리 보여 주고 확인을 기다립니다.",
          "**검색.** 키워드 검색과 선택형 시맨틱 검색을 제공합니다. README에 따르면 중국어, 일본어, 한국어 텍스트는 키워드 검색에 머뭅니다. 따라서 한국어 문서에서는 같은 뜻의 다른 표현을 찾는 의미 검색을 기대하기 어렵습니다.",
          "**인터페이스.** 명령줄, 웹 페이지, Obsidian 플러그인, REST API, 12개 도구를 갖춘 MCP 서버.",
          "**팀 사용.** 버전 1.6.0에서 역할 네 가지, API 키, HTTPS를 갖춘 선택형 로그인이 추가되었습니다.",
          "**1.6.1 신기능.** 공유 서버용 Python 클라이언트 SDK(베타)와, 바뀐 웹 소스의 페이지를 다시 만들어 검토에 올리는 --refresh 옵션([릴리스 노트](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**아래는 프로젝트 문서의 예이며 테스트 결과가 아닙니다.**"
        ],
        items: [
          "**질문하기:** `synthadoc query \"보고서는 가격에 대해 뭐라고 하나요?\"`가 출처와 함께 답합니다.",
          "**웹페이지 추가:** `synthadoc ingest \"https://example.com/report\"`.",
          "**최신 유지:** `--refresh`로 바뀐 URL의 페이지를 다시 만들고 Review 탭에서 승인합니다.",
          "**Claude 등에서 사용:** 내장 MCP 서버를 연결합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**README는 선택한 언어 모델에 대한 호출을 제외하면 데이터가 내 기기에 남는다고 밝힙니다.** 기본값인 Gemini Flash 같은 클라우드 제공업체를 쓰면 자료의 텍스트와 질문이 그 업체로 전송되고, README에 따라 로컬에서 동작하는 Ollama를 쓰면 내 컴퓨터에 남습니다.",
          "요청 추적 기록은 내 컴퓨터의 파일에 저장되며, README는 백엔드로 보내는 기능은 아직 지원하지 않는다고 합니다. Axoviq의 [개인정보 처리방침](https://axoviq.com/privacy)은 웹사이트와 신고 양식에 적용되며 소프트웨어가 원격 측정 데이터를 보내는지는 밝히지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 2027년 1월 1일에 확인한 문서를 기준으로 한 설명입니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**기본으로 검토된다고 생각하기.** 템플릿 설치는 새 페이지를 대기시키지만, 그 외에는 검토를 켜기 전까지 바로 기록됩니다.",
          "**실행 중인 위키에 복원하기.** `restore --force` 전에 서버를 멈추세요([이슈 692](https://github.com/axoviq-ai/synthadoc/issues/692)).",
          "**로그인 없이 포트 열기.** 계정은 enforce 설정 후에만 생깁니다. 그전에는 localhost에 두세요.",
          "**API 키를 명령줄에 쓰기.** Docker 절차는 `.env` 파일에 둡니다([Docker 안내](https://github.com/axoviq-ai/synthadoc/blob/main/docs/docker-deploy.md)).",
          "**GPU 없이 로컬 모델 돌리기.** 답변에 몇 분씩 걸릴 수 있습니다. GPU나 클라우드 모델을 쓰세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Atomic](/ko/power-local-llm/atomic-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, 자체 호스팅",
            "가격 / 라이선스": "프리미엄 / MIT",
            "주요 차이": "Markdown 노트에 태그를 달고 연결하는 오픈소스 지식 베이스"
          },
          {
            "앱": "[Basic Memory](/ko/power-local-llm/basic-memory-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 / 라이선스": "프리미엄 / AGPL-3.0",
            "주요 차이": "어시스턴트의 기억을 Markdown 파일로 두고 MCP로 제공"
          },
          {
            "앱": "[Open Notebook](/ko/power-local-llm/open-notebook-review)",
            "플랫폼": "Mac, Windows, Linux(Docker 경유)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "출처가 달린 답변을 주는 자체 호스팅 리서치 노트북"
          }
        ],
        note: "현재 지원 플랫폼과 라이선스 조건은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Synthadoc은 무료인가요?",
            a: "소프트웨어는 AGPL-3.0으로 무료 설치할 수 있고, 클라우드 제공업체는 각자 사용량을 청구합니다. README는 작은 클라우드 모델로 17페이지를 가져오는 데 약 4센트라고 밝히며, 이는 개발사가 측정한 수치입니다."
          },
          {
            q: "Obsidian에서 쓸 수 있나요?",
            a: "README에 따르면 가능합니다. 플러그인이 포함되어 새 위키에 추가되며, 위키는 Obsidian이 열 수 있는 Markdown 파일 폴더입니다."
          },
          {
            q: "팀이 위키 하나를 공유할 수 있나요?",
            a: "버전 1.6.0부터 가능합니다. 역할 네 가지의 로그인, API 키, HTTPS는 선택 사항입니다. enforce 옵션을 설정하기 전에는 계정이 존재하지 않습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Synthadoc은 터미널에 익숙하고 문서가 많으며 출처 표시, 감사 로그, 관리 워크플로, 다양한 모델 제공업체를 갖춘 위키를 원하는 사람에게 맞습니다. 먼저 모델을 정하세요. 기본 설정은 원문을 클라우드 업체로 보내고, 로컬 Ollama는 그래픽 처리 장치가 필요합니다. 로그인을 켜거나 포트를 localhost로 제한하고, 원격 측정이 중요하면 개발사에 확인하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Synthadoc 제품 페이지](https://axoviq.com/resources/synthadoc) — 설명과 설치 방법, 2026년 12월 25일 확인.",
          "[GitHub README](https://github.com/axoviq-ai/synthadoc#readme), 2027년 1월 1일 확인 — 기능, 기본 모델, Ollama 안내, Docker 절차.",
          "[릴리스 v1.6.1](https://github.com/axoviq-ai/synthadoc/releases/tag/v1.6.1), 2026년 12월 30일.",
          "[빠른 시작 안내](https://github.com/axoviq-ai/synthadoc/blob/main/docs/user-quick-start-guide.md) — GPU 없는 Ollama.",
          "[GitHub 이슈](https://github.com/axoviq-ai/synthadoc/issues) — 679~681(종료)과 692.",
          "[PyPI synthadoc](https://pypi.org/project/synthadoc/) — 패키지 페이지.",
          "[Axoviq 개인정보 처리방침](https://axoviq.com/privacy) — 회사 소재지와 적용 범위."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Atomic 리뷰](/ko/power-local-llm/atomic-review) — 오픈소스 지식 베이스.",
          "[Basic Memory 리뷰](/ko/power-local-llm/basic-memory-review) — MCP로 제공하는 Markdown 기억.",
          "[Open Notebook 리뷰](/ko/power-local-llm/open-notebook-review) — 자체 호스팅 노트북.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 목록."
        ]
      }
    }
  }
}
