// Papra review. Facts read 2026-12-25 from papra.app (home, pricing, privacy, terms), docs.papra.app, github.com/papra-hq/papra and Google Play.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://papra.app",
    nugget: {
      angle: "self-hosted archive that reads the text in your scans",
      fact: "Papra is an open-source, self-hosted document archive with built-in text extraction (Tesseract OCR) and full-text search; auto-tagging can use a local Ollama model.",
      sourceUrl: "https://docs.papra.app/guides/content-extraction",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "RAG & Document Chat",
    title: "Papra Review: A Self-Hosted Archive That Reads Your Scans",
    seoTitle: "Papra Review: A Self-Hosted Archive That Reads Your Scans",
    intro: "[Papra](https://papra.app) is an open-source document archive by Corentin Thomasset that you self-host with Docker or use as a cloud service with free and paid plans. The current server release is 26.8.0, published December 18, 2026, which was still the latest upstream code update on January 1, 2027.",
    metaDescription: "Papra stores receipts, contracts and scans on your own server, reads their text with built-in OCR and can tag them with a local Ollama model.",
    twitterDescription: "Papra stores receipts, contracts and scans on your own server, reads their text with built-in OCR and can tag them with a local Ollama model.",
    audience: "People who want to archive scans, receipts and contracts on their own server and need to know which protections and AI features are off by default.",
    readTime: "6 min read",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "papra review",
    targetKeywords: [
      "papra review",
      "papra self hosted",
      "papra docker",
      "papra ollama",
      "papra encryption",
      "papra ocr",
      "papra pricing"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra is a self-hosted document archive that reads the text in your scans with built-in OCR, so you can search them later.** **Encryption and AI tagging are off by default; switch on what you need.**",
    quickAnswerTop: {
      en: {
        question: "Can Papra tag documents with a local model?",
        answer: "Yes. The [LLM configuration guide](https://docs.papra.app/guides/llm-configuration) lists adapters for Ollama, LM Studio and vLLM besides cloud providers. AI features stay off until you set `AI_IS_ENABLED=true` and pick a model.",
        bullets: [
          "Full-text search over names and extracted content.",
          "Built-in text extraction with Tesseract OCR for scans and images.",
          "AGPL-3.0 licence; a hosted version with a free plan exists.",
          "Official Android companion app on Google Play."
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
        label: "Before You Install Papra",
        anchor: "before-you-install"
      },
      {
        label: "What Is Papra?",
        anchor: "what-is-papra"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Papra",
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
        label: "Documented Features",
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
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "Papra is a free, open-source web app that stores your documents, reads their text and lets you find them again."
          },
          {
            type: "plain-terms",
            text: "You upload or drop in a file, Papra pulls out the text, and you search it later by word, tag or date."
          }
        ],
        items: [
          "Self-host with one Docker command, or use the vendor’s cloud.",
          "Ingestion by upload, watched folder, email, API or command line.",
          "Auto-tagging can use a local model through Ollama, LM Studio or vLLM.",
          "Default upload limit on a self-hosted instance is 25 MB per file, and it is configurable."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the official website, documentation, repository and issue tracker read on 1 January 2027. No testing by PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Papra",
        content: "**Check three defaults and the open reports before you put important papers into Papra.**",
        items: [
          "Encryption is off by default. According to the [encryption guide](https://docs.papra.app/guides/document-encryption), documents added before you enable it stay unencrypted until you migrate them, and losing the key means permanent loss of access.",
          "Registration is open by default and the first user becomes administrator, per the [configuration reference](https://docs.papra.app/self-hosting/configuration). Review this before exposing the server.",
          "Known problems reported by users: [rotated scans can give unusable OCR text](https://github.com/papra-hq/papra/issues/1610), [OCR on rendered PDF pages can fail silently](https://github.com/papra-hq/papra/issues/1579) and the [mobile app may not connect behind a self-signed certificate](https://github.com/papra-hq/papra/issues/1583).",
          "Updates matter: the [changelog](https://docs.papra.app/changelog) says fixes are published only for the latest version, and several [security advisories](https://github.com/papra-hq/papra/security/advisories) affect older releases.",
          "Alternatives: [Docspell](/power-local-llm/docspell-review) for classification trained on your own documents, [Paperwise](/power-local-llm/paperwise-review) for questions answered with page citations."
        ],
        note: "Read on 1 January 2027; issue entries are user reports."
      },
      overview: {
        id: "what-is-papra",
        title: "What Is Papra?",
        content: [
          "**Papra is a document management and archiving platform for long-term storage of papers such as receipts, warranties and contracts.** Documents are grouped in organizations that you can share with family or colleagues.",
          "It offers tags, tagging rules, custom properties, share links, webhooks, an API, an SDK and a command-line tool. The extraction library reads PDF, images, plain text, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint and spreadsheet files."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Papra is available from [papra.app](https://papra.app), as a Docker image and as an Android app.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Official website",
            "How to get it": "[papra.app](https://papra.app)"
          },
          {
            Option: "Self-host with Docker",
            "How to get it": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            Option: "Android app",
            "How to get it": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android), by Corentin Thomasset; it connects to a Papra server or the cloud"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            Option: "Latest release",
            "How to get it": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0), published December 18, 2026"
          },
          {
            Option: "Cloud plans",
            "How to get it": "Free: 512 MB. Plus: $9 per month or $90 per year, 5 GB. Pro: $30 per month or $300 per year, 50 GB ([pricing](https://papra.app/pricing))"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[papra.app/privacy](https://papra.app/privacy), covers the hosted service only"
          }
        ],
        note: "Self-hosting is free. For a real instance, generate your own secret and mount a data folder so documents survive container updates."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Papra",
        content: [
          "**The order follows the [Docker guide](https://docs.papra.app/self-hosting/using-docker).**"
        ],
        numberedItems: [
          "Install Docker and check it with `docker --version`.",
          "Generate your own secret with `openssl rand -hex 48`.",
          "Create the folders `papra-data/db` and `papra-data/documents`, then start the container with `AUTH_SECRET`, `APP_BASE_URL`, port 1221 and the data folder mounted at `/app/app-data`.",
          "Open `http://localhost:1221` and create the first account, which becomes administrator.",
          "Before adding sensitive papers, set the encryption key and `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true`, then restart.",
          "Upload a scan and search for a word in it."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**Self-hosting needs Docker; local auto-tagging needs a model server as well.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Server",
            "What the sources say": "Docker on x86_64, arm64 or arm/v7"
          },
          {
            Item: "Secret",
            "What the sources say": "`AUTH_SECRET`, generated by you"
          },
          {
            Item: "Database and files",
            "What the sources say": "SQLite and a filesystem folder by default"
          },
          {
            Item: "Local AI (optional)",
            "What the sources say": "Ollama, LM Studio or vLLM with a model you choose"
          },
          {
            Item: "RAM or GPU minimum",
            "What the sources say": "Not stated"
          }
        ],
        note: "From inside a container, a model server on the host is reached through `host.docker.internal`, not `localhost`. OCR uses English by default; set `DOCUMENTS_OCR_LANGUAGES` for other languages."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        items: [
          "**Auto-tagging can run on Ollama, LM Studio or vLLM**, per the [LLM configuration guide](https://docs.papra.app/guides/llm-configuration).",
          "For Ollama, set `AI_IS_ENABLED=true` and `AI_DEFAULT_MODEL=ollama://qwen3:8b` (the guide’s example), then enable auto-tagging in the organization settings.",
          "OCR and search work without any model."
        ]
      },
      features: {
        id: "key-features",
        title: "Documented Features",
        content: [
          "**The project’s documentation describes these features.**"
        ],
        items: [
          "**Search.** Full-text search with filters for name, content, tag and date.",
          "**Automatic import.** Watched ingestion folders and email intake; email needs an extra forwarding service or worker.",
          "**Tagging.** Manual tags, rule-based tagging and optional AI auto-tagging.",
          "**Extraction options.** Built-in OCR, or a Docling server, Mistral OCR, Azure or your own HTTP service.",
          "**Encryption.** Optional AES-256-GCM encryption of stored files."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Household archive.** Share an organization with family and keep warranties and receipts in one place.",
          "**Scanner drop folder.** Let a watched folder import whatever your scanner saves there.",
          "**Automatic tags.** Give each tag a clear description so the model can pick the right one.",
          "**Move over from Paperless-ngx.** Use the importer in the command-line tool."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**On a self-hosted instance with default settings, text extraction and search run on your server, and usage tracking is off.** You are responsible for that server and its data.",
          "Data leaves your server if you choose a cloud AI provider or a cloud OCR service. The hosted service is different: its [privacy policy](https://papra.app/privacy) names PostHog analytics and providers including Render, Cloudflare, Turso and Stripe, and says data is stored in Europe."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Households and small teams** who want a simple searchable archive on their own server.",
          "**Self-hosters with Ollama** who want suggested tags without a cloud model.",
          "**Not for** anyone who wants a desktop program without Docker or a chat assistant that answers questions about documents."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Starting without a mounted data folder.** Documents then do not survive container updates.",
          "**Using `localhost` for Ollama from inside Docker.** It points to the container; use `host.docker.internal` or the service name.",
          "**Expecting tags with AI switched off.** Both the AI switch and the organization setting must be on, and the document needs extracted text.",
          "**Scanning pages sideways.** A user report says rotated scans can give unusable OCR text, so rotate before uploading."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Docspell](/power-local-llm/docspell-review)",
            Platforms: "Linux, self-hosted, web",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Suggests tags and correspondents with a classifier trained on your documents"
          },
          {
            App: "[Paperwise](/power-local-llm/paperwise-review)",
            Platforms: "Mac, Windows, Linux (Docker), web",
            "Price / license": "Free / MIT per website",
            "Key difference": "Answers questions with page citations using a model you connect"
          }
        ],
        note: "Check current terms on each project’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Papra free?",
            a: "The software is free to self-host under AGPL-3.0. The vendor’s cloud has a free plan and two paid plans."
          },
          {
            q: "Does Papra have an iPhone app?",
            a: "No official iOS app was found. The App Store lists apps made by other developers for Papra."
          },
          {
            q: "Do I need AI to use Papra?",
            a: "No. AI features are disabled by default, and upload, OCR and search work without them."
          },
          {
            q: "Can I move from Paperless-ngx?",
            a: "The project’s command-line tool includes a Paperless-ngx importer; one user report says file names with umlauts can cause trouble."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Papra is a focused choice for a simple, self-hosted document archive with optional local tagging. Switch on encryption early, close registration if the server is reachable from outside, and keep it updated."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[papra.app](https://papra.app) and [pricing](https://papra.app/pricing) — product and plans.",
          "[Docker guide](https://docs.papra.app/self-hosting/using-docker) and [configuration reference](https://docs.papra.app/self-hosting/configuration) — setup and defaults.",
          "[Encryption](https://docs.papra.app/guides/document-encryption), [content extraction](https://docs.papra.app/guides/content-extraction), [LLM configuration](https://docs.papra.app/guides/llm-configuration) and [auto-tagging](https://docs.papra.app/guides/auto-tagging) guides.",
          "[Release 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0) and [changelog](https://docs.papra.app/changelog).",
          "[Privacy policy](https://papra.app/privacy) and [terms of service](https://papra.app/terms-of-service).",
          "[Issue 1610](https://github.com/papra-hq/papra/issues/1610), [issue 1579](https://github.com/papra-hq/papra/issues/1579) and [issue 1583](https://github.com/papra-hq/papra/issues/1583) — user reports."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Docspell Review](/power-local-llm/docspell-review) — self-hosted document manager with trained classification.",
          "[Paperwise Review](/power-local-llm/paperwise-review) — document archive with cited answers.",
          "[Local AI Software Directory](/directory) — more tools for local AI."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Papra Review: A Self-Hosted Archive That Reads Your Scans",
      description: "Papra stores receipts, contracts and scans on your own server, reads their text with built-in OCR and can tag them with a local Ollama model.",
      url: "https://www.promptquorum.com/power-local-llm/papra-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "intermediate",
      proficiencyLevel: "intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Papra"
        },
        {
          "@type": "Thing",
          name: "document management"
        },
        {
          "@type": "Thing",
          name: "self-hosted"
        },
        {
          "@type": "Thing",
          name: "OCR"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/papra-review"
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
          name: "Papra Review",
          item: "https://www.promptquorum.com/power-local-llm/papra-review"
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
    title: "Papra im Check: Eigenes Archiv, das Ihre Scans liest",
    seoTitle: "Papra im Check: Eigenes Archiv, das Ihre Scans liest",
    intro: "[Papra](https://papra.app) ist ein quelloffenes Dokumentenarchiv von Corentin Thomasset, das Sie mit Docker selbst betreiben oder als Cloud-Dienst mit Bezahltarifen nutzen. Die aktuelle Serverversion 26.8.0 erschien am 18. Dezember 2026; das war am 1. Januar 2027 noch das jüngste Code-Update des Projekts.",
    metaDescription: "Papra bewahrt Belege, Verträge und Scans auf Ihrem Server auf, liest den Text per OCR und kann sie mit einem lokalen Ollama-Modell verschlagworten.",
    twitterDescription: "Papra bewahrt Belege, Verträge und Scans auf Ihrem Server auf, liest den Text per OCR und kann sie mit einem lokalen Ollama-Modell verschlagworten.",
    audience: "Für alle, die Scans, Belege und Verträge auf dem eigenen Server archivieren und wissen müssen, welche Schutz- und KI-Funktionen ab Werk ausgeschaltet sind.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "papra review",
    targetKeywords: [
      "papra review",
      "papra selbst hosten",
      "papra docker",
      "papra ollama",
      "papra verschlüsselung",
      "papra ocr",
      "papra preise"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra ist ein selbst gehostetes Dokumentenarchiv, das den Text Ihrer Scans per integrierter OCR liest, damit Sie sie später wiederfinden.** **Verschlüsselung und KI-Tagging sind ab Werk aus; schalten Sie ein, was Sie brauchen.**",
    quickAnswerTop: {
      de: {
        question: "Kann Papra Dokumente mit einem lokalen Modell verschlagworten?",
        answer: "Ja. Die [Anleitung zur LLM-Konfiguration](https://docs.papra.app/guides/llm-configuration) führt neben Cloud-Anbietern Adapter für Ollama, LM Studio und vLLM auf. KI-Funktionen bleiben aus, bis Sie `AI_IS_ENABLED=true` setzen und ein Modell wählen.",
        bullets: [
          "Volltextsuche in Namen und ausgelesenen Inhalten.",
          "Eingebaute Texterkennung mit Tesseract für Scans und Bilder.",
          "AGPL-3.0-Lizenz; es gibt eine gehostete Version mit Gratistarif.",
          "Offizielle Android-Begleit-App bei Google Play."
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
        label: "Bevor Sie Papra installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Papra?",
        anchor: "what-is-papra"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Papra einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Dokumentierte Funktionen",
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
        label: "Für wen es geeignet ist",
        anchor: "who-should-use"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "Papra ist eine kostenlose, quelloffene Web-App, die Ihre Dokumente speichert, ihren Text ausliest und wiederfindbar macht."
          },
          {
            type: "plain-terms",
            text: "Sie laden eine Datei hoch, Papra liest den Text aus, und später suchen Sie nach Wort, Schlagwort oder Datum."
          }
        ],
        items: [
          "Selbst hosten mit einem Docker-Befehl oder die Cloud des Anbieters nutzen.",
          "Import per Upload, überwachtem Ordner, E-Mail, API oder Kommandozeile.",
          "Das Tagging kann über Ollama, LM Studio oder vLLM mit einem lokalen Modell arbeiten.",
          "Das Upload-Limit einer eigenen Instanz liegt ab Werk bei 25 MB je Datei und ist einstellbar."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Dokumentation, Repository und Issue-Tracker, gelesen am 1. Januar 2027. Keine eigenen Tests von PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Papra installieren",
        content: "**Prüfen Sie drei Voreinstellungen und die offenen Berichte, bevor Sie wichtige Unterlagen in Papra legen.**",
        items: [
          "Die Verschlüsselung ist ab Werk aus. Laut [Verschlüsselungsanleitung](https://docs.papra.app/guides/document-encryption) bleiben zuvor abgelegte Dokumente unverschlüsselt, bis Sie sie migrieren, und ein verlorener Schlüssel bedeutet dauerhaften Zugriffsverlust.",
          "Die Registrierung ist ab Werk offen und der erste Nutzer wird Administrator, so die [Konfigurationsreferenz](https://docs.papra.app/self-hosting/configuration). Prüfen Sie das, bevor der Server erreichbar ist.",
          "Von Nutzern gemeldete Probleme: [gedrehte Scans können unbrauchbaren OCR-Text ergeben](https://github.com/papra-hq/papra/issues/1610), [OCR auf gerenderten PDF-Seiten kann ohne Meldung scheitern](https://github.com/papra-hq/papra/issues/1579) und die [Mobil-App verbindet sich hinter einem selbstsignierten Zertifikat womöglich nicht](https://github.com/papra-hq/papra/issues/1583).",
          "Updates sind wichtig: Laut [Änderungsprotokoll](https://docs.papra.app/changelog) gibt es Korrekturen nur für die neueste Version, und mehrere [Sicherheitshinweise](https://github.com/papra-hq/papra/security/advisories) betreffen ältere Ausgaben.",
          "Alternativen: [Docspell](/de/power-local-llm/docspell-review) für eine an Ihren Dokumenten trainierte Klassifizierung, [Paperwise](/de/power-local-llm/paperwise-review) für Antworten mit Seitenangaben."
        ],
        note: "Gelesen am 1. Januar 2027; die Issue-Einträge sind Nutzerberichte."
      },
      overview: {
        id: "what-is-papra",
        title: "Was ist Papra?",
        content: [
          "**Papra ist eine Plattform zur Dokumentenverwaltung und Langzeitablage von Unterlagen wie Belegen, Garantien und Verträgen.** Dokumente liegen in Organisationen, die Sie mit Familie oder Kollegen teilen können.",
          "Dazu kommen Schlagwörter, Tagging-Regeln, eigene Felder, Freigabelinks, Webhooks, API, SDK und ein Kommandozeilenwerkzeug. Die Extraktionsbibliothek liest PDF, Bilder, Text, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint und Tabellen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Papra gibt es über [papra.app](https://papra.app), als Docker-Image und als Android-App.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Offizielle Website",
            "So erhalten Sie es": "[papra.app](https://papra.app)"
          },
          {
            Option: "Selbst hosten mit Docker",
            "So erhalten Sie es": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            Option: "Android-App",
            "So erhalten Sie es": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android), von Corentin Thomasset; verbindet sich mit einem Papra-Server oder der Cloud"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            Option: "Neueste Version",
            "So erhalten Sie es": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0), veröffentlicht am 18. Dezember 2026"
          },
          {
            Option: "Cloud-Tarife",
            "So erhalten Sie es": "Free: 512 MB. Plus: 9 USD pro Monat oder 90 USD pro Jahr, 5 GB. Pro: 30 USD pro Monat oder 300 USD pro Jahr, 50 GB ([Preise](https://papra.app/pricing)). Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[papra.app/privacy](https://papra.app/privacy), gilt nur für den gehosteten Dienst"
          }
        ],
        note: "Selbst hosten ist kostenlos. Erzeugen Sie für den echten Betrieb ein eigenes Secret und binden Sie einen Datenordner ein, damit Dokumente Container-Updates überstehen."
      },
      setup: {
        id: "setup",
        title: "Papra einrichten",
        content: [
          "**Die Reihenfolge folgt der [Docker-Anleitung](https://docs.papra.app/self-hosting/using-docker).**"
        ],
        numberedItems: [
          "Docker installieren und mit `docker --version` prüfen.",
          "Eigenes Geheimnis mit `openssl rand -hex 48` erzeugen.",
          "Die Ordner `papra-data/db` und `papra-data/documents` anlegen und den Container mit `AUTH_SECRET`, `APP_BASE_URL`, Port 1221 und dem Datenordner unter `/app/app-data` starten.",
          "`http://localhost:1221` öffnen und das erste Konto anlegen; es wird Administrator.",
          "Vor sensiblen Unterlagen den Schlüssel und `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true` setzen und neu starten.",
          "Einen Scan hochladen und nach einem Wort daraus suchen."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Voraussetzungen",
        itemHeadings: true,
        content: [
          "**Zum Selbsthosten braucht es Docker; für lokales Tagging zusätzlich einen Modell-Server.**"
        ],
        columns: [
          "Punkt",
          "Laut den Quellen"
        ],
        rows: [
          {
            Punkt: "Server",
            "Laut den Quellen": "Docker auf x86_64, arm64 oder arm/v7"
          },
          {
            Punkt: "Secret",
            "Laut den Quellen": "`AUTH_SECRET`, selbst erzeugt"
          },
          {
            Punkt: "Datenbank und Dateien",
            "Laut den Quellen": "Ab Werk SQLite und ein Ordner im Dateisystem"
          },
          {
            Punkt: "Lokale KI (optional)",
            "Laut den Quellen": "Ollama, LM Studio oder vLLM mit einem Modell Ihrer Wahl"
          },
          {
            Punkt: "Mindest-RAM oder GPU",
            "Laut den Quellen": "Nicht angegeben"
          }
        ],
        note: "Aus dem Container erreichen Sie einen Modell-Server auf dem Host über `host.docker.internal`, nicht über `localhost`. Die OCR nutzt ab Werk Englisch; für Deutsch setzen Sie `DOCUMENTS_OCR_LANGUAGES`."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        items: [
          "**Auto-Tagging läuft laut [LLM-Anleitung](https://docs.papra.app/guides/llm-configuration) mit Ollama, LM Studio oder vLLM.**",
          "Für Ollama `AI_IS_ENABLED=true` und `AI_DEFAULT_MODEL=ollama://qwen3:8b` (Beispiel der Anleitung) setzen, dann das Auto-Tagging in den Organisationseinstellungen aktivieren.",
          "OCR und Suche funktionieren ganz ohne Modell."
        ]
      },
      features: {
        id: "key-features",
        title: "Dokumentierte Funktionen",
        content: [
          "**Die Projektdokumentation beschreibt diese Funktionen.**"
        ],
        items: [
          "**Suche.** Volltextsuche mit Filtern für Name, Inhalt, Schlagwort und Datum.",
          "**Automatischer Import.** Überwachte Eingangsordner und E-Mail-Eingang; für E-Mail ist ein zusätzlicher Weiterleitungsdienst oder Worker nötig.",
          "**Tagging.** Manuelle Schlagwörter, Regeln und optional KI-Tagging.",
          "**Extraktion.** Eingebaute OCR oder ein Docling-Server, Mistral OCR, Azure oder ein eigener HTTP-Dienst.",
          "**Verschlüsselung.** Optionale AES-256-GCM-Verschlüsselung der gespeicherten Dateien."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Haushaltsarchiv.** Eine Organisation mit der Familie teilen und Garantien und Belege an einem Ort halten.",
          "**Scanner-Ordner.** Ein überwachter Ordner importiert alles, was der Scanner dort ablegt.",
          "**Automatische Tags.** Jedem Tag eine klare Beschreibung geben, damit das Modell passend wählt.",
          "**Umzug von Paperless-ngx.** Den Importer des Kommandozeilenwerkzeugs nutzen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Bei einer eigenen Instanz mit Voreinstellungen laufen Texterkennung und Suche auf Ihrem Server, und das Nutzungs-Tracking ist aus.** Für Server und Daten sind Sie selbst verantwortlich.",
          "Daten verlassen den Server, wenn Sie einen Cloud-KI-Anbieter oder einen Cloud-OCR-Dienst wählen. Beim gehosteten Dienst ist es anders: Die [Datenschutzerklärung](https://papra.app/privacy) nennt PostHog-Analytik und Anbieter wie Render, Cloudflare, Turso und Stripe und gibt eine Speicherung in Europa an."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es geeignet ist",
        items: [
          "**Haushalte und kleine Teams**, die ein einfaches durchsuchbares Archiv auf dem eigenen Server wollen.",
          "**Selbsthoster mit Ollama**, die Schlagwortvorschläge ohne Cloud-Modell möchten.",
          "**Nicht geeignet** für alle, die ein Desktop-Programm ohne Docker oder einen Chat-Assistenten für Dokumentfragen suchen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ohne eingebundenen Datenordner starten.** Dann überstehen Dokumente kein Container-Update.",
          "**Aus Docker heraus `localhost` für Ollama nutzen.** Das meint den Container; nehmen Sie `host.docker.internal` oder den Dienstnamen.",
          "**Tags erwarten, obwohl KI aus ist.** KI-Schalter und Organisationseinstellung müssen an sein, und das Dokument braucht erkannten Text.",
          "**Seiten quer einscannen.** Laut Nutzerbericht liefern gedrehte Scans unbrauchbaren OCR-Text; vor dem Hochladen drehen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen im Vergleich",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Docspell](/de/power-local-llm/docspell-review)",
            Plattformen: "Linux, selbst gehostet, Web",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Schlägt Tags und Korrespondenten mit einem an Ihren Dokumenten trainierten Klassifikator vor"
          },
          {
            App: "[Paperwise](/de/power-local-llm/paperwise-review)",
            Plattformen: "Mac, Windows, Linux (Docker), Web",
            "Preis / Lizenz": "Kostenlos / MIT laut Website",
            "Wichtigster Unterschied": "Beantwortet Fragen mit Seitenangaben über ein angebundenes Modell"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen auf den Projektseiten."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Papra kostenlos?",
            a: "Die Software können Sie unter AGPL-3.0 kostenlos selbst hosten. Die Cloud des Anbieters hat einen Gratistarif und zwei Bezahltarife."
          },
          {
            q: "Gibt es eine iPhone-App?",
            a: "Eine offizielle iOS-App wurde nicht gefunden. Im App Store gibt es Apps anderer Entwickler für Papra."
          },
          {
            q: "Brauche ich KI für Papra?",
            a: "Nein. KI-Funktionen sind ab Werk aus; Upload, OCR und Suche funktionieren ohne sie."
          },
          {
            q: "Kann ich von Paperless-ngx umziehen?",
            a: "Das Kommandozeilenwerkzeug bringt einen Paperless-ngx-Import mit; ein Nutzerbericht nennt Probleme mit Umlauten in Dateinamen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Papra ist eine gezielte Wahl für ein schlichtes, selbst gehostetes Dokumentenarchiv mit optionalem lokalem Tagging. Schalten Sie die Verschlüsselung früh ein, schließen Sie die Registrierung bei Erreichbarkeit von außen und halten Sie die Version aktuell."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[papra.app](https://papra.app) und [Preise](https://papra.app/pricing) — Produkt und Tarife.",
          "[Docker-Anleitung](https://docs.papra.app/self-hosting/using-docker) und [Konfigurationsreferenz](https://docs.papra.app/self-hosting/configuration) — Einrichtung und Voreinstellungen.",
          "Anleitungen zu [Verschlüsselung](https://docs.papra.app/guides/document-encryption), [Extraktion](https://docs.papra.app/guides/content-extraction), [LLM-Konfiguration](https://docs.papra.app/guides/llm-configuration) und [Auto-Tagging](https://docs.papra.app/guides/auto-tagging).",
          "[Release 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0) und [Änderungsprotokoll](https://docs.papra.app/changelog).",
          "[Datenschutzerklärung](https://papra.app/privacy) und [Nutzungsbedingungen](https://papra.app/terms-of-service).",
          "[Issue 1610](https://github.com/papra-hq/papra/issues/1610), [Issue 1579](https://github.com/papra-hq/papra/issues/1579) und [Issue 1583](https://github.com/papra-hq/papra/issues/1583) — Nutzerberichte."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Docspell Review](/de/power-local-llm/docspell-review) — selbst gehostete Dokumentenverwaltung mit trainierter Klassifizierung.",
          "[Paperwise Review](/de/power-local-llm/paperwise-review) — Dokumentenarchiv mit belegten Antworten.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    title: "Reseña de Papra: tu archivo propio que lee los escaneos",
    seoTitle: "Reseña de Papra: tu archivo propio que lee los escaneos",
    intro: "[Papra](https://papra.app) es un archivo documental de código abierto creado por Corentin Thomasset, que puedes autoalojar con Docker o usar como servicio en la nube con planes de pago. La versión actual del servidor, la 26.8.0, salió el 18 de diciembre de 2026, y el 1 de enero de 2027 seguía siendo la actualización de código más reciente del proyecto.",
    metaDescription: "Papra guarda recibos, contratos y escaneos en tu servidor, lee su texto con OCR integrado y puede etiquetarlos con un modelo local de Ollama.",
    twitterDescription: "Papra guarda recibos, contratos y escaneos en tu servidor, lee su texto con OCR integrado y puede etiquetarlos con un modelo local de Ollama.",
    audience: "Para quien quiere archivar escaneos, recibos y contratos en su propio servidor y saber qué protecciones y funciones de IA vienen desactivadas.",
    readTime: "6 min de lectura",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "papra review",
    targetKeywords: [
      "papra review",
      "papra autoalojado",
      "papra docker",
      "papra ollama",
      "papra cifrado",
      "papra ocr",
      "papra precios"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra es un archivo de documentos autoalojado que lee el texto de tus escaneos con OCR integrado para que puedas encontrarlos después.** **El cifrado y el etiquetado con IA vienen desactivados: activa lo que necesites.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Papra etiquetar documentos con un modelo local?",
        answer: "Sí. La [guía de configuración de LLM](https://docs.papra.app/guides/llm-configuration) incluye adaptadores para Ollama, LM Studio y vLLM además de proveedores en la nube. La IA sigue apagada hasta que defines `AI_IS_ENABLED=true` y eliges un modelo.",
        bullets: [
          "Búsqueda de texto completo en nombres y contenido extraído.",
          "Extracción integrada con OCR Tesseract para escaneos e imágenes.",
          "Licencia AGPL-3.0; existe una versión alojada con plan gratuito.",
          "Aplicación oficial complementaria para Android en Google Play."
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
        label: "Antes de instalar Papra",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Papra?",
        anchor: "what-is-papra"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Papra",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones documentadas",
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
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Errores frecuentes",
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
            text: "Papra es una aplicación web gratuita y de código abierto que guarda tus documentos, lee su texto y permite encontrarlos."
          },
          {
            type: "plain-terms",
            text: "Subes un archivo, Papra extrae el texto y después lo buscas por palabra, etiqueta o fecha."
          }
        ],
        items: [
          "Autoalójalo con un comando de Docker o usa la nube del proveedor.",
          "Entrada por subida, carpeta vigilada, correo, API o línea de comandos.",
          "El etiquetado puede usar un modelo local mediante Ollama, LM Studio o vLLM.",
          "El límite de subida en una instancia propia es de 25 MB por archivo por defecto y se puede cambiar."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web oficial, la documentación, el repositorio y las incidencias leídos el 1 de enero de 2027. Sin pruebas propias de PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Papra",
        content: "**Revisa tres ajustes predeterminados y las incidencias abiertas antes de guardar papeles importantes.**",
        items: [
          "El cifrado está desactivado por defecto. Según la [guía de cifrado](https://docs.papra.app/guides/document-encryption), los documentos añadidos antes siguen sin cifrar hasta que los migras, y perder la clave supone perder el acceso para siempre.",
          "El registro está abierto por defecto y el primer usuario es administrador, según la [referencia de configuración](https://docs.papra.app/self-hosting/configuration). Revísalo antes de exponer el servidor.",
          "Problemas comunicados por usuarios: [escaneos girados pueden dar un OCR inservible](https://github.com/papra-hq/papra/issues/1610), [el OCR de páginas PDF renderizadas puede fallar sin aviso](https://github.com/papra-hq/papra/issues/1579) y [la app móvil puede no conectar tras un certificado autofirmado](https://github.com/papra-hq/papra/issues/1583).",
          "Actualizar importa: el [registro de cambios](https://docs.papra.app/changelog) dice que solo se publican correcciones para la última versión, y varios [avisos de seguridad](https://github.com/papra-hq/papra/security/advisories) afectan a versiones anteriores.",
          "Alternativas: [Docspell](/es/power-local-llm/docspell-review) para clasificación entrenada con tus documentos, [Paperwise](/es/power-local-llm/paperwise-review) para respuestas con cita de página."
        ],
        note: "Leído el 1 de enero de 2027; las incidencias citadas son informes de usuarios."
      },
      overview: {
        id: "what-is-papra",
        title: "¿Qué es Papra?",
        content: [
          "**Papra es una plataforma de gestión y archivo a largo plazo para papeles como recibos, garantías y contratos.** Los documentos se agrupan en organizaciones que puedes compartir con familia o compañeros.",
          "Ofrece etiquetas, reglas de etiquetado, propiedades personalizadas, enlaces para compartir, webhooks, API, SDK y una herramienta de línea de comandos. La biblioteca de extracción lee PDF, imágenes, texto, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint y hojas de cálculo."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Papra se obtiene en [papra.app](https://papra.app), como imagen de Docker y como app de Android.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Sitio web oficial",
            "Cómo obtenerlo": "[papra.app](https://papra.app)"
          },
          {
            "Opción": "Autoalojar con Docker",
            "Cómo obtenerlo": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            "Opción": "App de Android",
            "Cómo obtenerlo": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android), de Corentin Thomasset; se conecta a un servidor Papra o a la nube"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            "Opción": "Última versión",
            "Cómo obtenerlo": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0), publicada el 18 de diciembre de 2026"
          },
          {
            "Opción": "Planes en la nube",
            "Cómo obtenerlo": "Free: 512 MB. Plus: 9 USD al mes o 90 USD al año, 5 GB. Pro: 30 USD al mes o 300 USD al año, 50 GB ([precios](https://papra.app/pricing)). Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[papra.app/privacy](https://papra.app/privacy), solo para el servicio alojado"
          }
        ],
        note: "Autoalojar es gratis. Para un uso real, genera tu propio secreto y monta una carpeta de datos para conservar los documentos al actualizar el contenedor."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Papra",
        content: [
          "**El orden sigue la [guía de Docker](https://docs.papra.app/self-hosting/using-docker).**"
        ],
        numberedItems: [
          "Instala Docker y compruébalo con `docker --version`.",
          "Genera tu propio secreto con `openssl rand -hex 48`.",
          "Crea las carpetas `papra-data/db` y `papra-data/documents` y arranca el contenedor con `AUTH_SECRET`, `APP_BASE_URL`, el puerto 1221 y la carpeta de datos montada en `/app/app-data`.",
          "Abre `http://localhost:1221` y crea la primera cuenta, que será administradora.",
          "Antes de añadir papeles sensibles, define la clave y `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true` y reinicia.",
          "Sube un escaneo y busca una palabra que contenga."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**Autoalojar requiere Docker; el etiquetado local necesita además un servidor de modelos.**"
        ],
        columns: [
          "Aspecto",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "Servidor",
            "Lo que dicen las fuentes": "Docker en x86_64, arm64 o arm/v7"
          },
          {
            Aspecto: "Secreto",
            "Lo que dicen las fuentes": "`AUTH_SECRET`, generado por ti"
          },
          {
            Aspecto: "Base de datos y archivos",
            "Lo que dicen las fuentes": "SQLite y una carpeta del sistema de archivos por defecto"
          },
          {
            Aspecto: "IA local (opcional)",
            "Lo que dicen las fuentes": "Ollama, LM Studio o vLLM con el modelo que elijas"
          },
          {
            Aspecto: "RAM o GPU mínima",
            "Lo que dicen las fuentes": "No indicada"
          }
        ],
        note: "Desde un contenedor, un servidor de modelos del equipo anfitrión se alcanza con `host.docker.internal`, no con `localhost`. El OCR usa inglés por defecto; define `DOCUMENTS_OCR_LANGUAGES` para español."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        items: [
          "**El etiquetado automático funciona con Ollama, LM Studio o vLLM**, según la [guía de configuración de LLM](https://docs.papra.app/guides/llm-configuration).",
          "Para Ollama define `AI_IS_ENABLED=true` y `AI_DEFAULT_MODEL=ollama://qwen3:8b` (ejemplo de la guía) y activa el etiquetado en los ajustes de la organización.",
          "El OCR y la búsqueda funcionan sin ningún modelo."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones documentadas",
        content: [
          "**La documentación del proyecto describe estas funciones.**"
        ],
        items: [
          "**Búsqueda.** Texto completo con filtros por nombre, contenido, etiqueta y fecha.",
          "**Importación automática.** Carpetas vigiladas y entrada por correo; el correo requiere un servicio de reenvío o un worker adicional.",
          "**Etiquetado.** Etiquetas manuales, reglas y etiquetado con IA opcional.",
          "**Extracción.** OCR integrado, o un servidor Docling, Mistral OCR, Azure o tu propio servicio HTTP.",
          "**Cifrado.** Cifrado AES-256-GCM opcional de los archivos guardados."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Archivo del hogar.** Comparte una organización con la familia y guarda garantías y recibos en un solo sitio.",
          "**Carpeta del escáner.** Una carpeta vigilada importa todo lo que el escáner deje allí.",
          "**Etiquetas automáticas.** Describe bien cada etiqueta para que el modelo elija la correcta.",
          "**Migrar desde Paperless-ngx.** Usa el importador de la herramienta de línea de comandos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**En una instancia propia con los ajustes predeterminados, la extracción y la búsqueda se ejecutan en tu servidor y el seguimiento de uso está desactivado.** Tú respondes de ese servidor y sus datos.",
          "Los datos salen del servidor si eliges un proveedor de IA u OCR en la nube. El servicio alojado es distinto: su [política de privacidad](https://papra.app/privacy) menciona analítica de PostHog y proveedores como Render, Cloudflare, Turso y Stripe, y dice que los datos se guardan en Europa."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Hogares y equipos pequeños** que quieren un archivo sencillo y consultable en su servidor.",
          "**Autoalojadores con Ollama** que quieren sugerencias de etiquetas sin modelo en la nube.",
          "**No es para** quien busca un programa de escritorio sin Docker o un asistente que responda preguntas sobre documentos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Arrancar sin carpeta de datos montada.** Los documentos no sobreviven a las actualizaciones del contenedor.",
          "**Usar `localhost` para Ollama desde Docker.** Apunta al contenedor; usa `host.docker.internal` o el nombre del servicio.",
          "**Esperar etiquetas con la IA apagada.** El interruptor de IA y el ajuste de la organización deben estar activos, y el documento necesita texto extraído.",
          "**Escanear páginas torcidas.** Un informe de usuario dice que los escaneos girados dan texto OCR inservible; gíralos antes."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Docspell](/es/power-local-llm/docspell-review)",
            Plataformas: "Linux, autoalojado, web",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Sugiere etiquetas y remitentes con un clasificador entrenado con tus documentos"
          },
          {
            "Aplicación": "[Paperwise](/es/power-local-llm/paperwise-review)",
            Plataformas: "Mac, Windows, Linux (Docker), web",
            "Precio / licencia": "Gratis / MIT según la web",
            "Diferencia principal": "Responde con citas de página usando el modelo que conectes"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Papra es gratis?",
            a: "El software se autoaloja gratis bajo AGPL-3.0. La nube del proveedor tiene un plan gratuito y dos de pago."
          },
          {
            q: "¿Tiene app para iPhone?",
            a: "No se encontró una app oficial para iOS. En la App Store hay apps de otros desarrolladores para Papra."
          },
          {
            q: "¿Necesito IA para usar Papra?",
            a: "No. Las funciones de IA vienen desactivadas; subida, OCR y búsqueda funcionan sin ellas."
          },
          {
            q: "¿Puedo migrar desde Paperless-ngx?",
            a: "La herramienta de línea de comandos incluye un importador de Paperless-ngx; un informe de usuario menciona problemas con diéresis en los nombres de archivo."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Papra es una opción concreta para un archivo documental sencillo y autoalojado con etiquetado local opcional. Activa pronto el cifrado, cierra el registro si el servidor es accesible desde fuera y mantenlo actualizado."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[papra.app](https://papra.app) y [precios](https://papra.app/pricing) — producto y planes.",
          "[Guía de Docker](https://docs.papra.app/self-hosting/using-docker) y [referencia de configuración](https://docs.papra.app/self-hosting/configuration) — instalación y valores predeterminados.",
          "Guías de [cifrado](https://docs.papra.app/guides/document-encryption), [extracción](https://docs.papra.app/guides/content-extraction), [configuración de LLM](https://docs.papra.app/guides/llm-configuration) y [etiquetado automático](https://docs.papra.app/guides/auto-tagging).",
          "[Versión 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0) y [registro de cambios](https://docs.papra.app/changelog).",
          "[Política de privacidad](https://papra.app/privacy) y [condiciones del servicio](https://papra.app/terms-of-service).",
          "[Incidencia 1610](https://github.com/papra-hq/papra/issues/1610), [incidencia 1579](https://github.com/papra-hq/papra/issues/1579) e [incidencia 1583](https://github.com/papra-hq/papra/issues/1583) — informes de usuarios."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Docspell](/es/power-local-llm/docspell-review) — gestor documental autoalojado con clasificación entrenada.",
          "[Reseña de Paperwise](/es/power-local-llm/paperwise-review) — archivo con respuestas citadas.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    title: "Avis Papra : l’archive auto-hébergée qui lit vos scans",
    seoTitle: "Avis Papra : l’archive auto-hébergée qui lit vos scans",
    intro: "[Papra](https://papra.app) est une archive documentaire open source de Corentin Thomasset, à auto-héberger avec Docker ou à utiliser en service cloud avec des offres payantes. La version serveur actuelle, 26.8.0, est parue le 18 décembre 2026, et il s’agissait encore, au 1er janvier 2027, de la dernière mise à jour du code du projet.",
    metaDescription: "Papra garde reçus, contrats et scans sur votre serveur, en lit le texte par OCR intégrée et peut les étiqueter avec un modèle Ollama local.",
    twitterDescription: "Papra garde reçus, contrats et scans sur votre serveur, en lit le texte par OCR intégrée et peut les étiqueter avec un modèle Ollama local.",
    audience: "Pour ceux qui veulent archiver scans, reçus et contrats sur leur propre serveur et savoir quelles protections et fonctions IA sont désactivées par défaut.",
    readTime: "6 min de lecture",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "papra avis",
    targetKeywords: [
      "papra avis",
      "papra auto-hébergé",
      "papra docker",
      "papra ollama",
      "papra chiffrement",
      "papra ocr",
      "papra tarifs"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra est une archive documentaire auto-hébergée qui lit le texte de vos scans avec son OCR intégrée, pour les retrouver plus tard.** **Le chiffrement et l’étiquetage par IA sont désactivés par défaut : activez ce dont vous avez besoin.**",
    quickAnswerTop: {
      fr: {
        question: "Papra peut-il étiqueter des documents avec un modèle local ?",
        answer: "Oui. Le [guide de configuration LLM](https://docs.papra.app/guides/llm-configuration) propose des adaptateurs pour Ollama, LM Studio et vLLM en plus des fournisseurs cloud. L’IA reste coupée tant que vous ne définissez pas `AI_IS_ENABLED=true` et un modèle.",
        bullets: [
          "Recherche plein texte dans les noms et le contenu extrait.",
          "Extraction intégrée avec l’OCR Tesseract pour les scans et les images.",
          "Licence AGPL-3.0 ; une version hébergée avec offre gratuite existe.",
          "Application Android officielle sur Google Play."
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
        label: "Avant d’installer Papra",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Papra ?",
        anchor: "what-is-papra"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Papra",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Fonctions documentées",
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
        label: "Pour qui",
        anchor: "who-should-use"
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
            text: "Papra est une application web gratuite et open source qui stocke vos documents, en lit le texte et permet de les retrouver."
          },
          {
            type: "plain-terms",
            text: "Vous déposez un fichier, Papra en extrait le texte, puis vous le cherchez par mot, étiquette ou date."
          }
        ],
        items: [
          "Auto-hébergement avec une commande Docker, ou cloud de l’éditeur.",
          "Import par envoi, dossier surveillé, e-mail, API ou ligne de commande.",
          "L’étiquetage peut utiliser un modèle local via Ollama, LM Studio ou vLLM.",
          "La limite d’envoi d’une instance auto-hébergée est de 25 Mo par fichier par défaut, et réglable."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le site, la documentation, le dépôt et les tickets lus le 1er janvier 2027. Aucun test par PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Papra",
        content: "**Vérifiez trois réglages par défaut et les signalements ouverts avant d’y ranger des papiers importants.**",
        items: [
          "Le chiffrement est désactivé par défaut. Selon le [guide du chiffrement](https://docs.papra.app/guides/document-encryption), les documents ajoutés avant son activation restent en clair jusqu’à leur migration, et perdre la clé fait perdre définitivement l’accès.",
          "L’inscription est ouverte par défaut et le premier utilisateur devient administrateur, selon la [référence de configuration](https://docs.papra.app/self-hosting/configuration). Vérifiez ce point avant d’exposer le serveur.",
          "Problèmes signalés par des utilisateurs : [des scans pivotés donnent un texte OCR inutilisable](https://github.com/papra-hq/papra/issues/1610), [l’OCR de pages PDF rendues peut échouer sans message](https://github.com/papra-hq/papra/issues/1579) et [l’application mobile peut ne pas se connecter derrière un certificat auto-signé](https://github.com/papra-hq/papra/issues/1583).",
          "Les mises à jour comptent : le [journal des modifications](https://docs.papra.app/changelog) indique que les correctifs ne visent que la dernière version, et plusieurs [avis de sécurité](https://github.com/papra-hq/papra/security/advisories) concernent d’anciennes versions.",
          "Alternatives : [Docspell](/fr/power-local-llm/docspell-review) pour une classification entraînée sur vos documents, [Paperwise](/fr/power-local-llm/paperwise-review) pour des réponses avec citation de pages."
        ],
        note: "Lu le 1er janvier 2027 ; les tickets cités sont des signalements d’utilisateurs."
      },
      overview: {
        id: "what-is-papra",
        title: "Qu’est-ce que Papra ?",
        content: [
          "**Papra est une plateforme de gestion et d’archivage à long terme pour des papiers comme les reçus, garanties et contrats.** Les documents sont regroupés en organisations que vous pouvez partager avec des proches ou des collègues.",
          "Elle propose étiquettes, règles d’étiquetage, propriétés personnalisées, liens de partage, webhooks, API, SDK et outil en ligne de commande. La bibliothèque d’extraction lit PDF, images, texte, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint et tableurs."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Papra est disponible via [papra.app](https://papra.app), en image Docker et en application Android.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site officiel",
            "Comment l’obtenir": "[papra.app](https://papra.app)"
          },
          {
            Option: "Auto-hébergement avec Docker",
            "Comment l’obtenir": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            Option: "Application Android",
            "Comment l’obtenir": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android), par Corentin Thomasset ; elle se connecte à un serveur Papra ou au cloud"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            Option: "Dernière version",
            "Comment l’obtenir": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0), publiée le 18 décembre 2026"
          },
          {
            Option: "Offres cloud",
            "Comment l’obtenir": "Free : 512 Mo. Plus : 9 USD par mois ou 90 USD par an, 5 Go. Pro : 30 USD par mois ou 300 USD par an, 50 Go ([tarifs](https://papra.app/pricing)). Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[papra.app/privacy](https://papra.app/privacy), valable pour le service hébergé uniquement"
          }
        ],
        note: "L’auto-hébergement est gratuit. Pour un usage réel, générez votre propre secret et montez un dossier de données afin de conserver les documents lors des mises à jour."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Papra",
        content: [
          "**L’ordre suit le [guide Docker](https://docs.papra.app/self-hosting/using-docker).**"
        ],
        numberedItems: [
          "Installez Docker et vérifiez avec `docker --version`.",
          "Générez votre propre secret avec `openssl rand -hex 48`.",
          "Créez les dossiers `papra-data/db` et `papra-data/documents`, puis lancez le conteneur avec `AUTH_SECRET`, `APP_BASE_URL`, le port 1221 et le dossier de données monté sur `/app/app-data`.",
          "Ouvrez `http://localhost:1221` et créez le premier compte, qui devient administrateur.",
          "Avant d’ajouter des papiers sensibles, définissez la clé et `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true`, puis redémarrez.",
          "Téléversez un scan et cherchez un mot qu’il contient."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        itemHeadings: true,
        content: [
          "**L’auto-hébergement demande Docker ; l’étiquetage local demande aussi un serveur de modèles.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Serveur",
            "Ce que disent les sources": "Docker sur x86_64, arm64 ou arm/v7"
          },
          {
            "Élément": "Secret",
            "Ce que disent les sources": "`AUTH_SECRET`, généré par vos soins"
          },
          {
            "Élément": "Base et fichiers",
            "Ce que disent les sources": "SQLite et un dossier du système de fichiers par défaut"
          },
          {
            "Élément": "IA locale (facultative)",
            "Ce que disent les sources": "Ollama, LM Studio ou vLLM avec le modèle de votre choix"
          },
          {
            "Élément": "RAM ou GPU minimum",
            "Ce que disent les sources": "Non indiqué"
          }
        ],
        note: "Depuis un conteneur, un serveur de modèles de la machine hôte se joint via `host.docker.internal`, pas `localhost`. L’OCR est réglé sur l’anglais par défaut ; définissez `DOCUMENTS_OCR_LANGUAGES` pour le français."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        items: [
          "**L’étiquetage automatique fonctionne avec Ollama, LM Studio ou vLLM**, selon le [guide de configuration LLM](https://docs.papra.app/guides/llm-configuration).",
          "Pour Ollama, définissez `AI_IS_ENABLED=true` et `AI_DEFAULT_MODEL=ollama://qwen3:8b` (exemple du guide), puis activez l’étiquetage dans les réglages de l’organisation.",
          "L’OCR et la recherche fonctionnent sans aucun modèle."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions documentées",
        content: [
          "**La documentation du projet décrit ces fonctions.**"
        ],
        items: [
          "**Recherche.** Plein texte avec filtres sur le nom, le contenu, l’étiquette et la date.",
          "**Import automatique.** Dossiers surveillés et réception par e-mail ; l’e-mail nécessite un service de transfert ou un worker en plus.",
          "**Étiquetage.** Étiquettes manuelles, règles et étiquetage IA facultatif.",
          "**Extraction.** OCR intégré, ou serveur Docling, Mistral OCR, Azure ou votre propre service HTTP.",
          "**Chiffrement.** Chiffrement AES-256-GCM facultatif des fichiers stockés."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Archives du foyer.** Partagez une organisation en famille et gardez garanties et reçus au même endroit.",
          "**Dossier de numérisation.** Un dossier surveillé importe tout ce que le scanner y dépose.",
          "**Étiquettes automatiques.** Décrivez clairement chaque étiquette pour que le modèle choisisse bien.",
          "**Quitter Paperless-ngx.** Utilisez l’importateur de l’outil en ligne de commande."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Sur une instance auto-hébergée avec les réglages par défaut, extraction et recherche s’exécutent sur votre serveur et le suivi d’usage est désactivé.** Vous êtes responsable de ce serveur et de ses données.",
          "Des données quittent le serveur si vous choisissez un fournisseur d’IA ou un OCR cloud. Le service hébergé est différent : sa [politique de confidentialité](https://papra.app/privacy) cite l’analyse PostHog et des prestataires comme Render, Cloudflare, Turso et Stripe, et indique un stockage en Europe."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Foyers et petites équipes** qui veulent une archive simple et consultable sur leur serveur.",
          "**Auto-hébergeurs avec Ollama** qui souhaitent des suggestions d’étiquettes sans modèle cloud.",
          "**Pas pour** ceux qui veulent un logiciel de bureau sans Docker ou un assistant qui répond aux questions sur les documents."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Démarrer sans dossier de données monté.** Les documents ne survivent alors pas aux mises à jour du conteneur.",
          "**Utiliser `localhost` pour Ollama depuis Docker.** Cela désigne le conteneur ; prenez `host.docker.internal` ou le nom du service.",
          "**Attendre des étiquettes avec l’IA désactivée.** L’interrupteur IA et le réglage de l’organisation doivent être actifs, et le document doit avoir du texte extrait.",
          "**Numériser des pages de travers.** Un signalement indique que les scans pivotés donnent un texte OCR inutilisable ; redressez-les avant."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Docspell](/fr/power-local-llm/docspell-review)",
            Plateformes: "Linux, auto-hébergé, web",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Propose étiquettes et correspondants avec un classifieur entraîné sur vos documents"
          },
          {
            Application: "[Paperwise](/fr/power-local-llm/paperwise-review)",
            Plateformes: "Mac, Windows, Linux (Docker), web",
            "Prix / licence": "Gratuit / MIT selon le site",
            "Différence principale": "Répond avec des citations de pages via le modèle que vous branchez"
          }
        ],
        note: "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Papra est-il gratuit ?",
            a: "Le logiciel s’auto-héberge gratuitement sous AGPL-3.0. Le cloud de l’éditeur propose une offre gratuite et deux offres payantes."
          },
          {
            q: "Existe-t-il une application iPhone ?",
            a: "Aucune application iOS officielle n’a été trouvée. L’App Store propose des applications d’autres développeurs pour Papra."
          },
          {
            q: "Faut-il de l’IA pour utiliser Papra ?",
            a: "Non. Les fonctions IA sont désactivées par défaut ; envoi, OCR et recherche fonctionnent sans elles."
          },
          {
            q: "Peut-on migrer depuis Paperless-ngx ?",
            a: "L’outil en ligne de commande inclut un import Paperless-ngx ; un signalement évoque des soucis avec les trémas dans les noms de fichiers."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Papra est un choix ciblé pour une archive documentaire simple et auto-hébergée, avec étiquetage local facultatif. Activez tôt le chiffrement, fermez les inscriptions si le serveur est accessible de l’extérieur et restez à jour."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[papra.app](https://papra.app) et [tarifs](https://papra.app/pricing) — produit et offres.",
          "[Guide Docker](https://docs.papra.app/self-hosting/using-docker) et [référence de configuration](https://docs.papra.app/self-hosting/configuration) — installation et valeurs par défaut.",
          "Guides [chiffrement](https://docs.papra.app/guides/document-encryption), [extraction](https://docs.papra.app/guides/content-extraction), [configuration LLM](https://docs.papra.app/guides/llm-configuration) et [étiquetage automatique](https://docs.papra.app/guides/auto-tagging).",
          "[Version 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0) et [journal des modifications](https://docs.papra.app/changelog).",
          "[Politique de confidentialité](https://papra.app/privacy) et [conditions d’utilisation](https://papra.app/terms-of-service).",
          "[Ticket 1610](https://github.com/papra-hq/papra/issues/1610), [ticket 1579](https://github.com/papra-hq/papra/issues/1579) et [ticket 1583](https://github.com/papra-hq/papra/issues/1583) — signalements d’utilisateurs."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Docspell](/fr/power-local-llm/docspell-review) — gestion documentaire auto-hébergée avec classification entraînée.",
          "[Avis sur Paperwise](/fr/power-local-llm/paperwise-review) — archive avec réponses sourcées.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    title: "Papraレビュー：スキャン文書を読み取る自前のアーカイブ",
    seoTitle: "Papraレビュー：スキャン文書を読み取る自前のアーカイブ",
    intro: "[Papra](https://papra.app)はCorentin Thomassetが公開するオープンソースの書類アーカイブで、Dockerで自分のサーバーに置くか、有料プランもあるクラウドで使います。現在のサーバー版26.8.0は2026年12月18日に公開され、2027年1月1日時点でも、これがプロジェクトの最新のコード更新です。",
    metaDescription: "Papraは領収書や契約書、スキャンを自分のサーバーに保管し、内蔵OCRで本文を読み取り、ローカルのOllamaモデルでタグ付けもできます。",
    twitterDescription: "Papraは領収書や契約書、スキャンを自分のサーバーに保管し、内蔵OCRで本文を読み取り、ローカルのOllamaモデルでタグ付けもできます。",
    audience: "スキャンや領収書、契約書を自分のサーバーに保管したい人向けに、初期状態で無効な保護機能とAI機能を示します。",
    readTime: "6分で読める",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Papra レビュー",
    targetKeywords: [
      "Papra レビュー",
      "Papra セルフホスト",
      "Papra docker",
      "Papra ollama",
      "Papra 暗号化",
      "Papra OCR",
      "Papra 料金"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papraは、内蔵OCRでスキャンの文字を読み取り、後から検索できるセルフホスト型の文書アーカイブです。** **暗号化とAIタグ付けは初期状態でオフです。必要なものを有効にしてください。**",
    quickAnswerTop: {
      ja: {
        question: "Papraはローカルのモデルで文書にタグを付けられますか？",
        answer: "はい。[LLM設定ガイド](https://docs.papra.app/guides/llm-configuration)にはクラウド事業者に加えOllama、LM Studio、vLLM用のアダプターがあります。`AI_IS_ENABLED=true`を設定してモデルを選ぶまでAIは動きません。",
        bullets: [
          "ファイル名と抽出した本文の全文検索。",
          "スキャンや画像はTesseractのOCRで抽出。",
          "AGPL-3.0ライセンス。無料プランのあるクラウド版もあります。",
          "Google Playに公式のAndroidアプリがあります。"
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
        label: "Papraを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "Papraとは",
        anchor: "what-is-papra"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Papraの始め方",
        anchor: "setup"
      },
      {
        label: "必要環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "公式資料にある機能",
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替ツール",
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
            text: "Papraは文書を保存し、本文を読み取って後から探せるようにする無料のオープンソースWebアプリです。"
          },
          {
            type: "plain-terms",
            text: "ファイルを入れるとPapraが文字を取り出し、後で単語やタグ、日付で検索できます。"
          }
        ],
        items: [
          "Dockerコマンド1つで自前運用、または提供元のクラウドを利用。",
          "アップロード、監視フォルダー、メール、API、コマンドラインで取り込み。",
          "タグ付けはOllama、LM Studio、vLLM経由のローカルモデルも使えます。",
          "自前環境のアップロード上限は初期値で1ファイル25 MB、変更可能です。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、ドキュメント、リポジトリ、Issueを2027年1月1日に確認した内容です。PromptQuorumによるテストはありません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Papraを入れる前に",
        content: "**大事な書類を入れる前に、3つの初期設定と未解決の報告を確認してください。**",
        items: [
          "暗号化は初期状態でオフです。[暗号化ガイド](https://docs.papra.app/guides/document-encryption)によると、有効化前に追加した文書は移行するまで暗号化されず、鍵を失うと二度と開けません。",
          "[設定リファレンス](https://docs.papra.app/self-hosting/configuration)によると、ユーザー登録は初期状態で開放され、最初の利用者が管理者になります。公開前に見直してください。",
          "利用者の報告：[回転したスキャンはOCR結果が使えないことがある](https://github.com/papra-hq/papra/issues/1610)、[PDFページ画像のOCRが通知なく失敗することがある](https://github.com/papra-hq/papra/issues/1579)、[自己署名証明書の環境ではモバイルアプリが接続できない可能性](https://github.com/papra-hq/papra/issues/1583)。",
          "更新は重要です。[変更履歴](https://docs.papra.app/changelog)では修正は最新版にのみ提供され、古い版には複数の[セキュリティ勧告](https://github.com/papra-hq/papra/security/advisories)があります。",
          "代替候補：自分の文書で学習する分類なら[Docspell](/ja/power-local-llm/docspell-review)、ページを示す回答なら[Paperwise](/ja/power-local-llm/paperwise-review)。"
        ],
        note: "2027年1月1日に確認。挙げたIssueは利用者の報告です。"
      },
      overview: {
        id: "what-is-papra",
        title: "Papraとは",
        content: [
          "**Papraは領収書、保証書、契約書などを長期保管する文書管理・アーカイブ基盤です。** 文書は組織単位でまとめ、家族や同僚と共有できます。",
          "タグ、タグ付けルール、独自項目、共有リンク、Webhook、API、SDK、コマンドラインツールがあります。抽出ライブラリはPDF、画像、テキスト、Markdown、CSV、Word、OpenDocument、RTF、PowerPoint、表計算ファイルを読みます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Papraは[papra.app](https://papra.app)、Dockerイメージ、Androidアプリで入手できます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手方法": "[papra.app](https://papra.app)"
          },
          {
            "項目": "Dockerで自前運用",
            "入手方法": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            "項目": "Androidアプリ",
            "入手方法": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android)、Corentin Thomasset提供。Papraサーバーまたはクラウドに接続"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            "項目": "最新版",
            "入手方法": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0)、2026年12月18日公開"
          },
          {
            "項目": "クラウド料金",
            "入手方法": "Free：512 MB。Plus：月9 USDまたは年90 USD、5 GB。Pro：月30 USDまたは年300 USD、50 GB（[料金](https://papra.app/pricing)）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[papra.app/privacy](https://papra.app/privacy)。クラウド版のみが対象"
          }
        ],
        note: "自前運用は無料です。本番では独自のシークレットを生成し、データフォルダーをマウントして更新後も文書が残るようにしてください。"
      },
      setup: {
        id: "setup",
        title: "Papraの始め方",
        content: [
          "**手順は[Dockerガイド](https://docs.papra.app/self-hosting/using-docker)に沿っています。**"
        ],
        numberedItems: [
          "Dockerを入れ、`docker --version`で確認します。",
          "`openssl rand -hex 48`で独自のシークレットを作ります。",
          "`papra-data/db`と`papra-data/documents`を作成し、`AUTH_SECRET`、`APP_BASE_URL`、ポート1221、データフォルダー（`/app/app-data`にマウント）を指定してコンテナを起動します。",
          "`http://localhost:1221`を開き、最初のアカウントを作ります。このアカウントが管理者になります。",
          "機密書類を入れる前に、鍵と`DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true`を設定して再起動します。",
          "スキャンをアップロードし、中の単語で検索します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要環境",
        itemHeadings: true,
        content: [
          "**自前運用にはDockerが必要で、ローカルのタグ付けにはモデルサーバーも必要です。**"
        ],
        columns: [
          "項目",
          "公式資料の記載"
        ],
        rows: [
          {
            "項目": "サーバー",
            "公式資料の記載": "x86_64、arm64、arm/v7上のDocker"
          },
          {
            "項目": "シークレット",
            "公式資料の記載": "`AUTH_SECRET`を自分で生成"
          },
          {
            "項目": "データベースと保存先",
            "公式資料の記載": "初期設定はSQLiteとファイルシステム上のフォルダー"
          },
          {
            "項目": "ローカルAI（任意）",
            "公式資料の記載": "Ollama、LM Studio、vLLMと任意のモデル"
          },
          {
            "項目": "最低RAMやGPU",
            "公式資料の記載": "記載なし"
          }
        ],
        note: "コンテナからホスト上のモデルサーバーへは`localhost`ではなく`host.docker.internal`で接続します。OCRの初期言語は英語なので、日本語は`DOCUMENTS_OCR_LANGUAGES`で指定してください。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        items: [
          "**[LLM設定ガイド](https://docs.papra.app/guides/llm-configuration)によると、自動タグ付けはOllama、LM Studio、vLLMで動きます。**",
          "Ollamaの場合は`AI_IS_ENABLED=true`と`AI_DEFAULT_MODEL=ollama://qwen3:8b`（ガイドの例）を設定し、組織の設定で自動タグ付けを有効にします。",
          "OCRと検索はモデルなしで使えます。"
        ]
      },
      features: {
        id: "key-features",
        title: "公式資料にある機能",
        content: [
          "**プロジェクトのドキュメントには次の機能が記載されています。**"
        ],
        items: [
          "**検索。** 名前、本文、タグ、日付で絞れる全文検索。",
          "**自動取り込み。** 監視フォルダーとメール受信。メールには転送サービスやWorkerが別途必要です。",
          "**タグ付け。** 手動タグ、ルール、任意のAI自動タグ。",
          "**抽出方式。** 内蔵OCRのほか、Doclingサーバー、Mistral OCR、Azure、独自HTTPサービス。",
          "**暗号化。** 保存ファイルのAES-256-GCM暗号化（任意）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**家庭の書類棚。** 家族と組織を共有し、保証書や領収書をまとめて管理します。",
          "**スキャナー用フォルダー。** 監視フォルダーに保存された文書を自動で取り込みます。",
          "**自動タグ。** タグに分かりやすい説明を付けると、モデルが適切に選べます。",
          "**Paperless-ngxからの移行。** コマンドラインツールのインポーターを使います。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**初期設定の自前環境では、抽出と検索はサーバー上で行われ、利用状況の追跡はオフです。** サーバーとデータの管理責任は運用者にあります。",
          "クラウドのAIやOCRを選ぶとデータはサーバー外に出ます。クラウド版は扱いが異なり、[プライバシーポリシー](https://papra.app/privacy)はPostHogの分析とRender、Cloudflare、Turso、Stripeなどの事業者を挙げ、保存先は欧州としています。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**家庭や小さなチーム**で、自分のサーバーに検索できる簡素な書類庫が欲しい人。",
          "**Ollamaを使うセルフホスト利用者**で、クラウドモデルなしのタグ提案が欲しい人。",
          "**向かない人**は、Docker不要のデスクトップソフトや、文書に質問できるチャットを求める人。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**データフォルダーをマウントせずに起動する。** コンテナ更新で文書が残りません。",
          "**Docker内からOllamaに`localhost`を指定する。** コンテナ自身を指すため、`host.docker.internal`かサービス名を使います。",
          "**AIがオフのままタグを期待する。** AIの設定と組織の設定の両方を有効にし、本文が抽出されている必要があります。",
          "**横向きのままスキャンする。** 回転したスキャンはOCR結果が使えないという利用者の報告があります。向きを直してから登録してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Docspell](/ja/power-local-llm/docspell-review)",
            "対応OS": "Linux、セルフホスト、Web",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "自分の文書で学習した分類器がタグと差出人を提案"
          },
          {
            "アプリ": "[Paperwise](/ja/power-local-llm/paperwise-review)",
            "対応OS": "Mac、Windows、Linux（Docker）、Web",
            "価格／ライセンス": "無料 / サイト表記はMIT",
            "主な違い": "接続したモデルでページを示して回答"
          }
        ],
        note: "最新の条件は各公式ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Papraは無料ですか？",
            a: "ソフトウェアはAGPL-3.0で無料で自前運用できます。提供元のクラウドは無料プランと有料2プランです。"
          },
          {
            q: "iPhoneアプリはありますか？",
            a: "公式のiOSアプリは見つかりませんでした。App Storeには他の開発者によるPapra向けアプリがあります。"
          },
          {
            q: "AIは必須ですか？",
            a: "いいえ。AI機能は初期状態でオフで、取り込み、OCR、検索はAIなしで使えます。"
          },
          {
            q: "Paperless-ngxから移行できますか？",
            a: "コマンドラインツールにPaperless-ngxの取り込み機能があります。ウムラウトを含むファイル名で問題が出るとの利用者報告があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Papraは、任意のローカルタグ付けを備えた簡素なセルフホスト型の書類庫として有力です。暗号化は早めに有効化し、外部から接続できる場合は登録を閉じ、最新版に保ってください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[papra.app](https://papra.app)と[料金](https://papra.app/pricing) — 製品とプラン。",
          "[Dockerガイド](https://docs.papra.app/self-hosting/using-docker)と[設定リファレンス](https://docs.papra.app/self-hosting/configuration) — 導入と初期値。",
          "[暗号化](https://docs.papra.app/guides/document-encryption)、[抽出](https://docs.papra.app/guides/content-extraction)、[LLM設定](https://docs.papra.app/guides/llm-configuration)、[自動タグ](https://docs.papra.app/guides/auto-tagging)の各ガイド。",
          "[リリース26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0)と[変更履歴](https://docs.papra.app/changelog)。",
          "[プライバシーポリシー](https://papra.app/privacy)と[利用規約](https://papra.app/terms-of-service)。",
          "[Issue 1610](https://github.com/papra-hq/papra/issues/1610)、[Issue 1579](https://github.com/papra-hq/papra/issues/1579)、[Issue 1583](https://github.com/papra-hq/papra/issues/1583) — 利用者の報告。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Docspellレビュー](/ja/power-local-llm/docspell-review) — 学習型分類を備えたセルフホスト文書管理。",
          "[Paperwiseレビュー](/ja/power-local-llm/paperwise-review) — 根拠を示して回答する書類庫。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIの他のツール。"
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
    title: "Análise do Papra: arquivo próprio que lê seus escaneados",
    seoTitle: "Análise do Papra: arquivo próprio que lê seus escaneados",
    intro: "O [Papra](https://papra.app) é um arquivo de documentos de código aberto criado por Corentin Thomasset, que você hospeda com Docker ou usa como serviço em nuvem com planos pagos. A versão atual do servidor, 26.8.0, saiu em 18 de dezembro de 2026, e em 1º de janeiro de 2027 essa ainda era a atualização de código mais recente do projeto.",
    metaDescription: "O Papra guarda recibos, contratos e digitalizações no seu servidor, lê o texto com OCR integrado e pode etiquetá-los com um modelo local do Ollama.",
    twitterDescription: "O Papra guarda recibos, contratos e digitalizações no seu servidor, lê o texto com OCR integrado e pode etiquetá-los com um modelo local do Ollama.",
    audience: "Para quem quer arquivar digitalizações, recibos e contratos no próprio servidor e saber quais proteções e recursos de IA vêm desligados.",
    readTime: "6 min de leitura",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "papra review",
    targetKeywords: [
      "papra review",
      "papra auto-hospedado",
      "papra docker",
      "papra ollama",
      "papra criptografia",
      "papra ocr",
      "papra preços"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**O Papra é um arquivo de documentos auto-hospedado que lê o texto das suas digitalizações com OCR integrado, para você encontrá-las depois.** **Criptografia e etiquetagem por IA vêm desligadas: ative o que precisar.**",
    quickAnswerTop: {
      pt: {
        question: "O Papra consegue marcar documentos com um modelo local?",
        answer: "Sim. O [guia de configuração de LLM](https://docs.papra.app/guides/llm-configuration) lista adaptadores para Ollama, LM Studio e vLLM além de provedores em nuvem. A IA fica desligada até você definir `AI_IS_ENABLED=true` e escolher um modelo.",
        bullets: [
          "Busca de texto completo em nomes e conteúdo extraído.",
          "Extração embutida com OCR Tesseract para digitalizações e imagens.",
          "Licença AGPL-3.0; há uma versão hospedada com plano gratuito.",
          "Aplicativo complementar oficial para Android no Google Play."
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
        label: "Antes de instalar o Papra",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Papra?",
        anchor: "what-is-papra"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Papra",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Recursos documentados",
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
        label: "Para quem é",
        anchor: "who-should-use"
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
            text: "O Papra é um aplicativo web gratuito e de código aberto que guarda seus documentos, lê o texto e permite encontrá-los."
          },
          {
            type: "plain-terms",
            text: "Você envia um arquivo, o Papra extrai o texto e depois você busca por palavra, etiqueta ou data."
          }
        ],
        items: [
          "Hospede com um comando Docker ou use a nuvem do fornecedor.",
          "Entrada por envio, pasta monitorada, e-mail, API ou linha de comando.",
          "A marcação pode usar um modelo local via Ollama, LM Studio ou vLLM.",
          "O limite de envio numa instância própria é de 25 MB por arquivo por padrão e pode ser alterado."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site oficial, documentação, repositório e issues lidos em 1º de janeiro de 2027. Sem testes da PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Papra",
        content: "**Confira três padrões e os relatos abertos antes de guardar papéis importantes no Papra.**",
        items: [
          "A criptografia vem desligada. Segundo o [guia de criptografia](https://docs.papra.app/guides/document-encryption), documentos adicionados antes continuam sem criptografia até serem migrados, e perder a chave significa perder o acesso para sempre.",
          "O cadastro vem aberto e o primeiro usuário vira administrador, segundo a [referência de configuração](https://docs.papra.app/self-hosting/configuration). Revise isso antes de expor o servidor.",
          "Problemas relatados por usuários: [digitalizações giradas podem gerar OCR inutilizável](https://github.com/papra-hq/papra/issues/1610), [o OCR de páginas PDF renderizadas pode falhar sem aviso](https://github.com/papra-hq/papra/issues/1579) e [o app móvel pode não conectar atrás de um certificado autoassinado](https://github.com/papra-hq/papra/issues/1583).",
          "Atualizar importa: o [registro de alterações](https://docs.papra.app/changelog) diz que correções saem só para a versão mais recente, e vários [avisos de segurança](https://github.com/papra-hq/papra/security/advisories) afetam versões antigas.",
          "Alternativas: [Docspell](/pt/power-local-llm/docspell-review) para classificação treinada nos seus documentos, [Paperwise](/pt/power-local-llm/paperwise-review) para respostas com citação de página."
        ],
        note: "Lido em 1º de janeiro de 2027; as issues citadas são relatos de usuários."
      },
      overview: {
        id: "what-is-papra",
        title: "O que é o Papra?",
        content: [
          "**O Papra é uma plataforma de gestão e arquivamento de longo prazo para papéis como recibos, garantias e contratos.** Os documentos ficam em organizações que você pode compartilhar com a família ou colegas.",
          "Oferece etiquetas, regras de marcação, propriedades personalizadas, links de compartilhamento, webhooks, API, SDK e ferramenta de linha de comando. A biblioteca de extração lê PDF, imagens, texto, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint e planilhas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Papra está em [papra.app](https://papra.app), como imagem Docker e como app Android.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site oficial",
            "Como obter": "[papra.app](https://papra.app)"
          },
          {
            "Opção": "Hospedar com Docker",
            "Como obter": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            "Opção": "App Android",
            "Como obter": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android), de Corentin Thomasset; conecta a um servidor Papra ou à nuvem"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            "Opção": "Versão mais recente",
            "Como obter": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0), publicada em 18 de dezembro de 2026"
          },
          {
            "Opção": "Planos em nuvem",
            "Como obter": "Free: 512 MB. Plus: 9 USD por mês ou 90 USD por ano, 5 GB. Pro: 30 USD por mês ou 300 USD por ano, 50 GB ([preços](https://papra.app/pricing)). Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[papra.app/privacy](https://papra.app/privacy), vale apenas para o serviço hospedado"
          }
        ],
        note: "Hospedar por conta própria é grátis. Para uso real, gere seu próprio segredo e monte uma pasta de dados para manter os documentos nas atualizações."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Papra",
        content: [
          "**A ordem segue o [guia do Docker](https://docs.papra.app/self-hosting/using-docker).**"
        ],
        numberedItems: [
          "Instale o Docker e confira com `docker --version`.",
          "Gere seu próprio segredo com `openssl rand -hex 48`.",
          "Crie as pastas `papra-data/db` e `papra-data/documents` e inicie o contêiner com `AUTH_SECRET`, `APP_BASE_URL`, a porta 1221 e a pasta de dados montada em `/app/app-data`.",
          "Abra `http://localhost:1221` e crie a primeira conta, que vira administradora.",
          "Antes de incluir papéis sensíveis, defina a chave e `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true` e reinicie.",
          "Envie uma digitalização e procure uma palavra dela."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**Hospedar exige Docker; a marcação local exige também um servidor de modelos.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Servidor",
            "O que dizem as fontes": "Docker em x86_64, arm64 ou arm/v7"
          },
          {
            Item: "Segredo",
            "O que dizem as fontes": "`AUTH_SECRET`, gerado por você"
          },
          {
            Item: "Banco e arquivos",
            "O que dizem as fontes": "SQLite e uma pasta do sistema de arquivos por padrão"
          },
          {
            Item: "IA local (opcional)",
            "O que dizem as fontes": "Ollama, LM Studio ou vLLM com o modelo que escolher"
          },
          {
            Item: "RAM ou GPU mínima",
            "O que dizem as fontes": "Não informada"
          }
        ],
        note: "De dentro do contêiner, um servidor de modelos no host é acessado por `host.docker.internal`, não por `localhost`. O OCR usa inglês por padrão; defina `DOCUMENTS_OCR_LANGUAGES` para português."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        items: [
          "**A etiquetagem automática roda com Ollama, LM Studio ou vLLM**, segundo o [guia de configuração de LLM](https://docs.papra.app/guides/llm-configuration).",
          "Para o Ollama, defina `AI_IS_ENABLED=true` e `AI_DEFAULT_MODEL=ollama://qwen3:8b` (exemplo do guia) e ative a etiquetagem nas configurações da organização.",
          "OCR e busca funcionam sem nenhum modelo."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos documentados",
        content: [
          "**A documentação do projeto descreve estas funções.**"
        ],
        items: [
          "**Busca.** Texto completo com filtros por nome, conteúdo, etiqueta e data.",
          "**Importação automática.** Pastas monitoradas e entrada por e-mail; o e-mail exige um serviço de encaminhamento ou worker adicional.",
          "**Marcação.** Etiquetas manuais, regras e marcação por IA opcional.",
          "**Extração.** OCR embutido, ou um servidor Docling, Mistral OCR, Azure ou seu próprio serviço HTTP.",
          "**Criptografia.** Criptografia AES-256-GCM opcional dos arquivos armazenados."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Arquivo da casa.** Compartilhe uma organização com a família e guarde garantias e recibos em um só lugar.",
          "**Pasta do scanner.** Uma pasta monitorada importa tudo o que o scanner salvar ali.",
          "**Etiquetas automáticas.** Descreva bem cada etiqueta para o modelo escolher certo.",
          "**Sair do Paperless-ngx.** Use o importador da ferramenta de linha de comando."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Numa instância própria com os padrões, extração e busca rodam no seu servidor e o rastreamento de uso fica desligado.** Você responde por esse servidor e pelos dados.",
          "Dados saem do servidor se você escolher um provedor de IA ou OCR em nuvem. O serviço hospedado é diferente: sua [política de privacidade](https://papra.app/privacy) cita análises do PostHog e fornecedores como Render, Cloudflare, Turso e Stripe, e informa armazenamento na Europa."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Famílias e pequenas equipes** que querem um arquivo simples e pesquisável no próprio servidor.",
          "**Quem hospeda com Ollama** e quer sugestões de etiquetas sem modelo em nuvem.",
          "**Não é para** quem procura um programa de desktop sem Docker ou um assistente que responda perguntas sobre documentos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Iniciar sem pasta de dados montada.** Os documentos não sobrevivem a atualizações do contêiner.",
          "**Usar `localhost` para o Ollama de dentro do Docker.** Isso aponta para o contêiner; use `host.docker.internal` ou o nome do serviço.",
          "**Esperar etiquetas com a IA desligada.** A chave de IA e a opção da organização precisam estar ativas, e o documento precisa ter texto extraído.",
          "**Digitalizar páginas viradas.** Um relato de usuário diz que digitalizações giradas geram texto OCR inutilizável; gire antes de enviar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Docspell](/pt/power-local-llm/docspell-review)",
            Plataformas: "Linux, auto-hospedado, web",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Sugere etiquetas e correspondentes com um classificador treinado nos seus documentos"
          },
          {
            Aplicativo: "[Paperwise](/pt/power-local-llm/paperwise-review)",
            Plataformas: "Mac, Windows, Linux (Docker), web",
            "Preço / licença": "Grátis / MIT segundo o site",
            "Principal diferença": "Responde com citações de página usando o modelo que você conectar"
          }
        ],
        note: "Confira as condições atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Papra é grátis?",
            a: "O software pode ser hospedado de graça sob AGPL-3.0. A nuvem do fornecedor tem um plano gratuito e dois pagos."
          },
          {
            q: "Existe app para iPhone?",
            a: "Nenhum app oficial para iOS foi encontrado. A App Store tem apps de outros desenvolvedores para o Papra."
          },
          {
            q: "Preciso de IA para usar o Papra?",
            a: "Não. Os recursos de IA vêm desligados; envio, OCR e busca funcionam sem eles."
          },
          {
            q: "Dá para migrar do Paperless-ngx?",
            a: "A ferramenta de linha de comando traz um importador do Paperless-ngx; um relato cita problemas com tremas em nomes de arquivo."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Papra é uma escolha direta para um arquivo de documentos simples e auto-hospedado, com marcação local opcional. Ligue a criptografia cedo, feche o cadastro se o servidor for acessível de fora e mantenha a versão atualizada."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[papra.app](https://papra.app) e [preços](https://papra.app/pricing) — produto e planos.",
          "[Guia Docker](https://docs.papra.app/self-hosting/using-docker) e [referência de configuração](https://docs.papra.app/self-hosting/configuration) — instalação e padrões.",
          "Guias de [criptografia](https://docs.papra.app/guides/document-encryption), [extração](https://docs.papra.app/guides/content-extraction), [configuração de LLM](https://docs.papra.app/guides/llm-configuration) e [marcação automática](https://docs.papra.app/guides/auto-tagging).",
          "[Versão 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0) e [registro de alterações](https://docs.papra.app/changelog).",
          "[Política de privacidade](https://papra.app/privacy) e [termos de serviço](https://papra.app/terms-of-service).",
          "[Issue 1610](https://github.com/papra-hq/papra/issues/1610), [issue 1579](https://github.com/papra-hq/papra/issues/1579) e [issue 1583](https://github.com/papra-hq/papra/issues/1583) — relatos de usuários."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Docspell](/pt/power-local-llm/docspell-review) — gestor de documentos auto-hospedado com classificação treinada.",
          "[Análise do Paperwise](/pt/power-local-llm/paperwise-review) — arquivo com respostas citadas.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    title: "مراجعة Papra: أرشيف ذاتي الاستضافة يقرأ مستنداتك",
    seoTitle: "مراجعة Papra: أرشيف ذاتي الاستضافة يقرأ مستنداتك",
    intro: "[Papra](https://papra.app) أرشيف مستندات مفتوح المصدر من Corentin Thomasset، تستضيفه بنفسك عبر Docker أو تستخدمه خدمة سحابية بخطط مدفوعة. صدر إصدار الخادم الحالي 26.8.0 في 18 ديسمبر 2026، وظلّ ذلك أحدث تحديث لشيفرة المشروع حتى 1 يناير 2027.",
    metaDescription: "يحفظ Papra الإيصالات والعقود والمسحات على خادمك، ويقرأ نصها بتقنية OCR المدمجة، ويمكنه وسمها بنموذج Ollama محلي.",
    twitterDescription: "يحفظ Papra الإيصالات والعقود والمسحات على خادمك، ويقرأ نصها بتقنية OCR المدمجة، ويمكنه وسمها بنموذج Ollama محلي.",
    audience: "لمن يريد أرشفة المستندات الممسوحة والإيصالات والعقود على خادمه ويحتاج إلى معرفة وسائل الحماية وميزات الذكاء الاصطناعي المعطّلة افتراضيًا.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Papra",
    targetKeywords: [
      "مراجعة Papra",
      "استضافة Papra الذاتية",
      "Papra docker",
      "Papra ollama",
      "تشفير Papra",
      "Papra OCR",
      "أسعار Papra"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra أرشيف مستندات ذاتي الاستضافة يقرأ النص في مسحاتك بتقنية OCR المدمجة لتبحث فيها لاحقاً.** **التشفير والوسم بالذكاء الاصطناعي معطّلان افتراضياً؛ فعّل ما تحتاجه.**",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Papra وسم المستندات بنموذج محلي؟",
        answer: "نعم. يذكر [دليل إعداد النماذج](https://docs.papra.app/guides/llm-configuration) محوّلات لـ Ollama وLM Studio وvLLM إلى جانب المزوّدين السحابيين. تبقى ميزات الذكاء الاصطناعي متوقفة حتى تضبط `AI_IS_ENABLED=true` وتختار نموذجًا.",
        bullets: [
          "بحث نصي كامل في الأسماء والمحتوى المستخرج.",
          "استخراج مدمج مع التعرف الضوئي Tesseract للمستندات الممسوحة والصور.",
          "رخصة AGPL-3.0؛ وتوجد نسخة مستضافة بخطة مجانية.",
          "تطبيق Android رسمي مرافق على Google Play."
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
        label: "قبل تثبيت Papra",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Papra؟",
        anchor: "what-is-papra"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Papra",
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
        label: "الميزات الموثَّقة",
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
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "Papra تطبيق ويب مجاني ومفتوح المصدر يحفظ مستنداتك ويقرأ نصها لتعثر عليها لاحقًا."
          },
          {
            type: "plain-terms",
            text: "ترفع ملفًا فيستخرج Papra النص، ثم تبحث عنه بكلمة أو وسم أو تاريخ."
          }
        ],
        items: [
          "استضافة ذاتية بأمر Docker واحد، أو استخدام سحابة المزوّد.",
          "الإدخال بالرفع أو مجلد مراقَب أو البريد أو API أو سطر الأوامر.",
          "يمكن للوسم استخدام نموذج محلي عبر Ollama أو LM Studio أو vLLM.",
          "حد الرفع في النسخة الذاتية 25 ميغابايت للملف افتراضيًا ويمكن تغييره."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى الموقع الرسمي والتوثيق والمستودع والبلاغات المقروءة في 1 يناير 2027. لا اختبارات من PromptQuorum."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Papra",
        content: "**تحقق من ثلاثة إعدادات افتراضية ومن البلاغات المفتوحة قبل وضع أوراق مهمة في Papra.**",
        items: [
          "التشفير معطّل افتراضيًا. وفق [دليل التشفير](https://docs.papra.app/guides/document-encryption) تبقى المستندات المضافة قبل تفعيله غير مشفرة حتى ترحّلها، وفقدان المفتاح يعني فقدان الوصول نهائيًا.",
          "التسجيل مفتوح افتراضيًا وأول مستخدم يصبح المدير، حسب [مرجع الإعدادات](https://docs.papra.app/self-hosting/configuration). راجع ذلك قبل إتاحة الخادم.",
          "مشكلات أبلغ عنها المستخدمون: [المسح المُدار قد ينتج نصًا غير صالح](https://github.com/papra-hq/papra/issues/1610)، و[التعرف الضوئي على صفحات PDF المرسومة قد يفشل دون تنبيه](https://github.com/papra-hq/papra/issues/1579)، و[قد لا يتصل تطبيق الهاتف خلف شهادة موقّعة ذاتيًا](https://github.com/papra-hq/papra/issues/1583).",
          "التحديث مهم: يذكر [سجل التغييرات](https://docs.papra.app/changelog) أن الإصلاحات تُنشر لأحدث إصدار فقط، وتمس عدة [تنبيهات أمنية](https://github.com/papra-hq/papra/security/advisories) الإصدارات الأقدم.",
          "البدائل: [Docspell](/ar/power-local-llm/docspell-review) لتصنيف مدرَّب على مستنداتك، و[Paperwise](/ar/power-local-llm/paperwise-review) لإجابات مع ذكر الصفحات."
        ],
        note: "قُرئت في 1 يناير 2027؛ البلاغات المذكورة هي تقارير مستخدمين."
      },
      overview: {
        id: "what-is-papra",
        title: "ما هو Papra؟",
        content: [
          "**Papra منصة لإدارة المستندات وأرشفتها طويلًا، للإيصالات والضمانات والعقود وما شابه.** تُجمع المستندات في منظمات يمكنك مشاركتها مع العائلة أو الزملاء.",
          "يوفر وسومًا وقواعد وسم وخصائص مخصصة وروابط مشاركة وwebhooks وAPI وSDK وأداة سطر أوامر. وتقرأ مكتبة الاستخراج ملفات PDF والصور والنصوص وMarkdown وCSV وWord وOpenDocument وRTF وPowerPoint والجداول."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يتوفر Papra عبر [papra.app](https://papra.app) وكصورة Docker وكتطبيق Android.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[papra.app](https://papra.app)"
          },
          {
            "الخيار": "الاستضافة الذاتية عبر Docker",
            "طريقة الحصول": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            "الخيار": "تطبيق Android",
            "طريقة الحصول": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android) من Corentin Thomasset؛ يتصل بخادم Papra أو بالسحابة"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            "الخيار": "أحدث إصدار",
            "طريقة الحصول": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0)، نُشر في 18 ديسمبر 2026"
          },
          {
            "الخيار": "الخطط السحابية",
            "طريقة الحصول": "Free: 512 ميغابايت. Plus: 9 USD شهريًا أو 90 USD سنويًا، 5 غيغابايت. Pro: 30 USD شهريًا أو 300 USD سنويًا، 50 غيغابايت ([الأسعار](https://papra.app/pricing))."
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[papra.app/privacy](https://papra.app/privacy)، تخص الخدمة المستضافة فقط"
          }
        ],
        note: "الاستضافة الذاتية مجانية. للاستخدام الفعلي أنشئ سرًا خاصًا بك واربط مجلد بيانات كي تبقى المستندات بعد تحديث الحاوية."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Papra",
        content: [
          "**الترتيب يتبع [دليل Docker](https://docs.papra.app/self-hosting/using-docker).**"
        ],
        numberedItems: [
          "ثبّت Docker وتحقق منه بالأمر `docker --version`.",
          "أنشئ مفتاحاً سرياً خاصاً بك بالأمر `openssl rand -hex 48`.",
          "أنشئ المجلدين `papra-data/db` و`papra-data/documents` ثم شغّل الحاوية مع `AUTH_SECRET` و`APP_BASE_URL` والمنفذ 1221 ومجلد البيانات مركّباً على `/app/app-data`.",
          "افتح `http://localhost:1221` وأنشئ أول حساب، وهو يصبح المسؤول.",
          "قبل إضافة أوراق حساسة، اضبط مفتاح التشفير و`DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true` ثم أعد التشغيل.",
          "ارفع مسحاً ضوئياً وابحث عن كلمة فيه."
        ]
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**تحتاج الاستضافة الذاتية إلى Docker، ويحتاج الوسم المحلي أيضًا إلى خادم نماذج.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الخادم",
            "ما تقوله المصادر": "Docker على x86_64 أو arm64 أو arm/v7"
          },
          {
            "البند": "السر",
            "ما تقوله المصادر": "`AUTH_SECRET` تنشئه بنفسك"
          },
          {
            "البند": "قاعدة البيانات والملفات",
            "ما تقوله المصادر": "SQLite ومجلد على نظام الملفات افتراضيًا"
          },
          {
            "البند": "ذكاء اصطناعي محلي (اختياري)",
            "ما تقوله المصادر": "Ollama أو LM Studio أو vLLM مع نموذج تختاره"
          },
          {
            "البند": "الحد الأدنى للذاكرة أو المعالج الرسومي",
            "ما تقوله المصادر": "غير مذكور"
          }
        ],
        note: "من داخل الحاوية يُوصل إلى خادم النماذج على الجهاز المضيف عبر `host.docker.internal` لا `localhost`. التعرف الضوئي بالإنجليزية افتراضيًا؛ اضبط `DOCUMENTS_OCR_LANGUAGES` للعربية."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        items: [
          "**يعمل الوسم التلقائي مع Ollama أو LM Studio أو vLLM** وفق [دليل إعداد LLM](https://docs.papra.app/guides/llm-configuration).",
          "مع Ollama اضبط `AI_IS_ENABLED=true` و`AI_DEFAULT_MODEL=ollama://qwen3:8b` (مثال الدليل) ثم فعّل الوسم التلقائي في إعدادات المؤسسة.",
          "تعمل OCR والبحث دون أي نموذج."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الموثَّقة",
        content: [
          "**تصف وثائق المشروع هذه الوظائف.**"
        ],
        items: [
          "**البحث.** بحث نصي كامل مع مرشحات للاسم والمحتوى والوسم والتاريخ.",
          "**الاستيراد التلقائي.** مجلدات مراقَبة واستقبال بالبريد؛ ويحتاج البريد إلى خدمة تحويل أو worker إضافي.",
          "**الوسم.** وسوم يدوية وقواعد ووسم اختياري بالذكاء الاصطناعي.",
          "**الاستخراج.** تعرف ضوئي مدمج، أو خادم Docling أو Mistral OCR أو Azure أو خدمة HTTP خاصة بك.",
          "**التشفير.** تشفير اختياري AES-256-GCM للملفات المخزنة."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**أرشيف المنزل.** شارك مؤسسة مع العائلة واحفظ الضمانات والإيصالات في مكان واحد.",
          "**مجلد الماسح الضوئي.** يستورد المجلد المراقَب كل ما يحفظه الماسح فيه.",
          "**وسوم تلقائية.** اكتب وصفاً واضحاً لكل وسم ليختار النموذج الصحيح.",
          "**الانتقال من Paperless-ngx.** استخدم أداة الاستيراد في سطر الأوامر."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**في النسخة الذاتية بالإعدادات الافتراضية يجري الاستخراج والبحث على خادمك، وتتبع الاستخدام متوقف.** وأنت المسؤول عن الخادم وبياناته.",
          "تغادر البيانات خادمك إذا اخترت مزوّد ذكاء اصطناعي أو تعرفًا ضوئيًا سحابيًا. أما الخدمة المستضافة فمختلفة: تذكر [سياسة الخصوصية](https://papra.app/privacy) تحليلات PostHog ومزوّدين منهم Render وCloudflare وTurso وStripe، وتقول إن البيانات تُخزن في أوروبا."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**الأسر والفرق الصغيرة** التي تريد أرشيفًا بسيطًا قابلًا للبحث على خادمها.",
          "**مستخدمو Ollama** الذين يريدون اقتراح وسوم دون نموذج سحابي.",
          "**لا يناسب** من يريد برنامج سطح مكتب دون Docker أو مساعد دردشة يجيب عن المستندات."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**التشغيل دون مجلد بيانات مركّب.** عندها لا تبقى المستندات بعد تحديث الحاوية.",
          "**استخدام `localhost` للوصول إلى Ollama من داخل Docker.** فهو يشير إلى الحاوية نفسها؛ استخدم `host.docker.internal` أو اسم الخدمة.",
          "**انتظار الوسوم والذكاء الاصطناعي معطّل.** يجب تفعيل مفتاح AI وإعداد المؤسسة معاً، وأن يكون نص المستند قد استُخرج.",
          "**مسح الصفحات مائلة.** يفيد بلاغ مستخدم بأن المسحات المدوّرة تعطي نص OCR غير صالح؛ صحّح الاتجاه قبل الرفع."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Docspell](/ar/power-local-llm/docspell-review)",
            "المنصات": "Linux، استضافة ذاتية، ويب",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "يقترح الوسوم والمراسلين بمصنّف مدرَّب على مستنداتك"
          },
          {
            "التطبيق": "[Paperwise](/ar/power-local-llm/paperwise-review)",
            "المنصات": "Mac وWindows وLinux (Docker)، ويب",
            "السعر / الترخيص": "مجاني / MIT حسب الموقع",
            "الفرق الرئيسي": "يجيب مع ذكر الصفحات عبر النموذج الذي تربطه"
          }
        ],
        note: "تحقق من الشروط الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Papra مجاني؟",
            a: "يمكن استضافة البرنامج مجانًا بموجب AGPL-3.0. وللسحابة خطة مجانية وخطتان مدفوعتان."
          },
          {
            q: "هل يوجد تطبيق iPhone؟",
            a: "لم يُعثر على تطبيق iOS رسمي. وفي App Store تطبيقات لمطورين آخرين خاصة بـ Papra."
          },
          {
            q: "هل أحتاج إلى الذكاء الاصطناعي؟",
            a: "لا. ميزاته معطّلة افتراضيًا، والرفع والتعرف الضوئي والبحث تعمل دونها."
          },
          {
            q: "هل يمكن الانتقال من Paperless-ngx؟",
            a: "تتضمن أداة سطر الأوامر مستوردًا لـ Paperless-ngx؛ ويذكر بلاغ مستخدم مشكلات مع العلامات الخاصة في أسماء الملفات."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Papra خيار محدد لأرشيف مستندات بسيط مستضاف ذاتيًا مع وسم محلي اختياري. فعّل التشفير مبكرًا، وأغلق التسجيل إذا كان الخادم متاحًا من الخارج، وحدّثه باستمرار."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[papra.app](https://papra.app) و[الأسعار](https://papra.app/pricing) — المنتج والخطط.",
          "[دليل Docker](https://docs.papra.app/self-hosting/using-docker) و[مرجع الإعدادات](https://docs.papra.app/self-hosting/configuration) — التثبيت والقيم الافتراضية.",
          "أدلة [التشفير](https://docs.papra.app/guides/document-encryption) و[الاستخراج](https://docs.papra.app/guides/content-extraction) و[إعداد النماذج](https://docs.papra.app/guides/llm-configuration) و[الوسم التلقائي](https://docs.papra.app/guides/auto-tagging).",
          "[الإصدار 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0) و[سجل التغييرات](https://docs.papra.app/changelog).",
          "[سياسة الخصوصية](https://papra.app/privacy) و[شروط الخدمة](https://papra.app/terms-of-service).",
          "[البلاغ 1610](https://github.com/papra-hq/papra/issues/1610) و[البلاغ 1579](https://github.com/papra-hq/papra/issues/1579) و[البلاغ 1583](https://github.com/papra-hq/papra/issues/1583) — بلاغات المستخدمين."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Docspell](/ar/power-local-llm/docspell-review) — إدارة مستندات مستضافة ذاتيًا مع تصنيف مدرَّب.",
          "[مراجعة Paperwise](/ar/power-local-llm/paperwise-review) — أرشيف بإجابات موثقة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    title: "Papra 评测：能读懂扫描件的自托管文档库",
    seoTitle: "Papra 评测：能读懂扫描件的自托管文档库",
    intro: "[Papra](https://papra.app) 是 Corentin Thomasset 发布的开源文档归档工具，可用 Docker 自行托管，也可使用带付费套餐的云服务。当前服务器版本 26.8.0 发布于2026年12月18日，截至2027年1月1日，这仍是该项目最新的代码更新。",
    metaDescription: "Papra 将收据、合同和扫描件保存在您自己的服务器上，用内置 OCR 读取文字，还可用本地 Ollama 模型自动打标签。",
    twitterDescription: "Papra 将收据、合同和扫描件保存在您自己的服务器上，用内置 OCR 读取文字，还可用本地 Ollama 模型自动打标签。",
    audience: "适合想把扫描件、票据和合同保存在自己服务器上、并需要了解哪些保护和 AI 功能默认关闭的人。",
    readTime: "阅读约6分钟",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Papra 评测",
    targetKeywords: [
      "Papra 评测",
      "Papra 自托管",
      "Papra docker",
      "Papra ollama",
      "Papra 加密",
      "Papra OCR",
      "Papra 价格"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra 是一款自托管文档库，用内置 OCR 读取扫描件中的文字，方便日后搜索。** **加密和 AI 打标签默认关闭，请按需开启。**",
    quickAnswerTop: {
      zh: {
        question: "Papra 能用本地模型给文档打标签吗？",
        answer: "可以。[LLM 配置指南](https://docs.papra.app/guides/llm-configuration)除云服务商外，还列出 Ollama、LM Studio 和 vLLM 适配器。在设置 `AI_IS_ENABLED=true` 并选择模型之前，AI 功能保持关闭。",
        bullets: [
          "对文件名和提取出的正文做全文搜索。",
          "扫描件和图片通过内置的 Tesseract OCR 提取。",
          "AGPL-3.0 许可证；另有带免费套餐的托管版。",
          "Google Play 上有官方 Android 配套应用。"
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
        label: "安装 Papra 之前",
        anchor: "before-you-install"
      },
      {
        label: "Papra 是什么？",
        anchor: "what-is-papra"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何部署 Papra",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "文档列出的功能",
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
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "同类产品与替代方案",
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
            text: "Papra 是免费开源的网页应用，用来保存文档、读取其中文字并方便再次找到。"
          },
          {
            type: "plain-terms",
            text: "您上传文件，Papra 提取文字，以后可按词语、标签或日期搜索。"
          }
        ],
        items: [
          "一条 Docker 命令即可自托管，也可用官方云服务。",
          "支持上传、监控文件夹、邮件、API 和命令行导入。",
          "打标签可通过 Ollama、LM Studio 或 vLLM 使用本地模型。",
          "自托管实例的单文件上传上限默认为 25 MB，可以修改。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据2027 年 1 月 1 日阅读的官网、文档、仓库和问题列表。PromptQuorum 未做测试。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Papra 之前",
        content: "**放入重要文件之前，请检查三项默认设置和尚未解决的问题报告。**",
        items: [
          "加密默认关闭。[加密指南](https://docs.papra.app/guides/document-encryption)指出，启用前添加的文档在迁移前保持未加密，而密钥丢失意味着永久无法访问。",
          "[配置参考](https://docs.papra.app/self-hosting/configuration)显示注册默认开放，第一个用户成为管理员。对外开放服务器前请先确认。",
          "用户报告的问题：[旋转的扫描件可能得到无法使用的 OCR 文本](https://github.com/papra-hq/papra/issues/1610)、[对渲染出的 PDF 页面做 OCR 可能静默失败](https://github.com/papra-hq/papra/issues/1579)、[使用自签名证书时手机应用可能无法连接](https://github.com/papra-hq/papra/issues/1583)。",
          "及时更新很重要：[更新日志](https://docs.papra.app/changelog)称修复只发布给最新版本，多条[安全公告](https://github.com/papra-hq/papra/security/advisories)涉及旧版本。",
          "替代方案：想要用自己文档训练的分类，可看 [Docspell](/zh/power-local-llm/docspell-review)；想要带页码引用的回答，可看 [Paperwise](/zh/power-local-llm/paperwise-review)。"
        ],
        note: "2027 年 1 月 1 日查阅；所列 Issue 为用户反馈。"
      },
      overview: {
        id: "what-is-papra",
        title: "Papra 是什么？",
        content: [
          "**Papra 是用于长期保存票据、保修单、合同等文件的文档管理与归档平台。** 文档按组织分组，可与家人或同事共享。",
          "它提供标签、打标签规则、自定义属性、分享链接、Webhook、API、SDK 和命令行工具。提取库可读取 PDF、图片、纯文本、Markdown、CSV、Word、OpenDocument、RTF、PowerPoint 和表格文件。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Papra 可通过 [papra.app](https://papra.app)、Docker 镜像和 Android 应用获取。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "官方网站",
            "获取方法": "[papra.app](https://papra.app)"
          },
          {
            "项目": "用 Docker 自托管",
            "获取方法": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            "项目": "Android 应用",
            "获取方法": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android)，开发者 Corentin Thomasset；连接 Papra 服务器或云端"
          },
          {
            "项目": "源代码",
            "获取方法": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            "项目": "最新版本",
            "获取方法": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0)，2026年12月18日发布"
          },
          {
            "项目": "云端套餐",
            "获取方法": "Free：512 MB。Plus：每月 9 USD 或每年 90 USD，5 GB。Pro：每月 30 USD 或每年 300 USD，50 GB（[价格](https://papra.app/pricing)）。"
          },
          {
            "项目": "隐私政策",
            "获取方法": "[papra.app/privacy](https://papra.app/privacy)，仅适用于托管服务"
          }
        ],
        note: "自托管免费。正式使用时请自行生成密钥，并挂载数据目录，以免容器更新时丢失文档。"
      },
      setup: {
        id: "setup",
        title: "如何部署 Papra",
        content: [
          "**步骤依照 [Docker 指南](https://docs.papra.app/self-hosting/using-docker)。**"
        ],
        numberedItems: [
          "安装 Docker，并用 `docker --version` 确认。",
          "用 `openssl rand -hex 48` 生成自己的密钥串。",
          "创建 `papra-data/db` 和 `papra-data/documents` 文件夹，带上 `AUTH_SECRET`、`APP_BASE_URL`、端口 1221，并将数据文件夹挂载到 `/app/app-data` 后启动容器。",
          "打开 `http://localhost:1221` 注册第一个账户，该账户即为管理员。",
          "放入敏感文件前，设置加密密钥和 `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true` 并重启。",
          "上传一份扫描件，搜索其中的某个词。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        itemHeadings: true,
        content: [
          "**自托管需要 Docker；本地打标签还需要一个模型服务器。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "服务器",
            "资料说明": "x86_64、arm64 或 arm/v7 上的 Docker"
          },
          {
            "项目": "密钥",
            "资料说明": "自行生成的 `AUTH_SECRET`"
          },
          {
            "项目": "数据库和文件",
            "资料说明": "默认使用 SQLite 和文件系统目录"
          },
          {
            "项目": "本地 AI（可选）",
            "资料说明": "Ollama、LM Studio 或 vLLM 加您选择的模型"
          },
          {
            "项目": "最低内存或 GPU",
            "资料说明": "未说明"
          }
        ],
        note: "在容器内访问宿主机上的模型服务器要用 `host.docker.internal`，而不是 `localhost`。OCR 默认为英语，中文请设置 `DOCUMENTS_OCR_LANGUAGES`。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        items: [
          "**根据 [LLM 配置指南](https://docs.papra.app/guides/llm-configuration)，自动打标签可使用 Ollama、LM Studio 或 vLLM。**",
          "使用 Ollama 时设置 `AI_IS_ENABLED=true` 和 `AI_DEFAULT_MODEL=ollama://qwen3:8b`（指南示例），再在组织设置中开启自动打标签。",
          "OCR 和搜索无需任何模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "文档列出的功能",
        content: [
          "**项目文档介绍了以下功能。**"
        ],
        items: [
          "**搜索。** 全文搜索，可按名称、内容、标签和日期过滤。",
          "**自动导入。** 监控文件夹和邮件接收；邮件需要额外的转发服务或 Worker。",
          "**打标签。** 手动标签、规则和可选的 AI 自动标签。",
          "**提取方式。** 内置 OCR，或 Docling 服务器、Mistral OCR、Azure、自定义 HTTP 服务。",
          "**加密。** 可选的 AES-256-GCM 文件加密。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**家庭档案。** 与家人共享一个组织，把保修单和收据放在一处。",
          "**扫描仪文件夹。** 监视文件夹会自动导入扫描仪保存的文件。",
          "**自动标签。** 给每个标签写清楚描述，模型才能选对。",
          "**从 Paperless-ngx 迁移。** 使用命令行工具中的导入器。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**默认设置的自托管实例中，文字提取和搜索在您的服务器上运行，使用情况跟踪处于关闭状态。** 服务器和数据由您负责。",
          "如果选择云端 AI 或云端 OCR，数据会离开服务器。托管服务有所不同：其[隐私政策](https://papra.app/privacy)列出 PostHog 分析以及 Render、Cloudflare、Turso、Stripe 等服务商，并称数据存放在欧洲。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**家庭和小团队**，想在自己服务器上建一个简单可搜索的档案库。",
          "**使用 Ollama 的自托管用户**，想在不用云模型的情况下获得标签建议。",
          "**不适合**想要无需 Docker 的桌面软件，或想对文档提问聊天的人。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**未挂载数据文件夹就启动。** 容器更新后文档不会保留。",
          "**在 Docker 内用 `localhost` 连接 Ollama。** 它指向容器自身，请改用 `host.docker.internal` 或服务名。",
          "**AI 关闭却期待出现标签。** AI 总开关和组织设置都要开启，且文档需已提取出文字。",
          "**页面歪着扫描。** 有用户反馈旋转的扫描件会得到无法使用的 OCR 文字，请先转正再上传。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类产品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Docspell](/zh/power-local-llm/docspell-review)",
            "平台": "Linux、自托管、网页",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "用您文档训练的分类器建议标签和往来方"
          },
          {
            "应用": "[Paperwise](/zh/power-local-llm/paperwise-review)",
            "平台": "Mac、Windows、Linux（Docker）、网页",
            "价格／许可证": "免费 / 官网称 MIT",
            "主要区别": "用您接入的模型回答并附页码"
          }
        ],
        note: "请以各项目页面的现行条款为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Papra 免费吗？",
            a: "软件按 AGPL-3.0 免费自托管。厂商云服务有一个免费套餐和两个付费套餐。"
          },
          {
            q: "有 iPhone 应用吗？",
            a: "未找到官方 iOS 应用。App Store 上有其他开发者为 Papra 制作的应用。"
          },
          {
            q: "使用 Papra 必须用 AI 吗？",
            a: "不必。AI 功能默认关闭，上传、OCR 和搜索无需 AI。"
          },
          {
            q: "能从 Paperless-ngx 迁移吗？",
            a: "命令行工具带有 Paperless-ngx 导入器；有用户报告文件名含变音符号时可能出问题。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果想要一个简单的自托管文档库并可选本地打标签，Papra 值得考虑。请尽早开启加密；服务器可从外部访问时关闭注册，并保持版本更新。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[papra.app](https://papra.app) 和[价格页](https://papra.app/pricing) — 产品与套餐。",
          "[Docker 指南](https://docs.papra.app/self-hosting/using-docker)和[配置参考](https://docs.papra.app/self-hosting/configuration) — 安装与默认值。",
          "[加密](https://docs.papra.app/guides/document-encryption)、[内容提取](https://docs.papra.app/guides/content-extraction)、[LLM 配置](https://docs.papra.app/guides/llm-configuration)和[自动打标签](https://docs.papra.app/guides/auto-tagging)指南。",
          "[版本 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0)和[更新日志](https://docs.papra.app/changelog)。",
          "[隐私政策](https://papra.app/privacy)和[服务条款](https://papra.app/terms-of-service)。",
          "[问题 1610](https://github.com/papra-hq/papra/issues/1610)、[问题 1579](https://github.com/papra-hq/papra/issues/1579)和[问题 1583](https://github.com/papra-hq/papra/issues/1583) — 用户报告。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Docspell 评测](/zh/power-local-llm/docspell-review) — 带训练分类的自托管文档管理。",
          "[Paperwise 评测](/zh/power-local-llm/paperwise-review) — 回答附出处的文档库。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    title: "Papra 리뷰: 스캔 문서를 읽어 주는 자체 호스팅 보관함",
    seoTitle: "Papra 리뷰: 스캔 문서를 읽어 주는 자체 호스팅 보관함",
    intro: "[Papra](https://papra.app)는 Corentin Thomasset이 공개한 오픈소스 문서 보관 도구로, Docker로 직접 호스팅하거나 유료 요금제가 있는 클라우드로 사용합니다. 현재 서버 버전 26.8.0은 2026년 12월 18일에 나왔으며, 2027년 1월 1일 기준으로도 이것이 프로젝트의 최신 코드 업데이트입니다.",
    metaDescription: "Papra는 영수증, 계약서, 스캔을 내 서버에 보관하고 내장 OCR로 글자를 읽으며 로컬 Ollama 모델로 태그도 붙입니다.",
    twitterDescription: "Papra는 영수증, 계약서, 스캔을 내 서버에 보관하고 내장 OCR로 글자를 읽으며 로컬 Ollama 모델로 태그도 붙입니다.",
    audience: "스캔본, 영수증, 계약서를 내 서버에 보관하려는 분에게 기본으로 꺼진 보호 기능과 AI 기능을 알려 줍니다.",
    readTime: "6분 읽기",
    educationalLevel: "intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Papra 리뷰",
    targetKeywords: [
      "Papra 리뷰",
      "Papra 셀프 호스팅",
      "Papra docker",
      "Papra ollama",
      "Papra 암호화",
      "Papra OCR",
      "Papra 가격"
    ],
    current_models_mentioned: [
      "Optional: a model you choose through Ollama, LM Studio, vLLM or a cloud provider"
    ],
    current_hardware_mentioned: [
      "Docker host (x86_64, arm64 or arm/v7); no minimum published"
    ],
    leadAnswerBlock: "**Papra는 내장 OCR로 스캔의 글자를 읽어 나중에 검색할 수 있게 해 주는 자체 호스팅 문서 보관함입니다.** **암호화와 AI 태깅은 기본적으로 꺼져 있으니 필요한 기능을 켜십시오.**",
    quickAnswerTop: {
      ko: {
        question: "Papra는 로컬 모델로 문서에 태그를 달 수 있나요?",
        answer: "네. [LLM 설정 안내](https://docs.papra.app/guides/llm-configuration)에는 클라우드 업체 외에 Ollama, LM Studio, vLLM 어댑터가 있습니다. `AI_IS_ENABLED=true`를 설정하고 모델을 고르기 전까지 AI 기능은 꺼져 있습니다.",
        bullets: [
          "파일 이름과 추출한 본문의 전문 검색.",
          "스캔본과 이미지는 내장 Tesseract OCR로 추출.",
          "AGPL-3.0 라이선스이며 무료 요금제가 있는 호스팅 버전도 있습니다.",
          "Google Play에 공식 Android 앱이 있습니다."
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
        label: "Papra 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Papra란 무엇인가",
        anchor: "what-is-papra"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Papra 설정 방법",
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
        label: "문서에 있는 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 맞는가",
        anchor: "who-should-use"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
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
            text: "Papra는 문서를 저장하고 글자를 읽어 다시 찾을 수 있게 하는 무료 오픈소스 웹 앱입니다."
          },
          {
            type: "plain-terms",
            text: "파일을 올리면 Papra가 글자를 뽑아 두고, 나중에 단어·태그·날짜로 검색합니다."
          }
        ],
        items: [
          "Docker 명령 하나로 직접 호스팅하거나 업체 클라우드를 사용.",
          "업로드, 감시 폴더, 이메일, API, 명령줄로 가져오기.",
          "태깅은 Ollama, LM Studio, vLLM을 통한 로컬 모델을 쓸 수 있습니다.",
          "직접 호스팅한 인스턴스의 업로드 한도는 기본 파일당 25 MB이며 바꿀 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 공식 사이트, 문서, 저장소, 이슈를 바탕으로 합니다. PromptQuorum의 테스트는 없습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Papra 설치 전에",
        content: "**중요한 서류를 넣기 전에 기본 설정 세 가지와 열린 보고를 확인하세요.**",
        items: [
          "암호화는 기본으로 꺼져 있습니다. [암호화 안내](https://docs.papra.app/guides/document-encryption)에 따르면 켜기 전에 넣은 문서는 이전 작업 전까지 암호화되지 않으며, 키를 잃으면 영구히 열 수 없습니다.",
          "[설정 참조 문서](https://docs.papra.app/self-hosting/configuration)에 따르면 가입은 기본으로 열려 있고 첫 사용자가 관리자가 됩니다. 서버를 공개하기 전에 확인하세요.",
          "사용자가 보고한 문제: [회전된 스캔은 쓸 수 없는 OCR 결과가 나올 수 있음](https://github.com/papra-hq/papra/issues/1610), [렌더링한 PDF 페이지 OCR이 알림 없이 실패할 수 있음](https://github.com/papra-hq/papra/issues/1579), [자체 서명 인증서 환경에서 모바일 앱이 연결되지 않을 수 있음](https://github.com/papra-hq/papra/issues/1583).",
          "업데이트가 중요합니다. [변경 기록](https://docs.papra.app/changelog)에 따르면 수정은 최신 버전에만 제공되며 이전 버전에는 여러 [보안 권고](https://github.com/papra-hq/papra/security/advisories)가 있습니다.",
          "대안: 내 문서로 학습한 분류가 필요하면 [Docspell](/ko/power-local-llm/docspell-review), 페이지를 인용한 답변이 필요하면 [Paperwise](/ko/power-local-llm/paperwise-review)."
        ],
        note: "2027년 1월 1일 확인. 인용한 이슈는 사용자 보고입니다."
      },
      overview: {
        id: "what-is-papra",
        title: "Papra란 무엇인가",
        content: [
          "**Papra는 영수증, 보증서, 계약서 같은 서류를 오래 보관하는 문서 관리·아카이브 플랫폼입니다.** 문서는 조직 단위로 묶어 가족이나 동료와 공유할 수 있습니다.",
          "태그, 태깅 규칙, 사용자 속성, 공유 링크, 웹훅, API, SDK, 명령줄 도구를 제공합니다. 추출 라이브러리는 PDF, 이미지, 텍스트, Markdown, CSV, Word, OpenDocument, RTF, PowerPoint, 스프레드시트를 읽습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Papra는 [papra.app](https://papra.app), Docker 이미지, Android 앱으로 받을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[papra.app](https://papra.app)"
          },
          {
            "항목": "Docker 셀프 호스팅",
            "받는 방법": "`docker run -d -p 1221:1221 -e AUTH_SECRET=<secret> ghcr.io/papra-hq/papra:latest`"
          },
          {
            "항목": "Android 앱",
            "받는 방법": "[Google Play](https://play.google.com/store/apps/details?id=app.papra.android), Corentin Thomasset 제공. Papra 서버 또는 클라우드에 연결"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/papra-hq/papra](https://github.com/papra-hq/papra)"
          },
          {
            "항목": "최신 버전",
            "받는 방법": "[26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0), 2026년 12월 18일 공개"
          },
          {
            "항목": "클라우드 요금제",
            "받는 방법": "Free: 512 MB. Plus: 월 9 USD 또는 연 90 USD, 5 GB. Pro: 월 30 USD 또는 연 300 USD, 50 GB ([요금](https://papra.app/pricing)). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[papra.app/privacy](https://papra.app/privacy), 호스팅 서비스에만 적용"
          }
        ],
        note: "직접 호스팅은 무료입니다. 실제로 쓸 때는 자체 시크릿을 만들고 데이터 폴더를 마운트해 컨테이너를 업데이트해도 문서가 남게 하세요."
      },
      setup: {
        id: "setup",
        title: "Papra 설정 방법",
        content: [
          "**순서는 [Docker 안내](https://docs.papra.app/self-hosting/using-docker)를 따릅니다.**"
        ],
        numberedItems: [
          "Docker를 설치하고 `docker --version`으로 확인합니다.",
          "`openssl rand -hex 48`로 자신만의 비밀 값을 만듭니다.",
          "`papra-data/db`와 `papra-data/documents` 폴더를 만들고 `AUTH_SECRET`, `APP_BASE_URL`, 포트 1221, `/app/app-data`에 마운트한 데이터 폴더를 지정해 컨테이너를 실행합니다.",
          "`http://localhost:1221`을 열고 첫 계정을 만듭니다. 이 계정이 관리자가 됩니다.",
          "민감한 문서를 넣기 전에 암호화 키와 `DOCUMENT_STORAGE_ENCRYPTION_IS_ENABLED=true`를 설정하고 다시 시작합니다.",
          "스캔을 올리고 그 안의 단어를 검색합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        itemHeadings: true,
        content: [
          "**직접 호스팅에는 Docker가, 로컬 태깅에는 모델 서버가 추가로 필요합니다.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "서버",
            "출처의 설명": "x86_64, arm64, arm/v7의 Docker"
          },
          {
            "항목": "시크릿",
            "출처의 설명": "직접 생성한 `AUTH_SECRET`"
          },
          {
            "항목": "데이터베이스와 파일",
            "출처의 설명": "기본은 SQLite와 파일 시스템 폴더"
          },
          {
            "항목": "로컬 AI(선택)",
            "출처의 설명": "Ollama, LM Studio, vLLM과 원하는 모델"
          },
          {
            "항목": "최소 RAM 또는 GPU",
            "출처의 설명": "명시 없음"
          }
        ],
        note: "컨테이너에서 호스트의 모델 서버에는 `localhost`가 아니라 `host.docker.internal`로 접속합니다. OCR 기본 언어는 영어이므로 한국어는 `DOCUMENTS_OCR_LANGUAGES`로 지정하세요."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        items: [
          "**[LLM 설정 안내](https://docs.papra.app/guides/llm-configuration)에 따르면 자동 태깅은 Ollama, LM Studio, vLLM에서 동작합니다.**",
          "Ollama는 `AI_IS_ENABLED=true`와 `AI_DEFAULT_MODEL=ollama://qwen3:8b`(안내의 예)를 설정한 뒤 조직 설정에서 자동 태깅을 켭니다.",
          "OCR과 검색은 모델 없이 동작합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "문서에 있는 기능",
        content: [
          "**프로젝트 문서에 설명된 기능입니다.**"
        ],
        items: [
          "**검색.** 이름, 내용, 태그, 날짜 필터가 있는 전문 검색.",
          "**자동 가져오기.** 감시 폴더와 이메일 수신. 이메일에는 전달 서비스나 워커가 더 필요합니다.",
          "**태깅.** 수동 태그, 규칙, 선택적 AI 자동 태깅.",
          "**추출 방식.** 내장 OCR 또는 Docling 서버, Mistral OCR, Azure, 자체 HTTP 서비스.",
          "**암호화.** 저장 파일의 선택적 AES-256-GCM 암호화."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**가정용 문서함.** 가족과 조직을 공유해 보증서와 영수증을 한곳에 모읍니다.",
          "**스캐너 폴더.** 감시 폴더가 스캐너가 저장한 파일을 자동으로 가져옵니다.",
          "**자동 태그.** 태그마다 설명을 분명히 적어야 모델이 올바르게 고릅니다.",
          "**Paperless-ngx에서 이전.** 명령줄 도구의 가져오기 기능을 사용합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**기본 설정의 셀프 호스팅 인스턴스에서는 추출과 검색이 내 서버에서 실행되고 사용 추적은 꺼져 있습니다.** 서버와 데이터의 책임은 운영자에게 있습니다.",
          "클라우드 AI나 클라우드 OCR을 선택하면 데이터가 서버 밖으로 나갑니다. 호스팅 서비스는 다릅니다. [개인정보처리방침](https://papra.app/privacy)은 PostHog 분석과 Render, Cloudflare, Turso, Stripe 같은 업체를 명시하고 데이터는 유럽에 저장한다고 밝힙니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 맞는가",
        items: [
          "**가정과 소규모 팀**: 내 서버에 간단히 검색되는 보관함을 원할 때.",
          "**Ollama를 쓰는 셀프 호스팅 사용자**: 클라우드 모델 없이 태그 추천을 원할 때.",
          "**적합하지 않음**: Docker 없는 데스크톱 프로그램이나 문서에 질문하는 챗봇을 원할 때."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**데이터 폴더를 마운트하지 않고 실행.** 컨테이너를 업데이트하면 문서가 남지 않습니다.",
          "**Docker 안에서 Ollama를 `localhost`로 지정.** 컨테이너 자신을 가리키므로 `host.docker.internal`이나 서비스 이름을 쓰십시오.",
          "**AI를 끈 채 태그를 기대.** AI 스위치와 조직 설정이 모두 켜져 있어야 하고 문서에 추출된 텍스트가 있어야 합니다.",
          "**페이지를 기울인 채 스캔.** 회전된 스캔은 OCR 결과를 쓸 수 없다는 사용자 보고가 있습니다. 바로잡은 뒤 올리십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 제품과 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[Docspell](/ko/power-local-llm/docspell-review)",
            "플랫폼": "Linux, 셀프 호스팅, 웹",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "내 문서로 학습한 분류기가 태그와 발신처를 제안"
          },
          {
            "앱": "[Paperwise](/ko/power-local-llm/paperwise-review)",
            "플랫폼": "Mac, Windows, Linux(Docker), 웹",
            "가격 / 라이선스": "무료 / 사이트 표기 MIT",
            "핵심 차이": "연결한 모델로 페이지를 인용해 답변"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하세요."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Papra는 무료인가요?",
            a: "소프트웨어는 AGPL-3.0으로 무료 셀프 호스팅이 가능합니다. 업체 클라우드는 무료 요금제 하나와 유료 두 가지입니다."
          },
          {
            q: "iPhone 앱이 있나요?",
            a: "공식 iOS 앱은 찾지 못했습니다. App Store에는 다른 개발자가 만든 Papra용 앱이 있습니다."
          },
          {
            q: "AI가 꼭 필요한가요?",
            a: "아니요. AI 기능은 기본으로 꺼져 있고 업로드, OCR, 검색은 AI 없이 동작합니다."
          },
          {
            q: "Paperless-ngx에서 옮길 수 있나요?",
            a: "명령줄 도구에 Paperless-ngx 가져오기가 있습니다. 파일 이름의 움라우트 문자에서 문제가 난다는 사용자 보고가 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Papra는 선택적 로컬 태깅을 갖춘 간단한 셀프 호스팅 문서 보관함으로 적합합니다. 암호화를 일찍 켜고, 외부에서 접속할 수 있다면 가입을 막고, 최신 버전을 유지하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[papra.app](https://papra.app)와 [요금](https://papra.app/pricing) — 제품과 요금제.",
          "[Docker 안내](https://docs.papra.app/self-hosting/using-docker)와 [설정 참조](https://docs.papra.app/self-hosting/configuration) — 설치와 기본값.",
          "[암호화](https://docs.papra.app/guides/document-encryption), [추출](https://docs.papra.app/guides/content-extraction), [LLM 설정](https://docs.papra.app/guides/llm-configuration), [자동 태깅](https://docs.papra.app/guides/auto-tagging) 안내.",
          "[릴리스 26.8.0](https://github.com/papra-hq/papra/releases/tag/%40papra/app%4026.8.0)과 [변경 기록](https://docs.papra.app/changelog).",
          "[개인정보처리방침](https://papra.app/privacy)과 [서비스 약관](https://papra.app/terms-of-service).",
          "[이슈 1610](https://github.com/papra-hq/papra/issues/1610), [이슈 1579](https://github.com/papra-hq/papra/issues/1579), [이슈 1583](https://github.com/papra-hq/papra/issues/1583) — 사용자 보고."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Docspell 리뷰](/ko/power-local-llm/docspell-review) — 학습형 분류를 갖춘 셀프 호스팅 문서 관리.",
          "[Paperwise 리뷰](/ko/power-local-llm/paperwise-review) — 근거를 인용해 답하는 보관함.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
