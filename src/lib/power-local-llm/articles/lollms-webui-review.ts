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
    "originalSource": "https://lollms.com",
    "nugget": {
      "angle": "being replaced",
      "fact": "The Lollms WebUI README says it keeps minimal support and will eventually be replaced by the new LoLLMs project, and two critical GitHub advisories for the old WebUI list no patched version.",
      "sourceUrl": "https://github.com/ParisNeo/lollms-webui#readme",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-en.webp",
    "title": "Lollms WebUI Is Being Replaced by LoLLMs: Check First",
    "seoTitle": "Lollms WebUI Is Being Replaced by LoLLMs: Check First",
    "intro": "Lollms WebUI is the web interface many people still search for. Its author, who publishes as ParisNeo, now develops a successor called [LoLLMs](https://github.com/ParisNeo/lollms), a self-hosted multi-user chat server that connects to local AI engines or cloud services. This review follows the current project. It is based on the official website and repositories, read on 25 December 2026; PromptQuorum has not installed or tested either one.",
    "metaDescription": "Lollms WebUI is being replaced by LoLLMs, its maker says. See which one to install, the old WebUI security advisories and what to lock down first.",
    "twitterDescription": "Lollms WebUI is being replaced by LoLLMs. What to check before you install: old advisories, default network settings and open security reports.",
    "audience": "People who know Lollms WebUI, or want a self-hosted chat server for local AI, and need to know which project to install and what to secure first.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "lollms webui install",
      "lollms review",
      "parisneo lollms",
      "lollms webui security",
      "self hosted local ai chat server"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI is the old project: its README says it gets minimal support and will eventually be replaced by LoLLMs.** **For a new setup, look at LoLLMs, and change its network and key defaults before anyone else can reach it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Should you still install Lollms WebUI?",
        "answer": "Not for a new setup. The maker’s own README sends readers to the newer LoLLMs project, and two critical GitHub advisories for the old WebUI name no patched version.",
        "bullets": [
          "LoLLMs 2.3.1 was released on 23 November 2026.",
          "The newest commit seen is from 24 December 2026.",
          "Free and open source under Apache 2.0.",
          "No AI model is included; you connect one yourself."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LoLLMs?",
        "anchor": "what-is-lollms"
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
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Security and Privacy",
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
            "text": "LoLLMs is the self-hosted successor of Lollms WebUI: a browser chat server with documents, personalities and tools that you connect to a model engine."
          },
          {
            "type": "plain-terms",
            "text": "You run a small server on your own computer, open it in a browser and choose which AI answers you, either one on your machine or an online service."
          }
        ],
        "items": [
          "Which to install: the successor, LoLLMs; the old WebUI’s last release is v14 from November 2024.",
          "Maintenance: active, so no stale-project warning applies to LoLLMs.",
          "Accounts: several users, with admin approval for new sign-ups by default.",
          "Exposure: by default the server listens on every network interface.",
          "Platforms: Windows, Linux and macOS, set up by a script rather than an installer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official site, repositories and advisories. PromptQuorum has not run the software, so speed, answer quality and security are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LoLLMs",
        "content": "**Check which of the two repositories you are downloading.**",
        "items": [
          "Not on the website: the [old WebUI README](https://github.com/ParisNeo/lollms-webui#readme) says it “keeps a minimal support” and points to the new project.",
          "Known risk in the old code: advisories [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (remote code execution) and [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (server-side request forgery), both rated critical and published in March 2026, list no patched version. Later commits include related fixes, but we found no release newer than v14 that ships them.",
          "Be careful: change the settings listed under Security and Privacy before you open the server to a network.",
          "Alternatives: [Open WebUI](/local-llms/open-webui-review), [LibreChat](/power-local-llm/librechat-review) or [AnythingLLM](/power-local-llm/anythingllm-review).",
          "What this page adds: the two projects, their advisories and the default settings in one place."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "What Is LoLLMs?",
        "content": [
          "**LoLLMs (“Lord of Large Language and Multimodal Systems”) is a web application with a Python backend that you host yourself.** The [project page](https://github.com/ParisNeo/lollms) describes chat for multiple users, document search (RAG), personalities and sharing between users.",
          "No model ships with it. Adapters called bindings connect it to engines such as llama.cpp, [Ollama](/power-local-llm/ollama-review), vLLM or LM Studio, and also to paid cloud APIs. The interface is a browser page, at port 9642 by default."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**LoLLMs is downloaded from GitHub and started with a script: `run.bat` on Windows, `run.sh` on Linux and macOS.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Download",
            "How to get it": "[Download page](https://lollms.com/download), unzip, run the script"
          },
          {
            "Option": "With Git",
            "How to get it": "Clone [ParisNeo/lollms](https://github.com/ParisNeo/lollms), then run the script"
          },
          {
            "Option": "Version",
            "How to get it": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), released 23 November 2026"
          },
          {
            "Option": "Price",
            "How to get it": "Free; Apache 2.0, no paid plan listed"
          },
          {
            "Option": "Website",
            "How to get it": "[lollms.com](https://lollms.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None linked on the website"
          }
        ],
        "note": "The 2.3.1 release carries no installer files, only the source archives. On first start the script fetches Python 3.11 tooling and the dependencies, so a terminal window and an internet connection are needed."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The project states no minimum RAM or graphics memory; what you need depends mostly on the model and engine you connect.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Operating system",
            "What the sources say": "Windows, Linux, macOS"
          },
          {
            "Item": "Software",
            "What the sources say": "Script sets up Python 3.11; README names Python 3.10+"
          },
          {
            "Item": "Model",
            "What the sources say": "None bundled; configure a binding in the admin panel"
          },
          {
            "Item": "Memory",
            "What the sources say": "No minimum published"
          },
          {
            "Item": "Docker",
            "What the sources say": "No Dockerfile found in the repository"
          },
          {
            "Item": "Interface language",
            "What the sources say": "No translation files found; expect English"
          }
        ],
        "note": "Two user reports of failed installs, on [Linux](https://github.com/ParisNeo/lollms/issues/18) and [Windows](https://github.com/ParisNeo/lollms/issues/17), were open when read; the maintainer replied to both with a fix to try."
      },
      "features": {
        "id": "key-features",
        "title": "Features Listed by the Project",
        "content": [
          "**These come from the README and the built-in help pages; none has been tested here.**"
        ],
        "items": [
          "**Documents.** Upload PDF, Word, text and other files into datastores and chat with them.",
          "**Personalities and tools.** Install personalities, skills, apps and MCP servers from community catalogs.",
          "**Flow Studio.** A visual editor that chains model, search and media steps.",
          "**Media.** Separate bindings for image, speech, video and music engines.",
          "**API access.** Personal keys and an OpenAI-compatible endpoint, which an administrator switches on or off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Security and Privacy",
        "content": [
          "**The website says your data never leaves your machine. That can only hold if every binding you use is local: with a cloud binding, your prompts go to that provider.** Chat history and settings are kept in a local database. The project’s [VALUES file](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) rules out hidden telemetry; we did not check network traffic."
        ],
        "items": [
          "Network: the default host is `0.0.0.0`, so other devices on your network can reach it. Set `127.0.0.1` for single-computer use; the admin setting overrides the file later.",
          "Keys: replace the placeholder `ENCRYPTION_KEY` from the [example settings](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Sign-ups: registration is open and waits for admin approval; close it if you do not need it.",
          "Tools: the help pages warn that tools and MCP servers run with the server’s permissions.",
          "User report: [issue 16](https://github.com/ParisNeo/lollms/issues/16), open since June 2026, says admin-defined Flow Studio nodes run as Python code on the server. The help page describes a locked-down sandbox; we could not test which holds.",
          "Fixes: the [2.3.1 release notes](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) say serious vulnerabilities were fixed. A separate [report](https://github.com/ParisNeo/lollms/issues/15) from May 2026 was still open."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Keep the software updated and do not expose it to the internet without HTTPS and a clear idea of who can log in. This is general information, not a security audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Self-hosters** who want one server for several people and can manage accounts and updates.",
          "**Tinkerers** who want to switch between many engines and media types in one place.",
          "**Current Lollms WebUI users** who are ready to set up the successor and check what carries over."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Migration.** We found no documented path that moves WebUI chats or settings into LoLLMs.",
          "**Security state.** We cannot tell which reported problems the newest release fixes.",
          "**Hardware.** No figures were published and we ran nothing.",
          "**Operator.** The website shows ParisNeo as author but no company, address or legal notice."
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
          "When it may fit better"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/local-llms/open-webui-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / own license",
            "When it may fit better": "You want a widely used chat UI for Ollama"
          },
          {
            "App": "[LibreChat](/power-local-llm/librechat-review)",
            "Platforms": "Web, self-hosted",
            "Price / license": "Free / MIT",
            "When it may fit better": "You mix many model providers for a team"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Platforms": "Desktop and web",
            "Price / license": "Free / MIT",
            "When it may fit better": "You mainly chat with documents and want an app"
          },
          {
            "App": "[Onyx](/power-local-llm/onyx-review)",
            "Platforms": "Web, self-hosted",
            "Price / license": "Free core / paid edition",
            "When it may fit better": "You need search across company sources"
          }
        ],
        "note": "Check current license terms on each project’s page; none was tested against LoLLMs."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Are Lollms WebUI and LoLLMs the same program?",
            "a": "No. They are separate repositories by the same author, and the newer one is described as multi-user with MCP support. Installing one does not update the other."
          },
          {
            "q": "Does LoLLMs work without an internet connection?",
            "a": "Setup needs one to fetch dependencies. Afterwards a local engine can answer without a cloud API, but the project publishes no offline test and we ran none."
          },
          {
            "q": "Can I use it from my phone?",
            "a": "There is no phone app in the sources we read. A phone browser can reach a server on the same network if the host setting allows it."
          },
          {
            "q": "Can my other programs call LoLLMs?",
            "a": "Yes, according to the help pages: it offers its own API and OpenAI- and Ollama-compatible endpoints, which the administrator enables, with optional keys."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "If you searched for Lollms WebUI, install the successor or choose another chat server, not the old code whose advisories list no patched version. LoLLMs is actively developed and broad in scope. That breadth, a still modest GitHub following on its new repository and open security reports mean it suits people who will lock it down and follow updates, more than someone who wants a single-click desktop chat."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lollms.com](https://lollms.com) and its [download page](https://lollms.com/download) — description and download steps.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) — README, license, releases, commits, help pages, settings and issues.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) — README, releases, commits and security advisories."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open WebUI Review](/local-llms/open-webui-review) — a browser chat interface often paired with Ollama.",
          "[LibreChat Review](/power-local-llm/librechat-review) — a multi-provider chat server.",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat as a desktop app or server.",
          "[Onyx Review](/power-local-llm/onyx-review) — self-hosted search and chat for teams.",
          "[Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Lollms WebUI Is Being Replaced by LoLLMs: Check First",
      "description": "Lollms WebUI is being replaced by LoLLMs, its maker says. See which one to install, the old WebUI security advisories and what to lock down first.",
      "url": "https://www.promptquorum.com/power-local-llm/lollms-webui-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want to self-host a chat server for local AI"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "LoLLMs"
        },
        {
          "@type": "Thing",
          "name": "Lollms WebUI"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lollms-webui-review"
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
          "name": "Lollms WebUI Review",
          "item": "https://www.promptquorum.com/power-local-llm/lollms-webui-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-de.webp",
    "title": "Lollms WebUI wird durch LoLLMs ersetzt: erst prüfen",
    "seoTitle": "Lollms WebUI wird durch LoLLMs ersetzt: erst prüfen",
    "intro": "Nach der Weboberfläche Lollms WebUI suchen noch viele. Ihr Autor, der als ParisNeo veröffentlicht, entwickelt inzwischen den Nachfolger [LoLLMs](https://github.com/ParisNeo/lollms): einen selbst gehosteten Chat-Server für mehrere Nutzer, der sich mit lokalen KI-Engines oder Cloud-Diensten verbindet. Diese Rezension behandelt das aktuelle Projekt. Sie stützt sich auf die offizielle Website und die Repositorys, gelesen am 25. Dezember 2026; PromptQuorum hat keines der beiden installiert oder getestet.",
    "metaDescription": "Lollms WebUI wird laut Entwickler durch LoLLMs ersetzt. Was Sie installieren, welche Warnungen es zur alten WebUI gibt und was Sie absichern sollten.",
    "twitterDescription": "Lollms WebUI wird durch LoLLMs ersetzt. Vor der Installation prüfen: alte Sicherheitswarnungen, Netzwerkvorgaben und offene Meldungen.",
    "audience": "Wer Lollms WebUI kennt oder einen selbst gehosteten Chat-Server für lokale KI sucht und wissen muss, welches Projekt zu installieren und was zuerst abzusichern ist.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "lollms webui installieren",
      "lollms test",
      "parisneo lollms",
      "lollms webui sicherheit",
      "lokale ki chat server selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI ist das alte Projekt: Laut README wird es nur noch minimal gepflegt und soll irgendwann durch LoLLMs ersetzt werden.** **Für eine neue Einrichtung kommt LoLLMs infrage; ändern Sie vorher die Netzwerk- und Schlüsselvorgaben, bevor andere darauf zugreifen können.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sollten Sie Lollms WebUI noch installieren?",
        "answer": "Nicht für eine neue Einrichtung. Das README des Entwicklers verweist auf das neuere Projekt LoLLMs, und zwei kritische GitHub-Sicherheitshinweise zur alten WebUI nennen keine korrigierte Version.",
        "bullets": [
          "LoLLMs 2.3.1 erschien am 23. November 2026.",
          "Der neueste gesichtete Commit stammt vom 24. Dezember 2026.",
          "Kostenlos und quelloffen unter Apache 2.0.",
          "Ein KI-Modell liegt nicht bei; Sie binden selbst eines an."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LoLLMs?",
        "anchor": "what-is-lollms"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Sicherheit und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "label": "Weiterlesen",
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
            "text": "LoLLMs ist der selbst gehostete Nachfolger von Lollms WebUI: ein Chat-Server im Browser mit Dokumenten, Persönlichkeiten und Werkzeugen, den Sie mit einer Modell-Engine verbinden."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten einen kleinen Server auf Ihrem Rechner, öffnen ihn im Browser und wählen, welche KI antwortet: eine auf Ihrem Gerät oder ein Online-Dienst."
          }
        ],
        "items": [
          "Was installieren: den Nachfolger LoLLMs; die letzte Veröffentlichung der alten WebUI ist v14 vom November 2024.",
          "Pflege: aktiv, für LoLLMs gilt daher keine Warnung wegen Stillstands.",
          "Konten: mehrere Nutzer, neue Anmeldungen warten standardmäßig auf Freigabe durch den Administrator.",
          "Erreichbarkeit: Ab Werk lauscht der Server auf allen Netzwerkschnittstellen.",
          "Plattformen: Windows, Linux und macOS, eingerichtet per Skript statt Installationsprogramm."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind offizielle Website, Repositorys und Sicherheitshinweise. PromptQuorum hat die Software nicht ausgeführt; Tempo, Antwortqualität und Sicherheit sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie LoLLMs installieren",
        "content": "**Prüfen Sie, welches der beiden Repositorys Sie herunterladen.**",
        "items": [
          "Steht nicht auf der Website: Laut [README der alten WebUI](https://github.com/ParisNeo/lollms-webui#readme) erhält sie nur noch „a minimal support“ und verweist auf das neue Projekt.",
          "Bekanntes Risiko im alten Code: Die Hinweise [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (Ausführung von Code aus der Ferne) und [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (serverseitige Anfragefälschung), beide als kritisch eingestuft und im März 2026 veröffentlicht, nennen keine korrigierte Version. Spätere Commits enthalten verwandte Korrekturen, eine Veröffentlichung nach v14 damit haben wir aber nicht gefunden.",
          "Vorsicht: Ändern Sie die unter „Sicherheit und Datenschutz“ genannten Einstellungen, bevor Sie den Server im Netzwerk freigeben.",
          "Alternativen: [Open WebUI](/de/local-llms/open-webui-review), [LibreChat](/de/power-local-llm/librechat-review) oder [AnythingLLM](/de/power-local-llm/anythingllm-review).",
          "Was diese Seite ergänzt: beide Projekte, ihre Sicherheitshinweise und die Standardeinstellungen an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "Was ist LoLLMs?",
        "content": [
          "**LoLLMs („Lord of Large Language and Multimodal Systems“) ist eine Webanwendung mit Python-Backend, die Sie selbst betreiben.** Die [Projektseite](https://github.com/ParisNeo/lollms) beschreibt Chat für mehrere Nutzer, Dokumentensuche (RAG), Persönlichkeiten und das Teilen zwischen Nutzern.",
          "Modelle bringt es nicht mit. Adapter, sogenannte Bindings, verbinden es mit Engines wie llama.cpp, [Ollama](/de/power-local-llm/ollama-review), vLLM oder LM Studio sowie mit kostenpflichtigen Cloud-APIs. Bedient wird es im Browser, standardmäßig auf Port 9642."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**LoLLMs wird von GitHub heruntergeladen und per Skript gestartet: `run.bat` unter Windows, `run.sh` unter Linux und macOS.**"
        ],
        "columns": [
          "Weg",
          "So geht es"
        ],
        "rows": [
          {
            "Weg": "Download",
            "So geht es": "[Download-Seite](https://lollms.com/download), entpacken, Skript starten"
          },
          {
            "Weg": "Mit Git",
            "So geht es": "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) klonen, dann Skript starten"
          },
          {
            "Weg": "Version",
            "So geht es": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), erschienen am 23. November 2026"
          },
          {
            "Weg": "Preis",
            "So geht es": "Kostenlos; Apache 2.0, kein Bezahltarif genannt"
          },
          {
            "Weg": "Website",
            "So geht es": "[lollms.com](https://lollms.com)"
          },
          {
            "Weg": "Datenschutzerklärung",
            "So geht es": "Auf der Website keine verlinkt"
          }
        ],
        "note": "Die Veröffentlichung 2.3.1 enthält keine Installationsdateien, nur die Quellarchive. Beim ersten Start holt das Skript die Python-3.11-Werkzeuge und Abhängigkeiten; nötig sind ein Terminalfenster und eine Internetverbindung."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Das Projekt nennt keinen Mindestwert für Arbeits- oder Grafikspeicher; der Bedarf hängt vor allem vom angebundenen Modell und der Engine ab.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Betriebssystem",
            "Angaben der Quellen": "Windows, Linux, macOS"
          },
          {
            "Punkt": "Software",
            "Angaben der Quellen": "Skript richtet Python 3.11 ein; README nennt 3.10+"
          },
          {
            "Punkt": "Modell",
            "Angaben der Quellen": "Keines enthalten; Binding im Adminbereich einrichten"
          },
          {
            "Punkt": "Speicher",
            "Angaben der Quellen": "Kein Mindestwert veröffentlicht"
          },
          {
            "Punkt": "Docker",
            "Angaben der Quellen": "Kein Dockerfile im Repository gefunden"
          },
          {
            "Punkt": "Sprache der Oberfläche",
            "Angaben der Quellen": "Keine Übersetzungsdateien gefunden; Englisch erwarten"
          }
        ],
        "note": "Zwei Nutzermeldungen über fehlgeschlagene Installationen, unter [Linux](https://github.com/ParisNeo/lollms/issues/18) und [Windows](https://github.com/ParisNeo/lollms/issues/17), waren beim Lesen noch offen; der Betreuer hat auf beide mit einem Lösungsvorschlag geantwortet."
      },
      "features": {
        "id": "key-features",
        "title": "Vom Projekt genannte Funktionen",
        "content": [
          "**Die Angaben stammen aus dem README und den eingebauten Hilfeseiten; wir haben keine davon getestet.**"
        ],
        "items": [
          "**Dokumente.** PDF-, Word-, Text- und andere Dateien in Datenspeicher laden und dazu chatten.",
          "**Persönlichkeiten und Werkzeuge.** Persönlichkeiten, Skills, Apps und MCP-Server aus Community-Katalogen installieren.",
          "**Flow Studio.** Ein visueller Editor, der Modell-, Such- und Medienschritte verkettet.",
          "**Medien.** Eigene Bindings für Bild-, Sprach-, Video- und Musik-Engines.",
          "**API-Zugriff.** Persönliche Schlüssel und ein OpenAI-kompatibler Endpunkt, den ein Administrator ein- oder ausschaltet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Sicherheit und Datenschutz",
        "content": [
          "**Die Website sagt, Ihre Daten verließen nie Ihren Rechner. Das kann nur gelten, wenn jedes genutzte Binding lokal ist: Bei einem Cloud-Binding gehen Ihre Eingaben an diesen Anbieter.** Chatverlauf und Einstellungen liegen in einer lokalen Datenbank. Die [VALUES-Datei](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) des Projekts schließt versteckte Telemetrie aus; den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Netzwerk: Der Standard-Host ist `0.0.0.0`, andere Geräte im Netz können den Server also erreichen. Für einen einzelnen Rechner `127.0.0.1` setzen; die Admin-Einstellung überschreibt später die Datei.",
          "Schlüssel: Ersetzen Sie den Platzhalter `ENCRYPTION_KEY` aus den [Beispieleinstellungen](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Anmeldungen: Die Registrierung ist offen und wartet auf Freigabe; schalten Sie sie ab, wenn Sie sie nicht brauchen.",
          "Werkzeuge: Die Hilfeseiten warnen, dass Werkzeuge und MCP-Server mit den Rechten des Servers laufen.",
          "Nutzermeldung: [Issue 16](https://github.com/ParisNeo/lollms/issues/16), offen seit Juni 2026, besagt, dass vom Administrator angelegte Flow-Studio-Knoten als Python-Code auf dem Server laufen. Die Hilfeseite beschreibt eine abgeschottete Sandbox; was zutrifft, konnten wir nicht testen.",
          "Korrekturen: Laut [Versionshinweisen zu 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) wurden schwerwiegende Lücken behoben. Eine weitere [Meldung](https://github.com/ParisNeo/lollms/issues/15) vom Mai 2026 war noch offen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Halten Sie die Software aktuell und stellen Sie sie nicht ohne HTTPS und klare Zugriffsregeln ins Internet. Dies ist eine allgemeine Information, kein Sicherheitsaudit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Selbsthoster**, die einen Server für mehrere Personen wollen und Konten und Updates verwalten können.",
          "**Bastler**, die an einem Ort zwischen vielen Engines und Medienarten wechseln möchten.",
          "**Bisherige Nutzer von Lollms WebUI**, die den Nachfolger einrichten und prüfen wollen, was sich übernehmen lässt."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Umzug.** Einen dokumentierten Weg, Chats oder Einstellungen der WebUI nach LoLLMs zu übertragen, haben wir nicht gefunden.",
          "**Sicherheitsstand.** Welche gemeldeten Probleme die neueste Version behebt, lässt sich nicht sagen.",
          "**Hardware.** Zahlen wurden nicht veröffentlicht, und wir haben nichts ausgeführt.",
          "**Betreiber.** Die Website nennt ParisNeo als Autor, aber keine Firma, Anschrift oder Impressum."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wann sie besser passt"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/de/local-llms/open-webui-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / eigene Lizenz",
            "Wann sie besser passt": "Sie wollen eine verbreitete Oberfläche für Ollama"
          },
          {
            "App": "[LibreChat](/de/power-local-llm/librechat-review)",
            "Plattformen": "Web, selbst gehostet",
            "Preis / Lizenz": "Gratis / MIT",
            "Wann sie besser passt": "Sie mischen für ein Team viele Anbieter"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Plattformen": "Desktop und Web",
            "Preis / Lizenz": "Gratis / MIT",
            "Wann sie besser passt": "Sie chatten vor allem mit Dokumenten, per App"
          },
          {
            "App": "[Onyx](/de/power-local-llm/onyx-review)",
            "Plattformen": "Web, selbst gehostet",
            "Preis / Lizenz": "Gratis-Kern / Bezahlversion",
            "Wann sie besser passt": "Sie brauchen Suche über Firmenquellen"
          }
        ],
        "note": "Prüfen Sie die aktuellen Lizenzbedingungen auf der jeweiligen Projektseite; keine wurde gegen LoLLMs getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Sind Lollms WebUI und LoLLMs dasselbe Programm?",
            "a": "Nein. Es sind getrennte Repositorys desselben Autors; das neuere wird als Mehrbenutzer-System mit MCP-Unterstützung beschrieben. Die Installation des einen aktualisiert das andere nicht."
          },
          {
            "q": "Funktioniert LoLLMs ohne Internetverbindung?",
            "a": "Die Einrichtung braucht eine, um Abhängigkeiten zu laden. Danach kann eine lokale Engine ohne Cloud-API antworten; das Projekt veröffentlicht aber keinen Offline-Test, und wir haben keinen durchgeführt."
          },
          {
            "q": "Kann ich es vom Smartphone nutzen?",
            "a": "Eine Handy-App kommt in den gelesenen Quellen nicht vor. Ein Browser auf dem Telefon erreicht einen Server im selben Netz, wenn die Host-Einstellung das erlaubt."
          },
          {
            "q": "Können andere Programme LoLLMs ansprechen?",
            "a": "Laut Hilfeseiten ja: Es bietet eine eigene API sowie OpenAI- und Ollama-kompatible Endpunkte, die der Administrator freischaltet, auf Wunsch mit Schlüssel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Wer nach Lollms WebUI gesucht hat, sollte den Nachfolger installieren oder einen anderen Chat-Server wählen, nicht den alten Code dessen Sicherheitshinweise keine korrigierte Version nennen. LoLLMs wird aktiv entwickelt und ist breit angelegt. Diese Breite, eine noch überschaubare GitHub-Resonanz auf das neue Repository und offene Sicherheitsmeldungen sprechen dafür, dass es eher zu Menschen passt, die es absichern und Updates verfolgen, als zu jemandem, der einen Desktop-Chat per Klick sucht."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[lollms.com](https://lollms.com) und die [Download-Seite](https://lollms.com/download) — Beschreibung und Downloadschritte.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) — README, Lizenz, Versionen, Commits, Hilfeseiten, Einstellungen und Issues.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) — README, Versionen, Commits und Sicherheitshinweise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-fr.webp",
    "title": "Lollms WebUI remplacé par LoLLMs : à vérifier avant",
    "seoTitle": "Lollms WebUI remplacé par LoLLMs : à vérifier avant",
    "intro": "Beaucoup cherchent encore l’interface Lollms WebUI. Son auteur, qui publie sous le nom ParisNeo, développe désormais un successeur, [LoLLMs](https://github.com/ParisNeo/lollms) : un serveur de discussion multi-utilisateur auto-hébergé, relié à des moteurs d’IA locale ou à des services cloud. Cet avis porte sur le projet actuel. Il s’appuie sur le site officiel et les dépôts, lus le 25 décembre 2026 ; PromptQuorum n’a installé ni testé aucun des deux.",
    "metaDescription": "Lollms WebUI doit être remplacé par LoLLMs, selon son auteur. Lequel installer, les alertes de l’ancienne WebUI et les réglages à verrouiller.",
    "twitterDescription": "Lollms WebUI cède la place à LoLLMs. À vérifier avant d’installer : anciennes alertes, réglages réseau par défaut et signalements ouverts.",
    "audience": "Les personnes qui connaissent Lollms WebUI, ou cherchent un serveur de discussion auto-hébergé pour l’IA locale, et veulent savoir quel projet installer et quoi sécuriser d’abord.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "installer lollms webui",
      "avis lollms",
      "parisneo lollms",
      "sécurité lollms webui",
      "serveur ia locale auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI est l’ancien projet : selon son README, il n’a plus qu’un support minimal et sera à terme remplacé par LoLLMs.** **Pour une nouvelle installation, regardez LoLLMs et modifiez les réglages réseau et les clés par défaut avant d’en ouvrir l’accès.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Faut-il encore installer Lollms WebUI ?",
        "answer": "Pas pour une nouvelle installation. Le README de l’auteur renvoie vers LoLLMs, et deux alertes GitHub critiques visant l’ancienne WebUI n’indiquent aucune version corrigée.",
        "bullets": [
          "LoLLMs 2.3.1 est sorti le 23 novembre 2026.",
          "Le dernier commit consulté date du 24 décembre 2026.",
          "Gratuit et open source sous licence Apache 2.0.",
          "Aucun modèle d’IA n’est fourni : vous en connectez un."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LoLLMs ?",
        "anchor": "what-is-lollms"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Sécurité et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "LoLLMs est le successeur auto-hébergé de Lollms WebUI : un serveur de discussion dans le navigateur, avec documents, personnalités et outils, à relier à un moteur de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un petit serveur sur votre ordinateur, l’ouvrez dans un navigateur et choisissez l’IA qui répond : sur votre machine ou en ligne."
          }
        ],
        "items": [
          "Lequel installer : le successeur LoLLMs ; la dernière version de l’ancienne WebUI est la v14 de novembre 2024.",
          "Maintenance : active, aucune alerte de projet à l’abandon pour LoLLMs.",
          "Comptes : plusieurs utilisateurs, avec validation des inscriptions par l’administrateur par défaut.",
          "Exposition : par défaut, le serveur écoute sur toutes les interfaces réseau.",
          "Plateformes : Windows, Linux et macOS, mise en place par script et non par installateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site officiel, les dépôts et les alertes de sécurité. PromptQuorum n’a pas exécuté le logiciel : vitesse, qualité des réponses et sécurité ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LoLLMs",
        "content": "**Vérifiez lequel des deux dépôts vous téléchargez.**",
        "items": [
          "Absent du site : le [README de l’ancienne WebUI](https://github.com/ParisNeo/lollms-webui#readme) indique qu’elle « keeps a minimal support » et renvoie au nouveau projet.",
          "Risque connu dans l’ancien code : les alertes [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (exécution de code à distance) et [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (falsification de requêtes côté serveur), classées critiques et publiées en mars 2026, n’indiquent aucune version corrigée. Des commits ultérieurs contiennent des correctifs liés, mais nous n’avons trouvé aucune version postérieure à la v14 qui les livre.",
          "Prudence : modifiez les réglages listés sous « Sécurité et confidentialité » avant d’exposer le serveur sur un réseau.",
          "Alternatives : [Open WebUI](/fr/local-llms/open-webui-review), [LibreChat](/fr/power-local-llm/librechat-review) ou [AnythingLLM](/fr/power-local-llm/anythingllm-review).",
          "Ce que cette page ajoute : les deux projets, leurs alertes et les réglages par défaut au même endroit."
        ],
        "note": "Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "Qu’est-ce que LoLLMs ?",
        "content": [
          "**LoLLMs (« Lord of Large Language and Multimodal Systems ») est une application web à backend Python que vous hébergez vous-même.** La [page du projet](https://github.com/ParisNeo/lollms) décrit la discussion à plusieurs utilisateurs, la recherche dans des documents (RAG), des personnalités et le partage entre comptes.",
          "Il n’apporte pas de modèle. Des adaptateurs, les « bindings », le relient à des moteurs comme llama.cpp, [Ollama](/fr/power-local-llm/ollama-review), vLLM ou LM Studio, ainsi qu’à des API cloud payantes. L’interface s’ouvre dans le navigateur, sur le port 9642 par défaut."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**LoLLMs se télécharge sur GitHub et se lance par un script : `run.bat` sous Windows, `run.sh` sous Linux et macOS.**"
        ],
        "columns": [
          "Option",
          "Comment faire"
        ],
        "rows": [
          {
            "Option": "Archive",
            "Comment faire": "[Page de téléchargement](https://lollms.com/download), décompresser, lancer le script"
          },
          {
            "Option": "Avec Git",
            "Comment faire": "Cloner [ParisNeo/lollms](https://github.com/ParisNeo/lollms), puis lancer le script"
          },
          {
            "Option": "Version",
            "Comment faire": "[2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1), sortie le 23 novembre 2026"
          },
          {
            "Option": "Prix",
            "Comment faire": "Gratuit ; Apache 2.0, aucune offre payante citée"
          },
          {
            "Option": "Site",
            "Comment faire": "[lollms.com](https://lollms.com)"
          },
          {
            "Option": "Confidentialité",
            "Comment faire": "Aucune politique liée sur le site"
          }
        ],
        "note": "La version 2.3.1 ne contient aucun installateur, seulement les archives de code. Au premier lancement, le script récupère l’outillage Python 3.11 et les dépendances : il faut un terminal et une connexion Internet."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Le projet n’indique ni mémoire vive ni mémoire graphique minimale ; le besoin dépend surtout du modèle et du moteur connectés.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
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
        "note": "Deux signalements d’utilisateurs sur des installations échouées, sous [Linux](https://github.com/ParisNeo/lollms/issues/18) et [Windows](https://github.com/ParisNeo/lollms/issues/17), étaient ouverts à la lecture ; le mainteneur a répondu à chacun avec une solution à essayer."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**Elles viennent du README et de l’aide intégrée ; aucune n’a été testée ici.**"
        ],
        "items": [
          "**Documents.** Importer des PDF, fichiers Word, textes et autres dans des bases, puis discuter avec eux.",
          "**Personnalités et outils.** Installer des personnalités, compétences, applications et serveurs MCP depuis des catalogues communautaires.",
          "**Flow Studio.** Un éditeur visuel qui enchaîne des étapes de modèle, de recherche et de médias.",
          "**Médias.** Des bindings distincts pour les moteurs d’image, de voix, de vidéo et de musique.",
          "**Accès API.** Clés personnelles et point d’accès compatible OpenAI, activé ou non par l’administrateur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Sécurité et confidentialité",
        "content": [
          "**Le site affirme que vos données ne quittent jamais votre machine. Cela ne peut valoir que si tous les bindings utilisés sont locaux : avec un binding cloud, vos requêtes partent chez ce fournisseur.** L’historique et les réglages sont conservés dans une base locale. Le [fichier VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) du projet exclut toute télémétrie cachée ; nous n’avons pas examiné le trafic réseau."
        ],
        "items": [
          "Réseau : l’hôte par défaut est `0.0.0.0`, les autres appareils du réseau peuvent donc atteindre le serveur. Mettez `127.0.0.1` pour un seul ordinateur ; le réglage admin prime ensuite sur le fichier.",
          "Clés : remplacez la valeur fictive `ENCRYPTION_KEY` des [réglages d’exemple](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Inscriptions : elles sont ouvertes et attendent validation ; fermez-les si elles sont inutiles.",
          "Outils : l’aide prévient que les outils et serveurs MCP s’exécutent avec les droits du serveur.",
          "Signalement d’utilisateur : le [ticket 16](https://github.com/ParisNeo/lollms/issues/16), ouvert depuis juin 2026, indique que les nœuds Flow Studio créés par un administrateur s’exécutent en Python sur le serveur. L’aide décrit un bac à sable verrouillé ; nous n’avons pas pu trancher.",
          "Correctifs : les [notes de la 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) disent avoir corrigé des vulnérabilités sérieuses. Un autre [signalement](https://github.com/ParisNeo/lollms/issues/15) de mai 2026 restait ouvert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gardez le logiciel à jour et ne l’exposez pas à Internet sans HTTPS ni contrôle clair des accès. Information générale, pas un audit de sécurité."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les auto-hébergeurs** qui veulent un serveur pour plusieurs personnes et savent gérer comptes et mises à jour.",
          "**Les bricoleurs** qui veulent passer d’un moteur ou d’un média à l’autre au même endroit.",
          "**Les utilisateurs de Lollms WebUI** prêts à installer le successeur et à vérifier ce qui se reprend."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Migration.** Aucune procédure documentée pour transférer discussions ou réglages de la WebUI vers LoLLMs n’a été trouvée.",
          "**État de la sécurité.** Impossible de dire quels problèmes signalés la dernière version corrige.",
          "**Matériel.** Aucun chiffre publié, et nous n’avons rien exécuté.",
          "**Exploitant.** Le site cite ParisNeo comme auteur, sans société, adresse ni mentions légales."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Quand la préférer"
        ],
        "rows": [
          {
            "Application": "[Open WebUI](/fr/local-llms/open-webui-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / licence propre",
            "Quand la préférer": "Vous voulez une interface très utilisée pour Ollama"
          },
          {
            "Application": "[LibreChat](/fr/power-local-llm/librechat-review)",
            "Plateformes": "Web, auto-hébergé",
            "Prix / licence": "Gratuit / MIT",
            "Quand la préférer": "Vous combinez plusieurs fournisseurs en équipe"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "Plateformes": "Bureau et web",
            "Prix / licence": "Gratuit / MIT",
            "Quand la préférer": "Vous interrogez surtout des documents, via une app"
          },
          {
            "Application": "[Onyx](/fr/power-local-llm/onyx-review)",
            "Plateformes": "Web, auto-hébergé",
            "Prix / licence": "Cœur gratuit / offre payante",
            "Quand la préférer": "Vous cherchez dans des sources d’entreprise"
          }
        ],
        "note": "Vérifiez les licences actuelles sur la page de chaque projet ; aucun n’a été comparé à LoLLMs en test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Lollms WebUI et LoLLMs sont-ils le même programme ?",
            "a": "Non. Ce sont deux dépôts distincts du même auteur ; le plus récent est présenté comme multi-utilisateur avec prise en charge de MCP. Installer l’un ne met pas à jour l’autre."
          },
          {
            "q": "LoLLMs fonctionne-t-il sans Internet ?",
            "a": "L’installation en a besoin pour les dépendances. Ensuite, un moteur local peut répondre sans API cloud, mais le projet ne publie aucun test hors ligne et nous n’en avons fait aucun."
          },
          {
            "q": "Puis-je l’utiliser depuis mon téléphone ?",
            "a": "Les sources consultées ne mentionnent pas d’application mobile. Le navigateur d’un téléphone peut atteindre un serveur du même réseau si le réglage d’hôte le permet."
          },
          {
            "q": "D’autres programmes peuvent-ils appeler LoLLMs ?",
            "a": "Oui, selon l’aide : une API propre et des points d’accès compatibles OpenAI et Ollama, activés par l’administrateur, avec clés facultatives."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Si vous cherchiez Lollms WebUI, installez le successeur ou choisissez un autre serveur de discussion, pas l’ancien code dont les alertes n’indiquent aucune version corrigée. LoLLMs est activement développé et très large. Cette étendue, un suivi encore modeste du nouveau dépôt sur GitHub et des signalements de sécurité ouverts le destinent plutôt à qui saura le verrouiller et suivre les mises à jour qu’à qui veut un chat de bureau en un clic."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[lollms.com](https://lollms.com) et sa [page de téléchargement](https://lollms.com/download) — description et étapes.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) — README, licence, versions, commits, aide, réglages et tickets.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) — README, versions, commits et alertes de sécurité."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-es.webp",
    "title": "Lollms WebUI será sustituido por LoLLMs: revisa antes",
    "seoTitle": "Lollms WebUI será sustituido por LoLLMs: revisa antes",
    "intro": "Mucha gente sigue buscando la interfaz web Lollms WebUI. Su autor, que publica como ParisNeo, desarrolla ahora un sucesor llamado [LoLLMs](https://github.com/ParisNeo/lollms): un servidor de chat multiusuario autoalojado que se conecta con motores de IA local o con servicios en la nube. Esta reseña trata del proyecto actual. Se basa en el sitio oficial y los repositorios, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado ninguno de los dos.",
    "metaDescription": "Lollms WebUI será reemplazado por LoLLMs, según su autor. Cuál instalar, los avisos de seguridad de la WebUI antigua y qué ajustes asegurar antes.",
    "twitterDescription": "Lollms WebUI da paso a LoLLMs. Antes de instalar revisa los avisos antiguos, la configuración de red por defecto y los reportes abiertos.",
    "audience": "Quien conoce Lollms WebUI o busca un servidor de chat autoalojado para IA local y necesita saber qué proyecto instalar y qué proteger primero.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "instalar lollms webui",
      "reseña lollms",
      "parisneo lollms",
      "seguridad lollms webui",
      "servidor de ia local autoalojado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI es el proyecto antiguo: según su README, solo recibe soporte mínimo y con el tiempo será sustituido por LoLLMs.** **Para una instalación nueva, mira LoLLMs y cambia sus valores de red y claves antes de que otras personas puedan acceder.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Todavía conviene instalar Lollms WebUI?",
        "answer": "No para una instalación nueva. El README del autor remite a LoLLMs, y dos avisos críticos de GitHub sobre la WebUI antigua no indican ninguna versión corregida.",
        "bullets": [
          "LoLLMs 2.3.1 salió el 23 de noviembre de 2026.",
          "El commit más reciente revisado es del 24 de diciembre de 2026.",
          "Gratis y de código abierto con licencia Apache 2.0.",
          "No incluye ningún modelo de IA: tú conectas uno."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LoLLMs?",
        "anchor": "what-is-lollms"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Seguridad y privacidad",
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
        "label": "Alternativas",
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
            "text": "LoLLMs es el sucesor autoalojado de Lollms WebUI: un servidor de chat en el navegador con documentos, personalidades y herramientas, que conectas a un motor de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Arrancas un pequeño servidor en tu equipo, lo abres en el navegador y eliges qué IA responde: una en tu máquina o un servicio en línea."
          }
        ],
        "items": [
          "Cuál instalar: el sucesor, LoLLMs; la última versión de la WebUI antigua es la v14 de noviembre de 2024.",
          "Mantenimiento: activo, así que LoLLMs no lleva aviso de proyecto abandonado.",
          "Cuentas: varios usuarios, con aprobación del administrador para nuevos registros por defecto.",
          "Exposición: de fábrica, el servidor escucha en todas las interfaces de red.",
          "Plataformas: Windows, Linux y macOS, configurado mediante un script, no un instalador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio oficial, los repositorios y los avisos. PromptQuorum no ha ejecutado el software, así que no valora velocidad, calidad de respuestas ni seguridad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LoLLMs",
        "content": "**Comprueba cuál de los dos repositorios estás descargando.**",
        "items": [
          "No está en el sitio web: el [README de la WebUI antigua](https://github.com/ParisNeo/lollms-webui#readme) dice que «keeps a minimal support» y apunta al proyecto nuevo.",
          "Riesgo conocido en el código antiguo: los avisos [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (ejecución remota de código) y [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (falsificación de peticiones desde el servidor), ambos críticos y publicados en marzo de 2026, no indican versión corregida. Hay commits posteriores con arreglos relacionados, pero no encontramos ninguna versión posterior a la v14 que los incluya.",
          "Precaución: cambia los ajustes de «Seguridad y privacidad» antes de abrir el servidor a una red.",
          "Alternativas: [Open WebUI](/es/local-llms/open-webui-review), [LibreChat](/es/power-local-llm/librechat-review) o [AnythingLLM](/es/power-local-llm/anythingllm-review).",
          "Lo que añade esta página: los dos proyectos, sus avisos y los valores por defecto en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "¿Qué es LoLLMs?",
        "content": [
          "**LoLLMs («Lord of Large Language and Multimodal Systems») es una aplicación web con backend en Python que alojas tú.** La [página del proyecto](https://github.com/ParisNeo/lollms) describe chat para varios usuarios, búsqueda en documentos (RAG), personalidades y funciones para compartir.",
          "No trae modelos propios. Unos adaptadores llamados «bindings» lo conectan con motores como llama.cpp, [Ollama](/es/power-local-llm/ollama-review), vLLM o LM Studio, y también con APIs de pago en la nube. La interfaz es una página del navegador, en el puerto 9642 por defecto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**LoLLMs se descarga de GitHub y se inicia con un script: `run.bat` en Windows y `run.sh` en Linux y macOS.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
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
        "note": "La versión 2.3.1 no incluye instaladores, solo los archivos de código. En el primer arranque el script descarga las herramientas de Python 3.11 y las dependencias, así que necesitas una terminal y conexión a internet."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**El proyecto no indica un mínimo de RAM ni de memoria gráfica; lo que necesites depende sobre todo del modelo y el motor que conectes.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Sistema operativo",
            "Qué dicen las fuentes": "Windows, Linux, macOS"
          },
          {
            "Elemento": "Software",
            "Qué dicen las fuentes": "El script prepara Python 3.11; el README pide 3.10+"
          },
          {
            "Elemento": "Modelo",
            "Qué dicen las fuentes": "Ninguno incluido; configura un binding como admin"
          },
          {
            "Elemento": "Memoria",
            "Qué dicen las fuentes": "No hay mínimo publicado"
          },
          {
            "Elemento": "Docker",
            "Qué dicen las fuentes": "No se encontró Dockerfile en el repositorio"
          },
          {
            "Elemento": "Idioma de la interfaz",
            "Qué dicen las fuentes": "Sin archivos de traducción; cuenta con inglés"
          }
        ],
        "note": "Dos reportes de usuarios sobre instalaciones fallidas, en [Linux](https://github.com/ParisNeo/lollms/issues/18) y [Windows](https://github.com/ParisNeo/lollms/issues/17), seguían abiertos al leerlos; el responsable contestó a ambos con una solución para probar."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que anuncia el proyecto",
        "content": [
          "**Proceden del README y de la ayuda integrada; aquí no se ha probado ninguna.**"
        ],
        "items": [
          "**Documentos.** Sube PDF, Word, texto y otros archivos a almacenes de datos y conversa con ellos.",
          "**Personalidades y herramientas.** Instala personalidades, habilidades, apps y servidores MCP desde catálogos comunitarios.",
          "**Flow Studio.** Un editor visual que encadena pasos de modelo, búsqueda y multimedia.",
          "**Multimedia.** Bindings aparte para motores de imagen, voz, vídeo y música.",
          "**Acceso por API.** Claves personales y un endpoint compatible con OpenAI que el administrador activa o desactiva."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Seguridad y privacidad",
        "content": [
          "**El sitio afirma que tus datos nunca salen de tu equipo. Eso solo puede cumplirse si todos los bindings que uses son locales: con uno en la nube, tus mensajes van a ese proveedor.** El historial y los ajustes se guardan en una base de datos local. El [archivo VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) del proyecto descarta la telemetría oculta; no revisamos el tráfico de red."
        ],
        "items": [
          "Red: el host por defecto es `0.0.0.0`, por lo que otros dispositivos de tu red pueden acceder. Usa `127.0.0.1` para un solo equipo; después manda el ajuste del administrador.",
          "Claves: sustituye el valor de ejemplo `ENCRYPTION_KEY` de la [configuración de muestra](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Registros: están abiertos y esperan aprobación; ciérralos si no los necesitas.",
          "Herramientas: la ayuda advierte que las herramientas y los servidores MCP se ejecutan con los permisos del servidor.",
          "Reporte de usuario: la [incidencia 16](https://github.com/ParisNeo/lollms/issues/16), abierta desde junio de 2026, dice que los nodos de Flow Studio definidos por un administrador se ejecutan como código Python en el servidor. La ayuda describe un entorno aislado; no pudimos comprobar cuál es correcto.",
          "Correcciones: las [notas de la 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) dicen que se arreglaron vulnerabilidades serias. Otro [reporte](https://github.com/ParisNeo/lollms/issues/15) de mayo de 2026 seguía abierto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Mantén el software actualizado y no lo expongas a internet sin HTTPS y sin tener claro quién puede entrar. Es información general, no una auditoría de seguridad."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien autoaloja** y quiere un servidor para varias personas, y puede gestionar cuentas y actualizaciones.",
          "**Quien experimenta** y quiere cambiar entre muchos motores y tipos de contenido en un solo sitio.",
          "**Usuarios de Lollms WebUI** dispuestos a instalar el sucesor y revisar qué se puede conservar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Migración.** No encontramos un método documentado para pasar chats o ajustes de la WebUI a LoLLMs.",
          "**Estado de seguridad.** No sabemos qué problemas reportados corrige la última versión.",
          "**Hardware.** No hay cifras publicadas y no ejecutamos nada.",
          "**Responsable.** El sitio nombra a ParisNeo como autor, pero sin empresa, dirección ni aviso legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Cuándo encaja mejor"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/es/local-llms/open-webui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / licencia propia",
            "Cuándo encaja mejor": "Quieres una interfaz muy usada para Ollama"
          },
          {
            "App": "[LibreChat](/es/power-local-llm/librechat-review)",
            "Plataformas": "Web, autoalojado",
            "Precio / licencia": "Gratis / MIT",
            "Cuándo encaja mejor": "Combinas varios proveedores para un equipo"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Plataformas": "Escritorio y web",
            "Precio / licencia": "Gratis / MIT",
            "Cuándo encaja mejor": "Sobre todo consultas documentos, con una app"
          },
          {
            "App": "[Onyx](/es/power-local-llm/onyx-review)",
            "Plataformas": "Web, autoalojado",
            "Precio / licencia": "Base gratis / edición de pago",
            "Cuándo encaja mejor": "Necesitas buscar en fuentes de tu empresa"
          }
        ],
        "note": "Comprueba la licencia actual en la página de cada proyecto; ninguno se comparó con LoLLMs en pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Lollms WebUI y LoLLMs son el mismo programa?",
            "a": "No. Son repositorios distintos del mismo autor, y el nuevo se describe como multiusuario y compatible con MCP. Instalar uno no actualiza el otro."
          },
          {
            "q": "¿LoLLMs funciona sin conexión a internet?",
            "a": "La instalación la necesita para bajar dependencias. Después, un motor local puede responder sin API en la nube, pero el proyecto no publica pruebas sin conexión y nosotros no hicimos ninguna."
          },
          {
            "q": "¿Puedo usarlo desde el móvil?",
            "a": "En las fuentes leídas no aparece una app móvil. El navegador del teléfono puede acceder a un servidor de la misma red si el ajuste de host lo permite."
          },
          {
            "q": "¿Pueden otros programas llamar a LoLLMs?",
            "a": "Sí, según la ayuda: ofrece su propia API y endpoints compatibles con OpenAI y Ollama, que activa el administrador, con claves opcionales."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Si buscabas Lollms WebUI, instala el sucesor o elige otro servidor de chat, no el código antiguo cuyos avisos no indican versión corregida. LoLLMs se desarrolla activamente y abarca mucho. Esa amplitud, un seguimiento todavía modesto del nuevo repositorio en GitHub y los reportes de seguridad abiertos hacen que convenga más a quien vaya a protegerlo y seguir las actualizaciones que a quien busca un chat de escritorio de un clic."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[lollms.com](https://lollms.com) y su [página de descarga](https://lollms.com/download) — descripción y pasos.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) — README, licencia, versiones, commits, ayuda, ajustes e incidencias.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) — README, versiones, commits y avisos de seguridad."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-pt.webp",
    "title": "Lollms WebUI será substituído pelo LoLLMs: confira",
    "seoTitle": "Lollms WebUI será substituído pelo LoLLMs: confira",
    "intro": "Muita gente ainda procura a interface web Lollms WebUI. O autor, que publica como ParisNeo, hoje desenvolve um sucessor chamado [LoLLMs](https://github.com/ParisNeo/lollms): um servidor de chat multiusuário que você mesmo hospeda e que se conecta a motores de IA local ou a serviços na nuvem. Esta análise trata do projeto atual. Ela se baseia no site oficial e nos repositórios, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou nenhum dos dois.",
    "metaDescription": "Lollms WebUI será substituído pelo LoLLMs, diz o autor. Qual instalar, os alertas de segurança da WebUI antiga e o que proteger antes de usar.",
    "twitterDescription": "Lollms WebUI dá lugar ao LoLLMs. Antes de instalar, veja os alertas antigos, os padrões de rede e os relatos de segurança em aberto.",
    "audience": "Quem conhece o Lollms WebUI ou procura um servidor de chat próprio para IA local e precisa saber qual projeto instalar e o que proteger primeiro.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "instalar lollms webui",
      "análise lollms",
      "parisneo lollms",
      "segurança lollms webui",
      "servidor de ia local próprio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Lollms WebUI é o projeto antigo: segundo o README, ele tem apenas suporte mínimo e com o tempo será substituído pelo LoLLMs.** **Para uma instalação nova, veja o LoLLMs e altere os padrões de rede e de chaves antes que outras pessoas consigam acessar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Ainda vale a pena instalar o Lollms WebUI?",
        "answer": "Não em uma instalação nova. O README do próprio autor indica o LoLLMs, e dois alertas críticos do GitHub sobre a WebUI antiga não informam versão corrigida.",
        "bullets": [
          "O LoLLMs 2.3.1 saiu em 23 de novembro de 2026.",
          "O commit mais recente conferido é de 24 de dezembro de 2026.",
          "Gratuito e de código aberto sob Apache 2.0.",
          "Não traz modelo de IA: você conecta um."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LoLLMs?",
        "anchor": "what-is-lollms"
      },
      {
        "label": "Onde baixar",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Segurança e privacidade",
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
        "label": "Alternativas",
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
        "label": "Leia também",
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
            "text": "O LoLLMs é o sucessor auto-hospedado do Lollms WebUI: um servidor de chat no navegador com documentos, personalidades e ferramentas, que você liga a um motor de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Você inicia um pequeno servidor no seu computador, abre no navegador e escolhe qual IA responde: uma na sua máquina ou um serviço online."
          }
        ],
        "items": [
          "Qual instalar: o sucessor, LoLLMs; a última versão da WebUI antiga é a v14, de novembro de 2024.",
          "Manutenção: ativa, por isso o LoLLMs não recebe aviso de projeto parado.",
          "Contas: vários usuários, com aprovação de novos cadastros pelo administrador por padrão.",
          "Exposição: de fábrica, o servidor escuta em todas as interfaces de rede.",
          "Plataformas: Windows, Linux e macOS, configurado por script em vez de instalador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site oficial, nos repositórios e nos alertas. O PromptQuorum não executou o software, então não avalia velocidade, qualidade das respostas nem segurança."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LoLLMs",
        "content": "**Confira qual dos dois repositórios você está baixando.**",
        "items": [
          "Não aparece no site: o [README da WebUI antiga](https://github.com/ParisNeo/lollms-webui#readme) diz que ela “keeps a minimal support” e aponta para o projeto novo.",
          "Risco conhecido no código antigo: os alertas [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (execução remota de código) e [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (falsificação de requisições pelo servidor), ambos críticos e publicados em março de 2026, não indicam versão corrigida. Commits posteriores trazem correções relacionadas, mas não encontramos versão posterior à v14 com elas.",
          "Cuidado: altere os ajustes de “Segurança e privacidade” antes de liberar o servidor na rede.",
          "Alternativas: [Open WebUI](/pt/local-llms/open-webui-review), [LibreChat](/pt/power-local-llm/librechat-review) ou [AnythingLLM](/pt/power-local-llm/anythingllm-review).",
          "O que esta página acrescenta: os dois projetos, os alertas e os padrões em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "O que é o LoLLMs?",
        "content": [
          "**O LoLLMs (“Lord of Large Language and Multimodal Systems”) é um aplicativo web com backend em Python que você hospeda.** A [página do projeto](https://github.com/ParisNeo/lollms) descreve chat para vários usuários, busca em documentos (RAG), personalidades e compartilhamento entre contas.",
          "Ele não traz modelos. Adaptadores chamados “bindings” o ligam a motores como llama.cpp, [Ollama](/pt/power-local-llm/ollama-review), vLLM ou LM Studio, e também a APIs pagas na nuvem. A interface é uma página no navegador, na porta 9642 por padrão."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde baixar",
        "content": [
          "**O LoLLMs é baixado do GitHub e iniciado por script: `run.bat` no Windows e `run.sh` no Linux e no macOS.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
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
        "note": "A versão 2.3.1 não traz instaladores, apenas os arquivos de código. Na primeira execução o script baixa as ferramentas do Python 3.11 e as dependências, então é preciso um terminal e internet."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O projeto não informa mínimo de RAM nem de memória de vídeo; a necessidade depende principalmente do modelo e do motor conectados.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema operacional",
            "O que dizem as fontes": "Windows, Linux, macOS"
          },
          {
            "Item": "Software",
            "O que dizem as fontes": "O script prepara Python 3.11; o README cita 3.10+"
          },
          {
            "Item": "Modelo",
            "O que dizem as fontes": "Nenhum incluído; configure um binding como admin"
          },
          {
            "Item": "Memória",
            "O que dizem as fontes": "Nenhum mínimo publicado"
          },
          {
            "Item": "Docker",
            "O que dizem as fontes": "Nenhum Dockerfile encontrado no repositório"
          },
          {
            "Item": "Idioma da interface",
            "O que dizem as fontes": "Sem arquivos de tradução; espere inglês"
          }
        ],
        "note": "Dois relatos de usuários sobre instalações que falharam, no [Linux](https://github.com/ParisNeo/lollms/issues/18) e no [Windows](https://github.com/ParisNeo/lollms/issues/17), estavam abertos na leitura; o mantenedor respondeu aos dois com uma solução para testar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos anunciados pelo projeto",
        "content": [
          "**Vêm do README e da ajuda embutida; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Documentos.** Envie PDF, Word, texto e outros arquivos para bases de dados e converse com eles.",
          "**Personalidades e ferramentas.** Instale personalidades, skills, apps e servidores MCP de catálogos da comunidade.",
          "**Flow Studio.** Um editor visual que encadeia etapas de modelo, busca e mídia.",
          "**Mídia.** Bindings separados para motores de imagem, voz, vídeo e música.",
          "**Acesso por API.** Chaves pessoais e um endpoint compatível com OpenAI que o administrador liga ou desliga."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Segurança e privacidade",
        "content": [
          "**O site afirma que seus dados nunca saem da sua máquina. Isso só pode valer se todos os bindings usados forem locais: com um binding na nuvem, seus prompts vão para aquele provedor.** Histórico e ajustes ficam em um banco de dados local. O [arquivo VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) do projeto proíbe telemetria oculta; não examinamos o tráfego de rede."
        ],
        "items": [
          "Rede: o host padrão é `0.0.0.0`, então outros aparelhos da rede alcançam o servidor. Use `127.0.0.1` em um só computador; depois o ajuste do administrador prevalece.",
          "Chaves: troque o valor de exemplo `ENCRYPTION_KEY` das [configurações de amostra](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "Cadastros: estão abertos e aguardam aprovação; feche se não precisar.",
          "Ferramentas: a ajuda avisa que ferramentas e servidores MCP rodam com as permissões do servidor.",
          "Relato de usuário: a [issue 16](https://github.com/ParisNeo/lollms/issues/16), aberta desde junho de 2026, diz que nós do Flow Studio criados por administrador rodam como código Python no servidor. A ajuda descreve um ambiente isolado; não conseguimos confirmar qual está certo.",
          "Correções: as [notas da 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) dizem que vulnerabilidades sérias foram corrigidas. Outro [relato](https://github.com/ParisNeo/lollms/issues/15), de maio de 2026, seguia aberto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Mantenha o software atualizado e não o exponha à internet sem HTTPS e sem saber quem pode entrar. É informação geral, não uma auditoria de segurança."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem hospeda os próprios serviços** e quer um servidor para várias pessoas, sabendo cuidar de contas e atualizações.",
          "**Quem gosta de experimentar** e quer alternar entre muitos motores e tipos de mídia em um lugar só.",
          "**Usuários do Lollms WebUI** dispostos a instalar o sucessor e ver o que dá para aproveitar."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Migração.** Não achamos um caminho documentado para levar conversas ou ajustes da WebUI para o LoLLMs.",
          "**Situação de segurança.** Não dá para saber quais problemas relatados a versão mais nova corrige.",
          "**Hardware.** Não há números publicados e não executamos nada.",
          "**Responsável.** O site cita ParisNeo como autor, sem empresa, endereço ou aviso legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Quando serve melhor"
        ],
        "rows": [
          {
            "App": "[Open WebUI](/pt/local-llms/open-webui-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / licença própria",
            "Quando serve melhor": "Você quer uma interface muito usada para Ollama"
          },
          {
            "App": "[LibreChat](/pt/power-local-llm/librechat-review)",
            "Plataformas": "Web, auto-hospedado",
            "Preço / licença": "Grátis / MIT",
            "Quando serve melhor": "Você mistura vários provedores em equipe"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Plataformas": "Desktop e web",
            "Preço / licença": "Grátis / MIT",
            "Quando serve melhor": "Você consulta mais documentos, por um app"
          },
          {
            "App": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Plataformas": "Web, auto-hospedado",
            "Preço / licença": "Base grátis / edição paga",
            "Quando serve melhor": "Você precisa buscar em fontes da empresa"
          }
        ],
        "note": "Confira a licença atual na página de cada projeto; nenhum foi testado contra o LoLLMs."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Lollms WebUI e LoLLMs são o mesmo programa?",
            "a": "Não. São repositórios separados do mesmo autor, e o novo é descrito como multiusuário com suporte a MCP. Instalar um não atualiza o outro."
          },
          {
            "q": "O LoLLMs funciona sem internet?",
            "a": "A instalação precisa dela para baixar dependências. Depois, um motor local pode responder sem API na nuvem, mas o projeto não publica teste offline e não fizemos nenhum."
          },
          {
            "q": "Posso usar pelo celular?",
            "a": "As fontes lidas não citam app para celular. O navegador do telefone acessa um servidor na mesma rede se o ajuste de host permitir."
          },
          {
            "q": "Outros programas conseguem chamar o LoLLMs?",
            "a": "Sim, segundo a ajuda: há uma API própria e endpoints compatíveis com OpenAI e Ollama, ativados pelo administrador, com chaves opcionais."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Se você procurava o Lollms WebUI, instale o sucessor ou escolha outro servidor de chat, não o código antigo cujos alertas não informam versão corrigida. O LoLLMs está em desenvolvimento ativo e é bem abrangente. Essa amplitude, um número ainda modesto de seguidores do novo repositório no GitHub e relatos de segurança em aberto indicam que ele serve mais a quem vai protegê-lo e acompanhar atualizações do que a quem quer um chat de desktop em um clique."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[lollms.com](https://lollms.com) e a [página de download](https://lollms.com/download) — descrição e passos.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) — README, licença, versões, commits, ajuda, ajustes e issues.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) — README, versões, commits e alertas de segurança."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-ja.webp",
    "title": "Lollms WebUIは後継LoLLMsへ移行、導入前の確認点",
    "seoTitle": "Lollms WebUIは後継LoLLMsへ移行、導入前の確認点",
    "intro": "今も多くの人が検索するWebインターフェースがLollms WebUIです。作者（公開名ParisNeo）は現在、後継の[LoLLMs](https://github.com/ParisNeo/lollms)を開発しています。自分で運用する複数ユーザー向けのチャットサーバーで、ローカルAIのエンジンやクラウドサービスに接続します。本レビューは現行プロジェクトを扱います。2026年12月25日に公式サイトとリポジトリを読んで作成したもので、PromptQuorumはどちらもインストール・テストしていません。",
    "metaDescription": "Lollms WebUIは作者の説明では後継LoLLMsに置き換わる予定です。どちらを入れるか、旧版の脆弱性勧告と、公開前に変えるべき設定を整理します。",
    "twitterDescription": "Lollms WebUIは後継LoLLMsへ。導入前に旧版の勧告、ネットワークの初期設定、未解決の報告を確認。",
    "audience": "Lollms WebUIを知っている方、またはローカルAI用の自前チャットサーバーを探し、どちらを導入し何を先に保護すべきか知りたい方。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "lollms webui インストール",
      "lollms レビュー",
      "parisneo lollms",
      "lollms webui 脆弱性",
      "ローカルai チャットサーバー 自前"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUIは旧プロジェクトです。READMEによると最小限の保守のみで、いずれLoLLMsに置き換わります。** **新規導入ならLoLLMsを検討し、他の人がアクセスできるようになる前にネットワークと鍵の初期値を変更してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "今からLollms WebUIを入れるべきですか。",
        "answer": "新規導入にはおすすめできません。作者自身のREADMEが新しいLoLLMsを案内しており、旧WebUIの重大なGitHub勧告2件には修正版の記載がありません。",
        "bullets": [
          "LoLLMs 2.3.1は2026年11月23日公開。",
          "確認した最新コミットは2026年12月24日。",
          "Apache 2.0の無料オープンソース。",
          "AIモデルは付属せず、自分で接続します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "導入前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "LoLLMsとは",
        "anchor": "what-is-lollms"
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
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "セキュリティとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
            "text": "LoLLMsはLollms WebUIの後継となる自前運用のチャットサーバーで、文書・パーソナリティ・ツールを備え、モデル実行エンジンに接続して使います。"
          },
          {
            "type": "plain-terms",
            "text": "自分のPCで小さなサーバーを起動し、ブラウザで開いて、答えるAIを手元のものかオンラインサービスから選びます。"
          }
        ],
        "items": [
          "どちらを入れるか：後継のLoLLMs。旧WebUIの最後のリリースは2024年11月のv14です。",
          "保守状況：活発なため、LoLLMsに更新停止の警告はありません。",
          "アカウント：複数ユーザー対応。新規登録は初期設定で管理者の承認待ちです。",
          "公開範囲：初期状態ではすべてのネットワークインターフェースで待ち受けます。",
          "対応OS：Windows・Linux・macOS。インストーラーではなくスクリプトで構築します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト・リポジトリ・勧告に基づきます。PromptQuorumは実行していないため、速度・回答品質・安全性は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LoLLMsを入れる前に",
        "content": "**2つのリポジトリのどちらを取得するのか確認してください。**",
        "items": [
          "サイトに書かれていない点：[旧WebUIのREADME](https://github.com/ParisNeo/lollms-webui#readme)は「keeps a minimal support」とし、新プロジェクトを案内しています。",
          "旧コードの既知リスク：2026年3月公開の重大な勧告[GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272)（リモートコード実行）と[GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4)（サーバー側リクエストフォージェリ）には修正版の記載がありません。後のコミットに関連する修正はありますが、それを含むv14より新しいリリースは見つかりませんでした。",
          "注意：ネットワークに公開する前に「セキュリティとプライバシー」の設定を変更してください。",
          "代替：[Open WebUI](/ja/local-llms/open-webui-review)、[LibreChat](/ja/power-local-llm/librechat-review)、[AnythingLLM](/ja/power-local-llm/anythingllm-review)。",
          "本ページの付加価値：2つのプロジェクト、勧告、初期設定を一か所で確認できます。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "LoLLMsとは",
        "content": [
          "**LoLLMs（Lord of Large Language and Multimodal Systems）は、Pythonバックエンドを持つ自前運用のWebアプリです。** [プロジェクトページ](https://github.com/ParisNeo/lollms)は、複数ユーザーのチャット、文書検索（RAG）、パーソナリティ、ユーザー間の共有を挙げています。",
          "モデルは付属しません。bindingと呼ぶアダプターでllama.cpp、[Ollama](/ja/power-local-llm/ollama-review)、vLLM、LM Studioなどのエンジンや有料クラウドAPIにつなぎます。画面はブラウザで、初期ポートは9642です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHubから取得し、スクリプトで起動します。Windowsは`run.bat`、LinuxとmacOSは`run.sh`です。**"
        ],
        "columns": [
          "方法",
          "手順"
        ],
        "rows": [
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
        "note": "2.3.1のリリースにはインストーラーがなく、ソースアーカイブのみです。初回起動時にスクリプトがPython 3.11の環境と依存関係を取得するため、ターミナルとインターネット接続が必要です。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**RAMやVRAMの最低値は公表されていません。必要量は主に接続するモデルとエンジンで決まります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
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
        "note": "[Linux](https://github.com/ParisNeo/lollms/issues/18)と[Windows](https://github.com/ParisNeo/lollms/issues/17)でのインストール失敗の利用者報告2件は確認時点で未解決扱いでした。管理者は両方に対処案を返しています。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが挙げる機能",
        "content": [
          "**READMEと内蔵ヘルプの記載です。いずれも当サイトでは未検証です。**"
        ],
        "items": [
          "**文書。** PDF、Word、テキストなどをデータストアに登録して対話できます。日本語の画面翻訳は見当たらないため、操作は英語表示を前提にしてください。",
          "**パーソナリティとツール。** コミュニティのカタログから人格、スキル、アプリ、MCPサーバーを追加します。",
          "**Flow Studio。** モデル・検索・メディアの処理をつなぐビジュアルエディタです。",
          "**メディア。** 画像・音声・動画・音楽の各エンジン用bindingがあります。",
          "**API。** 個人キーと、管理者が有効・無効を切り替えるOpenAI互換エンドポイントがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "セキュリティとプライバシー",
        "content": [
          "**公式サイトは、データが端末の外に出ないとしています。これが成り立つのは使うbindingがすべてローカルの場合だけで、クラウドのbindingでは入力がその事業者に送られます。** 履歴と設定はローカルのデータベースに保存されます。[VALUESファイル](https://github.com/ParisNeo/lollms/blob/main/VALUES.md)は隠れたテレメトリを禁じていますが、通信内容は確認していません。"
        ],
        "items": [
          "ネットワーク：初期ホストは`0.0.0.0`で、同じネットワークの他の機器から到達できます。1台だけで使うなら`127.0.0.1`に設定してください。後は管理画面の設定が優先されます。",
          "鍵：[設定例](https://github.com/ParisNeo/lollms/blob/main/.env.example)の仮の値`ENCRYPTION_KEY`を置き換えてください。",
          "登録：新規登録は開いており承認待ちになります。不要なら閉じてください。",
          "ツール：ヘルプは、ツールとMCPサーバーがサーバーの権限で動くと注意しています。",
          "利用者の報告：2026年6月から未解決の[Issue 16](https://github.com/ParisNeo/lollms/issues/16)は、管理者が定義したFlow StudioのノードがサーバーでPythonコードとして実行されると述べています。ヘルプは隔離されたサンドボックスと説明しており、どちらが正しいかは検証できていません。",
          "修正：[2.3.1のリリースノート](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1)は深刻な脆弱性を直したとしています。2026年5月の別の[報告](https://github.com/ParisNeo/lollms/issues/15)は未解決でした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ソフトは最新に保ち、HTTPSと利用者の管理なしにインターネットへ公開しないでください。一般的な情報であり、セキュリティ監査ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**自前運用に慣れた人**：複数人向けのサーバーを持ち、アカウントと更新を管理できる人。",
          "**いろいろ試したい人**：多くのエンジンやメディアを一か所で切り替えたい人。",
          "**Lollms WebUIの利用者**：後継を構築し、何を引き継げるか確かめる意欲のある人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**移行。** WebUIの会話や設定をLoLLMsへ移す公式手順は見つかりませんでした。",
          "**安全性の現状。** 最新版がどの報告済み問題を直したかは判断できません。",
          "**ハードウェア。** 数値の公表はなく、当サイトは何も実行していません。",
          "**運営者。** サイトは作者をParisNeoとしますが、会社名、住所、法的表示はありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "向いている場面"
        ],
        "rows": [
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
        "note": "最新のライセンスは各プロジェクトのページで確認してください。LoLLMsと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Lollms WebUIとLoLLMsは同じソフトですか。",
            "a": "いいえ。同じ作者の別々のリポジトリで、新しい方は複数ユーザー対応・MCP対応と説明されています。片方を入れてももう片方は更新されません。"
          },
          {
            "q": "インターネットなしで使えますか。",
            "a": "初回は依存関係の取得に接続が必要です。その後はローカルのエンジンならクラウドAPIなしで応答できる構成ですが、オフライン検証は公開されておらず、当サイトも行っていません。"
          },
          {
            "q": "スマートフォンから使えますか。",
            "a": "確認した情報源にスマホアプリはありません。ホスト設定が許せば、同じネットワーク内のサーバーをスマホのブラウザで開けます。"
          },
          {
            "q": "他のプログラムから呼び出せますか。",
            "a": "ヘルプによると可能です。独自APIとOpenAI・Ollama互換のエンドポイントがあり、管理者が有効にします。キーは任意です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "Lollms WebUIを探していたなら、勧告に修正版の記載がない旧コードではなく、後継か別のチャットサーバーを選んでください。LoLLMsは活発に開発され、機能は広範です。その広さ、新リポジトリのGitHub上の注目度がまだ控えめなこと、未解決の安全性報告を考えると、自分で守りを固めて更新を追える人向けで、ワンクリックのデスクトップチャットを求める人には向きません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[lollms.com](https://lollms.com)と[ダウンロードページ](https://lollms.com/download)：概要と手順。",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms)：README、ライセンス、リリース、コミット、ヘルプ、設定、Issue。",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui)：README、リリース、コミット、セキュリティ勧告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-zh.webp",
    "title": "Lollms WebUI 将被 LoLLMs 取代：安装前先确认",
    "seoTitle": "Lollms WebUI 将被 LoLLMs 取代：安装前先确认",
    "intro": "很多人仍在搜索网页界面 Lollms WebUI。其作者（以 ParisNeo 名义发布）目前开发的是后继项目 [LoLLMs](https://github.com/ParisNeo/lollms)：一个自行托管的多用户聊天服务器，可连接本地 AI 引擎或云服务。本文评测当前项目，依据 2026 年 12 月 25 日读取的官网和代码仓库撰写；PromptQuorum 未安装或测试过两者中的任何一个。",
    "metaDescription": "作者称 Lollms WebUI 终将由 LoLLMs 取代。本文说明该装哪一个、旧版 WebUI 的安全公告，以及对外开放前应修改的默认设置。",
    "twitterDescription": "Lollms WebUI 正让位于 LoLLMs。安装前请查看旧版安全公告、默认网络设置和未关闭的问题报告。",
    "audience": "了解 Lollms WebUI，或想为本地 AI 自建聊天服务器、需要知道装哪个项目以及先保护什么的人。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "lollms webui 安装",
      "lollms 评测",
      "parisneo lollms",
      "lollms webui 安全",
      "自建本地AI聊天服务器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI 是旧项目：其 README 称只提供最低限度支持，最终将由 LoLLMs 取代。** **新装请考虑 LoLLMs，并在他人能够访问之前修改网络和密钥的默认值。**",
    "quickAnswerTop": {
      "zh": {
        "question": "现在还应该安装 Lollms WebUI 吗？",
        "answer": "新装不建议。作者自己的 README 指向新的 LoLLMs 项目，而旧版 WebUI 的两条严重级别 GitHub 安全公告未列出修复版本。",
        "bullets": [
          "LoLLMs 2.3.1 于 2026 年 11 月 23 日发布。",
          "查到的最新提交为 2026 年 12 月 24 日。",
          "按 Apache 2.0 免费开源。",
          "不附带 AI 模型，需要自行连接。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "LoLLMs 是什么",
        "anchor": "what-is-lollms"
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
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "安全与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "未能核实的事项",
        "anchor": "who-should-not-use"
      },
      {
        "label": "替代工具",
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
            "text": "LoLLMs 是 Lollms WebUI 的自托管后继项目：浏览器中的聊天服务器，带文档、人格和工具，需要连接模型引擎使用。"
          },
          {
            "type": "plain-terms",
            "text": "在自己的电脑上启动一个小型服务器，用浏览器打开，再选择由本机模型还是在线服务来回答。"
          }
        ],
        "items": [
          "该装哪个：后继项目 LoLLMs；旧版 WebUI 的最后一个版本是 2024 年 11 月的 v14。",
          "维护情况：开发活跃，因此 LoLLMs 无停更警告。",
          "账户：支持多用户，新注册默认需管理员审核。",
          "暴露面：默认在所有网络接口上监听。",
          "平台：Windows、Linux 和 macOS，通过脚本部署，没有安装程序。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、代码仓库和安全公告整理。PromptQuorum 未运行该软件，因此不评价速度、回答质量和安全性。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LoLLMs 之前",
        "content": "**请确认下载的是两个仓库中的哪一个。**",
        "items": [
          "官网未说明：[旧版 WebUI 的 README](https://github.com/ParisNeo/lollms-webui#readme) 写明它“keeps a minimal support”，并指向新项目。",
          "旧代码的已知风险：2026 年 3 月发布的两条严重级别公告 [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272)（远程代码执行）和 [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4)（服务器端请求伪造）未列出修复版本。之后的提交包含相关修复，但没有找到晚于 v14 且包含这些修复的发布版。",
          "注意：向网络开放服务器前，请先修改“安全与隐私”中列出的设置。",
          "替代方案：[Open WebUI](/zh/local-llms/open-webui-review)、[LibreChat](/zh/power-local-llm/librechat-review) 或 [AnythingLLM](/zh/power-local-llm/anythingllm-review)。",
          "本页的补充价值：两个项目、安全公告和默认设置集中呈现。"
        ],
        "note": "读取日期：2026 年 12 月 25 日。"
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "LoLLMs 是什么",
        "content": [
          "**LoLLMs（Lord of Large Language and Multimodal Systems）是由你自行托管、后端为 Python 的网页应用。** [项目页面](https://github.com/ParisNeo/lollms) 介绍了多用户聊天、文档检索（RAG）、人格以及用户间共享。",
          "它本身不带模型。名为 binding 的适配器把它接到 llama.cpp、[Ollama](/zh/power-local-llm/ollama-review)、vLLM、LM Studio 等引擎，也可接收费的云 API。界面在浏览器中，默认端口为 9642。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub 下载后用脚本启动：Windows 运行 `run.bat`，Linux 和 macOS 运行 `run.sh`。**"
        ],
        "columns": [
          "方式",
          "做法"
        ],
        "rows": [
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
        "note": "2.3.1 版本没有安装包，只有源码压缩包。首次启动时脚本会获取 Python 3.11 环境和依赖，因此需要终端和网络连接。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**项目没有给出内存或显存的最低要求，实际需求主要取决于所连接的模型和引擎。**"
        ],
        "columns": [
          "项目",
          "资料中的说法"
        ],
        "rows": [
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
        "note": "两条安装失败的用户报告（[Linux](https://github.com/ParisNeo/lollms/issues/18) 和 [Windows](https://github.com/ParisNeo/lollms/issues/17)）在读取时仍未关闭，维护者均已回复了可尝试的办法。"
      },
      "features": {
        "id": "key-features",
        "title": "项目列出的功能",
        "content": [
          "**以下来自 README 和内置帮助页面，本站均未测试。**"
        ],
        "items": [
          "**文档。** 将 PDF、Word、文本等文件导入数据库并据此对话。",
          "**人格与工具。** 从社区目录安装人格、技能、应用和 MCP 服务器。",
          "**Flow Studio。** 可视化编辑器，把模型、检索和媒体步骤串联起来。",
          "**媒体。** 图像、语音、视频和音乐引擎各有独立的 binding。",
          "**API 访问。** 个人密钥和兼容 OpenAI 的接口，由管理员开启或关闭。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "安全与隐私",
        "content": [
          "**官网称数据永远不会离开你的机器。只有当所用 binding 全部在本地时这才可能成立；使用云端 binding 时，提示内容会发给该服务商。** 聊天记录和设置保存在本地数据库中。项目的 [VALUES 文件](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) 禁止隐藏遥测；我们没有检查网络流量。"
        ],
        "items": [
          "网络：默认主机为 `0.0.0.0`，同一网络中的其他设备可以访问。仅单机使用请设为 `127.0.0.1`；之后以管理后台设置为准。",
          "密钥：替换[示例配置](https://github.com/ParisNeo/lollms/blob/main/.env.example)中的占位值 `ENCRYPTION_KEY`。",
          "注册：注册默认开放并等待审核；不需要时请关闭。",
          "工具：帮助页面提醒，工具和 MCP 服务器以服务器的权限运行。",
          "用户报告：自 2026 年 6 月起未关闭的 [Issue 16](https://github.com/ParisNeo/lollms/issues/16) 称，管理员自定义的 Flow Studio 节点会在服务器上作为 Python 代码执行。帮助页面描述为受限沙箱；我们无法测试哪种说法成立。",
          "修复：[2.3.1 版本说明](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) 称已修复严重漏洞。2026 年 5 月的另一条[报告](https://github.com/ParisNeo/lollms/issues/15) 仍未关闭。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "请保持更新；在没有 HTTPS 和明确登录管控的情况下不要暴露到公网。以上为一般信息，并非安全审计。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**自托管用户**：想为多人提供一个服务器，并能管理账户和更新。",
          "**爱折腾的人**：希望在一处切换多种引擎和媒体类型。",
          "**现有 Lollms WebUI 用户**：愿意部署后继项目并确认哪些内容可以沿用。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "未能核实的事项",
        "items": [
          "**迁移。** 未找到把 WebUI 的对话或设置迁入 LoLLMs 的文档化方法。",
          "**安全现状。** 无法判断最新版本修复了哪些已报告问题。",
          "**硬件。** 没有公布数据，我们也未运行任何内容。",
          "**运营者。** 官网署名作者 ParisNeo，但没有公司、地址或法律声明。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代工具",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "何时更合适"
        ],
        "rows": [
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
        "note": "当前许可条款请以各项目页面为准；均未与 LoLLMs 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Lollms WebUI 和 LoLLMs 是同一个程序吗？",
            "a": "不是。它们是同一作者的两个独立仓库，新项目被描述为多用户并支持 MCP。安装其中一个不会更新另一个。"
          },
          {
            "q": "LoLLMs 能离线使用吗？",
            "a": "安装时需要联网下载依赖。之后本地引擎可以不经云 API 作答，但项目没有公布离线测试，我们也没有做过。"
          },
          {
            "q": "可以用手机访问吗？",
            "a": "所读资料中没有手机应用。若主机设置允许，手机浏览器可访问同一网络中的服务器。"
          },
          {
            "q": "其他程序可以调用 LoLLMs 吗？",
            "a": "根据帮助页面可以：提供自有 API 以及兼容 OpenAI 和 Ollama 的接口，由管理员启用，密钥可选。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你在找 Lollms WebUI，请安装后继项目或换用其他聊天服务器，不要使用安全公告未列出修复版本的旧代码。LoLLMs 开发活跃、覆盖面广。正因功能庞杂、新仓库在 GitHub 上关注度尚有限且仍有未关闭的安全报告，它更适合愿意做加固并跟进更新的人，而不是只想一键用上桌面聊天的人。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[lollms.com](https://lollms.com) 及其[下载页面](https://lollms.com/download)：项目介绍与下载步骤。",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms)：README、许可、版本、提交、帮助页面、配置和 Issue。",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui)：README、版本、提交和安全公告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-ar.webp",
    "title": "Lollms WebUI يُستبدل بـ LoLLMs: تحقّق قبل التثبيت",
    "seoTitle": "Lollms WebUI يُستبدل بـ LoLLMs: تحقّق قبل التثبيت",
    "intro": "ما زال كثيرون يبحثون عن واجهة الويب Lollms WebUI. أما مؤلفها، الذي ينشر باسم ParisNeo، فيطوّر الآن مشروعاً خلفاً لها هو [LoLLMs](https://github.com/ParisNeo/lollms): خادم محادثة متعدد المستخدمين تستضيفه بنفسك ويتصل بمحركات الذكاء الاصطناعي المحلي أو بخدمات سحابية. تتناول هذه المراجعة المشروع الحالي، وتستند إلى الموقع الرسمي والمستودعات كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum أياً منهما ولم يختبره.",
    "metaDescription": "يقول المؤلف إن Lollms WebUI سيحل محله LoLLMs. اعرف أيهما تثبّت، وتنبيهات أمان الواجهة القديمة، والإعدادات التي يجب تأمينها أولاً.",
    "twitterDescription": "يفسح Lollms WebUI المجال لـ LoLLMs. قبل التثبيت راجع التنبيهات القديمة وإعدادات الشبكة الافتراضية والبلاغات المفتوحة.",
    "audience": "من يعرف Lollms WebUI أو يريد خادم محادثة خاصاً للذكاء الاصطناعي المحلي ويحتاج إلى معرفة أي مشروع يثبّت وماذا يؤمّن أولاً.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "تثبيت lollms webui",
      "مراجعة lollms",
      "parisneo lollms",
      "أمان lollms webui",
      "خادم ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI هو المشروع القديم: يذكر ملف README أنه يحظى بدعم محدود وسيحل محله LoLLMs في النهاية.** **لأي تثبيت جديد انظر في LoLLMs، وغيّر إعدادات الشبكة والمفاتيح الافتراضية قبل أن يتمكن غيرك من الوصول إليه.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ما زال من المناسب تثبيت Lollms WebUI؟",
        "answer": "ليس في تثبيت جديد. يوجّه ملف README للمؤلف إلى مشروع LoLLMs الأحدث، ولا يذكر تنبيهان حرجان على GitHub بشأن الواجهة القديمة إصداراً مصححاً.",
        "bullets": [
          "صدر LoLLMs 2.3.1 في 23 نوفمبر 2026.",
          "أحدث commit اطّلعنا عليه مؤرخ في 24 ديسمبر 2026.",
          "مجاني ومفتوح المصدر برخصة Apache 2.0.",
          "لا يتضمن نموذج ذكاء اصطناعي؛ أنت توصله بنموذج."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LoLLMs؟",
        "anchor": "what-is-lollms"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "المزايا",
        "anchor": "key-features"
      },
      {
        "label": "الأمان والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "ما تعذّر التحقق منه",
        "anchor": "who-should-not-use"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
            "text": "LoLLMs هو الخلف ذاتي الاستضافة لـ Lollms WebUI: خادم محادثة في المتصفح مع المستندات والشخصيات والأدوات، توصله بمحرك نماذج."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل خادماً صغيراً على جهازك وتفتحه في المتصفح وتختار من يجيبك: نموذج على جهازك أو خدمة عبر الإنترنت."
          }
        ],
        "items": [
          "ماذا تثبّت: الخلف LoLLMs؛ فآخر إصدار للواجهة القديمة هو v14 من نوفمبر 2024.",
          "الصيانة: نشطة، لذا لا ينطبق على LoLLMs تحذير المشروع المتوقف.",
          "الحسابات: عدة مستخدمين، والتسجيلات الجديدة تنتظر موافقة المدير افتراضياً.",
          "الانكشاف: يستمع الخادم افتراضياً على جميع واجهات الشبكة.",
          "المنصات: Windows وLinux وmacOS، ويُجهَّز بسكربت لا ببرنامج تثبيت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الموقع الرسمي والمستودعات والتنبيهات. لم يشغّل PromptQuorum البرنامج، لذا لا نقيّم السرعة أو جودة الإجابات أو الأمان."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LoLLMs",
        "content": "**تأكد أي المستودعين تقوم بتنزيله.**",
        "items": [
          "ما لا يذكره الموقع: يقول [README الواجهة القديمة](https://github.com/ParisNeo/lollms-webui#readme) إنها «keeps a minimal support» ويشير إلى المشروع الجديد.",
          "خطر معروف في الشيفرة القديمة: التنبيهان [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272) (تنفيذ شيفرة عن بُعد) و[GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4) (تزوير طلبات من جهة الخادم)، وكلاهما بتصنيف حرج ومنشور في مارس 2026، لا يذكران إصداراً مصححاً. تتضمن commits لاحقة إصلاحات ذات صلة، لكننا لم نجد إصداراً أحدث من v14 يشملها.",
          "احذر: غيّر الإعدادات المذكورة تحت «الأمان والخصوصية» قبل إتاحة الخادم على الشبكة.",
          "البدائل: [Open WebUI](/ar/local-llms/open-webui-review) أو [LibreChat](/ar/power-local-llm/librechat-review) أو [AnythingLLM](/ar/power-local-llm/anythingllm-review).",
          "ما تضيفه هذه الصفحة: المشروعان وتنبيهاتهما والإعدادات الافتراضية في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "ما هو LoLLMs؟",
        "content": [
          "**LoLLMs («Lord of Large Language and Multimodal Systems») تطبيق ويب بخلفية Python تستضيفه بنفسك.** تصف [صفحة المشروع](https://github.com/ParisNeo/lollms) المحادثة لعدة مستخدمين والبحث في المستندات (RAG) والشخصيات والمشاركة بين الحسابات.",
          "لا يأتي بنماذج. توصله مهايئات تسمى bindings بمحركات مثل llama.cpp و[Ollama](/ar/power-local-llm/ollama-review) وvLLM وLM Studio، وكذلك بواجهات API سحابية مدفوعة. الواجهة صفحة في المتصفح على المنفذ 9642 افتراضياً."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُنزَّل LoLLMs من GitHub ويُشغَّل بسكربت: `run.bat` على Windows و`run.sh` على Linux وmacOS.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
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
        "note": "لا يحمل الإصدار 2.3.1 ملفات تثبيت، بل أرشيفات الشيفرة فقط. عند أول تشغيل يجلب السكربت أدوات Python 3.11 والاعتماديات، لذا تحتاج إلى نافذة طرفية واتصال بالإنترنت."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**لا يحدد المشروع حداً أدنى للذاكرة أو ذاكرة الرسوميات؛ فالاحتياج يتوقف أساساً على النموذج والمحرك اللذين توصلهما.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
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
        "note": "كان بلاغان من مستخدمين عن فشل التثبيت على [Linux](https://github.com/ParisNeo/lollms/issues/18) و[Windows](https://github.com/ParisNeo/lollms/issues/17) مفتوحين وقت القراءة، وقد رد المشرف على كليهما بحل للتجربة."
      },
      "features": {
        "id": "key-features",
        "title": "المزايا التي يذكرها المشروع",
        "content": [
          "**مصدرها README وصفحات المساعدة المدمجة؛ ولم نختبر أياً منها.**"
        ],
        "items": [
          "**المستندات.** ارفع ملفات PDF وWord والنصوص وغيرها إلى مخازن بيانات وحاورها.",
          "**الشخصيات والأدوات.** ثبّت شخصيات ومهارات وتطبيقات وخوادم MCP من فهارس المجتمع.",
          "**Flow Studio.** محرر مرئي يربط خطوات النموذج والبحث والوسائط.",
          "**الوسائط.** bindings منفصلة لمحركات الصور والصوت والفيديو والموسيقى.",
          "**الوصول عبر API.** مفاتيح شخصية ونقطة وصول متوافقة مع OpenAI يفعّلها المدير أو يوقفها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الأمان والخصوصية",
        "content": [
          "**يقول الموقع إن بياناتك لا تغادر جهازك أبداً. ولا يصح ذلك إلا إذا كانت كل الـ bindings التي تستخدمها محلية: فمع binding سحابي تذهب مدخلاتك إلى ذلك المزود.** يُحفظ سجل المحادثات والإعدادات في قاعدة بيانات محلية. ويستبعد [ملف VALUES](https://github.com/ParisNeo/lollms/blob/main/VALUES.md) للمشروع أي قياس خفي للاستخدام؛ ولم نفحص حركة الشبكة."
        ],
        "items": [
          "الشبكة: المضيف الافتراضي هو `0.0.0.0`، فتستطيع الأجهزة الأخرى على شبكتك الوصول إليه. اضبطه على `127.0.0.1` للاستخدام على جهاز واحد؛ ولاحقاً يتقدم إعداد المدير على الملف.",
          "المفاتيح: استبدل القيمة النائبة `ENCRYPTION_KEY` في [الإعدادات النموذجية](https://github.com/ParisNeo/lollms/blob/main/.env.example).",
          "التسجيل: مفتوح وينتظر موافقة المدير؛ أغلقه إن لم تحتج إليه.",
          "الأدوات: تنبّه صفحات المساعدة إلى أن الأدوات وخوادم MCP تعمل بصلاحيات الخادم.",
          "بلاغ مستخدم: يقول [البلاغ 16](https://github.com/ParisNeo/lollms/issues/16)، المفتوح منذ يونيو 2026، إن عقد Flow Studio التي يعرّفها المدير تُنفَّذ كشيفرة Python على الخادم. وتصف صفحة المساعدة بيئة معزولة مقيدة؛ ولم نتمكن من اختبار أيهما الصحيح.",
          "الإصلاحات: تقول [ملاحظات الإصدار 2.3.1](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1) إنه أصلح ثغرات خطيرة. وكان [بلاغ](https://github.com/ParisNeo/lollms/issues/15) آخر من مايو 2026 ما زال مفتوحاً."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "حدّث البرنامج باستمرار ولا تعرضه على الإنترنت دون HTTPS ومعرفة واضحة بمن يستطيع الدخول. هذه معلومات عامة وليست تدقيقاً أمنياً."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يستضيف خدماته بنفسه** ويريد خادماً لعدة أشخاص ويستطيع إدارة الحسابات والتحديثات.",
          "**محبو التجربة** الذين يريدون التبديل بين محركات ووسائط كثيرة في مكان واحد.",
          "**مستخدمو Lollms WebUI الحاليون** المستعدون لإعداد الخلف والتحقق مما يمكن نقله."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما تعذّر التحقق منه",
        "items": [
          "**الانتقال.** لم نجد طريقة موثقة لنقل محادثات الواجهة القديمة أو إعداداتها إلى LoLLMs.",
          "**حالة الأمان.** لا يمكننا معرفة أي المشكلات المبلّغ عنها يصلحها أحدث إصدار.",
          "**العتاد.** لم تُنشر أرقام ولم نشغّل شيئاً.",
          "**الجهة المشغلة.** يذكر الموقع ParisNeo مؤلفاً دون شركة أو عنوان أو إشعار قانوني."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "متى يكون أنسب"
        ],
        "rows": [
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
        "note": "راجع شروط الرخصة الحالية في صفحة كل مشروع؛ لم يُختبر أي منها مقابل LoLLMs."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل Lollms WebUI وLoLLMs البرنامج نفسه؟",
            "a": "لا. هما مستودعان منفصلان للمؤلف نفسه، ويوصف الأحدث بأنه متعدد المستخدمين ويدعم MCP. تثبيت أحدهما لا يحدّث الآخر."
          },
          {
            "q": "هل يعمل LoLLMs دون اتصال بالإنترنت؟",
            "a": "يحتاج الإعداد إلى اتصال لجلب الاعتماديات. بعد ذلك يستطيع محرك محلي الإجابة دون API سحابي، لكن المشروع لا ينشر اختباراً دون اتصال ولم نجرِ أي اختبار."
          },
          {
            "q": "هل يمكنني استخدامه من الهاتف؟",
            "a": "لا يرد تطبيق للهاتف في المصادر التي قرأناها. ويمكن لمتصفح الهاتف الوصول إلى خادم على الشبكة نفسها إذا سمح إعداد المضيف."
          },
          {
            "q": "هل تستطيع برامج أخرى استدعاء LoLLMs؟",
            "a": "نعم وفق صفحات المساعدة: له API خاص ونقاط وصول متوافقة مع OpenAI وOllama يفعّلها المدير، مع مفاتيح اختيارية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "إن كنت تبحث عن Lollms WebUI فثبّت الخلف أو اختر خادم محادثة آخر، لا الشيفرة القديمة التي لا تذكر تنبيهاتها إصداراً مصححاً. يُطوَّر LoLLMs بنشاط ونطاقه واسع. وهذا الاتساع، مع متابعة ما زالت متواضعة لمستودعه الجديد على GitHub وبلاغات أمنية مفتوحة، يجعله أنسب لمن سيؤمّنه ويتابع التحديثات منه لمن يريد محادثة على سطح المكتب بنقرة واحدة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[lollms.com](https://lollms.com) و[صفحة التنزيل](https://lollms.com/download) — الوصف وخطوات التنزيل.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms) — README والرخصة والإصدارات وcommits وصفحات المساعدة والإعدادات والبلاغات.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui) — README والإصدارات وcommits وتنبيهات الأمان."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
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
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/lollms-webui-review-hero-ko.webp",
    "title": "Lollms WebUI, LoLLMs로 대체 예정: 설치 전 확인",
    "seoTitle": "Lollms WebUI, LoLLMs로 대체 예정: 설치 전 확인",
    "intro": "웹 인터페이스 Lollms WebUI를 아직도 많은 분이 검색합니다. 제작자(ParisNeo라는 이름으로 배포)는 현재 후속 프로젝트인 [LoLLMs](https://github.com/ParisNeo/lollms)를 개발하고 있습니다. 직접 호스팅하는 다중 사용자 채팅 서버로, 로컬 AI 엔진이나 클라우드 서비스에 연결합니다. 이 리뷰는 현재 프로젝트를 다루며 2026년 12월 25일에 읽은 공식 사이트와 저장소를 근거로 합니다. PromptQuorum은 두 프로그램 모두 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "제작자는 Lollms WebUI가 LoLLMs로 대체될 것이라고 밝힙니다. 무엇을 설치할지, 구버전 보안 권고와 먼저 바꿀 기본 설정을 정리했습니다.",
    "twitterDescription": "Lollms WebUI는 LoLLMs로 넘어갑니다. 설치 전에 구버전 권고, 네트워크 기본값, 미해결 신고를 확인하십시오.",
    "audience": "Lollms WebUI를 알고 있거나 로컬 AI용 자체 채팅 서버를 찾으며, 어떤 프로젝트를 설치하고 무엇을 먼저 보호해야 하는지 알고 싶은 분.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Lollms WebUI",
    "targetKeywords": [
      "lollms webui",
      "lollms",
      "lollms webui 설치",
      "lollms 리뷰",
      "parisneo lollms",
      "lollms webui 보안",
      "로컬 ai 채팅 서버 직접 구축"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lollms WebUI는 이전 프로젝트입니다. README에 따르면 최소한의 지원만 받으며 결국 LoLLMs로 대체됩니다.** **새로 설치한다면 LoLLMs를 검토하고, 다른 사람이 접속할 수 있게 되기 전에 네트워크와 키 기본값을 바꾸십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "지금도 Lollms WebUI를 설치해야 합니까?",
        "answer": "새 설치에는 권하지 않습니다. 제작자의 README가 새 LoLLMs 프로젝트를 안내하며, 구버전 WebUI에 대한 심각 등급 GitHub 권고 2건에는 패치 버전이 기재되어 있지 않습니다.",
        "bullets": [
          "LoLLMs 2.3.1은 2026년 11월 23일에 나왔습니다.",
          "확인한 최신 커밋은 2026년 12월 24일입니다.",
          "Apache 2.0 라이선스의 무료 오픈소스입니다.",
          "AI 모델은 포함되지 않아 직접 연결해야 합니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "LoLLMs란",
        "anchor": "what-is-lollms"
      },
      {
        "label": "내려받기",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "보안과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 것",
        "anchor": "who-should-not-use"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "평가",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "함께 읽기",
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
            "text": "LoLLMs는 Lollms WebUI의 직접 호스팅형 후속작으로, 문서·페르소나·도구를 갖춘 브라우저 채팅 서버이며 모델 엔진에 연결해 사용합니다."
          },
          {
            "type": "plain-terms",
            "text": "내 컴퓨터에서 작은 서버를 실행해 브라우저로 열고, 내 기기의 모델이나 온라인 서비스 중 답할 AI를 고릅니다."
          }
        ],
        "items": [
          "무엇을 설치할지: 후속작 LoLLMs입니다. 구버전 WebUI의 마지막 릴리스는 2024년 11월의 v14입니다.",
          "유지 관리: 활발하므로 LoLLMs에는 중단 경고가 없습니다.",
          "계정: 여러 사용자를 지원하며 신규 가입은 기본적으로 관리자 승인을 기다립니다.",
          "노출: 기본 설정에서 서버는 모든 네트워크 인터페이스에서 대기합니다.",
          "플랫폼: Windows, Linux, macOS이며 설치 프로그램이 아니라 스크립트로 구성합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 사이트, 저장소, 보안 권고를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 속도, 답변 품질, 보안은 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LoLLMs를 설치하기 전에",
        "content": "**두 저장소 중 어느 것을 내려받는지 확인하십시오.**",
        "items": [
          "웹사이트에 없는 내용: [구버전 WebUI README](https://github.com/ParisNeo/lollms-webui#readme)는 “keeps a minimal support”라고 쓰고 새 프로젝트를 안내합니다.",
          "구버전 코드의 알려진 위험: 2026년 3월에 게시된 심각 등급 권고 [GHSA-w6c4-c4gj-m272](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-w6c4-c4gj-m272)(원격 코드 실행)와 [GHSA-mcwr-5469-pxj4](https://github.com/ParisNeo/lollms-webui/security/advisories/GHSA-mcwr-5469-pxj4)(서버 측 요청 위조)에는 패치 버전이 기재되어 있지 않습니다. 이후 커밋에 관련 수정이 있지만 이를 담은 v14 이후 릴리스는 찾지 못했습니다.",
          "주의: 서버를 네트워크에 열기 전에 ‘보안과 개인정보’의 설정을 바꾸십시오.",
          "대안: [Open WebUI](/ko/local-llms/open-webui-review), [LibreChat](/ko/power-local-llm/librechat-review), [AnythingLLM](/ko/power-local-llm/anythingllm-review).",
          "이 페이지의 추가 가치: 두 프로젝트와 권고, 기본 설정을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다."
      },
      "overview": {
        "id": "what-is-lollms",
        "title": "LoLLMs란",
        "content": [
          "**LoLLMs(Lord of Large Language and Multimodal Systems)는 직접 호스팅하는 Python 백엔드 웹 애플리케이션입니다.** [프로젝트 페이지](https://github.com/ParisNeo/lollms)는 다중 사용자 채팅, 문서 검색(RAG), 페르소나, 사용자 간 공유를 소개합니다.",
          "모델은 함께 제공되지 않습니다. binding이라는 어댑터로 llama.cpp, [Ollama](/ko/power-local-llm/ollama-review), vLLM, LM Studio 같은 엔진과 유료 클라우드 API에 연결합니다. 화면은 브라우저이며 기본 포트는 9642입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "내려받기",
        "content": [
          "**GitHub에서 내려받아 스크립트로 실행합니다. Windows는 `run.bat`, Linux와 macOS는 `run.sh`입니다.**"
        ],
        "columns": [
          "방법",
          "받는 법"
        ],
        "rows": [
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
        "note": "2.3.1 릴리스에는 설치 파일이 없고 소스 압축 파일만 있습니다. 처음 실행할 때 스크립트가 Python 3.11 도구와 의존성을 내려받으므로 터미널과 인터넷 연결이 필요합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**프로젝트는 RAM이나 그래픽 메모리의 최소값을 밝히지 않습니다. 필요 사양은 주로 연결하는 모델과 엔진에 달려 있습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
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
        "note": "[Linux](https://github.com/ParisNeo/lollms/issues/18)와 [Windows](https://github.com/ParisNeo/lollms/issues/17)에서 설치에 실패했다는 사용자 신고 2건은 확인 시점에 열려 있었으며, 관리자는 두 건 모두에 해결 방법을 답했습니다."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 안내하는 기능",
        "content": [
          "**README와 내장 도움말의 내용이며, 직접 테스트한 것은 없습니다.**"
        ],
        "items": [
          "**문서.** PDF, Word, 텍스트 등을 데이터 저장소에 올려 대화합니다. 한국어 화면 번역은 찾지 못했으므로 영어 메뉴를 전제로 하십시오.",
          "**페르소나와 도구.** 커뮤니티 카탈로그에서 페르소나, 스킬, 앱, MCP 서버를 설치합니다.",
          "**Flow Studio.** 모델, 검색, 미디어 단계를 연결하는 시각 편집기입니다.",
          "**미디어.** 이미지, 음성, 영상, 음악 엔진용 binding이 따로 있습니다.",
          "**API 접근.** 개인 키와 관리자가 켜고 끄는 OpenAI 호환 엔드포인트를 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "보안과 개인정보",
        "content": [
          "**웹사이트는 데이터가 기기를 벗어나지 않는다고 말합니다. 이는 사용하는 binding이 모두 로컬일 때만 성립할 수 있으며, 클라우드 binding을 쓰면 입력 내용이 해당 업체로 전송됩니다.** 대화 기록과 설정은 로컬 데이터베이스에 저장됩니다. 프로젝트의 [VALUES 파일](https://github.com/ParisNeo/lollms/blob/main/VALUES.md)은 숨은 텔레메트리를 금지하지만, 네트워크 트래픽은 확인하지 않았습니다."
        ],
        "items": [
          "네트워크: 기본 호스트가 `0.0.0.0`이라 같은 네트워크의 다른 기기가 접속할 수 있습니다. 한 대에서만 쓰면 `127.0.0.1`로 설정하십시오. 이후에는 관리자 설정이 파일보다 우선합니다.",
          "키: [예시 설정](https://github.com/ParisNeo/lollms/blob/main/.env.example)의 임시 값 `ENCRYPTION_KEY`를 바꾸십시오.",
          "가입: 가입이 열려 있고 승인을 기다립니다. 필요 없으면 닫으십시오.",
          "도구: 도움말은 도구와 MCP 서버가 서버 권한으로 실행된다고 경고합니다.",
          "사용자 신고: 2026년 6월부터 열려 있는 [이슈 16](https://github.com/ParisNeo/lollms/issues/16)은 관리자가 정의한 Flow Studio 노드가 서버에서 Python 코드로 실행된다고 주장합니다. 도움말은 제한된 샌드박스라고 설명하며, 어느 쪽이 맞는지는 시험하지 못했습니다.",
          "수정: [2.3.1 릴리스 노트](https://github.com/ParisNeo/lollms/releases/tag/v2.3.1)는 심각한 취약점을 고쳤다고 밝힙니다. 2026년 5월의 다른 [신고](https://github.com/ParisNeo/lollms/issues/15)는 아직 열려 있었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "소프트웨어를 최신으로 유지하고, HTTPS와 접속자 관리 없이 인터넷에 공개하지 마십시오. 일반 정보이며 보안 감사가 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**직접 호스팅하는 사용자**: 여러 사람이 쓸 서버를 원하고 계정과 업데이트를 관리할 수 있는 분.",
          "**실험을 즐기는 사용자**: 여러 엔진과 미디어를 한곳에서 바꿔 쓰고 싶은 분.",
          "**기존 Lollms WebUI 사용자**: 후속작을 구성하고 무엇을 옮길 수 있는지 확인할 의향이 있는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 것",
        "items": [
          "**이전.** WebUI의 대화나 설정을 LoLLMs로 옮기는 문서화된 방법은 찾지 못했습니다.",
          "**보안 상태.** 최신 버전이 신고된 문제 중 무엇을 고쳤는지 알 수 없습니다.",
          "**하드웨어.** 공개된 수치가 없고 직접 실행하지 않았습니다.",
          "**운영 주체.** 사이트는 제작자를 ParisNeo로 표기할 뿐 회사, 주소, 법적 고지가 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "더 알맞은 경우"
        ],
        "rows": [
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
        "note": "최신 라이선스 조건은 각 프로젝트 페이지에서 확인하십시오. LoLLMs와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Lollms WebUI와 LoLLMs는 같은 프로그램입니까?",
            "a": "아닙니다. 같은 제작자의 별도 저장소이며, 새 프로젝트는 다중 사용자와 MCP 지원으로 소개됩니다. 하나를 설치해도 다른 하나는 업데이트되지 않습니다."
          },
          {
            "q": "인터넷 없이 작동합니까?",
            "a": "설치할 때는 의존성을 받기 위해 연결이 필요합니다. 이후 로컬 엔진은 클라우드 API 없이 답할 수 있지만, 공개된 오프라인 시험은 없고 직접 시험하지도 않았습니다."
          },
          {
            "q": "휴대전화에서 쓸 수 있습니까?",
            "a": "읽은 출처에는 휴대전화 앱이 없습니다. 호스트 설정이 허용하면 같은 네트워크의 서버를 휴대전화 브라우저로 열 수 있습니다."
          },
          {
            "q": "다른 프로그램에서 LoLLMs를 호출할 수 있습니까?",
            "a": "도움말에 따르면 가능합니다. 자체 API와 OpenAI·Ollama 호환 엔드포인트가 있으며 관리자가 켜고, 키는 선택 사항입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "평가",
        "content": "Lollms WebUI를 찾고 있었다면, 권고에 패치 버전이 기재되지 않은 구버전 코드가 아니라 후속작이나 다른 채팅 서버를 선택하십시오. LoLLMs는 활발히 개발되며 범위가 넓습니다. 그 넓은 범위, 새 저장소의 아직 크지 않은 GitHub 관심도, 열려 있는 보안 신고를 고려하면 직접 보안을 강화하고 업데이트를 따라갈 수 있는 분에게 알맞고, 클릭 한 번의 데스크톱 채팅을 원하는 분에게는 덜 맞습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[lollms.com](https://lollms.com)과 [다운로드 페이지](https://lollms.com/download): 소개와 다운로드 절차.",
          "[ParisNeo/lollms](https://github.com/ParisNeo/lollms): README, 라이선스, 릴리스, 커밋, 도움말, 설정, 이슈.",
          "[ParisNeo/lollms-webui](https://github.com/ParisNeo/lollms-webui): README, 릴리스, 커밋, 보안 권고."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Open WebUI 리뷰](/ko/local-llms/open-webui-review): Ollama와 자주 함께 쓰는 브라우저 인터페이스.",
          "[LibreChat 리뷰](/ko/power-local-llm/librechat-review): 여러 공급자를 지원하는 채팅 서버.",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review): 앱이나 서버로 쓰는 문서 채팅.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review): 팀용 직접 호스팅 검색과 채팅.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
