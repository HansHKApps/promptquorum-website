// SwanLab Review (SwanHubX/SwanLab)
// Slug: swanlab-review.
// Sources (read 2027-01-02, no hands-on testing): README (Chinese and English), releases, self-hosted repository and LICENSE, docs.swanlab.cn (self-hosting, offline board, about us). See docs/name-search-facts/swanlab.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-en.webp",
    "title": "SwanLab Review: Track Fine-Tuning Runs on Your Own Server",
    "seoTitle": "SwanLab Review: Track Your Fine-Tuning Runs Yourself",
    "intro": "SwanLab is a training tracker with an Apache-2.0 Python SDK from Emotion Machine (Beijing) Technology. The latest stable release is [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8) from 31 December 2026, and the code was updated on 1 January 2027; 0.11 is in release candidates. This review rests on the [repository](https://github.com/SwanHubX/SwanLab) and the project’s documentation, read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "SwanLab tracks AI training runs from LLaMA Factory, MS-Swift, Unsloth and more, as a hosted service or a self-hosted Community Edition you run.",
    "twitterDescription": "SwanLab: track training runs, in the cloud or self-hosted. Apache-2.0 SDK.",
    "audience": "People who train or fine-tune models.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SwanLab Review",
    "targetKeywords": [
      "SwanLab Review",
      "swanlab",
      "swanlab self hosted",
      "experiment tracking llm fine tuning",
      "swanlab vs mlflow",
      "llama factory logging",
      "swanlab offline",
      "swanlab docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLab logs your training metrics and charts them while the run is going.** **A few lines of code or a framework integration feed it.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I use SwanLab without the cloud?",
        "answer": "Yes, there is a self-hosted Community Edition that runs in your own or an offline environment.",
        "bullets": [
          "Install the SDK with `pip install swanlab` (Python 3.9 or newer).",
          "Integrations include LLaMA Factory, MS-Swift, Unsloth and MLX-LM.",
          "Logs GPU, CPU and memory data from NVIDIA, AMD, Ascend and other chips."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install SwanLab",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is SwanLab?",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "SwanLab is an experiment tracker for model training."
          },
          {
            "type": "plain-terms",
            "text": "It keeps the numbers from each training attempt side by side, so you can see which settings worked."
          }
        ],
        "items": [
          "Records: loss and other metrics, settings, logs and media.",
          "Hosting: the maker’s cloud or your own server.",
          "Role: it watches training; it does not train or run models itself."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on official sources read on 2 January 2027. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install SwanLab",
        "content": "**Decide where run data should live before the first training job.**",
        "items": [
          "Default: the quick start signs you up for the hosted service and an API key.",
          "Own server: the [recommended Docker setup](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html) asks for at least 4 vCPUs, 8 GB of RAM and 50 GiB of free disk.",
          "Licences: the SDK is Apache-2.0, while the [self-hosting files](https://github.com/SwanHubX/self-hosted) use the Functional Source License with a later switch to Apache 2.0.",
          "Automatic capture: according to the README, logs, hardware details, Git repository information, Python packages and the run directory are recorded.",
          "Offline board: the lightweight local viewer is a legacy feature that is no longer developed."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "What Is SwanLab?",
        "content": [
          "**SwanLab is an observability tool for model training teams.** It compares runs, tracks hyperparameters and shares results in team workspaces.",
          "It accepts data imports from Weights & Biases, TensorBoard and MLflow."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Install the SDK, then choose where runs are stored.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "SDK",
            "Details": "`pip install swanlab`"
          },
          {
            "Item": "Self-hosted",
            "Details": "[Docker or Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "Item": "Hosted",
            "Details": "[swanlab.cn](https://swanlab.cn), free account plus team and enterprise plans"
          },
          {
            "Item": "Website",
            "Details": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "Item": "Source code",
            "Details": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "Review the current terms before sending confidential run data to the hosted service."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**From the project’s documentation; not tested here.**",
        "items": [
          "**Live charts:** line, media, 3D, heatmap and custom charts.",
          "**Comparison:** runs and their settings in one table.",
          "**Integrations:** more than 30 frameworks, as the README counts them.",
          "**Alerts:** notifications to e-mail and chat tools."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With the self-hosted edition, run data goes to a server you operate.** The hosted service stores and synchronises runs in the maker’s cloud.",
          "The company names a Beijing address on its [about page](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements by the maker. PromptQuorum has not inspected network traffic or audited the code."
          }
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
            "App": "[MLflow](/power-local-llm/mlflow-review)",
            "Platforms": "macOS, Windows, Linux, Docker",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Long-established open-source tracking and model registry"
          },
          {
            "App": "[Opik](/power-local-llm/opik-review)",
            "Platforms": "macOS, Windows, Linux, Docker",
            "Price / license": "Free and paid, Apache-2.0",
            "Key difference": "Tracing and evaluation for LLM applications"
          },
          {
            "App": "[Phoenix](/power-local-llm/phoenix-review)",
            "Platforms": "macOS, Windows, Linux, Docker",
            "Price / license": "Free, Elastic License 2.0",
            "Key difference": "Tracing and evaluation for LLM applications under a source-available licence"
          }
        ],
        "note": "Pick by the job you need done. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SwanLab free?",
            "a": "The SDK is, and the hosted service offers a free account alongside team and enterprise plans."
          },
          {
            "q": "Does it need an LLM?",
            "a": "No, it records whatever your training script logs."
          },
          {
            "q": "Is there English documentation?",
            "a": "Yes, the README and docs have English versions, although the project is mainly Chinese."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SwanLab suits people who fine-tune models and want run charts without building their own logging. Choose self-hosting if the data is sensitive, and budget for the server."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[MLflow](/power-local-llm/mlflow-review): Long-established open-source tracking and model registry",
          "[Opik](/power-local-llm/opik-review): Tracing and evaluation for LLM applications",
          "[Phoenix](/power-local-llm/phoenix-review): Tracing and evaluation for LLM applications under a source-available licence",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "SwanLab Review: Track Fine-Tuning Runs on Your Own Server",
      "description": "SwanLab tracks AI training runs from LLaMA Factory, MS-Swift, Unsloth and more, as a hosted service or a self-hosted Community Edition you run.",
      "url": "https://www.promptquorum.com/power-local-llm/swanlab-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who train or fine-tune models."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "SwanLab"
        },
        {
          "@type": "Thing",
          "name": "Experiment tracking"
        },
        {
          "@type": "Thing",
          "name": "LLM fine-tuning"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        },
        {
          "@type": "Thing",
          "name": "Machine learning"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/swanlab-review"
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
          "name": "SwanLab Review",
          "item": "https://www.promptquorum.com/power-local-llm/swanlab-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-de.webp",
    "title": "SwanLab im Überblick: Fine-Tuning-Läufe auf eigenem Server",
    "seoTitle": "SwanLab: Fine-Tuning-Läufe auf eigenem Server verfolgen",
    "intro": "SwanLab ist ein Trainings-Tracker mit einem Python-SDK unter Apache-2.0 von Emotion Machine (Beijing) Technology. Die neueste stabile Version ist [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8) vom 31. Dezember 2026, der Code wurde am 1. Januar 2027 aktualisiert; 0.11 liegt als Release Candidate vor. Grundlage: das [Repository](https://github.com/SwanHubX/SwanLab) und die Projektdokumentation, gelesen am 2. Januar 2027; PromptQuorum hat nichts installiert oder getestet.",
    "metaDescription": "SwanLab verfolgt KI-Trainingsläufe aus LLaMA Factory, MS-Swift, Unsloth und mehr, als gehosteter Dienst oder als selbst betriebene Community Edition.",
    "twitterDescription": "SwanLab: Trainingsläufe verfolgen, in der Cloud oder selbst gehostet. SDK unter Apache-2.0.",
    "audience": "Für alle, die Modelle trainieren oder feinabstimmen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SwanLab im Überblick",
    "targetKeywords": [
      "SwanLab im Überblick",
      "swanlab deutsch",
      "swanlab selbst hosten",
      "experiment tracking fine tuning",
      "swanlab vs mlflow",
      "llama factory logging",
      "swanlab offline",
      "swanlab docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLab protokolliert Ihre Trainingsmetriken und zeigt sie schon während des Laufs als Diagramm.** **Wenige Codezeilen oder eine Framework-Anbindung genügen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Geht SwanLab ohne Cloud?",
        "answer": "Ja, es gibt eine selbst gehostete Community Edition für eigene oder abgeschottete Umgebungen.",
        "bullets": [
          "Das SDK installiert `pip install swanlab` (ab Python 3.9).",
          "Anbindungen gibt es unter anderem für LLaMA Factory, MS-Swift, Unsloth und MLX-LM.",
          "Erfasst GPU-, CPU- und Speicherdaten von NVIDIA, AMD, Ascend und weiteren Chips."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von SwanLab",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist SwanLab?",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "SwanLab ist ein Experiment-Tracker für das Modelltraining."
          },
          {
            "type": "plain-terms",
            "text": "Er stellt die Werte jedes Trainingsversuchs nebeneinander, damit Sie sehen, welche Einstellungen wirkten."
          }
        ],
        "items": [
          "Erfasst: Loss und weitere Metriken, Einstellungen, Logs und Medien.",
          "Betrieb: Cloud des Anbieters oder eigener Server.",
          "Rolle: Er beobachtet das Training und trainiert oder betreibt selbst keine Modelle."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht auf offiziellen Quellen, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von SwanLab",
        "content": "**Legen Sie vor dem ersten Training fest, wo die Daten liegen sollen.**",
        "items": [
          "Standard: Der Schnellstart führt zum gehosteten Dienst mit Konto und API-Schlüssel.",
          "Eigener Server: Die [empfohlene Docker-Installation](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html) verlangt mindestens 4 vCPUs, 8 GB RAM und 50 GiB freien Speicher.",
          "Lizenzen: Das SDK steht unter Apache-2.0, die [Dateien zum Selbsthosten](https://github.com/SwanHubX/self-hosted) unter der Functional Source License mit späterem Wechsel zu Apache 2.0.",
          "Automatische Erfassung: Laut README werden Logs, Hardwaredaten, Git-Repository-Angaben, Python-Pakete und das Arbeitsverzeichnis aufgezeichnet.",
          "Offline-Board: Der leichte lokale Betrachter ist eine Altfunktion, die nicht mehr weiterentwickelt wird."
        ],
        "note": "Stand: 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "Was ist SwanLab?",
        "content": [
          "**SwanLab ist ein Beobachtungswerkzeug für Trainingsteams.** Es vergleicht Läufe, verfolgt Hyperparameter und teilt Ergebnisse in Team-Arbeitsbereichen.",
          "Daten aus Weights & Biases, TensorBoard und MLflow lassen sich importieren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": "**SDK installieren, dann den Speicherort wählen.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "SDK",
            "Details": "`pip install swanlab`"
          },
          {
            "Punkt": "Selbst gehostet",
            "Details": "[Docker oder Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "Punkt": "Gehostet",
            "Details": "[swanlab.cn](https://swanlab.cn), Gratiskonto sowie Team- und Enterprise-Tarife"
          },
          {
            "Punkt": "Website",
            "Details": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "Prüfen Sie vor dem Hochladen vertraulicher Daten die aktuellen Bedingungen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Angaben aus der Projektdokumentation; hier nicht getestet.**",
        "items": [
          "**Live-Diagramme:** Linien, Medien, 3D, Heatmaps und eigene Diagramme.",
          "**Vergleich:** Läufe und Einstellungen in einer Tabelle.",
          "**Anbindungen:** laut README mehr als 30 Frameworks.",
          "**Benachrichtigungen:** per E-Mail und Chat-Werkzeugen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Bei der selbst gehosteten Edition landen die Daten auf Ihrem Server.** Der gehostete Dienst speichert und synchronisiert Läufe in der Cloud des Anbieters.",
          "Das Unternehmen nennt auf seiner [Über-uns-Seite](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html) eine Adresse in Peking."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat weder Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[MLflow](/de/power-local-llm/mlflow-review)",
            "Plattformen": "macOS, Windows, Linux, Docker",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Unterschied": "Etabliertes Open-Source-Tracking mit Modellregister"
          },
          {
            "App": "[Opik](/de/power-local-llm/opik-review)",
            "Plattformen": "macOS, Windows, Linux, Docker",
            "Preis / Lizenz": "Kostenlos und kostenpflichtig, Apache-2.0",
            "Unterschied": "Tracing und Evaluation für LLM-Anwendungen"
          },
          {
            "App": "[Phoenix](/de/power-local-llm/phoenix-review)",
            "Plattformen": "macOS, Windows, Linux, Docker",
            "Preis / Lizenz": "Kostenlos, Elastic License 2.0",
            "Unterschied": "Tracing und Evaluation für LLM-Anwendungen unter quelloffener Lizenz mit Einschränkungen"
          }
        ],
        "note": "Wählen Sie nach Ihrer Aufgabe. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SwanLab kostenlos?",
            "a": "Das SDK ja; der gehostete Dienst bietet ein Gratiskonto neben Team- und Enterprise-Tarifen."
          },
          {
            "q": "Braucht es ein LLM?",
            "a": "Nein, es zeichnet auf, was Ihr Trainingsskript protokolliert."
          },
          {
            "q": "Gibt es englische Doku?",
            "a": "Ja, README und Doku haben englische Fassungen; das Projekt ist überwiegend chinesisch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "SwanLab passt zu allen, die Modelle feinabstimmen und Laufdiagramme ohne eigenes Logging wollen. Bei sensiblen Daten selbst hosten und den Server einplanen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[MLflow](/de/power-local-llm/mlflow-review): Etabliertes Open-Source-Tracking mit Modellregister",
          "[Opik](/de/power-local-llm/opik-review): Tracing und Evaluation für LLM-Anwendungen",
          "[Phoenix](/de/power-local-llm/phoenix-review): Tracing und Evaluation für LLM-Anwendungen unter quelloffener Lizenz mit Einschränkungen",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-fr.webp",
    "title": "Avis SwanLab : suivre ses fine-tunings sur son serveur",
    "seoTitle": "Avis SwanLab : suivre ses fine-tunings chez vous",
    "intro": "SwanLab est un outil de suivi d’entraînement avec un SDK Python sous Apache-2.0, édité par Emotion Machine (Beijing) Technology. La dernière version stable est la [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8) du 31 décembre 2026, le code a été mis à jour le 1er janvier 2027 ; la 0.11 est en préversion. Cet avis repose sur le [dépôt](https://github.com/SwanHubX/SwanLab) et la documentation du projet, lus le 2 janvier 2027 ; PromptQuorum n’a rien installé ni testé.",
    "metaDescription": "SwanLab suit les entraînements IA de LLaMA Factory, MS-Swift, Unsloth et d’autres, en service hébergé ou en édition communautaire auto-hébergée.",
    "twitterDescription": "SwanLab : suivre les entraînements, dans le cloud ou chez soi. SDK Apache-2.0.",
    "audience": "Pour qui entraîne ou affine des modèles.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis SwanLab",
    "targetKeywords": [
      "Avis SwanLab",
      "swanlab français",
      "swanlab auto-hébergé",
      "suivi expériences fine-tuning",
      "swanlab vs mlflow",
      "journalisation llama factory",
      "swanlab hors ligne",
      "swanlab docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLab enregistre vos métriques d’entraînement et les trace pendant l’exécution.** **Quelques lignes de code ou une intégration suffisent.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on utiliser SwanLab sans le cloud ?",
        "answer": "Oui, une édition communautaire auto-hébergée fonctionne chez vous ou en environnement isolé.",
        "bullets": [
          "Le SDK s’installe avec `pip install swanlab` (Python 3.9 ou plus).",
          "Intégrations avec LLaMA Factory, MS-Swift, Unsloth et MLX-LM, entre autres.",
          "Relève GPU, CPU et mémoire sur NVIDIA, AMD, Ascend et d’autres puces."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer SwanLab",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que SwanLab ?",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
            "text": "SwanLab est un outil de suivi d’expériences pour l’entraînement de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Il met côte à côte les chiffres de chaque essai pour voir quels réglages ont marché."
          }
        ],
        "items": [
          "Enregistre : perte et autres métriques, réglages, journaux et médias.",
          "Hébergement : cloud de l’éditeur ou votre serveur.",
          "Rôle : il observe l’entraînement, sans entraîner ni exécuter de modèles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après des sources officielles lues le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer SwanLab",
        "content": "**Décidez où iront les données avant le premier entraînement.**",
        "items": [
          "Par défaut : le démarrage rapide passe par le service hébergé avec compte et clé API.",
          "Serveur propre : l’[installation Docker recommandée](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html) demande au moins 4 vCPU, 8 Go de RAM et 50 Gio libres.",
          "Licences : le SDK est sous Apache-2.0, les [fichiers d’auto-hébergement](https://github.com/SwanHubX/self-hosted) sous Functional Source License avec passage ultérieur à Apache 2.0.",
          "Capture automatique : selon le README, journaux, matériel, dépôt Git, paquets Python et dossier d’exécution sont enregistrés.",
          "Tableau hors ligne : la visionneuse locale légère est une fonction ancienne qui n’évolue plus."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "Qu’est-ce que SwanLab ?",
        "content": [
          "**SwanLab est un outil d’observabilité pour les équipes d’entraînement.** Il compare les runs, suit les hyperparamètres et partage les résultats en espaces d’équipe.",
          "Il importe des données de Weights & Biases, TensorBoard et MLflow."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": "**Installez le SDK, puis choisissez où stocker les runs.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "SDK",
            "Détails": "`pip install swanlab`"
          },
          {
            "Élément": "Auto-hébergé",
            "Détails": "[Docker ou Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "Élément": "Hébergé",
            "Détails": "[swanlab.cn](https://swanlab.cn), compte gratuit et offres équipe et entreprise"
          },
          {
            "Élément": "Site web",
            "Détails": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "Élément": "Code source",
            "Détails": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "Vérifiez les conditions en vigueur avant d’y envoyer des données confidentielles."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**D’après la documentation ; non testé ici.**",
        "items": [
          "**Courbes en direct :** lignes, médias, 3D, cartes de chaleur et graphiques personnalisés.",
          "**Comparaison :** runs et réglages dans un tableau.",
          "**Intégrations :** plus de 30 frameworks selon le README.",
          "**Alertes :** par e-mail et messageries."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec l’édition auto-hébergée, les données vont sur votre serveur.** Le service hébergé stocke et synchronise les runs dans le cloud de l’éditeur.",
          "La société indique une adresse à Pékin sur sa [page de présentation](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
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
            "Application": "[MLflow](/fr/power-local-llm/mlflow-review)",
            "Plateformes": "macOS, Windows, Linux, Docker",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence clé": "Suivi open source établi avec registre de modèles"
          },
          {
            "Application": "[Opik](/fr/power-local-llm/opik-review)",
            "Plateformes": "macOS, Windows, Linux, Docker",
            "Prix / licence": "Gratuit et payant, Apache-2.0",
            "Différence clé": "Traçage et évaluation d’applications LLM"
          },
          {
            "Application": "[Phoenix](/fr/power-local-llm/phoenix-review)",
            "Plateformes": "macOS, Windows, Linux, Docker",
            "Prix / licence": "Gratuit, Elastic License 2.0",
            "Différence clé": "Traçage et évaluation LLM sous licence à code disponible"
          }
        ],
        "note": "Choisissez selon votre besoin. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SwanLab est-il gratuit ?",
            "a": "Le SDK oui ; le service hébergé propose un compte gratuit à côté d’offres équipe et entreprise."
          },
          {
            "q": "Faut-il un LLM ?",
            "a": "Non, il enregistre ce que votre script d’entraînement journalise."
          },
          {
            "q": "Existe-t-il une documentation en anglais ?",
            "a": "Oui, README et docs ont des versions anglaises, le projet étant surtout chinois."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SwanLab convient à qui affine des modèles et veut des courbes sans écrire sa journalisation. Pour des données sensibles, auto-hébergez et prévoyez le serveur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[MLflow](/fr/power-local-llm/mlflow-review): Suivi open source établi avec registre de modèles",
          "[Opik](/fr/power-local-llm/opik-review): Traçage et évaluation d’applications LLM",
          "[Phoenix](/fr/power-local-llm/phoenix-review): Traçage et évaluation LLM sous licence à code disponible",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-es.webp",
    "title": "Reseña de SwanLab: sigue tus ajustes finos en tu servidor",
    "seoTitle": "Reseña de SwanLab: sigue tu fine-tuning tú mismo",
    "intro": "SwanLab es un registrador de entrenamientos con un SDK de Python bajo Apache-2.0, de Emotion Machine (Beijing) Technology. La última versión estable es la [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8), del 31 de diciembre de 2026, y el código se actualizó el 1 de enero de 2027; la 0.11 está en versión candidata. Esta reseña se basa en el [repositorio](https://github.com/SwanHubX/SwanLab) y la documentación del proyecto, leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "SwanLab registra entrenamientos de IA de LLaMA Factory, MS-Swift, Unsloth y otros, como servicio alojado o como edición comunitaria autoalojada.",
    "twitterDescription": "SwanLab: sigue tus entrenamientos, en la nube o en tu servidor. SDK Apache-2.0.",
    "audience": "Quien entrena o ajusta modelos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de SwanLab",
    "targetKeywords": [
      "Reseña de SwanLab",
      "swanlab español",
      "swanlab autoalojado",
      "seguimiento experimentos fine tuning",
      "swanlab vs mlflow",
      "registro llama factory",
      "swanlab sin conexión",
      "swanlab docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLab registra las métricas de tu entrenamiento y las dibuja mientras corre.** **Bastan unas líneas de código o una integración.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar SwanLab sin la nube?",
        "answer": "Sí, hay una edición comunitaria autoalojada que funciona en tu entorno o sin conexión.",
        "bullets": [
          "El SDK se instala con `pip install swanlab` (Python 3.9 o superior).",
          "Se integra con LLaMA Factory, MS-Swift, Unsloth y MLX-LM, entre otros.",
          "Recoge datos de GPU, CPU y memoria en NVIDIA, AMD, Ascend y otros chips."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar SwanLab",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es SwanLab?",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "SwanLab es un registrador de experimentos para entrenar modelos."
          },
          {
            "type": "plain-terms",
            "text": "Coloca juntos los números de cada intento para ver qué ajustes funcionaron."
          }
        ],
        "items": [
          "Registra: pérdida y otras métricas, ajustes, logs y medios.",
          "Alojamiento: la nube del desarrollador o tu servidor.",
          "Papel: observa el entrenamiento; no entrena ni ejecuta modelos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes oficiales leídas el 2 de enero de 2027. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar SwanLab",
        "content": "**Decide dónde vivirán los datos antes del primer entrenamiento.**",
        "items": [
          "Por defecto: el inicio rápido usa el servicio alojado con cuenta y clave de API.",
          "Servidor propio: la [instalación Docker recomendada](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html) pide al menos 4 vCPU, 8 GB de RAM y 50 GiB libres.",
          "Licencias: el SDK es Apache-2.0 y los [archivos de autoalojamiento](https://github.com/SwanHubX/self-hosted) usan la Functional Source License, que pasará a Apache 2.0.",
          "Captura automática: según el README se guardan logs, hardware, datos del repositorio Git, paquetes de Python y la carpeta de ejecución.",
          "Panel sin conexión: el visor local ligero es una función antigua que ya no se desarrolla."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "¿Qué es SwanLab?",
        "content": [
          "**SwanLab es una herramienta de observabilidad para equipos de entrenamiento.** Compara ejecuciones, sigue hiperparámetros y comparte resultados en espacios de equipo.",
          "Importa datos de Weights & Biases, TensorBoard y MLflow."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Instala el SDK y elige dónde guardar las ejecuciones.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "SDK",
            "Detalles": "`pip install swanlab`"
          },
          {
            "Elemento": "Autoalojado",
            "Detalles": "[Docker o Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "Elemento": "Alojado",
            "Detalles": "[swanlab.cn](https://swanlab.cn), cuenta gratuita y planes de equipo y empresa"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "Revisa las condiciones vigentes antes de enviar datos confidenciales."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Según la documentación del proyecto; no probado aquí.**",
        "items": [
          "**Gráficas en directo:** líneas, medios, 3D, mapas de calor y gráficos propios.",
          "**Comparación:** ejecuciones y ajustes en una tabla.",
          "**Integraciones:** más de 30 frameworks según el README.",
          "**Avisos:** por correo y herramientas de chat."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con la edición autoalojada, los datos van a tu servidor.** El servicio alojado guarda y sincroniza las ejecuciones en la nube del desarrollador.",
          "La empresa indica una dirección en Pekín en su [página corporativa](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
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
            "App": "[MLflow](/es/power-local-llm/mlflow-review)",
            "Plataformas": "macOS, Windows, Linux, Docker",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "Seguimiento de código abierto consolidado con registro de modelos"
          },
          {
            "App": "[Opik](/es/power-local-llm/opik-review)",
            "Plataformas": "macOS, Windows, Linux, Docker",
            "Precio / licencia": "Gratis y de pago, Apache-2.0",
            "Diferencia clave": "Trazas y evaluación de aplicaciones LLM"
          },
          {
            "App": "[Phoenix](/es/power-local-llm/phoenix-review)",
            "Plataformas": "macOS, Windows, Linux, Docker",
            "Precio / licencia": "Gratis, Elastic License 2.0",
            "Diferencia clave": "Trazas y evaluación LLM con licencia de código disponible"
          }
        ],
        "note": "Elige según la tarea. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SwanLab es gratis?",
            "a": "El SDK sí; el servicio alojado ofrece cuenta gratuita junto a planes de equipo y empresa."
          },
          {
            "q": "¿Necesita un LLM?",
            "a": "No, registra lo que anote tu script de entrenamiento."
          },
          {
            "q": "¿Hay documentación en inglés?",
            "a": "Sí, el README y la documentación tienen versión inglesa, aunque el proyecto es sobre todo chino."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "SwanLab encaja con quien ajusta modelos y quiere gráficas sin montar su propio registro. Si los datos son sensibles, autoalójalo y cuenta el servidor."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[MLflow](/es/power-local-llm/mlflow-review): Seguimiento de código abierto consolidado con registro de modelos",
          "[Opik](/es/power-local-llm/opik-review): Trazas y evaluación de aplicaciones LLM",
          "[Phoenix](/es/power-local-llm/phoenix-review): Trazas y evaluación LLM con licencia de código disponible",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-pt.webp",
    "title": "Análise do SwanLab: acompanhe fine-tuning no seu servidor",
    "seoTitle": "Análise do SwanLab: acompanhe seu fine-tuning local",
    "intro": "O SwanLab é um registrador de treinamentos com SDK em Python sob Apache-2.0, da Emotion Machine (Beijing) Technology. A versão estável mais recente é a [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8), de 31 de dezembro de 2026, e o código foi atualizado em 1º de janeiro de 2027; a 0.11 está em versão candidata. Esta análise se baseia em o [repositório](https://github.com/SwanHubX/SwanLab) e a documentação do projeto, lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou.",
    "metaDescription": "O SwanLab registra treinamentos de IA do LLaMA Factory, MS-Swift, Unsloth e outros, como serviço hospedado ou edição comunitária no seu servidor.",
    "twitterDescription": "SwanLab: acompanhe treinamentos, na nuvem ou no seu servidor. SDK Apache-2.0.",
    "audience": "Quem treina ou ajusta modelos.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do SwanLab",
    "targetKeywords": [
      "Análise do SwanLab",
      "swanlab português",
      "swanlab auto-hospedado",
      "rastreamento de experimentos fine tuning",
      "swanlab vs mlflow",
      "log llama factory",
      "swanlab offline",
      "swanlab docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O SwanLab registra as métricas do seu treino e as desenha enquanto ele roda.** **Bastam poucas linhas de código ou uma integração.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar o SwanLab sem a nuvem?",
        "answer": "Sim, há uma edição comunitária auto-hospedada que roda no seu ambiente ou offline.",
        "bullets": [
          "O SDK se instala com `pip install swanlab` (Python 3.9 ou mais recente).",
          "Integra-se com LLaMA Factory, MS-Swift, Unsloth e MLX-LM, entre outros.",
          "Coleta dados de GPU, CPU e memória em NVIDIA, AMD, Ascend e outros chips."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o SwanLab",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o SwanLab?",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
            "text": "O SwanLab é um rastreador de experimentos para treino de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Ele coloca lado a lado os números de cada tentativa para mostrar quais ajustes funcionaram."
          }
        ],
        "items": [
          "Registra: perda e outras métricas, configurações, logs e mídias.",
          "Hospedagem: nuvem do desenvolvedor ou seu servidor.",
          "Papel: observa o treino; não treina nem executa modelos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base em fontes oficiais lidas em 2 de janeiro de 2027. Nada foi instalado nem medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o SwanLab",
        "content": "**Decida onde os dados vão ficar antes do primeiro treino.**",
        "items": [
          "Padrão: o início rápido usa o serviço hospedado com conta e chave de API.",
          "Servidor próprio: a [instalação Docker recomendada](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html) pede no mínimo 4 vCPUs, 8 GB de RAM e 50 GiB livres.",
          "Licenças: o SDK é Apache-2.0 e os [arquivos de auto-hospedagem](https://github.com/SwanHubX/self-hosted) usam a Functional Source License, com mudança posterior para Apache 2.0.",
          "Captura automática: segundo o README, são gravados logs, hardware, dados do repositório Git, pacotes Python e a pasta de execução.",
          "Painel offline: o visualizador local leve é um recurso antigo que não é mais desenvolvido."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "O que é o SwanLab?",
        "content": [
          "**O SwanLab é uma ferramenta de observabilidade para equipes de treino.** Compara execuções, acompanha hiperparâmetros e compartilha resultados em espaços de equipe.",
          "Ele importa dados do Weights & Biases, TensorBoard e MLflow."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Instale o SDK e escolha onde guardar as execuções.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "SDK",
            "Detalhes": "`pip install swanlab`"
          },
          {
            "Item": "Auto-hospedado",
            "Detalhes": "[Docker ou Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "Item": "Hospedado",
            "Detalhes": "[swanlab.cn](https://swanlab.cn), conta gratuita e planos para equipes e empresas"
          },
          {
            "Item": "Site",
            "Detalhes": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "Confira os termos atuais antes de enviar dados confidenciais."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Segundo a documentação do projeto; não testado aqui.**",
        "items": [
          "**Gráficos ao vivo:** linhas, mídias, 3D, mapas de calor e gráficos próprios.",
          "**Comparação:** execuções e ajustes em uma tabela.",
          "**Integrações:** mais de 30 frameworks, segundo o README.",
          "**Alertas:** por e-mail e ferramentas de chat."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Na edição auto-hospedada, os dados vão para o seu servidor.** O serviço hospedado armazena e sincroniza execuções na nuvem do desenvolvedor.",
          "A empresa informa um endereço em Pequim na sua [página institucional](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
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
            "App": "[MLflow](/pt/power-local-llm/mlflow-review)",
            "Plataformas": "macOS, Windows, Linux, Docker",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença principal": "Rastreamento de código aberto consolidado com registro de modelos"
          },
          {
            "App": "[Opik](/pt/power-local-llm/opik-review)",
            "Plataformas": "macOS, Windows, Linux, Docker",
            "Preço / licença": "Grátis e pago, Apache-2.0",
            "Diferença principal": "Traces e avaliação de aplicações com LLM"
          },
          {
            "App": "[Phoenix](/pt/power-local-llm/phoenix-review)",
            "Plataformas": "macOS, Windows, Linux, Docker",
            "Preço / licença": "Grátis, Elastic License 2.0",
            "Diferença principal": "Traces e avaliação de LLM sob licença de código disponível"
          }
        ],
        "note": "Escolha pela tarefa. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SwanLab é grátis?",
            "a": "O SDK sim; o serviço hospedado tem conta gratuita ao lado de planos para equipes e empresas."
          },
          {
            "q": "Precisa de um LLM?",
            "a": "Não, ele grava o que seu script de treino registrar."
          },
          {
            "q": "Há documentação em inglês?",
            "a": "Sim, README e documentação têm versão em inglês, embora o projeto seja sobretudo chinês."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O SwanLab serve para quem faz fine-tuning e quer gráficos sem montar o próprio log. Com dados sensíveis, hospede você mesmo e preveja o servidor."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[MLflow](/pt/power-local-llm/mlflow-review): Rastreamento de código aberto consolidado com registro de modelos",
          "[Opik](/pt/power-local-llm/opik-review): Traces e avaliação de aplicações com LLM",
          "[Phoenix](/pt/power-local-llm/phoenix-review): Traces e avaliação de LLM sob licença de código disponível",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-ja.webp",
    "title": "SwanLabレビュー：自分のサーバーで学習実行を記録",
    "seoTitle": "SwanLabレビュー：学習記録を自前サーバーで",
    "intro": "SwanLabは、Emotion Machine (Beijing) TechnologyによるApache-2.0のPython SDKを持つ学習記録ツールです。最新の安定版は2026年12月31日の[0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)で、コードは2027年1月1日に更新されました。0.11はリリース候補段階です。本記事は[リポジトリ](https://github.com/SwanHubX/SwanLab)とプロジェクトの文書（2027年1月2日確認）に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "SwanLabはLLaMA FactoryやMS-Swift、Unslothなどの学習実行を記録するツール。クラウド版と自前サーバー向けコミュニティ版があります。",
    "twitterDescription": "SwanLab：学習実行をクラウドでも自前でも記録。SDKはApache-2.0。",
    "audience": "モデルの学習やファインチューニングをする方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SwanLabレビュー",
    "targetKeywords": [
      "SwanLabレビュー",
      "SwanLab",
      "SwanLab セルフホスト",
      "実験管理 ファインチューニング",
      "SwanLab MLflow 比較",
      "LLaMA Factory ログ",
      "SwanLab オフライン",
      "SwanLab Docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLabは学習の指標を記録し、実行中にグラフで表示します。****数行のコードかフレームワーク連携で使えます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "クラウドなしで使えますか。",
        "answer": "使えます。自分の環境やオフラインで動かせるコミュニティ版があります。",
        "bullets": [
          "SDKは`pip install swanlab`で導入します（Python 3.9以降）。",
          "LLaMA Factory、MS-Swift、Unsloth、MLX-LMなどと連携します。",
          "NVIDIA、AMD、Ascendなどの GPU、CPU、メモリ情報を記録します。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "SwanLabを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "SwanLabとは",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
            "text": "SwanLabはモデル学習の実験管理ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "学習の試行ごとの数値を並べ、どの設定が効いたかを確かめられます。"
          }
        ],
        "items": [
          "記録：損失などの指標、設定、ログ、メディア。",
          "運用：開発元のクラウドか自分のサーバー。",
          "役割：学習を観察するツールで、学習や推論は行いません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に読んだ公式情報に基づきます。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SwanLabを入れる前に",
        "content": "**最初の学習の前に、データの保存先を決めてください。**",
        "items": [
          "標準：クイックスタートはホスト版を使い、アカウントとAPIキーが必要です。",
          "自前サーバー：[推奨のDocker構成](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)は4 vCPU、8 GBのRAM、50 GiBの空き容量以上が条件です。",
          "ライセンス：SDKはApache-2.0、[自前運用のファイル群](https://github.com/SwanHubX/self-hosted)はFunctional Source License（後にApache 2.0へ移行）です。",
          "自動記録：READMEによると、ログ、ハードウェア情報、Gitリポジトリ情報、Pythonパッケージ、実行フォルダーが記録されます。",
          "オフライン画面：軽量なローカル閲覧機能は旧機能で、開発は進んでいません。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "SwanLabとは",
        "content": [
          "**学習チーム向けのオブザーバビリティツールです。**実行の比較、ハイパーパラメーターの記録、チーム用ワークスペースでの共有ができます。",
          "Weights & Biases、TensorBoard、MLflowからの取り込みに対応します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**SDKを入れて、記録の保存先を選びます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "SDK",
            "内容": "`pip install swanlab`"
          },
          {
            "項目": "自前運用",
            "内容": "[DockerまたはKubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "項目": "ホスト版",
            "内容": "[swanlab.cn](https://swanlab.cn)、無料アカウントとチーム・企業向けプラン"
          },
          {
            "項目": "公式サイト",
            "内容": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "項目": "ソースコード",
            "内容": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "機密の学習データを送る前に、最新の利用条件を確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**プロジェクトの文書に基づきます。当サイトでは試していません。**",
        "items": [
          "**ライブグラフ：**折れ線、メディア、3D、ヒートマップ、独自グラフ。",
          "**比較：**実行と設定を一つの表に並べます。",
          "**連携：**READMEによると30以上のフレームワーク。",
          "**通知：**メールやチャットツールへ送れます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**コミュニティ版では、データは自分で運用するサーバーに保存されます。**ホスト版は開発元のクラウドに保存・同期します。",
          "同社は[会社紹介ページ](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)で北京の所在地を示しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[MLflow](/ja/power-local-llm/mlflow-review)",
            "対応環境": "macOS, Windows, Linux, Docker",
            "価格 / ライセンス": "無料、Apache-2.0",
            "主な違い": "実績のあるオープンソースの実験管理とモデル登録"
          },
          {
            "アプリ": "[Opik](/ja/power-local-llm/opik-review)",
            "対応環境": "macOS, Windows, Linux, Docker",
            "価格 / ライセンス": "無料と有料、Apache-2.0",
            "主な違い": "LLMアプリのトレースと評価"
          },
          {
            "アプリ": "[Phoenix](/ja/power-local-llm/phoenix-review)",
            "対応環境": "macOS, Windows, Linux, Docker",
            "価格 / ライセンス": "無料、Elastic License 2.0",
            "主な違い": "ソース公開型ライセンスのLLMトレースと評価"
          }
        ],
        "note": "用途に合わせて選んでください。これらを比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか。",
            "a": "SDKは無料です。ホスト版には無料アカウントとチーム・企業向けプランがあります。"
          },
          {
            "q": "LLMは必要ですか。",
            "a": "不要です。学習スクリプトが出力した内容を記録します。"
          },
          {
            "q": "英語の文書はありますか。",
            "a": "あります。READMEと文書に英語版がありますが、中心は中国語です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "SwanLabは、記録の仕組みを自作せずに学習グラフを見たい方に向いています。データが機密なら自前で運用し、サーバー費用も見込んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[MLflow](/ja/power-local-llm/mlflow-review)：実績のあるオープンソースの実験管理とモデル登録",
          "[Opik](/ja/power-local-llm/opik-review)：LLMアプリのトレースと評価",
          "[Phoenix](/ja/power-local-llm/phoenix-review)：ソース公開型ライセンスのLLMトレースと評価",
          "[ローカルAIソフト一覧](/ja/directory)：全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-zh.webp",
    "title": "SwanLab 解读：在自己的服务器上追踪微调实验",
    "seoTitle": "SwanLab 解读：用自建服务器追踪大模型微调实验",
    "intro": "SwanLab 是情感机器（北京）科技推出的训练记录工具，Python SDK 采用 Apache-2.0。最新稳定版是 2026年12月31日的 [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)，代码更新于 2027年1月1日；0.11 处于候选版阶段。本文依据[代码仓库](https://github.com/SwanHubX/SwanLab)与项目文档（2027年1月2日查阅）；PromptQuorum 未安装或测试过。",
    "metaDescription": "SwanLab 可记录 LLaMA Factory、MS-Swift、Unsloth 等框架的训练实验，提供云端服务和可私有化部署的社区版，便于对比每次运行结果。",
    "twitterDescription": "SwanLab：云端或私有化追踪训练实验，SDK 为 Apache-2.0。",
    "audience": "训练或微调模型的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SwanLab 评测解读",
    "targetKeywords": [
      "SwanLab 评测解读",
      "SwanLab",
      "SwanLab 私有化部署",
      "大模型微调实验追踪",
      "SwanLab 对比 MLflow",
      "LLaMA Factory 日志",
      "SwanLab 离线",
      "SwanLab Docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLab 记录训练指标，并在运行过程中画成图表。****几行代码或一个框架集成就能接入。**",
    "quickAnswerTop": {
      "zh": {
        "question": "不用云端可以吗？",
        "answer": "可以，有可在自有或离线环境运行的私有化社区版。",
        "bullets": [
          "用 `pip install swanlab` 安装 SDK（需 Python 3.9 以上）。",
          "集成 LLaMA Factory、MS-Swift、Unsloth、MLX-LM 等。",
          "记录 NVIDIA、AMD、昇腾等芯片的 GPU、CPU 和内存数据。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 SwanLab 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "SwanLab 是什么？",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代方案",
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
            "text": "SwanLab 是模型训练的实验追踪工具。"
          },
          {
            "type": "plain-terms",
            "text": "它把每次训练的数值并排放在一起，方便看出哪组设置有效。"
          }
        ],
        "items": [
          "记录：损失等指标、超参数、日志和媒体。",
          "部署：厂商云端或自己的服务器。",
          "定位：只观测训练，本身不训练或运行模型。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的官方资料。未做安装或实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 SwanLab 之前",
        "content": "**首次训练前先决定实验数据存在哪里。**",
        "items": [
          "默认方式：快速开始使用云端服务，需要账号和 API 密钥。",
          "自建服务器：[推荐的 Docker 部署](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)要求至少 4 vCPU、8 GB 内存和 50 GiB 可用磁盘。",
          "许可证：SDK 为 Apache-2.0，[私有化部署文件](https://github.com/SwanHubX/self-hosted)采用 Functional Source License，之后转为 Apache 2.0。",
          "自动采集：README 称会记录日志、硬件信息、Git 仓库、Python 依赖和运行目录。",
          "离线看板：轻量本地看板是历史功能，已不再继续开发。"
        ],
        "note": "查阅于 2027年1月2日。"
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "SwanLab 是什么？",
        "content": [
          "**它是面向训练团队的可观测性工具。**可以对比实验、追踪超参数，并在团队空间共享结果。",
          "支持导入 Weights & Biases、TensorBoard 和 MLflow 的数据。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**先装 SDK，再决定实验存放位置。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "SDK",
            "详情": "`pip install swanlab`"
          },
          {
            "项目": "私有化部署",
            "详情": "[Docker 或 Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "项目": "云端",
            "详情": "[swanlab.cn](https://swanlab.cn)，提供免费账号及团队、企业版"
          },
          {
            "项目": "官网",
            "详情": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "项目": "源代码",
            "详情": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "向云端发送机密实验数据前请核对现行条款。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**来自项目文档，本站未测试。**",
        "items": [
          "**实时图表：**折线、媒体、3D、热力图和自定义图表。",
          "**对比：**在一张表里查看实验与参数。",
          "**集成：**README 称支持 30 多个框架。",
          "**通知：**可发送到邮件和聊天工具。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用私有化版本时，数据存放在你运营的服务器上。**云端服务在厂商云中存储和同步实验。",
          "公司在[关于我们页面](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)列出北京地址。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[MLflow](/zh/power-local-llm/mlflow-review)",
            "平台": "macOS, Windows, Linux, Docker",
            "价格 / 许可证": "免费、Apache-2.0",
            "主要区别": "成熟的开源实验追踪与模型注册工具"
          },
          {
            "应用": "[Opik](/zh/power-local-llm/opik-review)",
            "平台": "macOS, Windows, Linux, Docker",
            "价格 / 许可证": "免费与付费、Apache-2.0",
            "主要区别": "大模型应用的链路追踪与评测"
          },
          {
            "应用": "[Phoenix](/zh/power-local-llm/phoenix-review)",
            "平台": "macOS, Windows, Linux, Docker",
            "价格 / 许可证": "免费、Elastic License 2.0",
            "主要区别": "源码可见许可下的大模型追踪与评测"
          }
        ],
        "note": "请按实际任务选择。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "免费吗？",
            "a": "SDK 免费；云端提供免费账号，另有团队和企业版。"
          },
          {
            "q": "需要大模型吗？",
            "a": "不需要，它记录训练脚本写出的内容。"
          },
          {
            "q": "有英文文档吗？",
            "a": "有，README 和文档提供英文版，项目本身以中文为主。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "SwanLab 适合做微调、又不想自己搭日志系统的人。数据敏感就私有化部署，并把服务器成本算进去。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[MLflow](/zh/power-local-llm/mlflow-review)：成熟的开源实验追踪与模型注册工具",
          "[Opik](/zh/power-local-llm/opik-review)：大模型应用的链路追踪与评测",
          "[Phoenix](/zh/power-local-llm/phoenix-review)：源码可见许可下的大模型追踪与评测",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-ar.webp",
    "title": "مراجعة SwanLab: تتبع تشغيلات الضبط الدقيق على خادمك",
    "seoTitle": "مراجعة SwanLab: تتبّع تدريب نماذجك على خادمك الخاص",
    "intro": "SwanLab أداة لتتبع التدريب مع SDK بلغة Python برخصة Apache-2.0 من Emotion Machine (Beijing) Technology. أحدث إصدار مستقر هو [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8) بتاريخ 31 ديسمبر 2026، وحُدّثت الشيفرة في 1 يناير 2027، والإصدار 0.11 في مرحلة الترشيح. يستند هذا العرض إلى [المستودع](https://github.com/SwanHubX/SwanLab) ووثائق المشروع، وقد قُرئت في 2 يناير 2027؛ ولم تثبّته PromptQuorum أو تختبره.",
    "metaDescription": "يسجّل SwanLab تدريبات الذكاء الاصطناعي من LLaMA Factory وMS-Swift وUnsloth وغيرها، كخدمة مستضافة أو إصدار مجتمعي على خادمك.",
    "twitterDescription": "SwanLab: تتبّع التدريب في السحابة أو على خادمك. SDK برخصة Apache-2.0.",
    "audience": "من يدرّب النماذج أو يضبطها.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة SwanLab",
    "targetKeywords": [
      "مراجعة SwanLab",
      "SwanLab",
      "SwanLab استضافة ذاتية",
      "تتبع التجارب للضبط الدقيق",
      "SwanLab مقابل MLflow",
      "سجلات LLaMA Factory",
      "SwanLab دون اتصال",
      "SwanLab Docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يسجّل SwanLab مقاييس التدريب ويرسمها أثناء التشغيل.** **وتكفي بضعة أسطر برمجية أو تكامل جاهز.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن استخدام SwanLab دون السحابة؟",
        "answer": "نعم، يوجد إصدار مجتمعي ذاتي الاستضافة يعمل في بيئتك أو دون اتصال.",
        "bullets": [
          "يُثبَّت SDK بالأمر `pip install swanlab` (Python 3.9 فأحدث).",
          "يتكامل مع LLaMA Factory وMS-Swift وUnsloth وMLX-LM وغيرها.",
          "يسجل بيانات GPU وCPU والذاكرة على NVIDIA وAMD وAscend وغيرها."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت SwanLab",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو SwanLab؟",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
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
        "label": "قراءة ذات صلة",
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
            "text": "SwanLab أداة لتتبع تجارب تدريب النماذج."
          },
          {
            "type": "plain-terms",
            "text": "يضع أرقام كل محاولة تدريب جنبًا إلى جنب لترى أي الإعدادات نجحت."
          }
        ],
        "items": [
          "يسجل: الخسارة ومقاييس أخرى والإعدادات والسجلات والوسائط.",
          "الاستضافة: سحابة المطوِّر أو خادمك.",
          "دوره: يراقب التدريب ولا يدرّب النماذج أو يشغّلها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مصادر رسمية قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس أي شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت SwanLab",
        "content": "**قرر أين تُحفظ البيانات قبل أول تدريب.**",
        "items": [
          "الافتراضي: البدء السريع يستخدم الخدمة المستضافة بحساب ومفتاح API.",
          "خادمك: يطلب [إعداد Docker الموصى به](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html) 4 vCPU و8 GB من RAM و50 GiB مساحة حرة على الأقل.",
          "التراخيص: SDK برخصة Apache-2.0، أما [ملفات الاستضافة الذاتية](https://github.com/SwanHubX/self-hosted) فبرخصة Functional Source License التي تتحول لاحقًا إلى Apache 2.0.",
          "التقاط تلقائي: يذكر README أن السجلات والعتاد ومعلومات مستودع Git وحزم Python ومجلد التشغيل تُسجَّل.",
          "اللوحة دون اتصال: العارض المحلي الخفيف ميزة قديمة لم تعد تُطوَّر."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "ما هو SwanLab؟",
        "content": [
          "**هو أداة مراقبة لفرق تدريب النماذج.** يقارن التشغيلات ويتتبع المعاملات ويشارك النتائج في مساحات للفريق.",
          "ويستورد البيانات من Weights & Biases وTensorBoard وMLflow."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**ثبّت SDK ثم اختر مكان حفظ التشغيلات.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "SDK",
            "التفاصيل": "`pip install swanlab`"
          },
          {
            "البند": "استضافة ذاتية",
            "التفاصيل": "[Docker أو Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "البند": "مستضاف",
            "التفاصيل": "[swanlab.cn](https://swanlab.cn): حساب مجاني وخطط للفرق والشركات"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "راجع الشروط الحالية قبل إرسال بيانات سرية إلى الخدمة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**من وثائق المشروع، ولم نختبرها.**",
        "items": [
          "**رسوم حية:** خطوط ووسائط وثلاثي الأبعاد وخرائط حرارية ورسوم مخصصة.",
          "**المقارنة:** التشغيلات وإعداداتها في جدول واحد.",
          "**التكاملات:** أكثر من 30 إطارًا حسب README.",
          "**التنبيهات:** بالبريد وأدوات المحادثة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**في الإصدار ذاتي الاستضافة تذهب البيانات إلى خادم تديره أنت.** أما الخدمة المستضافة فتخزن التشغيلات وتزامنها في سحابة المطوِّر.",
          "تذكر الشركة عنوانًا في بكين على [صفحة التعريف](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوِّرة. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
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
            "التطبيق": "[MLflow](/ar/power-local-llm/mlflow-review)",
            "المنصات": "macOS, Windows, Linux, Docker",
            "السعر / الترخيص": "مجاني, Apache-2.0",
            "الفرق الأساسي": "أداة تتبع مفتوحة المصدر راسخة مع سجل للنماذج"
          },
          {
            "التطبيق": "[Opik](/ar/power-local-llm/opik-review)",
            "المنصات": "macOS, Windows, Linux, Docker",
            "السعر / الترخيص": "مجاني ومدفوع, Apache-2.0",
            "الفرق الأساسي": "تتبع وتقييم تطبيقات LLM"
          },
          {
            "التطبيق": "[Phoenix](/ar/power-local-llm/phoenix-review)",
            "المنصات": "macOS, Windows, Linux, Docker",
            "السعر / الترخيص": "مجاني, Elastic License 2.0",
            "الفرق الأساسي": "تتبع وتقييم LLM برخصة مصدر متاح"
          }
        ],
        "note": "اختر حسب المهمة المطلوبة. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SwanLab مجاني؟",
            "a": "SDK مجاني، وتقدم الخدمة المستضافة حسابًا مجانيًا وخططًا للفرق والشركات."
          },
          {
            "q": "هل يحتاج نموذج LLM؟",
            "a": "لا، يسجل ما يكتبه سكربت التدريب."
          },
          {
            "q": "هل توجد وثائق إنجليزية؟",
            "a": "نعم، لـ README والوثائق نسخ إنجليزية، والمشروع صيني في الأساس."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب SwanLab من يضبط النماذج ويريد رسومًا دون بناء نظام تسجيل خاص. استضفه بنفسك إن كانت البيانات حساسة واحسب تكلفة الخادم."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[MLflow](/ar/power-local-llm/mlflow-review): أداة تتبع مفتوحة المصدر راسخة مع سجل للنماذج",
          "[Opik](/ar/power-local-llm/opik-review): تتبع وتقييم تطبيقات LLM",
          "[Phoenix](/ar/power-local-llm/phoenix-review): تتبع وتقييم LLM برخصة مصدر متاح",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "originalSource": "https://swanlab.cn",
    "nugget": {
      "angle": "tracks fine-tuning runs from LLaMA Factory, MS-Swift, Unsloth and MLX-LM on a self-hosted dashboard",
      "fact": "SwanLab records training metrics through built-in integrations with fine-tuning frameworks, and offers a self-hosted Community Edition.",
      "sourceUrl": "https://github.com/SwanHubX/SwanLab",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/swanlab-review-hero-ko.webp",
    "title": "SwanLab 리뷰: 내 서버에서 파인튜닝 실행 추적",
    "seoTitle": "SwanLab 리뷰: 내 서버에서 파인튜닝 추적",
    "intro": "SwanLab은 Emotion Machine (Beijing) Technology가 만든, Apache-2.0 Python SDK를 갖춘 학습 기록 도구입니다. 최신 안정 버전은 2026년 12월 31일의 [0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)이며 코드는 2027년 1월 1일에 갱신되었고, 0.11은 후보 버전 단계입니다. 이 글은 [저장소](https://github.com/SwanHubX/SwanLab)와 프로젝트 문서(2027년 1월 2일 확인)을 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "SwanLab은 LLaMA Factory, MS-Swift, Unsloth 등의 학습 실행을 기록합니다. 호스팅 서비스와 직접 운영하는 커뮤니티 에디션을 제공합니다.",
    "twitterDescription": "SwanLab: 클라우드 또는 자체 서버에서 학습 추적. SDK는 Apache-2.0.",
    "audience": "모델을 학습하거나 파인튜닝하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "SwanLab 리뷰",
    "targetKeywords": [
      "SwanLab 리뷰",
      "SwanLab",
      "SwanLab 자체 호스팅",
      "파인튜닝 실험 추적",
      "SwanLab MLflow 비교",
      "LLaMA Factory 로그",
      "SwanLab 오프라인",
      "SwanLab Docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SwanLab은 학습 지표를 기록하고 실행 중에 그래프로 보여 줍니다.** **코드 몇 줄이나 프레임워크 연동이면 됩니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "클라우드 없이 쓸 수 있습니까?",
        "answer": "쓸 수 있습니다. 자체 환경이나 오프라인에서 돌리는 커뮤니티 에디션이 있습니다.",
        "bullets": [
          "SDK는 `pip install swanlab`으로 설치합니다(Python 3.9 이상).",
          "LLaMA Factory, MS-Swift, Unsloth, MLX-LM 등과 연동합니다.",
          "NVIDIA, AMD, Ascend 등의 GPU, CPU, 메모리 데이터를 기록합니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "SwanLab 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "SwanLab란?",
        "anchor": "what-is-swanlab"
      },
      {
        "label": "다운로드와 설치",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "SwanLab은 모델 학습용 실험 추적 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "학습 시도마다의 수치를 나란히 놓아 어떤 설정이 통했는지 보여 줍니다."
          }
        ],
        "items": [
          "기록: 손실 등 지표, 설정, 로그, 미디어.",
          "운영: 개발사 클라우드 또는 내 서버.",
          "역할: 학습을 관찰할 뿐 모델을 학습하거나 실행하지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 공식 자료를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SwanLab 설치 전에",
        "content": "**첫 학습 전에 데이터를 둘 곳을 정하십시오.**",
        "items": [
          "기본값: 빠른 시작은 계정과 API 키가 필요한 호스팅 서비스를 씁니다.",
          "자체 서버: [권장 Docker 구성](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)은 최소 4 vCPU, 8 GB RAM, 50 GiB 여유 디스크를 요구합니다.",
          "라이선스: SDK는 Apache-2.0이고 [자체 호스팅 파일](https://github.com/SwanHubX/self-hosted)은 나중에 Apache 2.0으로 바뀌는 Functional Source License입니다.",
          "자동 수집: README에 따르면 로그, 하드웨어 정보, Git 저장소 정보, Python 패키지, 실행 폴더가 기록됩니다.",
          "오프라인 보드: 가벼운 로컬 뷰어는 더 이상 개발하지 않는 기존 기능입니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-swanlab",
        "title": "SwanLab란?",
        "content": [
          "**학습 팀을 위한 옵저버빌리티 도구입니다.** 실행을 비교하고 하이퍼파라미터를 추적하며 팀 작업 공간에서 결과를 공유합니다.",
          "Weights & Biases, TensorBoard, MLflow의 데이터를 가져올 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드와 설치",
        "content": "**SDK를 설치한 뒤 저장 위치를 고릅니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "SDK",
            "내용": "`pip install swanlab`"
          },
          {
            "항목": "자체 호스팅",
            "내용": "[Docker 또는 Kubernetes](https://github.com/SwanHubX/self-hosted)"
          },
          {
            "항목": "호스팅",
            "내용": "[swanlab.cn](https://swanlab.cn), 무료 계정과 팀·기업 요금제"
          },
          {
            "항목": "웹사이트",
            "내용": "[swanlab.cn](https://swanlab.cn)"
          },
          {
            "항목": "소스 코드",
            "내용": "[SwanHubX/SwanLab](https://github.com/SwanHubX/SwanLab), Apache-2.0"
          }
        ],
        "note": "기밀 학습 데이터를 보내기 전에 현재 약관을 확인하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**프로젝트 문서의 내용이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**실시간 그래프:** 선, 미디어, 3D, 히트맵, 사용자 정의 차트.",
          "**비교:** 실행과 설정을 한 표에서 봅니다.",
          "**연동:** README 기준 30개 이상의 프레임워크.",
          "**알림:** 이메일과 채팅 도구로 보냅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**자체 호스팅판에서는 데이터가 직접 운영하는 서버로 갑니다.** 호스팅 서비스는 개발사 클라우드에 저장하고 동기화합니다.",
          "회사는 [소개 페이지](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)에 베이징 주소를 적고 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사가 밝힌 내용입니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 감사하지 않았습니다."
          }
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[MLflow](/ko/power-local-llm/mlflow-review)",
            "플랫폼": "macOS, Windows, Linux, Docker",
            "가격 / 라이선스": "무료, Apache-2.0",
            "핵심 차이": "모델 레지스트리를 갖춘 검증된 오픈소스 추적 도구"
          },
          {
            "앱": "[Opik](/ko/power-local-llm/opik-review)",
            "플랫폼": "macOS, Windows, Linux, Docker",
            "가격 / 라이선스": "무료·유료, Apache-2.0",
            "핵심 차이": "LLM 애플리케이션 트레이싱과 평가"
          },
          {
            "앱": "[Phoenix](/ko/power-local-llm/phoenix-review)",
            "플랫폼": "macOS, Windows, Linux, Docker",
            "가격 / 라이선스": "무료, Elastic License 2.0",
            "핵심 차이": "소스 공개형 라이선스의 LLM 트레이싱과 평가"
          }
        ],
        "note": "필요한 작업에 맞춰 고르십시오. 이 도구들은 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "무료입니까?",
            "a": "SDK는 무료입니다. 호스팅 서비스에는 무료 계정과 팀·기업 요금제가 있습니다."
          },
          {
            "q": "LLM이 필요합니까?",
            "a": "필요 없습니다. 학습 스크립트가 남기는 내용을 기록합니다."
          },
          {
            "q": "영어 문서가 있습니까?",
            "a": "있습니다. README와 문서에 영어판이 있으며 프로젝트는 주로 중국어입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "SwanLab은 로그 체계를 직접 만들지 않고 학습 그래프를 보려는 파인튜닝 사용자에게 맞습니다. 데이터가 민감하면 직접 호스팅하고 서버 비용을 고려하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/SwanHubX/SwanLab)",
          "[Release 0.10.8](https://github.com/SwanHubX/SwanLab/releases/tag/v0.10.8)",
          "[Self-hosted repository](https://github.com/SwanHubX/self-hosted)",
          "[Docker-v2 guide](https://docs.swanlab.cn/en/self_host/docker/deploy-v2.html)",
          "[Offline board](https://docs.swanlab.cn/en/guide_cloud/offline-board.html)",
          "[About us](https://docs.swanlab.cn/en/guide_cloud/community/emotion-machine.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[MLflow](/ko/power-local-llm/mlflow-review): 모델 레지스트리를 갖춘 검증된 오픈소스 추적 도구",
          "[Opik](/ko/power-local-llm/opik-review): LLM 애플리케이션 트레이싱과 평가",
          "[Phoenix](/ko/power-local-llm/phoenix-review): 소스 공개형 라이선스의 LLM 트레이싱과 평가",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
