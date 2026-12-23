// PipesHub Review: self-hosted enterprise search and context layer for agents (Apache-2.0 core, paid Business/Enterprise editions)
// Slug: pipeshub-review
// Facts read 2026-12-23 from github.com/pipeshub-ai/pipeshub-ai (README, LICENSE, releases, telemetry plug-in notes, Electron build notes), docs.pipeshub.com (quickstart) and pipeshub.com (home, privacy policy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-23, release v1.3.0 on 2026-11-22). HQ flag US from the terms (Delaware governing law, PipesHub, Inc.).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-en.webp",
    "title": "PipesHub Review: Self-Hosted Enterprise Search and Context Layer for Agents",
    "seoTitle": "PipesHub Review: Self-Hosted Enterprise Search, Ollama",
    "intro": "PipesHub is an open-source platform that connects Slack, Google Drive, Jira, GitHub and more than 50 other business systems and answers questions with citations. You host it yourself with Docker and can connect a local model through Ollama. This review covers installation, the local model setup, what the project says about data and what to compare.",
    "metaDescription": "PipesHub is an open-source, self-hosted enterprise search platform with cited answers and agents. Setup with Ollama, editions, data flow and limits.",
    "twitterDescription": "PipesHub review: self-hosted enterprise search with cited answers, 50+ connectors and MCP; local models through Ollama. Sources checked, not hands-on tested.",
    "audience": "IT teams and self-hosters who want cited answers across company tools, can run Docker and need to know what stays on their own servers.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "pipeshub review",
      "pipeshub self hosted",
      "pipeshub ollama",
      "open source enterprise search",
      "permission aware search"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub is an open-source platform that searches your company’s apps and answers with cited sources, for people and for agents through MCP and SDKs.** You self-host it with Docker or use the vendor’s cloud and bring your own models, so content stays on your servers only with local models such as Ollama. This review is based on the repository, documentation and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can PipesHub run entirely on local models?",
        "answer": "It can. The README says you can use any model provider or a local model through Ollama, with a local embedding server as the default; any cloud model you add receives the text sent to it.",
        "bullets": [
          "Apache-2.0 core; paid Business and Enterprise editions add features.",
          "One-command Docker installer; the docs name 4 CPU cores, a 16 GB-class machine and 20 GB of free disk.",
          "A chat model and an embedding model are both required during onboarding."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get PipesHub",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What PipesHub Does",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Local Model Setup with Ollama",
        "anchor": "local-setup"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub is an open-source platform that searches your company’s apps and answers with citations."
          },
          {
            "type": "plain-terms",
            "text": "You connect your work apps, ask a question and get an answer that cites its sources; the project says results follow each person’s access rights."
          }
        ],
        "items": [
          "Connects 50+ sources such as Slack, Google Drive, Jira, Confluence, GitHub and Microsoft 365.",
          "Includes deep research, a no-code agent builder, an MCP server and Python, TypeScript and Go SDKs.",
          "Version 1.3.0 was released on 22 November 2026.",
          "The README lists permission sync and SAML sign-on under the paid Business licence key.",
          "The Windows and Linux files on the Releases page are a desktop client for an existing server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get PipesHub",
        "content": [
          "**Run `curl -fsSL https://get.pipeshub.com/install | bash` in a terminal with Docker installed; the interactive installer sets up the stack and the web interface opens at `http://localhost:3000`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "Item": "Source code",
            "Link": "[PipesHub on GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.pipeshub.com/)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Quickstart](https://docs.pipeshub.com/quickstart)"
          },
          {
            "Item": "Hosted option",
            "Link": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "Item": "Desktop client",
            "Link": "[Releases (Windows and Linux files)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "A terminal with Docker (Compose 2.20 or later) is required; the README also shows how to download and read the install script before running it. It advises an HTTPS address on cloud servers because browsers can block requests over plain HTTP. The desktop files on the Releases page are, per the repository’s build notes, a client that asks for the address of a PipesHub server; they do not install the server."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "PipesHub"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "PipesHub": "1.3.0"
          },
          {
            "Attribute": "Last updated",
            "PipesHub": "23 December 2026"
          },
          {
            "Attribute": "Licence",
            "PipesHub": "Apache-2.0; ee folders under a separate Enterprise License"
          },
          {
            "Attribute": "Platform",
            "PipesHub": "Self-hosted: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            "Attribute": "Local models",
            "PipesHub": "Ollama and other model providers you configure"
          },
          {
            "Attribute": "Price",
            "PipesHub": "Community Edition free; paid Business and Enterprise (prices not listed)"
          },
          {
            "Attribute": "Maintainer",
            "PipesHub": "PipesHub, Inc. (open-source project and vendor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "What PipesHub Does",
        "content": [
          "**PipesHub connects the apps where company knowledge lives and lets people and agents search them with citations.** Connectors sync each source together with its permissions; the indexing pipeline parses, chunks and embeds the content and links records and people in a knowledge graph.",
          "Answers come from an agent loop that combines hybrid search, pattern matching, knowledge-graph navigation and reading whole documents, according to the README. It indexes PDF (including scans), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV and images; audio and video can be stored but are not indexed yet.",
          "Beyond search it offers deep research, a no-code agent builder, code execution for reports and charts, and an MCP server and client.",
          "The README reports first place among 39 systems on the EnterpriseRAG-Bench leaderboard as of 3 November 2026 and says its other benchmarks were run by the PipesHub team. PromptQuorum did not reproduce any of them."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup with Ollama",
        "content": [
          "**Choose a chat model and an embedding model during onboarding; Ollama is the local option the README names.** The quickstart says both are required and can be changed later in the workspace settings."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "Docker with Compose 2.20+",
            "Purpose": "The installer checks Docker, RAM and disk first"
          },
          {
            "Setting": "4 CPU cores, 16 GB, 20 GB disk",
            "Purpose": "Sizing in the quickstart; the eval type needs 8 GB"
          },
          {
            "Setting": "Slim, full or eval",
            "Purpose": "Deployment type asked by the installer; differences not described there"
          },
          {
            "Setting": "Chat model",
            "Purpose": "Any provider or a local model through Ollama, per the README"
          },
          {
            "Setting": "Embedding model",
            "Purpose": "A local embedding server is the default, per the README FAQ"
          },
          {
            "Setting": "Public HTTPS URL",
            "Purpose": "Written to `FRONTEND_PUBLIC_URL`; blank only for localhost use"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosting keeps documents on your servers only if the models and tools you connect are local too.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Cloud model providers you add receive the questions and text passages sent to them. PipesHub Cloud is a separate managed service; its privacy policy says it is deployed in the United States.",
          "The repository’s telemetry plug-in notes say usage telemetry is controlled by the `TELEMETRY_COLLECTION_FLAG` setting and each organisation’s Data Collection setting and that it sends no document or query content. PromptQuorum did not check what a default install sends.",
          "The privacy policy text read on 23 December 2026 does not mention self-hosted installs or telemetry.",
          "Per the README, permission sync (each person sees only what they can open in the source app) and SAML single sign-on are switched on by the paid Business licence key.",
          "Code in the `ee` folders can be read and run for free for development, testing or evaluation; the README says production use needs a Business licence key.",
          "Check your rights before indexing documents that contain other people’s personal data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub vs. Alternatives",
        "content": [
          "These also search company knowledge and answer with sources."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "PipesHub",
            "Pick it when": "You want connectors to many business apps, an MCP server and SDKs",
            "Price": "Community free; paid editions"
          },
          {
            "Tool": "[Onyx](/power-local-llm/onyx-review)",
            "Pick it when": "You want another open-source workplace search with connectors",
            "Price": "Free core; paid edition"
          },
          {
            "Tool": "[WeKnora](/power-local-llm/weknora-review)",
            "Pick it when": "You want agents and a wiki on uploaded documents",
            "Price": "Free, self-hosted"
          },
          {
            "Tool": "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Pick it when": "You want deep parsing of complex document layouts",
            "Price": "Free"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is PipesHub free?",
            "a": "The Community Edition is Apache-2.0 and free to self-host. The README describes a paid Business licence key (with a 14-day trial and a free development key) and an Enterprise Edition set up with the vendor; PromptQuorum found no prices on the homepage."
          },
          {
            "q": "Does it have an API or an MCP server?",
            "a": "Yes. The README lists an MCP server for clients such as Claude Code, Cursor and Codex, SDKs for Python, TypeScript and Go, and MCP client support for agents."
          },
          {
            "q": "Which languages does it come in?",
            "a": "The README has translations in 13 languages, including German, French, Spanish, Portuguese, Chinese, Japanese and Korean. PromptQuorum did not check which languages the web interface supports."
          },
          {
            "q": "Can I run it without Docker?",
            "a": "The repository contains a native install bundle for one computer, described in its deployment notes, but the README’s quick start and the release files do not offer it, so treat it as developer-oriented."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PipesHub suits IT teams that want one cited search layer over many company apps, for people and for agents, on their own server and are comfortable with Docker.",
          "The reservations: it needs a 16 GB-class machine plus a chat and an embedding model, permission sync belongs to the paid Business licence key, and PromptQuorum could not verify the benchmark claims or the telemetry default."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, features, editions and licence.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — version 1.3.0 and its files.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — requirements and installer steps.",
          "[Telemetry plug-in notes](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — what the build records.",
          "[Desktop build notes](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — the client asks for a server URL.",
          "[Privacy policy](https://www.pipeshub.com/privacy-policy) and [Terms](https://www.pipeshub.com/terms) — vendor entity and governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat options compared.",
          "[Onyx Review](/power-local-llm/onyx-review) — open-source workplace search.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-de.webp",
    "title": "PipesHub Test: Selbst gehostete Unternehmenssuche und Kontextschicht für Agenten",
    "seoTitle": "PipesHub Test: Unternehmenssuche selbst hosten, Ollama",
    "intro": "PipesHub ist eine Open-Source-Plattform, die Slack, Google Drive, Jira, GitHub und mehr als 50 weitere Geschäftssysteme verbindet und Fragen mit Quellenangaben beantwortet. Sie hosten sie selbst mit Docker und können über Ollama ein lokales Modell anbinden. Dieser Test zeigt Installation, lokale Einrichtung, was das Projekt zu Daten sagt und was sich zu vergleichen lohnt.",
    "metaDescription": "PipesHub ist eine selbst gehostete Open-Source-Suche für Unternehmen mit Quellenangaben und Agenten. Setup mit Ollama, Editionen, Datenfluss und Grenzen.",
    "twitterDescription": "PipesHub im Test: selbst gehostete Unternehmenssuche mit Quellen, 50+ Konnektoren und MCP; lokale Modelle über Ollama. Quellen geprüft, nicht selbst getestet.",
    "audience": "IT-Teams und Selbsthoster, die zitierte Antworten über Firmen-Tools hinweg wollen, Docker nutzen können und wissen müssen, was auf den eigenen Servern bleibt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "pipeshub test",
      "pipeshub selbst hosten",
      "pipeshub ollama",
      "open source unternehmenssuche",
      "berechtigungsbasierte suche"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub ist eine Open-Source-Plattform, die die Apps Ihres Unternehmens durchsucht und mit Quellenangaben antwortet, für Menschen und für Agenten über MCP und SDKs.** Sie hosten sie mit Docker selbst oder nutzen die Cloud des Anbieters und bringen eigene Modelle mit; Inhalte bleiben nur dann auf Ihren Servern, wenn die Modelle lokal sind, etwa Ollama. Dieser Test stützt sich auf Repository, Dokumentation und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft PipesHub vollständig mit lokalen Modellen?",
        "answer": "Das ist möglich. Laut README können Sie jeden Modellanbieter oder ein lokales Modell über Ollama nutzen, als Standard dient ein lokaler Embedding-Server; jedes Cloud-Modell, das Sie hinzufügen, erhält den gesendeten Text.",
        "bullets": [
          "Apache-2.0 im Kern; kostenpflichtige Business- und Enterprise-Editionen ergänzen Funktionen.",
          "Docker-Installer mit einem Befehl; die Doku nennt 4 CPU-Kerne, einen Rechner der 16-GB-Klasse und 20 GB freien Speicher.",
          "Beim Onboarding sind ein Chat-Modell und ein Embedding-Modell Pflicht."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "PipesHub holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was PipesHub macht",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Lokales Modell mit Ollama einrichten",
        "anchor": "local-setup"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub ist eine Open-Source-Plattform, die die Apps Ihres Unternehmens durchsucht und mit Quellenangaben antwortet."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden Ihre Arbeits-Apps, stellen eine Frage und erhalten eine Antwort mit Quellen; laut Projekt richten sich die Ergebnisse nach den Zugriffsrechten der einzelnen Person."
          }
        ],
        "items": [
          "Verbindet mehr als 50 Quellen wie Slack, Google Drive, Jira, Confluence, GitHub und Microsoft 365.",
          "Bietet Deep Research, einen No-Code-Agenten-Builder, einen MCP-Server sowie SDKs für Python, TypeScript und Go.",
          "Version 1.3.0 erschien am 22. November 2026.",
          "Die README führt Berechtigungs-Sync und SAML-Anmeldung unter dem kostenpflichtigen Business-Lizenzschlüssel auf.",
          "Die Windows- und Linux-Dateien auf der Releases-Seite sind ein Desktop-Client für einen bestehenden Server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PipesHub holen",
        "content": [
          "**Führen Sie `curl -fsSL https://get.pipeshub.com/install | bash` in einem Terminal mit installiertem Docker aus; der interaktive Installer richtet den Stack ein, und die Weboberfläche öffnet sich unter `http://localhost:3000`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[PipesHub auf GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.pipeshub.com/)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Schnellstart](https://docs.pipeshub.com/quickstart)"
          },
          {
            "Angebot": "Gehostete Option",
            "Link": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "Angebot": "Desktop-Client",
            "Link": "[Releases (Windows- und Linux-Dateien)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "Nötig ist ein Terminal mit Docker (Compose 2.20 oder neuer); die README zeigt auch, wie Sie das Installationsskript vor der Ausführung herunterladen und lesen. Auf Cloud-Servern empfiehlt sie eine HTTPS-Adresse, weil Browser Anfragen über reines HTTP blockieren können. Die Desktop-Dateien auf der Releases-Seite sind laut den Build-Hinweisen des Repositorys ein Client, der nach der Adresse eines PipesHub-Servers fragt; sie installieren den Server nicht."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "PipesHub"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "PipesHub": "1.3.0"
          },
          {
            "Merkmal": "Letztes Update",
            "PipesHub": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "PipesHub": "Apache-2.0; ee-Ordner unter separater Enterprise-Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "PipesHub": "Selbst gehostet: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            "Merkmal": "Lokale Modelle",
            "PipesHub": "Ollama und weitere von Ihnen konfigurierte Modellanbieter"
          },
          {
            "Merkmal": "Preis",
            "PipesHub": "Community Edition kostenlos; Business und Enterprise kostenpflichtig (Preise nicht genannt)"
          },
          {
            "Merkmal": "Betreiber",
            "PipesHub": "PipesHub, Inc. (Open-Source-Projekt und Anbieter)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "Was PipesHub macht",
        "content": [
          "**PipesHub verbindet die Apps, in denen das Firmenwissen liegt, und lässt Menschen und Agenten sie mit Quellenangaben durchsuchen.** Konnektoren synchronisieren jede Quelle samt Berechtigungen; die Indexierung zerlegt, gliedert und vektorisiert die Inhalte und verknüpft Datensätze und Personen in einem Wissensgraphen.",
          "Antworten entstehen laut README in einer Agentenschleife aus hybrider Suche, Mustersuche, Navigation im Wissensgraphen und dem Lesen ganzer Dokumente. Indexiert werden PDF (auch Scans), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV und Bilder; Audio und Video lassen sich speichern, werden aber noch nicht indexiert.",
          "Darüber hinaus gibt es Deep Research, einen No-Code-Agenten-Builder, Codeausführung für Berichte und Diagramme sowie einen MCP-Server und -Client.",
          "Die README nennt Platz 1 unter 39 Systemen in der EnterpriseRAG-Bench-Rangliste (Stand 3. November 2026) und sagt, die übrigen Benchmarks habe das PipesHub-Team selbst durchgeführt. PromptQuorum hat keinen davon nachgestellt."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell mit Ollama einrichten",
        "content": [
          "**Wählen Sie beim Onboarding ein Chat-Modell und ein Embedding-Modell; Ollama ist die lokale Option, die die README nennt.** Laut Schnellstart sind beide Pflicht und lassen sich später in den Workspace-Einstellungen ändern."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "Docker mit Compose 2.20+",
            "Zweck": "Der Installer prüft zuerst Docker, RAM und Speicher"
          },
          {
            "Einstellung": "4 CPU-Kerne, 16 GB, 20 GB Speicher",
            "Zweck": "Angaben aus dem Schnellstart; Typ eval braucht 8 GB"
          },
          {
            "Einstellung": "Slim, full oder eval",
            "Zweck": "Vom Installer abgefragter Typ; Unterschiede dort nicht beschrieben"
          },
          {
            "Einstellung": "Chat-Modell",
            "Zweck": "Beliebiger Anbieter oder lokal über Ollama, laut README"
          },
          {
            "Einstellung": "Embedding-Modell",
            "Zweck": "Standard ist ein lokaler Embedding-Server, laut README-FAQ"
          },
          {
            "Einstellung": "Öffentliche HTTPS-URL",
            "Zweck": "Wird in `FRONTEND_PUBLIC_URL` geschrieben; leer nur lokal"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbsthosting hält Dokumente nur dann auf Ihren Servern, wenn auch die angebundenen Modelle und Werkzeuge lokal sind.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Cloud-Modellanbieter, die Sie hinzufügen, erhalten die Fragen und die mitgesendeten Textstellen. PipesHub Cloud ist ein eigener verwalteter Dienst; laut dessen Datenschutzerklärung läuft er in den Vereinigten Staaten.",
          "Die Hinweise zum Telemetrie-Plug-in im Repository sagen, die Nutzungstelemetrie werde über die Einstellung `TELEMETRY_COLLECTION_FLAG` und die Data-Collection-Einstellung jeder Organisation gesteuert und sende weder Dokument- noch Abfrageinhalte. PromptQuorum hat nicht geprüft, was eine Standardinstallation sendet.",
          "Der am 23. Dezember 2026 gelesene Text der Datenschutzerklärung erwähnt weder selbst gehostete Installationen noch Telemetrie.",
          "Laut README werden Berechtigungs-Sync (jede Person sieht nur, was sie in der Quell-App öffnen darf) und SAML-Single-Sign-on durch den kostenpflichtigen Business-Lizenzschlüssel aktiviert.",
          "Code in den `ee`-Ordnern darf für Entwicklung, Tests oder Evaluierung kostenlos gelesen und ausgeführt werden; laut README braucht der Produktivbetrieb einen Business-Lizenzschlüssel.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter indexieren."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge durchsuchen Firmenwissen und antworten mit Quellen."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "PipesHub",
            "Sinnvoll, wenn": "Sie Konnektoren zu vielen Business-Apps, einen MCP-Server und SDKs wollen",
            "Preis": "Community kostenlos; Editionen kostenpflichtig"
          },
          {
            "Werkzeug": "[Onyx](/de/power-local-llm/onyx-review)",
            "Sinnvoll, wenn": "Sie eine weitere Open-Source-Arbeitsplatzsuche mit Konnektoren wollen",
            "Preis": "Kern kostenlos; Edition kostenpflichtig"
          },
          {
            "Werkzeug": "[WeKnora](/de/power-local-llm/weknora-review)",
            "Sinnvoll, wenn": "Sie Agenten und ein Wiki auf hochgeladenen Dokumenten wollen",
            "Preis": "Kostenlos, selbst gehostet"
          },
          {
            "Werkzeug": "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Sinnvoll, wenn": "Sie tiefe Analyse komplexer Dokumentlayouts wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist PipesHub kostenlos?",
            "a": "Die Community Edition steht unter Apache-2.0 und ist kostenlos selbst hostbar. Die README beschreibt einen kostenpflichtigen Business-Lizenzschlüssel (mit 14 Tagen Test und kostenlosem Entwicklungsschlüssel) und eine Enterprise Edition, die gemeinsam mit dem Anbieter eingerichtet wird; PromptQuorum fand auf der Startseite keine Preise."
          },
          {
            "q": "Gibt es eine API oder einen MCP-Server?",
            "a": "Ja. Die README nennt einen MCP-Server für Clients wie Claude Code, Cursor und Codex, SDKs für Python, TypeScript und Go sowie MCP-Client-Unterstützung für Agenten."
          },
          {
            "q": "In welchen Sprachen gibt es ihn?",
            "a": "Die README liegt in 13 Sprachen vor, darunter Deutsch, Französisch, Spanisch, Portugiesisch, Chinesisch, Japanisch und Koreanisch. PromptQuorum hat nicht geprüft, welche Sprachen die Weboberfläche unterstützt."
          },
          {
            "q": "Geht es ohne Docker?",
            "a": "Das Repository enthält ein natives Installationspaket für einen Rechner, beschrieben in den Deployment-Hinweisen; der Schnellstart der README und die Release-Dateien bieten es aber nicht an, betrachten Sie den Weg daher als entwicklerorientiert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "PipesHub passt zu IT-Teams, die eine zitierfähige Suchschicht über viele Firmen-Apps für Menschen und Agenten auf dem eigenen Server wollen und mit Docker zurechtkommen.",
          "Die Vorbehalte: Es braucht einen Rechner der 16-GB-Klasse sowie ein Chat- und ein Embedding-Modell, der Berechtigungs-Sync gehört zum kostenpflichtigen Business-Lizenzschlüssel, und PromptQuorum konnte weder die Benchmark-Angaben noch den Telemetrie-Standard überprüfen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, Funktionen, Editionen und Lizenz.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — Version 1.3.0 und ihre Dateien.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — Anforderungen und Installer-Schritte.",
          "[Hinweise zum Telemetrie-Plug-in](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — was der Build erfasst.",
          "[Hinweise zum Desktop-Build](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — der Client fragt nach einer Server-URL.",
          "[Datenschutzerklärung](https://www.pipeshub.com/privacy-policy) und [Nutzungsbedingungen](https://www.pipeshub.com/terms) — Anbieter und anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AnythingLLM, PrivateGPT und Open WebUI im Vergleich](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Optionen für Dokumentenchat.",
          "[Onyx Test](/de/power-local-llm/onyx-review) — Open-Source-Arbeitsplatzsuche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-es.webp",
    "title": "PipesHub: búsqueda empresarial autoalojada y capa de contexto para agentes",
    "seoTitle": "PipesHub: búsqueda empresarial autoalojada con Ollama",
    "intro": "PipesHub es una plataforma de código abierto que conecta Slack, Google Drive, Jira, GitHub y más de 50 sistemas de empresa más, y responde preguntas con citas. La alojas tú mismo con Docker y puedes conectar un modelo local mediante Ollama. Esta reseña cubre la instalación, la configuración local, lo que el proyecto dice sobre los datos y qué comparar.",
    "metaDescription": "PipesHub es una plataforma de código abierto de búsqueda empresarial autoalojada, con citas y agentes. Ajustes con Ollama, ediciones, datos y límites.",
    "twitterDescription": "Reseña de PipesHub: búsqueda empresarial autoalojada con citas, más de 50 conectores y MCP; modelos locales con Ollama. Fuentes revisadas, sin pruebas propias.",
    "audience": "Equipos de TI y autoalojadores que quieren respuestas citadas sobre las herramientas de la empresa, pueden usar Docker y necesitan saber qué queda en sus servidores.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "reseña pipeshub",
      "pipeshub autoalojado",
      "pipeshub ollama",
      "búsqueda empresarial código abierto",
      "búsqueda con permisos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub es una plataforma de código abierto que busca en las apps de tu empresa y responde con fuentes citadas, para personas y para agentes mediante MCP y SDK.** La autoalojas con Docker o usas la nube del proveedor, y traes tus propios modelos, así que el contenido solo queda en tus servidores con modelos locales como Ollama. Esta reseña se basa en el repositorio, la documentación y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede PipesHub funcionar solo con modelos locales?",
        "answer": "Sí puede. El README dice que puedes usar cualquier proveedor de modelos o un modelo local con Ollama, con un servidor de embeddings local por defecto; cualquier modelo en la nube que añadas recibe el texto que se le envía.",
        "bullets": [
          "Núcleo Apache-2.0; las ediciones de pago Business y Enterprise añaden funciones.",
          "Instalador Docker de un solo comando; la documentación indica 4 núcleos de CPU, un equipo de 16 GB y 20 GB de disco libre.",
          "En la configuración inicial son obligatorios un modelo de chat y uno de embeddings."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener PipesHub",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace PipesHub",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Modelo local con Ollama",
        "anchor": "local-setup"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub es una plataforma de código abierto que busca en las apps de tu empresa y responde con citas."
          },
          {
            "type": "plain-terms",
            "text": "Conectas tus apps de trabajo, haces una pregunta y recibes una respuesta con sus fuentes; según el proyecto, los resultados siguen los permisos de acceso de cada persona."
          }
        ],
        "items": [
          "Conecta más de 50 fuentes como Slack, Google Drive, Jira, Confluence, GitHub y Microsoft 365.",
          "Incluye investigación profunda, un creador de agentes sin código, un servidor MCP y SDK para Python, TypeScript y Go.",
          "La versión 1.3.0 se publicó el 22 de noviembre de 2026.",
          "El README sitúa la sincronización de permisos y el inicio de sesión SAML bajo la clave de licencia Business de pago.",
          "Los archivos de Windows y Linux de la página de versiones son un cliente de escritorio para un servidor existente."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener PipesHub",
        "content": [
          "**Ejecuta `curl -fsSL https://get.pipeshub.com/install | bash` en un terminal con Docker instalado; el instalador interactivo prepara el conjunto de servicios y la interfaz web se abre en `http://localhost:3000`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[PipesHub en GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.pipeshub.com/)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Inicio rápido](https://docs.pipeshub.com/quickstart)"
          },
          {
            "Elemento": "Opción alojada",
            "Enlace": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "Elemento": "Cliente de escritorio",
            "Enlace": "[Versiones (archivos de Windows y Linux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "Hace falta un terminal con Docker (Compose 2.20 o posterior); el README también explica cómo descargar y leer el script de instalación antes de ejecutarlo. En servidores en la nube recomienda una dirección HTTPS, porque los navegadores pueden bloquear peticiones por HTTP simple. Los archivos de escritorio de la página de versiones son, según las notas de compilación del repositorio, un cliente que pide la dirección de un servidor PipesHub; no instalan el servidor."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "PipesHub"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "PipesHub": "1.3.0"
          },
          {
            "Atributo": "Última actualización",
            "PipesHub": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "PipesHub": "Apache-2.0; carpetas ee bajo una licencia Enterprise aparte"
          },
          {
            "Atributo": "Plataforma",
            "PipesHub": "Autoalojada: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            "Atributo": "Modelos locales",
            "PipesHub": "Ollama y otros proveedores de modelos que configures"
          },
          {
            "Atributo": "Precio",
            "PipesHub": "Community Edition gratis; Business y Enterprise de pago (sin precios publicados)"
          },
          {
            "Atributo": "Mantenedor",
            "PipesHub": "PipesHub, Inc. (proyecto de código abierto y proveedor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "Qué hace PipesHub",
        "content": [
          "**PipesHub conecta las apps donde vive el conocimiento de la empresa y deja que personas y agentes busquen en ellas con citas.** Los conectores sincronizan cada fuente junto con sus permisos; la canalización de indexado analiza, divide y vectoriza el contenido y enlaza registros y personas en un grafo de conocimiento.",
          "Según el README, las respuestas salen de un bucle de agente que combina búsqueda híbrida, coincidencia de patrones, navegación por el grafo y lectura de documentos completos. Indexa PDF (también escaneados), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV e imágenes; el audio y el vídeo se pueden guardar, pero aún no se indexan.",
          "Además ofrece investigación profunda, un creador de agentes sin código, ejecución de código para informes y gráficos, y un servidor y cliente MCP.",
          "El README indica el primer puesto entre 39 sistemas en la clasificación EnterpriseRAG-Bench a 3 de noviembre de 2026 y dice que el equipo de PipesHub ejecutó sus otras pruebas. PromptQuorum no reprodujo ninguna."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelo local con Ollama",
        "content": [
          "**Elige un modelo de chat y un modelo de embeddings durante la configuración inicial; Ollama es la opción local que cita el README.** El inicio rápido dice que ambos son obligatorios y que se pueden cambiar después en los ajustes del espacio de trabajo."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Docker con Compose 2.20+",
            "Para qué sirve": "El instalador comprueba antes Docker, RAM y disco"
          },
          {
            "Ajuste": "4 núcleos, 16 GB, 20 GB de disco",
            "Para qué sirve": "Cifras del inicio rápido; el tipo eval necesita 8 GB"
          },
          {
            "Ajuste": "Slim, full o eval",
            "Para qué sirve": "Tipo que pregunta el instalador; allí no se explican las diferencias"
          },
          {
            "Ajuste": "Modelo de chat",
            "Para qué sirve": "Cualquier proveedor o uno local con Ollama, según el README"
          },
          {
            "Ajuste": "Modelo de embeddings",
            "Para qué sirve": "Por defecto un servidor local, según las FAQ del README"
          },
          {
            "Ajuste": "URL HTTPS pública",
            "Para qué sirve": "Se guarda en `FRONTEND_PUBLIC_URL`; vacía solo en local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Alojarla tú mismo mantiene los documentos en tus servidores solo si los modelos y herramientas que conectas también son locales.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Los proveedores de modelos en la nube que añadas reciben las preguntas y los fragmentos de texto enviados. PipesHub Cloud es un servicio gestionado aparte; su política de privacidad dice que se despliega en Estados Unidos.",
          "Las notas del complemento de telemetría del repositorio dicen que la telemetría de uso se controla con el ajuste `TELEMETRY_COLLECTION_FLAG` y con el ajuste Data Collection de cada organización, y que no envía contenido de documentos ni de consultas. PromptQuorum no comprobó qué envía una instalación por defecto.",
          "El texto de la política de privacidad leído el 23 de diciembre de 2026 no menciona instalaciones autoalojadas ni telemetría.",
          "Según el README, la sincronización de permisos (cada persona ve solo lo que puede abrir en la app de origen) y el inicio de sesión único SAML se activan con la clave de licencia Business de pago.",
          "El código de las carpetas `ee` se puede leer y ejecutar gratis para desarrollo, pruebas o evaluación; el README dice que el uso en producción requiere una clave Business.",
          "Comprueba tus derechos antes de indexar documentos con datos personales de terceros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub frente a las alternativas",
        "content": [
          "Estas herramientas también buscan en el conocimiento de la empresa y responden con fuentes."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "PipesHub",
            "Elígela si": "quieres conectores a muchas apps de empresa, un servidor MCP y SDK",
            "Precio": "Community gratis; ediciones de pago"
          },
          {
            "Herramienta": "[Onyx](/es/power-local-llm/onyx-review)",
            "Elígela si": "quieres otra búsqueda de trabajo de código abierto con conectores",
            "Precio": "Núcleo gratis; edición de pago"
          },
          {
            "Herramienta": "[WeKnora](/es/power-local-llm/weknora-review)",
            "Elígela si": "quieres agentes y un wiki sobre documentos subidos",
            "Precio": "Gratis, autoalojada"
          },
          {
            "Herramienta": "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Elígela si": "quieres un análisis profundo de diseños de documento complejos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "quieres una app de escritorio para chatear con archivos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis PipesHub?",
            "a": "La Community Edition es Apache-2.0 y se puede autoalojar gratis. El README describe una clave de licencia Business de pago (con 14 días de prueba y una clave de desarrollo gratuita) y una Enterprise Edition que se prepara con el proveedor; PromptQuorum no encontró precios en la página de inicio."
          },
          {
            "q": "¿Tiene API o servidor MCP?",
            "a": "Sí. El README menciona un servidor MCP para clientes como Claude Code, Cursor y Codex, SDK para Python, TypeScript y Go, y compatibilidad con cliente MCP para agentes."
          },
          {
            "q": "¿En qué idiomas está?",
            "a": "El README tiene traducciones a 13 idiomas, entre ellos alemán, francés, español, portugués, chino, japonés y coreano. PromptQuorum no comprobó qué idiomas admite la interfaz web."
          },
          {
            "q": "¿Se puede usar sin Docker?",
            "a": "El repositorio contiene un paquete de instalación nativo para un solo equipo, descrito en sus notas de despliegue, pero el inicio rápido del README y los archivos de versión no lo ofrecen; trátalo como una vía para desarrolladores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "PipesHub encaja con equipos de TI que quieren una capa de búsqueda con citas sobre muchas apps de empresa, para personas y agentes, en su propio servidor y que se manejan con Docker.",
          "Las reservas: necesita un equipo de 16 GB más un modelo de chat y uno de embeddings, la sincronización de permisos pertenece a la clave Business de pago, y PromptQuorum no pudo verificar las afirmaciones de rendimiento ni el valor por defecto de la telemetría."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, funciones, ediciones y licencia.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — versión 1.3.0 y sus archivos.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — requisitos y pasos del instalador.",
          "[Notas del complemento de telemetría](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — qué registra la compilación.",
          "[Notas de la compilación de escritorio](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — el cliente pide la URL de un servidor.",
          "[Política de privacidad](https://www.pipeshub.com/privacy-policy) y [Términos](https://www.pipeshub.com/terms) — entidad del proveedor y ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AnythingLLM, PrivateGPT y Open WebUI comparados](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opciones de chat con documentos.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review) — búsqueda de trabajo de código abierto.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-fr.webp",
    "title": "PipesHub : recherche d’entreprise auto-hébergée et couche de contexte pour agents",
    "seoTitle": "PipesHub : recherche d’entreprise auto-hébergée, Ollama",
    "intro": "PipesHub est une plateforme open source qui relie Slack, Google Drive, Jira, GitHub et plus de 50 autres systèmes métier, et répond aux questions avec des citations. Vous l’hébergez vous-même avec Docker et pouvez brancher un modèle local via Ollama. Ce test couvre l’installation, la configuration locale, ce que le projet dit des données et quoi comparer.",
    "metaDescription": "PipesHub est une plateforme open source de recherche d’entreprise auto-hébergée, avec citations et agents. Réglages Ollama, éditions, données et limites.",
    "twitterDescription": "Test de PipesHub : recherche d’entreprise auto-hébergée avec citations, plus de 50 connecteurs et MCP ; modèles locaux via Ollama. Sources vérifiées, non testé en pratique.",
    "audience": "Équipes informatiques et auto-hébergeurs qui veulent des réponses citées sur les outils de l’entreprise, savent utiliser Docker et doivent savoir ce qui reste sur leurs serveurs.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "test pipeshub",
      "pipeshub auto-hébergé",
      "pipeshub ollama",
      "recherche d’entreprise open source",
      "recherche avec permissions"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub est une plateforme open source qui fouille les applications de votre entreprise et répond avec des sources citées, pour les personnes et pour les agents via MCP et SDK.** Vous l’auto-hébergez avec Docker ou utilisez le cloud de l’éditeur, et vous apportez vos modèles : le contenu ne reste sur vos serveurs qu’avec des modèles locaux comme Ollama. Ce test repose sur le dépôt, la documentation et le site, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "PipesHub peut-il fonctionner uniquement avec des modèles locaux ?",
        "answer": "Oui, c’est possible. Le README indique que vous pouvez utiliser n’importe quel fournisseur de modèles ou un modèle local via Ollama, avec un serveur d’embeddings local par défaut ; tout modèle cloud ajouté reçoit le texte qui lui est envoyé.",
        "bullets": [
          "Cœur sous Apache-2.0 ; les éditions payantes Business et Enterprise ajoutent des fonctions.",
          "Installateur Docker en une commande ; la doc indique 4 cœurs, une machine de 16 Go et 20 Go de disque libre.",
          "Un modèle de chat et un modèle d’embeddings sont obligatoires à la première configuration."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir PipesHub",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait PipesHub",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Modèle local avec Ollama",
        "anchor": "local-setup"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub est une plateforme open source qui fouille les applications de votre entreprise et répond avec des citations."
          },
          {
            "type": "plain-terms",
            "text": "Vous connectez vos applications de travail, posez une question et obtenez une réponse avec ses sources ; selon le projet, les résultats suivent les droits d’accès de chaque personne."
          }
        ],
        "items": [
          "Relie plus de 50 sources comme Slack, Google Drive, Jira, Confluence, GitHub et Microsoft 365.",
          "Propose la recherche approfondie, un créateur d’agents sans code, un serveur MCP et des SDK Python, TypeScript et Go.",
          "La version 1.3.0 est sortie le 22 novembre 2026.",
          "Le README place la synchronisation des permissions et la connexion SAML sous la clé de licence Business payante.",
          "Les fichiers Windows et Linux de la page des versions sont un client de bureau pour un serveur existant."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir PipesHub",
        "content": [
          "**Exécutez `curl -fsSL https://get.pipeshub.com/install | bash` dans un terminal où Docker est installé ; l’installateur interactif met en place la pile et l’interface web s’ouvre sur `http://localhost:3000`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[PipesHub sur GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.pipeshub.com/)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Démarrage rapide](https://docs.pipeshub.com/quickstart)"
          },
          {
            "Élément": "Option hébergée",
            "Lien": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "Élément": "Client de bureau",
            "Lien": "[Versions (fichiers Windows et Linux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "Il faut un terminal avec Docker (Compose 2.20 ou plus) ; le README montre aussi comment télécharger et lire le script d’installation avant de l’exécuter. Sur un serveur cloud, il conseille une adresse HTTPS, car les navigateurs peuvent bloquer les requêtes en HTTP simple. Les fichiers de bureau de la page des versions sont, d’après les notes de compilation du dépôt, un client qui demande l’adresse d’un serveur PipesHub ; ils n’installent pas le serveur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "PipesHub"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "PipesHub": "1.3.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "PipesHub": "23 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "PipesHub": "Apache-2.0 ; dossiers ee sous licence Enterprise distincte"
          },
          {
            "Attribut": "Plateforme",
            "PipesHub": "Auto-hébergée : Docker Compose, Kubernetes (Helm) ; PipesHub Cloud"
          },
          {
            "Attribut": "Modèles locaux",
            "PipesHub": "Ollama et d’autres fournisseurs de modèles que vous configurez"
          },
          {
            "Attribut": "Prix",
            "PipesHub": "Community Edition gratuite ; Business et Enterprise payantes (prix non indiqués)"
          },
          {
            "Attribut": "Mainteneur",
            "PipesHub": "PipesHub, Inc. (projet open source et éditeur)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "Ce que fait PipesHub",
        "content": [
          "**PipesHub relie les applications où vit la connaissance de l’entreprise et permet aux personnes et aux agents d’y chercher avec des citations.** Les connecteurs synchronisent chaque source avec ses permissions ; le pipeline d’indexation analyse, découpe et vectorise le contenu et relie enregistrements et personnes dans un graphe de connaissances.",
          "D’après le README, les réponses viennent d’une boucle d’agent qui combine recherche hybride, recherche de motifs, navigation dans le graphe et lecture de documents entiers. Il indexe les PDF (scans compris), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV et images ; l’audio et la vidéo peuvent être stockés mais ne sont pas encore indexés.",
          "Il propose aussi la recherche approfondie, un créateur d’agents sans code, l’exécution de code pour rapports et graphiques, et un serveur et client MCP.",
          "Le README annonce la première place parmi 39 systèmes au classement EnterpriseRAG-Bench au 3 novembre 2026 et précise que ses autres tests ont été menés par l’équipe PipesHub. PromptQuorum n’en a reproduit aucun."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèle local avec Ollama",
        "content": [
          "**Choisissez un modèle de chat et un modèle d’embeddings lors de la première configuration ; Ollama est l’option locale citée par le README.** Le démarrage rapide indique que les deux sont obligatoires et modifiables plus tard dans les paramètres de l’espace de travail."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Docker avec Compose 2.20+",
            "Rôle": "L’installateur vérifie d’abord Docker, RAM et disque"
          },
          {
            "Réglage": "4 cœurs, 16 Go, 20 Go de disque",
            "Rôle": "Valeurs du démarrage rapide ; le type eval demande 8 Go"
          },
          {
            "Réglage": "Slim, full ou eval",
            "Rôle": "Type demandé par l’installateur ; écarts non décrits"
          },
          {
            "Réglage": "Modèle de chat",
            "Rôle": "Tout fournisseur ou un modèle local via Ollama, selon le README"
          },
          {
            "Réglage": "Modèle d’embeddings",
            "Rôle": "Serveur local par défaut, selon la FAQ du README"
          },
          {
            "Réglage": "URL HTTPS publique",
            "Rôle": "Écrite dans `FRONTEND_PUBLIC_URL` ; vide en local seulement"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’auto-hébergement ne garde les documents sur vos serveurs que si les modèles et outils connectés sont eux aussi locaux.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Les fournisseurs de modèles cloud que vous ajoutez reçoivent les questions et les passages de texte envoyés. PipesHub Cloud est un service géré distinct ; sa politique de confidentialité indique qu’il est déployé aux États-Unis.",
          "Les notes du plug-in de télémétrie du dépôt disent que la télémétrie d’usage est pilotée par le réglage `TELEMETRY_COLLECTION_FLAG` et par le réglage Data Collection de chaque organisation, et qu’elle n’envoie aucun contenu de document ni de requête. PromptQuorum n’a pas vérifié ce qu’envoie une installation par défaut.",
          "Le texte de la politique de confidentialité lu le 23 décembre 2026 ne mentionne ni les installations auto-hébergées ni la télémétrie.",
          "Selon le README, la synchronisation des permissions (chacun ne voit que ce qu’il peut ouvrir dans l’application d’origine) et l’authentification unique SAML sont activées par la clé de licence Business payante.",
          "Le code des dossiers `ee` peut être lu et exécuté gratuitement pour le développement, les tests ou l’évaluation ; le README précise que la production exige une clé Business.",
          "Vérifiez vos droits avant d’indexer des documents contenant des données personnelles de tiers."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub face aux alternatives",
        "content": [
          "Ces outils cherchent aussi dans la connaissance de l’entreprise et répondent avec des sources."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "PipesHub",
            "À choisir si": "vous voulez des connecteurs vers de nombreuses applications métier, un serveur MCP et des SDK",
            "Prix": "Community gratuite ; éditions payantes"
          },
          {
            "Outil": "[Onyx](/fr/power-local-llm/onyx-review)",
            "À choisir si": "vous voulez une autre recherche de travail open source avec connecteurs",
            "Prix": "Cœur gratuit ; édition payante"
          },
          {
            "Outil": "[WeKnora](/fr/power-local-llm/weknora-review)",
            "À choisir si": "vous voulez des agents et un wiki sur des documents importés",
            "Prix": "Gratuit, auto-hébergé"
          },
          {
            "Outil": "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "À choisir si": "vous voulez une analyse fine de mises en page complexes",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "vous voulez une application de bureau pour discuter avec des fichiers",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PipesHub est-il gratuit ?",
            "a": "La Community Edition est sous Apache-2.0 et s’auto-héberge gratuitement. Le README décrit une clé de licence Business payante (avec 14 jours d’essai et une clé de développement gratuite) et une Enterprise Edition mise en place avec l’éditeur ; PromptQuorum n’a trouvé aucun prix sur la page d’accueil."
          },
          {
            "q": "Existe-t-il une API ou un serveur MCP ?",
            "a": "Oui. Le README cite un serveur MCP pour des clients comme Claude Code, Cursor et Codex, des SDK Python, TypeScript et Go, et la prise en charge d’un client MCP pour les agents."
          },
          {
            "q": "En quelles langues est-il disponible ?",
            "a": "Le README existe en 13 langues, dont l’allemand, le français, l’espagnol, le portugais, le chinois, le japonais et le coréen. PromptQuorum n’a pas vérifié les langues de l’interface web."
          },
          {
            "q": "Peut-on l’utiliser sans Docker ?",
            "a": "Le dépôt contient un paquet d’installation natif pour un seul ordinateur, décrit dans ses notes de déploiement, mais le démarrage rapide du README et les fichiers de version ne le proposent pas ; considérez-le comme une voie pour développeurs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PipesHub convient aux équipes informatiques qui veulent une couche de recherche avec citations sur de nombreuses applications d’entreprise, pour les personnes et les agents, sur leur propre serveur, et qui maîtrisent Docker.",
          "Les réserves : il exige une machine de 16 Go plus un modèle de chat et un modèle d’embeddings, la synchronisation des permissions relève de la clé Business payante, et PromptQuorum n’a pu vérifier ni les résultats de benchmark annoncés ni le réglage de télémétrie par défaut."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, fonctions, éditions et licence.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — version 1.3.0 et ses fichiers.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — prérequis et étapes de l’installateur.",
          "[Notes du plug-in de télémétrie](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — ce que la compilation enregistre.",
          "[Notes de la compilation de bureau](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — le client demande l’URL d’un serveur.",
          "[Politique de confidentialité](https://www.pipeshub.com/privacy-policy) et [Conditions](https://www.pipeshub.com/terms) — entité de l’éditeur et droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[AnythingLLM, PrivateGPT et Open WebUI comparés](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — options de chat avec documents.",
          "[Test d’Onyx](/fr/power-local-llm/onyx-review) — recherche de travail open source.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-ja.webp",
    "title": "PipesHubレビュー：セルフホストできる企業内検索とエージェント向けコンテキスト層",
    "seoTitle": "PipesHubレビュー：セルフホスト型の企業内検索と使い方",
    "intro": "PipesHubは、Slack、Google Drive、Jira、GitHubなど50を超える業務システムをつなぎ、出典付きで質問に答えるオープンソースのプラットフォームです。Dockerで自分でホストでき、Ollama経由でローカルモデルも接続できます。このレビューでは、導入方法、ローカルモデルの設定、データについてプロジェクトが述べていること、比較対象を紹介します。",
    "metaDescription": "PipesHubは出典付きの回答とエージェントを備えた、セルフホスト型のオープンソース企業内検索です。Ollamaでの設定、エディション、データの流れ、制約を解説します。",
    "twitterDescription": "PipesHubレビュー：出典付き回答、50以上のコネクタ、MCPに対応するセルフホスト型企業内検索。Ollamaでローカルモデルも利用可。情報源を確認、実機テストなし。",
    "audience": "社内ツール全体から出典付きの回答を得たく、Dockerを扱え、自社サーバーに何が残るかを知りたい情報システム部門やセルフホスト利用者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "pipeshub レビュー",
      "pipeshub セルフホスト",
      "pipeshub ollama",
      "オープンソース 企業内検索",
      "権限対応 検索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHubは、社内アプリを横断検索して出典付きで答えるオープンソースのプラットフォームで、人にもMCPやSDK経由のエージェントにも使えます。** Dockerでセルフホストするか、提供元のクラウドを使い、モデルは自分で用意します。そのため、内容が自社サーバーに留まるのはOllamaなどのローカルモデルを使う場合に限られます。このレビューはリポジトリ、ドキュメント、公式サイトに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "PipesHubはローカルモデルだけで動かせますか？",
        "answer": "動かせます。READMEによれば、任意のモデル提供元またはOllama経由のローカルモデルを使え、埋め込みは既定でローカルサーバーです。追加したクラウドモデルには、送信したテキストが渡ります。",
        "bullets": [
          "コアはApache-2.0で、有料のBusinessとEnterpriseエディションが機能を追加します。",
          "Dockerインストーラーは1コマンドで、ドキュメントでは4コア、16GBクラスのマシン、空き容量20GBが目安です。",
          "初期設定ではチャットモデルと埋め込みモデルの両方が必須です。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "PipesHubの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "PipesHubでできること",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Ollamaでローカルモデルを設定する",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHubは、社内アプリを横断検索して出典付きで答えるオープンソースのプラットフォームです。"
          },
          {
            "type": "plain-terms",
            "text": "業務アプリをつなぎ、質問すると出典付きの回答が返ります。プロジェクトによれば、結果は各ユーザーのアクセス権に従います。"
          }
        ],
        "items": [
          "Slack、Google Drive、Jira、Confluence、GitHub、Microsoft 365など50以上のソースに接続します。",
          "ディープリサーチ、ノーコードのエージェントビルダー、MCPサーバー、Python・TypeScript・GoのSDKを備えます。",
          "バージョン1.3.0は2026年11月22日に公開されました。",
          "READMEでは、権限の同期とSAMLサインインは有料のBusinessライセンスキーの機能とされています。",
          "リリースページのWindowsとLinux向けファイルは、既存サーバーに接続するデスクトップクライアントです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PipesHubの入手",
        "content": [
          "**Dockerを入れたターミナルで `curl -fsSL https://get.pipeshub.com/install | bash` を実行すると、対話式インストーラーが構成を整え、Webインターフェースが `http://localhost:3000` で開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのPipesHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.pipeshub.com/)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[クイックスタート](https://docs.pipeshub.com/quickstart)"
          },
          {
            "項目": "ホスト型の選択肢",
            "リンク": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "項目": "デスクトップクライアント",
            "リンク": "[リリース（WindowsとLinuxのファイル）](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "Docker（Compose 2.20以降）が入ったターミナルが必要です。READMEには、インストールスクリプトを実行前にダウンロードして確認する方法も載っています。クラウドサーバーではHTTPSのアドレスを勧めており、通常のHTTPではブラウザーが一部のリクエストをブロックすることがあるためです。リリースページのデスクトップ用ファイルは、リポジトリのビルドノートによればPipesHubサーバーのアドレスを尋ねるクライアントで、サーバー自体はインストールしません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "PipesHub"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "PipesHub": "1.3.0"
          },
          {
            "項目": "最終更新",
            "PipesHub": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "PipesHub": "Apache-2.0（eeフォルダーは別のEnterpriseライセンス）"
          },
          {
            "項目": "対応環境",
            "PipesHub": "セルフホスト：Docker Compose、Kubernetes（Helm）。PipesHub Cloudもあり"
          },
          {
            "項目": "ローカルモデル",
            "PipesHub": "Ollamaほか、設定した各モデル提供元"
          },
          {
            "項目": "価格",
            "PipesHub": "Community Editionは無料。BusinessとEnterpriseは有料（価格は非掲載）"
          },
          {
            "項目": "開発元",
            "PipesHub": "PipesHub, Inc.（オープンソースプロジェクト兼提供元）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "PipesHubでできること",
        "content": [
          "**PipesHubは、社内の知識が散らばるアプリをつなぎ、人もエージェントも出典付きで検索できるようにします。** コネクタが各ソースを権限ごと同期し、インデックス処理がコンテンツを解析・分割・ベクトル化して、レコードと人物をナレッジグラフで結びつけます。",
          "READMEによると、回答はハイブリッド検索、パターン検索、ナレッジグラフの探索、文書全体の読み取りを組み合わせるエージェントのループで作られます。PDF（スキャン含む）、Word、Excel、PowerPoint、Google ドキュメント、Markdown、HTML、CSV、画像を索引化でき、音声と動画は保存できますが、まだ索引化されません。",
          "検索のほかに、ディープリサーチ、ノーコードのエージェントビルダー、レポートやグラフ用のコード実行、MCPのサーバーとクライアントを備えます。",
          "READMEは、2026年11月3日時点でEnterpriseRAG-Benchのランキングで39システム中1位と記し、そのほかのベンチマークはPipesHubチームが実施したと述べています。PromptQuorumはいずれも再現していません。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollamaでローカルモデルを設定する",
        "content": [
          "**初期設定でチャットモデルと埋め込みモデルを選びます。READMEが挙げるローカルの選択肢はOllamaです。** クイックスタートによると、両方とも必須で、後からワークスペース設定で変更できます。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "Compose 2.20以降のDocker",
            "目的": "インストーラーが最初にDocker、RAM、ディスクを確認"
          },
          {
            "設定": "4コア、16GB、ディスク20GB",
            "目的": "クイックスタートの目安。evalタイプは8GB"
          },
          {
            "設定": "slim、full、eval",
            "目的": "インストーラーが尋ねる種類。違いは記載なし"
          },
          {
            "設定": "チャットモデル",
            "目的": "任意の提供元かOllama経由のローカル（README）"
          },
          {
            "設定": "埋め込みモデル",
            "目的": "既定はローカルサーバー（READMEのFAQ）"
          },
          {
            "設定": "公開HTTPS URL",
            "目的": "`FRONTEND_PUBLIC_URL`に保存。空欄はローカルのみ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**セルフホストで文書が自社サーバーに留まるのは、接続するモデルやツールもローカルの場合だけです。** PromptQuorumは通信を調べていません。"
        ],
        "items": [
          "追加したクラウドのモデル提供元には、質問と一緒に送られた文章の一部が渡ります。PipesHub Cloudは別のマネージドサービスで、そのプライバシーポリシーには米国で運用されていると書かれています。",
          "リポジトリのテレメトリ用プラグインのノートによると、利用状況のテレメトリは`TELEMETRY_COLLECTION_FLAG`設定と各組織のData Collection設定で制御され、文書や質問の内容は送信しないとされています。既定のインストールが何を送るかはPromptQuorumでは確認していません。",
          "2026年12月23日に読んだプライバシーポリシーの本文には、セルフホスト環境もテレメトリも出てきません。",
          "READMEによれば、権限の同期（各ユーザーが元アプリで開ける内容だけを見られる）とSAMLシングルサインオンは、有料のBusinessライセンスキーで有効になります。",
          "`ee`フォルダーのコードは、開発・テスト・評価目的なら無料で読んで実行できます。READMEは本番利用にBusinessライセンスキーが必要と述べています。",
          "第三者の個人データを含む文書を索引化する前に、自分に権利があるか確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHubと代替ツールの比較",
        "content": [
          "次のツールも社内の知識を検索し、出典付きで答えます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "PipesHub",
            "向いている場合": "多くの業務アプリへのコネクタ、MCPサーバー、SDKがほしいとき",
            "価格": "Communityは無料、上位版は有料"
          },
          {
            "ツール": "[Onyx](/ja/power-local-llm/onyx-review)",
            "向いている場合": "コネクタ付きの別のオープンソース職場検索がほしいとき",
            "価格": "コアは無料、上位版は有料"
          },
          {
            "ツール": "[WeKnora](/ja/power-local-llm/weknora-review)",
            "向いている場合": "アップロードした文書にエージェントとWikiがほしいとき",
            "価格": "無料（セルフホスト）"
          },
          {
            "ツール": "[RAGFlow](/ja/power-local-llm/ragflow-document-understanding-rag-review)",
            "向いている場合": "複雑なレイアウトの文書を深く解析したいとき",
            "価格": "無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ファイルと対話するデスクトップアプリがほしいとき",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PipesHubは無料ですか？",
            "a": "Community EditionはApache-2.0で、無料でセルフホストできます。READMEには、有料のBusinessライセンスキー（14日間の試用と無料の開発用キーあり）と、提供元と一緒に構築するEnterprise Editionが書かれています。PromptQuorumはトップページに価格を見つけられませんでした。"
          },
          {
            "q": "APIやMCPサーバーはありますか？",
            "a": "はい。READMEには、Claude Code、Cursor、Codexなどのクライアント向けMCPサーバー、Python・TypeScript・GoのSDK、エージェント向けのMCPクライアント対応が載っています。"
          },
          {
            "q": "日本語で使えますか？",
            "a": "READMEは日本語を含む13言語に翻訳されています。Webインターフェースが対応する言語まではPromptQuorumでは確認していません。"
          },
          {
            "q": "Dockerなしで動かせますか？",
            "a": "リポジトリには1台のコンピューター向けのネイティブインストール用バンドルがあり、デプロイのノートで説明されていますが、READMEのクイックスタートとリリースファイルでは提供されていません。開発者向けの方法と考えてください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "PipesHubは、多数の社内アプリを横断して出典付きで検索する層を、人とエージェントの両方に向けて自社サーバーで使いたく、Dockerに慣れたIT部門に向いています。",
          "注意点は、16GBクラスのマシンとチャットモデル・埋め込みモデルが必要なこと、権限の同期が有料のBusinessライセンスキーに含まれること、そしてベンチマークの主張とテレメトリの既定値をPromptQuorumが確認できなかったことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README、機能、エディション、ライセンス。",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — バージョン1.3.0とそのファイル。",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — 要件とインストーラーの手順。",
          "[テレメトリ用プラグインのノート](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — ビルドが記録する内容。",
          "[デスクトップビルドのノート](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — クライアントはサーバーURLを尋ねる。",
          "[プライバシーポリシー](https://www.pipeshub.com/privacy-policy)と[利用規約](https://www.pipeshub.com/terms) — 提供元の法人名と準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AnythingLLM・PrivateGPT・Open WebUIの比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの選択肢。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review) — オープンソースの職場検索。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-zh.webp",
    "title": "PipesHub 评测：可自托管的企业搜索与智能体上下文层",
    "seoTitle": "PipesHub 评测：自托管企业搜索、Ollama 与限制",
    "intro": "PipesHub 是一个开源平台，可连接 Slack、Google Drive、Jira、GitHub 等 50 多个业务系统，并给出带引用的回答。你可以用 Docker 自己托管，并通过 Ollama 接入本地模型。本文介绍安装方式、本地模型设置、项目对数据的说明以及可对比的工具。",
    "metaDescription": "PipesHub 是可自托管的开源企业搜索平台，提供带引用的回答和智能体。本文介绍 Ollama 本地模型设置、版本差异、数据流向与使用限制。",
    "twitterDescription": "PipesHub 评测：带引用回答、50 多个连接器和 MCP 的自托管企业搜索，可通过 Ollama 使用本地模型。已核对来源，未实测。",
    "audience": "希望在公司各类工具中获得带引用回答、会用 Docker，并想了解哪些数据留在自己服务器上的 IT 团队和自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "pipeshub 评测",
      "pipeshub 自托管",
      "pipeshub ollama",
      "开源企业搜索",
      "按权限搜索"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub 是一个开源平台，可搜索公司的各类应用并给出带引用的回答，既服务于人，也通过 MCP 和 SDK 服务于智能体。** 你可以用 Docker 自托管，也可以使用厂商的云服务，模型需要自己提供，因此只有使用 Ollama 等本地模型时，内容才会留在你的服务器上。本文基于代码仓库、文档和官网，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "PipesHub 能只用本地模型运行吗？",
        "answer": "可以。README 称可使用任意模型提供方，或通过 Ollama 使用本地模型，默认的嵌入服务也在本地；你添加的任何云端模型都会收到发送给它的文本。",
        "bullets": [
          "核心为 Apache-2.0；付费的 Business 和 Enterprise 版本增加功能。",
          "Docker 安装器一条命令即可；文档给出的参考配置为 4 核 CPU、16 GB 级机器和 20 GB 空闲磁盘。",
          "首次配置时必须同时设置聊天模型和嵌入模型。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 PipesHub",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "PipesHub 能做什么",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "用 Ollama 设置本地模型",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub 是一个开源平台，可搜索公司的各类应用并给出带引用的回答。"
          },
          {
            "type": "plain-terms",
            "text": "连接你的工作应用后提问，就能得到附带来源的回答；项目称结果会遵循每个人的访问权限。"
          }
        ],
        "items": [
          "可连接 Slack、Google Drive、Jira、Confluence、GitHub、Microsoft 365 等 50 多个来源。",
          "内置深度研究、无代码智能体构建器、MCP 服务器，以及 Python、TypeScript、Go 的 SDK。",
          "1.3.0 版发布于2026年11月22日。",
          "README 把权限同步和 SAML 登录列在付费的 Business 许可证密钥之下。",
          "发布页上的 Windows 和 Linux 文件是连接现有服务器的桌面客户端。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 PipesHub",
        "content": [
          "**在已安装 Docker 的终端中运行 `curl -fsSL https://get.pipeshub.com/install | bash`，交互式安装器会搭好整套服务，网页界面在 `http://localhost:3000` 打开。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 PipesHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.pipeshub.com/)"
          },
          {
            "项目": "安装指南",
            "链接": "[快速开始](https://docs.pipeshub.com/quickstart)"
          },
          {
            "项目": "托管选项",
            "链接": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "项目": "桌面客户端",
            "链接": "[发布页（Windows 和 Linux 文件）](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "需要装有 Docker（Compose 2.20 或更高）的终端；README 也说明了如何先下载并阅读安装脚本再运行。对于云服务器，它建议使用 HTTPS 地址，因为浏览器可能拦截纯 HTTP 的请求。发布页上的桌面文件，按仓库的构建说明，是会询问 PipesHub 服务器地址的客户端，并不会安装服务器本身。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "PipesHub"
        ],
        "rows": [
          {
            "属性": "版本",
            "PipesHub": "1.3.0"
          },
          {
            "属性": "最近更新",
            "PipesHub": "2026年12月23日"
          },
          {
            "属性": "许可证",
            "PipesHub": "Apache-2.0（ee 文件夹适用单独的 Enterprise 许可证）"
          },
          {
            "属性": "平台",
            "PipesHub": "自托管：Docker Compose、Kubernetes（Helm）；另有 PipesHub Cloud"
          },
          {
            "属性": "本地模型",
            "PipesHub": "Ollama 及你配置的其他模型提供方"
          },
          {
            "属性": "价格",
            "PipesHub": "Community 版免费；Business 和 Enterprise 付费（未公布价格）"
          },
          {
            "属性": "维护方",
            "PipesHub": "PipesHub, Inc.（开源项目及厂商）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "PipesHub 能做什么",
        "content": [
          "**PipesHub 把存放公司知识的各个应用连起来，让人和智能体都能带引用地搜索。** 连接器会连同权限一起同步每个来源，索引流程负责解析、切分并向量化内容，再用知识图谱把记录和人员关联起来。",
          "据 README，回答由智能体循环生成，结合混合搜索、模式匹配、知识图谱导航和读取整份文档。可索引 PDF（含扫描件）、Word、Excel、PowerPoint、Google 文档、Markdown、HTML、CSV 和图片；音频和视频可存储，但暂不索引。",
          "除搜索外，还提供深度研究、无代码智能体构建器、用于生成报告和图表的代码执行，以及 MCP 服务器和客户端。",
          "README 称截至 2026 年 11 月 3 日，它在 EnterpriseRAG-Bench 排行榜的 39 个系统中排名第一，并说明其他基准测试由 PipesHub 团队自行完成。PromptQuorum 未复现其中任何一项。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "用 Ollama 设置本地模型",
        "content": [
          "**首次配置时选择一个聊天模型和一个嵌入模型；README 提到的本地选项是 Ollama。** 快速开始指出两者都是必需的，之后可在工作区设置中更改。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "Docker（Compose 2.20+）",
            "用途": "安装器会先检查 Docker、内存和磁盘"
          },
          {
            "设置": "4 核、16 GB、20 GB 磁盘",
            "用途": "快速开始中的参考配置；eval 类型需 8 GB"
          },
          {
            "设置": "slim、full 或 eval",
            "用途": "安装器询问的部署类型；差异未说明"
          },
          {
            "设置": "聊天模型",
            "用途": "任意提供方，或经 Ollama 的本地模型（README）"
          },
          {
            "设置": "嵌入模型",
            "用途": "默认是本地服务（README 常见问题）"
          },
          {
            "设置": "公开 HTTPS 地址",
            "用途": "写入 `FRONTEND_PUBLIC_URL`；仅本机使用时可留空"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管只有在所连接的模型和工具也在本地时，才能让文档留在你的服务器上。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "你添加的云端模型提供方会收到提问以及随之发送的文本片段。PipesHub Cloud 是另一项托管服务，其隐私政策称部署在美国。",
          "仓库中遥测插件的说明称，使用情况遥测由 `TELEMETRY_COLLECTION_FLAG` 设置和各组织的 Data Collection 设置控制，且不发送文档或查询内容。默认安装会发送什么，PromptQuorum 未核实。",
          "2026 年 12 月 23 日读到的隐私政策正文没有提到自托管安装，也没有提到遥测。",
          "按 README，权限同步（每个人只能看到自己在源应用中有权打开的内容）和 SAML 单点登录由付费的 Business 许可证密钥开启。",
          "`ee` 文件夹中的代码可免费阅读并运行，用于开发、测试或评估；README 称生产环境使用需要 Business 许可证密钥。",
          "索引含有他人个人数据的文档之前，请先确认你有相应权利。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub 与替代方案对比",
        "content": [
          "下列工具同样可以搜索公司知识并给出带来源的回答。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "PipesHub",
            "适合场景": "想要连接众多业务应用、MCP 服务器和 SDK",
            "价格": "Community 免费；高级版付费"
          },
          {
            "工具": "[Onyx](/zh/power-local-llm/onyx-review)",
            "适合场景": "想要另一款带连接器的开源工作搜索",
            "价格": "核心免费；高级版付费"
          },
          {
            "工具": "[WeKnora](/zh/power-local-llm/weknora-review)",
            "适合场景": "想在上传的文档上使用智能体和 Wiki",
            "价格": "免费，自托管"
          },
          {
            "工具": "[RAGFlow](/zh/power-local-llm/ragflow-document-understanding-rag-review)",
            "适合场景": "想深度解析复杂版式的文档",
            "价格": "免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想要能与文件对话的桌面应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "PipesHub 免费吗？",
            "a": "Community 版采用 Apache-2.0，可免费自托管。README 介绍了付费的 Business 许可证密钥（含 14 天试用和免费开发密钥），以及与厂商一起部署的 Enterprise 版；PromptQuorum 在首页没有找到价格。"
          },
          {
            "q": "有 API 或 MCP 服务器吗？",
            "a": "有。README 列出了面向 Claude Code、Cursor、Codex 等客户端的 MCP 服务器、Python、TypeScript 和 Go 的 SDK，以及供智能体使用的 MCP 客户端支持。"
          },
          {
            "q": "支持哪些语言？",
            "a": "README 有 13 种语言的译文，包括德语、法语、西班牙语、葡萄牙语、中文、日语和韩语。网页界面支持哪些语言，PromptQuorum 未核实。"
          },
          {
            "q": "不用 Docker 能运行吗？",
            "a": "仓库里有面向单台电脑的原生安装包，部署说明中有介绍，但 README 的快速开始和发布文件都没有提供它，因此应视为面向开发者的方式。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "PipesHub 适合希望在自己的服务器上，为人和智能体提供覆盖众多公司应用、带引用的搜索层，并且熟悉 Docker 的 IT 团队。",
          "需要注意：它要求 16 GB 级机器，加上聊天模型和嵌入模型；权限同步属于付费的 Business 许可证密钥；PromptQuorum 也无法核实其基准测试说法和默认的遥测设置。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README、功能、版本与许可证。",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — 1.3.0 版及其文件。",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — 要求与安装器步骤。",
          "[遥测插件说明](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — 构建会记录哪些内容。",
          "[桌面构建说明](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — 客户端会询问服务器地址。",
          "[隐私政策](https://www.pipeshub.com/privacy-policy)和[服务条款](https://www.pipeshub.com/terms) — 厂商主体与适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AnythingLLM、PrivateGPT 与 Open WebUI 对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档对话方案对比。",
          "[Onyx 评测](/zh/power-local-llm/onyx-review) — 开源工作搜索。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-pt.webp",
    "title": "PipesHub: busca corporativa auto-hospedada e camada de contexto para agentes",
    "seoTitle": "PipesHub: busca corporativa auto-hospedada com Ollama",
    "intro": "O PipesHub é uma plataforma de código aberto que conecta Slack, Google Drive, Jira, GitHub e mais de 50 outros sistemas de trabalho e responde a perguntas com citações. Você o hospeda por conta própria com Docker e pode conectar um modelo local pelo Ollama. Esta análise cobre a instalação, a configuração local, o que o projeto diz sobre dados e o que comparar.",
    "metaDescription": "O PipesHub é uma plataforma de código aberto de busca corporativa auto-hospedada, com citações e agentes. Ajustes com Ollama, edições, dados e limites.",
    "twitterDescription": "Análise do PipesHub: busca corporativa auto-hospedada com citações, mais de 50 conectores e MCP; modelos locais pelo Ollama. Fontes checadas, sem teste próprio.",
    "audience": "Equipes de TI e quem hospeda por conta própria e quer respostas citadas nas ferramentas da empresa, sabe usar Docker e precisa saber o que fica nos próprios servidores.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "análise pipeshub",
      "pipeshub auto-hospedado",
      "pipeshub ollama",
      "busca corporativa código aberto",
      "busca com permissões"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O PipesHub é uma plataforma de código aberto que busca nos apps da sua empresa e responde com fontes citadas, para pessoas e para agentes via MCP e SDKs.** Você o hospeda com Docker ou usa a nuvem do fornecedor, e traz seus próprios modelos, então o conteúdo só fica nos seus servidores com modelos locais, como o Ollama. Esta análise se baseia no repositório, na documentação e no site, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O PipesHub roda só com modelos locais?",
        "answer": "Roda. O README diz que você pode usar qualquer provedor de modelos ou um modelo local pelo Ollama, com um servidor de embeddings local como padrão; qualquer modelo em nuvem que você adicionar recebe o texto enviado a ele.",
        "bullets": [
          "Núcleo Apache-2.0; as edições pagas Business e Enterprise acrescentam recursos.",
          "Instalador Docker de um comando; a documentação cita 4 núcleos de CPU, uma máquina de 16 GB e 20 GB de disco livre.",
          "Na configuração inicial, um modelo de chat e um de embeddings são obrigatórios."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o PipesHub",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o PipesHub faz",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Modelo local com Ollama",
        "anchor": "local-setup"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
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
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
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
            "text": "O PipesHub é uma plataforma de código aberto que busca nos apps da sua empresa e responde com citações."
          },
          {
            "type": "plain-terms",
            "text": "Você conecta seus apps de trabalho, faz uma pergunta e recebe uma resposta com as fontes; segundo o projeto, os resultados seguem as permissões de acesso de cada pessoa."
          }
        ],
        "items": [
          "Conecta mais de 50 fontes, como Slack, Google Drive, Jira, Confluence, GitHub e Microsoft 365.",
          "Inclui pesquisa aprofundada, um criador de agentes sem código, um servidor MCP e SDKs para Python, TypeScript e Go.",
          "A versão 1.3.0 foi lançada em 22 de novembro de 2026.",
          "O README coloca a sincronização de permissões e o login SAML sob a chave de licença Business paga.",
          "Os arquivos para Windows e Linux na página de versões são um cliente desktop para um servidor existente."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o PipesHub",
        "content": [
          "**Execute `curl -fsSL https://get.pipeshub.com/install | bash` em um terminal com Docker instalado; o instalador interativo monta o conjunto de serviços e a interface web abre em `http://localhost:3000`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[PipesHub no GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.pipeshub.com/)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Início rápido](https://docs.pipeshub.com/quickstart)"
          },
          {
            "Item": "Opção hospedada",
            "Link": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "Item": "Cliente desktop",
            "Link": "[Versões (arquivos para Windows e Linux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "É preciso um terminal com Docker (Compose 2.20 ou superior); o README também mostra como baixar e ler o script de instalação antes de executá-lo. Em servidores na nuvem, recomenda um endereço HTTPS, porque os navegadores podem bloquear requisições por HTTP simples. Os arquivos desktop da página de versões são, segundo as notas de build do repositório, um cliente que pede o endereço de um servidor PipesHub; eles não instalam o servidor."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "PipesHub"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "PipesHub": "1.3.0"
          },
          {
            "Atributo": "Última atualização",
            "PipesHub": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "PipesHub": "Apache-2.0; pastas ee sob uma licença Enterprise separada"
          },
          {
            "Atributo": "Plataforma",
            "PipesHub": "Auto-hospedado: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            "Atributo": "Modelos locais",
            "PipesHub": "Ollama e outros provedores de modelos que você configurar"
          },
          {
            "Atributo": "Preço",
            "PipesHub": "Community Edition grátis; Business e Enterprise pagas (preços não informados)"
          },
          {
            "Atributo": "Mantenedor",
            "PipesHub": "PipesHub, Inc. (projeto de código aberto e fornecedor)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "O que o PipesHub faz",
        "content": [
          "**O PipesHub conecta os apps onde o conhecimento da empresa mora e permite que pessoas e agentes busquem neles com citações.** Os conectores sincronizam cada fonte junto com suas permissões; o pipeline de indexação analisa, divide e vetoriza o conteúdo e liga registros e pessoas em um grafo de conhecimento.",
          "Segundo o README, as respostas vêm de um ciclo de agente que combina busca híbrida, busca por padrões, navegação no grafo e leitura de documentos inteiros. Ele indexa PDF (inclusive digitalizados), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV e imagens; áudio e vídeo podem ser armazenados, mas ainda não são indexados.",
          "Além da busca, oferece pesquisa aprofundada, um criador de agentes sem código, execução de código para relatórios e gráficos e um servidor e cliente MCP.",
          "O README informa o primeiro lugar entre 39 sistemas no ranking EnterpriseRAG-Bench em 3 de novembro de 2026 e diz que os demais benchmarks foram executados pela equipe do PipesHub. O PromptQuorum não reproduziu nenhum deles."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelo local com Ollama",
        "content": [
          "**Escolha um modelo de chat e um de embeddings na configuração inicial; o Ollama é a opção local citada pelo README.** O início rápido diz que os dois são obrigatórios e podem ser alterados depois nas configurações do workspace."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "Docker com Compose 2.20+",
            "Finalidade": "O instalador verifica antes Docker, RAM e disco"
          },
          {
            "Ajuste": "4 núcleos, 16 GB, 20 GB de disco",
            "Finalidade": "Valores do início rápido; o tipo eval exige 8 GB"
          },
          {
            "Ajuste": "Slim, full ou eval",
            "Finalidade": "Tipo perguntado pelo instalador; diferenças não descritas"
          },
          {
            "Ajuste": "Modelo de chat",
            "Finalidade": "Qualquer provedor ou local pelo Ollama, segundo o README"
          },
          {
            "Ajuste": "Modelo de embeddings",
            "Finalidade": "Servidor local por padrão, segundo o FAQ do README"
          },
          {
            "Ajuste": "URL HTTPS pública",
            "Finalidade": "Gravada em `FRONTEND_PUBLIC_URL`; vazia só em uso local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Hospedar por conta própria mantém os documentos nos seus servidores apenas se os modelos e ferramentas conectados também forem locais.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Os provedores de modelos em nuvem que você adicionar recebem as perguntas e os trechos de texto enviados. O PipesHub Cloud é um serviço gerenciado separado; sua política de privacidade diz que ele é implantado nos Estados Unidos.",
          "As notas do plugin de telemetria do repositório dizem que a telemetria de uso é controlada pela configuração `TELEMETRY_COLLECTION_FLAG` e pela configuração Data Collection de cada organização e que não envia conteúdo de documentos nem de consultas. O PromptQuorum não verificou o que uma instalação padrão envia.",
          "O texto da política de privacidade lido em 23 de dezembro de 2026 não menciona instalações auto-hospedadas nem telemetria.",
          "Segundo o README, a sincronização de permissões (cada pessoa vê só o que pode abrir no app de origem) e o login único SAML são ativados pela chave de licença Business paga.",
          "O código das pastas `ee` pode ser lido e executado de graça para desenvolvimento, testes ou avaliação; o README diz que o uso em produção exige uma chave Business.",
          "Confira seus direitos antes de indexar documentos com dados pessoais de terceiros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub e alternativas",
        "content": [
          "Estas ferramentas também buscam no conhecimento da empresa e respondem com fontes."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "PipesHub",
            "Escolha se": "você quer conectores para muitos apps de trabalho, um servidor MCP e SDKs",
            "Preço": "Community grátis; edições pagas"
          },
          {
            "Ferramenta": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Escolha se": "você quer outra busca de trabalho de código aberto com conectores",
            "Preço": "Núcleo grátis; edição paga"
          },
          {
            "Ferramenta": "[WeKnora](/pt/power-local-llm/weknora-review)",
            "Escolha se": "você quer agentes e um wiki sobre documentos enviados",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            "Ferramenta": "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Escolha se": "você quer análise profunda de layouts de documentos complexos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "você quer um app desktop para conversar com arquivos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O PipesHub é grátis?",
            "a": "A Community Edition é Apache-2.0 e pode ser auto-hospedada de graça. O README descreve uma chave de licença Business paga (com 14 dias de teste e uma chave de desenvolvimento gratuita) e uma Enterprise Edition configurada com o fornecedor; o PromptQuorum não encontrou preços na página inicial."
          },
          {
            "q": "Tem API ou servidor MCP?",
            "a": "Sim. O README cita um servidor MCP para clientes como Claude Code, Cursor e Codex, SDKs para Python, TypeScript e Go e suporte a cliente MCP para agentes."
          },
          {
            "q": "Em quais idiomas está disponível?",
            "a": "O README tem traduções em 13 idiomas, incluindo alemão, francês, espanhol, português, chinês, japonês e coreano. O PromptQuorum não verificou quais idiomas a interface web aceita."
          },
          {
            "q": "Dá para usar sem Docker?",
            "a": "O repositório contém um pacote de instalação nativo para um único computador, descrito nas notas de implantação, mas o início rápido do README e os arquivos de versão não o oferecem; trate-o como um caminho voltado a desenvolvedores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O PipesHub combina com equipes de TI que querem uma camada de busca com citações sobre muitos apps da empresa, para pessoas e agentes, no próprio servidor, e que dominam o Docker.",
          "As ressalvas: exige uma máquina de 16 GB mais um modelo de chat e um de embeddings, a sincronização de permissões pertence à chave Business paga, e o PromptQuorum não conseguiu verificar as alegações de benchmark nem o padrão da telemetria."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, recursos, edições e licença.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — versão 1.3.0 e seus arquivos.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — requisitos e passos do instalador.",
          "[Notas do plugin de telemetria](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — o que o build registra.",
          "[Notas do build desktop](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — o cliente pede a URL de um servidor.",
          "[Política de privacidade](https://www.pipeshub.com/privacy-policy) e [Termos](https://www.pipeshub.com/terms) — entidade do fornecedor e lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[AnythingLLM, PrivateGPT e Open WebUI comparados](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review) — busca de trabalho de código aberto.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-ar.webp",
    "title": "مراجعة PipesHub: بحث مؤسسي مُستضاف ذاتيًا وطبقة سياق للوكلاء",
    "seoTitle": "مراجعة PipesHub: بحث مؤسسي ذاتي الاستضافة مع Ollama",
    "intro": "PipesHub منصة مفتوحة المصدر تربط Slack وGoogle Drive وJira وGitHub وأكثر من 50 نظام عمل آخر، وتجيب عن الأسئلة مع ذكر المصادر. تستضيفها بنفسك عبر Docker ويمكنك ربط نموذج محلي عبر Ollama. تغطي هذه المراجعة التثبيت وإعداد النموذج المحلي وما يقوله المشروع عن البيانات وما يستحق المقارنة.",
    "metaDescription": "PipesHub منصة مفتوحة المصدر للبحث المؤسسي ذاتي الاستضافة بإجابات موثّقة ووكلاء. الإعداد مع Ollama، والإصدارات، وتدفق البيانات، والقيود الأساسية.",
    "twitterDescription": "مراجعة PipesHub: بحث مؤسسي ذاتي الاستضافة بإجابات موثّقة وأكثر من 50 موصّلًا وMCP، ونماذج محلية عبر Ollama. المصادر مفحوصة دون تجربة عملية.",
    "audience": "فرق تقنية المعلومات ومن يستضيفون الأنظمة بأنفسهم ممن يريدون إجابات موثّقة عبر أدوات الشركة، ويستطيعون استخدام Docker، ويحتاجون إلى معرفة ما يبقى على خوادمهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "مراجعة pipeshub",
      "pipeshub استضافة ذاتية",
      "pipeshub ollama",
      "بحث مؤسسي مفتوح المصدر",
      "بحث يراعي الصلاحيات"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub منصة مفتوحة المصدر تبحث في تطبيقات شركتك وتجيب مع ذكر المصادر، للأشخاص وللوكلاء عبر MCP وحزم SDK.** تستضيفها بنفسك عبر Docker أو تستخدم سحابة المطوّر، وتأتي بنماذجك الخاصة، لذا لا يبقى المحتوى على خوادمك إلا مع نماذج محلية مثل Ollama. تستند هذه المراجعة إلى المستودع والوثائق والموقع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل PipesHub بالكامل بنماذج محلية؟",
        "answer": "نعم، ممكن. يذكر ملف README أنه يمكنك استخدام أي مزوّد نماذج أو نموذجًا محليًا عبر Ollama، مع خادم تضمين محلي افتراضي؛ وأي نموذج سحابي تضيفه يتلقى النص المرسل إليه.",
        "bullets": [
          "النواة بترخيص Apache-2.0؛ وتضيف إصدارات Business وEnterprise المدفوعة ميزات.",
          "مثبّت Docker بأمر واحد؛ وتذكر الوثائق 4 أنوية معالج وجهازًا من فئة 16 غيغابايت و20 غيغابايت من القرص الحر.",
          "يلزم نموذج محادثة ونموذج تضمين معًا عند الإعداد الأول."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على PipesHub",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله PipesHub",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "إعداد نموذج محلي مع Ollama",
        "anchor": "local-setup"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub منصة مفتوحة المصدر تبحث في تطبيقات شركتك وتجيب مع ذكر المصادر."
          },
          {
            "type": "plain-terms",
            "text": "تربط تطبيقات عملك وتطرح سؤالًا فتحصل على إجابة مع مصادرها؛ ويقول المشروع إن النتائج تتبع صلاحيات كل شخص."
          }
        ],
        "items": [
          "يربط أكثر من 50 مصدرًا مثل Slack وGoogle Drive وJira وConfluence وGitHub وMicrosoft 365.",
          "يضم بحثًا معمّقًا ومنشئ وكلاء دون برمجة وخادم MCP وحزم SDK لـ Python وTypeScript وGo.",
          "صدر الإصدار 1.3.0 في 22 نوفمبر 2026.",
          "يدرج ملف README مزامنة الصلاحيات وتسجيل الدخول عبر SAML ضمن مفتاح ترخيص Business المدفوع.",
          "ملفات Windows وLinux في صفحة الإصدارات هي عميل سطح مكتب لخادم قائم."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على PipesHub",
        "content": [
          "**شغّل `curl -fsSL https://get.pipeshub.com/install | bash` في طرفية مثبّت عليها Docker؛ يجهّز المثبّت التفاعلي المنظومة، وتفتح واجهة الويب على `http://localhost:3000`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[PipesHub على GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[الوثائق](https://docs.pipeshub.com/)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[البدء السريع](https://docs.pipeshub.com/quickstart)"
          },
          {
            "العنصر": "خيار مستضاف",
            "الرابط": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "العنصر": "عميل سطح المكتب",
            "الرابط": "[الإصدارات (ملفات Windows وLinux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "يلزم طرفية عليها Docker (الإصدار 2.20 أو أحدث من Compose)؛ ويوضح README أيضًا كيف تنزّل نص التثبيت وتقرأه قبل تشغيله. وينصح بعنوان HTTPS على خوادم السحابة لأن المتصفحات قد تحجب الطلبات عبر HTTP العادي. أما ملفات سطح المكتب في صفحة الإصدارات فهي، بحسب ملاحظات البناء في المستودع، عميل يسأل عن عنوان خادم PipesHub؛ ولا تثبّت الخادم نفسه."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "PipesHub"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "PipesHub": "1.3.0"
          },
          {
            "السمة": "آخر تحديث",
            "PipesHub": "23 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "PipesHub": "Apache-2.0؛ ومجلدات ee بترخيص Enterprise منفصل"
          },
          {
            "السمة": "المنصة",
            "PipesHub": "ذاتي الاستضافة: Docker Compose وKubernetes (Helm)؛ وتتوفر PipesHub Cloud"
          },
          {
            "السمة": "النماذج المحلية",
            "PipesHub": "Ollama ومزوّدو نماذج آخرون تضبطهم بنفسك"
          },
          {
            "السمة": "السعر",
            "PipesHub": "Community مجاني؛ وBusiness وEnterprise مدفوعان (الأسعار غير معلنة)"
          },
          {
            "السمة": "الجهة المطوّرة",
            "PipesHub": "PipesHub, Inc. (مشروع مفتوح المصدر ومطوّر)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "ما الذي يفعله PipesHub",
        "content": [
          "**يربط PipesHub التطبيقات التي تُحفظ فيها معرفة الشركة ويتيح للأشخاص والوكلاء البحث فيها مع ذكر المصادر.** تزامن الموصّلات كل مصدر مع صلاحياته، وتحلل عملية الفهرسة المحتوى وتقسّمه وتحوّله إلى متجهات، ثم تربط السجلات والأشخاص في رسم بياني للمعرفة.",
          "بحسب README، تأتي الإجابات من حلقة وكيل تجمع البحث الهجين ومطابقة الأنماط والتنقل في الرسم البياني وقراءة المستندات كاملة. يفهرس ملفات PDF (بما فيها الممسوحة) وWord وExcel وPowerPoint ومستندات Google وMarkdown وHTML وCSV والصور؛ ويمكن تخزين الصوت والفيديو لكنهما لا يُفهرسان بعد.",
          "وإلى جانب البحث يقدّم بحثًا معمّقًا ومنشئ وكلاء دون برمجة وتنفيذ شيفرة للتقارير والرسوم وخادم MCP وعميله.",
          "يذكر README المركز الأول بين 39 نظامًا في تصنيف EnterpriseRAG-Bench حتى 3 نوفمبر 2026، ويقول إن فريق PipesHub نفّذ اختباراته الأخرى. لم يعِد PromptQuorum إنتاج أي منها."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي مع Ollama",
        "content": [
          "**اختر نموذج محادثة ونموذج تضمين عند الإعداد الأول؛ وOllama هو الخيار المحلي الذي يذكره README.** يقول دليل البدء السريع إن الاثنين مطلوبان ويمكن تغييرهما لاحقًا من إعدادات مساحة العمل."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "Docker مع Compose 2.20+",
            "الغرض": "يفحص المثبّت أولًا Docker والذاكرة والقرص"
          },
          {
            "الإعداد": "4 أنوية و16 غيغابايت و20 غيغابايت قرص",
            "الغرض": "أرقام البدء السريع؛ نوع eval يحتاج 8 غيغابايت"
          },
          {
            "الإعداد": "slim أو full أو eval",
            "الغرض": "نوع يسأل عنه المثبّت؛ لم تُشرح الفروق"
          },
          {
            "الإعداد": "نموذج المحادثة",
            "الغرض": "أي مزوّد أو نموذج محلي عبر Ollama بحسب README"
          },
          {
            "الإعداد": "نموذج التضمين",
            "الغرض": "الافتراضي خادم محلي بحسب أسئلة README"
          },
          {
            "الإعداد": "عنوان HTTPS عام",
            "الغرض": "يُكتب في `FRONTEND_PUBLIC_URL`؛ يُترك فارغًا للاستخدام المحلي فقط"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**الاستضافة الذاتية تُبقي المستندات على خوادمك فقط إذا كانت النماذج والأدوات التي تربطها محلية أيضًا.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يتلقى مزوّدو النماذج السحابية الذين تضيفهم الأسئلة ومقاطع النص المرسلة معها. وPipesHub Cloud خدمة مُدارة منفصلة، وتقول سياسة خصوصيتها إنها منشورة في الولايات المتحدة.",
          "تقول ملاحظات ملحق القياس عن بُعد في المستودع إن قياس الاستخدام يُضبط بإعداد `TELEMETRY_COLLECTION_FLAG` وبإعداد Data Collection لكل مؤسسة، وإنه لا يرسل محتوى المستندات أو الاستعلامات. لم يتحقق PromptQuorum مما يرسله التثبيت الافتراضي.",
          "نص سياسة الخصوصية الذي قُرئ في 23 ديسمبر 2026 لا يذكر التثبيتات ذاتية الاستضافة ولا القياس عن بُعد.",
          "بحسب README، يُفعَّل مفتاح ترخيص Business المدفوع مزامنة الصلاحيات (يرى كل شخص ما يستطيع فتحه في التطبيق المصدر فقط) وتسجيل الدخول الموحّد عبر SAML.",
          "يمكن قراءة الشيفرة في مجلدات `ee` وتشغيلها مجانًا للتطوير أو الاختبار أو التقييم؛ ويقول README إن الإنتاج يتطلب مفتاح Business.",
          "تحقق من حقوقك قبل فهرسة مستندات تتضمن بيانات شخصية لآخرين."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub مقابل البدائل",
        "content": [
          "هذه الأدوات تبحث أيضًا في معرفة الشركة وتجيب مع ذكر المصادر."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "PipesHub",
            "اخترها عندما": "تريد موصّلات لتطبيقات عمل كثيرة وخادم MCP وحزم SDK",
            "السعر": "Community مجاني؛ إصدارات مدفوعة"
          },
          {
            "الأداة": "[Onyx](/ar/power-local-llm/onyx-review)",
            "اخترها عندما": "تريد بحث عمل مفتوح المصدر آخر بموصّلات",
            "السعر": "النواة مجانية؛ إصدار مدفوع"
          },
          {
            "الأداة": "[WeKnora](/ar/power-local-llm/weknora-review)",
            "اخترها عندما": "تريد وكلاء وويكي فوق مستندات مرفوعة",
            "السعر": "مجاني، ذاتي الاستضافة"
          },
          {
            "الأداة": "[RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review)",
            "اخترها عندما": "تريد تحليلًا عميقًا لتخطيطات المستندات المعقدة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب للمحادثة مع الملفات",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل PipesHub مجاني؟",
            "a": "إصدار Community بترخيص Apache-2.0 ويمكن استضافته ذاتيًا مجانًا. ويصف README مفتاح ترخيص Business مدفوعًا (مع تجربة 14 يومًا ومفتاح تطوير مجاني) وإصدار Enterprise يُجهَّز مع المطوّر؛ ولم يجد PromptQuorum أسعارًا في الصفحة الرئيسية."
          },
          {
            "q": "هل توجد واجهة API أو خادم MCP؟",
            "a": "نعم. يذكر README خادم MCP لعملاء مثل Claude Code وCursor وCodex، وحزم SDK لـ Python وTypeScript وGo، ودعم عميل MCP للوكلاء."
          },
          {
            "q": "بأي لغات يتوفر؟",
            "a": "يتوفر README بـ 13 لغة منها الألمانية والفرنسية والإسبانية والبرتغالية والصينية واليابانية والكورية. ولم يتحقق PromptQuorum من اللغات التي تدعمها واجهة الويب."
          },
          {
            "q": "هل يعمل دون Docker؟",
            "a": "يحتوي المستودع على حزمة تثبيت أصلية لجهاز واحد موصوفة في ملاحظات النشر، لكن البدء السريع في README وملفات الإصدار لا تقدّمها؛ فاعتبرها مسارًا موجّهًا للمطورين."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب PipesHub فرق تقنية المعلومات التي تريد طبقة بحث موثّقة فوق تطبيقات شركة كثيرة، للأشخاص وللوكلاء، على خادمها الخاص، وتتعامل بارتياح مع Docker.",
          "التحفظات: يحتاج جهازًا من فئة 16 غيغابايت مع نموذج محادثة ونموذج تضمين، ومزامنة الصلاحيات تتبع مفتاح Business المدفوع، ولم يستطع PromptQuorum التحقق من ادعاءات الاختبارات المعيارية ولا من الإعداد الافتراضي للقياس عن بُعد."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README والميزات والإصدارات والترخيص.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — الإصدار 1.3.0 وملفاته.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — المتطلبات وخطوات المثبّت.",
          "[ملاحظات ملحق القياس عن بُعد](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — ما يسجّله البناء.",
          "[ملاحظات بناء سطح المكتب](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — العميل يسأل عن عنوان الخادم.",
          "[سياسة الخصوصية](https://www.pipeshub.com/privacy-policy) و[الشروط](https://www.pipeshub.com/terms) — كيان المطوّر والقانون الواجب التطبيق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة AnythingLLM وPrivateGPT وOpen WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — خيارات الدردشة مع المستندات.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review) — بحث عمل مفتوح المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/pipeshub-review-hero-ko.webp",
    "title": "PipesHub 리뷰: 직접 호스팅하는 기업 검색과 에이전트용 컨텍스트 계층",
    "seoTitle": "PipesHub 리뷰: 직접 호스팅하는 기업 검색과 설정",
    "intro": "PipesHub는 Slack, Google Drive, Jira, GitHub 등 50개가 넘는 업무 시스템을 연결하고 출처가 달린 답변을 제공하는 오픈소스 플랫폼입니다. Docker로 직접 호스팅할 수 있으며 Ollama를 통해 로컬 모델도 연결할 수 있습니다. 이 리뷰는 설치, 로컬 모델 설정, 프로젝트가 데이터에 대해 밝힌 내용, 비교 대상을 다룹니다.",
    "metaDescription": "PipesHub는 출처가 달린 답변과 에이전트를 갖춘 직접 호스팅 오픈소스 기업 검색 플랫폼입니다. Ollama 설정, 에디션, 데이터 흐름, 제약을 정리했습니다.",
    "twitterDescription": "PipesHub 리뷰: 출처 표시 답변, 50개 이상 커넥터, MCP를 갖춘 직접 호스팅 기업 검색. Ollama로 로컬 모델 사용 가능. 출처 확인, 직접 테스트는 안 함.",
    "audience": "회사 도구 전반에서 출처가 달린 답변을 원하고, Docker를 다룰 수 있으며, 자사 서버에 무엇이 남는지 알아야 하는 IT 팀과 직접 호스팅 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pipeshub review",
    "targetKeywords": [
      "pipeshub 리뷰",
      "pipeshub 직접 호스팅",
      "pipeshub ollama",
      "오픈소스 기업 검색",
      "권한 반영 검색"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PipesHub는 회사의 앱을 검색해 출처가 달린 답변을 주는 오픈소스 플랫폼으로, 사람은 물론 MCP와 SDK를 통해 에이전트도 사용할 수 있습니다.** Docker로 직접 호스팅하거나 제공사의 클라우드를 쓰며 모델은 직접 가져옵니다. 따라서 내용이 자사 서버에 머무는 것은 Ollama 같은 로컬 모델을 쓸 때뿐입니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "PipesHub를 로컬 모델만으로 실행할 수 있나요?",
        "answer": "가능합니다. README에 따르면 어떤 모델 제공사든, 또는 Ollama를 통한 로컬 모델을 쓸 수 있고 임베딩은 기본적으로 로컬 서버입니다. 추가한 클라우드 모델은 전송된 텍스트를 받습니다.",
        "bullets": [
          "핵심은 Apache-2.0이며 유료 Business와 Enterprise 에디션이 기능을 더합니다.",
          "Docker 설치 프로그램은 명령 한 줄이며, 문서는 4코어, 16GB급 머신, 여유 디스크 20GB를 제시합니다.",
          "초기 설정에서 채팅 모델과 임베딩 모델이 모두 필수입니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "PipesHub 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "PipesHub의 기능",
        "anchor": "what-is-pipeshub"
      },
      {
        "label": "Ollama로 로컬 모델 설정하기",
        "anchor": "local-setup"
      },
      {
        "label": "개인정보와 제약",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PipesHub는 회사의 앱을 검색해 출처가 달린 답변을 주는 오픈소스 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "업무 앱을 연결하고 질문하면 출처가 달린 답변이 나오며, 프로젝트에 따르면 결과는 각 사용자의 접근 권한을 따릅니다."
          }
        ],
        "items": [
          "Slack, Google Drive, Jira, Confluence, GitHub, Microsoft 365 등 50개 이상의 소스를 연결합니다.",
          "딥 리서치, 노코드 에이전트 빌더, MCP 서버, Python·TypeScript·Go SDK를 포함합니다.",
          "버전 1.3.0은 2026년 11월 22일에 공개되었습니다.",
          "README는 권한 동기화와 SAML 로그인을 유료 Business 라이선스 키 항목으로 분류합니다.",
          "릴리스 페이지의 Windows·Linux 파일은 기존 서버에 접속하는 데스크톱 클라이언트입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PipesHub 받기",
        "content": [
          "**Docker가 설치된 터미널에서 `curl -fsSL https://get.pipeshub.com/install | bash`를 실행하면 대화형 설치 프로그램이 구성을 마치고, 웹 인터페이스가 `http://localhost:3000`에서 열립니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 PipesHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.pipeshub.com/)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[빠른 시작](https://docs.pipeshub.com/quickstart)"
          },
          {
            "항목": "호스팅 옵션",
            "링크": "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "항목": "데스크톱 클라이언트",
            "링크": "[릴리스(Windows·Linux 파일)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        "note": "Docker(Compose 2.20 이상)가 설치된 터미널이 필요합니다. README에는 설치 스크립트를 실행하기 전에 내려받아 읽어 보는 방법도 나와 있습니다. 클라우드 서버에서는 일반 HTTP 요청을 브라우저가 막을 수 있으므로 HTTPS 주소를 권장합니다. 릴리스 페이지의 데스크톱 파일은 저장소의 빌드 노트에 따르면 PipesHub 서버 주소를 묻는 클라이언트이며, 서버 자체를 설치하지는 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "PipesHub"
        ],
        "rows": [
          {
            "항목": "버전",
            "PipesHub": "1.3.0"
          },
          {
            "항목": "마지막 업데이트",
            "PipesHub": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "PipesHub": "Apache-2.0(ee 폴더는 별도 Enterprise 라이선스)"
          },
          {
            "항목": "플랫폼",
            "PipesHub": "직접 호스팅: Docker Compose, Kubernetes(Helm). PipesHub Cloud도 있음"
          },
          {
            "항목": "로컬 모델",
            "PipesHub": "Ollama 및 직접 설정하는 다른 모델 제공사"
          },
          {
            "항목": "가격",
            "PipesHub": "Community 에디션은 무료, Business와 Enterprise는 유료(가격 미공개)"
          },
          {
            "항목": "개발 주체",
            "PipesHub": "PipesHub, Inc.(오픈소스 프로젝트이자 제공사)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pipeshub",
        "title": "PipesHub의 기능",
        "content": [
          "**PipesHub는 회사 지식이 흩어져 있는 앱들을 연결해 사람과 에이전트가 출처와 함께 검색할 수 있게 합니다.** 커넥터가 각 소스를 권한과 함께 동기화하고, 인덱싱 파이프라인이 내용을 분석·분할·벡터화한 뒤 지식 그래프로 레코드와 사람을 연결합니다.",
          "README에 따르면 답변은 하이브리드 검색, 패턴 검색, 지식 그래프 탐색, 문서 전체 읽기를 결합한 에이전트 루프에서 나옵니다. PDF(스캔 포함), Word, Excel, PowerPoint, Google 문서, Markdown, HTML, CSV, 이미지를 색인하며, 오디오와 비디오는 저장은 되지만 아직 색인되지 않습니다.",
          "검색 외에도 딥 리서치, 노코드 에이전트 빌더, 보고서와 차트용 코드 실행, MCP 서버와 클라이언트를 제공합니다.",
          "README는 2026년 11월 3일 기준 EnterpriseRAG-Bench 순위에서 39개 시스템 중 1위라고 밝히고, 나머지 벤치마크는 PipesHub 팀이 직접 수행했다고 설명합니다. PromptQuorum은 어느 것도 재현하지 않았습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollama로 로컬 모델 설정하기",
        "content": [
          "**초기 설정에서 채팅 모델과 임베딩 모델을 고릅니다. README가 언급하는 로컬 옵션은 Ollama입니다.** 빠른 시작 문서에 따르면 둘 다 필수이며 나중에 워크스페이스 설정에서 바꿀 수 있습니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "Compose 2.20 이상의 Docker",
            "용도": "설치 프로그램이 먼저 Docker, RAM, 디스크를 확인"
          },
          {
            "설정": "4코어, 16GB, 디스크 20GB",
            "용도": "빠른 시작의 권장 사양. eval 유형은 8GB"
          },
          {
            "설정": "slim, full, eval",
            "용도": "설치 프로그램이 묻는 유형. 차이는 설명 없음"
          },
          {
            "설정": "채팅 모델",
            "용도": "모든 제공사 또는 Ollama 로컬 모델(README)"
          },
          {
            "설정": "임베딩 모델",
            "용도": "기본값은 로컬 서버(README FAQ)"
          },
          {
            "설정": "공개 HTTPS URL",
            "용도": "`FRONTEND_PUBLIC_URL`에 기록. 비우면 로컬 전용"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**직접 호스팅이 문서를 자사 서버에 머물게 하는 것은 연결하는 모델과 도구도 로컬일 때뿐입니다.** PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "추가한 클라우드 모델 제공사는 질문과 함께 보낸 텍스트 일부를 받습니다. PipesHub Cloud는 별도의 관리형 서비스이며 개인정보 처리방침에는 미국에 배포되어 있다고 적혀 있습니다.",
          "저장소의 텔레메트리 플러그인 노트에 따르면 사용 텔레메트리는 `TELEMETRY_COLLECTION_FLAG` 설정과 각 조직의 Data Collection 설정으로 제어되며 문서나 질의 내용은 보내지 않습니다. 기본 설치가 무엇을 보내는지는 PromptQuorum이 확인하지 않았습니다.",
          "2026년 12월 23일에 읽은 개인정보 처리방침 본문에는 직접 호스팅 설치나 텔레메트리에 대한 언급이 없습니다.",
          "README에 따르면 권한 동기화(각 사용자가 원본 앱에서 열 수 있는 것만 보는 기능)와 SAML 싱글 사인온은 유료 Business 라이선스 키로 켜집니다.",
          "`ee` 폴더의 코드는 개발, 테스트, 평가 목적이라면 무료로 읽고 실행할 수 있으며, README는 운영 환경에서는 Business 라이선스 키가 필요하다고 밝힙니다.",
          "타인의 개인정보가 담긴 문서를 색인하기 전에 권리를 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PipesHub와 대안 비교",
        "content": [
          "다음 도구들도 회사 지식을 검색하고 출처와 함께 답합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "PipesHub",
            "이럴 때 선택": "여러 업무 앱 커넥터, MCP 서버, SDK가 필요할 때",
            "가격": "Community 무료, 상위 에디션 유료"
          },
          {
            "도구": "[Onyx](/ko/power-local-llm/onyx-review)",
            "이럴 때 선택": "커넥터를 갖춘 다른 오픈소스 업무 검색이 필요할 때",
            "가격": "코어 무료, 상위 에디션 유료"
          },
          {
            "도구": "[WeKnora](/ko/power-local-llm/weknora-review)",
            "이럴 때 선택": "올려 둔 문서에 에이전트와 위키를 쓰고 싶을 때",
            "가격": "무료(직접 호스팅)"
          },
          {
            "도구": "[RAGFlow](/ko/power-local-llm/ragflow-document-understanding-rag-review)",
            "이럴 때 선택": "복잡한 레이아웃의 문서를 깊이 분석하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "파일과 대화하는 데스크톱 앱이 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "PipesHub는 무료인가요?",
            "a": "Community 에디션은 Apache-2.0이며 무료로 직접 호스팅할 수 있습니다. README에는 유료 Business 라이선스 키(14일 체험과 무료 개발용 키 포함)와 제공사와 함께 구성하는 Enterprise 에디션이 설명되어 있으며, PromptQuorum은 홈페이지에서 가격을 찾지 못했습니다."
          },
          {
            "q": "API나 MCP 서버가 있나요?",
            "a": "네. README에는 Claude Code, Cursor, Codex 같은 클라이언트용 MCP 서버, Python·TypeScript·Go SDK, 에이전트용 MCP 클라이언트 지원이 나와 있습니다."
          },
          {
            "q": "한국어로 쓸 수 있나요?",
            "a": "README는 한국어를 포함한 13개 언어로 번역되어 있습니다. 웹 인터페이스가 지원하는 언어는 PromptQuorum이 확인하지 않았습니다."
          },
          {
            "q": "Docker 없이 쓸 수 있나요?",
            "a": "저장소에는 컴퓨터 한 대용 네이티브 설치 번들이 있고 배포 노트에 설명되어 있지만, README의 빠른 시작과 릴리스 파일에서는 제공하지 않습니다. 개발자용 경로로 보시기 바랍니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "PipesHub는 많은 사내 앱에 걸친 출처 표시 검색 계층을 사람과 에이전트 모두를 위해 자체 서버에서 쓰고 싶고 Docker에 익숙한 IT 팀에 어울립니다.",
          "유의할 점은 16GB급 머신과 채팅·임베딩 모델이 필요하고, 권한 동기화가 유료 Business 라이선스 키에 속하며, PromptQuorum이 벤치마크 주장과 텔레메트리 기본값을 확인하지 못했다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, 기능, 에디션, 라이선스.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — 버전 1.3.0과 파일.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — 요구 사항과 설치 단계.",
          "[텔레메트리 플러그인 노트](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — 빌드가 기록하는 내용.",
          "[데스크톱 빌드 노트](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — 클라이언트가 서버 URL을 묻는다.",
          "[개인정보 처리방침](https://www.pipeshub.com/privacy-policy)과 [이용약관](https://www.pipeshub.com/terms) — 제공사 법인과 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AnythingLLM·PrivateGPT·Open WebUI 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 선택지.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review) — 오픈소스 업무 검색.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
