// AgenticSeek Review (Fosowl/agenticSeek) — slug agenticseek-review
// Sources read 2026-12-25, no hands-on testing: fosowl.github.io/agenticSeek.html (http://agenticseek.tech redirects there),
// github.com/Fosowl/agenticSeek (README, config.ini, docker-compose.yml, LICENSE, commits). No versioned releases. No prices.
// No company behind the project (README FAQ) -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
  "originalSource": "https://fosowl.github.io/agenticSeek.html",
  "nugget": {
    "angle": "check GPU memory first",
    "fact": "The project rates 14B models on 12 GB VRAM for simple tasks only and points to 32B on 24 GB or more for success with most tasks.",
    "sourceUrl": "https://github.com/Fosowl/agenticSeek#faq",
    "readDate": "2026-12-25"
  },
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek Review: Check Your GPU Before Installing",
  "seoTitle": "AgenticSeek Review: Check Your GPU Before Installing",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html) is a free, GPL-3.0 agent that browses the web, writes code and plans tasks with a model on your own hardware. This review is based on the website, README and [repository](https://github.com/Fosowl/agenticSeek), read on 25 December 2026; PromptQuorum has not installed or tested AgenticSeek.",
  "metaDescription": "AgenticSeek is a local agent for browsing and coding. Its own table asks for 24 GB VRAM for most tasks. Docker setup, privacy and its limits.",
  "twitterDescription": "AgenticSeek review: a local alternative to Manus, but check the GPU table before you install it.",
  "audience": "Users with a capable GPU who want a browsing and coding agent on their own machine.",
  "readTime": "6 min read",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek",
  "targetKeywords": [
    "agenticseek",
    "agenticseek review",
    "agentic seek",
    "agenticseek hardware requirements",
    "agenticseek ollama",
    "manus local alternative",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek is a self-run agent that searches and browses the web, writes and runs code and splits bigger tasks into steps, using a model you host.** **Check your graphics memory first: the project rates 14B models on 12 GB as usable for simple tasks only, and points to 24 GB or more for most tasks.**",
  "quickAnswerTop": {
    "en": {
      "question": "Does AgenticSeek run fully locally?",
      "answer": "It can. The [FAQ](https://github.com/Fosowl/agenticSeek#faq) says that with Ollama, LM Studio or another local server, the language and speech models run on your machine; cloud APIs are optional.",
      "bullets": [
        "Docker-based setup with a web interface and a CLI.",
        "Browses with an automated Chrome and searches through SearxNG.",
        "Early-stage side project without a versioned release."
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
      "label": "Before You Install AgenticSeek",
      "anchor": "before-you-install"
    },
    {
      "label": "What Is AgenticSeek?",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "Get It",
      "anchor": "get-it"
    },
    {
      "label": "Features in the Project’s Documentation",
      "anchor": "key-features"
    },
    {
      "label": "Data Flow and Permissions",
      "anchor": "privacy"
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
          "text": "AgenticSeek is a GPL-3.0 agent for web browsing and coding that runs with local models."
        },
        {
          "type": "plain-terms",
          "text": "You start it with Docker, connect a model server such as Ollama, and give it a task in the browser window."
        }
      ],
      "items": [
        "Latest code changes were merged on 20 December 2026 and documentation updates followed on 24 December 2026, so no stale-project warning applies. The repository has no versioned releases.",
        "License: [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE); no paid tier found.",
        "Hardware: the [project table](https://github.com/Fosowl/agenticSeek#faq) advises 24 GB VRAM or more (32B models) for success with most tasks.",
        "Setup: Git, Python 3.10, Docker and a local model server."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Based on project sources only. PromptQuorum has not installed, run or benchmarked AgenticSeek; the hardware figures are the maker’s."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Before You Install AgenticSeek",
      "content": "**Read the hardware table and the security section before you start.**",
      "items": [
        "Per the [hardware table](https://github.com/Fosowl/agenticSeek#faq): 7B on 8 GB VRAM is not recommended, 14B on 12 GB is usable for simple tasks, 32B on 24 GB or more works for most tasks, and 70B on 48 GB or more is advised for advanced use.",
        "Agent code can read and write everything in the work folder you set and use the network; the [security model](https://github.com/Fosowl/agenticSeek#security-model) calls safe mode a best-effort filter, not a sandbox.",
        "The [local setup](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine) asks you to make Ollama listen on `0.0.0.0` for the Docker web interface, which can expose it to your network; restrict it with a firewall.",
        "Keep `import_user_profile` off unless you mean it: the [config notes](https://github.com/Fosowl/agenticSeek#config) say it hands the agent your logged-in browser sessions."
      ],
      "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "What Is AgenticSeek?",
      "content": [
        "**AgenticSeek routes each request to a specialised agent for chat, coding, web browsing or planning.** The maker presents it as a local alternative to Manus.",
        "It began as a side project with no roadmap or funding, run by its author with two volunteer maintainers, and the README calls the agent routing an early prototype."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Get It",
      "content": [
        "**There is no installer: you clone the repository and start the Docker services.**"
      ],
      "columns": [
        "Option",
        "How to get it"
      ],
      "rows": [
        {
          "Option": "All systems",
          "How to get it": "`git clone https://github.com/Fosowl/agenticSeek.git`, then edit `.env` and `config.ini`"
        },
        {
          "Option": "macOS, Linux (web)",
          "How to get it": "`./start_services.sh full`"
        },
        {
          "Option": "Windows (web)",
          "How to get it": "`start start_services.cmd full`"
        },
        {
          "Option": "Command line",
          "How to get it": "[CLI mode](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "Option": "Website",
          "How to get it": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "Option": "Privacy policy",
          "How to get it": "None found on the website or in the repository"
        },
        {
          "Option": "Source code",
          "How to get it": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek), GPL-3.0"
        }
      ],
      "note": "The first start downloads the Docker images and can take up to 30 minutes, according to the README."
    },
    "features": {
      "id": "key-features",
      "title": "Features in the Project’s Documentation",
      "content": [
        "**Each point comes from the project documentation; none was tested.**"
      ],
      "items": [
        "**Web browsing.** Searches, reads pages and fills forms; form filling is marked experimental.",
        "**Coding.** Writes and runs Python, C, Go, Java and more.",
        "**Task planning.** Splits larger tasks across several agents.",
        "**Model choice.** Ollama, LM Studio, OpenAI-compatible servers or cloud APIs.",
        "**Voice.** Listed as in progress; speech input works in the CLI, in English only."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Data Flow and Permissions",
      "content": [
        "**With a local model, prompts and files are processed on your machine, but web tasks still send searches and page requests to the internet.** With a cloud API, what the agent reads is also sent to that provider.",
        "The [security model](https://github.com/Fosowl/agenticSeek#security-model) describes a token for the backend, access limited to localhost by default and, in Docker, agent code running as an unprivileged user with secrets removed."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "These are the maker’s statements. PromptQuorum did not inspect the code or the network traffic."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "What We Could Not Verify",
      "items": [
        "**Task success.** No task was run, so we cannot say how well it browses or codes.",
        "**Privacy claim.** The “100% private” wording was not checked against network traffic.",
        "**Maintenance plan.** The project states it has no roadmap."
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
          "App": "[Agent Zero](/power-local-llm/agent-zero-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / MIT",
          "Key difference": "Agent framework with a web interface and plugins under the MIT license"
        },
        {
          "App": "[Open Interpreter](/power-local-llm/open-interpreter-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / Apache 2.0",
          "Key difference": "Runs code on your computer from a terminal"
        },
        {
          "App": "[OpenHands](/power-local-llm/openhands-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / MIT",
          "Key difference": "Software-engineering agent with its own workspace"
        }
      ],
      "note": "Check current license and platforms on each project’s own page; none of these was tested side by side."
    },
    "faq": {
      "id": "faq",
      "title": "Frequently Asked Questions",
      "faqs": [
        {
          "q": "Is AgenticSeek free?",
          "a": "Yes. It is GPL-3.0 software; you only pay if you choose a paid cloud API or extra services."
        },
        {
          "q": "What GPU do I need?",
          "a": "The project lists 12 GB VRAM for simple tasks with 14B models and 24 GB or more for most tasks with 32B models."
        },
        {
          "q": "Does it have releases?",
          "a": "No versioned releases were listed on 25 December 2026; you run the current main branch."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "AgenticSeek is worth a look if you have a 24 GB class GPU, know Docker and want an agent you can run yourself. On smaller cards, expect limits by the project’s own account. PromptQuorum has not tested it."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — project website, read 25 December 2026.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — setup, providers and limits, read 25 December 2026.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — hardware table, read 25 December 2026.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — security statements, read 25 December 2026.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — license text, read 25 December 2026.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — commit history, read 25 December 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Related Reading",
      "items": [
        "[Agent Zero Review](/power-local-llm/agent-zero-review) — an MIT-licensed agent framework.",
        "[Open Interpreter Review](/power-local-llm/open-interpreter-review) — an agent that runs code from your terminal.",
        "[OpenHands Review](/power-local-llm/openhands-review) — an open-source software engineering agent.",
        "[Local LLM Software Directory](/directory)"
      ]
    }
  },
  "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "AgenticSeek Review: Check Your GPU Before Installing",
    "description": "AgenticSeek is a local agent for browsing and coding. Its own table asks for 24 GB VRAM for most tasks. Docker setup, privacy and its limits.",
    "url": "https://www.promptquorum.com/power-local-llm/agenticseek-review",
    "inLanguage": "en",
    "datePublished": "2026-12-25",
    "dateModified": "2026-12-25",
    "author": authorPerson(),
    "publisher": { "@type": "Organization", "name": "PromptQuorum", "url": "https://www.promptquorum.com" },
    "about": [{ "@type": "Thing", "name": "AgenticSeek" }, { "@type": "Thing", "name": "Local AI agents" }],
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.promptquorum.com/power-local-llm/agenticseek-review" }
  },
  "breadcrumbSchema": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.promptquorum.com" },
      { "@type": "ListItem", "position": 2, "name": "Power Local LLM", "item": "https://www.promptquorum.com/power-local-llm" },
      { "@type": "ListItem", "position": 3, "name": "AgenticSeek Review", "item": "https://www.promptquorum.com/power-local-llm/agenticseek-review" }
    ]
  }
  },
  de: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek im Check: erst die Grafikkarte prüfen",
  "seoTitle": "AgenticSeek im Check: erst die Grafikkarte prüfen",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html) ist ein kostenloser Agent unter GPL-3.0, der mit einem Modell auf eigener Hardware im Web surft, Code schreibt und Aufgaben plant. Diese Übersicht stützt sich auf Website, README und [Repository](https://github.com/Fosowl/agenticSeek), gelesen am 25. Dezember 2026; PromptQuorum hat AgenticSeek weder installiert noch getestet.",
  "metaDescription": "AgenticSeek ist ein lokaler Agent für Web und Code. Laut Projekttabelle braucht es für die meisten Aufgaben 24 GB VRAM. Docker-Setup und Grenzen.",
  "twitterDescription": "AgenticSeek: eine lokale Alternative zu Manus. Vor der Installation die GPU-Tabelle prüfen.",
  "audience": "Nutzer mit starker Grafikkarte, die einen Browser- und Coding-Agenten auf eigenem Rechner wollen.",
  "readTime": "6 Min. Lesezeit",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek deutsch",
  "targetKeywords": [
    "agenticseek deutsch",
    "agenticseek test",
    "agentic seek",
    "agenticseek hardware",
    "agenticseek ollama",
    "manus alternative lokal",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek ist ein selbst betriebener Agent, der im Web sucht und surft, Code schreibt und ausführt und größere Aufgaben in Schritte teilt, mit einem Modell, das Sie selbst hosten.** **Prüfen Sie zuerst den Grafikspeicher: 14B-Modelle auf 12 GB gelten laut Projekt nur für einfache Aufgaben, für die meisten Aufgaben nennt es 24 GB oder mehr.**",
  "quickAnswerTop": {
    "de": {
      "question": "Läuft AgenticSeek vollständig lokal?",
      "answer": "Möglich. Laut [FAQ](https://github.com/Fosowl/agenticSeek#faq) laufen mit Ollama, LM Studio oder einem anderen lokalen Server Sprach- und Sprechmodelle auf Ihrem Rechner; Cloud-APIs sind optional.",
      "bullets": [
        "Docker-Setup mit Weboberfläche und CLI.",
        "Surft mit automatisiertem Chrome und sucht über SearxNG.",
        "Frühes Nebenprojekt ohne versionierte Veröffentlichung."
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
      "label": "Vor der Installation von AgenticSeek",
      "anchor": "before-you-install"
    },
    {
      "label": "Was ist AgenticSeek?",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "Bezugsquelle",
      "anchor": "get-it"
    },
    {
      "label": "Funktionen laut Projektdokumentation",
      "anchor": "key-features"
    },
    {
      "label": "Datenfluss und Berechtigungen",
      "anchor": "privacy"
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
          "text": "AgenticSeek ist ein Agent unter GPL-3.0 für Websuche und Code, der mit lokalen Modellen läuft."
        },
        {
          "type": "plain-terms",
          "text": "Sie starten ihn mit Docker, verbinden einen Modellserver wie Ollama und geben ihm im Browser eine Aufgabe."
        }
      ],
      "items": [
        "Die letzten Code-Änderungen wurden am 20. Dezember 2026 zusammengeführt, Doku-Updates folgten am 24. Dezember 2026; ein Veraltet-Hinweis entfällt. Versionierte Releases gibt es nicht.",
        "Lizenz: [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE); kein Bezahltarif gefunden.",
        "Hardware: Die [Projekttabelle](https://github.com/Fosowl/agenticSeek#faq) nennt 24 GB VRAM oder mehr (32B-Modelle) für die meisten Aufgaben.",
        "Setup: Git, Python 3.10, Docker und ein lokaler Modellserver."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Nur auf Basis der Projektquellen. PromptQuorum hat AgenticSeek weder installiert noch ausgeführt oder gemessen; die Hardware-Angaben stammen vom Projekt."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Vor der Installation von AgenticSeek",
      "content": "**Lesen Sie vor dem Start die Hardware-Tabelle und den Sicherheitsabschnitt.**",
      "items": [
        "Laut [Hardware-Tabelle](https://github.com/Fosowl/agenticSeek#faq): 7B auf 8 GB VRAM nicht empfohlen, 14B auf 12 GB für einfache Aufgaben brauchbar, 32B ab 24 GB für die meisten Aufgaben, 70B ab 48 GB für Anspruchsvolles.",
        "Der Agenten-Code kann alles im gewählten Arbeitsordner lesen und schreiben und das Netz nutzen; das [Sicherheitsmodell](https://github.com/Fosowl/agenticSeek#security-model) nennt den Safe Mode einen „best effort“-Filter, keine Sandbox.",
        "Für die Docker-Weboberfläche soll Ollama laut [Anleitung](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine) auf `0.0.0.0` lauschen, womit es im Netzwerk erreichbar sein kann; begrenzen Sie das per Firewall.",
        "Lassen Sie `import_user_profile` aus, wenn Sie es nicht wirklich wollen: Laut [Konfiguration](https://github.com/Fosowl/agenticSeek#config) erhält der Agent damit Ihre angemeldeten Browser-Sitzungen."
      ],
      "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "Was ist AgenticSeek?",
      "content": [
        "**AgenticSeek leitet jede Anfrage an einen spezialisierten Agenten für Chat, Code, Websuche oder Planung weiter.** Der Entwickler stellt es als lokale Alternative zu Manus vor.",
        "Es begann als Nebenprojekt ohne Roadmap und Finanzierung, betreut vom Autor und zwei freiwilligen Maintainern; das README nennt das Agenten-Routing einen frühen Prototyp."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Bezugsquelle",
      "content": [
        "**Es gibt keinen Installer: Sie klonen das Repository und starten die Docker-Dienste.**"
      ],
      "columns": [
        "Option",
        "Bezug"
      ],
      "rows": [
        {
          "Option": "Alle Systeme",
          "Bezug": "`git clone https://github.com/Fosowl/agenticSeek.git`, dann `.env` und `config.ini` anpassen"
        },
        {
          "Option": "macOS, Linux (Web)",
          "Bezug": "`./start_services.sh full`"
        },
        {
          "Option": "Windows (Web)",
          "Bezug": "`start start_services.cmd full`"
        },
        {
          "Option": "Kommandozeile",
          "Bezug": "[CLI-Modus](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "Option": "Website",
          "Bezug": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "Option": "Datenschutzerklärung",
          "Bezug": "Weder auf der Website noch im Repository gefunden"
        },
        {
          "Option": "Quellcode",
          "Bezug": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek), GPL-3.0"
        }
      ],
      "note": "Der erste Start lädt die Docker-Images und kann laut README bis zu 30 Minuten dauern."
    },
    "features": {
      "id": "key-features",
      "title": "Funktionen laut Projektdokumentation",
      "content": [
        "**Alle Punkte stammen aus der Projektdokumentation; nichts wurde getestet.**"
      ],
      "items": [
        "**Websurfen.** Sucht, liest Seiten und füllt Formulare aus; Letzteres gilt als experimentell.",
        "**Code.** Schreibt und startet Python, C, Go, Java und mehr.",
        "**Aufgabenplanung.** Verteilt größere Aufgaben auf mehrere Agenten.",
        "**Modellwahl.** Ollama, LM Studio, OpenAI-kompatible Server oder Cloud-APIs.",
        "**Sprache.** Als „in Arbeit“ geführt; Spracheingabe nur in der CLI und nur auf Englisch."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Datenfluss und Berechtigungen",
      "content": [
        "**Mit lokalem Modell werden Prompts und Dateien auf Ihrem Rechner verarbeitet, Web-Aufgaben senden aber weiterhin Suchen und Seitenabrufe ins Internet.** Mit Cloud-API gehen auch die gelesenen Inhalte an den Anbieter.",
        "Das [Sicherheitsmodell](https://github.com/Fosowl/agenticSeek#security-model) beschreibt ein Token für das Backend, standardmäßig Zugriff nur von localhost und in Docker Agenten-Code unter einem unprivilegierten Nutzer ohne Geheimnisse."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Das sind Angaben des Projekts. PromptQuorum hat weder Code noch Netzwerkverkehr geprüft."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Was wir nicht überprüfen konnten",
      "items": [
        "**Erfolgsquote.** Es wurde keine Aufgabe ausgeführt; wie gut er surft oder programmiert, bleibt offen.",
        "**Datenschutzversprechen.** „100 % privat“ wurde nicht am Netzwerkverkehr geprüft.",
        "**Weiterentwicklung.** Das Projekt erklärt, keine Roadmap zu haben."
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
          "App": "[Agent Zero](/de/power-local-llm/agent-zero-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / MIT",
          "Wichtigster Unterschied": "Agenten-Framework mit Weboberfläche und Plugins unter MIT-Lizenz"
        },
        {
          "App": "[Open Interpreter](/de/power-local-llm/open-interpreter-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / Apache 2.0",
          "Wichtigster Unterschied": "Führt Code auf Ihrem Rechner aus dem Terminal aus"
        },
        {
          "App": "[OpenHands](/de/power-local-llm/openhands-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / MIT",
          "Wichtigster Unterschied": "Agent für Softwareentwicklung mit eigenem Arbeitsbereich"
        }
      ],
      "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines wurde im direkten Vergleich getestet."
    },
    "faq": {
      "id": "faq",
      "title": "Häufig gestellte Fragen",
      "faqs": [
        {
          "q": "Ist AgenticSeek kostenlos?",
          "a": "Ja, GPL-3.0-Software. Kosten entstehen nur, wenn Sie eine kostenpflichtige Cloud-API oder Zusatzdienste wählen."
        },
        {
          "q": "Welche Grafikkarte brauche ich?",
          "a": "Das Projekt nennt 12 GB VRAM für einfache Aufgaben mit 14B-Modellen und 24 GB oder mehr für die meisten Aufgaben mit 32B."
        },
        {
          "q": "Gibt es Releases?",
          "a": "Am 25. Dezember 2026 waren keine versionierten Releases gelistet; man nutzt den aktuellen Hauptzweig."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Fazit",
      "content": "AgenticSeek lohnt den Blick, wenn Sie eine GPU der 24-GB-Klasse haben, Docker kennen und einen selbst betriebenen Agenten wollen. Auf kleineren Karten sind laut Projekt Grenzen zu erwarten. PromptQuorum hat es nicht getestet."
    },
    "sources": {
      "id": "sources",
      "title": "Quellen",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — Projektwebsite, gelesen am 25. Dezember 2026.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — Setup, Anbieter und Grenzen, gelesen am 25. Dezember 2026.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — Hardware-Tabelle, gelesen am 25. Dezember 2026.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — Sicherheitsangaben, gelesen am 25. Dezember 2026.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — Lizenztext, gelesen am 25. Dezember 2026.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — Commit-Historie, gelesen am 25. Dezember 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Weiterführende Artikel",
      "items": [
        "[Agent Zero Review](/de/power-local-llm/agent-zero-review) — ein Agenten-Framework unter MIT-Lizenz.",
        "[Open Interpreter Review](/de/power-local-llm/open-interpreter-review) — ein Agent, der Code aus dem Terminal ausführt.",
        "[OpenHands Review](/de/power-local-llm/openhands-review) — ein quelloffener Agent für Softwareentwicklung.",
        "[Verzeichnis lokaler LLM-Software](/de/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek : vérifiez d’abord votre carte graphique",
  "seoTitle": "AgenticSeek : vérifiez d’abord votre carte graphique",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html) est un agent gratuit sous GPL-3.0 qui navigue sur le web, écrit du code et planifie des tâches avec un modèle sur votre matériel. Cette présentation s’appuie sur le site, le README et le [dépôt](https://github.com/Fosowl/agenticSeek), consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé AgenticSeek.",
  "metaDescription": "AgenticSeek est un agent local pour le web et le code. Son propre tableau demande 24 Go de VRAM pour la plupart des tâches. Docker et limites.",
  "twitterDescription": "AgenticSeek : une alternative locale à Manus. Vérifiez le tableau GPU avant de l’installer.",
  "audience": "Les utilisateurs disposant d’un bon GPU qui veulent un agent de navigation et de code sur leur machine.",
  "readTime": "6 min de lecture",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek français",
  "targetKeywords": [
    "agenticseek français",
    "agenticseek avis",
    "agentic seek",
    "agenticseek configuration requise",
    "agenticseek ollama",
    "alternative locale à manus",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek est un agent que vous hébergez : il cherche et navigue sur le web, écrit et exécute du code et découpe les grosses tâches, avec un modèle à vous.** **Vérifiez d’abord la mémoire graphique : selon le projet, un modèle 14B sur 12 Go ne convient qu’aux tâches simples, et il vise 24 Go ou plus pour la plupart des tâches.**",
  "quickAnswerTop": {
    "fr": {
      "question": "AgenticSeek fonctionne-t-il entièrement en local ?",
      "answer": "C’est possible. Selon la [FAQ](https://github.com/Fosowl/agenticSeek#faq), avec Ollama, LM Studio ou un autre serveur local, les modèles de langage et de parole tournent sur votre machine ; les API cloud sont facultatives.",
      "bullets": [
        "Installation Docker avec interface web et ligne de commande.",
        "Navigue avec un Chrome automatisé et cherche via SearxNG.",
        "Projet parallèle encore jeune, sans version publiée."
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
      "label": "Avant d’installer AgenticSeek",
      "anchor": "before-you-install"
    },
    {
      "label": "Qu’est-ce que AgenticSeek ?",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "Obtenir",
      "anchor": "get-it"
    },
    {
      "label": "Fonctions décrites dans la documentation",
      "anchor": "key-features"
    },
    {
      "label": "Flux de données et autorisations",
      "anchor": "privacy"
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
          "text": "AgenticSeek est un agent sous GPL-3.0 pour la navigation web et le code, utilisable avec des modèles locaux."
        },
        {
          "type": "plain-terms",
          "text": "Vous le lancez avec Docker, reliez un serveur de modèles comme Ollama et lui donnez une tâche dans le navigateur."
        }
      ],
      "items": [
        "Les dernières modifications de code ont été fusionnées le 20 décembre 2026, suivies de mises à jour de documentation le 24 décembre 2026 ; aucun avertissement d’abandon. Aucune version numérotée n’est publiée.",
        "Licence : [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) ; aucune offre payante trouvée.",
        "Matériel : le [tableau du projet](https://github.com/Fosowl/agenticSeek#faq) conseille 24 Go de VRAM ou plus (modèles 32B) pour la plupart des tâches.",
        "Prérequis : Git, Python 3.10, Docker et un serveur de modèles local."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Fondé uniquement sur les sources du projet. PromptQuorum n’a ni installé, ni exécuté, ni mesuré AgenticSeek ; les chiffres matériels viennent du projet."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Avant d’installer AgenticSeek",
      "content": "**Lisez le tableau matériel et la section sécurité avant de commencer.**",
      "items": [
        "D’après le [tableau matériel](https://github.com/Fosowl/agenticSeek#faq) : 7B sur 8 Go de VRAM déconseillé, 14B sur 12 Go utilisable pour des tâches simples, 32B sur 24 Go ou plus pour la plupart, 70B sur 48 Go ou plus pour les usages avancés.",
        "Le code de l’agent peut lire et écrire tout le dossier de travail choisi et utiliser le réseau ; le [modèle de sécurité](https://github.com/Fosowl/agenticSeek#security-model) décrit le mode sûr comme un filtre « best effort », pas un bac à sable.",
        "La [configuration locale](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine) demande qu’Ollama écoute sur `0.0.0.0` pour l’interface web Docker, ce qui peut l’exposer au réseau ; limitez-le par un pare-feu.",
        "Laissez `import_user_profile` désactivé sauf choix réfléchi : selon les [notes de configuration](https://github.com/Fosowl/agenticSeek#config), il donne à l’agent vos sessions de navigateur connectées."
      ],
      "note": "Consulté le 25 décembre 2026 ; rien de cela n’a été testé par PromptQuorum."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "Qu’est-ce que AgenticSeek ?",
      "content": [
        "**AgenticSeek confie chaque demande à un agent spécialisé : discussion, code, navigation ou planification.** Son auteur le présente comme une alternative locale à Manus.",
        "Né comme projet parallèle sans feuille de route ni financement, il est tenu par son auteur et deux mainteneurs bénévoles ; le README qualifie le routage entre agents de prototype précoce."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Obtenir",
      "content": [
        "**Pas d’installateur : vous clonez le dépôt puis démarrez les services Docker.**"
      ],
      "columns": [
        "Option",
        "Accès"
      ],
      "rows": [
        {
          "Option": "Tous systèmes",
          "Accès": "`git clone https://github.com/Fosowl/agenticSeek.git`, puis réglez `.env` et `config.ini`"
        },
        {
          "Option": "macOS, Linux (web)",
          "Accès": "`./start_services.sh full`"
        },
        {
          "Option": "Windows (web)",
          "Accès": "`start start_services.cmd full`"
        },
        {
          "Option": "Ligne de commande",
          "Accès": "[Mode CLI](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "Option": "Site web",
          "Accès": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "Option": "Politique de confidentialité",
          "Accès": "Aucune trouvée sur le site ni dans le dépôt"
        },
        {
          "Option": "Code source",
          "Accès": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek), GPL-3.0"
        }
      ],
      "note": "Au premier démarrage, le téléchargement des images Docker peut prendre jusqu’à 30 minutes selon le README."
    },
    "features": {
      "id": "key-features",
      "title": "Fonctions décrites dans la documentation",
      "content": [
        "**Chaque point vient de la documentation du projet ; aucun n’a été testé.**"
      ],
      "items": [
        "**Navigation web.** Recherche, lit des pages et remplit des formulaires ; ce dernier point est expérimental.",
        "**Code.** Écrit et exécute du Python, C, Go, Java et plus.",
        "**Planification.** Répartit les grosses tâches entre plusieurs agents.",
        "**Choix du modèle.** Ollama, LM Studio, serveurs compatibles OpenAI ou API cloud.",
        "**Voix.** Annoncée « en cours » ; la saisie vocale marche en CLI, en anglais seulement."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flux de données et autorisations",
      "content": [
        "**Avec un modèle local, prompts et fichiers sont traités sur votre machine, mais les tâches web envoient toujours recherches et requêtes sur Internet.** Avec une API cloud, ce que lit l’agent part aussi chez ce fournisseur.",
        "Le [modèle de sécurité](https://github.com/Fosowl/agenticSeek#security-model) décrit un jeton pour le backend, un accès limité à localhost par défaut et, sous Docker, un code d’agent exécuté par un utilisateur non privilégié sans les secrets."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Ce sont les déclarations du projet. PromptQuorum n’a inspecté ni le code ni le trafic réseau."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Ce que nous n’avons pas pu vérifier",
      "items": [
        "**Taux de réussite.** Aucune tâche n’a été exécutée.",
        "**Promesse de confidentialité.** La mention « 100 % privé » n’a pas été vérifiée sur le trafic.",
        "**Avenir.** Le projet déclare ne pas avoir de feuille de route."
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
          "Application": "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / MIT",
          "Différence principale": "Cadre d’agents avec interface web et plugins sous licence MIT"
        },
        {
          "Application": "[Open Interpreter](/fr/power-local-llm/open-interpreter-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / Apache 2.0",
          "Différence principale": "Exécute du code sur votre ordinateur depuis le terminal"
        },
        {
          "Application": "[OpenHands](/fr/power-local-llm/openhands-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / MIT",
          "Différence principale": "Agent d’ingénierie logicielle avec son espace de travail"
        }
      ],
      "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun n’a été testé en comparaison directe."
    },
    "faq": {
      "id": "faq",
      "title": "Questions fréquentes",
      "faqs": [
        {
          "q": "AgenticSeek est-il gratuit ?",
          "a": "Oui, logiciel GPL-3.0. Vous ne payez que si vous choisissez une API cloud payante ou des services annexes."
        },
        {
          "q": "Quel GPU faut-il ?",
          "a": "Le projet indique 12 Go de VRAM pour des tâches simples en 14B et 24 Go ou plus pour la plupart des tâches en 32B."
        },
        {
          "q": "Y a-t-il des versions publiées ?",
          "a": "Aucune version numérotée n’était listée le 25 décembre 2026 ; on utilise la branche principale."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "AgenticSeek mérite un essai si vous avez un GPU de classe 24 Go, connaissez Docker et voulez un agent hébergé chez vous. Sur des cartes plus petites, le projet lui-même annonce des limites. PromptQuorum ne l’a pas testé."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — site du projet, consulté le 25 décembre 2026.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — installation, fournisseurs et limites, consulté le 25 décembre 2026.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — tableau matériel, consulté le 25 décembre 2026.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — déclarations de sécurité, consulté le 25 décembre 2026.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — texte de la licence, consulté le 25 décembre 2026.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — historique des commits, consulté le 25 décembre 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "À lire aussi",
      "items": [
        "[Agent Zero Review](/fr/power-local-llm/agent-zero-review) — un cadre d’agents sous licence MIT.",
        "[Open Interpreter Review](/fr/power-local-llm/open-interpreter-review) — un agent qui exécute du code depuis le terminal.",
        "[OpenHands Review](/fr/power-local-llm/openhands-review) — un agent open source d’ingénierie logicielle.",
        "[Annuaire des logiciels LLM locaux](/fr/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek: revisa tu tarjeta gráfica antes de instalar",
  "seoTitle": "AgenticSeek: revisa tu GPU antes de instalar nada",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html) es un agente gratuito con licencia GPL-3.0 que navega por la web, escribe código y planifica tareas con un modelo en tu propio equipo. Esta reseña se basa en el sitio, el README y el [repositorio](https://github.com/Fosowl/agenticSeek), leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado AgenticSeek.",
  "metaDescription": "AgenticSeek es un agente local para web y código. Su propia tabla pide 24 GB de VRAM para la mayoría de tareas. Instalación con Docker y límites.",
  "twitterDescription": "AgenticSeek: una alternativa local a Manus. Mira la tabla de GPU antes de instalarlo.",
  "audience": "Usuarios con una buena GPU que quieren un agente de navegación y programación en su equipo.",
  "readTime": "6 min de lectura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek español",
  "targetKeywords": [
    "agenticseek español",
    "agenticseek reseña",
    "agentic seek",
    "agenticseek requisitos",
    "agenticseek ollama",
    "alternativa local a manus",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek es un agente que ejecutas tú: busca y navega por la web, escribe y ejecuta código y divide las tareas grandes, con un modelo que alojas.** **Comprueba antes la memoria gráfica: según el proyecto, un modelo 14B en 12 GB solo sirve para tareas simples, y apunta a 24 GB o más para la mayoría.**",
  "quickAnswerTop": {
    "es": {
      "question": "¿AgenticSeek funciona totalmente en local?",
      "answer": "Puede. Según las [preguntas frecuentes](https://github.com/Fosowl/agenticSeek#faq), con Ollama, LM Studio u otro servidor local los modelos de lenguaje y voz corren en tu equipo; las APIs en la nube son opcionales.",
      "bullets": [
        "Instalación con Docker, interfaz web y línea de comandos.",
        "Navega con un Chrome automatizado y busca con SearxNG.",
        "Proyecto paralelo en fase temprana y sin versiones publicadas."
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
      "label": "Antes de instalar AgenticSeek",
      "anchor": "before-you-install"
    },
    {
      "label": "¿Qué es AgenticSeek?",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "Cómo conseguirlo",
      "anchor": "get-it"
    },
    {
      "label": "Funciones según la documentación",
      "anchor": "key-features"
    },
    {
      "label": "Flujo de datos y permisos",
      "anchor": "privacy"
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
          "text": "AgenticSeek es un agente GPL-3.0 para navegar y programar que funciona con modelos locales."
        },
        {
          "type": "plain-terms",
          "text": "Lo arrancas con Docker, conectas un servidor de modelos como Ollama y le das una tarea en el navegador."
        }
      ],
      "items": [
        "Los últimos cambios de código se fusionaron el 20 de diciembre de 2026 y hubo cambios de documentación el 24 de diciembre de 2026; no hay aviso de abandono. No hay versiones numeradas.",
        "Licencia: [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE); no se halló plan de pago.",
        "Hardware: la [tabla del proyecto](https://github.com/Fosowl/agenticSeek#faq) aconseja 24 GB de VRAM o más (modelos 32B) para la mayoría de tareas.",
        "Requisitos: Git, Python 3.10, Docker y un servidor de modelos local."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basado solo en fuentes del proyecto. PromptQuorum no ha instalado, ejecutado ni medido AgenticSeek; las cifras de hardware son del proyecto."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar AgenticSeek",
      "content": "**Lee la tabla de hardware y el apartado de seguridad antes de empezar.**",
      "items": [
        "Según la [tabla de hardware](https://github.com/Fosowl/agenticSeek#faq): 7B en 8 GB de VRAM no se recomienda, 14B en 12 GB sirve para tareas simples, 32B en 24 GB o más para la mayoría y 70B en 48 GB o más para usos avanzados.",
        "El código del agente puede leer y escribir todo en la carpeta de trabajo elegida y usar la red; el [modelo de seguridad](https://github.com/Fosowl/agenticSeek#security-model) llama al modo seguro un filtro «best effort», no un entorno aislado.",
        "La [configuración local](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine) pide que Ollama escuche en `0.0.0.0` para la interfaz web en Docker, lo que puede exponerlo en tu red; limítalo con un cortafuegos.",
        "Deja `import_user_profile` desactivado salvo que lo quieras: según las [notas de configuración](https://github.com/Fosowl/agenticSeek#config), entrega al agente tus sesiones abiertas del navegador."
      ],
      "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha probado nada de esto."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "¿Qué es AgenticSeek?",
      "content": [
        "**AgenticSeek envía cada petición a un agente especializado en conversación, código, navegación o planificación.** Su autor lo presenta como alternativa local a Manus.",
        "Empezó como proyecto paralelo sin hoja de ruta ni financiación, llevado por su autor y dos mantenedores voluntarios; el README llama prototipo temprano al reparto entre agentes."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Cómo conseguirlo",
      "content": [
        "**No hay instalador: clonas el repositorio y arrancas los servicios de Docker.**"
      ],
      "columns": [
        "Opción",
        "Cómo obtenerlo"
      ],
      "rows": [
        {
          "Opción": "Todos los sistemas",
          "Cómo obtenerlo": "`git clone https://github.com/Fosowl/agenticSeek.git`, luego ajusta `.env` y `config.ini`"
        },
        {
          "Opción": "macOS, Linux (web)",
          "Cómo obtenerlo": "`./start_services.sh full`"
        },
        {
          "Opción": "Windows (web)",
          "Cómo obtenerlo": "`start start_services.cmd full`"
        },
        {
          "Opción": "Línea de comandos",
          "Cómo obtenerlo": "[Modo CLI](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "Opción": "Sitio web",
          "Cómo obtenerlo": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "Opción": "Política de privacidad",
          "Cómo obtenerlo": "No se halló en el sitio ni en el repositorio"
        },
        {
          "Opción": "Código fuente",
          "Cómo obtenerlo": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek), GPL-3.0"
        }
      ],
      "note": "El primer arranque descarga las imágenes de Docker y, según el README, puede tardar hasta 30 minutos."
    },
    "features": {
      "id": "key-features",
      "title": "Funciones según la documentación",
      "content": [
        "**Cada punto procede de la documentación del proyecto; ninguno se ha probado.**"
      ],
      "items": [
        "**Navegación web.** Busca, lee páginas y rellena formularios; esto último es experimental.",
        "**Código.** Escribe y ejecuta Python, C, Go, Java y más.",
        "**Planificación.** Reparte tareas grandes entre varios agentes.",
        "**Elección de modelo.** Ollama, LM Studio, servidores compatibles con OpenAI o APIs en la nube.",
        "**Voz.** Figura como «en desarrollo»; la voz funciona en CLI y solo en inglés."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flujo de datos y permisos",
      "content": [
        "**Con un modelo local, los prompts y archivos se procesan en tu equipo, pero las tareas web siguen enviando búsquedas y peticiones a internet.** Con una API en la nube, lo que lee el agente también llega a ese proveedor.",
        "El [modelo de seguridad](https://github.com/Fosowl/agenticSeek#security-model) describe un token para el backend, acceso limitado a localhost por defecto y, en Docker, código del agente ejecutado por un usuario sin privilegios y sin secretos."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Son declaraciones del proyecto. PromptQuorum no ha inspeccionado el código ni el tráfico de red."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Lo que no pudimos verificar",
      "items": [
        "**Éxito en tareas.** No se ejecutó ninguna.",
        "**Promesa de privacidad.** El «100 % privado» no se comprobó con el tráfico de red.",
        "**Futuro.** El proyecto declara que no tiene hoja de ruta."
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
          "App": "[Agent Zero](/es/power-local-llm/agent-zero-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / MIT",
          "Diferencia clave": "Entorno de agentes con interfaz web y plugins, licencia MIT"
        },
        {
          "App": "[Open Interpreter](/es/power-local-llm/open-interpreter-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / Apache 2.0",
          "Diferencia clave": "Ejecuta código en tu ordenador desde el terminal"
        },
        {
          "App": "[OpenHands](/es/power-local-llm/openhands-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / MIT",
          "Diferencia clave": "Agente de ingeniería de software con su propio espacio"
        }
      ],
      "note": "Comprueba licencia y plataformas en la página de cada proyecto; ninguno se ha probado en paralelo."
    },
    "faq": {
      "id": "faq",
      "title": "Preguntas frecuentes",
      "faqs": [
        {
          "q": "¿AgenticSeek es gratis?",
          "a": "Sí, es software GPL-3.0. Solo pagas si eliges una API en la nube de pago u otros servicios."
        },
        {
          "q": "¿Qué GPU necesito?",
          "a": "El proyecto indica 12 GB de VRAM para tareas simples con 14B y 24 GB o más para la mayoría con 32B."
        },
        {
          "q": "¿Tiene versiones publicadas?",
          "a": "El 25 de diciembre de 2026 no había versiones numeradas; se usa la rama principal."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredicto",
      "content": "AgenticSeek merece una mirada si tienes una GPU de 24 GB, manejas Docker y quieres un agente propio. En tarjetas más pequeñas, el mismo proyecto anticipa límites. PromptQuorum no lo ha probado."
    },
    "sources": {
      "id": "sources",
      "title": "Fuentes",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — sitio del proyecto, leído el 25 de diciembre de 2026.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — instalación, proveedores y límites, leído el 25 de diciembre de 2026.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — tabla de hardware, leído el 25 de diciembre de 2026.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — declaraciones de seguridad, leído el 25 de diciembre de 2026.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — texto de la licencia, leído el 25 de diciembre de 2026.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — historial de commits, leído el 25 de diciembre de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Lecturas relacionadas",
      "items": [
        "[Agent Zero Review](/es/power-local-llm/agent-zero-review) — un entorno de agentes con licencia MIT.",
        "[Open Interpreter Review](/es/power-local-llm/open-interpreter-review) — un agente que ejecuta código desde el terminal.",
        "[OpenHands Review](/es/power-local-llm/openhands-review) — un agente abierto de ingeniería de software.",
        "[Directorio de software LLM local](/es/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek: confira sua placa de vídeo antes de instalar",
  "seoTitle": "AgenticSeek: confira sua GPU antes de instalar tudo",
  "intro": "O [AgenticSeek](https://fosowl.github.io/agenticSeek.html) é um agente gratuito sob GPL-3.0 que navega na web, escreve código e planeja tarefas com um modelo no seu próprio hardware. Esta análise se baseia no site, no README e no [repositório](https://github.com/Fosowl/agenticSeek), lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o AgenticSeek.",
  "metaDescription": "O AgenticSeek é um agente local para web e código. A própria tabela pede 24 GB de VRAM para a maioria das tarefas. Instalação com Docker e limites.",
  "twitterDescription": "AgenticSeek: uma alternativa local ao Manus. Veja a tabela de GPU antes de instalar.",
  "audience": "Usuários com uma boa GPU que querem um agente de navegação e programação no próprio computador.",
  "readTime": "6 min de leitura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek português",
  "targetKeywords": [
    "agenticseek português",
    "agenticseek análise",
    "agentic seek",
    "agenticseek requisitos",
    "agenticseek ollama",
    "alternativa local ao manus",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**O AgenticSeek é um agente que você mesmo roda: pesquisa e navega na web, escreve e executa código e divide tarefas grandes, com um modelo hospedado por você.** **Confira antes a memória de vídeo: segundo o projeto, um modelo 14B em 12 GB só serve para tarefas simples, e ele aponta 24 GB ou mais para a maioria.**",
  "quickAnswerTop": {
    "pt": {
      "question": "O AgenticSeek funciona totalmente local?",
      "answer": "Pode. Segundo o [FAQ](https://github.com/Fosowl/agenticSeek#faq), com Ollama, LM Studio ou outro servidor local, os modelos de linguagem e de voz rodam na sua máquina; APIs na nuvem são opcionais.",
      "bullets": [
        "Instalação com Docker, interface web e linha de comando.",
        "Navega com um Chrome automatizado e pesquisa via SearxNG.",
        "Projeto paralelo em fase inicial, sem versões publicadas."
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
      "label": "Antes de instalar o AgenticSeek",
      "anchor": "before-you-install"
    },
    {
      "label": "O que é o AgenticSeek?",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "Como obter",
      "anchor": "get-it"
    },
    {
      "label": "Recursos segundo a documentação",
      "anchor": "key-features"
    },
    {
      "label": "Fluxo de dados e permissões",
      "anchor": "privacy"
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
          "text": "O AgenticSeek é um agente GPL-3.0 para navegar e programar que funciona com modelos locais."
        },
        {
          "type": "plain-terms",
          "text": "Você o inicia com Docker, conecta um servidor de modelos como o Ollama e passa uma tarefa no navegador."
        }
      ],
      "items": [
        "As últimas mudanças de código foram incorporadas em 20 de dezembro de 2026 e houve ajustes de documentação em 24 de dezembro de 2026; sem alerta de abandono. Não há versões numeradas.",
        "Licença: [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE); nenhum plano pago encontrado.",
        "Hardware: a [tabela do projeto](https://github.com/Fosowl/agenticSeek#faq) recomenda 24 GB de VRAM ou mais (modelos 32B) para a maioria das tarefas.",
        "Requisitos: Git, Python 3.10, Docker e um servidor de modelos local."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Baseado apenas nas fontes do projeto. O PromptQuorum não instalou, executou nem mediu o AgenticSeek; os números de hardware são do projeto."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar o AgenticSeek",
      "content": "**Leia a tabela de hardware e a seção de segurança antes de começar.**",
      "items": [
        "Pela [tabela de hardware](https://github.com/Fosowl/agenticSeek#faq): 7B em 8 GB de VRAM não é recomendado, 14B em 12 GB serve para tarefas simples, 32B em 24 GB ou mais para a maioria e 70B em 48 GB ou mais para uso avançado.",
        "O código do agente pode ler e gravar tudo na pasta de trabalho escolhida e usar a rede; o [modelo de segurança](https://github.com/Fosowl/agenticSeek#security-model) chama o modo seguro de filtro \"best effort\", não um sandbox.",
        "A [configuração local](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine) pede que o Ollama escute em `0.0.0.0` para a interface web no Docker, o que pode expô-lo na rede; limite com um firewall.",
        "Deixe `import_user_profile` desligado, a menos que queira: segundo as [notas de configuração](https://github.com/Fosowl/agenticSeek#config), ele entrega ao agente suas sessões logadas do navegador."
      ],
      "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não testou nada disso."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "O que é o AgenticSeek?",
      "content": [
        "**O AgenticSeek encaminha cada pedido a um agente especializado em conversa, código, navegação ou planejamento.** O autor o apresenta como alternativa local ao Manus.",
        "Começou como projeto paralelo sem roteiro nem financiamento, mantido pelo autor e dois voluntários; o README chama o roteamento de agentes de protótipo inicial."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Como obter",
      "content": [
        "**Não há instalador: você clona o repositório e inicia os serviços do Docker.**"
      ],
      "columns": [
        "Opção",
        "Como obter"
      ],
      "rows": [
        {
          "Opção": "Todos os sistemas",
          "Como obter": "`git clone https://github.com/Fosowl/agenticSeek.git`, depois ajuste `.env` e `config.ini`"
        },
        {
          "Opção": "macOS, Linux (web)",
          "Como obter": "`./start_services.sh full`"
        },
        {
          "Opção": "Windows (web)",
          "Como obter": "`start start_services.cmd full`"
        },
        {
          "Opção": "Linha de comando",
          "Como obter": "[Modo CLI](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "Opção": "Site",
          "Como obter": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "Opção": "Política de privacidade",
          "Como obter": "Nenhuma encontrada no site nem no repositório"
        },
        {
          "Opção": "Código-fonte",
          "Como obter": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek), GPL-3.0"
        }
      ],
      "note": "A primeira inicialização baixa as imagens do Docker e, segundo o README, pode levar até 30 minutos."
    },
    "features": {
      "id": "key-features",
      "title": "Recursos segundo a documentação",
      "content": [
        "**Cada item vem da documentação do projeto; nenhum foi testado.**"
      ],
      "items": [
        "**Navegação web.** Pesquisa, lê páginas e preenche formulários; este último é experimental.",
        "**Código.** Escreve e executa Python, C, Go, Java e mais.",
        "**Planejamento.** Divide tarefas grandes entre vários agentes.",
        "**Escolha de modelo.** Ollama, LM Studio, servidores compatíveis com OpenAI ou APIs na nuvem.",
        "**Voz.** Listada como \"em andamento\"; a fala funciona na CLI e só em inglês."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Fluxo de dados e permissões",
      "content": [
        "**Com modelo local, prompts e arquivos são processados na sua máquina, mas tarefas web ainda enviam pesquisas e pedidos à internet.** Com uma API na nuvem, o que o agente lê também vai ao provedor.",
        "O [modelo de segurança](https://github.com/Fosowl/agenticSeek#security-model) descreve um token para o backend, acesso limitado ao localhost por padrão e, no Docker, código do agente rodando como usuário sem privilégios e sem segredos."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "São declarações do projeto. O PromptQuorum não inspecionou o código nem o tráfego de rede."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "O que não conseguimos verificar",
      "items": [
        "**Sucesso nas tarefas.** Nenhuma tarefa foi executada.",
        "**Promessa de privacidade.** O \"100% privado\" não foi conferido no tráfego de rede.",
        "**Futuro.** O projeto declara não ter roteiro."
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
        "Principal diferença"
      ],
      "rows": [
        {
          "App": "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / MIT",
          "Principal diferença": "Framework de agentes com interface web e plugins sob MIT"
        },
        {
          "App": "[Open Interpreter](/pt/power-local-llm/open-interpreter-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / Apache 2.0",
          "Principal diferença": "Executa código no seu computador pelo terminal"
        },
        {
          "App": "[OpenHands](/pt/power-local-llm/openhands-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / MIT",
          "Principal diferença": "Agente de engenharia de software com ambiente próprio"
        }
      ],
      "note": "Confira licença e plataformas na página de cada projeto; nenhum foi testado lado a lado."
    },
    "faq": {
      "id": "faq",
      "title": "Perguntas frequentes",
      "faqs": [
        {
          "q": "O AgenticSeek é gratuito?",
          "a": "Sim, é software GPL-3.0. Você só paga se escolher uma API paga na nuvem ou serviços extras."
        },
        {
          "q": "Que GPU preciso?",
          "a": "O projeto indica 12 GB de VRAM para tarefas simples com 14B e 24 GB ou mais para a maioria com 32B."
        },
        {
          "q": "Há versões publicadas?",
          "a": "Em 25 de dezembro de 2026 não havia versões numeradas; usa-se o branch principal."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredito",
      "content": "O AgenticSeek vale a pena se você tem uma GPU de 24 GB, conhece Docker e quer um agente próprio. Em placas menores, o próprio projeto prevê limites. O PromptQuorum não o testou."
    },
    "sources": {
      "id": "sources",
      "title": "Fontes",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — site do projeto, lido em 25 de dezembro de 2026.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — instalação, provedores e limites, lido em 25 de dezembro de 2026.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — tabela de hardware, lido em 25 de dezembro de 2026.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — declarações de segurança, lido em 25 de dezembro de 2026.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — texto da licença, lido em 25 de dezembro de 2026.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — histórico de commits, lido em 25 de dezembro de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Leituras relacionadas",
      "items": [
        "[Agent Zero Review](/pt/power-local-llm/agent-zero-review) — um framework de agentes sob MIT.",
        "[Open Interpreter Review](/pt/power-local-llm/open-interpreter-review) — um agente que executa código pelo terminal.",
        "[OpenHands Review](/pt/power-local-llm/openhands-review) — um agente aberto de engenharia de software.",
        "[Diretório de software LLM local](/pt/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeekレビュー:導入前にGPUを確認",
  "seoTitle": "AgenticSeekレビュー:導入前にGPUのメモリを確認",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html)は、自分の機器上のモデルでウェブ閲覧、コード作成、タスク計画を行うGPL-3.0の無料エージェントです。公式サイト、README、[リポジトリ](https://github.com/Fosowl/agenticSeek)を2026年12月25日に確認してまとめました。PromptQuorumはインストールもテストもしていません。",
  "metaDescription": "AgenticSeekはウェブ操作とコード作成を行うローカルエージェントです。公式の表は多くの作業に24GB以上のVRAMを推奨。Docker導入と注意点を解説します。",
  "twitterDescription": "AgenticSeek:Manusのローカル代替。インストール前にGPUの表を確認してください。",
  "audience": "十分なGPUを持ち、閲覧とコーディングを行うエージェントを自分の機器で動かしたい人。",
  "readTime": "6分で読める",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek 使い方",
  "targetKeywords": [
    "agenticseek 使い方",
    "agenticseek レビュー",
    "agentic seek",
    "agenticseek 必要スペック",
    "agenticseek ollama",
    "manus ローカル代替",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeekは、自分でホストするモデルを使い、ウェブの検索と閲覧、コードの作成と実行、大きな作業の分割を行う自己運用型エージェントです。** **まずグラフィックメモリを確認してください。公式の説明では12GBの14Bモデルは簡単な作業向けで、多くの作業には24GB以上が目安です。**",
  "quickAnswerTop": {
    "ja": {
      "question": "AgenticSeekは完全にローカルで動きますか?",
      "answer": "可能です。[FAQ](https://github.com/Fosowl/agenticSeek#faq)によると、Ollama、LM Studioなどのローカルサーバーを使えば言語モデルと音声モデルは手元で動き、クラウドAPIは任意です。",
      "bullets": [
        "Dockerで構築し、ウェブ画面とCLIを利用。",
        "自動操作のChromeで閲覧し、SearxNGで検索。",
        "初期段階の個人発プロジェクトで、版番号付きリリースはなし。"
      ],
      "updatedDate": "2026-12"
    }
  },
  "toc": [
    {
      "label": "簡単な回答",
      "anchor": "quick-answer"
    },
    {
      "label": "AgenticSeekを導入する前に",
      "anchor": "before-you-install"
    },
    {
      "label": "AgenticSeekとは",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "入手方法",
      "anchor": "get-it"
    },
    {
      "label": "公式ドキュメントに記載の機能",
      "anchor": "key-features"
    },
    {
      "label": "データの流れと権限",
      "anchor": "privacy"
    },
    {
      "label": "確認できなかった点",
      "anchor": "who-should-not-use"
    },
    {
      "label": "競合と代替候補",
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
          "text": "AgenticSeekは、ローカルモデルで動くウェブ閲覧とコーディング向けのGPL-3.0エージェントです。"
        },
        {
          "type": "plain-terms",
          "text": "Dockerで起動し、Ollamaなどのモデルサーバーをつないで、ブラウザーの画面で作業を頼みます。"
        }
      ],
      "items": [
        "直近のコード変更は2026年12月20日に取り込まれ、12月24日に文書の更新があり、更新停止の警告はありません。版番号付きリリースはありません。",
        "ライセンスは[GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE)で、有料プランは見つかりません。",
        "必要環境:[公式の表](https://github.com/Fosowl/agenticSeek#faq)は多くの作業に24GB以上のVRAM(32Bモデル)を勧めています。",
        "準備:Git、Python 3.10、Docker、ローカルのモデルサーバー。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "公式資料のみに基づきます。PromptQuorumはインストール、実行、計測をしておらず、ハードウェアの数値は開発元のものです。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "AgenticSeekを導入する前に",
      "content": "**始める前にハードウェアの表とセキュリティの項を読んでください。**",
      "items": [
        "[ハードウェアの表](https://github.com/Fosowl/agenticSeek#faq)では、8GBの7Bは非推奨、12GBの14Bは簡単な作業向け、24GB以上の32Bは多くの作業に対応、高度な用途は48GB以上の70Bが推奨です。",
        "エージェントのコードは指定した作業フォルダー内のすべてを読み書きでき、ネットワークも使えます。[セキュリティの説明](https://github.com/Fosowl/agenticSeek#security-model)はセーフモードをサンドボックスではなく簡易フィルターとしています。",
        "[ローカル設定](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine)ではDockerのウェブ画面向けにOllamaを`0.0.0.0`で待ち受けさせます。ネットワークに公開され得るため、ファイアウォールで制限してください。",
        "意図がなければ`import_user_profile`は無効のままに。[設定の説明](https://github.com/Fosowl/agenticSeek#config)によると、ログイン中のブラウザーの状態がエージェントに渡ります。"
      ],
      "note": "2026年12月25日に確認。PromptQuorumはテストしていません。"
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "AgenticSeekとは",
      "content": [
        "**AgenticSeekは依頼ごとに、会話、コーディング、閲覧、計画の専門エージェントへ振り分けます。** 開発者はManusのローカル代替と位置づけています。",
        "ロードマップも資金もない個人の副業的な企画として始まり、作者と2人の有志が保守しています。READMEは振り分け機能を初期の試作と説明しています。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "入手方法",
      "content": [
        "**インストーラーはなく、リポジトリを複製してDockerのサービスを起動します。**"
      ],
      "columns": [
        "項目",
        "入手先"
      ],
      "rows": [
        {
          "項目": "全OS",
          "入手先": "`git clone https://github.com/Fosowl/agenticSeek.git`の後、`.env`と`config.ini`を編集"
        },
        {
          "項目": "macOS、Linux(ウェブ)",
          "入手先": "`./start_services.sh full`"
        },
        {
          "項目": "Windows(ウェブ)",
          "入手先": "`start start_services.cmd full`"
        },
        {
          "項目": "コマンドライン",
          "入手先": "[CLIモード](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "項目": "公式サイト",
          "入手先": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "項目": "プライバシーポリシー",
          "入手先": "サイトにもリポジトリにも見つかりません"
        },
        {
          "項目": "ソースコード",
          "入手先": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek)、GPL-3.0"
        }
      ],
      "note": "READMEによると、初回起動はDockerイメージの取得に最大30分かかります。"
    },
    "features": {
      "id": "key-features",
      "title": "公式ドキュメントに記載の機能",
      "content": [
        "**以下はすべて公式ドキュメントの記載で、テストはしていません。**"
      ],
      "items": [
        "**ウェブ閲覧。** 検索、読解、フォーム入力。入力は実験的機能です。",
        "**コーディング。** Python、C、Go、Javaなどを書いて実行。",
        "**タスク計画。** 大きな作業を複数のエージェントに分担。",
        "**モデル選択。** Ollama、LM Studio、OpenAI互換サーバー、クラウドAPI。",
        "**音声。** 開発中とされ、音声入力はCLIのみで英語だけです。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "データの流れと権限",
      "content": [
        "**ローカルモデルならプロンプトとファイルは手元で処理されますが、ウェブの作業では検索やページ取得がインターネットに送られます。** クラウドAPIでは、読んだ内容も提供元に送られます。",
        "[セキュリティの説明](https://github.com/Fosowl/agenticSeek#security-model)によると、バックエンドはトークンで保護され、既定ではlocalhostのみ応答し、Dockerではコードは権限の低いユーザーで秘密情報を除いて実行されます。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "これらは開発元の説明です。PromptQuorumはコードも通信も調べていません。"
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "確認できなかった点",
      "items": [
        "**作業の成功度。** タスクは実行していません。",
        "**プライバシーの主張。** 「100%プライベート」は通信で確認していません。",
        "**今後の開発。** プロジェクトはロードマップがないとしています。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "競合と代替候補",
      "columns": [
        "アプリ",
        "対応OS",
        "価格 / ライセンス",
        "主な違い"
      ],
      "rows": [
        {
          "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / MIT",
          "主な違い": "ウェブ画面とプラグインを備えたMITライセンスのエージェント基盤"
        },
        {
          "アプリ": "[Open Interpreter](/ja/power-local-llm/open-interpreter-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / Apache 2.0",
          "主な違い": "ターミナルから手元のコンピューターでコードを実行"
        },
        {
          "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / MIT",
          "主な違い": "独自の作業環境を持つ開発エージェント"
        }
      ],
      "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
    },
    "faq": {
      "id": "faq",
      "title": "よくある質問",
      "faqs": [
        {
          "q": "AgenticSeekは無料ですか?",
          "a": "はい。GPL-3.0のソフトウェアで、有料のクラウドAPIや追加サービスを選ぶ場合のみ費用がかかります。"
        },
        {
          "q": "必要なGPUは?",
          "a": "公式の目安は、14Bで簡単な作業なら12GB、32Bで多くの作業なら24GB以上のVRAMです。"
        },
        {
          "q": "リリース版はありますか?",
          "a": "2026年12月25日時点で版番号付きリリースはなく、mainブランチを使います。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "結論",
      "content": "24GB級のGPUがあり、Dockerに慣れていて、自分で運用するエージェントがほしい人には検討の価値があります。小さいGPUでは公式の説明どおり制約が予想されます。PromptQuorumはテストしていません。"
    },
    "sources": {
      "id": "sources",
      "title": "出典",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — 公式サイト、2026年12月25日確認。",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — 導入、提供元、制限、2026年12月25日確認。",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — ハードウェア表、2026年12月25日確認。",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — セキュリティの記載、2026年12月25日確認。",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — ライセンス本文、2026年12月25日確認。",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — コミット履歴、2026年12月25日確認。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "関連記事",
      "items": [
        "[Agent Zero Review](/ja/power-local-llm/agent-zero-review) — MITライセンスのエージェント基盤。",
        "[Open Interpreter Review](/ja/power-local-llm/open-interpreter-review) — ターミナルからコードを実行するエージェント。",
        "[OpenHands Review](/ja/power-local-llm/openhands-review) — オープンソースの開発エージェント。",
        "[ローカルLLMソフトウェア一覧](/ja/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek 评测：安装前先看显卡显存",
  "seoTitle": "AgenticSeek 评测：安装前请先确认显卡显存",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html) 是一款 GPL-3.0 许可的免费智能体，用你自己硬件上的模型浏览网页、编写代码和规划任务。本文依据官网、README 和[代码仓库](https://github.com/Fosowl/agenticSeek)撰写，查阅日期为 2026年12月25日；PromptQuorum 未安装也未测试过 AgenticSeek。",
  "metaDescription": "AgenticSeek 是用于网页操作和编程的本地智能体。项目自己的硬件表建议多数任务使用 24GB 以上显存。本文说明 Docker 安装方式、隐私与局限。",
  "twitterDescription": "AgenticSeek：Manus 的本地替代方案。安装前请先看显卡要求表。",
  "audience": "拥有较强显卡、想在自己电脑上运行浏览与编程智能体的用户。",
  "readTime": "阅读约6分钟",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek",
  "targetKeywords": [
    "agenticseek",
    "agenticseek 评测",
    "agentic seek",
    "agenticseek 配置要求",
    "agenticseek ollama",
    "manus 本地替代",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek 是一款自行部署的智能体，使用你自己托管的模型搜索和浏览网页、编写并运行代码、拆分较大的任务。** **请先确认显存：按项目说法，12GB 显存跑 14B 模型只适合简单任务，多数任务需要 24GB 或更多。**",
  "quickAnswerTop": {
    "zh": {
      "question": "AgenticSeek 能完全在本地运行吗？",
      "answer": "可以做到。[常见问题](https://github.com/Fosowl/agenticSeek#faq)称，使用 Ollama、LM Studio 或其他本地服务器时，语言与语音模型都在本机运行；云端 API 为可选项。",
      "bullets": [
        "基于 Docker 部署，有网页界面和命令行。",
        "用自动化 Chrome 浏览，通过 SearxNG 搜索。",
        "早期业余项目，没有带版本号的发布。"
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
      "label": "安装 AgenticSeek 之前",
      "anchor": "before-you-install"
    },
    {
      "label": "AgenticSeek 是什么？",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "获取方式",
      "anchor": "get-it"
    },
    {
      "label": "官方文档列出的功能",
      "anchor": "key-features"
    },
    {
      "label": "数据流与权限",
      "anchor": "privacy"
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
          "text": "AgenticSeek 是一款可使用本地模型、用于网页浏览和编程的 GPL-3.0 智能体。"
        },
        {
          "type": "plain-terms",
          "text": "用 Docker 启动它，接上 Ollama 等模型服务器，然后在浏览器里交给它任务。"
        }
      ],
      "items": [
        "最近的代码改动于 2026年12月20日合并，12月24日又有文档更新，因此没有停更提醒。仓库没有带版本号的发布。",
        "许可证：[GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE)，未发现付费版本。",
        "硬件：[项目表格](https://github.com/Fosowl/agenticSeek#faq)建议多数任务使用 24GB 以上显存（32B 模型）。",
        "准备：Git、Python 3.10、Docker 和一个本地模型服务器。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "仅依据项目资料。PromptQuorum 未安装、运行或测量过 AgenticSeek；硬件数字来自项目方。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "安装 AgenticSeek 之前",
      "content": "**开始前请阅读硬件表和安全说明。**",
      "items": [
        "按[硬件表](https://github.com/Fosowl/agenticSeek#faq)：8GB 显存跑 7B 不推荐，12GB 跑 14B 可做简单任务，24GB 以上跑 32B 可完成多数任务，进阶用途建议 48GB 以上跑 70B。",
        "智能体运行的代码可读写你指定工作目录内的全部内容并访问网络；[安全说明](https://github.com/Fosowl/agenticSeek#security-model)称安全模式只是尽力而为的过滤器，并非沙箱。",
        "[本地部署步骤](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine)要求为 Docker 网页界面让 Ollama 监听 `0.0.0.0`，这可能使其暴露在局域网中，请用防火墙限制。",
        "除非确有需要，请保持 `import_user_profile` 关闭：[配置说明](https://github.com/Fosowl/agenticSeek#config)称开启后智能体会获得你浏览器中已登录的会话。"
      ],
      "note": "查阅于 2026年12月25日；以上内容 PromptQuorum 均未测试。"
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "AgenticSeek 是什么？",
      "content": [
        "**AgenticSeek 会把每个请求分派给聊天、编程、网页浏览或规划的专门智能体。** 开发者将其定位为 Manus 的本地替代方案。",
        "它起初是没有路线图和资金的业余项目，由作者和两位志愿维护者打理；README 称智能体分派功能仍是早期原型。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "获取方式",
      "content": [
        "**没有安装程序：需要克隆仓库并启动 Docker 服务。**"
      ],
      "columns": [
        "项目",
        "获取途径"
      ],
      "rows": [
        {
          "项目": "所有系统",
          "获取途径": "`git clone https://github.com/Fosowl/agenticSeek.git`，然后修改 `.env` 和 `config.ini`"
        },
        {
          "项目": "macOS、Linux（网页）",
          "获取途径": "`./start_services.sh full`"
        },
        {
          "项目": "Windows（网页）",
          "获取途径": "`start start_services.cmd full`"
        },
        {
          "项目": "命令行",
          "获取途径": "[CLI 模式](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "项目": "官网",
          "获取途径": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "项目": "隐私政策",
          "获取途径": "官网和仓库中均未找到"
        },
        {
          "项目": "源代码",
          "获取途径": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek)，GPL-3.0"
        }
      ],
      "note": "据 README，首次启动需下载 Docker 镜像，最长可能要 30 分钟。"
    },
    "features": {
      "id": "key-features",
      "title": "官方文档列出的功能",
      "content": [
        "**以下各项均来自项目文档，均未经测试。**"
      ],
      "items": [
        "**网页浏览。** 搜索、阅读页面、填写表单，其中表单填写仍属实验功能。",
        "**编程。** 编写并运行 Python、C、Go、Java 等。",
        "**任务规划。** 将大任务分给多个智能体。",
        "**模型选择。** Ollama、LM Studio、兼容 OpenAI 的服务器或云端 API。",
        "**语音。** 标注为开发中；语音输入仅限命令行且只支持英语。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "数据流与权限",
      "content": [
        "**使用本地模型时，提示和文件在本机处理，但网页任务仍会向互联网发送搜索和页面请求。** 使用云端 API 时，智能体读到的内容也会发给该服务商。",
        "[安全说明](https://github.com/Fosowl/agenticSeek#security-model)称后端需要令牌，默认只响应 localhost，在 Docker 中智能体代码以无特权用户运行且移除了密钥。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "以上是项目方说明。PromptQuorum 未检查代码或网络流量。"
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "我们无法核实的内容",
      "items": [
        "**任务成功率。** 我们没有运行任务。",
        "**隐私承诺。** 未用网络流量核实“100% 私密”的说法。",
        "**后续开发。** 项目称没有路线图。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "竞品与替代方案",
      "columns": [
        "应用",
        "平台",
        "价格 / 许可证",
        "主要区别"
      ],
      "rows": [
        {
          "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / MIT",
          "主要区别": "MIT 许可、带网页界面和插件的智能体框架"
        },
        {
          "应用": "[Open Interpreter](/zh/power-local-llm/open-interpreter-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / Apache 2.0",
          "主要区别": "在终端中让模型在本机运行代码"
        },
        {
          "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / MIT",
          "主要区别": "带独立工作区的软件工程智能体"
        }
      ],
      "note": "请在各项目页面核对许可证和平台；我们没有做过并排测试。"
    },
    "faq": {
      "id": "faq",
      "title": "常见问题",
      "faqs": [
        {
          "q": "AgenticSeek 免费吗？",
          "a": "是的，它是 GPL-3.0 软件；只有选用付费云端 API 或附加服务时才需付费。"
        },
        {
          "q": "需要什么显卡？",
          "a": "项目给出的参考是：14B 做简单任务需 12GB 显存，32B 完成多数任务需 24GB 以上。"
        },
        {
          "q": "有发布版本吗？",
          "a": "截至 2026年12月25日没有带版本号的发布，使用的是主分支。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "结论",
      "content": "如果你有 24GB 级别的显卡、熟悉 Docker，并想自己运行智能体，AgenticSeek 值得一看。显存较小时，按项目自己的说法会受限。PromptQuorum 未测试过它。"
    },
    "sources": {
      "id": "sources",
      "title": "来源",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — 项目官网，查阅于 2026年12月25日。",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — 安装、服务商与限制，查阅于 2026年12月25日。",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — 硬件表，查阅于 2026年12月25日。",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — 安全说明，查阅于 2026年12月25日。",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — 许可证正文，查阅于 2026年12月25日。",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — 提交历史，查阅于 2026年12月25日。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "相关阅读",
      "items": [
        "[Agent Zero Review](/zh/power-local-llm/agent-zero-review) — MIT 许可的智能体框架。",
        "[Open Interpreter Review](/zh/power-local-llm/open-interpreter-review) — 从终端运行代码的智能体。",
        "[OpenHands Review](/zh/power-local-llm/openhands-review) — 开源软件工程智能体。",
        "[本地 LLM 软件目录](/zh/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "مراجعة AgenticSeek: افحص بطاقة الرسوميات قبل التثبيت",
  "seoTitle": "مراجعة AgenticSeek: افحص بطاقة الرسوميات قبل البدء",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html) وكيل مجاني برخصة GPL-3.0 يتصفح الويب ويكتب الشيفرة ويخطط المهام بنموذج على عتادك. تستند هذه المراجعة إلى الموقع وملف README و[المستودع](https://github.com/Fosowl/agenticSeek) وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة AgenticSeek ولم تختبرها.",
  "metaDescription": "AgenticSeek وكيل محلي للتصفح والبرمجة. يوصي جدول المشروع بذاكرة رسوميات 24 جيجابايت لأغلب المهام. نشرح التثبيت عبر Docker والخصوصية والحدود.",
  "twitterDescription": "AgenticSeek: بديل محلي لـ Manus. راجع جدول بطاقات الرسوميات قبل تثبيته.",
  "audience": "أصحاب بطاقات الرسوميات القوية الذين يريدون وكيلًا للتصفح والبرمجة على أجهزتهم.",
  "readTime": "6 دقائق للقراءة",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek",
  "targetKeywords": [
    "agenticseek",
    "مراجعة agenticseek",
    "agentic seek",
    "متطلبات agenticseek",
    "agenticseek ollama",
    "بديل محلي لـ manus",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek وكيل تشغّله بنفسك: يبحث ويتصفح الويب ويكتب الشيفرة وينفّذها ويقسّم المهام الكبيرة، بنموذج تستضيفه أنت.** **افحص ذاكرة الرسوميات أولًا: بحسب المشروع لا يصلح نموذج 14B على 12 جيجابايت إلا للمهام البسيطة، ويشير إلى 24 جيجابايت أو أكثر لأغلب المهام.**",
  "quickAnswerTop": {
    "ar": {
      "question": "هل يعمل AgenticSeek محليًا بالكامل؟",
      "answer": "ممكن. تقول [الأسئلة الشائعة](https://github.com/Fosowl/agenticSeek#faq) إنه مع Ollama أو LM Studio أو خادم محلي آخر تعمل نماذج اللغة والصوت على جهازك، وواجهات السحابة اختيارية.",
      "bullets": [
        "إعداد عبر Docker بواجهة ويب وسطر أوامر.",
        "يتصفح عبر Chrome آلي ويبحث عبر SearxNG.",
        "مشروع جانبي في مرحلة مبكرة بلا إصدارات مرقّمة."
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
      "label": "قبل تثبيت AgenticSeek",
      "anchor": "before-you-install"
    },
    {
      "label": "ما هو AgenticSeek؟",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "طريقة الحصول عليه",
      "anchor": "get-it"
    },
    {
      "label": "الميزات بحسب توثيق المشروع",
      "anchor": "key-features"
    },
    {
      "label": "تدفق البيانات والأذونات",
      "anchor": "privacy"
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
      "label": "مقالات ذات صلة",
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
          "text": "AgenticSeek وكيل برخصة GPL-3.0 للتصفح والبرمجة يعمل مع نماذج محلية."
        },
        {
          "type": "plain-terms",
          "text": "تشغّله عبر Docker وتصله بخادم نماذج مثل Ollama ثم تعطيه مهمة في المتصفح."
        }
      ],
      "items": [
        "دُمجت آخر تغييرات الشيفرة في 20 ديسمبر 2026 وتلتها تحديثات للتوثيق في 24 ديسمبر 2026، فلا تحذير من توقف المشروع. ولا توجد إصدارات مرقّمة.",
        "الرخصة [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE)، ولم نجد خطة مدفوعة.",
        "العتاد: ينصح [جدول المشروع](https://github.com/Fosowl/agenticSeek#faq) بذاكرة رسوميات 24 جيجابايت أو أكثر (نماذج 32B) لأغلب المهام.",
        "المتطلبات: Git وPython 3.10 وDocker وخادم نماذج محلي."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "المعلومات من مصادر المشروع فقط. لم تثبّت PromptQuorum الأداة ولم تشغّلها أو تقِسها، وأرقام العتاد من المشروع."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "قبل تثبيت AgenticSeek",
      "content": "**اقرأ جدول العتاد وقسم الأمان قبل البدء.**",
      "items": [
        "بحسب [جدول العتاد](https://github.com/Fosowl/agenticSeek#faq): لا يُنصح بنموذج 7B على 8 جيجابايت، و14B على 12 جيجابايت يصلح للمهام البسيطة، و32B على 24 جيجابايت أو أكثر لأغلب المهام، و70B على 48 جيجابايت أو أكثر للاستخدام المتقدم.",
        "تستطيع شيفرة الوكيل قراءة كل ما في مجلد العمل الذي تحدده والكتابة فيه واستخدام الشبكة؛ ويصف [نموذج الأمان](https://github.com/Fosowl/agenticSeek#security-model) الوضع الآمن بأنه مرشّح اجتهادي لا بيئة معزولة.",
        "تطلب [خطوات الإعداد المحلي](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine) أن يستمع Ollama على `0.0.0.0` لواجهة الويب في Docker، ما قد يكشفه على شبكتك؛ قيّده بجدار ناري.",
        "أبقِ `import_user_profile` معطلًا إلا عن قصد: تقول [ملاحظات الإعداد](https://github.com/Fosowl/agenticSeek#config) إنه يمنح الوكيل جلسات متصفحك المسجّلة."
      ],
      "note": "قُرئت في 25 ديسمبر 2026؛ ولم تختبر PromptQuorum أيًا من ذلك."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "ما هو AgenticSeek؟",
      "content": [
        "**يوجّه AgenticSeek كل طلب إلى وكيل متخصص في المحادثة أو البرمجة أو التصفح أو التخطيط.** ويقدمه مطوّره بديلًا محليًا لـ Manus.",
        "بدأ مشروعًا جانبيًا بلا خارطة طريق ولا تمويل، يديره صاحبه مع اثنين من المتطوعين، ويصف README توجيه الوكلاء بأنه نموذج أولي مبكر."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "طريقة الحصول عليه",
      "content": [
        "**لا يوجد مثبّت: تستنسخ المستودع ثم تشغّل خدمات Docker.**"
      ],
      "columns": [
        "الخيار",
        "طريقة الحصول"
      ],
      "rows": [
        {
          "الخيار": "كل الأنظمة",
          "طريقة الحصول": "`git clone https://github.com/Fosowl/agenticSeek.git` ثم تعديل `.env` و`config.ini`"
        },
        {
          "الخيار": "macOS وLinux (ويب)",
          "طريقة الحصول": "`./start_services.sh full`"
        },
        {
          "الخيار": "Windows (ويب)",
          "طريقة الحصول": "`start start_services.cmd full`"
        },
        {
          "الخيار": "سطر الأوامر",
          "طريقة الحصول": "[وضع CLI](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "الخيار": "الموقع الرسمي",
          "طريقة الحصول": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "الخيار": "سياسة الخصوصية",
          "طريقة الحصول": "لم نجدها في الموقع ولا في المستودع"
        },
        {
          "الخيار": "الشيفرة المصدرية",
          "طريقة الحصول": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek)، GPL-3.0"
        }
      ],
      "note": "يقول README إن التشغيل الأول ينزّل صور Docker وقد يستغرق حتى 30 دقيقة."
    },
    "features": {
      "id": "key-features",
      "title": "الميزات بحسب توثيق المشروع",
      "content": [
        "**كل بند مأخوذ من توثيق المشروع، ولم يُختبر أي منها.**"
      ],
      "items": [
        "**تصفح الويب.** يبحث ويقرأ الصفحات ويملأ النماذج، وملء النماذج تجريبي.",
        "**البرمجة.** يكتب وينفّذ Python وC وGo وJava وغيرها.",
        "**تخطيط المهام.** يوزّع المهام الكبيرة على عدة وكلاء.",
        "**اختيار النموذج.** Ollama وLM Studio وخوادم متوافقة مع OpenAI أو واجهات سحابية.",
        "**الصوت.** مذكور بأنه قيد التطوير، والإدخال الصوتي في CLI وبالإنجليزية فقط."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "تدفق البيانات والأذونات",
      "content": [
        "**مع نموذج محلي تُعالج التعليمات والملفات على جهازك، لكن مهام الويب ترسل عمليات البحث وطلبات الصفحات إلى الإنترنت.** ومع واجهة سحابية يصل ما يقرؤه الوكيل إلى المزوّد أيضًا.",
        "يصف [نموذج الأمان](https://github.com/Fosowl/agenticSeek#security-model) رمز وصول للخلفية، وردًا على localhost فقط افتراضيًا، وتشغيل شيفرة الوكيل في Docker بمستخدم محدود الصلاحيات بعد إزالة الأسرار."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "هذه تصريحات المشروع. لم تفحص PromptQuorum الشيفرة ولا حركة الشبكة."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "ما لم نتمكن من التحقق منه",
      "items": [
        "**نجاح المهام.** لم تُنفَّذ أي مهمة.",
        "**وعد الخصوصية.** لم نتحقق من عبارة \"خاص 100%\" عبر حركة الشبكة.",
        "**مستقبل التطوير.** يقول المشروع إنه بلا خارطة طريق."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "المنافسون والبدائل",
      "columns": [
        "التطبيق",
        "المنصات",
        "السعر / الرخصة",
        "الفرق الرئيسي"
      ],
      "rows": [
        {
          "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / MIT",
          "الفرق الرئيسي": "إطار وكلاء بواجهة ويب وإضافات برخصة MIT"
        },
        {
          "التطبيق": "[Open Interpreter](/ar/power-local-llm/open-interpreter-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / Apache 2.0",
          "الفرق الرئيسي": "ينفّذ الشيفرة على حاسوبك من الطرفية"
        },
        {
          "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / MIT",
          "الفرق الرئيسي": "وكيل لهندسة البرمجيات ببيئة عمل خاصة"
        }
      ],
      "note": "تحقق من الرخصة والمنصات في صفحة كل مشروع؛ لم نختبر أيًا منها جنبًا إلى جنب."
    },
    "faq": {
      "id": "faq",
      "title": "الأسئلة الشائعة",
      "faqs": [
        {
          "q": "هل AgenticSeek مجاني؟",
          "a": "نعم، برنامج برخصة GPL-3.0. تدفع فقط إن اخترت واجهة سحابية مدفوعة أو خدمات إضافية."
        },
        {
          "q": "ما بطاقة الرسوميات المطلوبة؟",
          "a": "يذكر المشروع 12 جيجابايت للمهام البسيطة مع 14B، و24 جيجابايت أو أكثر لأغلب المهام مع 32B."
        },
        {
          "q": "هل توجد إصدارات منشورة؟",
          "a": "لم تكن هناك إصدارات مرقّمة في 25 ديسمبر 2026، ويُستخدم الفرع الرئيسي."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "الخلاصة",
      "content": "يستحق AgenticSeek التجربة إن كانت لديك بطاقة من فئة 24 جيجابايت وتعرف Docker وتريد وكيلًا تشغّله بنفسك. ومع البطاقات الأصغر يتوقع المشروع نفسه قيودًا. لم تختبره PromptQuorum."
    },
    "sources": {
      "id": "sources",
      "title": "المصادر",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — موقع المشروع، قُرئ في 25 ديسمبر 2026.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — الإعداد والمزوّدون والحدود، قُرئ في 25 ديسمبر 2026.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — جدول العتاد، قُرئ في 25 ديسمبر 2026.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — بيانات الأمان، قُرئ في 25 ديسمبر 2026.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — نص الرخصة، قُرئ في 25 ديسمبر 2026.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — سجل الإيداعات، قُرئ في 25 ديسمبر 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "مقالات ذات صلة",
      "items": [
        "[Agent Zero Review](/ar/power-local-llm/agent-zero-review) — إطار وكلاء برخصة MIT.",
        "[Open Interpreter Review](/ar/power-local-llm/open-interpreter-review) — وكيل ينفّذ الشيفرة من الطرفية.",
        "[OpenHands Review](/ar/power-local-llm/openhands-review) — وكيل مفتوح المصدر لهندسة البرمجيات.",
        "[دليل برمجيات LLM المحلية](/ar/directory)"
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
  "theme": "Local AI Agents & Tool Use",
  "title": "AgenticSeek 리뷰: 설치 전에 그래픽 메모리부터 확인",
  "seoTitle": "AgenticSeek 리뷰: 설치 전에 GPU 메모리 확인",
  "intro": "[AgenticSeek](https://fosowl.github.io/agenticSeek.html)는 내 하드웨어의 모델로 웹을 탐색하고 코드를 작성하며 작업을 계획하는 GPL-3.0 무료 에이전트입니다. 공식 사이트, README, [저장소](https://github.com/Fosowl/agenticSeek)를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
  "metaDescription": "AgenticSeek는 웹 작업과 코딩을 하는 로컬 에이전트입니다. 프로젝트 표는 대부분의 작업에 24GB 이상의 VRAM을 권합니다. Docker 설치와 한계를 정리했습니다.",
  "twitterDescription": "AgenticSeek: Manus의 로컬 대안. 설치 전에 GPU 표를 확인하세요.",
  "audience": "성능 좋은 GPU가 있고 브라우징·코딩 에이전트를 자기 컴퓨터에서 돌리려는 사용자.",
  "readTime": "6분 읽기",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "agenticseek",
  "targetKeywords": [
    "agenticseek",
    "agenticseek 리뷰",
    "agentic seek",
    "agenticseek 사양",
    "agenticseek ollama",
    "manus 로컬 대안",
    "agenticseek docker"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Mac",
    "Windows",
    "Linux"
  ],
  "leadAnswerBlock": "**AgenticSeek는 직접 호스팅한 모델로 웹을 검색·탐색하고 코드를 작성해 실행하며 큰 작업을 나누는 자체 운영 에이전트입니다.** **먼저 그래픽 메모리를 확인하십시오. 프로젝트 설명에 따르면 12GB의 14B 모델은 간단한 작업용이며, 대부분의 작업에는 24GB 이상을 제시합니다.**",
  "quickAnswerTop": {
    "ko": {
      "question": "AgenticSeek는 완전히 로컬에서 동작합니까?",
      "answer": "가능합니다. [FAQ](https://github.com/Fosowl/agenticSeek#faq)에 따르면 Ollama, LM Studio 등 로컬 서버를 쓰면 언어·음성 모델이 내 컴퓨터에서 실행되며 클라우드 API는 선택 사항입니다.",
      "bullets": [
        "Docker 기반 설치, 웹 화면과 CLI 제공.",
        "자동화된 Chrome으로 탐색하고 SearxNG로 검색.",
        "버전 릴리스가 없는 초기 단계의 개인 프로젝트."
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
      "label": "AgenticSeek 설치 전에",
      "anchor": "before-you-install"
    },
    {
      "label": "AgenticSeek란?",
      "anchor": "what-is-agenticseek"
    },
    {
      "label": "받는 방법",
      "anchor": "get-it"
    },
    {
      "label": "공식 문서에 나온 기능",
      "anchor": "key-features"
    },
    {
      "label": "데이터 흐름과 권한",
      "anchor": "privacy"
    },
    {
      "label": "확인하지 못한 사항",
      "anchor": "who-should-not-use"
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
          "text": "AgenticSeek는 로컬 모델로 동작하는 웹 탐색·코딩용 GPL-3.0 에이전트입니다."
        },
        {
          "type": "plain-terms",
          "text": "Docker로 실행하고 Ollama 같은 모델 서버를 연결한 뒤 브라우저 화면에서 작업을 맡깁니다."
        }
      ],
      "items": [
        "최근 코드 변경은 2026년 12월 20일 병합되었고 12월 24일 문서가 갱신되어 업데이트 중단 경고는 없습니다. 버전 릴리스는 없습니다.",
        "라이선스: [GPL-3.0](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE), 유료 요금제는 찾지 못했습니다.",
        "하드웨어: [프로젝트 표](https://github.com/Fosowl/agenticSeek#faq)는 대부분의 작업에 24GB 이상의 VRAM(32B 모델)을 권합니다.",
        "준비물: Git, Python 3.10, Docker, 로컬 모델 서버."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "프로젝트 자료만을 근거로 합니다. PromptQuorum은 설치, 실행, 측정하지 않았으며 하드웨어 수치는 개발자의 것입니다."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "AgenticSeek 설치 전에",
      "content": "**시작하기 전에 하드웨어 표와 보안 항목을 읽으십시오.**",
      "items": [
        "[하드웨어 표](https://github.com/Fosowl/agenticSeek#faq) 기준: 8GB의 7B는 비추천, 12GB의 14B는 간단한 작업용, 24GB 이상의 32B는 대부분의 작업용, 고급 용도에는 48GB 이상의 70B를 권합니다.",
        "에이전트 코드는 지정한 작업 폴더의 모든 내용을 읽고 쓸 수 있고 네트워크도 사용합니다. [보안 모델](https://github.com/Fosowl/agenticSeek#security-model)은 안전 모드를 샌드박스가 아닌 최선의 노력 수준 필터라고 설명합니다.",
        "[로컬 설정](https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine)은 Docker 웹 화면을 위해 Ollama가 `0.0.0.0`에서 대기하도록 안내합니다. 네트워크에 노출될 수 있으니 방화벽으로 제한하십시오.",
        "꼭 필요하지 않으면 `import_user_profile`은 끈 채로 두십시오. [설정 설명](https://github.com/Fosowl/agenticSeek#config)에 따르면 로그인된 브라우저 세션이 에이전트에 넘어갑니다."
      ],
      "note": "2026년 12월 25일 확인. PromptQuorum은 어느 것도 테스트하지 않았습니다."
    },
    "overview": {
      "id": "what-is-agenticseek",
      "title": "AgenticSeek란?",
      "content": [
        "**AgenticSeek는 요청마다 대화, 코딩, 웹 탐색, 계획을 맡는 전문 에이전트에 배분합니다.** 개발자는 Manus의 로컬 대안으로 소개합니다.",
        "로드맵과 자금 없이 시작한 사이드 프로젝트로, 작성자와 자원봉사 유지보수자 2명이 운영합니다. README는 에이전트 배분 기능을 초기 프로토타입이라고 설명합니다."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "받는 방법",
      "content": [
        "**설치 프로그램은 없으며 저장소를 복제해 Docker 서비스를 실행합니다.**"
      ],
      "columns": [
        "항목",
        "방법"
      ],
      "rows": [
        {
          "항목": "모든 OS",
          "방법": "`git clone https://github.com/Fosowl/agenticSeek.git` 후 `.env`와 `config.ini` 수정"
        },
        {
          "항목": "macOS, Linux (웹)",
          "방법": "`./start_services.sh full`"
        },
        {
          "항목": "Windows (웹)",
          "방법": "`start start_services.cmd full`"
        },
        {
          "항목": "명령줄",
          "방법": "[CLI 모드](https://github.com/Fosowl/agenticSeek#start-services-and-run)"
        },
        {
          "항목": "공식 웹사이트",
          "방법": "[fosowl.github.io/agenticSeek.html](https://fosowl.github.io/agenticSeek.html)"
        },
        {
          "항목": "개인정보 처리방침",
          "방법": "웹사이트와 저장소에서 찾지 못했습니다"
        },
        {
          "항목": "소스 코드",
          "방법": "[Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek), GPL-3.0"
        }
      ],
      "note": "README에 따르면 첫 실행 때 Docker 이미지를 내려받아 최대 30분이 걸릴 수 있습니다."
    },
    "features": {
      "id": "key-features",
      "title": "공식 문서에 나온 기능",
      "content": [
        "**아래 항목은 모두 프로젝트 문서의 내용이며 테스트하지 않았습니다.**"
      ],
      "items": [
        "**웹 탐색.** 검색, 페이지 읽기, 양식 입력. 양식 입력은 실험 기능입니다.",
        "**코딩.** Python, C, Go, Java 등을 작성해 실행합니다.",
        "**작업 계획.** 큰 작업을 여러 에이전트에 나눕니다.",
        "**모델 선택.** Ollama, LM Studio, OpenAI 호환 서버, 클라우드 API.",
        "**음성.** 개발 중으로 표시되며 음성 입력은 CLI에서 영어만 됩니다."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "데이터 흐름과 권한",
      "content": [
        "**로컬 모델을 쓰면 프롬프트와 파일은 내 컴퓨터에서 처리되지만, 웹 작업은 여전히 검색과 페이지 요청을 인터넷으로 보냅니다.** 클라우드 API를 쓰면 읽은 내용도 제공사로 전송됩니다.",
        "[보안 모델](https://github.com/Fosowl/agenticSeek#security-model)은 백엔드 토큰, 기본 localhost 접속 제한, Docker에서는 비밀 정보를 제거한 비특권 사용자로 코드를 실행한다고 설명합니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "개발자의 설명입니다. PromptQuorum은 코드나 네트워크 트래픽을 확인하지 않았습니다."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "확인하지 못한 사항",
      "items": [
        "**작업 성공률.** 어떤 작업도 실행하지 않았습니다.",
        "**개인정보 약속.** \"100% 비공개\" 표현은 트래픽으로 확인하지 않았습니다.",
        "**향후 개발.** 프로젝트는 로드맵이 없다고 밝힙니다."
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
        "주요 차이"
      ],
      "rows": [
        {
          "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / MIT",
          "주요 차이": "웹 화면과 플러그인을 갖춘 MIT 라이선스 에이전트 프레임워크"
        },
        {
          "앱": "[Open Interpreter](/ko/power-local-llm/open-interpreter-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / Apache 2.0",
          "주요 차이": "터미널에서 내 컴퓨터의 코드를 실행"
        },
        {
          "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / MIT",
          "주요 차이": "자체 작업 공간을 가진 소프트웨어 개발 에이전트"
        }
      ],
      "note": "라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 없습니다."
    },
    "faq": {
      "id": "faq",
      "title": "자주 묻는 질문",
      "faqs": [
        {
          "q": "AgenticSeek는 무료입니까?",
          "a": "네, GPL-3.0 소프트웨어입니다. 유료 클라우드 API나 추가 서비스를 고를 때만 비용이 듭니다."
        },
        {
          "q": "어떤 GPU가 필요합니까?",
          "a": "프로젝트는 14B의 간단한 작업에 12GB, 32B의 대부분 작업에 24GB 이상의 VRAM을 제시합니다."
        },
        {
          "q": "릴리스 버전이 있습니까?",
          "a": "2026년 12월 25일 기준 버전 릴리스는 없었고 main 브랜치를 사용합니다."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "결론",
      "content": "24GB급 GPU가 있고 Docker를 알며 직접 운영할 에이전트를 원한다면 살펴볼 만합니다. 작은 GPU에서는 프로젝트 설명대로 제약이 예상됩니다. PromptQuorum은 테스트하지 않았습니다."
    },
    "sources": {
      "id": "sources",
      "title": "출처",
      "items": [
        "[AgenticSeek website](https://fosowl.github.io/agenticSeek.html) — 프로젝트 웹사이트, 2026년 12월 25일 확인.",
        "[AgenticSeek README](https://github.com/Fosowl/agenticSeek) — 설치, 제공사, 한계, 2026년 12월 25일 확인.",
        "[README FAQ](https://github.com/Fosowl/agenticSeek#faq) — 하드웨어 표, 2026년 12월 25일 확인.",
        "[Security model](https://github.com/Fosowl/agenticSeek#security-model) — 보안 설명, 2026년 12월 25일 확인.",
        "[LICENSE](https://github.com/Fosowl/agenticSeek/blob/main/LICENSE) — 라이선스 본문, 2026년 12월 25일 확인.",
        "[Commit history](https://github.com/Fosowl/agenticSeek/commits/main) — 커밋 기록, 2026년 12월 25일 확인."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "관련 글",
      "items": [
        "[Agent Zero Review](/ko/power-local-llm/agent-zero-review) — MIT 라이선스 에이전트 프레임워크.",
        "[Open Interpreter Review](/ko/power-local-llm/open-interpreter-review) — 터미널에서 코드를 실행하는 에이전트.",
        "[OpenHands Review](/ko/power-local-llm/openhands-review) — 오픈 소스 소프트웨어 개발 에이전트.",
        "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
      ]
    }
  }
  },
}
