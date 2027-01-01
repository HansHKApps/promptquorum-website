// PipesHub Review: self-hosted enterprise search and context layer for agents (Apache-2.0 core, paid Business/Enterprise editions)
// Slug: pipeshub-review
// Facts read 2026-12-23 from github.com/pipeshub-ai/pipeshub-ai (README, LICENSE, releases, telemetry plug-in notes, Electron build notes), docs.pipeshub.com (quickstart) and pipeshub.com (home, privacy policy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-23, release v1.3.0 on 2026-11-22). HQ flag US from the terms (Delaware governing law, PipesHub, Inc.).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-en.webp",
    title: "PipesHub Review: Search That Cites the Exact Cell or Line",
    seoTitle: "PipesHub Review: Search That Cites the Exact Cell or Line",
    intro: "PipesHub is an open-source platform that connects Slack, Google Drive, Jira, GitHub and more than 50 other business systems and answers questions with citations. You host it yourself with Docker and can connect a local model through Ollama. Version 2.1.0 was released on 30 December 2026.",
    metaDescription: "PipesHub is an open-source, self-hosted enterprise search that cites the page, cell or line behind an answer. Setup, Ollama, editions and data flow.",
    twitterDescription: "PipesHub review: self-hosted enterprise search with block-level citations, 50+ connectors and MCP, plus local models through Ollama.",
    audience: "IT teams and self-hosters who want cited answers across company tools, can run Docker and need to know what stays on their own servers.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "pipeshub review",
      "pipeshub self hosted",
      "pipeshub ollama",
      "open source enterprise search",
      "permission aware search"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PipesHub cites the exact block behind an answer, such as the page, table cell, row, slide or line, according to its project.** It is an open-source platform that searches your company’s apps for people and for agents through MCP and SDKs; your text stays on your servers only if the models you connect are local too.",
    quickAnswerTop: {
      en: {
        question: "Can PipesHub run entirely on local models?",
        answer: "It can. The README says you can use any model provider or a local model through Ollama, with a local embedding server as the default; any cloud model you add receives the text sent to it. Its standout is citations that point to a page, table cell or line, according to the project.",
        bullets: [
          "Apache-2.0 core; paid Business and Enterprise editions add features.",
          "One-command Docker installer; the docs name 4 CPU cores, a 16 GB-class machine and 20 GB of free disk.",
          "A chat model and an embedding model are both required during onboarding."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get PipesHub",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What PipesHub Does",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Local Model Setup with Ollama",
        anchor: "local-setup"
      },
      {
        label: "Set Up PipesHub",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub is an open-source platform that searches your company’s apps and answers with citations."
          },
          {
            type: "plain-terms",
            text: "You connect your work apps, ask a question and get an answer that cites its sources; the project says results follow each person’s access rights when permission sync is licensed."
          }
        ],
        items: [
          "Connects 50+ sources such as Slack, Google Drive, Jira, Confluence, GitHub and Microsoft 365.",
          "Includes deep research, a no-code agent builder, an MCP server and Python, TypeScript and Go SDKs.",
          "Version 2.1.0 was released on 30 December 2026.",
          "The README lists permission sync and SAML sign-on under the paid Business licence key.",
          "The Windows and Linux files on the Releases page are a desktop client for an existing server."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, documentation and website, read on 1 January 2027. PromptQuorum has not installed or tested PipesHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get PipesHub",
        content: [
          "**Run `curl -fsSL https://get.pipeshub.com/install | bash` in a terminal with Docker installed; the interactive installer sets up the stack and the web interface opens at `http://localhost:3000`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            Item: "Source code",
            Link: "[PipesHub on GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            Item: "Documentation",
            Link: "[Documentation](https://docs.pipeshub.com/)"
          },
          {
            Item: "Installation guide",
            Link: "[Quickstart](https://docs.pipeshub.com/quickstart)"
          },
          {
            Item: "Hosted option",
            Link: "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            Item: "Desktop client",
            Link: "[Releases (Windows and Linux files)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            Item: "Privacy policy",
            Link: "[Privacy policy](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        note: "A terminal with Docker (Compose 2.29.1 or later) is required; the README also shows how to download and read the install script before running it. It advises an HTTPS address on cloud servers because browsers can block requests over plain HTTP. The desktop files on the Releases page are, per the repository’s build notes, a client that asks for the address of a PipesHub server; they do not install the server."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "PipesHub"
        ],
        rows: [
          {
            Attribute: "Version",
            PipesHub: "2.1.0"
          },
          {
            Attribute: "Last updated",
            PipesHub: "30 December 2026"
          },
          {
            Attribute: "Licence",
            PipesHub: "Apache-2.0; ee folders under a separate Enterprise License"
          },
          {
            Attribute: "Platform",
            PipesHub: "Self-hosted: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            Attribute: "Local models",
            PipesHub: "Ollama and other model providers you configure"
          },
          {
            Attribute: "Price",
            PipesHub: "Community Edition free; paid Business and Enterprise (prices not listed)"
          },
          {
            Attribute: "Maintainer",
            PipesHub: "PipesHub, Inc. (open-source project and vendor)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "What PipesHub Does",
        content: [
          "**PipesHub connects the apps where company knowledge lives and lets people and agents search them with citations.** Connectors sync each source, with permission sync under the paid Business licence key; the indexing pipeline parses, chunks and embeds the content and links records and people in a knowledge graph.",
          "Answers come from an agent loop that combines hybrid search, pattern matching, knowledge-graph navigation and reading whole documents, according to the README. It indexes PDF (including scans), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV and images; audio and video can be stored but are not indexed yet.",
          "Beyond search it offers deep research, a no-code agent builder, code execution for reports and charts, and an MCP server and client.",
          "The README reports 93.24 overall on [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard), 5th of 50 entries on 24 December 2026. Onyx, a competing product, publishes that leaderboard, and the PipesHub team ran and submitted its own system."
        ]
      },
      details: {
        id: "local-setup",
        title: "Local Model Setup with Ollama",
        content: [
          "**Choose a chat model and an embedding model during onboarding; Ollama is the local option the README names.** The quickstart says both are required and can be changed later in the workspace settings."
        ],
        columns: [
          "Setting",
          "Purpose"
        ],
        rows: [
          {
            Setting: "Docker with Compose 2.29.1+",
            Purpose: "The installer checks Docker, RAM and disk first"
          },
          {
            Setting: "4 CPU cores, 16 GB, 20 GB disk",
            Purpose: "Sizing in the quickstart; the eval type needs 8 GB"
          },
          {
            Setting: "Slim, full or eval",
            Purpose: "Deployment type asked by the installer; differences not described there"
          },
          {
            Setting: "Chat model",
            Purpose: "Any provider or a local model through Ollama, per the README"
          },
          {
            Setting: "Embedding model",
            Purpose: "A local embedding server is the default, per the README FAQ"
          },
          {
            Setting: "Public HTTPS URL",
            Purpose: "Written to `FRONTEND_PUBLIC_URL`; blank only for localhost use"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Set Up PipesHub",
        numberedItems: [
          "Install Docker with Compose, and plan for 4 CPU cores, a 16 GB machine (8 GB for the eval type) and 20 GB of free disk.",
          "Download the install script, read it, then run it, or use the one-line `curl` command from the [README](https://github.com/pipeshub-ai/pipeshub-ai).",
          "Choose the deployment type the installer asks for; on a server, give it an HTTPS address.",
          "Open the web interface and create the first account with the printed setup token.",
          "Add a chat model and an embedding model, then connect your first source."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Ask across sources:** search Slack, Drive, Jira and GitHub in one question and open the cited blocks.",
          "**Research a topic:** use deep research for questions that need several documents.",
          "**Connect a coding agent:** point Claude Code, Cursor or Codex at the MCP server with a personal access token.",
          "**Build your own front end:** use the Python, TypeScript or Go SDK."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using plain HTTP on a cloud server.** The browser can block requests and show a blank screen.",
          "**Upgrading from 1.x without a backup.** The project says to read its deployment changes first; two storage upgrades cannot be undone.",
          "**Expecting permission sync for free.** Without a Business licence key, new company-wide connector records are visible only to the person who added the connector.",
          "**Forgetting telemetry.** Set `TELEMETRY_COLLECTION_FLAG=false` if you do not want usage data sent."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Self-hosting keeps documents on your servers only if the models and tools you connect are local too.**"
        ],
        items: [
          "Cloud model providers you add receive the questions and text passages sent to them. PipesHub Cloud is a separate managed service; its privacy policy says it is deployed in the United States.",
          "The README says usage telemetry is on by default; set `TELEMETRY_COLLECTION_FLAG=false` to turn it off.",
          "The privacy policy text read on 1 January 2027 does not mention self-hosted installs or telemetry.",
          "Per the README, permission sync (each person sees only what they can open in the source app) and SAML single sign-on are switched on by the paid Business licence key.",
          "Code in the `ee` folders can be read and run for free for development, testing or evaluation; the README says production use needs a Business licence key.",
          "Check your rights before indexing documents that contain other people’s personal data."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub vs. Alternatives",
        content: [
          "These also search company knowledge and answer with sources."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "PipesHub",
            "Pick it when": "You want connectors to many business apps, an MCP server and SDKs",
            Price: "Community free; paid editions"
          },
          {
            Tool: "[Onyx](/power-local-llm/onyx-review)",
            "Pick it when": "You want another open-source workplace search with connectors",
            Price: "Free core; paid edition"
          },
          {
            Tool: "[WeKnora](/power-local-llm/weknora-review)",
            "Pick it when": "You want agents and a wiki on uploaded documents",
            Price: "Free, self-hosted"
          },
          {
            Tool: "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Pick it when": "You want deep parsing of complex document layouts",
            Price: "Free"
          },
          {
            Tool: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is PipesHub free?",
            a: "The Community Edition is Apache-2.0 and free to self-host. The README describes a paid Business licence key (with a 14-day trial and a free development key) and an Enterprise Edition set up with the vendor; PromptQuorum found no prices on the homepage."
          },
          {
            q: "Does it have an API or an MCP server?",
            a: "Yes. The README lists an MCP server for clients such as Claude Code, Cursor and Codex, SDKs for Python, TypeScript and Go, and MCP client support for agents."
          },
          {
            q: "Which languages does it come in?",
            a: "The README has translations in 13 languages, including German, French, Spanish, Portuguese, Chinese, Japanese and Korean."
          },
          {
            q: "Can I run it without Docker?",
            a: "The repository contains a native install bundle for one computer, described in its deployment notes, but the README’s quick start and the release files do not offer it, so treat it as developer-oriented."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "PipesHub suits IT teams that want one cited search layer over many company apps, for people and for agents, on their own server and are comfortable with Docker.",
          "The reservations: it needs a 16 GB-class machine plus a chat and an embedding model, permission sync belongs to the paid Business licence key, and usage telemetry is on until you switch it off."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, features, editions and licence.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — version 2.1.0 and its files.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — requirements and installer steps.",
          "[Telemetry plug-in notes](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — what the build records.",
          "[Desktop build notes](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — the client asks for a server URL.",
          "[Privacy policy](https://www.pipeshub.com/privacy-policy) and [Terms](https://www.pipeshub.com/terms) — vendor entity and governing law."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat options compared.",
          "[Onyx Review](/power-local-llm/onyx-review) — open-source workplace search.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://www.pipeshub.com",
    nugget: {
      angle: "block-level citations",
      fact: "Every answer cites the blocks it came from: the page, table cell, row, slide or line, per the README.",
      sourceUrl: "https://github.com/pipeshub-ai/pipeshub-ai",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-de.webp",
    title: "PipesHub Rezension: Suche mit Zitaten bis zur Zeile",
    seoTitle: "PipesHub Rezension: Suche mit Zitaten bis zur Zeile",
    intro: "PipesHub ist eine Open-Source-Plattform, die Slack, Google Drive, Jira, GitHub und mehr als 50 weitere Geschäftssysteme verbindet und Fragen mit Quellenangaben beantwortet. Sie hosten sie selbst mit Docker und können über Ollama ein lokales Modell anbinden. Version 2.1.0 erschien am 30. Dezember 2026.",
    metaDescription: "PipesHub ist eine selbst gehostete Open-Source-Suche, die Seite, Zelle oder Zeile hinter einer Antwort belegt. Einrichtung, Ollama, Editionen, Daten.",
    twitterDescription: "PipesHub Rezension: selbst gehostete Unternehmenssuche mit Zitaten auf Blockebene, 50+ Konnektoren, MCP und lokalen Modellen über Ollama.",
    audience: "IT-Teams und Selbsthoster, die zitierte Antworten über Firmen-Tools hinweg wollen, Docker nutzen können und wissen müssen, was auf den eigenen Servern bleibt.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "pipeshub rezension",
      "pipeshub selbst hosten",
      "pipeshub ollama",
      "open source unternehmenssuche",
      "berechtigungsbasierte suche"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PipesHub belegt laut Projekt jede Antwort mit dem genauen Block, etwa Seite, Tabellenzelle, Zeile oder Folie.** Die Open-Source-Plattform durchsucht die Apps Ihres Unternehmens für Menschen und für Agenten über MCP und SDKs; Ihre Texte bleiben nur dann auf Ihren Servern, wenn auch die angebundenen Modelle lokal sind.",
    quickAnswerTop: {
      de: {
        question: "Läuft PipesHub vollständig mit lokalen Modellen?",
        answer: "Das ist möglich. Laut README können Sie jeden Modellanbieter oder ein lokales Modell über Ollama nutzen, als Standard dient ein lokaler Embedding-Server; jedes Cloud-Modell, das Sie hinzufügen, erhält den gesendeten Text. Das Besondere sind laut Projekt Zitate, die auf Seite, Tabellenzelle oder Zeile zeigen.",
        bullets: [
          "Apache-2.0 im Kern; kostenpflichtige Business- und Enterprise-Editionen ergänzen Funktionen.",
          "Docker-Installer mit einem Befehl; die Doku nennt 4 CPU-Kerne, einen Rechner der 16-GB-Klasse und 20 GB freien Speicher.",
          "Beim Onboarding sind ein Chat-Modell und ein Embedding-Modell Pflicht."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "PipesHub holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Was PipesHub macht",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Lokales Modell mit Ollama einrichten",
        anchor: "local-setup"
      },
      {
        label: "PipesHub einrichten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub ist eine Open-Source-Plattform, die die Apps Ihres Unternehmens durchsucht und mit Quellenangaben antwortet."
          },
          {
            type: "plain-terms",
            text: "Sie verbinden Ihre Arbeits-Apps, stellen eine Frage und erhalten eine Antwort mit Quellen; laut Projekt richten sich die Ergebnisse bei lizenzierter Rechtesynchronisierung nach den Zugriffsrechten der einzelnen Person."
          }
        ],
        items: [
          "Verbindet mehr als 50 Quellen wie Slack, Google Drive, Jira, Confluence, GitHub und Microsoft 365.",
          "Bietet Deep Research, einen No-Code-Agenten-Builder, einen MCP-Server sowie SDKs für Python, TypeScript und Go.",
          "Version 2.1.0 erschien am 30. Dezember 2026.",
          "Die README führt Berechtigungs-Sync und SAML-Anmeldung unter dem kostenpflichtigen Business-Lizenzschlüssel auf.",
          "Die Windows- und Linux-Dateien auf der Releases-Seite sind ein Desktop-Client für einen bestehenden Server."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Dokumentation und Website, gelesen am 1. Januar 2027. PromptQuorum hat PipesHub nicht installiert oder getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "PipesHub holen",
        content: [
          "**Führen Sie `curl -fsSL https://get.pipeshub.com/install | bash` in einem Terminal mit installiertem Docker aus; der interaktive Installer richtet den Stack ein, und die Weboberfläche öffnet sich unter `http://localhost:3000`.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            Angebot: "Quellcode",
            Link: "[PipesHub auf GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            Angebot: "Dokumentation",
            Link: "[Dokumentation](https://docs.pipeshub.com/)"
          },
          {
            Angebot: "Installationsanleitung",
            Link: "[Schnellstart](https://docs.pipeshub.com/quickstart)"
          },
          {
            Angebot: "Gehostete Option",
            Link: "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            Angebot: "Desktop-Client",
            Link: "[Releases (Windows- und Linux-Dateien)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            Angebot: "Datenschutzerklärung",
            Link: "[Datenschutzerklärung](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        note: "Nötig ist ein Terminal mit Docker (Compose 2.29.1 oder neuer); die README zeigt auch, wie Sie das Installationsskript vor der Ausführung herunterladen und lesen. Auf Cloud-Servern empfiehlt sie eine HTTPS-Adresse, weil Browser Anfragen über reines HTTP blockieren können. Die Desktop-Dateien auf der Releases-Seite sind laut den Build-Hinweisen des Repositorys ein Client, der nach der Adresse eines PipesHub-Servers fragt; sie installieren den Server nicht."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "PipesHub"
        ],
        rows: [
          {
            Merkmal: "Version",
            PipesHub: "2.1.0"
          },
          {
            Merkmal: "Letztes Update",
            PipesHub: "30. Dezember 2026"
          },
          {
            Merkmal: "Lizenz",
            PipesHub: "Apache-2.0; ee-Ordner unter separater Enterprise-Lizenz"
          },
          {
            Merkmal: "Plattform",
            PipesHub: "Selbst gehostet: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            Merkmal: "Lokale Modelle",
            PipesHub: "Ollama und weitere von Ihnen konfigurierte Modellanbieter"
          },
          {
            Merkmal: "Preis",
            PipesHub: "Community Edition kostenlos; Business und Enterprise kostenpflichtig (Preise nicht genannt)"
          },
          {
            Merkmal: "Betreiber",
            PipesHub: "PipesHub, Inc. (Open-Source-Projekt und Anbieter)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "Was PipesHub macht",
        content: [
          "**PipesHub verbindet die Apps, in denen das Firmenwissen liegt, und lässt Menschen und Agenten sie mit Quellenangaben durchsuchen.** Konnektoren synchronisieren jede Quelle, die Rechtesynchronisierung erfordert den kostenpflichtigen Business-Schlüssel; die Indexierung zerlegt, gliedert und vektorisiert die Inhalte und verknüpft Datensätze und Personen in einem Wissensgraphen.",
          "Antworten entstehen laut README in einer Agentenschleife aus hybrider Suche, Mustersuche, Navigation im Wissensgraphen und dem Lesen ganzer Dokumente. Indexiert werden PDF (auch Scans), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV und Bilder; Audio und Video lassen sich speichern, werden aber noch nicht indexiert.",
          "Darüber hinaus gibt es Deep Research, einen No-Code-Agenten-Builder, Codeausführung für Berichte und Diagramme sowie einen MCP-Server und -Client.",
          "Die README nennt 93,24 insgesamt auf [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard), Platz 5 von 50 Einträgen am 24. Dezember 2026. Die Rangliste veröffentlicht Onyx, ein Wettbewerber; das PipesHub-Team hat sein eigenes System ausgeführt und eingereicht."
        ]
      },
      details: {
        id: "local-setup",
        title: "Lokales Modell mit Ollama einrichten",
        content: [
          "**Wählen Sie beim Onboarding ein Chat-Modell und ein Embedding-Modell; Ollama ist die lokale Option, die die README nennt.** Laut Schnellstart sind beide Pflicht und lassen sich später in den Workspace-Einstellungen ändern."
        ],
        columns: [
          "Einstellung",
          "Zweck"
        ],
        rows: [
          {
            Einstellung: "Docker mit Compose 2.29.1+",
            Zweck: "Der Installer prüft zuerst Docker, RAM und Speicher"
          },
          {
            Einstellung: "4 CPU-Kerne, 16 GB, 20 GB Speicher",
            Zweck: "Angaben aus dem Schnellstart; Typ eval braucht 8 GB"
          },
          {
            Einstellung: "Slim, full oder eval",
            Zweck: "Vom Installer abgefragter Typ; Unterschiede dort nicht beschrieben"
          },
          {
            Einstellung: "Chat-Modell",
            Zweck: "Beliebiger Anbieter oder lokal über Ollama, laut README"
          },
          {
            Einstellung: "Embedding-Modell",
            Zweck: "Standard ist ein lokaler Embedding-Server, laut README-FAQ"
          },
          {
            Einstellung: "Öffentliche HTTPS-URL",
            Zweck: "Wird in `FRONTEND_PUBLIC_URL` geschrieben; leer nur lokal"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "PipesHub einrichten",
        numberedItems: [
          "Docker mit Compose installieren und 4 CPU-Kerne, 16 GB RAM (8 GB beim Typ eval) und 20 GB freien Speicher einplanen.",
          "Das Installationsskript laden, lesen und ausführen, oder den `curl`-Einzeiler aus der [README](https://github.com/pipeshub-ai/pipeshub-ai) nutzen.",
          "Den vom Installer abgefragten Bereitstellungstyp wählen; auf einem Server eine HTTPS-Adresse angeben.",
          "Die Weboberfläche öffnen und mit dem angezeigten Setup-Token das erste Konto anlegen.",
          "Ein Chat- und ein Embedding-Modell hinzufügen und die erste Quelle verbinden."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Quellenübergreifend fragen:** Slack, Drive, Jira und GitHub in einer Frage durchsuchen und die zitierten Blöcke öffnen.",
          "**Thema recherchieren:** die Tiefenrecherche für Fragen nutzen, die mehrere Dokumente brauchen.",
          "**Coding-Agent anbinden:** Claude Code, Cursor oder Codex mit einem persönlichen Zugriffstoken an den MCP-Server anschließen.",
          "**Eigene Oberfläche bauen:** das SDK für Python, TypeScript oder Go verwenden."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Auf einem Cloud-Server reines HTTP nutzen.** Der Browser kann Anfragen blockieren und eine leere Seite zeigen.",
          "**Von 1.x ohne Backup aktualisieren.** Laut Projekt zuerst die Deployment-Änderungen lesen; zwei Speicher-Upgrades lassen sich nicht rückgängig machen.",
          "**Rechtesynchronisierung ohne Kosten erwarten.** Ohne Business-Schlüssel sind neue unternehmensweite Konnektor-Einträge nur für die Person sichtbar, die den Konnektor hinzugefügt hat.",
          "**Die Telemetrie vergessen.** Setzen Sie `TELEMETRY_COLLECTION_FLAG=false`, wenn keine Nutzungsdaten gesendet werden sollen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Selbsthosting hält Dokumente nur dann auf Ihren Servern, wenn auch die angebundenen Modelle und Werkzeuge lokal sind.**"
        ],
        items: [
          "Cloud-Modellanbieter, die Sie hinzufügen, erhalten die Fragen und die mitgesendeten Textstellen. PipesHub Cloud ist ein eigener verwalteter Dienst; laut dessen Datenschutzerklärung läuft er in den Vereinigten Staaten.",
          "Laut README ist die Nutzungstelemetrie standardmäßig aktiv; mit `TELEMETRY_COLLECTION_FLAG=false` schalten Sie sie ab.",
          "Der am 1. Januar 2027 gelesene Text der Datenschutzerklärung erwähnt weder selbst gehostete Installationen noch Telemetrie.",
          "Laut README werden Berechtigungs-Sync (jede Person sieht nur, was sie in der Quell-App öffnen darf) und SAML-Single-Sign-on durch den kostenpflichtigen Business-Lizenzschlüssel aktiviert.",
          "Code in den `ee`-Ordnern darf für Entwicklung, Tests oder Evaluierung kostenlos gelesen und ausgeführt werden; laut README braucht der Produktivbetrieb einen Business-Lizenzschlüssel.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter indexieren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub im Vergleich mit Alternativen",
        content: [
          "Auch diese Werkzeuge durchsuchen Firmenwissen und antworten mit Quellen."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "PipesHub",
            "Sinnvoll, wenn": "Sie Konnektoren zu vielen Business-Apps, einen MCP-Server und SDKs wollen",
            Preis: "Community kostenlos; Editionen kostenpflichtig"
          },
          {
            Werkzeug: "[Onyx](/de/power-local-llm/onyx-review)",
            "Sinnvoll, wenn": "Sie eine weitere Open-Source-Arbeitsplatzsuche mit Konnektoren wollen",
            Preis: "Kern kostenlos; Edition kostenpflichtig"
          },
          {
            Werkzeug: "[WeKnora](/de/power-local-llm/weknora-review)",
            "Sinnvoll, wenn": "Sie Agenten und ein Wiki auf hochgeladenen Dokumenten wollen",
            Preis: "Kostenlos, selbst gehostet"
          },
          {
            Werkzeug: "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Sinnvoll, wenn": "Sie tiefe Analyse komplexer Dokumentlayouts wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist PipesHub kostenlos?",
            a: "Die Community Edition steht unter Apache-2.0 und ist kostenlos selbst hostbar. Die README beschreibt einen kostenpflichtigen Business-Lizenzschlüssel (mit 14 Tagen Test und kostenlosem Entwicklungsschlüssel) und eine Enterprise Edition, die gemeinsam mit dem Anbieter eingerichtet wird; PromptQuorum fand auf der Startseite keine Preise."
          },
          {
            q: "Gibt es eine API oder einen MCP-Server?",
            a: "Ja. Die README nennt einen MCP-Server für Clients wie Claude Code, Cursor und Codex, SDKs für Python, TypeScript und Go sowie MCP-Client-Unterstützung für Agenten."
          },
          {
            q: "In welchen Sprachen gibt es ihn?",
            a: "Die README liegt in 13 Sprachen vor, darunter Deutsch, Französisch, Spanisch, Portugiesisch, Chinesisch, Japanisch und Koreanisch."
          },
          {
            q: "Geht es ohne Docker?",
            a: "Das Repository enthält ein natives Installationspaket für einen Rechner, beschrieben in den Deployment-Hinweisen; der Schnellstart der README und die Release-Dateien bieten es aber nicht an, betrachten Sie den Weg daher als entwicklerorientiert."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "PipesHub passt zu IT-Teams, die eine zitierfähige Suchschicht über viele Firmen-Apps für Menschen und Agenten auf dem eigenen Server wollen und mit Docker zurechtkommen.",
          "Die Einschränkungen: Nötig sind ein Rechner der 16-GB-Klasse sowie ein Chat- und ein Embedding-Modell, die Rechtesynchronisierung gehört zum kostenpflichtigen Business-Schlüssel, und die Nutzungstelemetrie läuft, bis Sie sie abschalten."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, Funktionen, Editionen und Lizenz.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — Version 2.1.0 und ihre Dateien.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — Anforderungen und Installer-Schritte.",
          "[Hinweise zum Telemetrie-Plug-in](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — was der Build erfasst.",
          "[Hinweise zum Desktop-Build](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — der Client fragt nach einer Server-URL.",
          "[Datenschutzerklärung](https://www.pipeshub.com/privacy-policy) und [Nutzungsbedingungen](https://www.pipeshub.com/terms) — Anbieter und anwendbares Recht."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[AnythingLLM, PrivateGPT und Open WebUI im Vergleich](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Optionen für Dokumentenchat.",
          "[Onyx Rezension](/de/power-local-llm/onyx-review) — Open-Source-Arbeitsplatzsuche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-es.webp",
    title: "Reseña de PipesHub: búsqueda que cita la línea exacta",
    seoTitle: "Reseña de PipesHub: búsqueda que cita la línea exacta",
    intro: "PipesHub es una plataforma de código abierto que conecta Slack, Google Drive, Jira, GitHub y más de 50 sistemas de empresa más, y responde preguntas con citas. La alojas tú mismo con Docker y puedes conectar un modelo local mediante Ollama. La versión 2.1.0 se publicó el 30 de diciembre de 2026.",
    metaDescription: "PipesHub es un buscador empresarial autoalojado y de código abierto que cita página, celda o línea. Instalación, Ollama, ediciones y flujo de datos.",
    twitterDescription: "Reseña de PipesHub: búsqueda empresarial autoalojada con citas por bloque, más de 50 conectores, MCP y modelos locales con Ollama.",
    audience: "Equipos de TI y autoalojadores que quieren respuestas citadas sobre las herramientas de la empresa, pueden usar Docker y necesitan saber qué queda en sus servidores.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "reseña pipeshub",
      "pipeshub autoalojado",
      "pipeshub ollama",
      "búsqueda empresarial código abierto",
      "búsqueda con permisos"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según el proyecto, PipesHub cita el bloque exacto en que se basa cada respuesta: página, celda de tabla, fila o diapositiva.** Es una plataforma de código abierto que busca en las apps de la empresa para personas y para agentes mediante MCP y SDK; tus textos solo permanecen en tus servidores si los modelos conectados también son locales.",
    quickAnswerTop: {
      es: {
        question: "¿Puede PipesHub funcionar solo con modelos locales?",
        answer: "Sí puede. El README dice que puedes usar cualquier proveedor de modelos o un modelo local con Ollama, con un servidor de embeddings local por defecto; cualquier modelo en la nube que añadas recibe el texto que se le envía. Destacan, según el proyecto, las citas que señalan página, celda o línea.",
        bullets: [
          "Núcleo Apache-2.0; las ediciones de pago Business y Enterprise añaden funciones.",
          "Instalador Docker de un solo comando; la documentación indica 4 núcleos de CPU, un equipo de 16 GB y 20 GB de disco libre.",
          "En la configuración inicial son obligatorios un modelo de chat y uno de embeddings."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener PipesHub",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace PipesHub",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Modelo local con Ollama",
        anchor: "local-setup"
      },
      {
        label: "Configurar PipesHub",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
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
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub es una plataforma de código abierto que busca en las apps de tu empresa y responde con citas."
          },
          {
            type: "plain-terms",
            text: "Conectas tus apps de trabajo, haces una pregunta y recibes una respuesta con sus fuentes; según el proyecto, los resultados siguen los permisos de cada persona cuando la sincronización de permisos está licenciada."
          }
        ],
        items: [
          "Conecta más de 50 fuentes como Slack, Google Drive, Jira, Confluence, GitHub y Microsoft 365.",
          "Incluye investigación profunda, un creador de agentes sin código, un servidor MCP y SDK para Python, TypeScript y Go.",
          "La versión 2.1.0 se publicó el 30 de diciembre de 2026.",
          "El README sitúa la sincronización de permisos y el inicio de sesión SAML bajo la clave de licencia Business de pago.",
          "Los archivos de Windows y Linux de la página de versiones son un cliente de escritorio para un servidor existente."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, la documentación y la web, leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado PipesHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener PipesHub",
        content: [
          "**Ejecuta `curl -fsSL https://get.pipeshub.com/install | bash` en un terminal con Docker instalado; el instalador interactivo prepara el conjunto de servicios y la interfaz web se abre en `http://localhost:3000`.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[PipesHub en GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            Elemento: "Documentación",
            Enlace: "[Documentación](https://docs.pipeshub.com/)"
          },
          {
            Elemento: "Guía de instalación",
            Enlace: "[Inicio rápido](https://docs.pipeshub.com/quickstart)"
          },
          {
            Elemento: "Opción alojada",
            Enlace: "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            Elemento: "Cliente de escritorio",
            Enlace: "[Versiones (archivos de Windows y Linux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            Elemento: "Política de privacidad",
            Enlace: "[Política de privacidad](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        note: "Hace falta un terminal con Docker (Compose 2.29.1 o posterior); el README también explica cómo descargar y leer el script de instalación antes de ejecutarlo. En servidores en la nube recomienda una dirección HTTPS, porque los navegadores pueden bloquear peticiones por HTTP simple. Los archivos de escritorio de la página de versiones son, según las notas de compilación del repositorio, un cliente que pide la dirección de un servidor PipesHub; no instalan el servidor."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "PipesHub"
        ],
        rows: [
          {
            Atributo: "Versión",
            PipesHub: "2.1.0"
          },
          {
            Atributo: "Última actualización",
            PipesHub: "30 de diciembre de 2026"
          },
          {
            Atributo: "Licencia",
            PipesHub: "Apache-2.0; carpetas ee bajo una licencia Enterprise aparte"
          },
          {
            Atributo: "Plataforma",
            PipesHub: "Autoalojada: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            Atributo: "Modelos locales",
            PipesHub: "Ollama y otros proveedores de modelos que configures"
          },
          {
            Atributo: "Precio",
            PipesHub: "Community Edition gratis; Business y Enterprise de pago (sin precios publicados)"
          },
          {
            Atributo: "Mantenedor",
            PipesHub: "PipesHub, Inc. (proyecto de código abierto y proveedor)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "Qué hace PipesHub",
        content: [
          "**PipesHub conecta las apps donde vive el conocimiento de la empresa y deja que personas y agentes busquen en ellas con citas.** Los conectores sincronizan cada fuente, y la sincronización de permisos requiere la licencia Business de pago; la canalización de indexado analiza, divide y vectoriza el contenido y enlaza registros y personas en un grafo de conocimiento.",
          "Según el README, las respuestas salen de un bucle de agente que combina búsqueda híbrida, coincidencia de patrones, navegación por el grafo y lectura de documentos completos. Indexa PDF (también escaneados), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV e imágenes; el audio y el vídeo se pueden guardar, pero aún no se indexan.",
          "Además ofrece investigación profunda, un creador de agentes sin código, ejecución de código para informes y gráficos, y un servidor y cliente MCP.",
          "El README indica 93,24 en total en [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard), 5.º de 50 entradas el 24 de diciembre de 2026. La clasificación la publica Onyx, un producto competidor, y el equipo de PipesHub ejecutó y envió su propio sistema."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelo local con Ollama",
        content: [
          "**Elige un modelo de chat y un modelo de embeddings durante la configuración inicial; Ollama es la opción local que cita el README.** El inicio rápido dice que ambos son obligatorios y que se pueden cambiar después en los ajustes del espacio de trabajo."
        ],
        columns: [
          "Ajuste",
          "Para qué sirve"
        ],
        rows: [
          {
            Ajuste: "Docker con Compose 2.29.1+",
            "Para qué sirve": "El instalador comprueba antes Docker, RAM y disco"
          },
          {
            Ajuste: "4 núcleos, 16 GB, 20 GB de disco",
            "Para qué sirve": "Cifras del inicio rápido; el tipo eval necesita 8 GB"
          },
          {
            Ajuste: "Slim, full o eval",
            "Para qué sirve": "Tipo que pregunta el instalador; allí no se explican las diferencias"
          },
          {
            Ajuste: "Modelo de chat",
            "Para qué sirve": "Cualquier proveedor o uno local con Ollama, según el README"
          },
          {
            Ajuste: "Modelo de embeddings",
            "Para qué sirve": "Por defecto un servidor local, según las FAQ del README"
          },
          {
            Ajuste: "URL HTTPS pública",
            "Para qué sirve": "Se guarda en `FRONTEND_PUBLIC_URL`; vacía solo en local"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar PipesHub",
        numberedItems: [
          "Instala Docker con Compose y prevé 4 núcleos, 16 GB de RAM (8 GB en el tipo eval) y 20 GB libres en disco.",
          "Descarga el script de instalación, léelo y ejecútalo, o usa el comando `curl` del [README](https://github.com/pipeshub-ai/pipeshub-ai).",
          "Elige el tipo de despliegue que pide el instalador; en un servidor, usa una dirección HTTPS.",
          "Abre la interfaz web y crea la primera cuenta con el token de configuración que se muestra.",
          "Añade un modelo de chat y otro de embeddings y conecta tu primera fuente."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Preguntar en varias fuentes:** busca en Slack, Drive, Jira y GitHub a la vez y abre los bloques citados.",
          "**Investigar un tema:** usa la investigación profunda si hacen falta varios documentos.",
          "**Conectar un agente de programación:** enlaza Claude Code, Cursor o Codex al servidor MCP con un token personal.",
          "**Crear tu propia interfaz:** usa el SDK de Python, TypeScript o Go."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Usar HTTP sin cifrar en un servidor en la nube.** El navegador puede bloquear peticiones y mostrar una pantalla en blanco.",
          "**Actualizar desde 1.x sin copia de seguridad.** El proyecto pide leer antes los cambios de despliegue; dos actualizaciones de almacenamiento no se pueden deshacer.",
          "**Esperar sincronización de permisos gratis.** Sin licencia Business, los nuevos registros de un conector de empresa solo los ve quien lo añadió.",
          "**Olvidar la telemetría.** Define `TELEMETRY_COLLECTION_FLAG=false` si no quieres enviar datos de uso."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Alojarla tú mismo mantiene los documentos en tus servidores solo si los modelos y herramientas que conectas también son locales.**"
        ],
        items: [
          "Los proveedores de modelos en la nube que añadas reciben las preguntas y los fragmentos de texto enviados. PipesHub Cloud es un servicio gestionado aparte; su política de privacidad dice que se despliega en Estados Unidos.",
          "Según el README, la telemetría de uso está activada por defecto; con `TELEMETRY_COLLECTION_FLAG=false` la desactivas.",
          "El texto de la política de privacidad leído el 1 de enero de 2027 no menciona instalaciones autoalojadas ni telemetría.",
          "Según el README, la sincronización de permisos (cada persona ve solo lo que puede abrir en la app de origen) y el inicio de sesión único SAML se activan con la clave de licencia Business de pago.",
          "El código de las carpetas `ee` se puede leer y ejecutar gratis para desarrollo, pruebas o evaluación; el README dice que el uso en producción requiere una clave Business.",
          "Comprueba tus derechos antes de indexar documentos con datos personales de terceros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub frente a las alternativas",
        content: [
          "Estas herramientas también buscan en el conocimiento de la empresa y responden con fuentes."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "PipesHub",
            "Elígela si": "quieres conectores a muchas apps de empresa, un servidor MCP y SDK",
            Precio: "Community gratis; ediciones de pago"
          },
          {
            Herramienta: "[Onyx](/es/power-local-llm/onyx-review)",
            "Elígela si": "quieres otra búsqueda de trabajo de código abierto con conectores",
            Precio: "Núcleo gratis; edición de pago"
          },
          {
            Herramienta: "[WeKnora](/es/power-local-llm/weknora-review)",
            "Elígela si": "quieres agentes y un wiki sobre documentos subidos",
            Precio: "Gratis, autoalojada"
          },
          {
            Herramienta: "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Elígela si": "quieres un análisis profundo de diseños de documento complejos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "quieres una app de escritorio para chatear con archivos",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es gratis PipesHub?",
            a: "La Community Edition es Apache-2.0 y se puede autoalojar gratis. El README describe una clave de licencia Business de pago (con 14 días de prueba y una clave de desarrollo gratuita) y una Enterprise Edition que se prepara con el proveedor; PromptQuorum no encontró precios en la página de inicio."
          },
          {
            q: "¿Tiene API o servidor MCP?",
            a: "Sí. El README menciona un servidor MCP para clientes como Claude Code, Cursor y Codex, SDK para Python, TypeScript y Go, y compatibilidad con cliente MCP para agentes."
          },
          {
            q: "¿En qué idiomas está?",
            a: "El README tiene traducciones a 13 idiomas, entre ellos alemán, francés, español, portugués, chino, japonés y coreano."
          },
          {
            q: "¿Se puede usar sin Docker?",
            a: "El repositorio contiene un paquete de instalación nativo para un solo equipo, descrito en sus notas de despliegue, pero el inicio rápido del README y los archivos de versión no lo ofrecen; trátalo como una vía para desarrolladores."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "PipesHub encaja con equipos de TI que quieren una capa de búsqueda con citas sobre muchas apps de empresa, para personas y agentes, en su propio servidor y que se manejan con Docker.",
          "Las reservas: necesita un equipo de la clase de 16 GB, un modelo de chat y otro de embeddings, la sincronización de permisos forma parte de la licencia Business de pago y la telemetría de uso sigue activa hasta que la apagues."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, funciones, ediciones y licencia.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — versión 2.1.0 y sus archivos.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — requisitos y pasos del instalador.",
          "[Notas del complemento de telemetría](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — qué registra la compilación.",
          "[Notas de la compilación de escritorio](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — el cliente pide la URL de un servidor.",
          "[Política de privacidad](https://www.pipeshub.com/privacy-policy) y [Términos](https://www.pipeshub.com/terms) — entidad del proveedor y ley aplicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[AnythingLLM, PrivateGPT y Open WebUI comparados](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opciones de chat con documentos.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review) — búsqueda de trabajo de código abierto.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-fr.webp",
    title: "Avis PipesHub : la recherche qui cite la ligne exacte",
    seoTitle: "Avis PipesHub : la recherche qui cite la ligne exacte",
    intro: "PipesHub est une plateforme open source qui relie Slack, Google Drive, Jira, GitHub et plus de 50 autres systèmes métier, et répond aux questions avec des citations. Vous l’hébergez vous-même avec Docker et pouvez brancher un modèle local via Ollama. La version 2.1.0 date du 30 décembre 2026.",
    metaDescription: "PipesHub est un moteur de recherche open source auto-hébergé qui cite la page, la cellule ou la ligne derrière une réponse. Installation, Ollama, données.",
    twitterDescription: "Avis PipesHub : recherche d’entreprise auto-hébergée avec citations au niveau du bloc, 50+ connecteurs, MCP et modèles locaux via Ollama.",
    audience: "Équipes informatiques et auto-hébergeurs qui veulent des réponses citées sur les outils de l’entreprise, savent utiliser Docker et doivent savoir ce qui reste sur leurs serveurs.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "test pipeshub",
      "pipeshub auto-hébergé",
      "pipeshub ollama",
      "recherche d’entreprise open source",
      "recherche avec permissions"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon le projet, PipesHub cite le bloc exact à l’origine d’une réponse : page, cellule de tableau, ligne ou diapositive.** Cette plateforme open source interroge les applications de l’entreprise pour les personnes et pour les agents via MCP et SDK ; vos textes ne restent sur vos serveurs que si les modèles branchés sont eux aussi locaux.",
    quickAnswerTop: {
      fr: {
        question: "PipesHub peut-il fonctionner uniquement avec des modèles locaux ?",
        answer: "Oui, c’est possible. Le README indique que vous pouvez utiliser n’importe quel fournisseur de modèles ou un modèle local via Ollama, avec un serveur d’embeddings local par défaut ; tout modèle cloud ajouté reçoit le texte qui lui est envoyé. Son atout, selon le projet : des citations qui désignent la page, la cellule ou la ligne.",
        bullets: [
          "Cœur sous Apache-2.0 ; les éditions payantes Business et Enterprise ajoutent des fonctions.",
          "Installateur Docker en une commande ; la doc indique 4 cœurs, une machine de 16 Go et 20 Go de disque libre.",
          "Un modèle de chat et un modèle d’embeddings sont obligatoires à la première configuration."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir PipesHub",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce que fait PipesHub",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Modèle local avec Ollama",
        anchor: "local-setup"
      },
      {
        label: "Configurer PipesHub",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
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
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub est une plateforme open source qui fouille les applications de votre entreprise et répond avec des citations."
          },
          {
            type: "plain-terms",
            text: "Vous connectez vos applications de travail, posez une question et obtenez une réponse avec ses sources ; selon le projet, les résultats suivent les droits d’accès de chacun lorsque la synchronisation des droits est sous licence."
          }
        ],
        items: [
          "Relie plus de 50 sources comme Slack, Google Drive, Jira, Confluence, GitHub et Microsoft 365.",
          "Propose la recherche approfondie, un créateur d’agents sans code, un serveur MCP et des SDK Python, TypeScript et Go.",
          "La version 2.1.0 est sortie le 30 décembre 2026.",
          "Le README place la synchronisation des permissions et la connexion SAML sous la clé de licence Business payante.",
          "Les fichiers Windows et Linux de la page des versions sont un client de bureau pour un serveur existant."
        ],
        callouts: [
          {
            type: "note",
            text: "Basé sur le dépôt, la documentation et le site, lus le 1er janvier 2027. PromptQuorum n’a ni installé ni testé PipesHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir PipesHub",
        content: [
          "**Exécutez `curl -fsSL https://get.pipeshub.com/install | bash` dans un terminal où Docker est installé ; l’installateur interactif met en place la pile et l’interface web s’ouvre sur `http://localhost:3000`.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            "Élément": "Code source",
            Lien: "[PipesHub sur GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            "Élément": "Documentation",
            Lien: "[Documentation](https://docs.pipeshub.com/)"
          },
          {
            "Élément": "Guide d’installation",
            Lien: "[Démarrage rapide](https://docs.pipeshub.com/quickstart)"
          },
          {
            "Élément": "Option hébergée",
            Lien: "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            "Élément": "Client de bureau",
            Lien: "[Versions (fichiers Windows et Linux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            Lien: "[Politique de confidentialité](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        note: "Il faut un terminal avec Docker (Compose 2.29.1 ou plus) ; le README montre aussi comment télécharger et lire le script d’installation avant de l’exécuter. Sur un serveur cloud, il conseille une adresse HTTPS, car les navigateurs peuvent bloquer les requêtes en HTTP simple. Les fichiers de bureau de la page des versions sont, d’après les notes de compilation du dépôt, un client qui demande l’adresse d’un serveur PipesHub ; ils n’installent pas le serveur."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "PipesHub"
        ],
        rows: [
          {
            Attribut: "Version",
            PipesHub: "2.1.0"
          },
          {
            Attribut: "Dernière mise à jour",
            PipesHub: "30 décembre 2026"
          },
          {
            Attribut: "Licence",
            PipesHub: "Apache-2.0 ; dossiers ee sous licence Enterprise distincte"
          },
          {
            Attribut: "Plateforme",
            PipesHub: "Auto-hébergée : Docker Compose, Kubernetes (Helm) ; PipesHub Cloud"
          },
          {
            Attribut: "Modèles locaux",
            PipesHub: "Ollama et d’autres fournisseurs de modèles que vous configurez"
          },
          {
            Attribut: "Prix",
            PipesHub: "Community Edition gratuite ; Business et Enterprise payantes (prix non indiqués)"
          },
          {
            Attribut: "Mainteneur",
            PipesHub: "PipesHub, Inc. (projet open source et éditeur)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "Ce que fait PipesHub",
        content: [
          "**PipesHub relie les applications où vit la connaissance de l’entreprise et permet aux personnes et aux agents d’y chercher avec des citations.** Les connecteurs synchronisent chaque source, la synchronisation des droits relevant de la licence Business payante ; le pipeline d’indexation analyse, découpe et vectorise le contenu et relie enregistrements et personnes dans un graphe de connaissances.",
          "D’après le README, les réponses viennent d’une boucle d’agent qui combine recherche hybride, recherche de motifs, navigation dans le graphe et lecture de documents entiers. Il indexe les PDF (scans compris), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV et images ; l’audio et la vidéo peuvent être stockés mais ne sont pas encore indexés.",
          "Il propose aussi la recherche approfondie, un créateur d’agents sans code, l’exécution de code pour rapports et graphiques, et un serveur et client MCP.",
          "Le README annonce 93,24 au total sur [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard), 5e sur 50 entrées au 24 décembre 2026. Ce classement est publié par Onyx, un produit concurrent, et l’équipe PipesHub a exécuté et soumis son propre système."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modèle local avec Ollama",
        content: [
          "**Choisissez un modèle de chat et un modèle d’embeddings lors de la première configuration ; Ollama est l’option locale citée par le README.** Le démarrage rapide indique que les deux sont obligatoires et modifiables plus tard dans les paramètres de l’espace de travail."
        ],
        columns: [
          "Réglage",
          "Rôle"
        ],
        rows: [
          {
            "Réglage": "Docker avec Compose 2.29.1+",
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
      setup: {
        id: "setup",
        title: "Configurer PipesHub",
        numberedItems: [
          "Installez Docker avec Compose et prévoyez 4 cœurs, 16 Go de RAM (8 Go pour le type eval) et 20 Go de disque libre.",
          "Téléchargez le script d’installation, lisez-le puis lancez-le, ou utilisez la commande `curl` du [README](https://github.com/pipeshub-ai/pipeshub-ai).",
          "Choisissez le type de déploiement demandé par l’installateur ; sur un serveur, indiquez une adresse HTTPS.",
          "Ouvrez l’interface web et créez le premier compte avec le jeton d’installation affiché.",
          "Ajoutez un modèle de discussion et un modèle d’embedding, puis connectez une première source."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Interroger plusieurs sources :** Slack, Drive, Jira et GitHub en une question, puis ouvrez les blocs cités.",
          "**Creuser un sujet :** la recherche approfondie pour les questions à plusieurs documents.",
          "**Brancher un agent de code :** reliez Claude Code, Cursor ou Codex au serveur MCP avec un jeton d’accès personnel.",
          "**Créer votre interface :** utilisez le SDK Python, TypeScript ou Go."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser HTTP sur un serveur cloud.** Le navigateur peut bloquer les requêtes et afficher un écran vide.",
          "**Migrer depuis la 1.x sans sauvegarde.** Le projet demande de lire d’abord les changements de déploiement ; deux migrations de stockage sont irréversibles.",
          "**Attendre la synchronisation des droits gratuitement.** Sans licence Business, les nouveaux éléments d’un connecteur d’entreprise ne sont visibles que par la personne qui l’a ajouté.",
          "**Oublier la télémétrie.** Définissez `TELEMETRY_COLLECTION_FLAG=false` si vous ne voulez pas envoyer de données d’usage."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**L’auto-hébergement ne garde les documents sur vos serveurs que si les modèles et outils connectés sont eux aussi locaux.**"
        ],
        items: [
          "Les fournisseurs de modèles cloud que vous ajoutez reçoivent les questions et les passages de texte envoyés. PipesHub Cloud est un service géré distinct ; sa politique de confidentialité indique qu’il est déployé aux États-Unis.",
          "Selon le README, la télémétrie d’usage est activée par défaut ; ajoutez `TELEMETRY_COLLECTION_FLAG=false` pour la couper.",
          "Le texte de la politique de confidentialité lu le 1er janvier 2027 ne mentionne ni les installations auto-hébergées ni la télémétrie.",
          "Selon le README, la synchronisation des permissions (chacun ne voit que ce qu’il peut ouvrir dans l’application d’origine) et l’authentification unique SAML sont activées par la clé de licence Business payante.",
          "Le code des dossiers `ee` peut être lu et exécuté gratuitement pour le développement, les tests ou l’évaluation ; le README précise que la production exige une clé Business.",
          "Vérifiez vos droits avant d’indexer des documents contenant des données personnelles de tiers."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub face aux alternatives",
        content: [
          "Ces outils cherchent aussi dans la connaissance de l’entreprise et répondent avec des sources."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "PipesHub",
            "À choisir si": "vous voulez des connecteurs vers de nombreuses applications métier, un serveur MCP et des SDK",
            Prix: "Community gratuite ; éditions payantes"
          },
          {
            Outil: "[Onyx](/fr/power-local-llm/onyx-review)",
            "À choisir si": "vous voulez une autre recherche de travail open source avec connecteurs",
            Prix: "Cœur gratuit ; édition payante"
          },
          {
            Outil: "[WeKnora](/fr/power-local-llm/weknora-review)",
            "À choisir si": "vous voulez des agents et un wiki sur des documents importés",
            Prix: "Gratuit, auto-hébergé"
          },
          {
            Outil: "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "À choisir si": "vous voulez une analyse fine de mises en page complexes",
            Prix: "Gratuit"
          },
          {
            Outil: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "vous voulez une application de bureau pour discuter avec des fichiers",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "PipesHub est-il gratuit ?",
            a: "La Community Edition est sous Apache-2.0 et s’auto-héberge gratuitement. Le README décrit une clé de licence Business payante (avec 14 jours d’essai et une clé de développement gratuite) et une Enterprise Edition mise en place avec l’éditeur ; PromptQuorum n’a trouvé aucun prix sur la page d’accueil."
          },
          {
            q: "Existe-t-il une API ou un serveur MCP ?",
            a: "Oui. Le README cite un serveur MCP pour des clients comme Claude Code, Cursor et Codex, des SDK Python, TypeScript et Go, et la prise en charge d’un client MCP pour les agents."
          },
          {
            q: "En quelles langues est-il disponible ?",
            a: "Le README existe en 13 langues, dont l’allemand, le français, l’espagnol, le portugais, le chinois, le japonais et le coréen."
          },
          {
            q: "Peut-on l’utiliser sans Docker ?",
            a: "Le dépôt contient un paquet d’installation natif pour un seul ordinateur, décrit dans ses notes de déploiement, mais le démarrage rapide du README et les fichiers de version ne le proposent pas ; considérez-le comme une voie pour développeurs."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "PipesHub convient aux équipes informatiques qui veulent une couche de recherche avec citations sur de nombreuses applications d’entreprise, pour les personnes et les agents, sur leur propre serveur, et qui maîtrisent Docker.",
          "Les réserves : il faut une machine de la classe 16 Go, un modèle de discussion et un modèle d’embedding, la synchronisation des droits relève de la licence Business payante, et la télémétrie d’usage reste active tant que vous ne la coupez pas."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, fonctions, éditions et licence.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — version 2.1.0 et ses fichiers.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — prérequis et étapes de l’installateur.",
          "[Notes du plug-in de télémétrie](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — ce que la compilation enregistre.",
          "[Notes de la compilation de bureau](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — le client demande l’URL d’un serveur.",
          "[Politique de confidentialité](https://www.pipeshub.com/privacy-policy) et [Conditions](https://www.pipeshub.com/terms) — entité de l’éditeur et droit applicable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[AnythingLLM, PrivateGPT et Open WebUI comparés](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — options de chat avec documents.",
          "[Avis Onyx](/fr/power-local-llm/onyx-review) — recherche de travail open source.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-ja.webp",
    title: "PipesHubレビュー：引用元を行単位まで示す社内検索",
    seoTitle: "PipesHubレビュー：引用元を行単位まで示す社内検索",
    intro: "PipesHubは、Slack、Google Drive、Jira、GitHubなど50を超える業務システムをつなぎ、出典付きで質問に答えるオープンソースのプラットフォームです。Dockerで自分でホストでき、Ollama経由でローカルモデルも接続できます。バージョン2.1.0は2026年12月30日に公開されました。",
    metaDescription: "PipesHubは自分で運用できるオープンソースの社内検索。回答の根拠をページ、セル、行まで示します。導入、Ollama、エディション、データの流れ。",
    twitterDescription: "PipesHubレビュー：ブロック単位の引用、50以上のコネクタ、MCP、Ollamaでのローカルモデルに対応する自己ホスト型の社内検索。",
    audience: "社内ツール全体から出典付きの回答を得たく、Dockerを扱え、自社サーバーに何が残るかを知りたい情報システム部門やセルフホスト利用者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "pipeshub レビュー",
      "pipeshub セルフホスト",
      "pipeshub ollama",
      "オープンソース 企業内検索",
      "権限対応 検索"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**プロジェクトによると、PipesHubは回答の根拠となるページ、表のセル、行、スライドといった正確な箇所を引用します。** 社内のアプリを横断検索するオープンソース基盤で、人だけでなくMCPやSDK経由のエージェントも利用できます。接続するモデルもローカルでなければ、テキストは自社サーバー内にとどまりません。",
    quickAnswerTop: {
      ja: {
        question: "PipesHubはローカルモデルだけで動かせますか？",
        answer: "動かせます。READMEによれば、任意のモデル提供元またはOllama経由のローカルモデルを使え、埋め込みは既定でローカルサーバーです。追加したクラウドモデルには、送信したテキストが渡ります。プロジェクトによれば、ページ・セル・行まで示す引用が特長です。",
        bullets: [
          "コアはApache-2.0で、有料のBusinessとEnterpriseエディションが機能を追加します。",
          "Dockerインストーラーは1コマンドで、ドキュメントでは4コア、16GBクラスのマシン、空き容量20GBが目安です。",
          "初期設定ではチャットモデルと埋め込みモデルの両方が必須です。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "PipesHubの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "PipesHubでできること",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Ollamaでローカルモデルを設定する",
        anchor: "local-setup"
      },
      {
        label: "PipesHubの設定手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
        anchor: "privacy"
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
        label: "総評",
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
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHubは、社内アプリを横断検索して出典付きで答えるオープンソースのプラットフォームです。"
          },
          {
            type: "plain-terms",
            text: "業務アプリをつなぎ、質問すると出典付きの回答が返ります。プロジェクトによれば、権限同期のライセンスがある場合、結果は各ユーザーのアクセス権に従います。"
          }
        ],
        items: [
          "Slack、Google Drive、Jira、Confluence、GitHub、Microsoft 365など50以上のソースに接続します。",
          "ディープリサーチ、ノーコードのエージェントビルダー、MCPサーバー、Python・TypeScript・GoのSDKを備えます。",
          "バージョン2.1.0は2026年12月30日に公開されました。",
          "READMEでは、権限の同期とSAMLサインインは有料のBusinessライセンスキーの機能とされています。",
          "リリースページのWindowsとLinux向けファイルは、既存サーバーに接続するデスクトップクライアントです。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に読んだリポジトリ、ドキュメント、公式サイトに基づきます。PromptQuorumはPipesHubをインストールも検証もしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "PipesHubの入手",
        content: [
          "**Dockerを入れたターミナルで `curl -fsSL https://get.pipeshub.com/install | bash` を実行すると、対話式インストーラーが構成を整え、Webインターフェースが `http://localhost:3000` で開きます。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "Docker（Compose 2.29.1以降）が入ったターミナルが必要です。READMEには、インストールスクリプトを実行前にダウンロードして確認する方法も載っています。クラウドサーバーではHTTPSのアドレスを勧めており、通常のHTTPではブラウザーが一部のリクエストをブロックすることがあるためです。リリースページのデスクトップ用ファイルは、リポジトリのビルドノートによればPipesHubサーバーのアドレスを尋ねるクライアントで、サーバー自体はインストールしません。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "PipesHub"
        ],
        rows: [
          {
            "項目": "バージョン",
            PipesHub: "2.1.0"
          },
          {
            "項目": "最終更新",
            PipesHub: "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            PipesHub: "Apache-2.0（eeフォルダーは別のEnterpriseライセンス）"
          },
          {
            "項目": "対応環境",
            PipesHub: "セルフホスト：Docker Compose、Kubernetes（Helm）。PipesHub Cloudもあり"
          },
          {
            "項目": "ローカルモデル",
            PipesHub: "Ollamaほか、設定した各モデル提供元"
          },
          {
            "項目": "価格",
            PipesHub: "Community Editionは無料。BusinessとEnterpriseは有料（価格は非掲載）"
          },
          {
            "項目": "開発元",
            PipesHub: "PipesHub, Inc.（オープンソースプロジェクト兼提供元）"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "PipesHubでできること",
        content: [
          "**PipesHubは、社内の知識が散らばるアプリをつなぎ、人もエージェントも出典付きで検索できるようにします。** コネクタが各ソースを同期し（権限の同期は有料のBusinessライセンスキーが必要）、インデックス処理がコンテンツを解析・分割・ベクトル化して、レコードと人物をナレッジグラフで結びつけます。",
          "READMEによると、回答はハイブリッド検索、パターン検索、ナレッジグラフの探索、文書全体の読み取りを組み合わせるエージェントのループで作られます。PDF（スキャン含む）、Word、Excel、PowerPoint、Google ドキュメント、Markdown、HTML、CSV、画像を索引化でき、音声と動画は保存できますが、まだ索引化されません。",
          "検索のほかに、ディープリサーチ、ノーコードのエージェントビルダー、レポートやグラフ用のコード実行、MCPのサーバーとクライアントを備えます。",
          "READMEは[EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard)で総合93.24、2026年12月24日時点で50件中5位と報告しています。このランキングは競合製品のOnyxが公開し、PipesHubチームが自社システムを実行して提出しました。"
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollamaでローカルモデルを設定する",
        content: [
          "**初期設定でチャットモデルと埋め込みモデルを選びます。READMEが挙げるローカルの選択肢はOllamaです。** クイックスタートによると、両方とも必須で、後からワークスペース設定で変更できます。"
        ],
        columns: [
          "設定",
          "目的"
        ],
        rows: [
          {
            "設定": "Compose 2.29.1以降のDocker",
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
      setup: {
        id: "setup",
        title: "PipesHubの設定手順",
        numberedItems: [
          "Docker（Compose対応）を用意し、CPU4コア、メモリー16GB（evalタイプは8GB）、空き容量20GBを確保します。",
          "インストールスクリプトを保存して内容を確認してから実行するか、[README](https://github.com/pipeshub-ai/pipeshub-ai)の`curl`コマンドを使います。",
          "インストーラーが尋ねる構成タイプを選びます。サーバーではHTTPSのアドレスを指定します。",
          "Web画面を開き、表示されたセットアップトークンで最初のアカウントを作ります。",
          "チャット用と埋め込み用のモデルを追加し、最初のソースを接続します。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**複数ソースに質問：** Slack、Drive、Jira、GitHubをまとめて検索し、引用箇所を開きます。",
          "**テーマを調べる：** 複数の文書が必要な質問は詳細リサーチを使います。",
          "**コーディングエージェントを接続：** 個人アクセストークンでClaude Code、Cursor、CodexをMCPサーバーにつなぎます。",
          "**独自の画面を作る：** Python、TypeScript、GoのSDKを使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**クラウドサーバーで平文のHTTPを使う。** ブラウザーが通信を遮断し、画面が真っ白になることがあります。",
          "**バックアップなしで1.x系から更新する。** 先にデプロイの変更点を読むよう案内されています。ストレージの移行2件は元に戻せません。",
          "**権限同期が無料だと考える。** Businessキーがない場合、新しい全社コネクタのレコードは追加した本人にしか見えません。",
          "**テレメトリーを忘れる。** 利用データを送りたくなければ`TELEMETRY_COLLECTION_FLAG=false`を設定します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**セルフホストで文書が自社サーバーに留まるのは、接続するモデルやツールもローカルの場合だけです。**"
        ],
        items: [
          "追加したクラウドのモデル提供元には、質問と一緒に送られた文章の一部が渡ります。PipesHub Cloudは別のマネージドサービスで、そのプライバシーポリシーには米国で運用されていると書かれています。",
          "READMEによると利用状況のテレメトリーは初期状態で有効です。`TELEMETRY_COLLECTION_FLAG=false`で無効にできます。",
          "2027年1月1日に読んだプライバシーポリシーの本文には、セルフホスト環境もテレメトリも出てきません。",
          "READMEによれば、権限の同期（各ユーザーが元アプリで開ける内容だけを見られる）とSAMLシングルサインオンは、有料のBusinessライセンスキーで有効になります。",
          "`ee`フォルダーのコードは、開発・テスト・評価目的なら無料で読んで実行できます。READMEは本番利用にBusinessライセンスキーが必要と述べています。",
          "第三者の個人データを含む文書を索引化する前に、自分に権利があるか確認してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHubと代替ツールの比較",
        content: [
          "次のツールも社内の知識を検索し、出典付きで答えます。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "PipesHubは無料ですか？",
            a: "Community EditionはApache-2.0で、無料でセルフホストできます。READMEには、有料のBusinessライセンスキー（14日間の試用と無料の開発用キーあり）と、提供元と一緒に構築するEnterprise Editionが書かれています。PromptQuorumはトップページに価格を見つけられませんでした。"
          },
          {
            q: "APIやMCPサーバーはありますか？",
            a: "はい。READMEには、Claude Code、Cursor、Codexなどのクライアント向けMCPサーバー、Python・TypeScript・GoのSDK、エージェント向けのMCPクライアント対応が載っています。"
          },
          {
            q: "日本語で使えますか？",
            a: "READMEは日本語を含む13言語に翻訳されています。"
          },
          {
            q: "Dockerなしで動かせますか？",
            a: "リポジトリには1台のコンピューター向けのネイティブインストール用バンドルがあり、デプロイのノートで説明されていますが、READMEのクイックスタートとリリースファイルでは提供されていません。開発者向けの方法と考えてください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "PipesHubは、多数の社内アプリを横断して出典付きで検索する層を、人とエージェントの両方に向けて自社サーバーで使いたく、Dockerに慣れたIT部門に向いています。",
          "注意点は、16GBクラスのマシンとチャット用・埋め込み用のモデルが必要なこと、権限同期が有料のBusinessライセンスキーに含まれること、テレメトリーが無効にするまで動くことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README、機能、エディション、ライセンス。",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — バージョン2.1.0とそのファイル。",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — 要件とインストーラーの手順。",
          "[テレメトリ用プラグインのノート](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — ビルドが記録する内容。",
          "[デスクトップビルドのノート](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — クライアントはサーバーURLを尋ねる。",
          "[プライバシーポリシー](https://www.pipeshub.com/privacy-policy)と[利用規約](https://www.pipeshub.com/terms) — 提供元の法人名と準拠法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[AnythingLLM・PrivateGPT・Open WebUIの比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの選択肢。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review) — オープンソースの職場検索。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-zh.webp",
    title: "PipesHub 评测：引用可定位到行的企业搜索",
    seoTitle: "PipesHub 评测：引用可定位到行的企业搜索",
    intro: "PipesHub 是一个开源平台，可连接 Slack、Google Drive、Jira、GitHub 等 50 多个业务系统，并给出带引用的回答。你可以用 Docker 自己托管，并通过 Ollama 接入本地模型。2.1.0 版于2026年12月30日发布。",
    metaDescription: "PipesHub 是开源、可自行部署的企业搜索平台，回答依据可定位到页码、表格单元格或具体行。本页介绍安装要求、Ollama 本地模型、版本区别、遥测设置和数据流向。",
    twitterDescription: "PipesHub 评测：可自行部署的企业搜索，块级引用、50 多个连接器、MCP，并可通过 Ollama 使用本地模型。",
    audience: "希望在公司各类工具中获得带引用回答、会用 Docker，并想了解哪些数据留在自己服务器上的 IT 团队和自托管用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "pipeshub 评测",
      "pipeshub 自托管",
      "pipeshub ollama",
      "开源企业搜索",
      "按权限搜索"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据项目介绍，PipesHub 能把回答的依据精确引用到具体位置，如页码、表格单元格、行或幻灯片。** 它是开源平台，可为员工检索公司各类应用，也能通过 MCP 和 SDK 供智能体使用；只有接入的模型同样在本地运行，文本才会留在自己的服务器上。",
    quickAnswerTop: {
      zh: {
        question: "PipesHub 能只用本地模型运行吗？",
        answer: "可以。README 称可使用任意模型提供方，或通过 Ollama 使用本地模型，默认的嵌入服务也在本地；你添加的任何云端模型都会收到发送给它的文本。项目称其特色是可定位到页、单元格或行的引用。",
        bullets: [
          "核心为 Apache-2.0；付费的 Business 和 Enterprise 版本增加功能。",
          "Docker 安装器一条命令即可；文档给出的参考配置为 4 核 CPU、16 GB 级机器和 20 GB 空闲磁盘。",
          "首次配置时必须同时设置聊天模型和嵌入模型。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 PipesHub",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "PipesHub 能做什么",
        anchor: "what-is-pipeshub"
      },
      {
        label: "用 Ollama 设置本地模型",
        anchor: "local-setup"
      },
      {
        label: "设置 PipesHub",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "替代方案",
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
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub 是一个开源平台，可搜索公司的各类应用并给出带引用的回答。"
          },
          {
            type: "plain-terms",
            text: "连接你的工作应用后提问，就能得到附带来源的回答；项目称在获得权限同步许可时，结果会遵循每个人的访问权限。"
          }
        ],
        items: [
          "可连接 Slack、Google Drive、Jira、Confluence、GitHub、Microsoft 365 等 50 多个来源。",
          "内置深度研究、无代码智能体构建器、MCP 服务器，以及 Python、TypeScript、Go 的 SDK。",
          "2.1.0 版发布于2026年12月30日。",
          "README 把权限同步和 SAML 登录列在付费的 Business 许可证密钥之下。",
          "发布页上的 Windows 和 Linux 文件是连接现有服务器的桌面客户端。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日查阅的代码仓库、文档和官网撰写。PromptQuorum 未安装也未测试过 PipesHub。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 PipesHub",
        content: [
          "**在已安装 Docker 的终端中运行 `curl -fsSL https://get.pipeshub.com/install | bash`，交互式安装器会搭好整套服务，网页界面在 `http://localhost:3000` 打开。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "需要装有 Docker（Compose 2.29.1 或更高）的终端；README 也说明了如何先下载并阅读安装脚本再运行。对于云服务器，它建议使用 HTTPS 地址，因为浏览器可能拦截纯 HTTP 的请求。发布页上的桌面文件，按仓库的构建说明，是会询问 PipesHub 服务器地址的客户端，并不会安装服务器本身。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "PipesHub"
        ],
        rows: [
          {
            "属性": "版本",
            PipesHub: "2.1.0"
          },
          {
            "属性": "最近更新",
            PipesHub: "2026年12月30日"
          },
          {
            "属性": "许可证",
            PipesHub: "Apache-2.0（ee 文件夹适用单独的 Enterprise 许可证）"
          },
          {
            "属性": "平台",
            PipesHub: "自托管：Docker Compose、Kubernetes（Helm）；另有 PipesHub Cloud"
          },
          {
            "属性": "本地模型",
            PipesHub: "Ollama 及你配置的其他模型提供方"
          },
          {
            "属性": "价格",
            PipesHub: "Community 版免费；Business 和 Enterprise 付费（未公布价格）"
          },
          {
            "属性": "维护方",
            PipesHub: "PipesHub, Inc.（开源项目及厂商）"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "PipesHub 能做什么",
        content: [
          "**PipesHub 把存放公司知识的各个应用连起来，让人和智能体都能带引用地搜索。** 连接器同步每个来源（权限同步需要付费的 Business 许可密钥），索引流程负责解析、切分并向量化内容，再用知识图谱把记录和人员关联起来。",
          "据 README，回答由智能体循环生成，结合混合搜索、模式匹配、知识图谱导航和读取整份文档。可索引 PDF（含扫描件）、Word、Excel、PowerPoint、Google 文档、Markdown、HTML、CSV 和图片；音频和视频可存储，但暂不索引。",
          "除搜索外，还提供深度研究、无代码智能体构建器、用于生成报告和图表的代码执行，以及 MCP 服务器和客户端。",
          "README 称其在 [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard) 上总分 93.24，2026年12月24日在 50 个条目中排第 5。该榜单由竞争产品 Onyx 发布，PipesHub 团队自行运行并提交了结果。"
        ]
      },
      details: {
        id: "local-setup",
        title: "用 Ollama 设置本地模型",
        content: [
          "**首次配置时选择一个聊天模型和一个嵌入模型；README 提到的本地选项是 Ollama。** 快速开始指出两者都是必需的，之后可在工作区设置中更改。"
        ],
        columns: [
          "设置",
          "用途"
        ],
        rows: [
          {
            "设置": "Docker（Compose 2.29.1+）",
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
      setup: {
        id: "setup",
        title: "设置 PipesHub",
        numberedItems: [
          "安装带 Compose 的 Docker，准备 4 核 CPU、16 GB 内存（eval 类型为 8 GB）和 20 GB 可用磁盘。",
          "下载安装脚本并阅读后运行，或使用 [README](https://github.com/pipeshub-ai/pipeshub-ai) 中的 `curl` 命令。",
          "按安装程序提示选择部署类型；服务器上请使用 HTTPS 地址。",
          "打开网页界面，用显示的初始化令牌创建第一个账户。",
          "添加对话模型和嵌入模型，然后连接第一个数据源。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**跨来源提问：** 一次检索 Slack、Drive、Jira 和 GitHub，并打开引用的内容块。",
          "**研究主题：** 需要多份文档时使用深度研究。",
          "**接入编程智能体：** 用个人访问令牌把 Claude Code、Cursor 或 Codex 连到 MCP 服务器。",
          "**自建界面：** 使用 Python、TypeScript 或 Go SDK。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在云服务器上使用明文 HTTP。** 浏览器可能拦截请求，页面一片空白。",
          "**从 1.x 升级却不备份。** 项目要求先阅读部署变更；有两项存储升级无法撤销。",
          "**以为权限同步免费。** 没有 Business 密钥时，新的全公司连接器记录只有添加者本人可见。",
          "**忘了遥测。** 不想发送使用数据请设置 `TELEMETRY_COLLECTION_FLAG=false`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**自托管只有在所连接的模型和工具也在本地时，才能让文档留在你的服务器上。**"
        ],
        items: [
          "你添加的云端模型提供方会收到提问以及随之发送的文本片段。PipesHub Cloud 是另一项托管服务，其隐私政策称部署在美国。",
          "README 称使用情况遥测默认开启；设置 `TELEMETRY_COLLECTION_FLAG=false` 可关闭。",
          "2027年1月1日读到的隐私政策正文没有提到自托管安装，也没有提到遥测。",
          "按 README，权限同步（每个人只能看到自己在源应用中有权打开的内容）和 SAML 单点登录由付费的 Business 许可证密钥开启。",
          "`ee` 文件夹中的代码可免费阅读并运行，用于开发、测试或评估；README 称生产环境使用需要 Business 许可证密钥。",
          "索引含有他人个人数据的文档之前，请先确认你有相应权利。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub 与替代方案对比",
        content: [
          "下列工具同样可以搜索公司知识并给出带来源的回答。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "PipesHub 免费吗？",
            a: "Community 版采用 Apache-2.0，可免费自托管。README 介绍了付费的 Business 许可证密钥（含 14 天试用和免费开发密钥），以及与厂商一起部署的 Enterprise 版；PromptQuorum 在首页没有找到价格。"
          },
          {
            q: "有 API 或 MCP 服务器吗？",
            a: "有。README 列出了面向 Claude Code、Cursor、Codex 等客户端的 MCP 服务器、Python、TypeScript 和 Go 的 SDK，以及供智能体使用的 MCP 客户端支持。"
          },
          {
            q: "支持哪些语言？",
            a: "README 有 13 种语言的译文，包括德语、法语、西班牙语、葡萄牙语、中文、日语和韩语。"
          },
          {
            q: "不用 Docker 能运行吗？",
            a: "仓库里有面向单台电脑的原生安装包，部署说明中有介绍，但 README 的快速开始和发布文件都没有提供它，因此应视为面向开发者的方式。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "PipesHub 适合希望在自己的服务器上，为人和智能体提供覆盖众多公司应用、带引用的搜索层，并且熟悉 Docker 的 IT 团队。",
          "需要注意：它需要 16 GB 级别的机器以及对话模型和嵌入模型，权限同步属于付费的 Business 许可密钥，使用遥测在你关闭前一直开启。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README、功能、版本与许可证。",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — 2.1.0 版及其文件。",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — 要求与安装器步骤。",
          "[遥测插件说明](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — 构建会记录哪些内容。",
          "[桌面构建说明](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — 客户端会询问服务器地址。",
          "[隐私政策](https://www.pipeshub.com/privacy-policy)和[服务条款](https://www.pipeshub.com/terms) — 厂商主体与适用法律。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[AnythingLLM、PrivateGPT 与 Open WebUI 对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档对话方案对比。",
          "[Onyx 评测](/zh/power-local-llm/onyx-review) — 开源工作搜索。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-pt.webp",
    title: "Análise do PipesHub: busca que cita a linha exata",
    seoTitle: "Análise do PipesHub: busca que cita a linha exata",
    intro: "O PipesHub é uma plataforma de código aberto que conecta Slack, Google Drive, Jira, GitHub e mais de 50 outros sistemas de trabalho e responde a perguntas com citações. Você o hospeda por conta própria com Docker e pode conectar um modelo local pelo Ollama. A versão 2.1.0 foi lançada em 30 de dezembro de 2026.",
    metaDescription: "PipesHub é uma busca empresarial open source e auto-hospedada que cita página, célula ou linha. Instalação, Ollama, edições e fluxo de dados.",
    twitterDescription: "Análise do PipesHub: busca empresarial auto-hospedada com citação por bloco, mais de 50 conectores, MCP e modelos locais via Ollama.",
    audience: "Equipes de TI e quem hospeda por conta própria e quer respostas citadas nas ferramentas da empresa, sabe usar Docker e precisa saber o que fica nos próprios servidores.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "análise pipeshub",
      "pipeshub auto-hospedado",
      "pipeshub ollama",
      "busca corporativa código aberto",
      "busca com permissões"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o projeto, o PipesHub cita o bloco exato por trás de cada resposta: página, célula de tabela, linha ou slide.** É uma plataforma open source que pesquisa os apps da empresa para pessoas e para agentes via MCP e SDKs; seus textos só ficam nos seus servidores se os modelos conectados também forem locais.",
    quickAnswerTop: {
      pt: {
        question: "O PipesHub roda só com modelos locais?",
        answer: "Roda. O README diz que você pode usar qualquer provedor de modelos ou um modelo local pelo Ollama, com um servidor de embeddings local como padrão; qualquer modelo em nuvem que você adicionar recebe o texto enviado a ele. Segundo o projeto, o destaque são as citações que apontam página, célula ou linha.",
        bullets: [
          "Núcleo Apache-2.0; as edições pagas Business e Enterprise acrescentam recursos.",
          "Instalador Docker de um comando; a documentação cita 4 núcleos de CPU, uma máquina de 16 GB e 20 GB de disco livre.",
          "Na configuração inicial, um modelo de chat e um de embeddings são obrigatórios."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o PipesHub",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que o PipesHub faz",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Modelo local com Ollama",
        anchor: "local-setup"
      },
      {
        label: "Configurar o PipesHub",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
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
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O PipesHub é uma plataforma de código aberto que busca nos apps da sua empresa e responde com citações."
          },
          {
            type: "plain-terms",
            text: "Você conecta seus apps de trabalho, faz uma pergunta e recebe uma resposta com as fontes; segundo o projeto, os resultados seguem as permissões de cada pessoa quando a sincronização de permissões é licenciada."
          }
        ],
        items: [
          "Conecta mais de 50 fontes, como Slack, Google Drive, Jira, Confluence, GitHub e Microsoft 365.",
          "Inclui pesquisa aprofundada, um criador de agentes sem código, um servidor MCP e SDKs para Python, TypeScript e Go.",
          "A versão 2.1.0 foi lançada em 30 de dezembro de 2026.",
          "O README coloca a sincronização de permissões e o login SAML sob a chave de licença Business paga.",
          "Os arquivos para Windows e Linux na página de versões são um cliente desktop para um servidor existente."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no repositório, na documentação e no site, lidos em 1º de janeiro de 2027. O PromptQuorum não instalou nem testou o PipesHub."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o PipesHub",
        content: [
          "**Execute `curl -fsSL https://get.pipeshub.com/install | bash` em um terminal com Docker instalado; o instalador interativo monta o conjunto de serviços e a interface web abre em `http://localhost:3000`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[pipeshub.com](https://www.pipeshub.com)"
          },
          {
            Item: "Código-fonte",
            Link: "[PipesHub no GitHub](https://github.com/pipeshub-ai/pipeshub-ai)"
          },
          {
            Item: "Documentação",
            Link: "[Documentação](https://docs.pipeshub.com/)"
          },
          {
            Item: "Guia de instalação",
            Link: "[Início rápido](https://docs.pipeshub.com/quickstart)"
          },
          {
            Item: "Opção hospedada",
            Link: "[PipesHub Cloud](https://app.pipeshub.com)"
          },
          {
            Item: "Cliente desktop",
            Link: "[Versões (arquivos para Windows e Linux)](https://github.com/pipeshub-ai/pipeshub-ai/releases)"
          },
          {
            Item: "Política de privacidade",
            Link: "[Política de privacidade](https://www.pipeshub.com/privacy-policy)"
          }
        ],
        note: "É preciso um terminal com Docker (Compose 2.29.1 ou superior); o README também mostra como baixar e ler o script de instalação antes de executá-lo. Em servidores na nuvem, recomenda um endereço HTTPS, porque os navegadores podem bloquear requisições por HTTP simples. Os arquivos desktop da página de versões são, segundo as notas de build do repositório, um cliente que pede o endereço de um servidor PipesHub; eles não instalam o servidor."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "PipesHub"
        ],
        rows: [
          {
            Atributo: "Versão",
            PipesHub: "2.1.0"
          },
          {
            Atributo: "Última atualização",
            PipesHub: "30 de dezembro de 2026"
          },
          {
            Atributo: "Licença",
            PipesHub: "Apache-2.0; pastas ee sob uma licença Enterprise separada"
          },
          {
            Atributo: "Plataforma",
            PipesHub: "Auto-hospedado: Docker Compose, Kubernetes (Helm); PipesHub Cloud"
          },
          {
            Atributo: "Modelos locais",
            PipesHub: "Ollama e outros provedores de modelos que você configurar"
          },
          {
            Atributo: "Preço",
            PipesHub: "Community Edition grátis; Business e Enterprise pagas (preços não informados)"
          },
          {
            Atributo: "Mantenedor",
            PipesHub: "PipesHub, Inc. (projeto de código aberto e fornecedor)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "O que o PipesHub faz",
        content: [
          "**O PipesHub conecta os apps onde o conhecimento da empresa mora e permite que pessoas e agentes busquem neles com citações.** Os conectores sincronizam cada fonte, e a sincronização de permissões exige a licença Business paga; o pipeline de indexação analisa, divide e vetoriza o conteúdo e liga registros e pessoas em um grafo de conhecimento.",
          "Segundo o README, as respostas vêm de um ciclo de agente que combina busca híbrida, busca por padrões, navegação no grafo e leitura de documentos inteiros. Ele indexa PDF (inclusive digitalizados), Word, Excel, PowerPoint, Google Docs, Markdown, HTML, CSV e imagens; áudio e vídeo podem ser armazenados, mas ainda não são indexados.",
          "Além da busca, oferece pesquisa aprofundada, um criador de agentes sem código, execução de código para relatórios e gráficos e um servidor e cliente MCP.",
          "O README informa 93,24 no total no [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard), 5º de 50 entradas em 24 de dezembro de 2026. O ranking é publicado pela Onyx, um produto concorrente, e a equipe do PipesHub executou e enviou o próprio sistema."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelo local com Ollama",
        content: [
          "**Escolha um modelo de chat e um de embeddings na configuração inicial; o Ollama é a opção local citada pelo README.** O início rápido diz que os dois são obrigatórios e podem ser alterados depois nas configurações do workspace."
        ],
        columns: [
          "Ajuste",
          "Finalidade"
        ],
        rows: [
          {
            Ajuste: "Docker com Compose 2.29.1+",
            Finalidade: "O instalador verifica antes Docker, RAM e disco"
          },
          {
            Ajuste: "4 núcleos, 16 GB, 20 GB de disco",
            Finalidade: "Valores do início rápido; o tipo eval exige 8 GB"
          },
          {
            Ajuste: "Slim, full ou eval",
            Finalidade: "Tipo perguntado pelo instalador; diferenças não descritas"
          },
          {
            Ajuste: "Modelo de chat",
            Finalidade: "Qualquer provedor ou local pelo Ollama, segundo o README"
          },
          {
            Ajuste: "Modelo de embeddings",
            Finalidade: "Servidor local por padrão, segundo o FAQ do README"
          },
          {
            Ajuste: "URL HTTPS pública",
            Finalidade: "Gravada em `FRONTEND_PUBLIC_URL`; vazia só em uso local"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Configurar o PipesHub",
        numberedItems: [
          "Instale o Docker com Compose e reserve 4 núcleos, 16 GB de RAM (8 GB no tipo eval) e 20 GB livres em disco.",
          "Baixe o script de instalação, leia e execute, ou use o comando `curl` do [README](https://github.com/pipeshub-ai/pipeshub-ai).",
          "Escolha o tipo de implantação pedido pelo instalador; em um servidor, use um endereço HTTPS.",
          "Abra a interface web e crie a primeira conta com o token de configuração exibido.",
          "Adicione um modelo de chat e um de embeddings e conecte a primeira fonte."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Perguntar em várias fontes:** pesquise Slack, Drive, Jira e GitHub de uma vez e abra os blocos citados.",
          "**Pesquisar um tema:** use a pesquisa aprofundada quando forem necessários vários documentos.",
          "**Conectar um agente de código:** ligue Claude Code, Cursor ou Codex ao servidor MCP com um token pessoal.",
          "**Criar sua própria interface:** use o SDK de Python, TypeScript ou Go."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar HTTP simples em servidor na nuvem.** O navegador pode bloquear requisições e mostrar tela em branco.",
          "**Atualizar da 1.x sem backup.** O projeto pede para ler antes as mudanças de implantação; duas migrações de armazenamento não têm volta.",
          "**Esperar sincronização de permissões de graça.** Sem a licença Business, novos registros de um conector corporativo só aparecem para quem o adicionou.",
          "**Esquecer a telemetria.** Defina `TELEMETRY_COLLECTION_FLAG=false` se não quiser enviar dados de uso."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Hospedar por conta própria mantém os documentos nos seus servidores apenas se os modelos e ferramentas conectados também forem locais.**"
        ],
        items: [
          "Os provedores de modelos em nuvem que você adicionar recebem as perguntas e os trechos de texto enviados. O PipesHub Cloud é um serviço gerenciado separado; sua política de privacidade diz que ele é implantado nos Estados Unidos.",
          "Segundo o README, a telemetria de uso vem ativada; use `TELEMETRY_COLLECTION_FLAG=false` para desligá-la.",
          "O texto da política de privacidade lido em 1º de janeiro de 2027 não menciona instalações auto-hospedadas nem telemetria.",
          "Segundo o README, a sincronização de permissões (cada pessoa vê só o que pode abrir no app de origem) e o login único SAML são ativados pela chave de licença Business paga.",
          "O código das pastas `ee` pode ser lido e executado de graça para desenvolvimento, testes ou avaliação; o README diz que o uso em produção exige uma chave Business.",
          "Confira seus direitos antes de indexar documentos com dados pessoais de terceiros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub e alternativas",
        content: [
          "Estas ferramentas também buscam no conhecimento da empresa e respondem com fontes."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "PipesHub",
            "Escolha se": "você quer conectores para muitos apps de trabalho, um servidor MCP e SDKs",
            "Preço": "Community grátis; edições pagas"
          },
          {
            Ferramenta: "[Onyx](/pt/power-local-llm/onyx-review)",
            "Escolha se": "você quer outra busca de trabalho de código aberto com conectores",
            "Preço": "Núcleo grátis; edição paga"
          },
          {
            Ferramenta: "[WeKnora](/pt/power-local-llm/weknora-review)",
            "Escolha se": "você quer agentes e um wiki sobre documentos enviados",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            Ferramenta: "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Escolha se": "você quer análise profunda de layouts de documentos complexos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "você quer um app desktop para conversar com arquivos",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O PipesHub é grátis?",
            a: "A Community Edition é Apache-2.0 e pode ser auto-hospedada de graça. O README descreve uma chave de licença Business paga (com 14 dias de teste e uma chave de desenvolvimento gratuita) e uma Enterprise Edition configurada com o fornecedor; o PromptQuorum não encontrou preços na página inicial."
          },
          {
            q: "Tem API ou servidor MCP?",
            a: "Sim. O README cita um servidor MCP para clientes como Claude Code, Cursor e Codex, SDKs para Python, TypeScript e Go e suporte a cliente MCP para agentes."
          },
          {
            q: "Em quais idiomas está disponível?",
            a: "O README tem traduções em 13 idiomas, incluindo alemão, francês, espanhol, português, chinês, japonês e coreano."
          },
          {
            q: "Dá para usar sem Docker?",
            a: "O repositório contém um pacote de instalação nativo para um único computador, descrito nas notas de implantação, mas o início rápido do README e os arquivos de versão não o oferecem; trate-o como um caminho voltado a desenvolvedores."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O PipesHub combina com equipes de TI que querem uma camada de busca com citações sobre muitos apps da empresa, para pessoas e agentes, no próprio servidor, e que dominam o Docker.",
          "As ressalvas: exige uma máquina da classe de 16 GB, um modelo de chat e um de embeddings, a sincronização de permissões faz parte da licença Business paga e a telemetria de uso fica ligada até você desativá-la."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, recursos, edições e licença.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — versão 2.1.0 e seus arquivos.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — requisitos e passos do instalador.",
          "[Notas do plugin de telemetria](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — o que o build registra.",
          "[Notas do build desktop](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — o cliente pede a URL de um servidor.",
          "[Política de privacidade](https://www.pipeshub.com/privacy-policy) e [Termos](https://www.pipeshub.com/terms) — entidade do fornecedor e lei aplicável."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[AnythingLLM, PrivateGPT e Open WebUI comparados](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review) — busca de trabalho de código aberto.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-ar.webp",
    title: "مراجعة PipesHub: بحث مؤسسي باستشهادات تصل إلى السطر",
    seoTitle: "مراجعة PipesHub: بحث مؤسسي باستشهادات تصل إلى السطر",
    intro: "PipesHub منصة مفتوحة المصدر تربط Slack وGoogle Drive وJira وGitHub وأكثر من 50 نظام عمل آخر، وتجيب عن الأسئلة مع ذكر المصادر. تستضيفها بنفسك عبر Docker ويمكنك ربط نموذج محلي عبر Ollama. صدر الإصدار 2.1.0 في 30 ديسمبر 2026.",
    metaDescription: "PipesHub محرك بحث مؤسسي مفتوح المصدر تستضيفه بنفسك ويستشهد بالصفحة أو الخلية أو السطر. التثبيت وOllama والإصدارات وتدفق البيانات.",
    twitterDescription: "مراجعة PipesHub: بحث مؤسسي ذاتي الاستضافة باستشهادات على مستوى المقطع وأكثر من 50 موصلًا وMCP ونماذج محلية عبر Ollama.",
    audience: "فرق تقنية المعلومات ومن يستضيفون الأنظمة بأنفسهم ممن يريدون إجابات موثّقة عبر أدوات الشركة، ويستطيعون استخدام Docker، ويحتاجون إلى معرفة ما يبقى على خوادمهم.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "مراجعة pipeshub",
      "pipeshub استضافة ذاتية",
      "pipeshub ollama",
      "بحث مؤسسي مفتوح المصدر",
      "بحث يراعي الصلاحيات"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب المشروع، يستشهد PipesHub بالموضع الدقيق وراء كل إجابة، مثل الصفحة أو خلية الجدول أو السطر أو الشريحة.** وهو منصة مفتوحة المصدر تبحث في تطبيقات الشركة للأشخاص وللوكلاء عبر MCP وحزم SDK، ولا تبقى نصوصك على خوادمك إلا إذا كانت النماذج المتصلة محلية أيضًا.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل PipesHub بالكامل بنماذج محلية؟",
        answer: "نعم، ممكن. يذكر ملف README أنه يمكنك استخدام أي مزوّد نماذج أو نموذجًا محليًا عبر Ollama، مع خادم تضمين محلي افتراضي؛ وأي نموذج سحابي تضيفه يتلقى النص المرسل إليه. وتتميز، بحسب المشروع، باستشهادات تحدد الصفحة أو الخلية أو السطر.",
        bullets: [
          "النواة بترخيص Apache-2.0؛ وتضيف إصدارات Business وEnterprise المدفوعة ميزات.",
          "مثبّت Docker بأمر واحد؛ وتذكر الوثائق 4 أنوية معالج وجهازًا من فئة 16 غيغابايت و20 غيغابايت من القرص الحر.",
          "يلزم نموذج محادثة ونموذج تضمين معًا عند الإعداد الأول."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على PipesHub",
        anchor: "get-it"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله PipesHub",
        anchor: "what-is-pipeshub"
      },
      {
        label: "إعداد نموذج محلي مع Ollama",
        anchor: "local-setup"
      },
      {
        label: "إعداد PipesHub",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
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
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub منصة مفتوحة المصدر تبحث في تطبيقات شركتك وتجيب مع ذكر المصادر."
          },
          {
            type: "plain-terms",
            text: "تربط تطبيقات عملك وتطرح سؤالًا فتحصل على إجابة مع مصادرها؛ ويقول المشروع إن النتائج تتبع صلاحيات كل شخص عند ترخيص مزامنة الصلاحيات."
          }
        ],
        items: [
          "يربط أكثر من 50 مصدرًا مثل Slack وGoogle Drive وJira وConfluence وGitHub وMicrosoft 365.",
          "يضم بحثًا معمّقًا ومنشئ وكلاء دون برمجة وخادم MCP وحزم SDK لـ Python وTypeScript وGo.",
          "صدر الإصدار 2.1.0 في 30 ديسمبر 2026.",
          "يدرج ملف README مزامنة الصلاحيات وتسجيل الدخول عبر SAML ضمن مفتاح ترخيص Business المدفوع.",
          "ملفات Windows وLinux في صفحة الإصدارات هي عميل سطح مكتب لخادم قائم."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع والوثائق والموقع كما قرئت في 1 يناير 2027. لم يثبّت PromptQuorum أداة PipesHub ولم يختبرها."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على PipesHub",
        content: [
          "**شغّل `curl -fsSL https://get.pipeshub.com/install | bash` في طرفية مثبّت عليها Docker؛ يجهّز المثبّت التفاعلي المنظومة، وتفتح واجهة الويب على `http://localhost:3000`.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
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
        note: "يلزم طرفية عليها Docker (الإصدار 2.29.1 أو أحدث من Compose)؛ ويوضح README أيضًا كيف تنزّل نص التثبيت وتقرأه قبل تشغيله. وينصح بعنوان HTTPS على خوادم السحابة لأن المتصفحات قد تحجب الطلبات عبر HTTP العادي. أما ملفات سطح المكتب في صفحة الإصدارات فهي، بحسب ملاحظات البناء في المستودع، عميل يسأل عن عنوان خادم PipesHub؛ ولا تثبّت الخادم نفسه."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "السمة",
          "PipesHub"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            PipesHub: "2.1.0"
          },
          {
            "السمة": "آخر تحديث",
            PipesHub: "30 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            PipesHub: "Apache-2.0؛ ومجلدات ee بترخيص Enterprise منفصل"
          },
          {
            "السمة": "المنصة",
            PipesHub: "ذاتي الاستضافة: Docker Compose وKubernetes (Helm)؛ وتتوفر PipesHub Cloud"
          },
          {
            "السمة": "النماذج المحلية",
            PipesHub: "Ollama ومزوّدو نماذج آخرون تضبطهم بنفسك"
          },
          {
            "السمة": "السعر",
            PipesHub: "Community مجاني؛ وBusiness وEnterprise مدفوعان (الأسعار غير معلنة)"
          },
          {
            "السمة": "الجهة المطوّرة",
            PipesHub: "PipesHub, Inc. (مشروع مفتوح المصدر ومطوّر)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "ما الذي يفعله PipesHub",
        content: [
          "**يربط PipesHub التطبيقات التي تُحفظ فيها معرفة الشركة ويتيح للأشخاص والوكلاء البحث فيها مع ذكر المصادر.** تزامن الموصّلات كل مصدر، ومزامنة الصلاحيات تتطلب مفتاح ترخيص Business المدفوع، وتحلل عملية الفهرسة المحتوى وتقسّمه وتحوّله إلى متجهات، ثم تربط السجلات والأشخاص في رسم بياني للمعرفة.",
          "بحسب README، تأتي الإجابات من حلقة وكيل تجمع البحث الهجين ومطابقة الأنماط والتنقل في الرسم البياني وقراءة المستندات كاملة. يفهرس ملفات PDF (بما فيها الممسوحة) وWord وExcel وPowerPoint ومستندات Google وMarkdown وHTML وCSV والصور؛ ويمكن تخزين الصوت والفيديو لكنهما لا يُفهرسان بعد.",
          "وإلى جانب البحث يقدّم بحثًا معمّقًا ومنشئ وكلاء دون برمجة وتنفيذ شيفرة للتقارير والرسوم وخادم MCP وعميله.",
          "يذكر README نتيجة إجمالية 93.24 على [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard)، والمركز الخامس من 50 مشاركة في 24 ديسمبر 2026. تنشر هذه القائمة Onyx وهو منتج منافس، وقد شغّل فريق PipesHub نظامه وقدّم النتائج بنفسه."
        ]
      },
      details: {
        id: "local-setup",
        title: "إعداد نموذج محلي مع Ollama",
        content: [
          "**اختر نموذج محادثة ونموذج تضمين عند الإعداد الأول؛ وOllama هو الخيار المحلي الذي يذكره README.** يقول دليل البدء السريع إن الاثنين مطلوبان ويمكن تغييرهما لاحقًا من إعدادات مساحة العمل."
        ],
        columns: [
          "الإعداد",
          "الغرض"
        ],
        rows: [
          {
            "الإعداد": "Docker مع Compose 2.29.1+",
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
      setup: {
        id: "setup",
        title: "إعداد PipesHub",
        numberedItems: [
          "ثبّت Docker مع Compose، وخصّص 4 أنوية وذاكرة 16 GB (أو 8 GB لنوع eval) و20 GB من القرص.",
          "نزّل سكربت التثبيت واقرأه ثم شغّله، أو استخدم أمر `curl` من [README](https://github.com/pipeshub-ai/pipeshub-ai).",
          "اختر نوع النشر الذي يسأل عنه المثبّت، واستخدم عنوان HTTPS على الخادم.",
          "افتح واجهة الويب وأنشئ الحساب الأول برمز الإعداد المعروض.",
          "أضف نموذج محادثة ونموذج تضمين ثم اربط أول مصدر."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**اسأل عبر عدة مصادر:** ابحث في Slack وDrive وJira وGitHub بسؤال واحد وافتح المقاطع المستشهد بها.",
          "**ابحث في موضوع:** استخدم البحث المعمّق عندما يلزم أكثر من مستند.",
          "**اربط وكيل برمجة:** صِل Claude Code أو Cursor أو Codex بخادم MCP برمز وصول شخصي.",
          "**ابنِ واجهتك:** استخدم SDK بلغة Python أو TypeScript أو Go."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام HTTP غير المشفّر على خادم سحابي.** قد يحظر المتصفح الطلبات ويعرض شاشة بيضاء.",
          "**الترقية من 1.x دون نسخة احتياطية.** يطلب المشروع قراءة تغييرات النشر أولًا، وترقيتان للتخزين لا يمكن التراجع عنهما.",
          "**توقّع مزامنة الأذونات مجانًا.** دون مفتاح Business تظهر سجلات الموصل الجديد على مستوى الشركة لمن أضافه فقط.",
          "**نسيان القياس عن بُعد.** اضبط `TELEMETRY_COLLECTION_FLAG=false` إن لم ترغب في إرسال بيانات الاستخدام."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**الاستضافة الذاتية تُبقي المستندات على خوادمك فقط إذا كانت النماذج والأدوات التي تربطها محلية أيضًا.**"
        ],
        items: [
          "يتلقى مزوّدو النماذج السحابية الذين تضيفهم الأسئلة ومقاطع النص المرسلة معها. وPipesHub Cloud خدمة مُدارة منفصلة، وتقول سياسة خصوصيتها إنها منشورة في الولايات المتحدة.",
          "يقول README إن قياس الاستخدام عن بُعد مفعّل افتراضيًا، ويمكن إيقافه بالإعداد `TELEMETRY_COLLECTION_FLAG=false`.",
          "نص سياسة الخصوصية الذي قُرئ في 1 يناير 2027 لا يذكر التثبيتات ذاتية الاستضافة ولا القياس عن بُعد.",
          "بحسب README، يُفعَّل مفتاح ترخيص Business المدفوع مزامنة الصلاحيات (يرى كل شخص ما يستطيع فتحه في التطبيق المصدر فقط) وتسجيل الدخول الموحّد عبر SAML.",
          "يمكن قراءة الشيفرة في مجلدات `ee` وتشغيلها مجانًا للتطوير أو الاختبار أو التقييم؛ ويقول README إن الإنتاج يتطلب مفتاح Business.",
          "تحقق من حقوقك قبل فهرسة مستندات تتضمن بيانات شخصية لآخرين."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub مقابل البدائل",
        content: [
          "هذه الأدوات تبحث أيضًا في معرفة الشركة وتجيب مع ذكر المصادر."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل PipesHub مجاني؟",
            a: "إصدار Community بترخيص Apache-2.0 ويمكن استضافته ذاتيًا مجانًا. ويصف README مفتاح ترخيص Business مدفوعًا (مع تجربة 14 يومًا ومفتاح تطوير مجاني) وإصدار Enterprise يُجهَّز مع المطوّر؛ ولم يجد PromptQuorum أسعارًا في الصفحة الرئيسية."
          },
          {
            q: "هل توجد واجهة API أو خادم MCP؟",
            a: "نعم. يذكر README خادم MCP لعملاء مثل Claude Code وCursor وCodex، وحزم SDK لـ Python وTypeScript وGo، ودعم عميل MCP للوكلاء."
          },
          {
            q: "بأي لغات يتوفر؟",
            a: "يتوفر README بـ 13 لغة منها الألمانية والفرنسية والإسبانية والبرتغالية والصينية واليابانية والكورية."
          },
          {
            q: "هل يعمل دون Docker؟",
            a: "يحتوي المستودع على حزمة تثبيت أصلية لجهاز واحد موصوفة في ملاحظات النشر، لكن البدء السريع في README وملفات الإصدار لا تقدّمها؛ فاعتبرها مسارًا موجّهًا للمطورين."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب PipesHub فرق تقنية المعلومات التي تريد طبقة بحث موثّقة فوق تطبيقات شركة كثيرة، للأشخاص وللوكلاء، على خادمها الخاص، وتتعامل بارتياح مع Docker.",
          "التحفظات: يحتاج إلى جهاز من فئة 16 GB ونموذج محادثة ونموذج تضمين، ومزامنة الأذونات جزء من مفتاح ترخيص Business المدفوع، ويبقى قياس الاستخدام عن بُعد مفعّلًا حتى توقفه."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README والميزات والإصدارات والترخيص.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — الإصدار 2.1.0 وملفاته.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — المتطلبات وخطوات المثبّت.",
          "[ملاحظات ملحق القياس عن بُعد](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — ما يسجّله البناء.",
          "[ملاحظات بناء سطح المكتب](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — العميل يسأل عن عنوان الخادم.",
          "[سياسة الخصوصية](https://www.pipeshub.com/privacy-policy) و[الشروط](https://www.pipeshub.com/terms) — كيان المطوّر والقانون الواجب التطبيق."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة AnythingLLM وPrivateGPT وOpen WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — خيارات الدردشة مع المستندات.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review) — بحث عمل مفتوح المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/pipeshub-review-hero-ko.webp",
    title: "PipesHub 리뷰: 줄 단위까지 인용하는 사내 검색",
    seoTitle: "PipesHub 리뷰: 줄 단위까지 인용하는 사내 검색",
    intro: "PipesHub는 Slack, Google Drive, Jira, GitHub 등 50개가 넘는 업무 시스템을 연결하고 출처가 달린 답변을 제공하는 오픈소스 플랫폼입니다. Docker로 직접 호스팅할 수 있으며 Ollama를 통해 로컬 모델도 연결할 수 있습니다. 버전 2.1.0은 2026년 12월 30일에 출시되었습니다.",
    metaDescription: "PipesHub는 직접 호스팅하는 오픈소스 사내 검색으로 답변 근거를 페이지, 셀, 줄까지 표시합니다. 설치, Ollama, 에디션, 데이터 흐름.",
    twitterDescription: "PipesHub 리뷰: 블록 단위 인용, 50개 이상의 커넥터, MCP, Ollama 로컬 모델을 지원하는 자체 호스팅 사내 검색.",
    audience: "회사 도구 전반에서 출처가 달린 답변을 원하고, Docker를 다룰 수 있으며, 자사 서버에 무엇이 남는지 알아야 하는 IT 팀과 직접 호스팅 사용자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pipeshub review",
    targetKeywords: [
      "pipeshub 리뷰",
      "pipeshub 직접 호스팅",
      "pipeshub ollama",
      "오픈소스 기업 검색",
      "권한 반영 검색"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**프로젝트에 따르면 PipesHub는 답변의 근거가 된 페이지, 표 셀, 행, 슬라이드 같은 정확한 위치를 인용합니다.** 회사의 여러 앱을 검색하는 오픈소스 플랫폼으로 사람은 물론 MCP와 SDK를 통한 에이전트도 사용합니다. 연결한 모델까지 로컬이어야 텍스트가 자체 서버에 남습니다.",
    quickAnswerTop: {
      ko: {
        question: "PipesHub를 로컬 모델만으로 실행할 수 있나요?",
        answer: "가능합니다. README에 따르면 어떤 모델 제공사든, 또는 Ollama를 통한 로컬 모델을 쓸 수 있고 임베딩은 기본적으로 로컬 서버입니다. 추가한 클라우드 모델은 전송된 텍스트를 받습니다. 프로젝트에 따르면 페이지·셀·줄까지 가리키는 인용이 특징입니다.",
        bullets: [
          "핵심은 Apache-2.0이며 유료 Business와 Enterprise 에디션이 기능을 더합니다.",
          "Docker 설치 프로그램은 명령 한 줄이며, 문서는 4코어, 16GB급 머신, 여유 디스크 20GB를 제시합니다.",
          "초기 설정에서 채팅 모델과 임베딩 모델이 모두 필수입니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "PipesHub 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "PipesHub의 기능",
        anchor: "what-is-pipeshub"
      },
      {
        label: "Ollama로 로컬 모델 설정하기",
        anchor: "local-setup"
      },
      {
        label: "PipesHub 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 제약",
        anchor: "privacy"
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
        label: "총평",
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
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PipesHub는 회사의 앱을 검색해 출처가 달린 답변을 주는 오픈소스 플랫폼입니다."
          },
          {
            type: "plain-terms",
            text: "업무 앱을 연결하고 질문하면 출처가 달린 답변이 나오며, 프로젝트에 따르면 권한 동기화 라이선스가 있을 때 결과는 각 사용자의 접근 권한을 따릅니다."
          }
        ],
        items: [
          "Slack, Google Drive, Jira, Confluence, GitHub, Microsoft 365 등 50개 이상의 소스를 연결합니다.",
          "딥 리서치, 노코드 에이전트 빌더, MCP 서버, Python·TypeScript·Go SDK를 포함합니다.",
          "버전 2.1.0은 2026년 12월 30일에 공개되었습니다.",
          "README는 권한 동기화와 SAML 로그인을 유료 Business 라이선스 키 항목으로 분류합니다.",
          "릴리스 페이지의 Windows·Linux 파일은 기존 서버에 접속하는 데스크톱 클라이언트입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 저장소, 문서, 웹사이트를 바탕으로 합니다. PromptQuorum은 PipesHub를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "PipesHub 받기",
        content: [
          "**Docker가 설치된 터미널에서 `curl -fsSL https://get.pipeshub.com/install | bash`를 실행하면 대화형 설치 프로그램이 구성을 마치고, 웹 인터페이스가 `http://localhost:3000`에서 열립니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "Docker(Compose 2.29.1 이상)가 설치된 터미널이 필요합니다. README에는 설치 스크립트를 실행하기 전에 내려받아 읽어 보는 방법도 나와 있습니다. 클라우드 서버에서는 일반 HTTP 요청을 브라우저가 막을 수 있으므로 HTTPS 주소를 권장합니다. 릴리스 페이지의 데스크톱 파일은 저장소의 빌드 노트에 따르면 PipesHub 서버 주소를 묻는 클라이언트이며, 서버 자체를 설치하지는 않습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "PipesHub"
        ],
        rows: [
          {
            "항목": "버전",
            PipesHub: "2.1.0"
          },
          {
            "항목": "마지막 업데이트",
            PipesHub: "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            PipesHub: "Apache-2.0(ee 폴더는 별도 Enterprise 라이선스)"
          },
          {
            "항목": "플랫폼",
            PipesHub: "직접 호스팅: Docker Compose, Kubernetes(Helm). PipesHub Cloud도 있음"
          },
          {
            "항목": "로컬 모델",
            PipesHub: "Ollama 및 직접 설정하는 다른 모델 제공사"
          },
          {
            "항목": "가격",
            PipesHub: "Community 에디션은 무료, Business와 Enterprise는 유료(가격 미공개)"
          },
          {
            "항목": "개발 주체",
            PipesHub: "PipesHub, Inc.(오픈소스 프로젝트이자 제공사)"
          }
        ]
      },
      whatIs: {
        id: "what-is-pipeshub",
        title: "PipesHub의 기능",
        content: [
          "**PipesHub는 회사 지식이 흩어져 있는 앱들을 연결해 사람과 에이전트가 출처와 함께 검색할 수 있게 합니다.** 커넥터가 각 소스를 동기화하고(권한 동기화는 유료 Business 라이선스 키 필요), 인덱싱 파이프라인이 내용을 분석·분할·벡터화한 뒤 지식 그래프로 레코드와 사람을 연결합니다.",
          "README에 따르면 답변은 하이브리드 검색, 패턴 검색, 지식 그래프 탐색, 문서 전체 읽기를 결합한 에이전트 루프에서 나옵니다. PDF(스캔 포함), Word, Excel, PowerPoint, Google 문서, Markdown, HTML, CSV, 이미지를 색인하며, 오디오와 비디오는 저장은 되지만 아직 색인되지 않습니다.",
          "검색 외에도 딥 리서치, 노코드 에이전트 빌더, 보고서와 차트용 코드 실행, MCP 서버와 클라이언트를 제공합니다.",
          "README는 [EnterpriseRAG-Bench](https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard)에서 종합 93.24점, 2026년 12월 24일 기준 50개 중 5위라고 밝힙니다. 이 순위표는 경쟁 제품인 Onyx가 게시하며, PipesHub 팀이 자사 시스템을 직접 실행해 제출했습니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollama로 로컬 모델 설정하기",
        content: [
          "**초기 설정에서 채팅 모델과 임베딩 모델을 고릅니다. README가 언급하는 로컬 옵션은 Ollama입니다.** 빠른 시작 문서에 따르면 둘 다 필수이며 나중에 워크스페이스 설정에서 바꿀 수 있습니다."
        ],
        columns: [
          "설정",
          "용도"
        ],
        rows: [
          {
            "설정": "Compose 2.29.1 이상의 Docker",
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
      setup: {
        id: "setup",
        title: "PipesHub 설정 방법",
        numberedItems: [
          "Compose를 포함한 Docker를 설치하고 CPU 4코어, 메모리 16GB(eval 유형은 8GB), 여유 디스크 20GB를 준비합니다.",
          "설치 스크립트를 내려받아 읽은 뒤 실행하거나 [README](https://github.com/pipeshub-ai/pipeshub-ai)의 `curl` 명령을 씁니다.",
          "설치 프로그램이 묻는 배포 유형을 고르고, 서버에서는 HTTPS 주소를 지정합니다.",
          "웹 화면을 열고 표시된 설정 토큰으로 첫 계정을 만듭니다.",
          "채팅 모델과 임베딩 모델을 추가한 뒤 첫 데이터 소스를 연결합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예",
        items: [
          "**여러 소스에 질문:** Slack, Drive, Jira, GitHub를 한 번에 검색하고 인용된 블록을 엽니다.",
          "**주제 조사:** 여러 문서가 필요한 질문에는 심층 조사를 씁니다.",
          "**코딩 에이전트 연결:** 개인 액세스 토큰으로 Claude Code, Cursor, Codex를 MCP 서버에 연결합니다.",
          "**자체 화면 만들기:** Python, TypeScript, Go SDK를 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**클라우드 서버에서 일반 HTTP 사용.** 브라우저가 요청을 차단해 빈 화면이 나올 수 있습니다.",
          "**백업 없이 1.x에서 업그레이드.** 프로젝트는 배포 변경 사항을 먼저 읽으라고 안내하며, 저장소 업그레이드 두 가지는 되돌릴 수 없습니다.",
          "**권한 동기화가 무료라고 여기기.** Business 키가 없으면 새 전사 커넥터의 기록은 추가한 사람에게만 보입니다.",
          "**텔레메트리 잊기.** 사용 데이터를 보내지 않으려면 `TELEMETRY_COLLECTION_FLAG=false`를 설정합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 제약",
        content: [
          "**직접 호스팅이 문서를 자사 서버에 머물게 하는 것은 연결하는 모델과 도구도 로컬일 때뿐입니다.**"
        ],
        items: [
          "추가한 클라우드 모델 제공사는 질문과 함께 보낸 텍스트 일부를 받습니다. PipesHub Cloud는 별도의 관리형 서비스이며 개인정보 처리방침에는 미국에 배포되어 있다고 적혀 있습니다.",
          "README에 따르면 사용 텔레메트리는 기본으로 켜져 있으며 `TELEMETRY_COLLECTION_FLAG=false`로 끌 수 있습니다.",
          "2027년 1월 1일에 읽은 개인정보 처리방침 본문에는 직접 호스팅 설치나 텔레메트리에 대한 언급이 없습니다.",
          "README에 따르면 권한 동기화(각 사용자가 원본 앱에서 열 수 있는 것만 보는 기능)와 SAML 싱글 사인온은 유료 Business 라이선스 키로 켜집니다.",
          "`ee` 폴더의 코드는 개발, 테스트, 평가 목적이라면 무료로 읽고 실행할 수 있으며, README는 운영 환경에서는 Business 라이선스 키가 필요하다고 밝힙니다.",
          "타인의 개인정보가 담긴 문서를 색인하기 전에 권리를 확인하세요."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "PipesHub와 대안 비교",
        content: [
          "다음 도구들도 회사 지식을 검색하고 출처와 함께 답합니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "PipesHub는 무료인가요?",
            a: "Community 에디션은 Apache-2.0이며 무료로 직접 호스팅할 수 있습니다. README에는 유료 Business 라이선스 키(14일 체험과 무료 개발용 키 포함)와 제공사와 함께 구성하는 Enterprise 에디션이 설명되어 있으며, PromptQuorum은 홈페이지에서 가격을 찾지 못했습니다."
          },
          {
            q: "API나 MCP 서버가 있나요?",
            a: "네. README에는 Claude Code, Cursor, Codex 같은 클라이언트용 MCP 서버, Python·TypeScript·Go SDK, 에이전트용 MCP 클라이언트 지원이 나와 있습니다."
          },
          {
            q: "한국어로 쓸 수 있나요?",
            a: "README는 한국어를 포함한 13개 언어로 번역되어 있습니다."
          },
          {
            q: "Docker 없이 쓸 수 있나요?",
            a: "저장소에는 컴퓨터 한 대용 네이티브 설치 번들이 있고 배포 노트에 설명되어 있지만, README의 빠른 시작과 릴리스 파일에서는 제공하지 않습니다. 개발자용 경로로 보시기 바랍니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "PipesHub는 많은 사내 앱에 걸친 출처 표시 검색 계층을 사람과 에이전트 모두를 위해 자체 서버에서 쓰고 싶고 Docker에 익숙한 IT 팀에 어울립니다.",
          "유의할 점: 16GB급 컴퓨터와 채팅·임베딩 모델이 필요하고, 권한 동기화는 유료 Business 라이선스 키에 속하며, 사용 텔레메트리는 끄기 전까지 작동합니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/pipeshub-ai/pipeshub-ai) — README, 기능, 에디션, 라이선스.",
          "[Releases](https://github.com/pipeshub-ai/pipeshub-ai/releases) — 버전 2.1.0과 파일.",
          "[Quickstart](https://docs.pipeshub.com/quickstart) — 요구 사항과 설치 단계.",
          "[텔레메트리 플러그인 노트](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/backend/nodejs/apps/src/plugins/telemetry/README.md) — 빌드가 기록하는 내용.",
          "[데스크톱 빌드 노트](https://github.com/pipeshub-ai/pipeshub-ai/blob/main/frontend/scripts/electron/README.md) — 클라이언트가 서버 URL을 묻는다.",
          "[개인정보 처리방침](https://www.pipeshub.com/privacy-policy)과 [이용약관](https://www.pipeshub.com/terms) — 제공사 법인과 준거법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[AnythingLLM·PrivateGPT·Open WebUI 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 선택지.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review) — 오픈소스 업무 검색.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
