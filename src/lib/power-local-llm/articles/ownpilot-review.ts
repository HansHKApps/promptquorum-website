// OwnPilot review. Sources read 2026-12-25 (repository, changelog, issue, website). Not hands-on tested.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/ownpilot/OwnPilot",
    nugget: {
      angle: "Storage and documentation",
      fact: "Only stored credentials are encrypted; memories and conversations are plain text, and the changelog says earlier documentation claimed encrypted memories, PII redaction and plugin isolation.",
      sourceUrl: "https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OwnPilot Review: A Self-Hosted Agent Assistant Platform",
    seoTitle: "OwnPilot Review: A Self-Hosted Agent Assistant Platform",
    intro: "[OwnPilot](https://ownpilot.dev) is an MIT-licensed assistant platform that you run yourself, with agents, memory, workflows and a large tool set, on local model servers or cloud providers. The latest release, 0.8.3, was published on 23 June 2026; development continues on the main branch, with commits on 25 December 2026. This review rests on the repository and website, read the same day; PromptQuorum has not installed or tested OwnPilot.",
    metaDescription: "OwnPilot review: self-hosted assistant with agents and memory for Ollama or cloud models. Setup, what is stored unencrypted, default login and limits.",
    twitterDescription: "OwnPilot review: self-hosted assistant with agents and memory for Ollama or cloud models. Setup, what is stored unencrypted, default login and limits.",
    audience: "People with Docker or Node.js experience who want an assistant with agents on their own server.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot review",
    targetKeywords: [
      "ownpilot review",
      "ownpilot",
      "ownpilot ollama",
      "self-hosted ai assistant",
      "ownpilot docker",
      "ownpilot github",
      "self-hosted agent platform",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilot runs on your server and can use Ollama or LM Studio.** **Before you put data in it, know that only stored credentials are encrypted: the [README](https://github.com/ownpilot/OwnPilot) says memories and conversations are plain text in the database.**",
    quickAnswerTop: {
      en: {
        question: "What is OwnPilot?",
        answer: "A self-hosted assistant with chat, autonomous agents, long-term memory, workflows and tools.",
        bullets: [
          "Docker or Node.js 22 with PostgreSQL 16.",
          "Local servers: Ollama, LM Studio, LocalAI, vLLM.",
          "Memories are stored as plain text.",
          "MIT license, free.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install OwnPilot",
        anchor: "before-you-install",
      },
      {
        label: "What Is OwnPilot?",
        anchor: "what-is-ownpilot",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot is a self-hosted web application and command-line tool that gives a language model memory, tools and scheduled agents.",
          },
          {
            type: "plain-terms",
            text: "You host it, connect a local or cloud model, and let it keep notes, run tasks and reply through the web, Telegram or WhatsApp.",
          },
        ],
        items: [
          "Maintenance: main branch commits on 25 December 2026; latest tagged release 0.8.3 of 23 June 2026. No stale-project warning applies.",
          "Unreleased changes: the [changelog](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) lists many, including breaking ones.",
          "Interfaces: web UI and `ownpilot` command line.",
          "Local audio: whisper.cpp and Piper can replace paid speech services.",
          "Database: PostgreSQL holds settings, keys and content.",
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, its changelog, one open issue and the website. PromptQuorum has not run OwnPilot.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OwnPilot",
        content: "**Decide on authentication, storage encryption and the version you run before the first start.**",
        items: [
          "Login: the [Compose file](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) sets authentication to none unless you change it and publishes port 8080. Set an API key or JWT and a UI password before others can reach the machine.",
          "Storage: use disk or database encryption if memories and chats need to be encrypted at rest.",
          "Version: the quick start builds from the main branch, which is ahead of release 0.8.3.",
          "Known problem: an [open user report](https://github.com/ownpilot/OwnPilot/issues/122) on 0.8.3 describes four failures during a first Docker setup. We did not check whether the main branch fixes them.",
          "Local models: on the current main branch, the [example environment file](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) says private or loopback model addresses need `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`. The Compose file does not list that variable.",
        ],
        note: "What this page adds: storage, login default and release status next to the features.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "What Is OwnPilot?",
        content: [
          "**OwnPilot puts an assistant layer between you and the model.** Chat agents, long-running \"Claw\" agents and scheduled agents share tools, files and memory.",
          "The [repository](https://github.com/ownpilot/OwnPilot) is under the MIT license. The website describes it as cloud or local AI.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**You run OwnPilot yourself from the source repository.**",
        ],
        columns: [
          "Option",
          "How to get it",
        ],
        rows: [
          {
            Option: "Install",
            "How to get it": "Clone the repository, run `docker compose --profile postgres up -d`, open `http://localhost:8080`",
          },
          {
            Option: "Version",
            "How to get it": "0.8.3 (23 June 2026); main branch updated 25 December 2026",
          },
          {
            Option: "Release notes",
            "How to get it": "[v0.8.3 on GitHub](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            Option: "Website",
            "How to get it": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "None found on the website on 25 December 2026",
          },
          {
            Option: "Price",
            "How to get it": "Free; you pay any cloud provider you connect",
          },
        ],
        note: "From source you need Node.js 22 or later, pnpm 10 or later and PostgreSQL 16 or later; setup scripts exist for Linux, macOS and Windows.",
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**These points come from the README and documentation; none was tested here.**",
        ],
        items: [
          "**Providers.** Cloud providers, aggregators, OpenAI-compatible endpoints and local servers with auto-discovery.",
          "**Agents.** Single-run, continuous, scheduled and event-driven agents with approval steps.",
          "**Memory.** Long-term memories with search and automatic insertion into prompts.",
          "**Tools.** A large built-in set, MCP client and server, extensions and custom tools.",
          "**Code execution.** Docker containers or the host machine, with a permission matrix. Check those permissions before agents run unattended.",
          "**Voice.** Speech-to-text and text-to-speech, including local options.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where your data goes depends on the model you connect.** With a local server the prompts stay with that server; with a cloud provider they go to it, as the [changelog](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) notes. Telegram, WhatsApp, web search and connected apps send data to those services.",
          "The changelog also says earlier documentation claimed encrypted memories, PII redaction and plugin isolation that the software does not do. The [security file](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) still describes encrypted memories, so rely on the README and changelog.",
        ],
        callouts: [
          {
            type: "note",
            text: "These statements come from the project. PromptQuorum did not inspect the code paths or network traffic.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference",
        ],
        rows: [
          {
            App: "[QwenPaw](/power-local-llm/qwenpaw-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent assistant with a local runtime and Ollama support",
          },
          {
            App: "[Hermes Agent](/power-local-llm/hermes-agent-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Self-improving agent for terminal and messaging use",
          },
          {
            App: "[Leon AI](/power-local-llm/leon-ai-review)",
            Platforms: "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Personal assistant built around skills and voice",
          },
          {
            App: "[Khoj](/power-local-llm/khoj-ai-second-brain-review)",
            Platforms: "Windows, macOS, Linux, Web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Assistant that answers from your own documents",
          },
        ],
        note: "Price, license and platforms are taken from each tool’s directory entry; check the project page before choosing.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does OwnPilot work with Ollama?",
            a: "Yes, the README lists Ollama among local servers with auto-discovery on the local network.",
          },
          {
            q: "Are my memories encrypted?",
            a: "No. The README says only Config Center credentials are encrypted; memories and conversations are plain text in PostgreSQL.",
          },
          {
            q: "Is there a desktop app?",
            a: "We found none in the README. You use the web interface and the command line.",
          },
          {
            q: "Is OwnPilot free?",
            a: "The software is MIT-licensed. Cloud model providers charge separately.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OwnPilot suits people who want one self-hosted place for assistant chat, agents and memory and who can secure a server. Set authentication first, encrypt the disk or database, read the unreleased changelog entries and try it without private data.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[OwnPilot repository](https://github.com/ownpilot/OwnPilot) — README, checked 25 December 2026.",
          "[Release v0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — published 23 June 2026.",
          "[Changelog](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — unreleased changes.",
          "[Security file](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — older encryption statement.",
          "[Example environment file](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — local model setting.",
          "[Compose file](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — authentication default and port.",
          "[Local audio setup](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — local speech options.",
          "[Issue 122](https://github.com/ownpilot/OwnPilot/issues/122) — open user report on Docker setup.",
          "[ownpilot.dev](https://ownpilot.dev) — project website.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[QwenPaw Review](/power-local-llm/qwenpaw-review) — a similar self-hosted agent with a local runtime.",
          "[Hermes Agent Review](/power-local-llm/hermes-agent-review) — an agent with a learning loop.",
          "[Leon AI Review](/power-local-llm/leon-ai-review) — a skills-based personal assistant.",
          "[Khoj Review](/power-local-llm/khoj-ai-second-brain-review) — an assistant for your own documents.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      headline: "OwnPilot Review: A Self-Hosted Agent Assistant Platform",
      description: "OwnPilot review: self-hosted assistant with agents and memory for Ollama or cloud models. Setup, what is stored unencrypted, default login and limits.",
      url: "https://www.promptquorum.com/power-local-llm/ownpilot-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "OwnPilot",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ownpilot-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "OwnPilot Review",
          item: "https://www.promptquorum.com/power-local-llm/ownpilot-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OwnPilot-Test: Agenten-Assistent zum Selbsthosten",
    seoTitle: "OwnPilot-Test: Agenten-Assistent zum Selbsthosten",
    intro: "[OwnPilot](https://ownpilot.dev) ist eine Assistenten-Plattform unter MIT-Lizenz, die Sie selbst betreiben: mit Agenten, Gedächtnis, Workflows und vielen Werkzeugen, auf lokalen Modellservern oder bei Cloud-Anbietern. Die neueste Version 0.8.3 erschien am 23. Juni 2026; am Hauptzweig wird weiterentwickelt, mit Commits vom 25. Dezember 2026. Grundlage sind Repository und Website, am selben Tag gelesen; PromptQuorum hat OwnPilot weder installiert noch getestet.",
    metaDescription: "OwnPilot im Test: selbst gehosteter Assistent mit Agenten und Gedächtnis für Ollama oder Cloud. Einrichtung, Speicherung, Anmeldung und Grenzen.",
    twitterDescription: "OwnPilot im Test: selbst gehosteter Assistent mit Agenten und Gedächtnis für Ollama oder Cloud. Einrichtung, Speicherung, Anmeldung und Grenzen.",
    audience: "Menschen mit Docker- oder Node.js-Erfahrung, die einen Assistenten mit Agenten auf eigenem Server wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot test",
    targetKeywords: [
      "ownpilot test",
      "ownpilot",
      "ownpilot ollama",
      "ki assistent selbst hosten",
      "ownpilot docker",
      "ownpilot github",
      "agenten plattform selbst hosten",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilot läuft auf Ihrem Server und kann Ollama oder LM Studio nutzen.** **Bevor Sie Daten eingeben: Nur gespeicherte Zugangsdaten werden verschlüsselt. Laut [README](https://github.com/ownpilot/OwnPilot) liegen Erinnerungen und Unterhaltungen als Klartext in der Datenbank.**",
    quickAnswerTop: {
      de: {
        question: "Was ist OwnPilot?",
        answer: "Ein selbst gehosteter Assistent mit Chat, autonomen Agenten, Langzeitgedächtnis, Workflows und Werkzeugen.",
        bullets: [
          "Docker oder Node.js 22 mit PostgreSQL 16.",
          "Lokale Server: Ollama, LM Studio, LocalAI, vLLM.",
          "Erinnerungen liegen als Klartext vor.",
          "MIT-Lizenz, kostenlos.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Vor der Installation von OwnPilot",
        anchor: "before-you-install",
      },
      {
        label: "Was ist OwnPilot?",
        anchor: "what-is-ownpilot",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Von den Quellen bestätigte Funktionen",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot ist eine selbst gehostete Webanwendung mit Kommandozeile, die einem Sprachmodell Gedächtnis, Werkzeuge und zeitgesteuerte Agenten gibt.",
          },
          {
            type: "plain-terms",
            text: "Sie hosten es, binden ein lokales oder Cloud-Modell an und lassen es Notizen führen, Aufgaben erledigen und über Web, Telegram oder WhatsApp antworten.",
          },
        ],
        items: [
          "Pflege: Commits im Hauptzweig am 25. Dezember 2026; letzte Version 0.8.3 vom 23. Juni 2026. Eine Warnung wegen Stillstands ist nicht nötig.",
          "Unveröffentlichte Änderungen: Das [Änderungsprotokoll](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) nennt viele, auch nicht abwärtskompatible.",
          "Oberflächen: Web-Oberfläche und Kommandozeile `ownpilot`.",
          "Lokale Sprache: whisper.cpp und Piper können kostenpflichtige Sprachdienste ersetzen.",
          "Datenbank: PostgreSQL hält Einstellungen, Schlüssel und Inhalte.",
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage: Repository, Änderungsprotokoll, ein offenes Issue und Website. PromptQuorum hat OwnPilot nicht ausgeführt.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OwnPilot",
        content: "**Klären Sie vor dem ersten Start Anmeldung, Verschlüsselung und die Version.**",
        items: [
          "Anmeldung: Die [Compose-Datei](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) setzt die Authentifizierung auf „none“, solange Sie nichts ändern, und gibt Port 8080 frei. Legen Sie API-Schlüssel oder JWT und ein Passwort für die Oberfläche fest, bevor andere den Rechner erreichen.",
          "Speicherung: Nutzen Sie Festplatten- oder Datenbankverschlüsselung, wenn Erinnerungen und Chats ruhend verschlüsselt sein müssen.",
          "Version: Der Schnellstart baut aus dem Hauptzweig, der der Version 0.8.3 voraus ist.",
          "Bekanntes Problem: Ein [offener Nutzerbericht](https://github.com/ownpilot/OwnPilot/issues/122) zu 0.8.3 beschreibt vier Fehler bei der ersten Docker-Einrichtung. Ob der Hauptzweig sie behebt, haben wir nicht geprüft.",
          "Lokale Modelle: Im aktuellen Hauptzweig sagt die [Beispiel-Umgebungsdatei](https://github.com/ownpilot/OwnPilot/blob/main/.env.example), dass private oder Loopback-Adressen `OWNPILOT_ALLOW_LOCAL_LLM_URL=true` brauchen. Die Compose-Datei führt diese Variable nicht auf.",
        ],
        note: "Was diese Seite ergänzt: Speicherung, Anmeldevorgabe und Versionsstand neben den Funktionen.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "Was ist OwnPilot?",
        content: [
          "**OwnPilot legt eine Assistentenschicht zwischen Sie und das Modell.** Chat-Agenten, dauerhaft laufende „Claw“-Agenten und geplante Agenten teilen Werkzeuge, Dateien und Gedächtnis.",
          "Das [Repository](https://github.com/ownpilot/OwnPilot) steht unter MIT-Lizenz. Die Website nennt Cloud- oder lokale Modelle.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Sie betreiben OwnPilot selbst aus dem Quell-Repository.**",
        ],
        columns: [
          "Option",
          "So bekommen Sie es",
        ],
        rows: [
          {
            Option: "Installation",
            "So bekommen Sie es": "Repository klonen, `docker compose --profile postgres up -d` ausführen, `http://localhost:8080` öffnen",
          },
          {
            Option: "Version",
            "So bekommen Sie es": "0.8.3 (23. Juni 2026); Hauptzweig aktualisiert am 25. Dezember 2026",
          },
          {
            Option: "Versionshinweise",
            "So bekommen Sie es": "[v0.8.3 auf GitHub](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "Am 25. Dezember 2026 auf der Website keine gefunden",
          },
          {
            Option: "Preis",
            "So bekommen Sie es": "Kostenlos; Cloud-Anbieter rechnen separat ab",
          },
        ],
        note: "Aus dem Quellcode braucht es Node.js ab Version 22, pnpm ab 10 und PostgreSQL ab 16; Einrichtungsskripte gibt es für Linux, macOS und Windows.",
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Diese Punkte stammen aus README und Dokumentation; nichts davon wurde hier getestet.**",
        ],
        items: [
          "**Anbieter.** Cloud-Anbieter, Sammeldienste, OpenAI-kompatible Endpunkte und lokale Server mit automatischer Erkennung.",
          "**Agenten.** Einmalige, fortlaufende, geplante und ereignisgesteuerte Agenten mit Freigabeschritten.",
          "**Gedächtnis.** Langzeiterinnerungen mit Suche und automatischem Einfügen in Prompts.",
          "**Werkzeuge.** Großer eingebauter Satz, MCP-Client und -Server, Erweiterungen und eigene Werkzeuge.",
          "**Codeausführung.** Docker-Container oder der Host-Rechner, mit Berechtigungsmatrix. Prüfen Sie die Berechtigungen, bevor Agenten unbeaufsichtigt laufen.",
          "**Sprache.** Spracherkennung und Sprachausgabe, auch lokal.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin Ihre Daten gehen, hängt vom angebundenen Modell ab.** Bei einem lokalen Server bleiben die Prompts dort; bei einem Cloud-Anbieter gehen sie an diesen, wie das [Änderungsprotokoll](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) festhält. Telegram, WhatsApp, Websuche und verbundene Apps senden Daten an diese Dienste.",
          "Laut Änderungsprotokoll behauptete die frühere Dokumentation verschlüsselte Erinnerungen, Schwärzung personenbezogener Daten und Plugin-Isolation, die die Software nicht leistet. Die [Sicherheitsdatei](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) beschreibt noch verschlüsselte Erinnerungen; maßgeblich sind README und Protokoll.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Angaben stammen vom Projekt. PromptQuorum hat weder Code noch Netzverkehr geprüft.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied",
        ],
        rows: [
          {
            App: "[QwenPaw](/de/power-local-llm/qwenpaw-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Agenten-Assistent mit lokaler Laufzeit und Ollama-Unterstützung",
          },
          {
            App: "[Hermes Agent](/de/power-local-llm/hermes-agent-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lernender Agent für Terminal und Messenger",
          },
          {
            App: "[Leon AI](/de/power-local-llm/leon-ai-review)",
            Plattformen: "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Persönlicher Assistent rund um Skills und Sprache",
          },
          {
            App: "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)",
            Plattformen: "Windows, macOS, Linux, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Assistent, der aus eigenen Dokumenten antwortet",
          },
        ],
        note: "Preis, Lizenz und Plattformen stammen aus dem Verzeichniseintrag des jeweiligen Werkzeugs; prüfen Sie vor der Wahl die Projektseite.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert OwnPilot mit Ollama?",
            a: "Ja, das README führt Ollama unter den lokalen Servern mit automatischer Erkennung im lokalen Netz auf.",
          },
          {
            q: "Sind meine Erinnerungen verschlüsselt?",
            a: "Nein. Laut README werden nur die Zugangsdaten im Config Center verschlüsselt; Erinnerungen und Unterhaltungen liegen als Klartext in PostgreSQL.",
          },
          {
            q: "Gibt es eine Desktop-App?",
            a: "Im README haben wir keine gefunden. Sie nutzen Web-Oberfläche und Kommandozeile.",
          },
          {
            q: "Ist OwnPilot kostenlos?",
            a: "Die Software steht unter MIT-Lizenz. Cloud-Modelle werden separat berechnet.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OwnPilot passt zu Menschen, die Chat, Agenten und Gedächtnis an einem selbst gehosteten Ort wollen und einen Server absichern können. Richten Sie zuerst die Anmeldung ein, verschlüsseln Sie Platte oder Datenbank, lesen Sie die unveröffentlichten Änderungen und testen Sie ohne private Daten.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[OwnPilot-Repository](https://github.com/ownpilot/OwnPilot) — README, geprüft am 25. Dezember 2026.",
          "[Version 0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — veröffentlicht am 23. Juni 2026.",
          "[Änderungsprotokoll](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — unveröffentlichte Änderungen.",
          "[Sicherheitsdatei](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — ältere Angabe zur Verschlüsselung.",
          "[Beispiel-Umgebungsdatei](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — Einstellung für lokale Modelle.",
          "[Compose-Datei](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — Anmeldevorgabe und Port.",
          "[Lokale Sprachfunktionen](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — lokale Optionen.",
          "[Issue 122](https://github.com/ownpilot/OwnPilot/issues/122) — offener Nutzerbericht zur Docker-Einrichtung.",
          "[ownpilot.dev](https://ownpilot.dev) — Website des Projekts.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[QwenPaw-Rezension](/de/power-local-llm/qwenpaw-review) — ein ähnlicher selbst gehosteter Agent mit lokaler Laufzeit.",
          "[Hermes Agent-Rezension](/de/power-local-llm/hermes-agent-review) — ein Agent mit Lernschleife.",
          "[Leon AI-Rezension](/de/power-local-llm/leon-ai-review) — ein Skill-basierter Assistent.",
          "[Khoj-Rezension](/de/power-local-llm/khoj-ai-second-brain-review) — ein Assistent für eigene Dokumente.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de OwnPilot: asistente con agentes en tu servidor",
    seoTitle: "Reseña de OwnPilot: asistente con agentes en tu servidor",
    intro: "[OwnPilot](https://ownpilot.dev) es una plataforma de asistente con licencia MIT que ejecutas tú: agentes, memoria, flujos de trabajo y muchas herramientas, sobre servidores de modelos locales o proveedores en la nube. La última versión, 0.8.3, se publicó el 23 de junio de 2026; el desarrollo sigue en la rama principal, con cambios del 25 de diciembre de 2026. Esta reseña se basa en el repositorio y el sitio web, leídos ese día; PromptQuorum no ha instalado ni probado OwnPilot.",
    metaDescription: "Reseña de OwnPilot: asistente autoalojado con agentes y memoria para Ollama o la nube. Instalación, qué se guarda sin cifrar, acceso y límites.",
    twitterDescription: "Reseña de OwnPilot: asistente autoalojado con agentes y memoria para Ollama o la nube. Instalación, qué se guarda sin cifrar, acceso y límites.",
    audience: "Personas con experiencia en Docker o Node.js que quieren un asistente con agentes en su propio servidor.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot reseña",
    targetKeywords: [
      "ownpilot reseña",
      "ownpilot",
      "ownpilot ollama",
      "asistente ia autoalojado",
      "ownpilot docker",
      "ownpilot github",
      "plataforma de agentes autoalojada",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilot se ejecuta en tu servidor y puede usar Ollama o LM Studio.** **Antes de meter datos, ten presente que solo se cifran las credenciales guardadas: según el [README](https://github.com/ownpilot/OwnPilot), recuerdos y conversaciones están en texto plano en la base de datos.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué es OwnPilot?",
        answer: "Un asistente autoalojado con chat, agentes autónomos, memoria a largo plazo, flujos y herramientas.",
        bullets: [
          "Docker o Node.js 22 con PostgreSQL 16.",
          "Servidores locales: Ollama, LM Studio, LocalAI, vLLM.",
          "Los recuerdos se guardan en texto plano.",
          "Licencia MIT, gratis.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar OwnPilot",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es OwnPilot?",
        anchor: "what-is-ownpilot",
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it",
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot es una aplicación web autoalojada con línea de comandos que da memoria, herramientas y agentes programados a un modelo de lenguaje.",
          },
          {
            type: "plain-terms",
            text: "Lo alojas, conectas un modelo local o en la nube y dejas que tome notas, ejecute tareas y responda por web, Telegram o WhatsApp.",
          },
        ],
        items: [
          "Mantenimiento: cambios en la rama principal el 25 de diciembre de 2026; última versión 0.8.3 del 23 de junio de 2026. No procede el aviso de proyecto parado.",
          "Cambios sin publicar: el [registro de cambios](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) enumera muchos, algunos incompatibles.",
          "Interfaces: web y línea de comandos `ownpilot`.",
          "Audio local: whisper.cpp y Piper pueden sustituir servicios de voz de pago.",
          "Base de datos: PostgreSQL guarda ajustes, claves y contenido.",
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, el registro de cambios, una incidencia abierta y el sitio web. PromptQuorum no ha ejecutado OwnPilot.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OwnPilot",
        content: "**Decide la autenticación, el cifrado y la versión antes del primer arranque.**",
        items: [
          "Acceso: el [archivo Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) deja la autenticación en none si no la cambias y publica el puerto 8080. Configura una clave de API o JWT y una contraseña de interfaz antes de que otros lleguen al equipo.",
          "Almacenamiento: usa cifrado de disco o de base de datos si los recuerdos y chats deben estar cifrados en reposo.",
          "Versión: el inicio rápido compila la rama principal, que va por delante de la 0.8.3.",
          "Problema conocido: un [informe abierto](https://github.com/ownpilot/OwnPilot/issues/122) sobre la 0.8.3 describe cuatro fallos en la primera instalación con Docker. No hemos comprobado si la rama principal los corrige.",
          "Modelos locales: en la rama principal actual, el [archivo de entorno de ejemplo](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) indica que las direcciones privadas o de loopback requieren `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`. El archivo Compose no incluye esa variable.",
        ],
        note: "Lo que aporta esta página: almacenamiento, acceso por defecto y estado de versiones junto a las funciones.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "¿Qué es OwnPilot?",
        content: [
          "**OwnPilot pone una capa de asistente entre tú y el modelo.** Agentes de chat, agentes «Claw» de larga duración y agentes programados comparten herramientas, archivos y memoria.",
          "El [repositorio](https://github.com/ownpilot/OwnPilot) tiene licencia MIT. El sitio web habla de modelos en la nube o locales.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Ejecutas OwnPilot tú mismo desde el repositorio.**",
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo",
        ],
        rows: [
          {
            "Opción": "Instalación",
            "Cómo obtenerlo": "Clonar el repositorio, ejecutar `docker compose --profile postgres up -d` y abrir `http://localhost:8080`",
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "0.8.3 (23 de junio de 2026); rama principal actualizada el 25 de diciembre de 2026",
          },
          {
            "Opción": "Notas de versión",
            "Cómo obtenerlo": "[v0.8.3 en GitHub](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No encontrada en el sitio el 25 de diciembre de 2026",
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores en la nube cobran aparte",
          },
        ],
        note: "Desde el código hacen falta Node.js 22 o posterior, pnpm 10 o posterior y PostgreSQL 16 o posterior; hay scripts de instalación para Linux, macOS y Windows.",
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**Estos puntos proceden del README y la documentación; aquí no se ha probado ninguno.**",
        ],
        items: [
          "**Proveedores.** Nube, agregadores, endpoints compatibles con OpenAI y servidores locales con detección automática.",
          "**Agentes.** De una ejecución, continuos, programados y por eventos, con pasos de aprobación.",
          "**Memoria.** Recuerdos a largo plazo con búsqueda e inserción automática en los prompts.",
          "**Herramientas.** Amplio conjunto integrado, cliente y servidor MCP, extensiones y herramientas propias.",
          "**Ejecución de código.** Contenedores Docker o el equipo anfitrión, con matriz de permisos. Revisa los permisos antes de dejar agentes sin supervisión.",
          "**Voz.** Reconocimiento y síntesis de voz, también en local.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El destino de tus datos depende del modelo que conectes.** Con un servidor local los prompts se quedan allí; con un proveedor en la nube se le envían, como indica el [registro de cambios](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md). Telegram, WhatsApp, la búsqueda web y las apps conectadas envían datos a esos servicios.",
          "El registro también dice que la documentación anterior afirmaba cifrado de recuerdos, ocultación de datos personales y aislamiento de plugins que el software no hace. El [archivo de seguridad](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) aún habla de recuerdos cifrados; guíate por el README y el registro.",
        ],
        callouts: [
          {
            type: "note",
            text: "Estas afirmaciones son del proyecto. PromptQuorum no ha revisado el código ni el tráfico de red.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave",
        ],
        rows: [
          {
            App: "[QwenPaw](/es/power-local-llm/qwenpaw-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Asistente con agentes, entorno local propio y soporte de Ollama",
          },
          {
            App: "[Hermes Agent](/es/power-local-llm/hermes-agent-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente que aprende, para terminal y mensajería",
          },
          {
            App: "[Leon AI](/es/power-local-llm/leon-ai-review)",
            Plataformas: "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Asistente personal basado en habilidades y voz",
          },
          {
            App: "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)",
            Plataformas: "Windows, macOS, Linux, Web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Asistente que responde a partir de tus documentos",
          },
        ],
        note: "Precio, licencia y plataformas proceden de la ficha de cada herramienta en el directorio; revisa la página del proyecto antes de elegir.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿OwnPilot funciona con Ollama?",
            a: "Sí, el README incluye Ollama entre los servidores locales con detección automática en la red local.",
          },
          {
            q: "¿Se cifran mis recuerdos?",
            a: "No. El README dice que solo se cifran las credenciales del Config Center; recuerdos y conversaciones están en texto plano en PostgreSQL.",
          },
          {
            q: "¿Hay aplicación de escritorio?",
            a: "No hemos encontrado ninguna en el README. Se usa la interfaz web y la línea de comandos.",
          },
          {
            q: "¿OwnPilot es gratis?",
            a: "El software tiene licencia MIT. Los modelos en la nube se pagan aparte.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OwnPilot encaja con quien quiere chat, agentes y memoria en un solo lugar autoalojado y sabe proteger un servidor. Configura primero el acceso, cifra el disco o la base de datos, lee los cambios sin publicar y pruébalo sin datos privados.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio de OwnPilot](https://github.com/ownpilot/OwnPilot) — README, consultado el 25 de diciembre de 2026.",
          "[Versión 0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — publicada el 23 de junio de 2026.",
          "[Registro de cambios](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — cambios sin publicar.",
          "[Archivo de seguridad](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — afirmación antigua sobre cifrado.",
          "[Archivo de entorno de ejemplo](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — ajuste para modelos locales.",
          "[Archivo Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — acceso por defecto y puerto.",
          "[Audio local](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — opciones de voz locales.",
          "[Incidencia 122](https://github.com/ownpilot/OwnPilot/issues/122) — informe abierto sobre Docker.",
          "[ownpilot.dev](https://ownpilot.dev) — sitio del proyecto.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de QwenPaw](/es/power-local-llm/qwenpaw-review) — un agente autoalojado similar con entorno local.",
          "[Reseña de Hermes Agent](/es/power-local-llm/hermes-agent-review) — un agente con ciclo de aprendizaje.",
          "[Reseña de Leon AI](/es/power-local-llm/leon-ai-review) — un asistente basado en habilidades.",
          "[Reseña de Khoj](/es/power-local-llm/khoj-ai-second-brain-review) — un asistente para tus documentos.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Avis OwnPilot : un assistant à agents auto-hébergé",
    seoTitle: "Avis OwnPilot : un assistant à agents auto-hébergé",
    intro: "[OwnPilot](https://ownpilot.dev) est une plateforme d’assistant sous licence MIT que vous exploitez vous-même : agents, mémoire, workflows et de nombreux outils, sur des serveurs de modèles locaux ou chez des fournisseurs cloud. La dernière version, 0.8.3, est parue le 23 juin 2026 ; le développement continue sur la branche principale, avec des commits du 25 décembre 2026. Cet avis repose sur le dépôt et le site, lus ce jour-là ; PromptQuorum n’a ni installé ni testé OwnPilot.",
    metaDescription: "Avis OwnPilot : assistant auto-hébergé avec agents et mémoire, sur Ollama ou dans le cloud. Installation, stockage non chiffré, accès et limites.",
    twitterDescription: "Avis OwnPilot : assistant auto-hébergé avec agents et mémoire, sur Ollama ou dans le cloud. Installation, stockage non chiffré, accès et limites.",
    audience: "Les personnes à l’aise avec Docker ou Node.js qui veulent un assistant à agents sur leur propre serveur.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis ownpilot",
    targetKeywords: [
      "avis ownpilot",
      "ownpilot",
      "ownpilot ollama",
      "assistant ia auto-hébergé",
      "ownpilot docker",
      "ownpilot github",
      "plateforme d’agents auto-hébergée",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilot tourne sur votre serveur et peut utiliser Ollama ou LM Studio.** **Avant d’y mettre des données : seuls les identifiants enregistrés sont chiffrés. Selon le [README](https://github.com/ownpilot/OwnPilot), souvenirs et conversations sont en clair dans la base.**",
    quickAnswerTop: {
      fr: {
        question: "Qu’est-ce qu’OwnPilot ?",
        answer: "Un assistant auto-hébergé avec chat, agents autonomes, mémoire à long terme, workflows et outils.",
        bullets: [
          "Docker ou Node.js 22 avec PostgreSQL 16.",
          "Serveurs locaux : Ollama, LM Studio, LocalAI, vLLM.",
          "Les souvenirs sont stockés en clair.",
          "Licence MIT, gratuit.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d’installer OwnPilot",
        anchor: "before-you-install",
      },
      {
        label: "Qu’est-ce que OwnPilot ?",
        anchor: "what-is-ownpilot",
      },
      {
        label: "Se le procurer",
        anchor: "get-it",
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "À lire aussi",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot est une application web auto-hébergée avec ligne de commande qui donne à un modèle de langage mémoire, outils et agents planifiés.",
          },
          {
            type: "plain-terms",
            text: "Vous l’hébergez, branchez un modèle local ou cloud et le laissez prendre des notes, exécuter des tâches et répondre par le web, Telegram ou WhatsApp.",
          },
        ],
        items: [
          "Suivi : commits sur la branche principale le 25 décembre 2026 ; dernière version 0.8.3 du 23 juin 2026. Aucune alerte de projet à l’arrêt.",
          "Changements non publiés : le [journal des modifications](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) en liste beaucoup, dont des incompatibles.",
          "Interfaces : web et ligne de commande `ownpilot`.",
          "Audio local : whisper.cpp et Piper peuvent remplacer des services vocaux payants.",
          "Base de données : PostgreSQL conserve réglages, clés et contenus.",
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt, le journal des modifications, un ticket ouvert et le site. PromptQuorum n’a pas exécuté OwnPilot.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OwnPilot",
        content: "**Réglez l’authentification, le chiffrement et la version avant le premier démarrage.**",
        items: [
          "Accès : le [fichier Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) laisse l’authentification sur none si vous ne la changez pas et publie le port 8080. Définissez une clé d’API ou un JWT et un mot de passe d’interface avant que d’autres puissent joindre la machine.",
          "Stockage : utilisez le chiffrement du disque ou de la base si souvenirs et conversations doivent être chiffrés au repos.",
          "Version : le démarrage rapide compile la branche principale, en avance sur la 0.8.3.",
          "Problème connu : un [signalement ouvert](https://github.com/ownpilot/OwnPilot/issues/122) sur la 0.8.3 décrit quatre échecs lors d’une première installation Docker. Nous n’avons pas vérifié si la branche principale les corrige.",
          "Modèles locaux : sur la branche principale actuelle, le [fichier d’environnement d’exemple](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) indique que les adresses privées ou loopback exigent `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`. Le fichier Compose ne liste pas cette variable.",
        ],
        note: "Ce que cette page ajoute : stockage, accès par défaut et état des versions à côté des fonctions.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "Qu’est-ce que OwnPilot ?",
        content: [
          "**OwnPilot place une couche d’assistant entre vous et le modèle.** Agents de chat, agents « Claw » de longue durée et agents planifiés partagent outils, fichiers et mémoire.",
          "Le [dépôt](https://github.com/ownpilot/OwnPilot) est sous licence MIT. Le site parle de modèles cloud ou locaux.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Vous exploitez OwnPilot vous-même à partir du dépôt.**",
        ],
        columns: [
          "Option",
          "Comment l’obtenir",
        ],
        rows: [
          {
            Option: "Installation",
            "Comment l’obtenir": "Cloner le dépôt, lancer `docker compose --profile postgres up -d`, ouvrir `http://localhost:8080`",
          },
          {
            Option: "Version",
            "Comment l’obtenir": "0.8.3 (23 juin 2026) ; branche principale mise à jour le 25 décembre 2026",
          },
          {
            Option: "Notes de version",
            "Comment l’obtenir": "[v0.8.3 sur GitHub](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "Aucune trouvée sur le site le 25 décembre 2026",
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit ; les fournisseurs cloud facturent à part",
          },
        ],
        note: "Depuis les sources, il faut Node.js 22 ou plus, pnpm 10 ou plus et PostgreSQL 16 ou plus ; des scripts d’installation existent pour Linux, macOS et Windows.",
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**Ces points viennent du README et de la documentation ; aucun n’a été testé ici.**",
        ],
        items: [
          "**Fournisseurs.** Cloud, agrégateurs, points d’accès compatibles OpenAI et serveurs locaux détectés automatiquement.",
          "**Agents.** Ponctuels, continus, planifiés ou déclenchés par événements, avec étapes d’approbation.",
          "**Mémoire.** Souvenirs à long terme avec recherche et ajout automatique aux prompts.",
          "**Outils.** Large jeu intégré, client et serveur MCP, extensions et outils personnalisés.",
          "**Exécution de code.** Conteneurs Docker ou machine hôte, avec une matrice de permissions. Vérifiez-les avant de laisser des agents sans surveillance.",
          "**Voix.** Reconnaissance et synthèse vocales, y compris en local.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La destination de vos données dépend du modèle branché.** Avec un serveur local, les prompts restent là ; avec un fournisseur cloud, ils lui sont envoyés, comme le note le [journal des modifications](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md). Telegram, WhatsApp, la recherche web et les applications connectées envoient des données à ces services.",
          "Ce journal indique aussi que l’ancienne documentation annonçait des souvenirs chiffrés, un masquage des données personnelles et une isolation des plugins que le logiciel n’assure pas. Le [fichier de sécurité](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) parle encore de souvenirs chiffrés ; fiez-vous au README et au journal.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ces affirmations viennent du projet. PromptQuorum n’a examiné ni le code ni le trafic réseau.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé",
        ],
        rows: [
          {
            Application: "[QwenPaw](/fr/power-local-llm/qwenpaw-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Assistant à agents avec exécution locale et prise en charge d’Ollama",
          },
          {
            Application: "[Hermes Agent](/fr/power-local-llm/hermes-agent-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Agent apprenant pour le terminal et la messagerie",
          },
          {
            Application: "[Leon AI](/fr/power-local-llm/leon-ai-review)",
            Plateformes: "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Assistant personnel fondé sur des compétences et la voix",
          },
          {
            Application: "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)",
            Plateformes: "Windows, macOS, Linux, Web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence clé": "Assistant qui répond à partir de vos documents",
          },
        ],
        note: "Prix, licence et plateformes proviennent de la fiche de chaque outil dans l’annuaire ; vérifiez la page du projet avant de choisir.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "OwnPilot fonctionne-t-il avec Ollama ?",
            a: "Oui, le README cite Ollama parmi les serveurs locaux détectés automatiquement sur le réseau local.",
          },
          {
            q: "Mes souvenirs sont-ils chiffrés ?",
            a: "Non. Le README indique que seuls les identifiants du Config Center sont chiffrés ; souvenirs et conversations sont en clair dans PostgreSQL.",
          },
          {
            q: "Existe-t-il une application de bureau ?",
            a: "Nous n’en avons trouvé aucune dans le README. On utilise l’interface web et la ligne de commande.",
          },
          {
            q: "OwnPilot est-il gratuit ?",
            a: "Le logiciel est sous licence MIT. Les modèles cloud sont facturés à part.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OwnPilot convient à qui veut chat, agents et mémoire au même endroit, auto-hébergé, et sait sécuriser un serveur. Configurez d’abord l’accès, chiffrez le disque ou la base, lisez les changements non publiés et essayez-le sans données privées.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt OwnPilot](https://github.com/ownpilot/OwnPilot) — README, consulté le 25 décembre 2026.",
          "[Version 0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — publiée le 23 juin 2026.",
          "[Journal des modifications](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — changements non publiés.",
          "[Fichier de sécurité](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — ancienne mention du chiffrement.",
          "[Fichier d’environnement d’exemple](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — réglage pour les modèles locaux.",
          "[Fichier Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — accès par défaut et port.",
          "[Audio local](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — options vocales locales.",
          "[Ticket 122](https://github.com/ownpilot/OwnPilot/issues/122) — signalement ouvert sur Docker.",
          "[ownpilot.dev](https://ownpilot.dev) — site du projet.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur QwenPaw](/fr/power-local-llm/qwenpaw-review) — un agent auto-hébergé proche avec exécution locale.",
          "[Avis sur Hermes Agent](/fr/power-local-llm/hermes-agent-review) — un agent avec boucle d’apprentissage.",
          "[Avis sur Leon AI](/fr/power-local-llm/leon-ai-review) — un assistant à compétences.",
          "[Avis sur Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) — un assistant pour vos documents.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OwnPilotレビュー：自分で運用するAI助手",
    seoTitle: "OwnPilotレビュー：自分で運用するAI助手",
    intro: "[OwnPilot](https://ownpilot.dev)は、自分で運用するMITライセンスのアシスタント基盤です。エージェント、記憶、ワークフロー、多数のツールを備え、ローカルのモデルサーバーやクラウド事業者と接続できます。最新リリース0.8.3は2026年6月23日公開で、開発はmainブランチで続いており2026年12月25日にもコミットがあります。本レビューは同日に確認したリポジトリと公式サイトに基づきます。PromptQuorumはインストールも検証もしていません。",
    metaDescription: "OwnPilotレビュー。エージェントと記憶を持つ自己ホスト型アシスタントで、Ollamaやクラウドに対応します。導入方法、暗号化されないデータ、認証設定、注意点をまとめます。",
    twitterDescription: "OwnPilotレビュー。エージェントと記憶を持つ自己ホスト型アシスタントで、Ollamaやクラウドに対応します。導入方法、暗号化されないデータ、認証設定、注意点をまとめます。",
    audience: "DockerやNode.jsに慣れ、エージェント付きのアシスタントを自分のサーバーで使いたい人。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot レビュー",
    targetKeywords: [
      "ownpilot レビュー",
      "ownpilot",
      "ownpilot ollama",
      "自己ホスト AIアシスタント",
      "ownpilot docker",
      "ownpilot github",
      "エージェント 自己ホスト",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilotは自分のサーバーで動き、OllamaやLM Studioを使えます。** **データを入れる前に知っておくべき点として、暗号化されるのは保存した認証情報だけです。[README](https://github.com/ownpilot/OwnPilot)によると、記憶と会話はデータベースに平文で保存されます。**",
    quickAnswerTop: {
      ja: {
        question: "OwnPilotとは何ですか。",
        answer: "チャット、自律エージェント、長期記憶、ワークフロー、ツールを備えた自己ホスト型アシスタントです。",
        bullets: [
          "DockerまたはNode.js 22とPostgreSQL 16。",
          "ローカル接続：Ollama、LM Studio、LocalAI、vLLM。",
          "記憶は平文で保存。",
          "MITライセンス、無料。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer",
      },
      {
        label: "OwnPilotをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "OwnPilotとは",
        anchor: "what-is-ownpilot",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "情報源で確認できた機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "結論",
        anchor: "verdict",
      },
      {
        label: "情報源",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilotは、言語モデルに記憶、ツール、定期実行エージェントを与える自己ホスト型のウェブアプリとコマンドラインツールです。",
          },
          {
            type: "plain-terms",
            text: "自分で設置し、ローカルかクラウドのモデルをつなぐと、メモや作業をこなし、ウェブ、Telegram、WhatsAppで応答します。",
          },
        ],
        items: [
          "保守状況：mainブランチは2026年12月25日に更新、最新リリース0.8.3は2026年6月23日。停滞の警告は不要です。",
          "未リリースの変更：[変更履歴](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md)に多数あり、互換性を壊すものも含まれます。",
          "形態：ウェブ画面と`ownpilot`コマンド。",
          "ローカル音声：whisper.cppとPiperで有料の音声サービスを置き換えられます。",
          "データベース：PostgreSQLに設定、鍵、内容を保存します。",
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、変更履歴、未解決の課題1件、公式サイトに基づきます。当サイトは実行していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OwnPilotをインストールする前に",
        content: "**初回起動の前に、認証、暗号化、使う版を決めてください。**",
        items: [
          "認証：[Composeファイル](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml)は、変更しない限り認証がnoneで、8080番ポートを公開します。他者が到達できる前に、APIキーかJWTと画面用パスワードを設定してください。",
          "保存：記憶や会話を保存時に暗号化する必要があるなら、ディスクかデータベースの暗号化を使ってください。",
          "版：クイックスタートはmainブランチからビルドするため、0.8.3より新しくなります。",
          "既知の問題：0.8.3についての[未解決の報告](https://github.com/ownpilot/OwnPilot/issues/122)は、Dockerの初回設定で4件の失敗を挙げています。mainで直っているかは確認していません。",
          "ローカルモデル：現在のmainでは、[環境変数の例](https://github.com/ownpilot/OwnPilot/blob/main/.env.example)によるとプライベートやループバックのアドレスには`OWNPILOT_ALLOW_LOCAL_LLM_URL=true`が必要です。Composeファイルにはこの変数がありません。",
        ],
        note: "日本では社内の個人情報の扱いが問われることがあります。記憶が平文で残る点を先に確認してください。",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "OwnPilotとは",
        content: [
          "**OwnPilotはあなたとモデルの間にアシスタント層を置きます。** 会話用、長時間動く「Claw」、定期実行の各エージェントがツール、ファイル、記憶を共有します。",
          "[リポジトリ](https://github.com/ownpilot/OwnPilot)はMITライセンスです。公式サイトはクラウドかローカルのモデルと説明しています。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**ソースのリポジトリから自分で運用します。**",
        ],
        columns: [
          "項目",
          "入手方法",
        ],
        rows: [
          {
            "項目": "導入",
            "入手方法": "リポジトリを複製し、`docker compose --profile postgres up -d`を実行して`http://localhost:8080`を開く",
          },
          {
            "項目": "バージョン",
            "入手方法": "0.8.3（2026年6月23日）、mainは2026年12月25日更新",
          },
          {
            "項目": "リリースノート",
            "入手方法": "[GitHubのv0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "2026年12月25日時点でサイトに見当たらず",
          },
          {
            "項目": "料金",
            "入手方法": "無料。クラウド事業者の利用料は別",
          },
        ],
        note: "ソースから使う場合はNode.js 22以降、pnpm 10以降、PostgreSQL 16以降が必要です。Linux、macOS、Windows用の設定スクリプトがあります。",
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: [
          "**以下はREADMEと文書の記載で、当サイトでは未検証です。**",
        ],
        items: [
          "**接続先。** クラウド、集約サービス、OpenAI互換、自動検出されるローカルサーバー。",
          "**エージェント。** 単発、継続、定期、イベント駆動。承認の手順があります。",
          "**記憶。** 長期記憶の検索とプロンプトへの自動挿入。",
          "**ツール。** 多数の内蔵ツール、MCPのクライアントとサーバー、拡張と自作ツール。",
          "**コード実行。** Dockerコンテナかホスト上で、権限の設定あり。エージェントを無人で動かす前に確認してください。",
          "**音声。** 音声認識と読み上げ。ローカルの方式も選べます。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**データの行き先は接続するモデルで決まります。** ローカルサーバーならプロンプトはそこに留まり、クラウド事業者なら送信されると[変更履歴](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md)にあります。Telegram、WhatsApp、ウェブ検索、連携アプリは各サービスへデータを送ります。",
          "同じ変更履歴は、以前の文書が記憶の暗号化、個人情報の伏せ字化、プラグインの隔離をうたっていたが、実際には行われていないと述べています。[セキュリティ文書](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md)には記憶の暗号化の記述が残るため、READMEと変更履歴を基準にしてください。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらはプロジェクト側の説明です。当サイトはコードも通信も調べていません。",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い",
        ],
        rows: [
          {
            "アプリ": "[QwenPaw](/ja/power-local-llm/qwenpaw-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "ローカル実行環境とOllamaに対応したエージェント型アシスタント",
          },
          {
            "アプリ": "[Hermes Agent](/ja/power-local-llm/hermes-agent-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "端末とメッセージ向けの学習するエージェント",
          },
          {
            "アプリ": "[Leon AI](/ja/power-local-llm/leon-ai-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "スキルと音声を中心にした個人アシスタント",
          },
          {
            "アプリ": "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)",
            "対応環境": "Windows, macOS, Linux, Web",
            "価格 / ライセンス": "無料 / AGPL-3.0",
            "主な違い": "自分の文書をもとに答えるアシスタント",
          },
        ],
        note: "価格、ライセンス、対応環境はディレクトリの各項目によります。選ぶ前に各プロジェクトのページを確認してください。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OwnPilotはOllamaで使えますか。",
            a: "使えます。READMEはローカルネットワーク上で自動検出するサーバーにOllamaを挙げています。",
          },
          {
            q: "記憶は暗号化されますか。",
            a: "されません。READMEによると暗号化されるのはConfig Centerの認証情報だけで、記憶と会話はPostgreSQLに平文で保存されます。",
          },
          {
            q: "デスクトップアプリはありますか。",
            a: "READMEには見当たりません。ウェブ画面とコマンドラインを使います。",
          },
          {
            q: "無料ですか。",
            a: "ソフトウェアはMITライセンスです。クラウドのモデル利用料は別です。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "OwnPilotは、会話、エージェント、記憶を一か所で自己ホストしたく、サーバーを守れる人に向きます。まず認証を設定し、ディスクかデータベースを暗号化し、未リリースの変更を読み、私的なデータなしで試してください。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[OwnPilotのリポジトリ](https://github.com/ownpilot/OwnPilot) — README、2026年12月25日確認。",
          "[リリースv0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — 2026年6月23日公開。",
          "[変更履歴](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — 未リリースの変更。",
          "[セキュリティ文書](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — 暗号化に関する古い記述。",
          "[環境変数の例](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — ローカルモデルの設定。",
          "[Composeファイル](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — 認証の既定値とポート。",
          "[ローカル音声の設定](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — ローカル音声の方式。",
          "[Issue 122](https://github.com/ownpilot/OwnPilot/issues/122) — Docker設定の未解決報告。",
          "[ownpilot.dev](https://ownpilot.dev) — 公式サイト。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[QwenPawレビュー](/ja/power-local-llm/qwenpaw-review) — ローカル実行環境を持つ近いエージェント。",
          "[Hermes Agentレビュー](/ja/power-local-llm/hermes-agent-review) — 学習ループを持つエージェント。",
          "[Leon AIレビュー](/ja/power-local-llm/leon-ai-review) — スキル型のアシスタント。",
          "[Khojレビュー](/ja/power-local-llm/khoj-ai-second-brain-review) — 自分の文書向けのアシスタント。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Análise do OwnPilot: assistente com agentes próprio",
    seoTitle: "Análise do OwnPilot: assistente com agentes próprio",
    intro: "O [OwnPilot](https://ownpilot.dev) é uma plataforma de assistente sob licença MIT que você mesmo executa: agentes, memória, fluxos de trabalho e muitas ferramentas, em servidores de modelos locais ou provedores na nuvem. A versão mais recente, 0.8.3, saiu em 23 de junho de 2026; o desenvolvimento segue no ramo principal, com commits de 25 de dezembro de 2026. Esta análise se baseia no repositório e no site, lidos nesse dia; a PromptQuorum não instalou nem testou o OwnPilot.",
    metaDescription: "Análise do OwnPilot: assistente auto-hospedado com agentes e memória para Ollama ou nuvem. Instalação, o que fica sem criptografia, acesso e limites.",
    twitterDescription: "Análise do OwnPilot: assistente auto-hospedado com agentes e memória para Ollama ou nuvem. Instalação, o que fica sem criptografia, acesso e limites.",
    audience: "Pessoas com experiência em Docker ou Node.js que querem um assistente com agentes no próprio servidor.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot análise",
    targetKeywords: [
      "ownpilot análise",
      "ownpilot",
      "ownpilot ollama",
      "assistente ia auto-hospedado",
      "ownpilot docker",
      "ownpilot github",
      "plataforma de agentes auto-hospedada",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O OwnPilot roda no seu servidor e pode usar Ollama ou LM Studio.** **Antes de colocar dados: só as credenciais salvas são criptografadas. Segundo o [README](https://github.com/ownpilot/OwnPilot), memórias e conversas ficam em texto puro no banco de dados.**",
    quickAnswerTop: {
      pt: {
        question: "O que é o OwnPilot?",
        answer: "Um assistente auto-hospedado com chat, agentes autônomos, memória de longo prazo, fluxos e ferramentas.",
        bullets: [
          "Docker ou Node.js 22 com PostgreSQL 16.",
          "Servidores locais: Ollama, LM Studio, LocalAI, vLLM.",
          "As memórias ficam em texto puro.",
          "Licença MIT, grátis.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar o OwnPilot",
        anchor: "before-you-install",
      },
      {
        label: "O que é o OwnPilot?",
        anchor: "what-is-ownpilot",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredito",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O OwnPilot é um aplicativo web auto-hospedado com linha de comando que dá memória, ferramentas e agentes agendados a um modelo de linguagem.",
          },
          {
            type: "plain-terms",
            text: "Você hospeda, conecta um modelo local ou na nuvem e deixa que ele anote, execute tarefas e responda pela web, Telegram ou WhatsApp.",
          },
        ],
        items: [
          "Manutenção: commits no ramo principal em 25 de dezembro de 2026; última versão 0.8.3 de 23 de junho de 2026. Não cabe aviso de projeto parado.",
          "Mudanças não lançadas: o [registro de mudanças](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) lista muitas, algumas incompatíveis.",
          "Interfaces: web e linha de comando `ownpilot`.",
          "Áudio local: whisper.cpp e Piper podem substituir serviços de voz pagos.",
          "Banco de dados: o PostgreSQL guarda configurações, chaves e conteúdo.",
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, no registro de mudanças, em uma issue aberta e no site. A PromptQuorum não executou o OwnPilot.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OwnPilot",
        content: "**Defina autenticação, criptografia e versão antes da primeira inicialização.**",
        items: [
          "Acesso: o [arquivo Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) deixa a autenticação em none se você não mudar e publica a porta 8080. Defina uma chave de API ou JWT e uma senha de interface antes que outros alcancem a máquina.",
          "Armazenamento: use criptografia de disco ou de banco se memórias e conversas precisarem ficar criptografadas em repouso.",
          "Versão: o início rápido compila o ramo principal, que está à frente da 0.8.3.",
          "Problema conhecido: um [relato aberto](https://github.com/ownpilot/OwnPilot/issues/122) sobre a 0.8.3 descreve quatro falhas na primeira instalação com Docker. Não verificamos se o ramo principal as corrige.",
          "Modelos locais: no ramo principal atual, o [arquivo de ambiente de exemplo](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) diz que endereços privados ou de loopback exigem `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`. O arquivo Compose não lista essa variável.",
        ],
        note: "O que esta página acrescenta: armazenamento, acesso padrão e situação das versões ao lado das funções.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "O que é o OwnPilot?",
        content: [
          "**O OwnPilot coloca uma camada de assistente entre você e o modelo.** Agentes de chat, agentes \"Claw\" de longa duração e agentes agendados compartilham ferramentas, arquivos e memória.",
          "O [repositório](https://github.com/ownpilot/OwnPilot) tem licença MIT. O site fala em modelos na nuvem ou locais.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Você executa o OwnPilot por conta própria a partir do repositório.**",
        ],
        columns: [
          "Opção",
          "Como obter",
        ],
        rows: [
          {
            "Opção": "Instalação",
            "Como obter": "Clonar o repositório, rodar `docker compose --profile postgres up -d` e abrir `http://localhost:8080`",
          },
          {
            "Opção": "Versão",
            "Como obter": "0.8.3 (23 de junho de 2026); ramo principal atualizado em 25 de dezembro de 2026",
          },
          {
            "Opção": "Notas de versão",
            "Como obter": "[v0.8.3 no GitHub](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            "Opção": "Site",
            "Como obter": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma encontrada no site em 25 de dezembro de 2026",
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; provedores na nuvem cobram à parte",
          },
        ],
        note: "A partir do código são necessários Node.js 22 ou superior, pnpm 10 ou superior e PostgreSQL 16 ou superior; há scripts de instalação para Linux, macOS e Windows.",
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: [
          "**Estes pontos vêm do README e da documentação; nenhum foi testado aqui.**",
        ],
        items: [
          "**Provedores.** Nuvem, agregadores, endpoints compatíveis com OpenAI e servidores locais com detecção automática.",
          "**Agentes.** De execução única, contínuos, agendados e por eventos, com etapas de aprovação.",
          "**Memória.** Memórias de longo prazo com busca e inclusão automática nos prompts.",
          "**Ferramentas.** Grande conjunto integrado, cliente e servidor MCP, extensões e ferramentas próprias.",
          "**Execução de código.** Contêineres Docker ou a máquina hospedeira, com matriz de permissões. Revise as permissões antes de deixar agentes sem supervisão.",
          "**Voz.** Reconhecimento e síntese de fala, inclusive locais.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Para onde vão seus dados depende do modelo conectado.** Com um servidor local, os prompts ficam nele; com um provedor na nuvem, são enviados a ele, como registra o [registro de mudanças](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md). Telegram, WhatsApp, busca na web e apps conectados enviam dados a esses serviços.",
          "O registro também diz que a documentação anterior afirmava memórias criptografadas, ocultação de dados pessoais e isolamento de plugins que o software não faz. O [arquivo de segurança](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) ainda descreve memórias criptografadas; siga o README e o registro.",
        ],
        callouts: [
          {
            type: "note",
            text: "Essas afirmações são do projeto. A PromptQuorum não examinou o código nem o tráfego de rede.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença",
        ],
        rows: [
          {
            App: "[QwenPaw](/pt/power-local-llm/qwenpaw-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Assistente com agentes, execução local e suporte ao Ollama",
          },
          {
            App: "[Hermes Agent](/pt/power-local-llm/hermes-agent-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente que aprende, para terminal e mensageiros",
          },
          {
            App: "[Leon AI](/pt/power-local-llm/leon-ai-review)",
            Plataformas: "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Assistente pessoal baseado em habilidades e voz",
          },
          {
            App: "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)",
            Plataformas: "Windows, macOS, Linux, Web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Assistente que responde com base nos seus documentos",
          },
        ],
        note: "Preço, licença e plataformas vêm da ficha de cada ferramenta no diretório; confira a página do projeto antes de escolher.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O OwnPilot funciona com Ollama?",
            a: "Sim, o README lista o Ollama entre os servidores locais com detecção automática na rede local.",
          },
          {
            q: "Minhas memórias são criptografadas?",
            a: "Não. O README diz que só as credenciais do Config Center são criptografadas; memórias e conversas ficam em texto puro no PostgreSQL.",
          },
          {
            q: "Existe aplicativo de desktop?",
            a: "Não encontramos nenhum no README. Usa-se a interface web e a linha de comando.",
          },
          {
            q: "O OwnPilot é grátis?",
            a: "O software tem licença MIT. Modelos na nuvem são cobrados à parte.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OwnPilot atende quem quer chat, agentes e memória em um só lugar auto-hospedado e sabe proteger um servidor. Configure primeiro o acesso, criptografe o disco ou o banco, leia as mudanças não lançadas e teste sem dados privados.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório do OwnPilot](https://github.com/ownpilot/OwnPilot) — README, consultado em 25 de dezembro de 2026.",
          "[Versão 0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — publicada em 23 de junho de 2026.",
          "[Registro de mudanças](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — mudanças não lançadas.",
          "[Arquivo de segurança](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — afirmação antiga sobre criptografia.",
          "[Arquivo de ambiente de exemplo](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — ajuste para modelos locais.",
          "[Arquivo Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — acesso padrão e porta.",
          "[Áudio local](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — opções de voz locais.",
          "[Issue 122](https://github.com/ownpilot/OwnPilot/issues/122) — relato aberto sobre Docker.",
          "[ownpilot.dev](https://ownpilot.dev) — site do projeto.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do QwenPaw](/pt/power-local-llm/qwenpaw-review) — um agente auto-hospedado parecido com execução local.",
          "[Análise do Hermes Agent](/pt/power-local-llm/hermes-agent-review) — um agente com ciclo de aprendizado.",
          "[Análise do Leon AI](/pt/power-local-llm/leon-ai-review) — um assistente baseado em habilidades.",
          "[Análise do Khoj](/pt/power-local-llm/khoj-ai-second-brain-review) — um assistente para seus documentos.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة OwnPilot: مساعد بوكلاء تستضيفه على خادمك الخاص",
    seoTitle: "مراجعة OwnPilot: مساعد بوكلاء تستضيفه على خادمك الخاص",
    intro: "[OwnPilot](https://ownpilot.dev) منصة مساعد برخصة MIT تشغّلها بنفسك، تضم وكلاء وذاكرة وسير عمل وأدوات كثيرة، على خوادم نماذج محلية أو مزودين سحابيين. صدر أحدث إصدار 0.8.3 في 23 يونيو 2026، ويستمر التطوير على الفرع الرئيسي مع تغييرات بتاريخ 25 ديسمبر 2026. تستند المراجعة إلى المستودع والموقع كما قُرئا في ذلك اليوم؛ ولم تثبّت PromptQuorum تطبيق OwnPilot ولم تختبره.",
    metaDescription: "مراجعة OwnPilot: مساعد مستضاف ذاتيًا بوكلاء وذاكرة مع Ollama أو السحابة، والتثبيت وما يُخزَّن دون تشفير وإعداد الدخول والقيود.",
    twitterDescription: "مراجعة OwnPilot: مساعد مستضاف ذاتيًا بوكلاء وذاكرة مع Ollama أو السحابة، والتثبيت وما يُخزَّن دون تشفير وإعداد الدخول والقيود.",
    audience: "من يملكون خبرة في Docker أو Node.js ويريدون مساعدًا بوكلاء على خادمهم.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة ownpilot",
    targetKeywords: [
      "مراجعة ownpilot",
      "ownpilot",
      "ownpilot ollama",
      "مساعد ذكاء اصطناعي ذاتي الاستضافة",
      "ownpilot docker",
      "ownpilot github",
      "منصة وكلاء ذاتية الاستضافة",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يعمل OwnPilot على خادمك ويمكنه استخدام Ollama أو LM Studio.** **قبل إدخال أي بيانات، اعلم أن بيانات الاعتماد المحفوظة وحدها مشفرة: يذكر [ملف README](https://github.com/ownpilot/OwnPilot) أن الذكريات والمحادثات مخزنة نصًا صريحًا في قاعدة البيانات.**",
    quickAnswerTop: {
      ar: {
        question: "ما هو OwnPilot؟",
        answer: "مساعد مستضاف ذاتيًا يضم المحادثة ووكلاء مستقلين وذاكرة طويلة الأمد وسير عمل وأدوات.",
        bullets: [
          "Docker أو Node.js 22 مع PostgreSQL 16.",
          "خوادم محلية: Ollama وLM Studio وLocalAI وvLLM.",
          "الذكريات تُخزَّن نصًا صريحًا.",
          "رخصة MIT، مجاني.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل تثبيت OwnPilot",
        anchor: "before-you-install",
      },
      {
        label: "ما هو OwnPilot؟",
        anchor: "what-is-ownpilot",
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "ميزات تؤكدها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "مقالات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot تطبيق ويب وأداة سطر أوامر تستضيفهما بنفسك، يمنحان النموذج اللغوي ذاكرة وأدوات ووكلاء مجدولين.",
          },
          {
            type: "plain-terms",
            text: "تستضيفه وتربط نموذجًا محليًا أو سحابيًا، فيدوّن الملاحظات وينفذ المهام ويرد عبر الويب أو Telegram أو WhatsApp.",
          },
        ],
        items: [
          "الصيانة: تغييرات على الفرع الرئيسي في 25 ديسمبر 2026، وأحدث إصدار 0.8.3 في 23 يونيو 2026. لا يلزم تحذير من توقف المشروع.",
          "تغييرات غير مُصدَرة: يسرد [سجل التغييرات](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) كثيرًا منها، وبعضها يكسر التوافق.",
          "الواجهات: ويب وسطر الأوامر `ownpilot`.",
          "صوت محلي: يمكن أن يحل whisper.cpp وPiper محل خدمات الصوت المدفوعة.",
          "قاعدة البيانات: يحفظ PostgreSQL الإعدادات والمفاتيح والمحتوى.",
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى المستودع وسجل التغييرات وبلاغ مفتوح والموقع. لم تشغّل PromptQuorum التطبيق.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OwnPilot",
        content: "**حدّد المصادقة والتشفير والإصدار قبل التشغيل الأول.**",
        items: [
          "الدخول: يضبط [ملف Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) المصادقة على none ما لم تغيّرها ويفتح المنفذ 8080. اضبط مفتاح API أو JWT وكلمة مرور للواجهة قبل أن يصل آخرون إلى الجهاز.",
          "التخزين: استخدم تشفير القرص أو قاعدة البيانات إن وجب تشفير الذكريات والمحادثات أثناء التخزين.",
          "الإصدار: يبني التشغيل السريع من الفرع الرئيسي المتقدم على 0.8.3.",
          "مشكلة معروفة: يصف [بلاغ مفتوح](https://github.com/ownpilot/OwnPilot/issues/122) على 0.8.3 أربعة إخفاقات في أول إعداد عبر Docker. لم نتحقق مما إذا كان الفرع الرئيسي يعالجها.",
          "النماذج المحلية: على الفرع الرئيسي الحالي يذكر [ملف البيئة النموذجي](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) أن العناوين الخاصة أو المحلية تحتاج إلى `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`. ولا يتضمن ملف Compose هذا المتغير.",
        ],
        note: "ما تضيفه هذه الصفحة: التخزين وإعداد الدخول الافتراضي وحالة الإصدارات إلى جانب الميزات.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "ما هو OwnPilot؟",
        content: [
          "**يضع OwnPilot طبقة مساعد بينك وبين النموذج.** يتشارك وكلاء المحادثة ووكلاء Claw طويلو التشغيل والوكلاء المجدولون الأدوات والملفات والذاكرة.",
          "[المستودع](https://github.com/ownpilot/OwnPilot) برخصة MIT. ويصف الموقع النماذج بأنها سحابية أو محلية.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تشغّل OwnPilot بنفسك من مستودع الشيفرة.**",
        ],
        columns: [
          "الخيار",
          "طريقة الحصول",
        ],
        rows: [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول": "انسخ المستودع ثم شغّل `docker compose --profile postgres up -d` وافتح `http://localhost:8080`",
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "0.8.3 (23 يونيو 2026)؛ حُدّث الفرع الرئيسي في 25 ديسمبر 2026",
          },
          {
            "الخيار": "ملاحظات الإصدار",
            "طريقة الحصول": "[v0.8.3 على GitHub](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم نجدها في الموقع بتاريخ 25 ديسمبر 2026",
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني؛ ويحاسب المزودون السحابيون على حدة",
          },
        ],
        note: "للتشغيل من الشيفرة يلزم Node.js 22 أو أحدث وpnpm 10 أو أحدث وPostgreSQL 16 أو أحدث، وتتوفر سكربتات إعداد لأنظمة Linux وmacOS وWindows.",
      },
      features: {
        id: "key-features",
        title: "ميزات تؤكدها المصادر",
        content: [
          "**هذه النقاط من ملف README والوثائق، ولم نختبر أيًّا منها.**",
        ],
        items: [
          "**المزودون.** خدمات سحابية ومجمّعات وواجهات متوافقة مع OpenAI وخوادم محلية تُكتشف تلقائيًا.",
          "**الوكلاء.** لمرة واحدة أو مستمرون أو مجدولون أو تحركهم الأحداث، مع خطوات موافقة.",
          "**الذاكرة.** ذكريات طويلة الأمد مع بحث وإدراج تلقائي في الأوامر.",
          "**الأدوات.** مجموعة مدمجة كبيرة وعميل وخادم MCP وإضافات وأدوات مخصصة.",
          "**تنفيذ الشيفرة.** في حاويات Docker أو على الجهاز المضيف، مع مصفوفة صلاحيات. راجع الصلاحيات قبل ترك الوكلاء يعملون دون إشراف.",
          "**الصوت.** تحويل الكلام إلى نص والعكس، مع خيارات محلية.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وجهة بياناتك تتوقف على النموذج الذي تربطه.** مع خادم محلي تبقى الأوامر عنده، ومع مزود سحابي تُرسل إليه كما يذكر [سجل التغييرات](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md). وترسل Telegram وWhatsApp والبحث على الويب والتطبيقات المتصلة البيانات إلى تلك الخدمات.",
          "ويقول السجل أيضًا إن الوثائق السابقة ادّعت تشفير الذكريات وإخفاء البيانات الشخصية وعزل الإضافات، وهو ما لا يفعله البرنامج. ولا يزال [ملف الأمان](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) يصف ذكريات مشفرة، فاعتمد على README والسجل.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المشروع. لم تفحص PromptQuorum الشيفرة ولا حركة الشبكة.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز",
        ],
        rows: [
          {
            "التطبيق": "[QwenPaw](/ar/power-local-llm/qwenpaw-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأبرز": "مساعد بوكلاء مع بيئة تشغيل محلية ودعم Ollama",
          },
          {
            "التطبيق": "[Hermes Agent](/ar/power-local-llm/hermes-agent-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "وكيل يتعلم، للطرفية والمراسلة",
          },
          {
            "التطبيق": "[Leon AI](/ar/power-local-llm/leon-ai-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "مساعد شخصي قائم على المهارات والصوت",
          },
          {
            "التطبيق": "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)",
            "المنصات": "Windows, macOS, Linux, Web",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأبرز": "مساعد يجيب من مستنداتك",
          },
        ],
        note: "السعر والترخيص والمنصات مأخوذة من مدخل كل أداة في الدليل؛ راجع صفحة المشروع قبل الاختيار.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل OwnPilot مع Ollama؟",
            a: "نعم، يذكر ملف README أن Ollama من الخوادم المحلية التي تُكتشف تلقائيًا على الشبكة المحلية.",
          },
          {
            q: "هل ذكرياتي مشفرة؟",
            a: "لا. يذكر README أن بيانات اعتماد Config Center وحدها مشفرة، وأن الذكريات والمحادثات نص صريح في PostgreSQL.",
          },
          {
            q: "هل يوجد تطبيق سطح مكتب؟",
            a: "لم نجده في ملف README. تستخدم واجهة الويب وسطر الأوامر.",
          },
          {
            q: "هل OwnPilot مجاني؟",
            a: "البرنامج برخصة MIT، أما النماذج السحابية فتُحاسب على حدة.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب OwnPilot من يريد المحادثة والوكلاء والذاكرة في مكان واحد مستضاف ذاتيًا ويستطيع تأمين خادم. اضبط المصادقة أولًا، وشفّر القرص أو قاعدة البيانات، واقرأ التغييرات غير المُصدَرة، وجرّبه دون بيانات خاصة.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع OwnPilot](https://github.com/ownpilot/OwnPilot) — ملف README، اطُّلع عليه في 25 ديسمبر 2026.",
          "[الإصدار v0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — نُشر في 23 يونيو 2026.",
          "[سجل التغييرات](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — تغييرات غير مُصدَرة.",
          "[ملف الأمان](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — عبارة قديمة عن التشفير.",
          "[ملف البيئة النموذجي](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — إعداد النماذج المحلية.",
          "[ملف Compose](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — المصادقة الافتراضية والمنفذ.",
          "[إعداد الصوت المحلي](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — خيارات الصوت المحلية.",
          "[البلاغ 122](https://github.com/ownpilot/OwnPilot/issues/122) — بلاغ مفتوح عن إعداد Docker.",
          "[ownpilot.dev](https://ownpilot.dev) — موقع المشروع.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[مراجعة QwenPaw](/ar/power-local-llm/qwenpaw-review) — وكيل مشابه مستضاف ذاتيًا ببيئة محلية.",
          "[مراجعة Hermes Agent](/ar/power-local-llm/hermes-agent-review) — وكيل بحلقة تعلّم.",
          "[مراجعة Leon AI](/ar/power-local-llm/leon-ai-review) — مساعد قائم على المهارات.",
          "[مراجعة Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) — مساعد لمستنداتك.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OwnPilot 评测：自托管智能体助手与数据存储",
    seoTitle: "OwnPilot 评测：自托管智能体助手与数据存储",
    intro: "[OwnPilot](https://ownpilot.dev) 是需要自行运行的 MIT 许可助手平台：带智能体、记忆、工作流和大量工具，可接本地模型服务器或云服务商。最新发布版 0.8.3 发布于2026年6月23日；主分支仍在开发，2026年12月25日还有提交。本评测依据当天查阅的代码仓库和官网；PromptQuorum 未安装也未测试 OwnPilot。",
    metaDescription: "OwnPilot 评测：带智能体和记忆的自托管助手，支持 Ollama 或云端模型。本文说明安装方法、哪些数据未加密、默认登录设置以及限制与已知问题。",
    twitterDescription: "OwnPilot 评测：带智能体和记忆的自托管助手，支持 Ollama 或云端模型。本文说明安装方法、哪些数据未加密、默认登录设置以及限制与已知问题。",
    audience: "熟悉 Docker 或 Node.js、希望在自己服务器上使用带智能体助手的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot 评测",
    targetKeywords: [
      "ownpilot 评测",
      "ownpilot",
      "ownpilot ollama",
      "自托管 ai 助手",
      "ownpilot docker",
      "ownpilot github",
      "自托管智能体平台",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilot 运行在你的服务器上，可使用 Ollama 或 LM Studio。** **放入数据前请注意：只有保存的凭据会加密。按 [README](https://github.com/ownpilot/OwnPilot) 的说明，记忆和对话以明文存放在数据库中。**",
    quickAnswerTop: {
      zh: {
        question: "OwnPilot 是什么？",
        answer: "一款自托管助手，带聊天、自主智能体、长期记忆、工作流和工具。",
        bullets: [
          "Docker，或 Node.js 22 加 PostgreSQL 16。",
          "本地服务器：Ollama、LM Studio、LocalAI、vLLM。",
          "记忆以明文保存。",
          "MIT 许可证，免费。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer",
      },
      {
        label: "安装 OwnPilot 之前",
        anchor: "before-you-install",
      },
      {
        label: "OwnPilot 是什么？",
        anchor: "what-is-ownpilot",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "来源可证实的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "同类工具与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "资料来源",
        anchor: "sources",
      },
      {
        label: "相关阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot 是一款自托管的网页应用和命令行工具，为语言模型提供记忆、工具和定时智能体。",
          },
          {
            type: "plain-terms",
            text: "自己部署后接入本地或云端模型，它能记笔记、执行任务，并通过网页、Telegram 或 WhatsApp 回复。",
          },
        ],
        items: [
          "维护情况：主分支2026年12月25日有提交；最新发布版 0.8.3 发布于2026年6月23日。无需停更警告。",
          "未发布的改动：[更新日志](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md)列出很多，包括不兼容的改动。",
          "界面：网页和 `ownpilot` 命令行。",
          "本地语音：whisper.cpp 和 Piper 可替代付费语音服务。",
          "数据库：PostgreSQL 保存设置、密钥和内容。",
        ],
        callouts: [
          {
            type: "note",
            text: "依据代码仓库、更新日志、一条未关闭的问题和官网。PromptQuorum 未运行 OwnPilot。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 OwnPilot 之前",
        content: "**首次启动前请确定认证方式、加密方案和所用版本。**",
        items: [
          "登录：除非修改，[Compose 文件](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml)中认证为 none，并开放 8080 端口。在他人能访问这台机器前，请设置 API 密钥或 JWT 以及界面密码。",
          "存储：如需对记忆和聊天做静态加密，请使用磁盘或数据库加密。",
          "版本：快速开始是从主分支构建的，比 0.8.3 更新。",
          "已知问题：一条针对 0.8.3 的[未关闭报告](https://github.com/ownpilot/OwnPilot/issues/122)描述了首次 Docker 部署中的四处失败。主分支是否已修复，我们未核实。",
          "本地模型：按当前主分支的[环境变量示例](https://github.com/ownpilot/OwnPilot/blob/main/.env.example)，私有或回环地址需要 `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`。Compose 文件里没有列出该变量。",
        ],
        note: "本页的补充在于：把存储方式、默认登录设置和版本状态与功能放在一起。",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "OwnPilot 是什么？",
        content: [
          "**OwnPilot 在你和模型之间加了一层助手。** 聊天智能体、长时间运行的 Claw 智能体和定时智能体共享工具、文件和记忆。",
          "[代码仓库](https://github.com/ownpilot/OwnPilot)采用 MIT 许可证。官网称支持云端或本地模型。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**需要从源代码仓库自行部署运行。**",
        ],
        columns: [
          "项目",
          "获取方式",
        ],
        rows: [
          {
            "项目": "安装",
            "获取方式": "克隆仓库，运行 `docker compose --profile postgres up -d`，打开 `http://localhost:8080`",
          },
          {
            "项目": "版本",
            "获取方式": "0.8.3（2026年6月23日）；主分支更新于2026年12月25日",
          },
          {
            "项目": "发布说明",
            "获取方式": "[GitHub 上的 v0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            "项目": "官网",
            "获取方式": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            "项目": "隐私政策",
            "获取方式": "截至2026年12月25日官网未见",
          },
          {
            "项目": "价格",
            "获取方式": "免费；云服务商费用另计",
          },
        ],
        note: "从源码运行需要 Node.js 22 以上、pnpm 10 以上和 PostgreSQL 16 以上；提供 Linux、macOS 和 Windows 的安装脚本。",
      },
      features: {
        id: "key-features",
        title: "来源可证实的功能",
        content: [
          "**以下内容来自 README 和文档，本站未做测试。**",
        ],
        items: [
          "**服务商。** 云服务、聚合服务、兼容 OpenAI 的接口，以及可自动发现的本地服务器。",
          "**智能体。** 单次、持续、定时和事件触发，带审批步骤。",
          "**记忆。** 长期记忆，支持检索并自动注入提示词。",
          "**工具。** 大量内置工具、MCP 客户端与服务器、扩展和自定义工具。",
          "**代码执行。** 在 Docker 容器或宿主机上运行，带权限矩阵。让智能体无人值守运行前请先检查权限。",
          "**语音。** 语音识别与合成，也有本地方案。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**数据去向取决于接入的模型。** 按[更新日志](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md)的说明，使用本地服务器时提示词留在该服务器，使用云服务商时则发送给对方。Telegram、WhatsApp、网页搜索和连接的应用会把数据发给相应服务。",
          "该日志还写道，此前的文档声称记忆加密、个人信息脱敏和插件隔离，但软件并未实现。[安全说明文件](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md)仍描述记忆加密，请以 README 和更新日志为准。",
        ],
        callouts: [
          {
            type: "note",
            text: "以上是项目方的说法。PromptQuorum 未检查代码和网络流量。",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别",
        ],
        rows: [
          {
            "应用": "[QwenPaw](/zh/power-local-llm/qwenpaw-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "带本地运行时并支持 Ollama 的智能体助手",
          },
          {
            "应用": "[Hermes Agent](/zh/power-local-llm/hermes-agent-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向终端和即时通讯、会持续学习的智能体",
          },
          {
            "应用": "[Leon AI](/zh/power-local-llm/leon-ai-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "以技能和语音为核心的个人助手",
          },
          {
            "应用": "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)",
            "平台": "Windows, macOS, Linux, Web",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "基于你自己文档回答问题的助手",
          },
        ],
        note: "价格、许可证和平台信息取自各工具的目录条目，选择前请查看项目页面。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "OwnPilot 支持 Ollama 吗？",
            a: "支持。README 将 Ollama 列为可在本地网络中自动发现的服务器。",
          },
          {
            q: "我的记忆会加密吗？",
            a: "不会。README 说明只有 Config Center 中的凭据加密，记忆和对话以明文存放在 PostgreSQL 中。",
          },
          {
            q: "有桌面应用吗？",
            a: "README 中未见。使用网页界面和命令行。",
          },
          {
            q: "OwnPilot 免费吗？",
            a: "软件采用 MIT 许可证，云端模型另行计费。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "OwnPilot 适合希望把聊天、智能体和记忆放在一处自托管、并能做好服务器防护的用户。请先设置认证，对磁盘或数据库加密，阅读未发布的改动，并先用不含隐私的数据试用。",
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[OwnPilot 仓库](https://github.com/ownpilot/OwnPilot) — README，2026年12月25日查阅。",
          "[v0.8.3 版本](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — 发布于2026年6月23日。",
          "[更新日志](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — 未发布的改动。",
          "[安全说明文件](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — 关于加密的旧表述。",
          "[环境变量示例](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — 本地模型设置。",
          "[Compose 文件](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — 默认认证和端口。",
          "[本地语音配置](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — 本地语音方案。",
          "[Issue 122](https://github.com/ownpilot/OwnPilot/issues/122) — 关于 Docker 部署的未关闭报告。",
          "[ownpilot.dev](https://ownpilot.dev) — 项目官网。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[QwenPaw 评测](/zh/power-local-llm/qwenpaw-review) — 带本地运行时的同类自托管智能体。",
          "[Hermes Agent 评测](/zh/power-local-llm/hermes-agent-review) — 带学习循环的智能体。",
          "[Leon AI 评测](/zh/power-local-llm/leon-ai-review) — 以技能为核心的助手。",
          "[Khoj 评测](/zh/power-local-llm/khoj-ai-second-brain-review) — 面向自有文档的助手。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OwnPilot 리뷰: 직접 운영하는 에이전트 비서",
    seoTitle: "OwnPilot 리뷰: 직접 운영하는 에이전트 비서",
    intro: "[OwnPilot](https://ownpilot.dev)은 직접 운영하는 MIT 라이선스 어시스턴트 플랫폼입니다. 에이전트, 기억, 워크플로, 다양한 도구를 갖추고 로컬 모델 서버나 클라우드 업체에 연결합니다. 최신 릴리스 0.8.3은 2026년 6월 23일에 공개됐고, 개발은 main 브랜치에서 이어져 2026년 12월 25일에도 커밋이 있습니다. 이 리뷰는 같은 날 확인한 저장소와 웹사이트를 근거로 하며, PromptQuorum은 OwnPilot을 설치하거나 시험하지 않았습니다.",
    metaDescription: "OwnPilot 리뷰: 에이전트와 기억을 갖춘 셀프 호스팅 비서로 Ollama와 클라우드를 지원합니다. 설치, 암호화되지 않는 데이터, 로그인 설정, 한계를 정리합니다.",
    twitterDescription: "OwnPilot 리뷰: 에이전트와 기억을 갖춘 셀프 호스팅 비서로 Ollama와 클라우드를 지원합니다. 설치, 암호화되지 않는 데이터, 로그인 설정, 한계를 정리합니다.",
    audience: "Docker나 Node.js에 익숙하고 에이전트 비서를 자기 서버에서 쓰고 싶은 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "ownpilot 리뷰",
    targetKeywords: [
      "ownpilot 리뷰",
      "ownpilot",
      "ownpilot ollama",
      "셀프 호스팅 ai 어시스턴트",
      "ownpilot docker",
      "ownpilot github",
      "셀프 호스팅 에이전트 플랫폼",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OwnPilot은 내 서버에서 실행되며 Ollama나 LM Studio를 쓸 수 있습니다.** **데이터를 넣기 전에 알아 둘 점: 저장된 인증 정보만 암호화됩니다. [README](https://github.com/ownpilot/OwnPilot)에 따르면 기억과 대화는 데이터베이스에 평문으로 저장됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "OwnPilot이란 무엇인가요?",
        answer: "채팅, 자율 에이전트, 장기 기억, 워크플로, 도구를 갖춘 셀프 호스팅 어시스턴트입니다.",
        bullets: [
          "Docker 또는 Node.js 22와 PostgreSQL 16.",
          "로컬 서버: Ollama, LM Studio, LocalAI, vLLM.",
          "기억은 평문으로 저장됩니다.",
          "MIT 라이선스, 무료.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "OwnPilot 설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "OwnPilot란 무엇인가",
        anchor: "what-is-ownpilot",
      },
      {
        label: "다운로드",
        anchor: "get-it",
      },
      {
        label: "출처로 확인한 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "결론",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "OwnPilot은 언어 모델에 기억, 도구, 예약 에이전트를 붙여 주는 셀프 호스팅 웹 애플리케이션이자 명령줄 도구입니다.",
          },
          {
            type: "plain-terms",
            text: "직접 설치하고 로컬이나 클라우드 모델을 연결하면 메모와 작업을 처리하고 웹, Telegram, WhatsApp으로 답합니다.",
          },
        ],
        items: [
          "유지보수: main 브랜치에 2026년 12월 25일 커밋, 최신 릴리스 0.8.3은 2026년 6월 23일. 방치 경고는 필요하지 않습니다.",
          "미출시 변경: [변경 기록](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md)에 호환성을 깨는 것을 포함해 많이 올라 있습니다.",
          "인터페이스: 웹 화면과 `ownpilot` 명령줄.",
          "로컬 음성: whisper.cpp와 Piper로 유료 음성 서비스를 대체할 수 있습니다.",
          "데이터베이스: PostgreSQL에 설정, 키, 콘텐츠를 저장합니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 변경 기록, 미해결 이슈 1건, 웹사이트를 근거로 합니다. PromptQuorum은 실행하지 않았습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OwnPilot 설치 전 확인",
        content: "**처음 실행하기 전에 인증, 암호화, 사용할 버전을 정하세요.**",
        items: [
          "로그인: [Compose 파일](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml)은 바꾸지 않으면 인증이 none이며 8080 포트를 엽니다. 다른 사람이 접속할 수 있기 전에 API 키나 JWT와 화면 비밀번호를 설정하세요.",
          "저장: 기억과 대화를 저장 상태에서 암호화해야 한다면 디스크나 데이터베이스 암호화를 쓰세요.",
          "버전: 빠른 시작은 main 브랜치에서 빌드하므로 0.8.3보다 앞서 있습니다.",
          "알려진 문제: 0.8.3에 대한 [미해결 보고](https://github.com/ownpilot/OwnPilot/issues/122)는 첫 Docker 설치에서 네 가지 실패를 설명합니다. main에서 고쳐졌는지는 확인하지 않았습니다.",
          "로컬 모델: 현재 main의 [환경 변수 예시](https://github.com/ownpilot/OwnPilot/blob/main/.env.example)에 따르면 사설 또는 루프백 주소에는 `OWNPILOT_ALLOW_LOCAL_LLM_URL=true`가 필요합니다. Compose 파일에는 이 변수가 없습니다.",
        ],
        note: "국내에서는 개인정보 보관 방식이 문제될 수 있으니, 기억이 평문으로 남는다는 점부터 확인하세요.",
      },
      overview: {
        id: "what-is-ownpilot",
        title: "OwnPilot란 무엇인가",
        content: [
          "**OwnPilot은 사용자와 모델 사이에 어시스턴트 계층을 둡니다.** 채팅 에이전트, 장시간 실행되는 Claw 에이전트, 예약 에이전트가 도구, 파일, 기억을 함께 씁니다.",
          "[저장소](https://github.com/ownpilot/OwnPilot)는 MIT 라이선스입니다. 웹사이트는 클라우드 또는 로컬 모델이라고 설명합니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**소스 저장소에서 직접 운영합니다.**",
        ],
        columns: [
          "항목",
          "확인 방법",
        ],
        rows: [
          {
            "항목": "설치",
            "확인 방법": "저장소를 복제하고 `docker compose --profile postgres up -d` 실행 후 `http://localhost:8080` 열기",
          },
          {
            "항목": "버전",
            "확인 방법": "0.8.3(2026년 6월 23일), main은 2026년 12월 25일 갱신",
          },
          {
            "항목": "릴리스 노트",
            "확인 방법": "[GitHub의 v0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3)",
          },
          {
            "항목": "웹사이트",
            "확인 방법": "[ownpilot.dev](https://ownpilot.dev)",
          },
          {
            "항목": "소스 코드",
            "확인 방법": "[GitHub](https://github.com/ownpilot/OwnPilot)",
          },
          {
            "항목": "개인정보 처리방침",
            "확인 방법": "2026년 12월 25일 기준 웹사이트에서 찾지 못함",
          },
          {
            "항목": "가격",
            "확인 방법": "무료, 클라우드 업체 요금은 별도",
          },
        ],
        note: "소스에서 실행하려면 Node.js 22 이상, pnpm 10 이상, PostgreSQL 16 이상이 필요합니다. Linux, macOS, Windows용 설치 스크립트가 있습니다.",
      },
      features: {
        id: "key-features",
        title: "출처로 확인한 기능",
        content: [
          "**아래 내용은 README와 문서에서 가져온 것이며 시험하지 않았습니다.**",
        ],
        items: [
          "**업체.** 클라우드, 통합 서비스, OpenAI 호환 엔드포인트, 자동 감지되는 로컬 서버.",
          "**에이전트.** 일회성, 지속, 예약, 이벤트 기반이며 승인 단계가 있습니다.",
          "**기억.** 검색과 프롬프트 자동 삽입을 지원하는 장기 기억.",
          "**도구.** 많은 내장 도구, MCP 클라이언트와 서버, 확장 기능과 사용자 도구.",
          "**코드 실행.** Docker 컨테이너나 호스트에서 실행하며 권한 설정이 있습니다. 에이전트를 감독 없이 돌리기 전에 권한을 확인하세요.",
          "**음성.** 음성 인식과 합성, 로컬 방식도 있습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**데이터가 어디로 가는지는 연결한 모델에 달려 있습니다.** [변경 기록](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md)에 따르면 로컬 서버를 쓰면 프롬프트가 그 서버에 머물고, 클라우드 업체를 쓰면 그쪽으로 전송됩니다. Telegram, WhatsApp, 웹 검색, 연결된 앱은 해당 서비스로 데이터를 보냅니다.",
          "같은 기록은 이전 문서가 기억 암호화, 개인정보 가림, 플러그인 격리를 내세웠지만 소프트웨어가 실제로는 하지 않는다고 밝힙니다. [보안 문서](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md)에는 아직 암호화된 기억이라는 설명이 남아 있으니 README와 변경 기록을 기준으로 하세요.",
        ],
        callouts: [
          {
            type: "note",
            text: "프로젝트 측의 설명입니다. PromptQuorum은 코드와 네트워크 트래픽을 살펴보지 않았습니다.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이",
        ],
        rows: [
          {
            "앱": "[QwenPaw](/ko/power-local-llm/qwenpaw-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬 런타임과 Ollama를 지원하는 에이전트 비서",
          },
          {
            "앱": "[Hermes Agent](/ko/power-local-llm/hermes-agent-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "터미널과 메신저용 학습형 에이전트",
          },
          {
            "앱": "[Leon AI](/ko/power-local-llm/leon-ai-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "스킬과 음성 중심의 개인 비서",
          },
          {
            "앱": "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)",
            "플랫폼": "Windows, macOS, Linux, Web",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "내 문서를 바탕으로 답하는 비서",
          },
        ],
        note: "가격, 라이선스, 플랫폼은 디렉터리의 각 도구 항목을 따릅니다. 고르기 전에 프로젝트 페이지를 확인하세요.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "OwnPilot은 Ollama를 지원하나요?",
            a: "네. README는 로컬 네트워크에서 자동 감지하는 서버로 Ollama를 안내합니다.",
          },
          {
            q: "기억은 암호화되나요?",
            a: "아니요. README에 따르면 Config Center의 인증 정보만 암호화되며 기억과 대화는 PostgreSQL에 평문으로 저장됩니다.",
          },
          {
            q: "데스크톱 앱이 있나요?",
            a: "README에서 찾지 못했습니다. 웹 화면과 명령줄을 씁니다.",
          },
          {
            q: "무료인가요?",
            a: "소프트웨어는 MIT 라이선스입니다. 클라우드 모델 요금은 별도입니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "OwnPilot은 채팅, 에이전트, 기억을 한곳에서 직접 호스팅하고 싶고 서버를 보호할 수 있는 사용자에게 맞습니다. 먼저 인증을 설정하고, 디스크나 데이터베이스를 암호화하고, 미출시 변경을 읽은 뒤 개인 데이터 없이 시험하세요.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[OwnPilot 저장소](https://github.com/ownpilot/OwnPilot) — README, 2026년 12월 25일 확인.",
          "[릴리스 v0.8.3](https://github.com/ownpilot/OwnPilot/releases/tag/v0.8.3) — 2026년 6월 23일 공개.",
          "[변경 기록](https://github.com/ownpilot/OwnPilot/blob/main/CHANGELOG.md) — 미출시 변경.",
          "[보안 문서](https://github.com/ownpilot/OwnPilot/blob/main/SECURITY.md) — 암호화에 관한 옛 설명.",
          "[환경 변수 예시](https://github.com/ownpilot/OwnPilot/blob/main/.env.example) — 로컬 모델 설정.",
          "[Compose 파일](https://github.com/ownpilot/OwnPilot/blob/main/docker-compose.yml) — 기본 인증과 포트.",
          "[로컬 음성 설정](https://github.com/ownpilot/OwnPilot/blob/main/docs/LOCAL_AUDIO.md) — 로컬 음성 방식.",
          "[이슈 122](https://github.com/ownpilot/OwnPilot/issues/122) — Docker 설치 미해결 보고.",
          "[ownpilot.dev](https://ownpilot.dev) — 프로젝트 웹사이트.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[QwenPaw 리뷰](/ko/power-local-llm/qwenpaw-review) — 로컬 런타임을 갖춘 비슷한 셀프 호스팅 에이전트.",
          "[Hermes Agent 리뷰](/ko/power-local-llm/hermes-agent-review) — 학습 루프가 있는 에이전트.",
          "[Leon AI 리뷰](/ko/power-local-llm/leon-ai-review) — 스킬 기반 비서.",
          "[Khoj 리뷰](/ko/power-local-llm/khoj-ai-second-brain-review) — 내 문서용 비서.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
