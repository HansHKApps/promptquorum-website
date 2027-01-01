// Lollms WebUI Review (the maker's successor project LoLLMs)
// Slug: lollms-webui-review
// Companion to: open-webui-review, librechat-review, anythingllm-review, onyx-review
// Sources read 2026-12-25 (not installed or tested): lollms.com and lollms.com/download; github.com/ParisNeo/lollms (README, LICENSE, releases, commits,
// security advisories, issues #15-#18, config files, run scripts, in-repo help pages); github.com/ParisNeo/lollms-webui (README, releases, commits,
// security advisories); lollms_client OpenAI binding description. Fact file: docs/name-search-facts/lollms-webui.md.
// The old WebUI itself fails the freshness gate (latest feature commit 2026-09-04, last release v14 of 2024-11-11); its README names LoLLMs as the successor,
// so this page follows the current product. Free (Apache-2.0): no prices to localise. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://lollms.com",
    nugget: {
      angle: "the successor gives each user their own chats and documents on one self-hosted server",
      fact: "The LoLLMs README describes a multi-user server with token-based authentication, isolated data per user and RAG over per-user DataStores.",
      sourceUrl: "https://github.com/ParisNeo/lollms#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-en.webp",
    title: "Lollms WebUI Review: LoLLMs Adds a Multi-User Chat Server",
    seoTitle: "Lollms WebUI Review: LoLLMs Adds a Multi-User Chat Server",
    intro: "Lollms WebUI is the web interface many people still search for. Its author, who publishes as ParisNeo, now develops a successor called [LoLLMs](https://github.com/ParisNeo/lollms), a self-hosted multi-user chat server that connects to local AI engines or cloud services. This review follows the current project.",
    metaDescription: "Lollms WebUI review: its successor LoLLMs gives each user their own chats and documents on a server you host. Setup steps, local engines and settings.",
    twitterDescription: "Lollms WebUI review: its successor LoLLMs gives each user their own chats and documents on a server you host. Setup steps, local engines and settings.",
    audience: "People who know Lollms WebUI, or want a self-hosted chat server for local AI, and need to know which project to install and what to secure first.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "lollms webui install",
      "lollms review",
      "parisneo lollms",
      "lollms webui security",
      "self hosted local ai chat server"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LoLLMs, the successor of Lollms WebUI, gives every user their own isolated chats and documents on one server you host, according to its [README](https://github.com/ParisNeo/lollms#readme).** **Lollms WebUI itself gets only minimal support, so start a new setup with LoLLMs and change its network and key defaults before anyone else can reach it.**",
    quickAnswerTop: {
      en: {
        question: "What do you get with LoLLMs over Lollms WebUI?",
        answer: "You get the author’s newer project: a multi-user chat server with document search and MCP support, which the old WebUI’s README points to. Start new setups there, not with the old code.",
        bullets: [
          "LoLLMs 2.3.1 was released on 23 November 2026.",
          "The newest commit on main is from 31 December 2026.",
          "Free and open source under Apache 2.0.",
          "No AI model is included; you connect one yourself.",
          "Two critical advisories for the old WebUI list no patched version."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is LoLLMs?",
        anchor: "what-is-lollms"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up LoLLMs",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Security and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "LoLLMs is the self-hosted successor of Lollms WebUI: a browser chat server with documents, personalities and tools that you connect to a model engine."
          },
          {
            type: "plain-terms",
            text: "You run a small server on your own computer, open it in a browser and choose which AI answers you, either one on your machine or an online service."
          }
        ],
        items: [
          "Which to install: the successor, LoLLMs; the old WebUI’s last release is v14 from November 2024.",
          "Maintenance: release 2.3.1 of 23 November 2026, newest commit 31 December 2026.",
          "Accounts: several users, with admin approval for new sign-ups by default.",
          "Exposure: by default the server listens on every network interface.",
          "Platforms: Windows, Linux and macOS, set up by a script rather than an installer."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official site, repositories and advisories. PromptQuorum has not run the software, so speed, answer quality and security are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install LoLLMs",
        content: "**Check which of the two repositories you are downloading.**",
        items: [
          "Not on the website: the [old WebUI README](https://github.com/ParisNeo/lollms-webui#readme) says it “keeps a minimal support” and points to the new project.",
          "Known risk in the old code: advisories [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (remote code execution) and [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (server-side request forgery), both rated critical and published in March 2026, list no patched version. Later commits include related fixes, but the releases page shows nothing newer than v14.",
          "Be careful: change the settings listed under Security and Privacy before you open the server to a network.",
          "Alternatives: [Open WebUI](/local-llms/open-webui-review), [LibreChat](/power-local-llm/librechat-review) or [AnythingLLM](/power-local-llm/anythingllm-review)."
        ],
        note: "Advisories and releases read on 1 January 2027."
      },
      overview: {
        id: "what-is-lollms",
        title: "What Is LoLLMs?",
        content: [
          "**LoLLMs (“Lord of Large Language and Multimodal Systems”) is a web application with a Python backend that you host yourself.** The [project page](https://github.com/ParisNeo/lollms) describes chat for multiple users, document search (RAG), personalities and sharing between users.",
          "No model ships with it. Adapters called bindings connect it to engines such as llama.cpp, [Ollama](/power-local-llm/ollama-review), vLLM or LM Studio, and also to paid cloud APIs. The interface is a browser page, at port 9642 by default."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**LoLLMs is downloaded from GitHub and started with a script: `run.bat` on Windows, `run.sh` on Linux and macOS.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Download",
            "How to get it": "[Download page](https://lollms.com/download), unzip, run the script"
          },
          {
            Option: "With Git",
            "How to get it": "Clone [ParisNeo/lollms](https://github.com/ParisNeo/lollms), then run the script"
          },
          {
            Option: "Version",
            "How to get it": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), released 23 November 2026"
          },
          {
            Option: "Price",
            "How to get it": "Free; Apache 2.0, no paid plan listed"
          },
          {
            Option: "Website",
            "How to get it": "[lollms.com](https://lollms.com)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "None linked on the website"
          }
        ],
        note: "The 2.3.1 release carries no installer files, only the source archives. On first start the script fetches Python 3.11 tooling and the dependencies, so a terminal window and an internet connection are needed."
      },
      setup: {
        id: "setup",
        title: "How to Set Up LoLLMs",
        content: [
          "**The steps follow the download page and the README.**"
        ],
        numberedItems: [
          "Download the latest bundle from the [download page](https://lollms.com/download), or clone [the repository](https://github.com/ParisNeo/lollms) with Git (the README then asks for Python 3.10+).",
          "Unzip and run `run.bat` on Windows, or `./run.sh` on Linux and macOS. The first start needs internet to fetch dependencies.",
          "Open `http://localhost:9642` in a browser and create the admin account.",
          "For single-computer use set the host to `127.0.0.1`, and replace the placeholder `ENCRYPTION_KEY`.",
          "In the admin panel, configure a binding for the engine or service that should answer."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The project states no minimum RAM or graphics memory; what you need depends mostly on the model and engine you connect.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Windows, Linux, macOS"
          },
          {
            Item: "Software",
            "What the sources say": "Script sets up Python 3.11; README names Python 3.10+"
          },
          {
            Item: "Model",
            "What the sources say": "None bundled; configure a binding in the admin panel"
          },
          {
            Item: "Memory",
            "What the sources say": "No minimum published"
          },
          {
            Item: "Docker",
            "What the sources say": "No Dockerfile found in the repository"
          },
          {
            Item: "Interface language",
            "What the sources say": "No translation files found; expect English"
          }
        ],
        note: "Two user reports of failed installs, on [Linux](https://github.com/ParisNeo/lollms/issues/18) and [Windows](https://github.com/ParisNeo/lollms/issues/17), were open when read; the maintainer replied to both with a fix to try."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**No model ships with LoLLMs; a binding connects it to an engine you run.**"
        ],
        items: [
          "**Local engines:** the project page names llama.cpp, [Ollama](/power-local-llm/ollama-review), vLLM and LM Studio.",
          "**Cloud bindings:** also available, but your prompts then go to that provider.",
          "**Exposed servers:** the README says to set `ALLOWED_HOSTS` when the server is reachable beyond your own computer."
        ]
      },
      features: {
        id: "key-features",
        title: "Features Listed by the Project",
        content: [
          "**These come from the README and the built-in help pages.**"
        ],
        items: [
          "**Documents.** Upload PDF, Word, text and other files into datastores and chat with them.",
          "**Personalities and tools.** Install personalities, skills, apps and MCP servers from community catalogs.",
          "**Flow Studio.** A visual editor that chains model, search and media steps.",
          "**Media.** Separate bindings for image, speech, video and music engines.",
          "**API access.** Personal keys and an OpenAI-compatible endpoint, which an administrator switches on or off."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Upload PDF, Word or text files into a datastore and ask questions about them.",
          "Give family members or a team their own accounts on one server.",
          "Add personalities, skills or MCP servers from the community catalogs.",
          "Let another program call the OpenAI-compatible endpoint after an administrator enables it."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Installing the old repository:** `lollms-webui` is the old project; the successor is `lollms`.",
          "**Looking for `run_windows.bat`:** the README names it, but the repository holds `run.bat`.",
          "**Leaving the defaults:** the server listens on `0.0.0.0` and ships a placeholder key.",
          "**Expecting models before a binding is set:** one user reported [“LLM binding not initialized”](https://github.com/ParisNeo/lollms/issues/7) with llama.cpp.",
          "**Python trouble on install:** a user reported that [run.sh failed on Python 3.10 and 3.12](https://github.com/ParisNeo/lollms/issues/18); check the issue for the maintainer’s suggestion."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Security and Privacy",
        content: [
          "**The website says your data never leaves your machine. That can only hold if every binding you use is local: with a cloud binding, your prompts go to that provider.** Chat history and settings are kept in a local database. The project’s [VALUES file](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) rules out hidden telemetry."
        ],
        items: [
          "Network: the default host is `0.0.0.0`, so other devices on your network can reach it. Set `127.0.0.1` for single-computer use; the admin setting overrides the file later.",
          "Keys: replace the placeholder `ENCRYPTION_KEY` from the [example settings](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Sign-ups: registration is open and waits for admin approval; close it if you do not need it.",
          "Tools: the help pages warn that tools and MCP servers run with the server’s permissions.",
          "User report: [issue 16](https://github.com/ParisNeo/lollms/issues/16), open since June 2026, says admin-defined Flow Studio nodes run as Python code on the server. The help page describes a locked-down sandbox; treat admin access as full server access until this is settled.",
          "Fixes: the [2.3.1 release notes](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) say serious vulnerabilities were fixed. A separate [report](https://github.com/ParisNeo/lollms/issues/15) from May 2026 was still open."
        ],
        callouts: [
          {
            type: "note",
            text: "Keep the software updated and do not expose it to the internet without HTTPS and a clear idea of who can log in. This is general information, not a security audit."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Self-hosters** who want one server for several people and can manage accounts and updates.",
          "**Tinkerers** who want to switch between many engines and media types in one place.",
          "**Current Lollms WebUI users** who are ready to set up the successor and check what carries over."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Migration:** no documented path moves WebUI chats or settings into LoLLMs.",
          "**Security state:** the release notes do not say whether every open report is fixed.",
          "**Hardware:** the project publishes no memory or graphics figures.",
          "**Operator:** the website names ParisNeo as author but no company, address or legal notice."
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
          "When it may fit better"
        ],
        rows: [
          {
            App: "[Open WebUI](/local-llms/open-webui-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / own license",
            "When it may fit better": "You want a widely used chat UI for Ollama"
          },
          {
            App: "[LibreChat](/power-local-llm/librechat-review)",
            Platforms: "Web, self-hosted",
            "Price / license": "Free / MIT",
            "When it may fit better": "You mix many model providers for a team"
          },
          {
            App: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            Platforms: "Desktop and web",
            "Price / license": "Free / MIT",
            "When it may fit better": "You mainly chat with documents and want an app"
          },
          {
            App: "[Onyx](/power-local-llm/onyx-review)",
            Platforms: "Web, self-hosted",
            "Price / license": "Free core / paid edition",
            "When it may fit better": "You need search across company sources"
          }
        ],
        note: "Check current license terms on each project’s page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Are Lollms WebUI and LoLLMs the same program?",
            a: "No. They are separate repositories by the same author, and the newer one is described as multi-user with MCP support. Installing one does not update the other."
          },
          {
            q: "Does LoLLMs work without an internet connection?",
            a: "Setup needs one to fetch dependencies. Afterwards a local engine can answer without a cloud API, but the project publishes no offline guarantee for every feature."
          },
          {
            q: "Can I use it from my phone?",
            a: "No phone app is listed. A phone browser can reach a server on the same network if the host setting allows it."
          },
          {
            q: "Can my other programs call LoLLMs?",
            a: "Yes, according to the help pages: it offers its own API and OpenAI- and Ollama-compatible endpoints, which the administrator enables, with optional keys."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Choose LoLLMs, the successor, if you want one self-hosted chat server for several people with documents and tools. Skip the old WebUI code, whose two critical advisories list no patched version. Because security reports are still open, LoLLMs suits people who will lock it down and follow updates more than someone who wants a single-click desktop chat."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[lollms.com](https://lollms.com) and its [download page](https://lollms.com/download): description and download steps, read 1 January 2027.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README, releases, commits and issues, read 1 January 2027; license, help pages and settings, read 25 December 2026.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README and security advisories, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Open WebUI Review](/local-llms/open-webui-review) — a browser chat interface often paired with Ollama.",
          "[LibreChat Review](/power-local-llm/librechat-review) — a multi-provider chat server.",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat as a desktop app or server.",
          "[Onyx Review](/power-local-llm/onyx-review) — self-hosted search and chat for teams.",
          "[Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Lollms WebUI Review: LoLLMs Adds a Multi-User Chat Server",
      description: "Lollms WebUI review: its successor LoLLMs gives each user their own chats and documents on a server you host. Setup steps, local engines and settings.",
      url: "https://www.promptquorum.com/power-local-llm/lollms-webui-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Expert",
      audience: {
        "@type": "Audience",
        audienceType: "People who want to self-host a chat server for local AI"
      },
      about: [
        {
          "@type": "Thing",
          name: "LoLLMs"
        },
        {
          "@type": "Thing",
          name: "Lollms WebUI"
        },
        {
          "@type": "Thing",
          name: "Local AI"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lollms-webui-review"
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
          name: "Lollms WebUI Review",
          item: "https://www.promptquorum.com/power-local-llm/lollms-webui-review"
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-de.webp",
    title: "Lollms WebUI Review: LoLLMs bringt Chat für mehrere Nutzer",
    seoTitle: "Lollms WebUI Review: LoLLMs bringt Chat für mehrere Nutzer",
    intro: "Lollms WebUI ist die Weboberfläche, nach der viele noch suchen. Ihr Autor, der als ParisNeo veröffentlicht, entwickelt nun den Nachfolger [LoLLMs](https://github.com/ParisNeo/lollms): einen selbst gehosteten Chat-Server für mehrere Nutzer, der lokale KI-Engines oder Cloud-Dienste anbindet. Diese Rezension folgt dem aktuellen Projekt.",
    metaDescription: "Lollms WebUI Review: Der Nachfolger LoLLMs gibt jedem Nutzer eigene Chats und Dokumente auf Ihrem Server. Einrichtung, lokale Engines und Einstellungen.",
    twitterDescription: "Lollms WebUI Review: Der Nachfolger LoLLMs gibt jedem Nutzer eigene Chats und Dokumente auf Ihrem Server. Einrichtung, lokale Engines und Einstellungen.",
    audience: "Wer Lollms WebUI kennt oder einen selbst gehosteten Chat-Server für lokale KI sucht und wissen muss, welches Projekt zu installieren und was zuerst abzusichern ist.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "lollms webui installieren",
      "lollms test",
      "parisneo lollms",
      "lollms webui sicherheit",
      "lokale ki chat server selbst hosten"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LoLLMs, der Nachfolger von Lollms WebUI, gibt jedem Nutzer eigene, getrennte Chats und Dokumente auf einem Server, den Sie selbst betreiben, so das [README](https://github.com/ParisNeo/lollms#readme).** **Lollms WebUI selbst wird nur noch minimal unterstützt: Beginnen Sie neu mit LoLLMs und ändern Sie die Netzwerk- und Schlüssel-Voreinstellungen, bevor andere darauf zugreifen.**",
    quickAnswerTop: {
      de: {
        question: "Was bietet LoLLMs gegenüber Lollms WebUI?",
        answer: "Sie erhalten das neuere Projekt des Autors: einen Chat-Server für mehrere Nutzer mit Dokumentensuche und MCP-Unterstützung, auf den auch das README der alten WebUI verweist. Richten Sie Neues dort ein.",
        bullets: [
          "LoLLMs 2.3.1 erschien am 23. November 2026.",
          "Der neueste Commit auf main stammt vom 31. Dezember 2026.",
          "Kostenlos und quelloffen unter Apache 2.0.",
          "Kein KI-Modell enthalten; Sie binden selbst eines an.",
          "Zwei kritische Hinweise zur alten WebUI nennen keine korrigierte Version."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist LoLLMs?",
        anchor: "what-is-lollms"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "LoLLMs einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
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
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Sicherheit und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Einschränkungen",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen",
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
        label: "Weiterlesen",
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
            text: "LoLLMs ist der selbst gehostete Nachfolger von Lollms WebUI: ein Chat-Server im Browser mit Dokumenten, Persönlichkeiten und Werkzeugen, den Sie mit einer Modell-Engine verbinden."
          },
          {
            type: "plain-terms",
            text: "Sie starten einen kleinen Server auf Ihrem Rechner, öffnen ihn im Browser und wählen, welche KI antwortet: eine auf Ihrem Gerät oder ein Online-Dienst."
          }
        ],
        items: [
          "Was installieren: den Nachfolger LoLLMs; die letzte Veröffentlichung der alten WebUI ist v14 vom November 2024.",
          "Pflege: Version 2.3.1 vom 23. November 2026, neuester Commit 31. Dezember 2026.",
          "Konten: mehrere Nutzer, neue Anmeldungen warten standardmäßig auf Freigabe durch den Administrator.",
          "Erreichbarkeit: Ab Werk lauscht der Server auf allen Netzwerkschnittstellen.",
          "Plattformen: Windows, Linux und macOS, eingerichtet per Skript statt Installationsprogramm."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind offizielle Website, Repositorys und Sicherheitshinweise. PromptQuorum hat die Software nicht ausgeführt; Tempo, Antwortqualität und Sicherheit sind nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie LoLLMs installieren",
        content: "**Prüfen Sie, welches der beiden Repositorys Sie herunterladen.**",
        items: [
          "Steht nicht auf der Website: Laut [README der alten WebUI](https://github.com/ParisNeo/lollms-webui#readme) erhält sie nur noch „a minimal support“ und verweist auf das neue Projekt.",
          "Bekanntes Risiko im alten Code: Die Hinweise [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (Codeausführung aus der Ferne) und [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (serverseitige Anfragefälschung), beide kritisch und im März 2026 veröffentlicht, nennen keine korrigierte Version. Spätere Commits enthalten verwandte Korrekturen, die Releases-Seite zeigt aber nichts Neueres als v14.",
          "Vorsicht: Ändern Sie die unter „Sicherheit und Datenschutz“ genannten Einstellungen, bevor Sie den Server im Netzwerk freigeben.",
          "Alternativen: [Open WebUI](/de/local-llms/open-webui-review), [LibreChat](/de/power-local-llm/librechat-review) oder [AnythingLLM](/de/power-local-llm/anythingllm-review)."
        ],
        note: "Sicherheitshinweise und Versionen gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-lollms",
        title: "Was ist LoLLMs?",
        content: [
          "**LoLLMs („Lord of Large Language and Multimodal Systems“) ist eine Webanwendung mit Python-Backend, die Sie selbst betreiben.** Die [Projektseite](https://github.com/ParisNeo/lollms) beschreibt Chat für mehrere Nutzer, Dokumentensuche (RAG), Persönlichkeiten und das Teilen zwischen Nutzern.",
          "Modelle bringt es nicht mit. Adapter, sogenannte Bindings, verbinden es mit Engines wie llama.cpp, [Ollama](/de/power-local-llm/ollama-review), vLLM oder LM Studio sowie mit kostenpflichtigen Cloud-APIs. Bedient wird es im Browser, standardmäßig auf Port 9642."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**LoLLMs wird von GitHub heruntergeladen und per Skript gestartet: `run.bat` unter Windows, `run.sh` unter Linux und macOS.**"
        ],
        columns: [
          "Weg",
          "So geht es"
        ],
        rows: [
          {
            Weg: "Download",
            "So geht es": "[Download-Seite](https://lollms.com/download), entpacken, Skript starten"
          },
          {
            Weg: "Mit Git",
            "So geht es": "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) klonen, dann Skript starten"
          },
          {
            Weg: "Version",
            "So geht es": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), erschienen am 23. November 2026"
          },
          {
            Weg: "Preis",
            "So geht es": "Kostenlos; Apache 2.0, kein Bezahltarif genannt"
          },
          {
            Weg: "Website",
            "So geht es": "[lollms.com](https://lollms.com)"
          },
          {
            Weg: "Datenschutzerklärung",
            "So geht es": "Auf der Website keine verlinkt"
          }
        ],
        note: "Die Veröffentlichung 2.3.1 enthält keine Installationsdateien, nur die Quellarchive. Beim ersten Start holt das Skript die Python-3.11-Werkzeuge und Abhängigkeiten; nötig sind ein Terminalfenster und eine Internetverbindung."
      },
      setup: {
        id: "setup",
        title: "LoLLMs einrichten",
        content: [
          "**Die Schritte folgen der Download-Seite und dem README.**"
        ],
        numberedItems: [
          "Laden Sie das aktuelle Paket von der [Download-Seite](https://lollms.com/download) oder klonen Sie [das Repository](https://github.com/ParisNeo/lollms) mit Git (dann verlangt das README Python 3.10+).",
          "Entpacken und unter Windows `run.bat`, unter Linux und macOS `./run.sh` ausführen. Der erste Start braucht Internet für die Abhängigkeiten.",
          "Öffnen Sie `http://localhost:9642` im Browser und legen Sie das Admin-Konto an.",
          "Für die Nutzung nur am eigenen Rechner den Host auf `127.0.0.1` setzen und den Platzhalter `ENCRYPTION_KEY` ersetzen.",
          "Richten Sie im Admin-Bereich ein Binding für die Engine oder den Dienst ein, der antworten soll."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**Das Projekt nennt keinen Mindestwert für Arbeits- oder Grafikspeicher; der Bedarf hängt vor allem vom angebundenen Modell und der Engine ab.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben der Quellen": "Windows, Linux, macOS"
          },
          {
            Punkt: "Software",
            "Angaben der Quellen": "Skript richtet Python 3.11 ein; README nennt 3.10+"
          },
          {
            Punkt: "Modell",
            "Angaben der Quellen": "Keines enthalten; Binding im Adminbereich einrichten"
          },
          {
            Punkt: "Speicher",
            "Angaben der Quellen": "Kein Mindestwert veröffentlicht"
          },
          {
            Punkt: "Docker",
            "Angaben der Quellen": "Kein Dockerfile im Repository gefunden"
          },
          {
            Punkt: "Sprache der Oberfläche",
            "Angaben der Quellen": "Keine Übersetzungsdateien gefunden; Englisch erwarten"
          }
        ],
        note: "Zwei Nutzermeldungen über fehlgeschlagene Installationen, unter [Linux](https://github.com/ParisNeo/lollms/issues/18) und [Windows](https://github.com/ParisNeo/lollms/issues/17), waren beim Lesen noch offen; der Betreuer hat auf beide mit einem Lösungsvorschlag geantwortet."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**LoLLMs bringt kein Modell mit; ein Binding verbindet es mit Ihrer Engine.**"
        ],
        items: [
          "**Lokale Engines:** Die Projektseite nennt llama.cpp, [Ollama](/de/power-local-llm/ollama-review), vLLM und LM Studio.",
          "**Cloud-Bindings:** ebenfalls möglich, dann gehen Ihre Prompts an diesen Anbieter.",
          "**Freigegebene Server:** Laut README sollte `ALLOWED_HOSTS` gesetzt werden, wenn der Server über den eigenen Rechner hinaus erreichbar ist."
        ]
      },
      features: {
        id: "key-features",
        title: "Vom Projekt genannte Funktionen",
        content: [
          "**Die Angaben stammen aus dem README und den eingebauten Hilfeseiten.**"
        ],
        items: [
          "**Dokumente.** PDF-, Word-, Text- und andere Dateien in Datenspeicher laden und dazu chatten.",
          "**Persönlichkeiten und Werkzeuge.** Persönlichkeiten, Skills, Apps und MCP-Server aus Community-Katalogen installieren.",
          "**Flow Studio.** Ein visueller Editor, der Modell-, Such- und Medienschritte verkettet.",
          "**Medien.** Eigene Bindings für Bild-, Sprach-, Video- und Musik-Engines.",
          "**API-Zugriff.** Persönliche Schlüssel und ein OpenAI-kompatibler Endpunkt, den ein Administrator ein- oder ausschaltet."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "PDF-, Word- oder Textdateien in einen Datenspeicher laden und Fragen dazu stellen.",
          "Familienmitgliedern oder einem Team eigene Konten auf einem Server geben.",
          "Persönlichkeiten, Skills oder MCP-Server aus den Community-Katalogen hinzufügen.",
          "Ein anderes Programm den OpenAI-kompatiblen Endpunkt nutzen lassen, sobald ein Administrator ihn aktiviert."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Das alte Repository installieren:** `lollms-webui` ist das alte Projekt, der Nachfolger heißt `lollms`.",
          "**Nach `run_windows.bat` suchen:** Das README nennt sie, im Repository liegt aber `run.bat`.",
          "**Voreinstellungen belassen:** Der Server lauscht auf `0.0.0.0` und enthält einen Platzhalter-Schlüssel.",
          "**Modelle ohne Binding erwarten:** Ein Nutzer meldete mit llama.cpp [„LLM binding not initialized“](https://github.com/ParisNeo/lollms/issues/7).",
          "**Python-Probleme bei der Installation:** Ein Nutzer berichtete, dass [run.sh mit Python 3.10 und 3.12 scheiterte](https://github.com/ParisNeo/lollms/issues/18); im Issue steht der Vorschlag des Betreuers."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Sicherheit und Datenschutz",
        content: [
          "**Laut Website verlassen Ihre Daten Ihr Gerät nie. Das kann nur gelten, wenn jedes Binding lokal ist: Bei einem Cloud-Binding gehen Ihre Prompts an diesen Anbieter.** Chatverlauf und Einstellungen liegen in einer lokalen Datenbank. Die [VALUES-Datei](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) des Projekts schließt versteckte Telemetrie aus."
        ],
        items: [
          "Netzwerk: Der Standard-Host ist `0.0.0.0`, andere Geräte im Netz können den Server also erreichen. Für einen einzelnen Rechner `127.0.0.1` setzen; die Admin-Einstellung überschreibt später die Datei.",
          "Schlüssel: Ersetzen Sie den Platzhalter `ENCRYPTION_KEY` aus den [Beispieleinstellungen](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Anmeldungen: Die Registrierung ist offen und wartet auf Freigabe; schalten Sie sie ab, wenn Sie sie nicht brauchen.",
          "Werkzeuge: Die Hilfeseiten warnen, dass Werkzeuge und MCP-Server mit den Rechten des Servers laufen.",
          "Nutzermeldung: [Issue 16](https://github.com/ParisNeo/lollms/issues/16), offen seit Juni 2026, berichtet, dass vom Administrator definierte Flow-Studio-Knoten als Python-Code auf dem Server laufen. Die Hilfeseite beschreibt eine abgeschottete Sandbox; behandeln Sie Admin-Zugriff bis zur Klärung wie vollen Serverzugriff.",
          "Korrekturen: Laut [Versionshinweisen zu 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) wurden schwerwiegende Lücken behoben. Eine weitere [Meldung](https://github.com/ParisNeo/lollms/issues/15) vom Mai 2026 war noch offen."
        ],
        callouts: [
          {
            type: "note",
            text: "Halten Sie die Software aktuell und stellen Sie sie nicht ohne HTTPS und klare Zugriffsregeln ins Internet. Dies ist eine allgemeine Information, kein Sicherheitsaudit."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Selbsthoster**, die einen Server für mehrere Personen wollen und Konten und Updates verwalten können.",
          "**Bastler**, die an einem Ort zwischen vielen Engines und Medienarten wechseln möchten.",
          "**Bisherige Nutzer von Lollms WebUI**, die den Nachfolger einrichten und prüfen wollen, was sich übernehmen lässt."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Einschränkungen",
        items: [
          "**Umzug:** Es gibt keinen dokumentierten Weg, WebUI-Chats oder -Einstellungen nach LoLLMs zu übernehmen.",
          "**Sicherheitsstand:** Die Release Notes sagen nicht, ob jede offene Meldung behoben ist.",
          "**Hardware:** Das Projekt veröffentlicht keine Angaben zu Arbeits- oder Grafikspeicher.",
          "**Betreiber:** Die Website nennt ParisNeo als Autor, aber weder Firma noch Anschrift oder Impressum."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wann sie besser passt"
        ],
        rows: [
          {
            App: "[Open WebUI](/de/local-llms/open-webui-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / eigene Lizenz",
            "Wann sie besser passt": "Sie wollen eine verbreitete Oberfläche für Ollama"
          },
          {
            App: "[LibreChat](/de/power-local-llm/librechat-review)",
            Plattformen: "Web, selbst gehostet",
            "Preis / Lizenz": "Gratis / MIT",
            "Wann sie besser passt": "Sie mischen für ein Team viele Anbieter"
          },
          {
            App: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            Plattformen: "Desktop und Web",
            "Preis / Lizenz": "Gratis / MIT",
            "Wann sie besser passt": "Sie chatten vor allem mit Dokumenten, per App"
          },
          {
            App: "[Onyx](/de/power-local-llm/onyx-review)",
            Plattformen: "Web, selbst gehostet",
            "Preis / Lizenz": "Gratis-Kern / Bezahlversion",
            "Wann sie besser passt": "Sie brauchen Suche über Firmenquellen"
          }
        ],
        note: "Prüfen Sie die aktuellen Lizenzbedingungen auf der Seite des jeweiligen Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Sind Lollms WebUI und LoLLMs dasselbe Programm?",
            a: "Nein. Es sind getrennte Repositorys desselben Autors; das neuere wird als Mehrbenutzer-System mit MCP-Unterstützung beschrieben. Die Installation des einen aktualisiert das andere nicht."
          },
          {
            q: "Funktioniert LoLLMs ohne Internetverbindung?",
            a: "Für die Einrichtung ja, um Abhängigkeiten zu laden. Danach kann eine lokale Engine ohne Cloud-API antworten; eine Offline-Zusage für jede Funktion veröffentlicht das Projekt aber nicht."
          },
          {
            q: "Kann ich es vom Smartphone nutzen?",
            a: "Eine Handy-App ist nicht aufgeführt. Ein Browser auf dem Telefon erreicht einen Server im selben Netz, wenn die Host-Einstellung das erlaubt."
          },
          {
            q: "Können andere Programme LoLLMs ansprechen?",
            a: "Laut Hilfeseiten ja: Es bietet eine eigene API sowie OpenAI- und Ollama-kompatible Endpunkte, die der Administrator freischaltet, auf Wunsch mit Schlüssel."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Wählen Sie den Nachfolger LoLLMs, wenn Sie einen selbst gehosteten Chat-Server für mehrere Personen mit Dokumenten und Werkzeugen wollen. Den alten WebUI-Code, dessen zwei kritische Hinweise keine korrigierte Version nennen, sollten Sie nicht neu einsetzen. Da noch Sicherheitsmeldungen offen sind, passt LoLLMs eher zu Menschen, die absichern und Updates verfolgen, als zu solchen, die einen Desktop-Chat per Klick suchen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[lollms.com](https://lollms.com) und die [Download-Seite](https://lollms.com/download): Beschreibung und Downloadschritte, gelesen am 1. Januar 2027.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README, Versionen, Commits und Issues, gelesen am 1. Januar 2027; Lizenz, Hilfeseiten und Einstellungen, gelesen am 25. Dezember 2026.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README und Sicherheitshinweise, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Open-WebUI-Rezension](/de/local-llms/open-webui-review) — eine Browser-Oberfläche, die oft mit Ollama genutzt wird.",
          "[LibreChat-Rezension](/de/power-local-llm/librechat-review) — ein Chat-Server für viele Anbieter.",
          "[AnythingLLM-Rezension](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat als Desktop-App oder Server.",
          "[Onyx-Rezension](/de/power-local-llm/onyx-review) — selbst gehostete Suche und Chat für Teams.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-fr.webp",
    title: "Lollms WebUI, avis : LoLLMs, le chat multi-utilisateur",
    seoTitle: "Lollms WebUI, avis : LoLLMs, le chat multi-utilisateur",
    intro: "Lollms WebUI est l’interface web que beaucoup recherchent encore. Son auteur, qui publie sous le nom ParisNeo, développe désormais un successeur, [LoLLMs](https://github.com/ParisNeo/lollms) : un serveur de discussion multi-utilisateur auto-hébergé qui se connecte à des moteurs d’IA locaux ou à des services cloud. Cet avis suit le projet actuel.",
    metaDescription: "Avis Lollms WebUI : son successeur LoLLMs donne à chacun ses discussions et documents sur un serveur que vous hébergez. Installation, moteurs et réglages.",
    twitterDescription: "Avis Lollms WebUI : son successeur LoLLMs donne à chacun ses discussions et documents sur un serveur que vous hébergez. Installation, moteurs et réglages.",
    audience: "Les personnes qui connaissent Lollms WebUI, ou cherchent un serveur de discussion auto-hébergé pour l’IA locale, et veulent savoir quel projet installer et quoi sécuriser d’abord.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "installer lollms webui",
      "avis lollms",
      "parisneo lollms",
      "sécurité lollms webui",
      "serveur ia locale auto-hébergé"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LoLLMs, le successeur de Lollms WebUI, donne à chaque utilisateur ses propres discussions et documents, isolés, sur un serveur que vous hébergez, selon son [README](https://github.com/ParisNeo/lollms#readme).** **Lollms WebUI n’est plus que faiblement maintenu : partez sur LoLLMs et changez les réglages réseau et de clé avant d’y donner accès à d’autres.**",
    quickAnswerTop: {
      fr: {
        question: "Qu’apporte LoLLMs par rapport à Lollms WebUI ?",
        answer: "Vous obtenez le projet plus récent de l’auteur : un serveur de discussion multi-utilisateur avec recherche documentaire et prise en charge de MCP, vers lequel renvoie le README de l’ancienne WebUI. Installez celui-ci.",
        bullets: [
          "LoLLMs 2.3.1 est sorti le 23 novembre 2026.",
          "Le dernier commit sur main date du 31 décembre 2026.",
          "Gratuit et open source sous Apache 2.0.",
          "Aucun modèle d’IA inclus : vous en connectez un.",
          "Deux avis critiques sur l’ancienne WebUI n’indiquent aucune version corrigée."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que LoLLMs ?",
        anchor: "what-is-lollms"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Installer LoLLMs",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Sécurité et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternatives",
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
        label: "À lire aussi",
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
            text: "LoLLMs est le successeur auto-hébergé de Lollms WebUI : un serveur de discussion dans le navigateur, avec documents, personnalités et outils, à relier à un moteur de modèles."
          },
          {
            type: "plain-terms",
            text: "Vous lancez un petit serveur sur votre ordinateur, l’ouvrez dans un navigateur et choisissez l’IA qui répond : sur votre machine ou en ligne."
          }
        ],
        items: [
          "Lequel installer : le successeur LoLLMs ; la dernière version de l’ancienne WebUI est la v14 de novembre 2024.",
          "Maintenance : version 2.3.1 du 23 novembre 2026, dernier commit le 31 décembre 2026.",
          "Comptes : plusieurs utilisateurs, avec validation des inscriptions par l’administrateur par défaut.",
          "Exposition : par défaut, le serveur écoute sur toutes les interfaces réseau.",
          "Plateformes : Windows, Linux et macOS, mise en place par script et non par installateur."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site officiel, les dépôts et les alertes de sécurité. PromptQuorum n’a pas exécuté le logiciel : vitesse, qualité des réponses et sécurité ne sont pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer LoLLMs",
        content: "**Vérifiez lequel des deux dépôts vous téléchargez.**",
        items: [
          "Absent du site : le [README de l’ancienne WebUI](https://github.com/ParisNeo/lollms-webui#readme) indique qu’elle « keeps a minimal support » et renvoie au nouveau projet.",
          "Risque connu dans l’ancien code : les avis [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (exécution de code à distance) et [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (falsification de requête côté serveur), tous deux critiques et publiés en mars 2026, n’indiquent aucune version corrigée. Des commits ultérieurs contiennent des correctifs liés, mais la page des versions ne montre rien après la v14.",
          "Prudence : modifiez les réglages listés sous « Sécurité et confidentialité » avant d’exposer le serveur sur un réseau.",
          "Alternatives : [Open WebUI](/fr/local-llms/open-webui-review), [LibreChat](/fr/power-local-llm/librechat-review) ou [AnythingLLM](/fr/power-local-llm/anythingllm-review)."
        ],
        note: "Avis de sécurité et versions consultés le 1 janvier 2027."
      },
      overview: {
        id: "what-is-lollms",
        title: "Qu’est-ce que LoLLMs ?",
        content: [
          "**LoLLMs (« Lord of Large Language and Multimodal Systems ») est une application web à backend Python que vous hébergez vous-même.** La [page du projet](https://github.com/ParisNeo/lollms) décrit la discussion à plusieurs utilisateurs, la recherche dans des documents (RAG), des personnalités et le partage entre comptes.",
          "Il n’apporte pas de modèle. Des adaptateurs, les « bindings », le relient à des moteurs comme llama.cpp, [Ollama](/fr/power-local-llm/ollama-review), vLLM ou LM Studio, ainsi qu’à des API cloud payantes. L’interface s’ouvre dans le navigateur, sur le port 9642 par défaut."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**LoLLMs se télécharge sur GitHub et se lance par un script : `run.bat` sous Windows, `run.sh` sous Linux et macOS.**"
        ],
        columns: [
          "Option",
          "Comment faire"
        ],
        rows: [
          {
            Option: "Archive",
            "Comment faire": "[Page de téléchargement](https://lollms.com/download), décompresser, lancer le script"
          },
          {
            Option: "Avec Git",
            "Comment faire": "Cloner [ParisNeo/lollms](https://github.com/ParisNeo/lollms), puis lancer le script"
          },
          {
            Option: "Version",
            "Comment faire": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), sortie le 23 novembre 2026"
          },
          {
            Option: "Prix",
            "Comment faire": "Gratuit ; Apache 2.0, aucune offre payante citée"
          },
          {
            Option: "Site",
            "Comment faire": "[lollms.com](https://lollms.com)"
          },
          {
            Option: "Confidentialité",
            "Comment faire": "Aucune politique liée sur le site"
          }
        ],
        note: "La version 2.3.1 ne contient aucun installateur, seulement les archives de code. Au premier lancement, le script récupère l’outillage Python 3.11 et les dépendances : il faut un terminal et une connexion Internet."
      },
      setup: {
        id: "setup",
        title: "Installer LoLLMs",
        content: [
          "**Les étapes suivent la page de téléchargement et le README.**"
        ],
        numberedItems: [
          "Téléchargez le dernier paquet depuis la [page de téléchargement](https://lollms.com/download), ou clonez [le dépôt](https://github.com/ParisNeo/lollms) avec Git (le README demande alors Python 3.10+).",
          "Décompressez puis lancez `run.bat` sous Windows, ou `./run.sh` sous Linux et macOS. Le premier démarrage a besoin d’Internet pour les dépendances.",
          "Ouvrez `http://localhost:9642` dans un navigateur et créez le compte administrateur.",
          "Pour un usage sur un seul ordinateur, fixez l’hôte sur `127.0.0.1` et remplacez la valeur factice `ENCRYPTION_KEY`.",
          "Dans le panneau d’administration, configurez une liaison vers le moteur ou le service qui doit répondre."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Le projet n’indique ni mémoire vive ni mémoire graphique minimale ; le besoin dépend surtout du modèle et du moteur connectés.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que disent les sources": "Windows, Linux, macOS"
          },
          {
            "Élément": "Logiciel",
            "Ce que disent les sources": "Le script installe Python 3.11 ; README : 3.10+"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Aucun fourni ; configurer un binding côté admin"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "Aucun minimum publié"
          },
          {
            "Élément": "Docker",
            "Ce que disent les sources": "Aucun Dockerfile trouvé dans le dépôt"
          },
          {
            "Élément": "Langue de l’interface",
            "Ce que disent les sources": "Aucun fichier de traduction trouvé ; prévoir l’anglais"
          }
        ],
        note: "Deux signalements d’utilisateurs sur des installations échouées, sous [Linux](https://github.com/ParisNeo/lollms/issues/18) et [Windows](https://github.com/ParisNeo/lollms/issues/17), étaient ouverts à la lecture ; le mainteneur a répondu à chacun avec une solution à essayer."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Aucun modèle n’est fourni ; une liaison relie LoLLMs à votre moteur.**"
        ],
        items: [
          "**Moteurs locaux :** la page du projet cite llama.cpp, [Ollama](/fr/power-local-llm/ollama-review), vLLM et LM Studio.",
          "**Liaisons cloud :** possibles aussi, mais vos requêtes partent alors chez ce fournisseur.",
          "**Serveurs exposés :** le README demande de définir `ALLOWED_HOSTS` quand le serveur est joignable au-delà de votre ordinateur."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions annoncées par le projet",
        content: [
          "**Ces points viennent du README et des pages d’aide intégrées.**"
        ],
        items: [
          "**Documents.** Importer des PDF, fichiers Word, textes et autres dans des bases, puis discuter avec eux.",
          "**Personnalités et outils.** Installer des personnalités, compétences, applications et serveurs MCP depuis des catalogues communautaires.",
          "**Flow Studio.** Un éditeur visuel qui enchaîne des étapes de modèle, de recherche et de médias.",
          "**Médias.** Des bindings distincts pour les moteurs d’image, de voix, de vidéo et de musique.",
          "**Accès API.** Clés personnelles et point d’accès compatible OpenAI, activé ou non par l’administrateur."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Charger des PDF, fichiers Word ou texte dans un espace de données et les interroger.",
          "Donner à la famille ou à une équipe des comptes séparés sur un même serveur.",
          "Ajouter des personnalités, des compétences ou des serveurs MCP depuis les catalogues communautaires.",
          "Laisser un autre programme appeler le point d’accès compatible OpenAI une fois activé par un administrateur."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Installer l’ancien dépôt :** `lollms-webui` est l’ancien projet ; le successeur est `lollms`.",
          "**Chercher `run_windows.bat` :** le README le cite, mais le dépôt contient `run.bat`.",
          "**Garder les réglages d’origine :** le serveur écoute sur `0.0.0.0` et contient une clé factice.",
          "**Attendre des modèles sans liaison :** un utilisateur a signalé [« LLM binding not initialized »](https://github.com/ParisNeo/lollms/issues/7) avec llama.cpp.",
          "**Problèmes de Python à l’installation :** un utilisateur a signalé l’[échec de run.sh avec Python 3.10 et 3.12](https://github.com/ParisNeo/lollms/issues/18) ; le ticket contient la piste du mainteneur."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Sécurité et confidentialité",
        content: [
          "**Le site affirme que vos données ne quittent jamais votre machine. Cela n’est vrai que si chaque liaison est locale : avec une liaison cloud, vos requêtes partent chez ce fournisseur.** L’historique et les réglages sont stockés dans une base locale. Le [fichier VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) du projet exclut toute télémétrie cachée."
        ],
        items: [
          "Réseau : l’hôte par défaut est `0.0.0.0`, les autres appareils du réseau peuvent donc atteindre le serveur. Mettez `127.0.0.1` pour un seul ordinateur ; le réglage admin prime ensuite sur le fichier.",
          "Clés : remplacez la valeur fictive `ENCRYPTION_KEY` des [réglages d’exemple](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Inscriptions : elles sont ouvertes et attendent validation ; fermez-les si elles sont inutiles.",
          "Outils : l’aide prévient que les outils et serveurs MCP s’exécutent avec les droits du serveur.",
          "Signalement d’un utilisateur : le [ticket 16](https://github.com/ParisNeo/lollms/issues/16), ouvert depuis juin 2026, indique que des nœuds Flow Studio définis par l’administrateur s’exécutent comme du code Python sur le serveur. La page d’aide décrit un bac à sable verrouillé ; tant que ce n’est pas tranché, considérez l’accès administrateur comme un accès complet au serveur.",
          "Correctifs : les [notes de la 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) disent avoir corrigé des vulnérabilités sérieuses. Un autre [signalement](https://github.com/ParisNeo/lollms/issues/15) de mai 2026 restait ouvert."
        ],
        callouts: [
          {
            type: "note",
            text: "Gardez le logiciel à jour et ne l’exposez pas à Internet sans HTTPS ni contrôle clair des accès. Information générale, pas un audit de sécurité."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les auto-hébergeurs** qui veulent un serveur pour plusieurs personnes et savent gérer comptes et mises à jour.",
          "**Les bricoleurs** qui veulent passer d’un moteur ou d’un média à l’autre au même endroit.",
          "**Les utilisateurs de Lollms WebUI** prêts à installer le successeur et à vérifier ce qui se reprend."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Migration :** aucune procédure documentée ne transfère les discussions ou réglages de la WebUI vers LoLLMs.",
          "**État de sécurité :** les notes de version ne disent pas si chaque signalement ouvert est corrigé.",
          "**Matériel :** le projet ne publie aucun chiffre de mémoire ou de mémoire vidéo.",
          "**Exploitant :** le site cite ParisNeo comme auteur, sans société, adresse ni mentions légales."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Quand la préférer"
        ],
        rows: [
          {
            Application: "[Open WebUI](/fr/local-llms/open-webui-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / licence propre",
            "Quand la préférer": "Vous voulez une interface très utilisée pour Ollama"
          },
          {
            Application: "[LibreChat](/fr/power-local-llm/librechat-review)",
            Plateformes: "Web, auto-hébergé",
            "Prix / licence": "Gratuit / MIT",
            "Quand la préférer": "Vous combinez plusieurs fournisseurs en équipe"
          },
          {
            Application: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            Plateformes: "Bureau et web",
            "Prix / licence": "Gratuit / MIT",
            "Quand la préférer": "Vous interrogez surtout des documents, via une app"
          },
          {
            Application: "[Onyx](/fr/power-local-llm/onyx-review)",
            Plateformes: "Web, auto-hébergé",
            "Prix / licence": "Cœur gratuit / offre payante",
            "Quand la préférer": "Vous cherchez dans des sources d’entreprise"
          }
        ],
        note: "Vérifiez les conditions de licence actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Lollms WebUI et LoLLMs sont-ils le même programme ?",
            a: "Non. Ce sont deux dépôts distincts du même auteur ; le plus récent est présenté comme multi-utilisateur avec prise en charge de MCP. Installer l’un ne met pas à jour l’autre."
          },
          {
            q: "LoLLMs fonctionne-t-il sans Internet ?",
            a: "Il en faut une à l’installation pour récupérer les dépendances. Ensuite, un moteur local peut répondre sans API cloud, mais le projet ne garantit pas le hors-ligne pour chaque fonction."
          },
          {
            q: "Puis-je l’utiliser depuis mon téléphone ?",
            a: "Aucune application mobile n’est listée. Un navigateur de téléphone peut joindre un serveur du même réseau si le réglage d’hôte le permet."
          },
          {
            q: "D’autres programmes peuvent-ils appeler LoLLMs ?",
            a: "Oui, selon l’aide : une API propre et des points d’accès compatibles OpenAI et Ollama, activés par l’administrateur, avec clés facultatives."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Choisissez LoLLMs, le successeur, si vous voulez un serveur de discussion auto-hébergé pour plusieurs personnes, avec documents et outils. Laissez de côté l’ancien code de la WebUI, dont deux avis critiques n’indiquent aucune version corrigée. Des signalements de sécurité restant ouverts, LoLLMs convient davantage à qui le sécurisera et suivra les mises à jour qu’à qui veut un chat de bureau en un clic."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[lollms.com](https://lollms.com) et sa [page de téléchargement](https://lollms.com/download) : description et étapes, consultés le 1 janvier 2027.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) : README, versions, commits et tickets, consultés le 1 janvier 2027 ; licence, pages d’aide et réglages, le 25 décembre 2026.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) : README et avis de sécurité, consultés le 1 janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Open WebUI](/fr/local-llms/open-webui-review) — une interface web souvent associée à Ollama.",
          "[Avis sur LibreChat](/fr/power-local-llm/librechat-review) — un serveur de discussion multi-fournisseurs.",
          "[Avis sur AnythingLLM](/fr/power-local-llm/anythingllm-review) — discussion avec vos documents, en app ou en serveur.",
          "[Avis sur Onyx](/fr/power-local-llm/onyx-review) — recherche et chat auto-hébergés pour les équipes.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale."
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-es.webp",
    title: "Reseña de Lollms WebUI: LoLLMs, el chat para varios",
    seoTitle: "Reseña de Lollms WebUI: LoLLMs, el chat para varios",
    intro: "Lollms WebUI es la interfaz web que muchos siguen buscando. Su autor, que publica como ParisNeo, desarrolla ahora un sucesor llamado [LoLLMs](https://github.com/ParisNeo/lollms): un servidor de chat multiusuario autoalojado que se conecta a motores de IA locales o a servicios en la nube. Esta reseña sigue el proyecto actual.",
    metaDescription: "Reseña de Lollms WebUI: su sucesor LoLLMs da a cada usuario sus chats y documentos en un servidor que tú alojas. Instalación, motores locales y ajustes.",
    twitterDescription: "Reseña de Lollms WebUI: su sucesor LoLLMs da a cada usuario sus chats y documentos en un servidor que tú alojas. Instalación, motores locales y ajustes.",
    audience: "Quien conoce Lollms WebUI o busca un servidor de chat autoalojado para IA local y necesita saber qué proyecto instalar y qué proteger primero.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "instalar lollms webui",
      "reseña lollms",
      "parisneo lollms",
      "seguridad lollms webui",
      "servidor de ia local autoalojado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LoLLMs, el sucesor de Lollms WebUI, da a cada usuario sus propios chats y documentos aislados en un servidor que tú alojas, según su [README](https://github.com/ParisNeo/lollms#readme).** **Lollms WebUI solo recibe un soporte mínimo: empieza con LoLLMs y cambia los valores de red y de clave antes de que otras personas puedan acceder.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué aporta LoLLMs frente a Lollms WebUI?",
        answer: "Obtienes el proyecto más nuevo del autor: un servidor de chat multiusuario con búsqueda en documentos y soporte MCP, al que remite el README de la antigua WebUI. Instala ese.",
        bullets: [
          "LoLLMs 2.3.1 se publicó el 23 de noviembre de 2026.",
          "El commit más reciente en main es del 31 de diciembre de 2026.",
          "Gratis y de código abierto con Apache 2.0.",
          "No incluye modelo de IA: conectas uno tú.",
          "Dos avisos críticos de la antigua WebUI no indican versión corregida."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es LoLLMs?",
        anchor: "what-is-lollms"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar LoLLMs",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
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
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Seguridad y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites que conviene saber",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativas",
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
            text: "LoLLMs es el sucesor autoalojado de Lollms WebUI: un servidor de chat en el navegador con documentos, personalidades y herramientas, que conectas a un motor de modelos."
          },
          {
            type: "plain-terms",
            text: "Arrancas un pequeño servidor en tu equipo, lo abres en el navegador y eliges qué IA responde: una en tu máquina o un servicio en línea."
          }
        ],
        items: [
          "Cuál instalar: el sucesor, LoLLMs; la última versión de la WebUI antigua es la v14 de noviembre de 2024.",
          "Mantenimiento: versión 2.3.1 del 23 de noviembre de 2026, último commit el 31 de diciembre de 2026.",
          "Cuentas: varios usuarios, con aprobación del administrador para nuevos registros por defecto.",
          "Exposición: de fábrica, el servidor escucha en todas las interfaces de red.",
          "Plataformas: Windows, Linux y macOS, configurado mediante un script, no un instalador."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio oficial, los repositorios y los avisos. PromptQuorum no ha ejecutado el software, así que no valora velocidad, calidad de respuestas ni seguridad."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar LoLLMs",
        content: "**Comprueba cuál de los dos repositorios estás descargando.**",
        items: [
          "No está en el sitio web: el [README de la WebUI antigua](https://github.com/ParisNeo/lollms-webui#readme) dice que «keeps a minimal support» y apunta al proyecto nuevo.",
          "Riesgo conocido en el código antiguo: los avisos [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (ejecución remota de código) y [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (falsificación de peticiones del lado del servidor), ambos críticos y publicados en marzo de 2026, no indican ninguna versión corregida. Commits posteriores incluyen correcciones relacionadas, pero la página de versiones no muestra nada posterior a la v14.",
          "Precaución: cambia los ajustes de «Seguridad y privacidad» antes de abrir el servidor a una red.",
          "Alternativas: [Open WebUI](/es/local-llms/open-webui-review), [LibreChat](/es/power-local-llm/librechat-review) o [AnythingLLM](/es/power-local-llm/anythingllm-review)."
        ],
        note: "Avisos y versiones consultados el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-lollms",
        title: "¿Qué es LoLLMs?",
        content: [
          "**LoLLMs («Lord of Large Language and Multimodal Systems») es una aplicación web con backend en Python que alojas tú.** La [página del proyecto](https://github.com/ParisNeo/lollms) describe chat para varios usuarios, búsqueda en documentos (RAG), personalidades y funciones para compartir.",
          "No trae modelos propios. Unos adaptadores llamados «bindings» lo conectan con motores como llama.cpp, [Ollama](/es/power-local-llm/ollama-review), vLLM o LM Studio, y también con APIs de pago en la nube. La interfaz es una página del navegador, en el puerto 9642 por defecto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**LoLLMs se descarga de GitHub y se inicia con un script: `run.bat` en Windows y `run.sh` en Linux y macOS.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[Página de descarga](https://lollms.com/download), descomprimir y ejecutar"
          },
          {
            "Opción": "Con Git",
            "Cómo obtenerlo": "Clonar [ParisNeo/lollms](https://github.com/ParisNeo/lollms) y ejecutar el script"
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), publicada el 23 de noviembre de 2026"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; Apache 2.0, sin plan de pago anunciado"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[lollms.com](https://lollms.com)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "El sitio no enlaza ninguna política"
          }
        ],
        note: "La versión 2.3.1 no incluye instaladores, solo los archivos de código. En el primer arranque el script descarga las herramientas de Python 3.11 y las dependencias, así que necesitas una terminal y conexión a internet."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar LoLLMs",
        content: [
          "**Los pasos siguen la página de descarga y el README.**"
        ],
        numberedItems: [
          "Descarga el paquete más reciente desde la [página de descarga](https://lollms.com/download) o clona [el repositorio](https://github.com/ParisNeo/lollms) con Git (en ese caso el README pide Python 3.10+).",
          "Descomprime y ejecuta `run.bat` en Windows, o `./run.sh` en Linux y macOS. El primer arranque necesita Internet para las dependencias.",
          "Abre `http://localhost:9642` en el navegador y crea la cuenta de administrador.",
          "Para usarlo en un solo equipo, fija el host en `127.0.0.1` y sustituye el valor de ejemplo `ENCRYPTION_KEY`.",
          "En el panel de administración, configura una conexión con el motor o servicio que debe responder."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**El proyecto no indica un mínimo de RAM ni de memoria gráfica; lo que necesites depende sobre todo del modelo y el motor que conectes.**"
        ],
        columns: [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Qué dicen las fuentes": "Windows, Linux, macOS"
          },
          {
            Elemento: "Software",
            "Qué dicen las fuentes": "El script prepara Python 3.11; el README pide 3.10+"
          },
          {
            Elemento: "Modelo",
            "Qué dicen las fuentes": "Ninguno incluido; configura un binding como admin"
          },
          {
            Elemento: "Memoria",
            "Qué dicen las fuentes": "No hay mínimo publicado"
          },
          {
            Elemento: "Docker",
            "Qué dicen las fuentes": "No se encontró Dockerfile en el repositorio"
          },
          {
            Elemento: "Idioma de la interfaz",
            "Qué dicen las fuentes": "Sin archivos de traducción; cuenta con inglés"
          }
        ],
        note: "Dos reportes de usuarios sobre instalaciones fallidas, en [Linux](https://github.com/ParisNeo/lollms/issues/18) y [Windows](https://github.com/ParisNeo/lollms/issues/17), seguían abiertos al leerlos; el responsable contestó a ambos con una solución para probar."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**LoLLMs no trae modelo; una conexión lo enlaza con tu motor.**"
        ],
        items: [
          "**Motores locales:** la página del proyecto cita llama.cpp, [Ollama](/es/power-local-llm/ollama-review), vLLM y LM Studio.",
          "**Conexiones en la nube:** también existen, pero entonces tus mensajes van a ese proveedor.",
          "**Servidores expuestos:** el README pide definir `ALLOWED_HOSTS` cuando el servidor sea accesible más allá de tu equipo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones que anuncia el proyecto",
        content: [
          "**Estos datos proceden del README y de las páginas de ayuda integradas.**"
        ],
        items: [
          "**Documentos.** Sube PDF, Word, texto y otros archivos a almacenes de datos y conversa con ellos.",
          "**Personalidades y herramientas.** Instala personalidades, habilidades, apps y servidores MCP desde catálogos comunitarios.",
          "**Flow Studio.** Un editor visual que encadena pasos de modelo, búsqueda y multimedia.",
          "**Multimedia.** Bindings aparte para motores de imagen, voz, vídeo y música.",
          "**Acceso por API.** Claves personales y un endpoint compatible con OpenAI que el administrador activa o desactiva."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Subir archivos PDF, Word o de texto a un almacén de datos y hacer preguntas sobre ellos.",
          "Dar a la familia o a un equipo cuentas propias en un mismo servidor.",
          "Añadir personalidades, habilidades o servidores MCP desde los catálogos de la comunidad.",
          "Dejar que otro programa use el punto de acceso compatible con OpenAI cuando un administrador lo active."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Instalar el repositorio antiguo:** `lollms-webui` es el proyecto viejo; el sucesor es `lollms`.",
          "**Buscar `run_windows.bat`:** el README lo menciona, pero el repositorio contiene `run.bat`.",
          "**Dejar los valores de fábrica:** el servidor escucha en `0.0.0.0` y trae una clave de ejemplo.",
          "**Esperar modelos sin configurar una conexión:** un usuario informó del error [«LLM binding not initialized»](https://github.com/ParisNeo/lollms/issues/7) con llama.cpp.",
          "**Problemas de Python al instalar:** un usuario informó de que [run.sh fallaba con Python 3.10 y 3.12](https://github.com/ParisNeo/lollms/issues/18); en la incidencia está la propuesta del responsable."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Seguridad y privacidad",
        content: [
          "**La web afirma que tus datos nunca salen de tu equipo. Eso solo se cumple si todas las conexiones son locales: con una conexión en la nube, tus mensajes van a ese proveedor.** El historial y los ajustes se guardan en una base de datos local. El [archivo VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) del proyecto descarta la telemetría oculta."
        ],
        items: [
          "Red: el host por defecto es `0.0.0.0`, por lo que otros dispositivos de tu red pueden acceder. Usa `127.0.0.1` para un solo equipo; después manda el ajuste del administrador.",
          "Claves: sustituye el valor de ejemplo `ENCRYPTION_KEY` de la [configuración de muestra](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Registros: están abiertos y esperan aprobación; ciérralos si no los necesitas.",
          "Herramientas: la ayuda advierte que las herramientas y los servidores MCP se ejecutan con los permisos del servidor.",
          "Informe de un usuario: la [incidencia 16](https://github.com/ParisNeo/lollms/issues/16), abierta desde junio de 2026, indica que los nodos de Flow Studio definidos por el administrador se ejecutan como código Python en el servidor. La página de ayuda describe un entorno aislado; mientras no se aclare, trata el acceso de administrador como acceso total al servidor.",
          "Correcciones: las [notas de la 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) dicen que se arreglaron vulnerabilidades serias. Otro [reporte](https://github.com/ParisNeo/lollms/issues/15) de mayo de 2026 seguía abierto."
        ],
        callouts: [
          {
            type: "note",
            text: "Mantén el software actualizado y no lo expongas a internet sin HTTPS y sin tener claro quién puede entrar. Es información general, no una auditoría de seguridad."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Quien autoaloja** y quiere un servidor para varias personas, y puede gestionar cuentas y actualizaciones.",
          "**Quien experimenta** y quiere cambiar entre muchos motores y tipos de contenido en un solo sitio.",
          "**Usuarios de Lollms WebUI** dispuestos a instalar el sucesor y revisar qué se puede conservar."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene saber",
        items: [
          "**Migración:** no hay un camino documentado para pasar chats o ajustes de la WebUI a LoLLMs.",
          "**Estado de seguridad:** las notas de versión no dicen si todos los informes abiertos están corregidos.",
          "**Hardware:** el proyecto no publica cifras de memoria ni de memoria gráfica.",
          "**Responsable:** la web cita a ParisNeo como autor, sin empresa, dirección ni aviso legal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Cuándo encaja mejor"
        ],
        rows: [
          {
            App: "[Open WebUI](/es/local-llms/open-webui-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / licencia propia",
            "Cuándo encaja mejor": "Quieres una interfaz muy usada para Ollama"
          },
          {
            App: "[LibreChat](/es/power-local-llm/librechat-review)",
            Plataformas: "Web, autoalojado",
            "Precio / licencia": "Gratis / MIT",
            "Cuándo encaja mejor": "Combinas varios proveedores para un equipo"
          },
          {
            App: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            Plataformas: "Escritorio y web",
            "Precio / licencia": "Gratis / MIT",
            "Cuándo encaja mejor": "Sobre todo consultas documentos, con una app"
          },
          {
            App: "[Onyx](/es/power-local-llm/onyx-review)",
            Plataformas: "Web, autoalojado",
            "Precio / licencia": "Base gratis / edición de pago",
            "Cuándo encaja mejor": "Necesitas buscar en fuentes de tu empresa"
          }
        ],
        note: "Consulta las condiciones de licencia actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Lollms WebUI y LoLLMs son el mismo programa?",
            a: "No. Son repositorios distintos del mismo autor, y el nuevo se describe como multiusuario y compatible con MCP. Instalar uno no actualiza el otro."
          },
          {
            q: "¿LoLLMs funciona sin conexión a internet?",
            a: "Hace falta para la instalación, que descarga dependencias. Después un motor local puede responder sin API en la nube, pero el proyecto no garantiza el modo sin conexión para cada función."
          },
          {
            q: "¿Puedo usarlo desde el móvil?",
            a: "No figura ninguna app móvil. El navegador del teléfono puede llegar a un servidor de la misma red si el ajuste de host lo permite."
          },
          {
            q: "¿Pueden otros programas llamar a LoLLMs?",
            a: "Sí, según la ayuda: ofrece su propia API y endpoints compatibles con OpenAI y Ollama, que activa el administrador, con claves opcionales."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Elige LoLLMs, el sucesor, si quieres un servidor de chat autoalojado para varias personas, con documentos y herramientas. No uses para instalaciones nuevas el código antiguo de la WebUI, cuyos dos avisos críticos no indican versión corregida. Como aún hay informes de seguridad abiertos, LoLLMs encaja mejor con quien lo proteja y siga las actualizaciones que con quien busca un chat de escritorio de un clic."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[lollms.com](https://lollms.com) y su [página de descarga](https://lollms.com/download): descripción y pasos, consultados el 1 de enero de 2027.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README, versiones, commits e incidencias, consultados el 1 de enero de 2027; licencia, ayuda y ajustes, el 25 de diciembre de 2026.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README y avisos de seguridad, consultados el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Open WebUI](/es/local-llms/open-webui-review) — una interfaz web que suele usarse con Ollama.",
          "[Reseña de LibreChat](/es/power-local-llm/librechat-review) — un servidor de chat multiproveedor.",
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos como app o servidor.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review) — búsqueda y chat autoalojados para equipos.",
          "[Directorio de software LLM local](/es/directory) — más herramientas de IA local."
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-pt.webp",
    title: "Análise do Lollms WebUI: LoLLMs, chat para vários",
    seoTitle: "Análise do Lollms WebUI: LoLLMs, chat para vários",
    intro: "O Lollms WebUI é a interface web que muita gente ainda procura. O autor, que publica como ParisNeo, desenvolve agora um sucessor chamado [LoLLMs](https://github.com/ParisNeo/lollms): um servidor de chat multiusuário auto-hospedado que se conecta a motores de IA locais ou a serviços de nuvem. Esta análise acompanha o projeto atual.",
    metaDescription: "Análise do Lollms WebUI: o sucessor LoLLMs dá a cada usuário seus chats e documentos em um servidor seu. Instalação, motores locais e ajustes de segurança.",
    twitterDescription: "Análise do Lollms WebUI: o sucessor LoLLMs dá a cada usuário seus chats e documentos em um servidor seu. Instalação, motores locais e ajustes de segurança.",
    audience: "Quem conhece o Lollms WebUI ou procura um servidor de chat próprio para IA local e precisa saber qual projeto instalar e o que proteger primeiro.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "instalar lollms webui",
      "análise lollms",
      "parisneo lollms",
      "segurança lollms webui",
      "servidor de ia local próprio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O LoLLMs, sucessor do Lollms WebUI, dá a cada usuário seus próprios chats e documentos isolados em um servidor que você hospeda, segundo o [README](https://github.com/ParisNeo/lollms#readme).** **O Lollms WebUI recebe apenas suporte mínimo: comece pelo LoLLMs e mude os padrões de rede e de chave antes de liberar o acesso a outras pessoas.**",
    quickAnswerTop: {
      pt: {
        question: "O que o LoLLMs oferece em relação ao Lollms WebUI?",
        answer: "Você fica com o projeto mais novo do autor: um servidor de chat multiusuário com busca em documentos e suporte a MCP, indicado pelo próprio README da antiga WebUI. Instale esse.",
        bullets: [
          "O LoLLMs 2.3.1 saiu em 23 de novembro de 2026.",
          "O commit mais recente na main é de 31 de dezembro de 2026.",
          "Gratuito e de código aberto sob Apache 2.0.",
          "Não traz modelo de IA: você conecta um.",
          "Dois avisos críticos da antiga WebUI não indicam versão corrigida."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o LoLLMs?",
        anchor: "what-is-lollms"
      },
      {
        label: "Onde baixar",
        anchor: "get-it"
      },
      {
        label: "Como instalar o LoLLMs",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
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
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Segurança e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Limites a conhecer",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativas",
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
        label: "Leia também",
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
            text: "O LoLLMs é o sucessor auto-hospedado do Lollms WebUI: um servidor de chat no navegador com documentos, personalidades e ferramentas, que você liga a um motor de modelos."
          },
          {
            type: "plain-terms",
            text: "Você inicia um pequeno servidor no seu computador, abre no navegador e escolhe qual IA responde: uma na sua máquina ou um serviço online."
          }
        ],
        items: [
          "Qual instalar: o sucessor, LoLLMs; a última versão da WebUI antiga é a v14, de novembro de 2024.",
          "Manutenção: versão 2.3.1 de 23 de novembro de 2026, último commit em 31 de dezembro de 2026.",
          "Contas: vários usuários, com aprovação de novos cadastros pelo administrador por padrão.",
          "Exposição: de fábrica, o servidor escuta em todas as interfaces de rede.",
          "Plataformas: Windows, Linux e macOS, configurado por script em vez de instalador."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no site oficial, nos repositórios e nos alertas. O PromptQuorum não executou o software, então não avalia velocidade, qualidade das respostas nem segurança."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o LoLLMs",
        content: "**Confira qual dos dois repositórios você está baixando.**",
        items: [
          "Não aparece no site: o [README da WebUI antiga](https://github.com/ParisNeo/lollms-webui#readme) diz que ela “keeps a minimal support” e aponta para o projeto novo.",
          "Risco conhecido no código antigo: os avisos [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (execução remota de código) e [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (falsificação de requisição no servidor), ambos críticos e publicados em março de 2026, não indicam versão corrigida. Commits posteriores trazem correções relacionadas, mas a página de versões não mostra nada além da v14.",
          "Cuidado: altere os ajustes de “Segurança e privacidade” antes de liberar o servidor na rede.",
          "Alternativas: [Open WebUI](/pt/local-llms/open-webui-review), [LibreChat](/pt/power-local-llm/librechat-review) ou [AnythingLLM](/pt/power-local-llm/anythingllm-review)."
        ],
        note: "Avisos e versões consultados em 1 de janeiro de 2027."
      },
      overview: {
        id: "what-is-lollms",
        title: "O que é o LoLLMs?",
        content: [
          "**O LoLLMs (“Lord of Large Language and Multimodal Systems”) é um aplicativo web com backend em Python que você hospeda.** A [página do projeto](https://github.com/ParisNeo/lollms) descreve chat para vários usuários, busca em documentos (RAG), personalidades e compartilhamento entre contas.",
          "Ele não traz modelos. Adaptadores chamados “bindings” o ligam a motores como llama.cpp, [Ollama](/pt/power-local-llm/ollama-review), vLLM ou LM Studio, e também a APIs pagas na nuvem. A interface é uma página no navegador, na porta 9642 por padrão."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        content: [
          "**O LoLLMs é baixado do GitHub e iniciado por script: `run.bat` no Windows e `run.sh` no Linux e no macOS.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Download",
            "Como obter": "[Página de download](https://lollms.com/download), descompactar e executar"
          },
          {
            "Opção": "Com Git",
            "Como obter": "Clonar [ParisNeo/lollms](https://github.com/ParisNeo/lollms) e executar o script"
          },
          {
            "Opção": "Versão",
            "Como obter": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), lançada em 23 de novembro de 2026"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito; Apache 2.0, sem plano pago anunciado"
          },
          {
            "Opção": "Site",
            "Como obter": "[lollms.com](https://lollms.com)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "O site não tem link para política"
          }
        ],
        note: "A versão 2.3.1 não traz instaladores, apenas os arquivos de código. Na primeira execução o script baixa as ferramentas do Python 3.11 e as dependências, então é preciso um terminal e internet."
      },
      setup: {
        id: "setup",
        title: "Como instalar o LoLLMs",
        content: [
          "**Os passos seguem a página de download e o README.**"
        ],
        numberedItems: [
          "Baixe o pacote mais recente na [página de download](https://lollms.com/download) ou clone [o repositório](https://github.com/ParisNeo/lollms) com Git (nesse caso o README pede Python 3.10+).",
          "Descompacte e execute `run.bat` no Windows ou `./run.sh` no Linux e macOS. A primeira execução precisa de internet para as dependências.",
          "Abra `http://localhost:9642` no navegador e crie a conta de administrador.",
          "Para usar em um só computador, defina o host como `127.0.0.1` e troque o valor de exemplo `ENCRYPTION_KEY`.",
          "No painel de administração, configure uma conexão com o motor ou serviço que vai responder."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O projeto não informa mínimo de RAM nem de memória de vídeo; a necessidade depende principalmente do modelo e do motor conectados.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Windows, Linux, macOS"
          },
          {
            Item: "Software",
            "O que dizem as fontes": "O script prepara Python 3.11; o README cita 3.10+"
          },
          {
            Item: "Modelo",
            "O que dizem as fontes": "Nenhum incluído; configure um binding como admin"
          },
          {
            Item: "Memória",
            "O que dizem as fontes": "Nenhum mínimo publicado"
          },
          {
            Item: "Docker",
            "O que dizem as fontes": "Nenhum Dockerfile encontrado no repositório"
          },
          {
            Item: "Idioma da interface",
            "O que dizem as fontes": "Sem arquivos de tradução; espere inglês"
          }
        ],
        note: "Dois relatos de usuários sobre instalações que falharam, no [Linux](https://github.com/ParisNeo/lollms/issues/18) e no [Windows](https://github.com/ParisNeo/lollms/issues/17), estavam abertos na leitura; o mantenedor respondeu aos dois com uma solução para testar."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O LoLLMs não traz modelo; uma conexão o liga ao seu motor.**"
        ],
        items: [
          "**Motores locais:** a página do projeto cita llama.cpp, [Ollama](/pt/power-local-llm/ollama-review), vLLM e LM Studio.",
          "**Conexões de nuvem:** também existem, mas aí seus prompts vão para esse provedor.",
          "**Servidores expostos:** o README pede definir `ALLOWED_HOSTS` quando o servidor for acessível além do seu computador."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos anunciados pelo projeto",
        content: [
          "**Estas informações vêm do README e das páginas de ajuda integradas.**"
        ],
        items: [
          "**Documentos.** Envie PDF, Word, texto e outros arquivos para bases de dados e converse com eles.",
          "**Personalidades e ferramentas.** Instale personalidades, skills, apps e servidores MCP de catálogos da comunidade.",
          "**Flow Studio.** Um editor visual que encadeia etapas de modelo, busca e mídia.",
          "**Mídia.** Bindings separados para motores de imagem, voz, vídeo e música.",
          "**Acesso por API.** Chaves pessoais e um endpoint compatível com OpenAI que o administrador liga ou desliga."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Enviar arquivos PDF, Word ou de texto a um repositório de dados e fazer perguntas sobre eles.",
          "Dar à família ou a uma equipe contas próprias no mesmo servidor.",
          "Adicionar personalidades, habilidades ou servidores MCP dos catálogos da comunidade.",
          "Deixar outro programa usar o endpoint compatível com OpenAI depois que um administrador o ativar."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Instalar o repositório antigo:** `lollms-webui` é o projeto antigo; o sucessor é `lollms`.",
          "**Procurar `run_windows.bat`:** o README o cita, mas o repositório tem `run.bat`.",
          "**Manter os padrões:** o servidor escuta em `0.0.0.0` e traz uma chave de exemplo.",
          "**Esperar modelos sem configurar conexão:** um usuário relatou [“LLM binding not initialized”](https://github.com/ParisNeo/lollms/issues/7) com llama.cpp.",
          "**Problemas de Python na instalação:** um usuário relatou que o [run.sh falhava com Python 3.10 e 3.12](https://github.com/ParisNeo/lollms/issues/18); a issue traz a sugestão do mantenedor."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Segurança e privacidade",
        content: [
          "**O site diz que seus dados nunca saem da sua máquina. Isso só vale se todas as conexões forem locais: com uma conexão de nuvem, seus prompts vão para esse provedor.** Histórico e configurações ficam em um banco de dados local. O [arquivo VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) do projeto descarta telemetria oculta."
        ],
        items: [
          "Rede: o host padrão é `0.0.0.0`, então outros aparelhos da rede alcançam o servidor. Use `127.0.0.1` em um só computador; depois o ajuste do administrador prevalece.",
          "Chaves: troque o valor de exemplo `ENCRYPTION_KEY` das [configurações de amostra](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Cadastros: estão abertos e aguardam aprovação; feche se não precisar.",
          "Ferramentas: a ajuda avisa que ferramentas e servidores MCP rodam com as permissões do servidor.",
          "Relato de usuário: a [issue 16](https://github.com/ParisNeo/lollms/issues/16), aberta desde junho de 2026, diz que nós do Flow Studio definidos pelo administrador rodam como código Python no servidor. A página de ajuda descreve um sandbox restrito; até isso ser esclarecido, trate o acesso de administrador como acesso total ao servidor.",
          "Correções: as [notas da 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) dizem que vulnerabilidades sérias foram corrigidas. Outro [relato](https://github.com/ParisNeo/lollms/issues/15), de maio de 2026, seguia aberto."
        ],
        callouts: [
          {
            type: "note",
            text: "Mantenha o software atualizado e não o exponha à internet sem HTTPS e sem saber quem pode entrar. É informação geral, não uma auditoria de segurança."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Quem hospeda os próprios serviços** e quer um servidor para várias pessoas, sabendo cuidar de contas e atualizações.",
          "**Quem gosta de experimentar** e quer alternar entre muitos motores e tipos de mídia em um lugar só.",
          "**Usuários do Lollms WebUI** dispostos a instalar o sucessor e ver o que dá para aproveitar."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites a conhecer",
        items: [
          "**Migração:** não há caminho documentado para levar chats ou ajustes da WebUI ao LoLLMs.",
          "**Estado de segurança:** as notas de versão não dizem se todos os relatos abertos foram corrigidos.",
          "**Hardware:** o projeto não publica números de memória nem de memória de vídeo.",
          "**Responsável:** o site cita ParisNeo como autor, sem empresa, endereço ou aviso legal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Quando serve melhor"
        ],
        rows: [
          {
            App: "[Open WebUI](/pt/local-llms/open-webui-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / licença própria",
            "Quando serve melhor": "Você quer uma interface muito usada para Ollama"
          },
          {
            App: "[LibreChat](/pt/power-local-llm/librechat-review)",
            Plataformas: "Web, auto-hospedado",
            "Preço / licença": "Grátis / MIT",
            "Quando serve melhor": "Você mistura vários provedores em equipe"
          },
          {
            App: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            Plataformas: "Desktop e web",
            "Preço / licença": "Grátis / MIT",
            "Quando serve melhor": "Você consulta mais documentos, por um app"
          },
          {
            App: "[Onyx](/pt/power-local-llm/onyx-review)",
            Plataformas: "Web, auto-hospedado",
            "Preço / licença": "Base grátis / edição paga",
            "Quando serve melhor": "Você precisa buscar em fontes da empresa"
          }
        ],
        note: "Confira os termos de licença atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Lollms WebUI e LoLLMs são o mesmo programa?",
            a: "Não. São repositórios separados do mesmo autor, e o novo é descrito como multiusuário com suporte a MCP. Instalar um não atualiza o outro."
          },
          {
            q: "O LoLLMs funciona sem internet?",
            a: "A instalação precisa, para baixar dependências. Depois um motor local pode responder sem API de nuvem, mas o projeto não garante funcionamento offline para cada recurso."
          },
          {
            q: "Posso usar pelo celular?",
            a: "Nenhum app de celular é listado. O navegador do telefone alcança um servidor na mesma rede se o ajuste de host permitir."
          },
          {
            q: "Outros programas conseguem chamar o LoLLMs?",
            a: "Sim, segundo a ajuda: há uma API própria e endpoints compatíveis com OpenAI e Ollama, ativados pelo administrador, com chaves opcionais."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Escolha o LoLLMs, o sucessor, se quiser um servidor de chat auto-hospedado para várias pessoas, com documentos e ferramentas. Não use em instalações novas o código antigo da WebUI, cujos dois avisos críticos não indicam versão corrigida. Como ainda há relatos de segurança abertos, o LoLLMs serve mais a quem vai protegê-lo e acompanhar as atualizações do que a quem quer um chat de desktop com um clique."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[lollms.com](https://lollms.com) e sua [página de download](https://lollms.com/download): descrição e passos, consultados em 1 de janeiro de 2027.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README, versões, commits e issues, consultados em 1 de janeiro de 2027; licença, ajuda e ajustes, em 25 de dezembro de 2026.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README e avisos de segurança, consultados em 1 de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Open WebUI](/pt/local-llms/open-webui-review) — uma interface web muito usada com Ollama.",
          "[Análise do LibreChat](/pt/power-local-llm/librechat-review) — um servidor de chat com vários provedores.",
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos como app ou servidor.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review) — busca e chat auto-hospedados para equipes.",
          "[Diretório de software LLM local](/pt/directory) — mais ferramentas de IA local."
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-ja.webp",
    title: "Lollms WebUIレビュー：後継LoLLMsは複数人対応",
    seoTitle: "Lollms WebUIレビュー：後継LoLLMsは複数人対応",
    intro: "Lollms WebUIは今も多くの人が検索するWeb画面です。作者のParisNeo氏は現在、後継の[LoLLMs](https://github.com/ParisNeo/lollms)を開発しています。ローカルのAIエンジンやクラウドサービスにつなぐ、自分で運用する複数ユーザー向けチャットサーバーです。本レビューは現行プロジェクトを扱います。",
    metaDescription: "Lollms WebUIレビュー：後継のLoLLMsは、自分で運用するサーバー上で利用者ごとにチャットと文書を分けて管理します。導入手順、ローカルエンジン、安全設定を解説。",
    twitterDescription: "Lollms WebUIレビュー：後継のLoLLMsは、自分で運用するサーバー上で利用者ごとにチャットと文書を分けて管理します。導入手順、ローカルエンジン、安全設定を解説。",
    audience: "Lollms WebUIを知っている方、またはローカルAI用の自前チャットサーバーを探し、どちらを導入し何を先に保護すべきか知りたい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "lollms webui インストール",
      "lollms レビュー",
      "parisneo lollms",
      "lollms webui 脆弱性",
      "ローカルai チャットサーバー 自前"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[README](https://github.com/ParisNeo/lollms#readme)によれば、Lollms WebUIの後継LoLLMsは、自分で運用する1台のサーバー上で利用者ごとに分離されたチャットと文書を提供します。** **Lollms WebUI自体の保守は最小限なので、新規導入はLoLLMsを選び、他人がアクセスできるようにする前にネットワークとキーの初期設定を変更してください。**",
    quickAnswerTop: {
      ja: {
        question: "LoLLMsはLollms WebUIより何が得られますか？",
        answer: "作者の新しいプロジェクトが使えます。文書検索とMCPに対応した複数ユーザー向けチャットサーバーで、旧WebUIのREADMEも案内しています。新規導入はこちらです。",
        bullets: [
          "LoLLMs 2.3.1は2026年11月23日に公開。",
          "mainの最新コミットは2026年12月31日。",
          "Apache 2.0の無料オープンソース。",
          "AIモデルは同梱されず、自分で接続します。",
          "旧WebUIの重大なアドバイザリ2件には、修正版の記載がありません。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "すぐわかる答え",
        anchor: "quick-answer"
      },
      {
        label: "導入前の確認",
        anchor: "before-you-install"
      },
      {
        label: "LoLLMsとは",
        anchor: "what-is-lollms"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "LoLLMsの導入手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "セキュリティとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "知っておきたい制約",
        anchor: "who-should-not-use"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "評価",
        anchor: "verdict"
      },
      {
        label: "出典",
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
            text: "LoLLMsはLollms WebUIの後継となる自前運用のチャットサーバーで、文書・パーソナリティ・ツールを備え、モデル実行エンジンに接続して使います。"
          },
          {
            type: "plain-terms",
            text: "自分のPCで小さなサーバーを起動し、ブラウザで開いて、答えるAIを手元のものかオンラインサービスから選びます。"
          }
        ],
        items: [
          "どちらを入れるか：後継のLoLLMs。旧WebUIの最後のリリースは2024年11月のv14です。",
          "保守状況：2026年11月23日のバージョン2.3.1、最新コミットは2026年12月31日。",
          "アカウント：複数ユーザー対応。新規登録は初期設定で管理者の承認待ちです。",
          "公開範囲：初期状態ではすべてのネットワークインターフェースで待ち受けます。",
          "対応OS：Windows・Linux・macOS。インストーラーではなくスクリプトで構築します。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト・リポジトリ・勧告に基づきます。PromptQuorumは実行していないため、速度・回答品質・安全性は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "LoLLMsを入れる前に",
        content: "**2つのリポジトリのどちらを取得するのか確認してください。**",
        items: [
          "サイトに書かれていない点：[旧WebUIのREADME](https://github.com/ParisNeo/lollms-webui#readme)は「keeps a minimal support」とし、新プロジェクトを案内しています。",
          "旧コードの既知のリスク：アドバイザリ[GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272)（リモートコード実行）と[GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4)（サーバーサイドリクエストフォージェリ）はいずれも重大で2026年3月公開、修正版の記載はありません。後のコミットに関連する修正はありますが、リリースページにv14より新しい版はありません。",
          "注意：ネットワークに公開する前に「セキュリティとプライバシー」の設定を変更してください。",
          "代替：[Open WebUI](/ja/local-llms/open-webui-review)、[LibreChat](/ja/power-local-llm/librechat-review)、[AnythingLLM](/ja/power-local-llm/anythingllm-review)。"
        ],
        note: "アドバイザリとリリースは2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-lollms",
        title: "LoLLMsとは",
        content: [
          "**LoLLMs（Lord of Large Language and Multimodal Systems）は、Pythonバックエンドを持つ自前運用のWebアプリです。** [プロジェクトページ](https://github.com/ParisNeo/lollms)は、複数ユーザーのチャット、文書検索（RAG）、パーソナリティ、ユーザー間の共有を挙げています。",
          "モデルは付属しません。bindingと呼ぶアダプターでllama.cpp、[Ollama](/ja/power-local-llm/ollama-review)、vLLM、LM Studioなどのエンジンや有料クラウドAPIにつなぎます。画面はブラウザで、初期ポートは9642です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**GitHubから取得し、スクリプトで起動します。Windowsは`run.bat`、LinuxとmacOSは`run.sh`です。**"
        ],
        columns: [
          "方法",
          "手順"
        ],
        rows: [
          {
            "方法": "ダウンロード",
            "手順": "[ダウンロードページ](https://lollms.com/download)から展開して実行"
          },
          {
            "方法": "Git利用",
            "手順": "[ParisNeo/lollms](https://github.com/ParisNeo/lollms)をクローンして実行"
          },
          {
            "方法": "バージョン",
            "手順": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1)（2026年11月23日公開）"
          },
          {
            "方法": "価格",
            "手順": "無料。Apache 2.0、有料プランの記載なし"
          },
          {
            "方法": "公式サイト",
            "手順": "[lollms.com](https://lollms.com)"
          },
          {
            "方法": "プライバシー方針",
            "手順": "サイトにリンクなし"
          }
        ],
        note: "2.3.1のリリースにはインストーラーがなく、ソースアーカイブのみです。初回起動時にスクリプトがPython 3.11の環境と依存関係を取得するため、ターミナルとインターネット接続が必要です。"
      },
      setup: {
        id: "setup",
        title: "LoLLMsの導入手順",
        content: [
          "**ダウンロードページとREADMEの順に沿っています。**"
        ],
        numberedItems: [
          "[ダウンロードページ](https://lollms.com/download)から最新版を取得するか、Gitで[リポジトリ](https://github.com/ParisNeo/lollms)をクローンします（この場合READMEはPython 3.10以上を求めます）。",
          "展開し、Windowsは`run.bat`、LinuxとmacOSは`./run.sh`を実行します。初回は依存関係の取得にインターネットが必要です。",
          "ブラウザーで`http://localhost:9642`を開き、管理者アカウントを作成します。",
          "1台だけで使うならホストを`127.0.0.1`にし、仮の`ENCRYPTION_KEY`を置き換えます。",
          "管理画面で、応答させるエンジンやサービスのバインディングを設定します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**RAMやVRAMの最低値は公表されていません。必要量は主に接続するモデルとエンジンで決まります。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "OS",
            "情報源の記載": "Windows、Linux、macOS"
          },
          {
            "項目": "ソフト",
            "情報源の記載": "スクリプトがPython 3.11を用意。READMEは3.10以上"
          },
          {
            "項目": "モデル",
            "情報源の記載": "付属なし。管理画面でbindingを設定"
          },
          {
            "項目": "メモリ",
            "情報源の記載": "最低値の公表なし"
          },
          {
            "項目": "Docker",
            "情報源の記載": "リポジトリにDockerfileは見つからず"
          },
          {
            "項目": "画面の言語",
            "情報源の記載": "翻訳ファイルは見つからず、英語表示の想定"
          }
        ],
        note: "[Linux](https://github.com/ParisNeo/lollms/issues/18)と[Windows](https://github.com/ParisNeo/lollms/issues/17)でのインストール失敗の利用者報告2件は確認時点で未解決扱いでした。管理者は両方に対処案を返しています。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        content: [
          "**モデルは同梱されず、バインディングで手元のエンジンに接続します。**"
        ],
        items: [
          "**ローカルエンジン：**プロジェクトページはllama.cpp、[Ollama](/ja/power-local-llm/ollama-review)、vLLM、LM Studioを挙げています。",
          "**クラウドのバインディング：**利用できますが、プロンプトはその事業者へ送られます。",
          "**公開する場合：**READMEは、自分のPC以外から到達できるなら`ALLOWED_HOSTS`を設定するよう求めています。"
        ]
      },
      features: {
        id: "key-features",
        title: "プロジェクトが挙げる機能",
        content: [
          "**以下はREADMEと組み込みヘルプの記載に基づきます。**"
        ],
        items: [
          "**文書。** PDF、Word、テキストなどをデータストアに登録して対話できます。日本語の画面翻訳は見当たらないため、操作は英語表示を前提にしてください。",
          "**パーソナリティとツール。** コミュニティのカタログから人格、スキル、アプリ、MCPサーバーを追加します。",
          "**Flow Studio。** モデル・検索・メディアの処理をつなぐビジュアルエディタです。",
          "**メディア。** 画像・音声・動画・音楽の各エンジン用bindingがあります。",
          "**API。** 個人キーと、管理者が有効・無効を切り替えるOpenAI互換エンドポイントがあります。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "PDF、Word、テキストをデータストアに入れて内容を質問する。",
          "家族やチームに同じサーバーの個別アカウントを用意する。",
          "コミュニティのカタログから人格、スキル、MCPサーバーを追加する。",
          "管理者が有効化したOpenAI互換エンドポイントを他のプログラムから使う。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**旧リポジトリを入れる：**`lollms-webui`は旧版で、後継は`lollms`です。",
          "**`run_windows.bat`を探す：**READMEはこの名前ですが、リポジトリにあるのは`run.bat`です。",
          "**初期設定のままにする：**サーバーは`0.0.0.0`で待ち受け、仮のキーが入っています。",
          "**バインディング未設定でモデルを期待する：**llama.cppで[「LLM binding not initialized」](https://github.com/ParisNeo/lollms/issues/7)が出たという利用者報告があります。",
          "**導入時のPythonの問題：**[run.shがPython 3.10と3.12で失敗した](https://github.com/ParisNeo/lollms/issues/18)という報告があります。保守者の提案はIssueで確認できます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "セキュリティとプライバシー",
        content: [
          "**公式サイトはデータが手元のマシンから出ないとしています。これが成り立つのは全バインディングがローカルの場合だけで、クラウドのバインディングではプロンプトがその事業者へ送られます。** チャット履歴と設定はローカルのデータベースに保存されます。プロジェクトの[VALUESファイル](https://github.com/ParisNeo/lollms/blob/main/VALUES.md)は隠れたテレメトリーを否定しています。"
        ],
        items: [
          "ネットワーク：初期ホストは`0.0.0.0`で、同じネットワークの他の機器から到達できます。1台だけで使うなら`127.0.0.1`に設定してください。後は管理画面の設定が優先されます。",
          "鍵：[設定例](https://github.com/ParisNeo/lollms/blob/main/.env.example)の仮の値`ENCRYPTION_KEY`を置き換えてください。",
          "登録：新規登録は開いており承認待ちになります。不要なら閉じてください。",
          "ツール：ヘルプは、ツールとMCPサーバーがサーバーの権限で動くと注意しています。",
          "利用者の報告：2026年6月から未解決の[Issue 16](https://github.com/ParisNeo/lollms/issues/16)は、管理者が定義したFlow StudioのノードがサーバーでPythonコードとして実行されると指摘しています。ヘルプは制限されたサンドボックスと説明しています。決着するまで、管理者権限はサーバーの全権限と同じと考えてください。",
          "修正：[2.3.1のリリースノート](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1)は深刻な脆弱性を直したとしています。2026年5月の別の[報告](https://github.com/ParisNeo/lollms/issues/15)は未解決でした。"
        ],
        callouts: [
          {
            type: "note",
            text: "ソフトは最新に保ち、HTTPSと利用者の管理なしにインターネットへ公開しないでください。一般的な情報であり、セキュリティ監査ではありません。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自前運用に慣れた人**：複数人向けのサーバーを持ち、アカウントと更新を管理できる人。",
          "**いろいろ試したい人**：多くのエンジンやメディアを一か所で切り替えたい人。",
          "**Lollms WebUIの利用者**：後継を構築し、何を引き継げるか確かめる意欲のある人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制約",
        items: [
          "**移行：**WebUIのチャットや設定をLoLLMsへ移す手順は公開されていません。",
          "**セキュリティ状況：**リリースノートは、未解決の報告がすべて修正されたかを示していません。",
          "**ハードウェア：**メモリやVRAMの要件は公開されていません。",
          "**運営者：**サイトは作者としてParisNeo氏を示すのみで、会社名・住所・法的表示はありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "向いている場面"
        ],
        rows: [
          {
            "アプリ": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料・独自ライセンス",
            "向いている場面": "Ollama向けの定番UIが欲しい"
          },
          {
            "アプリ": "[LibreChat](/ja/power-local-llm/librechat-review)",
            "対応環境": "Web、自前運用",
            "価格・ライセンス": "無料・MIT",
            "向いている場面": "チームで複数の事業者を併用する"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "対応環境": "デスクトップとWeb",
            "価格・ライセンス": "無料・MIT",
            "向いている場面": "文書との対話が中心でアプリが欲しい"
          },
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応環境": "Web、自前運用",
            "価格・ライセンス": "基本無料・有料版あり",
            "向いている場面": "社内の情報源を横断検索したい"
          }
        ],
        note: "最新のライセンス条件は各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Lollms WebUIとLoLLMsは同じソフトですか。",
            a: "いいえ。同じ作者の別々のリポジトリで、新しい方は複数ユーザー対応・MCP対応と説明されています。片方を入れてももう片方は更新されません。"
          },
          {
            q: "インターネットなしで使えますか。",
            a: "導入時は依存関係の取得に必要です。その後はローカルエンジンならクラウドAPIなしで応答できますが、全機能のオフライン動作は保証されていません。"
          },
          {
            q: "スマートフォンから使えますか。",
            a: "スマホアプリは掲載されていません。ホスト設定が許せば、同じネットワークのサーバーにスマホのブラウザーから接続できます。"
          },
          {
            q: "他のプログラムから呼び出せますか。",
            a: "ヘルプによると可能です。独自APIとOpenAI・Ollama互換のエンドポイントがあり、管理者が有効にします。キーは任意です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "文書やツールを備えた複数人向けの自前チャットサーバーが欲しいなら、後継のLoLLMsを選びましょう。重大なアドバイザリ2件に修正版の記載がない旧WebUIは新規に使わないでください。未解決のセキュリティ報告があるため、ワンクリックのデスクトップチャットより、設定を固めて更新を追える人に向いています。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[lollms.com](https://lollms.com)と[ダウンロードページ](https://lollms.com/download)：概要と手順（2027年1月1日確認）。",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms)：README、リリース、コミット、Issue（2027年1月1日確認）。ライセンス、ヘルプ、設定は2026年12月25日確認。",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui)：READMEとセキュリティアドバイザリ（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Open WebUIレビュー](/ja/local-llms/open-webui-review)：Ollamaと併用されることの多いブラウザUI。",
          "[LibreChatレビュー](/ja/power-local-llm/librechat-review)：複数事業者対応のチャットサーバー。",
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review)：アプリでもサーバーでも使える文書チャット。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review)：チーム向けの自前運用検索とチャット。",
          "[ローカルLLMソフト一覧](/ja/directory)：ほかのローカルAIツール。"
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-zh.webp",
    title: "Lollms WebUI 评测：后继 LoLLMs 支持多用户",
    seoTitle: "Lollms WebUI 评测：后继 LoLLMs 支持多用户",
    intro: "Lollms WebUI 是很多人仍在搜索的网页界面。作者（以 ParisNeo 名义发布）现在开发其后继项目 [LoLLMs](https://github.com/ParisNeo/lollms)：一个自托管的多用户聊天服务器，可连接本地 AI 引擎或云服务。本评测以当前项目为准。",
    metaDescription: "Lollms WebUI 评测：后继项目 LoLLMs 在你自建的服务器上为每位用户提供独立的聊天与文档空间。本文介绍安装步骤、本地推理引擎以及对外开放前应修改的安全设置。",
    twitterDescription: "Lollms WebUI 评测：后继项目 LoLLMs 在你自建的服务器上为每位用户提供独立的聊天与文档空间。本文介绍安装步骤、本地推理引擎以及对外开放前应修改的安全设置。",
    audience: "了解 Lollms WebUI，或想为本地 AI 自建聊天服务器、需要知道装哪个项目以及先保护什么的人。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "lollms webui 安装",
      "lollms 评测",
      "parisneo lollms",
      "lollms webui 安全",
      "自建本地AI聊天服务器"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据 [README](https://github.com/ParisNeo/lollms#readme)，Lollms WebUI 的后继项目 LoLLMs 在你自建的一台服务器上为每位用户提供相互隔离的聊天和文档。** **Lollms WebUI 本身仅获最低限度维护，新部署请直接用 LoLLMs，并在开放给他人访问前修改网络和密钥默认值。**",
    quickAnswerTop: {
      zh: {
        question: "相比 Lollms WebUI，LoLLMs 带来什么？",
        answer: "你得到的是作者的新项目：支持文档检索和 MCP 的多用户聊天服务器，旧 WebUI 的 README 也指向它。新部署应选它。",
        bullets: [
          "LoLLMs 2.3.1 于 2026 年 11 月 23 日发布。",
          "main 分支最新提交为 2026 年 12 月 31 日。",
          "Apache 2.0 许可的免费开源软件。",
          "不含 AI 模型，需自行接入。",
          "旧版 WebUI 的两条严重安全公告未列出修复版本。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "LoLLMs 是什么",
        anchor: "what-is-lollms"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 LoLLMs",
        anchor: "setup"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "安全与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
      },
      {
        label: "替代工具",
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
        label: "资料来源",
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
            text: "LoLLMs 是 Lollms WebUI 的自托管后继项目：浏览器中的聊天服务器，带文档、人格和工具，需要连接模型引擎使用。"
          },
          {
            type: "plain-terms",
            text: "在自己的电脑上启动一个小型服务器，用浏览器打开，再选择由本机模型还是在线服务来回答。"
          }
        ],
        items: [
          "该装哪个：后继项目 LoLLMs；旧版 WebUI 的最后一个版本是 2024 年 11 月的 v14。",
          "维护情况：版本 2.3.1（2026 年 11 月 23 日），最新提交 2026 年 12 月 31 日。",
          "账户：支持多用户，新注册默认需管理员审核。",
          "暴露面：默认在所有网络接口上监听。",
          "平台：Windows、Linux 和 macOS，通过脚本部署，没有安装程序。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据官网、代码仓库和安全公告整理。PromptQuorum 未运行该软件，因此不评价速度、回答质量和安全性。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 LoLLMs 之前",
        content: "**请确认下载的是两个仓库中的哪一个。**",
        items: [
          "官网未说明：[旧版 WebUI 的 README](https://github.com/ParisNeo/lollms-webui#readme) 写明它“keeps a minimal support”，并指向新项目。",
          "旧代码的已知风险：安全公告 [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272)（远程代码执行）和 [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4)（服务器端请求伪造）均为严重级别，2026 年 3 月发布，未列出修复版本。之后的提交包含相关修复，但发布页没有比 v14 更新的版本。",
          "注意：向网络开放服务器前，请先修改“安全与隐私”中列出的设置。",
          "替代方案：[Open WebUI](/zh/local-llms/open-webui-review)、[LibreChat](/zh/power-local-llm/librechat-review) 或 [AnythingLLM](/zh/power-local-llm/anythingllm-review)。"
        ],
        note: "安全公告与版本记录于 2027 年 1 月 1 日查阅。"
      },
      overview: {
        id: "what-is-lollms",
        title: "LoLLMs 是什么",
        content: [
          "**LoLLMs（Lord of Large Language and Multimodal Systems）是由你自行托管、后端为 Python 的网页应用。** [项目页面](https://github.com/ParisNeo/lollms) 介绍了多用户聊天、文档检索（RAG）、人格以及用户间共享。",
          "它本身不带模型。名为 binding 的适配器把它接到 llama.cpp、[Ollama](/zh/power-local-llm/ollama-review)、vLLM、LM Studio 等引擎，也可接收费的云 API。界面在浏览器中，默认端口为 9642。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**从 GitHub 下载后用脚本启动：Windows 运行 `run.bat`，Linux 和 macOS 运行 `run.sh`。**"
        ],
        columns: [
          "方式",
          "做法"
        ],
        rows: [
          {
            "方式": "直接下载",
            "做法": "[下载页面](https://lollms.com/download)，解压后运行脚本"
          },
          {
            "方式": "使用 Git",
            "做法": "克隆 [ParisNeo/lollms](https://github.com/ParisNeo/lollms) 后运行脚本"
          },
          {
            "方式": "版本",
            "做法": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1)，2026 年 11 月 23 日发布"
          },
          {
            "方式": "价格",
            "做法": "免费；Apache 2.0，未见付费方案"
          },
          {
            "方式": "官网",
            "做法": "[lollms.com](https://lollms.com)"
          },
          {
            "方式": "隐私政策",
            "做法": "官网未提供链接"
          }
        ],
        note: "2.3.1 版本没有安装包，只有源码压缩包。首次启动时脚本会获取 Python 3.11 环境和依赖，因此需要终端和网络连接。"
      },
      setup: {
        id: "setup",
        title: "如何安装 LoLLMs",
        content: [
          "**步骤依据下载页面和 README。**"
        ],
        numberedItems: [
          "从[下载页面](https://lollms.com/download)获取最新安装包，或用 Git 克隆[仓库](https://github.com/ParisNeo/lollms)（此时 README 要求 Python 3.10+）。",
          "解压后在 Windows 运行 `run.bat`，在 Linux 和 macOS 运行 `./run.sh`。首次启动需联网下载依赖。",
          "在浏览器打开 `http://localhost:9642` 并创建管理员账户。",
          "仅本机使用时把主机设为 `127.0.0.1`，并替换占位的 `ENCRYPTION_KEY`。",
          "在管理面板中为负责回答的引擎或服务配置绑定。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**项目没有给出内存或显存的最低要求，实际需求主要取决于所连接的模型和引擎。**"
        ],
        columns: [
          "项目",
          "资料中的说法"
        ],
        rows: [
          {
            "项目": "操作系统",
            "资料中的说法": "Windows、Linux、macOS"
          },
          {
            "项目": "软件",
            "资料中的说法": "脚本配置 Python 3.11；README 写 3.10 以上"
          },
          {
            "项目": "模型",
            "资料中的说法": "不附带；在管理后台配置 binding"
          },
          {
            "项目": "内存",
            "资料中的说法": "未公布最低值"
          },
          {
            "项目": "Docker",
            "资料中的说法": "仓库中未找到 Dockerfile"
          },
          {
            "项目": "界面语言",
            "资料中的说法": "未找到翻译文件，应按英文界面预期"
          }
        ],
        note: "两条安装失败的用户报告（[Linux](https://github.com/ParisNeo/lollms/issues/18) 和 [Windows](https://github.com/ParisNeo/lollms/issues/17)）在读取时仍未关闭，维护者均已回复了可尝试的办法。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**LoLLMs 不附带模型，通过绑定连接你运行的引擎。**"
        ],
        items: [
          "**本地引擎：**项目页面列出 llama.cpp、[Ollama](/zh/power-local-llm/ollama-review)、vLLM 和 LM Studio。",
          "**云端绑定：**同样可用，但提示词会发送给该提供商。",
          "**对外开放：**README 要求在服务器可被本机以外访问时设置 `ALLOWED_HOSTS`。"
        ]
      },
      features: {
        id: "key-features",
        title: "项目列出的功能",
        content: [
          "**以下内容来自 README 和内置帮助页面。**"
        ],
        items: [
          "**文档。** 将 PDF、Word、文本等文件导入数据库并据此对话。",
          "**人格与工具。** 从社区目录安装人格、技能、应用和 MCP 服务器。",
          "**Flow Studio。** 可视化编辑器，把模型、检索和媒体步骤串联起来。",
          "**媒体。** 图像、语音、视频和音乐引擎各有独立的 binding。",
          "**API 访问。** 个人密钥和兼容 OpenAI 的接口，由管理员开启或关闭。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "把 PDF、Word 或文本文件上传到数据仓库并就内容提问。",
          "为家人或团队在同一服务器上建立各自的账户。",
          "从社区目录添加人格、技能或 MCP 服务器。",
          "在管理员启用后，让其他程序调用 OpenAI 兼容接口。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**装错仓库：**`lollms-webui` 是旧项目，后继项目是 `lollms`。",
          "**寻找 `run_windows.bat`：**README 写的是它，但仓库里是 `run.bat`。",
          "**沿用默认设置：**服务器监听 `0.0.0.0`，并带有占位密钥。",
          "**未配置绑定就期待出现模型：**有用户报告使用 llama.cpp 时出现 [“LLM binding not initialized”](https://github.com/ParisNeo/lollms/issues/7)。",
          "**安装时的 Python 问题：**有用户报告 [run.sh 在 Python 3.10 和 3.12 上失败](https://github.com/ParisNeo/lollms/issues/18)，维护者的建议见该 issue。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "安全与隐私",
        content: [
          "**官网称你的数据不会离开本机。只有当所有绑定都是本地时才成立：使用云端绑定时，你的提示词会发送给该提供商。** 聊天记录和设置保存在本地数据库中。项目的 [VALUES 文件](https://github.com/ParisNeo/lollms/blob/main/VALUES.md)明确排除隐藏遥测。"
        ],
        items: [
          "网络：默认主机为 `0.0.0.0`，同一网络中的其他设备可以访问。仅单机使用请设为 `127.0.0.1`；之后以管理后台设置为准。",
          "密钥：替换[示例配置](https://github.com/ParisNeo/lollms/blob/main/.env.example)中的占位值 `ENCRYPTION_KEY`。",
          "注册：注册默认开放并等待审核；不需要时请关闭。",
          "工具：帮助页面提醒，工具和 MCP 服务器以服务器的权限运行。",
          "用户报告：自 2026 年 6 月起未关闭的 [issue 16](https://github.com/ParisNeo/lollms/issues/16) 称，管理员定义的 Flow Studio 节点会以 Python 代码在服务器上运行。帮助页面称其处于受限沙箱；在问题厘清前，请把管理员权限视为服务器完全权限。",
          "修复：[2.3.1 版本说明](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) 称已修复严重漏洞。2026 年 5 月的另一条[报告](https://github.com/ParisNeo/lollms/issues/15) 仍未关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "请保持更新；在没有 HTTPS 和明确登录管控的情况下不要暴露到公网。以上为一般信息，并非安全审计。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**自托管用户**：想为多人提供一个服务器，并能管理账户和更新。",
          "**爱折腾的人**：希望在一处切换多种引擎和媒体类型。",
          "**现有 Lollms WebUI 用户**：愿意部署后继项目并确认哪些内容可以沿用。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**迁移：**没有公开的方法把 WebUI 的聊天或设置迁入 LoLLMs。",
          "**安全状态：**发布说明未说明所有未关闭的报告是否都已修复。",
          "**硬件：**项目未公布内存或显存要求。",
          "**运营方：**网站仅标明作者 ParisNeo，没有公司、地址或法律声明。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代工具",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "何时更合适"
        ],
        rows: [
          {
            "应用": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / 自有许可",
            "何时更合适": "想要常用于 Ollama 的界面"
          },
          {
            "应用": "[LibreChat](/zh/power-local-llm/librechat-review)",
            "平台": "网页，自托管",
            "价格 / 许可": "免费 / MIT",
            "何时更合适": "团队需要混用多家服务商"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "平台": "桌面与网页",
            "价格 / 许可": "免费 / MIT",
            "何时更合适": "以文档问答为主且想要应用"
          },
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "网页，自托管",
            "价格 / 许可": "核心免费 / 付费版",
            "何时更合适": "需要跨公司资料检索"
          }
        ],
        note: "请在各项目页面核对最新的许可条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Lollms WebUI 和 LoLLMs 是同一个程序吗？",
            a: "不是。它们是同一作者的两个独立仓库，新项目被描述为多用户并支持 MCP。安装其中一个不会更新另一个。"
          },
          {
            q: "LoLLMs 能离线使用吗？",
            a: "安装时需要联网下载依赖。之后本地引擎可以不经云 API 回答，但项目并未保证每项功能都能离线使用。"
          },
          {
            q: "可以用手机访问吗？",
            a: "未列出手机应用。若主机设置允许，手机浏览器可访问同一网络内的服务器。"
          },
          {
            q: "其他程序可以调用 LoLLMs 吗？",
            a: "根据帮助页面可以：提供自有 API 以及兼容 OpenAI 和 Ollama 的接口，由管理员启用，密钥可选。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你想要一个带文档和工具、供多人使用的自托管聊天服务器，请选后继项目 LoLLMs。旧 WebUI 的两条严重公告未列出修复版本，新部署不要使用它。由于仍有未关闭的安全报告，它更适合愿意加固配置并跟进更新的人，而非只想一键使用桌面聊天的人。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[lollms.com](https://lollms.com) 与[下载页面](https://lollms.com/download)：简介与步骤，2027 年 1 月 1 日查阅。",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms)：README、版本、提交和 issue，2027 年 1 月 1 日查阅；许可证、帮助页面和设置，2026 年 12 月 25 日查阅。",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui)：README 与安全公告，2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Open WebUI 评测](/zh/local-llms/open-webui-review)：常与 Ollama 搭配的浏览器界面。",
          "[LibreChat 评测](/zh/power-local-llm/librechat-review)：支持多家服务商的聊天服务器。",
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review)：可作应用或服务器的文档问答工具。",
          "[Onyx 评测](/zh/power-local-llm/onyx-review)：面向团队的自托管搜索与聊天。",
          "[本地 LLM 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-ar.webp",
    title: "مراجعة Lollms WebUI: خلفه LoLLMs خادم لعدة مستخدمين",
    seoTitle: "مراجعة Lollms WebUI: خلفه LoLLMs خادم لعدة مستخدمين",
    intro: "Lollms WebUI هو واجهة الويب التي ما زال كثيرون يبحثون عنها. ويطوّر صاحبها، الذي ينشر باسم ParisNeo، الآن خلفًا لها اسمه [LoLLMs](https://github.com/ParisNeo/lollms): خادم محادثة متعدد المستخدمين تستضيفه بنفسك ويتصل بمحركات ذكاء اصطناعي محلية أو خدمات سحابية. تتابع هذه المراجعة المشروع الحالي.",
    metaDescription: "مراجعة Lollms WebUI: يمنح خلفه LoLLMs كل مستخدم محادثاته ومستنداته الخاصة على خادم تستضيفه بنفسك. خطوات التثبيت والمحركات المحلية وإعدادات الأمان.",
    twitterDescription: "مراجعة Lollms WebUI: يمنح خلفه LoLLMs كل مستخدم محادثاته ومستنداته الخاصة على خادم تستضيفه بنفسك. خطوات التثبيت والمحركات المحلية وإعدادات الأمان.",
    audience: "من يعرف Lollms WebUI أو يريد خادم محادثة خاصاً للذكاء الاصطناعي المحلي ويحتاج إلى معرفة أي مشروع يثبّت وماذا يؤمّن أولاً.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "تثبيت lollms webui",
      "مراجعة lollms",
      "parisneo lollms",
      "أمان lollms webui",
      "خادم ذكاء اصطناعي محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يمنح LoLLMs، خليفة Lollms WebUI، كل مستخدم محادثاته ومستنداته المعزولة على خادم واحد تستضيفه، بحسب ملف [README](https://github.com/ParisNeo/lollms#readme).** **أما Lollms WebUI نفسه فلا يحظى إلا بدعم محدود، فابدأ أي تثبيت جديد بـ LoLLMs وغيّر إعدادات الشبكة والمفتاح الافتراضية قبل أن يتمكن غيرك من الوصول إليه.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يقدّم LoLLMs مقارنة بـ Lollms WebUI؟",
        answer: "تحصل على مشروع المطوّر الأحدث: خادم محادثة متعدد المستخدمين مع البحث في المستندات ودعم MCP، ويشير إليه ملف README للواجهة القديمة. ثبّت هذا.",
        bullets: [
          "صدر LoLLMs 2.3.1 في 23 نوفمبر 2026.",
          "أحدث تعديل على الفرع main في 31 ديسمبر 2026.",
          "مجاني ومفتوح المصدر برخصة Apache 2.0.",
          "لا يتضمن نموذج ذكاء اصطناعي، فأنت توصله بنموذج.",
          "تنبيهان حرجان للواجهة القديمة لا يذكران إصدارًا مُصحَّحًا."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو LoLLMs؟",
        anchor: "what-is-lollms"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت LoLLMs",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "المزايا",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الأمان والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "قيود ينبغي معرفتها",
        anchor: "who-should-not-use"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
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
            text: "LoLLMs هو الخلف ذاتي الاستضافة لـ Lollms WebUI: خادم محادثة في المتصفح مع المستندات والشخصيات والأدوات، توصله بمحرك نماذج."
          },
          {
            type: "plain-terms",
            text: "تشغّل خادماً صغيراً على جهازك وتفتحه في المتصفح وتختار من يجيبك: نموذج على جهازك أو خدمة عبر الإنترنت."
          }
        ],
        items: [
          "ماذا تثبّت: الخلف LoLLMs؛ فآخر إصدار للواجهة القديمة هو v14 من نوفمبر 2024.",
          "الصيانة: الإصدار 2.3.1 بتاريخ 23 نوفمبر 2026، وأحدث تعديل في 31 ديسمبر 2026.",
          "الحسابات: عدة مستخدمين، والتسجيلات الجديدة تنتظر موافقة المدير افتراضياً.",
          "الانكشاف: يستمع الخادم افتراضياً على جميع واجهات الشبكة.",
          "المنصات: Windows وLinux وmacOS، ويُجهَّز بسكربت لا ببرنامج تثبيت."
        ],
        callouts: [
          {
            type: "note",
            text: "استناداً إلى الموقع الرسمي والمستودعات والتنبيهات. لم يشغّل PromptQuorum البرنامج، لذا لا نقيّم السرعة أو جودة الإجابات أو الأمان."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت LoLLMs",
        content: "**تأكد أي المستودعين تقوم بتنزيله.**",
        items: [
          "ما لا يذكره الموقع: يقول [README الواجهة القديمة](https://github.com/ParisNeo/lollms-webui#readme) إنها «keeps a minimal support» ويشير إلى المشروع الجديد.",
          "خطر معروف في الشيفرة القديمة: التنبيهان [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (تنفيذ شيفرة عن بُعد) و[GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (تزوير طلبات من جهة الخادم)، وكلاهما حرج ونُشر في مارس 2026، لا يذكران إصدارًا مُصحَّحًا. تتضمن تعديلات لاحقة إصلاحات ذات صلة، لكن صفحة الإصدارات لا تعرض ما هو أحدث من v14.",
          "احذر: غيّر الإعدادات المذكورة تحت «الأمان والخصوصية» قبل إتاحة الخادم على الشبكة.",
          "البدائل: [Open WebUI](/ar/local-llms/open-webui-review) أو [LibreChat](/ar/power-local-llm/librechat-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review)."
        ],
        note: "قُرئت التنبيهات والإصدارات في 1 يناير 2027."
      },
      overview: {
        id: "what-is-lollms",
        title: "ما هو LoLLMs؟",
        content: [
          "**LoLLMs («Lord of Large Language and Multimodal Systems») تطبيق ويب بخلفية Python تستضيفه بنفسك.** تصف [صفحة المشروع](https://github.com/ParisNeo/lollms) المحادثة لعدة مستخدمين والبحث في المستندات (RAG) والشخصيات والمشاركة بين الحسابات.",
          "لا يأتي بنماذج. توصله مهايئات تسمى bindings بمحركات مثل llama.cpp و[Ollama](/ar/power-local-llm/ollama-review) وvLLM وLM Studio، وكذلك بواجهات API سحابية مدفوعة. الواجهة صفحة في المتصفح على المنفذ 9642 افتراضياً."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يُنزَّل LoLLMs من GitHub ويُشغَّل بسكربت: `run.bat` على Windows و`run.sh` على Linux وmacOS.**"
        ],
        columns: [
          "الخيار",
          "كيف تحصل عليه"
        ],
        rows: [
          {
            "الخيار": "تنزيل",
            "كيف تحصل عليه": "[صفحة التنزيل](https://lollms.com/download) ثم فك الضغط وتشغيل السكربت"
          },
          {
            "الخيار": "باستخدام Git",
            "كيف تحصل عليه": "استنسخ [ParisNeo/lollms](https://github.com/ParisNeo/lollms) ثم شغّل السكربت"
          },
          {
            "الخيار": "الإصدار",
            "كيف تحصل عليه": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) بتاريخ 23 نوفمبر 2026"
          },
          {
            "الخيار": "السعر",
            "كيف تحصل عليه": "مجاني؛ Apache 2.0 دون خطة مدفوعة معلنة"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[lollms.com](https://lollms.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "لا رابط لها على الموقع"
          }
        ],
        note: "لا يحمل الإصدار 2.3.1 ملفات تثبيت، بل أرشيفات الشيفرة فقط. عند أول تشغيل يجلب السكربت أدوات Python 3.11 والاعتماديات، لذا تحتاج إلى نافذة طرفية واتصال بالإنترنت."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت LoLLMs",
        content: [
          "**تتبع الخطوات صفحة التنزيل وملف README.**"
        ],
        numberedItems: [
          "نزّل أحدث حزمة من [صفحة التنزيل](https://lollms.com/download)، أو انسخ [المستودع](https://github.com/ParisNeo/lollms) عبر Git (وعندها يطلب README إصدار Python 3.10 أو أحدث).",
          "فك الضغط وشغّل `run.bat` على Windows أو `./run.sh` على Linux وmacOS. يحتاج التشغيل الأول إلى الإنترنت لجلب الاعتماديات.",
          "افتح `http://localhost:9642` في المتصفح وأنشئ حساب المشرف.",
          "للاستخدام على جهاز واحد اضبط المضيف على `127.0.0.1` واستبدل قيمة `ENCRYPTION_KEY` المؤقتة.",
          "في لوحة الإدارة اضبط وصلة للمحرك أو الخدمة التي ستجيب."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**لا يحدد المشروع حداً أدنى للذاكرة أو ذاكرة الرسوميات؛ فالاحتياج يتوقف أساساً على النموذج والمحرك اللذين توصلهما.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Windows وLinux وmacOS"
          },
          {
            "البند": "البرمجيات",
            "ما تقوله المصادر": "السكربت يجهّز Python 3.11؛ وREADME يذكر 3.10+"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "لا يُرفق؛ اضبط binding من لوحة المدير"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "لا حد أدنى منشور"
          },
          {
            "البند": "Docker",
            "ما تقوله المصادر": "لم نجد Dockerfile في المستودع"
          },
          {
            "البند": "لغة الواجهة",
            "ما تقوله المصادر": "لم نجد ملفات ترجمة؛ توقّع الإنجليزية"
          }
        ],
        note: "كان بلاغان من مستخدمين عن فشل التثبيت على [Linux](https://github.com/ParisNeo/lollms/issues/18) و[Windows](https://github.com/ParisNeo/lollms/issues/17) مفتوحين وقت القراءة، وقد رد المشرف على كليهما بحل للتجربة."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**لا يأتي LoLLMs بنموذج؛ تربطه وصلة بمحرك تشغّله أنت.**"
        ],
        items: [
          "**المحركات المحلية:** تذكر صفحة المشروع llama.cpp و[Ollama](/ar/power-local-llm/ollama-review) وvLLM وLM Studio.",
          "**الوصلات السحابية:** متاحة أيضًا، لكن طلباتك تذهب حينها إلى ذلك المزود.",
          "**الخوادم المكشوفة:** يطلب README ضبط `ALLOWED_HOSTS` عندما يكون الخادم متاحًا خارج جهازك."
        ]
      },
      features: {
        id: "key-features",
        title: "المزايا التي يذكرها المشروع",
        content: [
          "**هذه المعلومات من ملف README وصفحات المساعدة المدمجة.**"
        ],
        items: [
          "**المستندات.** ارفع ملفات PDF وWord والنصوص وغيرها إلى مخازن بيانات وحاورها.",
          "**الشخصيات والأدوات.** ثبّت شخصيات ومهارات وتطبيقات وخوادم MCP من فهارس المجتمع.",
          "**Flow Studio.** محرر مرئي يربط خطوات النموذج والبحث والوسائط.",
          "**الوسائط.** bindings منفصلة لمحركات الصور والصوت والفيديو والموسيقى.",
          "**الوصول عبر API.** مفاتيح شخصية ونقطة وصول متوافقة مع OpenAI يفعّلها المدير أو يوقفها."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "ارفع ملفات PDF أو Word أو نصية إلى مخزن بيانات واسأل عنها.",
          "امنح أفراد العائلة أو الفريق حسابات خاصة على خادم واحد.",
          "أضف شخصيات أو مهارات أو خوادم MCP من فهارس المجتمع.",
          "دع برنامجًا آخر يستدعي نقطة الوصول المتوافقة مع OpenAI بعد أن يفعّلها المشرف."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**تثبيت المستودع القديم:** `lollms-webui` هو المشروع القديم، والخلف هو `lollms`.",
          "**البحث عن `run_windows.bat`:** يذكره README لكن المستودع يحتوي على `run.bat`.",
          "**ترك الإعدادات الافتراضية:** يستمع الخادم على `0.0.0.0` ويأتي بمفتاح مؤقت.",
          "**انتظار النماذج قبل ضبط وصلة:** أبلغ مستخدم عن [“LLM binding not initialized”](https://github.com/ParisNeo/lollms/issues/7) مع llama.cpp.",
          "**مشكلات Python أثناء التثبيت:** أبلغ مستخدم بأن [run.sh فشل مع Python 3.10 و3.12](https://github.com/ParisNeo/lollms/issues/18)؛ واقتراح المشرف على المشروع في المشكلة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الأمان والخصوصية",
        content: [
          "**يقول الموقع إن بياناتك لا تغادر جهازك. لا يصح ذلك إلا إذا كانت كل الوصلات محلية: مع وصلة سحابية تذهب طلباتك إلى ذلك المزود.** يُحفظ سجل المحادثات والإعدادات في قاعدة بيانات محلية. ويستبعد [ملف VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) للمشروع أي قياس عن بُعد مخفي."
        ],
        items: [
          "الشبكة: المضيف الافتراضي هو `0.0.0.0`، فتستطيع الأجهزة الأخرى على شبكتك الوصول إليه. اضبطه على `127.0.0.1` للاستخدام على جهاز واحد؛ ولاحقاً يتقدم إعداد المدير على الملف.",
          "المفاتيح: استبدل القيمة النائبة `ENCRYPTION_KEY` في [الإعدادات النموذجية](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "التسجيل: مفتوح وينتظر موافقة المدير؛ أغلقه إن لم تحتج إليه.",
          "الأدوات: تنبّه صفحات المساعدة إلى أن الأدوات وخوادم MCP تعمل بصلاحيات الخادم.",
          "بلاغ من مستخدم: تذكر [المشكلة 16](https://github.com/ParisNeo/lollms/issues/16)، المفتوحة منذ يونيو 2026، أن عقد Flow Studio التي يعرّفها المشرف تعمل كشيفرة Python على الخادم. تصف صفحة المساعدة بيئة معزولة مقيّدة؛ وإلى أن يُحسم الأمر عامِل صلاحية المشرف كصلاحية كاملة على الخادم.",
          "الإصلاحات: تقول [ملاحظات الإصدار 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) إنه أصلح ثغرات خطيرة. وكان [بلاغ](https://github.com/ParisNeo/lollms/issues/15) آخر من مايو 2026 ما زال مفتوحاً."
        ],
        callouts: [
          {
            type: "note",
            text: "حدّث البرنامج باستمرار ولا تعرضه على الإنترنت دون HTTPS ومعرفة واضحة بمن يستطيع الدخول. هذه معلومات عامة وليست تدقيقاً أمنياً."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**من يستضيف خدماته بنفسه** ويريد خادماً لعدة أشخاص ويستطيع إدارة الحسابات والتحديثات.",
          "**محبو التجربة** الذين يريدون التبديل بين محركات ووسائط كثيرة في مكان واحد.",
          "**مستخدمو Lollms WebUI الحاليون** المستعدون لإعداد الخلف والتحقق مما يمكن نقله."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "قيود ينبغي معرفتها",
        items: [
          "**الانتقال:** لا توجد طريقة موثقة لنقل محادثات أو إعدادات الواجهة القديمة إلى LoLLMs.",
          "**حالة الأمان:** لا تذكر ملاحظات الإصدار ما إذا كانت كل البلاغات المفتوحة قد أُصلحت.",
          "**العتاد:** لا ينشر المشروع أرقامًا للذاكرة أو ذاكرة الرسوميات.",
          "**المشغّل:** يذكر الموقع ParisNeo مؤلفًا دون شركة أو عنوان أو إشعار قانوني."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "متى يكون أنسب"
        ],
        rows: [
          {
            "التطبيق": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / رخصة خاصة",
            "متى يكون أنسب": "تريد واجهة شائعة مع Ollama"
          },
          {
            "التطبيق": "[LibreChat](/ar/power-local-llm/librechat-review)",
            "المنصات": "ويب، استضافة ذاتية",
            "السعر / الرخصة": "مجاني / MIT",
            "متى يكون أنسب": "تجمع مزودين متعددين لفريق"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "المنصات": "سطح المكتب والويب",
            "السعر / الرخصة": "مجاني / MIT",
            "متى يكون أنسب": "تحاور المستندات أساساً وتريد تطبيقاً"
          },
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "ويب، استضافة ذاتية",
            "السعر / الرخصة": "نواة مجانية / نسخة مدفوعة",
            "متى يكون أنسب": "تحتاج إلى البحث في مصادر الشركة"
          }
        ],
        note: "تحقق من شروط الترخيص الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل Lollms WebUI وLoLLMs البرنامج نفسه؟",
            a: "لا. هما مستودعان منفصلان للمؤلف نفسه، ويوصف الأحدث بأنه متعدد المستخدمين ويدعم MCP. تثبيت أحدهما لا يحدّث الآخر."
          },
          {
            q: "هل يعمل LoLLMs دون اتصال بالإنترنت؟",
            a: "يلزم عند التثبيت لجلب الاعتماديات. بعد ذلك يستطيع محرك محلي الرد دون واجهة سحابية، لكن المشروع لا يضمن العمل دون اتصال لكل ميزة."
          },
          {
            q: "هل يمكنني استخدامه من الهاتف؟",
            a: "لا يوجد تطبيق هاتف مذكور. يستطيع متصفح الهاتف الوصول إلى خادم على الشبكة نفسها إذا سمح إعداد المضيف بذلك."
          },
          {
            q: "هل تستطيع برامج أخرى استدعاء LoLLMs؟",
            a: "نعم وفق صفحات المساعدة: له API خاص ونقاط وصول متوافقة مع OpenAI وOllama يفعّلها المدير، مع مفاتيح اختيارية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "اختر الخلف LoLLMs إذا أردت خادم محادثة تستضيفه لعدة أشخاص مع المستندات والأدوات. ولا تستخدم شيفرة الواجهة القديمة في تثبيت جديد، فتنبيهاها الحرجان لا يذكران إصدارًا مُصحَّحًا. ولأن بلاغات أمنية ما زالت مفتوحة، فهو يناسب من سيؤمّنه ويتابع تحديثاته أكثر ممن يريد محادثة على سطح المكتب بنقرة واحدة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[lollms.com](https://lollms.com) و[صفحة التنزيل](https://lollms.com/download): الوصف وخطوات التنزيل، قُرئت في 1 يناير 2027.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README والإصدارات والتعديلات والمشكلات، قُرئت في 1 يناير 2027؛ أما الرخصة والمساعدة والإعدادات ففي 25 ديسمبر 2026.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README وتنبيهات الأمان، قُرئت في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Open WebUI](/ar/local-llms/open-webui-review) — واجهة متصفح كثيراً ما تُستخدم مع Ollama.",
          "[مراجعة LibreChat](/ar/power-local-llm/librechat-review) — خادم محادثة متعدد المزودين.",
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — محادثة المستندات تطبيقاً أو خادماً.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review) — بحث ومحادثة ذاتية الاستضافة للفرق.",
          "[دليل برامج LLM المحلية](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    theme: "RAG & Document Chat",
    heroImage: "/images/lollms-webui-review-hero-ko.webp",
    title: "Lollms WebUI 리뷰: 후속 LoLLMs는 다중 사용자 서버",
    seoTitle: "Lollms WebUI 리뷰: 후속 LoLLMs는 다중 사용자 서버",
    intro: "Lollms WebUI는 지금도 많은 사람이 찾는 웹 화면입니다. ParisNeo라는 이름으로 배포하는 제작자는 현재 후속작 [LoLLMs](https://github.com/ParisNeo/lollms)를 개발합니다. 로컬 AI 엔진이나 클라우드 서비스에 연결하는 직접 호스팅형 다중 사용자 채팅 서버입니다. 이 리뷰는 현재 프로젝트를 다룹니다.",
    metaDescription: "Lollms WebUI 리뷰: 후속작 LoLLMs는 직접 운영하는 서버에서 사용자별 채팅과 문서를 분리해 제공합니다. 설치 순서, 로컬 엔진, 보안 설정을 정리했습니다.",
    twitterDescription: "Lollms WebUI 리뷰: 후속작 LoLLMs는 직접 운영하는 서버에서 사용자별 채팅과 문서를 분리해 제공합니다. 설치 순서, 로컬 엔진, 보안 설정을 정리했습니다.",
    audience: "Lollms WebUI를 알고 있거나 로컬 AI용 자체 채팅 서버를 찾으며, 어떤 프로젝트를 설치하고 무엇을 먼저 보호해야 하는지 알고 싶은 분.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Lollms WebUI",
    targetKeywords: [
      "lollms webui",
      "lollms",
      "lollms webui 설치",
      "lollms 리뷰",
      "parisneo lollms",
      "lollms webui 보안",
      "로컬 ai 채팅 서버 직접 구축"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**[README](https://github.com/ParisNeo/lollms#readme)에 따르면 Lollms WebUI의 후속작 LoLLMs는 직접 운영하는 서버 한 대에서 사용자마다 분리된 채팅과 문서를 제공합니다.** **Lollms WebUI 자체는 최소한의 지원만 받으므로 새로 설치할 때는 LoLLMs를 쓰고, 다른 사람이 접속하기 전에 네트워크와 키 기본값을 바꾸십시오.**",
    quickAnswerTop: {
      ko: {
        question: "LoLLMs는 Lollms WebUI와 비교해 무엇을 제공합니까?",
        answer: "제작자의 새 프로젝트를 씁니다. 문서 검색과 MCP를 지원하는 다중 사용자 채팅 서버이며, 이전 WebUI의 README도 이곳을 안내합니다. 새로 설치한다면 이것입니다.",
        bullets: [
          "LoLLMs 2.3.1은 2026년 11월 23일에 출시되었습니다.",
          "main의 최신 커밋은 2026년 12월 31일입니다.",
          "Apache 2.0 무료 오픈 소스입니다.",
          "AI 모델은 포함되지 않아 직접 연결합니다.",
          "이전 WebUI의 치명적 권고 두 건에는 패치 버전이 기재되어 있지 않습니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "LoLLMs란",
        anchor: "what-is-lollms"
      },
      {
        label: "내려받기",
        anchor: "get-it"
      },
      {
        label: "LoLLMs 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "보안과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "알아 둘 한계",
        anchor: "who-should-not-use"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "평가",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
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
            text: "LoLLMs는 Lollms WebUI의 직접 호스팅형 후속작으로, 문서·페르소나·도구를 갖춘 브라우저 채팅 서버이며 모델 엔진에 연결해 사용합니다."
          },
          {
            type: "plain-terms",
            text: "내 컴퓨터에서 작은 서버를 실행해 브라우저로 열고, 내 기기의 모델이나 온라인 서비스 중 답할 AI를 고릅니다."
          }
        ],
        items: [
          "무엇을 설치할지: 후속작 LoLLMs입니다. 구버전 WebUI의 마지막 릴리스는 2024년 11월의 v14입니다.",
          "유지 관리: 2026년 11월 23일 버전 2.3.1, 최신 커밋 2026년 12월 31일.",
          "계정: 여러 사용자를 지원하며 신규 가입은 기본적으로 관리자 승인을 기다립니다.",
          "노출: 기본 설정에서 서버는 모든 네트워크 인터페이스에서 대기합니다.",
          "플랫폼: Windows, Linux, macOS이며 설치 프로그램이 아니라 스크립트로 구성합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "공식 사이트, 저장소, 보안 권고를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 속도, 답변 품질, 보안은 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "LoLLMs를 설치하기 전에",
        content: "**두 저장소 중 어느 것을 내려받는지 확인하십시오.**",
        items: [
          "웹사이트에 없는 내용: [구버전 WebUI README](https://github.com/ParisNeo/lollms-webui#readme)는 “keeps a minimal support”라고 쓰고 새 프로젝트를 안내합니다.",
          "이전 코드의 알려진 위험: 권고 [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272)(원격 코드 실행)와 [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4)(서버 측 요청 위조)는 모두 치명적 등급이며 2026년 3월에 공개되었고 패치 버전이 기재되어 있지 않습니다. 이후 커밋에 관련 수정이 있으나 릴리스 페이지에는 v14보다 새 버전이 없습니다.",
          "주의: 서버를 네트워크에 열기 전에 ‘보안과 개인정보’의 설정을 바꾸십시오.",
          "대안: [Open WebUI](/ko/local-llms/open-webui-review), [LibreChat](/ko/power-local-llm/librechat-review), [AnythingLLM](/ko/power-local-llm/anythingllm-review)."
        ],
        note: "보안 권고와 릴리스는 2027년 1월 1일에 확인했습니다."
      },
      overview: {
        id: "what-is-lollms",
        title: "LoLLMs란",
        content: [
          "**LoLLMs(Lord of Large Language and Multimodal Systems)는 직접 호스팅하는 Python 백엔드 웹 애플리케이션입니다.** [프로젝트 페이지](https://github.com/ParisNeo/lollms)는 다중 사용자 채팅, 문서 검색(RAG), 페르소나, 사용자 간 공유를 소개합니다.",
          "모델은 함께 제공되지 않습니다. binding이라는 어댑터로 llama.cpp, [Ollama](/ko/power-local-llm/ollama-review), vLLM, LM Studio 같은 엔진과 유료 클라우드 API에 연결합니다. 화면은 브라우저이며 기본 포트는 9642입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "내려받기",
        content: [
          "**GitHub에서 내려받아 스크립트로 실행합니다. Windows는 `run.bat`, Linux와 macOS는 `run.sh`입니다.**"
        ],
        columns: [
          "방법",
          "받는 법"
        ],
        rows: [
          {
            "방법": "다운로드",
            "받는 법": "[다운로드 페이지](https://lollms.com/download)에서 받아 압축 해제 후 실행"
          },
          {
            "방법": "Git 사용",
            "받는 법": "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) 복제 후 스크립트 실행"
          },
          {
            "방법": "버전",
            "받는 법": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), 2026년 11월 23일 출시"
          },
          {
            "방법": "가격",
            "받는 법": "무료; Apache 2.0, 유료 요금제 안내 없음"
          },
          {
            "방법": "웹사이트",
            "받는 법": "[lollms.com](https://lollms.com)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 법": "사이트에 링크 없음"
          }
        ],
        note: "2.3.1 릴리스에는 설치 파일이 없고 소스 압축 파일만 있습니다. 처음 실행할 때 스크립트가 Python 3.11 도구와 의존성을 내려받으므로 터미널과 인터넷 연결이 필요합니다."
      },
      setup: {
        id: "setup",
        title: "LoLLMs 설치 방법",
        content: [
          "**다운로드 페이지와 README의 순서를 따릅니다.**"
        ],
        numberedItems: [
          "[다운로드 페이지](https://lollms.com/download)에서 최신 묶음을 받거나 Git으로 [저장소](https://github.com/ParisNeo/lollms)를 복제합니다(이 경우 README는 Python 3.10 이상을 요구합니다).",
          "압축을 풀고 Windows는 `run.bat`, Linux와 macOS는 `./run.sh`를 실행합니다. 첫 실행에는 의존성을 받을 인터넷이 필요합니다.",
          "브라우저에서 `http://localhost:9642`를 열고 관리자 계정을 만듭니다.",
          "한 대에서만 쓰려면 호스트를 `127.0.0.1`로 설정하고 임시 `ENCRYPTION_KEY`를 바꿉니다.",
          "관리자 화면에서 답변할 엔진이나 서비스의 바인딩을 설정합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: [
          "**프로젝트는 RAM이나 그래픽 메모리의 최소값을 밝히지 않습니다. 필요 사양은 주로 연결하는 모델과 엔진에 달려 있습니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처의 설명": "Windows, Linux, macOS"
          },
          {
            "항목": "소프트웨어",
            "출처의 설명": "스크립트가 Python 3.11 준비; README는 3.10 이상"
          },
          {
            "항목": "모델",
            "출처의 설명": "미포함; 관리자 화면에서 binding 설정"
          },
          {
            "항목": "메모리",
            "출처의 설명": "공개된 최소값 없음"
          },
          {
            "항목": "Docker",
            "출처의 설명": "저장소에서 Dockerfile을 찾지 못함"
          },
          {
            "항목": "화면 언어",
            "출처의 설명": "번역 파일이 없어 영어 화면으로 예상"
          }
        ],
        note: "[Linux](https://github.com/ParisNeo/lollms/issues/18)와 [Windows](https://github.com/ParisNeo/lollms/issues/17)에서 설치에 실패했다는 사용자 신고 2건은 확인 시점에 열려 있었으며, 관리자는 두 건 모두에 해결 방법을 답했습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**LoLLMs에는 모델이 없으며 바인딩으로 사용자의 엔진에 연결합니다.**"
        ],
        items: [
          "**로컬 엔진:** 프로젝트 페이지는 llama.cpp, [Ollama](/ko/power-local-llm/ollama-review), vLLM, LM Studio를 듭니다.",
          "**클라우드 바인딩:** 사용할 수 있지만 프롬프트가 해당 업체로 전송됩니다.",
          "**외부 공개 서버:** README는 자신의 컴퓨터 밖에서 접속 가능하면 `ALLOWED_HOSTS`를 설정하라고 합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "프로젝트가 안내하는 기능",
        content: [
          "**아래 내용은 README와 내장 도움말에 근거합니다.**"
        ],
        items: [
          "**문서.** PDF, Word, 텍스트 등을 데이터 저장소에 올려 대화합니다. 한국어 화면 번역은 찾지 못했으므로 영어 메뉴를 전제로 하십시오.",
          "**페르소나와 도구.** 커뮤니티 카탈로그에서 페르소나, 스킬, 앱, MCP 서버를 설치합니다.",
          "**Flow Studio.** 모델, 검색, 미디어 단계를 연결하는 시각 편집기입니다.",
          "**미디어.** 이미지, 음성, 영상, 음악 엔진용 binding이 따로 있습니다.",
          "**API 접근.** 개인 키와 관리자가 켜고 끄는 OpenAI 호환 엔드포인트를 제공합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "PDF, Word, 텍스트 파일을 데이터 저장소에 올리고 내용을 질문합니다.",
          "가족이나 팀에 한 서버의 개별 계정을 만들어 줍니다.",
          "커뮤니티 카탈로그에서 페르소나, 스킬, MCP 서버를 추가합니다.",
          "관리자가 켠 OpenAI 호환 엔드포인트를 다른 프로그램이 호출하게 합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**이전 저장소 설치:** `lollms-webui`는 이전 프로젝트이고 후속작은 `lollms`입니다.",
          "**`run_windows.bat` 찾기:** README에는 그렇게 적혀 있지만 저장소에는 `run.bat`이 있습니다.",
          "**기본값 유지:** 서버는 `0.0.0.0`에서 대기하며 임시 키가 들어 있습니다.",
          "**바인딩 설정 전에 모델 기대:** llama.cpp에서 [“LLM binding not initialized”](https://github.com/ParisNeo/lollms/issues/7)가 났다는 사용자 보고가 있습니다.",
          "**설치 중 Python 문제:** [run.sh가 Python 3.10과 3.12에서 실패했다](https://github.com/ParisNeo/lollms/issues/18)는 보고가 있으며, 관리자의 제안은 이슈에 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "보안과 개인정보",
        content: [
          "**웹사이트는 데이터가 기기를 벗어나지 않는다고 합니다. 모든 바인딩이 로컬일 때만 성립하며, 클라우드 바인딩을 쓰면 프롬프트가 해당 업체로 전송됩니다.** 채팅 기록과 설정은 로컬 데이터베이스에 저장됩니다. 프로젝트의 [VALUES 파일](https://github.com/ParisNeo/lollms/blob/main/VALUES.md)은 숨은 원격 측정을 배제합니다."
        ],
        items: [
          "네트워크: 기본 호스트가 `0.0.0.0`이라 같은 네트워크의 다른 기기가 접속할 수 있습니다. 한 대에서만 쓰면 `127.0.0.1`로 설정하십시오. 이후에는 관리자 설정이 파일보다 우선합니다.",
          "키: [예시 설정](https://github.com/ParisNeo/lollms/blob/main/.env.example)의 임시 값 `ENCRYPTION_KEY`를 바꾸십시오.",
          "가입: 가입이 열려 있고 승인을 기다립니다. 필요 없으면 닫으십시오.",
          "도구: 도움말은 도구와 MCP 서버가 서버 권한으로 실행된다고 경고합니다.",
          "사용자 보고: 2026년 6월부터 열려 있는 [이슈 16](https://github.com/ParisNeo/lollms/issues/16)은 관리자가 정의한 Flow Studio 노드가 서버에서 Python 코드로 실행된다고 지적합니다. 도움말은 제한된 샌드박스라고 설명합니다. 정리될 때까지 관리자 권한을 서버 전체 권한으로 간주하십시오.",
          "수정: [2.3.1 릴리스 노트](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1)는 심각한 취약점을 고쳤다고 밝힙니다. 2026년 5월의 다른 [신고](https://github.com/ParisNeo/lollms/issues/15)는 아직 열려 있었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "소프트웨어를 최신으로 유지하고, HTTPS와 접속자 관리 없이 인터넷에 공개하지 마십시오. 일반 정보이며 보안 감사가 아닙니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**직접 호스팅하는 사용자**: 여러 사람이 쓸 서버를 원하고 계정과 업데이트를 관리할 수 있는 분.",
          "**실험을 즐기는 사용자**: 여러 엔진과 미디어를 한곳에서 바꿔 쓰고 싶은 분.",
          "**기존 Lollms WebUI 사용자**: 후속작을 구성하고 무엇을 옮길 수 있는지 확인할 의향이 있는 분."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 한계",
        items: [
          "**이전:** WebUI의 채팅이나 설정을 LoLLMs로 옮기는 문서화된 방법이 없습니다.",
          "**보안 상태:** 릴리스 노트는 열린 보고가 모두 수정되었는지 밝히지 않습니다.",
          "**하드웨어:** 메모리나 그래픽 메모리 요구치가 공개되어 있지 않습니다.",
          "**운영자:** 웹사이트는 ParisNeo를 제작자로 표시할 뿐 회사, 주소, 법적 고지가 없습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "더 알맞은 경우"
        ],
        rows: [
          {
            "앱": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 자체 라이선스",
            "더 알맞은 경우": "Ollama와 함께 널리 쓰는 UI를 원할 때"
          },
          {
            "앱": "[LibreChat](/ko/power-local-llm/librechat-review)",
            "플랫폼": "웹, 직접 호스팅",
            "가격 / 라이선스": "무료 / MIT",
            "더 알맞은 경우": "팀에서 여러 공급자를 섞어 쓸 때"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "플랫폼": "데스크톱과 웹",
            "가격 / 라이선스": "무료 / MIT",
            "더 알맞은 경우": "문서 대화가 중심이고 앱을 원할 때"
          },
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "플랫폼": "웹, 직접 호스팅",
            "가격 / 라이선스": "기본 무료 / 유료판",
            "더 알맞은 경우": "회사 자료를 가로질러 검색할 때"
          }
        ],
        note: "최신 라이선스 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Lollms WebUI와 LoLLMs는 같은 프로그램입니까?",
            a: "아닙니다. 같은 제작자의 별도 저장소이며, 새 프로젝트는 다중 사용자와 MCP 지원으로 소개됩니다. 하나를 설치해도 다른 하나는 업데이트되지 않습니다."
          },
          {
            q: "인터넷 없이 작동합니까?",
            a: "설치할 때 의존성을 받으려면 필요합니다. 이후 로컬 엔진은 클라우드 API 없이 답할 수 있지만, 프로젝트는 모든 기능의 오프라인 동작을 보장하지 않습니다."
          },
          {
            q: "휴대전화에서 쓸 수 있습니까?",
            a: "휴대전화 앱은 안내되어 있지 않습니다. 호스트 설정이 허용하면 같은 네트워크의 서버에 휴대전화 브라우저로 접속할 수 있습니다."
          },
          {
            q: "다른 프로그램에서 LoLLMs를 호출할 수 있습니까?",
            a: "도움말에 따르면 가능합니다. 자체 API와 OpenAI·Ollama 호환 엔드포인트가 있으며 관리자가 켜고, 키는 선택 사항입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "평가",
        content: "문서와 도구를 갖춘 여러 사람용 직접 호스팅 채팅 서버를 원한다면 후속작 LoLLMs를 선택하십시오. 치명적 권고 두 건에 패치 버전이 없는 이전 WebUI 코드는 새 설치에 쓰지 마십시오. 아직 열린 보안 보고가 있으므로 원클릭 데스크톱 채팅을 원하는 사람보다 설정을 단단히 하고 업데이트를 챙기는 사람에게 맞습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[lollms.com](https://lollms.com)과 [다운로드 페이지](https://lollms.com/download): 설명과 다운로드 순서, 2027년 1월 1일 확인.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README, 릴리스, 커밋, 이슈는 2027년 1월 1일 확인. 라이선스, 도움말, 설정은 2026년 12월 25일 확인.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README와 보안 권고, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Open WebUI 리뷰](/ko/local-llms/open-webui-review): Ollama와 자주 함께 쓰는 브라우저 인터페이스.",
          "[LibreChat 리뷰](/ko/power-local-llm/librechat-review): 여러 공급자를 지원하는 채팅 서버.",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review): 앱이나 서버로 쓰는 문서 채팅.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review): 팀용 직접 호스팅 검색과 채팅.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
