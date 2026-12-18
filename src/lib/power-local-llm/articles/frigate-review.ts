// Frigate Review: local NVR with optional local LLM descriptions
// Slug: frigate-review
// Facts read 2026-12-18 from the repository and documentation. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-18).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-en.webp",
    "title": "Frigate Review: Local NVR with AI Object Detection",
    "seoTitle": "Frigate Review: Local NVR with Optional Local LLM",
    "intro": "Frigate is a free, open-source network video recorder that detects objects in IP camera feeds on your own hardware. A local language model can be added to describe events. This review covers hardware, the AI setup, what goes online and what to compare.",
    "metaDescription": "Frigate is a free, self-hosted NVR with local object detection and optional event descriptions from a local model. Hardware, setup and limits.",
    "twitterDescription": "Frigate review: local camera detection with an optional local LLM. Sources checked, not hands-on tested.",
    "audience": "Home users and self-hosters with IP cameras who want recording and detection without a cloud subscription.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "frigate nvr review",
    "targetKeywords": [
      "frigate nvr review",
      "frigate ollama",
      "frigate genai",
      "local nvr object detection",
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
    "leadAnswerBlock": "**Frigate is a self-hosted video recorder that runs object detection on your own hardware, with an optional local language model for event descriptions.** This review is based on the repository and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Frigate use a local LLM?",
        "answer": "Only if you turn it on. Object detection is classic computer vision; a vision language model in Ollama or llama.cpp can then describe events.",
        "bullets": [
          "Free under the MIT licence; the optional Frigate+ model service costs $50 a year.",
          "Runs in Docker, mainly on Linux.",
          "Descriptions from a language model are off by default."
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
        "label": "Local LLM Setup",
        "anchor": "ai-features"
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
            "text": "Frigate is an open-source NVR with real-time object detection for IP cameras."
          },
          {
            "type": "plain-terms",
            "text": "It watches your camera streams on your own box and records when it sees a person, car or other object."
          }
        ],
        "items": [
          "Core recording and detection need no permanent internet connection.",
          "Detection hardware such as an Intel iGPU, a Hailo module or an NVIDIA GPU is recommended.",
          "Semantic search, face recognition and licence plate recognition are off until enabled.",
          "Works with Home Assistant.",
          "Version 0.18.4 is a security release."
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
            "Frigate": "18 December 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Camera processing is local by default, with some outbound connections.** PromptQuorum did not inspect the traffic."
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
          "[Frigate+](https://frigate.video/plus/) — optional model service."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-de.webp",
    "title": "Frigate Test: Lokaler NVR mit KI-Objekterkennung",
    "seoTitle": "Frigate Test: Lokaler NVR mit optionalem lokalem LLM",
    "intro": "Frigate ist ein kostenloser Open-Source-Videorekorder, der Objekte in IP-Kamerabildern auf eigener Hardware erkennt. Ein lokales Sprachmodell kann Ereignisse beschreiben. Dieser Test zeigt Hardware, KI-Einrichtung, Datenverkehr und Alternativen.",
    "metaDescription": "Frigate ist ein kostenloser, selbst gehosteter NVR mit lokaler Objekterkennung und optionalen Ereignisbeschreibungen durch ein lokales Modell.",
    "twitterDescription": "Frigate im Test: lokale Kameraerkennung mit optionalem lokalem LLM. Quellen geprüft, nicht selbst getestet.",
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
    "leadAnswerBlock": "**Frigate ist ein selbst gehosteter Videorekorder mit Objekterkennung auf eigener Hardware und optionalem lokalem Sprachmodell für Ereignisbeschreibungen.** Dieser Test stützt sich auf Repository und Dokumentation, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Nutzt Frigate ein lokales LLM?",
        "answer": "Nur, wenn Sie es einschalten. Die Objekterkennung ist klassische Bildverarbeitung; ein Vision-Sprachmodell in Ollama oder llama.cpp kann Ereignisse beschreiben.",
        "bullets": [
          "Kostenlos unter MIT-Lizenz; der optionale Modelldienst Frigate+ kostet 50 USD pro Jahr.",
          "Läuft in Docker, vor allem unter Linux.",
          "Beschreibungen durch ein Sprachmodell sind standardmäßig aus."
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
        "label": "Lokales LLM einrichten",
        "anchor": "ai-features"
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
            "text": "Frigate ist ein Open-Source-NVR mit Echtzeit-Objekterkennung für IP-Kameras."
          },
          {
            "type": "plain-terms",
            "text": "Es wertet Ihre Kamerabilder auf dem eigenen Gerät aus und zeichnet auf, wenn es eine Person, ein Auto oder anderes erkennt."
          }
        ],
        "items": [
          "Aufzeichnung und Erkennung brauchen keine dauerhafte Internetverbindung.",
          "Empfohlen wird Erkennungshardware wie eine Intel-iGPU, ein Hailo-Modul oder eine NVIDIA-GPU.",
          "Semantische Suche, Gesichts- und Kennzeichenerkennung sind erst nach Aktivierung aktiv.",
          "Arbeitet mit Home Assistant zusammen.",
          "Version 0.18.4 ist ein Sicherheitsupdate."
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
            "Frigate": "18. Dezember 2026"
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
        ]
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
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Kameraverarbeitung läuft standardmäßig lokal, mit einigen ausgehenden Verbindungen.** PromptQuorum hat den Datenverkehr nicht untersucht."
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
          "[Frigate+](https://frigate.video/plus/) — optionaler Modelldienst."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-es.webp",
    "title": "Frigate: NVR local con detección de objetos por IA",
    "seoTitle": "Frigate: NVR local con LLM local opcional para cámaras",
    "intro": "Frigate es un grabador de vídeo en red gratuito y de código abierto que detecta objetos en cámaras IP con tu propio hardware. Un modelo de lenguaje local puede describir los eventos. Aquí ves el hardware, la configuración, qué sale a internet y las alternativas.",
    "metaDescription": "Frigate es un NVR gratuito y autoalojado con detección de objetos local y descripciones opcionales con un modelo local. Hardware, ajustes y límites.",
    "twitterDescription": "Análisis de Frigate: detección local en cámaras con LLM local opcional. Fuentes revisadas, sin pruebas propias.",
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
    "leadAnswerBlock": "**Frigate es un grabador autoalojado que detecta objetos en tu propio hardware, con un modelo de lenguaje local opcional para describir eventos.** Este análisis se basa en el repositorio y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Usa Frigate un LLM local?",
        "answer": "Solo si lo activas. La detección es visión por computador clásica; un modelo de visión y lenguaje en Ollama o llama.cpp puede describir los eventos.",
        "bullets": [
          "Gratis con licencia MIT; el servicio opcional Frigate+ cuesta 50 USD al año.",
          "Funciona en Docker, sobre todo en Linux.",
          "Las descripciones con modelo de lenguaje vienen desactivadas."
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
        "label": "Configurar un LLM local",
        "anchor": "ai-features"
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
            "text": "Frigate es un NVR de código abierto con detección de objetos en tiempo real para cámaras IP."
          },
          {
            "type": "plain-terms",
            "text": "Vigila las cámaras en tu propio equipo y graba cuando ve una persona, un coche u otro objeto."
          }
        ],
        "items": [
          "La grabación y la detección no necesitan conexión permanente a internet.",
          "Se recomienda hardware de detección como una iGPU Intel, un módulo Hailo o una GPU NVIDIA.",
          "La búsqueda semántica y el reconocimiento de caras y matrículas están desactivados hasta activarlos.",
          "Se integra con Home Assistant.",
          "La versión 0.18.4 es de seguridad."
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
            "Frigate": "18 de diciembre de 2026"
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
        ]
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El procesamiento de cámaras es local por defecto, con algunas conexiones salientes.** PromptQuorum no ha inspeccionado el tráfico."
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
          "[Frigate+](https://frigate.video/plus/) — servicio opcional de modelos."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-fr.webp",
    "title": "Frigate : NVR local avec détection d’objets par IA",
    "seoTitle": "Frigate : un NVR local avec LLM local pour vos caméras",
    "intro": "Frigate est un enregistreur vidéo réseau gratuit et open source qui détecte les objets de caméras IP sur votre matériel. Un modèle de langage local peut décrire les événements. Voici le matériel, la configuration, ce qui part en ligne et les alternatives.",
    "metaDescription": "Frigate est un NVR gratuit et auto-hébergé avec détection d’objets locale et descriptions optionnelles par un modèle local. Matériel et limites.",
    "twitterDescription": "Avis sur Frigate : détection locale sur caméras avec LLM local en option. Sources vérifiées, sans test pratique.",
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
    "leadAnswerBlock": "**Frigate est un enregistreur auto-hébergé qui détecte les objets sur votre matériel, avec un modèle de langage local en option pour décrire les événements.** Cet avis s’appuie sur le dépôt et la documentation, sans test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Frigate utilise-t-il un LLM local ?",
        "answer": "Seulement si vous l’activez. La détection relève de la vision par ordinateur classique ; un modèle vision-langage dans Ollama ou llama.cpp peut ensuite décrire les événements.",
        "bullets": [
          "Gratuit sous licence MIT ; le service optionnel Frigate+ coûte 50 USD par an.",
          "Fonctionne dans Docker, surtout sous Linux.",
          "Les descriptions par modèle de langage sont désactivées par défaut."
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
        "label": "Configurer un LLM local",
        "anchor": "ai-features"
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
            "text": "Frigate est un NVR open source avec détection d’objets en temps réel pour caméras IP."
          },
          {
            "type": "plain-terms",
            "text": "Il surveille vos flux sur votre propre boîtier et enregistre quand il voit une personne, une voiture ou un autre objet."
          }
        ],
        "items": [
          "L’enregistrement et la détection ne demandent pas de connexion permanente.",
          "Un accélérateur est conseillé : iGPU Intel, module Hailo ou GPU NVIDIA.",
          "Recherche sémantique et reconnaissance de visages ou de plaques sont désactivées par défaut.",
          "Compatible avec Home Assistant.",
          "La version 0.18.4 est une mise à jour de sécurité."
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
            "Frigate": "18 décembre 2026"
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
        ]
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
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le traitement des caméras est local par défaut, avec quelques connexions sortantes.** PromptQuorum n’a pas analysé le trafic."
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
          "[Frigate+](https://frigate.video/plus/) — service de modèles optionnel."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-ja.webp",
    "title": "Frigateレビュー：AI物体検知のローカルNVR",
    "seoTitle": "Frigateレビュー：ローカルLLM対応の録画サーバー",
    "intro": "Frigateは、IPカメラの映像内の物体を自分の機器で検知する無料のオープンソース録画サーバーです。ローカル言語モデルでイベントを説明させることもできます。必要な機材、設定、通信内容、代替ツールを説明します。",
    "metaDescription": "Frigateは物体検知をローカルで行う無料のセルフホストNVRです。任意でローカルモデルによるイベント説明も可能。機材、設定、制限を解説します。",
    "twitterDescription": "Frigateレビュー：カメラ映像のローカル検知と任意のローカルLLM。出典確認済み、実機テストなし。",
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
    "leadAnswerBlock": "**Frigateは自分の機器で物体検知を行うセルフホスト型録画サーバーで、任意でローカル言語モデルによるイベント説明を追加できます。** 本記事はリポジトリと文書に基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "FrigateはローカルLLMを使いますか？",
        "answer": "有効にした場合だけです。物体検知は従来型の画像認識で、OllamaやLlama.cppの視覚言語モデルがイベントを説明します。",
        "bullets": [
          "MITライセンスで無料。任意のモデルサービスFrigate+は年50米ドルです。",
          "Dockerで動作し、主にLinux向けです。",
          "言語モデルによる説明は初期状態でオフです。"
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
        "label": "ローカルLLMの設定",
        "anchor": "ai-features"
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
            "text": "Frigateは、IPカメラ向けのリアルタイム物体検知を備えたオープンソースNVRです。"
          },
          {
            "type": "plain-terms",
            "text": "自宅の機器でカメラ映像を見て、人や車などを見つけると録画します。"
          }
        ],
        "items": [
          "録画と検知に常時のインターネット接続は不要です。",
          "Intel内蔵GPU、Hailoモジュール、NVIDIA GPUなどの検知用ハードウェアが推奨されます。",
          "意味検索、顔認識、ナンバープレート認識は有効にするまで動きません。",
          "Home Assistantと連携します。",
          "バージョン0.18.4はセキュリティ更新です。"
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
            "Frigate": "2026年12月18日"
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
        ]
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**カメラ処理は初期状態でローカルですが、外部への接続もあります。** PromptQuorumは通信を調査していません。"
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
          "[Frigate+](https://frigate.video/plus/) — 任意のモデルサービス."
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-zh.webp",
    "title": "Frigate评测：带AI目标检测的本地NVR",
    "seoTitle": "Frigate评测：可接本地大模型的监控录像系统",
    "intro": "Frigate是一款免费开源的网络录像机，在你自己的硬件上检测IP摄像头画面中的目标，还可接入本地语言模型描述事件。本文介绍硬件、模型配置、联网内容和替代方案。",
    "metaDescription": "Frigate是免费自托管的监控录像系统，目标检测在本地完成，可选用本地模型生成事件描述。本文介绍硬件要求、Ollama配置方法、联网情况与使用限制。",
    "twitterDescription": "Frigate评测：摄像头本地检测，可选本地大模型。已核对来源，未亲自实测。",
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
    "leadAnswerBlock": "**Frigate是自托管录像系统，在你自己的硬件上做目标检测，并可选接入本地语言模型描述事件。** 本文依据代码仓库和文档撰写，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Frigate会使用本地大模型吗？",
        "answer": "只有开启后才会。目标检测属于传统计算机视觉，Ollama或llama.cpp中的视觉语言模型可以再为事件生成描述。",
        "bullets": [
          "MIT许可证免费使用；可选的Frigate+模型服务每年50美元。",
          "以Docker运行，主要面向Linux。",
          "语言模型生成描述默认关闭。"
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
        "label": "配置本地大模型",
        "anchor": "ai-features"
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
            "text": "Frigate是面向IP摄像头、带实时目标检测的开源NVR。"
          },
          {
            "type": "plain-terms",
            "text": "它在你自己的设备上查看摄像头画面，看到人、车等目标时录像。"
          }
        ],
        "items": [
          "录像和检测不需要持续联网。",
          "建议使用Intel核显、Hailo模块或NVIDIA GPU等检测硬件。",
          "语义搜索、人脸识别和车牌识别默认关闭。",
          "可与Home Assistant配合。",
          "0.18.4是一个安全更新版本。"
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
            "Frigate": "2026年12月18日"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**摄像头处理默认在本地完成，但仍有一些对外连接。** PromptQuorum未检查其流量。"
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
          "[Frigate+](https://frigate.video/plus/) — 可选模型服务."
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-pt.webp",
    "title": "Frigate: NVR local com detecção de objetos por IA",
    "seoTitle": "Frigate: NVR local para câmeras com LLM local opcional",
    "intro": "O Frigate é um gravador de vídeo em rede gratuito e de código aberto que detecta objetos em câmeras IP no seu próprio hardware. Um modelo de linguagem local pode descrever os eventos. Veja o hardware, a configuração, o que vai para a internet e as alternativas.",
    "metaDescription": "O Frigate é um NVR gratuito e auto-hospedado com detecção local de objetos e descrições opcionais por um modelo local. Hardware, ajustes e limites.",
    "twitterDescription": "Análise do Frigate: detecção local em câmeras com LLM local opcional. Fontes conferidas, sem teste próprio.",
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
    "leadAnswerBlock": "**O Frigate é um gravador auto-hospedado que detecta objetos no seu próprio hardware, com um modelo de linguagem local opcional para descrever eventos.** Esta análise se baseia no repositório e na documentação, sem teste próprio.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Frigate usa um LLM local?",
        "answer": "Só se você ativar. A detecção é visão computacional clássica; um modelo de visão e linguagem no Ollama ou llama.cpp pode depois descrever os eventos.",
        "bullets": [
          "Gratuito sob licença MIT; o serviço opcional Frigate+ custa US$ 50 por ano.",
          "Roda em Docker, principalmente no Linux.",
          "As descrições por modelo de linguagem vêm desativadas."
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
        "label": "Configurar um LLM local",
        "anchor": "ai-features"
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
            "text": "O Frigate é um NVR de código aberto com detecção de objetos em tempo real para câmeras IP."
          },
          {
            "type": "plain-terms",
            "text": "Ele observa as câmeras no seu próprio aparelho e grava quando vê uma pessoa, um carro ou outro objeto."
          }
        ],
        "items": [
          "Gravação e detecção não exigem internet permanente.",
          "Recomenda-se hardware de detecção como iGPU Intel, módulo Hailo ou GPU NVIDIA.",
          "Busca semântica e reconhecimento de rostos e placas ficam desligados até ativar.",
          "Funciona com o Home Assistant.",
          "A versão 0.18.4 é de segurança."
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
            "Frigate": "18 de dezembro de 2026"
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
        ]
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O processamento das câmeras é local por padrão, com algumas conexões externas.** A PromptQuorum não inspecionou o tráfego."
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
          "[Frigate+](https://frigate.video/plus/) — serviço opcional de modelos."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-ar.webp",
    "title": "مراجعة Frigate: مسجل محلي مع كشف الأجسام بالذكاء الاصطناعي",
    "seoTitle": "مراجعة Frigate: مسجل محلي مع نموذج LLM اختياري",
    "intro": "Frigate مسجل فيديو شبكي مجاني مفتوح المصدر يكشف الأجسام في بث كاميرات IP على عتادك، ويمكن إضافة نموذج لغوي محلي لوصف الأحداث. تشرح المراجعة العتاد والإعداد وما يخرج إلى الإنترنت والبدائل.",
    "metaDescription": "Frigate مسجل كاميرات مجاني تستضيفه بنفسك مع كشف محلي للأجسام ووصف اختياري للأحداث بنموذج محلي. تعرّف على العتاد والإعداد والقيود.",
    "twitterDescription": "مراجعة Frigate: كشف محلي للكاميرات مع نموذج محلي اختياري. المصادر مدققة دون اختبار عملي.",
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
    "leadAnswerBlock": "**Frigate مسجل فيديو تستضيفه بنفسك ويكشف الأجسام على عتادك، مع نموذج لغوي محلي اختياري لوصف الأحداث.** تعتمد المراجعة على المستودع والوثائق دون اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم Frigate نموذج LLM محليًا؟",
        "answer": "فقط إذا فعّلته. كشف الأجسام رؤية حاسوبية تقليدية، ثم يمكن لنموذج رؤية ولغة في Ollama أو llama.cpp وصف الأحداث.",
        "bullets": [
          "مجاني بترخيص MIT، وخدمة Frigate+ الاختيارية بـ 50 دولارًا سنويًا.",
          "يعمل ضمن Docker، على Linux أساسًا.",
          "وصف الأحداث بنموذج لغوي معطّل افتراضيًا."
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
        "label": "إعداد نموذج محلي",
        "anchor": "ai-features"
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
            "text": "Frigate مسجل شبكي مفتوح المصدر بكشف لحظي للأجسام لكاميرات IP."
          },
          {
            "type": "plain-terms",
            "text": "يراقب بث كاميراتك على جهازك ويسجّل عند رؤية شخص أو سيارة أو غير ذلك."
          }
        ],
        "items": [
          "لا يحتاج التسجيل والكشف إلى اتصال دائم بالإنترنت.",
          "يُنصح بعتاد كشف مثل معالج Intel الرسومي المدمج أو وحدة Hailo أو بطاقة NVIDIA.",
          "البحث الدلالي والتعرف على الوجوه واللوحات معطلة حتى تفعّلها.",
          "يعمل مع Home Assistant.",
          "الإصدار 0.18.4 تحديث أمني."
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
            "Frigate": "18 ديسمبر 2026"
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**معالجة الكاميرات محلية افتراضيًا مع بعض الاتصالات الخارجية.** لم تفحص PromptQuorum حركة البيانات."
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
          "[Frigate+](https://frigate.video/plus/) — خدمة النماذج الاختيارية."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/frigate-review-hero-ko.webp",
    "title": "Frigate 리뷰: AI 객체 감지를 갖춘 로컬 NVR",
    "seoTitle": "Frigate 리뷰: 로컬 LLM을 붙일 수 있는 NVR",
    "intro": "Frigate는 IP 카메라 영상 속 객체를 자체 하드웨어에서 감지하는 무료 오픈소스 네트워크 녹화기입니다. 로컬 언어 모델로 이벤트를 설명하게 할 수도 있습니다. 하드웨어, 설정, 외부 통신, 대안을 설명합니다.",
    "metaDescription": "Frigate는 객체 감지를 로컬에서 처리하는 무료 자체 호스팅 NVR입니다. 선택적으로 로컬 모델 이벤트 설명을 지원합니다. 하드웨어와 설정, 제한을 정리했습니다.",
    "twitterDescription": "Frigate 리뷰: 카메라 로컬 감지와 선택형 로컬 LLM. 출처를 확인했으며 직접 테스트하지 않았습니다.",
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
    "leadAnswerBlock": "**Frigate는 자체 하드웨어에서 객체를 감지하는 자체 호스팅 녹화기이며, 선택적으로 로컬 언어 모델이 이벤트를 설명합니다.** 이 리뷰는 직접 테스트가 아니라 저장소와 문서를 바탕으로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Frigate는 로컬 LLM을 사용합니까?",
        "answer": "켠 경우에만 사용합니다. 객체 감지는 전통적인 컴퓨터 비전이며, Ollama나 llama.cpp의 비전 언어 모델이 이벤트를 설명할 수 있습니다.",
        "bullets": [
          "MIT 라이선스로 무료이며, 선택 서비스 Frigate+는 연 50달러입니다.",
          "Docker로 실행하며 주로 Linux용입니다.",
          "언어 모델 설명 기능은 기본적으로 꺼져 있습니다."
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
        "label": "로컬 LLM 설정",
        "anchor": "ai-features"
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
            "text": "Frigate는 IP 카메라용 실시간 객체 감지를 갖춘 오픈소스 NVR입니다."
          },
          {
            "type": "plain-terms",
            "text": "내 기기에서 카메라 영상을 살펴보고 사람이나 차량 등이 보이면 녹화합니다."
          }
        ],
        "items": [
          "녹화와 감지에는 상시 인터넷 연결이 필요 없습니다.",
          "Intel 내장 GPU, Hailo 모듈, NVIDIA GPU 같은 감지 하드웨어를 권장합니다.",
          "의미 검색, 얼굴 인식, 번호판 인식은 켜기 전까지 꺼져 있습니다.",
          "Home Assistant와 연동됩니다.",
          "0.18.4는 보안 업데이트 버전입니다."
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
            "Frigate": "2026년 12월 18일"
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
        ]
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제한",
        "content": [
          "**카메라 처리는 기본적으로 로컬이지만 일부 외부 연결이 있습니다.** PromptQuorum은 통신을 검사하지 않았습니다."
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
          "[Frigate+](https://frigate.video/plus/) — 선택형 모델 서비스."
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
  },
}
