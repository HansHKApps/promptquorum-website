// Stella Review: open-source legal workspace (stella labs, s.r.o.)
// Slug: stella-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/stella/stella (README, docs/self-hosting.md, docs/releases.md,
// apps/desktop/README.md, source at tag v0.9.140), stll.app (privacy, terms, imprint). Fact file: docs/name-search-facts/stella.md.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "RAG & Document Chat",
    title: "Stella Review: Open-Source Legal AI on Your Own Model",
    seoTitle: "Stella Review: Open-Source Legal AI on Your Own Model",
    intro: "Stella is an open-source legal workspace for matters, documents, review and an AI agent, made by stella labs, s.r.o. in Ostrava, Czech Republic. Its standout: you can [host it yourself](https://github.com/stella/stella/blob/main/docs/self-hosting.md) and point its AI at your own model server. This review uses the repository, the self-hosting guide and the legal pages at [stll.app](https://stll.app), read on 1 January 2027.",
    metaDescription: "Stella review: open-source legal workspace with matters, a Word editor and tabular review, and AI that can run on your own model server. Setup and limits.",
    twitterDescription: "Stella is an open-source legal workspace whose AI can run on your own OpenAI-compatible model server. Setup, hardware, data flow and limits.",
    audience: "Lawyers, legal operations staff and self-hosters who want to know what Stella needs to run, what a local model can and cannot do in it, and what leaves their machine.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Stella review",
    targetKeywords: [
      "stella legal workspace",
      "stll.app review",
      "stella self-hosting",
      "open source legal ai workspace",
      "stella ollama",
      "local llm legal documents"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella is an open-source legal workspace whose AI can run on your own OpenAI-compatible model server, with matters, a Word editor, tabular review and an agent in one place.** **One limit to check first: per its [v0.10.1 source code](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts), a PDF attached directly to a chat is refused when the model is on that server.**",
    quickAnswerTop: {
      en: {
        question: "Is Stella free, and can it use a local model?",
        answer: "The code is free under Apache-2.0, and the [self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md) says an organization can run Stella’s AI on its own OpenAI-compatible server. You pay for the machines; no price list is published for the hosted service.",
        bullets: [
          "You enter the API address, the model ids, each context window and whether the model calls tools.",
          "You choose and run the model yourself; a private address such as a server on your own network must be allowed by the operator.",
          "The desktop app can also transcribe dictation on your computer."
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
        label: "Before You Install Stella",
        anchor: "before-you-install"
      },
      {
        label: "What Is Stella?",
        anchor: "what-is-stella"
      },
      {
        label: "Getting Started and Downloads",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Your Own Stella Server",
        anchor: "setup"
      },
      {
        label: "Using Your Own Model Server",
        anchor: "own-model-server"
      },
      {
        label: "Hardware Requirements and Services",
        anchor: "requirements"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Stella vs Return Editor, Kotaemon and Others",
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
            text: "Stella is a self-hostable, open-source web workspace for legal matters and documents with an AI agent."
          },
          {
            type: "plain-terms",
            text: "It is software a legal team runs on its own servers to keep files, review documents and ask an assistant about them."
          }
        ],
        items: [
          "Version 0.10.1 was released on 1 January 2027.",
          "Licence: Apache-2.0. The name, logo and icons are not covered: a changed version you publish or offer to others needs its own.",
          "The project calls itself beta, and its terms say the service may contain defects, change or be discontinued.",
          "No price list is published; the terms say parts may be free, usage-based or paid."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Stella. Statements about behaviour come from the project’s documents and source code."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Stella",
        content: "**Stella is a full server application with a database and several services, not a single download.**",
        items: [
          "Chat attachments behave differently on your own model server (see below).",
          "Known limit: a model server on your own network stays blocked until the operator lists its address in the server settings.",
          "Be careful: the project says it does not give legal advice and that AI output can be wrong, so check every answer against the source document.",
          "Alternatives: [Return Editor](/power-local-llm/return-editor-review), [Kotaemon](/power-local-llm/kotaemon-review), [Onyx](/power-local-llm/onyx-review) or [Open Notebook](/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "What Is Stella?",
        content: [
          "**Stella puts client matters, documents, a Word (.docx) editor, document review and an AI agent into one web workspace.** The [repository](https://github.com/stella/stella) is published by stella labs.",
          "It is not the [Atari 2600 emulator called Stella](https://github.com/stella-emu/stella), which is a different project."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Getting Started and Downloads",
        content: [
          "**For your own infrastructure you need a terminal and Docker; the desktop installers are companions to a running Stella server.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Self-hosted server",
            "How to get it": "[Self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md), Compose file and web app built from source"
          },
          {
            Option: "Desktop app, macOS",
            "How to get it": "[Universal .dmg](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            Option: "Desktop app, Windows",
            "How to get it": "[x64 installer](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64 installer](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            Option: "Hosted preview",
            "How to get it": "[my.stll.app](https://my.stll.app)"
          },
          {
            Option: "Website",
            "How to get it": "[stll.app](https://stll.app)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "Current release: 0.10.1 ([release page](https://github.com/stella/stella/releases/tag/v0.10.1), 1 January 2027). The [desktop README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) describes an app that opens Office documents from Stella in your local programs and saves edits back, keeps a clipboard history on your device, and offers dictation and transcription of recordings."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Your Own Stella Server",
        content: [
          "**This order follows the [self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md).**"
        ],
        numberedItems: [
          "Install Bun, Git and Docker, then clone the repository and run `bun install`.",
          "Start PostgreSQL 18 or newer, a Redis-compatible service and RustFS; the production Compose file does not start these three.",
          "Copy `deploy/selfhost/.env.example` to `deploy/selfhost/.env`, fill in your service addresses and generate your own secrets.",
          "Copy the API image digest from the release manifest into `STELLA_API_IMAGE`, then run `bun run selfhost:doctor`.",
          "Run the database migration, then start the services with Docker Compose.",
          "Build and run the web app separately, with your own public addresses.",
          "Create the first account with the setup token, then remove `SELFHOST_BOOTSTRAP_TOKEN`.",
          "Add your model server under Settings, AI, Models and providers, OpenAI-compatible server."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "Using Your Own Model Server",
        content: [
          "**Set it up under Settings, AI, Models and providers, OpenAI-compatible server: the address ends in `/v1`.** Stella checks it by asking the server for its model list and refuses a model id the server does not list."
        ],
        items: [
          "By default the server must be reachable over HTTPS at a public address. A server on your own network or the same machine works only if the operator adds it to `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.",
          "The [capability file](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) marks PDF input as unsupported for this route, and the [chat check](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) refuses an attached PDF with \"This model cannot read one of the attached documents\". Word, Excel, plain-text, CSV and Markdown files are [turned into text first](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts), so this check does not stop them.",
          "Images are passed through; a model without vision rejects them.",
          "Tool calling is whatever you declare for each model, so pick a model that handles tools well if you want the agent."
        ],
        callouts: [
          {
            type: "note",
            text: "This comes from the code of the v0.10.1 tag. It concerns files attached directly to a chat; it says nothing about how the agent reads documents already stored in a matter."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware Requirements and Services",
        content: [
          "**The self-hosting guide lists the services below, in addition to the model server.**"
        ],
        columns: [
          "Component",
          "Requirement"
        ],
        rows: [
          {
            Component: "Database",
            Requirement: "PostgreSQL 18 or newer"
          },
          {
            Component: "Queue and cache",
            Requirement: "Redis or Valkey"
          },
          {
            Component: "File storage",
            Requirement: "RustFS"
          },
          {
            Component: "Document conversion",
            Requirement: "Gotenberg (in the Compose file)"
          },
          {
            Component: "Memory",
            Requirement: "2 GB RAM minimum"
          },
          {
            Component: "Web app",
            Requirement: "Separate server process"
          }
        ],
        note: "The 2 GB figure is the guide’s minimum for Stella; it does not cover the memory your language model needs."
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The README and the desktop app description list these features.**"
        ],
        items: [
          "**Tabular Review.** Answers extracted from a set of documents into a table tied to a matter.",
          "**Agent with approvals.** Chat over matters, files and business registries, with source previews.",
          "**Legal sources.** Case-law tools and typed clients for company registries such as Companies House and SEC EDGAR.",
          "**Anonymization.** A separate component for removing identifying details before text reaches a model.",
          "**MCP server and CLI.** Other tools can reach matters and documents."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**Typical jobs the project describes:**"
        ],
        items: [
          "Due diligence: run a Tabular Review over a document set and check each answer against its source.",
          "Matter chat: ask the agent about files in a matter and approve the actions it proposes.",
          "Word work: open a document from Stella in your local Office app through the desktop app and save the edits back."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**Points the project’s documents warn about or that are easy to miss:**"
        ],
        items: [
          "Expecting real AI in a local development run: `bun run dev` uses mock AI until you set provider keys and `USE_MOCK_AI=\"false\"`.",
          "Assuming Docker Compose brings the whole stack: the database, Redis or Valkey and RustFS are yours to run.",
          "Leaving Redis free to evict keys: the guide asks for `maxmemory-policy noeviction`.",
          "Skipping `DB_LOAD_GATE_EBS_SIGNAL=disabled` on a self-hosted database: the migration stops before connecting.",
          "Keeping RustFS’s default credentials; the guide says never to use them.",
          "Forgetting desktop updates: the [release documentation](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md) says the server refuses a desktop build once a newer one has been out for 30 days."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**On your own server, the data stays in the database and storage you run, and prompts go to the AI provider you configure.** With the hosted service, the [privacy policy](https://stll.app/privacy/) names AWS in Frankfurt for storage, PostHog in the EU for product analytics and Polar for payments.",
          "In the desktop app, dictation runs on your computer after a speech model download, or in the cloud. In the cloud setting, audio is sent to Stella and on to the model provider; AI text cleanup can also send your text to the cloud. Choose the local setting for client material. Organizations can block cloud dictation through a [managed setting](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "The desktop app also has an optional activity timeline, a beta feature that records app names and, if allowed, window titles and documents; organizations can [turn it off](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). The policy also describes an optional Chrome extension that lets Stella chat read and operate one browser tab you connect."
        ],
        callouts: [
          {
            type: "note",
            text: "Using your own model server does not by itself make a setup compliant with professional secrecy or data protection rules. This is not legal advice."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella vs Return Editor, Kotaemon and Others",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Licence / price",
          "Key difference"
        ],
        rows: [
          {
            App: "[Return Editor](/power-local-llm/return-editor-review)",
            Platforms: "Mac, Windows",
            "Licence / price": "Closed source / freemium",
            "Key difference": "Desktop contract editor with a bundled local model"
          },
          {
            App: "[Kotaemon](/power-local-llm/kotaemon-review)",
            Platforms: "Windows, Mac, Linux",
            "Licence / price": "Apache-2.0 / free",
            "Key difference": "Document chat with citations"
          },
          {
            App: "[Onyx](/power-local-llm/onyx-review)",
            Platforms: "Web, Linux",
            "Licence / price": "MIT core / freemium",
            "Key difference": "Team search and chat across company sources"
          },
          {
            App: "[Open Notebook](/power-local-llm/open-notebook-review)",
            Platforms: "Windows, Mac, Linux (Docker)",
            "Licence / price": "MIT / free",
            "Key difference": "Research notebooks over your own sources"
          }
        ],
        note: "Last updates: Return Editor 3 November 2026, Onyx 1 January 2027, Open Notebook 29 December 2026. [Kotaemon’s main branch](https://github.com/Cinnamon/kotaemon/commits/main) has had no commit since 30 May 2026, so it may be unmaintained; check before relying on it."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Stella free?",
            a: "The source code is free under Apache-2.0 for you to host. The terms of the hosted service say parts may be free, in beta, usage-based or paid."
          },
          {
            q: "Which AI model does Stella use?",
            a: "On the own-server route, the models you list from your server. Stella does not bring one for that route; other AI providers can be set up in the settings."
          },
          {
            q: "Do I need an AI key to start Stella?",
            a: "The README says the first login after its one-click Railway deployment needs neither an email provider nor an AI key; AI features need a provider you add."
          },
          {
            q: "Which languages of law does it cover?",
            a: "The registry clients and case-law tools are built per country, so check your jurisdiction in the repository before relying on it."
          },
          {
            q: "Does the desktop app work without a server?",
            a: "No. It connects to the hosted service or to a self-hosted instance that you approve in the app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Stella is worth a look for legal teams that can host it and want their own model behind the agent: the project is Apache-licensed and very actively developed. It is beta software with a sizeable service stack, so try the model-server route above with your own files first. It suits a team with someone who runs servers; a single lawyer who wants a local tool without administration is better served by a desktop app."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Stella repository and README](https://github.com/stella/stella), read 1 January 2027.",
          "[Release v0.10.1](https://github.com/stella/stella/releases/tag/v0.10.1), 1 January 2027.",
          "[Self-hosting guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md) and [release documentation](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[Capability declarations at v0.10.1](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) and [chat attachment check](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[Desktop app README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) and [managed deployment](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[Privacy policy](https://stll.app/privacy/), [terms](https://stll.app/terms/) and [imprint](https://stll.app/imprint/).",
          "[Stella Atari emulator](https://github.com/stella-emu/stella), a different project."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Return Editor Review](/power-local-llm/return-editor-review) — a desktop contract editor with local AI.",
          "[Kotaemon Review](/power-local-llm/kotaemon-review) — self-hosted document chat.",
          "[Onyx Review](/power-local-llm/onyx-review) — team search and chat.",
          "[Open Notebook Review](/power-local-llm/open-notebook-review) — research notebooks.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    originalSource: "https://stll.app",
    nugget: {
      angle: "open-source legal workspace whose AI can run on your own model server",
      fact: "The self-hosting guide says an organization can run Stella’s AI on its own OpenAI-compatible server.",
      sourceUrl: "https://github.com/stella/stella/blob/main/docs/self-hosting.md",
      readDate: "2027-01-01"
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Stella Review: Open-Source Legal AI on Your Own Model",
      description: "Stella review: open-source legal workspace with matters, a Word editor and tabular review, and AI that can run on your own model server. Setup and limits.",
      url: "https://www.promptquorum.com/power-local-llm/stella-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Stella"
        },
        {
          "@type": "Thing",
          name: "Legal workspace software"
        },
        {
          "@type": "Thing",
          name: "Self-hosting"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/stella-review"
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
          name: "Stella Review",
          item: "https://www.promptquorum.com/power-local-llm/stella-review"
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
    title: "Stella Rezension: Juristen-KI mit eigenem Modell",
    seoTitle: "Stella Rezension: Juristen-KI mit eigenem Modell",
    intro: "Stella ist ein quelloffener Arbeitsplatz für Mandate, Dokumente, Prüfung und einen KI-Agenten von stella labs, s.r.o. aus Ostrava in Tschechien. Die Stärke: Sie können ihn [selbst hosten](https://github.com/stella/stella/blob/main/docs/self-hosting.md) und seine KI auf Ihren eigenen Modellserver richten. Diese Rezension stützt sich auf das Repository, die Anleitung zum Selbsthosten und die Rechtsseiten auf [stll.app](https://stll.app), gelesen am 1. Januar 2027.",
    metaDescription: "Stella Rezension: quelloffener Arbeitsplatz für Juristen mit Mandaten, Word-Editor und Tabellenprüfung; die KI kann auf Ihrem eigenen Modellserver laufen.",
    twitterDescription: "Stella ist ein quelloffener Arbeitsplatz für Juristen, dessen KI auf Ihrem eigenen Modellserver laufen kann. Einrichtung, Hardware, Datenfluss und Grenzen.",
    audience: "Anwältinnen und Anwälte, Legal-Operations-Teams und Selbsthoster, die wissen wollen, was Stella zum Betrieb braucht, was ein lokales Modell darin kann und was den Rechner verlässt.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Stella Test",
    targetKeywords: [
      "stella legal workspace",
      "stll.app erfahrungen",
      "stella selbst hosten",
      "open source legal ki",
      "stella ollama",
      "lokale ki für anwälte"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella ist ein quelloffener Arbeitsplatz für Juristen, dessen KI auf Ihrem eigenen OpenAI-kompatiblen Modellserver laufen kann, mit Mandaten, Word-Editor, Tabellenprüfung und Agent an einem Ort.** **Eine Grenze sollten Sie zuerst prüfen: Laut [Quellcode von v0.10.1](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) wird eine direkt an den Chat angehängte PDF-Datei abgelehnt, wenn das Modell auf diesem Server liegt.**",
    quickAnswerTop: {
      de: {
        question: "Ist Stella kostenlos und kann es ein lokales Modell nutzen?",
        answer: "Der Code ist unter Apache-2.0 kostenlos, und laut [Anleitung zum Selbsthosten](https://github.com/stella/stella/blob/main/docs/self-hosting.md) kann eine Organisation die KI von Stella auf ihrem eigenen OpenAI-kompatiblen Server betreiben. Die Rechner bezahlen Sie selbst; für den gehosteten Dienst ist keine Preisliste veröffentlicht.",
        bullets: [
          "Sie geben die API-Adresse, die Modell-IDs, je das Kontextfenster und an, ob das Modell Tools aufruft.",
          "Das Modell wählen und betreiben Sie selbst; eine private Adresse, etwa ein Server im eigenen Netz, muss der Betreiber freigeben.",
          "Die Desktop-App kann Diktate auch auf Ihrem Rechner transkribieren."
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
        label: "Vor der Installation von Stella",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Stella?",
        anchor: "what-is-stella"
      },
      {
        label: "Erste Schritte und Downloads",
        anchor: "get-it"
      },
      {
        label: "So richten Sie den eigenen Stella-Server ein",
        anchor: "setup"
      },
      {
        label: "Den eigenen Modellserver nutzen",
        anchor: "own-model-server"
      },
      {
        label: "Hardware-Anforderungen und Dienste",
        anchor: "requirements"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Stella im Vergleich mit Return Editor, Kotaemon und anderen",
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
            text: "Stella ist ein selbst hostbarer, quelloffener Web-Arbeitsplatz für juristische Mandate und Dokumente mit KI-Agent."
          },
          {
            type: "plain-terms",
            text: "Ein Rechtsteam betreibt die Software auf eigenen Servern, um Akten zu führen, Dokumente zu prüfen und einen Assistenten dazu zu befragen."
          }
        ],
        items: [
          "Version 0.10.1 erschien am 1. Januar 2027.",
          "Lizenz: Apache-2.0. Name, Logo und Symbole sind nicht abgedeckt: Eine veränderte Version, die Sie veröffentlichen oder anderen anbieten, braucht eigene.",
          "Das Projekt bezeichnet sich als Beta; laut Nutzungsbedingungen kann der Dienst Fehler enthalten, sich ändern oder eingestellt werden.",
          "Eine Preisliste ist nicht veröffentlicht; laut Bedingungen können Teile kostenlos, nutzungsabhängig oder kostenpflichtig sein."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Stella nicht selbst praktisch ausprobiert. Aussagen zum Verhalten stammen aus Dokumenten und Quellcode des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Stella",
        content: "**Stella ist eine vollständige Serveranwendung mit Datenbank und mehreren Diensten, kein einzelner Download.**",
        items: [
          "Chat-Anhänge verhalten sich auf dem eigenen Modellserver anders (siehe unten).",
          "Bekannte Grenze: Ein Modellserver im eigenen Netz bleibt gesperrt, bis der Betreiber seine Adresse in den Servereinstellungen einträgt.",
          "Vorsicht: Laut Projekt gibt es keine Rechtsberatung, und KI-Ausgaben können falsch sein; prüfen Sie jede Antwort am Quelldokument.",
          "Alternativen: [Return Editor](/de/power-local-llm/return-editor-review), [Kotaemon](/de/power-local-llm/kotaemon-review), [Onyx](/de/power-local-llm/onyx-review) oder [Open Notebook](/de/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "Was ist Stella?",
        content: [
          "**Stella vereint Mandate, Dokumente, einen Word-Editor (.docx), Dokumentprüfung und einen KI-Agenten in einem Web-Arbeitsplatz.** Das [Repository](https://github.com/stella/stella) wird von stella labs veröffentlicht.",
          "Es ist nicht der [Atari-2600-Emulator namens Stella](https://github.com/stella-emu/stella), ein anderes Projekt."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Erste Schritte und Downloads",
        content: [
          "**Für die eigene Infrastruktur brauchen Sie ein Terminal und Docker; die Desktop-Installer sind Begleiter zu einem laufenden Stella-Server.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Eigener Server",
            "So erhalten Sie es": "[Anleitung](https://github.com/stella/stella/blob/main/docs/self-hosting.md), Compose-Datei und selbst gebaute Web-App"
          },
          {
            Option: "Desktop-App, macOS",
            "So erhalten Sie es": "[Universal-.dmg](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            Option: "Desktop-App, Windows",
            "So erhalten Sie es": "[x64-Installer](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64-Installer](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            Option: "Gehostete Vorschau",
            "So erhalten Sie es": "[my.stll.app](https://my.stll.app)"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[stll.app](https://stll.app)"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "Aktuelle Version: 0.10.1 ([Release-Seite](https://github.com/stella/stella/releases/tag/v0.10.1), 1. Januar 2027). Laut [Desktop-README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) öffnet die App Office-Dokumente aus Stella in Ihren lokalen Programmen, speichert Änderungen zurück, führt einen Zwischenablage-Verlauf auf Ihrem Gerät und bietet Diktat und Transkription von Aufnahmen."
      },
      setup: {
        id: "setup",
        title: "So richten Sie den eigenen Stella-Server ein",
        content: [
          "**Die Reihenfolge folgt der [Anleitung zum Selbsthosten](https://github.com/stella/stella/blob/main/docs/self-hosting.md).**"
        ],
        numberedItems: [
          "Installieren Sie Bun, Git und Docker, klonen Sie das Repository und führen Sie `bun install` aus.",
          "Starten Sie PostgreSQL 18 oder neuer, einen Redis-kompatiblen Dienst und RustFS; die Compose-Datei für den Betrieb startet diese drei nicht.",
          "Kopieren Sie `deploy/selfhost/.env.example` nach `deploy/selfhost/.env`, tragen Sie Ihre Dienstadressen ein und erzeugen Sie eigene Geheimnisse.",
          "Übernehmen Sie den Digest des API-Images aus dem Release-Manifest in `STELLA_API_IMAGE` und führen Sie `bun run selfhost:doctor` aus.",
          "Führen Sie die Datenbankmigration aus und starten Sie die Dienste mit Docker Compose.",
          "Bauen und starten Sie die Web-App separat, mit Ihren eigenen öffentlichen Adressen.",
          "Legen Sie das erste Konto mit dem Einrichtungstoken an und entfernen Sie danach `SELFHOST_BOOTSTRAP_TOKEN`.",
          "Fügen Sie Ihren Modellserver unter Einstellungen, KI, Modelle und Anbieter, OpenAI-kompatibler Server hinzu."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "Den eigenen Modellserver nutzen",
        content: [
          "**Die Einrichtung erfolgt unter Einstellungen, KI, Modelle und Anbieter, OpenAI-kompatibler Server; die Adresse endet auf `/v1`.** Stella prüft sie, indem es die Modellliste abfragt, und lehnt Modell-IDs ab, die der Server nicht aufführt."
        ],
        items: [
          "Standardmäßig muss der Server per HTTPS unter einer öffentlichen Adresse erreichbar sein. Ein Server im eigenen Netz oder auf demselben Rechner funktioniert nur, wenn der Betreiber ihn in `OPENAI_COMPATIBLE_PRIVATE_ORIGINS` einträgt.",
          "Die [Fähigkeitsdatei](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) führt PDF-Eingabe für diesen Weg als nicht unterstützt, und die [Chat-Prüfung](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) lehnt ein angehängtes PDF mit der Meldung \"This model cannot read one of the attached documents\" ab. Word-, Excel-, Text-, CSV- und Markdown-Dateien werden [vorher in Text umgewandelt](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts), diese Prüfung hält sie also nicht auf.",
          "Bilder werden durchgereicht; ein Modell ohne Bildverständnis lehnt sie ab.",
          "Der Tool-Aufruf gilt so, wie Sie ihn je Modell angeben; für den Agenten sollten Sie ein Modell wählen, das Tools gut beherrscht."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Angaben stammen aus dem Code zum Tag v0.10.1. Sie betreffen direkt im Chat angehängte Dateien und sagen nichts darüber, wie der Agent bereits im Mandat gespeicherte Dokumente liest."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware-Anforderungen und Dienste",
        content: [
          "**Die Anleitung nennt neben dem Modellserver die folgenden Dienste.**"
        ],
        columns: [
          "Komponente",
          "Anforderung"
        ],
        rows: [
          {
            Komponente: "Datenbank",
            Anforderung: "PostgreSQL 18 oder neuer"
          },
          {
            Komponente: "Warteschlange und Cache",
            Anforderung: "Redis oder Valkey"
          },
          {
            Komponente: "Dateispeicher",
            Anforderung: "RustFS"
          },
          {
            Komponente: "Dokumentkonvertierung",
            Anforderung: "Gotenberg (in der Compose-Datei)"
          },
          {
            Komponente: "Arbeitsspeicher",
            Anforderung: "mindestens 2 GB RAM"
          },
          {
            Komponente: "Web-App",
            Anforderung: "eigener Serverprozess"
          }
        ],
        note: "Die 2 GB sind das Minimum der Anleitung für Stella; der Speicher für Ihr Sprachmodell kommt hinzu."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**README und Beschreibung der Desktop-App nennen diese Funktionen.**"
        ],
        items: [
          "**Tabellenprüfung.** Antworten aus einem Dokumentenbestand in einer Tabelle zum Mandat.",
          "**Agent mit Freigaben.** Chat über Mandate, Dateien und Unternehmensregister mit Quellenvorschau.",
          "**Rechtsquellen.** Werkzeuge für Rechtsprechung und Clients für Register wie Companies House und SEC EDGAR.",
          "**Anonymisierung.** Eine eigene Komponente, die identifizierende Angaben entfernt, bevor Text ein Modell erreicht.",
          "**MCP-Server und CLI.** Andere Werkzeuge können auf Mandate und Dokumente zugreifen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Typische Aufgaben, die das Projekt beschreibt:**"
        ],
        items: [
          "Due Diligence: eine Tabellenprüfung über einen Dokumentenbestand laufen lassen und jede Antwort an der Quelle prüfen.",
          "Mandats-Chat: den Agenten zu Dateien eines Mandats befragen und seine vorgeschlagenen Aktionen freigeben.",
          "Arbeit in Word: ein Dokument über die Desktop-App im lokalen Office öffnen und die Änderungen zurückspeichern."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Punkte, vor denen die Projektdokumente warnen oder die man leicht übersieht:**"
        ],
        items: [
          "Echte KI im lokalen Entwicklungslauf erwarten: `bun run dev` nutzt Mock-KI, bis Sie Anbieterschlüssel und `USE_MOCK_AI=\"false\"` setzen.",
          "Annehmen, Docker Compose bringe alles mit: Datenbank, Redis oder Valkey und RustFS betreiben Sie selbst.",
          "Redis Schlüssel verdrängen lassen: Die Anleitung verlangt `maxmemory-policy noeviction`.",
          "Bei eigener Datenbank `DB_LOAD_GATE_EBS_SIGNAL=disabled` vergessen: Die Migration bricht vor dem Verbinden ab.",
          "Die Standard-Zugangsdaten von RustFS behalten; laut Anleitung darf man sie nie verwenden.",
          "Desktop-Updates vergessen: Laut [Release-Dokumentation](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md) weist der Server eine Desktop-Version ab, sobald eine neuere seit 30 Tagen verfügbar ist."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Auf dem eigenen Server bleiben die Daten in der von Ihnen betriebenen Datenbank und im Speicher, und Prompts gehen an den KI-Anbieter, den Sie einrichten.** Für den gehosteten Dienst nennt die [Datenschutzerklärung](https://stll.app/privacy/) AWS in Frankfurt für die Speicherung, PostHog in der EU für Produktanalysen und Polar für Zahlungen.",
          "In der Desktop-App läuft das Diktat nach dem Download eines Sprachmodells auf Ihrem Rechner oder in der Cloud. In der Cloud-Einstellung geht das Audio an Stella und weiter an den Modellanbieter; auch die KI-Textbereinigung kann Ihren Text in die Cloud senden. Wählen Sie für Mandantenmaterial die lokale Einstellung. Organisationen können das Cloud-Diktat per [verwalteter Einstellung](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md) sperren.",
          "Die Desktop-App hat außerdem eine optionale Aktivitätszeitleiste, eine Beta-Funktion, die Programmnamen und, falls erlaubt, Fenstertitel und Dokumente aufzeichnet; Organisationen können sie [abschalten](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). Die Erklärung beschreibt auch eine optionale Chrome-Erweiterung, mit der der Stella-Chat einen von Ihnen verbundenen Browser-Tab lesen und bedienen kann."
        ],
        callouts: [
          {
            type: "note",
            text: "Ein eigener Modellserver macht eine Installation noch nicht automatisch vereinbar mit Berufsgeheimnis oder Datenschutzrecht. Dies ist keine Rechtsberatung."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella im Vergleich mit Return Editor, Kotaemon und anderen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Lizenz / Preis",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[Return Editor](/de/power-local-llm/return-editor-review)",
            Plattformen: "Mac, Windows",
            "Lizenz / Preis": "Closed Source / Freemium",
            Hauptunterschied: "Desktop-Vertragseditor mit mitgeliefertem lokalem Modell"
          },
          {
            App: "[Kotaemon](/de/power-local-llm/kotaemon-review)",
            Plattformen: "Windows, Mac, Linux",
            "Lizenz / Preis": "Apache-2.0 / kostenlos",
            Hauptunterschied: "Dokumenten-Chat mit Zitaten"
          },
          {
            App: "[Onyx](/de/power-local-llm/onyx-review)",
            Plattformen: "Web, Linux",
            "Lizenz / Preis": "MIT-Kern / Freemium",
            Hauptunterschied: "Team-Suche und Chat über Firmenquellen"
          },
          {
            App: "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            Plattformen: "Windows, Mac, Linux (Docker)",
            "Lizenz / Preis": "MIT / kostenlos",
            Hauptunterschied: "Recherche-Notizbücher zu eigenen Quellen"
          }
        ],
        note: "Letzte Updates: Return Editor 3. November 2026, Onyx 1. Januar 2027, Open Notebook 29. Dezember 2026. Im [Hauptzweig von Kotaemon](https://github.com/Cinnamon/kotaemon/commits/main) gab es seit dem 30. Mai 2026 keinen Commit; das Projekt wird möglicherweise nicht mehr gepflegt, prüfen Sie das vor dem Einsatz."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Stella kostenlos?",
            a: "Der Quellcode ist unter Apache-2.0 zum Selbsthosten kostenlos. Laut Bedingungen des gehosteten Dienstes können Teile kostenlos, im Beta-Stadium, nutzungsabhängig oder kostenpflichtig sein."
          },
          {
            q: "Welches KI-Modell nutzt Stella?",
            a: "Über den eigenen Server die Modelle, die Sie dort aufführen. Für diesen Weg bringt Stella keines mit; andere KI-Anbieter lassen sich in den Einstellungen einrichten."
          },
          {
            q: "Brauche ich zum Start einen KI-Schlüssel?",
            a: "Laut README braucht die erste Anmeldung nach der Ein-Klick-Bereitstellung auf Railway weder E-Mail-Anbieter noch KI-Schlüssel; für KI-Funktionen fügen Sie einen Anbieter hinzu."
          },
          {
            q: "Welche Rechtsordnungen deckt es ab?",
            a: "Register-Clients und Rechtsprechungswerkzeuge sind je Land gebaut; prüfen Sie Ihre Rechtsordnung im Repository, bevor Sie sich darauf verlassen."
          },
          {
            q: "Funktioniert die Desktop-App ohne Server?",
            a: "Nein. Sie verbindet sich mit dem gehosteten Dienst oder mit einer eigenen Installation, die Sie in der App bestätigen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Stella lohnt einen Blick für Rechtsteams, die es selbst hosten können und ihr eigenes Modell hinter dem Agenten wollen: Das Projekt steht unter Apache-Lizenz und wird sehr aktiv entwickelt. Es ist Beta-Software mit umfangreichem Dienstestapel, probieren Sie den oben beschriebenen Modellserver-Weg also zuerst mit eigenen Dateien aus. Es passt zu Teams mit jemandem, der Server betreibt; wer allein ohne Administration lokal arbeiten will, ist mit einer Desktop-App besser bedient."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Repository und README von Stella](https://github.com/stella/stella), gelesen am 1. Januar 2027.",
          "[Release v0.10.1](https://github.com/stella/stella/releases/tag/v0.10.1), 1. Januar 2027.",
          "[Anleitung zum Selbsthosten](https://github.com/stella/stella/blob/main/docs/self-hosting.md) und [Release-Dokumentation](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[Fähigkeitsangaben in v0.10.1](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) und [Prüfung der Chat-Anhänge](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[README der Desktop-App](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) und [verwaltete Bereitstellung](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[Datenschutzerklärung](https://stll.app/privacy/), [Bedingungen](https://stll.app/terms/) und [Impressum](https://stll.app/imprint/).",
          "[Atari-Emulator Stella](https://github.com/stella-emu/stella), ein anderes Projekt."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Return Editor Rezension](/de/power-local-llm/return-editor-review) — Desktop-Vertragseditor mit lokaler KI.",
          "[Kotaemon Rezension](/de/power-local-llm/kotaemon-review) — selbst gehosteter Dokumentenchat.",
          "[Onyx Rezension](/de/power-local-llm/onyx-review) — Suche und Chat für Teams.",
          "[Open Notebook Rezension](/de/power-local-llm/open-notebook-review) — Recherche-Notizbücher.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Avis Stella : IA juridique open source, votre modèle",
    seoTitle: "Avis Stella : IA juridique open source, votre modèle",
    intro: "Stella est un espace juridique open source pour les dossiers, les documents, la revue et un agent IA, édité par stella labs, s.r.o. à Ostrava, en République tchèque. Son point fort : vous pouvez [l’héberger vous-même](https://github.com/stella/stella/blob/main/docs/self-hosting.md) et diriger son IA vers votre propre serveur de modèles. Cet avis s’appuie sur le dépôt, le guide d’auto-hébergement et les pages légales de [stll.app](https://stll.app), lus le 1er janvier 2027.",
    metaDescription: "Avis sur Stella : espace juridique open source avec dossiers, éditeur Word et revue en tableau, et une IA capable de tourner sur votre serveur de modèles.",
    twitterDescription: "Stella est un espace juridique open source dont l’IA peut tourner sur votre propre serveur de modèles. Installation, matériel, flux de données et limites.",
    audience: "Avocats, équipes juridiques et adeptes de l'auto-hébergement qui veulent savoir ce que Stella exige, ce qu'un modèle local peut y faire et ce qui quitte leur machine.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Stella",
    targetKeywords: [
      "stella espace juridique",
      "avis stll.app",
      "stella auto-hébergement",
      "ia juridique open source",
      "stella ollama",
      "ia locale pour avocats"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella est un espace juridique open source dont l’IA peut tourner sur votre propre serveur compatible OpenAI, avec dossiers, éditeur Word, revue en tableau et agent au même endroit.** **Une limite à vérifier d’abord : selon son [code source v0.10.1](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts), un PDF joint directement au chat est refusé quand le modèle est sur ce serveur.**",
    quickAnswerTop: {
      fr: {
        question: "Stella est-il gratuit et peut-il utiliser un modèle local ?",
        answer: "Le code est gratuit sous Apache-2.0, et le [guide d’auto-hébergement](https://github.com/stella/stella/blob/main/docs/self-hosting.md) indique qu’une organisation peut faire tourner l’IA de Stella sur son propre serveur compatible OpenAI. Les machines sont à votre charge ; aucune grille tarifaire n’est publiée pour le service hébergé.",
        bullets: [
          "Vous saisissez l’adresse de l’API, les identifiants de modèles, chaque fenêtre de contexte et si le modèle appelle des outils.",
          "Vous choisissez et exploitez le modèle ; une adresse privée, par exemple un serveur de votre réseau, doit être autorisée par l’exploitant.",
          "L’application de bureau peut aussi transcrire la dictée sur votre ordinateur."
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
        label: "Avant d’installer Stella",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Stella ?",
        anchor: "what-is-stella"
      },
      {
        label: "Premiers pas et téléchargements",
        anchor: "get-it"
      },
      {
        label: "Installer son propre serveur Stella",
        anchor: "setup"
      },
      {
        label: "Utiliser votre propre serveur de modèles",
        anchor: "own-model-server"
      },
      {
        label: "Configuration matérielle et services",
        anchor: "requirements"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Stella face à Return Editor, Kotaemon et d’autres",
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
        title: "En bref",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Stella est un espace web open source et auto-hébergeable pour les dossiers et documents juridiques, avec un agent IA."
          },
          {
            type: "plain-terms",
            text: "Un service juridique l’exploite sur ses propres serveurs pour gérer des dossiers, examiner des documents et interroger un assistant."
          }
        ],
        items: [
          "La version 0.10.1 est parue le 1er janvier 2027.",
          "Licence : Apache-2.0. Le nom, le logo et les icônes ne sont pas couverts : une version modifiée que vous publiez ou proposez à d’autres doit avoir les siens.",
          "Le projet se dit en bêta, et ses conditions indiquent que le service peut contenir des défauts, changer ou être arrêté.",
          "Aucune grille tarifaire n’est publiée ; les conditions disent que des parties peuvent être gratuites, facturées à l’usage ou payantes."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas pris Stella en main. Les indications sur son comportement viennent des documents et du code source du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Stella",
        content: "**Stella est une application serveur complète avec base de données et plusieurs services, pas un simple téléchargement.**",
        items: [
          "Les pièces jointes du chat se comportent autrement avec votre propre serveur de modèles (voir plus bas).",
          "Limite connue : un serveur de modèles de votre réseau reste bloqué tant que l’exploitant n’a pas inscrit son adresse dans les réglages du serveur.",
          "Prudence : le projet dit ne pas fournir de conseil juridique et les réponses de l’IA peuvent être fausses ; vérifiez-les dans le document source.",
          "Alternatives : [Return Editor](/fr/power-local-llm/return-editor-review), [Kotaemon](/fr/power-local-llm/kotaemon-review), [Onyx](/fr/power-local-llm/onyx-review) ou [Open Notebook](/fr/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "Qu’est-ce que Stella ?",
        content: [
          "**Stella réunit dossiers clients, documents, éditeur Word (.docx), revue documentaire et agent IA dans un seul espace web.** Le [dépôt](https://github.com/stella/stella) est publié par stella labs.",
          "Ce n’est pas l’[émulateur Atari 2600 nommé Stella](https://github.com/stella-emu/stella), un projet différent."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Premiers pas et téléchargements",
        content: [
          "**Sur votre propre infrastructure, il faut un terminal et Docker ; les installateurs de bureau accompagnent un serveur Stella en fonctionnement.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Serveur auto-hébergé",
            "Comment l’obtenir": "[Guide](https://github.com/stella/stella/blob/main/docs/self-hosting.md), fichier Compose et application web compilée"
          },
          {
            Option: "Application macOS",
            "Comment l’obtenir": "[.dmg universel](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            Option: "Application Windows",
            "Comment l’obtenir": "[Installateur x64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            Option: "Aperçu hébergé",
            "Comment l’obtenir": "[my.stll.app](https://my.stll.app)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[stll.app](https://stll.app)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "Version actuelle : 0.10.1 ([page de publication](https://github.com/stella/stella/releases/tag/v0.10.1), 1er janvier 2027). Selon le [README de bureau](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md), l’application ouvre les documents Office de Stella dans vos logiciels locaux, enregistre les modifications, conserve un historique du presse-papiers sur votre appareil et propose dictée et transcription d’enregistrements."
      },
      setup: {
        id: "setup",
        title: "Installer son propre serveur Stella",
        content: [
          "**Cet ordre suit le [guide d’auto-hébergement](https://github.com/stella/stella/blob/main/docs/self-hosting.md).**"
        ],
        numberedItems: [
          "Installez Bun, Git et Docker, clonez le dépôt puis lancez `bun install`.",
          "Démarrez PostgreSQL 18 ou plus récent, un service compatible Redis et RustFS ; le fichier Compose de production ne les lance pas.",
          "Copiez `deploy/selfhost/.env.example` vers `deploy/selfhost/.env`, renseignez vos adresses de services et générez vos propres secrets.",
          "Reportez le condensat de l’image API du manifeste de version dans `STELLA_API_IMAGE`, puis lancez `bun run selfhost:doctor`.",
          "Exécutez la migration de la base, puis démarrez les services avec Docker Compose.",
          "Compilez et lancez l’application web à part, avec vos propres adresses publiques.",
          "Créez le premier compte avec le jeton d’installation, puis supprimez `SELFHOST_BOOTSTRAP_TOKEN`.",
          "Ajoutez votre serveur de modèles sous Réglages, IA, Modèles et fournisseurs, serveur compatible OpenAI."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "Utiliser votre propre serveur de modèles",
        content: [
          "**La configuration se fait sous Réglages, IA, Modèles et fournisseurs, serveur compatible OpenAI ; l’adresse se termine par `/v1`.** Stella la vérifie en demandant la liste des modèles et refuse un identifiant que le serveur n’annonce pas."
        ],
        items: [
          "Par défaut, le serveur doit être joignable en HTTPS à une adresse publique. Un serveur de votre réseau ou sur la même machine ne fonctionne que si l’exploitant l’ajoute à `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.",
          "Le [fichier de capacités](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) indique que l’entrée PDF n’est pas prise en charge sur cette voie, et le [contrôle du chat](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) refuse un PDF joint avec le message \"This model cannot read one of the attached documents\". Les fichiers Word, Excel, texte, CSV et Markdown sont [d’abord convertis en texte](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts) ; ce contrôle ne les arrête donc pas.",
          "Les images sont transmises ; un modèle sans vision les rejette.",
          "L’appel d’outils correspond à ce que vous déclarez pour chaque modèle ; choisissez-en un qui gère bien les outils pour l’agent."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces points viennent du code de l’étiquette v0.10.1. Ils concernent les fichiers joints directement au chat et ne disent rien de la lecture par l’agent des documents déjà classés dans un dossier."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration matérielle et services",
        content: [
          "**Le guide liste les services suivants, en plus du serveur de modèles.**"
        ],
        columns: [
          "Composant",
          "Exigence"
        ],
        rows: [
          {
            Composant: "Base de données",
            Exigence: "PostgreSQL 18 ou plus récent"
          },
          {
            Composant: "File d’attente et cache",
            Exigence: "Redis ou Valkey"
          },
          {
            Composant: "Stockage de fichiers",
            Exigence: "RustFS"
          },
          {
            Composant: "Conversion de documents",
            Exigence: "Gotenberg (dans le fichier Compose)"
          },
          {
            Composant: "Mémoire",
            Exigence: "2 Go de RAM au minimum"
          },
          {
            Composant: "Application web",
            Exigence: "Processus serveur séparé"
          }
        ],
        note: "Les 2 Go sont le minimum du guide pour Stella ; la mémoire de votre modèle de langage s’y ajoute."
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Le README et la description de l’application de bureau citent ces fonctions.**"
        ],
        items: [
          "**Revue en tableau.** Réponses extraites d’un ensemble de documents dans un tableau rattaché au dossier.",
          "**Agent avec validations.** Chat sur les dossiers, fichiers et registres d’entreprises, avec aperçu des sources.",
          "**Sources juridiques.** Outils de jurisprudence et clients pour des registres comme Companies House et SEC EDGAR.",
          "**Anonymisation.** Un composant distinct retire les éléments identifiants avant que le texte n’atteigne un modèle.",
          "**Serveur MCP et CLI.** D’autres outils peuvent accéder aux dossiers et documents."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Tâches typiques décrites par le projet :**"
        ],
        items: [
          "Audit juridique : lancer une revue en tableau sur des documents et vérifier chaque réponse à la source.",
          "Chat de dossier : interroger l’agent sur les fichiers et valider les actions proposées.",
          "Travail sous Word : ouvrir un document dans Office via l’application de bureau et réenregistrer les modifications."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Points signalés par la documentation ou faciles à manquer :**"
        ],
        items: [
          "Attendre une vraie IA en développement local : `bun run dev` utilise une IA simulée tant que vous n’avez pas défini les clés et `USE_MOCK_AI=\"false\"`.",
          "Croire que Docker Compose fournit tout : base de données, Redis ou Valkey et RustFS restent à votre charge.",
          "Laisser Redis évincer des clés : le guide demande `maxmemory-policy noeviction`.",
          "Oublier `DB_LOAD_GATE_EBS_SIGNAL=disabled` sur une base auto-hébergée : la migration s’arrête avant la connexion.",
          "Conserver les identifiants par défaut de RustFS ; le guide demande de ne jamais les utiliser.",
          "Négliger les mises à jour de bureau : la [documentation de version](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md) indique que le serveur refuse une version de bureau dès qu’une plus récente est sortie depuis 30 jours."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Sur votre serveur, les données restent dans la base et le stockage que vous exploitez, et les requêtes vont au fournisseur d’IA que vous configurez.** Pour le service hébergé, la [politique de confidentialité](https://stll.app/privacy/) cite AWS à Francfort pour le stockage, PostHog dans l’UE pour l’analyse produit et Polar pour les paiements.",
          "Dans l’application de bureau, la dictée s’exécute sur votre ordinateur après téléchargement d’un modèle vocal, ou dans le cloud. En mode cloud, l’audio est envoyé à Stella puis au fournisseur du modèle ; le nettoyage de texte par IA peut aussi envoyer votre texte dans le cloud. Choisissez le réglage local pour les pièces des clients. Une organisation peut bloquer la dictée cloud par un [réglage géré](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "L’application de bureau propose aussi une chronologie d’activité facultative, une fonction bêta qui enregistre les noms d’applications et, si autorisé, les titres de fenêtres et documents ; une organisation peut la [désactiver](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). La politique décrit aussi une extension Chrome facultative qui permet au chat de Stella de lire et piloter un onglet que vous connectez."
        ],
        callouts: [
          {
            type: "note",
            text: "Utiliser son propre serveur de modèles ne suffit pas à rendre une installation conforme au secret professionnel ni à la protection des données. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella face à Return Editor, Kotaemon et d’autres",
        itemHeadings: true,
        columns: [
          "App",
          "Plateformes",
          "Licence / prix",
          "Différence clé"
        ],
        rows: [
          {
            App: "[Return Editor](/fr/power-local-llm/return-editor-review)",
            Plateformes: "Mac, Windows",
            "Licence / prix": "Code fermé / freemium",
            "Différence clé": "Éditeur de contrats de bureau avec modèle local inclus"
          },
          {
            App: "[Kotaemon](/fr/power-local-llm/kotaemon-review)",
            Plateformes: "Windows, Mac, Linux",
            "Licence / prix": "Apache-2.0 / gratuit",
            "Différence clé": "Chat documentaire avec citations"
          },
          {
            App: "[Onyx](/fr/power-local-llm/onyx-review)",
            Plateformes: "Web, Linux",
            "Licence / prix": "Cœur MIT / freemium",
            "Différence clé": "Recherche et chat d’équipe sur les sources de l’entreprise"
          },
          {
            App: "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            Plateformes: "Windows, Mac, Linux (Docker)",
            "Licence / prix": "MIT / gratuit",
            "Différence clé": "Carnets de recherche sur vos sources"
          }
        ],
        note: "Dernières mises à jour : Return Editor 3 novembre 2026, Onyx 1er janvier 2027, Open Notebook 29 décembre 2026. La [branche principale de Kotaemon](https://github.com/Cinnamon/kotaemon/commits/main) n’a reçu aucun commit depuis le 30 mai 2026 ; le projet n’est peut-être plus maintenu, vérifiez avant de vous y fier."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Stella est-il gratuit ?",
            a: "Le code source est gratuit sous Apache-2.0 à héberger soi-même. Les conditions du service hébergé disent que des parties peuvent être gratuites, en bêta, facturées à l’usage ou payantes."
          },
          {
            q: "Quel modèle d’IA Stella utilise-t-il ?",
            a: "Avec votre serveur, les modèles que vous y déclarez. Stella n’en fournit pas pour cette voie ; d’autres fournisseurs d’IA se configurent dans les réglages."
          },
          {
            q: "Faut-il une clé d’IA pour démarrer ?",
            a: "Selon le README, la première connexion après le déploiement en un clic sur Railway ne demande ni service d’e-mail ni clé d’IA ; les fonctions IA exigent un fournisseur que vous ajoutez."
          },
          {
            q: "Quels droits nationaux couvre-t-il ?",
            a: "Les clients de registres et les outils de jurisprudence sont conçus par pays ; vérifiez le vôtre dans le dépôt avant de vous y fier."
          },
          {
            q: "L’application de bureau fonctionne-t-elle sans serveur ?",
            a: "Non. Elle se connecte au service hébergé ou à une installation auto-hébergée que vous approuvez dans l’application."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Stella mérite un regard pour les équipes juridiques capables de l’héberger et voulant leur propre modèle derrière l’agent : le projet est sous licence Apache et très activement développé. C’est un logiciel en bêta avec une pile de services conséquente ; essayez d’abord la voie du serveur de modèles avec vos fichiers. Il convient à une équipe dont quelqu’un gère des serveurs ; un avocat seul voulant un outil local sans administration sera mieux servi par une application de bureau."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README de Stella](https://github.com/stella/stella), lus le 1er janvier 2027.",
          "[Version v0.10.1](https://github.com/stella/stella/releases/tag/v0.10.1), 1er janvier 2027.",
          "[Guide d’auto-hébergement](https://github.com/stella/stella/blob/main/docs/self-hosting.md) et [documentation de version](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[Capacités déclarées en v0.10.1](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) et [contrôle des pièces jointes](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[README de l’application de bureau](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) et [déploiement géré](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[Politique de confidentialité](https://stll.app/privacy/), [conditions](https://stll.app/terms/) et [mentions légales](https://stll.app/imprint/).",
          "[Émulateur Atari Stella](https://github.com/stella-emu/stella), un autre projet."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Return Editor](/fr/power-local-llm/return-editor-review) — éditeur de contrats avec IA locale.",
          "[Avis sur Kotaemon](/fr/power-local-llm/kotaemon-review) — chat documentaire auto-hébergé.",
          "[Avis sur Onyx](/fr/power-local-llm/onyx-review) — recherche et chat d'équipe.",
          "[Avis sur Open Notebook](/fr/power-local-llm/open-notebook-review) — carnets de recherche.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    title: "Reseña de Stella: IA jurídica abierta con tu modelo",
    seoTitle: "Reseña de Stella: IA jurídica abierta con tu modelo",
    intro: "Stella es un espacio jurídico de código abierto para asuntos, documentos, revisión y un agente de IA, creado por stella labs, s.r.o. en Ostrava, República Checa. Su punto fuerte: puedes [alojarlo tú mismo](https://github.com/stella/stella/blob/main/docs/self-hosting.md) y dirigir su IA a tu propio servidor de modelos. Esta reseña se basa en el repositorio, la guía de autoalojamiento y las páginas legales de [stll.app](https://stll.app), leídas el 1 de enero de 2027.",
    metaDescription: "Reseña de Stella: espacio jurídico de código abierto con asuntos, editor Word y revisión en tabla, y una IA que puede usar tu propio servidor de modelos.",
    twitterDescription: "Stella es un espacio jurídico de código abierto cuya IA puede ejecutarse en tu propio servidor de modelos. Instalación, hardware, datos y límites.",
    audience: "Abogados, equipos legales y usuarios de autoalojamiento que quieren saber qué necesita Stella, qué puede hacer con un modelo local y qué sale de su equipo.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Stella",
    targetKeywords: [
      "stella espacio legal",
      "opiniones stll.app",
      "autoalojar stella",
      "ia legal de código abierto",
      "stella ollama",
      "ia local para abogados"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella es un espacio jurídico de código abierto cuya IA puede ejecutarse en tu propio servidor compatible con OpenAI, con asuntos, editor Word, revisión en tabla y agente en un solo lugar.** **Un límite que conviene revisar primero: según su [código fuente v0.10.1](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts), un PDF adjuntado directamente al chat se rechaza cuando el modelo está en ese servidor.**",
    quickAnswerTop: {
      es: {
        question: "¿Stella es gratis y puede usar un modelo local?",
        answer: "El código es gratuito bajo Apache-2.0, y la [guía de autoalojamiento](https://github.com/stella/stella/blob/main/docs/self-hosting.md) indica que una organización puede ejecutar la IA de Stella en su propio servidor compatible con OpenAI. Las máquinas corren por tu cuenta; no se publica una lista de precios del servicio alojado.",
        bullets: [
          "Introduces la dirección de la API, los identificadores de modelo, cada ventana de contexto y si el modelo usa herramientas.",
          "Tú eliges y operas el modelo; una dirección privada, como un servidor de tu red, debe autorizarla el operador.",
          "La app de escritorio también puede transcribir el dictado en tu equipo."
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
        label: "Antes de instalar Stella",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Stella?",
        anchor: "what-is-stella"
      },
      {
        label: "Primeros pasos y descargas",
        anchor: "get-it"
      },
      {
        label: "Cómo montar tu propio servidor Stella",
        anchor: "setup"
      },
      {
        label: "Usar tu propio servidor de modelos",
        anchor: "own-model-server"
      },
      {
        label: "Requisitos de hardware y servicios",
        anchor: "requirements"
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
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Stella frente a Return Editor, Kotaemon y otros",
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
        title: "Resumen",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Stella es un espacio web de código abierto y autoalojable para asuntos y documentos jurídicos, con un agente de IA."
          },
          {
            type: "plain-terms",
            text: "Un equipo jurídico lo ejecuta en sus servidores para guardar expedientes, revisar documentos y preguntar a un asistente sobre ellos."
          }
        ],
        items: [
          "La versión 0.10.1 se publicó el 1 de enero de 2027.",
          "Licencia: Apache-2.0. El nombre, el logotipo y los iconos no están cubiertos: una versión modificada que publiques u ofrezcas a otros necesita los suyos.",
          "El proyecto se declara en beta y sus condiciones dicen que el servicio puede tener defectos, cambiar o dejar de ofrecerse.",
          "No hay lista de precios; las condiciones dicen que algunas partes pueden ser gratuitas, por uso o de pago."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Stella en la práctica. Lo que se dice sobre su comportamiento procede de la documentación y el código del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Stella",
        content: "**Stella es una aplicación de servidor completa, con base de datos y varios servicios, no una simple descarga.**",
        items: [
          "Los adjuntos del chat se comportan de otro modo con tu propio servidor de modelos (ver más abajo).",
          "Límite conocido: un servidor de modelos de tu red queda bloqueado hasta que el operador anote su dirección en los ajustes del servidor.",
          "Precaución: el proyecto dice que no ofrece asesoramiento jurídico y la IA puede equivocarse; comprueba cada respuesta en el documento original.",
          "Alternativas: [Return Editor](/es/power-local-llm/return-editor-review), [Kotaemon](/es/power-local-llm/kotaemon-review), [Onyx](/es/power-local-llm/onyx-review) u [Open Notebook](/es/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "¿Qué es Stella?",
        content: [
          "**Stella reúne asuntos de clientes, documentos, un editor de Word (.docx), revisión documental y un agente de IA en un espacio web.** El [repositorio](https://github.com/stella/stella) lo publica stella labs.",
          "No es el [emulador de Atari 2600 llamado Stella](https://github.com/stella-emu/stella), que es otro proyecto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Primeros pasos y descargas",
        content: [
          "**Para tu propia infraestructura necesitas un terminal y Docker; los instaladores de escritorio acompañan a un servidor Stella en marcha.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerla"
        ],
        rows: [
          {
            "Opción": "Servidor propio",
            "Cómo obtenerla": "[Guía](https://github.com/stella/stella/blob/main/docs/self-hosting.md), archivo Compose y app web compilada"
          },
          {
            "Opción": "App para macOS",
            "Cómo obtenerla": "[.dmg universal](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            "Opción": "App para Windows",
            "Cómo obtenerla": "[Instalador x64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            "Opción": "Vista previa alojada",
            "Cómo obtenerla": "[my.stll.app](https://my.stll.app)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[stll.app](https://stll.app)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerla": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerla": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "Versión actual: 0.10.1 ([página de la versión](https://github.com/stella/stella/releases/tag/v0.10.1), 1 de enero de 2027). Según el [README de escritorio](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md), la app abre documentos Office de Stella en tus programas, guarda los cambios, mantiene un historial del portapapeles en tu equipo y ofrece dictado y transcripción de grabaciones."
      },
      setup: {
        id: "setup",
        title: "Cómo montar tu propio servidor Stella",
        content: [
          "**El orden sigue la [guía de autoalojamiento](https://github.com/stella/stella/blob/main/docs/self-hosting.md).**"
        ],
        numberedItems: [
          "Instala Bun, Git y Docker, clona el repositorio y ejecuta `bun install`.",
          "Arranca PostgreSQL 18 o posterior, un servicio compatible con Redis y RustFS; el archivo Compose de producción no inicia estos tres.",
          "Copia `deploy/selfhost/.env.example` a `deploy/selfhost/.env`, anota las direcciones de tus servicios y genera tus propios secretos.",
          "Copia el resumen (digest) de la imagen de la API del manifiesto de la versión en `STELLA_API_IMAGE` y ejecuta `bun run selfhost:doctor`.",
          "Ejecuta la migración de la base de datos y arranca los servicios con Docker Compose.",
          "Compila y ejecuta la app web por separado, con tus direcciones públicas.",
          "Crea la primera cuenta con el token de instalación y elimina después `SELFHOST_BOOTSTRAP_TOKEN`.",
          "Añade tu servidor de modelos en Ajustes, IA, Modelos y proveedores, servidor compatible con OpenAI."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "Usar tu propio servidor de modelos",
        content: [
          "**Se configura en Ajustes, IA, Modelos y proveedores, servidor compatible con OpenAI; la dirección termina en `/v1`.** Stella la comprueba pidiendo la lista de modelos y rechaza un identificador que el servidor no liste."
        ],
        items: [
          "De forma predeterminada, el servidor debe ser accesible por HTTPS en una dirección pública. Un servidor de tu red o del mismo equipo solo funciona si el operador lo añade a `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.",
          "El [archivo de capacidades](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) marca la entrada PDF como no admitida en esta vía, y la [comprobación del chat](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) rechaza un PDF adjunto con el mensaje \"This model cannot read one of the attached documents\". Los archivos Word, Excel, texto, CSV y Markdown [se convierten antes a texto](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts), así que esta comprobación no los detiene.",
          "Las imágenes se envían tal cual; un modelo sin visión las rechaza.",
          "El uso de herramientas es el que declares para cada modelo; elige uno que las maneje bien si quieres el agente."
        ],
        callouts: [
          {
            type: "note",
            text: "Esto procede del código de la etiqueta v0.10.1. Se refiere a archivos adjuntados directamente al chat y no dice nada sobre cómo lee el agente los documentos ya guardados en un asunto."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware y servicios",
        content: [
          "**La guía enumera estos servicios, además del servidor de modelos.**"
        ],
        columns: [
          "Componente",
          "Requisito"
        ],
        rows: [
          {
            Componente: "Base de datos",
            Requisito: "PostgreSQL 18 o posterior"
          },
          {
            Componente: "Colas y caché",
            Requisito: "Redis o Valkey"
          },
          {
            Componente: "Almacenamiento",
            Requisito: "RustFS"
          },
          {
            Componente: "Conversión de documentos",
            Requisito: "Gotenberg (en el archivo Compose)"
          },
          {
            Componente: "Memoria",
            Requisito: "Mínimo 2 GB de RAM"
          },
          {
            Componente: "App web",
            Requisito: "Proceso de servidor aparte"
          }
        ],
        note: "Los 2 GB son el mínimo de la guía para Stella; la memoria de tu modelo de lenguaje va aparte."
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**El README y la descripción de la app de escritorio citan estas funciones.**"
        ],
        items: [
          "**Revisión en tabla.** Respuestas extraídas de un conjunto de documentos en una tabla vinculada al asunto.",
          "**Agente con aprobaciones.** Chat sobre asuntos, archivos y registros mercantiles, con vista previa de las fuentes.",
          "**Fuentes jurídicas.** Herramientas de jurisprudencia y clientes para registros como Companies House y SEC EDGAR.",
          "**Anonimización.** Un componente aparte elimina datos identificativos antes de que el texto llegue a un modelo.",
          "**Servidor MCP y CLI.** Otras herramientas pueden acceder a asuntos y documentos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Tareas típicas que describe el proyecto:**"
        ],
        items: [
          "Due diligence: ejecutar una revisión en tabla sobre un conjunto de documentos y comprobar cada respuesta en su fuente.",
          "Chat de un asunto: preguntar al agente sobre sus archivos y aprobar las acciones que proponga.",
          "Trabajo en Word: abrir un documento en tu Office local con la app de escritorio y guardar los cambios."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**Puntos sobre los que advierte la documentación o que se pasan por alto:**"
        ],
        items: [
          "Esperar IA real en desarrollo local: `bun run dev` usa IA simulada hasta que configures claves y `USE_MOCK_AI=\"false\"`.",
          "Creer que Docker Compose lo trae todo: la base de datos, Redis o Valkey y RustFS los operas tú.",
          "Permitir que Redis descarte claves: la guía pide `maxmemory-policy noeviction`.",
          "Olvidar `DB_LOAD_GATE_EBS_SIGNAL=disabled` en una base propia: la migración se detiene antes de conectar.",
          "Mantener las credenciales predeterminadas de RustFS; la guía dice que nunca se usen.",
          "Olvidar actualizar el escritorio: la [documentación de versiones](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md) dice que el servidor rechaza una versión de escritorio cuando otra más nueva lleva 30 días publicada."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**En tu propio servidor, los datos permanecen en la base de datos y el almacenamiento que operas, y las consultas van al proveedor de IA que configures.** En el servicio alojado, la [política de privacidad](https://stll.app/privacy/) nombra a AWS en Fráncfort para el almacenamiento, PostHog en la UE para analítica y Polar para los pagos.",
          "En la app de escritorio, el dictado se ejecuta en tu equipo tras descargar un modelo de voz, o en la nube. En la opción de nube, el audio se envía a Stella y de ahí al proveedor del modelo; la limpieza de texto con IA también puede enviar tu texto a la nube. Elige la opción local para material de clientes. Las organizaciones pueden bloquear el dictado en la nube con un [ajuste gestionado](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "La app de escritorio tiene además una cronología de actividad opcional, una función beta que registra nombres de programas y, si se permite, títulos de ventanas y documentos; las organizaciones pueden [desactivarla](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). La política describe también una extensión opcional de Chrome con la que el chat de Stella lee y maneja una pestaña que conectes."
        ],
        callouts: [
          {
            type: "note",
            text: "Usar tu propio servidor de modelos no basta para cumplir con el secreto profesional ni con la protección de datos. Esto no es asesoramiento jurídico."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella frente a Return Editor, Kotaemon y otros",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Licencia / precio",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Return Editor](/es/power-local-llm/return-editor-review)",
            Plataformas: "Mac, Windows",
            "Licencia / precio": "Código cerrado / freemium",
            "Diferencia clave": "Editor de contratos de escritorio con modelo local incluido"
          },
          {
            App: "[Kotaemon](/es/power-local-llm/kotaemon-review)",
            Plataformas: "Windows, Mac, Linux",
            "Licencia / precio": "Apache-2.0 / gratis",
            "Diferencia clave": "Chat con documentos y citas"
          },
          {
            App: "[Onyx](/es/power-local-llm/onyx-review)",
            Plataformas: "Web, Linux",
            "Licencia / precio": "Núcleo MIT / freemium",
            "Diferencia clave": "Búsqueda y chat de equipo sobre fuentes de la empresa"
          },
          {
            App: "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            Plataformas: "Windows, Mac, Linux (Docker)",
            "Licencia / precio": "MIT / gratis",
            "Diferencia clave": "Cuadernos de investigación sobre tus fuentes"
          }
        ],
        note: "Últimas actualizaciones: Return Editor 3 de noviembre de 2026, Onyx 1 de enero de 2027, Open Notebook 29 de diciembre de 2026. La [rama principal de Kotaemon](https://github.com/Cinnamon/kotaemon/commits/main) no recibe cambios desde el 30 de mayo de 2026, por lo que puede estar sin mantenimiento; compruébalo antes de depender de él."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Stella es gratis?",
            a: "El código fuente es gratuito bajo Apache-2.0 para alojarlo tú. Las condiciones del servicio alojado dicen que algunas partes pueden ser gratuitas, beta, por uso o de pago."
          },
          {
            q: "¿Qué modelo de IA usa Stella?",
            a: "En la vía del servidor propio, los modelos que declares en tu servidor. Stella no incluye ninguno para esa vía; en los ajustes se pueden configurar otros proveedores."
          },
          {
            q: "¿Necesito una clave de IA para empezar?",
            a: "Según el README, el primer acceso tras el despliegue de un clic en Railway no requiere proveedor de correo ni clave de IA; las funciones de IA necesitan un proveedor que añadas."
          },
          {
            q: "¿Qué ordenamientos jurídicos cubre?",
            a: "Los clientes de registros y las herramientas de jurisprudencia se crean por país; revisa tu jurisdicción en el repositorio antes de depender de él."
          },
          {
            q: "¿La app de escritorio funciona sin servidor?",
            a: "No. Se conecta al servicio alojado o a una instalación propia que apruebes en la app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Stella merece atención para equipos jurídicos que puedan alojarlo y quieran su propio modelo tras el agente: el proyecto usa licencia Apache y se desarrolla muy activamente. Es software beta con bastantes servicios, así que prueba antes la vía del servidor de modelos con tus archivos. Encaja en un equipo con alguien que administre servidores; a un abogado que trabaje solo y quiera una herramienta local sin administración le conviene más una app de escritorio."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README de Stella](https://github.com/stella/stella), leídos el 1 de enero de 2027.",
          "[Versión v0.10.1](https://github.com/stella/stella/releases/tag/v0.10.1), 1 de enero de 2027.",
          "[Guía de autoalojamiento](https://github.com/stella/stella/blob/main/docs/self-hosting.md) y [documentación de versiones](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[Capacidades declaradas en v0.10.1](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) y [comprobación de adjuntos](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[README de la app de escritorio](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) y [despliegue gestionado](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[Política de privacidad](https://stll.app/privacy/), [condiciones](https://stll.app/terms/) y [aviso legal](https://stll.app/imprint/).",
          "[Emulador de Atari Stella](https://github.com/stella-emu/stella), otro proyecto."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Return Editor](/es/power-local-llm/return-editor-review) — editor de contratos con IA local.",
          "[Reseña de Kotaemon](/es/power-local-llm/kotaemon-review) — chat documental autoalojado.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review) — búsqueda y chat de equipo.",
          "[Reseña de Open Notebook](/es/power-local-llm/open-notebook-review) — cuadernos de investigación.",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Análise do Stella: IA jurídica aberta, seu modelo",
    seoTitle: "Análise do Stella: IA jurídica aberta, seu modelo",
    intro: "O Stella é um espaço jurídico de código aberto para casos, documentos, revisão e um agente de IA, criado pela stella labs, s.r.o., em Ostrava, na República Tcheca. O destaque: você pode [hospedá-lo](https://github.com/stella/stella/blob/main/docs/self-hosting.md) e apontar a IA para o seu próprio servidor de modelos. Esta análise se baseia no repositório, no guia de auto-hospedagem e nas páginas legais de [stll.app](https://stll.app), lidos em 1º de janeiro de 2027.",
    metaDescription: "Análise do Stella: espaço jurídico de código aberto com casos, editor Word e revisão em tabela, e uma IA que pode usar seu próprio servidor de modelos.",
    twitterDescription: "O Stella é um espaço jurídico de código aberto cuja IA pode rodar no seu próprio servidor de modelos. Instalação, hardware, fluxo de dados e limites.",
    audience: "Advogados, equipes jurídicas e quem hospeda os próprios serviços e quer saber o que o Stella exige, o que um modelo local faz nele e o que sai da máquina.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Stella",
    targetKeywords: [
      "stella espaço jurídico",
      "stll.app análise",
      "hospedar stella",
      "ia jurídica de código aberto",
      "stella ollama",
      "ia local para advogados"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**O Stella é um espaço jurídico de código aberto cuja IA pode rodar no seu próprio servidor compatível com OpenAI, com casos, editor Word, revisão em tabela e agente num só lugar.** **Um limite a verificar primeiro: segundo o [código-fonte v0.10.1](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts), um PDF anexado direto ao chat é recusado quando o modelo está nesse servidor.**",
    quickAnswerTop: {
      pt: {
        question: "O Stella é grátis e pode usar um modelo local?",
        answer: "O código é gratuito sob Apache-2.0, e o [guia de auto-hospedagem](https://github.com/stella/stella/blob/main/docs/self-hosting.md) diz que uma organização pode rodar a IA do Stella no próprio servidor compatível com OpenAI. As máquinas ficam por sua conta; não há tabela de preços publicada para o serviço hospedado.",
        bullets: [
          "Você informa o endereço da API, os identificadores dos modelos, cada janela de contexto e se o modelo usa ferramentas.",
          "Você escolhe e opera o modelo; um endereço privado, como um servidor da sua rede, precisa ser liberado pelo operador.",
          "O aplicativo de desktop também pode transcrever ditados no seu computador."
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
        label: "Antes de instalar o Stella",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Stella?",
        anchor: "what-is-stella"
      },
      {
        label: "Primeiros passos e downloads",
        anchor: "get-it"
      },
      {
        label: "Como montar seu próprio servidor Stella",
        anchor: "setup"
      },
      {
        label: "Usar seu próprio servidor de modelos",
        anchor: "own-model-server"
      },
      {
        label: "Requisitos de hardware e serviços",
        anchor: "requirements"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Stella comparado a Return Editor, Kotaemon e outros",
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
        title: "Resumo",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Stella é um espaço web de código aberto e auto-hospedável para casos e documentos jurídicos, com agente de IA."
          },
          {
            type: "plain-terms",
            text: "Uma equipe jurídica o executa nos próprios servidores para guardar processos, revisar documentos e perguntar a um assistente sobre eles."
          }
        ],
        items: [
          "A versão 0.10.1 saiu em 1º de janeiro de 2027.",
          "Licença: Apache-2.0. O nome, o logotipo e os ícones não são cobertos: uma versão modificada que você publique ou ofereça a outros precisa ter os próprios.",
          "O projeto se declara beta, e os termos dizem que o serviço pode ter defeitos, mudar ou ser descontinuado.",
          "Não há tabela de preços; os termos dizem que partes podem ser gratuitas, cobradas por uso ou pagas."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Stella na prática. As afirmações sobre o comportamento vêm da documentação e do código do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Stella",
        content: "**O Stella é uma aplicação de servidor completa, com banco de dados e vários serviços, não um simples download.**",
        items: [
          "Anexos do chat se comportam de outro modo no seu próprio servidor de modelos (veja abaixo).",
          "Limite conhecido: um servidor de modelos da sua rede fica bloqueado até o operador incluir o endereço nas configurações do servidor.",
          "Cuidado: o projeto diz que não presta consultoria jurídica e a IA pode errar; confira cada resposta no documento de origem.",
          "Alternativas: [Return Editor](/pt/power-local-llm/return-editor-review), [Kotaemon](/pt/power-local-llm/kotaemon-review), [Onyx](/pt/power-local-llm/onyx-review) ou [Open Notebook](/pt/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "O que é o Stella?",
        content: [
          "**O Stella reúne casos de clientes, documentos, editor de Word (.docx), revisão documental e um agente de IA num espaço web.** O [repositório](https://github.com/stella/stella) é publicado pela stella labs.",
          "Não é o [emulador de Atari 2600 chamado Stella](https://github.com/stella-emu/stella), que é outro projeto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Primeiros passos e downloads",
        content: [
          "**Na sua infraestrutura são necessários um terminal e Docker; os instaladores de desktop acompanham um servidor Stella em execução.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Servidor próprio",
            "Como obter": "[Guia](https://github.com/stella/stella/blob/main/docs/self-hosting.md), arquivo Compose e app web compilado"
          },
          {
            "Opção": "App para macOS",
            "Como obter": "[.dmg universal](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            "Opção": "App para Windows",
            "Como obter": "[Instalador x64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            "Opção": "Prévia hospedada",
            "Como obter": "[my.stll.app](https://my.stll.app)"
          },
          {
            "Opção": "Site",
            "Como obter": "[stll.app](https://stll.app)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "Versão atual: 0.10.1 ([página da versão](https://github.com/stella/stella/releases/tag/v0.10.1), 1º de janeiro de 2027). Segundo o [README de desktop](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md), o app abre documentos Office do Stella nos seus programas, salva as alterações, mantém um histórico da área de transferência no dispositivo e oferece ditado e transcrição de gravações."
      },
      setup: {
        id: "setup",
        title: "Como montar seu próprio servidor Stella",
        content: [
          "**A ordem segue o [guia de auto-hospedagem](https://github.com/stella/stella/blob/main/docs/self-hosting.md).**"
        ],
        numberedItems: [
          "Instale Bun, Git e Docker, clone o repositório e rode `bun install`.",
          "Suba PostgreSQL 18 ou mais novo, um serviço compatível com Redis e o RustFS; o arquivo Compose de produção não inicia esses três.",
          "Copie `deploy/selfhost/.env.example` para `deploy/selfhost/.env`, preencha os endereços dos serviços e gere seus próprios segredos.",
          "Copie o digest da imagem da API do manifesto da versão para `STELLA_API_IMAGE` e rode `bun run selfhost:doctor`.",
          "Execute a migração do banco e inicie os serviços com Docker Compose.",
          "Compile e execute o app web separadamente, com seus endereços públicos.",
          "Crie a primeira conta com o token de instalação e depois remova `SELFHOST_BOOTSTRAP_TOKEN`.",
          "Adicione seu servidor de modelos em Configurações, IA, Modelos e provedores, servidor compatível com OpenAI."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "Usar seu próprio servidor de modelos",
        content: [
          "**A configuração fica em Configurações, IA, Modelos e provedores, servidor compatível com OpenAI; o endereço termina em `/v1`.** O Stella o verifica pedindo a lista de modelos e recusa um identificador que o servidor não liste."
        ],
        items: [
          "Por padrão, o servidor precisa ser acessível por HTTPS em um endereço público. Um servidor da sua rede ou da mesma máquina só funciona se o operador o incluir em `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.",
          "O [arquivo de capacidades](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) marca a entrada de PDF como não suportada nessa rota, e a [checagem do chat](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) recusa um PDF anexado com a mensagem \"This model cannot read one of the attached documents\". Arquivos Word, Excel, texto, CSV e Markdown são [convertidos em texto antes](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts), então essa checagem não os barra.",
          "Imagens são repassadas; um modelo sem visão as rejeita.",
          "O uso de ferramentas é o que você declarar para cada modelo; para o agente, escolha um que lide bem com elas."
        ],
        callouts: [
          {
            type: "note",
            text: "Isso vem do código da tag v0.10.1. Refere-se a arquivos anexados direto ao chat e nada diz sobre como o agente lê documentos já guardados em um caso."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware e serviços",
        content: [
          "**O guia lista estes serviços, além do servidor de modelos.**"
        ],
        columns: [
          "Componente",
          "Requisito"
        ],
        rows: [
          {
            Componente: "Banco de dados",
            Requisito: "PostgreSQL 18 ou mais novo"
          },
          {
            Componente: "Filas e cache",
            Requisito: "Redis ou Valkey"
          },
          {
            Componente: "Armazenamento",
            Requisito: "RustFS"
          },
          {
            Componente: "Conversão de documentos",
            Requisito: "Gotenberg (no arquivo Compose)"
          },
          {
            Componente: "Memória",
            Requisito: "Mínimo de 2 GB de RAM"
          },
          {
            Componente: "App web",
            Requisito: "Processo de servidor separado"
          }
        ],
        note: "Os 2 GB são o mínimo do guia para o Stella; a memória do seu modelo de linguagem é à parte."
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**O README e a descrição do app de desktop citam estes recursos.**"
        ],
        items: [
          "**Revisão em tabela.** Respostas extraídas de um conjunto de documentos numa tabela ligada ao caso.",
          "**Agente com aprovações.** Chat sobre casos, arquivos e registros de empresas, com prévia das fontes.",
          "**Fontes jurídicas.** Ferramentas de jurisprudência e clientes para registros como Companies House e SEC EDGAR.",
          "**Anonimização.** Um componente separado remove dados identificadores antes de o texto chegar a um modelo.",
          "**Servidor MCP e CLI.** Outras ferramentas podem acessar casos e documentos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Tarefas típicas que o projeto descreve:**"
        ],
        items: [
          "Due diligence: rodar uma revisão em tabela sobre um conjunto de documentos e conferir cada resposta na fonte.",
          "Chat do caso: perguntar ao agente sobre os arquivos e aprovar as ações que ele propuser.",
          "Trabalho no Word: abrir um documento no Office local pelo app de desktop e salvar as alterações."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Pontos para os quais a documentação alerta ou que passam despercebidos:**"
        ],
        items: [
          "Esperar IA real no desenvolvimento local: `bun run dev` usa IA simulada até você definir as chaves e `USE_MOCK_AI=\"false\"`.",
          "Supor que o Docker Compose traz tudo: banco de dados, Redis ou Valkey e RustFS ficam por sua conta.",
          "Deixar o Redis descartar chaves: o guia pede `maxmemory-policy noeviction`.",
          "Esquecer `DB_LOAD_GATE_EBS_SIGNAL=disabled` num banco próprio: a migração para antes de conectar.",
          "Manter as credenciais padrão do RustFS; o guia diz para nunca usá-las.",
          "Esquecer as atualizações do desktop: a [documentação de versões](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md) diz que o servidor recusa uma versão de desktop quando uma mais nova já saiu há 30 dias."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**No seu servidor, os dados ficam no banco e no armazenamento que você opera, e os prompts vão para o provedor de IA que você configurar.** No serviço hospedado, a [política de privacidade](https://stll.app/privacy/) cita a AWS em Frankfurt para armazenamento, a PostHog na UE para análise de produto e a Polar para pagamentos.",
          "No app de desktop, o ditado roda no seu computador após o download de um modelo de voz, ou na nuvem. Na opção de nuvem, o áudio vai para o Stella e dali para o provedor do modelo; a limpeza de texto por IA também pode enviar seu texto à nuvem. Use a opção local para material de clientes. Organizações podem bloquear o ditado na nuvem com uma [configuração gerenciada](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "O app de desktop também tem uma linha do tempo de atividade opcional, um recurso beta que registra nomes de programas e, se permitido, títulos de janelas e documentos; organizações podem [desativá-la](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). A política descreve ainda uma extensão opcional do Chrome que permite ao chat do Stella ler e operar uma aba que você conectar."
        ],
        callouts: [
          {
            type: "note",
            text: "Usar seu próprio servidor de modelos não torna por si só a instalação compatível com o sigilo profissional ou a proteção de dados. Isto não é consultoria jurídica."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella comparado a Return Editor, Kotaemon e outros",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Licença / preço",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Return Editor](/pt/power-local-llm/return-editor-review)",
            Plataformas: "Mac, Windows",
            "Licença / preço": "Código fechado / freemium",
            "Diferença principal": "Editor de contratos de desktop com modelo local incluído"
          },
          {
            App: "[Kotaemon](/pt/power-local-llm/kotaemon-review)",
            Plataformas: "Windows, Mac, Linux",
            "Licença / preço": "Apache-2.0 / grátis",
            "Diferença principal": "Chat com documentos e citações"
          },
          {
            App: "[Onyx](/pt/power-local-llm/onyx-review)",
            Plataformas: "Web, Linux",
            "Licença / preço": "Núcleo MIT / freemium",
            "Diferença principal": "Busca e chat de equipe em fontes da empresa"
          },
          {
            App: "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            Plataformas: "Windows, Mac, Linux (Docker)",
            "Licença / preço": "MIT / grátis",
            "Diferença principal": "Cadernos de pesquisa sobre suas fontes"
          }
        ],
        note: "Últimas atualizações: Return Editor 3 de novembro de 2026, Onyx 1º de janeiro de 2027, Open Notebook 29 de dezembro de 2026. O [ramo principal do Kotaemon](https://github.com/Cinnamon/kotaemon/commits/main) não recebe commits desde 30 de maio de 2026, então pode estar sem manutenção; verifique antes de depender dele."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Stella é grátis?",
            a: "O código-fonte é gratuito sob Apache-2.0 para você hospedar. Os termos do serviço hospedado dizem que partes podem ser gratuitas, beta, cobradas por uso ou pagas."
          },
          {
            q: "Qual modelo de IA o Stella usa?",
            a: "Na rota do servidor próprio, os modelos que você informar. O Stella não traz um para essa rota; outros provedores podem ser configurados nas configurações."
          },
          {
            q: "Preciso de uma chave de IA para começar?",
            a: "Segundo o README, o primeiro login após a implantação de um clique no Railway não exige provedor de e-mail nem chave de IA; os recursos de IA precisam de um provedor que você adicionar."
          },
          {
            q: "Quais ordenamentos jurídicos ele cobre?",
            a: "Os clientes de registros e as ferramentas de jurisprudência são feitos por país; confira a sua jurisdição no repositório antes de depender dele."
          },
          {
            q: "O app de desktop funciona sem servidor?",
            a: "Não. Ele se conecta ao serviço hospedado ou a uma instalação própria que você aprovar no app."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Vale olhar o Stella se sua equipe jurídica consegue hospedá-lo e quer o próprio modelo por trás do agente: o projeto tem licença Apache e é desenvolvido muito ativamente. É software beta com muitos serviços, então teste antes a rota do servidor de modelos com seus arquivos. Serve a equipes com alguém que administre servidores; um advogado sozinho que queira uma ferramenta local sem administração fica melhor com um app de desktop."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README do Stella](https://github.com/stella/stella), lidos em 1º de janeiro de 2027.",
          "[Versão v0.10.1](https://github.com/stella/stella/releases/tag/v0.10.1), 1º de janeiro de 2027.",
          "[Guia de auto-hospedagem](https://github.com/stella/stella/blob/main/docs/self-hosting.md) e [documentação de versões](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[Capacidades declaradas na v0.10.1](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) e [checagem de anexos](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[README do app de desktop](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) e [implantação gerenciada](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[Política de privacidade](https://stll.app/privacy/), [termos](https://stll.app/terms/) e [informações legais](https://stll.app/imprint/).",
          "[Emulador de Atari Stella](https://github.com/stella-emu/stella), outro projeto."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Return Editor](/pt/power-local-llm/return-editor-review) — editor de contratos com IA local.",
          "[Análise do Kotaemon](/pt/power-local-llm/kotaemon-review) — chat com documentos auto-hospedado.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review) — busca e chat em equipe.",
          "[Análise do Open Notebook](/pt/power-local-llm/open-notebook-review) — cadernos de pesquisa.",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "Stellaレビュー：自前モデルで使えるOSS法務AI",
    seoTitle: "Stellaレビュー：自前モデルで使えるOSS法務AI",
    intro: "Stellaは、案件・文書・レビュー・AIエージェントを扱うオープンソースの法務ワークスペースで、チェコ・オストラバのstella labs, s.r.o.が開発しています。強みは[自分でホスティング](https://github.com/stella/stella/blob/main/docs/self-hosting.md)し、AIを自前のモデルサーバーに向けられることです。本レビューは2027年1月1日に確認したリポジトリ、セルフホストガイド、[stll.app](https://stll.app)の法務ページに基づきます。",
    metaDescription: "Stellaレビュー。案件管理、Wordエディタ、表形式レビューを備えたオープンソースの法務ワークスペースで、AIは自前のモデルサーバーで動かせます。導入と制限を解説。",
    twitterDescription: "Stellaは、AIを自前のOpenAI互換モデルサーバーで動かせるオープンソースの法務ワークスペースです。導入、必要環境、データの流れ、制限を紹介します。",
    audience: "Stellaの運用に何が必要か、ローカルモデルで何ができるか、何がマシンの外に出るかを知りたい弁護士、法務担当者、セルフホスト利用者向けです。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Stella レビュー",
    targetKeywords: [
      "stella 法務ワークスペース",
      "stll.app レビュー",
      "stella セルフホスト",
      "オープンソース 法務AI",
      "stella ollama",
      "弁護士 ローカルAI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stellaは、AIを自前のOpenAI互換サーバーで動かせるオープンソースの法務ワークスペースで、案件、Wordエディタ、表形式レビュー、エージェントが一か所にまとまっています。** **最初に確認したい制限：[v0.10.1のソースコード](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)では、モデルがそのサーバーにある場合、チャットに直接添付したPDFは拒否されます。**",
    quickAnswerTop: {
      ja: {
        question: "Stellaは無料で、ローカルモデルを使えますか？",
        answer: "コードはApache-2.0で無料です。[セルフホストガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)によれば、組織は自前のOpenAI互換サーバーでStellaのAIを動かせます。機器の費用は自己負担で、ホスティング版の料金表は公開されていません。",
        bullets: [
          "APIのアドレス、モデルID、各コンテキスト長、ツール呼び出しの可否を入力します。",
          "モデルは自分で選んで運用します。社内ネットワークなどの非公開アドレスは運用者の許可が必要です。",
          "デスクトップアプリは音声入力をパソコン上で文字起こしすることもできます。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer"
      },
      {
        label: "Stellaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Stellaとは",
        anchor: "what-is-stella"
      },
      {
        label: "はじめ方とダウンロード",
        anchor: "get-it"
      },
      {
        label: "自前のStellaサーバーを構築する手順",
        anchor: "setup"
      },
      {
        label: "自前のモデルサーバーを使う",
        anchor: "own-model-server"
      },
      {
        label: "必要なハードウェアとサービス",
        anchor: "requirements"
      },
      {
        label: "機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "StellaとReturn Editor、Kotaemonなどの比較",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "まとめ",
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
        title: "要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Stellaは、法務の案件と文書を扱う、自分でホスティングできるオープンソースのWebワークスペースで、AIエージェントを備えます。"
          },
          {
            type: "plain-terms",
            text: "法務チームが自社サーバーで動かし、案件ファイルの管理や文書レビュー、アシスタントへの質問に使うソフトです。"
          }
        ],
        items: [
          "バージョン0.10.1は2027年1月1日に公開されました。",
          "ライセンスはApache-2.0です。名称、ロゴ、アイコンは対象外で、改変版を公開・提供する場合は独自のものが必要です。",
          "プロジェクトはベータ版と称し、利用規約には不具合、変更、終了の可能性があると記されています。",
          "料金表は公開されていません。規約では一部が無料、従量制、有料になる可能性があります。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはStellaを実際に使って検証していません。挙動に関する記述はプロジェクトの文書とソースコードに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Stellaをインストールする前に",
        content: "**Stellaはデータベースと複数のサービスを必要とする本格的なサーバーアプリで、単体のダウンロードではありません。**",
        items: [
          "自前のモデルサーバーではチャット添付の扱いが異なります（下記）。",
          "既知の制限：社内ネットワーク上のモデルサーバーは、運用者がサーバー設定にアドレスを登録するまで利用できません。",
          "注意：法的助言は提供しないとプロジェクトは述べています。AIの出力は誤ることがあるため、必ず原文書で確認してください。",
          "代替候補：[Return Editor](/ja/power-local-llm/return-editor-review)、[Kotaemon](/ja/power-local-llm/kotaemon-review)、[Onyx](/ja/power-local-llm/onyx-review)、[Open Notebook](/ja/power-local-llm/open-notebook-review)。"
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "Stellaとは",
        content: [
          "**Stellaは依頼者の案件、文書、Word（.docx）エディタ、文書レビュー、AIエージェントを一つのWebワークスペースにまとめます。** [リポジトリ](https://github.com/stella/stella)はstella labsが公開しています。",
          "同名の[Atari 2600エミュレータStella](https://github.com/stella-emu/stella)とは別のプロジェクトです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "はじめ方とダウンロード",
        content: [
          "**自前の環境で動かすには端末操作とDockerが必要です。デスクトップ版は稼働中のStellaサーバーと組み合わせて使います。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "自前サーバー",
            "入手先": "[ガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)、Composeファイル、ソースからビルドするWebアプリ"
          },
          {
            "方法": "macOSアプリ",
            "入手先": "[ユニバーサル.dmg](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            "方法": "Windowsアプリ",
            "入手先": "[x64版](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64版](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            "方法": "ホスティング版プレビュー",
            "入手先": "[my.stll.app](https://my.stll.app)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[stll.app](https://stll.app)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手先": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "現行版は0.10.1です（[リリースページ](https://github.com/stella/stella/releases/tag/v0.10.1)、2027年1月1日）。[デスクトップ版README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md)によれば、アプリはStellaのOffice文書をローカルのソフトで開いて変更を書き戻し、クリップボード履歴を端末内に保持し、音声入力と録音の文字起こしを提供します。"
      },
      setup: {
        id: "setup",
        title: "自前のStellaサーバーを構築する手順",
        content: [
          "**順序は[セルフホストガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)に沿っています。**"
        ],
        numberedItems: [
          "Bun、Git、Dockerを入れ、リポジトリを複製して `bun install` を実行します。",
          "PostgreSQL 18以降、Redis互換サービス、RustFSを起動します。本番用Composeファイルはこの3つを起動しません。",
          "`deploy/selfhost/.env.example` を `deploy/selfhost/.env` にコピーし、各サービスのアドレスを記入して独自のシークレットを生成します。",
          "リリースマニフェストのAPIイメージのダイジェストを `STELLA_API_IMAGE` に設定し、`bun run selfhost:doctor` を実行します。",
          "データベースのマイグレーションを実行し、Docker Composeでサービスを起動します。",
          "Webアプリは自分の公開アドレスを指定して別途ビルドし、起動します。",
          "セットアップトークンで最初のアカウントを作り、その後 `SELFHOST_BOOTSTRAP_TOKEN` を削除します。",
          "設定、AI、モデルとプロバイダー、OpenAI互換サーバーからモデルサーバーを追加します。"
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "自前のモデルサーバーを使う",
        content: [
          "**設定、AI、モデルとプロバイダー、OpenAI互換サーバーで設定します。アドレスは `/v1` で終わります。** Stellaはモデル一覧を取得して確認し、一覧にないモデルIDは受け付けません。"
        ],
        items: [
          "既定では、サーバーは公開アドレスでHTTPS接続できる必要があります。社内ネットワークや同じ機器のサーバーは、運用者が `OPENAI_COMPATIBLE_PRIVATE_ORIGINS` に追加した場合のみ使えます。",
          "[機能定義ファイル](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts)ではこの経路のPDF入力は非対応とされ、[チャットの検査](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)は添付PDFを \"This model cannot read one of the attached documents\" というメッセージで拒否します。Word、Excel、テキスト、CSV、Markdownは[先にテキスト化される](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts)ため、この検査には引っかかりません。",
          "画像はそのまま送られ、視覚非対応のモデルは拒否します。",
          "ツール呼び出しはモデルごとの申告どおりです。エージェントを使うならツールに強いモデルを選んでください。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上はv0.10.1タグのコードに基づきます。チャットに直接添付するファイルの話で、案件に保存済みの文書をエージェントがどう読むかは示していません。"
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要なハードウェアとサービス",
        content: [
          "**ガイドはモデルサーバーのほかに次のサービスを挙げています。**"
        ],
        columns: [
          "構成要素",
          "要件"
        ],
        rows: [
          {
            "構成要素": "データベース",
            "要件": "PostgreSQL 18以降"
          },
          {
            "構成要素": "キューとキャッシュ",
            "要件": "RedisまたはValkey"
          },
          {
            "構成要素": "ファイル保存",
            "要件": "RustFS"
          },
          {
            "構成要素": "文書変換",
            "要件": "Gotenberg（Composeファイルに含む）"
          },
          {
            "構成要素": "メモリ",
            "要件": "RAM 2GB以上"
          },
          {
            "構成要素": "Webアプリ",
            "要件": "別のサーバープロセス"
          }
        ],
        note: "2GBはガイドが示すStellaの最低値で、言語モデルが使うメモリは含みません。"
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**READMEとデスクトップ版の説明には次の機能があります。**"
        ],
        items: [
          "**表形式レビュー。** 文書群から回答を抽出し、案件にひもづく表にまとめます。",
          "**承認つきエージェント。** 案件、ファイル、企業登記情報についてチャットし、出典を確認できます。",
          "**法令・判例ソース。** 判例ツールと、Companies HouseやSEC EDGARなどの登記クライアント。",
          "**匿名化。** テキストがモデルに届く前に個人を特定する情報を除く独立コンポーネント。",
          "**MCPサーバーとCLI。** 他のツールから案件や文書にアクセスできます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        content: [
          "**プロジェクトが想定する代表的な作業：**"
        ],
        items: [
          "デューデリジェンス：文書群に表形式レビューをかけ、各回答を出典で確認する。",
          "案件チャット：案件内のファイルについてエージェントに質問し、提案された操作を承認する。",
          "Word作業：デスクトップアプリで手元のOfficeに文書を開き、変更を書き戻す。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**文書が注意を促している点や見落としやすい点：**"
        ],
        items: [
          "ローカル開発で本物のAIを期待する：キーと `USE_MOCK_AI=\"false\"` を設定するまで `bun run dev` はモックAIを使います。",
          "Docker Composeで全部そろうと思う：データベース、RedisまたはValkey、RustFSは自分で運用します。",
          "Redisにキーの追い出しを許す：ガイドは `maxmemory-policy noeviction` を求めています。",
          "自前のデータベースで `DB_LOAD_GATE_EBS_SIGNAL=disabled` を忘れる：接続前にマイグレーションが止まります。",
          "RustFSの初期認証情報を使い続ける：ガイドは決して使わないよう指示しています。",
          "デスクトップ版の更新を忘れる：[リリース文書](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md)によれば、新版の公開から30日たつと、サーバーは古いデスクトップ版を拒否します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**自前サーバーではデータは自分が運用するデータベースと保存先にとどまり、プロンプトは設定したAIプロバイダーに送られます。** ホスティング版では[プライバシーポリシー](https://stll.app/privacy/)が、保存にAWSフランクフルト、製品分析にEUのPostHog、支払いにPolarを挙げています。",
          "デスクトップ版の音声入力は、音声モデルのダウンロード後にパソコン上で処理するか、クラウドで処理します。クラウド設定では音声がStellaを経てモデル提供元に送られ、AIによる文章整形でもテキストがクラウドに送られることがあります。依頼者の資料にはローカル設定を選んでください。組織は[管理設定](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)でクラウド音声入力を禁止できます。",
          "デスクトップ版には任意の活動タイムライン（ベータ機能）もあり、アプリ名と、許可した場合はウィンドウ名や文書を記録します。組織は[無効化](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)できます。ポリシーには、接続したブラウザのタブ1つをStellaのチャットが読み取り操作できる任意のChrome拡張機能も記載されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "自前のモデルサーバーを使うだけで、守秘義務やデータ保護の規則に適合するわけではありません。これは法的助言ではありません。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "StellaとReturn Editor、Kotaemonなどの比較",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "ライセンス / 価格",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Return Editor](/ja/power-local-llm/return-editor-review)",
            "対応OS": "Mac、Windows",
            "ライセンス / 価格": "非公開 / フリーミアム",
            "主な違い": "ローカルモデル同梱のデスクトップ契約書エディタ"
          },
          {
            "アプリ": "[Kotaemon](/ja/power-local-llm/kotaemon-review)",
            "対応OS": "Windows、Mac、Linux",
            "ライセンス / 価格": "Apache-2.0 / 無料",
            "主な違い": "出典つきの文書チャット"
          },
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応OS": "Web、Linux",
            "ライセンス / 価格": "MIT中核 / フリーミアム",
            "主な違い": "社内ソースを横断するチーム検索とチャット"
          },
          {
            "アプリ": "[Open Notebook](/ja/power-local-llm/open-notebook-review)",
            "対応OS": "Windows、Mac、Linux（Docker）",
            "ライセンス / 価格": "MIT / 無料",
            "主な違い": "自分の資料を使うリサーチノート"
          }
        ],
        note: "最終更新：Return Editorは2026年11月3日、Onyxは2027年1月1日、Open Notebookは2026年12月29日。Kotaemonは[メインブランチ](https://github.com/Cinnamon/kotaemon/commits/main)に2026年5月30日以降コミットがなく、保守されていない可能性があります。利用前に確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Stellaは無料ですか？",
            a: "ソースコードはApache-2.0で、自分でホスティングする分は無料です。ホスティング版の規約では、一部が無料、ベータ、従量制、有料になる可能性があります。"
          },
          {
            q: "Stellaはどのモデルを使いますか？",
            a: "自前サーバー経由では、サーバー上で指定したモデルです。この経路用のモデルは同梱されません。他のAIプロバイダーも設定で追加できます。"
          },
          {
            q: "始めるのにAIキーは必要ですか？",
            a: "READMEによれば、Railwayのワンクリック展開後の初回ログインには、メール配信サービスもAIキーも不要です。AI機能には追加するプロバイダーが必要です。"
          },
          {
            q: "どの国の法に対応していますか？",
            a: "登記クライアントと判例ツールは国ごとに作られています。利用前に自国の対応状況をリポジトリで確認してください。"
          },
          {
            q: "デスクトップ版はサーバーなしで使えますか？",
            a: "いいえ。ホスティング版か、アプリで承認した自前の環境に接続します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "自分でホスティングでき、エージェントに自前のモデルを使いたい法務チームには検討する価値があります。Apacheライセンスで、開発はとても活発です。ベータ版でサービス構成が大きいため、まず自分のファイルで上記のモデルサーバー経路を試してください。サーバーを管理できる人がいるチーム向けで、管理作業なしでローカルに使いたい一人の弁護士にはデスクトップアプリのほうが向いています。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Stellaのリポジトリ・README](https://github.com/stella/stella)（2027年1月1日確認）。",
          "[v0.10.1リリース](https://github.com/stella/stella/releases/tag/v0.10.1)（2027年1月1日）。",
          "[セルフホストガイド](https://github.com/stella/stella/blob/main/docs/self-hosting.md)と[リリース文書](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md)。",
          "[v0.10.1の機能定義](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts)と[添付ファイル検査](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)。",
          "[デスクトップ版README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md)と[管理配布](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)。",
          "[プライバシーポリシー](https://stll.app/privacy/)、[利用規約](https://stll.app/terms/)、[運営者情報](https://stll.app/imprint/)。",
          "[AtariエミュレータStella](https://github.com/stella-emu/stella)（別プロジェクト）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Return Editorレビュー](/ja/power-local-llm/return-editor-review) — ローカルAI対応の契約書エディタ。",
          "[Kotaemonレビュー](/ja/power-local-llm/kotaemon-review) — セルフホスト型の文書チャット。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review) — チーム向け検索とチャット。",
          "[Open Notebookレビュー](/ja/power-local-llm/open-notebook-review) — 調査ノート。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Stella 评测：可接自有模型的开源法务 AI",
    seoTitle: "Stella 评测：可接自有模型的开源法务 AI",
    intro: "Stella 是一款处理事项、文档、审阅并带 AI 代理的开源法务工作区，由位于捷克俄斯特拉发的 stella labs, s.r.o. 开发。它的亮点是可以[自行托管](https://github.com/stella/stella/blob/main/docs/self-hosting.md)，并让 AI 指向你自己的模型服务器。本评测基于代码仓库、自托管指南以及 [stll.app](https://stll.app) 的法律页面，查阅日期为 2027年1月1日。",
    metaDescription: "Stella 评测：开源法务工作区，集成事项管理、Word 编辑器和表格审阅，AI 可运行在你自己的模型服务器上。介绍安装步骤、硬件要求、数据流向与限制。",
    twitterDescription: "Stella 是一款开源法务工作区，AI 可运行在你自己的 OpenAI 兼容模型服务器上。安装、硬件、数据流向与限制一文看懂。",
    audience: "想了解 Stella 运行需要什么、本地模型能做什么、哪些数据会离开本机的律师、法务人员和自托管用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Stella 评测",
    targetKeywords: [
      "stella 法律工作区",
      "stll.app 评测",
      "stella 自托管",
      "开源法律AI",
      "stella ollama",
      "律师本地AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella 是一款开源法务工作区，AI 可运行在你自己的 OpenAI 兼容服务器上，事项、Word 编辑器、表格审阅和代理集于一处。** **请先确认一项限制：按其 [v0.10.1 源代码](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)，当模型位于该服务器时，直接附加到聊天中的 PDF 会被拒绝。**",
    quickAnswerTop: {
      zh: {
        question: "Stella 免费吗？能用本地模型吗？",
        answer: "代码按 Apache-2.0 免费提供，[自托管指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)称组织可以在自己的 OpenAI 兼容服务器上运行 Stella 的 AI。机器费用自理；托管服务未公布价目表。",
        bullets: [
          "你需填写 API 地址、模型 ID、各自的上下文长度，以及模型是否支持调用工具。",
          "模型由你自己选择和运行；内网服务器等私有地址须由运营者放行。",
          "桌面应用也可在本机转写口述内容。"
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
        label: "安装 Stella 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 Stella？",
        anchor: "what-is-stella"
      },
      {
        label: "上手与下载",
        anchor: "get-it"
      },
      {
        label: "如何搭建自己的 Stella 服务器",
        anchor: "setup"
      },
      {
        label: "使用自己的模型服务器",
        anchor: "own-model-server"
      },
      {
        label: "硬件要求与所需服务",
        anchor: "requirements"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "Stella 与 Return Editor、Kotaemon 等的对比",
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
        title: "要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Stella 是一款可自托管的开源网页工作区，用于处理法律事项和文档，内置 AI 代理。"
          },
          {
            type: "plain-terms",
            text: "法务团队在自己的服务器上运行它，管理卷宗、审阅文档并向助手提问。"
          }
        ],
        items: [
          "0.10.1 版本于 2027年1月1日发布。",
          "许可证：Apache-2.0。名称、徽标和图标不在授权范围内：你发布或向他人提供的修改版须使用自己的标识。",
          "项目自称处于测试阶段，服务条款说明服务可能存在缺陷、发生变更或停止提供。",
          "未公布价目表；条款称部分内容可能免费、按量计费或收费。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Stella 进行实际上手体验。关于其行为的说法来自项目文档和源代码。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Stella 之前",
        content: "**Stella 是带数据库和多项服务的完整服务器应用，并非下载即用的单个程序。**",
        items: [
          "使用自有模型服务器时，聊天附件的处理方式不同（见下文）。",
          "已知限制：内网中的模型服务器在运营者把地址写入服务器设置之前会一直被拦截。",
          "注意：项目称不提供法律意见，AI 输出可能有误，请逐条对照原文档核实。",
          "替代方案：[Return Editor](/zh/power-local-llm/return-editor-review)、[Kotaemon](/zh/power-local-llm/kotaemon-review)、[Onyx](/zh/power-local-llm/onyx-review) 或 [Open Notebook](/zh/power-local-llm/open-notebook-review)。"
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "什么是 Stella？",
        content: [
          "**Stella 把客户事项、文档、Word（.docx）编辑器、文档审阅和 AI 代理整合进一个网页工作区。** [代码仓库](https://github.com/stella/stella)由 stella labs 发布。",
          "它与同名的 [Atari 2600 模拟器 Stella](https://github.com/stella-emu/stella) 是不同的项目。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "上手与下载",
        content: [
          "**自建部署需要命令行和 Docker；桌面安装包是配合运行中的 Stella 服务器使用的配套程序。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "自托管服务器",
            "获取途径": "[指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)、Compose 文件及源码构建的网页应用"
          },
          {
            "方式": "macOS 桌面版",
            "获取途径": "[通用 .dmg](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            "方式": "Windows 桌面版",
            "获取途径": "[x64 安装包](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64 安装包](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            "方式": "托管预览版",
            "获取途径": "[my.stll.app](https://my.stll.app)"
          },
          {
            "方式": "官网",
            "获取途径": "[stll.app](https://stll.app)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "当前版本：0.10.1（[发布页](https://github.com/stella/stella/releases/tag/v0.10.1)，2027年1月1日）。[桌面版 README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) 称该应用可在本地软件中打开 Stella 的 Office 文档并回存修改，在设备上保留剪贴板历史，并提供听写和录音转写。"
      },
      setup: {
        id: "setup",
        title: "如何搭建自己的 Stella 服务器",
        content: [
          "**步骤顺序依照[自托管指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)。**"
        ],
        numberedItems: [
          "安装 Bun、Git 和 Docker，克隆仓库并运行 `bun install`。",
          "启动 PostgreSQL 18 或更高版本、兼容 Redis 的服务和 RustFS；生产环境的 Compose 文件不会启动这三项。",
          "将 `deploy/selfhost/.env.example` 复制为 `deploy/selfhost/.env`，填写各服务地址并生成自己的密钥。",
          "把发布清单中的 API 镜像摘要写入 `STELLA_API_IMAGE`，然后运行 `bun run selfhost:doctor`。",
          "执行数据库迁移，再用 Docker Compose 启动服务。",
          "使用自己的公开地址单独构建并运行网页应用。",
          "用安装令牌创建首个账户，随后删除 `SELFHOST_BOOTSTRAP_TOKEN`。",
          "在设置、AI、模型与提供商、OpenAI 兼容服务器中添加你的模型服务器。"
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "使用自己的模型服务器",
        content: [
          "**在设置、AI、模型与提供商、OpenAI 兼容服务器中配置，地址以 `/v1` 结尾。** Stella 通过请求模型列表来检查，服务器未列出的模型 ID 会被拒绝。"
        ],
        items: [
          "默认情况下，服务器须通过公网地址以 HTTPS 访问。内网或同机服务器只有在运营者将其加入 `OPENAI_COMPATIBLE_PRIVATE_ORIGINS` 后才能使用。",
          "[能力声明文件](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts)将此路径的 PDF 输入标为不支持，[聊天检查](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)会以 \"This model cannot read one of the attached documents\" 拒绝附加的 PDF。Word、Excel、纯文本、CSV 和 Markdown 文件会[先转换为文本](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts)，因此不受该检查拦截。",
          "图片会原样传递；不支持视觉的模型会拒收。",
          "工具调用以你为各模型声明的为准；要用代理，请选择善于调用工具的模型。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上依据 v0.10.1 标签的代码。仅涉及直接附加到聊天的文件，并未说明代理如何读取事项中已存的文档。"
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件要求与所需服务",
        content: [
          "**指南列出的除模型服务器外的服务如下。**"
        ],
        columns: [
          "组件",
          "要求"
        ],
        rows: [
          {
            "组件": "数据库",
            "要求": "PostgreSQL 18 或更高"
          },
          {
            "组件": "队列与缓存",
            "要求": "Redis 或 Valkey"
          },
          {
            "组件": "文件存储",
            "要求": "RustFS"
          },
          {
            "组件": "文档转换",
            "要求": "Gotenberg（含于 Compose 文件）"
          },
          {
            "组件": "内存",
            "要求": "至少 2 GB"
          },
          {
            "组件": "网页应用",
            "要求": "独立的服务器进程"
          }
        ],
        note: "2 GB 是指南给出的 Stella 最低值，不包括语言模型所需内存。"
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**README 和桌面版说明列出以下功能。**"
        ],
        items: [
          "**表格审阅。** 从一组文档中提取答案，汇成与事项关联的表格。",
          "**需审批的代理。** 围绕事项、文件和企业登记信息对话，并可预览来源。",
          "**法律资源。** 判例工具，以及 Companies House、SEC EDGAR 等登记机构的客户端。",
          "**匿名化。** 独立组件，在文本到达模型之前去除可识别身份的信息。",
          "**MCP 服务器与 CLI。** 其他工具可以访问事项和文档。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**项目描述的典型任务：**"
        ],
        items: [
          "尽职调查：对一批文档运行表格审阅，并逐条对照来源核实。",
          "事项对话：就事项中的文件向代理提问，并审批其建议的操作。",
          "Word 工作：通过桌面应用在本地 Office 打开文档并回存修改。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**项目文档提醒或容易忽略之处：**"
        ],
        items: [
          "在本地开发环境中期待真实 AI：在设置密钥和 `USE_MOCK_AI=\"false\"` 之前，`bun run dev` 使用模拟 AI。",
          "以为 Docker Compose 包办一切：数据库、Redis 或 Valkey、RustFS 需自行运行。",
          "允许 Redis 淘汰键：指南要求设置 `maxmemory-policy noeviction`。",
          "自建数据库时漏设 `DB_LOAD_GATE_EBS_SIGNAL=disabled`：迁移会在连接前停止。",
          "沿用 RustFS 默认凭据；指南要求绝不可使用。",
          "忘记更新桌面版：[发布文档](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md)称，更新版本发布满 30 天后，服务器会拒绝旧的桌面版本。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**在自己的服务器上，数据保存在你运行的数据库和存储中，提示词发送给你配置的 AI 提供商。** 对于托管服务，[隐私政策](https://stll.app/privacy/)列明存储使用法兰克福的 AWS，产品分析使用欧盟的 PostHog，支付使用 Polar。",
          "桌面应用的听写可在下载语音模型后于本机运行，也可在云端运行。云端设置下，音频会发送给 Stella 再转给模型提供商；AI 文本整理也可能把文字发到云端。处理客户材料请选本地设置。组织可通过[受管设置](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)禁用云端听写。",
          "桌面应用还有一个可选的活动时间线（测试功能），记录应用名称，经允许后还记录窗口标题和文档；组织可以[将其关闭](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)。政策还介绍了一个可选的 Chrome 扩展，可让 Stella 聊天读取并操作你连接的一个浏览器标签页。"
        ],
        callouts: [
          {
            type: "note",
            text: "仅使用自有模型服务器并不能使部署自动符合职业保密或数据保护规定。本文不构成法律意见。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella 与 Return Editor、Kotaemon 等的对比",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "许可证 / 价格",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Return Editor](/zh/power-local-llm/return-editor-review)",
            "平台": "Mac、Windows",
            "许可证 / 价格": "闭源 / 免费增值",
            "主要区别": "内置本地模型的桌面合同编辑器"
          },
          {
            "应用": "[Kotaemon](/zh/power-local-llm/kotaemon-review)",
            "平台": "Windows、Mac、Linux",
            "许可证 / 价格": "Apache-2.0 / 免费",
            "主要区别": "带引用的文档对话"
          },
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "网页、Linux",
            "许可证 / 价格": "MIT 核心 / 免费增值",
            "主要区别": "面向团队的企业资料搜索与对话"
          },
          {
            "应用": "[Open Notebook](/zh/power-local-llm/open-notebook-review)",
            "平台": "Windows、Mac、Linux（Docker）",
            "许可证 / 价格": "MIT / 免费",
            "主要区别": "基于自有资料的研究笔记"
          }
        ],
        note: "最近更新：Return Editor 2026年11月3日，Onyx 2027年1月1日，Open Notebook 2026年12月29日。Kotaemon [主分支](https://github.com/Cinnamon/kotaemon/commits/main)自 2026年5月30日以来没有提交，可能已无人维护，使用前请核实。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Stella 免费吗？",
            a: "源代码按 Apache-2.0 免费供自行托管。托管服务条款称部分内容可能免费、处于测试、按量计费或收费。"
          },
          {
            q: "Stella 使用什么模型？",
            a: "走自有服务器路径时，使用你在服务器上列出的模型。Stella 不为此路径自带模型；也可在设置中配置其他 AI 提供商。"
          },
          {
            q: "启动 Stella 需要 AI 密钥吗？",
            a: "README 称，在 Railway 一键部署后首次登录既不需要邮件服务商，也不需要 AI 密钥；AI 功能需要你添加提供商。"
          },
          {
            q: "覆盖哪些法域？",
            a: "登记客户端和判例工具按国家分别构建，使用前请在仓库中确认你所在法域。"
          },
          {
            q: "桌面应用能脱离服务器使用吗？",
            a: "不能。它连接到托管服务或你在应用中批准的自托管实例。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "对有能力自行托管、希望代理背后使用自有模型的法务团队，Stella 值得一试：项目采用 Apache 许可证，开发非常活跃。它仍是测试版软件且服务组件较多，请先用自己的文件试走上述模型服务器路径。它适合有人管理服务器的团队；只想要一个无需运维的本地工具的独立律师，更适合桌面应用。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Stella 代码仓库与 README](https://github.com/stella/stella)，2027年1月1日查阅。",
          "[v0.10.1 版本](https://github.com/stella/stella/releases/tag/v0.10.1)，2027年1月1日。",
          "[自托管指南](https://github.com/stella/stella/blob/main/docs/self-hosting.md)与[发布文档](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md)。",
          "[v0.10.1 的能力声明](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts)与[聊天附件检查](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)。",
          "[桌面应用 README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md)与[受管部署](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)。",
          "[隐私政策](https://stll.app/privacy/)、[服务条款](https://stll.app/terms/)与[公司信息页](https://stll.app/imprint/)。",
          "[Atari 模拟器 Stella](https://github.com/stella-emu/stella)，另一个项目。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Return Editor 评测](/zh/power-local-llm/return-editor-review) — 带本地 AI 的合同编辑器。",
          "[Kotaemon 评测](/zh/power-local-llm/kotaemon-review) — 自托管文档问答。",
          "[Onyx 评测](/zh/power-local-llm/onyx-review) — 团队搜索与对话。",
          "[Open Notebook 评测](/zh/power-local-llm/open-notebook-review) — 研究笔记本。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整清单。"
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
    title: "مراجعة Stella: ذكاء قانوني مفتوح المصدر بنموذجك",
    seoTitle: "مراجعة Stella: ذكاء قانوني مفتوح المصدر بنموذجك",
    intro: "Stella مساحة عمل قانونية مفتوحة المصدر للقضايا والمستندات والمراجعة مع وكيل ذكاء اصطناعي، من تطوير stella labs, s.r.o. في أوسترافا بالتشيك. ميزتها الأبرز أنك تستطيع [استضافتها بنفسك](https://github.com/stella/stella/blob/main/docs/self-hosting.md) وتوجيه ذكائها الاصطناعي إلى خادم نماذجك. تستند هذه المراجعة إلى المستودع ودليل الاستضافة الذاتية والصفحات القانونية في [stll.app](https://stll.app)، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة Stella: مساحة عمل قانونية مفتوحة المصدر للقضايا مع محرر Word ومراجعة جدولية، ويمكن تشغيل ذكائها الاصطناعي على خادم نماذجك الخاص.",
    twitterDescription: "Stella مساحة عمل قانونية مفتوحة المصدر يمكن تشغيل ذكائها الاصطناعي على خادم نماذج خاص بك. الإعداد والعتاد وتدفق البيانات والحدود.",
    audience: "المحامون وفرق الشؤون القانونية ومحبو الاستضافة الذاتية الذين يريدون معرفة متطلبات Stella وما يقدر عليه النموذج المحلي فيها وما يغادر أجهزتهم.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Stella",
    targetKeywords: [
      "stella مساحة عمل قانونية",
      "مراجعة stll.app",
      "استضافة stella ذاتيًا",
      "ذكاء اصطناعي قانوني مفتوح المصدر",
      "stella ollama",
      "ذكاء اصطناعي محلي للمحامين"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella مساحة عمل قانونية مفتوحة المصدر يمكن تشغيل ذكائها الاصطناعي على خادم متوافق مع OpenAI تملكه، مع القضايا ومحرر Word والمراجعة الجدولية والوكيل في مكان واحد.** **حدّ يجدر التحقق منه أولاً: وفق [الشيفرة المصدرية للإصدار v0.10.1](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)، يُرفض ملف PDF المرفق مباشرة بالمحادثة عندما يكون النموذج على ذلك الخادم.**",
    quickAnswerTop: {
      ar: {
        question: "هل Stella مجانية، وهل تعمل بنموذج محلي؟",
        answer: "الشيفرة مجانية برخصة Apache-2.0، ويذكر [دليل الاستضافة الذاتية](https://github.com/stella/stella/blob/main/docs/self-hosting.md) أن المؤسسة تستطيع تشغيل ذكاء Stella على خادمها المتوافق مع OpenAI. تكلفة الأجهزة عليك، ولا توجد قائمة أسعار منشورة للخدمة المستضافة.",
        bullets: [
          "تدخل عنوان الواجهة البرمجية ومعرّفات النماذج ونافذة السياق لكل منها وما إذا كان النموذج يستدعي الأدوات.",
          "أنت من يختار النموذج ويشغّله؛ والعنوان الخاص، مثل خادم في شبكتك، يجب أن يسمح به المشغّل.",
          "يستطيع تطبيق سطح المكتب أيضاً تفريغ الإملاء على حاسوبك."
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
        label: "قبل تثبيت Stella",
        anchor: "before-you-install"
      },
      {
        label: "ما هي Stella؟",
        anchor: "what-is-stella"
      },
      {
        label: "البدء والتنزيل",
        anchor: "get-it"
      },
      {
        label: "كيف تجهّز خادم Stella خاصاً بك",
        anchor: "setup"
      },
      {
        label: "استخدام خادم النماذج الخاص بك",
        anchor: "own-model-server"
      },
      {
        label: "متطلبات العتاد والخدمات",
        anchor: "requirements"
      },
      {
        label: "الميزات",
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "Stella مقارنة مع Return Editor وKotaemon وغيرهما",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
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
        title: "الخلاصة",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Stella مساحة عمل ويب مفتوحة المصدر وقابلة للاستضافة الذاتية للقضايا والمستندات القانونية، مع وكيل ذكاء اصطناعي."
          },
          {
            type: "plain-terms",
            text: "يشغّلها فريق قانوني على خوادمه لحفظ الملفات ومراجعة المستندات وسؤال مساعد عنها."
          }
        ],
        items: [
          "صدر الإصدار 0.10.1 في 1 يناير 2027.",
          "الرخصة Apache-2.0. لا تشمل الاسم والشعار والأيقونات: فالنسخة المعدّلة التي تنشرها أو تقدّمها لغيرك تحتاج إلى هوية خاصة بها.",
          "يصف المشروع نفسه بأنه تجريبي، وتقول شروطه إن الخدمة قد تحتوي عيوباً أو تتغير أو تتوقف.",
          "لا توجد قائمة أسعار منشورة؛ وتقول الشروط إن أجزاء قد تكون مجانية أو حسب الاستخدام أو مدفوعة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تجرّب PromptQuorum برنامج Stella عملياً. ما يرد عن سلوكه مصدره وثائق المشروع وشيفرته."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Stella",
        content: "**Stella تطبيق خادم كامل بقاعدة بيانات وعدة خدمات، وليست تنزيلاً واحداً.**",
        items: [
          "تتصرف مرفقات المحادثة بشكل مختلف مع خادم نماذجك الخاص (انظر أدناه).",
          "حدّ معروف: يبقى خادم النماذج في شبكتك محظوراً إلى أن يدرج المشغّل عنوانه في إعدادات الخادم.",
          "تنبيه: يقول المشروع إنه لا يقدّم استشارة قانونية وإن مخرجات الذكاء الاصطناعي قد تخطئ، فتحقق من كل إجابة في المستند الأصلي.",
          "بدائل: [Return Editor](/ar/power-local-llm/return-editor-review) أو [Kotaemon](/ar/power-local-llm/kotaemon-review) أو [Onyx](/ar/power-local-llm/onyx-review) أو [Open Notebook](/ar/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "ما هي Stella؟",
        content: [
          "**تجمع Stella قضايا الموكلين والمستندات ومحرر Word (‏.docx) ومراجعة المستندات ووكيل ذكاء اصطناعي في مساحة ويب واحدة.** و[المستودع](https://github.com/stella/stella) تنشره stella labs.",
          "وهي ليست [محاكي Atari 2600 المسمى Stella](https://github.com/stella-emu/stella)، فذلك مشروع مختلف."
        ]
      },
      getIt: {
        id: "get-it",
        title: "البدء والتنزيل",
        content: [
          "**للتشغيل على بنيتك تحتاج إلى سطر الأوامر وDocker؛ أما مثبّتات سطح المكتب فهي مرافقة لخادم Stella عامل.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "خادم ذاتي",
            "كيفية الحصول عليه": "[الدليل](https://github.com/stella/stella/blob/main/docs/self-hosting.md) وملف Compose وتطبيق ويب يُبنى من المصدر"
          },
          {
            "الخيار": "تطبيق macOS",
            "كيفية الحصول عليه": "[ملف .dmg الشامل](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            "الخيار": "تطبيق Windows",
            "كيفية الحصول عليه": "[مثبّت x64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [مثبّت ARM64](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            "الخيار": "معاينة مستضافة",
            "كيفية الحصول عليه": "[my.stll.app](https://my.stll.app)"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[stll.app](https://stll.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "الإصدار الحالي: 0.10.1 ([صفحة الإصدار](https://github.com/stella/stella/releases/tag/v0.10.1)، 1 يناير 2027). يصف [ملف README لسطح المكتب](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) تطبيقاً يفتح مستندات Office من Stella في برامجك المحلية ويحفظ التعديلات، ويحتفظ بسجل حافظة على جهازك، ويوفر الإملاء وتفريغ التسجيلات."
      },
      setup: {
        id: "setup",
        title: "كيف تجهّز خادم Stella خاصاً بك",
        content: [
          "**يتبع هذا الترتيب [دليل الاستضافة الذاتية](https://github.com/stella/stella/blob/main/docs/self-hosting.md).**"
        ],
        numberedItems: [
          "ثبّت Bun وGit وDocker، ثم استنسخ المستودع ونفّذ `bun install`.",
          "شغّل PostgreSQL 18 أو أحدث وخدمة متوافقة مع Redis وRustFS؛ فملف Compose الإنتاجي لا يشغّل هذه الثلاثة.",
          "انسخ `deploy/selfhost/.env.example` إلى `deploy/selfhost/.env` واملأ عناوين خدماتك وولّد أسرارك الخاصة.",
          "انسخ بصمة صورة API من بيان الإصدار إلى `STELLA_API_IMAGE` ثم نفّذ `bun run selfhost:doctor`.",
          "نفّذ ترحيل قاعدة البيانات ثم شغّل الخدمات بـ Docker Compose.",
          "ابنِ تطبيق الويب وشغّله على حدة بعناوينك العامة.",
          "أنشئ الحساب الأول برمز الإعداد ثم احذف `SELFHOST_BOOTSTRAP_TOKEN`.",
          "أضف خادم نماذجك من الإعدادات، الذكاء الاصطناعي، النماذج والمزوّدون، خادم متوافق مع OpenAI."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "استخدام خادم النماذج الخاص بك",
        content: [
          "**يُضبط من الإعدادات، الذكاء الاصطناعي، النماذج والمزوّدون، خادم متوافق مع OpenAI؛ وينتهي العنوان بـ `/v1`.** تتحقق Stella بطلب قائمة النماذج وترفض أي معرّف نموذج لا يدرجه الخادم."
        ],
        items: [
          "افتراضياً يجب الوصول إلى الخادم عبر HTTPS على عنوان عام. ولا يعمل خادم في شبكتك أو على الجهاز نفسه إلا إذا أضافه المشغّل إلى `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`.",
          "يصنّف [ملف القدرات](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) إدخال PDF غير مدعوم في هذا المسار، و[فحص المحادثة](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts) يرفض ملف PDF المرفق برسالة \"This model cannot read one of the attached documents\". أما ملفات Word وExcel والنص العادي وCSV وMarkdown فتُ[حوَّل إلى نص أولاً](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts) فلا يوقفها هذا الفحص.",
          "تُمرَّر الصور كما هي؛ ويرفضها النموذج الذي لا يدعم الرؤية.",
          "استدعاء الأدوات هو ما تصرّح به لكل نموذج، فاختر نموذجاً يجيد الأدوات إن أردت الوكيل."
        ],
        callouts: [
          {
            type: "note",
            text: "هذا مستمد من شيفرة الوسم v0.10.1. ويخص الملفات المرفقة مباشرة بالمحادثة، ولا يقول شيئاً عن قراءة الوكيل للمستندات المحفوظة داخل قضية."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد والخدمات",
        content: [
          "**يذكر الدليل الخدمات التالية إلى جانب خادم النماذج.**"
        ],
        columns: [
          "المكوّن",
          "المتطلب"
        ],
        rows: [
          {
            "المكوّن": "قاعدة البيانات",
            "المتطلب": "PostgreSQL 18 أو أحدث"
          },
          {
            "المكوّن": "الطوابير والتخزين المؤقت",
            "المتطلب": "Redis أو Valkey"
          },
          {
            "المكوّن": "تخزين الملفات",
            "المتطلب": "RustFS"
          },
          {
            "المكوّن": "تحويل المستندات",
            "المتطلب": "Gotenberg (ضمن ملف Compose)"
          },
          {
            "المكوّن": "الذاكرة",
            "المتطلب": "2 غيغابايت RAM على الأقل"
          },
          {
            "المكوّن": "تطبيق الويب",
            "المتطلب": "عملية خادم منفصلة"
          }
        ],
        note: "رقم 2 غيغابايت هو الحد الأدنى في الدليل لـ Stella، ولا يشمل الذاكرة التي يحتاجها نموذجك اللغوي."
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**يذكر ملف README ووصف تطبيق سطح المكتب هذه الميزات.**"
        ],
        items: [
          "**المراجعة الجدولية.** إجابات مستخرجة من مجموعة مستندات في جدول مرتبط بالقضية.",
          "**وكيل بموافقات.** محادثة حول القضايا والملفات وسجلات الشركات مع معاينة المصادر.",
          "**مصادر قانونية.** أدوات للأحكام القضائية وعملاء لسجلات مثل Companies House وSEC EDGAR.",
          "**إخفاء الهوية.** مكوّن منفصل يزيل البيانات المعرِّفة قبل وصول النص إلى النموذج.",
          "**خادم MCP وCLI.** يمكن لأدوات أخرى الوصول إلى القضايا والمستندات."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        content: [
          "**مهام نموذجية يصفها المشروع:**"
        ],
        items: [
          "الفحص النافي للجهالة: شغّل مراجعة جدولية على مجموعة مستندات وتحقق من كل إجابة في مصدرها.",
          "محادثة القضية: اسأل الوكيل عن ملفاتها ووافق على الإجراءات التي يقترحها.",
          "العمل على Word: افتح المستند في Office المحلي عبر تطبيق سطح المكتب واحفظ التعديلات."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**نقاط تحذّر منها الوثائق أو يسهل تفويتها:**"
        ],
        items: [
          "توقع ذكاء حقيقي في التشغيل التطويري المحلي: يستخدم `bun run dev` ذكاءً وهمياً حتى تضبط المفاتيح و`USE_MOCK_AI=\"false\"`.",
          "افتراض أن Docker Compose يوفر كل شيء: قاعدة البيانات وRedis أو Valkey وRustFS تشغّلها أنت.",
          "ترك Redis يحذف المفاتيح: يطلب الدليل `maxmemory-policy noeviction`.",
          "نسيان `DB_LOAD_GATE_EBS_SIGNAL=disabled` مع قاعدة بيانات ذاتية: يتوقف الترحيل قبل الاتصال.",
          "الإبقاء على بيانات دخول RustFS الافتراضية؛ يقول الدليل ألا تُستخدم أبداً.",
          "إهمال تحديث سطح المكتب: تقول [وثيقة الإصدارات](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md) إن الخادم يرفض إصدار سطح المكتب بعد مرور 30 يوماً على نشر إصدار أحدث."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**على خادمك تبقى البيانات في قاعدة البيانات والتخزين اللذين تشغّلهما، وتذهب الطلبات إلى مزوّد الذكاء الاصطناعي الذي تضبطه.** وفي الخدمة المستضافة تذكر [سياسة الخصوصية](https://stll.app/privacy/) خدمة AWS في فرانكفورت للتخزين وPostHog في الاتحاد الأوروبي لتحليلات المنتج وPolar للمدفوعات.",
          "في تطبيق سطح المكتب يعمل الإملاء على حاسوبك بعد تنزيل نموذج صوتي، أو في السحابة. في الإعداد السحابي يُرسل الصوت إلى Stella ثم إلى مزوّد النموذج، وقد يرسل تنقيح النص بالذكاء الاصطناعي نصك إلى السحابة أيضاً. اختر الإعداد المحلي لمواد الموكلين. وتستطيع المؤسسات حظر الإملاء السحابي عبر [إعداد مُدار](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "يتضمن تطبيق سطح المكتب أيضاً خطاً زمنياً اختيارياً للنشاط، وهي ميزة تجريبية تسجّل أسماء التطبيقات، وعند السماح عناوين النوافذ والمستندات؛ وتستطيع المؤسسات [إيقافه](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). وتصف السياسة كذلك إضافة Chrome اختيارية تتيح لمحادثة Stella قراءة تبويب تربطه والتحكم فيه."
        ],
        callouts: [
          {
            type: "note",
            text: "استخدام خادم نماذجك الخاص لا يجعل الإعداد وحده متوافقاً مع السر المهني أو قواعد حماية البيانات. هذا ليس استشارة قانونية."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella مقارنة مع Return Editor وKotaemon وغيرهما",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص / السعر",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Return Editor](/ar/power-local-llm/return-editor-review)",
            "المنصات": "Mac وWindows",
            "الترخيص / السعر": "مغلق المصدر / مجاني جزئياً",
            "الفرق الأساسي": "محرر عقود مكتبي بنموذج محلي مضمّن"
          },
          {
            "التطبيق": "[Kotaemon](/ar/power-local-llm/kotaemon-review)",
            "المنصات": "Windows وMac وLinux",
            "الترخيص / السعر": "Apache-2.0 / مجاني",
            "الفرق الأساسي": "محادثة مستندات مع استشهادات"
          },
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "الويب وLinux",
            "الترخيص / السعر": "نواة MIT / مجاني جزئياً",
            "الفرق الأساسي": "بحث ومحادثة للفريق عبر مصادر الشركة"
          },
          {
            "التطبيق": "[Open Notebook](/ar/power-local-llm/open-notebook-review)",
            "المنصات": "Windows وMac وLinux (Docker)",
            "الترخيص / السعر": "MIT / مجاني",
            "الفرق الأساسي": "دفاتر بحثية فوق مصادرك"
          }
        ],
        note: "آخر التحديثات: Return Editor في 3 نوفمبر 2026، وOnyx في 1 يناير 2027، وOpen Notebook في 29 ديسمبر 2026. لم يتلقَّ [الفرع الرئيسي لـ Kotaemon](https://github.com/Cinnamon/kotaemon/commits/main) أي تعديل منذ 30 مايو 2026، فقد يكون بلا صيانة؛ تحقق قبل الاعتماد عليه."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Stella مجانية؟",
            a: "الشيفرة المصدرية مجانية برخصة Apache-2.0 لمن يستضيفها بنفسه. وتقول شروط الخدمة المستضافة إن أجزاء قد تكون مجانية أو تجريبية أو حسب الاستخدام أو مدفوعة."
          },
          {
            q: "أي نموذج ذكاء اصطناعي تستخدمه Stella؟",
            a: "في مسار الخادم الخاص: النماذج التي تدرجها من خادمك. لا تأتي Stella بنموذج لهذا المسار، ويمكن إعداد مزوّدين آخرين في الإعدادات."
          },
          {
            q: "هل أحتاج مفتاح ذكاء اصطناعي للبدء؟",
            a: "يقول ملف README إن أول دخول بعد النشر بنقرة واحدة على Railway لا يحتاج مزوّد بريد ولا مفتاحاً؛ أما ميزات الذكاء الاصطناعي فتحتاج مزوّداً تضيفه."
          },
          {
            q: "ما الأنظمة القانونية التي يغطيها؟",
            a: "عملاء السجلات وأدوات الأحكام مبنية لكل بلد على حدة؛ تحقق من بلدك في المستودع قبل الاعتماد عليه."
          },
          {
            q: "هل يعمل تطبيق سطح المكتب بلا خادم؟",
            a: "لا. يتصل بالخدمة المستضافة أو بنسخة ذاتية توافق عليها داخل التطبيق."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "تستحق Stella الاطلاع للفرق القانونية القادرة على استضافتها والراغبة في نموذجها الخاص خلف الوكيل: فالمشروع برخصة Apache ويُطوَّر بنشاط كبير. لكنه برنامج تجريبي بخدمات كثيرة، فجرّب مسار خادم النماذج أعلاه بملفاتك أولاً. يناسب فريقاً فيه من يدير الخوادم؛ أما المحامي المنفرد الذي يريد أداة محلية بلا إدارة فالأنسب له تطبيق سطح مكتب."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع Stella وملف README](https://github.com/stella/stella)، قُرئا في 1 يناير 2027.",
          "[الإصدار v0.10.1](https://github.com/stella/stella/releases/tag/v0.10.1)، 1 يناير 2027.",
          "[دليل الاستضافة الذاتية](https://github.com/stella/stella/blob/main/docs/self-hosting.md) و[وثيقة الإصدارات](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[قدرات الإصدار v0.10.1](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts) و[فحص مرفقات المحادثة](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[ملف README لتطبيق سطح المكتب](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md) و[النشر المُدار](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[سياسة الخصوصية](https://stll.app/privacy/) و[الشروط](https://stll.app/terms/) و[بيانات الناشر](https://stll.app/imprint/).",
          "[محاكي Atari المسمى Stella](https://github.com/stella-emu/stella)، مشروع آخر."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Return Editor](/ar/power-local-llm/return-editor-review) — محرر عقود بذكاء اصطناعي محلي.",
          "[مراجعة Kotaemon](/ar/power-local-llm/kotaemon-review) — محادثة مستندات ذاتية الاستضافة.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review) — بحث ومحادثة للفرق.",
          "[مراجعة Open Notebook](/ar/power-local-llm/open-notebook-review) — دفاتر بحث.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Stella 리뷰: 내 모델로 쓰는 오픈소스 법률 AI",
    seoTitle: "Stella 리뷰: 내 모델로 쓰는 오픈소스 법률 AI",
    intro: "Stella는 사건, 문서, 검토, AI 에이전트를 다루는 오픈소스 법률 워크스페이스로, 체코 오스트라바의 stella labs, s.r.o.가 만듭니다. 강점은 [직접 호스팅](https://github.com/stella/stella/blob/main/docs/self-hosting.md)하고 AI를 자체 모델 서버로 연결할 수 있다는 점입니다. 이 리뷰는 저장소, 셀프 호스팅 안내서, [stll.app](https://stll.app)의 법률 페이지를 바탕으로 하며 2027년 1월 1일에 확인했습니다.",
    metaDescription: "Stella 리뷰: 사건 관리, Word 편집기, 표 형식 검토를 갖춘 오픈소스 법률 워크스페이스이며 AI를 자체 모델 서버에서 돌릴 수 있습니다. 설치와 제한을 정리합니다.",
    twitterDescription: "Stella는 AI를 자체 OpenAI 호환 모델 서버에서 돌릴 수 있는 오픈소스 법률 워크스페이스입니다. 설치, 하드웨어, 데이터 흐름, 제한을 정리합니다.",
    audience: "Stella를 운영하려면 무엇이 필요한지, 로컬 모델로 무엇이 되는지, 무엇이 기기 밖으로 나가는지 알고 싶은 변호사, 법무 담당자, 셀프 호스팅 사용자를 위한 글입니다.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Stella 리뷰",
    targetKeywords: [
      "stella 법률 워크스페이스",
      "stll.app 리뷰",
      "stella 셀프 호스팅",
      "오픈소스 법률 AI",
      "stella ollama",
      "변호사 로컬 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Stella는 AI를 자체 OpenAI 호환 서버에서 돌릴 수 있는 오픈소스 법률 워크스페이스로, 사건, Word 편집기, 표 형식 검토, 에이전트가 한곳에 있습니다.** **먼저 확인할 제한: [v0.10.1 소스 코드](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)에 따르면 모델이 그 서버에 있을 때 채팅에 직접 첨부한 PDF는 거부됩니다.**",
    quickAnswerTop: {
      ko: {
        question: "Stella는 무료이며 로컬 모델을 쓸 수 있나요?",
        answer: "코드는 Apache-2.0으로 무료이고, [셀프 호스팅 안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md)는 조직이 자체 OpenAI 호환 서버에서 Stella의 AI를 돌릴 수 있다고 설명합니다. 장비 비용은 본인 부담이며 호스팅 서비스의 가격표는 공개되어 있지 않습니다.",
        bullets: [
          "API 주소, 모델 ID, 각 컨텍스트 길이, 도구 호출 여부를 입력합니다.",
          "모델은 직접 골라 운영하며, 내부망 서버 같은 비공개 주소는 운영자가 허용해야 합니다.",
          "데스크톱 앱은 받아쓰기를 내 컴퓨터에서 전사할 수도 있습니다."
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
        label: "Stella 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Stella란?",
        anchor: "what-is-stella"
      },
      {
        label: "시작하기와 다운로드",
        anchor: "get-it"
      },
      {
        label: "자체 Stella 서버 설정 방법",
        anchor: "setup"
      },
      {
        label: "자체 모델 서버 사용하기",
        anchor: "own-model-server"
      },
      {
        label: "하드웨어 요구 사항과 서비스",
        anchor: "requirements"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "Stella와 Return Editor, Kotaemon 등의 비교",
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
        title: "요약",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Stella는 법률 사건과 문서를 다루는, 직접 호스팅할 수 있는 오픈소스 웹 워크스페이스이며 AI 에이전트를 갖추고 있습니다."
          },
          {
            type: "plain-terms",
            text: "법무팀이 자체 서버에서 운영하며 사건 파일을 관리하고 문서를 검토하고 도우미에게 묻는 소프트웨어입니다."
          }
        ],
        items: [
          "0.10.1 버전은 2027년 1월 1일에 출시되었습니다.",
          "라이선스는 Apache-2.0입니다. 이름, 로고, 아이콘은 포함되지 않아, 수정본을 배포하거나 남에게 제공하려면 자체 표시를 써야 합니다.",
          "프로젝트는 베타라고 밝히며, 이용약관에는 서비스에 결함이 있거나 변경·중단될 수 있다고 되어 있습니다.",
          "가격표는 공개되지 않았고, 약관은 일부가 무료, 사용량 과금 또는 유료일 수 있다고 합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Stella를 직접 사용해 검증하지 않았습니다. 동작에 관한 설명은 프로젝트 문서와 소스 코드에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Stella 설치 전에",
        content: "**Stella는 데이터베이스와 여러 서비스가 필요한 완전한 서버 애플리케이션이며, 파일 하나를 내려받는 방식이 아닙니다.**",
        items: [
          "자체 모델 서버에서는 채팅 첨부 파일의 처리가 다릅니다(아래 참조).",
          "알려진 제한: 내부망의 모델 서버는 운영자가 서버 설정에 주소를 등록하기 전까지 차단됩니다.",
          "주의: 프로젝트는 법률 자문을 제공하지 않는다고 밝히며 AI 출력은 틀릴 수 있으니 원문서로 확인하세요.",
          "대안: [Return Editor](/ko/power-local-llm/return-editor-review), [Kotaemon](/ko/power-local-llm/kotaemon-review), [Onyx](/ko/power-local-llm/onyx-review), [Open Notebook](/ko/power-local-llm/open-notebook-review)."
        ]
      },
      overview: {
        id: "what-is-stella",
        title: "Stella란?",
        content: [
          "**Stella는 의뢰인 사건, 문서, Word(.docx) 편집기, 문서 검토, AI 에이전트를 하나의 웹 워크스페이스에 담습니다.** [저장소](https://github.com/stella/stella)는 stella labs가 공개합니다.",
          "같은 이름의 [Atari 2600 에뮬레이터 Stella](https://github.com/stella-emu/stella)와는 다른 프로젝트입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "시작하기와 다운로드",
        content: [
          "**자체 인프라에서 돌리려면 터미널과 Docker가 필요하며, 데스크톱 설치 파일은 실행 중인 Stella 서버와 함께 쓰는 보조 프로그램입니다.**"
        ],
        columns: [
          "방법",
          "받는 곳"
        ],
        rows: [
          {
            "방법": "자체 서버",
            "받는 곳": "[안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md), Compose 파일, 소스로 빌드하는 웹 앱"
          },
          {
            "방법": "macOS 앱",
            "받는 곳": "[유니버설 .dmg](https://github.com/stella/stella/releases/download/v0.10.1/Stella-macos-universal.dmg)"
          },
          {
            "방법": "Windows 앱",
            "받는 곳": "[x64 설치 파일](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-x64-setup.exe) / [ARM64 설치 파일](https://github.com/stella/stella/releases/download/v0.10.1/Stella-windows-arm64-setup.exe)"
          },
          {
            "방법": "호스팅 미리보기",
            "받는 곳": "[my.stll.app](https://my.stll.app)"
          },
          {
            "방법": "웹사이트",
            "받는 곳": "[stll.app](https://stll.app)"
          },
          {
            "방법": "개인정보처리방침",
            "받는 곳": "[stll.app/privacy](https://stll.app/privacy/)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[github.com/stella/stella](https://github.com/stella/stella)"
          }
        ],
        note: "현재 버전: 0.10.1([릴리스 페이지](https://github.com/stella/stella/releases/tag/v0.10.1), 2027년 1월 1일). [데스크톱 README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md)에 따르면 이 앱은 Stella의 Office 문서를 로컬 프로그램에서 열고 수정 내용을 저장하며, 기기에 클립보드 기록을 보관하고, 받아쓰기와 녹음 전사를 제공합니다."
      },
      setup: {
        id: "setup",
        title: "자체 Stella 서버 설정 방법",
        content: [
          "**순서는 [셀프 호스팅 안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md)를 따릅니다.**"
        ],
        numberedItems: [
          "Bun, Git, Docker를 설치하고 저장소를 복제한 뒤 `bun install`을 실행합니다.",
          "PostgreSQL 18 이상, Redis 호환 서비스, RustFS를 실행합니다. 운영용 Compose 파일은 이 세 가지를 시작하지 않습니다.",
          "`deploy/selfhost/.env.example`을 `deploy/selfhost/.env`로 복사해 서비스 주소를 입력하고 비밀값을 직접 생성합니다.",
          "릴리스 매니페스트의 API 이미지 다이제스트를 `STELLA_API_IMAGE`에 넣고 `bun run selfhost:doctor`를 실행합니다.",
          "데이터베이스 마이그레이션을 실행한 뒤 Docker Compose로 서비스를 시작합니다.",
          "웹 앱은 자신의 공개 주소로 따로 빌드해 실행합니다.",
          "설정 토큰으로 첫 계정을 만든 뒤 `SELFHOST_BOOTSTRAP_TOKEN`을 삭제합니다.",
          "설정, AI, 모델 및 제공업체, OpenAI 호환 서버에서 모델 서버를 추가합니다."
        ]
      },
      ownModel: {
        id: "own-model-server",
        title: "자체 모델 서버 사용하기",
        content: [
          "**설정, AI, 모델 및 제공업체, OpenAI 호환 서버에서 설정하며 주소는 `/v1`로 끝납니다.** Stella는 모델 목록을 요청해 확인하고, 목록에 없는 모델 ID는 거부합니다."
        ],
        items: [
          "기본적으로 서버는 공개 주소에서 HTTPS로 접근할 수 있어야 합니다. 내부망이나 같은 기기의 서버는 운영자가 `OPENAI_COMPATIBLE_PRIVATE_ORIGINS`에 추가해야만 동작합니다.",
          "[기능 정의 파일](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts)은 이 경로의 PDF 입력을 지원하지 않음으로 표시하고, [채팅 검사](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts)는 첨부한 PDF를 \"This model cannot read one of the attached documents\" 메시지로 거부합니다. Word, Excel, 일반 텍스트, CSV, Markdown 파일은 [먼저 텍스트로 변환](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/upload-files.ts)되므로 이 검사에 걸리지 않습니다.",
          "이미지는 그대로 전달되며, 비전을 지원하지 않는 모델은 거부합니다.",
          "도구 호출은 모델별로 선언한 대로이므로 에이전트를 쓰려면 도구를 잘 다루는 모델을 고르세요."
        ],
        callouts: [
          {
            type: "note",
            text: "위 내용은 v0.10.1 태그의 코드에 근거합니다. 채팅에 직접 첨부한 파일에 관한 것이며, 사건에 저장된 문서를 에이전트가 어떻게 읽는지는 말해 주지 않습니다."
          }
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 요구 사항과 서비스",
        content: [
          "**안내서는 모델 서버 외에 다음 서비스를 나열합니다.**"
        ],
        columns: [
          "구성 요소",
          "요구 사항"
        ],
        rows: [
          {
            "구성 요소": "데이터베이스",
            "요구 사항": "PostgreSQL 18 이상"
          },
          {
            "구성 요소": "대기열과 캐시",
            "요구 사항": "Redis 또는 Valkey"
          },
          {
            "구성 요소": "파일 저장소",
            "요구 사항": "RustFS"
          },
          {
            "구성 요소": "문서 변환",
            "요구 사항": "Gotenberg(Compose 파일에 포함)"
          },
          {
            "구성 요소": "메모리",
            "요구 사항": "RAM 2GB 이상"
          },
          {
            "구성 요소": "웹 앱",
            "요구 사항": "별도 서버 프로세스"
          }
        ],
        note: "2GB는 안내서가 제시한 Stella의 최소치이며, 언어 모델에 필요한 메모리는 포함되지 않습니다."
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**README와 데스크톱 앱 설명에 나오는 기능입니다.**"
        ],
        items: [
          "**표 형식 검토.** 문서 묶음에서 답을 추출해 사건에 연결된 표로 만듭니다.",
          "**승인형 에이전트.** 사건, 파일, 기업 등기 정보를 두고 대화하며 출처를 미리 봅니다.",
          "**법률 자료.** 판례 도구와 Companies House, SEC EDGAR 같은 등기 클라이언트.",
          "**익명화.** 텍스트가 모델에 닿기 전에 식별 정보를 지우는 별도 구성 요소.",
          "**MCP 서버와 CLI.** 다른 도구에서 사건과 문서에 접근할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**프로젝트가 설명하는 대표 작업:**"
        ],
        items: [
          "실사: 문서 묶음에 표 형식 검토를 돌리고 각 답을 출처에서 확인합니다.",
          "사건 채팅: 사건 파일에 대해 에이전트에게 묻고 제안한 작업을 승인합니다.",
          "Word 작업: 데스크톱 앱으로 로컬 Office에서 문서를 열고 수정 내용을 저장합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**문서가 경고하거나 놓치기 쉬운 점:**"
        ],
        items: [
          "로컬 개발 실행에서 실제 AI를 기대하는 것: 키와 `USE_MOCK_AI=\"false\"`를 설정하기 전까지 `bun run dev`는 모의 AI를 씁니다.",
          "Docker Compose가 전부 제공한다고 여기는 것: 데이터베이스, Redis 또는 Valkey, RustFS는 직접 운영합니다.",
          "Redis가 키를 삭제하도록 두는 것: 안내서는 `maxmemory-policy noeviction`을 요구합니다.",
          "자체 데이터베이스에서 `DB_LOAD_GATE_EBS_SIGNAL=disabled`를 빠뜨리는 것: 연결 전에 마이그레이션이 멈춥니다.",
          "RustFS 기본 자격 증명을 그대로 쓰는 것: 안내서는 절대 쓰지 말라고 합니다.",
          "데스크톱 업데이트를 잊는 것: [릴리스 문서](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md)에 따르면 새 버전이 나온 지 30일이 지나면 서버가 이전 데스크톱 버전을 거부합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**자체 서버에서는 데이터가 직접 운영하는 데이터베이스와 저장소에 남고, 프롬프트는 설정한 AI 제공업체로 갑니다.** 호스팅 서비스의 경우 [개인정보처리방침](https://stll.app/privacy/)은 저장에 프랑크푸르트의 AWS, 제품 분석에 EU의 PostHog, 결제에 Polar를 명시합니다.",
          "데스크톱 앱의 받아쓰기는 음성 모델을 내려받은 뒤 내 컴퓨터에서 실행하거나 클라우드에서 실행합니다. 클라우드 설정에서는 음성이 Stella를 거쳐 모델 제공업체로 전송되며, AI 텍스트 정리도 텍스트를 클라우드로 보낼 수 있습니다. 의뢰인 자료에는 로컬 설정을 고르세요. 조직은 [관리 설정](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md)으로 클라우드 받아쓰기를 막을 수 있습니다.",
          "데스크톱 앱에는 선택형 활동 타임라인(베타 기능)도 있어 앱 이름을, 허용하면 창 제목과 문서까지 기록합니다. 조직은 이를 [끌 수 있습니다](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md). 방침은 연결한 브라우저 탭 하나를 Stella 채팅이 읽고 조작하게 하는 선택형 Chrome 확장 프로그램도 설명합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "자체 모델 서버를 쓴다고 해서 설정이 직무상 비밀 유지나 개인정보 보호 규정에 저절로 맞게 되는 것은 아닙니다. 이는 법률 자문이 아닙니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Stella와 Return Editor, Kotaemon 등의 비교",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "라이선스 / 가격",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Return Editor](/ko/power-local-llm/return-editor-review)",
            "플랫폼": "Mac, Windows",
            "라이선스 / 가격": "비공개 소스 / 부분 무료",
            "핵심 차이": "로컬 모델이 포함된 데스크톱 계약서 편집기"
          },
          {
            "앱": "[Kotaemon](/ko/power-local-llm/kotaemon-review)",
            "플랫폼": "Windows, Mac, Linux",
            "라이선스 / 가격": "Apache-2.0 / 무료",
            "핵심 차이": "인용이 붙는 문서 채팅"
          },
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "플랫폼": "웹, Linux",
            "라이선스 / 가격": "MIT 코어 / 부분 무료",
            "핵심 차이": "회사 자료 전체를 대상으로 한 팀 검색과 채팅"
          },
          {
            "앱": "[Open Notebook](/ko/power-local-llm/open-notebook-review)",
            "플랫폼": "Windows, Mac, Linux(Docker)",
            "라이선스 / 가격": "MIT / 무료",
            "핵심 차이": "내 자료를 쓰는 리서치 노트"
          }
        ],
        note: "최근 업데이트: Return Editor 2026년 11월 3일, Onyx 2027년 1월 1일, Open Notebook 2026년 12월 29일. Kotaemon의 [기본 브랜치](https://github.com/Cinnamon/kotaemon/commits/main)는 2026년 5월 30일 이후 커밋이 없어 유지보수가 중단되었을 수 있으니 사용 전에 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Stella는 무료인가요?",
            a: "소스 코드는 Apache-2.0으로 직접 호스팅하면 무료입니다. 호스팅 서비스 약관은 일부가 무료, 베타, 사용량 과금 또는 유료일 수 있다고 합니다."
          },
          {
            q: "Stella는 어떤 AI 모델을 쓰나요?",
            a: "자체 서버 경로에서는 서버에서 지정한 모델을 씁니다. 이 경로용 모델은 함께 제공되지 않으며, 설정에서 다른 AI 제공업체를 추가할 수 있습니다."
          },
          {
            q: "시작하려면 AI 키가 필요한가요?",
            a: "README에 따르면 Railway 원클릭 배포 후 첫 로그인에는 이메일 서비스도 AI 키도 필요 없으며, AI 기능에는 추가한 제공업체가 필요합니다."
          },
          {
            q: "어느 나라 법을 지원하나요?",
            a: "등기 클라이언트와 판례 도구는 국가별로 만들어지므로, 사용 전에 저장소에서 해당 국가를 확인하세요."
          },
          {
            q: "데스크톱 앱은 서버 없이 작동하나요?",
            a: "아니요. 호스팅 서비스나 앱에서 승인한 자체 설치에 연결합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "직접 호스팅할 수 있고 에이전트 뒤에 자체 모델을 두려는 법무팀이라면 살펴볼 만합니다. Apache 라이선스이며 개발이 매우 활발합니다. 다만 서비스 구성이 큰 베타 소프트웨어이므로 위의 모델 서버 경로를 먼저 자신의 파일로 시험하세요. 서버를 관리할 사람이 있는 팀에 맞고, 관리 없이 로컬 도구를 원하는 1인 변호사에게는 데스크톱 앱이 더 낫습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Stella 저장소와 README](https://github.com/stella/stella), 2027년 1월 1일 확인.",
          "[v0.10.1 릴리스](https://github.com/stella/stella/releases/tag/v0.10.1), 2027년 1월 1일.",
          "[셀프 호스팅 안내서](https://github.com/stella/stella/blob/main/docs/self-hosting.md)와 [릴리스 문서](https://github.com/stella/stella/blob/v0.10.1/docs/releases.md).",
          "[v0.10.1 기능 정의](https://github.com/stella/stella/blob/v0.10.1/packages/ai-catalog/src/deployment-capabilities.ts)와 [채팅 첨부 검사](https://github.com/stella/stella/blob/v0.10.1/apps/api/src/handlers/chat/attachment-modality.ts).",
          "[데스크톱 앱 README](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/README.md)와 [관리형 배포](https://github.com/stella/stella/blob/v0.10.1/apps/desktop/docs/managed-deployment.md).",
          "[개인정보처리방침](https://stll.app/privacy/), [약관](https://stll.app/terms/), [사업자 정보](https://stll.app/imprint/).",
          "[Atari 에뮬레이터 Stella](https://github.com/stella-emu/stella), 다른 프로젝트."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Return Editor 리뷰](/ko/power-local-llm/return-editor-review) — 로컬 AI를 갖춘 계약서 편집기.",
          "[Kotaemon 리뷰](/ko/power-local-llm/kotaemon-review) — 셀프 호스팅 문서 채팅.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review) — 팀 검색과 채팅.",
          "[Open Notebook 리뷰](/ko/power-local-llm/open-notebook-review) — 연구 노트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
