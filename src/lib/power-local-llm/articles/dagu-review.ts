// Dagu review — added 2026-12-25. Facts and sources: docs/name-search-facts/dagu.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://dagu.sh",
    "nugget": {
      "angle": "existing scripts become scheduled workflows from one program with no database",
      "fact": "The README describes a single binary with a built-in web UI, no external database or message broker; existing scripts and containers get a schedule, retries and logs without importing the orchestrator.",
      "sourceUrl": "https://github.com/dagucloud/dagu#readme",
      "readDate": "2027-01-01"
    },
    "heroImage": "/images/dagu-review-hero-en.webp",
    "title": "Dagu Review: Schedule Your Scripts, No Database Needed",
    "seoTitle": "Dagu Review: Schedule Your Scripts, No Database Needed",
    "intro": "Dagu is an open-source workflow engine: you describe jobs in YAML files and it schedules, runs and logs them on your own machines. This review is based on the project website, documentation, pricing page, repository and privacy policy.",
    "metaDescription": "Dagu review: put existing scripts on a schedule with retries, logs and a web UI from one open-source program, no database. Setup, local models, safety.",
    "twitterDescription": "One open-source program puts your existing scripts on a schedule with retries, logs and a web UI. No database needed.",
    "audience": "People who schedule scripts or containers, want a web interface for them and may add a step that calls a local model.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Dagu review",
    "targetKeywords": [
      "dagu review",
      "dagu workflow",
      "dagu ollama",
      "dagu rbac",
      "self-hosted workflow engine",
      "dagu vs n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dagu puts your existing scripts on a schedule with retries, logs and a web interface, from one program that needs no database and leaves the scripts unchanged.** It is open source under GPL 3.0 and runs on Linux, macOS and Windows. In the free Community edition every user is an admin, so give accounts only to people you trust with everything.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Dagu workflows use a local model?",
        "answer": "Yes. The [documentation](https://docs.dagu.sh/step-types/llm/local-models) says a `chat.completion` step with `provider: local` can call Ollama, llama.cpp, vLLM or LM Studio on your own hardware, without an API key.",
        "bullets": [
          "One program with a web interface and no external database; your scripts run unchanged.",
          "Community edition is free under GPL 3.0.",
          "No model is bundled."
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
        "label": "Before You Install Dagu",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Dagu?",
        "anchor": "what-is-dagu"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Set Up Dagu",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-model-support"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Features and Local Models",
        "anchor": "key-features"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Dagu is a self-hosted workflow engine that runs tasks defined in YAML and shows them in a web interface."
          },
          {
            "type": "plain-terms",
            "text": "You write down which commands run in which order, and Dagu runs them on time, retries failures and keeps the logs."
          }
        ],
        "items": [
          "Main reason to try it: scripts you already have get a schedule, retries and logs without being rewritten or needing a database.",
          "Current release: 2.32.2, published 1 January 2027, with commits the same day.",
          "Systems: macOS, Windows and Linux, plus Docker and Kubernetes.",
          "Steps: shell commands, containers, SSH, chat models and human approval tasks."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 1 January 2027. PromptQuorum has not hands-on tested Dagu."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Dagu",
        "content": "**Decide who gets an account and where the workflows may reach.**",
        "items": [
          "The [pricing page](https://dagu.sh/pricing) shows that the Community edition makes all users admins. Role-based access, single sign-on and audit logging need a Team (50 US dollars a month) or Pro (150 US dollars a month) plan.",
          "Workflows run real commands. The [README](https://github.com/dagucloud/dagu#readme) warns that mounting the Docker socket gives them control of the host.",
          "The desktop app is still marked beta; the command-line program is the longer-standing route."
        ],
        "note": "Prices and terms are those on the maker’s site on the reading date."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "What Is Dagu?",
        "content": [
          "**Dagu is a single program that replaces a pile of cron entries with workflows you can see.** Each workflow lists its steps and dependencies in a YAML file, and the web interface includes a visual workflow editor, logs and run history.",
          "The source is at [dagucloud/dagu](https://github.com/dagucloud/dagu) and the [project website](https://dagu.sh) has the documentation links. A built-in MCP server lets AI assistants read, edit and run workflows."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Choose a package manager, the Windows installer, the desktop beta or Docker.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[dagu.sh](https://dagu.sh)"
          },
          {
            "Option": "macOS, Linux",
            "How to get it": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "Option": "Homebrew",
            "How to get it": "brew install dagu"
          },
          {
            "Option": "Windows installer",
            "How to get it": "[Download](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "Option": "Desktop app (beta)",
            "How to get it": "[Instructions](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "Option": "Docker",
            "How to get it": "[Instructions](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Privacy](https://dagu.sh/privacy)"
          }
        ],
        "note": "After installing, the documented command dagu start-all opens the interface at localhost port 8080."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Set Up Dagu",
        "content": "**The [quickstart](https://docs.dagu.sh/getting-started/quickstart) takes about five minutes and needs no account or external service.**",
        "numberedItems": [
          "Install: on macOS or Linux run `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`, on macOS also `brew install dagu`, on Windows use the installer linked above.",
          "Save a file `hello.yaml` with one step: `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "Run it once with `dagu start hello.yaml`.",
          "Run `dagu start-all --dags .`, open `http://localhost:8080` and create the admin account if the installer did not."
        ],
        "note": "Check the installed version with `dagu version`."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": "**Dagu is a single program for Linux, macOS and Windows; the documentation reviewed states no minimum RAM or GPU.**",
        "items": [
          "The desktop app (beta) needs macOS 13 or later on Apple silicon or Intel; on Windows it uses the WebView2 runtime.",
          "How many runs one machine handles depends on CPU, memory, disk and the shape of the workflows, according to the README.",
          "Memory for a local model is decided by the model server and the model, not by Dagu."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Local Model Support",
        "content": "**Dagu talks to Ollama, llama.cpp, vLLM or LM Studio through their OpenAI-compatible API; `provider: local` needs no key** ([guide](https://docs.dagu.sh/step-types/llm/local-models)). With Ollama on the same machine the address can be left out, since the default is `http://localhost:11434/v1`. Example: `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. `localhost` means the machine or container that runs the step, so from Docker, Kubernetes or a separate worker the model server must be reachable at another address."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": "**Typical things to do, from the documentation.**",
        "items": [
          "Run a script every night with `schedule: \"0 2 * * *\"`, with retries and logs.",
          "Pause a run until someone approves it, with a human task.",
          "Summarize a file with a `chat.completion` step on a local model.",
          "Check recent runs with `dagu history --limit 20` and validate a file with `dagu validate <file>`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features and Local Models",
        "content": [
          "**All items come from the project’s website, README and source code.**"
        ],
        "items": [
          "Cron schedules with time zones, retries, queues and catch-up for missed runs.",
          "Human tasks that pause a run until someone answers.",
          "Commands over SSH, Docker containers and Kubernetes Jobs as steps.",
          "A [local model provider](https://docs.dagu.sh/step-types/llm/local-models) for Ollama, vLLM, llama.cpp and LM Studio that needs no API key.",
          "Hosted model providers can be used instead; those steps send their input to that provider.",
          "A REST API and the built-in MCP server."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": "**These come from the [troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) and [local model](https://docs.dagu.sh/step-types/llm/local-models) guides.**",
        "items": [
          "The web interface opens on the host but not from other machines: `host` defaults to `127.0.0.1`.",
          "Runs missed during downtime do not run later unless the workflow has a `catchup_window`.",
          "Runs start at the wrong hour: schedules use the server time zone; set `CRON_TZ=` per schedule.",
          "Using a model address such as `/api/generate`: use the `/v1` root.",
          "Running `llama-server` and Dagu on one machine with default settings: both use port 8080, so move one of them."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [privacy policy](https://dagu.sh/privacy), updated 1 January 2027, says self-hosted Dagu contains no telemetry and keeps workflows, logs and secrets on your machines.** A step that sends email, calls an API or uses a hosted model sends its data to that service.",
          "By default the server asks GitHub for the latest release at start and once a day; GitHub sees your IP address. Set `check_updates` to `false` to turn this off. Dagu Cloud is contacted only after you connect a server."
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
            "App": "[n8n](/power-local-llm/n8n-review)",
            "Platforms": "Web, Linux, Mac, Windows",
            "Price / license": "Freemium / fair-code",
            "Key difference": "Visual node editor with many integrations"
          },
          {
            "App": "[Activepieces](/power-local-llm/activepieces-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / MIT core",
            "Key difference": "No-code automation flows"
          },
          {
            "App": "[Sim](/power-local-llm/sim-review)",
            "Platforms": "Self-hosted, web, Mac, Linux",
            "Price / license": "Freemium / Apache-2.0 core",
            "Key difference": "Canvas for building agent workflows"
          }
        ],
        "note": "Check current terms on each project page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a database?",
            "a": "No. The README says Dagu keeps its state in local files and needs no external database or message broker."
          },
          {
            "q": "Is Dagu a visual builder?",
            "a": "Workflows are YAML files; the web interface adds a visual workflow editor."
          },
          {
            "q": "Can it run without internet access?",
            "a": "The project describes air-gapped use; offline licenses for paid features are listed for Team, Pro and Enterprise."
          },
          {
            "q": "Is it free for company use?",
            "a": "The Community edition is GPL 3.0 and free on any number of servers; ask a lawyer about licence duties if you redistribute it."
          },
          {
            "q": "Is Dagu safe to use?",
            "a": "Dagu runs the commands you write, with the rights of the account that runs it. Give accounts only to people you trust, since all users are admins in the free edition, and do not mount the Docker socket unless workflows may control the host."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Dagu is worth trying if you have scripts and want schedules, retries and logs without running a database. Teams that need separate roles should budget for a paid plan."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dagu](https://dagu.sh) — project website",
          "[Dagu pricing](https://dagu.sh/pricing) — editions and prices",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — features, install and warnings",
          "[Dagu privacy policy](https://dagu.sh/privacy) — data handling",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — release of 1 January 2027",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — install and first workflow",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — providers and address rules",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — common problems"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[n8n Review](/power-local-llm/n8n-review) — a node-based automation platform.",
          "[Activepieces Review](/power-local-llm/activepieces-review) — a no-code automation tool.",
          "[Sim Review](/power-local-llm/sim-review) — a canvas for agent workflows.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Dagu Review: Schedule Your Scripts, No Database Needed",
      "description": "Dagu review: put existing scripts on a schedule with retries, logs and a web UI from one open-source program, no database. Setup, local models, safety.",
      "url": "https://www.promptquorum.com/power-local-llm/dagu-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who run scheduled scripts and workflows on their own machines"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Dagu"
        },
        {
          "@type": "Thing",
          "name": "Workflow engine"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/dagu-review"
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
          "name": "Dagu Review",
          "item": "https://www.promptquorum.com/power-local-llm/dagu-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-de.webp",
    "title": "Dagu Rezension: Skripte planen, ganz ohne Datenbank",
    "seoTitle": "Dagu Rezension: Skripte planen, ganz ohne Datenbank",
    "intro": "Dagu ist eine quelloffene Workflow-Engine: Sie beschreiben Aufgaben in YAML-Dateien, Dagu plant sie, führt sie auf Ihren Rechnern aus und protokolliert sie. Diese Rezension stützt sich auf Projektwebsite, Dokumentation, Preisseite, Repository und Datenschutzerklärung.",
    "metaDescription": "Dagu-Rezension: Skripte mit Zeitplan, Wiederholungen, Protokollen und Weboberfläche, ein quelloffenes Programm ohne Datenbank. Einrichtung und Sicherheit.",
    "twitterDescription": "Ein quelloffenes Programm bringt Ihre Skripte auf Zeitplan, mit Wiederholungen, Protokollen und Weboberfläche. Ohne Datenbank.",
    "audience": "Für alle, die Skripte oder Container zeitgesteuert ausführen, dafür eine Weboberfläche wollen und eventuell ein lokales Modell ansprechen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Dagu Rezension",
    "targetKeywords": [
      "dagu test",
      "dagu workflow",
      "dagu ollama",
      "dagu rbac",
      "selbst gehostete workflow engine",
      "dagu vs n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dagu bringt Ihre vorhandenen Skripte auf einen Zeitplan, mit Wiederholungen, Protokollen und Weboberfläche, aus einem einzigen Programm ohne Datenbank und ohne die Skripte zu ändern.** Es ist quelloffen unter GPL 3.0 und läuft unter Linux, macOS und Windows. In der kostenlosen Community-Version ist jeder Nutzer Admin; geben Sie Konten nur an Personen, denen Sie alles anvertrauen.",
    "quickAnswerTop": {
      "de": {
        "question": "Können Dagu-Workflows ein lokales Modell nutzen?",
        "answer": "Ja. Laut [Dokumentation](https://docs.dagu.sh/step-types/llm/local-models) kann ein `chat.completion`-Schritt mit `provider: local` Ollama, llama.cpp, vLLM oder LM Studio auf eigener Hardware ansprechen, ohne API-Schlüssel.",
        "bullets": [
          "Ein Programm mit Weboberfläche ohne externe Datenbank; Ihre Skripte laufen unverändert.",
          "Community-Version kostenlos unter GPL 3.0.",
          "Ein Modell ist nicht enthalten."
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
        "label": "Bevor Sie Dagu installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Dagu?",
        "anchor": "what-is-dagu"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Dagu einrichten",
        "anchor": "setup-steps"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-model-support"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Funktionen und lokale Modelle",
        "anchor": "key-features"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenz und Alternativen",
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
            "text": "Dagu ist eine selbst gehostete Workflow-Engine, die in YAML definierte Aufgaben ausführt und im Browser anzeigt."
          },
          {
            "type": "plain-terms",
            "text": "Sie legen fest, welche Befehle in welcher Reihenfolge laufen; Dagu startet sie pünktlich, wiederholt Fehlschläge und behält die Protokolle."
          }
        ],
        "items": [
          "Der wichtigste Grund für einen Versuch: Vorhandene Skripte bekommen Zeitplan, Wiederholungen und Protokolle, ohne Umschreiben und ohne Datenbank.",
          "Aktuelle Version: 2.32.2, veröffentlicht am 1. Januar 2027, mit Commits am selben Tag.",
          "Systeme: macOS, Windows und Linux, außerdem Docker und Kubernetes.",
          "Schritte: Shell-Befehle, Container, SSH, Chat-Modelle und manuelle Freigaben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 1. Januar 2027. PromptQuorum hat Dagu nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Dagu installieren",
        "content": "**Klären Sie, wer ein Konto bekommt und worauf die Workflows zugreifen dürfen.**",
        "items": [
          "Laut [Preisseite](https://dagu.sh/de/pricing) sind in der Community-Version alle Nutzer Admins. Rollenrechte, Single Sign-on und Audit-Protokolle gibt es erst im Team-Tarif (50 US-Dollar monatlich) oder Pro-Tarif (150 US-Dollar monatlich). Preise in US-Dollar; die Preise in Deutschland können abweichen.",
          "Workflows führen echte Befehle aus. Die [README](https://github.com/dagucloud/dagu#readme) warnt: Wer den Docker-Socket einbindet, gibt ihnen Kontrolle über den Host.",
          "Die Desktop-App ist noch als Beta gekennzeichnet; das Kommandozeilenprogramm ist der etabliertere Weg."
        ],
        "note": "Preise und Bedingungen entsprechen der Website des Anbieters am Lesetag."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "Was ist Dagu?",
        "content": [
          "**Dagu ist ein einzelnes Programm, das verstreute Cron-Einträge durch sichtbare Workflows ersetzt.** Jeder Workflow listet Schritte und Abhängigkeiten in einer YAML-Datei; die Weboberfläche bietet einen visuellen Workflow-Editor, Protokolle und Laufhistorie.",
          "Der Quellcode liegt bei [dagucloud/dagu](https://github.com/dagucloud/dagu), die [Projektwebsite](https://dagu.sh/de) verlinkt die Dokumentation. Ein eingebauter MCP-Server lässt KI-Assistenten Workflows lesen, ändern und starten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Zur Wahl stehen Paketmanager, Windows-Installer, Desktop-Beta oder Docker.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[dagu.sh](https://dagu.sh/de)"
          },
          {
            "Option": "macOS, Linux",
            "So erhalten Sie es": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "Option": "Homebrew",
            "So erhalten Sie es": "brew install dagu"
          },
          {
            "Option": "Windows-Installer",
            "So erhalten Sie es": "[Download](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "Option": "Desktop-App (Beta)",
            "So erhalten Sie es": "[Anleitung](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "Option": "Docker",
            "So erhalten Sie es": "[Anleitung](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "[Erklärung](https://dagu.sh/privacy)"
          }
        ],
        "note": "Nach der Installation öffnet der dokumentierte Befehl dagu start-all die Oberfläche auf localhost, Port 8080."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Dagu einrichten",
        "content": "**Der [Schnellstart](https://docs.dagu.sh/getting-started/quickstart) dauert etwa fünf Minuten und braucht weder Konto noch externen Dienst.**",
        "numberedItems": [
          "Installation: unter macOS oder Linux `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`, auf macOS auch `brew install dagu`, unter Windows das oben verlinkte Installationsprogramm.",
          "Eine Datei `hello.yaml` mit einem Schritt speichern: `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "Einmal mit `dagu start hello.yaml` ausführen.",
          "`dagu start-all --dags .` starten, `http://localhost:8080` öffnen und das Admin-Konto anlegen, falls das Installationsprogramm das nicht getan hat."
        ],
        "note": "Die installierte Version zeigt `dagu version`."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": "**Dagu ist ein einzelnes Programm für Linux, macOS und Windows; die gelesene Dokumentation nennt weder Mindest-RAM noch GPU.**",
        "items": [
          "Die Desktop-App (Beta) braucht macOS 13 oder neuer auf Apple Silicon oder Intel; unter Windows nutzt sie die WebView2-Laufzeit.",
          "Wie viele Läufe ein Rechner schafft, hängt laut README von CPU, Speicher, Datenträger und Aufbau der Workflows ab.",
          "Den Speicherbedarf eines lokalen Modells bestimmen Modellserver und Modell, nicht Dagu."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Unterstützung lokaler Modelle",
        "content": "**Dagu spricht Ollama, llama.cpp, vLLM oder LM Studio über deren OpenAI-kompatible API an; `provider: local` braucht keinen Schlüssel** ([Anleitung](https://docs.dagu.sh/step-types/llm/local-models)). Läuft Ollama auf demselben Rechner, kann die Adresse entfallen, Standard ist `http://localhost:11434/v1`. Beispiel: `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. `localhost` meint den Rechner oder Container, der den Schritt ausführt; aus Docker, Kubernetes oder von einem separaten Worker muss der Modellserver unter einer anderen Adresse erreichbar sein."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": "**Typische Aufgaben aus der Dokumentation.**",
        "items": [
          "Ein Skript jede Nacht mit `schedule: \"0 2 * * *\"` ausführen, mit Wiederholungen und Protokollen.",
          "Einen Lauf mit einer manuellen Aufgabe anhalten, bis jemand freigibt.",
          "Eine Datei mit einem `chat.completion`-Schritt auf einem lokalen Modell zusammenfassen.",
          "Letzte Läufe mit `dagu history --limit 20` prüfen und eine Datei mit `dagu validate <file>` validieren."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen und lokale Modelle",
        "content": [
          "**Alle Punkte stammen aus Website, README und Quellcode des Projekts.**"
        ],
        "items": [
          "Cron-Zeitpläne mit Zeitzonen, Wiederholungen, Warteschlangen und Nachholen verpasster Läufe.",
          "Manuelle Aufgaben, die einen Lauf bis zur Antwort anhalten.",
          "Befehle per SSH, Docker-Container und Kubernetes-Jobs als Schritte.",
          "Ein [Anbieter für lokale Modelle](https://docs.dagu.sh/step-types/llm/local-models) für Ollama, vLLM, llama.cpp und LM Studio ohne API-Schlüssel.",
          "Alternativ gehostete Modellanbieter; diese Schritte senden ihre Eingaben dorthin.",
          "Eine REST-API und der eingebaute MCP-Server."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": "**Diese stammen aus den Anleitungen zur [Fehlersuche](https://docs.dagu.sh/server-admin/troubleshooting) und zu [lokalen Modellen](https://docs.dagu.sh/step-types/llm/local-models).**",
        "items": [
          "Die Weboberfläche öffnet sich auf dem Host, aber nicht von anderen Rechnern: `host` steht standardmäßig auf `127.0.0.1`.",
          "Während eines Ausfalls verpasste Läufe werden nur mit `catchup_window` nachgeholt.",
          "Läufe starten zur falschen Stunde: Zeitpläne nutzen die Zeitzone des Servers; setzen Sie je Zeitplan `CRON_TZ=`.",
          "Eine Modelladresse wie `/api/generate` verwenden: Nehmen Sie die Wurzel `/v1`.",
          "`llama-server` und Dagu mit Standardwerten auf einem Rechner betreiben: Beide nutzen Port 8080, verlegen Sie einen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://dagu.sh/privacy), Stand 1. Januar 2027, enthält selbst gehostetes Dagu keine Telemetrie und behält Workflows, Protokolle und Geheimnisse auf Ihren Rechnern.** Ein Schritt, der E-Mails versendet, eine API aufruft oder ein gehostetes Modell nutzt, schickt seine Daten an diesen Dienst.",
          "Standardmäßig fragt der Server beim Start und einmal täglich bei GitHub nach der neuesten Version; GitHub sieht dabei Ihre IP-Adresse. `check_updates` auf `false` setzen schaltet das ab. Dagu Cloud wird erst kontaktiert, nachdem Sie einen Server verbinden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[n8n](/de/power-local-llm/n8n-review)",
            "Plattformen": "Web, Linux, Mac, Windows",
            "Preis / Lizenz": "Freemium / Fair-Code",
            "Hauptunterschied": "Node-Editor mit vielen Integrationen"
          },
          {
            "App": "[Activepieces](/de/power-local-llm/activepieces-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Hauptunterschied": "No-Code-Automatisierungen"
          },
          {
            "App": "[Sim](/de/power-local-llm/sim-review)",
            "Plattformen": "Selbst gehostet, Web, Mac, Linux",
            "Preis / Lizenz": "Freemium / Apache-2.0-Kern",
            "Hauptunterschied": "Oberfläche für Agenten-Abläufe"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich eine Datenbank?",
            "a": "Nein. Laut README speichert Dagu seinen Zustand in lokalen Dateien und braucht weder externe Datenbank noch Message Broker."
          },
          {
            "q": "Ist Dagu ein visueller Editor?",
            "a": "Workflows sind YAML-Dateien; die Weboberfläche ergänzt einen visuellen Workflow-Editor."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Das Projekt beschreibt Air-Gap-Betrieb; Offline-Lizenzen für Bezahlfunktionen gibt es in Team, Pro und Enterprise."
          },
          {
            "q": "Ist die Nutzung in Firmen kostenlos?",
            "a": "Die Community-Version steht unter GPL 3.0 und ist auf beliebig vielen Servern kostenlos; klären Sie Lizenzpflichten bei Weitergabe rechtlich."
          },
          {
            "q": "Ist Dagu sicher?",
            "a": "Dagu führt die Befehle aus, die Sie schreiben, mit den Rechten des ausführenden Kontos. Geben Sie Konten nur an Vertrauenspersonen, da in der Gratis-Version alle Nutzer Admins sind, und binden Sie den Docker-Socket nur ein, wenn Workflows den Host steuern dürfen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Dagu lohnt einen Versuch, wenn Sie Skripte haben und Zeitpläne, Wiederholungen und Protokolle ohne eigene Datenbank wollen. Teams mit getrennten Rollen sollten einen Bezahltarif einplanen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Dagu](https://dagu.sh/de) — Projektwebsite",
          "[Dagu pricing](https://dagu.sh/de/pricing) — Versionen und Preise",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — Funktionen, Installation und Warnungen",
          "[Dagu privacy policy](https://dagu.sh/privacy) — Umgang mit Daten",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — Version vom 1. Januar 2027",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — Installation und erster Workflow",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — Anbieter und Adressregeln",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — häufige Probleme"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[n8n Review](/de/power-local-llm/n8n-review) — eine Node-basierte Automatisierungsplattform.",
          "[Activepieces Review](/de/power-local-llm/activepieces-review) — ein No-Code-Automatisierungswerkzeug.",
          "[Sim Review](/de/power-local-llm/sim-review) — eine Oberfläche für Agenten-Abläufe.",
          "[Verzeichnis für lokale KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-es.webp",
    "title": "Análisis de Dagu: programa tus scripts sin base de datos",
    "seoTitle": "Análisis de Dagu: programa tus scripts sin base de datos",
    "intro": "Dagu es un motor de flujos de trabajo de código abierto: describes las tareas en archivos YAML y él las programa, ejecuta y registra en tus equipos. Este análisis se basa en la web del proyecto, la documentación, la página de precios, el repositorio y la política de privacidad.",
    "metaDescription": "Análisis de Dagu: programa tus scripts con reintentos, registros e interfaz web, un solo programa de código abierto sin base de datos. Instalación.",
    "twitterDescription": "Un programa de código abierto programa tus scripts actuales con reintentos, registros e interfaz web. Sin base de datos.",
    "audience": "Para quien programa scripts o contenedores, quiere una interfaz web y quizá un paso que llame a un modelo local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Dagu",
    "targetKeywords": [
      "dagu análisis",
      "dagu workflow",
      "dagu ollama",
      "dagu rbac",
      "motor de flujos autoalojado",
      "dagu vs n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dagu programa tus scripts actuales con reintentos, registros e interfaz web desde un solo programa, sin base de datos y sin cambiar los scripts.** Es de código abierto con licencia GPL 3.0 y funciona en Linux, macOS y Windows. En la edición Community gratuita todos los usuarios son administradores: da cuentas solo a quien confíes todo.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Pueden los flujos de Dagu usar un modelo local?",
        "answer": "Sí. Según la [documentación](https://docs.dagu.sh/step-types/llm/local-models), un paso `chat.completion` con `provider: local` puede llamar a Ollama, llama.cpp, vLLM o LM Studio en tu hardware, sin clave de API.",
        "bullets": [
          "Un solo programa con interfaz web, sin base de datos externa; tus scripts no cambian.",
          "La edición Community es gratuita bajo GPL 3.0.",
          "No incluye ningún modelo."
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
        "label": "Antes de instalar Dagu",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Dagu?",
        "anchor": "what-is-dagu"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Instalar Dagu",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Soporte para modelos locales",
        "anchor": "local-model-support"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Funciones y modelos locales",
        "anchor": "key-features"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Dagu es un motor de flujos autoalojado que ejecuta tareas definidas en YAML y las muestra en el navegador."
          },
          {
            "type": "plain-terms",
            "text": "Indicas qué órdenes se ejecutan y en qué orden; Dagu las lanza a tiempo, reintenta los fallos y guarda los registros."
          }
        ],
        "items": [
          "La razón principal para probarlo: tus scripts actuales ganan horario, reintentos y registros sin reescribirlos y sin base de datos.",
          "Versión actual: 2.32.2, publicada el 1 de enero de 2027, con commits ese mismo día.",
          "Sistemas: macOS, Windows y Linux, además de Docker y Kubernetes.",
          "Pasos: órdenes de shell, contenedores, SSH, modelos de chat y aprobaciones manuales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes citadas abajo, consultadas el 1 de enero de 2027. PromptQuorum no ha probado Dagu en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Dagu",
        "content": "**Decide quién tendrá cuenta y a qué podrán acceder los flujos.**",
        "items": [
          "Según la [página de precios](https://dagu.sh/pricing), en la edición Community todos los usuarios son administradores. Los roles, el inicio de sesión único y la auditoría requieren el plan Team (50 dólares al mes) o Pro (150 dólares al mes). Los precios en tu país pueden variar según impuestos locales.",
          "Los flujos ejecutan órdenes reales. El [README](https://github.com/dagucloud/dagu#readme) advierte que montar el socket de Docker les da control del equipo anfitrión.",
          "La app de escritorio sigue en beta; el programa de línea de comandos es la vía más asentada."
        ],
        "note": "Precios y condiciones son los que mostraba la web del autor en la fecha de lectura."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "¿Qué es Dagu?",
        "content": [
          "**Dagu es un único programa que sustituye entradas sueltas de cron por flujos visibles.** Cada flujo enumera pasos y dependencias en un archivo YAML, y la interfaz web incluye un editor visual de flujos, registros e historial.",
          "El código está en [dagucloud/dagu](https://github.com/dagucloud/dagu) y la [web del proyecto](https://dagu.sh/es) enlaza la documentación. Un servidor MCP integrado permite a asistentes de IA leer, editar y ejecutar flujos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Puedes elegir gestor de paquetes, instalador de Windows, app beta de escritorio o Docker.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[dagu.sh](https://dagu.sh/es)"
          },
          {
            "Opción": "macOS, Linux",
            "Cómo conseguirlo": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "Opción": "Homebrew",
            "Cómo conseguirlo": "brew install dagu"
          },
          {
            "Opción": "Instalador de Windows",
            "Cómo conseguirlo": "[Descargar](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "Opción": "App de escritorio (beta)",
            "Cómo conseguirlo": "[Instrucciones](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "[Instrucciones](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Política](https://dagu.sh/privacy)"
          }
        ],
        "note": "Tras instalar, la orden documentada dagu start-all abre la interfaz en localhost, puerto 8080."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Instalar Dagu",
        "content": "**El [inicio rápido](https://docs.dagu.sh/getting-started/quickstart) lleva unos cinco minutos y no requiere cuenta ni servicio externo.**",
        "numberedItems": [
          "Instalación: en macOS o Linux `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`, en macOS también `brew install dagu`, en Windows el instalador enlazado arriba.",
          "Guarda un archivo `hello.yaml` con un paso: `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "Ejecútalo una vez con `dagu start hello.yaml`.",
          "Ejecuta `dagu start-all --dags .`, abre `http://localhost:8080` y crea la cuenta de administrador si el instalador no lo hizo."
        ],
        "note": "La versión instalada se ve con `dagu version`."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**Dagu es un único programa para Linux, macOS y Windows; la documentación consultada no indica RAM mínima ni GPU.**",
        "items": [
          "La app de escritorio (beta) requiere macOS 13 o posterior en Apple silicon o Intel; en Windows usa el entorno WebView2.",
          "Según el README, cuántas ejecuciones admite un equipo depende de CPU, memoria, disco y la forma de los flujos.",
          "La memoria para un modelo local la determinan el servidor de modelos y el modelo, no Dagu."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Soporte para modelos locales",
        "content": "**Dagu usa Ollama, llama.cpp, vLLM o LM Studio a través de su API compatible con OpenAI; `provider: local` no necesita clave** ([guía](https://docs.dagu.sh/step-types/llm/local-models)). Con Ollama en el mismo equipo se puede omitir la dirección, porque la predeterminada es `http://localhost:11434/v1`. Ejemplo: `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. `localhost` es el equipo o contenedor que ejecuta el paso; desde Docker, Kubernetes o un worker aparte el servidor debe ser accesible en otra dirección."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": "**Tareas habituales según la documentación.**",
        "items": [
          "Ejecutar un script cada noche con `schedule: \"0 2 * * *\"`, con reintentos y registros.",
          "Pausar una ejecución hasta que alguien la apruebe, con una tarea humana.",
          "Resumir un archivo con un paso `chat.completion` en un modelo local.",
          "Revisar ejecuciones recientes con `dagu history --limit 20` y validar un archivo con `dagu validate <file>`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones y modelos locales",
        "content": [
          "**Todo procede de la web, el README y el código del proyecto.**"
        ],
        "items": [
          "Horarios cron con zonas horarias, reintentos, colas y recuperación de ejecuciones perdidas.",
          "Tareas humanas que detienen una ejecución hasta que alguien responde.",
          "Órdenes por SSH, contenedores Docker y Jobs de Kubernetes como pasos.",
          "Un [proveedor de modelos locales](https://docs.dagu.sh/step-types/llm/local-models) para Ollama, vLLM, llama.cpp y LM Studio sin clave de API.",
          "También admite proveedores alojados; esos pasos les envían su entrada.",
          "Una API REST y el servidor MCP integrado."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": "**Salen de las guías de [solución de problemas](https://docs.dagu.sh/server-admin/troubleshooting) y de [modelos locales](https://docs.dagu.sh/step-types/llm/local-models).**",
        "items": [
          "La interfaz abre en el equipo anfitrión pero no desde otros: `host` es `127.0.0.1` por defecto.",
          "Las ejecuciones perdidas durante una parada solo se recuperan si el flujo tiene `catchup_window`.",
          "Las ejecuciones empiezan a deshora: los horarios usan la zona del servidor; añade `CRON_TZ=`.",
          "Usar una dirección como `/api/generate`: usa la raíz `/v1`.",
          "Tener `llama-server` y Dagu en un equipo con los valores por defecto: ambos usan el puerto 8080, cambia uno."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [política de privacidad](https://dagu.sh/privacy), actualizada el 1 de enero de 2027, dice que Dagu autoalojado no incluye telemetría y guarda flujos, registros y secretos en tus equipos.** Un paso que envía correo, llama a una API o usa un modelo alojado envía sus datos a ese servicio.",
          "Por defecto, el servidor pide a GitHub la última versión al arrancar y una vez al día; GitHub ve tu dirección IP. Pon `check_updates` en `false` para desactivarlo. Dagu Cloud solo se contacta después de que conectes un servidor."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[n8n](/es/power-local-llm/n8n-review)",
            "Plataformas": "Web, Linux, Mac, Windows",
            "Precio / licencia": "Freemium / fair-code",
            "Diferencia principal": "Editor de nodos con muchas integraciones"
          },
          {
            "App": "[Activepieces](/es/power-local-llm/activepieces-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Automatizaciones sin código"
          },
          {
            "App": "[Sim](/es/power-local-llm/sim-review)",
            "Plataformas": "Autoalojado, web, Mac, Linux",
            "Precio / licencia": "Freemium / núcleo Apache-2.0",
            "Diferencia principal": "Lienzo para flujos de agentes"
          }
        ],
        "note": "Comprueba las condiciones actuales en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una base de datos?",
            "a": "No. Según el README, Dagu guarda su estado en archivos locales y no requiere base de datos ni gestor de mensajes externos."
          },
          {
            "q": "¿Es un editor visual?",
            "a": "Los flujos son archivos YAML; la interfaz web añade un editor visual de flujos."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "El proyecto describe el uso aislado de la red; las licencias sin conexión para funciones de pago figuran en Team, Pro y Enterprise."
          },
          {
            "q": "¿Es gratis para empresas?",
            "a": "La edición Community usa GPL 3.0 y es gratuita en cualquier número de servidores; consulta las obligaciones de licencia si la redistribuyes."
          },
          {
            "q": "¿Es seguro usar Dagu?",
            "a": "Dagu ejecuta las órdenes que escribes, con los permisos de la cuenta que lo lanza. Da cuentas solo a personas de confianza, porque en la edición gratuita todos son administradores, y monta el socket de Docker solo si los flujos pueden controlar el equipo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Dagu merece la pena si tienes scripts y quieres horarios, reintentos y registros sin mantener una base de datos. Los equipos que necesiten roles separados deben contar con un plan de pago."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Dagu](https://dagu.sh/es) — web del proyecto",
          "[Dagu pricing](https://dagu.sh/pricing) — ediciones y precios",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — funciones, instalación y avisos",
          "[Dagu privacy policy](https://dagu.sh/privacy) — tratamiento de datos",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — versión del 1 de enero de 2027",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — instalación y primer flujo",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — proveedores y reglas de dirección",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — problemas habituales"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[n8n Review](/es/power-local-llm/n8n-review) — una plataforma de automatización por nodos.",
          "[Activepieces Review](/es/power-local-llm/activepieces-review) — una herramienta de automatización sin código.",
          "[Sim Review](/es/power-local-llm/sim-review) — un lienzo para flujos de agentes.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-fr.webp",
    "title": "Dagu : avis, vos scripts planifiés sans base de données",
    "seoTitle": "Dagu : avis, vos scripts planifiés sans base de données",
    "intro": "Dagu est un moteur de workflows open source : vous décrivez les tâches dans des fichiers YAML, il les planifie, les exécute et les journalise sur vos machines. Cet avis repose sur le site du projet, la documentation, la page tarifaire, le dépôt et la politique de confidentialité.",
    "metaDescription": "Avis Dagu : planifiez vos scripts avec relances, journaux et interface web, un seul programme open source sans base de données. Installation, sécurité.",
    "twitterDescription": "Un programme open source planifie vos scripts existants avec relances, journaux et interface web. Aucune base de données.",
    "audience": "Pour les personnes qui planifient des scripts ou des conteneurs, veulent une interface web et parfois une étape avec un modèle local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Dagu",
    "targetKeywords": [
      "dagu avis",
      "dagu workflow",
      "dagu ollama",
      "dagu rbac",
      "moteur de workflows auto-hébergé",
      "dagu vs n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dagu planifie vos scripts existants avec relances, journaux et interface web, depuis un seul programme sans base de données et sans modifier les scripts.** Il est open source sous GPL 3.0 et fonctionne sous Linux, macOS et Windows. Dans l’édition Community gratuite, chaque utilisateur est administrateur : ne créez de comptes que pour des personnes de confiance.",
    "quickAnswerTop": {
      "fr": {
        "question": "Les workflows Dagu peuvent-ils utiliser un modèle local ?",
        "answer": "Oui. Selon la [documentation](https://docs.dagu.sh/step-types/llm/local-models), une étape `chat.completion` avec `provider: local` peut appeler Ollama, llama.cpp, vLLM ou LM Studio sur votre matériel, sans clé d’API.",
        "bullets": [
          "Un seul programme avec interface web, sans base externe ; vos scripts restent inchangés.",
          "Édition Community gratuite sous GPL 3.0.",
          "Aucun modèle n’est fourni."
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
        "label": "Avant d’installer Dagu",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Dagu ?",
        "anchor": "what-is-dagu"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Dagu",
        "anchor": "setup-steps"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Fonctions et modèles locaux",
        "anchor": "key-features"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Dagu est un moteur de workflows auto-hébergé qui exécute des tâches définies en YAML et les affiche dans le navigateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez quelles commandes s’exécutent dans quel ordre ; Dagu les lance à l’heure, relance les échecs et garde les journaux."
          }
        ],
        "items": [
          "La principale raison de l’essayer : vos scripts existants gagnent planification, relances et journaux, sans réécriture ni base de données.",
          "Version actuelle : 2.32.2, publiée le 1er janvier 2027, avec des commits le même jour.",
          "Systèmes : macOS, Windows et Linux, ainsi que Docker et Kubernetes.",
          "Étapes : commandes shell, conteneurs, SSH, modèles de discussion et validations humaines."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les sources listées ci-dessous, consultées le 1er janvier 2027. PromptQuorum n’a pas testé Dagu en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Dagu",
        "content": "**Décidez qui aura un compte et à quoi les workflows peuvent accéder.**",
        "items": [
          "Selon la [page tarifaire](https://dagu.sh/pricing), tous les utilisateurs de l’édition Community sont administrateurs. Les rôles, l’authentification unique et l’audit exigent l’offre Team (50 dollars US par mois) ou Pro (150 dollars US par mois). Prix en dollars US ; les prix en France peuvent varier.",
          "Les workflows lancent de vraies commandes. Le [README](https://github.com/dagucloud/dagu#readme) prévient que monter le socket Docker leur donne la main sur l’hôte.",
          "L’application de bureau est encore en bêta ; le programme en ligne de commande est la voie la mieux établie."
        ],
        "note": "Prix et conditions sont ceux affichés sur le site de l’éditeur à la date de lecture."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "Qu’est-ce que Dagu ?",
        "content": [
          "**Dagu est un programme unique qui remplace des lignes cron éparses par des workflows visibles.** Chaque workflow liste ses étapes et dépendances dans un fichier YAML ; l’interface web ajoute un éditeur visuel, les journaux et l’historique.",
          "Le code est sur [dagucloud/dagu](https://github.com/dagucloud/dagu) et le [site du projet](https://dagu.sh/fr) renvoie vers la documentation. Un serveur MCP intégré permet à des assistants IA de lire, modifier et lancer les workflows."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Au choix : gestionnaire de paquets, installateur Windows, application bêta ou Docker.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[dagu.sh](https://dagu.sh/fr)"
          },
          {
            "Option": "macOS, Linux",
            "Comment l’obtenir": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "Option": "Homebrew",
            "Comment l’obtenir": "brew install dagu"
          },
          {
            "Option": "Installateur Windows",
            "Comment l’obtenir": "[Télécharger](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "Option": "Application de bureau (bêta)",
            "Comment l’obtenir": "[Instructions](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "[Instructions](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[Politique](https://dagu.sh/privacy)"
          }
        ],
        "note": "Après installation, la commande documentée dagu start-all ouvre l’interface sur localhost, port 8080."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Installer Dagu",
        "content": "**Le [démarrage rapide](https://docs.dagu.sh/getting-started/quickstart) prend environ cinq minutes, sans compte ni service externe.**",
        "numberedItems": [
          "Installation : sous macOS ou Linux `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`, sous macOS aussi `brew install dagu`, sous Windows l’installateur lié plus haut.",
          "Enregistrez un fichier `hello.yaml` avec une étape : `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "Lancez-le une fois avec `dagu start hello.yaml`.",
          "Lancez `dagu start-all --dags .`, ouvrez `http://localhost:8080` et créez le compte administrateur si l’installateur ne l’a pas fait."
        ],
        "note": "La version installée s’affiche avec `dagu version`."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": "**Dagu est un programme unique pour Linux, macOS et Windows ; la documentation consultée n’indique ni RAM minimale ni GPU.**",
        "items": [
          "L’application de bureau (bêta) demande macOS 13 ou plus récent sur Apple silicon ou Intel ; sous Windows elle utilise le composant WebView2.",
          "Selon le README, le nombre d’exécutions par machine dépend du processeur, de la mémoire, du disque et de la forme des workflows.",
          "La mémoire nécessaire à un modèle local dépend du serveur de modèles et du modèle, pas de Dagu."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Prise en charge des modèles locaux",
        "content": "**Dagu appelle Ollama, llama.cpp, vLLM ou LM Studio via leur API compatible OpenAI ; `provider: local` ne demande aucune clé** ([guide](https://docs.dagu.sh/step-types/llm/local-models)). Avec Ollama sur la même machine, l’adresse peut être omise, la valeur par défaut étant `http://localhost:11434/v1`. Exemple : `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. `localhost` désigne la machine ou le conteneur qui exécute l’étape ; depuis Docker, Kubernetes ou un worker distinct, le serveur doit être joignable à une autre adresse."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": "**Usages courants d’après la documentation.**",
        "items": [
          "Lancer un script chaque nuit avec `schedule: \"0 2 * * *\"`, avec relances et journaux.",
          "Suspendre une exécution jusqu’à validation grâce à une tâche humaine.",
          "Résumer un fichier avec une étape `chat.completion` sur un modèle local.",
          "Consulter les exécutions récentes avec `dagu history --limit 20` et valider un fichier avec `dagu validate <file>`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions et modèles locaux",
        "content": [
          "**Tout vient du site, du README et du code du projet.**"
        ],
        "items": [
          "Planification cron avec fuseaux horaires, relances, files d’attente et rattrapage.",
          "Tâches humaines qui suspendent une exécution jusqu’à la réponse.",
          "Commandes SSH, conteneurs Docker et Jobs Kubernetes comme étapes.",
          "Un [fournisseur de modèles locaux](https://docs.dagu.sh/step-types/llm/local-models) pour Ollama, vLLM, llama.cpp et LM Studio, sans clé d’API.",
          "Des fournisseurs hébergés sont possibles ; ces étapes leur envoient leur contenu.",
          "Une API REST et le serveur MCP intégré."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": "**Elles viennent des guides de [dépannage](https://docs.dagu.sh/server-admin/troubleshooting) et des [modèles locaux](https://docs.dagu.sh/step-types/llm/local-models).**",
        "items": [
          "L’interface s’ouvre sur l’hôte mais pas depuis d’autres machines : `host` vaut par défaut `127.0.0.1`.",
          "Les exécutions manquées pendant un arrêt ne sont rattrapées qu’avec un `catchup_window`.",
          "Les exécutions démarrent à la mauvaise heure : les plannings suivent le fuseau du serveur ; ajoutez `CRON_TZ=`.",
          "Utiliser une adresse comme `/api/generate` : prenez la racine `/v1`.",
          "Lancer `llama-server` et Dagu sur une même machine avec les réglages par défaut : les deux utilisent le port 8080, changez-en un."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [politique de confidentialité](https://dagu.sh/privacy), mise à jour le 1er janvier 2027, indique que Dagu auto-hébergé ne contient aucune télémétrie et garde workflows, journaux et secrets sur vos machines.** Une étape qui envoie un e-mail, appelle une API ou utilise un modèle hébergé transmet ses données à ce service.",
          "Par défaut, le serveur demande à GitHub la dernière version au démarrage puis une fois par jour ; GitHub voit votre adresse IP. Mettez `check_updates` à `false` pour l’arrêter. Dagu Cloud n’est contacté qu’après connexion d’un serveur."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[n8n](/fr/power-local-llm/n8n-review)",
            "Plateformes": "Web, Linux, Mac, Windows",
            "Prix / licence": "Freemium / fair-code",
            "Différence clé": "Éditeur à nœuds et nombreux connecteurs"
          },
          {
            "Application": "[Activepieces](/fr/power-local-llm/activepieces-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence clé": "Automatisations sans code"
          },
          {
            "Application": "[Sim](/fr/power-local-llm/sim-review)",
            "Plateformes": "Auto-hébergé, web, Mac, Linux",
            "Prix / licence": "Freemium / cœur Apache-2.0",
            "Différence clé": "Canevas pour workflows d’agents"
          }
        ],
        "note": "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une base de données ?",
            "a": "Non. D’après le README, Dagu stocke son état dans des fichiers locaux, sans base ni courtier de messages externes."
          },
          {
            "q": "Est-ce un éditeur visuel ?",
            "a": "Les workflows sont des fichiers YAML ; l’interface web ajoute un éditeur visuel."
          },
          {
            "q": "Fonctionne-t-il sans internet ?",
            "a": "Le projet décrit un usage isolé du réseau ; des licences hors ligne pour les fonctions payantes figurent dans Team, Pro et Enterprise."
          },
          {
            "q": "Est-ce gratuit en entreprise ?",
            "a": "L’édition Community est sous GPL 3.0, gratuite quel que soit le nombre de serveurs ; vérifiez les obligations de licence en cas de redistribution."
          },
          {
            "q": "Dagu est-il sûr ?",
            "a": "Dagu exécute les commandes que vous écrivez, avec les droits du compte qui le lance. Réservez les comptes aux personnes de confiance, tous les utilisateurs étant administrateurs dans l’édition gratuite, et ne montez le socket Docker que si les workflows peuvent piloter l’hôte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Dagu mérite un essai si vous avez des scripts et voulez planification, relances et journaux sans base de données à gérer. Les équipes qui veulent des rôles distincts doivent prévoir une offre payante."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dagu](https://dagu.sh/fr) — site du projet",
          "[Dagu pricing](https://dagu.sh/pricing) — éditions et tarifs",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — fonctions, installation et mises en garde",
          "[Dagu privacy policy](https://dagu.sh/privacy) — traitement des données",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — version du 1er janvier 2027",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — installation et premier workflow",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — fournisseurs et règles d’adresse",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — problèmes courants"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[n8n Review](/fr/power-local-llm/n8n-review) — une plateforme d’automatisation à nœuds.",
          "[Activepieces Review](/fr/power-local-llm/activepieces-review) — un outil d’automatisation sans code.",
          "[Sim Review](/fr/power-local-llm/sim-review) — un canevas pour workflows d’agents.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-ja.webp",
    "title": "Daguレビュー：DB不要でスクリプトを定期実行",
    "seoTitle": "Daguレビュー：DB不要でスクリプトを定期実行",
    "intro": "Daguはオープンソースのワークフローエンジンです。YAMLファイルに作業を書くと、自分のマシンで予定実行し、ログを残します。本レビューは公式サイト、ドキュメント、料金ページ、リポジトリ、プライバシーポリシーに基づきます。",
    "metaDescription": "Daguレビュー。今あるスクリプトを書き換えずに定期実行し、再試行・ログ・Web画面を追加できるオープンソースの単体ツールです。導入手順、ローカルモデル、安全面も解説します。",
    "twitterDescription": "今あるスクリプトに定期実行、再試行、ログ、Web画面を追加。データベース不要のオープンソース単体ツールです。",
    "audience": "スクリプトやコンテナを定期実行し、Web画面で管理しつつ、必要ならローカルモデルを呼びたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Dagu レビュー",
    "targetKeywords": [
      "dagu レビュー",
      "dagu ワークフロー",
      "dagu ollama",
      "dagu rbac",
      "セルフホスト ワークフローエンジン",
      "dagu n8n 比較"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Daguは、今あるスクリプトを書き換えずに、再試行・ログ・Web画面付きで定期実行できる、データベース不要の単体プログラムです。** GPL 3.0のオープンソースで、Linux、macOS、Windowsで動きます。無料のCommunity版では全ユーザーが管理者なので、すべてを任せられる人にだけアカウントを作ってください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Daguのワークフローはローカルモデルを使えますか。",
        "answer": "使えます。[ドキュメント](https://docs.dagu.sh/step-types/llm/local-models)によると、`provider: local` を指定した `chat.completion` ステップは、APIキーなしで自分の機器上のOllama、llama.cpp、vLLM、LM Studioを呼び出せます。",
        "bullets": [
          "Web画面付きの単体プログラムで外部データベースは不要、スクリプトはそのまま動きます。",
          "Community版はGPL 3.0で無料です。",
          "モデルは同梱されません。"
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
        "label": "Daguを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Daguとは",
        "anchor": "what-is-dagu"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Daguの導入手順",
        "anchor": "setup-steps"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-model-support"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "機能とローカルモデル",
        "anchor": "key-features"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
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
            "text": "Daguは、YAMLで定義した作業を実行しブラウザで確認できるセルフホスト型ワークフローエンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "どのコマンドをどの順に動かすかを書くと、Daguが時刻どおりに実行し、失敗を再試行してログを残します。"
          }
        ],
        "items": [
          "試す主な理由：今あるスクリプトを書き換えず、データベースもなしで、定期実行・再試行・ログを追加できます。",
          "最新版：2027年1月1日公開の2.32.2（同日にコミットあり）。",
          "対応：macOS、Windows、Linuxのほか、DockerとKubernetes。",
          "ステップ：シェルコマンド、コンテナ、SSH、チャットモデル、人の承認。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは下記の出典を2027年1月1日に確認してまとめました。PromptQuorumはDaguの実機検証をしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Daguを導入する前に",
        "content": "**誰にアカウントを渡すか、ワークフローが何に触れてよいかを先に決めてください。**",
        "items": [
          "[料金ページ](https://dagu.sh/pricing)によると、Community版は全員が管理者です。役割ごとの権限、シングルサインオン、監査ログはTeam（月50米ドル）またはPro（月150米ドル）が必要です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。",
          "ワークフローは実際のコマンドを実行します。[README](https://github.com/dagucloud/dagu#readme)は、Dockerソケットを渡すとホストを操作できると警告しています。",
          "デスクトップ版はまだベータです。コマンドライン版のほうが定着した方法です。"
        ],
        "note": "価格と条件は確認日の開発元サイトの表示です。"
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "Daguとは",
        "content": [
          "**Daguは、散らばったcron設定を目で追えるワークフローに置き換える単体プログラムです。** 各ワークフローはステップと依存関係をYAMLに書き、Web画面にはビジュアルなワークフローエディタ、ログ、実行履歴があります。",
          "ソースは[dagucloud/dagu](https://github.com/dagucloud/dagu)、文書は[公式サイト](https://dagu.sh/ja)から参照できます。内蔵MCPサーバーにより、AIアシスタントがワークフローを読み、編集し、実行できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**パッケージマネージャー、Windowsインストーラー、デスクトップ版ベータ、Dockerから選べます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[dagu.sh](https://dagu.sh/ja)"
          },
          {
            "項目": "macOS、Linux",
            "入手方法": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "項目": "Homebrew",
            "入手方法": "brew install dagu"
          },
          {
            "項目": "Windows版",
            "入手方法": "[ダウンロード](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "項目": "デスクトップ版（ベータ）",
            "入手方法": "[手順](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "項目": "Docker",
            "入手方法": "[手順](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[ポリシー](https://dagu.sh/privacy)"
          }
        ],
        "note": "導入後、文書にあるdagu start-allを実行すると、localhostの8080番ポートで画面が開きます。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "Daguの導入手順",
        "content": "**[クイックスタート](https://docs.dagu.sh/getting-started/quickstart)は約5分で、アカウントも外部サービスも不要です。**",
        "numberedItems": [
          "インストール：macOSかLinuxは `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`、macOSは `brew install dagu` も可、Windowsは上記のインストーラーを使います。",
          "ステップを1つ書いた `hello.yaml` を保存します：`steps: [{id: hello, run: echo \"hello from Dagu\"}]`",
          "`dagu start hello.yaml` で一度実行します。",
          "`dagu start-all --dags .` を実行して `http://localhost:8080` を開き、インストーラーが作らなかった場合は管理者アカウントを作ります。"
        ],
        "note": "導入した版は `dagu version` で確認できます。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "content": "**DaguはLinux、macOS、Windows向けの単体プログラムで、確認したドキュメントには最小RAMやGPUの指定がありません。**",
        "items": [
          "デスクトップ版（ベータ）はApple siliconまたはIntelのmacOS 13以降が必要で、WindowsではWebView2ランタイムを使います。",
          "READMEによると、1台で処理できる実行数はCPU、メモリ、ディスク、ワークフローの形で決まります。",
          "ローカルモデルに必要なメモリは、Daguではなくモデルサーバーとモデルで決まります。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "ローカルモデル対応",
        "content": "**DaguはOpenAI互換APIを通じてOllama、llama.cpp、vLLM、LM Studioを利用でき、`provider: local` はキー不要です**（[ガイド](https://docs.dagu.sh/step-types/llm/local-models)）。同じマシンのOllamaならアドレスは省略でき、既定は `http://localhost:11434/v1` です。例：`steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`。`localhost` はステップを実行するマシンやコンテナを指すため、Docker、Kubernetes、別のワーカーからは別のアドレスで到達できる必要があります。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "content": "**ドキュメントにある代表的な使い方です。**",
        "items": [
          "`schedule: \"0 2 * * *\"` で毎晩スクリプトを実行し、再試行とログを付ける。",
          "人の承認タスクで、承認されるまで実行を止める。",
          "`chat.completion` ステップでローカルモデルにファイルを要約させる。",
          "`dagu history --limit 20` で最近の実行を確認し、`dagu validate <file>` でファイルを検証する。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "機能とローカルモデル",
        "content": [
          "**以下は公式サイト、README、ソースコードに基づきます。**"
        ],
        "items": [
          "タイムゾーン対応のcron実行、再試行、キュー、実行漏れの補完。",
          "人の回答を待って実行を止めるタスク。",
          "SSHのコマンド、Dockerコンテナ、Kubernetes Jobをステップにできます。",
          "Ollama、vLLM、llama.cpp、LM Studio向けで、APIキー不要の[ローカルモデルプロバイダー](https://docs.dagu.sh/step-types/llm/local-models)。",
          "ホスト型のモデル提供元も使えます。そのステップの入力は提供元に送られます。",
          "REST APIと内蔵MCPサーバー。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "content": "**[トラブルシューティング](https://docs.dagu.sh/server-admin/troubleshooting)と[ローカルモデル](https://docs.dagu.sh/step-types/llm/local-models)のガイドに基づきます。**",
        "items": [
          "ホストでは開けるのに他のマシンから開けない：`host` の既定は `127.0.0.1` です。",
          "停止中に逃した実行は、`catchup_window` がないと後から実行されません。",
          "実行時刻がずれる：スケジュールはサーバーのタイムゾーンを使うため、`CRON_TZ=` を指定します。",
          "`/api/generate` のようなアドレスを使う：`/v1` のルートを指定します。",
          "`llama-server` とDaguを同じマシンで既定のまま動かす：どちらもポート8080なので、片方を変更します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2027年1月1日更新の[プライバシーポリシー](https://dagu.sh/privacy)によると、セルフホストのDaguにはテレメトリがなく、ワークフロー、ログ、シークレットは自分のマシンに残ります。** メール送信、API呼び出し、ホスト型モデルを使うステップは、そのサービスにデータを送ります。",
          "既定では、サーバーは起動時と1日1回、GitHubに最新版を問い合わせます。GitHubにはIPアドレスが伝わります。`check_updates` を `false` にすると停止します。Dagu Cloudへの接続は、サーバーを接続した後だけです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[n8n](/ja/power-local-llm/n8n-review)",
            "対応": "Web、Linux、Mac、Windows",
            "価格／ライセンス": "フリーミアム／fair-code",
            "主な違い": "多数の連携を持つノードエディタ"
          },
          {
            "アプリ": "[Activepieces](/ja/power-local-llm/activepieces-review)",
            "対応": "セルフホスト、Web",
            "価格／ライセンス": "フリーミアム／中核はMIT",
            "主な違い": "ノーコードの自動化"
          },
          {
            "アプリ": "[Sim](/ja/power-local-llm/sim-review)",
            "対応": "セルフホスト、Web、Mac、Linux",
            "価格／ライセンス": "フリーミアム／中核はApache-2.0",
            "主な違い": "エージェント用のキャンバス"
          }
        ],
        "note": "最新の条件は各プロジェクトで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "データベースは必要ですか。",
            "a": "不要です。READMEによると状態はローカルファイルに保存し、外部のデータベースやメッセージ基盤は要りません。"
          },
          {
            "q": "ビジュアルエディタですか。",
            "a": "ワークフローはYAMLで、Web画面にビジュアルなエディタがあります。"
          },
          {
            "q": "インターネットなしで動きますか。",
            "a": "エアギャップ環境での利用が説明されています。有料機能のオフラインライセンスはTeam、Pro、Enterpriseに記載があります。"
          },
          {
            "q": "会社で無料で使えますか。",
            "a": "Community版はGPL 3.0で台数を問わず無料です。再配布する場合はライセンス義務を確認してください。"
          },
          {
            "q": "Daguは安全ですか。",
            "a": "Daguは書いたコマンドを、実行しているアカウントの権限で動かします。無料版は全員が管理者なのでアカウントは信頼できる人に限り、ワークフローにホストの操作を許す場合以外はDockerソケットを渡さないでください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "スクリプトがあり、データベースを運用せずに定期実行、再試行、ログを加えたい人は試す価値があります。役割を分けたいチームは有料プランを見込んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Dagu](https://dagu.sh/ja) — 公式サイト",
          "[Dagu pricing](https://dagu.sh/pricing) — 版と料金",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — 機能、導入、注意",
          "[Dagu privacy policy](https://dagu.sh/privacy) — データの扱い",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — 2027年1月1日公開",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — 導入と最初のワークフロー",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — プロバイダーとアドレスの規則",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — よくある問題"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[n8n Review](/ja/power-local-llm/n8n-review) — ノード型の自動化プラットフォーム。",
          "[Activepieces Review](/ja/power-local-llm/activepieces-review) — ノーコードの自動化ツール。",
          "[Sim Review](/ja/power-local-llm/sim-review) — エージェント用のキャンバス。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-pt.webp",
    "title": "Avaliação do Dagu: agende scripts sem banco de dados",
    "seoTitle": "Avaliação do Dagu: agende scripts sem banco de dados",
    "intro": "O Dagu é um motor de fluxos de trabalho de código aberto: você descreve as tarefas em arquivos YAML e ele agenda, executa e registra tudo nas suas máquinas. Esta análise se baseia no site do projeto, na documentação, na página de preços, no repositório e na política de privacidade.",
    "metaDescription": "Avaliação do Dagu: agende seus scripts com novas tentativas, registros e interface web, um único programa de código aberto sem banco de dados. Instalação.",
    "twitterDescription": "Um programa de código aberto agenda seus scripts com novas tentativas, registros e interface web. Sem banco de dados.",
    "audience": "Para quem agenda scripts ou contêineres, quer uma interface web e talvez um passo que chame um modelo local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Dagu",
    "targetKeywords": [
      "dagu análise",
      "dagu workflow",
      "dagu ollama",
      "dagu rbac",
      "motor de fluxos auto-hospedado",
      "dagu vs n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Dagu agenda os scripts que você já tem, com novas tentativas, registros e interface web, em um único programa sem banco de dados e sem alterar os scripts.** É de código aberto sob a GPL 3.0 e roda em Linux, macOS e Windows. Na edição Community grátis, todo usuário é administrador: crie contas só para quem pode ter acesso a tudo.",
    "quickAnswerTop": {
      "pt": {
        "question": "Os fluxos do Dagu usam modelo local?",
        "answer": "Sim. Segundo a [documentação](https://docs.dagu.sh/step-types/llm/local-models), um passo `chat.completion` com `provider: local` pode chamar Ollama, llama.cpp, vLLM ou LM Studio no seu hardware, sem chave de API.",
        "bullets": [
          "Um único programa com interface web, sem banco externo; seus scripts não mudam.",
          "A edição Community é grátis sob GPL 3.0.",
          "Não traz nenhum modelo."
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
        "label": "Antes de instalar o Dagu",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Dagu?",
        "anchor": "what-is-dagu"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Instalar o Dagu",
        "anchor": "setup-steps"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-model-support"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Recursos e modelos locais",
        "anchor": "key-features"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O Dagu é um motor de fluxos auto-hospedado que executa tarefas definidas em YAML e as mostra no navegador."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve quais comandos rodam e em que ordem; o Dagu executa no horário, repete falhas e guarda os registros."
          }
        ],
        "items": [
          "O principal motivo para testar: os scripts que você já tem ganham agenda, novas tentativas e registros, sem reescrever e sem banco de dados.",
          "Versão atual: 2.32.2, publicada em 1º de janeiro de 2027, com commits no mesmo dia.",
          "Sistemas: macOS, Windows e Linux, além de Docker e Kubernetes.",
          "Passos: comandos de shell, contêineres, SSH, modelos de chat e aprovações humanas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 1º de janeiro de 2027. A PromptQuorum não testou o Dagu na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Dagu",
        "content": "**Decida quem terá conta e o que os fluxos podem acessar.**",
        "items": [
          "Segundo a [página de preços](https://dagu.sh/pricing), na edição Community todos os usuários são administradores. Papéis de acesso, login único e auditoria exigem o plano Team (50 dólares por mês) ou Pro (150 dólares por mês). Os preços no Brasil podem variar bastante devido a impostos de importação.",
          "Os fluxos executam comandos reais. O [README](https://github.com/dagucloud/dagu#readme) avisa que montar o socket do Docker dá a eles controle do host.",
          "O app de desktop ainda está em beta; o programa de linha de comando é o caminho mais consolidado."
        ],
        "note": "Preços e condições são os exibidos no site do autor na data de leitura."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "O que é o Dagu?",
        "content": [
          "**O Dagu é um programa único que troca entradas soltas do cron por fluxos visíveis.** Cada fluxo lista passos e dependências em um arquivo YAML, e a interface web traz um editor visual, registros e histórico.",
          "O código está em [dagucloud/dagu](https://github.com/dagucloud/dagu) e o [site do projeto](https://dagu.sh/pt) leva à documentação. Um servidor MCP embutido permite que assistentes de IA leiam, editem e executem fluxos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Escolha gerenciador de pacotes, instalador do Windows, app beta ou Docker.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[dagu.sh](https://dagu.sh/pt)"
          },
          {
            "Opção": "macOS, Linux",
            "Como obter": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "brew install dagu"
          },
          {
            "Opção": "Instalador do Windows",
            "Como obter": "[Baixar](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "Opção": "App de desktop (beta)",
            "Como obter": "[Instruções](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "Opção": "Docker",
            "Como obter": "[Instruções](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política](https://dagu.sh/privacy)"
          }
        ],
        "note": "Depois de instalar, o comando documentado dagu start-all abre a interface em localhost, porta 8080."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Instalar o Dagu",
        "content": "**O [início rápido](https://docs.dagu.sh/getting-started/quickstart) leva cerca de cinco minutos, sem conta nem serviço externo.**",
        "numberedItems": [
          "Instalação: no macOS ou Linux `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`, no macOS também `brew install dagu`, no Windows o instalador indicado acima.",
          "Salve um arquivo `hello.yaml` com um passo: `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "Execute uma vez com `dagu start hello.yaml`.",
          "Execute `dagu start-all --dags .`, abra `http://localhost:8080` e crie a conta de administrador se o instalador não o fez."
        ],
        "note": "A versão instalada aparece com `dagu version`."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": "**O Dagu é um único programa para Linux, macOS e Windows; a documentação consultada não informa RAM mínima nem GPU.**",
        "items": [
          "O app de desktop (beta) exige macOS 13 ou posterior em Apple silicon ou Intel; no Windows usa o runtime WebView2.",
          "Segundo o README, quantas execuções uma máquina aguenta depende de CPU, memória, disco e do formato dos fluxos.",
          "A memória para um modelo local é definida pelo servidor de modelos e pelo modelo, não pelo Dagu."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "Suporte a modelos locais",
        "content": "**O Dagu usa Ollama, llama.cpp, vLLM ou LM Studio pela API compatível com OpenAI; `provider: local` não precisa de chave** ([guia](https://docs.dagu.sh/step-types/llm/local-models)). Com o Ollama na mesma máquina, o endereço pode ser omitido, pois o padrão é `http://localhost:11434/v1`. Exemplo: `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. `localhost` é a máquina ou o contêiner que executa o passo; no Docker, no Kubernetes ou em um worker separado, o servidor precisa estar acessível em outro endereço."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": "**Tarefas comuns segundo a documentação.**",
        "items": [
          "Rodar um script toda noite com `schedule: \"0 2 * * *\"`, com novas tentativas e registros.",
          "Pausar uma execução até alguém aprovar, com uma tarefa humana.",
          "Resumir um arquivo com um passo `chat.completion` em um modelo local.",
          "Ver execuções recentes com `dagu history --limit 20` e validar um arquivo com `dagu validate <file>`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos e modelos locais",
        "content": [
          "**Tudo vem do site, do README e do código do projeto.**"
        ],
        "items": [
          "Agendamentos cron com fusos, novas tentativas, filas e recuperação de execuções perdidas.",
          "Tarefas humanas que pausam a execução até alguém responder.",
          "Comandos via SSH, contêineres Docker e Jobs do Kubernetes como passos.",
          "Um [provedor de modelos locais](https://docs.dagu.sh/step-types/llm/local-models) para Ollama, vLLM, llama.cpp e LM Studio, sem chave de API.",
          "Provedores hospedados também funcionam; esses passos enviam a entrada a eles.",
          "Uma API REST e o servidor MCP embutido."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": "**Vêm dos guias de [solução de problemas](https://docs.dagu.sh/server-admin/troubleshooting) e de [modelos locais](https://docs.dagu.sh/step-types/llm/local-models).**",
        "items": [
          "A interface abre na máquina host, mas não em outras: `host` é `127.0.0.1` por padrão.",
          "Execuções perdidas durante uma parada só são recuperadas se o fluxo tiver `catchup_window`.",
          "Execuções começam na hora errada: os agendamentos usam o fuso do servidor; use `CRON_TZ=`.",
          "Usar um endereço como `/api/generate`: use a raiz `/v1`.",
          "Rodar `llama-server` e Dagu na mesma máquina com os padrões: ambos usam a porta 8080, mude um deles."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [política de privacidade](https://dagu.sh/privacy), atualizada em 1º de janeiro de 2027, diz que o Dagu auto-hospedado não tem telemetria e mantém fluxos, registros e segredos nas suas máquinas.** Um passo que envia e-mail, chama uma API ou usa um modelo hospedado envia seus dados a esse serviço.",
          "Por padrão, o servidor consulta o GitHub sobre a versão mais recente ao iniciar e uma vez por dia; o GitHub vê seu endereço IP. Defina `check_updates` como `false` para desativar. O Dagu Cloud só é contatado depois que você conecta um servidor."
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
            "App": "[n8n](/pt/power-local-llm/n8n-review)",
            "Plataformas": "Web, Linux, Mac, Windows",
            "Preço / licença": "Freemium / fair-code",
            "Diferença principal": "Editor de nós com muitas integrações"
          },
          {
            "App": "[Activepieces](/pt/power-local-llm/activepieces-review)",
            "Plataformas": "Auto-hospedado, web",
            "Preço / licença": "Freemium / núcleo MIT",
            "Diferença principal": "Automações sem código"
          },
          {
            "App": "[Sim](/pt/power-local-llm/sim-review)",
            "Plataformas": "Auto-hospedado, web, Mac, Linux",
            "Preço / licença": "Freemium / núcleo Apache-2.0",
            "Diferença principal": "Quadro para fluxos de agentes"
          }
        ],
        "note": "Confira as condições atuais na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de banco de dados?",
            "a": "Não. Segundo o README, o Dagu guarda o estado em arquivos locais, sem banco nem broker de mensagens externos."
          },
          {
            "q": "É um editor visual?",
            "a": "Os fluxos são arquivos YAML; a interface web acrescenta um editor visual."
          },
          {
            "q": "Funciona sem internet?",
            "a": "O projeto descreve uso isolado da rede; licenças offline para recursos pagos aparecem em Team, Pro e Enterprise."
          },
          {
            "q": "É grátis para empresas?",
            "a": "A edição Community é GPL 3.0 e grátis em qualquer número de servidores; consulte as obrigações da licença se for redistribuir."
          },
          {
            "q": "É seguro usar o Dagu?",
            "a": "O Dagu executa os comandos que você escreve, com as permissões da conta que o roda. Crie contas só para pessoas de confiança, pois na edição grátis todos são administradores, e monte o socket do Docker apenas se os fluxos puderem controlar o host."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Dagu vale o teste se você tem scripts e quer agenda, novas tentativas e registros sem manter um banco de dados. Equipes que precisam de papéis separados devem prever um plano pago."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Dagu](https://dagu.sh/pt) — site do projeto",
          "[Dagu pricing](https://dagu.sh/pricing) — edições e preços",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — recursos, instalação e avisos",
          "[Dagu privacy policy](https://dagu.sh/privacy) — tratamento de dados",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — versão de 1º de janeiro de 2027",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — instalação e primeiro fluxo",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — provedores e regras de endereço",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — problemas comuns"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[n8n Review](/pt/power-local-llm/n8n-review) — uma plataforma de automação por nós.",
          "[Activepieces Review](/pt/power-local-llm/activepieces-review) — uma ferramenta de automação sem código.",
          "[Sim Review](/pt/power-local-llm/sim-review) — um quadro para fluxos de agentes.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-ar.webp",
    "title": "مراجعة Dagu: جدولة سكربتاتك دون قاعدة بيانات",
    "seoTitle": "مراجعة Dagu: جدولة سكربتاتك دون قاعدة بيانات",
    "intro": "Dagu محرك مسارات عمل مفتوح المصدر: تصف المهام في ملفات YAML فيجدولها وينفذها ويسجلها على أجهزتك. تستند هذه المراجعة إلى موقع المشروع والتوثيق وصفحة الأسعار والمستودع وسياسة الخصوصية.",
    "metaDescription": "مراجعة Dagu: جدولة سكربتاتك الحالية مع إعادة المحاولة والسجلات وواجهة ويب، ببرنامج واحد مفتوح المصدر دون قاعدة بيانات. التثبيت والنماذج المحلية.",
    "twitterDescription": "برنامج واحد مفتوح المصدر يجدول سكربتاتك الحالية مع إعادة المحاولة والسجلات وواجهة ويب، دون قاعدة بيانات.",
    "audience": "لمن يجدول سكربتات أو حاويات ويريد واجهة ويب وربما خطوة تستدعي نموذجًا محليًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Dagu",
    "targetKeywords": [
      "مراجعة dagu",
      "dagu workflow",
      "dagu ollama",
      "dagu rbac",
      "محرك مسارات عمل مستضاف ذاتيا",
      "dagu مقابل n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يضع Dagu سكربتاتك الحالية على جدول زمني مع إعادة المحاولة والسجلات وواجهة ويب، ببرنامج واحد لا يحتاج إلى قاعدة بيانات ولا يغيّر السكربتات.** وهو مفتوح المصدر برخصة GPL 3.0 ويعمل على Linux وmacOS وWindows. في نسخة Community المجانية يكون كل مستخدم مديرًا، فلا تنشئ حسابات إلا لمن تأتمنه على كل شيء.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تستطيع مسارات Dagu استخدام نموذج محلي؟",
        "answer": "نعم. بحسب [التوثيق](https://docs.dagu.sh/step-types/llm/local-models) يمكن لخطوة `chat.completion` مع `provider: local` أن تستدعي Ollama أو llama.cpp أو vLLM أو LM Studio على عتادك دون مفتاح API.",
        "bullets": [
          "برنامج واحد بواجهة ويب دون قاعدة بيانات خارجية، وسكربتاتك تعمل كما هي.",
          "نسخة Community مجانية برخصة GPL 3.0.",
          "لا يأتي معه أي نموذج."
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
        "label": "قبل تثبيت Dagu",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Dagu؟",
        "anchor": "what-is-dagu"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Dagu",
        "anchor": "setup-steps"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-model-support"
      },
      {
        "label": "أمثلة للاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الميزات والنماذج المحلية",
        "anchor": "key-features"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "Dagu محرك مسارات عمل مستضاف ذاتيًا ينفذ مهام معرّفة بصيغة YAML ويعرضها في المتصفح."
          },
          {
            "type": "plain-terms",
            "text": "تحدد الأوامر وترتيبها، فيشغّلها Dagu في موعدها ويعيد المحاولة عند الفشل ويحفظ السجلات."
          }
        ],
        "items": [
          "السبب الأبرز لتجربته: تحصل سكربتاتك الحالية على جدولة وإعادة محاولة وسجلات دون إعادة كتابة ودون قاعدة بيانات.",
          "الإصدار الحالي: 2.32.2، صدر في 1 يناير 2027، مع تعديلات في اليوم نفسه.",
          "الأنظمة: macOS وWindows وLinux، إضافة إلى Docker وKubernetes.",
          "الخطوات: أوامر الطرفية والحاويات وSSH ونماذج المحادثة وموافقات بشرية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المدرجة أدناه، وقد قُرئت في 1 يناير 2027. لم تختبر PromptQuorum أداة Dagu عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Dagu",
        "content": "**قرّر من يحصل على حساب وما الذي يجوز لمسارات العمل الوصول إليه.**",
        "items": [
          "تُظهر [صفحة الأسعار](https://dagu.sh/pricing) أن جميع مستخدمي نسخة Community مديرون. أما الأدوار وتسجيل الدخول الموحد وسجلات التدقيق فتتطلب خطة Team (50 دولارًا أمريكيًا شهريًا) أو Pro (150 دولارًا شهريًا).",
          "تنفذ مسارات العمل أوامر حقيقية. ويحذر [README](https://github.com/dagucloud/dagu#readme) من أن ربط مقبس Docker يمنحها التحكم في الجهاز المضيف.",
          "لا يزال تطبيق سطح المكتب تجريبيًا، وبرنامج سطر الأوامر هو الطريق الأرسخ."
        ],
        "note": "الأسعار والشروط كما عرضها موقع المطوّر في تاريخ القراءة."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "ما هو Dagu؟",
        "content": [
          "**Dagu برنامج واحد يستبدل مدخلات cron المبعثرة بمسارات عمل مرئية.** يسرد كل مسار خطواته واعتمادياته في ملف YAML، وتقدم واجهة الويب محررًا مرئيًا وسجلات وتاريخ التشغيل.",
          "الشيفرة في [dagucloud/dagu](https://github.com/dagucloud/dagu)، ويقود [موقع المشروع](https://dagu.sh/ar) إلى التوثيق. ويتيح خادم MCP مدمج لمساعدي الذكاء الاصطناعي قراءة المسارات وتعديلها وتشغيلها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**اختر مدير حزم أو مثبّت Windows أو التطبيق التجريبي أو Docker.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[dagu.sh](https://dagu.sh/ar)"
          },
          {
            "الخيار": "macOS وLinux",
            "طريقة الحصول": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "brew install dagu"
          },
          {
            "الخيار": "مثبّت Windows",
            "طريقة الحصول": "[تنزيل](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "الخيار": "تطبيق سطح المكتب (تجريبي)",
            "طريقة الحصول": "[التعليمات](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "[التعليمات](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[السياسة](https://dagu.sh/privacy)"
          }
        ],
        "note": "بعد التثبيت يفتح الأمر الموثق dagu start-all الواجهة على localhost في المنفذ 8080."
      },
      "setup": {
        "id": "setup-steps",
        "title": "إعداد Dagu",
        "content": "**يستغرق [البدء السريع](https://docs.dagu.sh/getting-started/quickstart) نحو خمس دقائق دون حساب أو خدمة خارجية.**",
        "numberedItems": [
          "التثبيت: على macOS أو Linux شغّل `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`، وعلى macOS يمكنك أيضًا `brew install dagu`، وعلى Windows استخدم المثبّت المرتبط أعلاه.",
          "احفظ ملف `hello.yaml` بخطوة واحدة: `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "شغّله مرة بالأمر `dagu start hello.yaml`.",
          "شغّل `dagu start-all --dags .` وافتح `http://localhost:8080` وأنشئ حساب المدير إن لم ينشئه المثبّت."
        ],
        "note": "تعرض `dagu version` الإصدار المثبّت."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": "**Dagu برنامج واحد لأنظمة Linux وmacOS وWindows، ولا يذكر التوثيق المقروء حدًا أدنى للذاكرة أو معالج رسوميات.**",
        "items": [
          "يتطلب تطبيق سطح المكتب (التجريبي) نظام macOS 13 أو أحدث على Apple silicon أو Intel، ويستخدم على Windows مكوّن WebView2.",
          "بحسب README يتوقف عدد عمليات التشغيل على الجهاز على المعالج والذاكرة والقرص وشكل مسارات العمل.",
          "ذاكرة النموذج المحلي يحددها خادم النماذج والنموذج لا Dagu."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "دعم النماذج المحلية",
        "content": "**يتصل Dagu بـ Ollama أو llama.cpp أو vLLM أو LM Studio عبر واجهتها المتوافقة مع OpenAI، ولا يحتاج `provider: local` إلى مفتاح** ([الدليل](https://docs.dagu.sh/step-types/llm/local-models)). إذا كان Ollama على الجهاز نفسه يمكن حذف العنوان، فالافتراضي `http://localhost:11434/v1`. مثال: `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. يعني `localhost` الجهاز أو الحاوية التي تنفذ الخطوة، لذا يجب أن يكون خادم النماذج متاحًا بعنوان آخر من Docker أو Kubernetes أو عامل منفصل."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة للاستخدام",
        "content": "**استخدامات شائعة من التوثيق.**",
        "items": [
          "تشغيل سكربت كل ليلة عبر `schedule: \"0 2 * * *\"` مع إعادة المحاولة والسجلات.",
          "إيقاف التشغيل حتى يوافق شخص، عبر مهمة بشرية.",
          "تلخيص ملف بخطوة `chat.completion` على نموذج محلي.",
          "مراجعة التشغيلات الأخيرة بالأمر `dagu history --limit 20` والتحقق من ملف بالأمر `dagu validate <file>`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات والنماذج المحلية",
        "content": [
          "**كل ما يلي من موقع المشروع وREADME والشيفرة.**"
        ],
        "items": [
          "جدولة cron بمناطق زمنية وإعادة محاولة وطوابير واستدراك التشغيلات الفائتة.",
          "مهام بشرية توقف التشغيل حتى يجيب شخص ما.",
          "أوامر عبر SSH وحاويات Docker ومهام Kubernetes بوصفها خطوات.",
          "[مزوّد نماذج محلية](https://docs.dagu.sh/step-types/llm/local-models) لـ Ollama وvLLM وllama.cpp وLM Studio دون مفتاح API.",
          "يمكن استخدام مزوّدين مستضافين بدلًا من ذلك، وترسل تلك الخطوات مدخلاتها إليهم.",
          "واجهة REST وخادم MCP المدمج."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": "**مصدرها دليلا [استكشاف الأخطاء](https://docs.dagu.sh/server-admin/troubleshooting) و[النماذج المحلية](https://docs.dagu.sh/step-types/llm/local-models).**",
        "items": [
          "تفتح الواجهة على الجهاز المضيف لا من أجهزة أخرى: القيمة الافتراضية لـ `host` هي `127.0.0.1`.",
          "لا تُنفَّذ التشغيلات الفائتة أثناء التوقف لاحقًا إلا مع `catchup_window`.",
          "يبدأ التشغيل في ساعة خاطئة: تعتمد الجداول على المنطقة الزمنية للخادم، فاستخدم `CRON_TZ=`.",
          "استخدام عنوان مثل `/api/generate`: استخدم الجذر `/v1`.",
          "تشغيل `llama-server` وDagu على جهاز واحد بالإعدادات الافتراضية: كلاهما يستخدم المنفذ 8080، فغيّر أحدهما."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [سياسة الخصوصية](https://dagu.sh/privacy) المحدّثة في 1 يناير 2027 إن Dagu المستضاف ذاتيًا لا يحتوي على قياس عن بُعد ويُبقي مسارات العمل والسجلات والأسرار على أجهزتك.** أما الخطوة التي ترسل بريدًا أو تستدعي API أو تستخدم نموذجًا مستضافًا فترسل بياناتها إلى تلك الخدمة.",
          "يسأل الخادم افتراضيًا GitHub عن أحدث إصدار عند البدء ومرة يوميًا، فيرى GitHub عنوان IP الخاص بك. اضبط `check_updates` على `false` لإيقاف ذلك. ولا يتصل بـ Dagu Cloud إلا بعد أن تربط خادمًا."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[n8n](/ar/power-local-llm/n8n-review)",
            "المنصات": "ويب وLinux وMac وWindows",
            "السعر / الترخيص": "مجاني جزئيًا / fair-code",
            "الفرق الأساسي": "محرر عقد بتكاملات كثيرة"
          },
          {
            "التطبيق": "[Activepieces](/ar/power-local-llm/activepieces-review)",
            "المنصات": "استضافة ذاتية، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / نواة MIT",
            "الفرق الأساسي": "أتمتة دون برمجة"
          },
          {
            "التطبيق": "[Sim](/ar/power-local-llm/sim-review)",
            "المنصات": "استضافة ذاتية وويب وMac وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / نواة Apache-2.0",
            "الفرق الأساسي": "لوحة لبناء مسارات الوكلاء"
          }
        ],
        "note": "راجع الشروط الحالية لدى كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى قاعدة بيانات؟",
            "a": "لا. يقول README إن Dagu يحفظ حالته في ملفات محلية دون قاعدة بيانات أو وسيط رسائل خارجي."
          },
          {
            "q": "هل هو محرر مرئي؟",
            "a": "مسارات العمل ملفات YAML، وتضيف واجهة الويب محررًا مرئيًا."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يصف المشروع العمل في بيئات معزولة، وتُدرج تراخيص دون اتصال للميزات المدفوعة في Team وPro وEnterprise."
          },
          {
            "q": "هل هو مجاني للشركات؟",
            "a": "نسخة Community برخصة GPL 3.0 ومجانية على أي عدد من الخوادم؛ استشر مختصًا بشأن التزامات الترخيص عند إعادة التوزيع."
          },
          {
            "q": "هل استخدام Dagu آمن؟",
            "a": "ينفذ Dagu الأوامر التي تكتبها بصلاحيات الحساب الذي يشغّله. امنح الحسابات لمن تثق بهم فقط لأن جميع المستخدمين مديرون في النسخة المجانية، ولا تربط مقبس Docker إلا إذا كان مسموحًا لمسارات العمل بالتحكم في الجهاز."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Dagu التجربة إذا كانت لديك سكربتات وتريد جدولة وإعادة محاولة وسجلات دون إدارة قاعدة بيانات. أما الفرق التي تحتاج أدوارًا منفصلة فعليها حساب خطة مدفوعة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Dagu](https://dagu.sh/ar) — موقع المشروع",
          "[Dagu pricing](https://dagu.sh/pricing) — النسخ والأسعار",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — الميزات والتثبيت والتحذيرات",
          "[Dagu privacy policy](https://dagu.sh/privacy) — معالجة البيانات",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — إصدار 1 يناير 2027",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — التثبيت وأول مسار عمل",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — المزوّدون وقواعد العنوان",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — المشكلات الشائعة"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[n8n Review](/ar/power-local-llm/n8n-review) — منصة أتمتة قائمة على العقد.",
          "[Activepieces Review](/ar/power-local-llm/activepieces-review) — أداة أتمتة دون برمجة.",
          "[Sim Review](/ar/power-local-llm/sim-review) — لوحة لمسارات الوكلاء.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-zh.webp",
    "title": "Dagu 评测：无需数据库，让现有脚本定时运行",
    "seoTitle": "Dagu 评测：无需数据库，让现有脚本定时运行",
    "intro": "Dagu 是一款开源工作流引擎：用 YAML 文件描述任务，它在你的机器上定时执行并记录日志。本评测依据项目网站、文档、价格页、代码仓库和隐私政策。",
    "metaDescription": "Dagu 评测：无需改写现有脚本，即可定时运行并获得重试、日志和网页界面。它是单个开源程序，不需要数据库。本文介绍安装步骤、本地模型接入、常见错误与安全注意事项。",
    "twitterDescription": "单个开源程序让现有脚本定时运行，并提供重试、日志和网页界面，无需数据库。",
    "audience": "适合需要定时运行脚本或容器、想要网页界面并可能调用本地模型的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Dagu 评测",
    "targetKeywords": [
      "dagu 评测",
      "dagu 工作流",
      "dagu ollama",
      "dagu 权限",
      "自托管工作流引擎",
      "dagu 对比 n8n"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dagu 能让现有脚本无需改写就按计划运行，并提供重试、日志和网页界面，而且只是一个不需要数据库的程序。** 它以 GPL 3.0 开源，可在 Linux、macOS 和 Windows 上运行。免费的 Community 版中所有用户都是管理员，账号只应发给可以完全信任的人。",
    "quickAnswerTop": {
      "zh": {
        "question": "Dagu 工作流能用本地模型吗？",
        "answer": "可以。据[文档](https://docs.dagu.sh/step-types/llm/local-models)，设置 `provider: local` 的 `chat.completion` 步骤无需 API 密钥即可调用你自己硬件上的 Ollama、llama.cpp、vLLM 或 LM Studio。",
        "bullets": [
          "单个程序自带网页界面，无需外部数据库，脚本照原样运行。",
          "Community 版免费，采用 GPL 3.0。",
          "不附带任何模型。"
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
        "label": "安装 Dagu 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Dagu 是什么？",
        "anchor": "what-is-dagu"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装 Dagu",
        "anchor": "setup-steps"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-model-support"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "功能与本地模型",
        "anchor": "key-features"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类工具与替代方案",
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
        "label": "延伸阅读",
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
            "text": "Dagu 是一款自托管工作流引擎，执行用 YAML 定义的任务并在浏览器中展示。"
          },
          {
            "type": "plain-terms",
            "text": "写明哪些命令按什么顺序运行，Dagu 就会按时执行、失败重试并保存日志。"
          }
        ],
        "items": [
          "值得一试的主要理由：现有脚本无需改写、无需数据库，就能获得定时、重试和日志。",
          "当前版本：2.32.2，2027年1月1日发布，当天仍有提交。",
          "系统：macOS、Windows、Linux，以及 Docker 和 Kubernetes。",
          "步骤类型：Shell 命令、容器、SSH、聊天模型和人工审批。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于下列来源，查阅于 2027年1月1日。PromptQuorum 未对 Dagu 做过实机测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Dagu 之前",
        "content": "**先决定谁能拿到账号，以及工作流可以访问什么。**",
        "items": [
          "[价格页](https://dagu.sh/pricing)显示 Community 版所有用户均为管理员。按角色授权、单点登录和审计日志需要 Team（每月50美元）或 Pro（每月150美元）。",
          "工作流执行的是真实命令。[README](https://github.com/dagucloud/dagu#readme) 提醒：挂载 Docker 套接字会让工作流控制宿主机。",
          "桌面应用仍标注为测试版；命令行程序是更成熟的方式。"
        ],
        "note": "价格与条款以查阅当日开发方网站为准。"
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "Dagu 是什么？",
        "content": [
          "**Dagu 是一个单一程序，用看得见的工作流替代零散的 cron 任务。** 每个工作流在 YAML 文件中列出步骤和依赖，网页界面提供可视化工作流编辑器、日志和运行历史。",
          "源代码在 [dagucloud/dagu](https://github.com/dagucloud/dagu)，[项目网站](https://dagu.sh/zh)提供文档入口。内置 MCP 服务器让 AI 助手读取、编辑和运行工作流。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可选包管理器、Windows 安装程序、桌面测试版或 Docker。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[dagu.sh](https://dagu.sh/zh)"
          },
          {
            "项目": "macOS、Linux",
            "获取方式": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "项目": "Homebrew",
            "获取方式": "brew install dagu"
          },
          {
            "项目": "Windows 安装程序",
            "获取方式": "[下载](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "项目": "桌面应用（测试版）",
            "获取方式": "[说明](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "项目": "Docker",
            "获取方式": "[说明](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[政策](https://dagu.sh/privacy)"
          }
        ],
        "note": "安装后运行文档中的 dagu start-all，即可在 localhost 的 8080 端口打开界面。"
      },
      "setup": {
        "id": "setup-steps",
        "title": "安装 Dagu",
        "content": "**[快速入门](https://docs.dagu.sh/getting-started/quickstart)约需五分钟，无需账号或外部服务。**",
        "numberedItems": [
          "安装：macOS 或 Linux 运行 `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`，macOS 也可用 `brew install dagu`，Windows 使用上面链接的安装程序。",
          "保存一个含单个步骤的 `hello.yaml`：`steps: [{id: hello, run: echo \"hello from Dagu\"}]`",
          "用 `dagu start hello.yaml` 运行一次。",
          "运行 `dagu start-all --dags .`，打开 `http://localhost:8080`；若安装程序未创建管理员账号，请在此创建。"
        ],
        "note": "用 `dagu version` 查看已安装版本。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": "**Dagu 是适用于 Linux、macOS 和 Windows 的单个程序；查阅的文档未给出最低内存或 GPU 要求。**",
        "items": [
          "桌面应用（测试版）需要 Apple 芯片或 Intel 上的 macOS 13 及以上；Windows 上使用 WebView2 运行时。",
          "据 README，一台机器能处理多少运行取决于 CPU、内存、磁盘和工作流结构。",
          "本地模型所需内存由模型服务器和模型决定，而非 Dagu。"
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "本地模型支持",
        "content": "**Dagu 通过 OpenAI 兼容 API 使用 Ollama、llama.cpp、vLLM 或 LM Studio；`provider: local` 不需要密钥**（[指南](https://docs.dagu.sh/step-types/llm/local-models)）。Ollama 与 Dagu 在同一台机器时可省略地址，默认是 `http://localhost:11434/v1`。示例：`steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`。`localhost` 指执行该步骤的机器或容器，因此在 Docker、Kubernetes 或独立 worker 中，模型服务器需要用其他地址访问。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": "**文档中的常见用法。**",
        "items": [
          "用 `schedule: \"0 2 * * *\"` 每晚运行脚本，并带重试和日志。",
          "用人工任务暂停运行，直到有人批准。",
          "用 `chat.completion` 步骤让本地模型总结文件。",
          "用 `dagu history --limit 20` 查看最近运行，用 `dagu validate <file>` 校验文件。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能与本地模型",
        "content": [
          "**以下内容来自项目网站、README 和源代码。**"
        ],
        "items": [
          "支持时区的 cron 定时、重试、队列和错过任务补跑。",
          "需要人工回应时暂停运行的任务。",
          "SSH 命令、Docker 容器和 Kubernetes Job 均可作为步骤。",
          "面向 Ollama、vLLM、llama.cpp 和 LM Studio 的[本地模型提供方](https://docs.dagu.sh/step-types/llm/local-models)，无需 API 密钥。",
          "也可改用托管模型服务商，此类步骤会把输入发送给对方。",
          "REST API 和内置 MCP 服务器。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": "**来自[故障排查](https://docs.dagu.sh/server-admin/troubleshooting)和[本地模型](https://docs.dagu.sh/step-types/llm/local-models)指南。**",
        "items": [
          "网页界面在本机能打开、其他机器打不开：`host` 默认是 `127.0.0.1`。",
          "停机期间错过的运行，只有设置了 `catchup_window` 才会补跑。",
          "运行时间不对：计划使用服务器时区，可为单个计划设置 `CRON_TZ=`。",
          "使用 `/api/generate` 之类的地址：应使用 `/v1` 根地址。",
          "在同一台机器上用默认设置同时运行 `llama-server` 和 Dagu：两者都用 8080 端口，请改掉其中一个。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**2027年1月1日更新的[隐私政策](https://dagu.sh/privacy)称，自托管的 Dagu 不含遥测，工作流、日志和密钥保存在你的机器上。** 发送邮件、调用 API 或使用托管模型的步骤，会把数据发给相应服务。",
          "默认情况下，服务器启动时和每天一次向 GitHub 查询最新版本，GitHub 会看到你的 IP 地址。将 `check_updates` 设为 `false` 即可关闭。只有在你连接服务器后才会联系 Dagu Cloud。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[n8n](/zh/power-local-llm/n8n-review)",
            "平台": "网页、Linux、Mac、Windows",
            "价格/许可": "免费增值 / fair-code",
            "主要区别": "集成众多的节点编辑器"
          },
          {
            "应用": "[Activepieces](/zh/power-local-llm/activepieces-review)",
            "平台": "自托管、网页",
            "价格/许可": "免费增值 / MIT 核心",
            "主要区别": "无代码自动化"
          },
          {
            "应用": "[Sim](/zh/power-local-llm/sim-review)",
            "平台": "自托管、网页、Mac、Linux",
            "价格/许可": "免费增值 / Apache-2.0 核心",
            "主要区别": "搭建智能体流程的画布"
          }
        ],
        "note": "请在各项目页面查看最新条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要数据库吗？",
            "a": "不需要。README 称 Dagu 把状态存在本地文件中，无需外部数据库或消息中间件。"
          },
          {
            "q": "它是可视化编辑器吗？",
            "a": "工作流是 YAML 文件，网页界面另提供可视化编辑器。"
          },
          {
            "q": "能离线运行吗？",
            "a": "项目介绍了隔离网络的用法；付费功能的离线许可列于 Team、Pro 和 Enterprise。"
          },
          {
            "q": "公司使用免费吗？",
            "a": "Community 版为 GPL 3.0，任意数量服务器均免费；如需再分发请确认许可义务。"
          },
          {
            "q": "使用 Dagu 安全吗？",
            "a": "Dagu 以运行它的账号权限执行你编写的命令。免费版中所有用户都是管理员，账号只应发给可信的人；除非允许工作流控制宿主机，否则不要挂载 Docker 套接字。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你已有脚本，又想在不维护数据库的情况下获得定时、重试和日志，Dagu 值得一试。需要分角色的团队应预算付费版。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Dagu](https://dagu.sh/zh) — 项目网站",
          "[Dagu pricing](https://dagu.sh/pricing) — 版本与价格",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — 功能、安装与提醒",
          "[Dagu privacy policy](https://dagu.sh/privacy) — 数据处理方式",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — 2027年1月1日发布",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — 安装与首个工作流",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — 提供方与地址规则",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — 常见问题"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[n8n Review](/zh/power-local-llm/n8n-review) — 节点式自动化平台。",
          "[Activepieces Review](/zh/power-local-llm/activepieces-review) — 无代码自动化工具。",
          "[Sim Review](/zh/power-local-llm/sim-review) — 搭建智能体流程的画布。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具完整目录。"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/dagu-review-hero-ko.webp",
    "title": "Dagu 리뷰: 데이터베이스 없이 기존 스크립트 예약 실행",
    "seoTitle": "Dagu 리뷰: 데이터베이스 없이 기존 스크립트 예약 실행",
    "intro": "Dagu는 오픈 소스 워크플로 엔진입니다. 작업을 YAML 파일에 적으면 내 컴퓨터에서 예약 실행하고 기록합니다. 이 리뷰는 프로젝트 사이트, 문서, 요금 페이지, 저장소, 개인정보 처리방침을 바탕으로 합니다.",
    "metaDescription": "Dagu 리뷰: 기존 스크립트를 고치지 않고 예약 실행하며 재시도, 로그, 웹 화면을 더하는 오픈 소스 단일 프로그램입니다. 데이터베이스 불필요. 설치, 로컬 모델, 안전 수칙 정리.",
    "twitterDescription": "오픈 소스 프로그램 하나로 기존 스크립트를 예약 실행하고 재시도, 로그, 웹 화면을 더합니다. 데이터베이스가 필요 없습니다.",
    "audience": "스크립트나 컨테이너를 예약 실행하고 웹 화면을 원하며, 필요하면 로컬 모델을 부르고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Dagu 리뷰",
    "targetKeywords": [
      "dagu 리뷰",
      "dagu 워크플로",
      "dagu ollama",
      "dagu rbac",
      "셀프 호스팅 워크플로 엔진",
      "dagu n8n 비교"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Dagu는 데이터베이스가 필요 없는 프로그램 하나로, 기존 스크립트를 고치지 않고 예약 실행하며 재시도, 로그, 웹 화면을 더해 줍니다.** GPL 3.0 오픈 소스이며 Linux, macOS, Windows에서 실행됩니다. 무료 Community 판에서는 모든 사용자가 관리자이므로, 모든 것을 맡길 수 있는 사람에게만 계정을 주십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "Dagu 워크플로에서 로컬 모델을 쓸 수 있습니까?",
        "answer": "가능합니다. [문서](https://docs.dagu.sh/step-types/llm/local-models)에 따르면 `provider: local`을 지정한 `chat.completion` 단계는 API 키 없이 내 장비의 Ollama, llama.cpp, vLLM, LM Studio를 호출합니다.",
        "bullets": [
          "웹 화면을 갖춘 단일 프로그램이며 외부 데이터베이스가 없고, 스크립트는 그대로 실행됩니다.",
          "Community 판은 GPL 3.0으로 무료입니다.",
          "모델은 포함되어 있지 않습니다."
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
        "label": "Dagu를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Dagu란?",
        "anchor": "what-is-dagu"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Dagu 설정",
        "anchor": "setup-steps"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-model-support"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "기능과 로컬 모델",
        "anchor": "key-features"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "Dagu는 YAML로 정의한 작업을 실행하고 브라우저에 보여 주는 셀프 호스팅 워크플로 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "어떤 명령을 어떤 순서로 실행할지 적으면 Dagu가 제때 실행하고, 실패하면 다시 시도하며 기록을 남깁니다."
          }
        ],
        "items": [
          "써 볼 주된 이유: 기존 스크립트를 다시 작성하지 않고, 데이터베이스 없이 예약 실행, 재시도, 로그를 얻습니다.",
          "현재 버전: 2027년 1월 1일 공개된 2.32.2이며 같은 날 커밋이 있습니다.",
          "지원: macOS, Windows, Linux와 Docker, Kubernetes.",
          "단계: 셸 명령, 컨테이너, SSH, 채팅 모델, 사람의 승인."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 아래 출처를 2027년 1월 1일에 확인해 작성했습니다. PromptQuorum은 Dagu를 직접 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Dagu를 설치하기 전에",
        "content": "**누구에게 계정을 줄지, 워크플로가 무엇에 접근해도 되는지 먼저 정하십시오.**",
        "items": [
          "[요금 페이지](https://dagu.sh/pricing)에 따르면 Community 판은 모든 사용자가 관리자입니다. 역할별 권한, 통합 로그인, 감사 로그는 Team(월 50달러) 또는 Pro(월 150달러)가 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.",
          "워크플로는 실제 명령을 실행합니다. [README](https://github.com/dagucloud/dagu#readme)는 Docker 소켓을 연결하면 호스트를 제어할 수 있게 된다고 경고합니다.",
          "데스크톱 앱은 아직 베타이며, 명령줄 프로그램이 더 자리 잡은 방식입니다."
        ],
        "note": "가격과 조건은 확인 당시 개발사 사이트 기준입니다."
      },
      "overview": {
        "id": "what-is-dagu",
        "title": "Dagu란?",
        "content": [
          "**Dagu는 흩어진 cron 설정을 눈에 보이는 워크플로로 바꾸는 단일 프로그램입니다.** 워크플로마다 단계와 의존 관계를 YAML 파일에 적고, 웹 화면은 시각적 워크플로 편집기와 로그, 실행 이력을 제공합니다.",
          "소스는 [dagucloud/dagu](https://github.com/dagucloud/dagu), 문서는 [프로젝트 사이트](https://dagu.sh)에서 연결됩니다. 내장 MCP 서버로 AI 도우미가 워크플로를 읽고 수정하고 실행할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**패키지 관리자, Windows 설치 파일, 데스크톱 베타, Docker 중에서 고릅니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[dagu.sh](https://dagu.sh)"
          },
          {
            "항목": "macOS, Linux",
            "받는 방법": "`curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`"
          },
          {
            "항목": "Homebrew",
            "받는 방법": "brew install dagu"
          },
          {
            "항목": "Windows 설치 파일",
            "받는 방법": "[다운로드](https://github.com/dagucloud/dagu/releases/latest/download/dagu-windows-amd64-setup.exe)"
          },
          {
            "항목": "데스크톱 앱(베타)",
            "받는 방법": "[안내](https://docs.dagu.sh/getting-started/installation/desktop)"
          },
          {
            "항목": "Docker",
            "받는 방법": "[안내](https://docs.dagu.sh/getting-started/installation/docker)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/dagucloud/dagu)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[처리방침](https://dagu.sh/privacy)"
          }
        ],
        "note": "설치 후 문서의 dagu start-all 명령을 실행하면 localhost 8080 포트에서 화면이 열립니다."
      },
      "setup": {
        "id": "setup-steps",
        "title": "Dagu 설정",
        "content": "**[빠른 시작](https://docs.dagu.sh/getting-started/quickstart)은 약 5분이면 끝나며 계정이나 외부 서비스가 필요 없습니다.**",
        "numberedItems": [
          "설치: macOS나 Linux에서는 `curl -fsSL https://raw.githubusercontent.com/dagucloud/dagu/main/scripts/installer.sh | bash`, macOS에서는 `brew install dagu`도 가능하며, Windows에서는 위에 링크한 설치 프로그램을 씁니다.",
          "단계 하나가 있는 `hello.yaml` 파일을 저장합니다: `steps: [{id: hello, run: echo \"hello from Dagu\"}]`.",
          "`dagu start hello.yaml`로 한 번 실행합니다.",
          "`dagu start-all --dags .`를 실행해 `http://localhost:8080`을 열고, 설치 프로그램이 만들지 않았다면 관리자 계정을 만듭니다."
        ],
        "note": "설치된 버전은 `dagu version`으로 확인합니다."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": "**Dagu는 Linux, macOS, Windows용 단일 프로그램이며, 확인한 문서에는 최소 RAM이나 GPU가 명시되어 있지 않습니다.**",
        "items": [
          "데스크톱 앱(베타)은 Apple silicon 또는 Intel의 macOS 13 이상이 필요하고, Windows에서는 WebView2 런타임을 사용합니다.",
          "README에 따르면 한 대가 처리하는 실행 수는 CPU, 메모리, 디스크, 워크플로 형태에 따라 달라집니다.",
          "로컬 모델에 필요한 메모리는 Dagu가 아니라 모델 서버와 모델이 결정합니다."
        ]
      },
      "localModels": {
        "id": "local-model-support",
        "title": "로컬 모델 지원",
        "content": "**Dagu는 OpenAI 호환 API로 Ollama, llama.cpp, vLLM, LM Studio를 사용하며 `provider: local`은 키가 필요 없습니다** ([안내서](https://docs.dagu.sh/step-types/llm/local-models)). Ollama가 같은 컴퓨터에 있으면 주소를 생략할 수 있고 기본값은 `http://localhost:11434/v1`입니다. 예: `steps: [{id: summarize, action: chat.completion, with: {provider: ollama, model: llama3.2, prompt: \"Summarize the logs.\"}}]`. `localhost`는 단계를 실행하는 컴퓨터나 컨테이너를 뜻하므로 Docker, Kubernetes, 별도 워커에서는 다른 주소로 모델 서버에 접속할 수 있어야 합니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "content": "**문서에 나오는 대표적인 사용법입니다.**",
        "items": [
          "`schedule: \"0 2 * * *\"`로 매일 밤 스크립트를 실행하고 재시도와 로그를 남깁니다.",
          "사람의 승인 작업으로 승인될 때까지 실행을 멈춥니다.",
          "`chat.completion` 단계로 로컬 모델에 파일 요약을 맡깁니다.",
          "`dagu history --limit 20`으로 최근 실행을 확인하고 `dagu validate <file>`로 파일을 검증합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "기능과 로컬 모델",
        "content": [
          "**모두 프로젝트 사이트, README, 소스 코드를 따른 것입니다.**"
        ],
        "items": [
          "시간대를 지원하는 cron 예약, 재시도, 대기열, 누락 실행 보충.",
          "사람이 답할 때까지 실행을 멈추는 작업.",
          "SSH 명령, Docker 컨테이너, Kubernetes Job을 단계로 사용.",
          "Ollama, vLLM, llama.cpp, LM Studio용이며 API 키가 필요 없는 [로컬 모델 제공자](https://docs.dagu.sh/step-types/llm/local-models).",
          "호스팅 모델 제공사도 쓸 수 있으며, 해당 단계의 입력은 제공사로 전송됩니다.",
          "REST API와 내장 MCP 서버."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": "**[문제 해결](https://docs.dagu.sh/server-admin/troubleshooting)과 [로컬 모델](https://docs.dagu.sh/step-types/llm/local-models) 안내서에서 가져왔습니다.**",
        "items": [
          "호스트에서는 열리는데 다른 컴퓨터에서는 열리지 않음: `host` 기본값이 `127.0.0.1`입니다.",
          "중단 중에 놓친 실행은 `catchup_window`가 있어야 나중에 실행됩니다.",
          "엉뚱한 시각에 실행됨: 일정은 서버 시간대를 사용하므로 `CRON_TZ=`를 지정합니다.",
          "`/api/generate` 같은 주소 사용: `/v1` 루트를 써야 합니다.",
          "한 컴퓨터에서 `llama-server`와 Dagu를 기본 설정으로 실행: 둘 다 8080 포트를 쓰므로 하나를 바꿉니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2027년 1월 1일 갱신된 [개인정보 처리방침](https://dagu.sh/privacy)에 따르면 셀프 호스팅 Dagu에는 원격 측정이 없고 워크플로, 로그, 비밀 값은 내 컴퓨터에 남습니다.** 메일을 보내거나 API를 호출하거나 호스팅 모델을 쓰는 단계는 해당 서비스로 데이터를 보냅니다.",
          "기본적으로 서버는 시작할 때와 하루 한 번 GitHub에 최신 버전을 묻고, GitHub는 IP 주소를 알게 됩니다. `check_updates`를 `false`로 설정하면 꺼집니다. Dagu Cloud는 서버를 연결한 뒤에만 접속합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[n8n](/ko/power-local-llm/n8n-review)",
            "플랫폼": "웹, Linux, Mac, Windows",
            "가격 / 라이선스": "부분 유료 / fair-code",
            "주요 차이": "연동이 많은 노드 편집기"
          },
          {
            "앱": "[Activepieces](/ko/power-local-llm/activepieces-review)",
            "플랫폼": "셀프 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "주요 차이": "노코드 자동화"
          },
          {
            "앱": "[Sim](/ko/power-local-llm/sim-review)",
            "플랫폼": "셀프 호스팅, 웹, Mac, Linux",
            "가격 / 라이선스": "부분 유료 / Apache-2.0 코어",
            "주요 차이": "에이전트 흐름 캔버스"
          }
        ],
        "note": "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "데이터베이스가 필요합니까?",
            "a": "아닙니다. README에 따르면 상태를 로컬 파일에 저장하며 외부 데이터베이스나 메시지 브로커가 필요 없습니다."
          },
          {
            "q": "시각적 편집기입니까?",
            "a": "워크플로는 YAML 파일이고, 웹 화면에 시각적 편집기가 더해집니다."
          },
          {
            "q": "인터넷 없이 동작합니까?",
            "a": "프로젝트는 폐쇄망 사용을 설명하며, 유료 기능의 오프라인 라이선스는 Team, Pro, Enterprise에 있습니다."
          },
          {
            "q": "회사에서 무료로 쓸 수 있습니까?",
            "a": "Community 판은 GPL 3.0이며 서버 수와 관계없이 무료입니다. 재배포한다면 라이선스 의무를 확인하십시오."
          },
          {
            "q": "Dagu는 안전합니까?",
            "a": "Dagu는 작성한 명령을 실행 계정의 권한으로 수행합니다. 무료판에서는 모두가 관리자이므로 신뢰하는 사람에게만 계정을 주고, 워크플로가 호스트를 제어해도 되는 경우가 아니면 Docker 소켓을 연결하지 마십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "이미 스크립트가 있고 데이터베이스를 운영하지 않고도 예약, 재시도, 로그를 원한다면 써 볼 만합니다. 역할을 나눠야 하는 팀은 유료 요금제를 고려하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Dagu](https://dagu.sh) — 프로젝트 사이트",
          "[Dagu pricing](https://dagu.sh/pricing) — 판과 요금",
          "[Dagu README](https://github.com/dagucloud/dagu#readme) — 기능, 설치, 주의 사항",
          "[Dagu privacy policy](https://dagu.sh/privacy) — 데이터 처리",
          "[Release v2.32.2](https://github.com/dagucloud/dagu/releases/tag/v2.32.2) — 2027년 1월 1일 공개",
          "[Dagu quickstart](https://docs.dagu.sh/getting-started/quickstart) — 설치와 첫 워크플로",
          "[Local models](https://docs.dagu.sh/step-types/llm/local-models) — 제공자와 주소 규칙",
          "[Troubleshooting](https://docs.dagu.sh/server-admin/troubleshooting) — 자주 겪는 문제"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[n8n Review](/ko/power-local-llm/n8n-review) — 노드 기반 자동화 플랫폼.",
          "[Activepieces Review](/ko/power-local-llm/activepieces-review) — 노코드 자동화 도구.",
          "[Sim Review](/ko/power-local-llm/sim-review) — 에이전트 흐름 캔버스.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
