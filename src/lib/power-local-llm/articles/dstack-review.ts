// dstack Review (dstack). Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/dstack.md.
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-en.webp",
    "title": "dstack Review: Serve Models on Your Own GPU Servers",
    "seoTitle": "dstack Review: Serve Models on Your Own GPU Servers",
    "intro": "dstack is an open-source control plane for GPU work: development environments, training jobs and model endpoints. The latest release is [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14), dated 28 December 2026, and the code was last updated on 30 December 2026. This review rests on the [repository](https://github.com/dstackai/dstack) and the [documentation](https://dstack.ai/docs/concepts/fleets), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "dstack review: open-source control plane that pools your GPU servers, runs training jobs and serves models as protected endpoints. Setup and limits.",
    "twitterDescription": "dstack: run models and training on your own GPU servers. Open source.",
    "audience": "Platform and machine learning teams that run their own GPU machines.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "dstack Review",
    "targetKeywords": [
      "dstack review",
      "dstack GPU orchestration",
      "dstack SSH fleet",
      "self-hosted model serving",
      "vLLM deployment tool",
      "dstack install",
      "GPU cluster control plane"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstack pools GPU machines you already have and runs models on them from one configuration file.** **The server is self-hosted; clouds are optional.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can dstack serve models on your own servers only?",
        "answer": "Yes: with an SSH fleet of your own Linux hosts, the maker says no cloud backend needs to be configured.",
        "bullets": [
          "Services publish a model as an endpoint with token authorisation.",
          "Works with NVIDIA, AMD, Google TPU and Tenstorrent.",
          "Kubernetes, Slurm and many GPU clouds can be added.",
          "Server runs on Linux, macOS or Windows with WSL 2."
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
        "label": "Before You Install dstack",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is dstack?",
        "anchor": "what-is-dstack"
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
            "text": "dstack is a server and command-line tool that schedules training and model serving across GPU machines."
          },
          {
            "type": "plain-terms",
            "text": "You describe the job in a short file and dstack finds a machine and starts it."
          }
        ],
        "items": [
          "Maker: dstack GmbH in Munich.",
          "Setup: one install command, then `dstack server`.",
          "Price: free to self-host under MPL 2.0.",
          "Paid option: the hosted dstack Sky marketplace with prepaid credits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, release list and documentation. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install dstack",
        "content": "**Plan host requirements and access before you start.**",
        "items": [
          "Hosts: the [fleet documentation](https://dstack.ai/docs/concepts/fleets) asks for Linux with systemd, Docker, passwordless sudo and installed GPU drivers.",
          "NVIDIA drivers must be recent enough; the documentation lists the required CUDA versions per card type.",
          "The server prints an admin token at first start; treat it like a root password.",
          "State is kept in SQLite under `~/.dstack/server`; the maker recommends Postgres for production.",
          "Agent skills let AI assistants create fleets and submit jobs on your behalf, so limit what they may spend."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "What Is dstack?",
        "content": [
          "**dstack sits between your team and the hardware.** Configurations in YAML describe fleets, dev environments, tasks, services and volumes.",
          "It does not run models itself: a service starts a serving framework such as vLLM or SGLang in a container."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Install the server once; team members only need the command-line client.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Server",
            "Details": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "Item": "Docker",
            "Details": "`dstackai/dstack` image"
          },
          {
            "Item": "Client",
            "Details": "`uv tool install dstack -U`"
          },
          {
            "Item": "Downloads",
            "Details": "[release 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "Item": "Website",
            "Details": "[dstack.ai](https://dstack.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "Git and OpenSSH are required; a running server answers on `http://127.0.0.1:3000`."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the documentation; none has been tested here.**",
        "items": [
          "**SSH fleets:** add existing servers by address and key.",
          "**Services:** replica groups, autoscaling and OpenAI-compatible model endpoints.",
          "**Tasks:** single-node or cluster jobs, for example training.",
          "**Gateways:** HTTPS under your own domain.",
          "**Observability:** optional OpenTelemetry and Sentry integration for the server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With only SSH fleets, jobs and model requests can stay on your own machines and network.** Adding a cloud backend or dstack Sky moves workloads to those providers.",
          "The server sends error reports to Sentry only when you configure a Sentry address, according to the server code and deployment guide."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[GPUStack](/power-local-llm/gpustack-review)",
            "Platforms": "Linux, Windows, macOS",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Cluster manager focused on model serving"
          },
          {
            "App": "[LLMKube](/power-local-llm/llmkube-review)",
            "Platforms": "Linux, macOS nodes",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Runs models as Kubernetes resources"
          },
          {
            "App": "[exo](/power-local-llm/exo-review)",
            "Platforms": "macOS, Linux",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Splits one model across devices"
          }
        ],
        "note": "Choose dstack when training jobs and endpoints share the same machines. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is dstack free?",
            "a": "The self-hosted software is; compute bought through dstack Sky is billed."
          },
          {
            "q": "Do I need Kubernetes?",
            "a": "No, SSH fleets work on plain Linux servers with Docker."
          },
          {
            "q": "Does it run on a single GPU machine?",
            "a": "An SSH fleet can consist of one host."
          },
          {
            "q": "Does it include models?",
            "a": "No, you name a model and a serving framework in the configuration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "dstack suits teams that share GPU machines and want jobs and model endpoints handled the same way. For one person with one PC, a desktop runner is less work."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/dstackai/dstack), read 2 January 2027.",
          "[Release page](https://github.com/dstackai/dstack/releases/tag/0.22.14), read 2 January 2027.",
          "[Documentation](https://dstack.ai/docs/concepts/fleets), read 2 January 2027.",
          "[Documentation](https://dstack.ai/docs/concepts/services), read 2 January 2027.",
          "[Installation guide](https://dstack.ai/docs/guides/server-deployment), read 2 January 2027.",
          "[Imprint and privacy policy](https://dstack.ai/imprint), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[GPUStack Review](/power-local-llm/gpustack-review)",
          "[LLMKube Review](/power-local-llm/llmkube-review)",
          "[exo Review](/power-local-llm/exo-review)",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "dstack Review: Serve Models on Your Own GPU Servers",
      "description": "dstack review: open-source control plane that pools your GPU servers, runs training jobs and serves models as protected endpoints. Setup and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/dstack-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Platform and machine learning teams that run their own GPU machines."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "dstack"
        },
        {
          "@type": "Thing",
          "name": "GPU orchestration"
        },
        {
          "@type": "Thing",
          "name": "Model serving"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted infrastructure"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/dstack-review"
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
          "name": "dstack Review",
          "item": "https://www.promptquorum.com/power-local-llm/dstack-review"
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-de.webp",
    "title": "dstack Test: Modelle auf eigenen GPU-Servern bereitstellen",
    "seoTitle": "dstack: Modelle auf eigenen GPU-Servern bereitstellen",
    "intro": "dstack ist eine Open-Source-Steuerzentrale für GPU-Arbeit: Entwicklungsumgebungen, Trainingsjobs und Modell-Endpunkte. Die neueste Version ist [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14) vom 28. Dezember 2026, der Code wurde zuletzt am 30. Dezember 2026 geändert. Grundlage sind das [Repository](https://github.com/dstackai/dstack) und die [Dokumentation](https://dstack.ai/docs/concepts/fleets), gelesen am 2. Januar 2027; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "dstack im Überblick: Open-Source-Steuerzentrale, die eigene GPU-Server bündelt, Trainingsjobs startet und Modelle als geschützte Endpunkte anbietet.",
    "twitterDescription": "dstack: Modelle und Training auf eigenen GPU-Servern. Open Source.",
    "audience": "Plattform- und Machine-Learning-Teams mit eigenen GPU-Rechnern.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "dstack im Test-Überblick",
    "targetKeywords": [
      "dstack Test",
      "dstack GPU Orchestrierung",
      "dstack SSH Fleet",
      "Modelle selbst hosten",
      "vLLM Deployment",
      "dstack installieren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstack bündelt vorhandene GPU-Rechner und betreibt darauf Modelle aus einer Konfigurationsdatei.** **Der Server wird selbst gehostet, Clouds sind optional.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann dstack Modelle nur auf eigenen Servern bereitstellen?",
        "answer": "Ja: Mit einer SSH-Fleet aus eigenen Linux-Rechnern muss laut Hersteller kein Cloud-Backend eingerichtet werden.",
        "bullets": [
          "Services stellen ein Modell als Endpunkt mit Token-Schutz bereit.",
          "Unterstützt NVIDIA, AMD, Google TPU und Tenstorrent.",
          "Kubernetes, Slurm und viele GPU-Clouds lassen sich ergänzen.",
          "Server unter Linux, macOS oder Windows mit WSL 2."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von dstack",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist dstack?",
        "anchor": "what-is-dstack"
      },
      {
        "label": "Bezug",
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
        "label": "Wettbewerber und Alternativen",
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
            "text": "dstack ist ein Server mit Kommandozeile, der Training und Modellbetrieb auf GPU-Rechnern plant."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben den Job in einer kurzen Datei, dstack findet einen Rechner und startet ihn."
          }
        ],
        "items": [
          "Hersteller: dstack GmbH in München.",
          "Einrichtung: ein Installationsbefehl, dann `dstack server`.",
          "Preis: selbst gehostet kostenlos unter MPL 2.0.",
          "Bezahloption: der gehostete Marktplatz dstack Sky mit Guthaben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Repository, Release-Liste und Dokumentation. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von dstack",
        "content": "**Planen Sie Host-Anforderungen und Zugriff vorab.**",
        "items": [
          "Hosts: Die [Fleet-Dokumentation](https://dstack.ai/docs/concepts/fleets) verlangt Linux mit systemd, Docker, sudo ohne Passwort und installierte GPU-Treiber.",
          "NVIDIA-Treiber müssen aktuell genug sein; die Dokumentation nennt die nötigen CUDA-Versionen je Kartentyp.",
          "Beim ersten Start zeigt der Server ein Admin-Token; behandeln Sie es wie ein Root-Passwort.",
          "Der Zustand liegt in SQLite unter `~/.dstack/server`; für den Produktivbetrieb empfiehlt der Hersteller Postgres.",
          "Agent-Skills lassen KI-Assistenten Fleets anlegen und Jobs starten, begrenzen Sie also mögliche Kosten."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "Was ist dstack?",
        "content": [
          "**dstack sitzt zwischen Team und Hardware.** YAML-Konfigurationen beschreiben Fleets, Entwicklungsumgebungen, Tasks, Services und Volumes.",
          "Es führt Modelle nicht selbst aus: Ein Service startet ein Serving-Framework wie vLLM oder SGLang im Container."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Der Server wird einmal installiert, das Team braucht nur den Client.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Server",
            "Details": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "Punkt": "Docker",
            "Details": "Image `dstackai/dstack`"
          },
          {
            "Punkt": "Client",
            "Details": "`uv tool install dstack -U`"
          },
          {
            "Punkt": "Downloads",
            "Details": "[Release 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "Punkt": "Website",
            "Details": "[dstack.ai](https://dstack.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "Git und OpenSSH sind nötig; der Server antwortet auf `http://127.0.0.1:3000`."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Dokumentation; keine wurde hier getestet.**",
        "items": [
          "**SSH-Fleets:** vorhandene Server per Adresse und Schlüssel einbinden.",
          "**Services:** Replika-Gruppen, Autoskalierung und OpenAI-kompatible Modell-Endpunkte.",
          "**Tasks:** Jobs auf einem Knoten oder Cluster, etwa Training.",
          "**Gateways:** HTTPS unter eigener Domain.",
          "**Beobachtbarkeit:** optional OpenTelemetry und Sentry für den Server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Nur mit SSH-Fleets können Jobs und Modellanfragen auf eigenen Rechnern und im eigenen Netz bleiben.** Mit Cloud-Backend oder dstack Sky wandern Lasten zu diesen Anbietern.",
          "Fehlerberichte an Sentry sendet der Server laut Code und Deployment-Anleitung nur, wenn Sie eine Sentry-Adresse eintragen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[GPUStack](/de/power-local-llm/gpustack-review)",
            "Plattformen": "Linux, Windows, macOS",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Cluster-Manager für Modell-Serving"
          },
          {
            "App": "[LLMKube](/de/power-local-llm/llmkube-review)",
            "Plattformen": "Linux- und macOS-Knoten",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Modelle als Kubernetes-Ressourcen"
          },
          {
            "App": "[exo](/de/power-local-llm/exo-review)",
            "Plattformen": "macOS, Linux",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Verteilt ein Modell auf Geräte"
          }
        ],
        "note": "dstack passt, wenn Training und Endpunkte dieselben Rechner teilen. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist dstack kostenlos?",
            "a": "Die selbst gehostete Software ja; über dstack Sky gekaufte Rechenleistung wird berechnet."
          },
          {
            "q": "Brauche ich Kubernetes?",
            "a": "Nein, SSH-Fleets laufen auf normalen Linux-Servern mit Docker."
          },
          {
            "q": "Reicht ein einzelner GPU-Rechner?",
            "a": "Eine SSH-Fleet kann aus einem Host bestehen."
          },
          {
            "q": "Sind Modelle enthalten?",
            "a": "Nein, Sie nennen Modell und Serving-Framework in der Konfiguration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "dstack eignet sich für Teams, die GPU-Rechner teilen und Jobs und Modell-Endpunkte einheitlich verwalten wollen. Für eine Person mit einem PC ist ein Desktop-Runner weniger Arbeit."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/dstackai/dstack), gelesen am 2. Januar 2027.",
          "[Release-Seite](https://github.com/dstackai/dstack/releases/tag/0.22.14), gelesen am 2. Januar 2027.",
          "[Dokumentation](https://dstack.ai/docs/concepts/fleets), gelesen am 2. Januar 2027.",
          "[Dokumentation](https://dstack.ai/docs/concepts/services), gelesen am 2. Januar 2027.",
          "[Installationsanleitung](https://dstack.ai/docs/guides/server-deployment), gelesen am 2. Januar 2027.",
          "[Impressum und Datenschutzerklärung](https://dstack.ai/imprint), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[GPUStack im Test-Überblick](/de/power-local-llm/gpustack-review)",
          "[LLMKube im Test-Überblick](/de/power-local-llm/llmkube-review)",
          "[exo im Test-Überblick](/de/power-local-llm/exo-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-fr.webp",
    "title": "dstack : servir des modèles sur vos propres serveurs GPU",
    "seoTitle": "dstack : servir des modèles sur vos serveurs GPU",
    "intro": "dstack est un plan de contrôle open source pour le travail sur GPU : environnements de développement, entraînements et points d’accès de modèles. La dernière version est la [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14) du 28 décembre 2026, et le code a été mis à jour le 30 décembre 2026. Cette présentation s’appuie sur le [dépôt](https://github.com/dstackai/dstack) et la [documentation](https://dstack.ai/docs/concepts/fleets), consultés le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "dstack : plan de contrôle libre qui regroupe vos serveurs GPU, lance les entraînements et sert des modèles via des accès protégés. Installation et limites.",
    "twitterDescription": "dstack : modèles et entraînements sur vos serveurs GPU. Open source.",
    "audience": "Équipes plateforme et machine learning qui exploitent leurs propres machines GPU.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de dstack",
    "targetKeywords": [
      "dstack avis",
      "orchestration GPU",
      "dstack SSH fleet",
      "servir un modèle en local",
      "déploiement vLLM",
      "installer dstack"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstack regroupe les machines GPU que vous avez déjà et y lance des modèles à partir d’un fichier de configuration.** **Le serveur est auto-hébergé, le cloud reste facultatif.**",
    "quickAnswerTop": {
      "fr": {
        "question": "dstack peut-il servir des modèles uniquement sur vos serveurs ?",
        "answer": "Oui : avec une flotte SSH de vos hôtes Linux, l’éditeur indique qu’aucun backend cloud n’est à configurer.",
        "bullets": [
          "Les services publient un modèle derrière un jeton d’accès.",
          "Compatible NVIDIA, AMD, Google TPU et Tenstorrent.",
          "Kubernetes, Slurm et de nombreux clouds GPU en option.",
          "Serveur sous Linux, macOS ou Windows avec WSL 2."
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
        "label": "Avant d’installer dstack",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que dstack ?",
        "anchor": "what-is-dstack"
      },
      {
        "label": "Téléchargement",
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
            "text": "dstack est un serveur avec ligne de commande qui planifie entraînements et service de modèles sur des machines GPU."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez la tâche dans un court fichier, dstack trouve une machine et la lance."
          }
        ],
        "items": [
          "Éditeur : dstack GmbH, à Munich.",
          "Mise en place : une commande d’installation puis `dstack server`.",
          "Prix : gratuit en auto-hébergement, licence MPL 2.0.",
          "Option payante : la place de marché hébergée dstack Sky, à crédits prépayés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la liste des versions et la documentation. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer dstack",
        "content": "**Prévoyez les prérequis des hôtes et les accès avant de commencer.**",
        "items": [
          "Hôtes : la [documentation des flottes](https://dstack.ai/docs/concepts/fleets) exige Linux avec systemd, Docker, sudo sans mot de passe et les pilotes GPU installés.",
          "Les pilotes NVIDIA doivent être assez récents ; la documentation donne les versions CUDA par type de carte.",
          "Au premier démarrage, le serveur affiche un jeton administrateur : protégez-le comme un mot de passe root.",
          "L’état est stocké en SQLite dans `~/.dstack/server` ; l’éditeur recommande Postgres en production.",
          "Les agent skills permettent à des assistants IA de créer des flottes et de lancer des tâches : limitez les dépenses possibles."
        ],
        "note": "Consulté le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "Qu’est-ce que dstack ?",
        "content": [
          "**dstack se place entre l’équipe et le matériel.** Des fichiers YAML décrivent flottes, environnements, tâches, services et volumes.",
          "Il n’exécute pas les modèles lui-même : un service démarre un framework comme vLLM ou SGLang dans un conteneur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Le serveur s’installe une fois ; l’équipe n’a besoin que du client.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Serveur",
            "Détails": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "Élément": "Docker",
            "Détails": "image `dstackai/dstack`"
          },
          {
            "Élément": "Client",
            "Détails": "`uv tool install dstack -U`"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[version 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "Élément": "Site",
            "Détails": "[dstack.ai](https://dstack.ai)"
          },
          {
            "Élément": "Code source",
            "Détails": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "Git et OpenSSH sont nécessaires ; le serveur répond sur `http://127.0.0.1:3000`."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la documentation ; aucune n’a été testée ici.**",
        "items": [
          "**Flottes SSH :** ajoutez vos serveurs par adresse et clé.",
          "**Services :** réplicas, mise à l’échelle et points d’accès compatibles OpenAI.",
          "**Tâches :** travaux sur un nœud ou un cluster, par exemple l’entraînement.",
          "**Passerelles :** HTTPS sur votre propre domaine.",
          "**Observabilité :** OpenTelemetry et Sentry en option pour le serveur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec des flottes SSH seules, tâches et requêtes peuvent rester sur vos machines et votre réseau.** Un backend cloud ou dstack Sky déplace les charges chez ces fournisseurs.",
          "D’après le code et le guide de déploiement, le serveur n’envoie des rapports d’erreur à Sentry que si vous indiquez une adresse Sentry."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[GPUStack](/fr/power-local-llm/gpustack-review)",
            "Plateformes": "Linux, Windows, macOS",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Gestionnaire de cluster pour le serving"
          },
          {
            "Application": "[LLMKube](/fr/power-local-llm/llmkube-review)",
            "Plateformes": "Nœuds Linux et macOS",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Modèles en ressources Kubernetes"
          },
          {
            "Application": "[exo](/fr/power-local-llm/exo-review)",
            "Plateformes": "macOS, Linux",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Répartit un modèle sur des appareils"
          }
        ],
        "note": "dstack convient si entraînements et accès partagent les mêmes machines. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "dstack est-il gratuit ?",
            "a": "Le logiciel auto-hébergé oui ; la puissance achetée via dstack Sky est facturée."
          },
          {
            "q": "Faut-il Kubernetes ?",
            "a": "Non, les flottes SSH fonctionnent sur des serveurs Linux avec Docker."
          },
          {
            "q": "Une seule machine GPU suffit-elle ?",
            "a": "Une flotte SSH peut se limiter à un hôte."
          },
          {
            "q": "Des modèles sont-ils fournis ?",
            "a": "Non, vous indiquez le modèle et le framework dans la configuration."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "dstack convient aux équipes qui partagent des machines GPU et veulent gérer tâches et points d’accès de la même façon. Pour une personne avec un seul PC, un lanceur de bureau demande moins de travail."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/dstackai/dstack), consulté le 2 janvier 2027.",
          "[Page de version](https://github.com/dstackai/dstack/releases/tag/0.22.14), consulté le 2 janvier 2027.",
          "[Documentation](https://dstack.ai/docs/concepts/fleets), consulté le 2 janvier 2027.",
          "[Documentation](https://dstack.ai/docs/concepts/services), consulté le 2 janvier 2027.",
          "[Guide d’installation](https://dstack.ai/docs/guides/server-deployment), consulté le 2 janvier 2027.",
          "[Mentions légales et confidentialité](https://dstack.ai/imprint), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de GPUStack](/fr/power-local-llm/gpustack-review)",
          "[Présentation de LLMKube](/fr/power-local-llm/llmkube-review)",
          "[Présentation de exo](/fr/power-local-llm/exo-review)",
          "[Répertoire des logiciels d’IA locale](/fr/directory): le catalogue complet."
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-es.webp",
    "title": "dstack: sirve modelos en tus propios servidores GPU",
    "seoTitle": "dstack: sirve modelos en tus propios servidores GPU",
    "intro": "dstack es un plano de control de código abierto para trabajo con GPU: entornos de desarrollo, entrenamientos y endpoints de modelos. La última versión es la [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14), del 28 de diciembre de 2026, y el código se actualizó por última vez el 30 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/dstackai/dstack) y la [documentación](https://dstack.ai/docs/concepts/fleets), consultados el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "dstack: plano de control libre que agrupa tus servidores GPU, lanza entrenamientos y sirve modelos en endpoints protegidos. Instalación y límites.",
    "twitterDescription": "dstack: modelos y entrenamientos en tus propios servidores GPU. Código abierto.",
    "audience": "Equipos de plataforma y aprendizaje automático con sus propias máquinas GPU.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de dstack",
    "targetKeywords": [
      "dstack análisis",
      "orquestación GPU",
      "dstack SSH fleet",
      "servir modelos en local",
      "despliegue vLLM",
      "instalar dstack"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstack agrupa las máquinas con GPU que ya tienes y ejecuta modelos en ellas desde un archivo de configuración.** **El servidor es autoalojado y la nube es opcional.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede dstack servir modelos solo en tus servidores?",
        "answer": "Sí: con una flota SSH de tus equipos Linux, el fabricante indica que no hace falta configurar ningún backend en la nube.",
        "bullets": [
          "Los services publican un modelo con autorización por token.",
          "Admite NVIDIA, AMD, Google TPU y Tenstorrent.",
          "Se pueden añadir Kubernetes, Slurm y muchas nubes GPU.",
          "Servidor en Linux, macOS o Windows con WSL 2."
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
        "label": "Antes de instalar dstack",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es dstack?",
        "anchor": "what-is-dstack"
      },
      {
        "label": "Descarga",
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
            "text": "dstack es un servidor con línea de comandos que reparte entrenamientos y modelos entre máquinas GPU."
          },
          {
            "type": "plain-terms",
            "text": "Describes el trabajo en un archivo corto y dstack busca una máquina y lo arranca."
          }
        ],
        "items": [
          "Fabricante: dstack GmbH, en Múnich.",
          "Puesta en marcha: un comando de instalación y `dstack server`.",
          "Precio: gratis autoalojado, licencia MPL 2.0.",
          "Opción de pago: el mercado alojado dstack Sky con crédito prepago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, las versiones y la documentación. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar dstack",
        "content": "**Prevé los requisitos de los equipos y el acceso antes de empezar.**",
        "items": [
          "Equipos: la [documentación de flotas](https://dstack.ai/docs/concepts/fleets) pide Linux con systemd, Docker, sudo sin contraseña y controladores de GPU instalados.",
          "Los controladores de NVIDIA deben ser recientes; la documentación indica las versiones de CUDA por tipo de tarjeta.",
          "En el primer arranque el servidor muestra un token de administrador: trátalo como una contraseña de root.",
          "El estado se guarda en SQLite en `~/.dstack/server`; para producción el fabricante recomienda Postgres.",
          "Las agent skills permiten que asistentes de IA creen flotas y lancen trabajos, así que limita el gasto posible."
        ],
        "note": "Consultado el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "¿Qué es dstack?",
        "content": [
          "**dstack se sitúa entre el equipo y el hardware.** Archivos YAML describen flotas, entornos, tareas, services y volúmenes.",
          "No ejecuta los modelos por sí mismo: un service arranca un framework como vLLM o SGLang en un contenedor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**El servidor se instala una vez; el equipo solo necesita el cliente.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Servidor",
            "Detalles": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "Elemento": "Docker",
            "Detalles": "imagen `dstackai/dstack`"
          },
          {
            "Elemento": "Cliente",
            "Detalles": "`uv tool install dstack -U`"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[versión 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[dstack.ai](https://dstack.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "Se necesitan Git y OpenSSH; el servidor responde en `http://127.0.0.1:3000`."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la documentación; ninguna se ha probado aquí.**",
        "items": [
          "**Flotas SSH:** añade tus servidores con dirección y clave.",
          "**Services:** réplicas, autoescalado y endpoints compatibles con OpenAI.",
          "**Tareas:** trabajos en un nodo o clúster, por ejemplo entrenamiento.",
          "**Gateways:** HTTPS en tu propio dominio.",
          "**Observabilidad:** OpenTelemetry y Sentry opcionales para el servidor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Solo con flotas SSH, los trabajos y las peticiones pueden quedarse en tus equipos y tu red.** Un backend en la nube o dstack Sky lleva la carga a esos proveedores.",
          "Según el código y la guía de despliegue, el servidor solo envía informes de error a Sentry si configuras una dirección de Sentry."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[GPUStack](/es/power-local-llm/gpustack-review)",
            "Plataformas": "Linux, Windows, macOS",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Gestor de clúster para servir modelos"
          },
          {
            "App": "[LLMKube](/es/power-local-llm/llmkube-review)",
            "Plataformas": "Nodos Linux y macOS",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Modelos como recursos de Kubernetes"
          },
          {
            "App": "[exo](/es/power-local-llm/exo-review)",
            "Plataformas": "macOS, Linux",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Reparte un modelo entre equipos"
          }
        ],
        "note": "Elige dstack si entrenamientos y endpoints comparten máquinas. No se han probado estas herramientas entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis dstack?",
            "a": "El software autoalojado sí; el cómputo comprado en dstack Sky se cobra."
          },
          {
            "q": "¿Necesito Kubernetes?",
            "a": "No, las flotas SSH funcionan en servidores Linux con Docker."
          },
          {
            "q": "¿Vale con una sola máquina GPU?",
            "a": "Una flota SSH puede tener un único equipo."
          },
          {
            "q": "¿Incluye modelos?",
            "a": "No, indicas el modelo y el framework en la configuración."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "dstack encaja con equipos que comparten máquinas GPU y quieren gestionar trabajos y endpoints del mismo modo. Para una persona con un solo PC, un ejecutor de escritorio da menos trabajo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/dstackai/dstack), consultado el 2 de enero de 2027.",
          "[Página de la versión](https://github.com/dstackai/dstack/releases/tag/0.22.14), consultado el 2 de enero de 2027.",
          "[Documentación](https://dstack.ai/docs/concepts/fleets), consultado el 2 de enero de 2027.",
          "[Documentación](https://dstack.ai/docs/concepts/services), consultado el 2 de enero de 2027.",
          "[Guía de instalación](https://dstack.ai/docs/guides/server-deployment), consultado el 2 de enero de 2027.",
          "[Aviso legal y privacidad](https://dstack.ai/imprint), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de GPUStack](/es/power-local-llm/gpustack-review)",
          "[Análisis de LLMKube](/es/power-local-llm/llmkube-review)",
          "[Análisis de exo](/es/power-local-llm/exo-review)",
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-pt.webp",
    "title": "dstack: sirva modelos nos seus próprios servidores GPU",
    "seoTitle": "dstack: sirva modelos nos seus próprios servidores GPU",
    "intro": "O dstack é um plano de controle de código aberto para trabalho com GPU: ambientes de desenvolvimento, treinamentos e endpoints de modelos. A versão mais recente é a [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14), de 28 de dezembro de 2026, e o código foi atualizado pela última vez em 30 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/dstackai/dstack) e na [documentação](https://dstack.ai/docs/concepts/fleets), consultados em 2 de janeiro de 2027; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "dstack: plano de controle de código aberto que reúne seus servidores GPU, roda treinamentos e serve modelos em endpoints protegidos. Instalação e limites.",
    "twitterDescription": "dstack: modelos e treinamentos nos seus servidores GPU. Código aberto.",
    "audience": "Equipes de plataforma e de machine learning com máquinas GPU próprias.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do dstack",
    "targetKeywords": [
      "dstack análise",
      "orquestração de GPU",
      "dstack SSH fleet",
      "servir modelos localmente",
      "implantar vLLM",
      "instalar dstack"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**O dstack reúne as máquinas com GPU que você já tem e executa modelos nelas a partir de um arquivo de configuração.** **O servidor é auto-hospedado e a nuvem é opcional.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O dstack serve modelos apenas nos seus servidores?",
        "answer": "Sim: com uma frota SSH dos seus hosts Linux, o fabricante afirma que nenhum backend de nuvem precisa ser configurado.",
        "bullets": [
          "Os services publicam um modelo com autorização por token.",
          "Compatível com NVIDIA, AMD, Google TPU e Tenstorrent.",
          "Kubernetes, Slurm e várias nuvens de GPU são opcionais.",
          "Servidor em Linux, macOS ou Windows com WSL 2."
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
        "label": "Antes de instalar o dstack",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o dstack?",
        "anchor": "what-is-dstack"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funções",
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
            "text": "O dstack é um servidor com linha de comando que distribui treinamentos e modelos entre máquinas GPU."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve a tarefa em um arquivo curto e o dstack encontra uma máquina e a inicia."
          }
        ],
        "items": [
          "Fabricante: dstack GmbH, em Munique.",
          "Instalação: um comando e depois `dstack server`.",
          "Preço: gratuito auto-hospedado, licença MPL 2.0.",
          "Opção paga: o marketplace hospedado dstack Sky com créditos pré-pagos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, nas versões e na documentação. Nada foi instalado ou medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o dstack",
        "content": "**Planeje os requisitos dos hosts e o acesso antes de começar.**",
        "items": [
          "Hosts: a [documentação de frotas](https://dstack.ai/docs/concepts/fleets) exige Linux com systemd, Docker, sudo sem senha e drivers de GPU instalados.",
          "Os drivers NVIDIA precisam ser recentes; a documentação lista as versões de CUDA por tipo de placa.",
          "No primeiro início o servidor mostra um token de administrador: trate-o como a senha de root.",
          "O estado fica em SQLite em `~/.dstack/server`; para produção o fabricante recomenda Postgres.",
          "As agent skills permitem que assistentes de IA criem frotas e enviem tarefas, então limite o gasto possível."
        ],
        "note": "Consultado em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "O que é o dstack?",
        "content": [
          "**O dstack fica entre a equipe e o hardware.** Arquivos YAML descrevem frotas, ambientes, tarefas, services e volumes.",
          "Ele não executa modelos por conta própria: um service inicia um framework como vLLM ou SGLang em um contêiner."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**O servidor é instalado uma vez; a equipe só precisa do cliente.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Servidor",
            "Detalhes": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "Item": "Docker",
            "Detalhes": "imagem `dstackai/dstack`"
          },
          {
            "Item": "Cliente",
            "Detalhes": "`uv tool install dstack -U`"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[versão 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "Item": "Site",
            "Detalhes": "[dstack.ai](https://dstack.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "Git e OpenSSH são necessários; o servidor responde em `http://127.0.0.1:3000`."
      },
      "features": {
        "id": "key-features",
        "title": "Funções",
        "content": "**Estas funções vêm da documentação; nenhuma foi testada aqui.**",
        "items": [
          "**Frotas SSH:** adicione seus servidores com endereço e chave.",
          "**Services:** réplicas, autoescala e endpoints compatíveis com OpenAI.",
          "**Tarefas:** trabalhos em um nó ou cluster, como treinamento.",
          "**Gateways:** HTTPS no seu próprio domínio.",
          "**Observabilidade:** OpenTelemetry e Sentry opcionais para o servidor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Apenas com frotas SSH, tarefas e requisições podem ficar nas suas máquinas e na sua rede.** Um backend de nuvem ou o dstack Sky leva a carga a esses provedores.",
          "Segundo o código e o guia de implantação, o servidor só envia relatórios de erro ao Sentry se você configurar um endereço do Sentry."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[GPUStack](/pt/power-local-llm/gpustack-review)",
            "Plataformas": "Linux, Windows, macOS",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Gerenciador de cluster para servir modelos"
          },
          {
            "App": "[LLMKube](/pt/power-local-llm/llmkube-review)",
            "Plataformas": "Nós Linux e macOS",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Modelos como recursos do Kubernetes"
          },
          {
            "App": "[exo](/pt/power-local-llm/exo-review)",
            "Plataformas": "macOS, Linux",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Divide um modelo entre aparelhos"
          }
        ],
        "note": "Prefira o dstack se treinamentos e endpoints dividem as máquinas. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O dstack é gratuito?",
            "a": "O software auto-hospedado sim; o processamento comprado no dstack Sky é cobrado."
          },
          {
            "q": "Preciso de Kubernetes?",
            "a": "Não, as frotas SSH funcionam em servidores Linux com Docker."
          },
          {
            "q": "Uma única máquina GPU basta?",
            "a": "Uma frota SSH pode ter um só host."
          },
          {
            "q": "Vem com modelos?",
            "a": "Não, você indica o modelo e o framework na configuração."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O dstack serve a equipes que compartilham máquinas GPU e querem tratar tarefas e endpoints do mesmo jeito. Para uma pessoa com um PC, um executor de desktop dá menos trabalho."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/dstackai/dstack), consultado em 2 de janeiro de 2027.",
          "[Página da versão](https://github.com/dstackai/dstack/releases/tag/0.22.14), consultado em 2 de janeiro de 2027.",
          "[Documentação](https://dstack.ai/docs/concepts/fleets), consultado em 2 de janeiro de 2027.",
          "[Documentação](https://dstack.ai/docs/concepts/services), consultado em 2 de janeiro de 2027.",
          "[Guia de instalação](https://dstack.ai/docs/guides/server-deployment), consultado em 2 de janeiro de 2027.",
          "[Aviso legal e privacidade](https://dstack.ai/imprint), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do GPUStack](/pt/power-local-llm/gpustack-review)",
          "[Análise do LLMKube](/pt/power-local-llm/llmkube-review)",
          "[Análise do exo](/pt/power-local-llm/exo-review)",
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-ja.webp",
    "title": "dstackレビュー：自社のGPUサーバーでモデルを配信",
    "seoTitle": "dstackレビュー：自社のGPUサーバーでモデル配信",
    "intro": "dstackは開発環境、学習ジョブ、モデルのエンドポイントを扱うオープンソースのGPU管理基盤です。最新版は2026年12月28日公開の[0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)で、コードの最終更新は2026年12月30日です。本記事は2027年1月2日に確認した[リポジトリ](https://github.com/dstackai/dstack)と[ドキュメント](https://dstack.ai/docs/concepts/fleets)に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "dstackは手持ちのGPUサーバーをまとめ、学習ジョブを実行し、モデルを認証付きエンドポイントとして公開するオープンソース基盤です。要件と注意点を解説。",
    "twitterDescription": "dstack：自社GPUサーバーでモデル配信と学習。オープンソース。",
    "audience": "自前のGPUマシンを運用する基盤・機械学習チーム。",
    "readTime": "約5分で読めます",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "dstackレビュー",
    "targetKeywords": [
      "dstack レビュー",
      "GPU オーケストレーション",
      "dstack SSH fleet",
      "モデル 自社配信",
      "vLLM デプロイ",
      "dstack インストール"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstackは手持ちのGPUマシンをまとめ、1つの設定ファイルからモデルを動かします。** **サーバーは自己ホスト型で、クラウドは任意です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "dstackは自社サーバーだけでモデルを配信できますか",
        "answer": "可能です。自社のLinuxホストでSSHフリートを組めば、クラウドの設定は不要だと開発元は説明しています。",
        "bullets": [
          "servicesはトークン認証付きでモデルを公開します。",
          "NVIDIA、AMD、Google TPU、Tenstorrentに対応。",
          "Kubernetes、Slurm、各種GPUクラウドも追加できます。",
          "サーバーはLinux、macOS、WSL 2のWindowsで動きます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "dstackを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "dstackとは",
        "anchor": "what-is-dstack"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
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
        "label": "まとめ",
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
            "text": "dstackはGPUマシン上の学習とモデル配信を割り振るサーバーとCLIです。"
          },
          {
            "type": "plain-terms",
            "text": "短いファイルに作業を書くと、dstackが空いたマシンを選んで起動します。"
          }
        ],
        "items": [
          "開発元：ミュンヘンのdstack GmbH。",
          "導入：インストールコマンド1つの後、`dstack server`。",
          "価格：自己ホストはMPL 2.0で無料。",
          "有料の選択肢：前払い式のホスト型マーケットdstack Sky。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、リリース一覧、ドキュメントに基づきます。インストールや計測はしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "dstackを導入する前に",
        "content": "**始める前にホスト要件とアクセス管理を決めてください。**",
        "items": [
          "ホスト：[フリートの解説](https://dstack.ai/docs/concepts/fleets)はsystemd搭載のLinux、Docker、パスワードなしsudo、GPUドライバーを求めています。",
          "NVIDIAドライバーは新しい版が必要で、必要なCUDA版はGPUの種類ごとに示されています。",
          "初回起動で管理者トークンが表示されます。rootパスワードと同じように扱ってください。",
          "状態は`~/.dstack/server`のSQLiteに保存され、本番にはPostgresが推奨されています。",
          "agent skillsを使うとAIがフリート作成やジョブ投入を行えるため、費用の上限を決めましょう。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "dstackとは",
        "content": [
          "**dstackはチームとハードウェアの間に立つ仕組みです。** YAMLでフリート、開発環境、タスク、サービス、ボリュームを定義します。",
          "モデル自体は実行せず、サービスがコンテナ内でvLLMやSGLangなどを起動します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**サーバーは一度導入し、利用者はCLIだけで使えます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "サーバー",
            "内容": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "項目": "Docker",
            "内容": "`dstackai/dstack`イメージ"
          },
          {
            "項目": "クライアント",
            "内容": "`uv tool install dstack -U`"
          },
          {
            "項目": "ダウンロード",
            "内容": "[リリース0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "項目": "公式サイト",
            "内容": "[dstack.ai](https://dstack.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "GitとOpenSSHが必要です。起動したサーバーは`http://127.0.0.1:3000`で応答します。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下はドキュメントに基づく機能で、本記事では動作を確認していません。**",
        "items": [
          "**SSHフリート：** 既存サーバーをアドレスと鍵で追加。",
          "**サービス：** レプリカ、自動スケール、OpenAI互換のモデルエンドポイント。",
          "**タスク：** 単一ノードやクラスターでの学習などのジョブ。",
          "**ゲートウェイ：** 独自ドメインでHTTPS公開。",
          "**監視：** サーバー向けにOpenTelemetryとSentryを任意で利用。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**SSHフリートだけなら、ジョブもモデルへの要求も自社の機器とネットワーク内にとどめられます。** クラウドやdstack Skyを使うと処理は各事業者に移ります。",
          "コードと導入ガイドによれば、Sentryのアドレスを設定したときだけサーバーはSentryへエラー報告を送ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容の調査やコード監査をしていません。"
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
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[GPUStack](/ja/power-local-llm/gpustack-review)",
            "対応環境": "Linux、Windows、macOS",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "モデル配信向けクラスター管理"
          },
          {
            "アプリ": "[LLMKube](/ja/power-local-llm/llmkube-review)",
            "対応環境": "Linux・macOSノード",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "モデルをKubernetesリソース化"
          },
          {
            "アプリ": "[exo](/ja/power-local-llm/exo-review)",
            "対応環境": "macOS、Linux",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "1つのモデルを複数機に分割"
          }
        ],
        "note": "学習と配信で同じマシンを使うならdstackが向きます。各ツールの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "dstackは無料ですか",
            "a": "自己ホスト版は無料です。dstack Skyで購入する計算資源は有料です。"
          },
          {
            "q": "Kubernetesは必要ですか",
            "a": "いいえ。DockerのあるLinuxサーバーならSSHフリートで使えます。"
          },
          {
            "q": "GPUマシン1台でも使えますか",
            "a": "SSHフリートは1台でも構成できます。"
          },
          {
            "q": "モデルは付属しますか",
            "a": "いいえ。設定でモデルと配信フレームワークを指定します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "dstackはGPUマシンを共有し、ジョブとモデル公開を同じ方法で管理したいチーム向けです。1人でPC1台なら、デスクトップ向けの実行ツールのほうが手軽です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/dstackai/dstack), 2027年1月2日閲覧。",
          "[リリースページ](https://github.com/dstackai/dstack/releases/tag/0.22.14), 2027年1月2日閲覧。",
          "[ドキュメント](https://dstack.ai/docs/concepts/fleets), 2027年1月2日閲覧。",
          "[ドキュメント](https://dstack.ai/docs/concepts/services), 2027年1月2日閲覧。",
          "[インストールガイド](https://dstack.ai/docs/guides/server-deployment), 2027年1月2日閲覧。",
          "[運営者情報とプライバシーポリシー](https://dstack.ai/imprint), 2027年1月2日閲覧。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[GPUStackレビュー](/ja/power-local-llm/gpustack-review)",
          "[LLMKubeレビュー](/ja/power-local-llm/llmkube-review)",
          "[exoレビュー](/ja/power-local-llm/exo-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory): 全カタログ。"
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-zh.webp",
    "title": "dstack 评测：在自有 GPU 服务器上部署模型服务",
    "seoTitle": "dstack 评测：在自有 GPU 服务器上部署模型服务",
    "intro": "dstack 是面向 GPU 工作的开源控制平台，涵盖开发环境、训练任务和模型接口。最新版本为 2026年12月28日发布的 [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)，代码最后更新于 2026年12月30日。本文依据 2027年1月2日查阅的[代码仓库](https://github.com/dstackai/dstack)和[文档](https://dstack.ai/docs/concepts/fleets)；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "dstack 是开源控制平台，可把自有 GPU 服务器组成资源池，运行训练任务，并把模型作为带令牌认证的接口提供。本文介绍主机要求、安装方式、数据去向和注意事项。",
    "twitterDescription": "dstack：在自有 GPU 服务器上部署模型与训练。开源。",
    "audience": "自行运维 GPU 机器的平台与机器学习团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "dstack 评测",
    "targetKeywords": [
      "dstack 评测",
      "GPU 编排",
      "dstack SSH fleet",
      "自托管模型服务",
      "vLLM 部署",
      "dstack 安装"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstack 把现有的 GPU 机器组成资源池，用一个配置文件即可运行模型。** **服务器自行托管，云服务为可选项。**",
    "quickAnswerTop": {
      "zh": {
        "question": "dstack 能只在自己的服务器上提供模型吗",
        "answer": "可以：开发方称，用自己的 Linux 主机组建 SSH 集群时无需配置任何云后端。",
        "bullets": [
          "services 以令牌认证的接口发布模型。",
          "支持 NVIDIA、AMD、Google TPU 和 Tenstorrent。",
          "可接入 Kubernetes、Slurm 和多家 GPU 云。",
          "服务器支持 Linux、macOS 及 WSL 2 下的 Windows。"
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
        "label": "安装 dstack 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "dstack 是什么",
        "anchor": "what-is-dstack"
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
            "text": "dstack 是一套服务器加命令行工具，在多台 GPU 机器间调度训练和模型服务。"
          },
          {
            "type": "plain-terms",
            "text": "在简短文件里描述任务，dstack 找到机器并启动它。"
          }
        ],
        "items": [
          "开发方：慕尼黑的 dstack GmbH。",
          "部署：一条安装命令后运行 `dstack server`。",
          "价格：自托管按 MPL 2.0 免费。",
          "付费选项：托管的 dstack Sky 市场，采用预付额度。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、版本列表和文档。未做安装或测量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 dstack 之前",
        "content": "**开始前请规划主机条件和访问权限。**",
        "items": [
          "主机：[集群文档](https://dstack.ai/docs/concepts/fleets)要求带 systemd 的 Linux、Docker、免密 sudo 和已装好的 GPU 驱动。",
          "NVIDIA 驱动版本需足够新，文档按显卡型号列出所需 CUDA 版本。",
          "首次启动会显示管理员令牌，请像 root 密码一样保管。",
          "状态默认存于 `~/.dstack/server` 的 SQLite，生产环境建议使用 Postgres。",
          "agent skills 允许 AI 助手创建集群和提交任务，请限制可能产生的费用。"
        ],
        "note": "查阅日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "dstack 是什么",
        "content": [
          "**dstack 位于团队与硬件之间。** 用 YAML 描述集群、开发环境、任务、服务和存储卷。",
          "它本身不运行模型：服务会在容器中启动 vLLM 或 SGLang 等推理框架。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**服务器只需安装一次，成员用命令行客户端即可。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "服务器",
            "说明": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "项目": "Docker",
            "说明": "`dstackai/dstack` 镜像"
          },
          {
            "项目": "客户端",
            "说明": "`uv tool install dstack -U`"
          },
          {
            "项目": "下载",
            "说明": "[版本 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "项目": "官网",
            "说明": "[dstack.ai](https://dstack.ai)"
          },
          {
            "项目": "源代码",
            "说明": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "需要 Git 和 OpenSSH；服务器启动后在 `http://127.0.0.1:3000` 响应。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自文档，本文未做测试。**",
        "items": [
          "**SSH 集群：** 用地址和密钥加入现有服务器。",
          "**服务：** 副本组、自动扩缩和兼容 OpenAI 的模型接口。",
          "**任务：** 单节点或集群作业，例如训练。",
          "**网关：** 在自有域名下启用 HTTPS。",
          "**可观测性：** 服务器可选接入 OpenTelemetry 和 Sentry。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**仅用 SSH 集群时，任务和模型请求可以留在自己的机器和网络内。** 接入云后端或 dstack Sky 后，负载会交给相应服务商。",
          "根据服务器代码和部署指南，只有配置了 Sentry 地址，服务器才向 Sentry 发送错误报告。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[GPUStack](/zh/power-local-llm/gpustack-review)",
            "平台": "Linux、Windows、macOS",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "侧重模型服务的集群管理器"
          },
          {
            "应用": "[LLMKube](/zh/power-local-llm/llmkube-review)",
            "平台": "Linux、macOS 节点",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "把模型作为 Kubernetes 资源"
          },
          {
            "应用": "[exo](/zh/power-local-llm/exo-review)",
            "平台": "macOS、Linux",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "把单个模型分到多台设备"
          }
        ],
        "note": "训练与接口共用机器时可选 dstack。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "dstack 免费吗",
            "a": "自托管软件免费；通过 dstack Sky 购买的算力需付费。"
          },
          {
            "q": "必须用 Kubernetes 吗",
            "a": "不必，装有 Docker 的 Linux 服务器即可组建 SSH 集群。"
          },
          {
            "q": "只有一台 GPU 机器能用吗",
            "a": "SSH 集群可以只有一台主机。"
          },
          {
            "q": "自带模型吗",
            "a": "不带，需在配置中指定模型和推理框架。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "dstack 适合共享 GPU 机器、希望用同一方式管理任务和模型接口的团队。个人只有一台电脑时，桌面运行工具更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/dstackai/dstack), 2027年1月2日查阅。",
          "[版本发布页](https://github.com/dstackai/dstack/releases/tag/0.22.14), 2027年1月2日查阅。",
          "[文档](https://dstack.ai/docs/concepts/fleets), 2027年1月2日查阅。",
          "[文档](https://dstack.ai/docs/concepts/services), 2027年1月2日查阅。",
          "[安装指南](https://dstack.ai/docs/guides/server-deployment), 2027年1月2日查阅。",
          "[版本说明与隐私政策](https://dstack.ai/imprint), 2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[GPUStack 评测](/zh/power-local-llm/gpustack-review)",
          "[LLMKube 评测](/zh/power-local-llm/llmkube-review)",
          "[exo 评测](/zh/power-local-llm/exo-review)",
          "[本地AI软件目录](/zh/directory): 完整目录。"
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-ar.webp",
    "title": "مراجعة dstack: تقديم النماذج على خوادم GPU الخاصة بك",
    "seoTitle": "dstack: تقديم وتشغيل النماذج على خوادم GPU الخاصة بك",
    "intro": "dstack منصة تحكم مفتوحة المصدر لأعمال GPU: بيئات التطوير ومهام التدريب ونقاط وصول النماذج. أحدث إصدار هو [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14) بتاريخ 28 ديسمبر 2026، وآخر تحديث للشيفرة في 30 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/dstackai/dstack) و[التوثيق](https://dstack.ai/docs/concepts/fleets) المطّلع عليهما في 2 يناير 2027، ولم تثبّت PromptQuorum المنصة ولم تختبرها.",
    "metaDescription": "dstack منصة مفتوحة المصدر تجمع خوادم GPU لديك وتشغّل مهام التدريب وتقدّم النماذج عبر نقاط وصول محمية، مع متطلبات التثبيت وحدودها.",
    "twitterDescription": "dstack: النماذج والتدريب على خوادم GPU لديك. مفتوح المصدر.",
    "audience": "فرق المنصات وتعلّم الآلة التي تدير أجهزة GPU خاصة بها.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة dstack",
    "targetKeywords": [
      "مراجعة dstack",
      "تنسيق GPU",
      "dstack SSH fleet",
      "استضافة النماذج ذاتياً",
      "نشر vLLM",
      "تثبيت dstack"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**يجمع dstack أجهزة GPU الموجودة لديك ويشغّل عليها النماذج من ملف إعداد واحد.** **الخادم تستضيفه بنفسك والسحابة اختيارية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يقدّم dstack النماذج على خوادمك وحدها؟",
        "answer": "نعم: تقول الشركة إنه مع أسطول SSH من أجهزة Linux لديك لا يلزم إعداد أي خلفية سحابية.",
        "bullets": [
          "تنشر services النموذج مع تحقق برمز وصول.",
          "يدعم NVIDIA وAMD وGoogle TPU وTenstorrent.",
          "يمكن إضافة Kubernetes وSlurm وسحابات GPU كثيرة.",
          "يعمل الخادم على Linux وmacOS وWindows مع WSL 2."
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
        "label": "قبل تثبيت dstack",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو dstack؟",
        "anchor": "what-is-dstack"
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
        "label": "مسار البيانات والخصوصية",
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
            "text": "dstack خادم وأداة سطر أوامر توزّع التدريب وتقديم النماذج على أجهزة GPU."
          },
          {
            "type": "plain-terms",
            "text": "تصف المهمة في ملف قصير فيجد dstack جهازاً ويشغّلها."
          }
        ],
        "items": [
          "الشركة: dstack GmbH في ميونخ.",
          "الإعداد: أمر تثبيت واحد ثم `dstack server`.",
          "السعر: مجاني عند الاستضافة الذاتية برخصة MPL 2.0.",
          "خيار مدفوع: سوق dstack Sky المستضاف برصيد مسبق الدفع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى المستودع وقائمة الإصدارات والتوثيق. لم يُثبَّت أو يُقَس شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت dstack",
        "content": "**خطّط لمتطلبات الأجهزة والوصول قبل البدء.**",
        "items": [
          "الأجهزة: يشترط [توثيق الأساطيل](https://dstack.ai/docs/concepts/fleets) نظام Linux مع systemd وDocker وsudo دون كلمة مرور وتعريفات GPU مثبّتة.",
          "يجب أن تكون تعريفات NVIDIA حديثة بما يكفي، ويذكر التوثيق إصدارات CUDA لكل نوع بطاقة.",
          "يعرض الخادم رمز المسؤول عند أول تشغيل، فعامله معاملة كلمة مرور الجذر.",
          "تُحفظ الحالة في SQLite داخل `~/.dstack/server`، وتوصي الشركة بـ Postgres للإنتاج.",
          "تسمح agent skills لمساعدات الذكاء الاصطناعي بإنشاء أساطيل وإرسال مهام، فحدّد سقفاً للإنفاق."
        ],
        "note": "اطُّلع عليها في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "ما هو dstack؟",
        "content": [
          "**يقع dstack بين الفريق والعتاد.** تصف ملفات YAML الأساطيل وبيئات التطوير والمهام والخدمات ووحدات التخزين.",
          "لا يشغّل النماذج بنفسه: تبدأ الخدمة إطاراً مثل vLLM أو SGLang داخل حاوية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يُثبَّت الخادم مرة واحدة ويكفي الفريق العميل.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الخادم",
            "التفاصيل": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "البند": "Docker",
            "التفاصيل": "صورة `dstackai/dstack`"
          },
          {
            "البند": "العميل",
            "التفاصيل": "`uv tool install dstack -U`"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[الإصدار 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[dstack.ai](https://dstack.ai)"
          },
          {
            "البند": "الشيفرة",
            "التفاصيل": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "يلزم Git وOpenSSH، ويرد الخادم على `http://127.0.0.1:3000`."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من التوثيق ولم يُختبر أي منها هنا.**",
        "items": [
          "**أساطيل SSH:** إضافة خوادمك بالعنوان والمفتاح.",
          "**الخدمات:** نسخ متعددة وتوسّع تلقائي ونقاط متوافقة مع OpenAI.",
          "**المهام:** أعمال على عقدة أو عنقود مثل التدريب.",
          "**البوابات:** HTTPS على نطاقك الخاص.",
          "**المراقبة:** دمج اختياري مع OpenTelemetry وSentry للخادم."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**مع أساطيل SSH وحدها يمكن أن تبقى المهام وطلبات النماذج داخل أجهزتك وشبكتك.** وعند إضافة سحابة أو dstack Sky تنتقل الأحمال إلى أولئك المزودين.",
          "وفق شيفرة الخادم ودليل النشر، لا يرسل الخادم تقارير أخطاء إلى Sentry إلا إذا ضبطت عنوان Sentry."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقّق الشيفرة."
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
            "التطبيق": "[GPUStack](/ar/power-local-llm/gpustack-review)",
            "المنصات": "Linux وWindows وmacOS",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "مدير عناقيد لتقديم النماذج"
          },
          {
            "التطبيق": "[LLMKube](/ar/power-local-llm/llmkube-review)",
            "المنصات": "عقد Linux وmacOS",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "النماذج كموارد Kubernetes"
          },
          {
            "التطبيق": "[exo](/ar/power-local-llm/exo-review)",
            "المنصات": "macOS وLinux",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "يوزّع نموذجاً على أجهزة"
          }
        ],
        "note": "اختر dstack إذا تشاركت مهام التدريب والنقاط الأجهزة نفسها. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل dstack مجاني؟",
            "a": "البرنامج المستضاف ذاتياً مجاني، أما الحوسبة المشتراة عبر dstack Sky فمدفوعة."
          },
          {
            "q": "هل أحتاج إلى Kubernetes؟",
            "a": "لا، تعمل أساطيل SSH على خوادم Linux مع Docker."
          },
          {
            "q": "هل يكفي جهاز GPU واحد؟",
            "a": "يمكن أن يتكوّن أسطول SSH من جهاز واحد."
          },
          {
            "q": "هل يتضمّن نماذج؟",
            "a": "لا، تحدد النموذج وإطار التقديم في الإعداد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب dstack الفرق التي تتشارك أجهزة GPU وتريد إدارة المهام ونقاط النماذج بالطريقة نفسها. أما لشخص بحاسوب واحد فأداة تشغيل مكتبية أقل عناء."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/dstackai/dstack), اطُّلع عليه في 2 يناير 2027.",
          "[صفحة الإصدار](https://github.com/dstackai/dstack/releases/tag/0.22.14), اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق](https://dstack.ai/docs/concepts/fleets), اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق](https://dstack.ai/docs/concepts/services), اطُّلع عليه في 2 يناير 2027.",
          "[دليل التثبيت](https://dstack.ai/docs/guides/server-deployment), اطُّلع عليه في 2 يناير 2027.",
          "[بيانات الناشر وسياسة الخصوصية](https://dstack.ai/imprint), اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة GPUStack](/ar/power-local-llm/gpustack-review)",
          "[مراجعة LLMKube](/ar/power-local-llm/llmkube-review)",
          "[مراجعة exo](/ar/power-local-llm/exo-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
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
    "originalSource": "https://dstack.ai",
    "nugget": {
      "angle": "one control plane for own GPU servers, Kubernetes and clouds",
      "fact": "With SSH fleets, dstack turns existing Linux servers into a GPU pool without configuring any cloud backend and serves models on it as authenticated endpoints.",
      "sourceUrl": "https://github.com/dstackai/dstack",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/dstack-review-hero-ko.webp",
    "title": "dstack 리뷰: 내 GPU 서버에서 모델 서비스하기",
    "seoTitle": "dstack 리뷰: 내 GPU 서버에서 모델 서비스하기",
    "intro": "dstack은 개발 환경, 학습 작업, 모델 엔드포인트를 다루는 오픈 소스 GPU 관리 도구입니다. 최신 버전은 2026년 12월 28일의 [0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)이며 코드는 2026년 12월 30일에 마지막으로 갱신되었습니다. 이 글은 2027년 1월 2일에 확인한 [저장소](https://github.com/dstackai/dstack)와 [문서](https://dstack.ai/docs/concepts/fleets)를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "dstack은 보유한 GPU 서버를 하나로 묶어 학습 작업을 돌리고 모델을 토큰 인증 엔드포인트로 제공하는 오픈 소스 도구입니다. 요건과 주의점을 정리했습니다.",
    "twitterDescription": "dstack: 내 GPU 서버에서 모델 서비스와 학습. 오픈 소스.",
    "audience": "GPU 장비를 직접 운영하는 플랫폼·머신러닝 팀.",
    "readTime": "읽는 시간 5분",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "dstack 리뷰",
    "targetKeywords": [
      "dstack 리뷰",
      "GPU 오케스트레이션",
      "dstack SSH fleet",
      "모델 셀프 호스팅",
      "vLLM 배포",
      "dstack 설치"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "AMD",
      "Google TPU",
      "Tenstorrent"
    ],
    "leadAnswerBlock": "**dstack은 이미 가진 GPU 장비를 묶어 설정 파일 하나로 모델을 실행합니다.** **서버는 직접 호스팅하며 클라우드는 선택입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "dstack은 내 서버만으로 모델을 제공할 수 있나요",
        "answer": "가능합니다. 내 Linux 호스트로 SSH 플릿을 구성하면 클라우드 백엔드 설정이 필요 없다고 개발사는 설명합니다.",
        "bullets": [
          "services가 토큰 인증이 있는 모델 엔드포인트를 만듭니다.",
          "NVIDIA, AMD, Google TPU, Tenstorrent 지원.",
          "Kubernetes, Slurm, 여러 GPU 클라우드를 추가할 수 있습니다.",
          "서버는 Linux, macOS, WSL 2의 Windows에서 실행됩니다."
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
        "label": "dstack 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "dstack란",
        "anchor": "what-is-dstack"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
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
            "text": "dstack은 GPU 장비에 학습과 모델 서비스를 배정하는 서버와 CLI입니다."
          },
          {
            "type": "plain-terms",
            "text": "짧은 파일에 작업을 적으면 dstack이 장비를 찾아 실행합니다."
          }
        ],
        "items": [
          "개발사: 뮌헨의 dstack GmbH.",
          "설치: 명령 한 줄 후 `dstack server`.",
          "가격: 직접 호스팅은 MPL 2.0으로 무료.",
          "유료 선택: 선불 크레딧 방식의 dstack Sky."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 릴리스 목록, 문서를 바탕으로 했습니다. 설치나 측정은 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "dstack 설치 전 확인",
        "content": "**시작 전에 호스트 요건과 접근 권한을 정하세요.**",
        "items": [
          "호스트: [플릿 문서](https://dstack.ai/docs/concepts/fleets)는 systemd가 있는 Linux, Docker, 비밀번호 없는 sudo, GPU 드라이버를 요구합니다.",
          "NVIDIA 드라이버는 충분히 최신이어야 하며 카드 종류별 CUDA 버전이 문서에 나옵니다.",
          "처음 시작하면 관리자 토큰이 표시됩니다. root 비밀번호처럼 관리하세요.",
          "상태는 `~/.dstack/server`의 SQLite에 저장되며 운영 환경에는 Postgres가 권장됩니다.",
          "agent skills를 쓰면 AI가 플릿을 만들고 작업을 제출할 수 있으니 지출 한도를 두세요."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-dstack",
        "title": "dstack란",
        "content": [
          "**dstack은 팀과 하드웨어 사이에서 동작합니다.** YAML로 플릿, 개발 환경, 태스크, 서비스, 볼륨을 정의합니다.",
          "모델을 직접 실행하지 않고 서비스가 컨테이너에서 vLLM이나 SGLang 같은 프레임워크를 시작합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**서버는 한 번 설치하고 팀원은 클라이언트만 있으면 됩니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "서버",
            "내용": "`uv tool install \"dstack[all]\" -U`"
          },
          {
            "항목": "Docker",
            "내용": "`dstackai/dstack` 이미지"
          },
          {
            "항목": "클라이언트",
            "내용": "`uv tool install dstack -U`"
          },
          {
            "항목": "다운로드",
            "내용": "[릴리스 0.22.14](https://github.com/dstackai/dstack/releases/tag/0.22.14)"
          },
          {
            "항목": "웹사이트",
            "내용": "[dstack.ai](https://dstack.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[dstackai/dstack](https://github.com/dstackai/dstack)"
          }
        ],
        "note": "Git과 OpenSSH가 필요하며 서버는 `http://127.0.0.1:3000`에서 응답합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 문서에 따른 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**SSH 플릿:** 주소와 키로 기존 서버 추가.",
          "**서비스:** 복제 그룹, 자동 확장, OpenAI 호환 모델 엔드포인트.",
          "**태스크:** 단일 노드나 클러스터에서 학습 등의 작업.",
          "**게이트웨이:** 자체 도메인의 HTTPS.",
          "**관측:** 서버용 OpenTelemetry와 Sentry 선택 연동."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**SSH 플릿만 쓰면 작업과 모델 요청이 내 장비와 네트워크 안에 둘 수 있습니다.** 클라우드 백엔드나 dstack Sky를 쓰면 해당 업체로 옮겨 갑니다.",
          "서버 코드와 배포 안내에 따르면 Sentry 주소를 설정한 경우에만 서버가 Sentry로 오류 보고를 보냅니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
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
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[GPUStack](/ko/power-local-llm/gpustack-review)",
            "플랫폼": "Linux, Windows, macOS",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "모델 서빙 중심 클러스터 관리"
          },
          {
            "앱": "[LLMKube](/ko/power-local-llm/llmkube-review)",
            "플랫폼": "Linux·macOS 노드",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "모델을 Kubernetes 리소스로"
          },
          {
            "앱": "[exo](/ko/power-local-llm/exo-review)",
            "플랫폼": "macOS, Linux",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "한 모델을 여러 기기에 분산"
          }
        ],
        "note": "학습과 서비스가 같은 장비를 쓰면 dstack이 맞습니다. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "dstack은 무료인가요",
            "a": "직접 호스팅하는 소프트웨어는 무료이며 dstack Sky에서 산 연산 자원은 과금됩니다."
          },
          {
            "q": "Kubernetes가 필요한가요",
            "a": "아니요, Docker가 있는 Linux 서버면 SSH 플릿을 쓸 수 있습니다."
          },
          {
            "q": "GPU 장비 한 대로도 되나요",
            "a": "SSH 플릿은 호스트 한 대로 구성할 수 있습니다."
          },
          {
            "q": "모델이 포함되나요",
            "a": "아니요, 설정에서 모델과 서빙 프레임워크를 지정합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "dstack은 GPU 장비를 함께 쓰며 작업과 모델 엔드포인트를 같은 방식으로 관리하려는 팀에 맞습니다. PC 한 대를 혼자 쓴다면 데스크톱 실행 도구가 더 간편합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/dstackai/dstack), 2027년 1월 2일 확인.",
          "[릴리스 페이지](https://github.com/dstackai/dstack/releases/tag/0.22.14), 2027년 1월 2일 확인.",
          "[문서](https://dstack.ai/docs/concepts/fleets), 2027년 1월 2일 확인.",
          "[문서](https://dstack.ai/docs/concepts/services), 2027년 1월 2일 확인.",
          "[설치 안내](https://dstack.ai/docs/guides/server-deployment), 2027년 1월 2일 확인.",
          "[운영자 정보와 개인정보 처리방침](https://dstack.ai/imprint), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[GPUStack 리뷰](/ko/power-local-llm/gpustack-review)",
          "[LLMKube 리뷰](/ko/power-local-llm/llmkube-review)",
          "[exo 리뷰](/ko/power-local-llm/exo-review)",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
