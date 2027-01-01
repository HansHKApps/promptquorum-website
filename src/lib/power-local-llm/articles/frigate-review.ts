// Frigate Review: local NVR with optional local LLM descriptions
// Slug: frigate-review
// Facts read 2026-12-18 from the repository and documentation. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-18).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-en.webp",
    "title": "Frigate Review: Search Your Camera Events in Plain Words",
    "seoTitle": "Frigate Review: Search Your Camera Events in Plain Words",
    "intro": "Frigate is a free, open-source network video recorder that detects objects in IP camera feeds on your own hardware. Its standout: you can search recorded events by describing what you look for, and a local language model can describe them in words.",
    "metaDescription": "Frigate review: free local NVR where you search camera events in plain words, with optional Ollama descriptions. Setup steps, hardware and mistakes.",
    "twitterDescription": "Frigate review: free local NVR where you search camera events in plain words, with optional Ollama descriptions. Setup steps, hardware and mistakes.",
    "audience": "Home users and self-hosters with IP cameras who want recording and detection without a cloud subscription.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate review",
      "frigate nvr",
      "frigate llm",
      "frigate ollama",
      "frigate semantic search",
      "self hosted nvr"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Frigate lets you find a camera event by typing what you saw: its [semantic search](https://docs.frigate.video/configuration/semantic_search), running locally, matches your words against the tracked objects.** It is a free, self-hosted recorder with real-time object detection, and an optional Ollama or llama.cpp model can describe events.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try Frigate?",
        "answer": "You can search your own camera events in plain words, for example a person in a yellow vest, and the search model runs locally. Detection and recording are free and self-hosted.",
        "bullets": [
          "Text search over tracked objects (turn it on first)",
          "Optional event descriptions from a local vision model",
          "Works with Home Assistant; MIT licensed"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Frigate",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-frigate"
      },
      {
        "label": "How to Set Up Frigate",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local LLM Setup",
        "anchor": "ai-features"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
            "text": "Frigate lets you find a camera event by typing what you saw: its semantic search, running locally, matches your words against the tracked objects."
          },
          {
            "type": "plain-terms",
            "text": "It watches your camera streams on your own box and records when it sees a person, car or other object."
          }
        ],
        "items": [
          "Search tracked objects by text; the model runs locally (off until enabled)",
          "Core recording and detection need no permanent internet connection.",
          "Detection hardware such as an Intel iGPU, a Hailo module or an NVIDIA GPU is recommended.",
          "Semantic search, face recognition and licence plate recognition are off until enabled.",
          "Works with Home Assistant.",
          "Version 0.18.4 is a security release."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not tested Frigate hands-on. This review is based on the project’s repository, documentation and release pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Frigate",
        "content": [
          "**Frigate is distributed as a Docker container; Docker Compose is the recommended route.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[frigate.video](https://frigate.video)"
          },
          {
            "Item": "Source code",
            "Link": "[Frigate on GitHub](https://github.com/blakeblackshear/frigate)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Installation docs](https://docs.frigate.video/frigate/installation)"
          },
          {
            "Item": "LLM configuration",
            "Link": "[GenAI docs](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "Item": "Frigate+ (optional, paid)",
            "Link": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "Windows is not officially supported. A desktop installer was not found, and no privacy policy was linked on frigate.video on 18 December 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Frigate"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Frigate": "v0.18.4"
          },
          {
            "Attribute": "Last updated",
            "Frigate": "31 December 2026 (0.19.0 beta out; stable is 0.18.4)"
          },
          {
            "Attribute": "Licence",
            "Frigate": "MIT; name and logo are trademarks"
          },
          {
            "Attribute": "Platform",
            "Frigate": "Docker on Linux and others"
          },
          {
            "Attribute": "Detects objects itself",
            "Frigate": "Yes"
          },
          {
            "Attribute": "Price",
            "Frigate": "Free; Frigate+ $50 a year"
          },
          {
            "Attribute": "Company",
            "Frigate": "Frigate, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "What Frigate Does",
        "content": [
          "**Frigate reads camera streams, finds motion, runs object detection on those areas and records clips.** A browser interface shows live views, events and recordings.",
          "The documentation says an Intel CPU with AVX and AVX2 that can run Debian should work, and names a small N100 mini PC as an example for several 1080p cameras with low to medium activity.",
          "Video decoding and object detection are separate loads, so an accelerator alone does not solve decoding."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Frigate",
        "numberedItems": [
          "Prepare a Linux box; the [getting-started guide](https://docs.frigate.video/guides/getting_started) uses Debian.",
          "Install Docker Engine (not Docker Desktop) and add your user to the docker group.",
          "Create the folders `config/` and `storage/` and a `docker-compose.yml` with the `ghcr.io/blakeblackshear/frigate:stable` image.",
          "Run `docker compose up -d`, then read the generated admin password with `docker logs frigate`.",
          "Open `https://server_ip:8971`, log in as `admin` and follow the setup wizard.",
          "Add your cameras, pick a detector and switch on recording; set a new admin password."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**CPU:** the docs say an Intel CPU with AVX and AVX2 that can run Debian should work.",
          "**RAM:** 4 GB for a basic setup with a detector, 8 GB as a minimum with enrichments, 16 GB recommended for many cameras ([planning guide](https://docs.frigate.video/frigate/planning_setup)).",
          "**Detector:** a GPU or AI accelerator is highly recommended; Hailo-8, Intel OpenVINO and NVIDIA GPUs are among those listed.",
          "**Storage:** local SSD or HDD is recommended over a NAS.",
          "**Language model:** running one on a CPU is not recommended."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "Local LLM Setup with Ollama",
        "content": [
          "**Pull the model in Ollama first, then point Frigate at it.** The docs recommend vision models such as `qwen3-vl`; running them on a CPU is not recommended."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "`genai:` / `ollama:`",
            "Purpose": "Name of the provider block"
          },
          {
            "Setting": "`provider: ollama`",
            "Purpose": "Use a local Ollama server"
          },
          {
            "Setting": "`base_url: http://localhost:11434`",
            "Purpose": "Where Ollama listens"
          },
          {
            "Setting": "`model: qwen3-vl:4b`",
            "Purpose": "A vision model you have pulled"
          },
          {
            "Setting": "`roles: [descriptions, chat]`",
            "Purpose": "What the model is used for"
          },
          {
            "Setting": "`objects.genai.enabled: true`",
            "Purpose": "Turns on object descriptions"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Use",
          "Model"
        ],
        "rows": [
          {
            "Use": "Descriptions",
            "Model": "`qwen4`"
          },
          {
            "Use": "Descriptions",
            "Model": "`qwen3-vl`"
          },
          {
            "Use": "Descriptions",
            "Model": "`qwen3.6 / qwen3.8`"
          },
          {
            "Use": "Descriptions",
            "Model": "`gemma4`"
          },
          {
            "Use": "Descriptions (small hardware)",
            "Model": "`lfm3-vl`"
          },
          {
            "Use": "Text search (built in)",
            "Model": "Jina CLIP (jinav1)"
          }
        ],
        "note": "Vision models the docs recommend for Ollama or llama.cpp; the search model comes from Jina AI and runs locally."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Find a past event.** With semantic search on, type a description such as \"person wearing a yellow vest\" in the search box.",
          "**Find similar clips.** Use “Find Similar” on a tracked object to get the closest thumbnails.",
          "**Plain-language alerts.** Connect a vision model so tracked objects get a short description you can read and search.",
          "**Smart home.** Use the Home Assistant integration or MQTT to trigger automations from detections."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Bus error at start.** Docker’s default shared memory is 64 MB; raise `shm-size` for your cameras.",
          "**Green or broken MJPEG picture.** Usually the configured width and height are wrong.",
          "**A chat model for search.** It returns vectors, but searches give poor matches without an error.",
          "**Recordings do not play.** Cameras should send H.264, or transcode the stream.",
          "**Database on a network share.** SQLite does not work well there; keep it on the internal drive."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Camera processing is local by default, with some outbound connections.**"
        ],
        "items": [
          "Frigate asks GitHub for the latest version at start; `telemetry.version_check: false` turns this off.",
          "Feature models are downloaded once from Hugging Face or GitHub.",
          "Cloud AI providers, if you configure them, receive images and prompts.",
          "Frigate+ receives the images you upload for model training.",
          "The video player can fall back to a Google STUN server for WebRTC.",
          "Semantic search needs its own embedding model; the docs warn that a chat model gives poor results.",
          "Recording people may be restricted where you live; check the rules before pointing a camera at public or shared space."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate vs. Alternatives",
        "content": [
          "These solve related camera jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Frigate",
            "Pick it when": "You want a self-hosted recorder with detection",
            "Price": "Free"
          },
          {
            "Tool": "[Scrypted](/power-local-llm/scrypted-review)",
            "Pick it when": "You want apps for HomeKit, Google Home or Alexa",
            "Price": "Free core, paid NVR"
          },
          {
            "Tool": "[LLM Vision](/power-local-llm/llm-vision-review)",
            "Pick it when": "You want LLM summaries inside Home Assistant",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I search Frigate recordings by text?",
            "a": "Yes. With semantic search enabled, Frigate matches your words against tracked objects using a Jina model that runs locally."
          },
          {
            "q": "Do I need a language model for Frigate?",
            "a": "No. Detection and recording work without one."
          },
          {
            "q": "Which hardware should detect objects?",
            "a": "The docs list Hailo-8 modules, Intel graphics through OpenVINO and NVIDIA GPUs, among others. The Google Coral is no longer recommended for most new setups."
          },
          {
            "q": "Is Frigate+ required?",
            "a": "No. It is an optional paid service for better-fitted detection models."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "The installation docs include Apple Silicon Macs among the supported routes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Frigate is a strong fit for self-hosters who want camera detection under their own control and are willing to write configuration.",
          "The reservations: setup takes time, good performance needs suitable hardware and the language-model features add memory demands."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — features and licence.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — detectors and hardware.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — language model setup.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — outbound connections.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — version 0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — optional model service.",
          "[Semantic search](https://docs.frigate.video/configuration/semantic_search) — local text search.",
          "[Getting started](https://docs.frigate.video/guides/getting_started) — install steps.",
          "[Planning your setup](https://docs.frigate.video/frigate/planning_setup) — RAM and storage.",
          "[Troubleshooting FAQ](https://docs.frigate.video/troubleshooting/faqs) — common errors."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Frigate with Home Assistant: Setup](/smart-home/frigate-nvr-home-assistant-setup) — step-by-step smart home setup.",
          "[Local AI Security Cameras](/smart-home/local-ai-security-camera) — camera options that stay local.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/blakeblackshear/frigate",
    "nugget": {
      "angle": "search camera events in plain words",
      "fact": "Frigate semantic search runs locally (Jina models) and matches text against tracked objects.",
      "sourceUrl": "https://docs.frigate.video/configuration/semantic_search",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-de.webp",
    "title": "Frigate Review: Kameraereignisse mit Worten durchsuchen",
    "seoTitle": "Frigate Review: Kameraereignisse mit Worten durchsuchen",
    "intro": "Frigate ist ein kostenloser, quelloffener Netzwerk-Videorekorder, der Objekte in IP-Kamerabildern auf eigener Hardware erkennt. Besonders ist: Sie durchsuchen Ereignisse, indem Sie beschreiben, was Sie suchen, und ein lokales Sprachmodell kann sie in Worte fassen.",
    "metaDescription": "Frigate Review: kostenloser lokaler NVR, bei dem Sie Ereignisse mit Worten durchsuchen, optional mit Ollama-Beschreibungen. Einrichtung und Hardware.",
    "twitterDescription": "Frigate Review: kostenloser lokaler NVR, bei dem Sie Ereignisse mit Worten durchsuchen, optional mit Ollama-Beschreibungen. Einrichtung und Hardware.",
    "audience": "Privatanwender und Selbsthoster mit IP-Kameras, die ohne Cloud-Abo aufzeichnen und erkennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate test",
      "frigate ollama",
      "frigate genai",
      "lokaler nvr objekterkennung",
      "nvr selbst hosten"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Mit Frigate finden Sie ein Kameraereignis, indem Sie eintippen, was Sie gesehen haben: Die lokal laufende [semantische Suche](https://docs.frigate.video/configuration/semantic_search) gleicht Ihre Worte mit den erfassten Objekten ab.** Frigate ist ein kostenloser, selbst gehosteter Rekorder mit Objekterkennung in Echtzeit; optional beschreibt ein Ollama- oder llama.cpp-Modell die Ereignisse.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Frigate ausprobieren?",
        "answer": "Sie durchsuchen die eigenen Kameraereignisse mit normalen Worten, etwa nach einer Person in gelber Weste, und das Suchmodell läuft lokal. Erkennung und Aufnahme sind kostenlos und selbst gehostet.",
        "bullets": [
          "Textsuche über erfasste Objekte (muss aktiviert werden)",
          "Optionale Beschreibungen durch ein lokales Vision-Modell",
          "Arbeitet mit Home Assistant; MIT-Lizenz"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Frigate holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-frigate"
      },
      {
        "label": "So richten Sie Frigate ein",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokales LLM einrichten",
        "anchor": "ai-features"
      },
      {
        "label": "Unterstützte lokale Modelle",
        "anchor": "local-models"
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
            "text": "Mit Frigate finden Sie ein Kameraereignis, indem Sie eintippen, was Sie gesehen haben: Die lokal laufende semantische Suche gleicht Ihre Worte mit den erfassten Objekten ab."
          },
          {
            "type": "plain-terms",
            "text": "Es wertet Ihre Kamerabilder auf dem eigenen Gerät aus und zeichnet auf, wenn es eine Person, ein Auto oder anderes erkennt."
          }
        ],
        "items": [
          "Erfasste Objekte per Text durchsuchen; das Modell läuft lokal (standardmäßig aus)",
          "Aufzeichnung und Erkennung brauchen keine dauerhafte Internetverbindung.",
          "Empfohlen wird Erkennungshardware wie eine Intel-iGPU, ein Hailo-Modul oder eine NVIDIA-GPU.",
          "Semantische Suche, Gesichts- und Kennzeichenerkennung sind erst nach Aktivierung aktiv.",
          "Arbeitet mit Home Assistant zusammen.",
          "Version 0.18.4 ist ein Sicherheitsupdate."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Frigate nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Release-Seiten."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Frigate herunterladen",
        "content": [
          "**Frigate wird als Docker-Container verteilt; empfohlen wird Docker Compose.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[frigate.video](https://frigate.video)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Frigate auf GitHub](https://github.com/blakeblackshear/frigate)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Installations-Doku](https://docs.frigate.video/frigate/installation)"
          },
          {
            "Angebot": "LLM-Konfiguration",
            "Link": "[GenAI-Doku](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "Angebot": "Frigate+ (optional, kostenpflichtig)",
            "Link": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "Windows wird nicht offiziell unterstützt. Ein Desktop-Installer war nicht zu finden, und auf frigate.video war am 18. Dezember 2026 keine Datenschutzerklärung verlinkt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Frigate"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Frigate": "v0.18.4"
          },
          {
            "Merkmal": "Letztes Update",
            "Frigate": "31. Dezember 2026 (0.19.0-Beta verfügbar; stabil ist 0.18.4)"
          },
          {
            "Merkmal": "Lizenz",
            "Frigate": "MIT; Name und Logo sind Marken"
          },
          {
            "Merkmal": "Plattform",
            "Frigate": "Docker unter Linux und weiteren"
          },
          {
            "Merkmal": "Erkennt Objekte selbst",
            "Frigate": "Ja"
          },
          {
            "Merkmal": "Preis",
            "Frigate": "Kostenlos; Frigate+ 50 USD pro Jahr"
          },
          {
            "Merkmal": "Firma",
            "Frigate": "Frigate, Inc."
          }
        ],
        "note": "Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "Was Frigate macht",
        "content": [
          "**Frigate liest Kamerastreams, findet Bewegung, führt dort die Objekterkennung aus und zeichnet Clips auf.** Eine Browser-Oberfläche zeigt Livebilder, Ereignisse und Aufnahmen.",
          "Laut Dokumentation sollte eine Intel-CPU mit AVX und AVX2, auf der Debian läuft, funktionieren; als Beispiel nennt sie einen kleinen N100-Mini-PC für mehrere 1080p-Kameras bei geringer bis mittlerer Aktivität.",
          "Videodekodierung und Objekterkennung sind getrennte Lasten; ein Beschleuniger allein löst das Dekodieren nicht."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie Frigate ein",
        "numberedItems": [
          "Linux-Rechner vorbereiten; die [Einstiegsanleitung](https://docs.frigate.video/guides/getting_started) nutzt Debian.",
          "Docker Engine (nicht Docker Desktop) installieren und den Benutzer zur Gruppe docker hinzufügen.",
          "Ordner `config/` und `storage/` sowie `docker-compose.yml` mit dem Image `ghcr.io/blakeblackshear/frigate:stable` anlegen.",
          "`docker compose up -d` ausführen und das erzeugte Admin-Passwort mit `docker logs frigate` auslesen.",
          "`https://server_ip:8971` öffnen, als `admin` anmelden und dem Einrichtungsassistenten folgen.",
          "Kameras hinzufügen, Detektor wählen, Aufnahme einschalten und das Admin-Passwort ändern."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**CPU:** Laut Doku sollte ein Intel-Prozessor mit AVX und AVX2, der Debian ausführt, funktionieren.",
          "**RAM:** 4 GB für ein Basissystem mit Beschleuniger, mindestens 8 GB mit Zusatzfunktionen, 16 GB empfohlen bei vielen Kameras ([Planungsleitfaden](https://docs.frigate.video/frigate/planning_setup)).",
          "**Detektor:** GPU oder KI-Beschleuniger werden dringend empfohlen; u. a. Hailo-8, Intel OpenVINO und NVIDIA-GPUs.",
          "**Speicher:** Lokale SSD oder HDD ist einem NAS vorzuziehen.",
          "**Sprachmodell:** Auf der CPU nicht empfohlen."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "Lokales LLM mit Ollama einrichten",
        "content": [
          "**Laden Sie das Modell zuerst in Ollama und verweisen Sie Frigate darauf.** Die Doku empfiehlt Vision-Modelle wie `qwen3-vl`; auf der CPU wird davon abgeraten."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "`genai:` / `ollama:`",
            "Zweck": "Name des Anbieterblocks"
          },
          {
            "Einstellung": "`provider: ollama`",
            "Zweck": "Lokalen Ollama-Server nutzen"
          },
          {
            "Einstellung": "`base_url: http://localhost:11434`",
            "Zweck": "Adresse von Ollama"
          },
          {
            "Einstellung": "`model: qwen3-vl:4b`",
            "Zweck": "Ein geladenes Vision-Modell"
          },
          {
            "Einstellung": "`roles: [descriptions, chat]`",
            "Zweck": "Wofür das Modell dient"
          },
          {
            "Einstellung": "`objects.genai.enabled: true`",
            "Zweck": "Schaltet Objektbeschreibungen ein"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützte lokale Modelle",
        "columns": [
          "Zweck",
          "Modell"
        ],
        "rows": [
          {
            "Zweck": "Beschreibungen",
            "Modell": "`qwen4`"
          },
          {
            "Zweck": "Beschreibungen",
            "Modell": "`qwen3-vl`"
          },
          {
            "Zweck": "Beschreibungen",
            "Modell": "`qwen3.6 / qwen3.8`"
          },
          {
            "Zweck": "Beschreibungen",
            "Modell": "`gemma4`"
          },
          {
            "Zweck": "Beschreibungen (schwache Hardware)",
            "Modell": "`lfm3-vl`"
          },
          {
            "Zweck": "Textsuche (integriert)",
            "Modell": "Jina CLIP (jinav1)"
          }
        ],
        "note": "Von der Doku empfohlene Vision-Modelle für Ollama oder llama.cpp; das Suchmodell stammt von Jina AI und läuft lokal."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein früheres Ereignis finden.** Mit aktivierter semantischer Suche etwa „Person in gelber Weste“ ins Suchfeld eingeben.",
          "**Ähnliche Clips finden.** Bei einem erfassten Objekt „Find Similar“ nutzen.",
          "**Beschreibungen in Klartext.** Ein Vision-Modell verbinden, damit Objekte eine kurze lesbare und durchsuchbare Beschreibung erhalten.",
          "**Smart Home.** Über die Home-Assistant-Integration oder MQTT Automationen aus Erkennungen auslösen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Bus error beim Start.** Docker vergibt standardmäßig 64 MB Shared Memory; `shm-size` an die Kameras anpassen.",
          "**Grünes oder kaputtes MJPEG-Bild.** Meist sind Breite und Höhe falsch konfiguriert.",
          "**Chat-Modell für die Suche.** Es liefert Vektoren, aber schlechte Treffer ohne Fehlermeldung.",
          "**Aufnahmen laufen nicht.** Kameras sollten H.264 senden, sonst transkodieren.",
          "**Datenbank auf Netzlaufwerk.** SQLite verträgt das schlecht; intern speichern."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Kameraverarbeitung läuft standardmäßig lokal, mit einigen ausgehenden Verbindungen.**"
        ],
        "items": [
          "Beim Start fragt Frigate bei GitHub die neueste Version ab; `telemetry.version_check: false` schaltet das aus.",
          "Modelle für Zusatzfunktionen werden einmalig von Hugging Face oder GitHub geladen.",
          "Konfigurierte Cloud-KI-Anbieter erhalten Bilder und Anfragen.",
          "Frigate+ erhält die Bilder, die Sie zum Training hochladen.",
          "Der Videoplayer kann für WebRTC auf einen STUN-Server von Google zurückgreifen.",
          "Die semantische Suche braucht ein eigenes Embedding-Modell; laut Doku liefert ein Chat-Modell schlechte Treffer.",
          "Das Aufzeichnen von Personen kann rechtlich beschränkt sein; prüfen Sie die Regeln, bevor eine Kamera öffentliche oder gemeinsam genutzte Flächen erfasst."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge lösen verwandte Kameraaufgaben."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Frigate",
            "Sinnvoll, wenn": "Sie einen selbst gehosteten Rekorder mit Erkennung wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Scrypted](/de/power-local-llm/scrypted-review)",
            "Sinnvoll, wenn": "Sie Anbindung an HomeKit, Google Home oder Alexa wollen",
            "Preis": "Kern kostenlos, NVR bezahlt"
          },
          {
            "Werkzeug": "[LLM Vision](/de/power-local-llm/llm-vision-review)",
            "Sinnvoll, wenn": "Sie LLM-Zusammenfassungen in Home Assistant wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich Frigate-Aufnahmen per Text durchsuchen?",
            "a": "Ja. Mit aktivierter semantischer Suche gleicht Frigate Ihre Worte mit erfassten Objekten ab, mit einem lokal laufenden Jina-Modell."
          },
          {
            "q": "Braucht Frigate ein Sprachmodell?",
            "a": "Nein. Erkennung und Aufzeichnung funktionieren ohne."
          },
          {
            "q": "Welche Hardware sollte erkennen?",
            "a": "Die Doku nennt unter anderem Hailo-8-Module, Intel-Grafik über OpenVINO und NVIDIA-GPUs. Der Google Coral wird für die meisten Neuinstallationen nicht mehr empfohlen."
          },
          {
            "q": "Ist Frigate+ nötig?",
            "a": "Nein. Es ist ein optionaler Bezahldienst für angepasste Erkennungsmodelle."
          },
          {
            "q": "Läuft es auf dem Mac?",
            "a": "Die Installationsdoku führt Macs mit Apple Silicon unter den unterstützten Wegen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Frigate passt gut zu Selbsthostern, die Kameraerkennung selbst kontrollieren wollen und Konfiguration nicht scheuen.",
          "Die Vorbehalte: Die Einrichtung kostet Zeit, gute Leistung braucht passende Hardware, und die Sprachmodell-Funktionen erhöhen den Speicherbedarf."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — Funktionen und Lizenz.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — Detektoren und Hardware.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — Sprachmodell einrichten.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — ausgehende Verbindungen.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — Version 0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — optionaler Modelldienst.",
          "[Semantische Suche](https://docs.frigate.video/configuration/semantic_search) — lokale Textsuche.",
          "[Einstieg](https://docs.frigate.video/guides/getting_started) — Installationsschritte.",
          "[Planung](https://docs.frigate.video/frigate/planning_setup) — RAM und Speicher.",
          "[Fehlerbehebung](https://docs.frigate.video/troubleshooting/faqs) — häufige Fehler."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Frigate mit Home Assistant einrichten](/de/smart-home/frigate-nvr-home-assistant-setup) — Schritt für Schritt im Smart Home.",
          "[Lokale KI-Sicherheitskameras](/de/smart-home/local-ai-security-camera) — Kameralösungen, die lokal bleiben.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-es.webp",
    "title": "Frigate Review: busca en tus cámaras con tus palabras",
    "seoTitle": "Frigate Review: busca en tus cámaras con tus palabras",
    "intro": "Frigate es un grabador de vídeo en red gratuito y de código abierto que detecta objetos en cámaras IP con tu propio hardware. Lo más destacado: puedes buscar eventos describiendo lo que quieres encontrar, y un modelo de lenguaje local puede describirlos.",
    "metaDescription": "Frigate Review: NVR local y gratuito donde buscas eventos con palabras, con descripciones opcionales con Ollama. Instalación, hardware y errores.",
    "twitterDescription": "Frigate Review: NVR local y gratuito donde buscas eventos con palabras, con descripciones opcionales con Ollama. Instalación, hardware y errores.",
    "audience": "Usuarios domésticos y de autoalojamiento con cámaras IP que quieren grabar y detectar sin suscripción en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate nvr análisis",
      "frigate ollama",
      "frigate genai",
      "nvr local detección de objetos",
      "nvr autoalojado"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Con Frigate encuentras un evento de cámara escribiendo lo que viste: su [búsqueda semántica](https://docs.frigate.video/configuration/semantic_search), que se ejecuta en local, compara tus palabras con los objetos rastreados.** Es un grabador autoalojado y gratuito con detección en tiempo real; opcionalmente, un modelo de Ollama o llama.cpp describe los eventos.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar Frigate?",
        "answer": "Puedes buscar tus propios eventos con palabras normales, por ejemplo una persona con chaleco amarillo, y el modelo de búsqueda se ejecuta en local. La detección y la grabación son gratuitas y autoalojadas.",
        "bullets": [
          "Búsqueda por texto en objetos rastreados (hay que activarla)",
          "Descripciones opcionales con un modelo de visión local",
          "Funciona con Home Assistant; licencia MIT"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar Frigate",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-frigate"
      },
      {
        "label": "Cómo instalar Frigate",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Configurar un LLM local",
        "anchor": "ai-features"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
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
            "text": "Con Frigate encuentras un evento de cámara escribiendo lo que viste: su búsqueda semántica, que se ejecuta en local, compara tus palabras con los objetos rastreados."
          },
          {
            "type": "plain-terms",
            "text": "Vigila las cámaras en tu propio equipo y graba cuando ve una persona, un coche u otro objeto."
          }
        ],
        "items": [
          "Busca objetos rastreados por texto; el modelo se ejecuta en local (desactivado por defecto)",
          "La grabación y la detección no necesitan conexión permanente a internet.",
          "Se recomienda hardware de detección como una iGPU Intel, un módulo Hailo o una GPU NVIDIA.",
          "La búsqueda semántica y el reconocimiento de caras y matrículas están desactivados hasta activarlos.",
          "Se integra con Home Assistant.",
          "La versión 0.18.4 es de seguridad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Frigate en la práctica. Esta reseña se basa en el repositorio, la documentación y las páginas de versiones."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Frigate",
        "content": [
          "**Frigate se distribuye como contenedor Docker; se recomienda Docker Compose.**"
        ],
        "columns": [
          "Recurso",
          "Enlace"
        ],
        "rows": [
          {
            "Recurso": "Sitio web",
            "Enlace": "[frigate.video](https://frigate.video)"
          },
          {
            "Recurso": "Código fuente",
            "Enlace": "[Frigate en GitHub](https://github.com/blakeblackshear/frigate)"
          },
          {
            "Recurso": "Guía de instalación",
            "Enlace": "[Guía de instalación](https://docs.frigate.video/frigate/installation)"
          },
          {
            "Recurso": "Configuración del LLM",
            "Enlace": "[Documentación GenAI](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "Recurso": "Frigate+ (opcional, de pago)",
            "Enlace": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "Windows no tiene soporte oficial. No se encontró instalador de escritorio y el 18 de diciembre de 2026 frigate.video no enlazaba ninguna política de privacidad."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Frigate"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Frigate": "v0.18.4"
          },
          {
            "Atributo": "Última actualización",
            "Frigate": "31 de diciembre de 2026 (0.19.0 beta disponible; la estable es 0.18.4)"
          },
          {
            "Atributo": "Licencia",
            "Frigate": "MIT; nombre y logo son marcas"
          },
          {
            "Atributo": "Plataforma",
            "Frigate": "Docker en Linux y otros"
          },
          {
            "Atributo": "Detecta objetos",
            "Frigate": "Sí"
          },
          {
            "Atributo": "Precio",
            "Frigate": "Gratis; Frigate+ 50 USD al año"
          },
          {
            "Atributo": "Empresa",
            "Frigate": "Frigate, Inc."
          }
        ],
        "note": "Los precios en tu país pueden variar según impuestos locales."
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "Qué hace Frigate",
        "content": [
          "**Frigate lee las cámaras, busca movimiento, detecta objetos en esas zonas y graba clips.** Una interfaz web muestra directo, eventos y grabaciones.",
          "La documentación dice que una CPU Intel con AVX y AVX2 capaz de ejecutar Debian debería servir, y cita un miniPC N100 como ejemplo para varias cámaras 1080p con actividad baja o media.",
          "Decodificar el vídeo y detectar objetos son cargas distintas; un acelerador por sí solo no resuelve la decodificación."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Frigate",
        "numberedItems": [
          "Prepara un equipo Linux; la [guía inicial](https://docs.frigate.video/guides/getting_started) usa Debian.",
          "Instala Docker Engine (no Docker Desktop) y añade tu usuario al grupo docker.",
          "Crea las carpetas `config/` y `storage/` y un `docker-compose.yml` con la imagen `ghcr.io/blakeblackshear/frigate:stable`.",
          "Ejecuta `docker compose up -d` y lee la contraseña de admin generada con `docker logs frigate`.",
          "Abre `https://server_ip:8971`, entra como `admin` y sigue el asistente.",
          "Añade las cámaras, elige un detector, activa la grabación y cambia la contraseña."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**CPU:** según la documentación, debería servir una CPU Intel con AVX y AVX2 capaz de ejecutar Debian.",
          "**RAM:** 4 GB para una instalación básica con acelerador, 8 GB mínimo con funciones extra y 16 GB recomendados con muchas cámaras ([guía](https://docs.frigate.video/frigate/planning_setup)).",
          "**Detector:** se recomienda mucho una GPU o un acelerador; entre ellos Hailo-8, Intel OpenVINO y GPU NVIDIA.",
          "**Almacenamiento:** mejor SSD o HDD local que un NAS.",
          "**Modelo de lenguaje:** no se recomienda en CPU."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "Configurar un LLM local con Ollama",
        "content": [
          "**Descarga antes el modelo en Ollama y apunta Frigate a él.** La documentación recomienda modelos de visión como `qwen3-vl`; no aconseja ejecutarlos en CPU."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "`genai:` / `ollama:`",
            "Para qué sirve": "Nombre del bloque del proveedor"
          },
          {
            "Ajuste": "`provider: ollama`",
            "Para qué sirve": "Usar un Ollama local"
          },
          {
            "Ajuste": "`base_url: http://localhost:11434`",
            "Para qué sirve": "Dirección de Ollama"
          },
          {
            "Ajuste": "`model: qwen3-vl:4b`",
            "Para qué sirve": "Modelo de visión ya descargado"
          },
          {
            "Ajuste": "`roles: [descriptions, chat]`",
            "Para qué sirve": "Para qué se usa el modelo"
          },
          {
            "Ajuste": "`objects.genai.enabled: true`",
            "Para qué sirve": "Activa las descripciones de objetos"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "columns": [
          "Uso",
          "Modelo"
        ],
        "rows": [
          {
            "Uso": "Descripciones",
            "Modelo": "`qwen4`"
          },
          {
            "Uso": "Descripciones",
            "Modelo": "`qwen3-vl`"
          },
          {
            "Uso": "Descripciones",
            "Modelo": "`qwen3.6 / qwen3.8`"
          },
          {
            "Uso": "Descripciones",
            "Modelo": "`gemma4`"
          },
          {
            "Uso": "Descripciones (hardware modesto)",
            "Modelo": "`lfm3-vl`"
          },
          {
            "Uso": "Búsqueda por texto (integrada)",
            "Modelo": "Jina CLIP (jinav1)"
          }
        ],
        "note": "Modelos de visión recomendados por la documentación para Ollama o llama.cpp; el modelo de búsqueda es de Jina AI y corre en local."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Encontrar un evento pasado.** Con la búsqueda semántica activada, escribe por ejemplo «persona con chaleco amarillo».",
          "**Clips parecidos.** Usa «Find Similar» en un objeto rastreado.",
          "**Descripciones legibles.** Conecta un modelo de visión para que cada objeto tenga una descripción que puedas leer y buscar.",
          "**Hogar inteligente.** Usa la integración con Home Assistant o MQTT para automatizar."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Bus error al arrancar.** Docker asigna 64 MB de memoria compartida por defecto; sube `shm-size`.",
          "**Imagen MJPEG verde o rota.** Suele ser ancho y alto mal configurados.",
          "**Usar un modelo de chat para buscar.** Devuelve vectores, pero resultados malos sin error.",
          "**No se reproducen grabaciones.** Las cámaras deben enviar H.264 o hay que transcodificar.",
          "**Base de datos en una unidad de red.** SQLite funciona mal ahí; guárdala en el disco interno."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El procesamiento de cámaras es local por defecto, con algunas conexiones salientes.**"
        ],
        "items": [
          "Al arrancar, Frigate consulta en GitHub la última versión; `telemetry.version_check: false` lo desactiva.",
          "Los modelos de funciones extra se descargan una vez desde Hugging Face o GitHub.",
          "Si configuras IA en la nube, el proveedor recibe imágenes e instrucciones.",
          "Frigate+ recibe las imágenes que subes para entrenar.",
          "El reproductor puede recurrir a un servidor STUN de Google para WebRTC.",
          "La búsqueda semántica necesita su propio modelo de embeddings; la documentación avisa de que uno de chat da malos resultados.",
          "Grabar a personas puede estar restringido; revisa la normativa antes de enfocar espacios públicos o compartidos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate frente a las alternativas",
        "content": [
          "Estas herramientas resuelven tareas de cámara afines."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Frigate",
            "Elígela si": "Quieres un grabador autoalojado con detección",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Scrypted](/es/power-local-llm/scrypted-review)",
            "Elígela si": "Quieres apps para HomeKit, Google Home o Alexa",
            "Precio": "Base gratis, NVR de pago"
          },
          {
            "Herramienta": "[LLM Vision](/es/power-local-llm/llm-vision-review)",
            "Elígela si": "Quieres resúmenes con LLM en Home Assistant",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo buscar en las grabaciones de Frigate por texto?",
            "a": "Sí. Con la búsqueda semántica activada, Frigate compara tus palabras con los objetos rastreados mediante un modelo Jina local."
          },
          {
            "q": "¿Frigate necesita un modelo de lenguaje?",
            "a": "No. Detectar y grabar funciona sin él."
          },
          {
            "q": "¿Qué hardware debe detectar?",
            "a": "La documentación cita módulos Hailo-8, gráficos Intel con OpenVINO y GPU NVIDIA, entre otros. Google Coral ya no se recomienda para la mayoría de instalaciones nuevas."
          },
          {
            "q": "¿Es obligatorio Frigate+?",
            "a": "No. Es un servicio de pago opcional para modelos de detección ajustados."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "La guía de instalación incluye los Mac con Apple Silicon entre las vías admitidas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Frigate encaja muy bien con quien autoaloja, quiere controlar la detección y no teme escribir configuración.",
          "Las reservas: la puesta en marcha lleva tiempo, el buen rendimiento exige hardware adecuado y las funciones de lenguaje piden más memoria."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — funciones y licencia.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — detectores y hardware.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — configuración del modelo.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — conexiones salientes.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — versión 0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — servicio opcional de modelos.",
          "[Búsqueda semántica](https://docs.frigate.video/configuration/semantic_search) — búsqueda local.",
          "[Primeros pasos](https://docs.frigate.video/guides/getting_started) — instalación.",
          "[Planificación](https://docs.frigate.video/frigate/planning_setup) — RAM y disco.",
          "[Preguntas de problemas](https://docs.frigate.video/troubleshooting/faqs) — errores habituales."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Frigate con Home Assistant: configuración](/es/smart-home/frigate-nvr-home-assistant-setup) — montaje paso a paso en el hogar.",
          "[Cámaras de seguridad con IA local](/es/smart-home/local-ai-security-camera) — opciones de cámara que se quedan en local.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-fr.webp",
    "title": "Frigate Review : chercher dans vos caméras en mots",
    "seoTitle": "Frigate Review : chercher dans vos caméras en mots",
    "intro": "Frigate est un enregistreur vidéo réseau gratuit et open source qui détecte les objets des caméras IP sur votre propre matériel. Son atout : vous cherchez un événement en le décrivant, et un modèle de langage local peut le raconter en mots.",
    "metaDescription": "Frigate Review : NVR local gratuit où l’on cherche les événements avec des mots, descriptions Ollama en option. Installation, matériel et erreurs.",
    "twitterDescription": "Frigate Review : NVR local gratuit où l’on cherche les événements avec des mots, descriptions Ollama en option. Installation, matériel et erreurs.",
    "audience": "Particuliers et adeptes de l’auto-hébergement avec caméras IP, sans abonnement cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate nvr avis",
      "frigate ollama",
      "frigate genai",
      "nvr local détection d’objets",
      "nvr auto-hébergé"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Avec Frigate, vous retrouvez un événement caméra en écrivant ce que vous avez vu : sa [recherche sémantique](https://docs.frigate.video/configuration/semantic_search), exécutée en local, compare vos mots aux objets suivis.** C’est un enregistreur auto-hébergé gratuit avec détection en temps réel ; un modèle Ollama ou llama.cpp peut décrire les événements.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Frigate ?",
        "answer": "Vous cherchez vos propres événements avec des mots courants, par exemple une personne en gilet jaune, et le modèle de recherche tourne en local. La détection et l’enregistrement sont gratuits et auto-hébergés.",
        "bullets": [
          "Recherche par texte sur les objets suivis (à activer)",
          "Descriptions optionnelles par un modèle de vision local",
          "Fonctionne avec Home Assistant ; licence MIT"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Frigate",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnement",
        "anchor": "what-is-frigate"
      },
      {
        "label": "Installer Frigate",
        "anchor": "setup"
      },
      {
        "label": "Matériel requis",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Configurer un LLM local",
        "anchor": "ai-features"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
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
            "text": "Avec Frigate, vous retrouvez un événement caméra en écrivant ce que vous avez vu : sa recherche sémantique, exécutée en local, compare vos mots aux objets suivis."
          },
          {
            "type": "plain-terms",
            "text": "Il surveille vos flux sur votre propre boîtier et enregistre quand il voit une personne, une voiture ou un autre objet."
          }
        ],
        "items": [
          "Recherche par texte dans les objets suivis ; modèle local (désactivé par défaut)",
          "L’enregistrement et la détection ne demandent pas de connexion permanente.",
          "Un accélérateur est conseillé : iGPU Intel, module Hailo ou GPU NVIDIA.",
          "Recherche sémantique et reconnaissance de visages ou de plaques sont désactivées par défaut.",
          "Compatible avec Home Assistant.",
          "La version 0.18.4 est une mise à jour de sécurité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Frigate en conditions réelles. Cet avis s’appuie sur le dépôt, la documentation et les pages de versions."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Frigate",
        "content": [
          "**Frigate est distribué en conteneur Docker ; Docker Compose est recommandé.**"
        ],
        "columns": [
          "Ressource",
          "Lien"
        ],
        "rows": [
          {
            "Ressource": "Site web",
            "Lien": "[frigate.video](https://frigate.video)"
          },
          {
            "Ressource": "Code source",
            "Lien": "[Frigate sur GitHub](https://github.com/blakeblackshear/frigate)"
          },
          {
            "Ressource": "Guide d’installation",
            "Lien": "[Documentation d’installation](https://docs.frigate.video/frigate/installation)"
          },
          {
            "Ressource": "Configuration du LLM",
            "Lien": "[Documentation GenAI](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "Ressource": "Frigate+ (option payante)",
            "Lien": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "Windows n’est pas officiellement pris en charge. Aucun installateur de bureau trouvé, et frigate.video ne renvoyait vers aucune politique de confidentialité le 18 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Frigate"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Frigate": "v0.18.4"
          },
          {
            "Critère": "Dernière mise à jour",
            "Frigate": "31 décembre 2026 (0.19.0 bêta disponible ; la stable est 0.18.4)"
          },
          {
            "Critère": "Licence",
            "Frigate": "MIT ; nom et logo sont des marques"
          },
          {
            "Critère": "Plateforme",
            "Frigate": "Docker sous Linux et autres"
          },
          {
            "Critère": "Détecte les objets",
            "Frigate": "Oui"
          },
          {
            "Critère": "Prix",
            "Frigate": "Gratuit ; Frigate+ 50 USD par an"
          },
          {
            "Critère": "Société",
            "Frigate": "Frigate, Inc."
          }
        ],
        "note": "Prix en dollars US ; les prix en France peuvent varier."
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "Ce que fait Frigate",
        "content": [
          "**Frigate lit les flux des caméras, repère le mouvement, détecte les objets dans ces zones et enregistre des clips.** Une interface web montre le direct, les événements et les enregistrements.",
          "La documentation indique qu’un processeur Intel avec AVX et AVX2 capable de faire tourner Debian devrait convenir, et cite un mini-PC N100 pour plusieurs caméras 1080p à activité faible ou moyenne.",
          "Le décodage vidéo et la détection sont deux charges distinctes ; un accélérateur ne règle pas à lui seul le décodage."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Frigate",
        "numberedItems": [
          "Préparez une machine Linux ; le [guide de démarrage](https://docs.frigate.video/guides/getting_started) utilise Debian.",
          "Installez Docker Engine (pas Docker Desktop) et ajoutez votre utilisateur au groupe docker.",
          "Créez les dossiers `config/` et `storage/` et un `docker-compose.yml` avec l’image `ghcr.io/blakeblackshear/frigate:stable`.",
          "Lancez `docker compose up -d`, puis lisez le mot de passe admin généré avec `docker logs frigate`.",
          "Ouvrez `https://server_ip:8971`, connectez-vous en `admin` et suivez l’assistant.",
          "Ajoutez les caméras, choisissez un détecteur, activez l’enregistrement et changez le mot de passe."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Matériel requis",
        "items": [
          "**Processeur :** selon la doc, un CPU Intel avec AVX et AVX2 capable d’exécuter Debian devrait convenir.",
          "**RAM :** 4 Go pour une base avec accélérateur, 8 Go minimum avec les fonctions avancées, 16 Go recommandés avec beaucoup de caméras ([guide](https://docs.frigate.video/frigate/planning_setup)).",
          "**Détecteur :** GPU ou accélérateur vivement recommandé, dont Hailo-8, Intel OpenVINO et GPU NVIDIA.",
          "**Stockage :** un SSD ou disque local vaut mieux qu’un NAS.",
          "**Modèle de langage :** déconseillé sur CPU."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "Configurer un LLM local avec Ollama",
        "content": [
          "**Téléchargez d’abord le modèle dans Ollama, puis indiquez-le à Frigate.** La documentation recommande des modèles de vision comme `qwen3-vl` et déconseille le CPU."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "`genai:` / `ollama:`",
            "Rôle": "Nom du bloc fournisseur"
          },
          {
            "Réglage": "`provider: ollama`",
            "Rôle": "Utiliser un serveur Ollama local"
          },
          {
            "Réglage": "`base_url: http://localhost:11434`",
            "Rôle": "Adresse d’Ollama"
          },
          {
            "Réglage": "`model: qwen3-vl:4b`",
            "Rôle": "Un modèle de vision déjà téléchargé"
          },
          {
            "Réglage": "`roles: [descriptions, chat]`",
            "Rôle": "Usages du modèle"
          },
          {
            "Réglage": "`objects.genai.enabled: true`",
            "Rôle": "Active les descriptions d’objets"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Usage",
          "Modèle"
        ],
        "rows": [
          {
            "Usage": "Descriptions",
            "Modèle": "`qwen4`"
          },
          {
            "Usage": "Descriptions",
            "Modèle": "`qwen3-vl`"
          },
          {
            "Usage": "Descriptions",
            "Modèle": "`qwen3.6 / qwen3.8`"
          },
          {
            "Usage": "Descriptions",
            "Modèle": "`gemma4`"
          },
          {
            "Usage": "Descriptions (petit matériel)",
            "Modèle": "`lfm3-vl`"
          },
          {
            "Usage": "Recherche texte (intégrée)",
            "Modèle": "Jina CLIP (jinav1)"
          }
        ],
        "note": "Modèles de vision recommandés par la doc pour Ollama ou llama.cpp ; le modèle de recherche vient de Jina AI et tourne en local."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Retrouver un événement.** Recherche sémantique activée, tapez « personne en gilet jaune ».",
          "**Clips similaires.** Utilisez « Find Similar » sur un objet suivi.",
          "**Descriptions en clair.** Reliez un modèle de vision pour obtenir une description lisible et cherchable.",
          "**Maison connectée.** Déclenchez des automatisations via l’intégration Home Assistant ou MQTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Bus error au démarrage.** Docker alloue 64 Mo de mémoire partagée par défaut ; augmentez `shm-size`.",
          "**Image MJPEG verte ou cassée.** Largeur et hauteur sont souvent mal réglées.",
          "**Modèle de chat pour la recherche.** Il renvoie des vecteurs, mais de mauvais résultats sans erreur.",
          "**Enregistrements illisibles.** Les caméras doivent envoyer du H.264, sinon transcodez.",
          "**Base de données sur un partage réseau.** SQLite le supporte mal ; gardez-la en local."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le traitement des caméras est local par défaut, avec quelques connexions sortantes.**"
        ],
        "items": [
          "Au démarrage, Frigate demande à GitHub la dernière version ; `telemetry.version_check: false` le désactive.",
          "Les modèles des fonctions annexes sont téléchargés une fois depuis Hugging Face ou GitHub.",
          "Les fournisseurs d’IA cloud configurés reçoivent images et requêtes.",
          "Frigate+ reçoit les images que vous envoyez pour l’entraînement.",
          "Le lecteur vidéo peut recourir à un serveur STUN de Google pour WebRTC.",
          "La recherche sémantique a besoin d’un modèle d’embeddings dédié ; un modèle de chat donne de mauvais résultats selon la documentation.",
          "Filmer des personnes peut être réglementé ; vérifiez les règles avant de viser un espace public ou partagé."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate face aux alternatives",
        "content": [
          "Ces outils répondent à des besoins voisins."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Frigate",
            "À choisir si": "Vous voulez un enregistreur auto-hébergé avec détection",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Scrypted](/fr/power-local-llm/scrypted-review)",
            "À choisir si": "Vous voulez des applis HomeKit, Google Home ou Alexa",
            "Prix": "Base gratuite, NVR payant"
          },
          {
            "Outil": "[LLM Vision](/fr/power-local-llm/llm-vision-review)",
            "À choisir si": "Vous voulez des résumés par LLM dans Home Assistant",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on chercher dans les enregistrements Frigate par texte ?",
            "a": "Oui. Avec la recherche sémantique, Frigate compare vos mots aux objets suivis grâce à un modèle Jina local."
          },
          {
            "q": "Faut-il un modèle de langage pour Frigate ?",
            "a": "Non. La détection et l’enregistrement fonctionnent sans."
          },
          {
            "q": "Quel matériel pour la détection ?",
            "a": "La documentation cite les modules Hailo-8, les puces graphiques Intel via OpenVINO et les GPU NVIDIA, entre autres. Le Google Coral n’est plus recommandé pour la plupart des nouvelles installations."
          },
          {
            "q": "Frigate+ est-il obligatoire ?",
            "a": "Non. C’est un service payant optionnel pour des modèles de détection ajustés."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Le guide d’installation inclut les Mac Apple Silicon parmi les voies prises en charge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Frigate convient bien aux adeptes de l’auto-hébergement qui veulent maîtriser la détection et acceptent d’écrire la configuration.",
          "Les réserves : mise en place longue, matériel adapté nécessaire et fonctions de langage gourmandes en mémoire."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — fonctions et licence.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — détecteurs et matériel.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — configuration du modèle.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — connexions sortantes.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — version 0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — service de modèles optionnel.",
          "[Recherche sémantique](https://docs.frigate.video/configuration/semantic_search) — recherche locale.",
          "[Démarrage](https://docs.frigate.video/guides/getting_started) — installation.",
          "[Préparer l’installation](https://docs.frigate.video/frigate/planning_setup) — RAM et stockage.",
          "[Dépannage](https://docs.frigate.video/troubleshooting/faqs) — erreurs courantes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Frigate avec Home Assistant : installation](/fr/smart-home/frigate-nvr-home-assistant-setup) — mise en place pas à pas.",
          "[Caméras de sécurité à IA locale](/fr/smart-home/local-ai-security-camera) — des caméras qui restent en local.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-ja.webp",
    "title": "Frigateレビュー：言葉で検索できるローカルNVR",
    "seoTitle": "Frigateレビュー：言葉で検索できるローカルNVR",
    "intro": "Frigateは、自分の機器でIPカメラ映像の物体を検知する無料のオープンソース録画サーバーです。特長は、探したい内容を言葉で書いて出来事を検索でき、ローカル言語モデルで説明文も付けられることです。",
    "metaDescription": "Frigateレビュー。カメラの出来事を言葉で検索できる無料のローカルNVRです。Ollamaによる説明も任意で追加できます。導入手順、必要な機器、つまずき方を解説します。",
    "twitterDescription": "Frigateレビュー。カメラの出来事を言葉で検索できる無料のローカルNVRです。Ollamaによる説明も任意で追加できます。導入手順、必要な機器、つまずき方を解説します。",
    "audience": "クラウド契約なしで録画と検知をしたい、IPカメラ利用者やセルフホスト愛好者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate レビュー",
      "frigate ollama",
      "frigate genai",
      "ローカルnvr 物体検知",
      "セルフホストnvr"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Frigateなら、見たものを文章で入力してカメラの出来事を探せます。ローカルで動く[セマンティック検索](https://docs.frigate.video/configuration/semantic_search)が、言葉と追跡した物体を照合します。** リアルタイム物体検知を備えた無料のセルフホスト録画サーバーで、Ollamaやllama.cppのモデルによるイベント説明も任意で追加できます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Frigateを試す理由は？",
        "answer": "「黄色いベストの人」のような普通の言葉で自分のカメラの出来事を検索でき、検索モデルはローカルで動きます。検知と録画は無料でセルフホストです。",
        "bullets": [
          "追跡した物体を文章で検索（有効化が必要）",
          "ローカルの視覚モデルによる任意の説明文",
          "Home Assistantと連携、MITライセンス"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-frigate"
      },
      {
        "label": "Frigateの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルLLMの設定",
        "anchor": "ai-features"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制限",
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
            "text": "Frigateなら、見たものを文章で入力してカメラの出来事を探せます。ローカルで動くセマンティック検索が、言葉と追跡した物体を照合します。"
          },
          {
            "type": "plain-terms",
            "text": "自宅の機器でカメラ映像を見て、人や車などを見つけると録画します。"
          }
        ],
        "items": [
          "追跡した物体を文章で検索。モデルはローカルで動作（初期設定はオフ）",
          "録画と検知に常時のインターネット接続は不要です。",
          "Intel内蔵GPU、Hailoモジュール、NVIDIA GPUなどの検知用ハードウェアが推奨されます。",
          "意味検索、顔認識、ナンバープレート認識は有効にするまで動きません。",
          "Home Assistantと連携します。",
          "バージョン0.18.4はセキュリティ更新です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはFrigateを実機で試していません。本レビューはプロジェクトのリポジトリ、ドキュメント、リリースページに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Frigateの入手",
        "content": [
          "**FrigateはDockerコンテナとして配布され、Docker Composeが推奨です。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[frigate.video](https://frigate.video)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのFrigate](https://github.com/blakeblackshear/frigate)"
          },
          {
            "項目": "導入ガイド",
            "リンク": "[導入ドキュメント](https://docs.frigate.video/frigate/installation)"
          },
          {
            "項目": "LLMの設定",
            "リンク": "[GenAIドキュメント](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "項目": "Frigate+（任意・有料）",
            "リンク": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "Windowsは公式サポート外です。デスクトップ用インストーラーは見つからず、2026年12月18日時点でfrigate.videoにプライバシーポリシーへのリンクはありませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一覧",
        "columns": [
          "項目",
          "Frigate"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Frigate": "v0.18.4"
          },
          {
            "項目": "最終更新",
            "Frigate": "2026年12月31日（0.19.0ベータあり、安定版は0.18.4）"
          },
          {
            "項目": "ライセンス",
            "Frigate": "MIT。名称とロゴは商標"
          },
          {
            "項目": "対応環境",
            "Frigate": "Linuxなど上のDocker"
          },
          {
            "項目": "物体検知",
            "Frigate": "対応"
          },
          {
            "項目": "価格",
            "Frigate": "無料。Frigate+は年50米ドル"
          },
          {
            "項目": "会社",
            "Frigate": "Frigate, Inc."
          }
        ],
        "note": "価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "Frigateでできること",
        "content": [
          "**Frigateはカメラ映像を読み込み、動きを検出し、その領域で物体検知を行ってクリップを録画します。** ブラウザ画面でライブ映像、イベント、録画を確認できます。",
          "文書では、Debianが動くAVX・AVX2対応のIntel CPUなら動作するはずとし、例として小型のN100ミニPCを、動きが少〜中程度の複数の1080pカメラ向けに挙げています。",
          "映像のデコードと物体検知は別の負荷で、アクセラレーターだけではデコードは解決しません。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Frigateの導入手順",
        "numberedItems": [
          "Linuxマシンを用意します。[入門ガイド](https://docs.frigate.video/guides/getting_started)はDebianを使います。",
          "Docker Engine（Docker Desktopではありません）を入れ、ユーザーをdockerグループに追加します。",
          "`config/`と`storage/`フォルダー、`ghcr.io/blakeblackshear/frigate:stable`を使う`docker-compose.yml`を作ります。",
          "`docker compose up -d`を実行し、生成された管理者パスワードを`docker logs frigate`で確認します。",
          "`https://server_ip:8971`を開いて`admin`でログインし、ウィザードに従います。",
          "カメラを追加して検出器を選び、録画を有効にし、パスワードを変更します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**CPU：** ドキュメントによると、AVXとAVX2に対応しDebianが動くIntel CPUなら動作するはずです。",
          "**RAM：** 検出用アクセラレーターを使う基本構成で4GB、追加機能ありで最低8GB、カメラが多い場合は16GB推奨（[計画ガイド](https://docs.frigate.video/frigate/planning_setup)）。",
          "**検出器：** GPUやAIアクセラレーターを強く推奨。Hailo-8、Intel OpenVINO、NVIDIA GPUなど。",
          "**ストレージ：** NASよりローカルのSSDやHDDを推奨。",
          "**言語モデル：** CPUでの実行は非推奨。"
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "OllamaでローカルLLMを設定",
        "content": [
          "**先にOllamaでモデルを取得してから、Frigateに指定します。** 文書は`qwen3-vl`などの視覚モデルを推奨し、CPUでの実行は非推奨です。"
        ],
        "columns": [
          "設定",
          "役割"
        ],
        "rows": [
          {
            "設定": "`genai:` / `ollama:`",
            "役割": "プロバイダー定義の名前"
          },
          {
            "設定": "`provider: ollama`",
            "役割": "ローカルのOllamaを使う"
          },
          {
            "設定": "`base_url: http://localhost:11434`",
            "役割": "Ollamaの場所"
          },
          {
            "設定": "`model: qwen3-vl:4b`",
            "役割": "取得済みの視覚モデル"
          },
          {
            "設定": "`roles: [descriptions, chat]`",
            "役割": "モデルの用途"
          },
          {
            "設定": "`objects.genai.enabled: true`",
            "役割": "物体の説明を有効化"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "用途",
          "モデル"
        ],
        "rows": [
          {
            "用途": "説明文",
            "モデル": "`qwen4`"
          },
          {
            "用途": "説明文",
            "モデル": "`qwen3-vl`"
          },
          {
            "用途": "説明文",
            "モデル": "`qwen3.6 / qwen3.8`"
          },
          {
            "用途": "説明文",
            "モデル": "`gemma4`"
          },
          {
            "用途": "説明文（低性能機向け）",
            "モデル": "`lfm3-vl`"
          },
          {
            "用途": "テキスト検索（内蔵）",
            "モデル": "Jina CLIP (jinav1)"
          }
        ],
        "note": "OllamaやLlama.cpp向けにドキュメントが推奨する視覚モデルです。検索モデルはJina AI製でローカル実行します。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**過去の出来事を探す。** セマンティック検索を有効にし、「黄色いベストを着た人」のように入力します。",
          "**似た映像を探す。** 追跡した物体で「Find Similar」を使います。",
          "**読める説明文。** 視覚モデルを接続し、読めて検索もできる説明を付けます。",
          "**スマートホーム。** Home Assistant連携やMQTTで検知を自動化に使います。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**起動時のBus error。** Dockerの共有メモリは既定で64MBです。`shm-size`を増やします。",
          "**MJPEG映像が緑や崩れた表示。** 幅と高さの設定違いが多い原因です。",
          "**検索にチャットモデルを使う。** ベクトルは返っても、エラーなしに精度が落ちます。",
          "**録画が再生できない。** カメラはH.264を送るか、トランスコードします。",
          "**データベースをネットワーク共有に置く。** SQLiteは苦手なので内蔵ドライブに置きます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**カメラ処理は初期状態でローカルですが、外部への接続もあります。**"
        ],
        "items": [
          "起動時にGitHubへ最新版を問い合わせます。`telemetry.version_check: false`で無効化できます。",
          "追加機能のモデルはHugging FaceやGitHubから一度だけ取得します。",
          "クラウドAIを設定した場合、画像と指示がその事業者に送られます。",
          "Frigate+には学習用にアップロードした画像が送られます。",
          "映像プレーヤーはWebRTCでGoogleのSTUNサーバーを使うことがあります。",
          "意味検索には専用の埋め込みモデルが必要で、チャットモデルでは精度が低いと文書は注意しています。",
          "人の撮影は法律で制限される場合があります。公共や共用の場所を映す前に規則を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigateと代替ツールの比較",
        "content": [
          "いずれも関連するカメラ用途を扱います。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Frigate",
            "向いている場合": "検知付きの録画を自前で運用したい",
            "価格": "無料"
          },
          {
            "ツール": "[Scrypted](/ja/power-local-llm/scrypted-review)",
            "向いている場合": "HomeKit、Google Home、Alexa向けのアプリが欲しい",
            "価格": "基本無料、NVRは有料"
          },
          {
            "ツール": "[LLM Vision](/ja/power-local-llm/llm-vision-review)",
            "向いている場合": "Home Assistant内でLLM要約が欲しい",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Frigateの録画は文章で検索できますか？",
            "a": "はい。セマンティック検索を有効にすると、ローカルで動くJinaモデルが言葉と追跡した物体を照合します。"
          },
          {
            "q": "Frigateに言語モデルは必要ですか？",
            "a": "いいえ。検知と録画はモデルなしで動きます。"
          },
          {
            "q": "検知にはどの機材がよいですか？",
            "a": "文書はHailo-8モジュール、OpenVINOを使うIntel GPU、NVIDIA GPUなどを挙げています。Google Coralは多くの新規構成で非推奨になりました。"
          },
          {
            "q": "Frigate+は必須ですか？",
            "a": "いいえ。環境に合わせた検知モデルを得るための任意の有料サービスです。"
          },
          {
            "q": "Macで動きますか？",
            "a": "導入文書の対応方法にApple SiliconのMacが含まれています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Frigateは、カメラの検知を自分で管理したく、設定ファイルの記述をいとわない人に適しています。",
          "留意点は、導入に時間がかかること、性能には適切な機材が必要なこと、言語モデル機能でメモリ需要が増えることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — 機能とライセンス.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — 検知器と機材.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — 言語モデルの設定.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — 外部への接続.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — バージョン0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — 任意のモデルサービス.",
          "[セマンティック検索](https://docs.frigate.video/configuration/semantic_search) — ローカル検索。",
          "[入門ガイド](https://docs.frigate.video/guides/getting_started) — 導入手順。",
          "[構成の計画](https://docs.frigate.video/frigate/planning_setup) — RAMと保存先。",
          "[トラブルシューティング](https://docs.frigate.video/troubleshooting/faqs) — よくあるエラー。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FrigateとHome Assistantの設定](/ja/smart-home/frigate-nvr-home-assistant-setup) — 手順を追った導入.",
          "[ローカルAI防犯カメラ](/ja/smart-home/local-ai-security-camera) — ローカルで完結するカメラ.",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-zh.webp",
    "title": "Frigate 评测：用一句话搜索摄像头里的事件",
    "seoTitle": "Frigate 评测：用一句话搜索摄像头里的事件",
    "intro": "Frigate 是一款免费开源的网络录像机，在你自己的硬件上检测 IP 摄像头画面中的目标。亮点是：用文字描述想找的内容就能搜索事件，还可让本地语言模型为事件写描述。",
    "metaDescription": "Frigate 评测：免费的本地网络录像系统，可以用文字搜索摄像头事件，并可选用 Ollama 生成描述。本文介绍安装步骤、硬件要求与常见错误。",
    "twitterDescription": "Frigate 评测：免费的本地网络录像系统，可以用文字搜索摄像头事件，并可选用 Ollama 生成描述。本文介绍安装步骤、硬件要求与常见错误。",
    "audience": "想不订阅云服务就能录像和检测的IP摄像头用户与自托管爱好者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate评测",
      "frigate ollama",
      "frigate genai",
      "本地nvr目标检测",
      "自托管监控录像"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**用 Frigate，输入你看到的内容就能找到摄像头事件：本地运行的[语义搜索](https://docs.frigate.video/configuration/semantic_search)会把你的文字与已跟踪目标进行匹配。** 它是免费自托管的录像系统，支持实时目标检测，还可选用 Ollama 或 llama.cpp 模型描述事件。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试 Frigate？",
        "answer": "可以用日常语言搜索自己摄像头的事件，例如“穿黄色马甲的人”，而且搜索模型在本地运行。检测和录像免费且自托管。",
        "bullets": [
          "按文字搜索已跟踪目标（需先启用）",
          "可选的本地视觉模型事件描述",
          "支持 Home Assistant；MIT 许可证"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取Frigate",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-frigate"
      },
      {
        "label": "Frigate 安装步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "配置本地大模型",
        "anchor": "ai-features"
      },
      {
        "label": "支持的本地模型",
        "anchor": "local-models"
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
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "用 Frigate，输入你看到的内容就能找到摄像头事件：本地运行的语义搜索会把你的文字与已跟踪目标进行匹配。"
          },
          {
            "type": "plain-terms",
            "text": "它在你自己的设备上查看摄像头画面，看到人、车等目标时录像。"
          }
        ],
        "items": [
          "按文字搜索已跟踪目标，模型本地运行（默认关闭）",
          "录像和检测不需要持续联网。",
          "建议使用Intel核显、Hailo模块或NVIDIA GPU等检测硬件。",
          "语义搜索、人脸识别和车牌识别默认关闭。",
          "可与Home Assistant配合。",
          "0.18.4是一个安全更新版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Frigate 进行实测。本评测依据项目仓库、文档和发布页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取Frigate",
        "content": [
          "**Frigate以Docker容器形式发布，推荐使用Docker Compose。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[frigate.video](https://frigate.video)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub上的Frigate](https://github.com/blakeblackshear/frigate)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装文档](https://docs.frigate.video/frigate/installation)"
          },
          {
            "项目": "大模型配置",
            "链接": "[GenAI文档](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "项目": "Frigate+（可选付费）",
            "链接": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "官方不支持Windows。未找到桌面安装包，截至2026年12月18日frigate.video上也没有隐私政策链接。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "Frigate"
        ],
        "rows": [
          {
            "项目": "版本",
            "Frigate": "v0.18.4"
          },
          {
            "项目": "最近更新",
            "Frigate": "2026年12月31日（0.19.0 测试版已发布，稳定版为 0.18.4）"
          },
          {
            "项目": "许可证",
            "Frigate": "MIT；名称和标志为商标"
          },
          {
            "项目": "平台",
            "Frigate": "Linux等系统上的Docker"
          },
          {
            "项目": "自行检测目标",
            "Frigate": "是"
          },
          {
            "项目": "价格",
            "Frigate": "免费；Frigate+每年50美元"
          },
          {
            "项目": "公司",
            "Frigate": "Frigate, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "Frigate能做什么",
        "content": [
          "**Frigate读取摄像头视频流，发现运动后在该区域做目标检测并录制片段。** 网页界面可查看实时画面、事件和录像。",
          "文档称能运行Debian且支持AVX和AVX2的Intel CPU应可胜任，并以一台小型N100迷你主机为例，可处理活动量低到中等的多路1080p摄像头。",
          "视频解码和目标检测是两种负载，仅靠加速器并不能解决解码问题。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Frigate 安装步骤",
        "numberedItems": [
          "准备一台 Linux 主机，[入门指南](https://docs.frigate.video/guides/getting_started)使用 Debian。",
          "安装 Docker Engine（不是 Docker Desktop），并把用户加入 docker 组。",
          "创建 `config/`、`storage/` 文件夹和使用 `ghcr.io/blakeblackshear/frigate:stable` 镜像的 `docker-compose.yml`。",
          "运行 `docker compose up -d`，再用 `docker logs frigate` 查看生成的管理员密码。",
          "打开 `https://server_ip:8971`，用 `admin` 登录并按向导操作。",
          "添加摄像头、选择检测器、开启录像，并修改管理员密码。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**CPU：** 文档称支持 AVX 和 AVX2、能运行 Debian 的 Intel CPU 应可使用。",
          "**内存：** 带加速器的基础配置 4 GB，启用增强功能至少 8 GB，摄像头多时建议 16 GB（[规划指南](https://docs.frigate.video/frigate/planning_setup)）。",
          "**检测器：** 强烈建议使用 GPU 或 AI 加速器，例如 Hailo-8、Intel OpenVINO 和 NVIDIA GPU。",
          "**存储：** 本地 SSD 或 HDD 优于 NAS。",
          "**语言模型：** 不建议用 CPU 运行。"
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "用Ollama配置本地大模型",
        "content": [
          "**先在Ollama中下载模型，再让Frigate指向它。** 文档推荐`qwen3-vl`等视觉模型，不建议用CPU运行。"
        ],
        "columns": [
          "设置项",
          "作用"
        ],
        "rows": [
          {
            "设置项": "`genai:` / `ollama:`",
            "作用": "服务配置块名称"
          },
          {
            "设置项": "`provider: ollama`",
            "作用": "使用本地Ollama"
          },
          {
            "设置项": "`base_url: http://localhost:11434`",
            "作用": "Ollama监听地址"
          },
          {
            "设置项": "`model: qwen3-vl:4b`",
            "作用": "已下载的视觉模型"
          },
          {
            "设置项": "`roles: [descriptions, chat]`",
            "作用": "模型的用途"
          },
          {
            "设置项": "`objects.genai.enabled: true`",
            "作用": "开启目标描述"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "支持的本地模型",
        "columns": [
          "用途",
          "模型"
        ],
        "rows": [
          {
            "用途": "事件描述",
            "模型": "`qwen4`"
          },
          {
            "用途": "事件描述",
            "模型": "`qwen3-vl`"
          },
          {
            "用途": "事件描述",
            "模型": "`qwen3.6 / qwen3.8`"
          },
          {
            "用途": "事件描述",
            "模型": "`gemma4`"
          },
          {
            "用途": "事件描述（低配硬件）",
            "模型": "`lfm3-vl`"
          },
          {
            "用途": "文字搜索（内置）",
            "模型": "Jina CLIP (jinav1)"
          }
        ],
        "note": "文档为 Ollama 或 llama.cpp 推荐的视觉模型；搜索模型来自 Jina AI，在本地运行。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**查找过去的事件。** 启用语义搜索后，在搜索框输入如“穿黄色马甲的人”。",
          "**查找相似片段。** 在已跟踪目标上使用“Find Similar”。",
          "**可读的描述。** 接入视觉模型，让目标带有可阅读、可搜索的描述。",
          "**智能家居。** 通过 Home Assistant 集成或 MQTT 由检测触发自动化。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**启动时报 Bus error。** Docker 默认共享内存仅 64 MB，请按摄像头调大 `shm-size`。",
          "**MJPEG 画面发绿或错乱。** 通常是宽高配置错误。",
          "**用聊天模型做搜索。** 会返回向量，但匹配很差且不报错。",
          "**录像无法播放。** 摄像头应输出 H.264，否则需转码。",
          "**把数据库放在网络共享上。** SQLite 不适合，请放在本机硬盘。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**摄像头处理默认在本地完成，但仍有一些对外连接。**"
        ],
        "items": [
          "启动时Frigate会向GitHub查询最新版本，设置`telemetry.version_check: false`可关闭。",
          "附加功能的模型只需从Hugging Face或GitHub下载一次。",
          "若配置云端AI，服务商会收到图像和提示词。",
          "Frigate+会接收你为训练而上传的图片。",
          "视频播放器在WebRTC下可能回退到Google的STUN服务器。",
          "语义搜索需要专门的嵌入模型，文档提醒聊天模型效果很差。",
          "拍摄他人可能受法律限制；摄像头朝向公共或共用区域前请先了解规定。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate与替代工具对比",
        "content": [
          "这些工具解决相关的摄像头需求。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Frigate",
            "适合的情况": "想要带检测的自托管录像机",
            "价格": "免费"
          },
          {
            "工具": "[Scrypted](/zh/power-local-llm/scrypted-review)",
            "适合的情况": "想要HomeKit、Google Home或Alexa应用",
            "价格": "核心免费，NVR付费"
          },
          {
            "工具": "[LLM Vision](/zh/power-local-llm/llm-vision-review)",
            "适合的情况": "想在Home Assistant里用大模型摘要",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以按文字搜索 Frigate 录像吗？",
            "a": "可以。启用语义搜索后，Frigate 用本地运行的 Jina 模型把你的文字与已跟踪目标匹配。"
          },
          {
            "q": "使用Frigate必须有语言模型吗？",
            "a": "不必。检测和录像无需模型即可运行。"
          },
          {
            "q": "检测用什么硬件？",
            "a": "文档列出Hailo-8模块、通过OpenVINO使用的Intel核显和NVIDIA GPU等。Google Coral已不再推荐用于多数新装机。"
          },
          {
            "q": "必须购买Frigate+吗？",
            "a": "不必。它是可选付费服务，用于获得更贴合场景的检测模型。"
          },
          {
            "q": "能在Mac上运行吗？",
            "a": "安装文档把Apple Silicon Mac列为支持方式之一。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Frigate很适合想自己掌控摄像头检测、愿意编写配置文件的自托管用户。",
          "保留意见：配置耗时，性能依赖合适硬件，语言模型功能会增加内存需求。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — 功能与许可证.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — 检测器与硬件.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — 语言模型配置.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — 对外连接.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — 0.18.4版.",
          "[Frigate+](https://frigate.video/plus/) — 可选模型服务.",
          "[语义搜索](https://docs.frigate.video/configuration/semantic_search)——本地文字搜索。",
          "[入门指南](https://docs.frigate.video/guides/getting_started)——安装步骤。",
          "[规划指南](https://docs.frigate.video/frigate/planning_setup)——内存与存储。",
          "[故障排查](https://docs.frigate.video/troubleshooting/faqs)——常见错误。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Frigate与Home Assistant配置指南](/zh/smart-home/frigate-nvr-home-assistant-setup) — 智能家居中的分步配置.",
          "[本地AI安防摄像头](/zh/smart-home/local-ai-security-camera) — 数据留在本地的摄像头方案.",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-pt.webp",
    "title": "Frigate Review: busque nas câmeras usando palavras",
    "seoTitle": "Frigate Review: busque nas câmeras usando palavras",
    "intro": "O Frigate é um gravador de vídeo em rede gratuito e de código aberto que detecta objetos em câmeras IP no seu próprio hardware. O destaque: você busca eventos descrevendo o que procura, e um modelo de linguagem local pode descrevê-los.",
    "metaDescription": "Frigate Review: NVR local grátis em que você busca eventos com palavras, com descrições opcionais pelo Ollama. Instalação, hardware e erros comuns.",
    "twitterDescription": "Frigate Review: NVR local grátis em que você busca eventos com palavras, com descrições opcionais pelo Ollama. Instalação, hardware e erros comuns.",
    "audience": "Usuários domésticos e de auto-hospedagem com câmeras IP que querem gravar e detectar sem assinatura de nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate nvr análise",
      "frigate ollama",
      "frigate genai",
      "nvr local detecção de objetos",
      "nvr auto-hospedado"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Com o Frigate você encontra um evento da câmera digitando o que viu: a [busca semântica](https://docs.frigate.video/configuration/semantic_search), rodando localmente, compara suas palavras com os objetos rastreados.** É um gravador auto-hospedado e gratuito com detecção em tempo real; um modelo do Ollama ou llama.cpp pode descrever os eventos.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que testar o Frigate?",
        "answer": "Dá para buscar os próprios eventos com palavras comuns, como uma pessoa de colete amarelo, e o modelo de busca roda localmente. Detecção e gravação são grátis e auto-hospedadas.",
        "bullets": [
          "Busca por texto em objetos rastreados (precisa ativar)",
          "Descrições opcionais por um modelo de visão local",
          "Funciona com Home Assistant; licença MIT"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o Frigate",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-frigate"
      },
      {
        "label": "Como instalar o Frigate",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Configurar um LLM local",
        "anchor": "ai-features"
      },
      {
        "label": "Modelos locais compatíveis",
        "anchor": "local-models"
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
        "label": "Leitura relacionada",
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
            "text": "Com o Frigate você encontra um evento da câmera digitando o que viu: a busca semântica, rodando localmente, compara suas palavras com os objetos rastreados."
          },
          {
            "type": "plain-terms",
            "text": "Ele observa as câmeras no seu próprio aparelho e grava quando vê uma pessoa, um carro ou outro objeto."
          }
        ],
        "items": [
          "Busca objetos rastreados por texto; o modelo roda localmente (desligado por padrão)",
          "Gravação e detecção não exigem internet permanente.",
          "Recomenda-se hardware de detecção como iGPU Intel, módulo Hailo ou GPU NVIDIA.",
          "Busca semântica e reconhecimento de rostos e placas ficam desligados até ativar.",
          "Funciona com o Home Assistant.",
          "A versão 0.18.4 é de segurança."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Frigate na prática. Esta análise se baseia no repositório, na documentação e nas páginas de versões."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Frigate",
        "content": [
          "**O Frigate é distribuído como contêiner Docker; o Docker Compose é o recomendado.**"
        ],
        "columns": [
          "Recurso",
          "Link"
        ],
        "rows": [
          {
            "Recurso": "Site",
            "Link": "[frigate.video](https://frigate.video)"
          },
          {
            "Recurso": "Código-fonte",
            "Link": "[Frigate no GitHub](https://github.com/blakeblackshear/frigate)"
          },
          {
            "Recurso": "Guia de instalação",
            "Link": "[Documentação de instalação](https://docs.frigate.video/frigate/installation)"
          },
          {
            "Recurso": "Configuração do LLM",
            "Link": "[Documentação GenAI](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "Recurso": "Frigate+ (opcional, pago)",
            "Link": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "O Windows não tem suporte oficial. Não foi encontrado instalador de desktop, e em 18 de dezembro de 2026 o frigate.video não trazia link de política de privacidade."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Frigate"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Frigate": "v0.18.4"
          },
          {
            "Atributo": "Última atualização",
            "Frigate": "31 de dezembro de 2026 (0.19.0 beta disponível; a estável é 0.18.4)"
          },
          {
            "Atributo": "Licença",
            "Frigate": "MIT; nome e logo são marcas"
          },
          {
            "Atributo": "Plataforma",
            "Frigate": "Docker no Linux e outros"
          },
          {
            "Atributo": "Detecta objetos",
            "Frigate": "Sim"
          },
          {
            "Atributo": "Preço",
            "Frigate": "Grátis; Frigate+ US$ 50 por ano"
          },
          {
            "Atributo": "Empresa",
            "Frigate": "Frigate, Inc."
          }
        ],
        "note": "Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "O que o Frigate faz",
        "content": [
          "**O Frigate lê as câmeras, encontra movimento, detecta objetos nessas áreas e grava trechos.** A interface no navegador mostra imagens ao vivo, eventos e gravações.",
          "A documentação diz que uma CPU Intel com AVX e AVX2 capaz de rodar Debian deve servir e cita um mini PC N100 como exemplo para várias câmeras 1080p com atividade baixa a média.",
          "Decodificar o vídeo e detectar objetos são cargas diferentes; um acelerador sozinho não resolve a decodificação."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Frigate",
        "numberedItems": [
          "Prepare um computador Linux; o [guia inicial](https://docs.frigate.video/guides/getting_started) usa Debian.",
          "Instale o Docker Engine (não o Docker Desktop) e adicione seu usuário ao grupo docker.",
          "Crie as pastas `config/` e `storage/` e um `docker-compose.yml` com a imagem `ghcr.io/blakeblackshear/frigate:stable`.",
          "Rode `docker compose up -d` e veja a senha de admin gerada com `docker logs frigate`.",
          "Abra `https://server_ip:8971`, entre como `admin` e siga o assistente.",
          "Adicione as câmeras, escolha um detector, ative a gravação e troque a senha."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**CPU:** segundo a documentação, um processador Intel com AVX e AVX2 que rode Debian deve funcionar.",
          "**RAM:** 4 GB numa configuração básica com acelerador, 8 GB no mínimo com recursos extras e 16 GB recomendados com muitas câmeras ([guia](https://docs.frigate.video/frigate/planning_setup)).",
          "**Detector:** GPU ou acelerador é muito recomendado; entre eles Hailo-8, Intel OpenVINO e GPUs NVIDIA.",
          "**Armazenamento:** SSD ou HD local é melhor que NAS.",
          "**Modelo de linguagem:** não recomendado em CPU."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "Configurar um LLM local com Ollama",
        "content": [
          "**Baixe o modelo no Ollama primeiro e aponte o Frigate para ele.** A documentação recomenda modelos de visão como o `qwen3-vl` e não recomenda rodar na CPU."
        ],
        "columns": [
          "Ajuste",
          "Para que serve"
        ],
        "rows": [
          {
            "Ajuste": "`genai:` / `ollama:`",
            "Para que serve": "Nome do bloco do provedor"
          },
          {
            "Ajuste": "`provider: ollama`",
            "Para que serve": "Usar um Ollama local"
          },
          {
            "Ajuste": "`base_url: http://localhost:11434`",
            "Para que serve": "Endereço do Ollama"
          },
          {
            "Ajuste": "`model: qwen3-vl:4b`",
            "Para que serve": "Um modelo de visão já baixado"
          },
          {
            "Ajuste": "`roles: [descriptions, chat]`",
            "Para que serve": "Para que o modelo é usado"
          },
          {
            "Ajuste": "`objects.genai.enabled: true`",
            "Para que serve": "Ativa as descrições de objetos"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais compatíveis",
        "columns": [
          "Uso",
          "Modelo"
        ],
        "rows": [
          {
            "Uso": "Descrições",
            "Modelo": "`qwen4`"
          },
          {
            "Uso": "Descrições",
            "Modelo": "`qwen3-vl`"
          },
          {
            "Uso": "Descrições",
            "Modelo": "`qwen3.6 / qwen3.8`"
          },
          {
            "Uso": "Descrições",
            "Modelo": "`gemma4`"
          },
          {
            "Uso": "Descrições (hardware fraco)",
            "Modelo": "`lfm3-vl`"
          },
          {
            "Uso": "Busca por texto (embutida)",
            "Modelo": "Jina CLIP (jinav1)"
          }
        ],
        "note": "Modelos de visão recomendados pela documentação para Ollama ou llama.cpp; o modelo de busca é da Jina AI e roda localmente."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Achar um evento antigo.** Com a busca semântica ativa, digite por exemplo \"pessoa de colete amarelo\".",
          "**Clipes parecidos.** Use \"Find Similar\" num objeto rastreado.",
          "**Descrições legíveis.** Conecte um modelo de visão para ter uma descrição que se lê e se busca.",
          "**Casa inteligente.** Use a integração com Home Assistant ou MQTT para automações."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Bus error ao iniciar.** O Docker reserva 64 MB de memória compartilhada por padrão; aumente o `shm-size`.",
          "**Imagem MJPEG verde ou quebrada.** Em geral, largura e altura estão erradas.",
          "**Modelo de chat para busca.** Retorna vetores, mas resultados ruins sem erro.",
          "**Gravações não tocam.** As câmeras devem enviar H.264 ou transcodifique.",
          "**Banco de dados em pasta de rede.** O SQLite funciona mal; guarde no disco interno."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O processamento das câmeras é local por padrão, com algumas conexões externas.**"
        ],
        "items": [
          "Ao iniciar, o Frigate consulta a versão mais recente no GitHub; `telemetry.version_check: false` desliga isso.",
          "Modelos de recursos extras são baixados uma vez do Hugging Face ou GitHub.",
          "Provedores de IA na nuvem, se configurados, recebem imagens e comandos.",
          "O Frigate+ recebe as imagens que você envia para treinamento.",
          "O player pode recorrer a um servidor STUN do Google para WebRTC.",
          "A busca semântica precisa de um modelo de embeddings próprio; a documentação avisa que um modelo de chat dá resultados ruins.",
          "Filmar pessoas pode ter restrições legais; confira as regras antes de apontar para áreas públicas ou compartilhadas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate e as alternativas",
        "content": [
          "Estas ferramentas resolvem tarefas de câmera parecidas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Frigate",
            "Escolha quando": "Você quer um gravador próprio com detecção",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Scrypted](/pt/power-local-llm/scrypted-review)",
            "Escolha quando": "Você quer apps para HomeKit, Google Home ou Alexa",
            "Preço": "Base grátis, NVR pago"
          },
          {
            "Ferramenta": "[LLM Vision](/pt/power-local-llm/llm-vision-review)",
            "Escolha quando": "Você quer resumos por LLM no Home Assistant",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para buscar nas gravações do Frigate por texto?",
            "a": "Sim. Com a busca semântica ativada, o Frigate compara suas palavras com os objetos rastreados usando um modelo Jina local."
          },
          {
            "q": "O Frigate precisa de um modelo de linguagem?",
            "a": "Não. Detecção e gravação funcionam sem ele."
          },
          {
            "q": "Qual hardware deve detectar?",
            "a": "A documentação cita módulos Hailo-8, gráficos Intel via OpenVINO e GPUs NVIDIA, entre outros. O Google Coral não é mais recomendado para a maioria das instalações novas."
          },
          {
            "q": "O Frigate+ é obrigatório?",
            "a": "Não. É um serviço pago opcional para modelos de detecção ajustados."
          },
          {
            "q": "Roda no Mac?",
            "a": "O guia de instalação inclui Macs com Apple Silicon entre os caminhos suportados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Frigate combina com quem hospeda por conta própria, quer controlar a detecção e aceita escrever configuração.",
          "As ressalvas: a instalação leva tempo, o bom desempenho exige hardware adequado e os recursos de linguagem pedem mais memória."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — recursos e licença.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — detectores e hardware.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — configuração do modelo.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — conexões externas.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — versão 0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — serviço opcional de modelos.",
          "[Busca semântica](https://docs.frigate.video/configuration/semantic_search) — busca local.",
          "[Primeiros passos](https://docs.frigate.video/guides/getting_started) — instalação.",
          "[Planejamento](https://docs.frigate.video/frigate/planning_setup) — RAM e armazenamento.",
          "[Solução de problemas](https://docs.frigate.video/troubleshooting/faqs) — erros comuns."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Frigate com Home Assistant: configuração](/pt/smart-home/frigate-nvr-home-assistant-setup) — passo a passo na casa inteligente.",
          "[Câmeras de segurança com IA local](/pt/smart-home/local-ai-security-camera) — opções de câmera que ficam locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-ar.webp",
    "title": "مراجعة Frigate: ابحث في أحداث الكاميرات بالكلمات",
    "seoTitle": "مراجعة Frigate: ابحث في أحداث الكاميرات بالكلمات",
    "intro": "Frigate مسجل فيديو شبكي مجاني ومفتوح المصدر يكشف الأجسام في بث كاميرات IP على عتادك. وأبرز ما فيه أنك تبحث عن الأحداث بوصف ما تريده، ويمكن لنموذج لغوي محلي وصفها بالكلمات.",
    "metaDescription": "مراجعة Frigate: مسجل كاميرات محلي مجاني تبحث فيه عن الأحداث بالكلمات، مع وصف اختياري عبر Ollama. خطوات التثبيت ومتطلبات العتاد والأخطاء الشائعة.",
    "twitterDescription": "مراجعة Frigate: مسجل كاميرات محلي مجاني تبحث فيه عن الأحداث بالكلمات، مع وصف اختياري عبر Ollama. خطوات التثبيت ومتطلبات العتاد والأخطاء الشائعة.",
    "audience": "أصحاب كاميرات IP ومحبو الاستضافة الذاتية الذين يريدون التسجيل والكشف دون اشتراك سحابي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "مراجعة frigate",
      "frigate ollama",
      "frigate genai",
      "مسجل محلي كشف الأجسام",
      "nvr استضافة ذاتية"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**مع Frigate تعثر على حدث من الكاميرا بكتابة ما رأيته: [البحث الدلالي](https://docs.frigate.video/configuration/semantic_search) يعمل محليًا ويطابق كلماتك مع الأجسام المتتبَّعة.** وهو مسجل مجاني تستضيفه بنفسك مع كشف فوري للأجسام، ويمكن لنموذج Ollama أو llama.cpp وصف الأحداث اختياريًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب Frigate؟",
        "answer": "لأنك تبحث في أحداث كاميراتك بكلمات عادية، مثل شخص يرتدي سترة صفراء، ويعمل نموذج البحث محليًا. الكشف والتسجيل مجانيان وتستضيفهما بنفسك.",
        "bullets": [
          "بحث نصي في الأجسام المتتبَّعة (يجب تفعيله)",
          "وصف اختياري بنموذج رؤية محلي",
          "يعمل مع Home Assistant بترخيص MIT"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Frigate",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-frigate"
      },
      {
        "label": "خطوات إعداد Frigate",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "إعداد نموذج محلي",
        "anchor": "ai-features"
      },
      {
        "label": "النماذج المحلية المدعومة",
        "anchor": "local-models"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "مع Frigate تعثر على حدث من الكاميرا بكتابة ما رأيته: البحث الدلالي يعمل محليًا ويطابق كلماتك مع الأجسام المتتبَّعة."
          },
          {
            "type": "plain-terms",
            "text": "يراقب بث كاميراتك على جهازك ويسجّل عند رؤية شخص أو سيارة أو غير ذلك."
          }
        ],
        "items": [
          "ابحث في الأجسام المتتبَّعة بالنص، والنموذج يعمل محليًا (معطل افتراضيًا)",
          "لا يحتاج التسجيل والكشف إلى اتصال دائم بالإنترنت.",
          "يُنصح بعتاد كشف مثل معالج Intel الرسومي المدمج أو وحدة Hailo أو بطاقة NVIDIA.",
          "البحث الدلالي والتعرف على الوجوه واللوحات معطلة حتى تفعّلها.",
          "يعمل مع Home Assistant.",
          "الإصدار 0.18.4 تحديث أمني."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum برنامج Frigate عمليًا. تستند هذه المراجعة إلى المستودع والوثائق وصفحات الإصدارات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Frigate",
        "content": [
          "**يُوزَّع Frigate كحاوية Docker، ويُنصح باستخدام Docker Compose.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[frigate.video](https://frigate.video)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Frigate على GitHub](https://github.com/blakeblackshear/frigate)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[وثائق التثبيت](https://docs.frigate.video/frigate/installation)"
          },
          {
            "العنصر": "إعداد النموذج",
            "الرابط": "[وثائق GenAI](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "العنصر": "Frigate+ (اختياري مدفوع)",
            "الرابط": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "لا يوجد دعم رسمي لنظام Windows. لم نعثر على مثبّت لسطح المكتب، ولم يتضمن موقع frigate.video في 18 ديسمبر 2026 رابطًا لسياسة خصوصية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Frigate"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Frigate": "v0.18.4"
          },
          {
            "السمة": "آخر تحديث",
            "Frigate": "31 ديسمبر 2026 (توجد نسخة 0.19.0 تجريبية، والمستقرة 0.18.4)"
          },
          {
            "السمة": "الترخيص",
            "Frigate": "MIT، والاسم والشعار علامتان تجاريتان"
          },
          {
            "السمة": "المنصة",
            "Frigate": "Docker على Linux وغيره"
          },
          {
            "السمة": "يكشف الأجسام",
            "Frigate": "نعم"
          },
          {
            "السمة": "السعر",
            "Frigate": "مجاني، و Frigate+ بـ 50 دولارًا سنويًا"
          },
          {
            "السمة": "الشركة",
            "Frigate": "Frigate, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "ماذا يفعل Frigate",
        "content": [
          "**يقرأ Frigate بث الكاميرات ويرصد الحركة ثم يكشف الأجسام في تلك المناطق ويسجل مقاطع.** وتعرض واجهة المتصفح البث المباشر والأحداث والتسجيلات.",
          "تقول الوثائق إن معالج Intel يدعم AVX و AVX2 ويستطيع تشغيل Debian يفترض أن يكفي، وتذكر جهازًا صغيرًا بمعالج N100 مثالًا لعدة كاميرات 1080p بنشاط منخفض إلى متوسط.",
          "فك ترميز الفيديو وكشف الأجسام حملان منفصلان، فلا يحل المسرّع وحده مشكلة فك الترميز."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Frigate",
        "numberedItems": [
          "جهّز جهاز Linux؛ ويستخدم [دليل البدء](https://docs.frigate.video/guides/getting_started) نظام Debian.",
          "ثبّت Docker Engine (وليس Docker Desktop) وأضف مستخدمك إلى مجموعة docker.",
          "أنشئ المجلدين `config/` و`storage/` وملف `docker-compose.yml` بالصورة `ghcr.io/blakeblackshear/frigate:stable`.",
          "نفّذ `docker compose up -d` ثم اقرأ كلمة مرور المدير المولّدة بالأمر `docker logs frigate`.",
          "افتح `https://server_ip:8971` وادخل باسم `admin` واتبع معالج الإعداد.",
          "أضف الكاميرات واختر كاشفًا وفعّل التسجيل ثم غيّر كلمة المرور."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**المعالج:** تقول الوثائق إن معالج Intel يدعم AVX وAVX2 ويشغّل Debian ينبغي أن يكفي.",
          "**الذاكرة:** 4 جيجابايت لإعداد أساسي مع مسرّع، و8 جيجابايت على الأقل مع الميزات الإضافية، و16 جيجابايت موصى بها مع كاميرات كثيرة ([دليل التخطيط](https://docs.frigate.video/frigate/planning_setup)).",
          "**الكاشف:** يوصى بشدة بمسرّع أو بطاقة رسوميات، ومنها Hailo-8 وIntel OpenVINO وبطاقات NVIDIA.",
          "**التخزين:** قرص محلي SSD أو HDD أفضل من NAS.",
          "**النموذج اللغوي:** لا يوصى بتشغيله على المعالج."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "إعداد نموذج محلي مع Ollama",
        "content": [
          "**نزّل النموذج في Ollama أولًا ثم وجّه Frigate إليه.** توصي الوثائق بنماذج رؤية مثل `qwen3-vl` ولا تنصح بتشغيلها على CPU."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "`genai:` / `ollama:`",
            "الغرض": "اسم كتلة المزود"
          },
          {
            "الإعداد": "`provider: ollama`",
            "الغرض": "استخدام خادم Ollama محلي"
          },
          {
            "الإعداد": "`base_url: http://localhost:11434`",
            "الغرض": "عنوان Ollama"
          },
          {
            "الإعداد": "`model: qwen3-vl:4b`",
            "الغرض": "نموذج رؤية تم تنزيله"
          },
          {
            "الإعداد": "`roles: [descriptions, chat]`",
            "الغرض": "استخدامات النموذج"
          },
          {
            "الإعداد": "`objects.genai.enabled: true`",
            "الغرض": "تفعيل وصف الأجسام"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية المدعومة",
        "columns": [
          "الاستخدام",
          "النموذج"
        ],
        "rows": [
          {
            "الاستخدام": "وصف الأحداث",
            "النموذج": "`qwen4`"
          },
          {
            "الاستخدام": "وصف الأحداث",
            "النموذج": "`qwen3-vl`"
          },
          {
            "الاستخدام": "وصف الأحداث",
            "النموذج": "`qwen3.6 / qwen3.8`"
          },
          {
            "الاستخدام": "وصف الأحداث",
            "النموذج": "`gemma4`"
          },
          {
            "الاستخدام": "وصف الأحداث (عتاد ضعيف)",
            "النموذج": "`lfm3-vl`"
          },
          {
            "الاستخدام": "البحث النصي (مدمج)",
            "النموذج": "Jina CLIP (jinav1)"
          }
        ],
        "note": "نماذج الرؤية التي توصي بها الوثائق لـ Ollama أو llama.cpp، ونموذج البحث من Jina AI ويعمل محليًا."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**العثور على حدث سابق.** بعد تفعيل البحث الدلالي اكتب مثلًا «شخص يرتدي سترة صفراء».",
          "**مقاطع مشابهة.** استخدم «Find Similar» على جسم متتبَّع.",
          "**أوصاف مقروءة.** اربط نموذج رؤية لتحصل على وصف تقرؤه وتبحث فيه.",
          "**المنزل الذكي.** شغّل الأتمتة من الاكتشافات عبر تكامل Home Assistant أو MQTT."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**خطأ Bus error عند التشغيل.** يخصص Docker افتراضيًا 64 ميجابايت للذاكرة المشتركة؛ زد `shm-size`.",
          "**صورة MJPEG خضراء أو مشوهة.** غالبًا بسبب خطأ في العرض والارتفاع.",
          "**استخدام نموذج محادثة للبحث.** يعيد متجهات لكن بنتائج ضعيفة دون رسالة خطأ.",
          "**التسجيلات لا تعمل.** يجب أن ترسل الكاميرات H.264 أو تُحوَّل الترميزات.",
          "**قاعدة البيانات على قرص شبكي.** لا يناسب SQLite؛ احفظها على القرص الداخلي."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**معالجة الكاميرات محلية افتراضيًا مع بعض الاتصالات الخارجية.**"
        ],
        "items": [
          "يسأل Frigate موقع GitHub عن أحدث إصدار عند التشغيل، ويعطّل ذلك الخيار `telemetry.version_check: false`.",
          "تُنزَّل نماذج الميزات الإضافية مرة واحدة من Hugging Face أو GitHub.",
          "إذا أعددت مزود ذكاء اصطناعي سحابي فسيستلم الصور والتعليمات.",
          "تستلم خدمة Frigate+ الصور التي ترفعها للتدريب.",
          "قد يلجأ مشغل الفيديو إلى خادم STUN من Google لتقنية WebRTC.",
          "يحتاج البحث الدلالي إلى نموذج تضمين مخصص، وتحذر الوثائق من ضعف نتائج نموذج المحادثة.",
          "قد يقيّد القانون تصوير الأشخاص، فتحقق من القواعد قبل توجيه كاميرا إلى أماكن عامة أو مشتركة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate مقارنة بالبدائل",
        "content": [
          "تعالج هذه الأدوات مهام كاميرات متقاربة."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Frigate",
            "اخترها عندما": "تريد مسجلًا تستضيفه بنفسك مع الكشف",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Scrypted](/ar/power-local-llm/scrypted-review)",
            "اخترها عندما": "تريد تطبيقات لـ HomeKit أو Google Home أو Alexa",
            "السعر": "الأساس مجاني والمسجل مدفوع"
          },
          {
            "الأداة": "[LLM Vision](/ar/power-local-llm/llm-vision-review)",
            "اخترها عندما": "تريد ملخصات LLM داخل Home Assistant",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن البحث في تسجيلات Frigate بالنص؟",
            "a": "نعم. مع تفعيل البحث الدلالي يطابق Frigate كلماتك مع الأجسام المتتبَّعة بنموذج Jina يعمل محليًا."
          },
          {
            "q": "هل يحتاج Frigate إلى نموذج لغوي؟",
            "a": "لا. يعمل الكشف والتسجيل دونه."
          },
          {
            "q": "ما العتاد المناسب للكشف؟",
            "a": "تذكر الوثائق وحدات Hailo-8 ورسوميات Intel عبر OpenVINO وبطاقات NVIDIA وغيرها. ولم يعد Google Coral موصى به لمعظم التثبيتات الجديدة."
          },
          {
            "q": "هل Frigate+ إلزامية؟",
            "a": "لا. إنها خدمة مدفوعة اختيارية لنماذج كشف مضبوطة."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "تدرج وثائق التثبيت أجهزة Mac بمعالج Apple Silicon ضمن الطرق المدعومة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Frigate من يستضيف بنفسه ويريد التحكم في كشف الكاميرات ولا يمانع كتابة الإعدادات.",
          "التحفظات: الإعداد يستغرق وقتًا، والأداء الجيد يتطلب عتادًا مناسبًا، وميزات النموذج اللغوي تزيد استهلاك الذاكرة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — الميزات والترخيص.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — الكواشف والعتاد.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — إعداد النموذج اللغوي.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — الاتصالات الخارجية.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — الإصدار 0.18.4.",
          "[Frigate+](https://frigate.video/plus/) — خدمة النماذج الاختيارية.",
          "[البحث الدلالي](https://docs.frigate.video/configuration/semantic_search) — بحث محلي.",
          "[دليل البدء](https://docs.frigate.video/guides/getting_started) — خطوات التثبيت.",
          "[تخطيط الإعداد](https://docs.frigate.video/frigate/planning_setup) — الذاكرة والتخزين.",
          "[استكشاف الأخطاء](https://docs.frigate.video/troubleshooting/faqs) — الأخطاء الشائعة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[إعداد Frigate مع Home Assistant](/ar/smart-home/frigate-nvr-home-assistant-setup) — إعداد المنزل الذكي خطوة بخطوة.",
          "[كاميرات مراقبة بذكاء اصطناعي محلي](/ar/smart-home/local-ai-security-camera) — خيارات كاميرات تبقى محلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-ko.webp",
    "title": "Frigate 리뷰: 말로 검색하는 무료 로컬 NVR",
    "seoTitle": "Frigate 리뷰: 말로 검색하는 무료 로컬 NVR",
    "intro": "Frigate는 자체 하드웨어에서 IP 카메라 영상의 객체를 감지하는 무료 오픈 소스 네트워크 녹화기입니다. 돋보이는 점은 찾는 내용을 글로 적어 이벤트를 검색할 수 있고, 로컬 언어 모델이 설명을 붙일 수 있다는 것입니다.",
    "metaDescription": "Frigate 리뷰: 카메라 이벤트를 글로 검색할 수 있는 무료 로컬 NVR입니다. Ollama 설명 기능도 선택할 수 있습니다. 설치 순서, 하드웨어 요구 사항, 흔한 실수를 정리했습니다.",
    "twitterDescription": "Frigate 리뷰: 카메라 이벤트를 글로 검색할 수 있는 무료 로컬 NVR입니다. Ollama 설명 기능도 선택할 수 있습니다. 설치 순서, 하드웨어 요구 사항, 흔한 실수를 정리했습니다.",
    "audience": "클라우드 구독 없이 녹화와 감지를 원하는 IP 카메라 사용자와 셀프호스팅 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate 리뷰",
      "frigate ollama",
      "frigate genai",
      "로컬 nvr 객체 감지",
      "셀프호스팅 nvr"
    ],
    "current_models_mentioned": [
      "qwen3-vl",
      "gemma4"
    ],
    "current_hardware_mentioned": [
      "Intel iGPU",
      "Hailo-8",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Frigate에서는 본 내용을 글로 입력해 카메라 이벤트를 찾을 수 있습니다. 로컬에서 실행되는 [시맨틱 검색](https://docs.frigate.video/configuration/semantic_search)이 입력한 말과 추적 객체를 대조합니다.** 실시간 객체 감지를 갖춘 무료 자체 호스팅 녹화기이며, Ollama나 llama.cpp 모델의 이벤트 설명도 선택할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Frigate를 써 볼 이유는 무엇입니까?",
        "answer": "\"노란 조끼를 입은 사람\" 같은 일상 표현으로 내 카메라 이벤트를 검색할 수 있고 검색 모델은 로컬에서 실행됩니다. 감지와 녹화는 무료 자체 호스팅입니다.",
        "bullets": [
          "추적 객체를 글로 검색(직접 켜야 함)",
          "로컬 비전 모델의 선택형 이벤트 설명",
          "Home Assistant 연동, MIT 라이선스"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Frigate 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-frigate"
      },
      {
        "label": "Frigate 설치 순서",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 LLM 설정",
        "anchor": "ai-features"
      },
      {
        "label": "지원하는 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "개인정보와 제한",
        "anchor": "privacy"
      },
      {
        "label": "대체 도구",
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
            "text": "Frigate에서는 본 내용을 글로 입력해 카메라 이벤트를 찾을 수 있습니다. 로컬에서 실행되는 시맨틱 검색이 입력한 말과 추적 객체를 대조합니다."
          },
          {
            "type": "plain-terms",
            "text": "내 기기에서 카메라 영상을 살펴보고 사람이나 차량 등이 보이면 녹화합니다."
          }
        ],
        "items": [
          "추적 객체를 글로 검색하며 모델은 로컬에서 실행됩니다(기본값은 꺼짐)",
          "녹화와 감지에는 상시 인터넷 연결이 필요 없습니다.",
          "Intel 내장 GPU, Hailo 모듈, NVIDIA GPU 같은 감지 하드웨어를 권장합니다.",
          "의미 검색, 얼굴 인식, 번호판 인식은 켜기 전까지 꺼져 있습니다.",
          "Home Assistant와 연동됩니다.",
          "0.18.4는 보안 업데이트 버전입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Frigate를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트 저장소, 문서, 릴리스 페이지를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Frigate 받기",
        "content": [
          "**Frigate는 Docker 컨테이너로 배포되며 Docker Compose를 권장합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[frigate.video](https://frigate.video)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Frigate](https://github.com/blakeblackshear/frigate)"
          },
          {
            "항목": "설치 안내",
            "링크": "[설치 문서](https://docs.frigate.video/frigate/installation)"
          },
          {
            "항목": "LLM 설정",
            "링크": "[GenAI 문서](https://docs.frigate.video/configuration/genai/genai_config)"
          },
          {
            "항목": "Frigate+(선택, 유료)",
            "링크": "[Frigate+](https://frigate.video/plus/)"
          }
        ],
        "note": "Windows는 공식 지원하지 않습니다. 데스크톱 설치 프로그램은 찾지 못했고, 2026년 12월 18일 기준 frigate.video에는 개인정보 처리방침 링크가 없었습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Frigate"
        ],
        "rows": [
          {
            "항목": "버전",
            "Frigate": "v0.18.4"
          },
          {
            "항목": "최종 업데이트",
            "Frigate": "2026년 12월 31일(0.19.0 베타 공개, 안정판은 0.18.4)"
          },
          {
            "항목": "라이선스",
            "Frigate": "MIT, 이름과 로고는 상표"
          },
          {
            "항목": "플랫폼",
            "Frigate": "Linux 등의 Docker"
          },
          {
            "항목": "객체 직접 감지",
            "Frigate": "예"
          },
          {
            "항목": "가격",
            "Frigate": "무료, Frigate+는 연 50달러"
          },
          {
            "항목": "회사",
            "Frigate": "Frigate, Inc."
          }
        ],
        "note": "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "whatIs": {
        "id": "what-is-frigate",
        "title": "Frigate가 하는 일",
        "content": [
          "**Frigate는 카메라 영상을 읽고 움직임을 찾은 뒤 그 영역에서 객체를 감지해 클립을 녹화합니다.** 브라우저 화면에서 실시간 영상, 이벤트, 녹화를 봅니다.",
          "문서에 따르면 Debian을 실행할 수 있는 AVX·AVX2 지원 Intel CPU면 작동할 것이며, 활동이 적거나 보통인 여러 1080p 카메라의 예로 소형 N100 미니 PC를 듭니다.",
          "영상 디코딩과 객체 감지는 별개의 부하이므로 가속기만으로는 디코딩이 해결되지 않습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Frigate 설치 순서",
        "numberedItems": [
          "Linux 장비를 준비합니다. [시작 가이드](https://docs.frigate.video/guides/getting_started)는 Debian을 사용합니다.",
          "Docker Engine(Docker Desktop 아님)을 설치하고 사용자를 docker 그룹에 추가합니다.",
          "`config/`, `storage/` 폴더와 `ghcr.io/blakeblackshear/frigate:stable` 이미지를 쓰는 `docker-compose.yml`을 만듭니다.",
          "`docker compose up -d`를 실행하고 `docker logs frigate`에서 생성된 관리자 암호를 확인합니다.",
          "`https://server_ip:8971`을 열고 `admin`으로 로그인해 설정 마법사를 따릅니다.",
          "카메라를 추가하고 감지기를 고른 뒤 녹화를 켜고 암호를 바꿉니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**CPU:** 문서에 따르면 AVX와 AVX2를 지원하고 Debian이 실행되는 Intel CPU면 동작합니다.",
          "**RAM:** 가속기를 쓰는 기본 구성 4GB, 부가 기능 사용 시 최소 8GB, 카메라가 많으면 16GB 권장([계획 가이드](https://docs.frigate.video/frigate/planning_setup)).",
          "**감지기:** GPU나 AI 가속기를 강력히 권장합니다. Hailo-8, Intel OpenVINO, NVIDIA GPU 등이 있습니다.",
          "**저장 장치:** NAS보다 로컬 SSD나 HDD를 권장합니다.",
          "**언어 모델:** CPU 실행은 권장하지 않습니다."
        ]
      },
      "details": {
        "id": "ai-features",
        "title": "Ollama로 로컬 LLM 설정",
        "content": [
          "**먼저 Ollama에서 모델을 내려받은 뒤 Frigate에 지정합니다.** 문서는 `qwen3-vl` 같은 비전 모델을 권장하며 CPU 실행은 권장하지 않습니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "`genai:` / `ollama:`",
            "용도": "제공자 블록 이름"
          },
          {
            "설정": "`provider: ollama`",
            "용도": "로컬 Ollama 서버 사용"
          },
          {
            "설정": "`base_url: http://localhost:11434`",
            "용도": "Ollama 주소"
          },
          {
            "설정": "`model: qwen3-vl:4b`",
            "용도": "내려받은 비전 모델"
          },
          {
            "설정": "`roles: [descriptions, chat]`",
            "용도": "모델의 용도"
          },
          {
            "설정": "`objects.genai.enabled: true`",
            "용도": "객체 설명 켜기"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "지원하는 로컬 모델",
        "columns": [
          "용도",
          "모델"
        ],
        "rows": [
          {
            "용도": "이벤트 설명",
            "모델": "`qwen4`"
          },
          {
            "용도": "이벤트 설명",
            "모델": "`qwen3-vl`"
          },
          {
            "용도": "이벤트 설명",
            "모델": "`qwen3.6 / qwen3.8`"
          },
          {
            "용도": "이벤트 설명",
            "모델": "`gemma4`"
          },
          {
            "용도": "이벤트 설명(저사양)",
            "모델": "`lfm3-vl`"
          },
          {
            "용도": "텍스트 검색(내장)",
            "모델": "Jina CLIP (jinav1)"
          }
        ],
        "note": "문서가 Ollama나 llama.cpp용으로 권장하는 비전 모델입니다. 검색 모델은 Jina AI 제품이며 로컬에서 실행됩니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**지난 이벤트 찾기.** 시맨틱 검색을 켠 뒤 \"노란 조끼를 입은 사람\"처럼 입력합니다.",
          "**비슷한 영상 찾기.** 추적 객체에서 \"Find Similar\"를 사용합니다.",
          "**읽을 수 있는 설명.** 비전 모델을 연결해 읽고 검색할 수 있는 설명을 붙입니다.",
          "**스마트 홈.** Home Assistant 연동이나 MQTT로 감지를 자동화에 씁니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**시작 시 Bus error.** Docker 공유 메모리 기본값은 64MB입니다. `shm-size`를 늘리십시오.",
          "**MJPEG 화면이 초록색이거나 깨짐.** 대개 너비와 높이 설정이 잘못되었습니다.",
          "**검색에 채팅 모델 사용.** 벡터는 나오지만 오류 없이 결과가 나빠집니다.",
          "**녹화가 재생되지 않음.** 카메라는 H.264를 보내거나 트랜스코딩해야 합니다.",
          "**네트워크 공유에 데이터베이스 저장.** SQLite에 맞지 않으니 내부 디스크에 두십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제한",
        "content": [
          "**카메라 처리는 기본적으로 로컬이지만 일부 외부 연결이 있습니다.**"
        ],
        "items": [
          "시작할 때 GitHub에서 최신 버전을 확인합니다. `telemetry.version_check: false`로 끌 수 있습니다.",
          "부가 기능 모델은 Hugging Face나 GitHub에서 한 번 내려받습니다.",
          "클라우드 AI 제공자를 설정하면 이미지와 프롬프트가 전달됩니다.",
          "Frigate+는 학습용으로 올린 이미지를 받습니다.",
          "영상 플레이어는 WebRTC에서 Google STUN 서버를 대체로 사용할 수 있습니다.",
          "의미 검색에는 별도의 임베딩 모델이 필요하며, 문서는 채팅 모델의 결과가 나쁘다고 경고합니다.",
          "사람 촬영은 법적으로 제한될 수 있으니 공공 또는 공용 공간을 비추기 전에 규정을 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Frigate와 대체 도구",
        "content": [
          "모두 관련된 카메라 작업을 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Frigate",
            "이럴 때 선택": "감지 기능이 있는 자체 녹화기를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Scrypted](/ko/power-local-llm/scrypted-review)",
            "이럴 때 선택": "HomeKit, Google Home, Alexa 앱을 원할 때",
            "가격": "기본 무료, NVR 유료"
          },
          {
            "도구": "[LLM Vision](/ko/power-local-llm/llm-vision-review)",
            "이럴 때 선택": "Home Assistant에서 LLM 요약을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Frigate 녹화를 글로 검색할 수 있습니까?",
            "a": "네. 시맨틱 검색을 켜면 로컬에서 실행되는 Jina 모델이 입력한 말과 추적 객체를 대조합니다."
          },
          {
            "q": "Frigate에 언어 모델이 꼭 필요합니까?",
            "a": "아니요. 감지와 녹화는 모델 없이 작동합니다."
          },
          {
            "q": "감지용 하드웨어는 무엇이 좋습니까?",
            "a": "문서는 Hailo-8 모듈, OpenVINO를 통한 Intel 그래픽, NVIDIA GPU 등을 나열합니다. Google Coral은 대부분의 신규 설치에 더 이상 권장되지 않습니다."
          },
          {
            "q": "Frigate+가 필수입니까?",
            "a": "아니요. 맞춤형 감지 모델을 위한 선택형 유료 서비스입니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "설치 문서는 Apple Silicon Mac을 지원 방식에 포함합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Frigate는 카메라 감지를 직접 관리하고 설정 파일 작성을 감수할 수 있는 셀프호스팅 사용자에게 잘 맞습니다.",
          "유의할 점은 설정에 시간이 걸리고, 성능에는 적절한 하드웨어가 필요하며, 언어 모델 기능은 메모리를 더 요구한다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/blakeblackshear/frigate) — 기능과 라이선스.",
          "[Hardware](https://docs.frigate.video/frigate/hardware) — 감지기와 하드웨어.",
          "[GenAI configuration](https://docs.frigate.video/configuration/genai/genai_config) — 언어 모델 설정.",
          "[Network requirements](https://docs.frigate.video/frigate/network_requirements) — 외부 연결.",
          "[Releases](https://github.com/blakeblackshear/frigate/releases) — 0.18.4 버전.",
          "[Frigate+](https://frigate.video/plus/) — 선택형 모델 서비스.",
          "[시맨틱 검색](https://docs.frigate.video/configuration/semantic_search) — 로컬 검색.",
          "[시작 가이드](https://docs.frigate.video/guides/getting_started) — 설치 순서.",
          "[구성 계획](https://docs.frigate.video/frigate/planning_setup) — RAM과 저장 장치.",
          "[문제 해결](https://docs.frigate.video/troubleshooting/faqs) — 흔한 오류."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Frigate와 Home Assistant 설정](/ko/smart-home/frigate-nvr-home-assistant-setup) — 스마트 홈 단계별 설정.",
          "[로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera) — 데이터가 로컬에 남는 카메라.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
