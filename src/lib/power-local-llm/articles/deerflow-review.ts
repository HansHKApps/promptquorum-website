// DeerFlow Review — slug deerflow-review
// Sources read 2026-12-25, no hands-on testing: deerflow.tech, github.com/bytedance/deer-flow (README, docs/guide security, skills-and-tools,
// deployment, configuration, config.example.yaml, release v2.2.0). No prices. No privacy/imprint page on deerflow.tech -> no HQ flag.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
  "originalSource": "https://deerflow.tech/",
  "nugget": {
    "angle": "tool approval is off by default",
    "fact": "Runtime tool approval (HITL) is disabled by default, so tool calls can execute without human review.",
    "sourceUrl": "https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md",
    "readDate": "2026-12-25"
  },
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-25",
  "dateModified": "2026-12-25",
  "next_refresh_due": "2027-06-25",
  "theme": "Local AI Agents & Tool Use",
  "title": "DeerFlow Review: Tool Approval Is Off by Default",
  "seoTitle": "DeerFlow Review: Tool Approval Is Off by Default",
  "intro": "[DeerFlow](https://deerflow.tech) is an open-source, MIT-licensed agent system from the ByteDance GitHub organisation that researches, writes code and produces files through sub-agents. This review is based on the project site, documentation and [repository](https://github.com/bytedance/deer-flow), read on 25 December 2026; PromptQuorum has not installed or tested it.",
  "metaDescription": "DeerFlow runs tools without human review unless you enable approval. Setup with Docker, local models, hardware, data flow and limits explained.",
  "twitterDescription": "DeerFlow: a self-hosted agent harness with sub-agents and sandboxes. Tool approval is off by default.",
  "audience": "Technical users who want to self-host a research and coding agent and need to know what it may execute.",
  "readTime": "6 min read",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow",
  "targetKeywords": [
    "deerflow",
    "deerflow review",
    "deer-flow ollama",
    "deerflow local model",
    "bytedance deerflow",
    "deerflow docker",
    "deerflow setup"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow is a self-hosted web workspace where a lead agent splits long tasks among sub-agents, with any model behind an OpenAI-compatible API or a local server.** **It can execute commands and write files, and human approval of tool calls is switched off unless you turn it on.**",
  "quickAnswerTop": {
    "en": {
      "question": "Can DeerFlow run with local models?",
      "answer": "Yes. The [example configuration](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) includes Ollama and vLLM entries. The README says it performs best with models that have long context windows and reliable tool use.",
      "bullets": [
        "You run it yourself, with Docker recommended.",
        "Web search uses DuckDuckGo in the example configuration.",
        "Version 2 is a rewrite that shares no code with version 1."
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
      "label": "Before You Install DeerFlow",
      "anchor": "before-you-install"
    },
    {
      "label": "What Is DeerFlow?",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow is an open-source agent harness that plans long tasks, delegates them to sub-agents and works in a sandbox."
        },
        {
          "type": "plain-terms",
          "text": "You start it on your own machine or server, open it in a browser and give it a job such as a report; agents search, write files and run code to finish it."
        }
      ],
      "items": [
        "Current release: 2.2.0, published 4 November 2026, with code commits on 25 December 2026, so no stale-project warning applies.",
        "Approval: runtime tool approval is disabled by default.",
        "Models: any OpenAI-compatible endpoint, plus native Ollama and vLLM settings.",
        "License: MIT, with no paid plan for the software found."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Based on project sources only. PromptQuorum has not installed, run or benchmarked DeerFlow."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Before You Install DeerFlow",
      "content": "**Read the security guide before you let it run tools.**",
      "items": [
        "Not on the front page of deerflow.tech: per [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md), tool calls can run without human review because approval is off by default; set `hitl_approval.enabled` to offer it.",
        "The [security guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) says the design assumes a trusted local environment and that a Gateway admin account is equivalent to code execution on the host.",
        "Do not expose it to a network without the measures in that guide; the Docker stack listens on 127.0.0.1 by default.",
        "Plan for real resources: the [deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) starts local evaluation at 4 vCPU, 8 GB RAM and 20 GB free disk, recommends 8 vCPU and 16 GB, and sizes a local model separately."
      ],
      "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "What Is DeerFlow?",
      "content": [
        "**DeerFlow (Deep Exploration and Efficient Research Flow) started as a deep-research framework and was rebuilt as a general agent harness on LangGraph and LangChain.** It combines a lead agent, parallel sub-agents, memory, skills and sandboxed file and shell work.",
        "The old research framework is kept on the 1.x branch. The repository also points to hosted services from BytePlus, which are optional and not part of this review."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Get It",
      "content": [
        "**Setup is a developer task: clone the repository, run a wizard and start the services.**"
      ],
      "columns": [
        "Option",
        "How to get it"
      ],
      "rows": [
        {
          "Option": "Docker (recommended)",
          "How to get it": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "Option": "Local development",
          "How to get it": "`make install` then `make dev`; needs Node.js 22+, pnpm, uv and nginx"
        },
        {
          "Option": "Website",
          "How to get it": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "Option": "Privacy policy",
          "How to get it": "No privacy page was found on deerflow.tech"
        },
        {
          "Option": "Source code",
          "How to get it": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow), MIT"
        }
      ],
      "note": "Open http://localhost:2026 after start. On Windows the [deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) asks for Git Bash and treats macOS and Windows as development or evaluation systems; a persistent server is best on Linux with Docker."
    },
    "features": {
      "id": "key-features",
      "title": "Features in the Project’s Documentation",
      "content": [
        "**Each point comes from the project documentation; none was tested.**"
      ],
      "items": [
        "**Sub-agents and memory.** Parallel workers and long-term memory.",
        "**Sandboxes.** Local, Docker, Kubernetes or cloud providers.",
        "**Skills and MCP.** Markdown skills load when a task matches; MCP servers add tools.",
        "**Chat channels.** Feishu, Slack, Telegram, Discord, DingTalk and others.",
        "**Scheduled tasks and terminal UI.** Both are documented."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Data Flow and Permissions",
      "content": [
        "**DeerFlow runs on your hardware, but data leaves it whenever you choose a hosted model, a web search or a chat channel.** The [example configuration](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) enables DuckDuckGo search, so queries go to an outside service.",
        "Tracing services such as LangSmith are off by default in Docker deployments, according to the [configuration guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorum did not inspect network traffic or read every configuration option."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "What We Could Not Verify",
      "items": [
        "**Result quality.** The website shows demo replays; no task was run for this page.",
        "**Which local model is enough.** No minimum model size is given in the sources read.",
        "**Company location.** No privacy policy or imprint was found on deerflow.tech."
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
          "Key difference": "Desktop-oriented autonomous agent with its own web interface"
        },
        {
          "App": "[Local Deep Research](/power-local-llm/local-deep-research-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / MIT",
          "Key difference": "Focused on cited research across web, papers and your documents"
        },
        {
          "App": "[OpenHands](/power-local-llm/openhands-review)",
          "Platforms": "Mac, Windows, Linux",
          "Price / license": "Free / MIT",
          "Key difference": "Focused on software engineering tasks"
        }
      ],
      "note": "Check current license and platforms on each project’s own page; none of these was tested side by side."
    },
    "faq": {
      "id": "faq",
      "title": "Frequently Asked Questions",
      "faqs": [
        {
          "q": "Is DeerFlow free?",
          "a": "The software is MIT-licensed. Hosted models and some search or cloud sandbox services are billed by their providers."
        },
        {
          "q": "Is it the same as the old DeerFlow research tool?",
          "a": "No. The README calls 2.0 a ground-up rewrite; version 1 lives on its own branch."
        },
        {
          "q": "Is there a desktop installer?",
          "a": "None was found. The documented routes are Docker, local development and Kubernetes."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "DeerFlow suits people who can run Docker services and want a long-task agent with sub-agents on their own infrastructure, using local or hosted models. It asks more of you than a desktop app: configuration, resources and security settings. Enable tool approval and keep it off untrusted networks. PromptQuorum has not tested its results."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — official site, read 25 December 2026.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — features, setup and license, read 25 December 2026.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — threat model, read 25 December 2026.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — approval settings, read 25 December 2026.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — sizing and platforms, read 25 December 2026.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — release of 4 November 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Related Reading",
      "items": [
        "[Agent Zero Review](/power-local-llm/agent-zero-review) — another self-hosted autonomous agent.",
        "[Local Deep Research Review](/power-local-llm/local-deep-research-review) — a research-focused local agent.",
        "[OpenHands Review](/power-local-llm/openhands-review) — an open-source software engineering agent.",
        "[Local LLM Software Directory](/directory)"
      ]
    }
  },
  "schema": {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "DeerFlow Review: Tool Approval Is Off by Default",
    "description": "DeerFlow runs tools without human review unless you enable approval. Setup with Docker, local models, hardware, data flow and limits explained.",
    "url": "https://www.promptquorum.com/power-local-llm/deerflow-review",
    "inLanguage": "en",
    "datePublished": "2026-12-25",
    "dateModified": "2026-12-25",
    "author": authorPerson(),
    "publisher": { "@type": "Organization", "name": "PromptQuorum", "url": "https://www.promptquorum.com" },
    "about": [{ "@type": "Thing", "name": "DeerFlow" }, { "@type": "Thing", "name": "Local AI agents" }],
    "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.promptquorum.com/power-local-llm/deerflow-review" }
  },
  "breadcrumbSchema": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.promptquorum.com" },
      { "@type": "ListItem", "position": 2, "name": "Power Local LLM", "item": "https://www.promptquorum.com/power-local-llm" },
      { "@type": "ListItem", "position": 3, "name": "DeerFlow Review", "item": "https://www.promptquorum.com/power-local-llm/deerflow-review" }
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
  "title": "DeerFlow im Check: Werkzeugfreigabe ab Werk aus",
  "seoTitle": "DeerFlow im Check: Werkzeugfreigabe ist ab Werk aus",
  "intro": "[DeerFlow](https://deerflow.tech) ist ein quelloffenes Agentensystem unter MIT-Lizenz aus der GitHub-Organisation von ByteDance, das mit Sub-Agenten recherchiert, programmiert und Dateien erzeugt. Diese Übersicht stützt sich auf Website, Dokumentation und [Repository](https://github.com/bytedance/deer-flow), gelesen am 25. Dezember 2026; PromptQuorum hat es weder installiert noch getestet.",
  "metaDescription": "DeerFlow führt Werkzeuge ohne Rückfrage aus, solange Sie die Freigabe nicht aktivieren. Docker-Setup, lokale Modelle, Hardware und Grenzen erklärt.",
  "twitterDescription": "DeerFlow: selbst gehostetes Agentensystem mit Sub-Agenten und Sandboxes. Die Werkzeugfreigabe ist ab Werk aus.",
  "audience": "Technisch versierte Nutzer, die einen Recherche- und Coding-Agenten selbst betreiben und wissen wollen, was er ausführen darf.",
  "readTime": "6 Min. Lesezeit",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow deutsch",
  "targetKeywords": [
    "deerflow deutsch",
    "deerflow test",
    "deerflow ollama",
    "deerflow lokales modell",
    "bytedance deerflow",
    "deerflow docker",
    "deerflow installation"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow ist ein selbst gehosteter Web-Arbeitsbereich, in dem ein Leit-Agent lange Aufgaben auf Sub-Agenten verteilt, mit Modellen hinter einer OpenAI-kompatiblen API oder einem lokalen Server.** **Es kann Befehle ausführen und Dateien schreiben, und die menschliche Freigabe von Werkzeugaufrufen ist aus, bis Sie sie einschalten.**",
  "quickAnswerTop": {
    "de": {
      "question": "Läuft DeerFlow mit lokalen Modellen?",
      "answer": "Ja. Die [Beispielkonfiguration](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) enthält Einträge für Ollama und vLLM. Laut README arbeitet es am besten mit Modellen mit großem Kontextfenster und zuverlässigen Werkzeugaufrufen.",
      "bullets": [
        "Sie betreiben es selbst, empfohlen mit Docker.",
        "Die Beispielkonfiguration nutzt DuckDuckGo für die Websuche.",
        "Version 2 ist eine Neuentwicklung ohne Code aus Version 1."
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
      "label": "Vor der Installation von DeerFlow",
      "anchor": "before-you-install"
    },
    {
      "label": "Was ist DeerFlow?",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow ist ein quelloffenes Agentengerüst, das lange Aufgaben plant, an Sub-Agenten delegiert und in einer Sandbox arbeitet."
        },
        {
          "type": "plain-terms",
          "text": "Sie starten es auf eigenem Rechner oder Server, öffnen es im Browser und geben einen Auftrag wie einen Bericht; Agenten suchen, schreiben Dateien und führen Code aus."
        }
      ],
      "items": [
        "Aktuelle Version: 2.2.0 vom 4. November 2026, Code-Commits noch am 25. Dezember 2026; ein Veraltet-Hinweis entfällt.",
        "Freigabe: Die Laufzeit-Freigabe von Werkzeugen ist standardmäßig deaktiviert.",
        "Modelle: jede OpenAI-kompatible Schnittstelle sowie eigene Einstellungen für Ollama und vLLM.",
        "Lizenz: MIT, ein Bezahlplan für die Software wurde nicht gefunden."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Nur auf Basis der Projektquellen. PromptQuorum hat DeerFlow weder installiert noch ausgeführt oder gemessen."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Vor der Installation von DeerFlow",
      "content": "**Lesen Sie den Sicherheitsleitfaden, bevor Werkzeuge laufen.**",
      "items": [
        "Nicht auf der Startseite von deerflow.tech: Laut [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) können Werkzeugaufrufe ohne menschliche Prüfung laufen, weil die Freigabe ab Werk aus ist; `hitl_approval.enabled` schaltet sie ein.",
        "Der [Sicherheitsleitfaden](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) sagt, das Design setze eine vertrauenswürdige lokale Umgebung voraus, und ein Gateway-Admin-Konto komme Codeausführung auf dem Host gleich.",
        "Ohne die dort genannten Maßnahmen nicht im Netzwerk freigeben; der Docker-Stack lauscht standardmäßig auf 127.0.0.1.",
        "Rechnen Sie mit Ressourcenbedarf: Der [Deployment-Leitfaden](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) nennt für lokale Tests mindestens 4 vCPU, 8 GB RAM und 20 GB freien Speicher, empfiehlt 8 vCPU und 16 GB und rechnet ein lokales Modell extra."
      ],
      "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "Was ist DeerFlow?",
      "content": [
        "**DeerFlow (Deep Exploration and Efficient Research Flow) begann als Deep-Research-Framework und wurde als allgemeines Agentengerüst auf LangGraph und LangChain neu gebaut.** Es verbindet Leit-Agent, parallele Sub-Agenten, Speicher, Skills und Datei- und Shell-Arbeit in Sandboxes.",
        "Das alte Recherche-Framework liegt im Branch 1.x. Das Repository verweist zudem auf optionale gehostete Dienste von BytePlus, die hier nicht bewertet werden."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Bezugsquelle",
      "content": [
        "**Die Einrichtung ist Entwicklerarbeit: Repository klonen, Assistenten ausführen, Dienste starten.**"
      ],
      "columns": [
        "Option",
        "Bezug"
      ],
      "rows": [
        {
          "Option": "Docker (empfohlen)",
          "Bezug": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "Option": "Lokale Entwicklung",
          "Bezug": "`make install`, dann `make dev`; benötigt Node.js 22+, pnpm, uv und nginx"
        },
        {
          "Option": "Website",
          "Bezug": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "Option": "Datenschutzerklärung",
          "Bezug": "Auf deerflow.tech wurde keine Datenschutzseite gefunden"
        },
        {
          "Option": "Quellcode",
          "Bezug": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow), MIT"
        }
      ],
      "note": "Nach dem Start http://localhost:2026 öffnen. Unter Windows verlangt der [Deployment-Leitfaden](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) Git Bash und sieht macOS und Windows als Entwicklungs- oder Testsysteme; für Dauerbetrieb eignet sich Linux mit Docker am besten."
    },
    "features": {
      "id": "key-features",
      "title": "Funktionen laut Projektdokumentation",
      "content": [
        "**Alle Punkte stammen aus der Projektdokumentation; nichts wurde getestet.**"
      ],
      "items": [
        "**Sub-Agenten und Gedächtnis.** Parallele Arbeiter und Langzeitspeicher.",
        "**Sandboxes.** Lokal, Docker, Kubernetes oder Cloud-Anbieter.",
        "**Skills und MCP.** Markdown-Skills laden bei passender Aufgabe; MCP-Server liefern Werkzeuge.",
        "**Chat-Kanäle.** Feishu, Slack, Telegram, Discord, DingTalk und weitere.",
        "**Geplante Aufgaben und Terminal-Oberfläche.** Beides ist dokumentiert."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Datenfluss und Berechtigungen",
      "content": [
        "**DeerFlow läuft auf Ihrer Hardware, doch Daten verlassen sie, sobald Sie ein gehostetes Modell, eine Websuche oder einen Chat-Kanal nutzen.** Die [Beispielkonfiguration](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) aktiviert die DuckDuckGo-Suche, Anfragen gehen also an einen externen Dienst.",
        "Tracing-Dienste wie LangSmith sind laut [Konfigurationsleitfaden](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md) in Docker-Installationen standardmäßig aus."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorum hat weder den Netzwerkverkehr untersucht noch jede Option geprüft."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Was wir nicht überprüfen konnten",
      "items": [
        "**Ergebnisqualität.** Die Website zeigt Demo-Aufzeichnungen; für diese Seite wurde keine Aufgabe ausgeführt.",
        "**Ausreichendes lokales Modell.** Die gelesenen Quellen nennen keine Mindestgröße.",
        "**Unternehmenssitz.** Auf deerflow.tech wurde weder Datenschutzerklärung noch Impressum gefunden."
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
          "Wichtigster Unterschied": "Autonomer Agent mit eigener Weboberfläche"
        },
        {
          "App": "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / MIT",
          "Wichtigster Unterschied": "Auf belegte Recherche in Web, Fachartikeln und eigenen Dokumenten ausgerichtet"
        },
        {
          "App": "[OpenHands](/de/power-local-llm/openhands-review)",
          "Plattformen": "Mac, Windows, Linux",
          "Preis / Lizenz": "Kostenlos / MIT",
          "Wichtigster Unterschied": "Auf Software-Entwicklungsaufgaben ausgerichtet"
        }
      ],
      "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines wurde im direkten Vergleich getestet."
    },
    "faq": {
      "id": "faq",
      "title": "Häufig gestellte Fragen",
      "faqs": [
        {
          "q": "Ist DeerFlow kostenlos?",
          "a": "Die Software ist MIT-lizenziert. Gehostete Modelle und manche Such- oder Cloud-Sandbox-Dienste rechnen deren Anbieter ab."
        },
        {
          "q": "Ist es dasselbe wie das alte DeerFlow-Recherchetool?",
          "a": "Nein. Das README nennt 2.0 eine komplette Neuentwicklung; Version 1 liegt in einem eigenen Branch."
        },
        {
          "q": "Gibt es einen Desktop-Installer?",
          "a": "Es wurde keiner gefunden. Dokumentiert sind Docker, lokale Entwicklung und Kubernetes."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Fazit",
      "content": "DeerFlow passt zu Menschen, die Docker-Dienste betreiben und einen Agenten für lange Aufgaben mit Sub-Agenten auf eigener Infrastruktur wollen, mit lokalen oder gehosteten Modellen. Es verlangt mehr als eine Desktop-App: Konfiguration, Ressourcen und Sicherheitseinstellungen. Aktivieren Sie die Werkzeugfreigabe und halten Sie es aus unsicheren Netzen heraus. Die Ergebnisse hat PromptQuorum nicht getestet."
    },
    "sources": {
      "id": "sources",
      "title": "Quellen",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — offizielle Website, gelesen am 25. Dezember 2026.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — Funktionen, Einrichtung und Lizenz, gelesen am 25. Dezember 2026.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — Bedrohungsmodell, gelesen am 25. Dezember 2026.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — Freigabe-Einstellungen, gelesen am 25. Dezember 2026.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — Dimensionierung und Plattformen, gelesen am 25. Dezember 2026.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — Version vom 4. November 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Weiterführende Artikel",
      "items": [
        "[Agent Zero Review](/de/power-local-llm/agent-zero-review) — ein weiterer selbst gehosteter autonomer Agent.",
        "[Local Deep Research Review](/de/power-local-llm/local-deep-research-review) — ein lokal ausgerichteter Recherche-Agent.",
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
  "title": "DeerFlow : la validation des outils est désactivée",
  "seoTitle": "DeerFlow : validation des outils désactivée par défaut",
  "intro": "[DeerFlow](https://deerflow.tech) est un système d’agents open source sous licence MIT, publié par l’organisation GitHub de ByteDance, qui recherche, code et produit des fichiers avec des sous-agents. Cette présentation s’appuie sur le site, la documentation et le [dépôt](https://github.com/bytedance/deer-flow), consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
  "metaDescription": "DeerFlow lance des outils sans relecture tant que la validation n’est pas activée. Installation Docker, modèles locaux, matériel et limites.",
  "twitterDescription": "DeerFlow : un système d’agents auto-hébergé avec sous-agents et bacs à sable. Validation des outils désactivée par défaut.",
  "audience": "Les utilisateurs techniques qui veulent auto-héberger un agent de recherche et de code et savoir ce qu’il peut exécuter.",
  "readTime": "6 min de lecture",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow français",
  "targetKeywords": [
    "deerflow français",
    "deerflow avis",
    "deerflow ollama",
    "deerflow modèle local",
    "bytedance deerflow",
    "deerflow docker",
    "installer deerflow"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow est un espace web auto-hébergé où un agent principal répartit les longues tâches entre des sous-agents, avec un modèle derrière une API compatible OpenAI ou un serveur local.** **Il peut exécuter des commandes et écrire des fichiers, et la validation humaine des appels d’outils reste coupée tant que vous ne l’activez pas.**",
  "quickAnswerTop": {
    "fr": {
      "question": "DeerFlow fonctionne-t-il avec des modèles locaux ?",
      "answer": "Oui. La [configuration d’exemple](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) contient des entrées Ollama et vLLM. Le README indique qu’il donne ses meilleurs résultats avec des modèles à long contexte et à appels d’outils fiables.",
      "bullets": [
        "Vous l’hébergez vous-même, Docker recommandé.",
        "La configuration d’exemple utilise DuckDuckGo pour la recherche web.",
        "La version 2 est une réécriture sans code de la version 1."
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
      "label": "Avant d’installer DeerFlow",
      "anchor": "before-you-install"
    },
    {
      "label": "Qu’est-ce que DeerFlow ?",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow est un socle d’agents open source qui planifie de longues tâches, les délègue à des sous-agents et travaille dans un bac à sable."
        },
        {
          "type": "plain-terms",
          "text": "Vous le lancez sur votre machine ou serveur, l’ouvrez dans un navigateur et lui confiez un travail, par exemple un rapport ; les agents cherchent, écrivent des fichiers et exécutent du code."
        }
      ],
      "items": [
        "Version actuelle : 2.2.0 du 4 novembre 2026, avec des commits de code le 25 décembre 2026 ; aucun avertissement d’abandon.",
        "Validation : l’approbation des outils à l’exécution est désactivée par défaut.",
        "Modèles : toute interface compatible OpenAI, plus des réglages natifs Ollama et vLLM.",
        "Licence : MIT, sans offre payante trouvée pour le logiciel."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Fondé uniquement sur les sources du projet. PromptQuorum n’a ni installé, ni exécuté, ni mesuré DeerFlow."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Avant d’installer DeerFlow",
      "content": "**Lisez le guide de sécurité avant de laisser des outils s’exécuter.**",
      "items": [
        "Absent de l’accueil de deerflow.tech : selon [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md), les appels d’outils peuvent s’exécuter sans relecture humaine car la validation est désactivée par défaut ; `hitl_approval.enabled` l’active.",
        "Le [guide de sécurité](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) précise que la conception suppose un environnement local de confiance et qu’un compte administrateur du Gateway équivaut à exécuter du code sur l’hôte.",
        "Ne l’exposez pas au réseau sans les mesures de ce guide ; la pile Docker écoute par défaut sur 127.0.0.1.",
        "Prévoyez des ressources : le [guide de déploiement](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) part de 4 vCPU, 8 GB de RAM et 20 GB libres pour un essai local, recommande 8 vCPU et 16 GB, et dimensionne un modèle local à part."
      ],
      "note": "Consulté le 25 décembre 2026 ; rien de cela n’a été testé par PromptQuorum."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "Qu’est-ce que DeerFlow ?",
      "content": [
        "**DeerFlow (Deep Exploration and Efficient Research Flow) a débuté comme cadre de recherche approfondie et a été reconstruit en socle d’agents généraliste sur LangGraph et LangChain.** Il réunit agent principal, sous-agents parallèles, mémoire, skills et travail sur fichiers et shell en bac à sable.",
        "L’ancien cadre de recherche reste sur la branche 1.x. Le dépôt renvoie aussi vers des services hébergés optionnels de BytePlus, non évalués ici."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Obtenir",
      "content": [
        "**L’installation est un travail de développeur : cloner le dépôt, lancer un assistant, démarrer les services.**"
      ],
      "columns": [
        "Option",
        "Accès"
      ],
      "rows": [
        {
          "Option": "Docker (recommandé)",
          "Accès": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "Option": "Développement local",
          "Accès": "`make install` puis `make dev` ; Node.js 22+, pnpm, uv et nginx requis"
        },
        {
          "Option": "Site web",
          "Accès": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "Option": "Politique de confidentialité",
          "Accès": "Aucune page de confidentialité trouvée sur deerflow.tech"
        },
        {
          "Option": "Code source",
          "Accès": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow), MIT"
        }
      ],
      "note": "Ouvrez http://localhost:2026 après le démarrage. Sous Windows, le [guide de déploiement](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) demande Git Bash et considère macOS et Windows comme des systèmes de développement ou d’évaluation ; pour un serveur permanent, Linux avec Docker est préférable."
    },
    "features": {
      "id": "key-features",
      "title": "Fonctions décrites dans la documentation",
      "content": [
        "**Chaque point vient de la documentation du projet ; aucun n’a été testé.**"
      ],
      "items": [
        "**Sous-agents et mémoire.** Travailleurs parallèles et mémoire à long terme.",
        "**Bacs à sable.** Local, Docker, Kubernetes ou fournisseurs cloud.",
        "**Skills et MCP.** Les skills en Markdown se chargent selon la tâche ; des serveurs MCP ajoutent des outils.",
        "**Messageries.** Feishu, Slack, Telegram, Discord, DingTalk et d’autres.",
        "**Tâches planifiées et interface terminal.** Les deux sont documentées."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flux de données et autorisations",
      "content": [
        "**DeerFlow tourne sur votre matériel, mais des données en sortent dès que vous choisissez un modèle hébergé, une recherche web ou une messagerie.** La [configuration d’exemple](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) active la recherche DuckDuckGo : les requêtes partent vers un service externe.",
        "Les services de traçage comme LangSmith sont désactivés par défaut avec Docker, selon le [guide de configuration](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorum n’a ni inspecté le trafic réseau ni examiné chaque option."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Ce que nous n’avons pas pu vérifier",
      "items": [
        "**Qualité des résultats.** Le site montre des rediffusions de démonstration ; aucune tâche n’a été lancée ici.",
        "**Modèle local suffisant.** Les sources lues ne donnent pas de taille minimale.",
        "**Siège de l’éditeur.** Aucune politique de confidentialité ni mention légale trouvée sur deerflow.tech."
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
          "Différence principale": "Agent autonome avec sa propre interface web"
        },
        {
          "Application": "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / MIT",
          "Différence principale": "Centré sur la recherche sourcée sur le web, les articles et vos documents"
        },
        {
          "Application": "[OpenHands](/fr/power-local-llm/openhands-review)",
          "Plateformes": "Mac, Windows, Linux",
          "Prix / licence": "Gratuit / MIT",
          "Différence principale": "Centré sur les tâches d’ingénierie logicielle"
        }
      ],
      "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun n’a été testé en comparaison directe."
    },
    "faq": {
      "id": "faq",
      "title": "Questions fréquentes",
      "faqs": [
        {
          "q": "DeerFlow est-il gratuit ?",
          "a": "Le logiciel est sous licence MIT. Les modèles hébergés et certains services de recherche ou de bac à sable cloud sont facturés par leurs fournisseurs."
        },
        {
          "q": "Est-ce l’ancien outil de recherche DeerFlow ?",
          "a": "Non. Le README parle d’une réécriture complète pour la 2.0 ; la version 1 a sa propre branche."
        },
        {
          "q": "Existe-t-il un installateur de bureau ?",
          "a": "Aucun n’a été trouvé. Les voies documentées sont Docker, le développement local et Kubernetes."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": "DeerFlow convient à ceux qui savent exploiter des services Docker et veulent un agent pour longues tâches avec sous-agents sur leur propre infrastructure, avec modèles locaux ou hébergés. Il demande plus qu’une application de bureau : configuration, ressources et réglages de sécurité. Activez la validation des outils et tenez-le à l’écart des réseaux non fiables. PromptQuorum n’a pas testé ses résultats."
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — site officiel, consulté le 25 décembre 2026.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — fonctions, installation et licence, consulté le 25 décembre 2026.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — modèle de menace, consulté le 25 décembre 2026.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — réglages de validation, consulté le 25 décembre 2026.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — dimensionnement et plateformes, consulté le 25 décembre 2026.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — version du 4 novembre 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "À lire aussi",
      "items": [
        "[Agent Zero Review](/fr/power-local-llm/agent-zero-review) — un autre agent autonome auto-hébergé.",
        "[Local Deep Research Review](/fr/power-local-llm/local-deep-research-review) — un agent de recherche orienté local.",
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
  "title": "DeerFlow: la aprobación de herramientas está apagada",
  "seoTitle": "DeerFlow: aprobación de herramientas desactivada",
  "intro": "[DeerFlow](https://deerflow.tech) es un sistema de agentes de código abierto con licencia MIT, publicado en la organización de GitHub de ByteDance, que investiga, programa y genera archivos con subagentes. Esta reseña se basa en la web, la documentación y el [repositorio](https://github.com/bytedance/deer-flow), leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
  "metaDescription": "DeerFlow ejecuta herramientas sin revisión humana si no activas la aprobación. Instalación con Docker, modelos locales, hardware y sus límites.",
  "twitterDescription": "DeerFlow: agentes autoalojados con subagentes y entornos aislados. La aprobación de herramientas viene desactivada.",
  "audience": "Usuarios técnicos que quieren alojar un agente de investigación y código y saber qué puede ejecutar.",
  "readTime": "6 min de lectura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow español",
  "targetKeywords": [
    "deerflow español",
    "deerflow reseña",
    "deerflow ollama",
    "deerflow modelo local",
    "bytedance deerflow",
    "deerflow docker",
    "instalar deerflow"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow es un espacio web autoalojado donde un agente principal reparte tareas largas entre subagentes, con un modelo detrás de una API compatible con OpenAI o un servidor local.** **Puede ejecutar comandos y escribir archivos, y la aprobación humana de las llamadas a herramientas está apagada hasta que la actives.**",
  "quickAnswerTop": {
    "es": {
      "question": "¿DeerFlow funciona con modelos locales?",
      "answer": "Sí. La [configuración de ejemplo](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) incluye entradas para Ollama y vLLM. El README dice que rinde mejor con modelos de contexto largo y llamadas a herramientas fiables.",
      "bullets": [
        "Lo alojas tú, con Docker recomendado.",
        "La configuración de ejemplo usa DuckDuckGo para buscar en la web.",
        "La versión 2 es una reescritura sin código de la versión 1."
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
      "label": "Antes de instalar DeerFlow",
      "anchor": "before-you-install"
    },
    {
      "label": "¿Qué es DeerFlow?",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow es una base de agentes de código abierto que planifica tareas largas, las delega en subagentes y trabaja en un entorno aislado."
        },
        {
          "type": "plain-terms",
          "text": "Lo arrancas en tu equipo o servidor, lo abres en el navegador y le das un encargo, como un informe; los agentes buscan, escriben archivos y ejecutan código."
        }
      ],
      "items": [
        "Versión actual: 2.2.0 del 4 de noviembre de 2026, con commits de código el 25 de diciembre de 2026; no hay aviso de abandono.",
        "Aprobación: la aprobación de herramientas en ejecución está desactivada por defecto.",
        "Modelos: cualquier interfaz compatible con OpenAI y ajustes propios para Ollama y vLLM.",
        "Licencia: MIT, sin plan de pago del software localizado."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Basado solo en fuentes del proyecto. PromptQuorum no ha instalado, ejecutado ni medido DeerFlow."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar DeerFlow",
      "content": "**Lee la guía de seguridad antes de dejar que ejecute herramientas.**",
      "items": [
        "No aparece en la portada de deerflow.tech: según [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md), las herramientas pueden ejecutarse sin revisión humana porque la aprobación viene apagada; se activa con `hitl_approval.enabled`.",
        "La [guía de seguridad](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) dice que el diseño supone un entorno local de confianza y que una cuenta de administrador del Gateway equivale a ejecutar código en el equipo anfitrión.",
        "No lo expongas a la red sin las medidas de esa guía; la pila de Docker escucha en 127.0.0.1 por defecto.",
        "Prevé recursos: la [guía de despliegue](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) parte de 4 vCPU, 8 GB de RAM y 20 GB libres para una evaluación local, recomienda 8 vCPU y 16 GB, y dimensiona aparte un modelo local."
      ],
      "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha probado nada de esto."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "¿Qué es DeerFlow?",
      "content": [
        "**DeerFlow (Deep Exploration and Efficient Research Flow) nació como marco de investigación profunda y se reconstruyó como base de agentes general sobre LangGraph y LangChain.** Combina agente principal, subagentes en paralelo, memoria, skills y trabajo con archivos y shell en entornos aislados.",
        "El marco antiguo sigue en la rama 1.x. El repositorio también enlaza servicios alojados opcionales de BytePlus, que no se reseñan."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Cómo conseguirlo",
      "content": [
        "**La instalación es tarea de desarrollador: clonar el repositorio, ejecutar un asistente y arrancar los servicios.**"
      ],
      "columns": [
        "Opción",
        "Cómo obtenerlo"
      ],
      "rows": [
        {
          "Opción": "Docker (recomendado)",
          "Cómo obtenerlo": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "Opción": "Desarrollo local",
          "Cómo obtenerlo": "`make install` y `make dev`; requiere Node.js 22+, pnpm, uv y nginx"
        },
        {
          "Opción": "Sitio web",
          "Cómo obtenerlo": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "Opción": "Política de privacidad",
          "Cómo obtenerlo": "No se encontró página de privacidad en deerflow.tech"
        },
        {
          "Opción": "Código fuente",
          "Cómo obtenerlo": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow), MIT"
        }
      ],
      "note": "Tras arrancar, abre http://localhost:2026. En Windows la [guía de despliegue](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) pide Git Bash y trata macOS y Windows como sistemas de desarrollo o prueba; para un servidor permanente conviene Linux con Docker."
    },
    "features": {
      "id": "key-features",
      "title": "Funciones según la documentación",
      "content": [
        "**Cada punto procede de la documentación del proyecto; ninguno se ha probado.**"
      ],
      "items": [
        "**Subagentes y memoria.** Trabajadores en paralelo y memoria a largo plazo.",
        "**Entornos aislados.** Local, Docker, Kubernetes o proveedores en la nube.",
        "**Skills y MCP.** Las skills en Markdown se cargan según la tarea; los servidores MCP añaden herramientas.",
        "**Canales de chat.** Feishu, Slack, Telegram, Discord, DingTalk y otros.",
        "**Tareas programadas e interfaz de terminal.** Ambas documentadas."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Flujo de datos y permisos",
      "content": [
        "**DeerFlow se ejecuta en tu hardware, pero los datos salen cuando eliges un modelo alojado, una búsqueda web o un canal de chat.** La [configuración de ejemplo](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) activa la búsqueda de DuckDuckGo, así que las consultas van a un servicio externo.",
        "Los servicios de trazas como LangSmith vienen desactivados en despliegues con Docker, según la [guía de configuración](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorum no ha inspeccionado el tráfico de red ni revisado cada opción."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "Lo que no pudimos verificar",
      "items": [
        "**Calidad de los resultados.** La web muestra repeticiones de demostración; no se ejecutó ninguna tarea para esta página.",
        "**Modelo local suficiente.** Las fuentes leídas no fijan un tamaño mínimo.",
        "**Sede de la empresa.** No se encontró política de privacidad ni aviso legal en deerflow.tech."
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
          "Diferencia clave": "Agente autónomo con interfaz web propia"
        },
        {
          "App": "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / MIT",
          "Diferencia clave": "Centrado en investigación con citas en la web, artículos y tus documentos"
        },
        {
          "App": "[OpenHands](/es/power-local-llm/openhands-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Precio / licencia": "Gratis / MIT",
          "Diferencia clave": "Centrado en tareas de ingeniería de software"
        }
      ],
      "note": "Comprueba licencia y plataformas en la página de cada proyecto; ninguno se ha probado en paralelo."
    },
    "faq": {
      "id": "faq",
      "title": "Preguntas frecuentes",
      "faqs": [
        {
          "q": "¿DeerFlow es gratis?",
          "a": "El software tiene licencia MIT. Los modelos alojados y algunos servicios de búsqueda o entornos en la nube los cobran sus proveedores."
        },
        {
          "q": "¿Es el antiguo DeerFlow de investigación?",
          "a": "No. El README llama a la 2.0 una reescritura completa; la versión 1 tiene su propia rama."
        },
        {
          "q": "¿Hay instalador de escritorio?",
          "a": "No se encontró ninguno. Las vías documentadas son Docker, desarrollo local y Kubernetes."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredicto",
      "content": "DeerFlow encaja con quien sabe operar servicios en Docker y quiere un agente para tareas largas con subagentes en su propia infraestructura, con modelos locales o alojados. Exige más que una app de escritorio: configuración, recursos y ajustes de seguridad. Activa la aprobación de herramientas y mantenlo fuera de redes no fiables. PromptQuorum no ha probado sus resultados."
    },
    "sources": {
      "id": "sources",
      "title": "Fuentes",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — sitio oficial, leído el 25 de diciembre de 2026.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — funciones, instalación y licencia, leído el 25 de diciembre de 2026.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — modelo de amenazas, leído el 25 de diciembre de 2026.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — ajustes de aprobación, leído el 25 de diciembre de 2026.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — dimensionamiento y plataformas, leído el 25 de diciembre de 2026.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — versión del 4 de noviembre de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Lecturas relacionadas",
      "items": [
        "[Agent Zero Review](/es/power-local-llm/agent-zero-review) — otro agente autónomo autoalojado.",
        "[Local Deep Research Review](/es/power-local-llm/local-deep-research-review) — un agente de investigación orientado a lo local.",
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
  "title": "DeerFlow: aprovação de ferramentas vem desativada",
  "seoTitle": "DeerFlow: aprovação de ferramentas vem desativada",
  "intro": "O [DeerFlow](https://deerflow.tech) é um sistema de agentes de código aberto sob licença MIT, publicado na organização do GitHub da ByteDance, que pesquisa, programa e gera arquivos com subagentes. Esta análise se baseia no site, na documentação e no [repositório](https://github.com/bytedance/deer-flow), lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.",
  "metaDescription": "O DeerFlow executa ferramentas sem revisão humana se a aprovação não for ativada. Instalação com Docker, modelos locais, hardware e limites.",
  "twitterDescription": "DeerFlow: agentes auto-hospedados com subagentes e sandboxes. A aprovação de ferramentas vem desativada.",
  "audience": "Usuários técnicos que querem hospedar um agente de pesquisa e código e saber o que ele pode executar.",
  "readTime": "6 min de leitura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow português",
  "targetKeywords": [
    "deerflow português",
    "deerflow análise",
    "deerflow ollama",
    "deerflow modelo local",
    "bytedance deerflow",
    "deerflow docker",
    "instalar deerflow"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**O DeerFlow é um espaço web auto-hospedado em que um agente principal divide tarefas longas entre subagentes, com um modelo atrás de uma API compatível com OpenAI ou um servidor local.** **Ele pode executar comandos e gravar arquivos, e a aprovação humana das chamadas de ferramentas fica desligada até você ativá-la.**",
  "quickAnswerTop": {
    "pt": {
      "question": "O DeerFlow funciona com modelos locais?",
      "answer": "Sim. A [configuração de exemplo](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) traz entradas para Ollama e vLLM. O README diz que ele rende mais com modelos de contexto longo e chamadas de ferramentas confiáveis.",
      "bullets": [
        "Você mesmo hospeda, com Docker recomendado.",
        "A configuração de exemplo usa o DuckDuckGo na busca web.",
        "A versão 2 é uma reescrita sem código da versão 1."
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
      "label": "Antes de instalar o DeerFlow",
      "anchor": "before-you-install"
    },
    {
      "label": "O que é o DeerFlow?",
      "anchor": "what-is-deerflow"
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
          "text": "O DeerFlow é uma base de agentes de código aberto que planeja tarefas longas, delega a subagentes e trabalha em sandbox."
        },
        {
          "type": "plain-terms",
          "text": "Você o inicia no seu computador ou servidor, abre no navegador e entrega um trabalho, como um relatório; os agentes pesquisam, gravam arquivos e executam código."
        }
      ],
      "items": [
        "Versão atual: 2.2.0 de 4 de novembro de 2026, com commits de código em 25 de dezembro de 2026; sem alerta de abandono.",
        "Aprovação: a aprovação de ferramentas em execução vem desativada.",
        "Modelos: qualquer interface compatível com OpenAI, além de ajustes para Ollama e vLLM.",
        "Licença: MIT, sem plano pago do software encontrado."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "Baseado apenas nas fontes do projeto. O PromptQuorum não instalou, executou nem mediu o DeerFlow."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "Antes de instalar o DeerFlow",
      "content": "**Leia o guia de segurança antes de deixar ferramentas rodarem.**",
      "items": [
        "Não aparece na página inicial do deerflow.tech: segundo [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md), ferramentas podem rodar sem revisão humana porque a aprovação vem desligada; ative com `hitl_approval.enabled`.",
        "O [guia de segurança](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) diz que o projeto presume um ambiente local confiável e que uma conta de administrador do Gateway equivale a executar código na máquina anfitriã.",
        "Não o exponha à rede sem as medidas desse guia; a pilha Docker escuta em 127.0.0.1 por padrão.",
        "Reserve recursos: o [guia de implantação](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) parte de 4 vCPU, 8 GB de RAM e 20 GB livres para avaliação local, recomenda 8 vCPU e 16 GB, e dimensiona à parte um modelo local."
      ],
      "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não testou nada disso."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "O que é o DeerFlow?",
      "content": [
        "**O DeerFlow (Deep Exploration and Efficient Research Flow) começou como framework de pesquisa aprofundada e foi reconstruído como base geral de agentes sobre LangGraph e LangChain.** Reúne agente principal, subagentes em paralelo, memória, skills e trabalho com arquivos e shell em sandbox.",
        "O framework antigo segue no branch 1.x. O repositório também aponta serviços hospedados opcionais da BytePlus, que não são avaliados aqui."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Como obter",
      "content": [
        "**A instalação é tarefa de desenvolvedor: clonar o repositório, rodar um assistente e iniciar os serviços.**"
      ],
      "columns": [
        "Opção",
        "Como obter"
      ],
      "rows": [
        {
          "Opção": "Docker (recomendado)",
          "Como obter": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "Opção": "Desenvolvimento local",
          "Como obter": "`make install` e `make dev`; requer Node.js 22+, pnpm, uv e nginx"
        },
        {
          "Opção": "Site",
          "Como obter": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "Opção": "Política de privacidade",
          "Como obter": "Nenhuma página de privacidade encontrada em deerflow.tech"
        },
        {
          "Opção": "Código-fonte",
          "Como obter": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow), MIT"
        }
      ],
      "note": "Depois de iniciar, abra http://localhost:2026. No Windows o [guia de implantação](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) pede Git Bash e trata macOS e Windows como sistemas de desenvolvimento ou avaliação; para um servidor permanente, o ideal é Linux com Docker."
    },
    "features": {
      "id": "key-features",
      "title": "Recursos segundo a documentação",
      "content": [
        "**Cada item vem da documentação do projeto; nenhum foi testado.**"
      ],
      "items": [
        "**Subagentes e memória.** Trabalhadores paralelos e memória de longo prazo.",
        "**Sandboxes.** Local, Docker, Kubernetes ou provedores na nuvem.",
        "**Skills e MCP.** Skills em Markdown carregam conforme a tarefa; servidores MCP adicionam ferramentas.",
        "**Canais de chat.** Feishu, Slack, Telegram, Discord, DingTalk e outros.",
        "**Tarefas agendadas e interface de terminal.** Ambas documentadas."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "Fluxo de dados e permissões",
      "content": [
        "**O DeerFlow roda no seu hardware, mas os dados saem quando você escolhe um modelo hospedado, uma busca web ou um canal de chat.** A [configuração de exemplo](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) ativa a busca do DuckDuckGo, então as consultas vão para um serviço externo.",
        "Serviços de rastreamento como o LangSmith vêm desativados em implantações Docker, segundo o [guia de configuração](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "O PromptQuorum não inspecionou o tráfego de rede nem revisou todas as opções."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "O que não conseguimos verificar",
      "items": [
        "**Qualidade dos resultados.** O site mostra replays de demonstração; nenhuma tarefa foi executada para esta página.",
        "**Modelo local suficiente.** As fontes lidas não definem tamanho mínimo.",
        "**Sede da empresa.** Não há política de privacidade nem aviso legal em deerflow.tech."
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
          "Principal diferença": "Agente autônomo com interface web própria"
        },
        {
          "App": "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / MIT",
          "Principal diferença": "Focado em pesquisa com citações na web, artigos e seus documentos"
        },
        {
          "App": "[OpenHands](/pt/power-local-llm/openhands-review)",
          "Plataformas": "Mac, Windows, Linux",
          "Preço / licença": "Grátis / MIT",
          "Principal diferença": "Focado em tarefas de engenharia de software"
        }
      ],
      "note": "Confira licença e plataformas na página de cada projeto; nenhum foi testado lado a lado."
    },
    "faq": {
      "id": "faq",
      "title": "Perguntas frequentes",
      "faqs": [
        {
          "q": "O DeerFlow é gratuito?",
          "a": "O software tem licença MIT. Modelos hospedados e alguns serviços de busca ou sandbox na nuvem são cobrados pelos provedores."
        },
        {
          "q": "É o antigo DeerFlow de pesquisa?",
          "a": "Não. O README chama a 2.0 de reescrita completa; a versão 1 tem branch próprio."
        },
        {
          "q": "Há instalador de desktop?",
          "a": "Nenhum foi encontrado. Os caminhos documentados são Docker, desenvolvimento local e Kubernetes."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredito",
      "content": "O DeerFlow serve a quem sabe operar serviços Docker e quer um agente para tarefas longas com subagentes na própria infraestrutura, com modelos locais ou hospedados. Exige mais que um app de desktop: configuração, recursos e ajustes de segurança. Ative a aprovação de ferramentas e mantenha-o fora de redes não confiáveis. O PromptQuorum não testou os resultados."
    },
    "sources": {
      "id": "sources",
      "title": "Fontes",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — site oficial, lido em 25 de dezembro de 2026.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — recursos, instalação e licença, lido em 25 de dezembro de 2026.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — modelo de ameaças, lido em 25 de dezembro de 2026.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — ajustes de aprovação, lido em 25 de dezembro de 2026.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — dimensionamento e plataformas, lido em 25 de dezembro de 2026.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — versão de 4 de novembro de 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Leituras relacionadas",
      "items": [
        "[Agent Zero Review](/pt/power-local-llm/agent-zero-review) — outro agente autônomo auto-hospedado.",
        "[Local Deep Research Review](/pt/power-local-llm/local-deep-research-review) — um agente de pesquisa com foco local.",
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
  "title": "DeerFlowレビュー:ツール承認は初期状態で無効",
  "seoTitle": "DeerFlowレビュー：ツール承認は初期設定で無効",
  "intro": "[DeerFlow](https://deerflow.tech)はByteDanceのGitHub組織で公開されている、MITライセンスのオープンソースのエージェントシステムです。サブエージェントを使って調査、コーディング、ファイル作成を行います。公式サイト、ドキュメント、[リポジトリ](https://github.com/bytedance/deer-flow)を2026年12月25日に確認してまとめました。PromptQuorumはインストールもテストもしていません。",
  "metaDescription": "DeerFlowは承認機能を有効にしない限り、人の確認なしでツールを実行します。Docker導入、ローカルモデル、必要な性能、制限を解説します。",
  "twitterDescription": "DeerFlow:サブエージェントとサンドボックスを備えた自己ホスト型エージェント。ツール承認は初期状態で無効です。",
  "audience": "調査・コーディング用エージェントを自分で運用し、何を実行できるかを把握したい技術者。",
  "readTime": "6分で読める",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow 使い方",
  "targetKeywords": [
    "deerflow 使い方",
    "deerflow レビュー",
    "deerflow ollama",
    "deerflow ローカルLLM",
    "bytedance deerflow",
    "deerflow docker",
    "deerflow インストール"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlowは自己ホスト型のWebワークスペースで、主エージェントが長い作業をサブエージェントに分担させます。モデルはOpenAI互換APIやローカルサーバーを利用します。** **コマンド実行やファイル書き込みができ、ツール呼び出しの人による承認は有効にするまでオフです。**",
  "quickAnswerTop": {
    "ja": {
      "question": "DeerFlowはローカルモデルで動きますか?",
      "answer": "はい。[設定例](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml)にはOllamaとvLLMの項目があります。READMEは、長いコンテキストと確実なツール呼び出しを持つモデルで最もよく動くとしています。",
      "bullets": [
        "自分で運用し、Dockerが推奨されています。",
        "設定例のWeb検索はDuckDuckGoを使います。",
        "バージョン2は1系のコードを含まない書き直しです。"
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
      "label": "DeerFlowを導入する前に",
      "anchor": "before-you-install"
    },
    {
      "label": "DeerFlowとは",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlowは長い作業を計画し、サブエージェントに任せ、サンドボックス内で処理するオープンソースのエージェント基盤です。"
        },
        {
          "type": "plain-terms",
          "text": "自分のPCやサーバーで起動してブラウザで開き、報告書などの仕事を頼むと、エージェントが検索、ファイル作成、コード実行を行います。"
        }
      ],
      "items": [
        "現行版は2026年11月4日公開の2.2.0で、12月25日にもコードのコミットがあり、更新停止の警告はありません。",
        "承認:実行時のツール承認は初期状態で無効です。",
        "モデル:OpenAI互換の接続先に加え、OllamaとvLLM向けの設定があります。",
        "ライセンスはMITで、ソフトの有料プランは見つかりませんでした。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "公式資料のみに基づきます。PromptQuorumはDeerFlowをインストール、実行、計測していません。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "DeerFlowを導入する前に",
      "content": "**ツールを実行させる前に、セキュリティガイドを読んでください。**",
      "items": [
        "deerflow.techのトップには出ていない点:[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md)によると承認が初期状態で無効のため、人の確認なしにツールが実行されます。`hitl_approval.enabled`で有効にできます。",
        "[セキュリティガイド](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md)は信頼できるローカル環境を前提とし、Gatewayの管理者アカウントはホストでのコード実行と同等だと述べています。",
        "同ガイドの対策なしにネットワークへ公開しないでください。Docker構成は既定で127.0.0.1で待ち受けます。",
        "性能も必要です。[デプロイガイド](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md)はローカル評価で4 vCPU、8 GB RAM、空き20 GBから、推奨は8 vCPUと16 GBで、ローカルモデルの分は別に見積もります。"
      ],
      "note": "2026年12月25日に確認。PromptQuorumはテストしていません。"
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "DeerFlowとは",
      "content": [
        "**DeerFlow(Deep Exploration and Efficient Research Flow)は深掘り調査の枠組みとして始まり、LangGraphとLangChain上の汎用エージェント基盤へ作り直されました。** 主エージェント、並列サブエージェント、記憶、スキル、サンドボックス内のファイル・シェル操作を組み合わせます。",
        "旧調査フレームワークは1.xブランチに残っています。リポジトリはBytePlusの任意のホスト型サービスも案内していますが、本記事では扱いません。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "入手方法",
      "content": [
        "**導入は開発者向けの作業です。リポジトリを取得し、ウィザードを実行してサービスを起動します。**"
      ],
      "columns": [
        "項目",
        "入手先"
      ],
      "rows": [
        {
          "項目": "Docker(推奨)",
          "入手先": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "項目": "ローカル開発",
          "入手先": "`make install`の後`make dev`。Node.js 22以降、pnpm、uv、nginxが必要"
        },
        {
          "項目": "公式サイト",
          "入手先": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "項目": "プライバシーポリシー",
          "入手先": "deerflow.techに該当ページは見つかりませんでした"
        },
        {
          "項目": "ソースコード",
          "入手先": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow)、MIT"
        }
      ],
      "note": "起動後はhttp://localhost:2026を開きます。[デプロイガイド](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md)はWindowsではGit Bashを求め、macOSとWindowsは開発・評価向けとしています。常時運用はLinuxとDockerが適しています。"
    },
    "features": {
      "id": "key-features",
      "title": "公式ドキュメントに記載の機能",
      "content": [
        "**以下はすべて公式ドキュメントの記載で、テストはしていません。**"
      ],
      "items": [
        "**サブエージェントと記憶。** 並列処理と長期記憶。",
        "**サンドボックス。** ローカル、Docker、Kubernetes、クラウド事業者。",
        "**スキルとMCP。** Markdownのスキルは必要時に読み込み、MCPサーバーでツールを追加。",
        "**チャット連携。** Feishu、Slack、Telegram、Discord、DingTalkなど。",
        "**定期実行とターミナルUI。** どちらも文書化されています。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "データの流れと権限",
      "content": [
        "**DeerFlowは自分のハードウェアで動きますが、ホスト型モデル、Web検索、チャット連携を使うとデータは外へ出ます。** [設定例](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml)はDuckDuckGo検索を有効にしており、検索語は外部サービスへ送られます。",
        "[設定ガイド](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)によると、LangSmithなどのトレースはDocker構成では初期状態で無効です。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorumは通信内容の調査や全設定の確認はしていません。"
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "確認できなかった点",
      "items": [
        "**結果の品質。** サイトにはデモの再生がありますが、本記事のためのタスク実行はしていません。",
        "**必要なローカルモデル。** 確認した資料に最小サイズの記載はありません。",
        "**所在国。** deerflow.techにプライバシーポリシーや運営者情報は見つかりませんでした。"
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
          "主な違い": "独自のWeb画面を持つ自律型エージェント"
        },
        {
          "アプリ": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / MIT",
          "主な違い": "Web、論文、手元の文書を出典付きで調べることに特化"
        },
        {
          "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
          "対応OS": "Mac, Windows, Linux",
          "価格 / ライセンス": "無料 / MIT",
          "主な違い": "ソフトウェア開発の作業に特化"
        }
      ],
      "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
    },
    "faq": {
      "id": "faq",
      "title": "よくある質問",
      "faqs": [
        {
          "q": "DeerFlowは無料ですか?",
          "a": "ソフトはMITライセンスです。ホスト型モデルや一部の検索・クラウドサンドボックスは各事業者が課金します。"
        },
        {
          "q": "以前の調査ツールDeerFlowと同じですか?",
          "a": "いいえ。READMEは2.0を全面的な書き直しとしており、1系は別ブランチです。"
        },
        {
          "q": "デスクトップ用インストーラーはありますか?",
          "a": "見つかりませんでした。文書化されているのはDocker、ローカル開発、Kubernetesです。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "結論",
      "content": "DeerFlowは、Dockerのサービスを運用でき、長い作業向けのサブエージェント型エージェントを自前の環境でローカルまたはホスト型モデルと使いたい人に向きます。デスクトップアプリより手間がかかり、設定、性能、セキュリティの調整が必要です。ツール承認を有効にし、信頼できないネットワークには置かないでください。出力の品質は検証していません。"
    },
    "sources": {
      "id": "sources",
      "title": "出典",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — 公式サイト、2026年12月25日確認。",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — 機能、導入、ライセンス、2026年12月25日確認。",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — 脅威モデル、2026年12月25日確認。",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — 承認設定、2026年12月25日確認。",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — 必要性能と対応環境、2026年12月25日確認。",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — 2026年11月4日公開版。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "関連記事",
      "items": [
        "[Agent Zero Review](/ja/power-local-llm/agent-zero-review) — 別の自己ホスト型自律エージェント。",
        "[Local Deep Research Review](/ja/power-local-llm/local-deep-research-review) — ローカル重視の調査エージェント。",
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
  "title": "DeerFlow 评测：工具审批默认关闭",
  "seoTitle": "DeerFlow 评测：工具调用审批默认是关闭的",
  "intro": "[DeerFlow](https://deerflow.tech) 是发布在字节跳动 GitHub 组织下的开源智能体系统，采用 MIT 许可证，通过子智能体完成调研、编程和文件生成。本文依据官网、文档和[代码仓库](https://github.com/bytedance/deer-flow)撰写，查阅日期为 2026年12月25日；PromptQuorum 未安装也未测试。",
  "metaDescription": "除非启用审批功能，DeerFlow 会在无人确认的情况下执行工具。本文依据官方文档介绍 Docker 部署、本地模型接入、硬件要求与主要限制。",
  "twitterDescription": "DeerFlow：带子智能体和沙箱的自托管智能体框架，工具审批默认关闭。",
  "audience": "想自托管调研与编程智能体、并了解它能执行什么的技术用户。",
  "readTime": "阅读约6分钟",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow 教程",
  "targetKeywords": [
    "deerflow 教程",
    "deerflow 评测",
    "deerflow ollama",
    "deerflow 本地模型",
    "字节 deerflow",
    "deerflow docker",
    "deerflow 部署"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow 是自托管的网页工作区，由主智能体把长任务分给子智能体，模型可以是兼容 OpenAI 接口的服务或本地服务器。** **它能执行命令和写入文件，而工具调用的人工审批在你开启之前一直是关闭的。**",
  "quickAnswerTop": {
    "zh": {
      "question": "DeerFlow 能使用本地模型吗？",
      "answer": "可以。[示例配置](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml)包含 Ollama 和 vLLM 条目。README 称长上下文、工具调用可靠的模型效果最好。",
      "bullets": [
        "需自行部署，推荐使用 Docker。",
        "示例配置使用 DuckDuckGo 进行网页搜索。",
        "2.0 是重写版本，与 1.x 不共享代码。"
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
      "label": "安装 DeerFlow 之前",
      "anchor": "before-you-install"
    },
    {
      "label": "DeerFlow 是什么？",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow 是一个开源智能体框架，能规划长任务、交给子智能体并在沙箱中工作。"
        },
        {
          "type": "plain-terms",
          "text": "在自己的电脑或服务器上启动后用浏览器打开，交给它一项工作（如撰写报告），智能体会搜索、写文件并运行代码。"
        }
      ],
      "items": [
        "当前版本是 2026年11月4日发布的 2.2.0，12月25日仍有代码提交，因此没有停更提醒。",
        "审批：运行时的工具审批默认关闭。",
        "模型：任何兼容 OpenAI 的接口，另有 Ollama 与 vLLM 专门设置。",
        "许可证为 MIT，未发现软件本身的付费方案。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "仅依据项目资料。PromptQuorum 未安装、运行或测量过 DeerFlow。"
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "安装 DeerFlow 之前",
      "content": "**让它执行工具之前，请先阅读安全指南。**",
      "items": [
        "deerflow.tech 首页没有突出说明：据 [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md)，审批默认关闭，工具调用可以不经人工审核就执行；可用 `hitl_approval.enabled` 开启。",
        "[安全指南](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md)指出其设计前提是可信的本地环境，Gateway 管理员账户等同于在主机上执行代码。",
        "未按指南加固前不要暴露到网络上；Docker 部署默认只监听 127.0.0.1。",
        "需要足够资源：[部署指南](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md)中本地试用起点为 4 vCPU、8 GB 内存和 20 GB 可用磁盘，推荐 8 vCPU 与 16 GB，本地模型另行估算。"
      ],
      "note": "查阅于 2026年12月25日；以上内容 PromptQuorum 均未测试。"
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "DeerFlow 是什么？",
      "content": [
        "**DeerFlow（Deep Exploration and Efficient Research Flow）最初是深度研究框架，后来基于 LangGraph 和 LangChain 重建为通用智能体框架。** 它结合主智能体、并行子智能体、记忆、技能，以及沙箱中的文件与命令操作。",
        "旧版研究框架保留在 1.x 分支。仓库还推荐 BytePlus 的可选托管服务，本文不作评价。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "获取方式",
      "content": [
        "**部署属于开发者操作：克隆仓库、运行向导、启动服务。**"
      ],
      "columns": [
        "项目",
        "获取途径"
      ],
      "rows": [
        {
          "项目": "Docker（推荐）",
          "获取途径": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "项目": "本地开发",
          "获取途径": "先 `make install` 再 `make dev`；需要 Node.js 22+、pnpm、uv 和 nginx"
        },
        {
          "项目": "官网",
          "获取途径": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "项目": "隐私政策",
          "获取途径": "deerflow.tech 上未找到隐私页面"
        },
        {
          "项目": "源代码",
          "获取途径": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow)，MIT"
        }
      ],
      "note": "启动后打开 http://localhost:2026。[部署指南](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md)要求 Windows 使用 Git Bash，并把 macOS 和 Windows 视为开发或评估环境；长期运行的服务器建议用 Linux 加 Docker。"
    },
    "features": {
      "id": "key-features",
      "title": "官方文档列出的功能",
      "content": [
        "**以下各项均来自项目文档，均未经测试。**"
      ],
      "items": [
        "**子智能体与记忆。** 并行执行与长期记忆。",
        "**沙箱。** 本地、Docker、Kubernetes 或云服务商。",
        "**技能与 MCP。** Markdown 技能按任务加载，MCP 服务器扩展工具。",
        "**聊天渠道。** 飞书、Slack、Telegram、Discord、钉钉等。",
        "**定时任务与终端界面。** 两者均有文档。"
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "数据流与权限",
      "content": [
        "**DeerFlow 运行在你的硬件上，但一旦使用云端模型、网页搜索或聊天渠道，数据就会外发。** [示例配置](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml)启用了 DuckDuckGo 搜索，查询会发送到外部服务。",
        "据[配置指南](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)，LangSmith 等追踪服务在 Docker 部署中默认关闭。"
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorum 未检查网络流量，也未逐项核对全部配置。"
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "我们无法核实的内容",
      "items": [
        "**结果质量。** 官网提供演示回放；本文没有运行任何任务。",
        "**本地模型要多大。** 所读资料没有给出最低规模。",
        "**公司所在地。** deerflow.tech 上未找到隐私政策或法律声明。"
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
          "主要区别": "带自有网页界面的自主智能体"
        },
        {
          "应用": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / MIT",
          "主要区别": "专注于网页、论文和自有文档的带引用调研"
        },
        {
          "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
          "平台": "Mac, Windows, Linux",
          "价格 / 许可证": "免费 / MIT",
          "主要区别": "专注于软件工程任务"
        }
      ],
      "note": "请在各项目页面核对许可证和平台；我们没有做过并排测试。"
    },
    "faq": {
      "id": "faq",
      "title": "常见问题",
      "faqs": [
        {
          "q": "DeerFlow 免费吗？",
          "a": "软件采用 MIT 许可证。云端模型以及部分搜索或云沙箱服务由各服务商收费。"
        },
        {
          "q": "它和以前的 DeerFlow 研究工具一样吗？",
          "a": "不一样。README 称 2.0 是彻底重写，1.x 有单独分支。"
        },
        {
          "q": "有桌面安装程序吗？",
          "a": "没有找到。文档给出的方式是 Docker、本地开发和 Kubernetes。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "结论",
      "content": "DeerFlow 适合能运维 Docker 服务、希望在自有环境中用子智能体处理长任务的人，模型可本地可云端。它比桌面应用要求更高：配置、资源和安全设置都要自己处理。请开启工具审批，并避免放在不可信网络中。PromptQuorum 未测试其输出效果。"
    },
    "sources": {
      "id": "sources",
      "title": "来源",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — 官方网站，查阅于 2026年12月25日。",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — 功能、部署与许可证，查阅于 2026年12月25日。",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — 威胁模型，查阅于 2026年12月25日。",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — 审批设置，查阅于 2026年12月25日。",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — 资源规划与支持平台，查阅于 2026年12月25日。",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — 2026年11月4日发布版本。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "相关阅读",
      "items": [
        "[Agent Zero Review](/zh/power-local-llm/agent-zero-review) — 另一款自托管自主智能体。",
        "[Local Deep Research Review](/zh/power-local-llm/local-deep-research-review) — 偏重本地的研究智能体。",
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
  "title": "مراجعة DeerFlow: الموافقة على الأدوات معطلة افتراضيًا",
  "seoTitle": "مراجعة DeerFlow: الموافقة على الأدوات معطلة مبدئيًا",
  "intro": "[DeerFlow](https://deerflow.tech) نظام وكلاء مفتوح المصدر برخصة MIT منشور ضمن منظمة ByteDance على GitHub، يبحث ويبرمج وينتج الملفات عبر وكلاء فرعيين. تستند هذه المراجعة إلى الموقع والتوثيق و[المستودع](https://github.com/bytedance/deer-flow) وقد قُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.",
  "metaDescription": "يشغّل DeerFlow الأدوات دون مراجعة بشرية ما لم تفعّل الموافقة. نشرح التثبيت عبر Docker والنماذج المحلية ومتطلبات العتاد وأبرز القيود.",
  "twitterDescription": "DeerFlow: منظومة وكلاء ذاتية الاستضافة بوكلاء فرعيين وبيئات معزولة، والموافقة على الأدوات معطلة افتراضيًا.",
  "audience": "المستخدمون التقنيون الذين يريدون استضافة وكيل بحث وبرمجة ومعرفة ما يمكنه تنفيذه.",
  "readTime": "6 دقائق للقراءة",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow بالعربية",
  "targetKeywords": [
    "deerflow بالعربية",
    "مراجعة deerflow",
    "deerflow ollama",
    "deerflow نموذج محلي",
    "bytedance deerflow",
    "deerflow docker",
    "تثبيت deerflow"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow مساحة عمل ويب تستضيفها بنفسك، يوزّع فيها وكيل رئيسي المهام الطويلة على وكلاء فرعيين، مع نموذج خلف واجهة متوافقة مع OpenAI أو خادم محلي.** **وهو قادر على تنفيذ الأوامر وكتابة الملفات، والموافقة البشرية على استدعاءات الأدوات متوقفة حتى تفعّلها.**",
  "quickAnswerTop": {
    "ar": {
      "question": "هل يعمل DeerFlow مع نماذج محلية؟",
      "answer": "نعم. يتضمن [ملف الإعداد المثال](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) مدخلات Ollama وvLLM. ويقول README إن أفضل أدائه مع نماذج ذات سياق طويل واستدعاء أدوات موثوق.",
      "bullets": [
        "تستضيفه بنفسك، ويُنصح بـ Docker.",
        "يستخدم الإعداد المثال DuckDuckGo للبحث في الويب.",
        "الإصدار 2 إعادة كتابة لا تشارك الإصدار 1 أي شيفرة."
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
      "label": "قبل تثبيت DeerFlow",
      "anchor": "before-you-install"
    },
    {
      "label": "ما هو DeerFlow؟",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow هيكل وكلاء مفتوح المصدر يخطط للمهام الطويلة ويوزّعها على وكلاء فرعيين ويعمل داخل بيئة معزولة."
        },
        {
          "type": "plain-terms",
          "text": "تشغّله على جهازك أو خادمك وتفتحه في المتصفح وتكلفه بعمل مثل تقرير، فيبحث الوكلاء ويكتبون الملفات وينفّذون الشيفرة."
        }
      ],
      "items": [
        "الإصدار الحالي 2.2.0 بتاريخ 4 نوفمبر 2026، مع إيداعات شيفرة في 25 ديسمبر 2026، فلا تحذير من توقف المشروع.",
        "الموافقة: الموافقة على الأدوات أثناء التشغيل معطلة افتراضيًا.",
        "النماذج: أي واجهة متوافقة مع OpenAI، إضافة إلى إعدادات Ollama وvLLM.",
        "الرخصة MIT، ولم نعثر على خطة مدفوعة للبرنامج."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "المعلومات من مصادر المشروع فقط. لم تثبّت PromptQuorum أداة DeerFlow ولم تشغّلها أو تقِس أداءها."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "قبل تثبيت DeerFlow",
      "content": "**اقرأ دليل الأمان قبل السماح بتشغيل الأدوات.**",
      "items": [
        "لا يظهر هذا في واجهة deerflow.tech: بحسب [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) قد تُنفَّذ الأدوات دون مراجعة بشرية لأن الموافقة معطلة افتراضيًا، ويمكن تفعيلها بـ `hitl_approval.enabled`.",
        "ينص [دليل الأمان](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) على أن التصميم يفترض بيئة محلية موثوقة، وأن حساب مسؤول Gateway يعادل تنفيذ الشيفرة على الجهاز المضيف.",
        "لا تعرّضه للشبكة دون إجراءات ذلك الدليل؛ فحزمة Docker تستمع على 127.0.0.1 افتراضيًا.",
        "خصّص موارد كافية: يبدأ [دليل النشر](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) للتقييم المحلي من 4 vCPU و8 GB RAM و20 GB من المساحة الفارغة، ويوصي بـ 8 vCPU و16 GB، ويحسب النموذج المحلي على حدة."
      ],
      "note": "قُرئت في 25 ديسمبر 2026؛ ولم تختبر PromptQuorum أيًا من ذلك."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "ما هو DeerFlow؟",
      "content": [
        "**بدأ DeerFlow (Deep Exploration and Efficient Research Flow) إطارًا للبحث المعمّق ثم أُعيد بناؤه هيكل وكلاء عامًا على LangGraph وLangChain.** ويجمع وكيلًا رئيسيًا ووكلاء فرعيين متوازين وذاكرة ومهارات وعملًا على الملفات وسطر الأوامر في بيئة معزولة.",
        "يبقى إطار البحث القديم على فرع 1.x. ويشير المستودع إلى خدمات مستضافة اختيارية من BytePlus لا تشملها المراجعة."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "طريقة الحصول عليه",
      "content": [
        "**التثبيت عمل للمطورين: استنساخ المستودع وتشغيل معالج الإعداد ثم بدء الخدمات.**"
      ],
      "columns": [
        "الخيار",
        "طريقة الحصول"
      ],
      "rows": [
        {
          "الخيار": "Docker (الموصى به)",
          "طريقة الحصول": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "الخيار": "التطوير المحلي",
          "طريقة الحصول": "`make install` ثم `make dev`؛ يتطلب Node.js 22+ وpnpm وuv وnginx"
        },
        {
          "الخيار": "الموقع الرسمي",
          "طريقة الحصول": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "الخيار": "سياسة الخصوصية",
          "طريقة الحصول": "لم نعثر على صفحة خصوصية في deerflow.tech"
        },
        {
          "الخيار": "الشيفرة المصدرية",
          "طريقة الحصول": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow)، MIT"
        }
      ],
      "note": "بعد البدء افتح http://localhost:2026. ويطلب [دليل النشر](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) استخدام Git Bash على Windows ويعد macOS وWindows بيئتين للتطوير أو التقييم؛ وللخادم الدائم يُفضّل Linux مع Docker."
    },
    "features": {
      "id": "key-features",
      "title": "الميزات بحسب توثيق المشروع",
      "content": [
        "**كل بند مأخوذ من توثيق المشروع، ولم يُختبر أي منها.**"
      ],
      "items": [
        "**الوكلاء الفرعيون والذاكرة.** عمال متوازون وذاكرة طويلة الأمد.",
        "**البيئات المعزولة.** محلية أو Docker أو Kubernetes أو مزوّدون سحابيون.",
        "**المهارات وMCP.** تُحمَّل مهارات Markdown حسب المهمة، وتضيف خوادم MCP أدوات.",
        "**قنوات المحادثة.** Feishu وSlack وTelegram وDiscord وDingTalk وغيرها.",
        "**المهام المجدولة وواجهة الطرفية.** كلاهما موثّق."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "تدفق البيانات والأذونات",
      "content": [
        "**يعمل DeerFlow على عتادك، لكن البيانات تخرج منه متى اخترت نموذجًا مستضافًا أو بحث ويب أو قناة محادثة.** يفعّل [ملف الإعداد المثال](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml) بحث DuckDuckGo، فتذهب الاستعلامات إلى خدمة خارجية.",
        "وبحسب [دليل الإعداد](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md) تكون خدمات التتبع مثل LangSmith معطلة افتراضيًا في نشر Docker."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "لم تفحص PromptQuorum حركة الشبكة ولم تراجع كل خيارات الإعداد."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "ما لم نتمكن من التحقق منه",
      "items": [
        "**جودة النتائج.** يعرض الموقع إعادة تشغيل لعروض توضيحية؛ ولم تُنفَّذ أي مهمة لهذه الصفحة.",
        "**النموذج المحلي الكافي.** لا تذكر المصادر المقروءة حدًا أدنى لحجمه.",
        "**مقر الشركة.** لم نعثر على سياسة خصوصية أو بيانات قانونية في deerflow.tech."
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
          "الفرق الرئيسي": "وكيل مستقل بواجهة ويب خاصة به"
        },
        {
          "التطبيق": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / MIT",
          "الفرق الرئيسي": "يركّز على البحث الموثّق في الويب والأوراق ومستنداتك"
        },
        {
          "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
          "المنصات": "Mac, Windows, Linux",
          "السعر / الرخصة": "مجاني / MIT",
          "الفرق الرئيسي": "يركّز على مهام هندسة البرمجيات"
        }
      ],
      "note": "تحقق من الرخصة والمنصات في صفحة كل مشروع؛ لم نختبر أيًا منها جنبًا إلى جنب."
    },
    "faq": {
      "id": "faq",
      "title": "الأسئلة الشائعة",
      "faqs": [
        {
          "q": "هل DeerFlow مجاني؟",
          "a": "البرنامج برخصة MIT. أما النماذج المستضافة وبعض خدمات البحث أو البيئات السحابية فيحاسب عليها مزوّدوها."
        },
        {
          "q": "هل هو أداة البحث القديمة نفسها؟",
          "a": "لا. يصف README الإصدار 2.0 بأنه إعادة كتابة كاملة، وللإصدار 1 فرع مستقل."
        },
        {
          "q": "هل يوجد مثبّت لسطح المكتب؟",
          "a": "لم نعثر على مثبّت. الطرق الموثّقة هي Docker والتطوير المحلي وKubernetes."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "الخلاصة",
      "content": "يناسب DeerFlow من يستطيع تشغيل خدمات Docker ويريد وكيلًا للمهام الطويلة بوكلاء فرعيين على بنيته الخاصة، بنماذج محلية أو مستضافة. وهو يتطلب أكثر من تطبيق مكتبي: إعدادًا وموارد وضبط أمان. فعّل الموافقة على الأدوات وأبقه خارج الشبكات غير الموثوقة. لم تختبر PromptQuorum نتائجه."
    },
    "sources": {
      "id": "sources",
      "title": "المصادر",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — الموقع الرسمي، قُرئ في 25 ديسمبر 2026.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — الميزات والإعداد والرخصة، قُرئ في 25 ديسمبر 2026.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — نموذج التهديدات، قُرئ في 25 ديسمبر 2026.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — إعدادات الموافقة، قُرئ في 25 ديسمبر 2026.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — تقدير الموارد والمنصات، قُرئ في 25 ديسمبر 2026.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — إصدار 4 نوفمبر 2026."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "مقالات ذات صلة",
      "items": [
        "[Agent Zero Review](/ar/power-local-llm/agent-zero-review) — وكيل مستقل آخر يُستضاف ذاتيًا.",
        "[Local Deep Research Review](/ar/power-local-llm/local-deep-research-review) — وكيل بحث يركّز على التشغيل المحلي.",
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
  "title": "DeerFlow 리뷰: 도구 승인 기능은 기본적으로 꺼져 있습니다",
  "seoTitle": "DeerFlow 리뷰: 도구 승인은 기본 꺼짐",
  "intro": "[DeerFlow](https://deerflow.tech)는 ByteDance의 GitHub 조직에서 MIT 라이선스로 공개한 오픈 소스 에이전트 시스템으로, 서브 에이전트를 통해 조사, 코딩, 파일 생성을 수행합니다. 공식 사이트, 문서, [저장소](https://github.com/bytedance/deer-flow)를 2026년 12월 25일에 확인해 작성했으며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
  "metaDescription": "DeerFlow는 승인 기능을 켜지 않으면 사람의 확인 없이 도구를 실행합니다. Docker 설치, 로컬 모델, 필요한 사양과 주요 한계를 설명합니다.",
  "twitterDescription": "DeerFlow: 서브 에이전트와 샌드박스를 갖춘 자체 호스팅 에이전트. 도구 승인은 기본적으로 꺼져 있습니다.",
  "audience": "조사·코딩 에이전트를 직접 운영하며 무엇을 실행할 수 있는지 알고 싶은 기술 사용자.",
  "readTime": "6분 읽기",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "deerflow 사용법",
  "targetKeywords": [
    "deerflow 사용법",
    "deerflow 리뷰",
    "deerflow ollama",
    "deerflow 로컬 모델",
    "바이트댄스 deerflow",
    "deerflow docker",
    "deerflow 설치"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [
    "Linux",
    "Mac",
    "Windows"
  ],
  "leadAnswerBlock": "**DeerFlow는 자체 호스팅 웹 작업 공간으로, 주 에이전트가 긴 작업을 서브 에이전트에게 나눕니다. 모델은 OpenAI 호환 API나 로컬 서버를 사용합니다.** **명령을 실행하고 파일을 쓸 수 있으며, 도구 호출에 대한 사람의 승인은 직접 켜기 전까지 꺼져 있습니다.**",
  "quickAnswerTop": {
    "ko": {
      "question": "DeerFlow는 로컬 모델로 동작합니까?",
      "answer": "그렇습니다. [예시 설정](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml)에 Ollama와 vLLM 항목이 있습니다. README는 긴 컨텍스트와 안정적인 도구 호출을 갖춘 모델에서 가장 잘 동작한다고 설명합니다.",
      "bullets": [
        "직접 운영하며 Docker가 권장됩니다.",
        "예시 설정은 웹 검색에 DuckDuckGo를 씁니다.",
        "2버전은 1버전 코드를 공유하지 않는 재작성판입니다."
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
      "label": "DeerFlow 설치 전에",
      "anchor": "before-you-install"
    },
    {
      "label": "DeerFlow란?",
      "anchor": "what-is-deerflow"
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
          "text": "DeerFlow는 긴 작업을 계획해 서브 에이전트에게 맡기고 샌드박스에서 처리하는 오픈 소스 에이전트 뼈대입니다."
        },
        {
          "type": "plain-terms",
          "text": "내 컴퓨터나 서버에서 실행해 브라우저로 열고 보고서 같은 일을 맡기면, 에이전트가 검색하고 파일을 쓰고 코드를 실행합니다."
        }
      ],
      "items": [
        "최신 버전은 2026년 11월 4일 공개된 2.2.0이며 12월 25일에도 코드 커밋이 있어 업데이트 중단 경고는 없습니다.",
        "승인: 실행 중 도구 승인은 기본적으로 비활성화되어 있습니다.",
        "모델: OpenAI 호환 연결과 Ollama·vLLM 전용 설정을 지원합니다.",
        "라이선스는 MIT이며 소프트웨어 유료 요금제는 찾지 못했습니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "프로젝트 자료만을 근거로 합니다. PromptQuorum은 DeerFlow를 설치, 실행, 측정하지 않았습니다."
        }
      ]
    },
    "beforeYouInstall": {
      "id": "before-you-install",
      "title": "DeerFlow 설치 전에",
      "content": "**도구를 실행하게 하기 전에 보안 안내서를 읽으십시오.**",
      "items": [
        "deerflow.tech 첫 화면에는 드러나지 않는 점: [Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md)에 따르면 승인이 기본적으로 꺼져 있어 사람의 검토 없이 도구가 실행될 수 있으며 `hitl_approval.enabled`로 켭니다.",
        "[보안 안내서](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md)는 신뢰할 수 있는 로컬 환경을 전제로 하며, Gateway 관리자 계정은 호스트에서의 코드 실행과 같다고 밝힙니다.",
        "안내서의 조치 없이 네트워크에 노출하지 마십시오. Docker 구성은 기본적으로 127.0.0.1에서만 대기합니다.",
        "자원이 필요합니다. [배포 안내서](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md)는 로컬 평가에 4 vCPU, 8 GB RAM, 여유 공간 20 GB를 시작점으로, 8 vCPU와 16 GB를 권장하며 로컬 모델 분량은 따로 계산합니다."
      ],
      "note": "2026년 12월 25일 확인. PromptQuorum은 어느 것도 테스트하지 않았습니다."
    },
    "overview": {
      "id": "what-is-deerflow",
      "title": "DeerFlow란?",
      "content": [
        "**DeerFlow(Deep Exploration and Efficient Research Flow)는 심층 조사 프레임워크로 시작해 LangGraph와 LangChain 기반의 범용 에이전트 뼈대로 다시 만들어졌습니다.** 주 에이전트, 병렬 서브 에이전트, 메모리, 스킬, 샌드박스의 파일·셸 작업을 결합합니다.",
        "이전 조사 프레임워크는 1.x 브랜치에 남아 있습니다. 저장소는 BytePlus의 선택형 호스팅 서비스도 안내하지만 여기서는 평가하지 않습니다."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "받는 방법",
      "content": [
        "**설치는 개발자 작업입니다. 저장소를 복제하고 마법사를 실행한 뒤 서비스를 시작합니다.**"
      ],
      "columns": [
        "항목",
        "방법"
      ],
      "rows": [
        {
          "항목": "Docker(권장)",
          "방법": "`git clone https://github.com/bytedance/deer-flow.git`, `make setup`, `make docker-start`"
        },
        {
          "항목": "로컬 개발",
          "방법": "`make install` 후 `make dev`. Node.js 22 이상, pnpm, uv, nginx 필요"
        },
        {
          "항목": "공식 웹사이트",
          "방법": "[deerflow.tech](https://deerflow.tech)"
        },
        {
          "항목": "개인정보 처리방침",
          "방법": "deerflow.tech에서 해당 페이지를 찾지 못했습니다"
        },
        {
          "항목": "소스 코드",
          "방법": "[bytedance/deer-flow](https://github.com/bytedance/deer-flow), MIT"
        }
      ],
      "note": "시작 후 http://localhost:2026을 엽니다. [배포 안내서](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md)는 Windows에서 Git Bash를 요구하며 macOS와 Windows를 개발·평가용으로 봅니다. 상시 서버는 Linux와 Docker가 적합합니다."
    },
    "features": {
      "id": "key-features",
      "title": "공식 문서에 나온 기능",
      "content": [
        "**아래 항목은 모두 프로젝트 문서의 내용이며 테스트하지 않았습니다.**"
      ],
      "items": [
        "**서브 에이전트와 메모리.** 병렬 작업과 장기 기억.",
        "**샌드박스.** 로컬, Docker, Kubernetes, 클라우드 제공사.",
        "**스킬과 MCP.** Markdown 스킬은 작업에 맞춰 불러오고 MCP 서버로 도구를 추가합니다.",
        "**채팅 채널.** Feishu, Slack, Telegram, Discord, DingTalk 등.",
        "**예약 작업과 터미널 UI.** 둘 다 문서화되어 있습니다."
      ]
    },
    "privacy": {
      "id": "privacy",
      "title": "데이터 흐름과 권한",
      "content": [
        "**DeerFlow는 내 하드웨어에서 실행되지만 호스팅 모델, 웹 검색, 채팅 채널을 쓰면 데이터가 밖으로 나갑니다.** [예시 설정](https://github.com/bytedance/deer-flow/blob/main/config.example.yaml)은 DuckDuckGo 검색을 켜 두므로 검색어가 외부 서비스로 전달됩니다.",
        "[설정 안내서](https://github.com/bytedance/deer-flow/blob/main/docs/guide/configuration.md)에 따르면 LangSmith 같은 추적 서비스는 Docker 배포에서 기본적으로 꺼져 있습니다."
      ],
      "callouts": [
        {
          "type": "note",
          "text": "PromptQuorum은 네트워크 트래픽을 살펴보거나 모든 설정을 확인하지 않았습니다."
        }
      ]
    },
    "whoShouldNotUse": {
      "id": "who-should-not-use",
      "title": "확인하지 못한 사항",
      "items": [
        "**결과 품질.** 사이트에 데모 재생이 있으나 이 글을 위해 작업을 실행하지는 않았습니다.",
        "**충분한 로컬 모델.** 확인한 자료에 최소 규모는 없습니다.",
        "**회사 소재지.** deerflow.tech에서 개인정보 처리방침이나 법적 고지를 찾지 못했습니다."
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
          "주요 차이": "자체 웹 화면을 갖춘 자율 에이전트"
        },
        {
          "앱": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / MIT",
          "주요 차이": "웹, 논문, 내 문서를 출처와 함께 조사하는 데 특화"
        },
        {
          "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
          "플랫폼": "Mac, Windows, Linux",
          "가격 / 라이선스": "무료 / MIT",
          "주요 차이": "소프트웨어 개발 작업에 특화"
        }
      ],
      "note": "라이선스와 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 없습니다."
    },
    "faq": {
      "id": "faq",
      "title": "자주 묻는 질문",
      "faqs": [
        {
          "q": "DeerFlow는 무료입니까?",
          "a": "소프트웨어는 MIT 라이선스입니다. 호스팅 모델과 일부 검색·클라우드 샌드박스 서비스는 해당 제공사가 청구합니다."
        },
        {
          "q": "예전 DeerFlow 조사 도구와 같습니까?",
          "a": "아닙니다. README는 2.0을 완전히 다시 쓴 버전이라고 설명하며 1버전은 별도 브랜치에 있습니다."
        },
        {
          "q": "데스크톱 설치 프로그램이 있습니까?",
          "a": "찾지 못했습니다. 문서화된 방법은 Docker, 로컬 개발, Kubernetes입니다."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "결론",
      "content": "DeerFlow는 Docker 서비스를 운영할 수 있고, 긴 작업을 서브 에이전트로 처리하는 에이전트를 자체 환경에서 로컬 또는 호스팅 모델과 쓰려는 사람에게 맞습니다. 데스크톱 앱보다 설정, 자원, 보안 조정에 손이 더 갑니다. 도구 승인을 켜고 신뢰할 수 없는 네트워크에는 두지 마십시오. 결과 품질은 확인하지 않았습니다."
    },
    "sources": {
      "id": "sources",
      "title": "출처",
      "items": [
        "[deerflow.tech](https://deerflow.tech/) — 공식 사이트, 2026년 12월 25일 확인.",
        "[DeerFlow README](https://github.com/bytedance/deer-flow) — 기능, 설치, 라이선스, 2026년 12월 25일 확인.",
        "[Security Notice](https://github.com/bytedance/deer-flow/blob/main/docs/guide/security.md) — 위협 모델, 2026년 12월 25일 확인.",
        "[Skills & Tools](https://github.com/bytedance/deer-flow/blob/main/docs/guide/skills-and-tools.md) — 승인 설정, 2026년 12월 25일 확인.",
        "[Deployment guide](https://github.com/bytedance/deer-flow/blob/main/docs/guide/deployment.md) — 필요 자원과 플랫폼, 2026년 12월 25일 확인.",
        "[Release v2.2.0](https://github.com/bytedance/deer-flow/releases/tag/v2.2.0) — 2026년 11월 4일 공개 버전."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "관련 글",
      "items": [
        "[Agent Zero Review](/ko/power-local-llm/agent-zero-review) — 또 다른 자체 호스팅 자율 에이전트.",
        "[Local Deep Research Review](/ko/power-local-llm/local-deep-research-review) — 로컬 중심의 조사 에이전트.",
        "[OpenHands Review](/ko/power-local-llm/openhands-review) — 오픈 소스 소프트웨어 개발 에이전트.",
        "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
      ]
    }
  }
  },
}
