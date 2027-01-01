// TensorFlow Serving Review: Unencrypted gRPC by Default
// Slug: tensorflow-serving-review
// Sources (read 2026-12-25, no hands-on testing): tensorflow.org/tfx/guide/serving, github.com/tensorflow/serving (README, g3doc docker/setup/serving_config,
// model_servers/main.cc, release 2.22.0, issue 1948). No prices.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://www.tensorflow.org/tfx/guide/serving",
    "nugget": {
      "angle": "several model versions side by side over gRPC and REST",
      "fact": "The README and guide describe serving multiple models or model versions concurrently over gRPC and HTTP, with canary rollouts and A/B tests, without changing client code.",
      "sourceUrl": "https://github.com/tensorflow/serving",
      "readDate": "2027-01-01"
    },
    "title": "TensorFlow Serving Review: Versioned gRPC and REST Serving",
    "seoTitle": "TensorFlow Serving Review: Versioned gRPC and REST Serving",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) is an Apache-2.0 server that puts trained models behind gRPC and HTTP endpoints. This review draws on the official guide, the repository, its documentation, the 2.22.0 release notes and part of the server source.",
    "metaDescription": "TensorFlow Serving review: serve several model versions over gRPC and REST on your own servers. Docker and APT setup, security and alternatives.",
    "twitterDescription": "TensorFlow Serving: several model versions side by side, gRPC and REST, request batching, on your own hardware.",
    "audience": "Developers and platform teams who need to serve trained TensorFlow models on their own machines or clusters.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving review",
    "targetKeywords": [
      "tensorflow serving review",
      "tensorflow serving docker",
      "tensorflow model server",
      "tensorflow serving alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Serving can serve several versions of a model side by side over gRPC and REST, so you can roll out a new version while clients keep the same interface.** It runs on hardware you control. Secure it before exposing it: gRPC is unencrypted unless you supply SSL or ALTS settings, and the REST port is plain HTTP.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes TensorFlow Serving worth using?",
        "answer": "Versioned model serving: canary rollouts, A/B tests and request batching over gRPC or REST. It is a model server for developers, not a chat app, and the project documentation describes no OpenAI-compatible API.",
        "bullets": [
          "Takes models exported in the SavedModel format.",
          "Docker is the route the project recommends.",
          "APT packages are built for amd64 Linux."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is TensorFlow Serving?",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up TensorFlow Serving",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Care Points",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "TensorFlow Serving loads trained models, manages their versions and answers prediction requests over gRPC or REST."
          },
          {
            "type": "plain-terms",
            "text": "You train a model, export it, point this server at the folder, and other programs on your network can ask it for results."
          }
        ],
        "items": [
          "Maintenance: version 2.22.0 was released on 16 December 2026, and the latest commit is dated 1 January 2027.",
          "Serving: several models or versions side by side, canary rollouts and request batching.",
          "GPU: a separate Docker image for NVIDIA cards.",
          "Models: SavedModel files from TensorFlow, extendable to other model types."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested TensorFlow Serving. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Protect the ports.** The code falls back to insecure gRPC credentials when no SSL file or ALTS flag is set, and we found no API key option among the flags.",
          "**Check your chip.** An open issue reports that the Docker container does not work on Macs with Apple M1; that is a user report.",
          "**Read the 2.22.0 notes.** REST/JSON inputs nested deeper than 256 levels are now rejected.",
          "**Export first.** You need a SavedModel before the server has anything to serve."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "What Is TensorFlow Serving?",
        "content": [
          "**TensorFlow Serving is the serving half of a machine learning workflow: it does inference, not training.** Clients keep the same interface while you roll out new model versions.",
          "It can group single requests into batches for the GPU, reload a model configuration file at an interval and expose monitoring for Prometheus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker (CPU)",
            "How to get it": "`docker pull tensorflow/serving`"
          },
          {
            "Option": "Docker (NVIDIA GPU)",
            "How to get it": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "Option": "APT (amd64)",
            "How to get it": "`tensorflow-model-server`, after adding the project’s package source"
          },
          {
            "Option": "Official guide",
            "How to get it": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "Option": "Source code",
            "How to get it": "[tensorflow/serving](https://github.com/tensorflow/serving), Apache-2.0"
          }
        ],
        "note": "Free and open source. The Docker images expose port 8500 for gRPC and 8501 for REST. GPU use also needs current NVIDIA drivers and the NVIDIA container tooling."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up TensorFlow Serving",
        "content": [
          "**The order follows the project’s Docker guide.**"
        ],
        "numberedItems": [
          "Install Docker.",
          "Pull the image with `docker pull tensorflow/serving`.",
          "Export your trained model in the SavedModel format into a numbered version folder.",
          "Start the server: `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "Send a prediction request to `http://localhost:8501/v1/models/my_model:predict`.",
          "Before opening the ports to a network, configure SSL or ALTS for gRPC, and put a proxy with encryption and access control in front of the REST port."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**CPU:** the standard Docker image; a universal APT package covers processors without the optimised instructions.",
          "**GPU:** the `latest-gpu` image needs NVIDIA drivers and the NVIDIA container tooling.",
          "**Platform:** APT packages are built for amd64 Linux.",
          "**Memory:** depends on the models you load."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Format:** SavedModel exports from TensorFlow run entirely on your own machine or cluster.",
          "**Several models:** list them in a model configuration file, which the server can reload at an interval.",
          "**Other model types:** possible through extensions that you write or add."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "items": [
          "**Two interfaces.** gRPC and a REST prediction API.",
          "**Versions.** Several versions of one model can be served at once, which supports A/B tests.",
          "**Batching.** A scheduler with configurable latency limits.",
          "**Old CPUs.** A universal APT package exists for processors without the optimised instructions."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Single model test.** Serve one SavedModel in Docker and query it with `curl` over REST.",
          "**Rolling out a new version.** Add the new version next to the old one and shift traffic gradually.",
          "**Busy endpoint.** Start with `--enable_batching` to group requests, especially on GPUs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Open ports.** Without SSL or ALTS, gRPC is unencrypted; neither setting covers the REST port.",
          "**Expecting batching by default.** It is off until you pass `--enable_batching`.",
          "**Wrong image for the task.** The [Docker guide](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md) warns that GPU-bound operations will not run on the CPU.",
          "**Deeply nested REST input.** Since 2.22.0, JSON nested deeper than 256 levels is rejected."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Care Points",
        "content": [
          "**Requests go to the server you run, so prediction data stays on that machine or cluster unless your own setup forwards it.** Who can reach the server is for you to decide.",
          "For gRPC the server offers an SSL configuration file and Google ALTS. Neither covers the REST port. Keep REST, and gRPC without these settings, on a private network or behind a proxy that handles encryption and access."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Teams already using TensorFlow** that want a stable inference endpoint.",
          "**Operators with Docker or Kubernetes** who can handle network security.",
          "**Not chat users:** pick a local LLM app for that."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[KServe](/power-local-llm/kserve-review)",
            "Platforms": "Linux (Kubernetes)",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Model-serving platform on Kubernetes for generative and predictive models"
          },
          {
            "App": "[OpenLLM](/power-local-llm/openllm-review)",
            "Platforms": "Docker / Kubernetes, pip",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Runs open language models behind an OpenAI-compatible API"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can it run without Docker?",
            "a": "Yes, through the APT package or a source build, although the setup guide calls Docker the easiest route."
          },
          {
            "q": "Can it serve non-TensorFlow models?",
            "a": "The README says it can be extended to other model types and data; that means writing or adding the extension."
          },
          {
            "q": "Does a GPU image run on the CPU?",
            "a": "The Docker guide warns that operations bound to the GPU will not run on the CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TensorFlow Serving fits people who already have SavedModels and want a server with version control and batching. It is not a shortcut to a private chatbot, and you have to add network protection yourself."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TensorFlow guide: Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[Repository and README](https://github.com/tensorflow/serving)",
          "[Release notes 2.22.0](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Docker guide](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[Installation guide](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[Source: main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Issue 1948 (user report on Apple M1)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[KServe Review](/power-local-llm/kserve-review): Model-serving platform on Kubernetes for generative and predictive models",
          "[OpenLLM Review](/power-local-llm/openllm-review): Runs open language models behind an OpenAI-compatible API",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TensorFlow Serving Review: Versioned gRPC and REST Serving",
      "description": "TensorFlow Serving review: serve several model versions over gRPC and REST on your own servers. Docker and APT setup, security and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/tensorflow-serving-review",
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
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "TensorFlow Serving"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tensorflow-serving-review"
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
          "name": "TensorFlow Serving Review",
          "item": "https://www.promptquorum.com/power-local-llm/tensorflow-serving-review"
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
    "theme": "Overview & Reference",
    "title": "TensorFlow Serving Review: Modellversionen bereitstellen",
    "seoTitle": "TensorFlow Serving Review: Modellversionen bereitstellen",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) ist ein Apache-2.0-Server, der trainierte Modelle hinter gRPC- und HTTP-Endpunkten bereitstellt. Diese Rezension stützt sich auf den offiziellen Leitfaden, Repository, Dokumentation, die Release Notes 2.22.0 und Teile des Servercodes.",
    "metaDescription": "TensorFlow Serving: mehrere Modellversionen per gRPC und REST auf eigenen Servern bereitstellen. Mit Docker, APT, Sicherheit und Alternativen.",
    "twitterDescription": "TensorFlow Serving: mehrere Modellversionen nebeneinander, gRPC und REST, Request-Batching, auf eigener Hardware.",
    "audience": "Entwickler und Plattformteams, die trainierte TensorFlow-Modelle auf eigenen Rechnern oder Clustern bereitstellen wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving rezension",
    "targetKeywords": [
      "tensorflow serving rezension",
      "tensorflow serving docker",
      "tensorflow model server",
      "tensorflow serving alternative"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Serving stellt mehrere Versionen eines Modells nebeneinander per gRPC und REST bereit, sodass Sie eine neue Version ausrollen, während Clients dieselbe Schnittstelle behalten.** Es läuft auf Ihrer eigenen Hardware. Sichern Sie es vor dem Öffnen ab: gRPC ist ohne SSL- oder ALTS-Einstellungen unverschlüsselt, und der REST-Port spricht reines HTTP.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich TensorFlow Serving?",
        "answer": "Versioniertes Model Serving: Canary-Rollouts, A/B-Tests und Request-Batching per gRPC oder REST. Es ist ein Modellserver für Entwickler, keine Chat-App, und die Projektdokumentation beschreibt keine OpenAI-kompatible API.",
        "bullets": [
          "Nimmt Modelle im SavedModel-Format entgegen.",
          "Das Projekt empfiehlt den Weg über Docker.",
          "Die APT-Pakete sind für Linux auf amd64 gebaut."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist TensorFlow Serving?",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "TensorFlow Serving einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Vorsichtspunkte",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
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
            "text": "TensorFlow Serving lädt trainierte Modelle, verwaltet ihre Versionen und beantwortet Vorhersageanfragen über gRPC oder REST."
          },
          {
            "type": "plain-terms",
            "text": "Sie trainieren ein Modell, exportieren es, zeigen diesem Server den Ordner, und andere Programme in Ihrem Netz können Ergebnisse abfragen."
          }
        ],
        "items": [
          "Pflege: Version 2.22.0 erschien am 16. Dezember 2026, der neueste Commit stammt vom 1. Januar 2027.",
          "Betrieb: mehrere Modelle oder Versionen nebeneinander, Canary-Ausrollen und Bündeln von Anfragen.",
          "GPU: ein eigenes Docker-Image für NVIDIA-Karten.",
          "Modelle: SavedModel-Dateien aus TensorFlow, auf andere Modelltypen erweiterbar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat TensorFlow Serving nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Schützen Sie die Ports.** Ohne SSL-Datei oder ALTS-Schalter nutzt der Code unverschlüsselte gRPC-Zugangsdaten, und unter den Schaltern fanden wir keine Option für API-Schlüssel.",
          "**Prüfen Sie Ihren Chip.** Ein offenes Issue berichtet, dass der Docker-Container auf Macs mit Apple M1 nicht funktioniert; das ist ein Nutzerbericht.",
          "**Lesen Sie die Notizen zu 2.22.0.** REST/JSON-Eingaben mit mehr als 256 Verschachtelungsebenen werden nun abgelehnt.",
          "**Zuerst exportieren.** Ohne SavedModel hat der Server nichts auszuliefern."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "Was ist TensorFlow Serving?",
        "content": [
          "**TensorFlow Serving übernimmt den Bereitstellungsteil eines Machine-Learning-Ablaufs: Inferenz, nicht Training.** Clients behalten dieselbe Schnittstelle, während Sie neue Modellversionen ausrollen.",
          "Der Server kann Einzelanfragen für die GPU bündeln, eine Modell-Konfigurationsdatei in Abständen neu laden und Messwerte für Prometheus liefern."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Docker (CPU)",
            "Bezugsweg": "`docker pull tensorflow/serving`"
          },
          {
            "Option": "Docker (NVIDIA-GPU)",
            "Bezugsweg": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "Option": "APT (amd64)",
            "Bezugsweg": "`tensorflow-model-server`, nach Hinzufügen der Paketquelle des Projekts"
          },
          {
            "Option": "Offizieller Leitfaden",
            "Bezugsweg": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[tensorflow/serving](https://github.com/tensorflow/serving), Apache-2.0"
          }
        ],
        "note": "Kostenlos und quelloffen. Die Docker-Images nutzen Port 8500 für gRPC und 8501 für REST. Für die GPU braucht es zusätzlich aktuelle NVIDIA-Treiber und die NVIDIA-Container-Werkzeuge."
      },
      "setup": {
        "id": "setup",
        "title": "TensorFlow Serving einrichten",
        "content": [
          "**Die Reihenfolge folgt dem Docker-Leitfaden des Projekts.**"
        ],
        "numberedItems": [
          "Installieren Sie Docker.",
          "Laden Sie das Image mit `docker pull tensorflow/serving`.",
          "Exportieren Sie Ihr Modell im SavedModel-Format in einen nummerierten Versionsordner.",
          "Starten Sie den Server: `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "Senden Sie eine Vorhersageanfrage an `http://localhost:8501/v1/models/my_model:predict`.",
          "Bevor Sie die Ports ins Netz öffnen: SSL oder ALTS für gRPC einrichten und vor den REST-Port einen Proxy mit Verschlüsselung und Zugriffskontrolle schalten."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**CPU:** das Standard-Docker-Image; ein Universal-APT-Paket deckt Prozessoren ohne die optimierten Befehle ab.",
          "**GPU:** Das Image `latest-gpu` braucht NVIDIA-Treiber und die NVIDIA-Container-Werkzeuge.",
          "**Plattform:** APT-Pakete gibt es für amd64-Linux.",
          "**Speicher:** hängt von den geladenen Modellen ab."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "**Format:** SavedModel-Exporte aus TensorFlow laufen vollständig auf Ihrem Rechner oder Cluster.",
          "**Mehrere Modelle:** in einer Modellkonfigurationsdatei auflisten, die der Server regelmäßig neu laden kann.",
          "**Andere Modelltypen:** über Erweiterungen möglich, die Sie schreiben oder ergänzen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "items": [
          "**Zwei Schnittstellen.** gRPC und eine REST-API für Vorhersagen.",
          "**Versionen.** Mehrere Versionen eines Modells lassen sich parallel bedienen, etwa für A/B-Tests.",
          "**Batching.** Ein Scheduler mit einstellbaren Latenzgrenzen.",
          "**Ältere CPUs.** Ein universelles APT-Paket ist für Prozessoren ohne die optimierten Befehlssätze gedacht."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Test mit einem Modell.** Ein SavedModel in Docker bereitstellen und per `curl` über REST abfragen.",
          "**Neue Version ausrollen.** Neue neben alter Version laden und den Verkehr schrittweise umlenken.",
          "**Viel Last.** Mit `--enable_batching` Anfragen bündeln, besonders auf GPUs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Offene Ports.** Ohne SSL oder ALTS ist gRPC unverschlüsselt; für den REST-Port gilt keine der beiden Einstellungen.",
          "**Batching erwarten.** Es ist aus, bis Sie `--enable_batching` setzen.",
          "**Falsches Image.** Der [Docker-Leitfaden](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md) warnt, dass GPU-gebundene Operationen nicht auf der CPU laufen.",
          "**Tief verschachtelte REST-Eingaben.** Seit 2.22.0 wird JSON mit mehr als 256 Ebenen abgelehnt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Vorsichtspunkte",
        "content": [
          "**Anfragen gehen an den Server, den Sie selbst betreiben; die Daten bleiben auf diesem Rechner oder Cluster, sofern Ihr Aufbau sie nicht weiterleitet.** Wer den Server erreicht, legen Sie fest.",
          "Für gRPC bietet der Server eine SSL-Konfigurationsdatei und Google ALTS. Beides gilt nicht für den REST-Port. REST sowie gRPC ohne diese Einstellungen sollten in einem privaten Netz bleiben oder hinter einem Proxy liegen, der Verschlüsselung und Zugriff regelt."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Teams, die bereits TensorFlow nutzen** und einen stabilen Inferenz-Endpunkt möchten.",
          "**Betreiber mit Docker oder Kubernetes**, die die Netzwerksicherheit selbst übernehmen können.",
          "**Nicht für Chat-Nutzer:** Dafür eignet sich eine lokale LLM-App."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[KServe](/de/power-local-llm/kserve-review)",
            "Plattformen": "Linux (Kubernetes)",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Plattform auf Kubernetes für generative und vorhersagende Modelle"
          },
          {
            "App": "[OpenLLM](/de/power-local-llm/openllm-review)",
            "Plattformen": "Docker / Kubernetes, pip",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Betreibt offene Sprachmodelle hinter einer OpenAI-kompatiblen API"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Geht es auch ohne Docker?",
            "a": "Ja, über das APT-Paket oder einen Build aus dem Quellcode, wobei der Leitfaden Docker als einfachsten Weg nennt."
          },
          {
            "q": "Kann es andere Modelle als TensorFlow bedienen?",
            "a": "Laut README lässt es sich auf andere Modelltypen und Daten erweitern; dafür muss die Erweiterung geschrieben oder ergänzt werden."
          },
          {
            "q": "Läuft ein GPU-Image auch auf der CPU?",
            "a": "Die Docker-Anleitung warnt, dass an die GPU gebundene Operationen nicht auf der CPU laufen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "TensorFlow Serving passt zu allen, die bereits SavedModels haben und einen Server mit Versionsverwaltung und Batching suchen. Es ist keine Abkürzung zum privaten Chatbot, und den Netzwerkschutz müssen Sie selbst ergänzen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[TensorFlow-Leitfaden: Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[Repository und README](https://github.com/tensorflow/serving)",
          "[Release-Notes 2.22.0](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Docker-Anleitung](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[Installationsanleitung](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[Quellcode: main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Issue 1948 (Nutzerbericht zu Apple M1)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[KServe Rezension](/de/power-local-llm/kserve-review): Plattform auf Kubernetes für generative und vorhersagende Modelle",
          "[OpenLLM Rezension](/de/power-local-llm/openllm-review): Betreibt offene Sprachmodelle hinter einer OpenAI-kompatiblen API",
          "[Verzeichnis für lokale KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Overview & Reference",
    "title": "Avis TensorFlow Serving : versions via gRPC et REST",
    "seoTitle": "Avis TensorFlow Serving : versions via gRPC et REST",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) est un serveur Apache-2.0 qui expose des modèles entraînés en gRPC et HTTP. Cet avis s’appuie sur le guide officiel, le dépôt, sa documentation, les notes de la version 2.22.0 et une partie du code du serveur.",
    "metaDescription": "Avis TensorFlow Serving : servir plusieurs versions de modèles en gRPC et REST sur vos serveurs. Avec Docker, APT, sécurité et alternatives.",
    "twitterDescription": "TensorFlow Serving : plusieurs versions côte à côte, gRPC et REST, regroupement des requêtes, sur votre matériel.",
    "audience": "Développeurs et équipes plateforme qui doivent servir des modèles TensorFlow entraînés sur leurs propres machines ou clusters.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving avis",
    "targetKeywords": [
      "tensorflow serving avis",
      "tensorflow serving docker",
      "tensorflow model server",
      "alternative tensorflow serving"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Serving sert plusieurs versions d’un modèle côte à côte en gRPC et REST : vous déployez une nouvelle version sans changer l’interface des clients.** Il tourne sur votre matériel. Sécurisez-le avant de l’exposer : gRPC n’est pas chiffré sans réglages SSL ou ALTS, et le port REST est en HTTP simple.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi utiliser TensorFlow Serving ?",
        "answer": "Le service de modèles versionnés : déploiements canari, tests A/B et regroupement des requêtes en gRPC ou REST. C’est un serveur de modèles pour développeurs, pas une appli de chat, et la documentation du projet ne décrit pas d’API compatible OpenAI.",
        "bullets": [
          "Accepte des modèles exportés au format SavedModel.",
          "Le projet recommande de passer par Docker.",
          "Les paquets APT sont construits pour Linux amd64."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que TensorFlow Serving ?",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer et configurer TensorFlow Serving",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et précautions",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
            "text": "TensorFlow Serving charge des modèles entraînés, gère leurs versions et répond aux demandes de prédiction en gRPC ou REST."
          },
          {
            "type": "plain-terms",
            "text": "Vous entraînez un modèle, vous l’exportez, vous indiquez le dossier à ce serveur, et d’autres programmes de votre réseau peuvent l’interroger."
          }
        ],
        "items": [
          "Maintenance : la version 2.22.0 est sortie le 16 décembre 2026 et le dernier commit date du 1er janvier 2027.",
          "Service : plusieurs modèles ou versions en parallèle, déploiements progressifs et regroupement des requêtes.",
          "GPU : une image Docker distincte pour les cartes NVIDIA.",
          "Modèles : fichiers SavedModel de TensorFlow, extensible à d’autres types."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé TensorFlow Serving en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Protégez les ports.** Sans fichier SSL ni option ALTS, le code utilise des identifiants gRPC non sécurisés, et nous n’avons trouvé aucune option de clé d’API parmi les paramètres.",
          "**Vérifiez votre puce.** Un ticket ouvert signale que le conteneur Docker ne fonctionne pas sur les Mac Apple M1 ; il s’agit d’un témoignage d’utilisateur.",
          "**Lisez les notes 2.22.0.** Les entrées REST/JSON imbriquées sur plus de 256 niveaux sont désormais refusées.",
          "**Exportez d’abord.** Sans SavedModel, le serveur n’a rien à servir."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "Qu’est-ce que TensorFlow Serving ?",
        "content": [
          "**TensorFlow Serving assure la partie mise en service d’un flux d’apprentissage automatique : l’inférence, pas l’entraînement.** Les clients gardent la même interface pendant que vous déployez de nouvelles versions.",
          "Il peut regrouper des requêtes pour le GPU, recharger périodiquement un fichier de configuration des modèles et fournir des métriques à Prometheus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker (CPU)",
            "Comment l’obtenir": "`docker pull tensorflow/serving`"
          },
          {
            "Option": "Docker (GPU NVIDIA)",
            "Comment l’obtenir": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "Option": "APT (amd64)",
            "Comment l’obtenir": "`tensorflow-model-server`, après ajout du dépôt de paquets du projet"
          },
          {
            "Option": "Guide officiel",
            "Comment l’obtenir": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[tensorflow/serving](https://github.com/tensorflow/serving), Apache-2.0"
          }
        ],
        "note": "Gratuit et open source. Les images Docker exposent le port 8500 pour gRPC et 8501 pour REST. L’usage du GPU demande aussi des pilotes NVIDIA à jour et les outils NVIDIA pour conteneurs."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer TensorFlow Serving",
        "content": [
          "**L’ordre suit le guide Docker du projet.**"
        ],
        "numberedItems": [
          "Installez Docker.",
          "Téléchargez l’image avec `docker pull tensorflow/serving`.",
          "Exportez votre modèle au format SavedModel dans un dossier de version numéroté.",
          "Démarrez le serveur : `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "Envoyez une requête de prédiction à `http://localhost:8501/v1/models/my_model:predict`.",
          "Avant d’ouvrir les ports au réseau, configurez SSL ou ALTS pour gRPC et placez devant le port REST un proxy qui gère chiffrement et accès."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**CPU :** l’image Docker standard ; un paquet APT universel couvre les processeurs sans les instructions optimisées.",
          "**GPU :** l’image `latest-gpu` demande les pilotes NVIDIA et les outils de conteneur NVIDIA.",
          "**Plateforme :** les paquets APT visent Linux amd64.",
          "**Mémoire :** selon les modèles chargés."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Format :** les exports SavedModel de TensorFlow tournent entièrement sur votre machine ou cluster.",
          "**Plusieurs modèles :** listez-les dans un fichier de configuration que le serveur peut recharger à intervalle.",
          "**Autres types de modèles :** possibles via des extensions à écrire ou ajouter."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "items": [
          "**Deux interfaces.** gRPC et une API REST de prédiction.",
          "**Versions.** Plusieurs versions d’un modèle peuvent être servies en même temps, pratique pour les tests A/B.",
          "**Regroupement.** Un ordonnanceur avec des limites de latence réglables.",
          "**Anciens processeurs.** Un paquet APT universel existe pour les processeurs sans les instructions optimisées."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Test d’un modèle.** Servez un SavedModel dans Docker et interrogez-le avec `curl` en REST.",
          "**Déployer une version.** Ajoutez la nouvelle à côté de l’ancienne et basculez le trafic progressivement.",
          "**Point d’accès chargé.** Activez `--enable_batching` pour regrouper les requêtes, surtout sur GPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ports ouverts.** Sans SSL ni ALTS, gRPC n’est pas chiffré ; aucun de ces réglages ne couvre le port REST.",
          "**Attendre le regroupement par défaut.** Il est désactivé sans `--enable_batching`.",
          "**Mauvaise image.** Le [guide Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md) avertit que les opérations liées au GPU ne tournent pas sur CPU.",
          "**Entrée REST très imbriquée.** Depuis la 2.22.0, un JSON de plus de 256 niveaux est refusé."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et précautions",
        "content": [
          "**Les requêtes vont au serveur que vous exploitez : les données restent sur cette machine ou ce cluster, sauf si votre installation les transmet.** À vous de décider qui peut l’atteindre.",
          "Pour gRPC, le serveur propose un fichier de configuration SSL et Google ALTS. Aucun ne couvre le port REST. Gardez REST, et gRPC sans ces réglages, sur un réseau privé ou derrière un proxy qui gère chiffrement et accès."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les équipes déjà sur TensorFlow** qui veulent un point d’inférence stable.",
          "**Les exploitants avec Docker ou Kubernetes** capables de gérer la sécurité réseau.",
          "**Pas pour discuter :** choisissez une application LLM locale."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[KServe](/fr/power-local-llm/kserve-review)",
            "Plateformes": "Linux (Kubernetes)",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Plateforme de service de modèles génératifs et prédictifs sur Kubernetes"
          },
          {
            "Application": "[OpenLLM](/fr/power-local-llm/openllm-review)",
            "Plateformes": "Docker / Kubernetes, pip",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Exécute des modèles de langage ouverts derrière une API compatible OpenAI"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on l’utiliser sans Docker ?",
            "a": "Oui, avec le paquet APT ou une compilation depuis les sources, même si le guide présente Docker comme la voie la plus simple."
          },
          {
            "q": "Sert-il des modèles autres que TensorFlow ?",
            "a": "Le README indique qu’on peut l’étendre à d’autres types de modèles et de données, à condition d’écrire ou d’ajouter l’extension."
          },
          {
            "q": "Une image GPU tourne-t-elle sur CPU ?",
            "a": "Le guide Docker prévient que les opérations liées au GPU ne s’exécutent pas sur le CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TensorFlow Serving convient à qui possède déjà des SavedModels et veut un serveur avec gestion des versions et regroupement. Ce n’est pas un raccourci vers un chatbot privé, et la protection réseau reste à votre charge."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Guide TensorFlow : Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[Dépôt et README](https://github.com/tensorflow/serving)",
          "[Notes de version 2.22.0](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Guide Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[Guide d’installation](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[Code source : main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Ticket 1948 (témoignage sur Apple M1)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[KServe Review](/fr/power-local-llm/kserve-review): Plateforme de service de modèles génératifs et prédictifs sur Kubernetes",
          "[OpenLLM Review](/fr/power-local-llm/openllm-review): Exécute des modèles de langage ouverts derrière une API compatible OpenAI",
          "[Répertoire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "theme": "Overview & Reference",
    "title": "Análisis de TensorFlow Serving: versiones por gRPC y REST",
    "seoTitle": "Análisis de TensorFlow Serving: versiones por gRPC y REST",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) es un servidor Apache-2.0 que expone modelos entrenados mediante gRPC y HTTP. Este análisis se basa en la guía oficial, el repositorio, su documentación, las notas de la versión 2.22.0 y parte del código del servidor.",
    "metaDescription": "Análisis de TensorFlow Serving: sirve varias versiones de modelos por gRPC y REST en tus servidores. Con Docker, APT, seguridad y alternativas.",
    "twitterDescription": "TensorFlow Serving: varias versiones de modelo a la vez, gRPC y REST, agrupación de peticiones, en tu hardware.",
    "audience": "Desarrolladores y equipos de plataforma que necesitan servir modelos TensorFlow entrenados en sus propios equipos o clústeres.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving análisis",
    "targetKeywords": [
      "tensorflow serving análisis",
      "tensorflow serving docker",
      "tensorflow model server",
      "alternativa a tensorflow serving"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Serving sirve varias versiones de un modelo a la vez por gRPC y REST, así que puedes desplegar una nueva mientras los clientes usan la misma interfaz.** Funciona en tu propio hardware. Protégelo antes de exponerlo: gRPC va sin cifrar salvo que configures SSL o ALTS, y el puerto REST es HTTP sin cifrar.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena usar TensorFlow Serving?",
        "answer": "Por el servicio de modelos con versiones: despliegues canario, pruebas A/B y agrupación de peticiones por gRPC o REST. Es un servidor de modelos para desarrolladores, no una app de chat, y la documentación del proyecto no describe una API compatible con OpenAI.",
        "bullets": [
          "Admite modelos exportados en formato SavedModel.",
          "El proyecto recomienda usar Docker.",
          "Los paquetes APT están compilados para Linux amd64."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es TensorFlow Serving?",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar TensorFlow Serving",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Soporte de modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y precauciones",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TensorFlow Serving carga modelos entrenados, gestiona sus versiones y responde a peticiones de predicción por gRPC o REST."
          },
          {
            "type": "plain-terms",
            "text": "Entrenas un modelo, lo exportas, indicas la carpeta a este servidor y otros programas de tu red pueden pedirle resultados."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.22.0 salió el 16 de diciembre de 2026 y el último commit es del 1 de enero de 2027.",
          "Servicio: varios modelos o versiones a la vez, despliegues graduales y agrupación de peticiones.",
          "GPU: una imagen Docker aparte para tarjetas NVIDIA.",
          "Modelos: archivos SavedModel de TensorFlow, ampliable a otros tipos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado TensorFlow Serving de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Protege los puertos.** Sin archivo SSL ni opción ALTS, el código usa credenciales gRPC inseguras, y entre las opciones no encontramos ninguna de clave de API.",
          "**Revisa tu chip.** Una incidencia abierta indica que el contenedor Docker no funciona en Mac con Apple M1; es un informe de usuario.",
          "**Lee las notas de la 2.22.0.** Las entradas REST/JSON con más de 256 niveles de anidamiento ahora se rechazan.",
          "**Exporta primero.** Sin un SavedModel, el servidor no tiene nada que servir."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "¿Qué es TensorFlow Serving?",
        "content": [
          "**TensorFlow Serving cubre la parte de puesta en servicio de un flujo de aprendizaje automático: inferencia, no entrenamiento.** Los clientes mantienen la misma interfaz mientras despliegas versiones nuevas.",
          "Puede agrupar peticiones para la GPU, recargar cada cierto tiempo un archivo de configuración de modelos y ofrecer métricas para Prometheus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Docker (CPU)",
            "Cómo conseguirlo": "`docker pull tensorflow/serving`"
          },
          {
            "Opción": "Docker (GPU NVIDIA)",
            "Cómo conseguirlo": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "Opción": "APT (amd64)",
            "Cómo conseguirlo": "`tensorflow-model-server`, tras añadir el repositorio de paquetes del proyecto"
          },
          {
            "Opción": "Guía oficial",
            "Cómo conseguirlo": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[tensorflow/serving](https://github.com/tensorflow/serving), Apache-2.0"
          }
        ],
        "note": "Gratuito y de código abierto. Las imágenes Docker exponen el puerto 8500 para gRPC y el 8501 para REST. Para usar GPU hacen falta además controladores NVIDIA actuales y las herramientas de contenedores de NVIDIA."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar TensorFlow Serving",
        "content": [
          "**El orden sigue la guía Docker del proyecto.**"
        ],
        "numberedItems": [
          "Instala Docker.",
          "Descarga la imagen con `docker pull tensorflow/serving`.",
          "Exporta tu modelo en formato SavedModel a una carpeta de versión numerada.",
          "Arranca el servidor: `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "Envía una petición de predicción a `http://localhost:8501/v1/models/my_model:predict`.",
          "Antes de abrir los puertos a la red, configura SSL o ALTS para gRPC y pon delante del puerto REST un proxy con cifrado y control de acceso."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**CPU:** la imagen Docker estándar; un paquete APT universal cubre procesadores sin las instrucciones optimizadas.",
          "**GPU:** la imagen `latest-gpu` necesita drivers NVIDIA y las herramientas de contenedores de NVIDIA.",
          "**Plataforma:** los paquetes APT son para Linux amd64.",
          "**Memoria:** depende de los modelos cargados."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "items": [
          "**Formato:** las exportaciones SavedModel de TensorFlow se ejecutan por completo en tu equipo o clúster.",
          "**Varios modelos:** enuméralos en un archivo de configuración que el servidor puede recargar cada cierto tiempo.",
          "**Otros tipos de modelo:** posibles con extensiones que escribas o añadas."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "items": [
          "**Dos interfaces.** gRPC y una API REST de predicción.",
          "**Versiones.** Puede servir varias versiones de un modelo a la vez, útil para pruebas A/B.",
          "**Agrupación.** Un planificador con límites de latencia configurables.",
          "**CPU antiguas.** Hay un paquete APT universal para procesadores sin las instrucciones optimizadas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Prueba con un modelo.** Sirve un SavedModel en Docker y consúltalo con `curl` por REST.",
          "**Nueva versión.** Añádela junto a la anterior y mueve el tráfico poco a poco.",
          "**Mucha carga.** Activa `--enable_batching` para agrupar peticiones, sobre todo en GPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Puertos abiertos.** Sin SSL ni ALTS, gRPC va sin cifrar; ninguno de los dos cubre el puerto REST.",
          "**Esperar agrupación por defecto.** Está desactivada sin `--enable_batching`.",
          "**Imagen equivocada.** La [guía Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md) avisa de que las operaciones ligadas a GPU no se ejecutan en CPU.",
          "**JSON muy anidado.** Desde la 2.22.0 se rechazan entradas REST con más de 256 niveles."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y precauciones",
        "content": [
          "**Las peticiones van al servidor que tú gestionas, así que los datos se quedan en ese equipo o clúster salvo que tu montaje los reenvíe.** Tú decides quién puede llegar a él.",
          "Para gRPC el servidor ofrece un archivo de configuración SSL y Google ALTS. Ninguno cubre el puerto REST. Deja REST, y gRPC sin estos ajustes, en una red privada o detrás de un proxy que gestione cifrado y acceso."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos que ya usan TensorFlow** y quieren un punto de inferencia estable.",
          "**Operadores con Docker o Kubernetes** capaces de ocuparse de la seguridad de red.",
          "**No para chatear:** para eso elige una app de LLM local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[KServe](/es/power-local-llm/kserve-review)",
            "Plataformas": "Linux (Kubernetes)",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Plataforma en Kubernetes para servir modelos generativos y predictivos"
          },
          {
            "App": "[OpenLLM](/es/power-local-llm/openllm-review)",
            "Plataformas": "Docker / Kubernetes, pip",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Ejecuta modelos de lenguaje abiertos tras una API compatible con OpenAI"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Se puede usar sin Docker?",
            "a": "Sí, con el paquete APT o compilando desde el código, aunque la guía considera Docker la vía más sencilla."
          },
          {
            "q": "¿Sirve modelos que no sean de TensorFlow?",
            "a": "El README dice que puede ampliarse a otros tipos de modelos y datos; hay que escribir o añadir la extensión."
          },
          {
            "q": "¿Una imagen GPU funciona en la CPU?",
            "a": "La guía de Docker advierte que las operaciones ligadas a la GPU no se ejecutan en la CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "TensorFlow Serving encaja con quien ya tiene SavedModels y busca un servidor con control de versiones y agrupación. No es un atajo hacia un chatbot privado, y la protección de red corre de tu cuenta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Guía de TensorFlow: Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[Repositorio y README](https://github.com/tensorflow/serving)",
          "[Notas de la versión 2.22.0](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Guía de Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[Guía de instalación](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[Código fuente: main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Incidencia 1948 (informe sobre Apple M1)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[KServe Análisis](/es/power-local-llm/kserve-review): Plataforma en Kubernetes para servir modelos generativos y predictivos",
          "[OpenLLM Análisis](/es/power-local-llm/openllm-review): Ejecuta modelos de lenguaje abiertos tras una API compatible con OpenAI",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Análise do TensorFlow Serving: versões via gRPC e REST",
    "seoTitle": "Análise do TensorFlow Serving: versões via gRPC e REST",
    "intro": "O [TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) é um servidor Apache-2.0 que expõe modelos treinados por gRPC e HTTP. Esta análise se baseia no guia oficial, no repositório, na documentação, nas notas da versão 2.22.0 e em parte do código do servidor.",
    "metaDescription": "Análise do TensorFlow Serving: sirva várias versões de modelos via gRPC e REST nos seus servidores. Com Docker, APT, segurança e alternativas.",
    "twitterDescription": "TensorFlow Serving: várias versões de modelo lado a lado, gRPC e REST, agrupamento de requisições, no seu hardware.",
    "audience": "Desenvolvedores e equipes de plataforma que precisam servir modelos TensorFlow treinados nas próprias máquinas ou clusters.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving análise",
    "targetKeywords": [
      "tensorflow serving análise",
      "tensorflow serving docker",
      "tensorflow model server",
      "alternativa ao tensorflow serving"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**O TensorFlow Serving serve várias versões de um modelo lado a lado via gRPC e REST, então você publica uma nova versão enquanto os clientes mantêm a mesma interface.** Ele roda no seu hardware. Proteja antes de expor: o gRPC fica sem criptografia se você não configurar SSL ou ALTS, e a porta REST usa HTTP simples.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena usar o TensorFlow Serving?",
        "answer": "Pelo serviço de modelos versionados: lançamentos canário, testes A/B e agrupamento de requisições via gRPC ou REST. É um servidor de modelos para desenvolvedores, não um app de chat, e a documentação do projeto não descreve API compatível com OpenAI.",
        "bullets": [
          "Aceita modelos exportados no formato SavedModel.",
          "O projeto recomenda usar o Docker.",
          "Os pacotes APT são compilados para Linux amd64."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o TensorFlow Serving?",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o TensorFlow Serving",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e cuidados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O TensorFlow Serving carrega modelos treinados, gerencia suas versões e responde a pedidos de predição por gRPC ou REST."
          },
          {
            "type": "plain-terms",
            "text": "Você treina um modelo, exporta, aponta a pasta para este servidor e outros programas da sua rede podem pedir resultados."
          }
        ],
        "items": [
          "Manutenção: a versão 2.22.0 saiu em 16 de dezembro de 2026 e o último commit é de 1º de janeiro de 2027.",
          "Serviço: vários modelos ou versões ao mesmo tempo, liberação gradual e agrupamento de requisições.",
          "GPU: uma imagem Docker separada para placas NVIDIA.",
          "Modelos: arquivos SavedModel do TensorFlow, com extensão para outros tipos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o TensorFlow Serving na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Proteja as portas.** Sem arquivo SSL nem opção ALTS, o código usa credenciais gRPC inseguras, e não encontramos entre as opções nenhuma de chave de API.",
          "**Confira seu chip.** Uma issue aberta relata que o contêiner Docker não funciona em Macs com Apple M1; é um relato de usuário.",
          "**Leia as notas da 2.22.0.** Entradas REST/JSON com mais de 256 níveis de aninhamento agora são recusadas.",
          "**Exporte primeiro.** Sem um SavedModel, o servidor não tem o que servir."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "O que é o TensorFlow Serving?",
        "content": [
          "**O TensorFlow Serving cuida da parte de disponibilização em um fluxo de aprendizado de máquina: inferência, não treinamento.** Os clientes mantêm a mesma interface enquanto você libera versões novas.",
          "Ele pode agrupar requisições para a GPU, recarregar de tempos em tempos um arquivo de configuração de modelos e expor métricas para o Prometheus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker (CPU)",
            "Como obter": "`docker pull tensorflow/serving`"
          },
          {
            "Opção": "Docker (GPU NVIDIA)",
            "Como obter": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "Opção": "APT (amd64)",
            "Como obter": "`tensorflow-model-server`, depois de adicionar o repositório de pacotes do projeto"
          },
          {
            "Opção": "Guia oficial",
            "Como obter": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[tensorflow/serving](https://github.com/tensorflow/serving), Apache-2.0"
          }
        ],
        "note": "Gratuito e de código aberto. As imagens Docker expõem a porta 8500 para gRPC e a 8501 para REST. Para usar a GPU também são necessários drivers NVIDIA atuais e as ferramentas de contêiner da NVIDIA."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o TensorFlow Serving",
        "content": [
          "**A ordem segue o guia Docker do projeto.**"
        ],
        "numberedItems": [
          "Instale o Docker.",
          "Baixe a imagem com `docker pull tensorflow/serving`.",
          "Exporte seu modelo no formato SavedModel para uma pasta de versão numerada.",
          "Inicie o servidor: `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "Envie uma requisição de previsão para `http://localhost:8501/v1/models/my_model:predict`.",
          "Antes de abrir as portas para a rede, configure SSL ou ALTS para o gRPC e coloque um proxy com criptografia e controle de acesso na frente da porta REST."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**CPU:** a imagem Docker padrão; um pacote APT universal cobre processadores sem as instruções otimizadas.",
          "**GPU:** a imagem `latest-gpu` exige drivers NVIDIA e as ferramentas de contêiner da NVIDIA.",
          "**Plataforma:** os pacotes APT são para Linux amd64.",
          "**Memória:** depende dos modelos carregados."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Formato:** exportações SavedModel do TensorFlow rodam inteiramente na sua máquina ou cluster.",
          "**Vários modelos:** liste-os em um arquivo de configuração que o servidor pode recarregar em intervalos.",
          "**Outros tipos de modelo:** possíveis com extensões que você escreve ou adiciona."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "items": [
          "**Duas interfaces.** gRPC e uma API REST de predição.",
          "**Versões.** Várias versões de um modelo podem ser servidas juntas, o que ajuda em testes A/B.",
          "**Agrupamento.** Um escalonador com limites de latência configuráveis.",
          "**CPUs antigas.** Há um pacote APT universal para processadores sem as instruções otimizadas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Teste com um modelo.** Sirva um SavedModel no Docker e consulte com `curl` via REST.",
          "**Nova versão.** Adicione ao lado da antiga e mude o tráfego aos poucos.",
          "**Muita carga.** Use `--enable_batching` para agrupar requisições, sobretudo em GPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Portas abertas.** Sem SSL ou ALTS, o gRPC não é criptografado; nenhum dos dois cobre a porta REST.",
          "**Esperar agrupamento por padrão.** Fica desligado sem `--enable_batching`.",
          "**Imagem errada.** O [guia Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md) avisa que operações presas à GPU não rodam na CPU.",
          "**JSON muito aninhado.** Desde a 2.22.0, entradas REST com mais de 256 níveis são rejeitadas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e cuidados",
        "content": [
          "**As requisições vão para o servidor que você opera, então os dados ficam nessa máquina ou cluster, a menos que sua montagem os repasse.** Quem alcança o servidor é decisão sua.",
          "Para gRPC, o servidor oferece um arquivo de configuração SSL e o Google ALTS. Nenhum dos dois cobre a porta REST. Mantenha o REST, e o gRPC sem essas configurações, em uma rede privada ou atrás de um proxy que cuide de criptografia e acesso."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Equipes que já usam TensorFlow** e querem um endpoint de inferência estável.",
          "**Operadores com Docker ou Kubernetes** capazes de cuidar da segurança de rede.",
          "**Não é para bater papo:** para isso, escolha um app de LLM local."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[KServe](/pt/power-local-llm/kserve-review)",
            "Plataformas": "Linux (Kubernetes)",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Plataforma em Kubernetes para servir modelos generativos e preditivos"
          },
          {
            "App": "[OpenLLM](/pt/power-local-llm/openllm-review)",
            "Plataformas": "Docker / Kubernetes, pip",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Executa modelos de linguagem abertos atrás de uma API compatível com a OpenAI"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para usar sem Docker?",
            "a": "Sim, com o pacote APT ou compilando do código-fonte, embora o guia aponte o Docker como o caminho mais fácil."
          },
          {
            "q": "Serve modelos que não são do TensorFlow?",
            "a": "O README diz que ele pode ser estendido a outros tipos de modelos e dados; é preciso escrever ou adicionar a extensão."
          },
          {
            "q": "Uma imagem GPU roda na CPU?",
            "a": "O guia do Docker avisa que operações presas à GPU não rodam na CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O TensorFlow Serving serve a quem já tem SavedModels e quer um servidor com controle de versões e agrupamento. Não é atalho para um chatbot privado, e a proteção de rede fica por sua conta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Guia do TensorFlow: Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[Repositório e README](https://github.com/tensorflow/serving)",
          "[Notas da versão 2.22.0](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Guia do Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[Guia de instalação](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[Código-fonte: main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Issue 1948 (relato sobre Apple M1)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[KServe Análise](/pt/power-local-llm/kserve-review): Plataforma em Kubernetes para servir modelos generativos e preditivos",
          "[OpenLLM Análise](/pt/power-local-llm/openllm-review): Executa modelos de linguagem abertos atrás de uma API compatível com a OpenAI",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "TensorFlow Servingレビュー：版管理配信",
    "seoTitle": "TensorFlow Servingレビュー：版管理配信",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving)は学習済みモデルをgRPCとHTTPのエンドポイントで公開するApache-2.0のサーバーです。本レビューは公式ガイド、リポジトリ、ドキュメント、2.22.0のリリースノート、サーバーのソースの一部に基づきます。",
    "metaDescription": "TensorFlow Servingレビュー：複数のモデル版を自分のサーバーでgRPCとRESTから配信。DockerとAPTの導入手順、セキュリティ、代替ツール。",
    "twitterDescription": "TensorFlow Serving：複数のモデル版を並行配信。gRPCとREST、バッチ処理、自分のハードウェアで。",
    "audience": "学習済みのTensorFlowモデルを自社のマシンやクラスターで配信したい開発者とプラットフォーム担当者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving レビュー",
    "targetKeywords": [
      "tensorflow serving レビュー",
      "tensorflow serving docker",
      "tensorflow model server",
      "tensorflow serving 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Servingはモデルの複数版をgRPCとRESTで並行配信でき、クライアントの接続方法を変えずに新しい版へ切り替えられます。** 自分のハードウェアで動きます。公開前に保護してください。SSLかALTSを設定しないとgRPCは暗号化されず、RESTポートは平文のHTTPです。",
    "quickAnswerTop": {
      "ja": {
        "question": "TensorFlow Servingを使う理由は？",
        "answer": "版管理されたモデル配信です。カナリアリリース、A/Bテスト、リクエストのバッチ処理をgRPCかRESTで行えます。開発者向けのモデルサーバーでチャットアプリではなく、プロジェクトのドキュメントにOpenAI互換APIの記載はありません。",
        "bullets": [
          "SavedModel形式で書き出したモデルを扱います。",
          "プロジェクトはDockerでの利用を推奨しています。",
          "APTパッケージはLinuxのamd64向けです。"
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
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "TensorFlow Servingとは",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "TensorFlow Servingのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れと注意点",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
            "text": "TensorFlow Servingは学習済みモデルを読み込み、バージョンを管理し、gRPCかRESTで予測リクエストに応答します。"
          },
          {
            "type": "plain-terms",
            "text": "モデルを学習して書き出し、このサーバーにフォルダーを指定すると、ネットワーク内の他のプログラムが結果を問い合わせられます。"
          }
        ],
        "items": [
          "メンテナンス：2.22.0は2026年12月16日に公開され、最新コミットは2027年1月1日付です。",
          "配信：複数のモデルやバージョンの同時提供、段階的な公開、リクエストのまとめ処理。",
          "GPU：NVIDIA向けの専用Dockerイメージがあります。",
          "モデル：TensorFlowのSavedModel。他の形式にも拡張できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはTensorFlow Servingを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**ポートを保護してください。** SSLファイルもALTS指定もない場合、コードは保護されないgRPC認証情報を使います。APIキーの指定項目は見つかりませんでした。",
          "**チップを確認してください。** Apple M1のMacではDockerコンテナが動かないという未解決の報告があります。これは利用者の報告です。",
          "**2.22.0の変更点を読んでください。** 入れ子が256階層を超えるREST/JSON入力は拒否されるようになりました。",
          "**先に書き出してください。** SavedModelがなければ配信するものがありません。"
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "TensorFlow Servingとは",
        "content": [
          "**TensorFlow Servingは機械学習の流れのうち配信、つまり推論を担当します。学習はしません。** 新しいモデルに切り替えても、呼び出し側のインターフェースは同じままです。",
          "GPU向けにリクエストをまとめ、モデル設定ファイルを一定間隔で再読み込みし、Prometheus向けの指標を公開できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "Docker（CPU）",
            "入手先": "`docker pull tensorflow/serving`"
          },
          {
            "方法": "Docker（NVIDIA GPU）",
            "入手先": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "方法": "APT（amd64）",
            "入手先": "プロジェクトのパッケージ配布元を追加後、`tensorflow-model-server`"
          },
          {
            "方法": "公式ガイド",
            "入手先": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[tensorflow/serving](https://github.com/tensorflow/serving)（Apache-2.0）"
          }
        ],
        "note": "無料のオープンソースです。DockerイメージはgRPCに8500番、RESTに8501番ポートを使います。GPU利用には最新のNVIDIAドライバーとNVIDIAのコンテナ用ツールも必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "TensorFlow Servingのセットアップ手順",
        "content": [
          "**手順はプロジェクトのDockerガイドに沿っています。**"
        ],
        "numberedItems": [
          "Dockerをインストールします。",
          "`docker pull tensorflow/serving`でイメージを取得します。",
          "学習済みモデルをSavedModel形式で番号付きの版フォルダーに書き出します。",
          "サーバーを起動します：`docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`。",
          "`http://localhost:8501/v1/models/my_model:predict`に推論リクエストを送ります。",
          "ネットワークに公開する前にgRPCにはSSLかALTSを設定し、RESTポートの前には暗号化とアクセス制御を行うプロキシを置きます。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**CPU：** 標準のDockerイメージ。最適化命令のないCPU向けにはuniversal版APTパッケージがあります。",
          "**GPU：** `latest-gpu`イメージにはNVIDIAドライバーとコンテナ用ツールが必要です。",
          "**対応環境：** APTパッケージはamd64のLinux向けです。",
          "**メモリ：** 読み込むモデル次第です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**形式：** TensorFlowのSavedModelは自分のマシンやクラスタ内で完結して動きます。",
          "**複数モデル：** モデル設定ファイルに列挙でき、一定間隔で再読み込みできます。",
          "**他の形式：** 拡張を自作または追加すれば対応できます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "items": [
          "**2つのインターフェース。** gRPCと予測用のREST API。",
          "**バージョン。** 同じモデルの複数版を同時に配信でき、A/Bテストに使えます。",
          "**バッチ処理。** 遅延の上限を設定できるスケジューラー。",
          "**古いCPU。** 最適化命令を持たないプロセッサー向けの汎用APTパッケージがあります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**単体の動作確認。** DockerでSavedModelを配信し、`curl`でREST問い合わせをします。",
          "**新版の投入。** 旧版と並べて読み込み、徐々に切り替えます。",
          "**負荷が高い場合。** `--enable_batching`でまとめて処理します（特にGPU）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**ポートを開けたまま。** SSLやALTSがないとgRPCは非暗号化です。どちらの設定もRESTポートには効きません。",
          "**バッチが標準で有効と思う。** `--enable_batching`を付けるまで無効です。",
          "**イメージの選び間違い。** [Dockerガイド](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)はGPU向け演算がCPUで動かないと注意しています。",
          "**深い入れ子のREST入力。** 2.22.0以降、256階層を超えるJSONは拒否されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと注意点",
        "content": [
          "**リクエストは自分が運用するサーバーに届くため、構成側で転送しない限り、データはそのマシンやクラスター内にとどまります。** 誰がアクセスできるかは自分で決めます。",
          "gRPCにはSSL設定ファイルとGoogle ALTSが使えます。どちらもRESTポートには効きません。RESTと、これらを設定していないgRPCは、社内ネットワークに限るか、暗号化とアクセス制御を行うプロキシの背後に置いてください。"
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**すでにTensorFlowを使うチーム**で、安定した推論窓口がほしい場合。",
          "**DockerやKubernetesを運用できる担当者**で、ネットワークの安全対策ができる場合。",
          "**チャット目的には不向き**です。ローカルLLMアプリを選んでください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[KServe](/ja/power-local-llm/kserve-review)",
            "対応環境": "Linux (Kubernetes)",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "生成モデルと予測モデルをKubernetes上で配信する基盤"
          },
          {
            "アプリ": "[OpenLLM](/ja/power-local-llm/openllm-review)",
            "対応環境": "Docker / Kubernetes, pip",
            "価格・ライセンス": "無料 / Apache-2.0",
            "主な違い": "オープンな言語モデルをOpenAI互換APIで動かすサーバー"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Dockerなしでも使えますか？",
            "a": "はい。APTパッケージかソースからのビルドで使えます。ただしガイドはDockerを最も簡単な方法としています。"
          },
          {
            "q": "TensorFlow以外のモデルも配信できますか？",
            "a": "READMEは他の形式やデータにも拡張できるとしています。拡張の実装や追加が必要です。"
          },
          {
            "q": "GPU用イメージはCPUで動きますか？",
            "a": "Dockerガイドは、GPUに固定された演算はCPUでは動かないと注意しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "TensorFlow ServingはSavedModelがすでにあり、バージョン管理とまとめ処理を備えたサーバーがほしい人に向きます。個人用チャットボットへの近道ではなく、ネットワーク保護は自分で追加する必要があります。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[TensorFlowガイド：Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[リポジトリとREADME](https://github.com/tensorflow/serving)",
          "[2.22.0リリースノート](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Dockerガイド](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[インストールガイド](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[ソース：main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Issue 1948（Apple M1に関する利用者報告）](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[KServe レビュー](/ja/power-local-llm/kserve-review): 生成モデルと予測モデルをKubernetes上で配信する基盤",
          "[OpenLLM レビュー](/ja/power-local-llm/openllm-review): オープンな言語モデルをOpenAI互換APIで動かすサーバー",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの全カタログ。"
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
    "theme": "Overview & Reference",
    "title": "TensorFlow Serving 评测：模型版本服务",
    "seoTitle": "TensorFlow Serving 评测：模型版本服务",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) 是一款 Apache-2.0 服务器，通过 gRPC 和 HTTP 接口提供训练好的模型。本文依据官方指南、代码仓库、文档、2.22.0 版本说明和部分服务端源码。",
    "metaDescription": "TensorFlow Serving 评测：在自有服务器上经 gRPC 和 REST 提供多版本模型服务。含 Docker 与 APT 部署、安全设置与替代方案。",
    "twitterDescription": "TensorFlow Serving：多版本模型并行服务，支持 gRPC、REST 和请求批处理，运行在自有硬件上。",
    "audience": "需要在自有机器或集群上提供 TensorFlow 模型服务的开发者和平台团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving 评测",
    "targetKeywords": [
      "tensorflow serving 评测",
      "tensorflow serving docker",
      "tensorflow model server",
      "tensorflow serving 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Serving 可经 gRPC 和 REST 同时提供同一模型的多个版本，上线新版本时客户端接口保持不变。** 它运行在你自己的硬件上。对外开放前务必加固：未配置 SSL 或 ALTS 时，gRPC 不加密；REST 端口则是明文 HTTP。",
    "quickAnswerTop": {
      "zh": {
        "question": "TensorFlow Serving 为什么值得用？",
        "answer": "胜在带版本管理的模型服务：灰度发布、A/B 测试和请求批处理，支持 gRPC 或 REST。它是面向开发者的模型服务器而非聊天应用，项目文档未提到兼容 OpenAI 的 API。",
        "bullets": [
          "接收以 SavedModel 格式导出的模型。",
          "项目推荐使用 Docker 部署。",
          "APT 软件包面向 amd64 架构的 Linux。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 TensorFlow Serving？",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "TensorFlow Serving 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与注意事项",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类与替代工具",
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
            "text": "TensorFlow Serving 加载训练好的模型，管理版本，并通过 gRPC 或 REST 响应预测请求。"
          },
          {
            "type": "plain-terms",
            "text": "训练模型并导出，让这台服务器指向该文件夹，局域网内的其他程序就能向它请求结果。"
          }
        ],
        "items": [
          "维护情况：2.22.0 版本于 2026 年 12 月 16 日发布，最新提交日期为 2027 年 1 月 1 日。",
          "服务能力：多个模型或版本并行、灰度发布、请求批处理。",
          "GPU：为 NVIDIA 显卡提供单独的 Docker 镜像。",
          "模型：TensorFlow 的 SavedModel，可扩展到其他类型。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 TensorFlow Serving 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**保护端口。** 没有 SSL 文件或 ALTS 选项时，代码使用不安全的 gRPC 凭据；在启动参数中也未发现 API 密钥选项。",
          "**确认芯片。** 有一个未关闭的 issue 称 Docker 容器在 Apple M1 的 Mac 上无法运行，这是用户反馈。",
          "**阅读 2.22.0 说明。** 嵌套超过 256 层的 REST/JSON 输入现在会被拒绝。",
          "**先导出模型。** 没有 SavedModel，服务器就没有可提供的内容。"
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "什么是 TensorFlow Serving？",
        "content": [
          "**TensorFlow Serving 负责机器学习流程中的部署环节，即推理而非训练。** 上线新版本模型时，客户端接口保持不变。",
          "它可以为 GPU 合并请求、按间隔重新读取模型配置文件，并为 Prometheus 提供监控指标。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "方式",
          "如何获取"
        ],
        "rows": [
          {
            "方式": "Docker（CPU）",
            "如何获取": "`docker pull tensorflow/serving`"
          },
          {
            "方式": "Docker（NVIDIA GPU）",
            "如何获取": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "方式": "APT（amd64）",
            "如何获取": "添加项目软件源后安装 `tensorflow-model-server`"
          },
          {
            "方式": "官方指南",
            "如何获取": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "方式": "源代码",
            "如何获取": "[tensorflow/serving](https://github.com/tensorflow/serving)，Apache-2.0"
          }
        ],
        "note": "免费开源。Docker 镜像用 8500 端口提供 gRPC，8501 端口提供 REST。使用 GPU 还需要较新的 NVIDIA 驱动和 NVIDIA 容器工具。"
      },
      "setup": {
        "id": "setup",
        "title": "TensorFlow Serving 设置步骤",
        "content": [
          "**步骤依据项目的 Docker 指南。**"
        ],
        "numberedItems": [
          "安装 Docker。",
          "用 `docker pull tensorflow/serving` 拉取镜像。",
          "把训练好的模型以 SavedModel 格式导出到带编号的版本文件夹。",
          "启动服务器：`docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`。",
          "向 `http://localhost:8501/v1/models/my_model:predict` 发送预测请求。",
          "向网络开放端口前，为 gRPC 配置 SSL 或 ALTS，并在 REST 端口前放置负责加密和访问控制的代理。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**CPU：**标准 Docker 镜像；universal APT 包支持缺少优化指令的处理器。",
          "**GPU：**`latest-gpu` 镜像需要 NVIDIA 驱动和 NVIDIA 容器工具。",
          "**平台：**APT 包面向 amd64 Linux。",
          "**内存：**取决于加载的模型。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**格式：**TensorFlow 导出的 SavedModel 完全在本机或自有集群运行。",
          "**多个模型：**写入模型配置文件，服务器可按间隔重新加载。",
          "**其他模型类型：**可通过自行编写或添加扩展实现。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "items": [
          "**两种接口。** gRPC 和 REST 预测接口。",
          "**版本管理。** 同一模型的多个版本可同时提供，便于做 A/B 测试。",
          "**批处理。** 调度器支持设置延迟上限。",
          "**老款 CPU。** 针对缺少优化指令集的处理器提供通用 APT 包。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**单模型测试。**在 Docker 中提供一个 SavedModel，用 `curl` 走 REST 查询。",
          "**上线新版本。**与旧版本并存，逐步切换流量。",
          "**高负载。**加 `--enable_batching` 合并请求，GPU 上尤其有用。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**端口裸露。**没有 SSL 或 ALTS 时 gRPC 不加密；这两项设置都不作用于 REST 端口。",
          "**以为默认批处理。**需传入 `--enable_batching` 才启用。",
          "**镜像选错。**[Docker 指南](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)提醒，绑定 GPU 的运算无法在 CPU 上执行。",
          "**REST 输入嵌套过深。**2.22.0 起拒绝超过 256 层的 JSON。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与注意事项",
        "content": [
          "**请求发送到你自己运行的服务器，除非你的架构另行转发，数据留在该机器或集群内。** 谁能访问服务器由你决定。",
          "gRPC 支持 SSL 配置文件和 Google ALTS。两者都不作用于 REST 端口。请把 REST 端口以及未启用这些设置的 gRPC 端口限制在内网，或放在负责加密和访问控制的代理之后。"
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**已在使用 TensorFlow 的团队**，需要稳定的推理接口。",
          "**会用 Docker 或 Kubernetes 的运维人员**，能自行处理网络安全。",
          "**不适合聊天用户**，请选择本地大模型应用。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类与替代工具",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[KServe](/zh/power-local-llm/kserve-review)",
            "平台": "Linux (Kubernetes)",
            "价格/许可证": "免费 / Apache-2.0",
            "主要区别": "在 Kubernetes 上部署生成式与预测式模型的平台"
          },
          {
            "应用": "[OpenLLM](/zh/power-local-llm/openllm-review)",
            "平台": "Docker / Kubernetes, pip",
            "价格/许可证": "免费 / Apache-2.0",
            "主要区别": "通过 OpenAI 兼容接口运行开源语言模型"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不用 Docker 可以吗？",
            "a": "可以，使用 APT 软件包或从源码编译；不过指南认为 Docker 最简单。"
          },
          {
            "q": "能提供非 TensorFlow 模型吗？",
            "a": "README 表示可扩展到其他模型和数据类型，但需要编写或添加扩展。"
          },
          {
            "q": "GPU 镜像能在 CPU 上运行吗？",
            "a": "Docker 指南提醒，绑定到 GPU 的运算无法在 CPU 上执行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "TensorFlow Serving 适合已有 SavedModel、需要带版本管理和批处理的服务器的人。它不是搭建私人聊天机器人的捷径，网络防护需要你自己补上。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[TensorFlow 指南：Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[代码仓库与 README](https://github.com/tensorflow/serving)",
          "[2.22.0 发布说明](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Docker 指南](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[安装指南](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[源码：main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Issue 1948（关于 Apple M1 的用户反馈）](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[KServe 评测](/zh/power-local-llm/kserve-review): 在 Kubernetes 上部署生成式与预测式模型的平台",
          "[OpenLLM 评测](/zh/power-local-llm/openllm-review): 通过 OpenAI 兼容接口运行开源语言模型",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具完整目录。"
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
    "theme": "Overview & Reference",
    "title": "مراجعة TensorFlow Serving: إصدارات النماذج",
    "seoTitle": "مراجعة TensorFlow Serving: إصدارات النماذج",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving) خادم برخصة Apache-2.0 يقدّم النماذج المدرَّبة عبر واجهات gRPC وHTTP. تستند هذه المراجعة إلى الدليل الرسمي والمستودع ووثائقه وملاحظات الإصدار 2.22.0 وجزء من شيفرة الخادم.",
    "metaDescription": "مراجعة TensorFlow Serving: قدّم عدة إصدارات من النماذج عبر gRPC وREST على خوادمك، مع إعداد Docker وAPT والأمان والبدائل.",
    "twitterDescription": "TensorFlow Serving: عدة إصدارات من النموذج جنباً إلى جنب، وgRPC وREST وتجميع الطلبات، على عتادك.",
    "audience": "المطورون وفرق المنصات الذين يحتاجون إلى تقديم نماذج TensorFlow مدرَّبة على أجهزتهم أو عناقيدهم.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة tensorflow serving",
    "targetKeywords": [
      "مراجعة tensorflow serving",
      "tensorflow serving docker",
      "tensorflow model server",
      "بديل tensorflow serving"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**يقدّم TensorFlow Serving عدة إصدارات من النموذج جنباً إلى جنب عبر gRPC وREST، فتطرح إصداراً جديداً مع بقاء واجهة العملاء نفسها.** ويعمل على عتادك. أمّنه قبل إتاحته: فـ gRPC غير مشفّر ما لم تضبط SSL أو ALTS، ومنفذ REST يعمل بـ HTTP دون تشفير.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا يستحق TensorFlow Serving الاستخدام؟",
        "answer": "لأنه يقدّم النماذج بإصدارات: طرح تدريجي واختبارات A/B وتجميع الطلبات عبر gRPC أو REST. وهو خادم نماذج للمطورين لا تطبيق دردشة، ولا تذكر وثائق المشروع واجهة متوافقة مع OpenAI.",
        "bullets": [
          "يستقبل النماذج المصدَّرة بصيغة SavedModel.",
          "يوصي المشروع باستخدام Docker.",
          "حزم APT مبنية لنظام Linux على معمارية amd64."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو TensorFlow Serving؟",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "طريقة الحصول",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد TensorFlow Serving",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات الرئيسية",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "تدفق البيانات ونقاط الحذر",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "label": "الحكم",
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
            "text": "يحمّل TensorFlow Serving النماذج المدرَّبة ويدير إصداراتها ويجيب عن طلبات التنبؤ عبر gRPC أو REST."
          },
          {
            "type": "plain-terms",
            "text": "تدرّب نموذجاً ثم تصدّره وتوجّه هذا الخادم إلى مجلده، فتستطيع برامج أخرى في شبكتك طلب النتائج منه."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 2.22.0 في 16 ديسمبر 2026، وتاريخ أحدث التزام 1 يناير 2027.",
          "الخدمة: عدة نماذج أو إصدارات معاً، وطرح تدريجي، وتجميع الطلبات.",
          "GPU: صورة Docker منفصلة لبطاقات NVIDIA.",
          "النماذج: ملفات SavedModel من TensorFlow، ويمكن توسيعه لأنواع أخرى."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum TensorFlow Serving عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**احمِ المنافذ.** من دون ملف SSL أو خيار ALTS تستخدم الشيفرة اعتمادات gRPC غير آمنة، ولم نجد بين الخيارات خياراً لمفتاح API.",
          "**تحقق من معالجك.** توجد مسألة مفتوحة تفيد بأن حاوية Docker لا تعمل على أجهزة Mac بمعالج Apple M1، وهذا بلاغ من مستخدم.",
          "**اقرأ ملاحظات 2.22.0.** صارت مدخلات REST/JSON التي يتجاوز تداخلها 256 مستوى مرفوضة.",
          "**صدّر النموذج أولاً.** من دون SavedModel لا يوجد ما يقدّمه الخادم."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "ما هو TensorFlow Serving؟",
        "content": [
          "**يتولى TensorFlow Serving جانب التقديم من مسار تعلّم الآلة: الاستدلال لا التدريب.** ويحتفظ العملاء بالواجهة نفسها أثناء طرح إصدارات جديدة من النموذج.",
          "يستطيع تجميع الطلبات من أجل GPU، وإعادة قراءة ملف إعدادات النماذج على فترات، وإتاحة مقاييس لأداة Prometheus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول",
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker (CPU)",
            "كيف تحصل عليه": "`docker pull tensorflow/serving`"
          },
          {
            "الخيار": "Docker (بطاقة NVIDIA)",
            "كيف تحصل عليه": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "الخيار": "APT (amd64)",
            "كيف تحصل عليه": "`tensorflow-model-server` بعد إضافة مصدر حزم المشروع"
          },
          {
            "الخيار": "الدليل الرسمي",
            "كيف تحصل عليه": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[tensorflow/serving](https://github.com/tensorflow/serving)، Apache-2.0"
          }
        ],
        "note": "مجاني ومفتوح المصدر. تفتح صور Docker المنفذ 8500 لـ gRPC والمنفذ 8501 لـ REST. ويحتاج استخدام GPU أيضاً إلى تعريفات NVIDIA حديثة وأدوات الحاويات من NVIDIA."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد TensorFlow Serving",
        "content": [
          "**يتبع الترتيب دليل Docker الخاص بالمشروع.**"
        ],
        "numberedItems": [
          "ثبّت Docker.",
          "نزّل الصورة بالأمر `docker pull tensorflow/serving`.",
          "صدّر نموذجك بصيغة SavedModel إلى مجلد إصدار مرقّم.",
          "شغّل الخادم: `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "أرسل طلب تنبؤ إلى `http://localhost:8501/v1/models/my_model:predict`.",
          "قبل فتح المنافذ على الشبكة اضبط SSL أو ALTS لـ gRPC، وضع أمام منفذ REST وسيطاً يتولى التشفير والتحكم في الوصول."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**المعالج:** صورة Docker القياسية؛ وتغطي حزمة APT العامة المعالجات التي تفتقر إلى التعليمات المحسّنة.",
          "**GPU:** تحتاج صورة `latest-gpu` تعريفات NVIDIA وأدوات حاويات NVIDIA.",
          "**المنصة:** حزم APT مبنية لنظام Linux بمعمارية amd64.",
          "**الذاكرة:** تتوقف على النماذج المحمّلة."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**الصيغة:** تعمل صادرات SavedModel من TensorFlow بالكامل على جهازك أو عنقودك.",
          "**عدة نماذج:** اذكرها في ملف إعداد النماذج، ويمكن للخادم إعادة تحميله دورياً.",
          "**أنواع أخرى:** ممكنة عبر إضافات تكتبها أو تضيفها."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات الرئيسية",
        "items": [
          "**واجهتان.** gRPC وواجهة REST للتنبؤ.",
          "**الإصدارات.** يمكن تقديم عدة إصدارات من نموذج واحد معاً لاختبارات A/B.",
          "**التجميع.** مجدول بحدود زمن استجابة قابلة للضبط.",
          "**المعالجات القديمة.** تتوفر حزمة APT عامة للمعالجات التي تفتقر إلى التعليمات المحسّنة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**اختبار نموذج واحد.** قدّم SavedModel في Docker واستعلم عنه بـ `curl` عبر REST.",
          "**طرح إصدار جديد.** أضفه بجانب القديم وانقل الحركة تدريجياً.",
          "**ضغط مرتفع.** استخدم `--enable_batching` لتجميع الطلبات، خصوصاً على GPU."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**منافذ مكشوفة.** دون SSL أو ALTS يبقى gRPC غير مشفّر؛ ولا يشمل أيٌّ منهما منفذ REST.",
          "**توقّع التجميع افتراضياً.** يبقى متوقفاً حتى تمرّر `--enable_batching`.",
          "**صورة غير مناسبة.** يحذّر [دليل Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md) من أن العمليات المرتبطة بـ GPU لا تعمل على المعالج.",
          "**مدخلات REST متداخلة بعمق.** منذ 2.22.0 يُرفض JSON الذي يتجاوز 256 مستوى."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات ونقاط الحذر",
        "content": [
          "**تذهب الطلبات إلى الخادم الذي تديره أنت، فتبقى البيانات على ذلك الجهاز أو العنقود ما لم تُعِد بنيتك توجيهها.** وأنت من يقرر من يصل إليه.",
          "يوفر الخادم لـ gRPC ملف إعدادات SSL وآلية Google ALTS. ولا يشمل أيٌّ منهما منفذ REST. فأبقِ REST، وكذلك gRPC دون هذه الإعدادات، داخل شبكة خاصة أو خلف وكيل يتولى التشفير والوصول."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**الفرق التي تستخدم TensorFlow** وتريد نقطة استدلال مستقرة.",
          "**مشغّلو Docker أو Kubernetes** القادرون على تولي أمن الشبكة.",
          "**ليس للدردشة:** اختر لذلك تطبيق LLM محلياً."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[KServe](/ar/power-local-llm/kserve-review)",
            "المنصات": "Linux (Kubernetes)",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "منصة على Kubernetes لتقديم النماذج التوليدية والتنبؤية"
          },
          {
            "التطبيق": "[OpenLLM](/ar/power-local-llm/openllm-review)",
            "المنصات": "Docker / Kubernetes, pip",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "يشغّل نماذج لغوية مفتوحة خلف واجهة متوافقة مع OpenAI"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل من دون Docker؟",
            "a": "نعم، عبر حزمة APT أو البناء من المصدر، مع أن الدليل يصف Docker بأنه الطريق الأسهل."
          },
          {
            "q": "هل يقدّم نماذج من غير TensorFlow؟",
            "a": "يقول ملف README إنه قابل للتوسيع إلى أنواع أخرى من النماذج والبيانات، ويتطلب ذلك كتابة الإضافة أو دمجها."
          },
          {
            "q": "هل تعمل صورة GPU على CPU؟",
            "a": "يحذّر دليل Docker من أن العمليات المرتبطة بـ GPU لن تعمل على CPU."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يناسب TensorFlow Serving من لديه نماذج SavedModel ويريد خادماً بإدارة إصدارات وتجميع للطلبات. وهو ليس طريقاً مختصراً إلى روبوت دردشة خاص، وحماية الشبكة مسؤوليتك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[دليل TensorFlow: Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[المستودع وملف README](https://github.com/tensorflow/serving)",
          "[ملاحظات الإصدار 2.22.0](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[دليل Docker](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[دليل التثبيت](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[الشيفرة: main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[المسألة 1948 (بلاغ عن Apple M1)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[KServe مراجعة](/ar/power-local-llm/kserve-review): منصة على Kubernetes لتقديم النماذج التوليدية والتنبؤية",
          "[OpenLLM مراجعة](/ar/power-local-llm/openllm-review): يشغّل نماذج لغوية مفتوحة خلف واجهة متوافقة مع OpenAI",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "TensorFlow Serving 리뷰: 모델 버전 서빙",
    "seoTitle": "TensorFlow Serving 리뷰: 모델 버전 서빙",
    "intro": "[TensorFlow Serving](https://www.tensorflow.org/tfx/guide/serving)은 학습된 모델을 gRPC와 HTTP 엔드포인트로 제공하는 Apache-2.0 서버입니다. 이 리뷰는 공식 가이드, 저장소와 문서, 2.22.0 릴리스 노트, 서버 소스 일부를 바탕으로 합니다.",
    "metaDescription": "TensorFlow Serving 리뷰: 내 서버에서 여러 모델 버전을 gRPC와 REST로 서빙. Docker·APT 설치, 보안 설정과 대안.",
    "twitterDescription": "TensorFlow Serving: 여러 모델 버전 동시 서빙, gRPC와 REST, 요청 배칭을 내 하드웨어에서.",
    "audience": "학습된 TensorFlow 모델을 자체 장비나 클러스터에서 제공해야 하는 개발자와 플랫폼 팀.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tensorflow serving 리뷰",
    "targetKeywords": [
      "tensorflow serving 리뷰",
      "tensorflow serving docker",
      "tensorflow model server",
      "tensorflow serving 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**TensorFlow Serving은 한 모델의 여러 버전을 gRPC와 REST로 동시에 서빙할 수 있어, 클라이언트 인터페이스는 그대로 두고 새 버전을 배포할 수 있습니다.** 내 하드웨어에서 동작합니다. 외부에 열기 전에 보호하세요. SSL이나 ALTS를 설정하지 않으면 gRPC는 암호화되지 않으며, REST 포트는 평문 HTTP입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "TensorFlow Serving을 쓸 이유는?",
        "answer": "버전을 관리하는 모델 서빙입니다. 카나리 배포, A/B 테스트, 요청 배칭을 gRPC나 REST로 할 수 있습니다. 개발자용 모델 서버이지 채팅 앱이 아니며, 프로젝트 문서에는 OpenAI 호환 API가 나오지 않습니다.",
        "bullets": [
          "SavedModel 형식으로 내보낸 모델을 받습니다.",
          "프로젝트는 Docker 사용을 권장합니다.",
          "APT 패키지는 Linux amd64용입니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "TensorFlow Serving이란?",
        "anchor": "what-is-tensorflow-serving"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "TensorFlow Serving 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "활용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 주의점",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 및 대안 도구",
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
            "text": "TensorFlow Serving은 학습된 모델을 불러와 버전을 관리하고 gRPC 또는 REST로 예측 요청에 응답합니다."
          },
          {
            "type": "plain-terms",
            "text": "모델을 학습해 내보낸 뒤 이 서버에 폴더를 지정하면, 네트워크의 다른 프로그램이 결과를 요청할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 2.22.0 버전은 2026년 12월 16일에 출시되었고, 최신 커밋은 2027년 1월 1일자입니다.",
          "서비스: 여러 모델과 버전 동시 제공, 점진적 배포, 요청 묶음 처리.",
          "GPU: NVIDIA 카드용 별도 Docker 이미지가 있습니다.",
          "모델: TensorFlow SavedModel이며 다른 유형으로 확장할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 TensorFlow Serving를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**포트를 보호하세요.** SSL 파일이나 ALTS 옵션이 없으면 코드는 보안되지 않은 gRPC 자격 증명을 사용하며, 옵션 중에서 API 키 항목은 찾지 못했습니다.",
          "**칩을 확인하세요.** Apple M1 Mac에서 Docker 컨테이너가 작동하지 않는다는 미해결 이슈가 있습니다. 사용자 보고입니다.",
          "**2.22.0 변경 사항을 읽으세요.** 중첩이 256단계를 넘는 REST/JSON 입력은 이제 거부됩니다.",
          "**먼저 내보내세요.** SavedModel이 없으면 서버가 제공할 것이 없습니다."
        ]
      },
      "overview": {
        "id": "what-is-tensorflow-serving",
        "title": "TensorFlow Serving이란?",
        "content": [
          "**TensorFlow Serving은 머신러닝 흐름에서 제공 단계, 즉 학습이 아닌 추론을 맡습니다.** 새 모델 버전을 배포해도 클라이언트 인터페이스는 그대로입니다.",
          "GPU를 위해 요청을 묶고, 모델 설정 파일을 주기적으로 다시 읽고, Prometheus용 지표를 노출할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "Docker (CPU)",
            "받는 곳": "`docker pull tensorflow/serving`"
          },
          {
            "방법": "Docker (NVIDIA GPU)",
            "받는 곳": "`docker pull tensorflow/serving:latest-gpu`"
          },
          {
            "방법": "APT (amd64)",
            "받는 곳": "프로젝트 패키지 저장소를 추가한 뒤 `tensorflow-model-server`"
          },
          {
            "방법": "공식 가이드",
            "받는 곳": "[tensorflow.org](https://www.tensorflow.org/tfx/guide/serving)"
          },
          {
            "방법": "소스 코드",
            "받는 곳": "[tensorflow/serving](https://github.com/tensorflow/serving), Apache-2.0"
          }
        ],
        "note": "무료 오픈 소스입니다. Docker 이미지는 gRPC에 8500번, REST에 8501번 포트를 엽니다. GPU를 쓰려면 최신 NVIDIA 드라이버와 NVIDIA 컨테이너 도구도 필요합니다."
      },
      "setup": {
        "id": "setup",
        "title": "TensorFlow Serving 설정 방법",
        "content": [
          "**순서는 프로젝트의 Docker 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "Docker를 설치합니다.",
          "`docker pull tensorflow/serving`으로 이미지를 받습니다.",
          "학습한 모델을 SavedModel 형식으로 번호가 붙은 버전 폴더에 내보냅니다.",
          "서버를 시작합니다: `docker run -p 8501:8501 -v \"/path/to/my_model:/models/my_model\" -e MODEL_NAME=my_model tensorflow/serving`.",
          "`http://localhost:8501/v1/models/my_model:predict`로 예측 요청을 보냅니다.",
          "포트를 네트워크에 열기 전에 gRPC에는 SSL이나 ALTS를 설정하고, REST 포트 앞에는 암호화와 접근 제어를 처리하는 프록시를 둡니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**CPU:** 표준 Docker 이미지. 최적화 명령어가 없는 프로세서는 universal APT 패키지를 씁니다.",
          "**GPU:** `latest-gpu` 이미지에는 NVIDIA 드라이버와 컨테이너 도구가 필요합니다.",
          "**플랫폼:** APT 패키지는 amd64 Linux용입니다.",
          "**메모리:** 불러오는 모델에 따라 다릅니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**형식:** TensorFlow의 SavedModel은 내 컴퓨터나 클러스터 안에서 실행됩니다.",
          "**여러 모델:** 모델 설정 파일에 나열하면 서버가 주기적으로 다시 읽을 수 있습니다.",
          "**다른 모델 유형:** 직접 작성하거나 추가한 확장으로 가능합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "items": [
          "**두 가지 인터페이스.** gRPC와 예측용 REST API.",
          "**버전.** 한 모델의 여러 버전을 동시에 제공해 A/B 테스트에 쓸 수 있습니다.",
          "**배치 처리.** 지연 한도를 설정할 수 있는 스케줄러.",
          "**구형 CPU.** 최적화 명령어가 없는 프로세서용 범용 APT 패키지가 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**모델 하나 시험.** Docker로 SavedModel을 서빙하고 `curl`로 REST 요청을 보냅니다.",
          "**새 버전 배포.** 기존 버전과 함께 올리고 트래픽을 천천히 옮깁니다.",
          "**부하가 큰 경우.** `--enable_batching`으로 요청을 묶습니다(특히 GPU)."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**포트 노출.** SSL이나 ALTS가 없으면 gRPC는 암호화되지 않으며, 두 설정 모두 REST 포트에는 적용되지 않습니다.",
          "**배칭이 기본이라고 가정.** `--enable_batching`을 줘야 켜집니다.",
          "**이미지 선택 오류.** [Docker 가이드](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)는 GPU에 묶인 연산이 CPU에서 실행되지 않는다고 경고합니다.",
          "**깊게 중첩된 REST 입력.** 2.22.0부터 256단계를 넘는 JSON은 거부됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 주의점",
        "content": [
          "**요청은 직접 운영하는 서버로 가므로, 구성에서 전달하지 않는 한 데이터는 해당 장비나 클러스터에 남습니다.** 누가 접속할 수 있는지는 직접 정해야 합니다.",
          "gRPC에는 SSL 설정 파일과 Google ALTS를 쓸 수 있습니다. 두 설정 모두 REST 포트에는 적용되지 않습니다. REST 포트와 이 설정이 없는 gRPC 포트는 사설망에 두거나 암호화와 접근을 처리하는 프록시 뒤에 두세요."
        ],
        "callouts": []
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**이미 TensorFlow를 쓰는 팀**으로 안정적인 추론 엔드포인트가 필요한 경우.",
          "**Docker나 Kubernetes를 운영하며** 네트워크 보안을 직접 처리할 수 있는 담당자.",
          "**채팅 용도에는 맞지 않습니다.** 로컬 LLM 앱을 고르세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 및 대안 도구",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[KServe](/ko/power-local-llm/kserve-review)",
            "플랫폼": "Linux (Kubernetes)",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Kubernetes에서 생성형·예측형 모델을 제공하는 플랫폼"
          },
          {
            "앱": "[OpenLLM](/ko/power-local-llm/openllm-review)",
            "플랫폼": "Docker / Kubernetes, pip",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "OpenAI 호환 API 뒤에서 공개 언어 모델을 실행"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Docker 없이도 되나요?",
            "a": "네, APT 패키지나 소스 빌드로 가능합니다. 다만 가이드는 Docker가 가장 쉬운 방법이라고 설명합니다."
          },
          {
            "q": "TensorFlow 외의 모델도 제공할 수 있나요?",
            "a": "README는 다른 모델과 데이터 유형으로 확장할 수 있다고 하며, 확장을 직접 작성하거나 추가해야 합니다."
          },
          {
            "q": "GPU 이미지는 CPU에서 실행되나요?",
            "a": "Docker 가이드는 GPU에 지정된 연산은 CPU에서 실행되지 않는다고 주의를 줍니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "TensorFlow Serving은 이미 SavedModel이 있고 버전 관리와 배치 처리를 갖춘 서버를 원하는 경우에 맞습니다. 개인 챗봇으로 가는 지름길은 아니며, 네트워크 보호는 직접 더해야 합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[TensorFlow 가이드: Serving Models](https://www.tensorflow.org/tfx/guide/serving)",
          "[저장소와 README](https://github.com/tensorflow/serving)",
          "[2.22.0 릴리스 노트](https://github.com/tensorflow/serving/releases/tag/2.22.0)",
          "[Docker 가이드](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/docker.md)",
          "[설치 가이드](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md)",
          "[소스: main.cc](https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc)",
          "[Issue 1948 (Apple M1 관련 사용자 보고)](https://github.com/tensorflow/serving/issues/1948)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[KServe 리뷰](/ko/power-local-llm/kserve-review): Kubernetes에서 생성형·예측형 모델을 제공하는 플랫폼",
          "[OpenLLM 리뷰](/ko/power-local-llm/openllm-review): OpenAI 호환 API 뒤에서 공개 언어 모델을 실행",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
