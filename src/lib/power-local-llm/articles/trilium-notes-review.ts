// Trilium Notes Review: Free Hierarchical Notes With Optional AI
// Slug: trilium-notes-review
// Companion to: logseq-review, siyuan-review, tolaria-review, hillnote-review
// Sources: triliumnotes.org, the User Guide in github.com/TriliumNext/Trilium (AI, privacy, mobile, Docker pages), GitHub releases (v0.108.1 of 2026-12-11)
// and security advisories. Refreshed 2026-12-13. No hands-on testing.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-en.webp",
    "title": "Trilium Notes Review: Free Hierarchical Notes With Optional AI",
    "seoTitle": "Trilium Notes Review: Free Self-Hosted Notes and AI",
    "intro": "Trilium Notes is a free, open-source note-taking app and personal knowledge base that runs as a desktop app on Mac, Windows and Linux or as a self-hosted server you open in a browser. Notes sit in a hierarchical tree, a note can live in several places, and an optional AI assistant can chat with your notes through a local model such as Ollama or LM Studio, or through a cloud provider you choose. This review covers what you download, what the AI can do, where your data goes and what the sources leave unconfirmed.",
    "metaDescription": "Trilium Notes review: free AGPL-3.0 hierarchical notes for Mac, Windows, Linux and your own server, with optional AI via Ollama, LM Studio or cloud.",
    "twitterDescription": "Trilium Notes review: free open-source notes on your desktop or your own server, with optional AI through Ollama, LM Studio or cloud providers. What the sources confirm and what they do not.",
    "audience": "Note-takers and self-hosters who want to know what Trilium Notes costs, how it installs, what its optional AI can touch and which claims the sources leave open.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Trilium Notes review",
    "targetKeywords": [
      "trilium notes review",
      "trilium notes app",
      "trilium notes ollama",
      "self-hosted notes app",
      "open source knowledge base app",
      "trilium ai chat",
      "trilium notes docker",
      "trilium notes alternatives",
      "is trilium notes safe",
      "trilium notes android"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes (version 0.108.1, released on 11 December 2026) is a free, AGPL-3.0 note-taking app and personal knowledge base for Mac, Windows, Linux, Android and a self-hosted server, with an optional AI assistant that is off until you switch it on.** The decisive caveat is that the AI works on your real notes: the provider you pick decides where note content goes, and the approval setting decides what runs without asking you.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Trilium Notes use a local model such as Ollama?",
        "answer": "Yes, per the docs: once the AI integration is enabled, Ollama and LM Studio are supported providers, and nothing leaves the machine running the model. The integration does nothing until you enable it and configure a provider.",
        "bullets": [
          "Any OpenAI-compatible endpoint can be added as a custom provider, such as Groq, Mistral or Together.",
          "By default the chat asks before the AI changes a note; read-only calls run on their own unless you choose Always ask.",
          "Ollama and LM Studio models have no built-in web search; adding a search provider such as SearXNG sends the search terms to that service."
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
        "label": "What Is Trilium Notes?",
        "anchor": "what-is-trilium-notes"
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
        "label": "How to Get Started",
        "anchor": "getting-started"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Trilium Notes is a free, open-source hierarchical notes app and personal knowledge base for desktop or a self-hosted server, with optional AI chat."
          },
          {
            "type": "plain-terms",
            "text": "You keep your notes in a tree on your own computer or your own server, and you can let an AI assistant search and edit them using either a model on your machine or a cloud model you choose."
          }
        ],
        "items": [
          "Maintenance: version 0.108.1 was released on 11 December 2026 and the repository was updated on 12 December 2026, so no stale-project warning applies.",
          "Cost: free, with no paid tiers, accounts or feature paywalls according to the maker.",
          "AI: optional and off by default, with local providers (Ollama, LM Studio), cloud and subscription providers and a built-in MCP server.",
          "Mobile: an official Android app since version 0.108.0; we found no official iPhone download, so iPhone users need the browser or a third-party app.",
          "Safety: AI tool calls can require approval, but the Don't ask mode and external MCP assistants are not held back by Trilium."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on triliumnotes.org, the documentation, the GitHub releases, security advisories and repository data. PromptQuorum has not installed, run or benchmarked the app, so speed, stability and answer quality are not assessed."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "What Is Trilium Notes?",
        "content": [
          "**Trilium Notes is a note-taking app built around a tree of notes, where one note can be placed in several branches of the tree.** The maintainers are Elian Doran and the community, building on the earlier work of zadam, whom the site credits for 2017 to 2024; the current repository is TriliumNext/Trilium.",
          "The site lists note types for text, Markdown, code, spreadsheets, canvas, Mermaid diagrams, mind maps and files, plus calendar, table, Kanban, geomap, presentation and dashboard views, labels and relations, note revisions, a web clipper and a REST API. Scripting uses frontend and backend JavaScript.",
          "Recent releases changed a lot. Version 0.107.0 turned text notes into a block editor with embedded and quoted notes and added approval prompts for AI tool calls; version 0.108.0 added handwriting notes (beta), a tablet layout, a Vim mode, collapsible headings and the first stable Android app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Trilium Notes is free to download for Mac, Windows, Linux and Android, and the same project also runs as a server you host yourself; the installers are on GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac",
            "How to get it": "[Trilium Notes on GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), Apple-silicon or Intel .dmg or .zip"
          },
          {
            "Option": "Windows",
            "How to get it": "[Trilium Notes on GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), x64 or ARM64 .exe or .zip"
          },
          {
            "Option": "Linux",
            "How to get it": "[Trilium Notes on GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), x64 or ARM64 AppImage, .deb, .rpm or zip; also on [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)"
          },
          {
            "Option": "Server (Docker)",
            "How to get it": "Image [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium); `docker compose up -d`, port 8080"
          },
          {
            "Option": "Server (managed)",
            "How to get it": "Third-party [PikaPods](https://www.pikapods.com/pods?run=trilium-next) hosting; no official cloud version yet"
          },
          {
            "Option": "Android",
            "How to get it": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) or APK from GitHub Releases"
          },
          {
            "Option": "iPhone",
            "How to get it": "No official download found; browser, PWA or the third-party [Trinote](https://apps.apple.com/us/app/trinote/id6761228249)"
          },
          {
            "Option": "Price",
            "How to get it": "Free; no paid tiers, accounts or feature paywalls"
          },
          {
            "Option": "Website",
            "How to get it": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy policy](https://docs.triliumnotes.org/user-guide/misc/privacy-policy); [AI privacy page](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub, AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "Version reviewed: 0.108.1 (11 December 2026), a maintenance release with two security fixes. Devices on different versions may not sync, so update server and clients together. The Docker documentation warns against the `latest` tag because it can move you to a new minor version; pin a version tag instead."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The sources give no minimum operating-system, RAM or disk figures for the desktop app.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Desktop",
            "What the sources say": "Mac (Apple silicon and Intel), Windows (x64 and ARM64), Linux (x64 and ARM64) builds on GitHub Releases"
          },
          {
            "Item": "Server",
            "What the sources say": "Docker images for AMD64, ARMv7 and ARM64; a packaged Linux server archive; Kubernetes, Cloudron, NixOS and other setups are listed in the docs"
          },
          {
            "Item": "Local AI",
            "What the sources say": "A separate Ollama or LM Studio installation; no model size or hardware figures are given"
          },
          {
            "Item": "Account",
            "What the sources say": "None; the maker states there are no accounts"
          }
        ],
        "note": "The Docker container starts as root and then runs Trilium as an unprivileged user; since 0.107.0 it can also run without root. Putting the server on the open internet needs the HTTPS and authentication settings the docs describe."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "How to Get Started",
        "content": [
          "**The steps follow the maker's documentation; PromptQuorum has not run them.**"
        ],
        "numberedItems": [
          {
            "title": "Choose desktop or server",
            "whyItMatters": "Download the installer for your system from GitHub Releases, or run the Docker image if you want browser access and sync across devices."
          },
          {
            "title": "Pin a version",
            "whyItMatters": "For Docker, use a specific version tag instead of latest, and keep the server and every desktop and mobile client on versions that sync with each other."
          },
          {
            "title": "Sync if you run a server",
            "whyItMatters": "Connect the desktop app to your own server to keep several devices in step; the docs cover sync in their Synchronization pages."
          },
          {
            "title": "Enable AI only if you want it",
            "whyItMatters": "The AI integration does nothing until you enable it and configure a provider; pick Ollama or LM Studio to keep notes on your machine, and check the permission mode in the Tools menu."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the maker's site or documentation; none has been independently tested.**"
        ],
        "items": [
          "**Tree with cloning.** Notes are organised hierarchically and one note can appear in several places, with labels, relations and workspaces (hoisting).",
          "**Search.** Fuzzy title search and full-text search, including OCR text from images and PDFs.",
          "**Protected notes.** Selected notes can be encrypted; everything else is stored unencrypted by default.",
          "**Publishing and access.** A note subtree can be published as a read-only website (server only), with TOTP multi-factor sign-in and OpenID Connect.",
          "**AI chat and tools.** Chat with your notes, an assistant that can search and edit through built-in note tools with approval prompts, and an MCP server for outside agents.",
          "**Import and handwriting.** Imports from OneNote, Notion, Evernote, Google Keep, Obsidian and others; handwriting notes are in beta."
        ],
        "note": "The AI privacy page says a local model may handle tool calls less reliably than a cloud model; the sources give no performance figures."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Your notes are stored in a SQLite database, unencrypted unless you mark a note as protected; protected notes use AES-128-CBC.** The privacy policy says Trilium Notes collects no data from your installation and has no analytics, telemetry or crash reporting. Desktop and server versions periodically ask GitHub whether a newer stable version exists, which you can turn off, and the desktop app downloads spelling dictionaries as needed. Sync, geo maps, web views and AI contact other services when you use them.",
          "The AI sends nothing until you send a message, apart from your API key when a provider's model list is fetched. With a cloud or subscription provider, the note content you expose goes to that provider; with Ollama or LM Studio the AI privacy page says nothing leaves the machine running the model. Before a tool runs, the chat can ask you to allow or deny it: Ask before changes is the starting mode, in which reads and searches run without asking, and Don't ask lets changes run too. The label #excludeFromLlm hides a note from the AI chat tools and the MCP server, and protected notes are treated like any other note while your protected session is unlocked. The MCP server is off by default; when enabled, an ETAPI token gives full read and write access, and Trilium does not ask you to approve calls made by the external assistant.",
          "Web search, when on, sends the model's search terms to the model provider's search or to the search service you added. Attachments you add go to the provider without pre-processing such as OCR. Deleted notes can be restored and edits create revisions, but attribute changes have no history."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results, and PromptQuorum has not inspected network traffic. The privacy policy names no company or person as operator and shows no last-updated date; questions go to GitHub issues."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Self-hosters** who want a free knowledge base on their own server with sync across devices.",
          "**Ollama and LM Studio users** who want an assistant that searches and edits their notes with a model on their own machine.",
          "**Power users** who like trees, relations and JavaScript scripting more than a plain folder of files."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Performance.** Speed with large databases, memory use and local-model answer quality are untested.",
          "**Privacy statements.** The policy and the AI privacy page are the maker's declarations; network traffic, link previews and the web clipper were not examined.",
          "**Mobile.** The Android app was not tested, and we found no official iPhone download.",
          "**Requirements.** No minimum OS, RAM or disk figures are published for the desktop app.",
          "**AI safety limits.** Approval prompts and the exclusion label are described in the docs; how reliably they hold and how well a model stays within a request is untested."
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
            "App": "[Logseq](/power-local-llm/logseq-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android, web",
            "Price / license": "Free; paid sync optional / AGPL-3.0",
            "Key difference": "Open-source outliner; AI only through an optional MCP server"
          },
          {
            "App": "[SiYuan](/power-local-llm/siyuan-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Free + paid sync / AGPL-3.0",
            "Key difference": "Self-hosted, block-level references, built-in AI agent"
          },
          {
            "App": "[Tolaria](/power-local-llm/tolaria-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0-or-later",
            "Key difference": "Markdown files in a Git-backed vault"
          },
          {
            "App": "[Joplin](https://joplinapp.org)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Free; paid cloud optional / open source",
            "Key difference": "Markdown notes with sync and end-to-end encryption"
          },
          {
            "App": "[Obsidian](https://obsidian.md)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Free; paid sync optional / proprietary",
            "Key difference": "Local Markdown files with links and plugins"
          }
        ],
        "note": "Confirm each app's current price, license and platforms on its own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is there an official Trilium Notes app for iPhone or Android?",
            "a": "For Android, yes: version 0.108.0 brought the first stable release, on Google Play and as an APK on GitHub. It keeps a full copy of your notes, works offline and syncs with a server of the same version. We found no official iPhone download; use the server in a browser or as a web app, or a third-party client such as Trinote."
          },
          {
            "q": "Is Trilium Notes the same as the original Trilium by zadam?",
            "a": "It builds on that project: the site credits zadam for 2017 to 2024 and Elian Doran and the community from 2024. The repository to use is TriliumNext/Trilium."
          },
          {
            "q": "Which AI providers does Trilium Notes support?",
            "a": "Anthropic, OpenAI, Google Gemini, DeepSeek and OpenRouter with API keys; the subscription options Claude Code, GitHub Copilot, Google Antigravity and OpenAI Codex; Ollama and LM Studio locally; and any OpenAI-compatible endpoint such as Groq or Mistral."
          },
          {
            "q": "How often is Trilium Notes released?",
            "a": "The GitHub releases show 0.106.0 on 25 September, 0.106.1 on 23 October, 0.107.0 on 8 November, 0.108.0 on 29 November and 0.108.1 on 11 December 2026."
          },
          {
            "q": "Is Trilium Notes safe to use?",
            "a": "Run the current release. The project publishes security advisories on GitHub, and several flaws, some rated high, were fixed in 0.107.0; 0.108.1 fixes two more issues of limited reach. Notes are unencrypted unless protected, and an internet-facing server needs HTTPS and strong sign-in settings. PromptQuorum has not audited the app."
          },
          {
            "q": "What are alternatives to Trilium Notes?",
            "a": "Joplin if you want mobile apps and end-to-end encrypted sync, Obsidian for local Markdown files (it is not open source), Logseq for an open-source outliner, SiYuan for block references and Tolaria for Markdown files in a Git vault."
          },
          {
            "q": "How do you get started with Trilium Notes?",
            "a": "Download the desktop app from GitHub Releases, or run the server with Docker if you want browser access and sync. Create notes in the tree; turn on AI in Options only if you want it."
          },
          {
            "q": "Can Trilium Notes import notes from other apps?",
            "a": "Yes, according to the project: it imports from OneNote, Notion, Evernote, Google Keep, Obsidian and other apps, and supports Markdown import and export. PromptQuorum has not tested how complete the imports are."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Trilium Notes offers a free, AGPL-3.0 tree-based knowledge base for Mac, Windows, Linux, Android and your own server, with optional AI through Ollama, LM Studio or cloud providers, and it has shipped several releases since September. Against that, the privacy policy names no operator, we found no official iPhone app, AI access to your notes needs care with the permission mode, and speed and answer quality are untested. It suits self-hosters and tree-and-relations note-takers who keep the AI off or pointed at a local model; anyone who needs audited privacy claims should treat the documentation as a declaration, not proof."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Trilium Notes website](https://triliumnotes.org) — features, platforms, license and AI summary.",
          "[Trilium Notes AI documentation](https://docs.triliumnotes.org/user-guide/llm) — providers, MCP server and warnings.",
          "[Trilium Notes privacy policy](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — data collection, telemetry and update checks.",
          "[Trilium Notes AI privacy page](https://docs.triliumnotes.org/user-guide/llm/Privacy) — data sent per provider type, web search and MCP.",
          "[Trilium Notes server documentation](https://docs.triliumnotes.org/user-guide/setup/server) — install options and configuration.",
          "[Trilium Notes Docker documentation](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — image, port and warnings.",
          "[Trilium Notes on GitHub](https://github.com/TriliumNext/Trilium) — releases, assets and license.",
          "[Trilium Notes releases](https://github.com/TriliumNext/Trilium/releases) — version dates and release notes.",
          "[Trilium Notes security advisories](https://github.com/TriliumNext/Trilium/security/advisories) — published flaws and fixed versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Logseq Review](/power-local-llm/logseq-review) — an open-source, local-first outliner with an optional MCP server.",
          "[SiYuan Review](/power-local-llm/siyuan-review) — a self-hosted knowledge workspace with a built-in AI agent.",
          "[Tolaria Review](/power-local-llm/tolaria-review) — a free desktop notes app with Markdown files in a Git-backed vault.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Trilium Notes Review: Free Hierarchical Notes With Optional AI",
      "description": "Trilium Notes review: a free, open-source hierarchical notes app and personal knowledge base for Mac, Windows, Linux and a self-hosted server, with optional AI through Ollama, LM Studio or cloud providers. Install options, privacy and what the sources leave unconfirmed.",
      "url": "https://www.promptquorum.com/power-local-llm/trilium-notes-review",
      "inLanguage": "en",
      "datePublished": "2026-11-03",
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
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Note-takers and self-hosters evaluating a free knowledge-base app with optional local AI"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Trilium Notes"
        },
        {
          "@type": "Thing",
          "name": "Personal knowledge base"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/trilium-notes-review"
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
          "name": "Trilium Notes Review",
          "item": "https://www.promptquorum.com/power-local-llm/trilium-notes-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-de.webp",
    "title": "Trilium-Notes-Rezension: Kostenlose hierarchische Notizen mit optionaler KI",
    "seoTitle": "Trilium-Notes-Rezension: Kostenlose Notizen mit KI",
    "intro": "Trilium Notes ist eine kostenlose, quelloffene Notiz-App und persönliche Wissensdatenbank, die als Desktop-App für Mac, Windows und Linux oder als selbst gehosteter Server läuft, den Sie im Browser öffnen. Notizen liegen in einem hierarchischen Baum, eine Notiz kann an mehreren Stellen stehen, und ein optionaler KI-Assistent kann mit Ihren Notizen chatten, über ein lokales Modell wie Ollama oder LM Studio oder über einen Cloud-Anbieter Ihrer Wahl. Diese Rezension behandelt, was Sie herunterladen, was die KI kann, wohin Ihre Daten gehen und was die Quellen offenlassen.",
    "metaDescription": "Trilium-Notes-Rezension: kostenlose Notizen (AGPL-3.0) für Mac, Windows, Linux und eigenen Server, mit optionaler KI über Ollama, LM Studio oder Cloud.",
    "twitterDescription": "Trilium-Notes-Rezension: kostenlose quelloffene Notizen auf Ihrem Desktop oder eigenen Server, mit optionaler KI über Ollama, LM Studio oder Cloud-Anbieter. Was die Quellen bestätigen und was nicht.",
    "audience": "Notizen-Schreiber und Selbst-Hoster, die wissen wollen, was Trilium Notes kostet, wie es sich installiert, worauf die optionale KI zugreifen kann und welche Aussagen die Quellen offenlassen.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Trilium Notes Rezension",
    "targetKeywords": [
      "trilium notes rezension",
      "trilium notes app",
      "trilium notes ollama",
      "selbst gehostete notiz app",
      "quelloffene wissensdatenbank app",
      "trilium ki chat",
      "trilium notes docker",
      "trilium notes android"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes (Version 0.108.1, veröffentlicht am 11. Dezember 2026) ist eine kostenlose Notiz-App und persönliche Wissensdatenbank unter AGPL-3.0 für Mac, Windows, Linux, Android und einen selbst gehosteten Server, mit einem optionalen KI-Assistenten, der erst nach dem Einschalten aktiv wird.** Der entscheidende Vorbehalt: Die KI arbeitet mit Ihren echten Notizen. Der gewählte Anbieter bestimmt, wohin Notizinhalte gehen, und die Freigabeeinstellung, was ohne Rückfrage läuft.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Trilium Notes ein lokales Modell wie Ollama nutzen?",
        "answer": "Ja, laut Dokumentation: Sobald die KI-Integration aktiviert ist, sind Ollama und LM Studio unterstützte Anbieter, und nichts verlässt den Rechner, auf dem das Modell läuft. Die Integration tut nichts, bis Sie sie aktivieren und einen Anbieter einrichten.",
        "bullets": [
          "Jeder OpenAI-kompatible Endpunkt lässt sich als eigener Anbieter hinzufügen, etwa Groq, Mistral oder Together.",
          "Standardmäßig fragt der Chat, bevor die KI eine Notiz ändert; reine Lesezugriffe laufen ohne Rückfrage, außer Sie wählen „Immer fragen“.",
          "Ollama- und LM-Studio-Modelle haben keine eingebaute Websuche; ein Suchanbieter wie SearXNG erhält dann die Suchbegriffe."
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
        "label": "Was ist Trilium Notes?",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "So gelingt der Einstieg",
        "anchor": "getting-started"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Trilium Notes ist eine kostenlose, quelloffene hierarchische Notiz-App und persönliche Wissensdatenbank für den Desktop oder einen selbst gehosteten Server, mit optionalem KI-Chat."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten Ihre Notizen in einem Baum auf Ihrem eigenen Rechner oder Server und können einen KI-Assistenten suchen und bearbeiten lassen, entweder mit einem Modell auf Ihrem Rechner oder mit einem Cloud-Modell Ihrer Wahl."
          }
        ],
        "items": [
          "Pflege: Version 0.108.1 erschien am 11. Dezember 2026 und das Repository wurde am 12. Dezember 2026 aktualisiert; eine Warnung vor veralteten Projekten entfällt.",
          "Kosten: kostenlos, laut Hersteller ohne kostenpflichtige Tarife, Konten oder Funktionssperren.",
          "KI: optional und standardmäßig aus, mit lokalen Anbietern (Ollama, LM Studio), Cloud- und Abo-Anbietern und einem eingebauten MCP-Server.",
          "Mobil: seit Version 0.108.0 eine offizielle Android-App; einen offiziellen iPhone-Download fanden wir nicht, dort bleiben Browser oder Drittanbieter-App.",
          "Sicherheit: KI-Werkzeugaufrufe können eine Freigabe verlangen, doch der Modus „Nicht fragen“ und externe MCP-Assistenten werden von Trilium nicht gebremst."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf triliumnotes.org, die Dokumentation, die GitHub-Releases, Sicherheitshinweise und Repository-Daten. PromptQuorum hat die App weder installiert noch ausgeführt oder gemessen; Geschwindigkeit, Stabilität und Antwortqualität werden daher nicht bewertet."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "Was ist Trilium Notes?",
        "content": [
          "**Trilium Notes ist eine Notiz-App um einen Baum aus Notizen, in dem eine Notiz in mehreren Zweigen des Baums stehen kann.** Die Betreuer sind Elian Doran und die Community, aufbauend auf der früheren Arbeit von zadam, dem die Website die Jahre 2017 bis 2024 zuschreibt; das aktuelle Repository ist TriliumNext/Trilium.",
          "Die Website nennt Notiztypen für Text, Markdown, Code, Tabellenkalkulationen, Canvas, Mermaid-Diagramme, Mind-Maps und Dateien, dazu Kalender-, Tabellen-, Kanban-, Geomap-, Präsentations- und Dashboard-Ansichten, Labels und Relationen, Notizversionen, einen Web-Clipper und eine REST-API. Skripte nutzen JavaScript im Frontend und Backend.",
          "Die letzten Releases haben viel geändert. Version 0.107.0 machte Textnotizen zu einem Blockeditor mit eingebetteten und zitierten Notizen und führte Freigabeabfragen für KI-Werkzeugaufrufe ein; Version 0.108.0 brachte Handschrift-Notizen (Beta), ein Tablet-Layout, einen Vim-Modus, einklappbare Überschriften und die erste stabile Android-App."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Trilium Notes ist für Mac, Windows, Linux und Android kostenlos herunterladbar, und dasselbe Projekt läuft auch als Server, den Sie selbst hosten; die Installer liegen auf GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Bezug": "[Trilium Notes auf GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .dmg oder .zip für Apple Silicon oder Intel"
          },
          {
            "Option": "Windows",
            "Bezug": "[Trilium Notes auf GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), x64- oder ARM64-.exe oder -.zip"
          },
          {
            "Option": "Linux",
            "Bezug": "[Trilium Notes auf GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), x64- oder ARM64-AppImage, .deb, .rpm oder .zip; auch auf [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)"
          },
          {
            "Option": "Server (Docker)",
            "Bezug": "Image [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium); `docker compose up -d`, Port 8080"
          },
          {
            "Option": "Server (verwaltet)",
            "Bezug": "Hosting durch [PikaPods](https://www.pikapods.com/pods?run=trilium-next); noch keine offizielle Cloud-Version"
          },
          {
            "Option": "Android",
            "Bezug": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) oder APK von GitHub Releases"
          },
          {
            "Option": "iPhone",
            "Bezug": "Kein offizieller Download gefunden; Browser, PWA oder das Drittanbieter-[Trinote](https://apps.apple.com/us/app/trinote/id6761228249)"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenlos; keine kostenpflichtigen Tarife, Konten oder Funktionssperren"
          },
          {
            "Option": "Website",
            "Bezug": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[Datenschutzerklärung](https://docs.triliumnotes.org/user-guide/misc/privacy-policy); [KI-Datenschutzseite](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub, AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "Geprüfte Version: 0.108.1 (11. Dezember 2026), ein Wartungsrelease mit zwei Sicherheitskorrekturen. Unterschiedliche Versionen synchronisieren eventuell nicht, aktualisieren Sie also Server und Clients gemeinsam. Die Docker-Dokumentation rät vom Tag `latest` ab, weil es Sie auf eine neue Nebenversion heben kann; legen Sie ein Versions-Tag fest."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Die Quellen nennen keine Mindestangaben zu Betriebssystem, RAM oder Speicherplatz für die Desktop-App.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Desktop",
            "Was die Quellen sagen": "Builds für Mac (Apple Silicon und Intel), Windows (x64 und ARM64), Linux (x64 und ARM64) auf GitHub Releases"
          },
          {
            "Punkt": "Server",
            "Was die Quellen sagen": "Docker-Images für AMD64, ARMv7 und ARM64; ein Linux-Serverarchiv; Kubernetes, Cloudron, NixOS und weitere Setups sind in der Dokumentation aufgeführt"
          },
          {
            "Punkt": "Lokale KI",
            "Was die Quellen sagen": "Eine separate Ollama- oder LM-Studio-Installation; Angaben zu Modellgröße oder Hardware fehlen"
          },
          {
            "Punkt": "Konto",
            "Was die Quellen sagen": "Keines; der Hersteller gibt an, dass es keine Konten gibt"
          }
        ],
        "note": "Der Docker-Container startet als Root und führt Trilium dann als unprivilegierten Nutzer aus; seit 0.107.0 kann er auch ganz ohne Root laufen. Wer den Server ins offene Internet stellt, braucht die in der Dokumentation beschriebenen HTTPS- und Anmeldeeinstellungen."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "So gelingt der Einstieg",
        "content": [
          "**Die Schritte folgen der Dokumentation des Herstellers; PromptQuorum hat sie nicht ausgeführt.**"
        ],
        "numberedItems": [
          {
            "title": "Desktop oder Server wählen",
            "whyItMatters": "Laden Sie den Installer für Ihr System von GitHub Releases, oder starten Sie das Docker-Image, wenn Sie Browserzugriff und Sync über mehrere Geräte wollen."
          },
          {
            "title": "Version festlegen",
            "whyItMatters": "Nutzen Sie bei Docker ein bestimmtes Versions-Tag statt latest, und halten Sie Server sowie alle Desktop- und Mobil-Clients auf Versionen, die miteinander synchronisieren."
          },
          {
            "title": "Bei Serverbetrieb synchronisieren",
            "whyItMatters": "Verbinden Sie die Desktop-App mit Ihrem eigenen Server, um mehrere Geräte abzugleichen; die Dokumentation behandelt Sync auf ihren Seiten zur Synchronisierung."
          },
          {
            "title": "KI nur bei Bedarf aktivieren",
            "whyItMatters": "Die KI-Integration tut nichts, bis Sie sie aktivieren und einen Anbieter einrichten; mit Ollama oder LM Studio bleiben die Notizen auf Ihrem Rechner. Prüfen Sie den Berechtigungsmodus im Menü „Tools“."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Alle folgenden Punkte stammen von der Website oder Dokumentation des Herstellers; keiner wurde unabhängig getestet.**"
        ],
        "items": [
          "**Baum mit Klonen.** Notizen sind hierarchisch geordnet, und eine Notiz kann an mehreren Stellen erscheinen, mit Labels, Relationen und Workspaces (Hoisting).",
          "**Suche.** Unscharfe Titelsuche und Volltextsuche, einschließlich OCR-Text aus Bildern und PDFs.",
          "**Geschützte Notizen.** Ausgewählte Notizen lassen sich verschlüsseln; alles andere wird standardmäßig unverschlüsselt gespeichert.",
          "**Veröffentlichen und Zugriff.** Ein Notizzweig lässt sich als schreibgeschützte Website veröffentlichen (nur Server), mit TOTP-Mehrfaktoranmeldung und OpenID Connect.",
          "**KI-Chat und Werkzeuge.** Chat mit Ihren Notizen, ein Assistent, der über eingebaute Notizwerkzeuge mit Freigabeabfragen suchen und bearbeiten kann, und ein MCP-Server für externe Agenten.",
          "**Import und Handschrift.** Importe aus OneNote, Notion, Evernote, Google Keep, Obsidian und anderen Apps; Handschrift-Notizen sind noch Beta."
        ],
        "note": "Die KI-Datenschutzseite sagt, ein lokales Modell kommt mit Werkzeugaufrufen möglicherweise weniger zuverlässig zurecht als ein Cloud-Modell; Leistungszahlen nennen die Quellen nicht."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ihre Notizen liegen in einer SQLite-Datenbank, unverschlüsselt, sofern Sie eine Notiz nicht als geschützt markieren; geschützte Notizen nutzen AES-128-CBC.** Laut Datenschutzerklärung erhebt Trilium Notes keine Daten Ihrer Installation und enthält weder Analyse noch Telemetrie oder Absturzberichte. Desktop- und Server-Version fragen regelmäßig bei GitHub nach einer neueren stabilen Version, was sich abschalten lässt, und die Desktop-App lädt bei Bedarf Rechtschreibwörterbücher. Sync, Geokarten, Web-Ansichten und KI kontaktieren andere Dienste, wenn Sie sie nutzen.",
          "Die KI sendet nichts, bis Sie eine Nachricht senden, abgesehen vom API-Schlüssel beim Abruf der Modellliste eines Anbieters. Bei Cloud- oder Abo-Anbietern gehen die freigegebenen Notizinhalte an diesen Anbieter; bei Ollama oder LM Studio verlässt laut KI-Datenschutzseite nichts den Rechner, auf dem das Modell läuft. Vor einem Werkzeugaufruf kann der Chat um Erlaubnis bitten: Start ist der Modus „Vor Änderungen fragen“, in dem Lesen und Suchen ohne Rückfrage laufen, „Nicht fragen“ lässt auch Änderungen durch. Das Label #excludeFromLlm verbirgt eine Notiz vor den KI-Werkzeugen und dem MCP-Server; geschützte Notizen werden bei entsperrter Sitzung wie jede andere behandelt. Der MCP-Server ist standardmäßig aus; aktiviert gewährt ein ETAPI-Token vollen Lese- und Schreibzugriff, und Trilium fragt bei Aufrufen des externen Assistenten nicht nach.",
          "Ist die Websuche aktiv, gehen die Suchbegriffe des Modells an die Suche des Modellanbieters oder an den von Ihnen hinzugefügten Suchdienst. Angehängte Dateien gehen ohne Vorverarbeitung wie OCR an den Anbieter. Gelöschte Notizen lassen sich wiederherstellen und Änderungen erzeugen Versionen, doch Attributänderungen haben keinen Verlauf."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse, und PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Datenschutzerklärung nennt weder Firma noch Person als Betreiber und kein Stand-Datum; Fragen gehen an die GitHub-Issues."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Selbst-Hoster**, die eine kostenlose Wissensdatenbank auf dem eigenen Server mit Sync über mehrere Geräte wollen.",
          "**Ollama- und LM-Studio-Nutzer**, die einen Assistenten wollen, der ihre Notizen mit einem Modell auf dem eigenen Rechner durchsucht und bearbeitet.",
          "**Power-User**, die Bäume, Relationen und JavaScript-Skripte einem einfachen Dateiordner vorziehen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Leistung.** Geschwindigkeit bei großen Datenbanken, Speicherverbrauch und die Qualität lokaler Modellantworten sind ungetestet.",
          "**Datenschutzaussagen.** Die Erklärung und die KI-Datenschutzseite sind Angaben des Herstellers; Netzwerkverkehr, Linkvorschauen und der Web-Clipper wurden nicht untersucht.",
          "**Mobil.** Die Android-App wurde nicht getestet, und einen offiziellen iPhone-Download fanden wir nicht.",
          "**Anforderungen.** Für die Desktop-App sind keine Mindestwerte zu Betriebssystem, RAM oder Speicherplatz veröffentlicht.",
          "**Grenzen der KI-Sicherheit.** Freigabeabfragen und Ausschluss-Label sind dokumentiert; wie zuverlässig sie greifen und ob ein Modell innerhalb der Anfrage bleibt, ist ungetestet."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Logseq](/de/power-local-llm/logseq-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android, Web",
            "Preis / Lizenz": "Gratis; bezahlter Sync optional / AGPL-3.0",
            "Hauptunterschied": "Quelloffener Outliner; KI nur über optionalen MCP-Server"
          },
          {
            "App": "[SiYuan](/de/power-local-llm/siyuan-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Gratis + bezahlter Sync / AGPL-3.0",
            "Hauptunterschied": "Selbst gehostet, Verweise auf Blockebene, eingebauter KI-Agent"
          },
          {
            "App": "[Tolaria](/de/power-local-llm/tolaria-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / AGPL-3.0-or-later",
            "Hauptunterschied": "Markdown-Dateien in einem Git-gestützten Vault"
          },
          {
            "App": "[Joplin](https://joplinapp.org)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Gratis; bezahlte Cloud optional / Open Source",
            "Hauptunterschied": "Markdown-Notizen mit Sync und Ende-zu-Ende-Verschlüsselung"
          },
          {
            "App": "[Obsidian](https://obsidian.md)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Gratis; bezahlter Sync optional / proprietär",
            "Hauptunterschied": "Lokale Markdown-Dateien mit Links und Plugins"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen jeder App vor der Entscheidung auf deren eigener Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Gibt es eine offizielle Trilium-Notes-App für iPhone oder Android?",
            "a": "Für Android ja: Version 0.108.0 brachte das erste stabile Release, bei Google Play und als APK auf GitHub. Die App hält eine vollständige Kopie Ihrer Notizen, funktioniert offline und synchronisiert mit einem Server derselben Version. Einen offiziellen iPhone-Download fanden wir nicht; nutzen Sie den Server im Browser oder als Web-App oder einen Drittanbieter-Client wie Trinote."
          },
          {
            "q": "Ist Trilium Notes dasselbe wie das ursprüngliche Trilium von zadam?",
            "a": "Es baut auf diesem Projekt auf: Die Website nennt zadam für 2017 bis 2024 und Elian Doran sowie die Community ab 2024. Das zu nutzende Repository ist TriliumNext/Trilium."
          },
          {
            "q": "Welche KI-Anbieter unterstützt Trilium Notes?",
            "a": "Anthropic, OpenAI, Google Gemini, DeepSeek und OpenRouter mit API-Schlüsseln; die Abo-Optionen Claude Code, GitHub Copilot, Google Antigravity und OpenAI Codex; Ollama und LM Studio lokal; dazu jeden OpenAI-kompatiblen Endpunkt wie Groq oder Mistral."
          },
          {
            "q": "Wie oft erscheint Trilium Notes?",
            "a": "Die GitHub-Releases zeigen 0.106.0 am 25. September, 0.106.1 am 23. Oktober, 0.107.0 am 8. November, 0.108.0 am 29. November und 0.108.1 am 11. Dezember 2026."
          },
          {
            "q": "Ist Trilium Notes sicher?",
            "a": "Nutzen Sie das aktuelle Release. Das Projekt veröffentlicht Sicherheitshinweise auf GitHub; mehrere Lücken, einige als hoch eingestuft, wurden in 0.107.0 geschlossen, 0.108.1 behebt zwei weitere Probleme mit begrenzter Reichweite. Notizen sind ohne Schutzmarkierung unverschlüsselt, und ein öffentlich erreichbarer Server braucht HTTPS und sichere Anmeldung. PromptQuorum hat die App nicht geprüft."
          },
          {
            "q": "Welche Alternativen zu Trilium Notes gibt es?",
            "a": "Joplin, wenn Sie Mobil-Apps und Ende-zu-Ende-verschlüsselten Sync wollen, Obsidian für lokale Markdown-Dateien (nicht Open Source), Logseq als quelloffenen Outliner, SiYuan für Blockverweise und Tolaria für Markdown-Dateien in einem Git-Vault."
          },
          {
            "q": "Wie beginnt man mit Trilium Notes?",
            "a": "Laden Sie die Desktop-App von GitHub Releases, oder betreiben Sie den Server per Docker, wenn Sie Browserzugriff und Sync wollen. Legen Sie Notizen im Baum an; die KI schalten Sie in den Optionen nur bei Bedarf ein."
          },
          {
            "q": "Kann Trilium Notes Notizen aus anderen Apps importieren?",
            "a": "Laut Projekt ja: aus OneNote, Notion, Evernote, Google Keep, Obsidian und weiteren Apps, dazu Markdown-Import und -Export. Wie vollständig die Importe sind, hat PromptQuorum nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Trilium Notes bietet eine kostenlose, baumbasierte Wissensdatenbank unter AGPL-3.0 für Mac, Windows, Linux, Android und den eigenen Server, mit optionaler KI über Ollama, LM Studio oder Cloud-Anbieter, und hat seit September mehrere Releases veröffentlicht. Dagegen nennt die Datenschutzerklärung keinen Betreiber, wir fanden keine offizielle iPhone-App, der KI-Zugriff auf Ihre Notizen verlangt Sorgfalt beim Berechtigungsmodus, und Geschwindigkeit und Antwortqualität sind ungetestet. Die App passt zu Selbst-Hostern und Notizen-Schreibern, die Bäume und Relationen mögen und die KI ausgeschaltet lassen oder auf ein lokales Modell richten; wer geprüfte Datenschutzangaben braucht, sollte die Dokumentation als Aussage, nicht als Beweis lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Trilium-Notes-Website](https://triliumnotes.org) — Funktionen, Plattformen, Lizenz und KI-Überblick.",
          "[Trilium-Notes-KI-Dokumentation](https://docs.triliumnotes.org/user-guide/llm) — Anbieter, MCP-Server und Warnhinweise.",
          "[Trilium-Notes-Datenschutzerklärung](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — Datenerhebung, Telemetrie und Update-Prüfungen.",
          "[Trilium-Notes-KI-Datenschutzseite](https://docs.triliumnotes.org/user-guide/llm/Privacy) — gesendete Daten je Anbietertyp, Websuche und MCP.",
          "[Trilium-Notes-Server-Dokumentation](https://docs.triliumnotes.org/user-guide/setup/server) — Installationsoptionen und Konfiguration.",
          "[Trilium-Notes-Docker-Dokumentation](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — Image, Port und Warnhinweise.",
          "[Trilium Notes auf GitHub](https://github.com/TriliumNext/Trilium) — Releases, Dateien und Lizenz.",
          "[Trilium-Notes-Releases](https://github.com/TriliumNext/Trilium/releases) — Versionsdaten und Release-Notizen.",
          "[Trilium-Notes-Sicherheitshinweise](https://github.com/TriliumNext/Trilium/security/advisories) — veröffentlichte Lücken und korrigierte Versionen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Logseq-Rezension](/de/power-local-llm/logseq-review) — ein quelloffener, lokaler Outliner mit optionalem MCP-Server.",
          "[SiYuan-Rezension](/de/power-local-llm/siyuan-review) — ein selbst gehosteter Wissens-Workspace mit eingebautem KI-Agenten.",
          "[Tolaria-Rezension](/de/power-local-llm/tolaria-review) — eine kostenlose Desktop-Notiz-App mit Markdown-Dateien in einem Git-gestützten Vault.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-es.webp",
    "title": "Reseña de Trilium Notes: notas jerárquicas gratis con IA opcional",
    "seoTitle": "Reseña de Trilium Notes: notas autoalojadas y IA",
    "intro": "Trilium Notes es una app de notas y base de conocimiento personal gratuita y de código abierto que funciona como aplicación de escritorio en Mac, Windows y Linux, o como servidor autoalojado al que accedes desde el navegador. Las notas se organizan en un árbol jerárquico, una misma nota puede estar en varios lugares y un asistente de IA opcional puede conversar con tus notas mediante un modelo local como Ollama o LM Studio, o mediante un proveedor en la nube que tú elijas. Esta reseña cubre qué se descarga, qué puede hacer la IA, adónde van tus datos y qué dejan sin confirmar las fuentes.",
    "metaDescription": "Reseña de Trilium Notes: notas jerárquicas gratis (AGPL-3.0) para Mac, Windows, Linux y tu servidor, con IA opcional vía Ollama, LM Studio o nube.",
    "twitterDescription": "Reseña de Trilium Notes: notas de código abierto gratis en tu escritorio o en tu servidor, con IA opcional mediante Ollama, LM Studio o proveedores en la nube. Qué confirman las fuentes y qué no.",
    "audience": "Personas que toman notas y que autoalojan servicios y quieren saber cuánto cuesta Trilium Notes, cómo se instala, a qué puede acceder su IA opcional y qué afirmaciones dejan abiertas las fuentes.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Trilium Notes",
    "targetKeywords": [
      "reseña trilium notes",
      "app trilium notes",
      "trilium notes ollama",
      "app de notas autoalojada",
      "base de conocimiento de código abierto",
      "trilium ia chat",
      "trilium notes docker",
      "trilium notes android",
      "logseq vs trilium"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes (versión 0.108.1, publicada el 11 de diciembre de 2026) es una app de notas y base de conocimiento personal gratuita y con licencia AGPL-3.0 para Mac, Windows, Linux, Android y un servidor autoalojado, con un asistente de IA opcional que está desactivado hasta que lo enciendes.** La salvedad decisiva: la IA trabaja con tus notas reales. El proveedor que elijas decide adónde va su contenido y el modo de permisos decide qué se ejecuta sin preguntarte.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Trilium Notes puede usar un modelo local como Ollama?",
        "answer": "Sí, según la documentación: una vez activada la integración de IA, Ollama y LM Studio son proveedores compatibles y nada sale del equipo que ejecuta el modelo. La integración no hace nada hasta que la activas y configuras un proveedor.",
        "bullets": [
          "Puedes añadir como proveedor propio cualquier endpoint compatible con OpenAI, como Groq, Mistral o Together.",
          "Por defecto el chat pregunta antes de que la IA cambie una nota; las lecturas se ejecutan solas salvo que elijas preguntar siempre.",
          "Los modelos de Ollama y LM Studio no tienen búsqueda web integrada; si añades un buscador como SearXNG, este recibe los términos."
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
        "label": "¿Qué es Trilium Notes?",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "Cómo conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo empezar",
        "anchor": "getting-started"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Trilium Notes es una app de notas jerárquica y base de conocimiento personal gratuita y de código abierto, para escritorio o un servidor autoalojado, con chat de IA opcional."
          },
          {
            "type": "plain-terms",
            "text": "Guardas tus notas en un árbol en tu propio equipo o en tu propio servidor, y puedes dejar que un asistente de IA las busque y las edite usando un modelo en tu equipo o un modelo en la nube que tú elijas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.108.1 se publicó el 11 de diciembre de 2026 y el repositorio se actualizó el 12 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Coste: gratis, sin planes de pago, cuentas ni funciones bloqueadas según el creador.",
          "IA: opcional y desactivada por defecto, con proveedores locales (Ollama, LM Studio), en la nube y por suscripción, y un servidor MCP integrado.",
          "Móvil: app oficial para Android desde la versión 0.108.0; no encontramos descarga oficial para iPhone, donde queda el navegador o una app de terceros.",
          "Seguridad: las herramientas de IA pueden pedir aprobación, pero Trilium no frena el modo de no preguntar ni a los asistentes externos por MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en triliumnotes.org, la documentación, las versiones de GitHub, los avisos de seguridad y los datos del repositorio. PromptQuorum no ha instalado, ejecutado ni medido la app, así que no evalúa velocidad, estabilidad ni calidad de las respuestas."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "¿Qué es Trilium Notes?",
        "content": [
          "**Trilium Notes es una app de notas construida en torno a un árbol de notas, donde una misma nota puede colocarse en varias ramas del árbol.** Los mantenedores son Elian Doran y la comunidad, que continúan el trabajo anterior de zadam, a quien el sitio atribuye los años 2017 a 2024; el repositorio actual es TriliumNext/Trilium.",
          "El sitio enumera tipos de nota para texto, Markdown, código, hojas de cálculo, lienzo, diagramas Mermaid, mapas mentales y archivos, además de vistas de calendario, tabla, Kanban, mapa geográfico, presentación y panel, etiquetas y relaciones, revisiones de notas, un web clipper y una API REST. Los scripts usan JavaScript de frontend y de backend.",
          "Las últimas versiones cambiaron mucho. La 0.107.0 convirtió las notas de texto en un editor de bloques con notas incrustadas y citadas, y añadió la aprobación de llamadas de la IA; la 0.108.0 sumó notas manuscritas (beta), diseño para tablet, modo Vim, encabezados plegables y la primera app estable para Android."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirla",
        "content": [
          "**Trilium Notes se descarga gratis para Mac, Windows, Linux y Android, y el mismo proyecto funciona además como servidor que alojas tú; los instaladores están en GitHub Releases.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirla"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Cómo conseguirla": "[Trilium Notes en GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .dmg o .zip para Apple silicon o Intel"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirla": "[Trilium Notes en GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .exe o .zip para x64 o ARM64"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirla": "[Trilium Notes en GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), AppImage, .deb, .rpm o .zip para x64 o ARM64; también en [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)"
          },
          {
            "Opción": "Servidor (Docker)",
            "Cómo conseguirla": "Imagen [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium); `docker compose up -d`, puerto 8080"
          },
          {
            "Opción": "Servidor (gestionado)",
            "Cómo conseguirla": "Alojamiento de terceros en [PikaPods](https://www.pikapods.com/pods?run=trilium-next); aún no hay nube oficial"
          },
          {
            "Opción": "Android",
            "Cómo conseguirla": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) o APK desde GitHub Releases"
          },
          {
            "Opción": "iPhone",
            "Cómo conseguirla": "Sin descarga oficial hallada; navegador, PWA o [Trinote](https://apps.apple.com/us/app/trinote/id6761228249), de terceros"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirla": "Gratis; sin planes de pago, cuentas ni funciones bloqueadas"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[Política de privacidad](https://docs.triliumnotes.org/user-guide/misc/privacy-policy); [página de privacidad de la IA](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirla": "[GitHub, AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "Versión revisada: 0.108.1 (11 de diciembre de 2026), una versión de mantenimiento con dos correcciones de seguridad. Las versiones distintas pueden no sincronizar, así que actualiza servidor y clientes a la vez. La documentación de Docker desaconseja la etiqueta `latest` porque puede saltar de versión menor; fija una etiqueta."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Las fuentes no dan cifras mínimas de sistema operativo, RAM ni disco para la app de escritorio.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Escritorio",
            "Qué dicen las fuentes": "Compilaciones para Mac (Apple silicon e Intel), Windows (x64 y ARM64) y Linux (x64 y ARM64) en GitHub Releases"
          },
          {
            "Elemento": "Servidor",
            "Qué dicen las fuentes": "Imágenes de Docker para AMD64, ARMv7 y ARM64; un archivo de servidor para Linux; la documentación también enumera Kubernetes, Cloudron, NixOS y otras opciones"
          },
          {
            "Elemento": "IA local",
            "Qué dicen las fuentes": "Una instalación aparte de Ollama o LM Studio; no se indican tamaños de modelo ni cifras de hardware"
          },
          {
            "Elemento": "Cuenta",
            "Qué dicen las fuentes": "Ninguna; el creador afirma que no hay cuentas"
          }
        ],
        "note": "El contenedor Docker arranca como root y después ejecuta Trilium como usuario sin privilegios; desde la 0.107.0 también puede funcionar sin root. Exponer el servidor a internet exige los ajustes de HTTPS y autenticación de la documentación."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Cómo empezar",
        "content": [
          "**Los pasos siguen la documentación del creador; PromptQuorum no los ha ejecutado.**"
        ],
        "numberedItems": [
          {
            "title": "Elige escritorio o servidor",
            "whyItMatters": "Descarga el instalador para tu sistema desde GitHub Releases, o ejecuta la imagen de Docker si quieres acceso desde el navegador y sincronización entre dispositivos."
          },
          {
            "title": "Fija una versión",
            "whyItMatters": "Con Docker, usa una etiqueta de versión concreta en lugar de latest y mantén el servidor y todos los clientes de escritorio y móvil en versiones que sincronicen entre sí."
          },
          {
            "title": "Sincroniza si usas un servidor",
            "whyItMatters": "Conecta la app de escritorio a tu propio servidor para mantener varios dispositivos al día; la documentación explica la sincronización en sus páginas de Synchronization."
          },
          {
            "title": "Activa la IA solo si la quieres",
            "whyItMatters": "La integración de IA no hace nada hasta que la activas y configuras un proveedor; con Ollama o LM Studio las notas se quedan en tu equipo. Revisa el modo de permisos en el menú de herramientas."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo que sigue procede del sitio o de la documentación del creador; nada se ha probado de forma independiente.**"
        ],
        "items": [
          "**Árbol con clonación.** Las notas se organizan de forma jerárquica y una misma nota puede aparecer en varios lugares, con etiquetas, relaciones y espacios de trabajo (hoisting).",
          "**Búsqueda.** Búsqueda aproximada por título y búsqueda de texto completo, incluido el texto OCR de imágenes y PDF.",
          "**Notas protegidas.** Se pueden cifrar notas concretas; todo lo demás se guarda sin cifrar por defecto.",
          "**Publicación y acceso.** Un subárbol de notas puede publicarse como sitio web de solo lectura (solo con servidor), con inicio de sesión multifactor TOTP y OpenID Connect.",
          "**Chat y herramientas de IA.** Conversar con tus notas, un asistente que busca y edita mediante herramientas con solicitud de aprobación y un servidor MCP para agentes externos.",
          "**Importación y escritura a mano.** Importa desde OneNote, Notion, Evernote, Google Keep, Obsidian y otras apps; las notas manuscritas están en beta."
        ],
        "note": "La página de privacidad de la IA indica que un modelo local puede gestionar las llamadas a herramientas con menos fiabilidad que un modelo en la nube; las fuentes no dan cifras de rendimiento."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Tus notas se guardan en una base de datos SQLite, sin cifrar salvo que marques una nota como protegida; las protegidas usan AES-128-CBC.** La política de privacidad dice que Trilium Notes no recopila datos de tu instalación y no tiene analítica, telemetría ni informes de fallos. Las versiones de escritorio y servidor preguntan periódicamente a GitHub si hay una versión estable nueva, algo que puedes desactivar, y la de escritorio descarga diccionarios cuando hacen falta. La sincronización, los mapas, las vistas web y la IA contactan otros servicios cuando los usas.",
          "La IA no envía nada hasta que mandas un mensaje, salvo tu clave de API al consultar la lista de modelos de un proveedor. Con un proveedor en la nube o por suscripción, el contenido que expongas llega a ese proveedor; con Ollama o LM Studio, la página de privacidad de la IA dice que nada sale del equipo que ejecuta el modelo. Antes de ejecutar una herramienta, el chat puede pedirte permiso: el modo inicial pregunta antes de los cambios y deja leer y buscar sin preguntar, y el modo de no preguntar permite también los cambios. La etiqueta #excludeFromLlm oculta una nota a las herramientas de IA y al servidor MCP, y las notas protegidas se tratan como cualquier otra mientras la sesión protegida esté abierta. El servidor MCP viene desactivado; si lo activas, un token ETAPI da acceso total de lectura y escritura y Trilium no pide aprobar las llamadas del asistente externo.",
          "Con la búsqueda web activada, los términos del modelo van a la búsqueda de su proveedor o al buscador que hayas añadido. Los adjuntos llegan al proveedor sin preprocesado como OCR. Las notas borradas se pueden recuperar y las ediciones crean revisiones, pero los cambios de atributos no tienen historial."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del creador, no resultados de auditoría, y PromptQuorum no ha inspeccionado el tráfico de red. La política de privacidad no nombra empresa ni persona responsable ni fecha de actualización; las consultas van a las incidencias de GitHub."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes autoalojan servicios** y quieren una base de conocimiento gratuita en su propio servidor con sincronización entre dispositivos.",
          "**Usuarios de Ollama y LM Studio** que quieren un asistente que busque y edite sus notas con un modelo en su propio equipo.",
          "**Usuarios avanzados** a quienes les gustan más los árboles, las relaciones y los scripts en JavaScript que una simple carpeta de archivos."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Rendimiento.** La velocidad con bases de datos grandes, el uso de memoria y la calidad de las respuestas con modelos locales no se han probado.",
          "**Declaraciones de privacidad.** La política y la página de privacidad de la IA son declaraciones del creador; no se examinaron el tráfico de red, las vistas previas de enlaces ni el web clipper.",
          "**Móvil.** La app de Android no se probó y no encontramos descarga oficial para iPhone.",
          "**Requisitos.** No se publican cifras mínimas de sistema operativo, RAM ni disco para la app de escritorio.",
          "**Límites de seguridad de la IA.** La aprobación y la etiqueta de exclusión están documentadas; no se ha probado con qué fiabilidad funcionan ni si un modelo se ciñe a la petición."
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
            "App": "[Logseq](/es/power-local-llm/logseq-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android, web",
            "Precio / licencia": "Gratis; sync de pago opcional / AGPL-3.0",
            "Diferencia clave": "Outliner de código abierto; IA solo mediante un servidor MCP opcional"
          },
          {
            "App": "[SiYuan](/es/power-local-llm/siyuan-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Gratis + sincronización de pago / AGPL-3.0",
            "Diferencia clave": "Autoalojado, referencias a nivel de bloque, agente de IA integrado"
          },
          {
            "App": "[Tolaria](/es/power-local-llm/tolaria-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0-or-later",
            "Diferencia clave": "Archivos Markdown en una bóveda respaldada por Git"
          },
          {
            "App": "[Joplin](https://joplinapp.org)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Gratis; nube de pago opcional / código abierto",
            "Diferencia clave": "Notas Markdown con sync y cifrado de extremo a extremo"
          },
          {
            "App": "[Obsidian](https://obsidian.md)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Gratis; sync de pago opcional / propietaria",
            "Diferencia clave": "Archivos Markdown locales con enlaces y plugins"
          }
        ],
        "note": "Confirma el precio, la licencia y las plataformas actuales de cada app en su propia página antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay una app oficial de Trilium Notes para iPhone o Android?",
            "a": "Para Android, sí: la versión 0.108.0 trajo la primera edición estable, en Google Play y como APK en GitHub. Guarda una copia completa de tus notas, funciona sin conexión y sincroniza con un servidor de la misma versión. No encontramos descarga oficial para iPhone; usa el servidor en el navegador o como app web, o un cliente de terceros como Trinote."
          },
          {
            "q": "¿Trilium Notes es lo mismo que el Trilium original de zadam?",
            "a": "Se basa en ese proyecto: el sitio atribuye a zadam los años 2017 a 2024 y a Elian Doran y la comunidad el periodo desde 2024. El repositorio que hay que usar es TriliumNext/Trilium."
          },
          {
            "q": "¿Qué proveedores de IA admite Trilium Notes?",
            "a": "Anthropic, OpenAI, Google Gemini, DeepSeek y OpenRouter con claves de API; las opciones por suscripción Claude Code, GitHub Copilot, Google Antigravity y OpenAI Codex; Ollama y LM Studio en local; y cualquier endpoint compatible con OpenAI como Groq o Mistral."
          },
          {
            "q": "¿Cada cuánto se publica una versión de Trilium Notes?",
            "a": "Las versiones de GitHub muestran la 0.106.0 el 25 de septiembre, la 0.106.1 el 23 de octubre, la 0.107.0 el 8 de noviembre, la 0.108.0 el 29 de noviembre y la 0.108.1 el 11 de diciembre de 2026."
          },
          {
            "q": "¿Es seguro usar Trilium Notes?",
            "a": "Usa la versión actual. El proyecto publica avisos de seguridad en GitHub; varios fallos, algunos de gravedad alta, se corrigieron en la 0.107.0, y la 0.108.1 arregla otros dos de alcance limitado. Las notas no protegidas no están cifradas y un servidor expuesto necesita HTTPS y un acceso seguro. PromptQuorum no ha auditado la app."
          },
          {
            "q": "¿Qué alternativas hay a Trilium Notes?",
            "a": "Joplin si quieres apps móviles y sincronización cifrada de extremo a extremo, Obsidian para archivos Markdown locales (no es de código abierto), Logseq como outliner abierto, SiYuan para referencias a bloques y Tolaria para Markdown en un repositorio Git."
          },
          {
            "q": "¿Cómo se empieza a usar Trilium Notes?",
            "a": "Descarga la app de escritorio desde GitHub Releases o ejecuta el servidor con Docker si quieres acceso por navegador y sincronización. Crea notas en el árbol y activa la IA en las opciones solo si la quieres."
          },
          {
            "q": "¿Puede Trilium Notes importar notas de otras apps?",
            "a": "Sí, según el proyecto: importa de OneNote, Notion, Evernote, Google Keep, Obsidian y otras apps, y admite importar y exportar Markdown. PromptQuorum no ha probado si las importaciones son completas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Trilium Notes ofrece una base de conocimiento en árbol, gratuita y AGPL-3.0, para Mac, Windows, Linux, Android y tu propio servidor, con IA opcional mediante Ollama, LM Studio o proveedores en la nube, y ha publicado varias versiones desde septiembre. En contra: la política de privacidad no nombra responsable, no encontramos app oficial para iPhone, el acceso de la IA a tus notas exige cuidar el modo de permisos y la velocidad y la calidad de las respuestas no se han probado. Encaja con quien autoaloja y prefiere árboles y relaciones, y deja la IA apagada o apuntando a un modelo local; quien necesite privacidad auditada debe leer la documentación como declaración, no como prueba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Trilium Notes](https://triliumnotes.org) — funciones, plataformas, licencia y resumen de IA.",
          "[Documentación de IA de Trilium Notes](https://docs.triliumnotes.org/user-guide/llm) — proveedores, servidor MCP y advertencias.",
          "[Política de privacidad de Trilium Notes](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — recopilación de datos, telemetría y comprobaciones de actualizaciones.",
          "[Página de privacidad de la IA de Trilium Notes](https://docs.triliumnotes.org/user-guide/llm/Privacy) — datos enviados según el tipo de proveedor, búsqueda web y MCP.",
          "[Documentación del servidor de Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server) — opciones de instalación y configuración.",
          "[Documentación de Docker de Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — imagen, puerto y advertencias.",
          "[Trilium Notes en GitHub](https://github.com/TriliumNext/Trilium) — versiones, archivos y licencia.",
          "[Versiones de Trilium Notes](https://github.com/TriliumNext/Trilium/releases) — fechas y notas de cada versión.",
          "[Avisos de seguridad de Trilium Notes](https://github.com/TriliumNext/Trilium/security/advisories) — fallos publicados y versiones corregidas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Logseq](/es/power-local-llm/logseq-review) — un outliner de código abierto, con enfoque local y servidor MCP opcional.",
          "[Reseña de SiYuan](/es/power-local-llm/siyuan-review) — un espacio de conocimiento autoalojado con agente de IA integrado.",
          "[Reseña de Tolaria](/es/power-local-llm/tolaria-review) — una app de notas de escritorio gratuita con archivos Markdown en una bóveda respaldada por Git.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-fr.webp",
    "title": "Avis sur Trilium Notes : notes hiérarchiques gratuites avec IA facultative",
    "seoTitle": "Avis sur Trilium Notes : notes auto-hébergées et IA",
    "intro": "Trilium Notes est une appli de notes et une base de connaissances personnelle, gratuite et open source, qui fonctionne comme appli de bureau sur Mac, Windows et Linux ou comme serveur auto-hébergé ouvert dans un navigateur. Les notes s’organisent en arborescence, une même note peut figurer à plusieurs endroits, et un assistant IA facultatif peut dialoguer avec vos notes via un modèle local comme Ollama ou LM Studio, ou via un fournisseur cloud de votre choix. Ce test présente ce que l’on télécharge, ce que l’IA peut faire, où vont vos données et ce que les sources laissent ouvert.",
    "metaDescription": "Avis sur Trilium Notes : notes hiérarchiques gratuites (AGPL-3.0) pour Mac, Windows, Linux et serveur, avec IA facultative via Ollama, LM Studio ou cloud.",
    "twitterDescription": "Avis sur Trilium Notes : notes open source gratuites sur votre ordinateur ou votre serveur, avec IA facultative via Ollama, LM Studio ou le cloud. Ce que les sources confirment ou non.",
    "audience": "Utilisateurs de notes et auto-hébergeurs qui veulent savoir ce que coûte Trilium Notes, comment l’installer, ce que son IA facultative peut toucher et quelles affirmations les sources laissent ouvertes.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Trilium Notes",
    "targetKeywords": [
      "test trilium notes",
      "appli trilium notes",
      "trilium notes ollama",
      "appli de notes auto-hébergée",
      "base de connaissances open source",
      "trilium ia chat",
      "trilium notes docker",
      "trilium notes android",
      "trilium mcp"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes (version 0.108.1, publiée le 11 décembre 2026) est une appli de notes et une base de connaissances personnelle gratuite sous licence AGPL-3.0 pour Mac, Windows, Linux, Android et un serveur auto-hébergé, avec un assistant IA facultatif désactivé tant que vous ne l’activez pas.** La réserve décisive : l’IA travaille sur vos vraies notes. Le fournisseur choisi détermine où va leur contenu, et le mode d’autorisation ce qui s’exécute sans vous consulter.",
    "quickAnswerTop": {
      "fr": {
        "question": "Trilium Notes peut-il utiliser un modèle local comme Ollama ?",
        "answer": "Oui, selon la documentation : une fois l’intégration IA activée, Ollama et LM Studio sont pris en charge, et rien ne quitte la machine qui exécute le modèle. L’intégration ne fait rien tant que vous ne l’activez pas et ne configurez pas un fournisseur.",
        "bullets": [
          "Tout point d’accès compatible OpenAI peut être ajouté comme fournisseur, par exemple Groq, Mistral ou Together.",
          "Par défaut, le chat demande avant que l’IA modifie une note ; les lectures passent seules, sauf si vous choisissez de toujours demander.",
          "Les modèles Ollama et LM Studio n’ont pas de recherche web intégrée ; un moteur ajouté comme SearXNG reçoit les termes."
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
        "label": "Qu’est-ce que Trilium Notes ?",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Pour bien démarrer",
        "anchor": "getting-started"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’appli",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "Trilium Notes est une appli de notes hiérarchique et une base de connaissances personnelle, gratuite et open source, pour le bureau ou un serveur auto-hébergé, avec chat IA facultatif."
          },
          {
            "type": "plain-terms",
            "text": "Vous gardez vos notes dans une arborescence sur votre propre ordinateur ou votre propre serveur, et vous pouvez laisser un assistant IA les chercher et les modifier avec un modèle sur votre machine ou un modèle cloud de votre choix."
          }
        ],
        "items": [
          "Maintenance : la version 0.108.1 est sortie le 11 décembre 2026 et le dépôt a été mis à jour le 12 décembre 2026, donc aucun avertissement de projet inactif ne s’applique.",
          "Coût : gratuit, sans offre payante, compte ni fonction verrouillée selon l’éditeur.",
          "IA : facultative et désactivée par défaut, avec fournisseurs locaux (Ollama, LM Studio), cloud et par abonnement, et un serveur MCP intégré.",
          "Mobile : appli Android officielle depuis la version 0.108.0 ; aucun téléchargement iPhone officiel trouvé, il reste le navigateur ou une appli tierce.",
          "Sécurité : les outils IA peuvent exiger une validation, mais Trilium ne bride ni le mode sans demande ni les assistants externes via MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce test repose sur triliumnotes.org, la documentation, les versions GitHub, les avis de sécurité et les données du dépôt. PromptQuorum n’a ni installé, ni exécuté, ni mesuré l’appli : vitesse, stabilité et qualité des réponses ne sont pas évaluées."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "Qu’est-ce que Trilium Notes ?",
        "content": [
          "**Trilium Notes est une appli de notes construite autour d’une arborescence, où une même note peut être placée dans plusieurs branches.** Les mainteneurs sont Elian Doran et la communauté, qui prolongent le travail de zadam, que le site mentionne pour 2017 à 2024 ; le dépôt actuel est TriliumNext/Trilium.",
          "Le site cite des types de notes pour le texte, le Markdown, le code, les tableurs, le canevas, les diagrammes Mermaid, les cartes mentales et les fichiers, ainsi que des vues calendrier, tableau, Kanban, carte géographique, présentation et tableau de bord, des étiquettes et des relations, l’historique des révisions, un web clipper et une API REST. Le scripting utilise du JavaScript côté interface et côté serveur.",
          "Les dernières versions ont beaucoup changé. La 0.107.0 a fait des notes texte un éditeur par blocs avec notes intégrées et citées, et ajouté la validation des appels d’outils IA ; la 0.108.0 a apporté les notes manuscrites (bêta), une mise en page tablette, un mode Vim, des titres repliables et la première appli Android stable."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Trilium Notes se télécharge gratuitement pour Mac, Windows, Linux et Android, et le même projet fonctionne aussi en serveur que vous hébergez ; les installateurs sont sur GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Comment l’obtenir": "[Trilium Notes sur GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .dmg ou .zip Apple silicon ou Intel"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Trilium Notes sur GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .exe ou .zip x64 ou ARM64"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "[Trilium Notes sur GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), AppImage, .deb, .rpm ou .zip en x64 ou ARM64 ; aussi sur [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)"
          },
          {
            "Option": "Serveur (Docker)",
            "Comment l’obtenir": "Image [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium) ; `docker compose up -d`, port 8080"
          },
          {
            "Option": "Serveur (géré)",
            "Comment l’obtenir": "Hébergement tiers [PikaPods](https://www.pikapods.com/pods?run=trilium-next) ; pas encore de version cloud officielle"
          },
          {
            "Option": "Android",
            "Comment l’obtenir": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) ou APK sur GitHub Releases"
          },
          {
            "Option": "iPhone",
            "Comment l’obtenir": "Aucun téléchargement officiel trouvé ; navigateur, PWA ou [Trinote](https://apps.apple.com/us/app/trinote/id6761228249) (tiers)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; ni offre payante, ni compte, ni fonction verrouillée"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) ; [page confidentialité IA](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub, AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "Version examinée : 0.108.1 (11 décembre 2026), une version de maintenance avec deux correctifs de sécurité. Des versions différentes peuvent ne pas se synchroniser : mettez à jour serveur et clients ensemble. La doc Docker déconseille l’étiquette `latest`, qui peut changer de version mineure ; fixez une étiquette."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Les sources ne donnent aucune valeur minimale de système d’exploitation, de RAM ou d’espace disque pour l’appli de bureau.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Bureau",
            "Ce que disent les sources": "Versions Mac (Apple silicon et Intel), Windows (x64 et ARM64) et Linux (x64 et ARM64) sur GitHub Releases"
          },
          {
            "Élément": "Serveur",
            "Ce que disent les sources": "Images Docker pour AMD64, ARMv7 et ARM64 ; archive de serveur Linux ; Kubernetes, Cloudron, NixOS et d’autres montages sont listés dans la doc"
          },
          {
            "Élément": "IA locale",
            "Ce que disent les sources": "Une installation distincte d’Ollama ou de LM Studio ; aucune taille de modèle ni exigence matérielle n’est indiquée"
          },
          {
            "Élément": "Compte",
            "Ce que disent les sources": "Aucun ; le créateur indique qu’il n’y a pas de comptes"
          }
        ],
        "note": "Le conteneur Docker démarre en root puis exécute Trilium avec un utilisateur non privilégié ; depuis la 0.107.0, il peut aussi tourner sans root. Exposer le serveur sur internet demande les réglages HTTPS et d’authentification de la documentation."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Pour bien démarrer",
        "content": [
          "**Les étapes suivent la documentation du créateur ; PromptQuorum ne les a pas exécutées.**"
        ],
        "numberedItems": [
          {
            "title": "Choisir bureau ou serveur",
            "whyItMatters": "Téléchargez l’installateur de votre système sur GitHub Releases, ou lancez l’image Docker si vous voulez un accès par navigateur et la synchro entre appareils."
          },
          {
            "title": "Épingler une version",
            "whyItMatters": "Avec Docker, utilisez une étiquette de version précise plutôt que latest et gardez le serveur et tous les clients de bureau et mobiles sur des versions qui se synchronisent entre elles."
          },
          {
            "title": "Synchroniser si vous avez un serveur",
            "whyItMatters": "Reliez l’appli de bureau à votre propre serveur pour garder plusieurs appareils à jour ; la doc traite de la synchro dans ses pages Synchronization."
          },
          {
            "title": "N’activer l’IA que si vous la voulez",
            "whyItMatters": "L’intégration IA ne fait rien tant que vous ne l’activez pas et ne configurez pas un fournisseur ; avec Ollama ou LM Studio, les notes restent sur votre machine. Vérifiez le mode d’autorisation dans le menu des outils."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque point ci-dessous vient du site ou de la documentation du créateur ; aucun n’a été testé de façon indépendante.**"
        ],
        "items": [
          "**Arborescence avec clonage.** Les notes sont organisées hiérarchiquement et une même note peut apparaître à plusieurs endroits, avec étiquettes, relations et espaces de travail (hoisting).",
          "**Recherche.** Recherche approximative dans les titres et recherche plein texte, y compris le texte issu de la reconnaissance de caractères (OCR) des images et des PDF.",
          "**Notes protégées.** Certaines notes peuvent être chiffrées ; tout le reste est stocké sans chiffrement par défaut.",
          "**Publication et accès.** Une sous-arborescence de notes peut être publiée comme site en lecture seule (serveur uniquement), avec connexion multifacteur TOTP et OpenID Connect.",
          "**Chat et outils IA.** Discuter avec vos notes, un assistant qui cherche et modifie via des outils avec demande de validation, et un serveur MCP pour des agents externes.",
          "**Import et écriture manuscrite.** Import depuis OneNote, Notion, Evernote, Google Keep, Obsidian et d’autres applis ; les notes manuscrites sont en bêta."
        ],
        "note": "La page confidentialité IA indique qu’un modèle local peut gérer les appels d’outils moins fiablement qu’un modèle cloud ; les sources ne donnent aucun chiffre de performance."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Vos notes sont stockées dans une base SQLite, non chiffrées sauf si vous marquez une note comme protégée ; les notes protégées utilisent AES-128-CBC.** La politique de confidentialité indique que Trilium Notes ne collecte aucune donnée de votre installation, sans analyse d’audience, télémétrie ni rapport de plantage. Les versions bureau et serveur demandent régulièrement à GitHub s’il existe une version stable plus récente, ce que vous pouvez désactiver, et la version bureau télécharge les dictionnaires nécessaires. Synchronisation, cartes, vues web et IA contactent d’autres services quand vous les utilisez.",
          "L’IA n’envoie rien tant que vous n’envoyez pas de message, hormis votre clé API pour récupérer la liste des modèles d’un fournisseur. Avec un fournisseur cloud ou par abonnement, le contenu exposé lui est transmis ; avec Ollama ou LM Studio, la page confidentialité IA indique que rien ne quitte la machine qui exécute le modèle. Avant un appel d’outil, le chat peut demander votre accord : le mode initial demande avant les modifications et laisse lire et chercher sans question, et le mode sans demande autorise aussi les modifications. L’étiquette #excludeFromLlm masque une note aux outils IA et au serveur MCP, et les notes protégées sont traitées comme les autres tant que la session protégée est ouverte. Le serveur MCP est désactivé par défaut ; activé, un jeton ETAPI donne un accès complet en lecture et écriture, et Trilium ne fait pas valider les appels de l’assistant externe.",
          "Quand la recherche web est active, les termes du modèle sont envoyés à la recherche de son fournisseur ou au moteur que vous avez ajouté. Les pièces jointes partent chez le fournisseur sans prétraitement tel que l’OCR. Les notes supprimées sont récupérables et les modifications créent des révisions, mais les changements d’attributs n’ont pas d’historique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit, et PromptQuorum n’a pas inspecté le trafic réseau. La politique ne nomme ni société ni personne responsable et n’affiche pas de date de mise à jour ; les questions passent par les tickets GitHub."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’appli",
        "items": [
          "**Les auto-hébergeurs** qui veulent une base de connaissances gratuite sur leur propre serveur, avec synchro entre appareils.",
          "**Les utilisateurs d’Ollama et de LM Studio** qui veulent un assistant qui cherche et modifie leurs notes avec un modèle sur leur propre machine.",
          "**Les utilisateurs avancés** qui préfèrent les arborescences, les relations et le scripting JavaScript à un simple dossier de fichiers."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Performances.** La vitesse avec de grandes bases, l’utilisation de la mémoire et la qualité des réponses des modèles locaux n’ont pas été testées.",
          "**Déclarations de confidentialité.** La politique et la page confidentialité IA sont des déclarations du créateur ; le trafic réseau, les aperçus de liens et le web clipper n’ont pas été examinés.",
          "**Mobile.** L’appli Android n’a pas été testée et nous n’avons trouvé aucun téléchargement iPhone officiel.",
          "**Configuration.** Aucune valeur minimale de système, de RAM ou de disque n’est publiée pour l’appli de bureau.",
          "**Limites de sécurité de l’IA.** La validation et l’étiquette d’exclusion sont documentées ; leur fiabilité et le respect de la demande par un modèle n’ont pas été testés."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "[Logseq](/fr/power-local-llm/logseq-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android, web",
            "Prix / licence": "Gratuit ; sync payante en option / AGPL-3.0",
            "Différence clé": "Outliner open source ; IA seulement via un serveur MCP facultatif"
          },
          {
            "Appli": "[SiYuan](/fr/power-local-llm/siyuan-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Gratuit + synchro payante / AGPL-3.0",
            "Différence clé": "Auto-hébergé, références par bloc, agent d’IA intégré"
          },
          {
            "Appli": "[Tolaria](/fr/power-local-llm/tolaria-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0-or-later",
            "Différence clé": "Fichiers Markdown dans un coffre géré par Git"
          },
          {
            "Appli": "[Joplin](https://joplinapp.org)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Gratuit ; cloud payant en option / open source",
            "Différence clé": "Notes Markdown avec sync et chiffrement de bout en bout"
          },
          {
            "Appli": "[Obsidian](https://obsidian.md)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Gratuit ; sync payante en option / propriétaire",
            "Différence clé": "Fichiers Markdown locaux avec liens et extensions"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre page avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Existe-t-il une appli Trilium Notes officielle pour iPhone ou Android ?",
            "a": "Pour Android, oui : la version 0.108.0 a apporté la première version stable, sur Google Play et en APK sur GitHub. Elle conserve une copie complète de vos notes, fonctionne hors ligne et se synchronise avec un serveur de même version. Nous n’avons trouvé aucun téléchargement iPhone officiel ; utilisez le serveur dans un navigateur ou en appli web, ou un client tiers comme Trinote."
          },
          {
            "q": "Trilium Notes est-il le même projet que le Trilium d’origine de zadam ?",
            "a": "Il s’appuie sur ce projet : le site attribue à zadam les années 2017 à 2024 et à Elian Doran et la communauté la suite depuis 2024. Le dépôt à utiliser est TriliumNext/Trilium."
          },
          {
            "q": "Quels fournisseurs d’IA Trilium Notes prend-il en charge ?",
            "a": "Anthropic, OpenAI, Google Gemini, DeepSeek et OpenRouter avec clés API ; les abonnements Claude Code, GitHub Copilot, Google Antigravity et OpenAI Codex ; Ollama et LM Studio en local ; et tout point d’accès compatible OpenAI comme Groq ou Mistral."
          },
          {
            "q": "À quelle fréquence Trilium Notes publie-t-il des versions ?",
            "a": "Les versions GitHub affichent la 0.106.0 le 25 septembre, la 0.106.1 le 23 octobre, la 0.107.0 le 8 novembre, la 0.108.0 le 29 novembre et la 0.108.1 le 11 décembre 2026."
          },
          {
            "q": "Trilium Notes est-il sûr ?",
            "a": "Utilisez la version actuelle. Le projet publie des avis de sécurité sur GitHub ; plusieurs failles, dont certaines classées élevées, ont été corrigées dans la 0.107.0, et la 0.108.1 en corrige deux autres de portée limitée. Les notes non protégées ne sont pas chiffrées, et un serveur exposé exige HTTPS et une connexion sûre. PromptQuorum n’a pas audité l’appli."
          },
          {
            "q": "Quelles sont les alternatives à Trilium Notes ?",
            "a": "Joplin si vous voulez des applis mobiles et une synchronisation chiffrée de bout en bout, Obsidian pour des fichiers Markdown locaux (pas open source), Logseq comme outliner libre, SiYuan pour les références de blocs et Tolaria pour du Markdown dans un dépôt Git."
          },
          {
            "q": "Comment débuter avec Trilium Notes ?",
            "a": "Téléchargez l’appli de bureau sur GitHub Releases, ou lancez le serveur avec Docker pour l’accès navigateur et la synchronisation. Créez vos notes dans l’arborescence et n’activez l’IA dans les options que si vous la voulez."
          },
          {
            "q": "Trilium Notes peut-il importer des notes d’autres applis ?",
            "a": "Oui, selon le projet : il importe depuis OneNote, Notion, Evernote, Google Keep, Obsidian et d’autres, et gère l’import et l’export Markdown. PromptQuorum n’a pas testé si les imports sont complets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Trilium Notes propose une base de connaissances arborescente gratuite, sous AGPL-3.0, pour Mac, Windows, Linux, Android et votre serveur, avec une IA facultative via Ollama, LM Studio ou des fournisseurs cloud, et plusieurs versions publiées depuis septembre. En contrepartie, la politique de confidentialité ne nomme aucun responsable, nous n’avons trouvé aucune appli iPhone officielle, l’accès de l’IA à vos notes demande d’être attentif au mode d’autorisation, et vitesse comme qualité des réponses ne sont pas testées. Il convient aux auto-hébergeurs et aux adeptes des arborescences qui laissent l’IA éteinte ou la pointent vers un modèle local ; qui exige une confidentialité auditée doit lire la documentation comme une déclaration, pas une preuve."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web de Trilium Notes](https://triliumnotes.org) — fonctions, plateformes, licence et résumé de l’IA.",
          "[Documentation IA de Trilium Notes](https://docs.triliumnotes.org/user-guide/llm) — fournisseurs, serveur MCP et avertissements.",
          "[Politique de confidentialité de Trilium Notes](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — collecte de données, télémétrie et vérifications de mise à jour.",
          "[Page confidentialité IA de Trilium Notes](https://docs.triliumnotes.org/user-guide/llm/Privacy) — données envoyées par type de fournisseur, recherche web et MCP.",
          "[Documentation serveur de Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server) — options d’installation et configuration.",
          "[Documentation Docker de Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — image, port et avertissements.",
          "[Trilium Notes sur GitHub](https://github.com/TriliumNext/Trilium) — versions, fichiers et licence.",
          "[Versions de Trilium Notes](https://github.com/TriliumNext/Trilium/releases) — dates et notes de version.",
          "[Avis de sécurité de Trilium Notes](https://github.com/TriliumNext/Trilium/security/advisories) — failles publiées et versions corrigées."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Logseq](/fr/power-local-llm/logseq-review) — un outliner open source, local d’abord, avec serveur MCP facultatif.",
          "[Avis sur SiYuan](/fr/power-local-llm/siyuan-review) — un espace de connaissances auto-hébergé avec agent d’IA intégré.",
          "[Avis sur Tolaria](/fr/power-local-llm/tolaria-review) — une appli de notes de bureau gratuite avec fichiers Markdown dans un coffre géré par Git.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-ja.webp",
    "title": "Trilium Notesレビュー：任意のAIを備えた無料の階層型ノート",
    "seoTitle": "Trilium Notesレビュー：セルフホスト型ノートとAI",
    "intro": "Trilium Notesは、無料のオープンソースのノートアプリ兼個人ナレッジベースです。Mac、Windows、Linuxのデスクトップアプリとして、または自分でホストしてブラウザで開くサーバーとして動作します。ノートは階層ツリーに並び、1つのノートを複数の場所に置けます。任意のAIアシスタントは、OllamaやLM Studioなどのローカルモデル、または自分で選んだクラウドプロバイダー経由でノートとチャットできます。このレビューでは、入手するもの、AIにできること、データの行き先、情報源が確認していない点を扱います。",
    "metaDescription": "Trilium Notesのレビュー。Mac・Windows・Linuxと自前サーバーで使える無料のAGPL-3.0階層型ノート。Ollama、LM Studio、クラウド経由の任意のAIに対応。",
    "twitterDescription": "Trilium Notesレビュー：デスクトップや自前サーバーで使える無料のオープンソースノートと、Ollama、LM Studio、クラウド経由の任意のAI。情報源が確認していること、していないこと。",
    "audience": "Trilium Notesの費用、インストール方法、任意のAIが触れる範囲、情報源が確認していない主張を知りたいノート利用者とセルフホスト派の方。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Trilium Notes レビュー",
    "targetKeywords": [
      "trilium notes レビュー",
      "trilium notes アプリ",
      "trilium notes ollama",
      "セルフホスト ノートアプリ",
      "オープンソース ナレッジベース アプリ",
      "trilium ai チャット",
      "trilium notes docker",
      "trilium notes 使い方",
      "triliumnext"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes（バージョン0.108.1、2026年12月11日公開）は、Mac、Windows、Linux、Android、自前サーバーで使える無料のAGPL-3.0ノートアプリ兼個人ナレッジベースです。任意のAIアシスタントは、有効にするまで動きません。** 重要な注意点は、AIが実際のノートを扱うことです。ノートの送信先は選ぶプロバイダーで決まり、確認なしで実行される範囲は権限モードで決まります。",
    "quickAnswerTop": {
      "ja": {
        "question": "Trilium NotesでOllamaなどのローカルモデルは使えますか？",
        "answer": "はい。ドキュメントによると、AI連携を有効にすればOllamaとLM Studioを利用でき、モデルを動かすマシンの外には何も出ません。有効化してプロバイダーを設定するまで、連携は何もしません。",
        "bullets": [
          "Groq、Mistral、TogetherなどのOpenAI互換エンドポイントも独自プロバイダーとして追加できます。",
          "初期設定では、AIがノートを変更する前にチャットが確認します。「常に確認」にしない限り、読み取りは確認なしで実行されます。",
          "OllamaとLM Studioのモデルには内蔵Web検索がありません。SearXNGなどの検索サービスを追加すると、検索語はそのサービスに送られます。"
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
        "label": "Trilium Notesとは",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "使い始めるには",
        "anchor": "getting-started"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "おすすめできる人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合・代替アプリ",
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
            "text": "Trilium Notesは、デスクトップまたはセルフホストサーバーで使える、無料のオープンソース階層型ノートアプリ兼個人ナレッジベースで、任意のAIチャットに対応します。"
          },
          {
            "type": "plain-terms",
            "text": "ノートは自分のパソコンか自分のサーバー上のツリーに保存され、自分のマシン上のモデルでも自分で選んだクラウドモデルでも、AIアシスタントにノートを検索・編集させられます。"
          }
        ],
        "items": [
          "メンテナンス：バージョン0.108.1は2026年12月11日公開、リポジトリは2026年12月12日に更新されており、停滞警告の対象外です。",
          "費用：無料。開発元によると有料プラン、アカウント、機能制限はありません。",
          "AI：任意で初期状態はオフ。ローカル（Ollama、LM Studio）、クラウド、サブスクリプション型のプロバイダーと内蔵MCPサーバーがあります。",
          "モバイル：0.108.0から公式Androidアプリがあります。公式のiPhone版ダウンロードは確認できず、ブラウザか他社製アプリを使います。",
          "安全性：AIのツール実行は承認制にできますが、「確認しない」モードや外部MCPアシスタントはTrilium側で止めません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューはtriliumnotes.org、ドキュメント、GitHubのリリース、セキュリティ勧告、リポジトリ情報に基づきます。PromptQuorumはアプリをインストール・実行・計測していないため、速度、安定性、回答品質は評価していません。"
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "Trilium Notesとは",
        "content": [
          "**Trilium Notesは、ノートのツリーを軸に作られたノートアプリで、1つのノートをツリーの複数の枝に置けます。**メンテナーはElian Doranとコミュニティで、サイトが2017年から2024年の担当として挙げるzadamの先行作業を土台にしています。現在のリポジトリはTriliumNext/Triliumです。",
          "サイトによると、ノートの種類はテキスト、Markdown、コード、スプレッドシート、キャンバス、Mermaid図、マインドマップ、ファイルで、カレンダー、テーブル、カンバン、地図、プレゼンテーション、ダッシュボードの表示、ラベルとリレーション、ノートのリビジョン、Webクリッパー、REST APIも備えます。スクリプトはフロントエンドとバックエンドのJavaScriptで書きます。",
          "最近のリリースで大きく変わりました。0.107.0でテキストノートはノートの埋め込みや引用ができるブロックエディタになり、AIのツール実行の承認が加わりました。0.108.0では手書きノート（ベータ）、タブレット向けレイアウト、Vimモード、見出しの折りたたみ、初の安定版Androidアプリが追加されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Trilium NotesはMac、Windows、Linux、Android向けに無料でダウンロードでき、同じプロジェクトを自前サーバーとしても運用できます。インストーラーはGitHub Releasesにあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Mac",
            "入手方法": "[GitHub ReleasesのTrilium Notes](https://github.com/TriliumNext/Trilium/releases/latest)、Apple siliconまたはIntel用の.dmgか.zip"
          },
          {
            "項目": "Windows",
            "入手方法": "[GitHub ReleasesのTrilium Notes](https://github.com/TriliumNext/Trilium/releases/latest)、x64またはARM64用の.exeか.zip"
          },
          {
            "項目": "Linux",
            "入手方法": "[GitHub ReleasesのTrilium Notes](https://github.com/TriliumNext/Trilium/releases/latest)、x64／ARM64のAppImage、.deb、.rpm、.zip。[Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)でも配布"
          },
          {
            "項目": "サーバー（Docker）",
            "入手方法": "Docker Hubのイメージ[triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium)、`docker compose up -d`、ポート8080"
          },
          {
            "項目": "サーバー（マネージド）",
            "入手方法": "第三者の[PikaPods](https://www.pikapods.com/pods?run=trilium-next)ホスティング。公式のクラウド版はまだなし"
          },
          {
            "項目": "Android",
            "入手方法": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium)、またはGitHub ReleasesのAPK"
          },
          {
            "項目": "iPhone",
            "入手方法": "公式版は未確認。ブラウザ、PWA、または他社製の[Trinote](https://apps.apple.com/us/app/trinote/id6761228249)"
          },
          {
            "項目": "価格",
            "入手方法": "無料。有料プラン、アカウント、機能の有料制限なし"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[プライバシーポリシー](https://docs.triliumnotes.org/user-guide/misc/privacy-policy)、[AIプライバシーページ](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub、AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "確認したバージョン：0.108.1（2026年12月11日）。セキュリティ修正2件を含む保守リリースです。バージョンが異なると同期できないことがあるため、サーバーとクライアントはまとめて更新してください。Dockerのドキュメントは`latest`タグを避け、バージョンタグの固定を勧めています。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**デスクトップアプリについて、最低OSバージョン、RAM、ディスク容量の数値は情報源に記載がありません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "デスクトップ",
            "情報源の記載": "Mac（AppleシリコンとIntel）、Windows（x64とARM64）、Linux（x64とARM64）版をGitHub Releasesで配布"
          },
          {
            "項目": "サーバー",
            "情報源の記載": "AMD64、ARMv7、ARM64用のDockerイメージ、パッケージ化されたLinuxサーバーのアーカイブ。Kubernetes、Cloudron、NixOSなどの構成もドキュメントに記載"
          },
          {
            "項目": "ローカルAI",
            "情報源の記載": "別途OllamaまたはLM Studioのインストールが必要。モデルのサイズやハードウェアの数値は示されていません"
          },
          {
            "項目": "アカウント",
            "情報源の記載": "不要。開発者はアカウントがないと述べています"
          }
        ],
        "note": "Dockerコンテナはrootで起動し、Triliumは非特権ユーザーで実行します。0.107.0からはrootなしでも動かせます。インターネットに公開する場合は、ドキュメントにあるHTTPSと認証の設定が必要です。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "使い始めるには",
        "content": [
          "**手順は開発者のドキュメントに沿ったもので、PromptQuorumは実行していません。**"
        ],
        "numberedItems": [
          {
            "title": "デスクトップかサーバーかを選ぶ",
            "whyItMatters": "お使いのシステム用のインストーラーをGitHub Releasesからダウンロードします。ブラウザからのアクセスと複数端末の同期が必要なら、Dockerイメージを動かします。"
          },
          {
            "title": "バージョンを固定する",
            "whyItMatters": "Dockerではlatestではなく特定のバージョンタグを使い、サーバーとすべてのデスクトップ・モバイル端末を同期できるバージョンに揃えます。"
          },
          {
            "title": "サーバーを動かす場合は同期する",
            "whyItMatters": "デスクトップアプリを自分のサーバーに接続すると複数端末を同じ状態に保てます。同期についてはドキュメントのSynchronizationのページにあります。"
          },
          {
            "title": "AIは使いたい場合だけ有効にする",
            "whyItMatters": "AI連携は有効化してプロバイダーを設定するまで何もしません。OllamaかLM Studioならノートは手元に残ります。ツールメニューの権限モードも確認してください。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の項目はすべて、開発者の公式サイトまたはドキュメントに基づくもので、独立した検証は行っていません。**"
        ],
        "items": [
          "**クローン対応のツリー。**ノートは階層構造で整理され、1つのノートを複数の場所に表示でき、ラベル、リレーション、ワークスペース（ホイスティング）もあります。",
          "**検索。**あいまいなタイトル検索と全文検索に対応し、画像やPDFのOCRテキストも対象です。",
          "**保護ノート。**選んだノートは暗号化できます。それ以外は初期状態で暗号化されずに保存されます。",
          "**公開とアクセス。**ノートのサブツリーを読み取り専用のWebサイトとして公開でき（サーバーのみ）、TOTPの多要素認証とOpenID Connectによるサインインに対応します。",
          "**AIチャットとツール。** ノートとの対話、承認を求めるノートツールで検索・編集するアシスタント、外部エージェント向けのMCPサーバー。",
          "**インポートと手書き。** OneNote、Notion、Evernote、Google Keep、Obsidianなどから取り込めます。手書きノートはベータ版です。"
        ],
        "note": "AIプライバシーページによると、ローカルモデルはクラウドモデルよりツール呼び出しの信頼性が低い場合があります。情報源に性能の数値はありません。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ノートはSQLiteデータベースに保存され、保護を指定しない限り暗号化されません。保護ノートはAES-128-CBCを使います。** プライバシーポリシーによると、Trilium Notesはインストール環境からデータを収集せず、解析、テレメトリ、クラッシュ報告もありません。デスクトップ版とサーバー版は新しい安定版の有無を定期的にGitHubに確認し（オフにできます）、デスクトップ版は必要に応じてスペル辞書を取得します。同期、地図、Webビュー、AIは使うと他のサービスに接続します。",
          "AIは、モデル一覧の取得時にAPIキーを送る以外、メッセージを送るまで何も送信しません。クラウドやサブスクリプション型では、公開したノート内容がそのプロバイダーに渡ります。OllamaやLM Studioでは、AIプライバシーのページによるとモデルを動かすマシンから何も出ません。ツール実行前にチャットで許可・拒否を選べます。初期モードは変更前に確認し、読み取りと検索は確認なしで、「確認しない」では変更も自動で実行されます。#excludeFromLlmラベルを付けたノートはAIツールとMCPサーバーから隠れます。保護ノートは、保護セッションが解除されている間は通常のノートと同じ扱いです。MCPサーバーは初期状態でオフです。有効にするとETAPIトークンで読み書きのフルアクセスになり、外部アシスタントの呼び出しにTriliumは承認を求めません。",
          "Web検索を有効にすると、モデルの検索語はモデル提供元の検索か、追加した検索サービスに送られます。添付ファイルはOCRなどの前処理なしでプロバイダーに送られます。削除したノートは復元でき、編集は履歴が残りますが、属性の変更には履歴がありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明で監査結果ではなく、PromptQuorumは通信内容を調べていません。ポリシーには運営者となる企業・個人名や更新日の記載がなく、質問はGitHubのIssuesで受け付けています。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "おすすめできる人",
        "items": [
          "**セルフホスト派**：自分のサーバー上で、複数端末で同期できる無料のナレッジベースが欲しい方。",
          "**OllamaとLM Studioのユーザー**：自分のマシン上のモデルでノートを検索・編集するアシスタントが欲しい方。",
          "**パワーユーザー**：ファイルのフォルダよりも、ツリー、リレーション、JavaScriptのスクリプトを好む方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**性能。**大規模なデータベースでの速度、メモリ使用量、ローカルモデルの回答品質は未検証です。",
          "**プライバシーに関する記述。**ポリシーとAIプライバシーページは開発者の申告であり、ネットワーク通信、リンクプレビュー、Webクリッパーは検証していません。",
          "**モバイル。** Androidアプリは未検証で、公式のiPhone版ダウンロードは確認できませんでした。",
          "**動作要件。**デスクトップアプリの最低OS、RAM、ディスク容量は公表されていません。",
          "**AIの安全面の限界。** 承認と除外ラベルはドキュメントに記載がありますが、確実に効くか、モデルが依頼の範囲を守るかは未検証です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替アプリ",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Logseq](/ja/power-local-llm/logseq-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android、Web",
            "価格／ライセンス": "無料、有料同期は任意 / AGPL-3.0",
            "主な違い": "オープンソースのアウトライナー。AIは任意のMCPサーバー経由のみ"
          },
          {
            "アプリ": "[SiYuan](/ja/power-local-llm/siyuan-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "無料＋有料同期／AGPL-3.0",
            "主な違い": "セルフホスト型、ブロック単位の参照、内蔵AIエージェント"
          },
          {
            "アプリ": "[Tolaria](/ja/power-local-llm/tolaria-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0-or-later",
            "主な違い": "Git管理のVaultにMarkdownファイルを保存"
          },
          {
            "アプリ": "[Joplin](https://joplinapp.org)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "無料、有料クラウドは任意 / オープンソース",
            "主な違い": "同期とエンドツーエンド暗号化があるMarkdownノート"
          },
          {
            "アプリ": "[Obsidian](https://obsidian.md)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "無料、有料同期は任意 / プロプライエタリ",
            "主な違い": "リンクとプラグインがあるローカルMarkdownファイル"
          }
        ],
        "note": "選ぶ前に、各アプリの現在の価格、ライセンス、対応環境を、それぞれのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "iPhoneやAndroid向けの公式Trilium Notesアプリはありますか？",
            "a": "Androidはあります。0.108.0で初の安定版が出て、Google PlayとGitHubのAPKで入手できます。ノートの完全なコピーを端末に持ち、オフラインで使え、同じバージョンのサーバーと同期します。iPhone版の公式ダウンロードは確認できませんでした。ブラウザやWebアプリでサーバーを使うか、Trinoteなどの他社製クライアントを使います。"
          },
          {
            "q": "Trilium Notesはzadam氏の元のTriliumと同じですか？",
            "a": "そのプロジェクトを引き継いだものです。公式サイトは2017年から2024年をzadam氏、2024年以降をElian Doran氏とコミュニティとしています。使うリポジトリはTriliumNext/Triliumです。"
          },
          {
            "q": "Trilium Notesはどのプロバイダーに対応していますか？",
            "a": "APIキーでAnthropic、OpenAI、Google Gemini、DeepSeek、OpenRouter、サブスクリプションでClaude Code、GitHub Copilot、Google Antigravity、OpenAI Codex、ローカルでOllamaとLM Studio、さらにGroqやMistralなどのOpenAI互換エンドポイントです。"
          },
          {
            "q": "Trilium Notesはどのくらいの頻度で更新されますか？",
            "a": "GitHubでは、2026年9月25日に0.106.0、10月23日に0.106.1、11月8日に0.107.0、11月29日に0.108.0、12月11日に0.108.1が公開されています。"
          },
          {
            "q": "Trilium Notesは安全ですか？",
            "a": "最新版を使ってください。プロジェクトはGitHubでセキュリティ勧告を公開しており、深刻度「高」を含む複数の脆弱性が0.107.0で、影響が限定的な2件が0.108.1で修正されました。保護していないノートは暗号化されず、公開サーバーにはHTTPSと堅牢なログイン設定が必要です。PromptQuorumは監査していません。"
          },
          {
            "q": "Trilium Notesの代替アプリは？",
            "a": "モバイルアプリとエンドツーエンド暗号化同期ならJoplin、ローカルのMarkdownファイルならObsidian（オープンソースではありません）、オープンソースのアウトライナーならLogseq、ブロック参照ならSiYuan、Git管理のMarkdownならTolariaです。"
          },
          {
            "q": "Trilium Notesの使い方は？",
            "a": "GitHub Releasesからデスクトップ版を入れるか、ブラウザ利用と同期をしたい場合はDockerでサーバーを動かします。ツリーにノートを作り、AIは必要な場合だけオプションで有効にします。"
          },
          {
            "q": "他のアプリからノートを取り込めますか？",
            "a": "プロジェクトによると、OneNote、Notion、Evernote、Google Keep、Obsidianなどから取り込め、Markdownの入出力にも対応します。取り込みがどこまで完全かは、PromptQuorumは検証していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Trilium Notesは、Mac、Windows、Linux、Android、自前サーバーで使える無料でAGPL-3.0のツリー型ナレッジベースで、Ollama、LM Studio、クラウドによる任意のAIがあり、9月以降も複数のリリースが出ています。一方で、プライバシーポリシーに運営者名がなく、公式のiPhoneアプリは確認できず、AIにノートを触らせるには権限モードへの注意が必要で、速度と回答品質は未検証です。ツリーと関係性を好むセルフホスト利用者で、AIをオフかローカルモデル向けにする人に向きます。監査済みのプライバシー保証が必要な場合、ドキュメントは証明ではなく表明として読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Trilium Notesのウェブサイト](https://triliumnotes.org) — 機能、対応環境、ライセンス、AIの概要。",
          "[Trilium NotesのAIドキュメント](https://docs.triliumnotes.org/user-guide/llm) — プロバイダー、MCPサーバー、注意事項。",
          "[Trilium Notesのプライバシーポリシー](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — データ収集、テレメトリ、更新確認。",
          "[Trilium NotesのAIプライバシーページ](https://docs.triliumnotes.org/user-guide/llm/Privacy) — プロバイダー種別ごとの送信データ、Web検索、MCP。",
          "[Trilium Notesのサーバードキュメント](https://docs.triliumnotes.org/user-guide/setup/server) — インストール方法と設定。",
          "[Trilium NotesのDockerドキュメント](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — イメージ、ポート、注意事項。",
          "[GitHubのTrilium Notes](https://github.com/TriliumNext/Trilium) — リリース、アセット、ライセンス。",
          "[Trilium Notesのリリース](https://github.com/TriliumNext/Trilium/releases) — 各バージョンの公開日とリリースノート。",
          "[Trilium Notesのセキュリティ勧告](https://github.com/TriliumNext/Trilium/security/advisories) — 公開された脆弱性と修正版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Logseqレビュー](/ja/power-local-llm/logseq-review) — 任意のMCPサーバーを備えた、オープンソースのローカルファーストなアウトライナー。",
          "[SiYuanレビュー](/ja/power-local-llm/siyuan-review) — 内蔵AIエージェントを備えたセルフホスト型ナレッジワークスペース。",
          "[Tolariaレビュー](/ja/power-local-llm/tolaria-review) — Git管理のVaultにMarkdownファイルを置く、無料のデスクトップノートアプリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-pt.webp",
    "title": "Análise do Trilium Notes: notas hierárquicas grátis com IA opcional",
    "seoTitle": "Análise do Trilium Notes: notas grátis e auto-hospedadas",
    "intro": "O Trilium Notes é um app de notas gratuito e de código aberto, além de uma base de conhecimento pessoal, que roda como app para Mac, Windows e Linux ou como um servidor próprio acessado pelo navegador. As notas ficam em uma árvore hierárquica, uma nota pode existir em vários lugares, e um assistente de IA opcional pode conversar com as suas notas por meio de um modelo local, como Ollama ou LM Studio, ou de um provedor na nuvem que você escolher. Esta análise mostra o que você baixa, o que a IA pode fazer, para onde vão os seus dados e o que as fontes deixam em aberto.",
    "metaDescription": "Análise do Trilium Notes: notas hierárquicas grátis (AGPL-3.0) para Mac, Windows, Linux e servidor próprio, com IA opcional via Ollama, LM Studio ou nuvem.",
    "twitterDescription": "Análise do Trilium Notes: notas de código aberto grátis no computador ou no seu servidor, com IA opcional via Ollama, LM Studio ou provedores na nuvem. O que as fontes confirmam e o que não confirmam.",
    "audience": "Pessoas que anotam e quem hospeda os próprios serviços e querem saber quanto custa o Trilium Notes, como ele se instala, o que a IA opcional pode acessar e que afirmações as fontes deixam em aberto.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Trilium Notes",
    "targetKeywords": [
      "análise trilium notes",
      "app trilium notes",
      "trilium notes ollama",
      "app de notas auto-hospedado",
      "base de conhecimento de código aberto",
      "trilium notes ia chat",
      "trilium notes docker"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**O Trilium Notes (versão 0.108.1, lançada em 11 de dezembro de 2026) é um app de notas e base de conhecimento pessoal gratuito, sob licença AGPL-3.0, para Mac, Windows, Linux, Android e servidor próprio, com um assistente de IA opcional que fica desligado até você ativar.** A ressalva decisiva: a IA trabalha com suas notas reais. O provedor escolhido define para onde vai o conteúdo, e o modo de permissão define o que roda sem perguntar.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Trilium Notes consegue usar um modelo local, como o Ollama?",
        "answer": "Sim, segundo a documentação: com a integração de IA ativada, Ollama e LM Studio são provedores compatíveis e nada sai da máquina que executa o modelo. A integração não faz nada até você ativá-la e configurar um provedor.",
        "bullets": [
          "Qualquer endpoint compatível com OpenAI pode ser adicionado como provedor, como Groq, Mistral ou Together.",
          "Por padrão, o chat pergunta antes de a IA alterar uma nota; leituras rodam sozinhas, a menos que você escolha perguntar sempre.",
          "Modelos do Ollama e do LM Studio não têm busca web própria; um buscador adicionado, como o SearXNG, recebe os termos."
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
        "label": "O que é o Trilium Notes?",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Como começar",
        "anchor": "getting-started"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O Trilium Notes é um app de notas hierárquico, gratuito e de código aberto, e uma base de conhecimento pessoal, para computador ou servidor próprio, com chat de IA opcional."
          },
          {
            "type": "plain-terms",
            "text": "Você guarda as notas em uma árvore no seu computador ou no seu servidor e pode deixar um assistente de IA buscar e editar essas notas, usando um modelo na sua máquina ou um modelo na nuvem à sua escolha."
          }
        ],
        "items": [
          "Manutenção: a versão 0.108.1 saiu em 11 de dezembro de 2026 e o repositório foi atualizado em 12 de dezembro de 2026, então não há aviso de projeto parado.",
          "Custo: gratuito, sem planos pagos, contas ou recursos bloqueados, segundo o criador.",
          "IA: opcional e desligada por padrão, com provedores locais (Ollama, LM Studio), na nuvem e por assinatura, além de um servidor MCP embutido.",
          "Celular: app oficial para Android desde a versão 0.108.0; não encontramos download oficial para iPhone, onde resta o navegador ou um app de terceiros.",
          "Segurança: as ferramentas de IA podem exigir aprovação, mas o Trilium não barra o modo sem perguntar nem assistentes externos via MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia em triliumnotes.org, na documentação, nas versões do GitHub, nos avisos de segurança e nos dados do repositório. O PromptQuorum não instalou, executou nem mediu o app, por isso não avalia velocidade, estabilidade ou qualidade das respostas."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "O que é o Trilium Notes?",
        "content": [
          "**O Trilium Notes é um app de notas construído em torno de uma árvore de notas, em que uma mesma nota pode ser colocada em vários ramos da árvore.** Os mantenedores são Elian Doran e a comunidade, que se baseiam no trabalho anterior de zadam, a quem o site atribui o período de 2017 a 2024; o repositório atual é o TriliumNext/Trilium.",
          "O site lista tipos de nota para texto, Markdown, código, planilhas, canvas, diagramas Mermaid, mapas mentais e arquivos, além de visões de calendário, tabela, Kanban, mapa, apresentação e painel, rótulos e relações, revisões de notas, um web clipper e uma API REST. Os scripts usam JavaScript no frontend e no backend.",
          "As últimas versões mudaram bastante. A 0.107.0 transformou as notas de texto em um editor de blocos com notas incorporadas e citadas e trouxe a aprovação das chamadas de IA; a 0.108.0 adicionou notas manuscritas (beta), layout para tablet, modo Vim, títulos recolhíveis e o primeiro app estável para Android."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O Trilium Notes pode ser baixado de graça para Mac, Windows, Linux e Android, e o mesmo projeto também roda como servidor que você hospeda; os instaladores estão no GitHub Releases.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Como obter": "[Trilium Notes no GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .dmg ou .zip para Apple silicon ou Intel"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Trilium Notes no GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), .exe ou .zip para x64 ou ARM64"
          },
          {
            "Opção": "Linux",
            "Como obter": "[Trilium Notes no GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest), AppImage, .deb, .rpm ou .zip em x64 ou ARM64; também no [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)"
          },
          {
            "Opção": "Servidor (Docker)",
            "Como obter": "Imagem [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium); `docker compose up -d`, porta 8080"
          },
          {
            "Opção": "Servidor (gerenciado)",
            "Como obter": "Hospedagem de terceiros [PikaPods](https://www.pikapods.com/pods?run=trilium-next); ainda sem nuvem oficial"
          },
          {
            "Opção": "Android",
            "Como obter": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) ou APK no GitHub Releases"
          },
          {
            "Opção": "iPhone",
            "Como obter": "Sem download oficial encontrado; navegador, PWA ou o [Trinote](https://apps.apple.com/us/app/trinote/id6761228249), de terceiros"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; sem planos pagos, contas nem recursos bloqueados"
          },
          {
            "Opção": "Site",
            "Como obter": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade](https://docs.triliumnotes.org/user-guide/misc/privacy-policy); [página de privacidade da IA](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub, AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "Versão analisada: 0.108.1 (11 de dezembro de 2026), uma versão de manutenção com duas correções de segurança. Versões diferentes podem não sincronizar, então atualize servidor e clientes juntos. A documentação do Docker desaconselha a tag `latest`, que pode pular de versão menor; fixe uma tag."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**As fontes não informam requisitos mínimos de sistema operacional, RAM ou disco para o app de computador.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "Computador",
            "O que as fontes dizem": "Builds para Mac (Apple silicon e Intel), Windows (x64 e ARM64) e Linux (x64 e ARM64) no GitHub Releases"
          },
          {
            "Item": "Servidor",
            "O que as fontes dizem": "Imagens Docker para AMD64, ARMv7 e ARM64; um arquivo de servidor Linux empacotado; Kubernetes, Cloudron, NixOS e outras instalações constam na documentação"
          },
          {
            "Item": "IA local",
            "O que as fontes dizem": "Uma instalação separada do Ollama ou do LM Studio; não há tamanho de modelo nem requisitos de hardware"
          },
          {
            "Item": "Conta",
            "O que as fontes dizem": "Nenhuma; o criador afirma que não há contas"
          }
        ],
        "note": "O contêiner Docker inicia como root e depois executa o Trilium como usuário sem privilégios; desde a 0.107.0 também pode rodar sem root. Expor o servidor à internet exige os ajustes de HTTPS e autenticação da documentação."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "Como começar",
        "content": [
          "**Os passos seguem a documentação do criador; a PromptQuorum não os executou.**"
        ],
        "numberedItems": [
          {
            "title": "Escolha computador ou servidor",
            "whyItMatters": "Baixe o instalador do seu sistema no GitHub Releases ou rode a imagem Docker se quiser acesso pelo navegador e sincronização entre dispositivos."
          },
          {
            "title": "Fixe uma versão",
            "whyItMatters": "No Docker, use uma tag de versão específica em vez de latest e mantenha o servidor e todos os clientes de desktop e celular em versões que sincronizem entre si."
          },
          {
            "title": "Sincronize se rodar um servidor",
            "whyItMatters": "Conecte o app de computador ao seu servidor para manter vários dispositivos alinhados; a documentação trata da sincronização nas páginas Synchronization."
          },
          {
            "title": "Ative a IA só se quiser",
            "whyItMatters": "A integração de IA não faz nada até você ativá-la e configurar um provedor; com Ollama ou LM Studio as notas ficam na sua máquina. Confira o modo de permissão no menu de ferramentas."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Todos os itens abaixo vêm do site ou da documentação do criador; nenhum foi testado de forma independente.**"
        ],
        "items": [
          "**Árvore com clonagem.** As notas são organizadas de forma hierárquica e uma nota pode aparecer em vários lugares, com rótulos, relações e espaços de trabalho (hoisting).",
          "**Busca.** Busca aproximada por título e busca em texto completo, incluindo texto extraído por OCR de imagens e PDFs.",
          "**Notas protegidas.** Notas selecionadas podem ser criptografadas; todo o resto é armazenado sem criptografia por padrão.",
          "**Publicação e acesso.** Uma subárvore de notas pode ser publicada como site somente leitura (apenas no servidor), com login em duas etapas por TOTP e OpenID Connect.",
          "**Chat e ferramentas de IA.** Conversa com suas notas, um assistente que busca e edita por ferramentas com pedido de aprovação e um servidor MCP para agentes externos.",
          "**Importação e escrita à mão.** Importa de OneNote, Notion, Evernote, Google Keep, Obsidian e outros apps; as notas manuscritas estão em beta."
        ],
        "note": "A página de privacidade da IA diz que um modelo local pode lidar com chamadas de ferramentas de forma menos confiável do que um modelo na nuvem; as fontes não trazem números de desempenho."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Suas notas ficam em um banco SQLite, sem criptografia a menos que você marque uma nota como protegida; as protegidas usam AES-128-CBC.** A política de privacidade diz que o Trilium Notes não coleta dados da sua instalação e não tem análise de uso, telemetria ou relatórios de falha. As versões desktop e servidor consultam periodicamente o GitHub por uma versão estável nova, o que pode ser desligado, e a versão desktop baixa dicionários quando necessário. Sincronização, mapas, visualizações web e IA contatam outros serviços quando usados.",
          "A IA não envia nada até você mandar uma mensagem, exceto sua chave de API ao buscar a lista de modelos de um provedor. Com provedor na nuvem ou por assinatura, o conteúdo exposto vai para esse provedor; com Ollama ou LM Studio, a página de privacidade da IA diz que nada sai da máquina que executa o modelo. Antes de uma ferramenta rodar, o chat pode pedir sua permissão: o modo inicial pergunta antes de alterações e permite ler e buscar sem perguntar, e o modo sem perguntar libera também as alterações. A etiqueta #excludeFromLlm esconde uma nota das ferramentas de IA e do servidor MCP, e notas protegidas são tratadas como as demais enquanto a sessão protegida estiver aberta. O servidor MCP vem desligado; ligado, um token ETAPI dá acesso total de leitura e escrita, e o Trilium não pede aprovação para chamadas do assistente externo.",
          "Com a busca na web ativada, os termos do modelo vão para a busca do provedor do modelo ou para o buscador que você adicionou. Os anexos vão ao provedor sem pré-processamento como OCR. Notas apagadas podem ser restauradas e edições geram revisões, mas mudanças de atributos não têm histórico."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do criador, não resultados de auditoria, e o PromptQuorum não inspecionou o tráfego de rede. A política não nomeia empresa ou pessoa responsável nem data de atualização; dúvidas vão para as issues do GitHub."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem hospeda os próprios serviços** e quer uma base de conhecimento gratuita no próprio servidor, com sincronização entre dispositivos.",
          "**Usuários de Ollama e LM Studio** que querem um assistente que busca e edita as notas com um modelo na própria máquina.",
          "**Usuários avançados** que preferem árvores, relações e scripts em JavaScript a uma simples pasta de arquivos."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Desempenho.** Velocidade com bancos de dados grandes, uso de memória e qualidade das respostas de modelos locais não foram testados.",
          "**Declarações de privacidade.** A política e a página de privacidade da IA são declarações do criador; o tráfego de rede, as prévias de links e o web clipper não foram examinados.",
          "**Celular.** O app Android não foi testado e não encontramos download oficial para iPhone.",
          "**Requisitos.** Não há requisitos mínimos de SO, RAM ou disco publicados para o app de computador.",
          "**Limites de segurança da IA.** A aprovação e a etiqueta de exclusão estão documentadas; não foi testado se funcionam de forma confiável nem se um modelo se atém ao pedido."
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
            "App": "[Logseq](/pt/power-local-llm/logseq-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android, web",
            "Preço / licença": "Grátis; sync pago opcional / AGPL-3.0",
            "Diferença principal": "Outliner de código aberto; IA só por um servidor MCP opcional"
          },
          {
            "App": "[SiYuan](/pt/power-local-llm/siyuan-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Grátis + sincronização paga / AGPL-3.0",
            "Diferença principal": "Auto-hospedado, referências em nível de bloco, agente de IA embutido"
          },
          {
            "App": "[Tolaria](/pt/power-local-llm/tolaria-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0-or-later",
            "Diferença principal": "Arquivos Markdown em um cofre com Git"
          },
          {
            "App": "[Joplin](https://joplinapp.org)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Grátis; nuvem paga opcional / código aberto",
            "Diferença principal": "Notas Markdown com sync e criptografia de ponta a ponta"
          },
          {
            "App": "[Obsidian](https://obsidian.md)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Grátis; sync pago opcional / proprietário",
            "Diferença principal": "Arquivos Markdown locais com links e plugins"
          }
        ],
        "note": "Confirme o preço, a licença e as plataformas de cada app na página dele antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Existe um app oficial do Trilium Notes para iPhone ou Android?",
            "a": "Para Android, sim: a versão 0.108.0 trouxe o primeiro lançamento estável, no Google Play e como APK no GitHub. O app guarda uma cópia completa das notas, funciona offline e sincroniza com um servidor da mesma versão. Não encontramos download oficial para iPhone; use o servidor no navegador ou como app web, ou um cliente de terceiros como o Trinote."
          },
          {
            "q": "O Trilium Notes é o mesmo que o Trilium original do zadam?",
            "a": "Ele se baseia nesse projeto: o site atribui a zadam os anos de 2017 a 2024 e a Elian Doran e à comunidade o período a partir de 2024. O repositório a usar é TriliumNext/Trilium."
          },
          {
            "q": "Quais provedores de IA o Trilium Notes suporta?",
            "a": "Anthropic, OpenAI, Google Gemini, DeepSeek e OpenRouter com chaves de API; as opções por assinatura Claude Code, GitHub Copilot, Google Antigravity e OpenAI Codex; Ollama e LM Studio localmente; e qualquer endpoint compatível com OpenAI, como Groq ou Mistral."
          },
          {
            "q": "Com que frequência o Trilium Notes é lançado?",
            "a": "As versões do GitHub mostram a 0.106.0 em 25 de setembro, a 0.106.1 em 23 de outubro, a 0.107.0 em 8 de novembro, a 0.108.0 em 29 de novembro e a 0.108.1 em 11 de dezembro de 2026."
          },
          {
            "q": "O Trilium Notes é seguro?",
            "a": "Use a versão atual. O projeto publica avisos de segurança no GitHub; várias falhas, algumas de gravidade alta, foram corrigidas na 0.107.0, e a 0.108.1 corrige mais duas de alcance limitado. Notas não protegidas não são criptografadas, e um servidor exposto precisa de HTTPS e login seguro. O PromptQuorum não auditou o app."
          },
          {
            "q": "Quais são as alternativas ao Trilium Notes?",
            "a": "Joplin, se você quer apps de celular e sincronização criptografada de ponta a ponta; Obsidian para arquivos Markdown locais (não é código aberto); Logseq como outliner aberto; SiYuan para referências de blocos; e Tolaria para Markdown em um repositório Git."
          },
          {
            "q": "Como começar a usar o Trilium Notes?",
            "a": "Baixe o app de desktop no GitHub Releases ou rode o servidor com Docker se quiser acesso pelo navegador e sincronização. Crie notas na árvore e ative a IA nas opções só se quiser."
          },
          {
            "q": "O Trilium Notes importa notas de outros apps?",
            "a": "Segundo o projeto, sim: importa de OneNote, Notion, Evernote, Google Keep, Obsidian e outros, com importação e exportação em Markdown. O PromptQuorum não testou se as importações são completas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Trilium Notes oferece uma base de conhecimento em árvore, gratuita e AGPL-3.0, para Mac, Windows, Linux, Android e seu próprio servidor, com IA opcional via Ollama, LM Studio ou provedores na nuvem, e lançou várias versões desde setembro. Em contrapartida, a política de privacidade não nomeia responsável, não encontramos app oficial para iPhone, o acesso da IA às notas pede atenção ao modo de permissão, e velocidade e qualidade das respostas não foram testadas. Serve a quem hospeda o próprio servidor e gosta de árvores e relações, mantendo a IA desligada ou apontada para um modelo local; quem precisa de privacidade auditada deve ler a documentação como declaração, não como prova."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Trilium Notes](https://triliumnotes.org) — recursos, plataformas, licença e resumo da IA.",
          "[Documentação de IA do Trilium Notes](https://docs.triliumnotes.org/user-guide/llm) — provedores, servidor MCP e avisos.",
          "[Política de privacidade do Trilium Notes](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — coleta de dados, telemetria e verificações de atualização.",
          "[Página de privacidade da IA do Trilium Notes](https://docs.triliumnotes.org/user-guide/llm/Privacy) — dados enviados por tipo de provedor, busca na web e MCP.",
          "[Documentação do servidor do Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server) — opções de instalação e configuração.",
          "[Documentação do Docker do Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — imagem, porta e avisos.",
          "[Trilium Notes no GitHub](https://github.com/TriliumNext/Trilium) — versões, arquivos e licença.",
          "[Versões do Trilium Notes](https://github.com/TriliumNext/Trilium/releases) — datas e notas de cada versão.",
          "[Avisos de segurança do Trilium Notes](https://github.com/TriliumNext/Trilium/security/advisories) — falhas publicadas e versões corrigidas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Logseq](/pt/power-local-llm/logseq-review) — um outliner de código aberto, com foco local e servidor MCP opcional.",
          "[Análise do SiYuan](/pt/power-local-llm/siyuan-review) — um espaço de conhecimento auto-hospedado com agente de IA embutido.",
          "[Análise do Tolaria](/pt/power-local-llm/tolaria-review) — um app de notas gratuito para computador com arquivos Markdown em um cofre com Git.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-ar.webp",
    "title": "مراجعة Trilium Notes: ملاحظات هرمية مجانية مع ذكاء اصطناعي اختياري",
    "seoTitle": "مراجعة Trilium Notes: ملاحظات مجانية وذكاء اصطناعي",
    "intro": "Trilium Notes تطبيق مجاني ومفتوح المصدر لتدوين الملاحظات وبناء قاعدة معرفة شخصية، يعمل تطبيقًا لسطح المكتب على Mac وWindows وLinux أو خادمًا تستضيفه بنفسك وتفتحه في المتصفح. تُرتَّب الملاحظات في شجرة هرمية، ويمكن أن توجد الملاحظة الواحدة في أكثر من موضع، ويمكن لمساعد ذكاء اصطناعي اختياري الدردشة مع ملاحظاتك عبر نموذج محلي مثل Ollama أو LM Studio، أو عبر مزوّد سحابي تختاره. تتناول هذه المراجعة ما تنزّله، وما يستطيع الذكاء الاصطناعي فعله، وأين تذهب بياناتك، وما تتركه المصادر دون تأكيد.",
    "metaDescription": "مراجعة Trilium Notes: ملاحظات مجانية بترخيص AGPL-3.0 لأجهزة Mac وWindows وLinux وخادمك، مع ذكاء اصطناعي اختياري عبر Ollama أو LM Studio أو السحابة.",
    "twitterDescription": "مراجعة Trilium Notes: ملاحظات مفتوحة المصدر ومجانية على سطح مكتبك أو خادمك الخاص، مع ذكاء اصطناعي اختياري عبر Ollama أو LM Studio أو مزوّدين سحابيين. ما تؤكده المصادر وما لا تؤكده.",
    "audience": "من يدوّنون الملاحظات ويستضيفون خدماتهم بأنفسهم ويريدون معرفة كلفة Trilium Notes، وطريقة تثبيته، وما يستطيع ذكاؤه الاصطناعي الاختياري الوصول إليه، وأي ادعاءات تتركها المصادر مفتوحة.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Trilium Notes",
    "targetKeywords": [
      "مراجعة trilium notes",
      "تطبيق trilium notes",
      "trilium notes مع ollama",
      "تطبيق ملاحظات مستضاف ذاتيًا",
      "تطبيق قاعدة معرفة مفتوح المصدر",
      "دردشة ذكاء اصطناعي في trilium",
      "trilium notes docker"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes (الإصدار 0.108.1، صدر في 11 ديسمبر 2026) تطبيق ملاحظات وقاعدة معرفة شخصية مجاني برخصة AGPL-3.0 لأنظمة Mac وWindows وLinux وAndroid ولخادم تستضيفه بنفسك، مع مساعد ذكاء اصطناعي اختياري يبقى معطلاً حتى تفعّله.** التحفظ الأهم أن الذكاء الاصطناعي يعمل على ملاحظاتك الفعلية: المزوّد الذي تختاره يحدد وجهة المحتوى، ووضع الأذونات يحدد ما يُنفَّذ دون سؤالك.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Trilium Notes استخدام نموذج محلي مثل Ollama؟",
        "answer": "نعم، وفق الوثائق: بعد تفعيل تكامل الذكاء الاصطناعي يكون Ollama وLM Studio مدعومين، ولا يغادر أي شيء الجهاز الذي يشغّل النموذج. ولا يفعل التكامل شيئاً حتى تفعّله وتضبط مزوّداً.",
        "bullets": [
          "يمكن إضافة أي نقطة وصول متوافقة مع OpenAI كمزوّد مخصص، مثل Groq أو Mistral أو Together.",
          "افتراضياً تسأل المحادثة قبل أن يغيّر الذكاء الاصطناعي ملاحظة، أما القراءة فتُنفَّذ دون سؤال ما لم تختر السؤال دائماً.",
          "نماذج Ollama وLM Studio بلا بحث ويب مدمج، وإضافة محرك مثل SearXNG ترسل إليه عبارات البحث."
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
        "label": "ما هو Trilium Notes؟",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "كيف تبدأ",
        "anchor": "getting-started"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "Trilium Notes تطبيق مجاني ومفتوح المصدر لتدوين الملاحظات الهرمية وبناء قاعدة معرفة شخصية، لسطح المكتب أو لخادم مستضاف ذاتيًا، مع دردشة ذكاء اصطناعي اختيارية."
          },
          {
            "type": "plain-terms",
            "text": "تحتفظ بملاحظاتك في شجرة على حاسوبك أو خادمك الخاص، ويمكنك أن تدع مساعد ذكاء اصطناعي يبحث فيها ويعدّلها بنموذج على جهازك أو بنموذج سحابي تختاره."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.108.1 في 11 ديسمبر 2026 وحُدِّث المستودع في 12 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "التكلفة: مجاني، دون خطط مدفوعة أو حسابات أو ميزات محجوبة وفق المطوّر.",
          "الذكاء الاصطناعي: اختياري ومعطّل افتراضياً، مع مزوّدين محليين (Ollama وLM Studio) وسحابيين وبالاشتراك، وخادم MCP مدمج.",
          "الجوال: تطبيق Android رسمي منذ الإصدار 0.108.0، ولم نجد تنزيلاً رسمياً لـ iPhone، فيبقى المتصفح أو تطبيق من طرف ثالث.",
          "الأمان: يمكن اشتراط الموافقة على أدوات الذكاء الاصطناعي، لكن Trilium لا يقيّد وضع عدم السؤال ولا المساعدين الخارجيين عبر MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى triliumnotes.org والوثائق وإصدارات GitHub ونشرات الأمان وبيانات المستودع. لم يثبّت PromptQuorum التطبيق ولم يشغّله أو يقِسه، لذا لا تقييم للسرعة أو الاستقرار أو جودة الإجابات."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "ما هو Trilium Notes؟",
        "content": [
          "**Trilium Notes تطبيق لتدوين الملاحظات مبني على شجرة من الملاحظات، يمكن فيها وضع الملاحظة الواحدة في عدة فروع.** المسؤولون عنه هم Elian Doran والمجتمع، بناءً على عمل zadam السابق الذي يذكره الموقع للفترة من 2017 إلى 2024؛ والمستودع الحالي هو TriliumNext/Trilium.",
          "يذكر الموقع أنواع ملاحظات للنص وMarkdown والشيفرة وجداول البيانات واللوحات (canvas) ومخططات Mermaid والخرائط الذهنية والملفات، إضافة إلى عروض التقويم والجدول وKanban والخريطة الجغرافية والعرض التقديمي ولوحة المعلومات، والوسوم والعلاقات، وإصدارات الملاحظات، ومقصّ الويب، وREST API. وتعتمد البرمجة النصية على JavaScript للواجهة الأمامية والخلفية.",
          "غيّرت الإصدارات الأخيرة الكثير. حوّل الإصدار 0.107.0 الملاحظات النصية إلى محرر كتل يتيح تضمين ملاحظات أخرى واقتباسها، وأضاف الموافقة على استدعاءات أدوات الذكاء الاصطناعي. وأضاف 0.108.0 ملاحظات الكتابة اليدوية (تجريبية) وتخطيطاً للأجهزة اللوحية ووضع Vim وعناوين قابلة للطي وأول تطبيق Android مستقر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يمكن تنزيل Trilium Notes مجاناً لأنظمة Mac وWindows وLinux وAndroid، ويعمل المشروع نفسه خادماً تستضيفه بنفسك؛ وتوجد ملفات التثبيت في GitHub Releases.**"
        ],
        "columns": [
          "الخيار",
          "مصدر الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac",
            "مصدر الحصول عليه": "[Trilium Notes على GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest)، ملف .dmg أو .zip لـ Apple silicon أو Intel"
          },
          {
            "الخيار": "Windows",
            "مصدر الحصول عليه": "[Trilium Notes على GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest)، ملف .exe أو .zip لـ x64 أو ARM64"
          },
          {
            "الخيار": "Linux",
            "مصدر الحصول عليه": "[Trilium Notes على GitHub Releases](https://github.com/TriliumNext/Trilium/releases/latest)، AppImage أو .deb أو .rpm أو Flatpak لـ x64 أو ARM64، AppImage أو .deb أو .rpm أو .zip لمعمارية x64 أو ARM64، ومتاح أيضاً على [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)"
          },
          {
            "الخيار": "الخادم (Docker)",
            "مصدر الحصول عليه": "الصورة [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium)؛ الأمر `docker compose up -d`، المنفذ 8080"
          },
          {
            "الخيار": "الخادم (مُدار)",
            "مصدر الحصول عليه": "استضافة [PikaPods](https://www.pikapods.com/pods?run=trilium-next) من طرف ثالث؛ لا توجد نسخة سحابية رسمية بعد"
          },
          {
            "الخيار": "Android",
            "مصدر الحصول عليه": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) أو ملف APK من GitHub Releases"
          },
          {
            "الخيار": "iPhone",
            "مصدر الحصول عليه": "لم نجد تنزيلاً رسمياً؛ المتصفح أو PWA أو [Trinote](https://apps.apple.com/us/app/trinote/id6761228249) من طرف ثالث"
          },
          {
            "الخيار": "السعر",
            "مصدر الحصول عليه": "مجاني؛ بلا خطط مدفوعة أو حسابات أو ميزات مقيّدة بالدفع"
          },
          {
            "الخيار": "الموقع",
            "مصدر الحصول عليه": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "مصدر الحصول عليه": "[سياسة الخصوصية](https://docs.triliumnotes.org/user-guide/misc/privacy-policy)؛ [صفحة خصوصية الذكاء الاصطناعي](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "مصدر الحصول عليه": "[GitHub، ترخيص AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "الإصدار المراجَع: 0.108.1 (11 ديسمبر 2026)، إصدار صيانة يتضمن إصلاحين أمنيين. قد لا تتزامن الإصدارات المختلفة، فحدّث الخادم والعملاء معاً. تنصح وثائق Docker بتجنب الوسم `latest` لأنه قد ينقلك إلى إصدار فرعي جديد؛ ثبّت وسماً محدداً."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**لا تذكر المصادر حدًا أدنى لنظام التشغيل أو الذاكرة أو مساحة القرص لتطبيق سطح المكتب.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "سطح المكتب",
            "ما تقوله المصادر": "إصدارات Mac (Apple silicon وIntel) وWindows (x64 وARM64) وLinux (x64 وARM64) في GitHub Releases"
          },
          {
            "البند": "الخادم",
            "ما تقوله المصادر": "صور Docker لمعماريات AMD64 وARMv7 وARM64؛ أرشيف خادم Linux مُحزَّم؛ وتُذكر في الوثائق إعدادات Kubernetes وCloudron وNixOS وغيرها"
          },
          {
            "البند": "الذكاء الاصطناعي المحلي",
            "ما تقوله المصادر": "تثبيت منفصل لـ Ollama أو LM Studio؛ ولا تُذكر أحجام نماذج أو أرقام عتاد"
          },
          {
            "البند": "الحساب",
            "ما تقوله المصادر": "لا يوجد؛ يذكر المطوّر أنه لا توجد حسابات"
          }
        ],
        "note": "تبدأ حاوية Docker بصلاحيات root ثم تشغّل Trilium بمستخدم غير مميز، ومنذ 0.107.0 يمكن تشغيلها دون root. يتطلب عرض الخادم على الإنترنت إعدادات HTTPS والمصادقة المذكورة في الوثائق."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "كيف تبدأ",
        "content": [
          "**تتبع الخطوات وثائق المطوّر؛ ولم تنفّذها PromptQuorum.**"
        ],
        "numberedItems": [
          {
            "title": "اختر سطح المكتب أو الخادم",
            "whyItMatters": "نزّل المثبّت المناسب لنظامك من GitHub Releases، أو شغّل صورة Docker إذا أردت الوصول من المتصفح والمزامنة بين الأجهزة."
          },
          {
            "title": "ثبّت إصدارًا محددًا",
            "whyItMatters": "في Docker استخدم وسم إصدار محدداً بدل latest، وأبقِ الخادم وجميع أجهزة سطح المكتب والجوال على إصدارات تتزامن فيما بينها."
          },
          {
            "title": "زامن إذا شغّلت خادمًا",
            "whyItMatters": "اربط تطبيق سطح المكتب بخادمك الخاص لإبقاء عدة أجهزة متطابقة؛ وتغطي الوثائق المزامنة في صفحات Synchronization."
          },
          {
            "title": "فعّل الذكاء الاصطناعي إن أردته فقط",
            "whyItMatters": "لا يفعل تكامل الذكاء الاصطناعي شيئاً حتى تفعّله وتضبط مزوّداً؛ ومع Ollama أو LM Studio تبقى الملاحظات على جهازك. راجع وضع الأذونات في قائمة الأدوات."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مأخوذ من موقع المطوّر أو وثائقه؛ ولم يُختبر أي منها بشكل مستقل.**"
        ],
        "items": [
          "**شجرة مع الاستنساخ.** تُنظَّم الملاحظات هرميًا ويمكن أن تظهر الملاحظة الواحدة في أكثر من موضع، مع الوسوم والعلاقات ومساحات العمل (hoisting).",
          "**البحث.** بحث تقريبي في العناوين وبحث في النص الكامل، يشمل نص OCR من الصور وملفات PDF.",
          "**الملاحظات المحمية.** يمكن تشفير ملاحظات محددة؛ وكل ما عداها مخزّن دون تشفير افتراضيًا.",
          "**النشر والوصول.** يمكن نشر شجرة فرعية من الملاحظات موقعًا للقراءة فقط (على الخادم فقط)، مع تسجيل دخول متعدد العوامل عبر TOTP وOpenID Connect.",
          "**محادثة الذكاء الاصطناعي وأدواته.** محادثة ملاحظاتك، ومساعد يبحث ويعدّل عبر أدوات تطلب الموافقة، وخادم MCP للوكلاء الخارجيين.",
          "**الاستيراد والكتابة اليدوية.** استيراد من OneNote وNotion وEvernote وGoogle Keep وObsidian وغيرها؛ وملاحظات الكتابة اليدوية تجريبية."
        ],
        "note": "تقول صفحة خصوصية الذكاء الاصطناعي إن النموذج المحلي قد يتعامل مع استدعاءات الأدوات بموثوقية أقل من النموذج السحابي؛ ولا تقدّم المصادر أرقام أداء."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تُحفظ ملاحظاتك في قاعدة بيانات SQLite دون تشفير ما لم تعلّم ملاحظة بأنها محمية، وتستخدم المحمية AES-128-CBC.** تقول سياسة الخصوصية إن Trilium Notes لا يجمع أي بيانات من تثبيتك وليس فيه تحليلات أو قياس عن بُعد أو تقارير أعطال. يسأل إصدارا سطح المكتب والخادم GitHub دورياً عن إصدار مستقر أحدث، ويمكن إيقاف ذلك، وينزّل إصدار سطح المكتب قواميس الإملاء عند الحاجة. تتصل المزامنة والخرائط وعروض الويب والذكاء الاصطناعي بخدمات أخرى عند استخدامها.",
          "لا يرسل الذكاء الاصطناعي شيئاً حتى ترسل رسالة، باستثناء مفتاح API عند جلب قائمة نماذج المزوّد. مع مزوّد سحابي أو بالاشتراك يذهب المحتوى الذي تتيحه إليه، ومع Ollama أو LM Studio تقول صفحة خصوصية الذكاء الاصطناعي إنه لا شيء يغادر الجهاز الذي يشغّل النموذج. قبل تشغيل أداة يمكن للمحادثة أن تطلب إذنك: الوضع الابتدائي يسأل قبل التغييرات ويترك القراءة والبحث دون سؤال، ووضع عدم السؤال يمرر التغييرات أيضاً. يخفي الوسم #excludeFromLlm الملاحظة عن أدوات الذكاء الاصطناعي وخادم MCP، وتُعامل الملاحظات المحمية كغيرها ما دامت الجلسة المحمية مفتوحة. خادم MCP معطّل افتراضياً، وعند تفعيله يمنح رمز ETAPI وصولاً كاملاً للقراءة والكتابة ولا يطلب Trilium موافقتك على استدعاءات المساعد الخارجي.",
          "عند تفعيل البحث على الويب تُرسل عبارات بحث النموذج إلى بحث مزوّد النموذج أو إلى خدمة البحث التي أضفتها. تذهب المرفقات إلى المزوّد دون معالجة مسبقة مثل OCR. يمكن استعادة الملاحظات المحذوفة وتُنشئ التعديلات نسخاً سابقة، لكن تغييرات السمات بلا سجل."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر لا نتائج تدقيق، ولم يفحص PromptQuorum حركة الشبكة. لا تسمي السياسة شركة أو شخصاً مشغّلاً ولا تاريخ تحديث؛ وتُطرح الأسئلة عبر GitHub Issues."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يستضيفون خدماتهم بأنفسهم** ويريدون قاعدة معرفة مجانية على خادمهم الخاص مع مزامنة بين الأجهزة.",
          "**مستخدمو Ollama وLM Studio** الذين يريدون مساعدًا يبحث في ملاحظاتهم ويعدّلها بنموذج على جهازهم.",
          "**المستخدمون المتقدمون** الذين يفضّلون الأشجار والعلاقات والبرمجة بـ JavaScript على مجلد ملفات بسيط."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الأداء.** السرعة مع قواعد البيانات الكبيرة واستهلاك الذاكرة وجودة إجابات النماذج المحلية لم تُختبر.",
          "**إفادات الخصوصية.** السياسة وصفحة خصوصية الذكاء الاصطناعي إقرارات من المطوّر؛ ولم تُفحص حركة الشبكة ولا معاينات الروابط ولا أداة مقصّ الويب.",
          "**الجوال.** لم يُختبر تطبيق Android، ولم نجد تنزيلاً رسمياً لـ iPhone.",
          "**المتطلبات.** لا تُنشر حدود دنيا لنظام التشغيل أو الذاكرة أو القرص لتطبيق سطح المكتب.",
          "**حدود أمان الذكاء الاصطناعي.** الموافقة ووسم الاستبعاد موثقان، لكن لم يُختبر مدى موثوقيتهما ولا التزام النموذج بالطلب."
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
            "التطبيق": "[Logseq](/ar/power-local-llm/logseq-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid وويب",
            "السعر / الترخيص": "مجاني؛ مزامنة مدفوعة اختيارية / AGPL-3.0",
            "الفرق الرئيسي": "أداة مخطط هرمي مفتوحة المصدر؛ الذكاء الاصطناعي عبر خادم MCP اختياري فقط"
          },
          {
            "التطبيق": "[SiYuan](/ar/power-local-llm/siyuan-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "مجاني + مزامنة مدفوعة / AGPL-3.0",
            "الفرق الرئيسي": "مستضاف ذاتيًا، مراجع على مستوى الكتل، وكيل ذكاء اصطناعي مدمج"
          },
          {
            "التطبيق": "[Tolaria](/ar/power-local-llm/tolaria-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0-or-later",
            "الفرق الرئيسي": "ملفات Markdown في خزنة مدعومة بـ Git"
          },
          {
            "التطبيق": "[Joplin](https://joplinapp.org)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "مجاني؛ سحابة مدفوعة اختيارية / مفتوح المصدر",
            "الفرق الرئيسي": "ملاحظات Markdown مع مزامنة وتشفير طرفي"
          },
          {
            "التطبيق": "[Obsidian](https://obsidian.md)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "مجاني؛ مزامنة مدفوعة اختيارية / مغلق المصدر",
            "الفرق الرئيسي": "ملفات Markdown محلية مع روابط وإضافات"
          }
        ],
        "note": "تحقق من السعر الحالي والترخيص والمنصات لكل تطبيق في صفحته الخاصة قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يوجد تطبيق Trilium Notes رسمي لـ iPhone أو Android؟",
            "a": "لنظام Android نعم: قدّم الإصدار 0.108.0 أول إصدار مستقر، على Google Play وكملف APK على GitHub. يحتفظ بنسخة كاملة من ملاحظاتك ويعمل دون اتصال ويتزامن مع خادم بالإصدار نفسه. لم نجد تنزيلاً رسمياً لـ iPhone؛ استخدم الخادم في المتصفح أو كتطبيق ويب، أو عميلاً من طرف ثالث مثل Trinote."
          },
          {
            "q": "هل Trilium Notes هو نفسه Trilium الأصلي لـ zadam؟",
            "a": "هو مبني على ذلك المشروع: ينسب الموقع السنوات 2017 إلى 2024 إلى zadam، ومنذ 2024 إلى Elian Doran والمجتمع. المستودع المستخدم هو TriliumNext/Trilium."
          },
          {
            "q": "ما مزوّدو الذكاء الاصطناعي الذين يدعمهم Trilium Notes؟",
            "a": "Anthropic وOpenAI وGoogle Gemini وDeepSeek وOpenRouter بمفاتيح API؛ وخيارات الاشتراك Claude Code وGitHub Copilot وGoogle Antigravity وOpenAI Codex؛ وOllama وLM Studio محلياً؛ وأي نقطة وصول متوافقة مع OpenAI مثل Groq أو Mistral."
          },
          {
            "q": "كم مرة يصدر Trilium Notes؟",
            "a": "تُظهر إصدارات GitHub: 0.106.0 في 25 سبتمبر، و0.106.1 في 23 أكتوبر، و0.107.0 في 8 نوفمبر، و0.108.0 في 29 نوفمبر، و0.108.1 في 11 ديسمبر 2026."
          },
          {
            "q": "هل Trilium Notes آمن؟",
            "a": "استخدم الإصدار الحالي. ينشر المشروع نشرات أمنية على GitHub، وأُصلحت في 0.107.0 عدة ثغرات بعضها مصنف عالي الخطورة، ويصلح 0.108.1 مشكلتين أخريين محدودتي الأثر. الملاحظات غير المحمية غير مشفرة، والخادم المعروض للإنترنت يحتاج HTTPS وتسجيل دخول محكماً. لم يدقق PromptQuorum التطبيق."
          },
          {
            "q": "ما بدائل Trilium Notes؟",
            "a": "Joplin إن أردت تطبيقات جوال ومزامنة مشفرة طرفياً، وObsidian لملفات Markdown محلية (ليس مفتوح المصدر)، وLogseq كمخطط مفتوح المصدر، وSiYuan للإحالات إلى الكتل، وTolaria لملفات Markdown في مستودع Git."
          },
          {
            "q": "كيف تبدأ باستخدام Trilium Notes؟",
            "a": "نزّل تطبيق سطح المكتب من GitHub Releases، أو شغّل الخادم عبر Docker إن أردت الوصول من المتصفح والمزامنة. أنشئ الملاحظات في الشجرة، ولا تفعّل الذكاء الاصطناعي في الخيارات إلا إن أردته."
          },
          {
            "q": "هل يستورد Trilium Notes ملاحظات من تطبيقات أخرى؟",
            "a": "نعم وفق المشروع: من OneNote وNotion وEvernote وGoogle Keep وObsidian وغيرها، مع استيراد وتصدير Markdown. لم يختبر PromptQuorum مدى اكتمال الاستيراد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يقدم Trilium Notes قاعدة معرفة شجرية مجانية برخصة AGPL-3.0 لأنظمة Mac وWindows وLinux وAndroid وخادمك، مع ذكاء اصطناعي اختياري عبر Ollama أو LM Studio أو مزوّدي السحابة، وقد صدرت عنه عدة إصدارات منذ سبتمبر. في المقابل لا تسمي سياسة الخصوصية مشغّلاً، ولم نجد تطبيق iPhone رسمياً، ويتطلب وصول الذكاء الاصطناعي إلى ملاحظاتك الانتباه لوضع الأذونات، ولم تُختبر السرعة وجودة الإجابات. يناسب من يستضيف بنفسه ويفضّل الأشجار والعلاقات ويُبقي الذكاء الاصطناعي معطلاً أو موجهاً إلى نموذج محلي؛ ومن يحتاج خصوصية مدققة فليقرأ الوثائق بوصفها تصريحاً لا دليلاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Trilium Notes](https://triliumnotes.org) — الميزات والمنصات والترخيص وملخص الذكاء الاصطناعي.",
          "[وثائق الذكاء الاصطناعي في Trilium Notes](https://docs.triliumnotes.org/user-guide/llm) — المزوّدون وخادم MCP والتحذيرات.",
          "[سياسة الخصوصية في Trilium Notes](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — جمع البيانات والقياس عن بُعد وفحوص التحديث.",
          "[صفحة خصوصية الذكاء الاصطناعي في Trilium Notes](https://docs.triliumnotes.org/user-guide/llm/Privacy) — البيانات المرسلة بحسب نوع المزوّد والبحث على الويب وMCP.",
          "[وثائق خادم Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server) — خيارات التثبيت والإعدادات.",
          "[وثائق Docker في Trilium Notes](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — الصورة والمنفذ والتحذيرات.",
          "[Trilium Notes على GitHub](https://github.com/TriliumNext/Trilium) — الإصدارات والملفات والترخيص.",
          "[إصدارات Trilium Notes](https://github.com/TriliumNext/Trilium/releases) — تواريخ الإصدارات وملاحظاتها.",
          "[نشرات أمان Trilium Notes](https://github.com/TriliumNext/Trilium/security/advisories) — الثغرات المنشورة والإصدارات المُصلَحة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Logseq](/ar/power-local-llm/logseq-review) — أداة مخطط هرمي مفتوحة المصدر ومحلية أولًا مع خادم MCP اختياري.",
          "[مراجعة SiYuan](/ar/power-local-llm/siyuan-review) — مساحة معرفة مستضافة ذاتيًا مع وكيل ذكاء اصطناعي مدمج.",
          "[مراجعة Tolaria](/ar/power-local-llm/tolaria-review) — تطبيق ملاحظات مجاني لسطح المكتب بملفات Markdown في خزنة مدعومة بـ Git.",
          "[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-zh.webp",
    "title": "Trilium Notes 点评：免费层级笔记与可选 AI",
    "seoTitle": "Trilium Notes 点评：免费自托管笔记与 AI",
    "intro": "Trilium Notes 是一款免费开源的笔记应用和个人知识库，既可作为 Mac、Windows 和 Linux 上的桌面应用运行，也可作为你自己托管、在浏览器中打开的服务器运行。笔记以层级树的形式组织，同一条笔记可以放在多个位置；可选的 AI 助手可以通过 Ollama、LM Studio 等本地模型或你自选的云端提供商与你的笔记对话。本评测说明下载什么、AI 能做什么、你的数据流向哪里，以及哪些内容资料没有证实。",
    "metaDescription": "Trilium Notes 点评：免费 AGPL-3.0 层级笔记，支持 Mac、Windows、Linux 和自托管服务器，可选通过 Ollama、LM Studio 或云端使用 AI，未实测。",
    "twitterDescription": "Trilium Notes 点评：免费开源笔记，可用于桌面端或你自己的服务器，可选通过 Ollama、LM Studio 或云端提供商使用 AI。资料证实了什么，没有证实什么。",
    "audience": "想了解 Trilium Notes 费用、安装方式、可选 AI 能接触哪些内容，以及哪些说法资料没有证实的笔记用户和自托管用户。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Trilium Notes 点评",
    "targetKeywords": [
      "trilium notes 评测",
      "trilium notes 应用",
      "trilium notes ollama",
      "自托管笔记应用",
      "开源知识库应用",
      "trilium ai 聊天",
      "trilium notes docker"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes（版本 0.108.1，2026年12月11日发布）是一款免费、采用 AGPL-3.0 许可的笔记应用和个人知识库，支持 Mac、Windows、Linux、Android 和自托管服务器，附带可选的 AI 助手，需手动开启后才会工作。** 关键提醒是：AI 操作的是您的真实笔记。笔记内容发往哪里取决于所选提供商，哪些操作无需询问取决于权限模式。",
    "quickAnswerTop": {
      "zh": {
        "question": "Trilium Notes 可以使用 Ollama 这样的本地模型吗？",
        "answer": "可以。文档称，启用 AI 集成后即支持 Ollama 和 LM Studio，任何内容都不会离开运行模型的机器。未启用并配置提供商之前，该集成不做任何事。",
        "bullets": [
          "任何兼容 OpenAI 的端点（如 Groq、Mistral、Together）都可作为自定义提供商添加。",
          "默认情况下，AI 修改笔记前聊天会先询问；除非选择“始终询问”，只读操作会直接执行。",
          "Ollama 和 LM Studio 模型没有内置网页搜索；添加 SearXNG 等搜索服务后，搜索词会发给该服务。"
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
        "label": "Trilium Notes 是什么？",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "如何上手",
        "anchor": "getting-started"
      },
      {
        "label": "资料证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "Trilium Notes 是免费开源的层级笔记应用和个人知识库，可用于桌面端或自托管服务器，并带有可选的 AI 聊天。"
          },
          {
            "type": "plain-terms",
            "text": "你把笔记以树状结构保存在自己的电脑或服务器上，并可以让 AI 助手搜索和编辑它们，用的可以是你机器上的模型，也可以是你选择的云端模型。"
          }
        ],
        "items": [
          "维护情况：0.108.1 于2026年12月11日发布，仓库于2026年12月12日更新，因此无需显示停更警告。",
          "费用：免费；开发方称没有付费档位、账户或功能锁。",
          "AI：可选且默认关闭，支持本地（Ollama、LM Studio）、云端和订阅类提供商，并内置 MCP 服务器。",
          "移动端：自 0.108.0 起有官方 Android 应用；我们未找到官方 iPhone 下载，iPhone 用户需用浏览器或第三方应用。",
          "安全：AI 工具调用可要求批准，但“不询问”模式和外部 MCP 助手不受 Trilium 拦截。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 triliumnotes.org、官方文档、GitHub 发布记录、安全公告和仓库数据。PromptQuorum 未安装、运行或测试该应用，因此不评价速度、稳定性和回答质量。"
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "Trilium Notes 是什么？",
        "content": [
          "**Trilium Notes 是一款围绕笔记树构建的笔记应用，同一条笔记可以放在树的多个分支中。**维护者是 Elian Doran 和社区，在 zadam 早期工作的基础上继续开发，网站将 2017 年至 2024 年的工作归功于 zadam；当前的代码仓库是 TriliumNext/Trilium。",
          "网站列出的笔记类型包括文本、Markdown、代码、电子表格、画布、Mermaid 图表、思维导图和文件，以及日历、表格、看板、地理地图、演示文稿和仪表盘视图，此外还有标签与关系、笔记修订、网页剪藏和 REST API。脚本功能使用前端和后端 JavaScript。",
          "近期版本变化很大。0.107.0 把文本笔记变成支持嵌入和引用其他笔记的块编辑器，并加入 AI 工具调用审批；0.108.0 增加了手写笔记（测试版）、平板布局、Vim 模式、可折叠标题以及首个稳定版 Android 应用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Trilium Notes 可免费下载 Mac、Windows、Linux 和 Android 版本，同一项目也可作为自托管服务器运行；安装包在 GitHub Releases 上。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Mac",
            "获取方式": "[GitHub Releases 上的 Trilium Notes](https://github.com/TriliumNext/Trilium/releases/latest)，Apple silicon 或 Intel 版 .dmg 或 .zip"
          },
          {
            "选项": "Windows",
            "获取方式": "[GitHub Releases 上的 Trilium Notes](https://github.com/TriliumNext/Trilium/releases/latest)，x64 或 ARM64 版 .exe 或 .zip"
          },
          {
            "选项": "Linux",
            "获取方式": "[GitHub Releases 上的 Trilium Notes](https://github.com/TriliumNext/Trilium/releases/latest)，x64 或 ARM64 的 AppImage、.deb、.rpm 或 .zip；另在 [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium) 提供"
          },
          {
            "选项": "服务器（Docker）",
            "获取方式": "Docker Hub 镜像 [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium)；`docker compose up -d`，端口 8080"
          },
          {
            "选项": "服务器（托管）",
            "获取方式": "第三方 [PikaPods](https://www.pikapods.com/pods?run=trilium-next) 托管；暂无官方云版本"
          },
          {
            "选项": "Android",
            "获取方式": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium)，或 GitHub Releases 上的 APK"
          },
          {
            "选项": "iPhone",
            "获取方式": "未找到官方下载；可用浏览器、PWA 或第三方 [Trinote](https://apps.apple.com/us/app/trinote/id6761228249)"
          },
          {
            "选项": "价格",
            "获取方式": "免费；没有付费套餐、账号或功能付费墙"
          },
          {
            "选项": "官方网站",
            "获取方式": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[隐私政策](https://docs.triliumnotes.org/user-guide/misc/privacy-policy)；[AI 隐私页面](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "选项": "源代码",
            "获取方式": "[GitHub，AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "评测版本：0.108.1（2026年12月11日），含两项安全修复的维护版本。版本不一致可能无法同步，请同时更新服务器和客户端。Docker 文档建议不要使用 `latest` 标签，以免跳到新的次版本，应固定版本标签。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**资料没有给出桌面应用的最低操作系统、内存或磁盘空间数字。**"
        ],
        "columns": [
          "项目",
          "资料中的说法"
        ],
        "rows": [
          {
            "项目": "桌面端",
            "资料中的说法": "GitHub Releases 提供 Mac（Apple 芯片和 Intel）、Windows（x64 和 ARM64）、Linux（x64 和 ARM64）版本"
          },
          {
            "项目": "服务器",
            "资料中的说法": "提供 AMD64、ARMv7 和 ARM64 的 Docker 镜像；Linux 服务器压缩包；文档还列出 Kubernetes、Cloudron、NixOS 等部署方式"
          },
          {
            "项目": "本地 AI",
            "资料中的说法": "需要另行安装 Ollama 或 LM Studio；没有给出模型大小或硬件数字"
          },
          {
            "项目": "账号",
            "资料中的说法": "无需账号；开发者称没有账号体系"
          }
        ],
        "note": "Docker 容器以 root 启动，再以非特权用户运行 Trilium；自 0.107.0 起也可完全不用 root 运行。将服务器暴露到公网需按文档设置 HTTPS 和身份验证。"
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "如何上手",
        "content": [
          "**以下步骤依据开发者的文档；PromptQuorum 没有实际执行过。**"
        ],
        "numberedItems": [
          {
            "title": "选择桌面端或服务器",
            "whyItMatters": "从 GitHub Releases 下载适合你系统的安装包；如果想通过浏览器访问并在多台设备间同步，则运行 Docker 镜像。"
          },
          {
            "title": "固定版本",
            "whyItMatters": "使用 Docker 时请固定具体版本标签而非 latest，并让服务器与所有桌面和移动客户端保持在可相互同步的版本。"
          },
          {
            "title": "运行服务器时开启同步",
            "whyItMatters": "把桌面应用连接到你自己的服务器，让多台设备保持一致；同步方法见文档的“Synchronization”页面。"
          },
          {
            "title": "只在需要时启用 AI",
            "whyItMatters": "AI 集成在启用并配置提供商之前不做任何事；选 Ollama 或 LM Studio 可让笔记留在本机。请在工具菜单中检查权限模式。"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料证实的功能",
        "content": [
          "**以下每一项都来自开发者的网站或文档；均未经过独立测试。**"
        ],
        "items": [
          "**可克隆的树结构。**笔记按层级组织，同一条笔记可以出现在多个位置，并支持标签、关系和工作区（hoisting）。",
          "**搜索。**支持模糊标题搜索和全文搜索，包括图片和 PDF 中经 OCR 识别的文字。",
          "**受保护笔记。**可对选定的笔记加密；其余笔记默认不加密存储。",
          "**发布与访问。**可将笔记子树发布为只读网站（仅限服务器），支持 TOTP 多重验证登录和 OpenID Connect。",
          "**AI 聊天与工具。** 与笔记对话；助手通过带审批提示的笔记工具搜索和编辑；另有面向外部代理的 MCP 服务器。",
          "**导入与手写。** 可从 OneNote、Notion、Evernote、Google Keep、Obsidian 等导入；手写笔记为测试版。"
        ],
        "note": "AI 隐私页面称，本地模型处理工具调用时可能不如云端模型可靠；资料没有给出性能数据。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**笔记保存在 SQLite 数据库中，除非标记为受保护，否则不加密；受保护笔记使用 AES-128-CBC。** 隐私政策称 Trilium Notes 不收集您安装环境的任何数据，没有分析、遥测或崩溃报告。桌面版和服务器版会定期向 GitHub 查询是否有新的稳定版（可关闭），桌面版按需下载拼写词典。同步、地图、网页视图和 AI 仅在您使用时联系其他服务。",
          "在您发送消息之前，AI 不发送任何内容，仅在获取提供商模型列表时发送 API 密钥。使用云端或订阅提供商时，您开放的笔记内容会发给该提供商；使用 Ollama 或 LM Studio 时，AI 隐私页面称任何内容都不离开运行模型的机器。工具运行前，聊天可要求您允许或拒绝：初始模式为“更改前询问”，读取和搜索无需询问；“不询问”模式下更改也会直接执行。带 #excludeFromLlm 标签的笔记对 AI 工具和 MCP 服务器隐藏；受保护会话解锁期间，受保护笔记与普通笔记同样处理。MCP 服务器默认关闭；启用后 ETAPI 令牌拥有完整读写权限，Trilium 不会要求您批准外部助手的调用。",
          "开启网页搜索后，模型的搜索词会发给模型提供商的搜索功能或您添加的搜索服务。附件不经 OCR 等预处理直接发给提供商。删除的笔记可以恢复，编辑会生成历史版本，但属性变更没有历史记录。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是开发方的声明而非审计结果，PromptQuorum 未检查网络流量。隐私政策未写明运营公司或个人，也没有更新日期；问题需通过 GitHub Issues 提出。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**自托管用户**：想在自己的服务器上运行免费知识库，并在多台设备间同步。",
          "**Ollama 和 LM Studio 用户**：想要一个用自己机器上的模型来搜索和编辑笔记的助手。",
          "**进阶用户**：比起一个普通文件夹，更喜欢树结构、关系和 JavaScript 脚本。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**性能。**大型数据库下的速度、内存占用和本地模型的回答质量均未测试。",
          "**隐私声明。**隐私政策和 AI 隐私页面是开发者的声明；网络流量、链接预览和网页剪藏均未检查。",
          "**移动端。** Android 应用未经测试，我们也未找到官方 iPhone 下载。",
          "**系统要求。**没有公布桌面应用的最低操作系统、内存或磁盘空间数字。",
          "**AI 安全边界。** 审批和排除标签在文档中有说明，其可靠性以及模型是否只做您要求的事尚未测试。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Logseq](/zh/power-local-llm/logseq-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android、网页",
            "价格 / 许可": "免费；付费同步可选 / AGPL-3.0",
            "主要区别": "开源大纲笔记；AI 仅通过可选 MCP 服务器"
          },
          {
            "应用": "[SiYuan](/zh/power-local-llm/siyuan-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "免费 + 付费同步 / AGPL-3.0",
            "主要区别": "自托管，块级引用，内置 AI 智能体"
          },
          {
            "应用": "[Tolaria](/zh/power-local-llm/tolaria-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / AGPL-3.0-or-later",
            "主要区别": "Markdown 文件保存在 Git 管理的库中"
          },
          {
            "应用": "[Joplin](https://joplinapp.org)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "免费；付费云服务可选 / 开源",
            "主要区别": "支持同步和端到端加密的 Markdown 笔记"
          },
          {
            "应用": "[Obsidian](https://obsidian.md)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "免费；付费同步可选 / 闭源",
            "主要区别": "带链接和插件的本地 Markdown 文件"
          }
        ],
        "note": "选择之前，请在各应用自己的页面确认其当前价格、许可证和支持平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Trilium Notes 有官方的 iPhone 或 Android 应用吗？",
            "a": "Android 有：0.108.0 带来首个稳定版，可从 Google Play 或 GitHub 的 APK 安装。它在设备上保存完整的笔记副本，可离线使用，并与同版本服务器同步。我们未找到官方 iPhone 下载；请在浏览器或网页应用中使用服务器，或使用 Trinote 等第三方客户端。"
          },
          {
            "q": "Trilium Notes 和 zadam 最初的 Trilium 是同一个吗？",
            "a": "它建立在该项目基础上：官网将2017至2024年归于 zadam，2024年起归于 Elian Doran 和社区。应使用的仓库是 TriliumNext/Trilium。"
          },
          {
            "q": "Trilium Notes 支持哪些 AI 提供商？",
            "a": "使用 API 密钥的 Anthropic、OpenAI、Google Gemini、DeepSeek 和 OpenRouter；订阅类的 Claude Code、GitHub Copilot、Google Antigravity 和 OpenAI Codex；本地的 Ollama 和 LM Studio；以及 Groq、Mistral 等兼容 OpenAI 的端点。"
          },
          {
            "q": "Trilium Notes 多久发布一次新版本？",
            "a": "GitHub 发布记录显示：0.106.0（2026年9月25日）、0.106.1（10月23日）、0.107.0（11月8日）、0.108.0（11月29日）、0.108.1（12月11日）。"
          },
          {
            "q": "Trilium Notes 安全吗？",
            "a": "请使用当前版本。项目在 GitHub 发布安全公告，多个漏洞（部分评为高危）已在 0.107.0 修复，0.108.1 又修复了两个影响有限的问题。未受保护的笔记不加密，公网服务器需要 HTTPS 和可靠的登录设置。PromptQuorum 未对该应用做过审计。"
          },
          {
            "q": "Trilium Notes 有哪些替代品？",
            "a": "需要移动应用和端到端加密同步可选 Joplin；本地 Markdown 文件可选 Obsidian（非开源）；开源大纲工具可选 Logseq；块引用可选 SiYuan；Git 管理的 Markdown 可选 Tolaria。"
          },
          {
            "q": "如何开始使用 Trilium Notes？",
            "a": "从 GitHub Releases 下载桌面应用；若需要浏览器访问和同步，可用 Docker 运行服务器。在树状结构中建立笔记，AI 仅在需要时到选项中开启。"
          },
          {
            "q": "Trilium Notes 能从其他应用导入笔记吗？",
            "a": "项目称可以：支持从 OneNote、Notion、Evernote、Google Keep、Obsidian 等导入，并支持 Markdown 导入导出。PromptQuorum 未测试导入是否完整。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Trilium Notes 提供免费、AGPL-3.0 的树状知识库，支持 Mac、Windows、Linux、Android 和自有服务器，可选通过 Ollama、LM Studio 或云端使用 AI，9月以来已发布多个版本。不足在于：隐私政策未写明运营者，我们未找到官方 iPhone 应用，让 AI 访问笔记时需留意权限模式，速度和回答质量也未经测试。它适合偏好树状结构和关系的自托管用户，并让 AI 保持关闭或指向本地模型；需要经审计隐私保证的人应把文档视为声明而非证明。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Trilium Notes 网站](https://triliumnotes.org) — 功能、平台、许可证和 AI 概述。",
          "[Trilium Notes AI 文档](https://docs.triliumnotes.org/user-guide/llm) — 提供商、MCP 服务器和警告。",
          "[Trilium Notes 隐私政策](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — 数据收集、遥测和更新检查。",
          "[Trilium Notes AI 隐私页面](https://docs.triliumnotes.org/user-guide/llm/Privacy) — 各类提供商接收的数据、网页搜索和 MCP。",
          "[Trilium Notes 服务器文档](https://docs.triliumnotes.org/user-guide/setup/server) — 安装方式和配置。",
          "[Trilium Notes Docker 文档](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — 镜像、端口和警告。",
          "[GitHub 上的 Trilium Notes](https://github.com/TriliumNext/Trilium) — 发布版本、文件和许可证。",
          "[Trilium Notes 发布记录](https://github.com/TriliumNext/Trilium/releases) — 版本日期与发布说明。",
          "[Trilium Notes 安全公告](https://github.com/TriliumNext/Trilium/security/advisories) — 已公开的漏洞与修复版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Logseq 评测](/zh/power-local-llm/logseq-review) — 带可选 MCP 服务器的开源本地优先大纲笔记。",
          "[SiYuan 评测](/zh/power-local-llm/siyuan-review) — 带内置 AI 智能体的自托管知识工作区。",
          "[Tolaria 解析](/zh/power-local-llm/tolaria-review) — 免费桌面笔记应用，Markdown 文件保存在 Git 管理的库中。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-03",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-05-03",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/trilium-notes-review-hero-ko.webp",
    "title": "Trilium Notes 리뷰: 선택형 AI를 갖춘 무료 계층형 노트",
    "seoTitle": "Trilium Notes 리뷰: 무료 노트와 선택형 AI",
    "intro": "Trilium Notes는 Mac, Windows, Linux 데스크톱 앱으로 쓰거나 직접 호스팅한 서버를 브라우저로 여는 방식으로 쓰는 무료 오픈소스 노트 앱이자 개인 지식 베이스입니다. 노트는 계층형 트리에 놓이고, 하나의 노트를 여러 위치에 둘 수 있습니다. 선택형 AI 어시스턴트는 Ollama나 LM Studio 같은 로컬 모델, 또는 직접 고른 클라우드 제공업체를 통해 노트와 채팅할 수 있습니다. 이 리뷰는 무엇을 내려받는지, AI가 무엇을 할 수 있는지, 데이터가 어디로 가는지, 출처가 확인하지 못한 내용이 무엇인지 다룹니다.",
    "metaDescription": "Trilium Notes 리뷰: Mac, Windows, Linux, 자체 서버용 무료 AGPL-3.0 계층형 노트. Ollama, LM Studio, 클라우드 기반 선택형 AI.",
    "twitterDescription": "Trilium Notes 리뷰: 데스크톱이나 자체 서버에서 쓰는 무료 오픈소스 노트와 Ollama, LM Studio, 클라우드 기반 선택형 AI. 출처가 확인한 것과 확인하지 못한 것.",
    "audience": "Trilium Notes의 비용, 설치 방식, 선택형 AI가 접근할 수 있는 범위, 출처가 확인하지 못한 주장이 무엇인지 알고 싶은 노트 사용자와 셀프 호스팅 사용자.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Trilium Notes 리뷰",
    "targetKeywords": [
      "trilium notes 리뷰",
      "trilium notes 앱",
      "trilium notes ollama",
      "셀프 호스팅 노트 앱",
      "오픈소스 지식 베이스 앱",
      "trilium ai 채팅",
      "trilium notes docker",
      "triliumnext notes"
    ],
    "current_models_mentioned": [
      "Claude",
      "GPT",
      "Gemini",
      "DeepSeek"
    ],
    "current_hardware_mentioned": [
      "Apple silicon",
      "Windows PC",
      "Linux PC"
    ],
    "leadAnswerBlock": "**Trilium Notes(버전 0.108.1, 2026년 12월 11일 출시)는 Mac, Windows, Linux, Android와 자체 호스팅 서버용 무료 AGPL-3.0 노트 앱이자 개인 지식 베이스이며, 선택형 AI 도우미는 직접 켜기 전까지 작동하지 않습니다.** 핵심 유의점은 AI가 실제 노트를 다룬다는 것입니다. 노트 내용의 전송처는 선택한 제공업체가, 묻지 않고 실행되는 범위는 권한 모드가 정합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Trilium Notes에서 Ollama 같은 로컬 모델을 쓸 수 있습니까?",
        "answer": "가능합니다. 문서에 따르면 AI 통합을 켜면 Ollama와 LM Studio를 지원하며, 모델을 실행하는 컴퓨터 밖으로는 아무것도 나가지 않습니다. 켜고 제공업체를 설정하기 전에는 아무 동작도 하지 않습니다.",
        "bullets": [
          "Groq, Mistral, Together 같은 OpenAI 호환 엔드포인트를 사용자 지정 제공업체로 추가할 수 있습니다.",
          "기본적으로 AI가 노트를 바꾸기 전에 채팅이 확인하며, '항상 묻기'를 선택하지 않으면 읽기는 바로 실행됩니다.",
          "Ollama와 LM Studio 모델에는 내장 웹 검색이 없으며, SearXNG 같은 검색 서비스를 추가하면 검색어가 그 서비스로 전송됩니다."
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
        "label": "Trilium Notes란?",
        "anchor": "what-is-trilium-notes"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "시작하는 방법",
        "anchor": "getting-started"
      },
      {
        "label": "출처가 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 내용",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "Trilium Notes는 데스크톱이나 자체 호스팅 서버에서 쓰는 무료 오픈소스 계층형 노트 앱이자 개인 지식 베이스이며, 선택형 AI 채팅을 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "노트를 내 컴퓨터나 내 서버의 트리에 보관하고, 내 컴퓨터의 모델이든 직접 고른 클라우드 모델이든 AI 어시스턴트가 노트를 검색하고 편집하게 할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 0.108.1은 2026년 12월 11일에 출시되었고 저장소는 2026년 12월 12일에 갱신되어 방치 경고 대상이 아닙니다.",
          "비용: 무료입니다. 개발사에 따르면 유료 요금제, 계정, 기능 제한이 없습니다.",
          "AI: 선택 사항이며 기본값은 꺼짐입니다. 로컬(Ollama, LM Studio), 클라우드, 구독형 제공업체와 내장 MCP 서버를 지원합니다.",
          "모바일: 0.108.0부터 공식 Android 앱이 있습니다. 공식 iPhone 다운로드는 찾지 못해 브라우저나 타사 앱을 써야 합니다.",
          "안전: AI 도구 실행에 승인을 요구할 수 있지만, '묻지 않음' 모드와 외부 MCP 도우미는 Trilium이 막지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 triliumnotes.org, 공식 문서, GitHub 릴리스, 보안 권고, 저장소 데이터를 바탕으로 합니다. PromptQuorum은 앱을 설치, 실행, 측정하지 않았으므로 속도, 안정성, 답변 품질은 평가하지 않습니다."
          }
        ]
      },
      "overview": {
        "id": "what-is-trilium-notes",
        "title": "Trilium Notes란?",
        "content": [
          "**Trilium Notes는 노트 트리를 중심으로 만든 노트 앱이며, 하나의 노트를 트리의 여러 가지에 둘 수 있습니다.** 관리자는 Elian Doran과 커뮤니티이며, 사이트가 2017년부터 2024년까지의 공으로 표기하는 zadam의 이전 작업을 바탕으로 합니다. 현재 저장소는 TriliumNext/Trilium입니다.",
          "사이트는 텍스트, Markdown, 코드, 스프레드시트, 캔버스, Mermaid 다이어그램, 마인드맵, 파일 노트 유형과 캘린더, 표, 칸반, 지도, 프레젠테이션, 대시보드 보기, 레이블과 관계, 노트 수정 이력, 웹 클리퍼, REST API를 소개합니다. 스크립팅은 프런트엔드·백엔드 JavaScript를 사용합니다.",
          "최근 릴리스에서 많이 바뀌었습니다. 0.107.0은 텍스트 노트를 다른 노트를 삽입·인용할 수 있는 블록 편집기로 바꾸고 AI 도구 실행 승인을 추가했습니다. 0.108.0은 필기 노트(베타), 태블릿 레이아웃, Vim 모드, 접을 수 있는 제목, 첫 정식 Android 앱을 추가했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Trilium Notes는 Mac, Windows, Linux, Android용으로 무료 다운로드할 수 있고, 같은 프로젝트를 직접 호스팅하는 서버로도 운영할 수 있습니다. 설치 파일은 GitHub Releases에 있습니다.**"
        ],
        "columns": [
          "옵션",
          "입수 방법"
        ],
        "rows": [
          {
            "옵션": "Mac",
            "입수 방법": "[GitHub Releases의 Trilium Notes](https://github.com/TriliumNext/Trilium/releases/latest), Apple silicon 또는 Intel용 .dmg 또는 .zip"
          },
          {
            "옵션": "Windows",
            "입수 방법": "[GitHub Releases의 Trilium Notes](https://github.com/TriliumNext/Trilium/releases/latest), x64 또는 ARM64용 .exe 또는 .zip"
          },
          {
            "옵션": "Linux",
            "입수 방법": "[GitHub Releases의 Trilium Notes](https://github.com/TriliumNext/Trilium/releases/latest), x64 또는 ARM64 AppImage, .deb, .rpm, .zip. [Flathub](https://flathub.org/en/apps/org.triliumnotes.Trilium)에서도 배포"
          },
          {
            "옵션": "서버(Docker)",
            "입수 방법": "이미지 [triliumnext/trilium](https://hub.docker.com/r/triliumnext/trilium), `docker compose up -d`, 포트 8080"
          },
          {
            "옵션": "서버(관리형)",
            "입수 방법": "서드파티 [PikaPods](https://www.pikapods.com/pods?run=trilium-next) 호스팅, 공식 클라우드 버전은 아직 없음"
          },
          {
            "옵션": "Android",
            "입수 방법": "[Google Play](https://play.google.com/store/apps/details?id=org.triliumnotes.trilium) 또는 GitHub Releases의 APK"
          },
          {
            "옵션": "iPhone",
            "입수 방법": "공식 다운로드를 찾지 못함. 브라우저, PWA 또는 타사 [Trinote](https://apps.apple.com/us/app/trinote/id6761228249)"
          },
          {
            "옵션": "가격",
            "입수 방법": "무료, 유료 등급·계정·기능 유료화 없음"
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[triliumnotes.org](https://triliumnotes.org)"
          },
          {
            "옵션": "개인정보 처리방침",
            "입수 방법": "[개인정보 처리방침](https://docs.triliumnotes.org/user-guide/misc/privacy-policy), [AI 개인정보 페이지](https://docs.triliumnotes.org/user-guide/llm/Privacy)"
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[GitHub, AGPL-3.0](https://github.com/TriliumNext/Trilium)"
          }
        ],
        "note": "검토 버전: 0.108.1(2026년 12월 11일). 보안 수정 2건이 포함된 유지보수 릴리스입니다. 버전이 다르면 동기화되지 않을 수 있으므로 서버와 클라이언트를 함께 업데이트하십시오. Docker 문서는 `latest` 태그를 피하고 버전 태그를 고정하라고 안내합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**출처에는 데스크톱 앱의 최소 운영체제, RAM, 디스크 수치가 나와 있지 않습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 기재 내용"
        ],
        "rows": [
          {
            "항목": "데스크톱",
            "출처의 기재 내용": "Mac(Apple 실리콘·Intel), Windows(x64·ARM64), Linux(x64·ARM64) 빌드를 GitHub Releases에서 배포"
          },
          {
            "항목": "서버",
            "출처의 기재 내용": "AMD64, ARMv7, ARM64용 Docker 이미지, 패키지된 Linux 서버 압축 파일, 문서에는 Kubernetes, Cloudron, NixOS 등의 구성도 나열"
          },
          {
            "항목": "로컬 AI",
            "출처의 기재 내용": "별도로 설치한 Ollama 또는 LM Studio, 모델 크기나 하드웨어 수치는 제시되지 않음"
          },
          {
            "항목": "계정",
            "출처의 기재 내용": "없음, 개발자는 계정이 없다고 밝힘"
          }
        ],
        "note": "Docker 컨테이너는 root로 시작한 뒤 권한 없는 사용자로 Trilium을 실행하며, 0.107.0부터는 root 없이도 실행할 수 있습니다. 서버를 인터넷에 공개하려면 문서의 HTTPS 및 인증 설정이 필요합니다."
      },
      "gettingStarted": {
        "id": "getting-started",
        "title": "시작하는 방법",
        "content": [
          "**아래 단계는 개발자 문서를 따른 것이며, PromptQuorum은 직접 실행하지 않았습니다.**"
        ],
        "numberedItems": [
          {
            "title": "데스크톱 또는 서버 선택하기",
            "whyItMatters": "사용하는 시스템용 설치 파일을 GitHub Releases에서 내려받거나, 브라우저 접근과 기기 간 동기화가 필요하면 Docker 이미지를 실행하십시오."
          },
          {
            "title": "버전 고정하기",
            "whyItMatters": "Docker에서는 latest 대신 특정 버전 태그를 사용하고, 서버와 모든 데스크톱·모바일 클라이언트를 서로 동기화되는 버전으로 맞추십시오."
          },
          {
            "title": "서버를 운영한다면 동기화하기",
            "whyItMatters": "데스크톱 앱을 자신의 서버에 연결하면 여러 기기를 같은 상태로 유지할 수 있으며, 동기화는 문서의 Synchronization 페이지에서 다룹니다."
          },
          {
            "title": "원할 때만 AI 켜기",
            "whyItMatters": "AI 통합은 켜고 제공업체를 설정하기 전까지 아무 동작도 하지 않습니다. Ollama나 LM Studio를 고르면 노트가 내 컴퓨터에 남습니다. 도구 메뉴의 권한 모드도 확인하십시오."
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처가 확인한 기능",
        "content": [
          "**아래 항목은 모두 개발자의 사이트나 문서에서 가져온 것이며, 독립적으로 테스트하지 않았습니다.**"
        ],
        "items": [
          "**복제가 가능한 트리.** 노트는 계층적으로 정리되며 하나의 노트를 여러 위치에 둘 수 있고, 레이블, 관계, 작업 공간(호이스팅)을 지원합니다.",
          "**검색.** 퍼지 제목 검색과 전체 텍스트 검색을 지원하며, 이미지와 PDF의 OCR 텍스트도 포함됩니다.",
          "**보호된 노트.** 선택한 노트를 암호화할 수 있으며, 나머지는 기본적으로 암호화되지 않은 상태로 저장됩니다.",
          "**게시와 접근.** 노트 하위 트리를 읽기 전용 웹사이트로 게시할 수 있고(서버 전용), TOTP 다중 인증과 OpenID Connect 로그인을 지원합니다.",
          "**AI 채팅과 도구.** 노트와 대화하고, 승인을 묻는 노트 도구로 검색·편집하는 도우미와 외부 에이전트용 MCP 서버를 제공합니다.",
          "**가져오기와 필기.** OneNote, Notion, Evernote, Google Keep, Obsidian 등에서 가져올 수 있으며 필기 노트는 베타입니다."
        ],
        "note": "AI 개인정보 페이지는 로컬 모델이 클라우드 모델보다 도구 호출을 덜 안정적으로 처리할 수 있다고 밝히며, 출처에는 성능 수치가 없습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**노트는 SQLite 데이터베이스에 저장되며, 보호 노트로 지정하지 않으면 암호화되지 않습니다. 보호 노트는 AES-128-CBC를 사용합니다.** 개인정보처리방침에 따르면 Trilium Notes는 설치 환경의 데이터를 수집하지 않으며 분석, 원격 측정, 오류 보고가 없습니다. 데스크톱·서버 버전은 새 안정 버전이 있는지 GitHub에 주기적으로 확인하며(끌 수 있음), 데스크톱 버전은 필요할 때 맞춤법 사전을 내려받습니다. 동기화, 지도, 웹 보기, AI는 사용할 때 다른 서비스에 접속합니다.",
          "AI는 제공업체의 모델 목록을 가져올 때 API 키를 보내는 것 외에는 메시지를 보내기 전까지 아무것도 전송하지 않습니다. 클라우드나 구독형 제공업체를 쓰면 공개한 노트 내용이 해당 업체로 갑니다. Ollama나 LM Studio의 경우 AI 개인정보 페이지는 모델을 실행하는 컴퓨터 밖으로 아무것도 나가지 않는다고 밝힙니다. 도구 실행 전 채팅에서 허용·거부를 선택할 수 있습니다. 초기 모드는 변경 전에 묻고 읽기와 검색은 묻지 않으며, '묻지 않음'에서는 변경도 바로 실행됩니다. #excludeFromLlm 라벨이 붙은 노트는 AI 도구와 MCP 서버에서 숨겨지고, 보호 세션이 잠금 해제된 동안 보호 노트는 일반 노트처럼 처리됩니다. MCP 서버는 기본적으로 꺼져 있으며, 켜면 ETAPI 토큰이 전체 읽기·쓰기 권한을 갖고 Trilium은 외부 도우미의 호출에 승인을 요구하지 않습니다.",
          "웹 검색을 켜면 모델의 검색어가 모델 제공업체의 검색이나 추가한 검색 서비스로 전송됩니다. 첨부 파일은 OCR 같은 전처리 없이 제공업체로 전송됩니다. 삭제한 노트는 복구할 수 있고 편집은 이전 버전이 남지만, 속성 변경에는 기록이 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. 방침에는 운영 회사나 개인, 갱신 날짜가 없으며 문의는 GitHub Issues로 받습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**셀프 호스팅 사용자**: 자신의 서버에서 기기 간 동기화가 되는 무료 지식 베이스를 원하는 분.",
          "**Ollama·LM Studio 사용자**: 자신의 컴퓨터에 있는 모델로 노트를 검색하고 편집하는 어시스턴트를 원하는 분.",
          "**파워 유저**: 일반 파일 폴더보다 트리, 관계, JavaScript 스크립팅을 선호하는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 내용",
        "items": [
          "**성능.** 대용량 데이터베이스에서의 속도, 메모리 사용량, 로컬 모델 답변 품질은 테스트하지 않았습니다.",
          "**개인정보 관련 설명.** 방침과 AI 개인정보 페이지는 개발자의 선언이며, 네트워크 트래픽, 링크 미리보기, 웹 클리퍼는 검토하지 않았습니다.",
          "**모바일.** Android 앱은 테스트하지 않았고, 공식 iPhone 다운로드는 찾지 못했습니다.",
          "**요구 사항.** 데스크톱 앱의 최소 운영체제, RAM, 디스크 수치는 공개되어 있지 않습니다.",
          "**AI 안전의 한계.** 승인과 제외 라벨은 문서에 있지만, 얼마나 확실히 작동하는지와 모델이 요청 범위를 지키는지는 테스트하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Logseq](/ko/power-local-llm/logseq-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android, 웹",
            "가격 / 라이선스": "무료, 유료 동기화 선택 / AGPL-3.0",
            "핵심 차이": "오픈소스 아웃라이너, AI는 선택형 MCP 서버로만"
          },
          {
            "앱": "[SiYuan](/ko/power-local-llm/siyuan-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "무료 + 유료 동기화 / AGPL-3.0",
            "핵심 차이": "셀프 호스팅, 블록 단위 참조, 내장 AI 에이전트"
          },
          {
            "앱": "[Tolaria](/ko/power-local-llm/tolaria-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0-or-later",
            "핵심 차이": "Git 기반 보관함에 Markdown 파일 저장"
          },
          {
            "앱": "[Joplin](https://joplinapp.org)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "무료, 유료 클라우드 선택 / 오픈소스",
            "핵심 차이": "동기화와 종단간 암호화를 지원하는 Markdown 노트"
          },
          {
            "앱": "[Obsidian](https://obsidian.md)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "무료, 유료 동기화 선택 / 비공개 소스",
            "핵심 차이": "링크와 플러그인을 지원하는 로컬 Markdown 파일"
          }
        ],
        "note": "선택하기 전에 각 앱의 현재 가격, 라이선스, 지원 플랫폼을 해당 앱 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "iPhone이나 Android용 공식 Trilium Notes 앱이 있습니까?",
            "a": "Android용은 있습니다. 0.108.0에서 첫 정식 버전이 나왔고 Google Play와 GitHub의 APK로 설치합니다. 노트 전체 사본을 기기에 보관해 오프라인에서 쓸 수 있고 같은 버전의 서버와 동기화합니다. 공식 iPhone 다운로드는 찾지 못했습니다. 브라우저나 웹 앱으로 서버를 쓰거나 Trinote 같은 타사 클라이언트를 이용하십시오."
          },
          {
            "q": "Trilium Notes는 zadam의 원래 Trilium과 같은 것입니까?",
            "a": "그 프로젝트를 이어받았습니다. 사이트는 2017~2024년을 zadam, 2024년부터를 Elian Doran과 커뮤니티로 밝힙니다. 사용할 저장소는 TriliumNext/Trilium입니다."
          },
          {
            "q": "Trilium Notes는 어떤 AI 제공업체를 지원합니까?",
            "a": "API 키를 쓰는 Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter, 구독형 Claude Code, GitHub Copilot, Google Antigravity, OpenAI Codex, 로컬 Ollama와 LM Studio, 그리고 Groq나 Mistral 같은 OpenAI 호환 엔드포인트입니다."
          },
          {
            "q": "Trilium Notes는 얼마나 자주 출시됩니까?",
            "a": "GitHub 릴리스에는 2026년 9월 25일 0.106.0, 10월 23일 0.106.1, 11월 8일 0.107.0, 11월 29일 0.108.0, 12월 11일 0.108.1이 있습니다."
          },
          {
            "q": "Trilium Notes는 안전합니까?",
            "a": "최신 버전을 사용하십시오. 프로젝트는 GitHub에 보안 권고를 게시하며, 높음 등급을 포함한 여러 취약점이 0.107.0에서, 영향이 제한적인 2건이 0.108.1에서 수정되었습니다. 보호하지 않은 노트는 암호화되지 않고, 공개 서버에는 HTTPS와 안전한 로그인 설정이 필요합니다. PromptQuorum은 이 앱을 감사하지 않았습니다."
          },
          {
            "q": "Trilium Notes의 대안은 무엇입니까?",
            "a": "모바일 앱과 종단간 암호화 동기화가 필요하면 Joplin, 로컬 Markdown 파일이면 Obsidian(오픈소스 아님), 오픈소스 아웃라이너는 Logseq, 블록 참조는 SiYuan, Git 저장소의 Markdown은 Tolaria입니다."
          },
          {
            "q": "Trilium Notes는 어떻게 시작합니까?",
            "a": "GitHub Releases에서 데스크톱 앱을 내려받거나, 브라우저 접속과 동기화가 필요하면 Docker로 서버를 실행합니다. 트리에 노트를 만들고 AI는 필요할 때만 옵션에서 켜십시오."
          },
          {
            "q": "다른 앱의 노트를 가져올 수 있습니까?",
            "a": "프로젝트에 따르면 OneNote, Notion, Evernote, Google Keep, Obsidian 등에서 가져올 수 있고 Markdown 가져오기·내보내기를 지원합니다. 가져오기가 얼마나 완전한지는 PromptQuorum이 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Trilium Notes는 Mac, Windows, Linux, Android와 자체 서버에서 쓰는 무료 AGPL-3.0 트리형 지식 베이스로, Ollama, LM Studio, 클라우드를 통한 선택형 AI를 제공하며 9월 이후 여러 버전을 출시했습니다. 반면 개인정보처리방침에 운영 주체가 없고, 공식 iPhone 앱을 찾지 못했으며, AI에 노트를 맡길 때는 권한 모드에 주의해야 하고, 속도와 답변 품질은 테스트하지 않았습니다. 트리와 관계 구조를 선호하는 자체 호스팅 사용자가 AI를 끄거나 로컬 모델로 쓰는 경우에 맞습니다. 감사된 개인정보 보장이 필요하면 문서를 증거가 아닌 선언으로 읽어야 합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Trilium Notes 웹사이트](https://triliumnotes.org) — 기능, 플랫폼, 라이선스, AI 요약.",
          "[Trilium Notes AI 문서](https://docs.triliumnotes.org/user-guide/llm) — 제공업체, MCP 서버, 경고.",
          "[Trilium Notes 개인정보 처리방침](https://docs.triliumnotes.org/user-guide/misc/privacy-policy) — 데이터 수집, 텔레메트리, 업데이트 확인.",
          "[Trilium Notes AI 개인정보 페이지](https://docs.triliumnotes.org/user-guide/llm/Privacy) — 제공업체 유형별 전송 데이터, 웹 검색, MCP.",
          "[Trilium Notes 서버 문서](https://docs.triliumnotes.org/user-guide/setup/server) — 설치 옵션과 구성.",
          "[Trilium Notes Docker 문서](https://docs.triliumnotes.org/user-guide/setup/server/installation/docker) — 이미지, 포트, 경고.",
          "[GitHub의 Trilium Notes](https://github.com/TriliumNext/Trilium) — 릴리스, 파일, 라이선스.",
          "[Trilium Notes 릴리스](https://github.com/TriliumNext/Trilium/releases) — 버전별 날짜와 릴리스 노트.",
          "[Trilium Notes 보안 권고](https://github.com/TriliumNext/Trilium/security/advisories) — 공개된 취약점과 수정 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Logseq 리뷰](/ko/power-local-llm/logseq-review) — 선택형 MCP 서버를 갖춘 오픈소스 로컬 우선 아웃라이너.",
          "[SiYuan 리뷰](/ko/power-local-llm/siyuan-review) — 내장 AI 에이전트를 갖춘 셀프 호스팅 지식 작업 공간.",
          "[Tolaria 리뷰](/ko/power-local-llm/tolaria-review) — Git 기반 보관함에 Markdown 파일을 두는 무료 데스크톱 노트 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
