// AI Runner Review: Apache-2.0 headless service that runs language, speech and image models locally behind an HTTP API
// Slug: airunner-review
// Facts read 2026-12-22 from the GitHub repository Capsize-Games/airunner (README, services and native READMEs, RELICENSING.md, docs/art-providers.md, docs/mcp-image-generation.md, server.py, releases v6.1.29, API) and airunner.art (page title and meta description only; the site renders client-side). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v6.1.29 and last push on 2026-12-18).
// HQ flag unset: capsize.online privacy policy names no country; an unpublished draft policy in the repo names Colorado but is marked unconfirmed.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-en.webp",
    "title": "AI Runner Review: Headless Local AI Engine for Language, Speech and Image Generation",
    "seoTitle": "AI Runner Review: Apache-2.0 Local AI Engine with HTTP API, Free",
    "intro": "AI Runner is a free headless service that runs language, speech and image models on your own machine and exposes them through an HTTP and WebSocket API. The old Qt desktop interface has been retired. This review covers the install paths, local AI, cloud options and limits.",
    "metaDescription": "AI Runner is an Apache-2.0 headless service for local language, speech and image models with an HTTP API and a Debian package for Linux. Free. Sources checked, not hands-on tested.",
    "twitterDescription": "AI Runner review: free Apache-2.0 headless local AI engine with an HTTP API, Docker image and Linux package. Sources checked, not hands-on tested.",
    "audience": "Developers and home-lab users who want a self-hosted engine that serves local LLM, speech and image models to their own apps, and who want to know what it needs and what it can send to the cloud.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "ai runner review",
      "airunner local ai engine",
      "self-hosted ai api",
      "local image generation api",
      "ai runner headless"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner is a free headless service that runs language, speech and image models locally and exposes them through an HTTP and WebSocket API.** It is licensed Apache-2.0 and maintained by Capsize LLC, and its Qt desktop interface has been retired. This review is based on the repository, the release notes and the project site, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does AI Runner run everything on my own machine?",
        "answer": "According to the repository, the local provider does: language, speech and image generation run through local runtimes, and image requests that use the local provider make no network call. An optional cloud art provider sends the prompt to Meta, and the choice is made on each request.",
        "bullets": [
          "Apache-2.0 licence since 28 November 2026; free; maintained by Capsize LLC.",
          "Install paths: Debian package for amd64 Linux, Docker image, or Python 3.13.3+ with uv from source.",
          "Latest GitHub release read: v6.1.29, published on 18 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get AI Runner",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "Local AI and Limits",
        "anchor": "local-ai-and-limits"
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
            "text": "AI Runner is a free, Apache-2.0 headless service that runs local language, speech and image models behind an HTTP and WebSocket API."
          },
          {
            "type": "plain-terms",
            "text": "You start the daemon, other applications call its API, and the models run through local runtimes such as llama.cpp and whisper.cpp sidecars. A browser art studio at airunner.art can talk to a local engine."
          }
        ],
        "items": [
          "Licence: Apache-2.0 since 28 November 2026; GPL-3.0-only from September to November 2026; earlier MIT and Apache-2.0 periods.",
          "The Qt desktop interface and the paid desktop storefront are retired; the repository is the headless service only.",
          "The API binds to loopback by default; a non-loopback bind requires an API key.",
          "The art provider is chosen per request: local (default) or the cloud provider Muse, which sends the prompt to Meta.",
          "Latest GitHub release read: v6.1.29, published on 18 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get AI Runner",
        "content": [
          "**Install the Debian package from GitHub Releases, run the Docker image, or install from source with uv.** The repository does not define a validated hardware matrix, and the README says requirements vary by workload."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Project site (browser art studio)",
            "Link": "[airunner.art](https://airunner.art)"
          },
          {
            "Item": "Source code",
            "Link": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "Item": "Services guide",
            "Link": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "Item": "Licensing history",
            "Link": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "Item": "MCP image generation guide",
            "Link": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "The release compose file runs the image ghcr.io/capsize-games/airunner/airunner:linux-headless and binds 127.0.0.1:8080. The package metadata requires Python 3.13.3 or newer, and the Linux CUDA profile pins a CUDA 12.9 PyTorch stack."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "AI Runner"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "AI Runner": "v6.1.29"
          },
          {
            "Attribute": "Released",
            "AI Runner": "18 December 2026"
          },
          {
            "Attribute": "Last commit on master",
            "AI Runner": "18 December 2026"
          },
          {
            "Attribute": "Licence",
            "AI Runner": "Apache-2.0 (since 28 November 2026)"
          },
          {
            "Attribute": "Platform",
            "AI Runner": "Linux (amd64 .deb), Docker"
          },
          {
            "Attribute": "Price",
            "AI Runner": "Free"
          },
          {
            "Attribute": "Built with",
            "AI Runner": "Python 3.13, FastAPI, llama.cpp, whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "What AI Runner Does",
        "content": [
          "**AI Runner provides model workers, runtime orchestration, persistence and HTTP and WebSocket APIs for other applications.** According to the README, the repository contains the headless service only, and the Qt desktop application is retired.",
          "The package extras cover native language models, native speech-to-text, Python image generation and text-to-speech. An optional stdio MCP server, airunner-mcp, lets MCP clients request image generation from the daemon.",
          "The project site airunner.art describes a free, zero-account browser canvas and art studio that runs against your local AI Runner engine, and the service's default CORS origins include that site."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "Local AI and Limits",
        "content": [
          "**Language and speech models run through local sidecars, and image generation uses a local runtime by default.** The services guide lists llama.cpp and whisper.cpp sidecar binaries built in a separate repository and an AIRUNNER_LLAMA_BACKEND setting for auto, cpu or CUDA."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Language models",
            "What the project says": "llama.cpp sidecar; backend auto, cpu or cuda-sm120a",
            "Limit": "GPU layers need a verified CUDA profile"
          },
          {
            "Item": "Speech",
            "What the project says": "whisper.cpp for speech-to-text; eSpeak path for text-to-speech on the Linux release",
            "Limit": "OpenVoice and Melo deferred from the Linux release"
          },
          {
            "Item": "Image generation",
            "What the project says": "Z-Image Turbo is the MCP default; local provider needs no API key",
            "Limit": "Cloud provider Muse needs MODEL_API_KEY"
          },
          {
            "Item": "Release status",
            "What the project says": "Services guide: frozen PostgreSQL, final artifact and model acceptance in progress",
            "Limit": "Acceptance not finished"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The local provider keeps prompts on the host, while the cloud art provider sends them to Meta.** PromptQuorum did not inspect network traffic and could not read the airunner.art pages beyond their title and description."
        ],
        "items": [
          "The art-providers guide says the local provider makes no network call for generation and that an explicit Muse request sends the prompt to Meta and is never retried locally.",
          "The headless service binds to loopback by default; a non-loopback address requires AIRUNNER_API_KEY, and the --insecure-no-auth option should not be used on a network.",
          "Application content moderation is disabled by default and is switched on with AIRUNNER_CONTENT_POLICY_MODE=enforce.",
          "The repository's draft privacy policy, marked as not effective, says model downloads connect to Hugging Face.",
          "The capsize.online privacy policy covers that website only and names no country; the maintainer is listed as Capsize LLC.",
          "airunner.art renders client-side; PromptQuorum read only its title and description and found no privacy page there."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner vs. Alternatives",
        "content": [
          "These local serving tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "AI Runner",
            "Pick it when": "You want one headless engine that serves language, speech and image models to your own apps",
            "Price": "Free"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Pick it when": "You want the simplest local language-model server with a model library",
            "Price": "Free"
          },
          {
            "Tool": "[LocalAI](/power-local-llm/localai-explained)",
            "Pick it when": "You want an OpenAI-compatible API over several backends",
            "Price": "Free"
          },
          {
            "Tool": "[InvokeAI](/power-local-llm/invokeai-review)",
            "Pick it when": "You want a full interface for image generation",
            "Price": "Free; paid hosted plans"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does AI Runner still have a desktop app?",
            "a": "No. The README says the Qt desktop application and the paid desktop storefront are retired, and the repository is the headless service. A browser art studio is offered at airunner.art."
          },
          {
            "q": "Is AI Runner free?",
            "a": "Yes. The repository is Apache-2.0 licensed since 28 November 2026 and no paid tier is listed in the README. Earlier 2026 releases were under GPL-3.0-only, according to the licensing history."
          },
          {
            "q": "Which platforms does AI Runner support?",
            "a": "The releases ship a Debian package for amd64 Linux, and the repository provides Docker compose files. The README says it does not define a validated hardware or language support matrix."
          },
          {
            "q": "Can AI Runner send my prompts to the cloud?",
            "a": "Only if you choose it. Image requests default to the local provider, and an explicit Muse request goes to Meta's cloud API with an API key, according to the art-providers guide."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AI Runner suits developers and home-lab users who want a free, Apache-2.0 engine that serves local language, speech and image models to their own applications through an HTTP API.",
          "The reservations: it is headless with no maintained desktop interface, there is no validated hardware matrix, the services guide lists acceptance work as still in progress, and PromptQuorum did not test it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README and licence.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — release v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — install, backends and status.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — licence changes.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — local and cloud art providers.",
          "[Capsize privacy policy](https://capsize.online/privacy) — website policy, no country named."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Run and Serve Tools Compared](/power-local-llm/local-llm-run-serve-compared) — inference engines and runtimes side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-de.webp",
    "title": "AI Runner Test: Headless-Engine für lokale KI mit Sprach-, Audio- und Bildmodellen",
    "seoTitle": "AI Runner Test: lokale KI-Engine mit HTTP-API, Apache-2.0, kostenlos",
    "intro": "AI Runner ist ein kostenloser Headless-Dienst, der Sprach-, Audio- und Bildmodelle auf Ihrem eigenen Rechner ausführt und über eine HTTP- und WebSocket-API bereitstellt. Die frühere Qt-Desktop-Oberfläche ist eingestellt. Der Test behandelt Installationswege, lokale KI, Cloud-Optionen und Grenzen.",
    "metaDescription": "AI Runner ist ein Apache-2.0-Headless-Dienst für lokale Sprach-, Audio- und Bildmodelle mit HTTP-API und Debian-Paket für Linux. Kostenlos. Quellen geprüft, nicht praktisch getestet.",
    "twitterDescription": "AI Runner im Test: kostenlose Apache-2.0-Headless-Engine für lokale KI mit HTTP-API, Docker-Image und Linux-Paket. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Entwickler und Home-Lab-Nutzer, die eine selbst gehostete Engine wollen, die lokale Sprach-, Audio- und Bildmodelle für eigene Anwendungen bereitstellt, und wissen möchten, was sie braucht und was sie in die Cloud senden kann.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "ai runner test",
      "airunner lokale ki engine",
      "selbst gehostete ki api",
      "lokale bildgenerierung api",
      "ai runner headless"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner ist ein kostenloser Headless-Dienst, der Sprach-, Audio- und Bildmodelle lokal ausführt und über eine HTTP- und WebSocket-API bereitstellt.** Er steht unter Apache-2.0 und wird von Capsize LLC gepflegt; die Qt-Desktop-Oberfläche ist eingestellt. Der Test beruht auf Repository, Release-Notes und Projektseite, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft bei AI Runner alles auf meinem eigenen Rechner?",
        "answer": "Laut Repository ja, wenn Sie den lokalen Anbieter nutzen: Sprach-, Audio- und Bildmodelle laufen über lokale Laufzeiten, und Bildanfragen mit dem lokalen Anbieter machen keinen Netzwerkaufruf. Ein optionaler Cloud-Anbieter für Bilder sendet den Prompt an Meta, die Wahl erfolgt pro Anfrage.",
        "bullets": [
          "Apache-2.0-Lizenz seit dem 28. November 2026; kostenlos; gepflegt von Capsize LLC.",
          "Installationswege: Debian-Paket für Linux (amd64), Docker-Image oder Python 3.13.3+ mit uv aus dem Quellcode.",
          "Gelesene aktuelle GitHub-Version: v6.1.29, veröffentlicht am 18. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "AI Runner holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es leistet",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "Lokale KI und Grenzen",
        "anchor": "local-ai-and-limits"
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
            "text": "AI Runner ist ein kostenloser Apache-2.0-Headless-Dienst, der lokale Sprach-, Audio- und Bildmodelle hinter einer HTTP- und WebSocket-API ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten den Daemon, andere Anwendungen rufen seine API auf, und die Modelle laufen über lokale Laufzeiten wie llama.cpp- und whisper.cpp-Sidecars. Ein Browser-Kunststudio unter airunner.art kann mit einer lokalen Engine sprechen."
          }
        ],
        "items": [
          "Lizenz: Apache-2.0 seit dem 28. November 2026; von September bis November 2026 GPL-3.0-only; davor MIT- und Apache-2.0-Phasen.",
          "Die Qt-Desktop-Oberfläche und der kostenpflichtige Desktop-Shop sind eingestellt; das Repository enthält nur den Headless-Dienst.",
          "Die API bindet standardmäßig an Loopback; eine Bindung an eine andere Adresse verlangt einen API-Schlüssel.",
          "Der Bildanbieter wird pro Anfrage gewählt: lokal (Standard) oder der Cloud-Anbieter Muse, der den Prompt an Meta sendet.",
          "Gelesene aktuelle GitHub-Version: v6.1.29, veröffentlicht am 18. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Runner beziehen",
        "content": [
          "**Installieren Sie das Debian-Paket von GitHub Releases, starten Sie das Docker-Image oder installieren Sie aus dem Quellcode mit uv.** Das Repository definiert keine validierte Hardware-Matrix, und laut README hängen die Anforderungen von der Arbeitslast ab."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Projektseite (Browser-Kunststudio)",
            "Link": "[airunner.art](https://airunner.art)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "Angebot": "Leitfaden zu den Diensten",
            "Link": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "Angebot": "Lizenzgeschichte",
            "Link": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "Angebot": "Leitfaden zur MCP-Bildgenerierung",
            "Link": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "Die Release-Compose-Datei startet das Image ghcr.io/capsize-games/airunner/airunner:linux-headless und bindet 127.0.0.1:8080. Die Paketmetadaten verlangen Python 3.13.3 oder neuer, und das Linux-CUDA-Profil legt einen CUDA-12.9-PyTorch-Stack fest."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "AI Runner"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "AI Runner": "v6.1.29"
          },
          {
            "Merkmal": "Veröffentlicht",
            "AI Runner": "18. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf master",
            "AI Runner": "18. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "AI Runner": "Apache-2.0 (seit 28. November 2026)"
          },
          {
            "Merkmal": "Plattform",
            "AI Runner": "Linux (amd64-.deb), Docker"
          },
          {
            "Merkmal": "Preis",
            "AI Runner": "Kostenlos"
          },
          {
            "Merkmal": "Gebaut mit",
            "AI Runner": "Python 3.13, FastAPI, llama.cpp, whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "Was AI Runner leistet",
        "content": [
          "**AI Runner stellt Modell-Worker, Laufzeitsteuerung, Persistenz sowie HTTP- und WebSocket-APIs für andere Anwendungen bereit.** Laut README enthält das Repository nur den Headless-Dienst, die Qt-Desktop-Anwendung ist eingestellt.",
          "Die Paket-Extras decken native Sprachmodelle, native Spracherkennung, Python-Bildgenerierung und Sprachausgabe ab. Ein optionaler MCP-Server über stdio, airunner-mcp, lässt MCP-Clients Bildgenerierung beim Daemon anfragen.",
          "Die Projektseite airunner.art beschreibt eine kostenlose Browser-Zeichenfläche und ein Kunststudio ohne Konto, das gegen Ihre lokale AI-Runner-Engine läuft; die Standard-CORS-Ursprünge des Dienstes enthalten diese Seite."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "Lokale KI und Grenzen",
        "content": [
          "**Sprach- und Audiomodelle laufen über lokale Sidecars, und die Bildgenerierung nutzt standardmäßig eine lokale Laufzeit.** Der Leitfaden zu den Diensten nennt llama.cpp- und whisper.cpp-Sidecars aus einem separaten Repository und eine Einstellung AIRUNNER_LLAMA_BACKEND für auto, cpu oder CUDA."
        ],
        "columns": [
          "Punkt",
          "Aussage des Projekts",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Sprachmodelle",
            "Aussage des Projekts": "llama.cpp-Sidecar; Backend auto, cpu oder cuda-sm120a",
            "Grenze": "GPU-Schichten brauchen ein geprüftes CUDA-Profil"
          },
          {
            "Punkt": "Sprache",
            "Aussage des Projekts": "whisper.cpp für Spracherkennung; eSpeak-Pfad für Sprachausgabe im Linux-Release",
            "Grenze": "OpenVoice und Melo aus dem Linux-Release zurückgestellt"
          },
          {
            "Punkt": "Bildgenerierung",
            "Aussage des Projekts": "Z-Image Turbo ist der MCP-Standard; lokaler Anbieter braucht keinen API-Schlüssel",
            "Grenze": "Cloud-Anbieter Muse braucht MODEL_API_KEY"
          },
          {
            "Punkt": "Release-Stand",
            "Aussage des Projekts": "Leitfaden: gefrorenes PostgreSQL, finales Artefakt und Modellabnahme laufen noch",
            "Grenze": "Abnahme nicht abgeschlossen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Der lokale Anbieter hält Prompts auf dem Host, der Cloud-Bildanbieter sendet sie an Meta.** PromptQuorum hat den Netzwerkverkehr nicht untersucht und konnte die Seiten von airunner.art nur bis zu Titel und Beschreibung lesen."
        ],
        "items": [
          "Der Leitfaden zu den Bildanbietern sagt, dass der lokale Anbieter für die Erzeugung keinen Netzwerkaufruf macht und dass eine ausdrückliche Muse-Anfrage den Prompt an Meta sendet und nie lokal wiederholt wird.",
          "Der Headless-Dienst bindet standardmäßig an Loopback; für eine andere Adresse ist AIRUNNER_API_KEY nötig, und die Option --insecure-no-auth sollte in einem Netzwerk nicht verwendet werden.",
          "Die Inhaltsmoderation der Anwendung ist standardmäßig abgeschaltet und wird mit AIRUNNER_CONTENT_POLICY_MODE=enforce aktiviert.",
          "Der Entwurf einer Datenschutzerklärung im Repository, als nicht wirksam gekennzeichnet, sagt, dass Modell-Downloads eine Verbindung zu Hugging Face aufbauen.",
          "Die Datenschutzerklärung von capsize.online betrifft nur diese Website und nennt kein Land; als Betreiber ist Capsize LLC angegeben.",
          "airunner.art wird im Browser gerendert; PromptQuorum las nur Titel und Beschreibung und fand dort keine Datenschutzseite."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner im Vergleich mit Alternativen",
        "content": [
          "Diese lokalen Serving-Werkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "AI Runner",
            "Wählen Sie es, wenn": "Sie eine Headless-Engine wollen, die Sprach-, Audio- und Bildmodelle für eigene Anwendungen bereitstellt",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-review)",
            "Wählen Sie es, wenn": "Sie den einfachsten lokalen Sprachmodell-Server mit Modellbibliothek wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LocalAI](/de/power-local-llm/localai-explained)",
            "Wählen Sie es, wenn": "Sie eine OpenAI-kompatible API über mehrere Backends wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[InvokeAI](/de/power-local-llm/invokeai-review)",
            "Wählen Sie es, wenn": "Sie eine vollständige Oberfläche für Bildgenerierung wollen",
            "Preis": "Kostenlos; bezahlte gehostete Pläne"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Hat AI Runner noch eine Desktop-App?",
            "a": "Nein. Laut README sind die Qt-Desktop-Anwendung und der kostenpflichtige Desktop-Shop eingestellt, und das Repository ist der Headless-Dienst. Ein Browser-Kunststudio gibt es unter airunner.art."
          },
          {
            "q": "Ist AI Runner kostenlos?",
            "a": "Ja. Das Repository steht seit dem 28. November 2026 unter Apache-2.0, und das README nennt keine kostenpflichtige Stufe. Frühere Versionen von 2026 standen laut Lizenzgeschichte unter GPL-3.0-only."
          },
          {
            "q": "Welche Plattformen unterstützt AI Runner?",
            "a": "Die Releases enthalten ein Debian-Paket für Linux (amd64), und das Repository bietet Docker-Compose-Dateien. Laut README gibt es keine validierte Hardware- oder Sprachmatrix."
          },
          {
            "q": "Kann AI Runner meine Prompts in die Cloud senden?",
            "a": "Nur wenn Sie es wählen. Bildanfragen nutzen standardmäßig den lokalen Anbieter, und eine ausdrückliche Muse-Anfrage geht laut Leitfaden mit API-Schlüssel an Metas Cloud-API."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "AI Runner eignet sich für Entwickler und Home-Lab-Nutzer, die eine kostenlose Apache-2.0-Engine wollen, die lokale Sprach-, Audio- und Bildmodelle über eine HTTP-API für eigene Anwendungen bereitstellt.",
          "Die Vorbehalte: Es ist ein Headless-Dienst ohne gepflegte Desktop-Oberfläche, es gibt keine validierte Hardware-Matrix, der Leitfaden nennt Abnahmearbeiten als noch offen, und PromptQuorum hat es nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README und Lizenz.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — Release v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — Installation, Backends und Stand.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — Lizenzwechsel.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — lokale und Cloud-Bildanbieter.",
          "[Capsize privacy policy](https://capsize.online/privacy) — Website-Erklärung, kein Land genannt."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Werkzeuge zum Ausführen und Bereitstellen im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — Inferenz-Engines und Laufzeiten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-es.webp",
    "title": "Reseña de AI Runner: motor de IA local sin interfaz para modelos de lenguaje, voz e imagen",
    "seoTitle": "Reseña de AI Runner: motor de IA local con API HTTP, Apache-2.0, gratis",
    "intro": "AI Runner es un servicio gratuito sin interfaz que ejecuta modelos de lenguaje, voz e imagen en tu propio equipo y los expone mediante una API HTTP y WebSocket. La antigua interfaz de escritorio Qt se ha retirado. La reseña cubre vías de instalación, IA local, opciones en la nube y límites.",
    "metaDescription": "AI Runner es un servicio Apache-2.0 sin interfaz para modelos locales de lenguaje, voz e imagen, con API HTTP y paquete Debian para Linux. Gratis. Fuentes revisadas, sin prueba práctica.",
    "twitterDescription": "Reseña de AI Runner: motor de IA local gratuito Apache-2.0 con API HTTP, imagen Docker y paquete para Linux. Fuentes revisadas, sin prueba práctica.",
    "audience": "Desarrolladores y usuarios de home lab que quieren un motor autoalojado que sirva modelos locales de lenguaje, voz e imagen a sus propias aplicaciones y saber qué necesita y qué puede enviar a la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "reseña ai runner",
      "airunner motor de ia local",
      "api de ia autoalojada",
      "api de generación de imágenes local",
      "ai runner sin interfaz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner es un servicio gratuito sin interfaz que ejecuta modelos de lenguaje, voz e imagen en local y los expone mediante una API HTTP y WebSocket.** Tiene licencia Apache-2.0, lo mantiene Capsize LLC y su interfaz de escritorio Qt se ha retirado. La reseña se basa en el repositorio, las notas de versión y el sitio del proyecto, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿AI Runner ejecuta todo en mi propio equipo?",
        "answer": "Según el repositorio, sí si usas el proveedor local: lenguaje, voz y generación de imágenes pasan por entornos de ejecución locales, y las solicitudes de imagen con el proveedor local no hacen ninguna llamada de red. Un proveedor de arte en la nube opcional envía el prompt a Meta, y se elige en cada solicitud.",
        "bullets": [
          "Licencia Apache-2.0 desde el 28 de noviembre de 2026; gratis; mantenido por Capsize LLC.",
          "Vías de instalación: paquete Debian para Linux amd64, imagen Docker o Python 3.13.3+ con uv desde el código fuente.",
          "Última versión de GitHub leída: v6.1.29, publicada el 18 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener AI Runner",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "IA local y límites",
        "anchor": "local-ai-and-limits"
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
        "label": "FAQ",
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
            "text": "AI Runner es un servicio gratuito Apache-2.0 sin interfaz que ejecuta modelos locales de lenguaje, voz e imagen tras una API HTTP y WebSocket."
          },
          {
            "type": "plain-terms",
            "text": "Inicias el daemon, otras aplicaciones llaman a su API y los modelos se ejecutan mediante entornos locales como los sidecars de llama.cpp y whisper.cpp. Un estudio de arte en el navegador, en airunner.art, puede hablar con un motor local."
          }
        ],
        "items": [
          "Licencia: Apache-2.0 desde el 28 de noviembre de 2026; GPL-3.0-only de septiembre a noviembre de 2026; antes, periodos con MIT y Apache-2.0.",
          "La interfaz de escritorio Qt y la tienda de pago del escritorio se han retirado; el repositorio es solo el servicio sin interfaz.",
          "La API se enlaza por defecto a loopback; enlazarla a otra dirección exige una clave de API.",
          "El proveedor de arte se elige por solicitud: local (por defecto) o el proveedor en la nube Muse, que envía el prompt a Meta.",
          "Última versión de GitHub leída: v6.1.29, publicada el 18 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguir AI Runner",
        "content": [
          "**Instala el paquete Debian desde GitHub Releases, ejecuta la imagen Docker o instala desde el código fuente con uv.** El repositorio no define una matriz de hardware validada, y el README dice que los requisitos varían según la carga de trabajo."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio del proyecto (estudio de arte en el navegador)",
            "Enlace": "[airunner.art](https://airunner.art)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "Elemento": "Guía de servicios",
            "Enlace": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "Elemento": "Historial de licencias",
            "Enlace": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "Elemento": "Guía de generación de imágenes por MCP",
            "Enlace": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "El archivo compose de la versión ejecuta la imagen ghcr.io/capsize-games/airunner/airunner:linux-headless y se enlaza a 127.0.0.1:8080. Los metadatos del paquete exigen Python 3.13.3 o posterior, y el perfil CUDA de Linux fija una pila PyTorch con CUDA 12.9."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "AI Runner"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "AI Runner": "v6.1.29"
          },
          {
            "Atributo": "Publicada",
            "AI Runner": "18 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en master",
            "AI Runner": "18 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "AI Runner": "Apache-2.0 (desde el 28 de noviembre de 2026)"
          },
          {
            "Atributo": "Plataforma",
            "AI Runner": "Linux (.deb amd64), Docker"
          },
          {
            "Atributo": "Precio",
            "AI Runner": "Gratis"
          },
          {
            "Atributo": "Creado con",
            "AI Runner": "Python 3.13, FastAPI, llama.cpp, whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "Qué hace AI Runner",
        "content": [
          "**AI Runner ofrece trabajadores de modelos, orquestación del entorno de ejecución, persistencia y API HTTP y WebSocket para otras aplicaciones.** Según el README, el repositorio contiene solo el servicio sin interfaz, y la aplicación de escritorio Qt está retirada.",
          "Los extras del paquete cubren modelos de lenguaje nativos, reconocimiento de voz nativo, generación de imágenes en Python y síntesis de voz. Un servidor MCP opcional por stdio, airunner-mcp, permite que los clientes MCP pidan generación de imágenes al daemon.",
          "El sitio airunner.art describe un lienzo y estudio de arte gratuito en el navegador, sin cuenta, que funciona contra tu motor AI Runner local, y los orígenes CORS por defecto del servicio incluyen ese sitio."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "IA local y límites",
        "content": [
          "**Los modelos de lenguaje y voz se ejecutan mediante sidecars locales, y la generación de imágenes usa por defecto un entorno local.** La guía de servicios menciona sidecars de llama.cpp y whisper.cpp compilados en otro repositorio y un ajuste AIRUNNER_LLAMA_BACKEND con auto, cpu o CUDA."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos de lenguaje",
            "Qué dice el proyecto": "Sidecar de llama.cpp; backend auto, cpu o cuda-sm120a",
            "Límite": "Las capas en GPU necesitan un perfil CUDA verificado"
          },
          {
            "Elemento": "Voz",
            "Qué dice el proyecto": "whisper.cpp para reconocimiento de voz; ruta eSpeak para síntesis en la versión de Linux",
            "Límite": "OpenVoice y Melo aplazados en la versión de Linux"
          },
          {
            "Elemento": "Generación de imágenes",
            "Qué dice el proyecto": "Z-Image Turbo es el valor por defecto de MCP; el proveedor local no necesita clave de API",
            "Límite": "El proveedor en la nube Muse necesita MODEL_API_KEY"
          },
          {
            "Elemento": "Estado de la versión",
            "Qué dice el proyecto": "Guía de servicios: PostgreSQL congelado, artefacto final y aceptación de modelos en curso",
            "Límite": "Aceptación sin terminar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El proveedor local mantiene los prompts en el equipo, mientras que el proveedor de arte en la nube los envía a Meta.** PromptQuorum no inspeccionó el tráfico de red y solo pudo leer el título y la descripción de las páginas de airunner.art."
        ],
        "items": [
          "La guía de proveedores de arte dice que el proveedor local no hace llamadas de red para generar y que una solicitud explícita a Muse envía el prompt a Meta y nunca se reintenta en local.",
          "El servicio sin interfaz se enlaza por defecto a loopback; otra dirección requiere AIRUNNER_API_KEY, y la opción --insecure-no-auth no debería usarse en una red.",
          "La moderación de contenido de la aplicación está desactivada por defecto y se activa con AIRUNNER_CONTENT_POLICY_MODE=enforce.",
          "El borrador de política de privacidad del repositorio, marcado como no vigente, dice que las descargas de modelos se conectan a Hugging Face.",
          "La política de privacidad de capsize.online cubre solo ese sitio web y no menciona ningún país; el mantenedor figura como Capsize LLC.",
          "airunner.art se renderiza en el cliente; PromptQuorum leyó solo su título y descripción y no encontró allí una página de privacidad."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner frente a alternativas",
        "content": [
          "Estas herramientas locales de servicio de modelos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "AI Runner",
            "Elígela si": "Quieres un motor sin interfaz que sirva modelos de lenguaje, voz e imagen a tus propias aplicaciones",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Elígela si": "Quieres el servidor local de modelos de lenguaje más sencillo, con biblioteca de modelos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LocalAI](/es/power-local-llm/localai-explained)",
            "Elígela si": "Quieres una API compatible con OpenAI sobre varios backends",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[InvokeAI](/es/power-local-llm/invokeai-review)",
            "Elígela si": "Quieres una interfaz completa para generar imágenes",
            "Precio": "Gratis; planes alojados de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AI Runner sigue teniendo una app de escritorio?",
            "a": "No. El README dice que la aplicación de escritorio Qt y la tienda de pago del escritorio están retiradas, y que el repositorio es el servicio sin interfaz. En airunner.art se ofrece un estudio de arte en el navegador."
          },
          {
            "q": "¿AI Runner es gratis?",
            "a": "Sí. El repositorio tiene licencia Apache-2.0 desde el 28 de noviembre de 2026 y el README no menciona ningún nivel de pago. Las versiones anteriores de 2026 estaban bajo GPL-3.0-only, según el historial de licencias."
          },
          {
            "q": "¿Qué plataformas admite AI Runner?",
            "a": "Las versiones incluyen un paquete Debian para Linux amd64 y el repositorio ofrece archivos Docker Compose. El README dice que no define una matriz validada de hardware ni de idiomas."
          },
          {
            "q": "¿Puede AI Runner enviar mis prompts a la nube?",
            "a": "Solo si lo eliges. Las solicitudes de imagen usan por defecto el proveedor local, y una solicitud explícita a Muse va a la API en la nube de Meta con una clave de API, según la guía de proveedores de arte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "AI Runner sirve a desarrolladores y usuarios de home lab que quieren un motor gratuito Apache-2.0 que sirva modelos locales de lenguaje, voz e imagen a sus propias aplicaciones mediante una API HTTP.",
          "Las reservas: no tiene interfaz y no hay una interfaz de escritorio mantenida, no existe una matriz de hardware validada, la guía de servicios indica que el trabajo de aceptación sigue en curso y PromptQuorum no lo probó."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README y licencia.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — versión v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — instalación, backends y estado.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — cambios de licencia.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — proveedores de arte local y en la nube.",
          "[Capsize privacy policy](https://capsize.online/privacy) — política del sitio, sin país mencionado."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas locales para ejecutar y servir modelos comparadas](/es/power-local-llm/local-llm-run-serve-compared) — motores de inferencia y entornos de ejecución una al lado de otra.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-fr.webp",
    "title": "Test d’AI Runner : moteur d’IA local sans interface pour modèles de langage, de voix et d’image",
    "seoTitle": "Test d’AI Runner : moteur d’IA local avec API HTTP, Apache-2.0, gratuit",
    "intro": "AI Runner est un service gratuit sans interface qui exécute des modèles de langage, de voix et d’image sur votre propre machine et les expose via une API HTTP et WebSocket. L’ancienne interface de bureau Qt a été retirée. Ce test couvre les modes d’installation, l’IA locale, les options cloud et les limites.",
    "metaDescription": "AI Runner est un service Apache-2.0 sans interface pour modèles locaux de langage, de voix et d’image, avec API HTTP et paquet Debian pour Linux. Gratuit. Sources vérifiées, non testé en pratique.",
    "twitterDescription": "Test d’AI Runner : moteur d’IA local gratuit Apache-2.0 avec API HTTP, image Docker et paquet Linux. Sources vérifiées, non testé en pratique.",
    "audience": "Développeurs et utilisateurs de home lab qui veulent un moteur auto-hébergé servant des modèles locaux de langage, de voix et d’image à leurs propres applications, et savoir ce qu’il exige et ce qu’il peut envoyer vers le cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "test ai runner",
      "airunner moteur ia local",
      "api ia auto-hébergée",
      "api de génération d’images locale",
      "ai runner sans interface"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner est un service gratuit sans interface qui exécute des modèles de langage, de voix et d’image en local et les expose via une API HTTP et WebSocket.** Il est sous licence Apache-2.0, maintenu par Capsize LLC, et son interface de bureau Qt a été retirée. Ce test s’appuie sur le dépôt, les notes de version et le site du projet, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "AI Runner exécute-t-il tout sur ma propre machine ?",
        "answer": "Selon le dépôt, oui si vous utilisez le fournisseur local : le langage, la voix et la génération d’images passent par des environnements d’exécution locaux, et les requêtes d’image avec le fournisseur local ne font aucun appel réseau. Un fournisseur d’images cloud facultatif envoie le prompt à Meta ; le choix se fait à chaque requête.",
        "bullets": [
          "Licence Apache-2.0 depuis le 28 novembre 2026 ; gratuit ; maintenu par Capsize LLC.",
          "Modes d’installation : paquet Debian pour Linux amd64, image Docker ou Python 3.13.3+ avec uv depuis les sources.",
          "Dernière version GitHub lue : v6.1.29, publiée le 18 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir AI Runner",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "IA locale et limites",
        "anchor": "local-ai-and-limits"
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
        "label": "Lectures associées",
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
            "text": "AI Runner est un service gratuit Apache-2.0 sans interface qui exécute des modèles locaux de langage, de voix et d’image derrière une API HTTP et WebSocket."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez le daemon, d’autres applications appellent son API et les modèles s’exécutent via des environnements locaux comme les sidecars llama.cpp et whisper.cpp. Un studio d’art dans le navigateur, sur airunner.art, peut dialoguer avec un moteur local."
          }
        ],
        "items": [
          "Licence : Apache-2.0 depuis le 28 novembre 2026 ; GPL-3.0-only de septembre à novembre 2026 ; auparavant des périodes MIT et Apache-2.0.",
          "L’interface de bureau Qt et la boutique payante du bureau sont retirées ; le dépôt ne contient que le service sans interface.",
          "L’API écoute par défaut sur loopback ; une adresse autre exige une clé d’API.",
          "Le fournisseur d’images se choisit à chaque requête : local (par défaut) ou le fournisseur cloud Muse, qui envoie le prompt à Meta.",
          "Dernière version GitHub lue : v6.1.29, publiée le 18 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir AI Runner",
        "content": [
          "**Installez le paquet Debian depuis GitHub Releases, lancez l’image Docker ou installez depuis les sources avec uv.** Le dépôt ne définit pas de matrice matérielle validée, et le README précise que les besoins varient selon la charge de travail."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site du projet (studio d’art dans le navigateur)",
            "Lien": "[airunner.art](https://airunner.art)"
          },
          {
            "Élément": "Code source",
            "Lien": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "Élément": "Guide des services",
            "Lien": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "Élément": "Historique des licences",
            "Lien": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "Élément": "Guide de génération d’images via MCP",
            "Lien": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "Le fichier compose de la version lance l’image ghcr.io/capsize-games/airunner/airunner:linux-headless et écoute sur 127.0.0.1:8080. Les métadonnées du paquet exigent Python 3.13.3 ou plus récent, et le profil CUDA pour Linux fixe une pile PyTorch avec CUDA 12.9."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "AI Runner"
        ],
        "rows": [
          {
            "Critère": "Version",
            "AI Runner": "v6.1.29"
          },
          {
            "Critère": "Publiée",
            "AI Runner": "18 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur master",
            "AI Runner": "18 décembre 2026"
          },
          {
            "Critère": "Licence",
            "AI Runner": "Apache-2.0 (depuis le 28 novembre 2026)"
          },
          {
            "Critère": "Plateforme",
            "AI Runner": "Linux (.deb amd64), Docker"
          },
          {
            "Critère": "Prix",
            "AI Runner": "Gratuit"
          },
          {
            "Critère": "Conçu avec",
            "AI Runner": "Python 3.13, FastAPI, llama.cpp, whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "Ce que fait AI Runner",
        "content": [
          "**AI Runner fournit des workers de modèles, l’orchestration d’exécution, la persistance et des API HTTP et WebSocket pour d’autres applications.** Selon le README, le dépôt ne contient que le service sans interface, et l’application de bureau Qt est retirée.",
          "Les extras du paquet couvrent les modèles de langage natifs, la reconnaissance vocale native, la génération d’images en Python et la synthèse vocale. Un serveur MCP facultatif via stdio, airunner-mcp, permet aux clients MCP de demander une génération d’images au daemon.",
          "Le site airunner.art décrit un canevas et un studio d’art gratuits dans le navigateur, sans compte, qui fonctionnent avec votre moteur AI Runner local ; les origines CORS par défaut du service incluent ce site."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "IA locale et limites",
        "content": [
          "**Les modèles de langage et de voix passent par des sidecars locaux, et la génération d’images utilise par défaut un environnement local.** Le guide des services mentionne des sidecars llama.cpp et whisper.cpp compilés dans un autre dépôt et un réglage AIRUNNER_LLAMA_BACKEND avec auto, cpu ou CUDA."
        ],
        "columns": [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles de langage",
            "Ce que dit le projet": "Sidecar llama.cpp ; backend auto, cpu ou cuda-sm120a",
            "Limite": "Les couches GPU exigent un profil CUDA vérifié"
          },
          {
            "Élément": "Voix",
            "Ce que dit le projet": "whisper.cpp pour la reconnaissance vocale ; chemin eSpeak pour la synthèse dans la version Linux",
            "Limite": "OpenVoice et Melo reportés dans la version Linux"
          },
          {
            "Élément": "Génération d’images",
            "Ce que dit le projet": "Z-Image Turbo est la valeur MCP par défaut ; le fournisseur local n’exige pas de clé d’API",
            "Limite": "Le fournisseur cloud Muse exige MODEL_API_KEY"
          },
          {
            "Élément": "État de la version",
            "Ce que dit le projet": "Guide des services : PostgreSQL figé, artefact final et validation des modèles en cours",
            "Limite": "Validation non terminée"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le fournisseur local garde les prompts sur l’hôte, alors que le fournisseur d’images cloud les envoie à Meta.** PromptQuorum n’a pas inspecté le trafic réseau et n’a pu lire des pages d’airunner.art que le titre et la description."
        ],
        "items": [
          "Le guide des fournisseurs d’images indique que le fournisseur local ne fait aucun appel réseau pour générer et qu’une requête explicite à Muse envoie le prompt à Meta sans jamais être rejouée en local.",
          "Le service sans interface écoute par défaut sur loopback ; une autre adresse exige AIRUNNER_API_KEY, et l’option --insecure-no-auth ne devrait pas servir sur un réseau.",
          "La modération de contenu de l’application est désactivée par défaut et s’active avec AIRUNNER_CONTENT_POLICY_MODE=enforce.",
          "Le brouillon de politique de confidentialité du dépôt, signalé comme non en vigueur, indique que les téléchargements de modèles se connectent à Hugging Face.",
          "La politique de confidentialité de capsize.online ne couvre que ce site web et ne cite aucun pays ; le mainteneur est indiqué comme Capsize LLC.",
          "airunner.art s’affiche côté client ; PromptQuorum n’a lu que son titre et sa description et n’y a trouvé aucune page de confidentialité."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner face aux alternatives",
        "content": [
          "Ces outils locaux de service de modèles figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "AI Runner",
            "À choisir si": "Vous voulez un moteur sans interface qui sert des modèles de langage, de voix et d’image à vos propres applications",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "À choisir si": "Vous voulez le serveur local de modèles de langage le plus simple, avec une bibliothèque de modèles",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LocalAI](/fr/power-local-llm/localai-explained)",
            "À choisir si": "Vous voulez une API compatible OpenAI sur plusieurs backends",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[InvokeAI](/fr/power-local-llm/invokeai-review)",
            "À choisir si": "Vous voulez une interface complète pour la génération d’images",
            "Prix": "Gratuit ; offres hébergées payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AI Runner a-t-il encore une application de bureau ?",
            "a": "Non. Le README indique que l’application de bureau Qt et la boutique payante du bureau sont retirées, et que le dépôt est le service sans interface. Un studio d’art dans le navigateur est proposé sur airunner.art."
          },
          {
            "q": "AI Runner est-il gratuit ?",
            "a": "Oui. Le dépôt est sous licence Apache-2.0 depuis le 28 novembre 2026 et le README ne mentionne aucune offre payante. Les versions antérieures de 2026 étaient sous GPL-3.0-only, selon l’historique des licences."
          },
          {
            "q": "Quelles plateformes AI Runner prend-il en charge ?",
            "a": "Les versions fournissent un paquet Debian pour Linux amd64 et le dépôt propose des fichiers Docker Compose. Le README précise qu’il ne définit pas de matrice matérielle ou linguistique validée."
          },
          {
            "q": "AI Runner peut-il envoyer mes prompts vers le cloud ?",
            "a": "Seulement si vous le choisissez. Les requêtes d’image utilisent par défaut le fournisseur local, et une requête explicite à Muse part vers l’API cloud de Meta avec une clé d’API, selon le guide des fournisseurs d’images."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AI Runner convient aux développeurs et aux utilisateurs de home lab qui veulent un moteur gratuit Apache-2.0 servant des modèles locaux de langage, de voix et d’image à leurs applications via une API HTTP.",
          "Les réserves : c’est un service sans interface, sans interface de bureau maintenue, il n’existe pas de matrice matérielle validée, le guide des services indique que le travail de validation est encore en cours et PromptQuorum ne l’a pas testé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README et licence.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — version v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — installation, backends et état.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — changements de licence.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — fournisseurs d’images local et cloud.",
          "[Capsize privacy policy](https://capsize.online/privacy) — politique du site, aucun pays cité."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Outils locaux d’exécution et de service comparés](/fr/power-local-llm/local-llm-run-serve-compared) — moteurs d’inférence et environnements d’exécution côte à côte.",
          "[Annuaire des apps d’IA locale](/fr/directory) — davantage d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-ja.webp",
    "title": "AI Runnerレビュー：言語・音声・画像モデルをローカルで動かすヘッドレスAIエンジン",
    "seoTitle": "AI Runnerレビュー：HTTP API付きローカルAIエンジン、Apache-2.0、無料",
    "intro": "AI Runnerは、言語・音声・画像モデルを自分のマシンで動かし、HTTPとWebSocketのAPIで提供する無料のヘッドレスサービスです。以前のQtデスクトップ画面は廃止されました。このレビューでは、導入方法、ローカルAI、クラウドの選択肢、制約を扱います。",
    "metaDescription": "AI Runnerは、ローカルの言語・音声・画像モデル向けのApache-2.0ヘッドレスサービスで、HTTP APIとLinux用Debianパッケージがあります。無料。出典確認済み、実機テストなし。",
    "twitterDescription": "AI Runnerレビュー：HTTP API、Dockerイメージ、Linuxパッケージを持つ無料のApache-2.0ローカルAIエンジン。出典確認済み、実機テストなし。",
    "audience": "自分のアプリにローカルの言語・音声・画像モデルを提供するセルフホストのエンジンを探し、必要条件とクラウドに送れるものを知りたい開発者とホームラボ利用者。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "ai runner レビュー",
      "airunner ローカルAIエンジン",
      "セルフホスト AI API",
      "ローカル 画像生成 API",
      "ai runner ヘッドレス"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runnerは、言語・音声・画像モデルをローカルで動かし、HTTPとWebSocketのAPIで提供する無料のヘッドレスサービスです。** ライセンスはApache-2.0で、Capsize LLCが保守しており、Qtデスクトップ画面は廃止されています。このレビューはリポジトリ、リリースノート、プロジェクトサイトに基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "AI Runnerはすべて自分のマシンで動きますか？",
        "answer": "リポジトリによると、ローカルプロバイダーを使う場合は動きます。言語・音声・画像生成はローカルのランタイムで動作し、ローカルプロバイダーでの画像リクエストはネットワーク通信を行いません。任意のクラウド画像プロバイダーはプロンプトをMetaに送り、リクエストごとに選択します。",
        "bullets": [
          "Apache-2.0ライセンス（2026年11月28日以降）、無料、Capsize LLCが保守。",
          "導入方法：amd64 Linux用Debianパッケージ、Dockerイメージ、またはソースからPython 3.13.3以降とuvで導入。",
          "確認した最新のGitHubリリース：v6.1.29（2026年12月18日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "AI Runnerの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "ローカルAIと制約",
        "anchor": "local-ai-and-limits"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Runnerは、ローカルの言語・音声・画像モデルをHTTPとWebSocketのAPIの背後で動かす、無料のApache-2.0ヘッドレスサービスです。"
          },
          {
            "type": "plain-terms",
            "text": "デーモンを起動すると他のアプリケーションがAPIを呼び出し、モデルはllama.cppやwhisper.cppのサイドカーなどのローカルランタイムで動きます。airunner.artのブラウザ用アートスタジオはローカルのエンジンと通信できます。"
          }
        ],
        "items": [
          "ライセンス：2026年11月28日以降はApache-2.0、2026年9月〜11月はGPL-3.0-only、それ以前はMITとApache-2.0の期間。",
          "Qtデスクトップ画面と有料のデスクトップストアは廃止され、リポジトリはヘッドレスサービスのみです。",
          "APIは既定でループバックにバインドし、それ以外のアドレスにはAPIキーが必要です。",
          "画像プロバイダーはリクエストごとに選択します。ローカル（既定）か、プロンプトをMetaに送るクラウドプロバイダーのMuseです。",
          "確認した最新のGitHubリリース：v6.1.29（2026年12月18日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Runnerを入手する",
        "content": [
          "**GitHub ReleasesからDebianパッケージを入れるか、Dockerイメージを実行するか、uvでソースから導入します。** リポジトリには検証済みのハードウェア対応表がなく、READMEは要件が作業内容によって異なるとしています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "プロジェクトサイト（ブラウザ用アートスタジオ）",
            "リンク": "[airunner.art](https://airunner.art)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "項目": "リリース",
            "リンク": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "項目": "サービスのガイド",
            "リンク": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "項目": "ライセンスの経緯",
            "リンク": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "項目": "MCP画像生成のガイド",
            "リンク": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "リリース用のcomposeファイルは、イメージghcr.io/capsize-games/airunner/airunner:linux-headlessを起動し、127.0.0.1:8080にバインドします。パッケージのメタデータはPython 3.13.3以降を要求し、Linux用CUDAプロファイルはCUDA 12.9のPyTorchスタックに固定されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "AI Runner"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "AI Runner": "v6.1.29"
          },
          {
            "項目": "公開日",
            "AI Runner": "2026年12月18日"
          },
          {
            "項目": "masterの最終コミット",
            "AI Runner": "2026年12月18日"
          },
          {
            "項目": "ライセンス",
            "AI Runner": "Apache-2.0（2026年11月28日以降）"
          },
          {
            "項目": "プラットフォーム",
            "AI Runner": "Linux（amd64の.deb）、Docker"
          },
          {
            "項目": "価格",
            "AI Runner": "無料"
          },
          {
            "項目": "開発技術",
            "AI Runner": "Python 3.13、FastAPI、llama.cpp、whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "AI Runnerでできること",
        "content": [
          "**AI Runnerは、他のアプリケーション向けにモデルワーカー、ランタイムのオーケストレーション、永続化、HTTPとWebSocketのAPIを提供します。** READMEによると、リポジトリにはヘッドレスサービスのみが含まれ、Qtデスクトップアプリは廃止されています。",
          "パッケージのextrasは、ネイティブの言語モデル、ネイティブの音声認識、Pythonの画像生成、音声合成を扱います。任意のstdio方式MCPサーバーairunner-mcpにより、MCPクライアントがデーモンに画像生成を依頼できます。",
          "プロジェクトサイトairunner.artは、ローカルのAI Runnerエンジンに対して動くアカウント不要の無料ブラウザキャンバス兼アートスタジオとして紹介されており、サービスの既定のCORSオリジンにこのサイトが含まれています。"
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "ローカルAIと制約",
        "content": [
          "**言語・音声モデルはローカルのサイドカーで動き、画像生成は既定でローカルのランタイムを使います。** サービスのガイドには、別リポジトリでビルドされるllama.cppとwhisper.cppのサイドカーと、auto・cpu・CUDAを選ぶAIRUNNER_LLAMA_BACKEND設定が記載されています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "言語モデル",
            "プロジェクトの説明": "llama.cppサイドカー、バックエンドはauto・cpu・cuda-sm120a",
            "制約": "GPUレイヤーには検証済みのCUDAプロファイルが必要"
          },
          {
            "項目": "音声",
            "プロジェクトの説明": "音声認識はwhisper.cpp、Linux版の音声合成はeSpeak経由",
            "制約": "OpenVoiceとMeloはLinux版から見送り"
          },
          {
            "項目": "画像生成",
            "プロジェクトの説明": "MCPの既定はZ-Image Turbo、ローカルプロバイダーにAPIキーは不要",
            "制約": "クラウドのMuseにはMODEL_API_KEYが必要"
          },
          {
            "項目": "リリースの状況",
            "プロジェクトの説明": "サービスのガイド：凍結PostgreSQL、最終成果物、モデルの受け入れは進行中",
            "制約": "受け入れは未完了"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**ローカルプロバイダーはプロンプトをホスト上に留め、クラウド画像プロバイダーはMetaへ送ります。** PromptQuorumはネットワーク通信を調べておらず、airunner.artはタイトルと説明しか読めませんでした。"
        ],
        "items": [
          "画像プロバイダーのガイドによると、ローカルプロバイダーは生成にネットワーク通信を行わず、Museを明示したリクエストはプロンプトをMetaへ送り、ローカルで再試行されることはありません。",
          "ヘッドレスサービスは既定でループバックにバインドし、他のアドレスにはAIRUNNER_API_KEYが必要です。--insecure-no-authオプションはネットワーク上で使うべきではありません。",
          "アプリケーションのコンテンツモデレーションは既定で無効で、AIRUNNER_CONTENT_POLICY_MODE=enforceで有効になります。",
          "リポジトリにある、効力を持たない旨が記されたプライバシーポリシーの草案には、モデルのダウンロードがHugging Faceに接続すると書かれています。",
          "capsize.onlineのプライバシーポリシーはそのウェブサイトのみが対象で、国名の記載はありません。保守者はCapsize LLCと記載されています。",
          "airunner.artはクライアント側で描画されます。PromptQuorumはタイトルと説明のみを読み、プライバシーのページは見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runnerと代替ツールの比較",
        "content": [
          "ディレクトリには次のローカル提供ツールも掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "AI Runner",
            "こんなときに": "自分のアプリに言語・音声・画像モデルを提供するヘッドレスエンジンがほしいとき",
            "価格": "無料"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "こんなときに": "モデルライブラリ付きの最も手軽なローカル言語モデルサーバーがほしいとき",
            "価格": "無料"
          },
          {
            "ツール": "[LocalAI](/ja/power-local-llm/localai-explained)",
            "こんなときに": "複数バックエンド上のOpenAI互換APIがほしいとき",
            "価格": "無料"
          },
          {
            "ツール": "[InvokeAI](/ja/power-local-llm/invokeai-review)",
            "こんなときに": "画像生成の本格的なインターフェースがほしいとき",
            "価格": "無料、有料のホスト版プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AI Runnerにはまだデスクトップアプリがありますか？",
            "a": "いいえ。READMEによると、Qtデスクトップアプリと有料のデスクトップストアは廃止され、リポジトリはヘッドレスサービスです。ブラウザ用アートスタジオはairunner.artで提供されています。"
          },
          {
            "q": "AI Runnerは無料ですか？",
            "a": "はい。リポジトリは2026年11月28日からApache-2.0で、READMEに有料プランの記載はありません。ライセンスの経緯によると、2026年の以前のリリースはGPL-3.0-onlyでした。"
          },
          {
            "q": "AI Runnerはどのプラットフォームに対応していますか？",
            "a": "リリースにはamd64 Linux用のDebianパッケージがあり、リポジトリにはDocker Composeファイルがあります。READMEによると、検証済みのハードウェアや言語の対応表は定義されていません。"
          },
          {
            "q": "AI Runnerはプロンプトをクラウドに送ることがありますか？",
            "a": "選んだ場合のみです。画像リクエストは既定でローカルプロバイダーを使い、Museを明示したリクエストはAPIキー付きでMetaのクラウドAPIに送られます（画像プロバイダーのガイドによる）。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "AI Runnerは、ローカルの言語・音声・画像モデルをHTTP API経由で自分のアプリに提供する、無料のApache-2.0エンジンを求める開発者やホームラボ利用者に向いています。",
          "注意点：ヘッドレスで保守されているデスクトップ画面がなく、検証済みのハードウェア対応表もなく、サービスのガイドは受け入れ作業が進行中としており、PromptQuorumは試していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — READMEとライセンス。",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — リリースv6.1.29。",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — 導入、バックエンド、状況。",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — ライセンスの変更。",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — ローカルとクラウドの画像プロバイダー。",
          "[Capsize privacy policy](https://capsize.online/privacy) — サイトのポリシー、国名の記載なし。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル実行・提供ツール比較](/ja/power-local-llm/local-llm-run-serve-compared) — 推論エンジンとランタイムを並べて比較。",
          "[ローカルAIアプリのディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-zh.webp",
    "title": "AI Runner 评测：在本地运行语言、语音和图像模型的无界面 AI 引擎",
    "seoTitle": "AI Runner 评测：带 HTTP API 的本地 AI 引擎，Apache-2.0，免费",
    "intro": "AI Runner 是一个免费的无界面服务，在你自己的机器上运行语言、语音和图像模型，并通过 HTTP 和 WebSocket API 提供。原来的 Qt 桌面界面已停用。本评测涵盖安装方式、本地 AI、云端选项和限制。",
    "metaDescription": "AI Runner 是 Apache-2.0 的无界面服务，用于本地语言、语音和图像模型，提供 HTTP API 和 Linux 的 Debian 包。免费。已核对来源，未做实际测试。",
    "twitterDescription": "AI Runner 评测：免费的 Apache-2.0 本地 AI 引擎，提供 HTTP API、Docker 镜像和 Linux 安装包。已核对来源，未做实际测试。",
    "audience": "想要一个自托管引擎，为自己的应用提供本地语言、语音和图像模型的开发者和家庭实验室用户，并想了解它的要求以及它能向云端发送什么。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "ai runner 评测",
      "airunner 本地 ai 引擎",
      "自托管 ai api",
      "本地图像生成 api",
      "ai runner 无界面"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner 是一个免费的无界面服务，在本地运行语言、语音和图像模型，并通过 HTTP 和 WebSocket API 提供。** 它采用 Apache-2.0 许可，由 Capsize LLC 维护，Qt 桌面界面已停用。本评测依据代码仓库、发布说明和项目网站，没有做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "AI Runner 的一切都在我自己的机器上运行吗？",
        "answer": "据代码仓库，使用本地提供方时是的：语言、语音和图像生成通过本地运行时完成，使用本地提供方的图像请求不会发起网络调用。可选的云端图像提供方会把提示词发送给 Meta，每次请求时选择。",
        "bullets": [
          "Apache-2.0 许可（自 2026 年 11 月 28 日起）；免费；由 Capsize LLC 维护。",
          "安装方式：amd64 Linux 的 Debian 包、Docker 镜像，或从源码用 uv 安装 Python 3.13.3 以上版本。",
          "已读取的最新 GitHub 版本：v6.1.29，发布于 2026 年 12 月 18 日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 AI Runner",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "本地 AI 与限制",
        "anchor": "local-ai-and-limits"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
            "text": "AI Runner 是一个免费的 Apache-2.0 无界面服务，在 HTTP 和 WebSocket API 背后运行本地语言、语音和图像模型。"
          },
          {
            "type": "plain-terms",
            "text": "你启动守护进程，其他应用调用它的 API，模型通过 llama.cpp 和 whisper.cpp 边车等本地运行时运行。airunner.art 上的浏览器艺术工作室可以与本地引擎通信。"
          }
        ],
        "items": [
          "许可证：自 2026 年 11 月 28 日起为 Apache-2.0；2026 年 9 月至 11 月为 GPL-3.0-only；更早有 MIT 和 Apache-2.0 时期。",
          "Qt 桌面界面和付费桌面商店已停用，仓库只包含无界面服务。",
          "API 默认绑定回环地址；绑定其他地址需要 API 密钥。",
          "图像提供方按请求选择：本地（默认）或云端提供方 Muse，后者会把提示词发送给 Meta。",
          "已读取的最新 GitHub 版本：v6.1.29，发布于 2026 年 12 月 18 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 AI Runner",
        "content": [
          "**可从 GitHub Releases 安装 Debian 包、运行 Docker 镜像，或用 uv 从源码安装。** 仓库没有定义经过验证的硬件矩阵，README 称要求因工作负载而异。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "项目网站（浏览器艺术工作室）",
            "链接": "[airunner.art](https://airunner.art)"
          },
          {
            "项目": "源代码",
            "链接": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "项目": "发布版本",
            "链接": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "项目": "服务指南",
            "链接": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "项目": "许可证沿革",
            "链接": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "项目": "MCP 图像生成指南",
            "链接": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "发布版 compose 文件运行镜像 ghcr.io/capsize-games/airunner/airunner:linux-headless，并绑定 127.0.0.1:8080。软件包元数据要求 Python 3.13.3 或更高版本，Linux 的 CUDA 配置固定了 CUDA 12.9 的 PyTorch 组合。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "AI Runner"
        ],
        "rows": [
          {
            "项目": "版本",
            "AI Runner": "v6.1.29"
          },
          {
            "项目": "发布日期",
            "AI Runner": "2026 年 12 月 18 日"
          },
          {
            "项目": "master 最近提交",
            "AI Runner": "2026 年 12 月 18 日"
          },
          {
            "项目": "许可证",
            "AI Runner": "Apache-2.0（自 2026 年 11 月 28 日起）"
          },
          {
            "项目": "平台",
            "AI Runner": "Linux（amd64 .deb）、Docker"
          },
          {
            "项目": "价格",
            "AI Runner": "免费"
          },
          {
            "项目": "技术栈",
            "AI Runner": "Python 3.13、FastAPI、llama.cpp、whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "AI Runner 的功能",
        "content": [
          "**AI Runner 为其他应用提供模型工作进程、运行时编排、持久化以及 HTTP 和 WebSocket API。** 据 README，仓库只包含无界面服务，Qt 桌面应用已停用。",
          "软件包的可选组件涵盖原生语言模型、原生语音识别、Python 图像生成和语音合成。可选的 stdio MCP 服务器 airunner-mcp 让 MCP 客户端向守护进程请求图像生成。",
          "项目网站 airunner.art 介绍为无需账号的免费浏览器画布和艺术工作室，可对接你本地的 AI Runner 引擎；服务的默认 CORS 来源包含该网站。"
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "本地 AI 与限制",
        "content": [
          "**语言和语音模型通过本地边车运行，图像生成默认使用本地运行时。** 服务指南列出了在另一个仓库构建的 llama.cpp 和 whisper.cpp 边车，以及可选 auto、cpu 或 CUDA 的 AIRUNNER_LLAMA_BACKEND 设置。"
        ],
        "columns": [
          "项目",
          "项目的说法",
          "限制"
        ],
        "rows": [
          {
            "项目": "语言模型",
            "项目的说法": "llama.cpp 边车；后端为 auto、cpu 或 cuda-sm120a",
            "限制": "GPU 层需要经过验证的 CUDA 配置"
          },
          {
            "项目": "语音",
            "项目的说法": "语音识别用 whisper.cpp；Linux 版语音合成走 eSpeak 路径",
            "限制": "OpenVoice 和 Melo 暂不进入 Linux 版"
          },
          {
            "项目": "图像生成",
            "项目的说法": "MCP 默认为 Z-Image Turbo；本地提供方无需 API 密钥",
            "限制": "云端提供方 Muse 需要 MODEL_API_KEY"
          },
          {
            "项目": "发布状态",
            "项目的说法": "服务指南：冻结的 PostgreSQL、最终制品和模型验收仍在进行",
            "限制": "验收尚未完成"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**本地提供方把提示词留在主机上，云端图像提供方则把它们发送给 Meta。** PromptQuorum 没有检查网络流量，对 airunner.art 只读到了标题和描述。"
        ],
        "items": [
          "图像提供方指南称，本地提供方生成时不发起网络调用，明确指定 Muse 的请求会把提示词发送给 Meta，且绝不会改在本地重试。",
          "无界面服务默认绑定回环地址；其他地址需要 AIRUNNER_API_KEY，--insecure-no-auth 选项不应在联网环境中使用。",
          "应用的内容审核默认关闭，设置 AIRUNNER_CONTENT_POLICY_MODE=enforce 后启用。",
          "仓库中标明尚未生效的隐私政策草稿称，模型下载会连接 Hugging Face。",
          "capsize.online 的隐私政策只涵盖该网站，没有提到任何国家；维护方列为 Capsize LLC。",
          "airunner.art 在客户端渲染；PromptQuorum 只读到其标题和描述，没有找到隐私页面。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner 与替代方案",
        "content": [
          "目录中还有这些本地模型服务工具。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "AI Runner",
            "适合在以下情况选择": "你想要一个无界面引擎，为自己的应用提供语言、语音和图像模型",
            "价格": "免费"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "适合在以下情况选择": "你想要带模型库、最简单的本地语言模型服务器",
            "价格": "免费"
          },
          {
            "工具": "[LocalAI](/zh/power-local-llm/localai-explained)",
            "适合在以下情况选择": "你想要覆盖多个后端的 OpenAI 兼容 API",
            "价格": "免费"
          },
          {
            "工具": "[InvokeAI](/zh/power-local-llm/invokeai-review)",
            "适合在以下情况选择": "你想要完整的图像生成界面",
            "价格": "免费；付费托管方案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AI Runner 还有桌面应用吗？",
            "a": "没有。README 称 Qt 桌面应用和付费桌面商店已停用，仓库就是无界面服务。浏览器艺术工作室在 airunner.art 提供。"
          },
          {
            "q": "AI Runner 免费吗？",
            "a": "免费。仓库自 2026 年 11 月 28 日起采用 Apache-2.0，README 没有列出付费层级。据许可证沿革，2026 年更早的版本采用 GPL-3.0-only。"
          },
          {
            "q": "AI Runner 支持哪些平台？",
            "a": "发布版提供 amd64 Linux 的 Debian 包，仓库提供 Docker Compose 文件。README 称没有定义经过验证的硬件或语言支持矩阵。"
          },
          {
            "q": "AI Runner 会把我的提示词发送到云端吗？",
            "a": "只有你选择时才会。图像请求默认使用本地提供方，明确指定 Muse 的请求会带着 API 密钥发送到 Meta 的云端 API（据图像提供方指南）。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "AI Runner 适合想要免费的 Apache-2.0 引擎、通过 HTTP API 为自己的应用提供本地语言、语音和图像模型的开发者和家庭实验室用户。",
          "需要注意：它是没有维护桌面界面的无界面服务，没有经过验证的硬件矩阵，服务指南称验收工作仍在进行，PromptQuorum 没有测试过它。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README 与许可证。",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — 发布版 v6.1.29。",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — 安装、后端与状态。",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — 许可证变更。",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — 本地与云端图像提供方。",
          "[Capsize privacy policy](https://capsize.online/privacy) — 网站政策，未提及国家。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地运行与服务工具对比](/zh/power-local-llm/local-llm-run-serve-compared) — 推理引擎和运行时并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-pt.webp",
    "title": "Análise do AI Runner: motor de IA local sem interface para modelos de linguagem, voz e imagem",
    "seoTitle": "Análise do AI Runner: motor de IA local com API HTTP, Apache-2.0, grátis",
    "intro": "O AI Runner é um serviço gratuito sem interface que executa modelos de linguagem, voz e imagem no seu próprio computador e os expõe por uma API HTTP e WebSocket. A antiga interface de desktop Qt foi aposentada. A análise cobre formas de instalação, IA local, opções na nuvem e limites.",
    "metaDescription": "O AI Runner é um serviço Apache-2.0 sem interface para modelos locais de linguagem, voz e imagem, com API HTTP e pacote Debian para Linux. Grátis. Fontes conferidas, sem teste prático.",
    "twitterDescription": "Análise do AI Runner: motor de IA local gratuito Apache-2.0 com API HTTP, imagem Docker e pacote para Linux. Fontes conferidas, sem teste prático.",
    "audience": "Desenvolvedores e usuários de home lab que querem um motor autohospedado que sirva modelos locais de linguagem, voz e imagem aos seus próprios aplicativos e saber o que ele exige e o que pode enviar para a nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "análise ai runner",
      "airunner motor de ia local",
      "api de ia autohospedada",
      "api de geração de imagens local",
      "ai runner sem interface"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AI Runner é um serviço gratuito sem interface que executa modelos de linguagem, voz e imagem localmente e os expõe por uma API HTTP e WebSocket.** Ele tem licença Apache-2.0, é mantido pela Capsize LLC e a interface de desktop Qt foi aposentada. A análise se baseia no repositório, nas notas de versão e no site do projeto, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O AI Runner roda tudo no meu próprio computador?",
        "answer": "Segundo o repositório, sim, se você usar o provedor local: linguagem, voz e geração de imagens passam por ambientes de execução locais, e as solicitações de imagem com o provedor local não fazem chamada de rede. Um provedor de arte na nuvem opcional envia o prompt à Meta, e a escolha é feita a cada solicitação.",
        "bullets": [
          "Licença Apache-2.0 desde 28 de novembro de 2026; grátis; mantido pela Capsize LLC.",
          "Formas de instalação: pacote Debian para Linux amd64, imagem Docker ou Python 3.13.3+ com uv a partir do código-fonte.",
          "Última versão do GitHub lida: v6.1.29, publicada em 18 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o AI Runner",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "IA local e limites",
        "anchor": "local-ai-and-limits"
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
        "label": "FAQ",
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
            "text": "O AI Runner é um serviço gratuito Apache-2.0 sem interface que executa modelos locais de linguagem, voz e imagem por trás de uma API HTTP e WebSocket."
          },
          {
            "type": "plain-terms",
            "text": "Você inicia o daemon, outros aplicativos chamam a API dele e os modelos rodam por ambientes locais, como os sidecars do llama.cpp e do whisper.cpp. Um estúdio de arte no navegador, em airunner.art, pode conversar com um motor local."
          }
        ],
        "items": [
          "Licença: Apache-2.0 desde 28 de novembro de 2026; GPL-3.0-only de setembro a novembro de 2026; antes, períodos com MIT e Apache-2.0.",
          "A interface de desktop Qt e a loja paga do desktop foram aposentadas; o repositório é só o serviço sem interface.",
          "A API se vincula por padrão ao loopback; outro endereço exige uma chave de API.",
          "O provedor de arte é escolhido a cada solicitação: local (padrão) ou o provedor na nuvem Muse, que envia o prompt à Meta.",
          "Última versão do GitHub lida: v6.1.29, publicada em 18 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o AI Runner",
        "content": [
          "**Instale o pacote Debian pelo GitHub Releases, execute a imagem Docker ou instale a partir do código-fonte com uv.** O repositório não define uma matriz de hardware validada, e o README diz que os requisitos variam conforme a carga de trabalho."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site do projeto (estúdio de arte no navegador)",
            "Link": "[airunner.art](https://airunner.art)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "Item": "Versões",
            "Link": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "Item": "Guia de serviços",
            "Link": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "Item": "Histórico de licenças",
            "Link": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "Item": "Guia de geração de imagens via MCP",
            "Link": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "O arquivo compose da versão executa a imagem ghcr.io/capsize-games/airunner/airunner:linux-headless e se vincula a 127.0.0.1:8080. Os metadados do pacote exigem Python 3.13.3 ou posterior, e o perfil CUDA do Linux fixa uma pilha PyTorch com CUDA 12.9."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "AI Runner"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "AI Runner": "v6.1.29"
          },
          {
            "Atributo": "Publicada",
            "AI Runner": "18 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na master",
            "AI Runner": "18 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "AI Runner": "Apache-2.0 (desde 28 de novembro de 2026)"
          },
          {
            "Atributo": "Plataforma",
            "AI Runner": "Linux (.deb amd64), Docker"
          },
          {
            "Atributo": "Preço",
            "AI Runner": "Grátis"
          },
          {
            "Atributo": "Feito com",
            "AI Runner": "Python 3.13, FastAPI, llama.cpp, whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "O que o AI Runner faz",
        "content": [
          "**O AI Runner oferece workers de modelos, orquestração de execução, persistência e APIs HTTP e WebSocket para outros aplicativos.** Segundo o README, o repositório contém só o serviço sem interface, e o aplicativo de desktop Qt foi aposentado.",
          "Os extras do pacote cobrem modelos de linguagem nativos, reconhecimento de voz nativo, geração de imagens em Python e síntese de voz. Um servidor MCP opcional via stdio, airunner-mcp, permite que clientes MCP peçam geração de imagens ao daemon.",
          "O site airunner.art descreve uma tela e um estúdio de arte gratuitos no navegador, sem conta, que funcionam com o seu motor AI Runner local, e as origens CORS padrão do serviço incluem esse site."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "IA local e limites",
        "content": [
          "**Os modelos de linguagem e de voz rodam por sidecars locais, e a geração de imagens usa por padrão um ambiente local.** O guia de serviços cita sidecars do llama.cpp e do whisper.cpp compilados em outro repositório e uma configuração AIRUNNER_LLAMA_BACKEND com auto, cpu ou CUDA."
        ],
        "columns": [
          "Item",
          "O que o projeto diz",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos de linguagem",
            "O que o projeto diz": "Sidecar llama.cpp; backend auto, cpu ou cuda-sm120a",
            "Limite": "Camadas na GPU exigem um perfil CUDA verificado"
          },
          {
            "Item": "Voz",
            "O que o projeto diz": "whisper.cpp para reconhecimento de voz; caminho eSpeak para síntese na versão Linux",
            "Limite": "OpenVoice e Melo adiados na versão Linux"
          },
          {
            "Item": "Geração de imagens",
            "O que o projeto diz": "Z-Image Turbo é o padrão do MCP; o provedor local não precisa de chave de API",
            "Limite": "O provedor na nuvem Muse precisa de MODEL_API_KEY"
          },
          {
            "Item": "Situação da versão",
            "O que o projeto diz": "Guia de serviços: PostgreSQL congelado, artefato final e aceitação de modelos em andamento",
            "Limite": "Aceitação não concluída"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O provedor local mantém os prompts no host, enquanto o provedor de arte na nuvem os envia à Meta.** A PromptQuorum não inspecionou o tráfego de rede e só conseguiu ler o título e a descrição das páginas de airunner.art."
        ],
        "items": [
          "O guia de provedores de arte diz que o provedor local não faz chamada de rede para gerar e que uma solicitação explícita ao Muse envia o prompt à Meta e nunca é repetida localmente.",
          "O serviço sem interface se vincula por padrão ao loopback; outro endereço exige AIRUNNER_API_KEY, e a opção --insecure-no-auth não deve ser usada em rede.",
          "A moderação de conteúdo do aplicativo vem desativada por padrão e é ativada com AIRUNNER_CONTENT_POLICY_MODE=enforce.",
          "O rascunho de política de privacidade do repositório, marcado como não vigente, diz que os downloads de modelos se conectam ao Hugging Face.",
          "A política de privacidade de capsize.online cobre só esse site e não cita nenhum país; o mantenedor aparece como Capsize LLC.",
          "airunner.art é renderizado no cliente; a PromptQuorum leu só o título e a descrição e não encontrou ali uma página de privacidade."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner frente às alternativas",
        "content": [
          "Estas ferramentas locais de serviço de modelos também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "AI Runner",
            "Escolha se": "Você quer um motor sem interface que sirva modelos de linguagem, voz e imagem aos seus próprios aplicativos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Escolha se": "Você quer o servidor local de modelos de linguagem mais simples, com biblioteca de modelos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LocalAI](/pt/power-local-llm/localai-explained)",
            "Escolha se": "Você quer uma API compatível com a OpenAI sobre vários backends",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[InvokeAI](/pt/power-local-llm/invokeai-review)",
            "Escolha se": "Você quer uma interface completa para geração de imagens",
            "Preço": "Grátis; planos hospedados pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AI Runner ainda tem um aplicativo de desktop?",
            "a": "Não. O README diz que o aplicativo de desktop Qt e a loja paga do desktop foram aposentados, e que o repositório é o serviço sem interface. Um estúdio de arte no navegador é oferecido em airunner.art."
          },
          {
            "q": "O AI Runner é grátis?",
            "a": "Sim. O repositório tem licença Apache-2.0 desde 28 de novembro de 2026 e o README não lista nenhum nível pago. As versões anteriores de 2026 estavam sob GPL-3.0-only, segundo o histórico de licenças."
          },
          {
            "q": "Quais plataformas o AI Runner suporta?",
            "a": "As versões trazem um pacote Debian para Linux amd64 e o repositório oferece arquivos Docker Compose. O README diz que não define uma matriz validada de hardware ou de idiomas."
          },
          {
            "q": "O AI Runner pode enviar meus prompts para a nuvem?",
            "a": "Só se você escolher. As solicitações de imagem usam por padrão o provedor local, e uma solicitação explícita ao Muse vai para a API na nuvem da Meta com uma chave de API, segundo o guia de provedores de arte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O AI Runner serve a desenvolvedores e usuários de home lab que querem um motor gratuito Apache-2.0 que sirva modelos locais de linguagem, voz e imagem aos seus aplicativos por uma API HTTP.",
          "As ressalvas: é um serviço sem interface e sem interface de desktop mantida, não há matriz de hardware validada, o guia de serviços diz que o trabalho de aceitação ainda está em andamento e a PromptQuorum não o testou."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README e licença.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — versão v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — instalação, backends e situação.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — mudanças de licença.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — provedores de arte local e na nuvem.",
          "[Capsize privacy policy](https://capsize.online/privacy) — política do site, nenhum país citado."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Ferramentas locais para executar e servir modelos comparadas](/pt/power-local-llm/local-llm-run-serve-compared) — motores de inferência e ambientes de execução lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-ar.webp",
    "title": "مراجعة AI Runner: محرك ذكاء اصطناعي محلي بلا واجهة لنماذج اللغة والصوت والصور",
    "seoTitle": "مراجعة AI Runner: محرك ذكاء اصطناعي محلي بواجهة HTTP، Apache-2.0، مجاني",
    "intro": "AI Runner خدمة مجانية بلا واجهة تشغّل نماذج اللغة والصوت والصور على جهازك وتتيحها عبر واجهة برمجية HTTP وWebSocket. وقد أُوقفت واجهة سطح المكتب القديمة المبنية بـ Qt. تتناول هذه المراجعة طرق التثبيت والذكاء الاصطناعي المحلي وخيارات السحابة والحدود.",
    "metaDescription": "AI Runner خدمة بترخيص Apache-2.0 بلا واجهة لنماذج اللغة والصوت والصور المحلية، مع واجهة HTTP وحزمة Debian للينكس. مجاني. تم التحقق من المصادر دون اختبار عملي.",
    "twitterDescription": "مراجعة AI Runner: محرك ذكاء اصطناعي محلي مجاني بترخيص Apache-2.0 مع واجهة HTTP وصورة Docker وحزمة لينكس. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "المطورون ومستخدمو المختبرات المنزلية الذين يريدون محركًا مستضافًا ذاتيًا يقدّم نماذج اللغة والصوت والصور المحلية لتطبيقاتهم، ويريدون معرفة ما يتطلبه وما يمكنه إرساله إلى السحابة.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "مراجعة ai runner",
      "airunner محرك ذكاء اصطناعي محلي",
      "واجهة ذكاء اصطناعي مستضافة ذاتيًا",
      "واجهة توليد الصور محليًا",
      "ai runner بلا واجهة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner خدمة مجانية بلا واجهة تشغّل نماذج اللغة والصوت والصور محليًا وتتيحها عبر واجهة برمجية HTTP وWebSocket.** ترخيصها Apache-2.0 وتتولى صيانتها Capsize LLC، وقد أُوقفت واجهة سطح المكتب Qt. تستند هذه المراجعة إلى المستودع وملاحظات الإصدار وموقع المشروع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل AI Runner كل شيء على جهازي؟",
        "answer": "بحسب المستودع، نعم عند استخدام المزوّد المحلي: تعمل نماذج اللغة والصوت وتوليد الصور عبر بيئات تشغيل محلية، ولا تُجري طلبات الصور بالمزوّد المحلي أي اتصال بالشبكة. أما مزوّد الصور السحابي الاختياري فيرسل الموجّه إلى Meta، ويُختار في كل طلب.",
        "bullets": [
          "ترخيص Apache-2.0 منذ 28 نوفمبر 2026؛ مجاني؛ تصونه Capsize LLC.",
          "طرق التثبيت: حزمة Debian للينكس amd64، أو صورة Docker، أو Python 3.13.3+ مع uv من الشيفرة المصدرية.",
          "آخر إصدار على GitHub تمت قراءته: v6.1.29، نُشر في 18 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على AI Runner",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "الذكاء الاصطناعي المحلي والحدود",
        "anchor": "local-ai-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "AI Runner خدمة مجانية بترخيص Apache-2.0 وبلا واجهة، تشغّل نماذج اللغة والصوت والصور المحلية خلف واجهة HTTP وWebSocket."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل الخدمة الخلفية فتستدعي التطبيقات الأخرى واجهتها البرمجية، وتعمل النماذج عبر بيئات تشغيل محلية مثل مرافقات llama.cpp وwhisper.cpp. ويمكن لاستوديو الفن في المتصفح على airunner.art التخاطب مع محرك محلي."
          }
        ],
        "items": [
          "الترخيص: Apache-2.0 منذ 28 نوفمبر 2026؛ GPL-3.0-only من سبتمبر إلى نوفمبر 2026؛ وقبلها فترات بترخيصي MIT وApache-2.0.",
          "أُوقفت واجهة سطح المكتب Qt ومتجر سطح المكتب المدفوع، والمستودع هو الخدمة بلا واجهة فقط.",
          "ترتبط الواجهة البرمجية افتراضيًا بعنوان loopback، ويتطلب الارتباط بعنوان آخر مفتاح API.",
          "يُختار مزوّد الصور في كل طلب: محلي (الافتراضي) أو المزوّد السحابي Muse الذي يرسل الموجّه إلى Meta.",
          "آخر إصدار على GitHub تمت قراءته: v6.1.29، نُشر في 18 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على AI Runner",
        "content": [
          "**ثبّت حزمة Debian من GitHub Releases، أو شغّل صورة Docker، أو ثبّت من الشيفرة المصدرية باستخدام uv.** لا يحدد المستودع مصفوفة عتاد موثّقة، ويذكر README أن المتطلبات تختلف بحسب حمل العمل."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "موقع المشروع (استوديو الفن في المتصفح)",
            "الرابط": "[airunner.art](https://airunner.art)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "البند": "دليل الخدمات",
            "الرابط": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "البند": "تاريخ التراخيص",
            "الرابط": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "البند": "دليل توليد الصور عبر MCP",
            "الرابط": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "يشغّل ملف compose الخاص بالإصدار الصورة ghcr.io/capsize-games/airunner/airunner:linux-headless ويرتبط بـ 127.0.0.1:8080. وتتطلب بيانات الحزمة Python 3.13.3 أو أحدث، ويثبّت ملف CUDA الخاص بلينكس حزمة PyTorch مع CUDA 12.9."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "AI Runner"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "AI Runner": "v6.1.29"
          },
          {
            "البند": "تاريخ النشر",
            "AI Runner": "18 ديسمبر 2026"
          },
          {
            "البند": "آخر إيداع على master",
            "AI Runner": "18 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "AI Runner": "Apache-2.0 (منذ 28 نوفمبر 2026)"
          },
          {
            "البند": "المنصة",
            "AI Runner": "لينكس (حزمة .deb لـ amd64)، وDocker"
          },
          {
            "البند": "السعر",
            "AI Runner": "مجاني"
          },
          {
            "البند": "مبني بـ",
            "AI Runner": "Python 3.13 وFastAPI وllama.cpp وwhisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "ما الذي يفعله AI Runner",
        "content": [
          "**يوفر AI Runner عمّال نماذج وتنسيقًا لبيئة التشغيل وتخزينًا دائمًا وواجهات HTTP وWebSocket لتطبيقات أخرى.** بحسب README، يحتوي المستودع على الخدمة بلا واجهة فقط، وقد أُوقف تطبيق سطح المكتب Qt.",
          "تغطي إضافات الحزمة نماذج اللغة الأصلية والتعرف الأصلي على الكلام وتوليد الصور بـ Python وتحويل النص إلى كلام. ويتيح خادم MCP اختياري عبر stdio باسم airunner-mcp لعملاء MCP طلب توليد الصور من الخدمة الخلفية.",
          "يصف موقع المشروع airunner.art لوحة واستوديو فن مجانيين في المتصفح بلا حساب يعملان مع محرك AI Runner المحلي لديك، وتتضمن أصول CORS الافتراضية للخدمة هذا الموقع."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "الذكاء الاصطناعي المحلي والحدود",
        "content": [
          "**تعمل نماذج اللغة والصوت عبر مرافقات محلية، ويستخدم توليد الصور افتراضيًا بيئة تشغيل محلية.** يذكر دليل الخدمات مرافقات llama.cpp وwhisper.cpp المبنية في مستودع منفصل وإعداد AIRUNNER_LLAMA_BACKEND بقيم auto أو cpu أو CUDA."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "نماذج اللغة",
            "ما يقوله المشروع": "مرافق llama.cpp؛ الواجهة الخلفية auto أو cpu أو cuda-sm120a",
            "الحد": "طبقات GPU تتطلب ملف CUDA تم التحقق منه"
          },
          {
            "البند": "الصوت",
            "ما يقوله المشروع": "whisper.cpp للتعرف على الكلام؛ مسار eSpeak لتحويل النص إلى كلام في إصدار لينكس",
            "الحد": "تأجيل OpenVoice وMelo من إصدار لينكس"
          },
          {
            "البند": "توليد الصور",
            "ما يقوله المشروع": "Z-Image Turbo هو الافتراضي في MCP؛ المزوّد المحلي لا يحتاج مفتاح API",
            "الحد": "المزوّد السحابي Muse يحتاج MODEL_API_KEY"
          },
          {
            "البند": "حالة الإصدار",
            "ما يقوله المشروع": "دليل الخدمات: PostgreSQL المجمّد والقطعة النهائية وقبول النماذج قيد التنفيذ",
            "الحد": "القبول غير مكتمل"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يُبقي المزوّد المحلي الموجّهات على المضيف، بينما يرسلها مزوّد الصور السحابي إلى Meta.** لم تفحص PromptQuorum حركة الشبكة، ولم تتمكن من قراءة صفحات airunner.art إلا حتى العنوان والوصف."
        ],
        "items": [
          "يذكر دليل مزوّدي الفن أن المزوّد المحلي لا يجري اتصالًا بالشبكة عند التوليد، وأن طلب Muse الصريح يرسل الموجّه إلى Meta ولا يُعاد محليًا أبدًا.",
          "ترتبط الخدمة بلا واجهة افتراضيًا بعنوان loopback؛ ويتطلب أي عنوان آخر AIRUNNER_API_KEY، ولا ينبغي استخدام الخيار --insecure-no-auth على شبكة.",
          "تعديل المحتوى في التطبيق معطّل افتراضيًا ويُفعَّل بالضبط AIRUNNER_CONTENT_POLICY_MODE=enforce.",
          "تذكر مسودة سياسة الخصوصية في المستودع، وهي موسومة بأنها غير سارية، أن تنزيلات النماذج تتصل بـ Hugging Face.",
          "تغطي سياسة خصوصية capsize.online ذلك الموقع فقط ولا تذكر أي دولة؛ والجهة الصائنة مذكورة باسم Capsize LLC.",
          "يُعرض airunner.art من جهة العميل؛ لم تقرأ PromptQuorum إلا عنوانه ووصفه ولم تجد فيه صفحة خصوصية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner مقابل البدائل",
        "content": [
          "هذه الأدوات المحلية لتقديم النماذج موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "AI Runner",
            "اخترها إذا": "كنت تريد محركًا بلا واجهة يقدّم نماذج اللغة والصوت والصور لتطبيقاتك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "اخترها إذا": "كنت تريد أبسط خادم محلي لنماذج اللغة مع مكتبة نماذج",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LocalAI](/ar/power-local-llm/localai-explained)",
            "اخترها إذا": "كنت تريد واجهة متوافقة مع OpenAI فوق عدة واجهات خلفية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[InvokeAI](/ar/power-local-llm/invokeai-review)",
            "اخترها إذا": "كنت تريد واجهة كاملة لتوليد الصور",
            "السعر": "مجاني؛ خطط مستضافة مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ما زال لدى AI Runner تطبيق سطح مكتب؟",
            "a": "لا. يذكر README أن تطبيق سطح المكتب Qt ومتجر سطح المكتب المدفوع أُوقفا، وأن المستودع هو الخدمة بلا واجهة. ويُقدَّم استوديو فن في المتصفح على airunner.art."
          },
          {
            "q": "هل AI Runner مجاني؟",
            "a": "نعم. المستودع بترخيص Apache-2.0 منذ 28 نوفمبر 2026 ولا يذكر README أي مستوى مدفوع. وكانت إصدارات 2026 السابقة بترخيص GPL-3.0-only بحسب تاريخ التراخيص."
          },
          {
            "q": "ما المنصات التي يدعمها AI Runner؟",
            "a": "تتضمن الإصدارات حزمة Debian للينكس amd64، ويوفر المستودع ملفات Docker Compose. ويذكر README أنه لا يحدد مصفوفة عتاد أو لغات موثّقة."
          },
          {
            "q": "هل يستطيع AI Runner إرسال موجّهاتي إلى السحابة؟",
            "a": "فقط إذا اخترت ذلك. تستخدم طلبات الصور المزوّد المحلي افتراضيًا، ويذهب طلب Muse الصريح إلى واجهة Meta السحابية بمفتاح API بحسب دليل مزوّدي الفن."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب AI Runner المطورين ومستخدمي المختبرات المنزلية الذين يريدون محركًا مجانيًا بترخيص Apache-2.0 يقدّم نماذج اللغة والصوت والصور المحلية لتطبيقاتهم عبر واجهة HTTP.",
          "التحفظات: هو خدمة بلا واجهة ولا توجد واجهة سطح مكتب مصانة، ولا توجد مصفوفة عتاد موثّقة، ويذكر دليل الخدمات أن أعمال القبول ما زالت جارية، ولم تختبره PromptQuorum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README والترخيص.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — الإصدار v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — التثبيت والواجهات الخلفية والحالة.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — تغييرات الترخيص.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — مزوّدو الفن المحلي والسحابي.",
          "[Capsize privacy policy](https://capsize.online/privacy) — سياسة الموقع، لا دولة مذكورة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات التشغيل والتقديم المحلية](/ar/power-local-llm/local-llm-run-serve-compared) — محركات الاستدلال وبيئات التشغيل جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/airunner-review-hero-ko.webp",
    "title": "AI Runner 리뷰: 언어·음성·이미지 모델을 로컬에서 실행하는 헤드리스 AI 엔진",
    "seoTitle": "AI Runner 리뷰: HTTP API를 갖춘 로컬 AI 엔진, Apache-2.0, 무료",
    "intro": "AI Runner는 언어, 음성, 이미지 모델을 내 기기에서 실행하고 HTTP와 WebSocket API로 제공하는 무료 헤드리스 서비스입니다. 이전의 Qt 데스크톱 화면은 폐기되었습니다. 이 리뷰는 설치 방법, 로컬 AI, 클라우드 옵션, 한계를 다룹니다.",
    "metaDescription": "AI Runner는 로컬 언어·음성·이미지 모델용 Apache-2.0 헤드리스 서비스로, HTTP API와 Linux용 Debian 패키지를 제공합니다. 무료. 출처 확인, 직접 테스트 안 함.",
    "twitterDescription": "AI Runner 리뷰: HTTP API, Docker 이미지, Linux 패키지를 갖춘 무료 Apache-2.0 로컬 AI 엔진. 출처 확인, 직접 테스트 안 함.",
    "audience": "자신의 앱에 로컬 언어·음성·이미지 모델을 제공하는 셀프 호스팅 엔진을 찾으며, 필요한 조건과 클라우드로 보낼 수 있는 내용을 알고 싶은 개발자와 홈랩 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ai runner review",
    "targetKeywords": [
      "ai runner 리뷰",
      "airunner 로컬 ai 엔진",
      "셀프 호스팅 ai api",
      "로컬 이미지 생성 api",
      "ai runner 헤드리스"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AI Runner는 언어, 음성, 이미지 모델을 로컬에서 실행하고 HTTP와 WebSocket API로 제공하는 무료 헤드리스 서비스입니다.** 라이선스는 Apache-2.0이고 Capsize LLC가 유지 관리하며, Qt 데스크톱 화면은 폐기되었습니다. 이 리뷰는 저장소, 릴리스 노트, 프로젝트 사이트를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AI Runner는 모든 것을 내 기기에서 실행하나요?",
        "answer": "저장소에 따르면 로컬 제공자를 쓸 때는 그렇습니다. 언어, 음성, 이미지 생성은 로컬 런타임으로 실행되고, 로컬 제공자를 쓰는 이미지 요청은 네트워크 호출을 하지 않습니다. 선택형 클라우드 이미지 제공자는 프롬프트를 Meta로 보내며, 요청마다 선택합니다.",
        "bullets": [
          "Apache-2.0 라이선스(2026년 11월 28일부터), 무료, Capsize LLC가 유지 관리.",
          "설치 방법: amd64 Linux용 Debian 패키지, Docker 이미지, 또는 소스에서 Python 3.13.3 이상과 uv로 설치.",
          "확인한 최신 GitHub 릴리스: v6.1.29, 2026년 12월 18일 공개."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "AI Runner 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-ai-runner"
      },
      {
        "label": "로컬 AI와 한계",
        "anchor": "local-ai-and-limits"
      },
      {
        "label": "개인정보와 한계",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "AI Runner는 로컬 언어·음성·이미지 모델을 HTTP와 WebSocket API 뒤에서 실행하는 무료 Apache-2.0 헤드리스 서비스입니다."
          },
          {
            "type": "plain-terms",
            "text": "데몬을 실행하면 다른 애플리케이션이 API를 호출하고, 모델은 llama.cpp와 whisper.cpp 사이드카 같은 로컬 런타임으로 실행됩니다. airunner.art의 브라우저 아트 스튜디오는 로컬 엔진과 통신할 수 있습니다."
          }
        ],
        "items": [
          "라이선스: 2026년 11월 28일부터 Apache-2.0, 2026년 9월~11월에는 GPL-3.0-only, 그 이전에는 MIT와 Apache-2.0 시기.",
          "Qt 데스크톱 화면과 유료 데스크톱 스토어는 폐기되었고, 저장소는 헤드리스 서비스만 담고 있습니다.",
          "API는 기본적으로 루프백에 바인딩되며, 다른 주소에 바인딩하려면 API 키가 필요합니다.",
          "이미지 제공자는 요청마다 선택합니다. 로컬(기본값) 또는 프롬프트를 Meta로 보내는 클라우드 제공자 Muse입니다.",
          "확인한 최신 GitHub 릴리스: v6.1.29, 2026년 12월 18일 공개."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AI Runner 받기",
        "content": [
          "**GitHub Releases에서 Debian 패키지를 설치하거나, Docker 이미지를 실행하거나, uv로 소스에서 설치합니다.** 저장소에는 검증된 하드웨어 지원 표가 없으며 README는 요구 사항이 작업에 따라 다르다고 밝힙니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "프로젝트 사이트(브라우저 아트 스튜디오)",
            "링크": "[airunner.art](https://airunner.art)"
          },
          {
            "항목": "소스 코드",
            "링크": "[AI Runner on GitHub](https://github.com/Capsize-Games/airunner)"
          },
          {
            "항목": "릴리스",
            "링크": "[Releases](https://github.com/Capsize-Games/airunner/releases)"
          },
          {
            "항목": "서비스 가이드",
            "링크": "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md)"
          },
          {
            "항목": "라이선스 이력",
            "링크": "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md)"
          },
          {
            "항목": "MCP 이미지 생성 가이드",
            "링크": "[MCP image generation](https://github.com/Capsize-Games/airunner/blob/master/docs/mcp-image-generation.md)"
          }
        ],
        "note": "릴리스용 compose 파일은 ghcr.io/capsize-games/airunner/airunner:linux-headless 이미지를 실행하고 127.0.0.1:8080에 바인딩합니다. 패키지 메타데이터는 Python 3.13.3 이상을 요구하며, Linux CUDA 프로필은 CUDA 12.9 PyTorch 조합으로 고정됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "AI Runner"
        ],
        "rows": [
          {
            "항목": "버전",
            "AI Runner": "v6.1.29"
          },
          {
            "항목": "공개일",
            "AI Runner": "2026년 12월 18일"
          },
          {
            "항목": "master 마지막 커밋",
            "AI Runner": "2026년 12월 18일"
          },
          {
            "항목": "라이선스",
            "AI Runner": "Apache-2.0(2026년 11월 28일부터)"
          },
          {
            "항목": "플랫폼",
            "AI Runner": "Linux(amd64 .deb), Docker"
          },
          {
            "항목": "가격",
            "AI Runner": "무료"
          },
          {
            "항목": "개발 기술",
            "AI Runner": "Python 3.13, FastAPI, llama.cpp, whisper.cpp"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-ai-runner",
        "title": "AI Runner가 하는 일",
        "content": [
          "**AI Runner는 다른 애플리케이션을 위해 모델 워커, 런타임 오케스트레이션, 영속성, HTTP와 WebSocket API를 제공합니다.** README에 따르면 저장소에는 헤드리스 서비스만 있고 Qt 데스크톱 애플리케이션은 폐기되었습니다.",
          "패키지 extras는 네이티브 언어 모델, 네이티브 음성 인식, Python 이미지 생성, 음성 합성을 다룹니다. 선택형 stdio MCP 서버 airunner-mcp를 통해 MCP 클라이언트가 데몬에 이미지 생성을 요청할 수 있습니다.",
          "프로젝트 사이트 airunner.art는 로컬 AI Runner 엔진에 연결해 쓰는 계정 불필요의 무료 브라우저 캔버스 겸 아트 스튜디오로 소개되며, 서비스의 기본 CORS 출처에 이 사이트가 포함됩니다."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "로컬 AI와 한계",
        "content": [
          "**언어와 음성 모델은 로컬 사이드카로 실행되고, 이미지 생성은 기본적으로 로컬 런타임을 사용합니다.** 서비스 가이드에는 별도 저장소에서 빌드되는 llama.cpp와 whisper.cpp 사이드카, 그리고 auto, cpu, CUDA 중에서 고르는 AIRUNNER_LLAMA_BACKEND 설정이 나와 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "언어 모델",
            "프로젝트 설명": "llama.cpp 사이드카, 백엔드는 auto, cpu, cuda-sm120a",
            "한계": "GPU 레이어에는 검증된 CUDA 프로필이 필요"
          },
          {
            "항목": "음성",
            "프로젝트 설명": "음성 인식은 whisper.cpp, Linux 릴리스의 음성 합성은 eSpeak 경로",
            "한계": "OpenVoice와 Melo는 Linux 릴리스에서 보류"
          },
          {
            "항목": "이미지 생성",
            "프로젝트 설명": "MCP 기본값은 Z-Image Turbo, 로컬 제공자는 API 키 불필요",
            "한계": "클라우드 제공자 Muse는 MODEL_API_KEY 필요"
          },
          {
            "항목": "릴리스 상태",
            "프로젝트 설명": "서비스 가이드: 동결된 PostgreSQL, 최종 산출물, 모델 수용 작업이 진행 중",
            "한계": "수용 작업 미완료"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 제공자는 프롬프트를 호스트에 두고, 클라우드 이미지 제공자는 Meta로 보냅니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았고, airunner.art는 제목과 설명까지만 읽을 수 있었습니다."
        ],
        "items": [
          "이미지 제공자 가이드에 따르면 로컬 제공자는 생성 시 네트워크 호출을 하지 않으며, Muse를 명시한 요청은 프롬프트를 Meta로 보내고 로컬에서 재시도되지 않습니다.",
          "헤드리스 서비스는 기본적으로 루프백에 바인딩되며, 다른 주소에는 AIRUNNER_API_KEY가 필요합니다. --insecure-no-auth 옵션은 네트워크에서 쓰지 않아야 합니다.",
          "애플리케이션의 콘텐츠 검열은 기본적으로 꺼져 있으며 AIRUNNER_CONTENT_POLICY_MODE=enforce로 켭니다.",
          "저장소의 개인정보 처리방침 초안(효력 없음으로 표시됨)에는 모델 다운로드가 Hugging Face에 연결된다고 적혀 있습니다.",
          "capsize.online의 개인정보 처리방침은 해당 웹사이트만 다루며 국가를 밝히지 않습니다. 유지 관리 주체는 Capsize LLC로 표시됩니다.",
          "airunner.art는 클라이언트에서 렌더링됩니다. PromptQuorum은 제목과 설명만 읽었고 개인정보 페이지는 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AI Runner와 대안 비교",
        "content": [
          "디렉터리에는 다음 로컬 모델 서빙 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "AI Runner",
            "이럴 때 선택": "내 앱에 언어·음성·이미지 모델을 제공하는 헤드리스 엔진을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "이럴 때 선택": "모델 라이브러리가 있는 가장 간단한 로컬 언어 모델 서버를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[LocalAI](/ko/power-local-llm/localai-explained)",
            "이럴 때 선택": "여러 백엔드 위의 OpenAI 호환 API를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[InvokeAI](/ko/power-local-llm/invokeai-review)",
            "이럴 때 선택": "이미지 생성용 전체 인터페이스를 원할 때",
            "가격": "무료, 유료 호스팅 플랜 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AI Runner에는 아직 데스크톱 앱이 있나요?",
            "a": "아니요. README에 따르면 Qt 데스크톱 애플리케이션과 유료 데스크톱 스토어는 폐기되었고 저장소는 헤드리스 서비스입니다. 브라우저 아트 스튜디오는 airunner.art에서 제공됩니다."
          },
          {
            "q": "AI Runner는 무료인가요?",
            "a": "네. 저장소는 2026년 11월 28일부터 Apache-2.0이며 README에는 유료 등급이 나와 있지 않습니다. 라이선스 이력에 따르면 2026년의 이전 릴리스는 GPL-3.0-only였습니다."
          },
          {
            "q": "AI Runner는 어떤 플랫폼을 지원하나요?",
            "a": "릴리스에는 amd64 Linux용 Debian 패키지가 있고 저장소에는 Docker Compose 파일이 있습니다. README는 검증된 하드웨어나 언어 지원 표를 정의하지 않는다고 밝힙니다."
          },
          {
            "q": "AI Runner가 내 프롬프트를 클라우드로 보낼 수 있나요?",
            "a": "선택한 경우에만 그렇습니다. 이미지 요청은 기본적으로 로컬 제공자를 쓰고, Muse를 명시한 요청은 API 키와 함께 Meta의 클라우드 API로 갑니다(이미지 제공자 가이드 기준)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AI Runner는 로컬 언어·음성·이미지 모델을 HTTP API로 자신의 애플리케이션에 제공하는 무료 Apache-2.0 엔진을 원하는 개발자와 홈랩 사용자에게 맞습니다.",
          "유의할 점: 헤드리스 서비스이며 유지되는 데스크톱 화면이 없고, 검증된 하드웨어 표가 없으며, 서비스 가이드는 수용 작업이 진행 중이라고 밝히고, PromptQuorum은 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Capsize-Games/airunner) — README와 라이선스.",
          "[Releases](https://github.com/Capsize-Games/airunner/releases) — 릴리스 v6.1.29.",
          "[Services guide](https://github.com/Capsize-Games/airunner/blob/master/services/README.md) — 설치, 백엔드, 상태.",
          "[Licensing history](https://github.com/Capsize-Games/airunner/blob/master/RELICENSING.md) — 라이선스 변경.",
          "[Art providers](https://github.com/Capsize-Games/airunner/blob/master/docs/art-providers.md) — 로컬 및 클라우드 이미지 제공자.",
          "[Capsize privacy policy](https://capsize.online/privacy) — 사이트 방침, 국가 언급 없음."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 실행·서빙 도구 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 추론 엔진과 런타임을 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
