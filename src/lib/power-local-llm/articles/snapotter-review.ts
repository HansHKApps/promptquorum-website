// SnapOtter Review: self-hosted file toolkit with local AI tools
// Slug: snapotter-review
// Facts read 2026-12-22 from snapotter.com (home, privacy, terms), docs.snapotter.com (getting started, deployment, AI engine reference, telemetry, llms.txt),
// the GitHub repo and API (snapotter-hq/snapotter, v2.4.0 released 2026-12-03, last commit 2026-12-22) and the v2.4.0 release notes. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-22).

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
    "heroImage": "/images/snapotter-review-hero-en.webp",
    "title": "SnapOtter Review: Self-Hosted File Toolkit with Local AI",
    "seoTitle": "SnapOtter Review: Self-Hosted File Tools With Local AI",
    "intro": "SnapOtter is an open-source toolkit for converting, compressing and editing images, PDFs, video and audio on your own server. Some tools use AI models that run locally, such as background removal, OCR and transcription. This review covers installation, the local AI tools, what goes online and what to compare.",
    "metaDescription": "SnapOtter is an AGPL-3.0 file toolkit you run with Docker: PDF, image, video and audio tools plus local AI for OCR, background removal and transcription.",
    "twitterDescription": "SnapOtter review: self-hosted PDF, image, video and audio tools with local AI. Sources checked, not hands-on tested.",
    "audience": "Self-hosters and homelab users who want to convert, compress and transcribe files without an online service and can run Docker.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "snapotter review",
      "snapotter docker",
      "self hosted file converter",
      "local ai background removal",
      "open source ilovepdf alternative"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter is a self-hosted toolkit of more than 200 tools for PDFs, images, video and audio, with AI tools that run on your own machine.** It installs with one Docker command; AI models are downloaded separately and anonymous analytics are on by default. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does SnapOtter process files locally?",
        "answer": "Yes, according to the project: files stay on the server you run it on, and the AI models run locally after a one-time download.",
        "bullets": [
          "AGPL-3.0 and free; an Enterprise edition is quoted individually.",
          "Runs in Docker on Linux, macOS and Windows; the AI tools use the CPU or an NVIDIA GPU.",
          "Anonymous analytics are on by default and can be switched off."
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
        "label": "Get SnapOtter",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "Local AI Tools",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter is an open-source toolkit that converts, compresses and edits PDFs, images, video and audio on your own server."
          },
          {
            "type": "plain-terms",
            "text": "You open it in a browser, drop in a file and pick a tool, and the work happens on the machine that runs it."
          }
        ],
        "items": [
          "Covers PDF, image, video and audio tools, a REST API, batch processing and pipelines.",
          "Local AI tools cover background removal, upscaling, OCR, face blur and transcription.",
          "Installs with one Docker command; AI models are downloaded when you enable them.",
          "Version 2.4.0 was released on 3 December 2026 and fixes a high-severity advisory in 2.3.0 and earlier.",
          "The interface is offered in 21 languages and also works in a mobile browser."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get SnapOtter",
        "content": [
          "**Install Docker Desktop, run `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest`, then open `http://localhost:1349` and sign in with `admin` / `admin`.** SnapOtter asks you to set a new password at first sign-in."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[snapotter.com](https://snapotter.com/)"
          },
          {
            "Item": "Source code",
            "Link": "[SnapOtter on GitHub](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Getting started](https://docs.snapotter.com/guide/getting-started)"
          },
          {
            "Item": "Local AI tools",
            "Link": "[AI engine reference](https://docs.snapotter.com/api/ai)"
          },
          {
            "Item": "Live demo",
            "Link": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[SnapOtter privacy policy](https://snapotter.com/privacy/)"
          }
        ],
        "note": "A terminal and Docker are required; no standalone installer was listed on 22 December 2026. Recent commits mention a desktop app, but the commit log says its downloads stay hidden until installers are published."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SnapOtter"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SnapOtter": "2.4.0"
          },
          {
            "Attribute": "Last updated",
            "SnapOtter": "22 December 2026"
          },
          {
            "Attribute": "License",
            "SnapOtter": "AGPL-3.0, plus a commercial license"
          },
          {
            "Attribute": "Platform",
            "SnapOtter": "Docker on Linux, macOS, Windows; Raspberry Pi 4/5 (arm64)"
          },
          {
            "Attribute": "Hardware",
            "SnapOtter": "2 GB RAM without AI; 4 GB or more for AI tools on CPU"
          },
          {
            "Attribute": "GPU",
            "SnapOtter": "Optional NVIDIA CUDA; Intel and AMD GPUs are not used for AI"
          },
          {
            "Attribute": "Price",
            "SnapOtter": "Open source free; Enterprise on request"
          },
          {
            "Attribute": "Company",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd., Singapore"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "What SnapOtter Does",
        "content": [
          "**SnapOtter bundles hundreds of file tools behind one web interface and API.** The README names 200+ tools; the website currently counts 323, in four groups: image, video, audio, and PDF and files.",
          "Typical jobs are shrinking a photo, merging PDFs, converting a spreadsheet to CSV, turning a recording into a GIF or transcribing a voice memo. Tools can be chained into pipelines or run in batches.",
          "The open-source edition includes multi-user roles and OIDC sign-in. SAML SSO, SCIM, S3-compatible storage and audit exports belong to the paid Enterprise edition, according to the website."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Local AI Tools and Models",
        "content": [
          "**The AI tools run on your server and need no external API keys, according to the docs.** The model files are not in the Docker image: an admin installs each bundle in the settings, and the downloads go into the `/data/ai` volume.",
          "Installing every bundle needs roughly 20-25 GB of disk, per the deployment guide; individual bundles are much smaller."
        ],
        "columns": [
          "Tool",
          "Model named in the docs"
        ],
        "rows": [
          {
            "Tool": "Background removal",
            "Model named in the docs": "rembg with BiRefNet or U2-Net"
          },
          {
            "Tool": "Upscaling",
            "Model named in the docs": "RealESRGAN"
          },
          {
            "Tool": "Face enhancement",
            "Model named in the docs": "GFPGAN, CodeFormer"
          },
          {
            "Tool": "Object erase",
            "Model named in the docs": "LaMa; Stable Diffusion 1.5 in high-quality mode"
          },
          {
            "Tool": "OCR",
            "Model named in the docs": "Tesseract (fast), RapidOCR (balanced, best)"
          },
          {
            "Tool": "Transcription",
            "Model named in the docs": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, your files stay on the machine that runs SnapOtter, but the software does send anonymous analytics unless you switch them off.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Analytics are on by default on every instance, with no first-run prompt. They send tool usage, durations, error codes, an anonymous instance id, version, operating system and a GPU flag to PostHog, and crash reports to Sentry.",
          "The docs say file names, file contents, OCR output and image metadata are never collected. An admin can turn analytics off under Settings > System > Privacy.",
          "The AI model bundles are downloaded when an admin enables a tool; the docs describe a Hugging Face mirror setting for restricted networks.",
          "The first sign-in uses the default login `admin` / `admin`; change it straight away, especially if the instance is reachable from outside your network.",
          "The 2.4.0 release notes describe a high-severity advisory (GHSA-jh4x-x7c5-v6vh) in 2.3.0 and earlier, in which batch and pipeline results could be downloaded with a job id; upgrade if several people use your instance."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter vs. Alternatives",
        "content": [
          "These cover parts of the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "SnapOtter",
            "Pick it when": "You want PDF, image, video, audio and local AI tools in one self-hosted web app",
            "Price": "Free; Enterprise on request"
          },
          {
            "Tool": "[Stirling PDF](/power-local-llm/stirling-pdf-review)",
            "Pick it when": "You mainly work with PDFs and want desktop installers",
            "Price": "Free tier, paid plans"
          },
          {
            "Tool": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Pick it when": "You only need to upscale images",
            "Price": "Free"
          },
          {
            "Tool": "[Faster Whisper](/power-local-llm/faster-whisper-review)",
            "Pick it when": "You only need speech-to-text for your own scripts",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SnapOtter free?",
            "a": "The open-source edition is free under AGPL-3.0 with all tools and unlimited use, according to the website. A commercial license and the Enterprise edition are quoted individually."
          },
          {
            "q": "Does it need a GPU?",
            "a": "No. Without an NVIDIA GPU the AI tools fall back to the CPU; the docs say Intel and AMD integrated graphics are not used for AI."
          },
          {
            "q": "Can it run without internet?",
            "a": "The docs say the models run locally with no internet after the first download, and the website lists air-gapped deployment as supported."
          },
          {
            "q": "Does it have an API?",
            "a": "Yes. It offers a REST API with OpenAPI documentation, batch processing and pipelines."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SnapOtter suits self-hosters who want one private place for everyday file jobs and a few local AI tools, and who are comfortable with Docker.",
          "The reservations: the AI bundles are large downloads, analytics are on until you turn them off, only NVIDIA GPUs speed up AI tools, and no desktop installer is published yet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — features, license and install command.",
          "[SnapOtter website](https://snapotter.com/) — tool groups, editions and platforms.",
          "[Getting started](https://docs.snapotter.com/guide/getting-started) — install and low-spec advice.",
          "[AI engine reference](https://docs.snapotter.com/api/ai) — models, bundles, disk and RAM.",
          "[Deployment](https://docs.snapotter.com/guide/deployment) — hardware tiers and platforms.",
          "[Telemetry](https://docs.snapotter.com/guide/telemetry) — what analytics send and how to disable them.",
          "[Release 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — version, date and security notes.",
          "[Privacy policy](https://snapotter.com/privacy/) and [terms](https://snapotter.com/terms/) — company details."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Stirling PDF Review](/power-local-llm/stirling-pdf-review) — an open-core PDF toolkit.",
          "[Docling Review](/power-local-llm/docling-review) — turning documents into structured data.",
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
    "heroImage": "/images/snapotter-review-hero-de.webp",
    "title": "SnapOtter Test: Selbst gehostetes Dateitool mit lokaler KI",
    "seoTitle": "SnapOtter Test: Selbst gehostete Dateitools mit lokaler KI",
    "intro": "SnapOtter ist ein Open-Source-Werkzeugkasten, um Bilder, PDFs, Video und Audio auf dem eigenen Server umzuwandeln, zu komprimieren und zu bearbeiten. Einige Werkzeuge nutzen lokal laufende KI-Modelle, etwa für Hintergrundentfernung, OCR und Transkription. Dieser Test zeigt Installation, lokale KI-Werkzeuge, Datenverkehr und Alternativen.",
    "metaDescription": "SnapOtter ist ein AGPL-3.0-Werkzeugkasten für Docker: PDF-, Bild-, Video- und Audiotools plus lokale KI für OCR, Hintergrundentfernung und Transkription.",
    "twitterDescription": "SnapOtter im Test: selbst gehostete PDF-, Bild-, Video- und Audiotools mit lokaler KI. Quellen geprüft, nicht selbst getestet.",
    "audience": "Selbsthoster und Homelab-Nutzer, die Dateien ohne Online-Dienst umwandeln, komprimieren und transkribieren wollen und Docker nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "snapotter test",
      "snapotter docker",
      "selbst gehosteter dateikonverter",
      "lokale ki hintergrund entfernen",
      "ilovepdf alternative open source"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter ist ein selbst gehosteter Werkzeugkasten mit mehr als 200 Tools für PDFs, Bilder, Video und Audio, dessen KI-Werkzeuge auf Ihrem eigenen Rechner laufen.** Die Installation erfolgt mit einem Docker-Befehl; KI-Modelle werden separat geladen, und anonyme Analysen sind standardmäßig aktiv. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Verarbeitet SnapOtter Dateien lokal?",
        "answer": "Ja, laut Projekt: Die Dateien bleiben auf dem Server, auf dem es läuft, und die KI-Modelle laufen nach einem einmaligen Download lokal.",
        "bullets": [
          "AGPL-3.0 und kostenlos; die Enterprise-Edition wird individuell angeboten.",
          "Läuft in Docker unter Linux, macOS und Windows; die KI-Tools nutzen CPU oder eine NVIDIA-GPU.",
          "Anonyme Analysen sind standardmäßig aktiv und lassen sich abschalten."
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
        "label": "SnapOtter holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "Lokale KI-Werkzeuge",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter ist ein Open-Source-Werkzeugkasten, der PDFs, Bilder, Video und Audio auf dem eigenen Server umwandelt, komprimiert und bearbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen es im Browser, ziehen eine Datei hinein und wählen ein Werkzeug; die Arbeit geschieht auf dem Rechner, auf dem es läuft."
          }
        ],
        "items": [
          "Umfasst PDF-, Bild-, Video- und Audiotools, eine REST-API, Stapelverarbeitung und Pipelines.",
          "Lokale KI-Tools für Hintergrundentfernung, Hochskalieren, OCR, Gesichtsunschärfe und Transkription.",
          "Installation mit einem Docker-Befehl; KI-Modelle werden geladen, sobald Sie sie aktivieren.",
          "Version 2.4.0 erschien am 3. Dezember 2026 und behebt eine Sicherheitslücke hoher Schwere in 2.3.0 und älter.",
          "Die Oberfläche gibt es in 21 Sprachen; sie funktioniert auch im mobilen Browser."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SnapOtter herunterladen",
        "content": [
          "**Installieren Sie Docker Desktop, führen Sie `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest` aus, öffnen Sie dann `http://localhost:1349` und melden Sie sich mit `admin` / `admin` an.** SnapOtter verlangt bei der ersten Anmeldung ein neues Passwort."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[snapotter.com](https://snapotter.com/de/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[SnapOtter auf GitHub](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Erste Schritte](https://docs.snapotter.com/de/guide/getting-started)"
          },
          {
            "Angebot": "Lokale KI-Tools",
            "Link": "[Referenz zur KI-Engine](https://docs.snapotter.com/de/api/ai)"
          },
          {
            "Angebot": "Live-Demo",
            "Link": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von SnapOtter](https://snapotter.com/de/privacy/)"
          }
        ],
        "note": "Terminal und Docker sind nötig; am 22. Dezember 2026 war kein eigenständiger Installer aufgeführt. Neuere Commits erwähnen eine Desktop-App, doch laut Commit-Verlauf bleiben deren Downloads verborgen, bis Installer veröffentlicht sind."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SnapOtter"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SnapOtter": "2.4.0"
          },
          {
            "Merkmal": "Letztes Update",
            "SnapOtter": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "SnapOtter": "AGPL-3.0, zusätzlich kommerzielle Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "SnapOtter": "Docker unter Linux, macOS, Windows; Raspberry Pi 4/5 (arm64)"
          },
          {
            "Merkmal": "Hardware",
            "SnapOtter": "2 GB RAM ohne KI; 4 GB oder mehr für KI-Tools auf der CPU"
          },
          {
            "Merkmal": "GPU",
            "SnapOtter": "Optional NVIDIA CUDA; Intel- und AMD-GPUs werden für KI nicht genutzt"
          },
          {
            "Merkmal": "Preis",
            "SnapOtter": "Open Source kostenlos; Enterprise auf Anfrage"
          },
          {
            "Merkmal": "Firma",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd., Singapur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "Was SnapOtter macht",
        "content": [
          "**SnapOtter bündelt Hunderte Dateiwerkzeuge hinter einer Weboberfläche und einer API.** Die README nennt über 200 Tools; die Website zählt derzeit 323, in vier Gruppen: Bild, Video, Audio sowie PDF und Dateien.",
          "Typische Aufgaben sind ein Foto verkleinern, PDFs zusammenfügen, eine Tabelle in CSV umwandeln, eine Aufnahme in ein GIF verwandeln oder eine Sprachmemo transkribieren. Werkzeuge lassen sich zu Pipelines verketten oder stapelweise ausführen.",
          "Die Open-Source-Edition enthält Mehrbenutzerrollen und OIDC-Anmeldung. SAML-SSO, SCIM, S3-kompatiblen Speicher und Audit-Exporte bietet laut Website nur die kostenpflichtige Enterprise-Edition."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Lokale KI-Tools und Modelle",
        "content": [
          "**Laut Doku laufen die KI-Tools auf Ihrem Server und brauchen keine externen API-Schlüssel.** Die Modelldateien stecken nicht im Docker-Image: Ein Admin installiert jedes Paket in den Einstellungen, die Downloads landen im Volume `/data/ai`.",
          "Alle Pakete zusammen brauchen laut Deployment-Anleitung etwa 20-25 GB Speicherplatz; einzelne Pakete sind deutlich kleiner."
        ],
        "columns": [
          "Werkzeug",
          "In der Doku genanntes Modell"
        ],
        "rows": [
          {
            "Werkzeug": "Hintergrundentfernung",
            "In der Doku genanntes Modell": "rembg mit BiRefNet oder U2-Net"
          },
          {
            "Werkzeug": "Hochskalieren",
            "In der Doku genanntes Modell": "RealESRGAN"
          },
          {
            "Werkzeug": "Gesichter verbessern",
            "In der Doku genanntes Modell": "GFPGAN, CodeFormer"
          },
          {
            "Werkzeug": "Objekt entfernen",
            "In der Doku genanntes Modell": "LaMa; Stable Diffusion 1.5 im Qualitätsmodus"
          },
          {
            "Werkzeug": "OCR",
            "In der Doku genanntes Modell": "Tesseract (schnell), RapidOCR (ausgewogen, beste)"
          },
          {
            "Werkzeug": "Transkription",
            "In der Doku genanntes Modell": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Ihre Dateien auf dem Rechner, auf dem SnapOtter läuft, doch die Software sendet anonyme Analysen, solange Sie sie nicht abschalten.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Analysen sind auf jeder Instanz standardmäßig aktiv, ohne Abfrage beim ersten Start. Sie senden Werkzeugnutzung, Dauer, Fehlercodes, eine anonyme Instanz-ID, Version, Betriebssystem und ein GPU-Kennzeichen an PostHog sowie Absturzberichte an Sentry.",
          "Laut Doku werden Dateinamen, Dateiinhalte, OCR-Ausgaben und Bildmetadaten nie erfasst. Ein Admin kann die Analysen unter Settings > System > Privacy abschalten.",
          "Die KI-Modellpakete werden geladen, sobald ein Admin ein Werkzeug aktiviert; die Doku beschreibt eine Einstellung für einen Hugging-Face-Mirror in abgeschotteten Netzen.",
          "Die erste Anmeldung nutzt den Standard-Login `admin` / `admin`; ändern Sie ihn sofort, besonders wenn die Instanz von außerhalb Ihres Netzwerks erreichbar ist.",
          "Die Release Notes zu 2.4.0 beschreiben eine Sicherheitslücke hoher Schwere (GHSA-jh4x-x7c5-v6vh) in 2.3.0 und älter, bei der Batch- und Pipeline-Ergebnisse mit einer Job-ID abrufbar waren; aktualisieren Sie, wenn mehrere Personen Ihre Instanz nutzen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "SnapOtter",
            "Sinnvoll, wenn": "Sie wollen PDF-, Bild-, Video-, Audio- und lokale KI-Tools in einer selbst gehosteten Web-App",
            "Preis": "Kostenlos; Enterprise auf Anfrage"
          },
          {
            "Werkzeug": "[Stirling PDF](/de/power-local-llm/stirling-pdf-review)",
            "Sinnvoll, wenn": "Sie arbeiten vor allem mit PDFs und wollen Desktop-Installer",
            "Preis": "Gratis-Stufe, bezahlte Tarife"
          },
          {
            "Werkzeug": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Sinnvoll, wenn": "Sie wollen nur Bilder hochskalieren",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Faster Whisper](/de/power-local-llm/faster-whisper-review)",
            "Sinnvoll, wenn": "Sie brauchen nur Spracherkennung für eigene Skripte",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SnapOtter kostenlos?",
            "a": "Laut Website ist die Open-Source-Edition unter AGPL-3.0 mit allen Tools und unbegrenzter Nutzung kostenlos. Eine kommerzielle Lizenz und die Enterprise-Edition werden individuell angeboten."
          },
          {
            "q": "Braucht es eine GPU?",
            "a": "Nein. Ohne NVIDIA-GPU weichen die KI-Tools auf die CPU aus; laut Doku nutzt SnapOtter Intel- und AMD-Grafik nicht für KI."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Laut Doku laufen die Modelle nach dem ersten Download lokal ohne Internet, und die Website nennt abgeschotteten Betrieb als unterstützt."
          },
          {
            "q": "Gibt es eine API?",
            "a": "Ja. Es gibt eine REST-API mit OpenAPI-Dokumentation, Stapelverarbeitung und Pipelines."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "SnapOtter passt zu Selbsthostern, die einen privaten Ort für alltägliche Dateiaufgaben und einige lokale KI-Werkzeuge wollen und mit Docker zurechtkommen.",
          "Die Vorbehalte: Die KI-Pakete sind große Downloads, Analysen laufen, bis Sie sie abschalten, nur NVIDIA-GPUs beschleunigen KI-Tools, und ein Desktop-Installer ist noch nicht veröffentlicht."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — Funktionen, Lizenz und Installationsbefehl.",
          "[SnapOtter-Website](https://snapotter.com/de/) — Werkzeuggruppen, Editionen und Plattformen.",
          "[Erste Schritte](https://docs.snapotter.com/de/guide/getting-started) — Installation und Hinweise für schwache Rechner.",
          "[Referenz zur KI-Engine](https://docs.snapotter.com/de/api/ai) — Modelle, Pakete, Speicher und RAM.",
          "[Deployment](https://docs.snapotter.com/de/guide/deployment) — Hardwarestufen und Plattformen.",
          "[Telemetrie](https://docs.snapotter.com/de/guide/telemetry) — was die Analysen senden und wie man sie abschaltet.",
          "[Release 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — Version, Datum und Sicherheitshinweise.",
          "[Datenschutzerklärung](https://snapotter.com/de/privacy/) und [Nutzungsbedingungen](https://snapotter.com/de/terms/) — Firmenangaben."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Stirling PDF Test](/de/power-local-llm/stirling-pdf-review) — ein Open-Core-PDF-Werkzeugkasten.",
          "[Docling Test](/de/power-local-llm/docling-review) — Dokumente in strukturierte Daten verwandeln.",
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
    "heroImage": "/images/snapotter-review-hero-es.webp",
    "title": "Reseña de SnapOtter: herramientas de archivos con IA local",
    "seoTitle": "Reseña de SnapOtter: archivos autoalojados con IA local",
    "intro": "SnapOtter es un conjunto de herramientas de código abierto para convertir, comprimir y editar imágenes, PDF, vídeo y audio en tu propio servidor. Algunas usan modelos de IA que se ejecutan en local, como quitar fondos, OCR y transcripción. Esta reseña cubre la instalación, las herramientas de IA local, qué sale a internet y con qué compararlo.",
    "metaDescription": "SnapOtter es un conjunto AGPL-3.0 que ejecutas con Docker: herramientas de PDF, imagen, vídeo y audio con IA local para OCR, quitar fondos y transcribir.",
    "twitterDescription": "Reseña de SnapOtter: herramientas de PDF, imagen, vídeo y audio autoalojadas con IA local. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que se autoalojan y usuarios de homelab que quieren convertir, comprimir y transcribir archivos sin un servicio online y pueden usar Docker.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "reseña snapotter",
      "snapotter docker",
      "conversor de archivos autoalojado",
      "quitar fondo con ia local",
      "alternativa open source a ilovepdf"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter es un conjunto autoalojado de más de 200 herramientas para PDF, imágenes, vídeo y audio, con herramientas de IA que se ejecutan en tu propio equipo.** Se instala con un comando de Docker; los modelos de IA se descargan aparte y las analíticas anónimas vienen activadas por defecto. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿SnapOtter procesa los archivos en local?",
        "answer": "Sí, según el proyecto: los archivos se quedan en el servidor donde lo ejecutas y los modelos de IA funcionan en local tras una descarga única.",
        "bullets": [
          "AGPL-3.0 y gratuito; la edición Enterprise se presupuesta aparte.",
          "Funciona en Docker en Linux, macOS y Windows; las herramientas de IA usan la CPU o una GPU NVIDIA.",
          "Las analíticas anónimas vienen activadas por defecto y se pueden desactivar."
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
        "label": "Obtener SnapOtter",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "Herramientas de IA local",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter es un conjunto de herramientas de código abierto que convierte, comprime y edita PDF, imágenes, vídeo y audio en tu propio servidor."
          },
          {
            "type": "plain-terms",
            "text": "Lo abres en el navegador, sueltas un archivo y eliges una herramienta; el trabajo se hace en el equipo que lo ejecuta."
          }
        ],
        "items": [
          "Incluye herramientas de PDF, imagen, vídeo y audio, una API REST, proceso por lotes y pipelines.",
          "Las herramientas de IA local cubren quitar fondos, ampliar, OCR, desenfocar caras y transcribir.",
          "Se instala con un comando de Docker; los modelos de IA se descargan al activarlos.",
          "La versión 2.4.0 salió el 3 de diciembre de 2026 y corrige un aviso de seguridad grave de la 2.3.0 y anteriores.",
          "La interfaz está en 21 idiomas y también funciona en el navegador del móvil."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener SnapOtter",
        "content": [
          "**Instala Docker Desktop, ejecuta `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest`, abre `http://localhost:1349` e inicia sesión con `admin` / `admin`.** SnapOtter te pide una contraseña nueva en el primer acceso."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[snapotter.com](https://snapotter.com/es/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[SnapOtter en GitHub](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Primeros pasos](https://docs.snapotter.com/es/guide/getting-started)"
          },
          {
            "Elemento": "Herramientas de IA local",
            "Enlace": "[Referencia del motor de IA](https://docs.snapotter.com/es/api/ai)"
          },
          {
            "Elemento": "Demo en vivo",
            "Enlace": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de SnapOtter](https://snapotter.com/es/privacy/)"
          }
        ],
        "note": "Hacen falta un terminal y Docker; el 22 de diciembre de 2026 no figuraba ningún instalador independiente. Commits recientes mencionan una app de escritorio, pero el historial indica que sus descargas siguen ocultas hasta que se publiquen los instaladores."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SnapOtter"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SnapOtter": "2.4.0"
          },
          {
            "Atributo": "Última actualización",
            "SnapOtter": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "SnapOtter": "AGPL-3.0, más licencia comercial"
          },
          {
            "Atributo": "Plataforma",
            "SnapOtter": "Docker en Linux, macOS y Windows; Raspberry Pi 4/5 (arm64)"
          },
          {
            "Atributo": "Hardware",
            "SnapOtter": "2 GB de RAM sin IA; 4 GB o más para las herramientas de IA en CPU"
          },
          {
            "Atributo": "GPU",
            "SnapOtter": "NVIDIA CUDA opcional; las GPU de Intel y AMD no se usan para IA"
          },
          {
            "Atributo": "Precio",
            "SnapOtter": "Código abierto gratis; Enterprise a consultar"
          },
          {
            "Atributo": "Empresa",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd., Singapur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "Qué hace SnapOtter",
        "content": [
          "**SnapOtter reúne cientos de herramientas de archivos tras una interfaz web y una API.** El README habla de más de 200 herramientas; la web cuenta ahora 323, en cuatro grupos: imagen, vídeo, audio, y PDF y archivos.",
          "Tareas típicas: reducir una foto, unir PDF, convertir una hoja de cálculo a CSV, convertir una grabación en GIF o transcribir una nota de voz. Las herramientas se pueden encadenar en pipelines o ejecutar por lotes.",
          "La edición de código abierto incluye roles multiusuario e inicio de sesión OIDC. SAML SSO, SCIM, almacenamiento compatible con S3 y exportación de auditoría pertenecen, según la web, a la edición Enterprise de pago."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Herramientas y modelos de IA local",
        "content": [
          "**Según la documentación, las herramientas de IA se ejecutan en tu servidor y no necesitan claves de API externas.** Los modelos no vienen en la imagen de Docker: un administrador instala cada paquete en los ajustes y las descargas van al volumen `/data/ai`.",
          "Instalar todos los paquetes requiere unos 20-25 GB de disco, según la guía de despliegue; cada paquete por separado es mucho menor."
        ],
        "columns": [
          "Herramienta",
          "Modelo citado en la documentación"
        ],
        "rows": [
          {
            "Herramienta": "Quitar fondos",
            "Modelo citado en la documentación": "rembg con BiRefNet o U2-Net"
          },
          {
            "Herramienta": "Ampliar imágenes",
            "Modelo citado en la documentación": "RealESRGAN"
          },
          {
            "Herramienta": "Mejorar caras",
            "Modelo citado en la documentación": "GFPGAN, CodeFormer"
          },
          {
            "Herramienta": "Borrar objetos",
            "Modelo citado en la documentación": "LaMa; Stable Diffusion 1.5 en modo de alta calidad"
          },
          {
            "Herramienta": "OCR",
            "Modelo citado en la documentación": "Tesseract (rápido), RapidOCR (equilibrado, mejor)"
          },
          {
            "Herramienta": "Transcripción",
            "Modelo citado en la documentación": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, tus archivos se quedan en el equipo que ejecuta SnapOtter, pero el software envía analíticas anónimas si no las desactivas.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Las analíticas vienen activadas en cada instancia, sin aviso en el primer arranque. Envían uso de herramientas, duraciones, códigos de error, un id anónimo de instancia, versión, sistema operativo y un indicador de GPU a PostHog, e informes de fallos a Sentry.",
          "La documentación dice que nunca se recogen nombres de archivo, contenido, resultados de OCR ni metadatos de imagen. Un administrador puede desactivarlas en Settings > System > Privacy.",
          "Los paquetes de modelos se descargan cuando un administrador activa una herramienta; la documentación describe un ajuste de espejo de Hugging Face para redes restringidas.",
          "El primer acceso usa el login por defecto `admin` / `admin`; cámbialo enseguida, sobre todo si la instancia es accesible desde fuera de tu red.",
          "Las notas de la versión 2.4.0 describen un aviso de seguridad grave (GHSA-jh4x-x7c5-v6vh) en la 2.3.0 y anteriores, donde los resultados de lotes y pipelines se podían descargar con un id de trabajo; actualiza si varias personas usan tu instancia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter frente a las alternativas",
        "content": [
          "Estas opciones cubren parte del mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "SnapOtter",
            "Elígela si": "Quieres herramientas de PDF, imagen, vídeo, audio e IA local en una app web autoalojada",
            "Precio": "Gratis; Enterprise a consultar"
          },
          {
            "Herramienta": "[Stirling PDF](/es/power-local-llm/stirling-pdf-review)",
            "Elígela si": "Trabajas sobre todo con PDF y quieres instaladores de escritorio",
            "Precio": "Nivel gratuito, planes de pago"
          },
          {
            "Herramienta": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Elígela si": "Solo necesitas ampliar imágenes",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Faster Whisper](/es/power-local-llm/faster-whisper-review)",
            "Elígela si": "Solo necesitas voz a texto para tus propios scripts",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SnapOtter es gratuito?",
            "a": "Según la web, la edición de código abierto es gratuita bajo AGPL-3.0, con todas las herramientas y uso ilimitado. La licencia comercial y la edición Enterprise se presupuestan aparte."
          },
          {
            "q": "¿Necesita una GPU?",
            "a": "No. Sin GPU NVIDIA, las herramientas de IA pasan a la CPU; la documentación dice que los gráficos integrados de Intel y AMD no se usan para IA."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "La documentación dice que los modelos funcionan en local sin internet tras la primera descarga, y la web indica que admite despliegues aislados de la red."
          },
          {
            "q": "¿Tiene API?",
            "a": "Sí. Ofrece una API REST con documentación OpenAPI, proceso por lotes y pipelines."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "SnapOtter encaja con quien se autoaloja y quiere un lugar privado para las tareas diarias con archivos y algunas herramientas de IA local, y se maneja con Docker.",
          "Las reservas: los paquetes de IA son descargas grandes, las analíticas siguen activas hasta que las desactivas, solo las GPU NVIDIA aceleran la IA y aún no hay instalador de escritorio publicado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — funciones, licencia y comando de instalación.",
          "[Sitio de SnapOtter](https://snapotter.com/es/) — grupos de herramientas, ediciones y plataformas.",
          "[Primeros pasos](https://docs.snapotter.com/es/guide/getting-started) — instalación y consejos para equipos modestos.",
          "[Referencia del motor de IA](https://docs.snapotter.com/es/api/ai) — modelos, paquetes, disco y RAM.",
          "[Despliegue](https://docs.snapotter.com/es/guide/deployment) — niveles de hardware y plataformas.",
          "[Telemetría](https://docs.snapotter.com/es/guide/telemetry) — qué envían las analíticas y cómo desactivarlas.",
          "[Versión 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — versión, fecha y notas de seguridad.",
          "[Política de privacidad](https://snapotter.com/es/privacy/) y [términos](https://snapotter.com/es/terms/) — datos de la empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Stirling PDF](/es/power-local-llm/stirling-pdf-review) — un conjunto de herramientas PDF open-core.",
          "[Reseña de Docling](/es/power-local-llm/docling-review) — convertir documentos en datos estructurados.",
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
    "heroImage": "/images/snapotter-review-hero-fr.webp",
    "title": "SnapOtter : outils de fichiers auto-hébergés avec IA locale",
    "seoTitle": "SnapOtter : outils de fichiers auto-hébergés et IA locale",
    "intro": "SnapOtter est une boîte à outils open source pour convertir, compresser et modifier images, PDF, vidéos et audio sur votre propre serveur. Certains outils utilisent des modèles d’IA exécutés en local : détourage, OCR, transcription. Ce test couvre l’installation, les outils d’IA locale, ce qui sort sur Internet et les alternatives.",
    "metaDescription": "SnapOtter est une boîte à outils AGPL-3.0 sous Docker : PDF, images, vidéo et audio, avec IA locale pour l’OCR, le détourage et la transcription.",
    "twitterDescription": "SnapOtter en test : outils PDF, image, vidéo et audio auto-hébergés avec IA locale. Sources vérifiées, pas de test pratique.",
    "audience": "Auto-hébergeurs et utilisateurs de homelab qui veulent convertir, compresser et transcrire des fichiers sans service en ligne et savent utiliser Docker.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "test snapotter",
      "snapotter docker",
      "convertisseur de fichiers auto-hébergé",
      "suppression d’arrière-plan ia locale",
      "alternative open source à ilovepdf"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter est une boîte à outils auto-hébergée de plus de 200 outils pour PDF, images, vidéo et audio, dont les outils d’IA s’exécutent sur votre propre machine.** Elle s’installe avec une commande Docker ; les modèles d’IA se téléchargent à part et les statistiques anonymes sont activées par défaut. Ce test s’appuie sur le site, la documentation et le dépôt, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "SnapOtter traite-t-il les fichiers en local ?",
        "answer": "Oui, selon le projet : les fichiers restent sur le serveur qui l’exécute et les modèles d’IA tournent en local après un téléchargement unique.",
        "bullets": [
          "AGPL-3.0 et gratuit ; l’édition Enterprise est sur devis.",
          "Fonctionne sous Docker sur Linux, macOS et Windows ; les outils d’IA utilisent le CPU ou un GPU NVIDIA.",
          "Les statistiques anonymes sont activées par défaut et peuvent être désactivées."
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
        "label": "Obtenir SnapOtter",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "Outils d’IA locale",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter est une boîte à outils open source qui convertit, compresse et modifie PDF, images, vidéo et audio sur votre propre serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’ouvrez dans un navigateur, déposez un fichier et choisissez un outil ; le travail se fait sur la machine qui l’exécute."
          }
        ],
        "items": [
          "Couvre des outils PDF, image, vidéo et audio, une API REST, le traitement par lots et des pipelines.",
          "Les outils d’IA locale couvrent le détourage, l’agrandissement, l’OCR, le floutage de visages et la transcription.",
          "S’installe avec une commande Docker ; les modèles d’IA se téléchargent à l’activation.",
          "La version 2.4.0 est sortie le 3 décembre 2026 et corrige une faille de gravité élevée de la 2.3.0 et antérieures.",
          "L’interface existe en 21 langues et fonctionne aussi dans un navigateur mobile."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir SnapOtter",
        "content": [
          "**Installez Docker Desktop, lancez `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest`, ouvrez `http://localhost:1349` et connectez-vous avec `admin` / `admin`.** SnapOtter demande un nouveau mot de passe à la première connexion."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[snapotter.com](https://snapotter.com/fr/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[SnapOtter sur GitHub](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Premiers pas](https://docs.snapotter.com/fr/guide/getting-started)"
          },
          {
            "Élément": "Outils d’IA locale",
            "Lien": "[Référence du moteur d’IA](https://docs.snapotter.com/fr/api/ai)"
          },
          {
            "Élément": "Démo en ligne",
            "Lien": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de SnapOtter](https://snapotter.com/fr/privacy/)"
          }
        ],
        "note": "Un terminal et Docker sont nécessaires ; aucun installateur autonome n’était listé le 22 décembre 2026. Des commits récents mentionnent une application de bureau, mais l’historique indique que ses téléchargements restent masqués tant que les installateurs ne sont pas publiés."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SnapOtter"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SnapOtter": "2.4.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "SnapOtter": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "SnapOtter": "AGPL-3.0, plus une licence commerciale"
          },
          {
            "Critère": "Plateforme",
            "SnapOtter": "Docker sous Linux, macOS, Windows ; Raspberry Pi 4/5 (arm64)"
          },
          {
            "Critère": "Matériel",
            "SnapOtter": "2 Go de RAM sans IA ; 4 Go ou plus pour les outils d’IA sur CPU"
          },
          {
            "Critère": "GPU",
            "SnapOtter": "NVIDIA CUDA en option ; les GPU Intel et AMD ne servent pas à l’IA"
          },
          {
            "Critère": "Prix",
            "SnapOtter": "Open source gratuit ; Enterprise sur demande"
          },
          {
            "Critère": "Société",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd., Singapour"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "Ce que fait SnapOtter",
        "content": [
          "**SnapOtter réunit des centaines d’outils de fichiers derrière une interface web et une API.** Le README annonce plus de 200 outils ; le site en compte actuellement 323, en quatre groupes : image, vidéo, audio, et PDF et fichiers.",
          "Tâches typiques : réduire une photo, fusionner des PDF, convertir un tableur en CSV, transformer un enregistrement en GIF ou transcrire un mémo vocal. Les outils s’enchaînent en pipelines ou s’exécutent par lots.",
          "L’édition open source inclut les rôles multi-utilisateurs et la connexion OIDC. SAML SSO, SCIM, le stockage compatible S3 et les exports d’audit relèvent, selon le site, de l’édition Enterprise payante."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Outils et modèles d’IA locale",
        "content": [
          "**Selon la documentation, les outils d’IA s’exécutent sur votre serveur et n’ont besoin d’aucune clé d’API externe.** Les modèles ne sont pas dans l’image Docker : un administrateur installe chaque lot dans les réglages et les téléchargements vont dans le volume `/data/ai`.",
          "Installer tous les lots demande environ 20 à 25 Go de disque, d’après le guide de déploiement ; chaque lot pris seul est bien plus petit."
        ],
        "columns": [
          "Outil",
          "Modèle cité dans la documentation"
        ],
        "rows": [
          {
            "Outil": "Détourage",
            "Modèle cité dans la documentation": "rembg avec BiRefNet ou U2-Net"
          },
          {
            "Outil": "Agrandissement",
            "Modèle cité dans la documentation": "RealESRGAN"
          },
          {
            "Outil": "Amélioration des visages",
            "Modèle cité dans la documentation": "GFPGAN, CodeFormer"
          },
          {
            "Outil": "Effacement d’objets",
            "Modèle cité dans la documentation": "LaMa ; Stable Diffusion 1.5 en mode haute qualité"
          },
          {
            "Outil": "OCR",
            "Modèle cité dans la documentation": "Tesseract (rapide), RapidOCR (équilibré, meilleur)"
          },
          {
            "Outil": "Transcription",
            "Modèle cité dans la documentation": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, vos fichiers restent sur la machine qui exécute SnapOtter, mais le logiciel envoie des statistiques anonymes tant que vous ne les désactivez pas.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Les statistiques sont activées par défaut sur chaque instance, sans invite au premier lancement. Elles envoient à PostHog l’usage des outils, les durées, les codes d’erreur, un identifiant d’instance anonyme, la version, le système et un indicateur de GPU, et à Sentry des rapports de plantage.",
          "La documentation indique que les noms et contenus de fichiers, les résultats d’OCR et les métadonnées d’image ne sont jamais collectés. Un administrateur peut les désactiver dans Settings > System > Privacy.",
          "Les lots de modèles se téléchargent quand un administrateur active un outil ; la documentation décrit un réglage de miroir Hugging Face pour les réseaux restreints.",
          "La première connexion utilise l’identifiant par défaut `admin` / `admin` ; changez-le tout de suite, surtout si l’instance est joignable depuis l’extérieur de votre réseau.",
          "Les notes de la version 2.4.0 décrivent une faille de gravité élevée (GHSA-jh4x-x7c5-v6vh) dans la 2.3.0 et antérieures, où les résultats de lots et de pipelines pouvaient être téléchargés avec un identifiant de tâche ; mettez à jour si plusieurs personnes utilisent votre instance."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter face aux alternatives",
        "content": [
          "Ces outils couvrent une partie du même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "SnapOtter",
            "À choisir si": "Vous voulez des outils PDF, image, vidéo, audio et d’IA locale dans une appli web auto-hébergée",
            "Prix": "Gratuit ; Enterprise sur demande"
          },
          {
            "Outil": "[Stirling PDF](/fr/power-local-llm/stirling-pdf-review)",
            "À choisir si": "Vous travaillez surtout sur des PDF et voulez des installateurs de bureau",
            "Prix": "Offre gratuite, plans payants"
          },
          {
            "Outil": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "À choisir si": "Vous n’avez besoin que d’agrandir des images",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Faster Whisper](/fr/power-local-llm/faster-whisper-review)",
            "À choisir si": "Vous n’avez besoin que de la reconnaissance vocale pour vos scripts",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SnapOtter est-il gratuit ?",
            "a": "Selon le site, l’édition open source est gratuite sous AGPL-3.0, avec tous les outils et un usage illimité. Une licence commerciale et l’édition Enterprise sont proposées sur devis."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Non. Sans GPU NVIDIA, les outils d’IA passent sur le CPU ; la documentation précise que les puces graphiques Intel et AMD ne servent pas à l’IA."
          },
          {
            "q": "Peut-il fonctionner sans Internet ?",
            "a": "La documentation indique que les modèles tournent en local sans Internet après le premier téléchargement, et le site présente le déploiement isolé du réseau comme pris en charge."
          },
          {
            "q": "Existe-t-il une API ?",
            "a": "Oui. Une API REST avec documentation OpenAPI, du traitement par lots et des pipelines sont proposés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SnapOtter convient aux auto-hébergeurs qui veulent un endroit privé pour les tâches courantes sur fichiers et quelques outils d’IA locale, et qui sont à l’aise avec Docker.",
          "Les réserves : les lots d’IA sont de gros téléchargements, les statistiques restent actives jusqu’à leur désactivation, seuls les GPU NVIDIA accélèrent l’IA et aucun installateur de bureau n’est encore publié."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — fonctions, licence et commande d’installation.",
          "[Site de SnapOtter](https://snapotter.com/fr/) — groupes d’outils, éditions et plateformes.",
          "[Premiers pas](https://docs.snapotter.com/fr/guide/getting-started) — installation et conseils pour petites machines.",
          "[Référence du moteur d’IA](https://docs.snapotter.com/fr/api/ai) — modèles, lots, disque et RAM.",
          "[Déploiement](https://docs.snapotter.com/fr/guide/deployment) — niveaux de matériel et plateformes.",
          "[Télémétrie](https://docs.snapotter.com/fr/guide/telemetry) — ce que les statistiques envoient et comment les désactiver.",
          "[Version 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — version, date et notes de sécurité.",
          "[Politique de confidentialité](https://snapotter.com/fr/privacy/) et [conditions](https://snapotter.com/fr/terms/) — informations sur la société."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Stirling PDF](/fr/power-local-llm/stirling-pdf-review) — une boîte à outils PDF open-core.",
          "[Test de Docling](/fr/power-local-llm/docling-review) — transformer des documents en données structurées.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/snapotter-review-hero-ja.webp",
    "title": "SnapOtterレビュー：ローカルAI付きのセルフホスト型ファイルツール",
    "seoTitle": "SnapOtter：ローカルAI付きセルフホスト型ファイルツール",
    "intro": "SnapOtterは、画像・PDF・動画・音声の変換、圧縮、編集を自分のサーバーで行えるオープンソースのツール集です。背景除去、OCR、文字起こしなど、一部のツールはローカルで動くAIモデルを使います。このレビューでは、導入方法、ローカルAIツール、外部に送られる情報、比較対象を整理します。",
    "metaDescription": "SnapOtterはDockerで動かすAGPL-3.0のファイルツール集。PDF・画像・動画・音声に加え、OCR、背景除去、文字起こしのローカルAIを備えます。",
    "twitterDescription": "SnapOtterレビュー：ローカルAI付きのセルフホスト型PDF・画像・動画・音声ツール。情報源は確認済み、実機検証は未実施です。",
    "audience": "オンラインサービスを使わずにファイルの変換・圧縮・文字起こしをしたい、Dockerを扱えるセルフホスト派やホームラボ利用者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "SnapOtter レビュー",
      "SnapOtter Docker",
      "セルフホスト ファイル変換",
      "ローカルAI 背景除去",
      "iLovePDF 代替 オープンソース"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtterは、PDF・画像・動画・音声向けの200以上のツールを備えたセルフホスト型のツール集で、AIツールは自分のマシン上で動きます。** Dockerコマンド1つで導入でき、AIモデルは別途ダウンロードし、匿名の利用統計は初期設定で有効です。このレビューは公式サイト、ドキュメント、リポジトリに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "SnapOtterはファイルをローカルで処理しますか。",
        "answer": "はい。プロジェクトによると、ファイルは実行しているサーバーに留まり、AIモデルは初回ダウンロード後にローカルで動作します。",
        "bullets": [
          "AGPL-3.0で無料。Enterprise版は個別見積もりです。",
          "Docker経由でLinux・macOS・Windowsで動作し、AIツールはCPUまたはNVIDIA GPUを使います。",
          "匿名の利用統計は初期設定で有効ですが、無効にできます。"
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
        "label": "SnapOtterの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "ローカルAIツール",
        "anchor": "local-ai-tools"
      },
      {
        "label": "プライバシーと制限",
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
            "text": "SnapOtterは、PDF・画像・動画・音声の変換、圧縮、編集を自分のサーバーで行えるオープンソースのツール集です。"
          },
          {
            "type": "plain-terms",
            "text": "ブラウザで開き、ファイルをドロップしてツールを選ぶと、処理は実行しているマシン上で行われます。"
          }
        ],
        "items": [
          "PDF・画像・動画・音声のツール、REST API、バッチ処理、パイプラインを備えます。",
          "ローカルAIツールとして、背景除去、高画質化、OCR、顔ぼかし、文字起こしがあります。",
          "Dockerコマンド1つで導入でき、AIモデルは有効化したときにダウンロードされます。",
          "バージョン2.4.0は2026年12月3日に公開され、2.3.0以前の重大度の高い脆弱性が修正されています。",
          "画面は21言語に対応し、スマートフォンのブラウザでも使えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SnapOtterの入手方法",
        "content": [
          "**Docker Desktopをインストールして `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest` を実行し、`http://localhost:1349` を開いて `admin` / `admin` でサインインします。** 初回サインイン時に新しいパスワードの設定を求められます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[snapotter.com](https://snapotter.com/ja/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのSnapOtter](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[はじめに](https://docs.snapotter.com/ja/guide/getting-started)"
          },
          {
            "項目": "ローカルAIツール",
            "リンク": "[AIエンジンのリファレンス](https://docs.snapotter.com/ja/api/ai)"
          },
          {
            "項目": "ライブデモ",
            "リンク": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[SnapOtterのプライバシーポリシー](https://snapotter.com/ja/privacy/)"
          }
        ],
        "note": "ターミナルとDockerが必要で、2026年12月22日時点で単体のインストーラーは掲載されていませんでした。最近のコミットにはデスクトップアプリへの言及がありますが、コミットログによると、インストーラーが公開されるまでダウンロードは非表示です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "SnapOtter"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SnapOtter": "2.4.0"
          },
          {
            "項目": "最終更新",
            "SnapOtter": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "SnapOtter": "AGPL-3.0（商用ライセンスもあり）"
          },
          {
            "項目": "対応環境",
            "SnapOtter": "Docker（Linux・macOS・Windows）、Raspberry Pi 4/5（arm64）"
          },
          {
            "項目": "必要環境",
            "SnapOtter": "AIなしならRAM 2GB、CPUでのAIツールは4GB以上"
          },
          {
            "項目": "GPU",
            "SnapOtter": "NVIDIA CUDAは任意。IntelとAMDのGPUはAIに使われません"
          },
          {
            "項目": "料金",
            "SnapOtter": "オープンソース版は無料、Enterpriseは要問い合わせ"
          },
          {
            "項目": "運営会社",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd.（シンガポール）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "SnapOtterでできること",
        "content": [
          "**SnapOtterは、数百のファイルツールを1つのWeb画面とAPIにまとめています。** READMEは200以上のツールとしており、公式サイトでは現在323と数えられています。画像、動画、音声、PDFとファイルの4グループです。",
          "代表的な用途は、写真の縮小、PDFの結合、表計算ファイルのCSV変換、録画のGIF化、ボイスメモの文字起こしです。ツールはパイプラインとしてつなげたり、まとめて実行したりできます。",
          "オープンソース版にはマルチユーザーのロールとOIDCサインインが含まれます。公式サイトによると、SAML SSO、SCIM、S3互換ストレージ、監査ログの出力は有料のEnterprise版です。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "ローカルAIツールとモデル",
        "content": [
          "**ドキュメントによると、AIツールは自分のサーバー上で動き、外部のAPIキーは不要です。** モデルファイルはDockerイメージに含まれず、管理者が設定画面でバンドルごとにインストールし、ダウンロードは`/data/ai`ボリュームに保存されます。",
          "デプロイガイドによると、全バンドルを入れると約20〜25GBのディスクが必要です。個別のバンドルはそれよりずっと小さくなります。"
        ],
        "columns": [
          "ツール",
          "ドキュメントに記載のモデル"
        ],
        "rows": [
          {
            "ツール": "背景除去",
            "ドキュメントに記載のモデル": "rembg（BiRefNetまたはU2-Net）"
          },
          {
            "ツール": "高画質化",
            "ドキュメントに記載のモデル": "RealESRGAN"
          },
          {
            "ツール": "顔の補正",
            "ドキュメントに記載のモデル": "GFPGAN、CodeFormer"
          },
          {
            "ツール": "オブジェクト消去",
            "ドキュメントに記載のモデル": "LaMa（高品質モードではStable Diffusion 1.5）"
          },
          {
            "ツール": "OCR",
            "ドキュメントに記載のモデル": "Tesseract（高速）、RapidOCR（バランス型・高精度）"
          },
          {
            "ツール": "文字起こし",
            "ドキュメントに記載のモデル": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、ファイルはSnapOtterを動かしているマシンに留まりますが、無効にしない限り匿名の利用統計が送信されます。** PromptQuorumは通信内容を確認していません。"
        ],
        "items": [
          "利用統計はすべてのインスタンスで初期設定で有効で、初回起動時の確認はありません。ツールの使用状況、所要時間、エラーコード、匿名のインスタンスID、バージョン、OS、GPUの有無がPostHogに、クラッシュレポートがSentryに送られます。",
          "ドキュメントによると、ファイル名、ファイルの内容、OCRの出力、画像メタデータは収集されません。管理者はSettings > System > Privacyで無効にできます。",
          "AIモデルのバンドルは管理者がツールを有効にしたときにダウンロードされます。ドキュメントには、制限のあるネットワーク向けにHugging Faceのミラーを指定する設定が記載されています。",
          "初回のサインインは既定の `admin` / `admin` です。特にネットワーク外から到達できる場合は、すぐに変更してください。",
          "2.4.0のリリースノートには、2.3.0以前でバッチやパイプラインの結果をジョブIDでダウンロードできてしまう重大度の高い脆弱性（GHSA-jh4x-x7c5-v6vh）が記載されています。複数人で使う場合は更新してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtterと代替候補",
        "content": [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "SnapOtter",
            "向いている場合": "PDF・画像・動画・音声とローカルAIのツールを、セルフホストのWebアプリ1つにまとめたい",
            "料金": "無料、Enterpriseは要問い合わせ"
          },
          {
            "ツール": "[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)",
            "向いている場合": "主にPDFを扱い、デスクトップ用インストーラーが欲しい",
            "料金": "無料枠あり、有料プランあり"
          },
          {
            "ツール": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "向いている場合": "画像の高画質化だけが必要",
            "料金": "無料"
          },
          {
            "ツール": "[Faster Whisper](/ja/power-local-llm/faster-whisper-review)",
            "向いている場合": "自作スクリプト向けの音声認識だけが必要",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SnapOtterは無料ですか。",
            "a": "公式サイトによると、オープンソース版はAGPL-3.0で、全ツールを無制限に無料で使えます。商用ライセンスとEnterprise版は個別見積もりです。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "いいえ。NVIDIA GPUがなければAIツールはCPUで動きます。ドキュメントによると、IntelとAMDの内蔵GPUはAIに使われません。"
          },
          {
            "q": "インターネットなしで動きますか。",
            "a": "ドキュメントによると、モデルは初回ダウンロード後はインターネットなしでローカルに動作し、公式サイトはエアギャップ環境での運用に対応するとしています。"
          },
          {
            "q": "APIはありますか。",
            "a": "はい。OpenAPIドキュメント付きのREST API、バッチ処理、パイプラインがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "SnapOtterは、日常的なファイル作業といくつかのローカルAIツールを1か所で安全に済ませたく、Dockerを扱えるセルフホスト派に向いています。",
          "注意点は、AIバンドルのダウンロードが大きいこと、利用統計は無効にするまで有効なこと、AIを高速化できるのはNVIDIA GPUだけなこと、デスクトップ用インストーラーがまだ公開されていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — 機能、ライセンス、導入コマンド。",
          "[SnapOtter公式サイト](https://snapotter.com/ja/) — ツールのグループ、エディション、対応環境。",
          "[はじめに](https://docs.snapotter.com/ja/guide/getting-started) — 導入手順と低スペック向けの助言。",
          "[AIエンジンのリファレンス](https://docs.snapotter.com/ja/api/ai) — モデル、バンドル、ディスクとRAM。",
          "[デプロイ](https://docs.snapotter.com/ja/guide/deployment) — ハードウェアの区分と対応環境。",
          "[テレメトリ](https://docs.snapotter.com/ja/guide/telemetry) — 利用統計の送信内容と無効化の方法。",
          "[リリース2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — バージョン、日付、セキュリティ情報。",
          "[プライバシーポリシー](https://snapotter.com/ja/privacy/)と[利用規約](https://snapotter.com/ja/terms/) — 運営会社の情報。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Stirling PDFレビュー](/ja/power-local-llm/stirling-pdf-review) — オープンコアのPDFツール集。",
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — 文書を構造化データに変換。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/snapotter-review-hero-zh.webp",
    "title": "SnapOtter 评测：带本地 AI 的自托管文件工具",
    "seoTitle": "SnapOtter 评测：带本地 AI 的自托管文件工具",
    "intro": "SnapOtter 是开源工具集，可在你自己的服务器上转换、压缩和编辑图片、PDF、视频和音频。部分工具使用在本地运行的 AI 模型，例如抠图、OCR 和转写。本评测介绍安装方式、本地 AI 工具、哪些数据会联网以及可比较的同类工具。",
    "metaDescription": "SnapOtter 是用 Docker 运行的 AGPL-3.0 文件工具集：PDF、图片、视频、音频工具，并带有用于 OCR、抠图和转写的本地 AI。",
    "twitterDescription": "SnapOtter 评测：带本地 AI 的自托管 PDF、图片、视频和音频工具。已核对公开资料，未做实机测试。",
    "audience": "希望不依赖在线服务来转换、压缩和转写文件，并且会用 Docker 的自托管用户和家庭实验室玩家。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "SnapOtter 评测",
      "SnapOtter Docker",
      "自托管文件转换",
      "本地 AI 抠图",
      "开源 iLovePDF 替代"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter 是自托管工具集，提供 200 多个 PDF、图片、视频和音频工具，其中的 AI 工具在你自己的机器上运行。** 一条 Docker 命令即可安装；AI 模型需另行下载，匿名统计默认开启。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "SnapOtter 会在本地处理文件吗？",
        "answer": "会，据项目说明：文件留在运行它的服务器上，AI 模型在一次性下载后于本地运行。",
        "bullets": [
          "AGPL-3.0 且免费；Enterprise 版需单独报价。",
          "通过 Docker 在 Linux、macOS 和 Windows 上运行；AI 工具使用 CPU 或 NVIDIA GPU。",
          "匿名统计默认开启，可以关闭。"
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
        "label": "获取 SnapOtter",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "本地 AI 工具",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter 是开源工具集，可在你自己的服务器上转换、压缩和编辑 PDF、图片、视频和音频。"
          },
          {
            "type": "plain-terms",
            "text": "在浏览器中打开，拖入文件并选择工具，处理就在运行它的机器上完成。"
          }
        ],
        "items": [
          "包含 PDF、图片、视频和音频工具，以及 REST API、批处理和流水线。",
          "本地 AI 工具涵盖抠图、放大、OCR、人脸模糊和转写。",
          "一条 Docker 命令即可安装；AI 模型在你启用时下载。",
          "2.4.0 版于 2026年12月3日 发布，修复了 2.3.0 及更早版本中的一个高危安全公告。",
          "界面提供 21 种语言，也可在手机浏览器中使用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 SnapOtter",
        "content": [
          "**安装 Docker Desktop，运行 `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest`，然后打开 `http://localhost:1349`，用 `admin` / `admin` 登录。** 首次登录时 SnapOtter 会要求设置新密码。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[snapotter.com](https://snapotter.com/zh-CN/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 SnapOtter](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "项目": "快速入门",
            "链接": "[入门指南](https://docs.snapotter.com/zh-CN/guide/getting-started)"
          },
          {
            "项目": "本地 AI 工具",
            "链接": "[AI 引擎参考](https://docs.snapotter.com/zh-CN/api/ai)"
          },
          {
            "项目": "在线演示",
            "链接": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "项目": "隐私政策",
            "链接": "[SnapOtter 隐私政策](https://snapotter.com/zh-CN/privacy/)"
          }
        ],
        "note": "需要终端和 Docker；截至 2026年12月22日 未列出独立安装包。近期提交提到桌面应用，但提交记录显示在安装包发布前，其下载入口保持隐藏。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "SnapOtter"
        ],
        "rows": [
          {
            "项目": "版本",
            "SnapOtter": "2.4.0"
          },
          {
            "项目": "最后更新",
            "SnapOtter": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "SnapOtter": "AGPL-3.0，另有商业许可"
          },
          {
            "项目": "平台",
            "SnapOtter": "Docker（Linux、macOS、Windows）；Raspberry Pi 4/5（arm64）"
          },
          {
            "项目": "硬件",
            "SnapOtter": "不用 AI 时 2 GB 内存；在 CPU 上用 AI 工具需 4 GB 以上"
          },
          {
            "项目": "GPU",
            "SnapOtter": "NVIDIA CUDA 可选；Intel 和 AMD 显卡不用于 AI"
          },
          {
            "项目": "价格",
            "SnapOtter": "开源版免费；Enterprise 需咨询"
          },
          {
            "项目": "公司",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd.，新加坡"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "SnapOtter 的功能",
        "content": [
          "**SnapOtter 把数百个文件工具放在一个网页界面和一套 API 之后。** README 称有 200 多个工具；官网目前统计为 323 个，分为图片、视频、音频、PDF 与文件四组。",
          "常见用途包括缩小照片、合并 PDF、把表格转为 CSV、把录屏转成 GIF、转写语音备忘录。工具可串成流水线，也可批量运行。",
          "据官网介绍，开源版包含多用户角色和 OIDC 登录；SAML SSO、SCIM、兼容 S3 的存储和审计日志导出属于付费的 Enterprise 版。"
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "本地 AI 工具与模型",
        "content": [
          "**据文档说明，AI 工具在你的服务器上运行，不需要外部 API 密钥。** 模型文件不在 Docker 镜像里：管理员在设置中逐个安装功能包，下载内容保存在 `/data/ai` 卷。",
          "据部署指南，安装全部功能包约需 20-25 GB 磁盘；单个功能包要小得多。"
        ],
        "columns": [
          "工具",
          "文档中提到的模型"
        ],
        "rows": [
          {
            "工具": "抠图",
            "文档中提到的模型": "rembg（BiRefNet 或 U2-Net）"
          },
          {
            "工具": "放大",
            "文档中提到的模型": "RealESRGAN"
          },
          {
            "工具": "人脸增强",
            "文档中提到的模型": "GFPGAN、CodeFormer"
          },
          {
            "工具": "擦除物体",
            "文档中提到的模型": "LaMa；高质量模式用 Stable Diffusion 1.5"
          },
          {
            "工具": "OCR",
            "文档中提到的模型": "Tesseract（快速）、RapidOCR（均衡、最佳）"
          },
          {
            "工具": "转写",
            "文档中提到的模型": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目方称，你的文件留在运行 SnapOtter 的机器上，但除非关闭，软件会发送匿名统计数据。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "每个实例默认开启统计，首次启动时不会提示。它向 PostHog 发送工具使用情况、耗时、错误代码、匿名实例 ID、版本、操作系统和是否有 GPU，向 Sentry 发送崩溃报告。",
          "文档称不会收集文件名、文件内容、OCR 输出和图片元数据。管理员可在 Settings > System > Privacy 中关闭统计。",
          "管理员启用某个工具时才会下载 AI 模型包；文档介绍了用于受限网络的 Hugging Face 镜像设置。",
          "首次登录使用默认账号 `admin` / `admin`；请立即修改，尤其是实例可从你的网络之外访问时。",
          "2.4.0 的发布说明提到 2.3.0 及更早版本存在一个高危公告（GHSA-jh4x-x7c5-v6vh）：批处理和流水线的结果可凭任务 ID 下载；如果多人使用你的实例，请升级。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter 与同类工具",
        "content": [
          "这些工具覆盖相近领域的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "SnapOtter",
            "适合场景": "想在一个自托管网页应用里使用 PDF、图片、视频、音频和本地 AI 工具",
            "价格": "免费；Enterprise 需咨询"
          },
          {
            "工具": "[Stirling PDF](/zh/power-local-llm/stirling-pdf-review)",
            "适合场景": "主要处理 PDF，并想要桌面安装包",
            "价格": "有免费层，另有付费方案"
          },
          {
            "工具": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "适合场景": "只需要放大图片",
            "价格": "免费"
          },
          {
            "工具": "[Faster Whisper](/zh/power-local-llm/faster-whisper-review)",
            "适合场景": "只需要给自己的脚本用语音转文字",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SnapOtter 免费吗？",
            "a": "据官网，开源版采用 AGPL-3.0，所有工具均可免费无限使用。商业许可和 Enterprise 版需单独报价。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "不需要。没有 NVIDIA GPU 时，AI 工具会改用 CPU；文档称 Intel 和 AMD 集成显卡不用于 AI。"
          },
          {
            "q": "可以离线运行吗？",
            "a": "文档称模型在首次下载后可在本地运行、无需联网，官网也列出支持隔离网络（air-gapped）部署。"
          },
          {
            "q": "有 API 吗？",
            "a": "有。提供带 OpenAPI 文档的 REST API，并支持批处理和流水线。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "SnapOtter 适合想在一处私密地完成日常文件任务并使用一些本地 AI 工具、且会用 Docker 的自托管用户。",
          "需要注意：AI 功能包下载量大，统计默认开启直到你关闭，只有 NVIDIA GPU 能加速 AI 工具，桌面安装包尚未发布。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — 功能、许可证和安装命令。",
          "[SnapOtter 官网](https://snapotter.com/zh-CN/) — 工具分组、版本和平台。",
          "[入门指南](https://docs.snapotter.com/zh-CN/guide/getting-started) — 安装和低配置建议。",
          "[AI 引擎参考](https://docs.snapotter.com/zh-CN/api/ai) — 模型、功能包、磁盘和内存。",
          "[部署](https://docs.snapotter.com/zh-CN/guide/deployment) — 硬件档位和平台。",
          "[遥测](https://docs.snapotter.com/zh-CN/guide/telemetry) — 统计发送的内容及关闭方法。",
          "[2.4.0 发布页](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — 版本、日期和安全说明。",
          "[隐私政策](https://snapotter.com/zh-CN/privacy/)和[服务条款](https://snapotter.com/zh-CN/terms/) — 公司信息。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Stirling PDF 评测](/zh/power-local-llm/stirling-pdf-review) — 开放核心的 PDF 工具集。",
          "[Docling 评测](/zh/power-local-llm/docling-review) — 把文档转成结构化数据。",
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
    "heroImage": "/images/snapotter-review-hero-pt.webp",
    "title": "Análise do SnapOtter: ferramentas de arquivos com IA local",
    "seoTitle": "Análise do SnapOtter: arquivos auto-hospedados e IA local",
    "intro": "O SnapOtter é um conjunto de ferramentas de código aberto para converter, comprimir e editar imagens, PDFs, vídeo e áudio no seu próprio servidor. Algumas ferramentas usam modelos de IA que rodam localmente, como remover fundo, OCR e transcrição. Esta análise cobre a instalação, as ferramentas de IA local, o que vai para a internet e com o que comparar.",
    "metaDescription": "O SnapOtter é um conjunto AGPL-3.0 que você roda com Docker: ferramentas de PDF, imagem, vídeo e áudio com IA local para OCR, remover fundo e transcrever.",
    "twitterDescription": "Análise do SnapOtter: ferramentas de PDF, imagem, vídeo e áudio auto-hospedadas com IA local. Fontes conferidas, sem teste prático.",
    "audience": "Quem se auto-hospeda e usuários de homelab que querem converter, comprimir e transcrever arquivos sem um serviço online e sabem usar Docker.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "análise snapotter",
      "snapotter docker",
      "conversor de arquivos auto-hospedado",
      "remover fundo com ia local",
      "alternativa open source ao ilovepdf"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O SnapOtter é um conjunto auto-hospedado com mais de 200 ferramentas para PDF, imagens, vídeo e áudio, cujas ferramentas de IA rodam na sua própria máquina.** Ele se instala com um comando do Docker; os modelos de IA são baixados à parte e as análises anônimas vêm ativadas por padrão. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O SnapOtter processa os arquivos localmente?",
        "answer": "Sim, segundo o projeto: os arquivos ficam no servidor onde ele roda e os modelos de IA funcionam localmente depois de um download único.",
        "bullets": [
          "AGPL-3.0 e gratuito; a edição Enterprise é cotada à parte.",
          "Roda em Docker no Linux, macOS e Windows; as ferramentas de IA usam a CPU ou uma GPU NVIDIA.",
          "As análises anônimas vêm ativadas por padrão e podem ser desativadas."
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
        "label": "Obter o SnapOtter",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "Ferramentas de IA local",
        "anchor": "local-ai-tools"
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
            "text": "O SnapOtter é um conjunto de ferramentas de código aberto que converte, comprime e edita PDFs, imagens, vídeo e áudio no seu próprio servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você abre no navegador, solta um arquivo e escolhe uma ferramenta; o trabalho acontece na máquina que o executa."
          }
        ],
        "items": [
          "Inclui ferramentas de PDF, imagem, vídeo e áudio, uma API REST, processamento em lote e pipelines.",
          "As ferramentas de IA local cobrem remover fundo, ampliar, OCR, desfocar rostos e transcrever.",
          "Instala com um comando do Docker; os modelos de IA são baixados quando você os ativa.",
          "A versão 2.4.0 saiu em 3 de dezembro de 2026 e corrige um alerta de segurança grave da 2.3.0 e anteriores.",
          "A interface está disponível em 21 idiomas e também funciona no navegador do celular."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o SnapOtter",
        "content": [
          "**Instale o Docker Desktop, execute `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest`, abra `http://localhost:1349` e entre com `admin` / `admin`.** O SnapOtter pede uma nova senha no primeiro acesso."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[snapotter.com](https://snapotter.com/pt-BR/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[SnapOtter no GitHub](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Primeiros passos](https://docs.snapotter.com/pt-BR/guide/getting-started)"
          },
          {
            "Item": "Ferramentas de IA local",
            "Link": "[Referência do motor de IA](https://docs.snapotter.com/pt-BR/api/ai)"
          },
          {
            "Item": "Demonstração online",
            "Link": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do SnapOtter](https://snapotter.com/pt-BR/privacy/)"
          }
        ],
        "note": "São necessários um terminal e o Docker; em 22 de dezembro de 2026 não havia instalador independente listado. Commits recentes mencionam um app de desktop, mas o histórico indica que seus downloads ficam ocultos até que os instaladores sejam publicados."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SnapOtter"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SnapOtter": "2.4.0"
          },
          {
            "Atributo": "Última atualização",
            "SnapOtter": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "SnapOtter": "AGPL-3.0, mais licença comercial"
          },
          {
            "Atributo": "Plataforma",
            "SnapOtter": "Docker no Linux, macOS e Windows; Raspberry Pi 4/5 (arm64)"
          },
          {
            "Atributo": "Hardware",
            "SnapOtter": "2 GB de RAM sem IA; 4 GB ou mais para as ferramentas de IA na CPU"
          },
          {
            "Atributo": "GPU",
            "SnapOtter": "NVIDIA CUDA opcional; GPUs Intel e AMD não são usadas para IA"
          },
          {
            "Atributo": "Preço",
            "SnapOtter": "Código aberto grátis; Enterprise sob consulta"
          },
          {
            "Atributo": "Empresa",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd., Singapura"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "O que o SnapOtter faz",
        "content": [
          "**O SnapOtter reúne centenas de ferramentas de arquivos atrás de uma interface web e de uma API.** O README fala em mais de 200 ferramentas; o site conta hoje 323, em quatro grupos: imagem, vídeo, áudio, e PDF e arquivos.",
          "Tarefas típicas: reduzir uma foto, juntar PDFs, converter uma planilha em CSV, transformar uma gravação em GIF ou transcrever um memorando de voz. As ferramentas podem ser encadeadas em pipelines ou executadas em lote.",
          "A edição de código aberto inclui papéis para vários usuários e login OIDC. SAML SSO, SCIM, armazenamento compatível com S3 e exportação de auditoria pertencem, segundo o site, à edição Enterprise paga."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "Ferramentas e modelos de IA local",
        "content": [
          "**Segundo a documentação, as ferramentas de IA rodam no seu servidor e não precisam de chaves de API externas.** Os modelos não vêm na imagem do Docker: um administrador instala cada pacote nas configurações e os downloads vão para o volume `/data/ai`.",
          "Instalar todos os pacotes exige cerca de 20-25 GB de disco, segundo o guia de implantação; cada pacote isolado é bem menor."
        ],
        "columns": [
          "Ferramenta",
          "Modelo citado na documentação"
        ],
        "rows": [
          {
            "Ferramenta": "Remover fundo",
            "Modelo citado na documentação": "rembg com BiRefNet ou U2-Net"
          },
          {
            "Ferramenta": "Ampliar imagens",
            "Modelo citado na documentação": "RealESRGAN"
          },
          {
            "Ferramenta": "Melhorar rostos",
            "Modelo citado na documentação": "GFPGAN, CodeFormer"
          },
          {
            "Ferramenta": "Apagar objetos",
            "Modelo citado na documentação": "LaMa; Stable Diffusion 1.5 no modo de alta qualidade"
          },
          {
            "Ferramenta": "OCR",
            "Modelo citado na documentação": "Tesseract (rápido), RapidOCR (equilibrado, melhor)"
          },
          {
            "Ferramenta": "Transcrição",
            "Modelo citado na documentação": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, seus arquivos ficam na máquina que roda o SnapOtter, mas o software envia análises anônimas se você não as desativar.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "As análises vêm ativadas em cada instância, sem aviso na primeira execução. Elas enviam uso das ferramentas, durações, códigos de erro, um id anônimo da instância, versão, sistema operacional e um indicador de GPU ao PostHog, e relatórios de falhas ao Sentry.",
          "A documentação diz que nomes de arquivo, conteúdo, saída de OCR e metadados de imagem nunca são coletados. Um administrador pode desativá-las em Settings > System > Privacy.",
          "Os pacotes de modelos são baixados quando um administrador ativa uma ferramenta; a documentação descreve uma configuração de espelho do Hugging Face para redes restritas.",
          "O primeiro acesso usa o login padrão `admin` / `admin`; troque-o logo, principalmente se a instância puder ser acessada de fora da sua rede.",
          "As notas da versão 2.4.0 descrevem um alerta de segurança grave (GHSA-jh4x-x7c5-v6vh) na 2.3.0 e anteriores, em que resultados de lotes e pipelines podiam ser baixados com um id de tarefa; atualize se várias pessoas usam sua instância."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter e as alternativas",
        "content": [
          "Estas opções cobrem parte do mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "SnapOtter",
            "Escolha se": "Você quer ferramentas de PDF, imagem, vídeo, áudio e IA local em um app web auto-hospedado",
            "Preço": "Grátis; Enterprise sob consulta"
          },
          {
            "Ferramenta": "[Stirling PDF](/pt/power-local-llm/stirling-pdf-review)",
            "Escolha se": "Você trabalha principalmente com PDFs e quer instaladores de desktop",
            "Preço": "Nível gratuito, planos pagos"
          },
          {
            "Ferramenta": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Escolha se": "Você só precisa ampliar imagens",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Faster Whisper](/pt/power-local-llm/faster-whisper-review)",
            "Escolha se": "Você só precisa de fala para texto nos seus scripts",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SnapOtter é gratuito?",
            "a": "Segundo o site, a edição de código aberto é gratuita sob AGPL-3.0, com todas as ferramentas e uso ilimitado. A licença comercial e a edição Enterprise são cotadas à parte."
          },
          {
            "q": "Precisa de GPU?",
            "a": "Não. Sem uma GPU NVIDIA, as ferramentas de IA passam para a CPU; a documentação diz que gráficos integrados da Intel e da AMD não são usados para IA."
          },
          {
            "q": "Funciona sem internet?",
            "a": "A documentação diz que os modelos rodam localmente sem internet depois do primeiro download, e o site lista a implantação isolada da rede como suportada."
          },
          {
            "q": "Tem API?",
            "a": "Sim. Há uma API REST com documentação OpenAPI, processamento em lote e pipelines."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O SnapOtter serve para quem se auto-hospeda e quer um lugar privado para as tarefas diárias com arquivos e algumas ferramentas de IA local, e se sente à vontade com o Docker.",
          "As ressalvas: os pacotes de IA são downloads grandes, as análises ficam ativas até você desativá-las, só GPUs NVIDIA aceleram a IA e ainda não há instalador de desktop publicado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — recursos, licença e comando de instalação.",
          "[Site do SnapOtter](https://snapotter.com/pt-BR/) — grupos de ferramentas, edições e plataformas.",
          "[Primeiros passos](https://docs.snapotter.com/pt-BR/guide/getting-started) — instalação e dicas para máquinas modestas.",
          "[Referência do motor de IA](https://docs.snapotter.com/pt-BR/api/ai) — modelos, pacotes, disco e RAM.",
          "[Implantação](https://docs.snapotter.com/pt-BR/guide/deployment) — níveis de hardware e plataformas.",
          "[Telemetria](https://docs.snapotter.com/pt-BR/guide/telemetry) — o que as análises enviam e como desativá-las.",
          "[Versão 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — versão, data e notas de segurança.",
          "[Política de privacidade](https://snapotter.com/pt-BR/privacy/) e [termos](https://snapotter.com/pt-BR/terms/) — dados da empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Stirling PDF](/pt/power-local-llm/stirling-pdf-review) — um conjunto de ferramentas PDF open-core.",
          "[Análise do Docling](/pt/power-local-llm/docling-review) — transformar documentos em dados estruturados.",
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
    "heroImage": "/images/snapotter-review-hero-ar.webp",
    "title": "مراجعة SnapOtter: أدوات ملفات ذاتية الاستضافة بذكاء اصطناعي محلي",
    "seoTitle": "مراجعة SnapOtter: أدوات ملفات ذاتية الاستضافة مع ذكاء محلي",
    "intro": "SnapOtter مجموعة أدوات مفتوحة المصدر لتحويل الصور وملفات PDF والفيديو والصوت وضغطها وتحريرها على خادمك الخاص. تستخدم بعض الأدوات نماذج ذكاء اصطناعي تعمل محليًا، مثل إزالة الخلفية وOCR والتفريغ النصي. تغطي هذه المراجعة التثبيت وأدوات الذكاء الاصطناعي المحلي وما يخرج إلى الإنترنت وما يمكن مقارنته به.",
    "metaDescription": "SnapOtter مجموعة أدوات بترخيص AGPL-3.0 تعمل عبر Docker: أدوات PDF والصور والفيديو والصوت مع ذكاء اصطناعي محلي لـ OCR وإزالة الخلفية والتفريغ النصي.",
    "twitterDescription": "مراجعة SnapOtter: أدوات PDF وصور وفيديو وصوت ذاتية الاستضافة بذكاء اصطناعي محلي. راجعنا المصادر دون تجربة عملية.",
    "audience": "لمن يستضيفون خدماتهم بأنفسهم ومستخدمي المختبرات المنزلية الذين يريدون تحويل الملفات وضغطها وتفريغها نصيًا دون خدمة عبر الإنترنت ويستطيعون استخدام Docker.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "مراجعة snapotter",
      "snapotter docker",
      "محول ملفات ذاتي الاستضافة",
      "إزالة الخلفية بذكاء اصطناعي محلي",
      "بديل مفتوح المصدر لـ ilovepdf"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter مجموعة ذاتية الاستضافة تضم أكثر من 200 أداة لملفات PDF والصور والفيديو والصوت، وتعمل أدوات الذكاء الاصطناعي فيها على جهازك.** يُثبَّت بأمر Docker واحد، وتُنزَّل نماذج الذكاء الاصطناعي بشكل منفصل، والتحليلات المجهولة مفعّلة افتراضيًا. تعتمد هذه المراجعة على الموقع والتوثيق والمستودع، لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعالج SnapOtter الملفات محليًا؟",
        "answer": "نعم بحسب المشروع: تبقى الملفات على الخادم الذي يشغّله، وتعمل نماذج الذكاء الاصطناعي محليًا بعد تنزيل لمرة واحدة.",
        "bullets": [
          "AGPL-3.0 ومجاني؛ تُسعَّر نسخة Enterprise على حدة.",
          "يعمل عبر Docker على Linux وmacOS وWindows؛ وتستخدم أدوات الذكاء الاصطناعي المعالج أو بطاقة NVIDIA.",
          "التحليلات المجهولة مفعّلة افتراضيًا ويمكن إيقافها."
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
        "label": "الحصول على SnapOtter",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "أدوات الذكاء الاصطناعي المحلي",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter مجموعة أدوات مفتوحة المصدر تحوّل ملفات PDF والصور والفيديو والصوت وتضغطها وتحرّرها على خادمك الخاص."
          },
          {
            "type": "plain-terms",
            "text": "تفتحه في المتصفح وتسقط ملفًا وتختار أداة، فيتم العمل على الجهاز الذي يشغّله."
          }
        ],
        "items": [
          "يضم أدوات PDF والصور والفيديو والصوت، وواجهة REST API ومعالجة دفعية وسلاسل معالجة.",
          "تشمل أدوات الذكاء الاصطناعي المحلي إزالة الخلفية والتكبير وOCR وتمويه الوجوه والتفريغ النصي.",
          "يُثبَّت بأمر Docker واحد؛ وتُنزَّل نماذج الذكاء الاصطناعي عند تفعيلها.",
          "صدر الإصدار 2.4.0 في 3 ديسمبر 2026 ويعالج ثغرة عالية الخطورة في 2.3.0 وما قبله.",
          "الواجهة متاحة بـ21 لغة وتعمل أيضًا في متصفح الهاتف."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على SnapOtter",
        "content": [
          "**ثبّت Docker Desktop ونفّذ `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest` ثم افتح `http://localhost:1349` وسجّل الدخول بـ `admin` / `admin`.** يطلب SnapOtter كلمة مرور جديدة عند أول تسجيل دخول."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[snapotter.com](https://snapotter.com/ar/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[SnapOtter على GitHub](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[دليل البدء](https://docs.snapotter.com/ar/guide/getting-started)"
          },
          {
            "البند": "أدوات الذكاء الاصطناعي المحلي",
            "الرابط": "[مرجع محرك الذكاء الاصطناعي](https://docs.snapotter.com/ar/api/ai)"
          },
          {
            "البند": "عرض تجريبي مباشر",
            "الرابط": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية SnapOtter](https://snapotter.com/ar/privacy/)"
          }
        ],
        "note": "يلزم طرفية وDocker؛ ولم يكن هناك مثبّت مستقل مدرجًا في 22 ديسمبر 2026. تذكر إيداعات حديثة تطبيق سطح مكتب، لكن سجل الإيداعات يفيد بأن روابط تنزيله تبقى مخفية حتى نشر المثبّتات."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "SnapOtter"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "SnapOtter": "2.4.0"
          },
          {
            "البند": "آخر تحديث",
            "SnapOtter": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "SnapOtter": "AGPL-3.0 مع ترخيص تجاري"
          },
          {
            "البند": "المنصة",
            "SnapOtter": "Docker على Linux وmacOS وWindows؛ وRaspberry Pi 4/5 (arm64)"
          },
          {
            "البند": "العتاد",
            "SnapOtter": "ذاكرة 2 GB بدون الذكاء الاصطناعي؛ 4 GB أو أكثر لأدوات الذكاء الاصطناعي على المعالج"
          },
          {
            "البند": "GPU",
            "SnapOtter": "NVIDIA CUDA اختياري؛ لا تُستخدم بطاقات Intel وAMD للذكاء الاصطناعي"
          },
          {
            "البند": "السعر",
            "SnapOtter": "النسخة المفتوحة مجانية؛ Enterprise عند الطلب"
          },
          {
            "البند": "الشركة",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd.، سنغافورة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "ماذا يفعل SnapOtter",
        "content": [
          "**يجمع SnapOtter مئات أدوات الملفات خلف واجهة ويب واحدة وواجهة API.** يذكر ملف README أكثر من 200 أداة؛ ويعدّ الموقع حاليًا 323 أداة في أربع مجموعات: الصور والفيديو والصوت وPDF والملفات.",
          "من المهام المعتادة: تصغير صورة ودمج ملفات PDF وتحويل جدول إلى CSV وتحويل تسجيل إلى GIF وتفريغ مذكرة صوتية نصيًا. يمكن ربط الأدوات في سلاسل معالجة أو تشغيلها دفعة واحدة.",
          "تتضمن النسخة المفتوحة أدوار المستخدمين المتعددين وتسجيل الدخول عبر OIDC. أما SAML SSO وSCIM والتخزين المتوافق مع S3 وتصدير سجل التدقيق فتتبع نسخة Enterprise المدفوعة بحسب الموقع."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "أدوات ونماذج الذكاء الاصطناعي المحلي",
        "content": [
          "**بحسب التوثيق، تعمل أدوات الذكاء الاصطناعي على خادمك ولا تحتاج إلى مفاتيح API خارجية.** ملفات النماذج ليست داخل صورة Docker: يثبّت المسؤول كل حزمة من الإعدادات، وتُحفظ التنزيلات في وحدة التخزين `/data/ai`.",
          "يتطلب تثبيت كل الحزم نحو 20-25 GB من القرص بحسب دليل النشر؛ وكل حزمة منفردة أصغر بكثير."
        ],
        "columns": [
          "الأداة",
          "النموذج المذكور في التوثيق"
        ],
        "rows": [
          {
            "الأداة": "إزالة الخلفية",
            "النموذج المذكور في التوثيق": "rembg مع BiRefNet أو U2-Net"
          },
          {
            "الأداة": "التكبير",
            "النموذج المذكور في التوثيق": "RealESRGAN"
          },
          {
            "الأداة": "تحسين الوجوه",
            "النموذج المذكور في التوثيق": "GFPGAN وCodeFormer"
          },
          {
            "الأداة": "مسح الكائنات",
            "النموذج المذكور في التوثيق": "LaMa؛ وStable Diffusion 1.5 في وضع الجودة العالية"
          },
          {
            "الأداة": "OCR",
            "النموذج المذكور في التوثيق": "Tesseract (سريع) وRapidOCR (متوازن، الأفضل)"
          },
          {
            "الأداة": "التفريغ النصي",
            "النموذج المذكور في التوثيق": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب المشروع، تبقى ملفاتك على الجهاز الذي يشغّل SnapOtter، لكن البرنامج يرسل تحليلات مجهولة ما لم توقفها.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "التحليلات مفعّلة افتراضيًا في كل نسخة دون سؤال عند أول تشغيل. ترسل إلى PostHog استخدام الأدوات والمدد ورموز الأخطاء ومعرّفًا مجهولًا للنسخة والإصدار ونظام التشغيل ومؤشرًا لوجود GPU، وترسل إلى Sentry تقارير الأعطال.",
          "يذكر التوثيق أنه لا تُجمع أسماء الملفات ولا محتواها ولا مخرجات OCR ولا بيانات الصور الوصفية. يستطيع المسؤول إيقافها من Settings > System > Privacy.",
          "تُنزَّل حزم النماذج عندما يفعّل المسؤول أداة ما؛ ويصف التوثيق إعدادًا لمرآة Hugging Face للشبكات المقيّدة.",
          "يستخدم أول تسجيل دخول الحساب الافتراضي `admin` / `admin`؛ غيّره فورًا، خاصة إذا كان بالإمكان الوصول إلى النسخة من خارج شبكتك.",
          "تصف ملاحظات الإصدار 2.4.0 ثغرة عالية الخطورة (GHSA-jh4x-x7c5-v6vh) في 2.3.0 وما قبله، كان يمكن فيها تنزيل نتائج الدفعات وسلاسل المعالجة بمعرّف المهمة؛ حدّث إذا كان عدة أشخاص يستخدمون نسختك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter مقارنة بالبدائل",
        "content": [
          "تغطي هذه الأدوات جزءًا من المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "SnapOtter",
            "اخترها إذا": "تريد أدوات PDF والصور والفيديو والصوت والذكاء الاصطناعي المحلي في تطبيق ويب ذاتي الاستضافة",
            "السعر": "مجاني؛ Enterprise عند الطلب"
          },
          {
            "الأداة": "[Stirling PDF](/ar/power-local-llm/stirling-pdf-review)",
            "اخترها إذا": "تعمل غالبًا على ملفات PDF وتريد مثبّتات لسطح المكتب",
            "السعر": "طبقة مجانية وباقات مدفوعة"
          },
          {
            "الأداة": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "اخترها إذا": "تحتاج فقط إلى تكبير الصور",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Faster Whisper](/ar/power-local-llm/faster-whisper-review)",
            "اخترها إذا": "تحتاج فقط إلى تحويل الكلام إلى نص لنصوصك البرمجية",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SnapOtter مجاني؟",
            "a": "بحسب الموقع، النسخة المفتوحة مجانية بترخيص AGPL-3.0 مع كل الأدوات وبلا حدود للاستخدام. أما الترخيص التجاري ونسخة Enterprise فتُسعَّران على حدة."
          },
          {
            "q": "هل يحتاج إلى بطاقة رسومات؟",
            "a": "لا. بدون بطاقة NVIDIA تنتقل أدوات الذكاء الاصطناعي إلى المعالج؛ ويذكر التوثيق أن رسومات Intel وAMD المدمجة لا تُستخدم للذكاء الاصطناعي."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "يذكر التوثيق أن النماذج تعمل محليًا دون إنترنت بعد التنزيل الأول، ويدرج الموقع النشر في شبكات معزولة ضمن المدعوم."
          },
          {
            "q": "هل توجد واجهة API؟",
            "a": "نعم. تتوفر واجهة REST API مع توثيق OpenAPI ومعالجة دفعية وسلاسل معالجة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب SnapOtter من يستضيفون خدماتهم بأنفسهم ويريدون مكانًا خاصًا لمهام الملفات اليومية وبعض أدوات الذكاء الاصطناعي المحلي ويرتاحون إلى Docker.",
          "التحفظات: حزم الذكاء الاصطناعي تنزيلات كبيرة، والتحليلات تعمل حتى توقفها، وبطاقات NVIDIA وحدها تسرّع أدوات الذكاء الاصطناعي، ولم يُنشر بعد مثبّت لسطح المكتب."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — الميزات والترخيص وأمر التثبيت.",
          "[موقع SnapOtter](https://snapotter.com/ar/) — مجموعات الأدوات والنسخ والمنصات.",
          "[دليل البدء](https://docs.snapotter.com/ar/guide/getting-started) — التثبيت ونصائح للأجهزة المتواضعة.",
          "[مرجع محرك الذكاء الاصطناعي](https://docs.snapotter.com/ar/api/ai) — النماذج والحزم والقرص والذاكرة.",
          "[النشر](https://docs.snapotter.com/ar/guide/deployment) — مستويات العتاد والمنصات.",
          "[القياس عن بُعد](https://docs.snapotter.com/ar/guide/telemetry) — ما ترسله التحليلات وكيفية إيقافها.",
          "[الإصدار 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — الإصدار والتاريخ وملاحظات الأمان.",
          "[سياسة الخصوصية](https://snapotter.com/ar/privacy/) و[الشروط](https://snapotter.com/ar/terms/) — بيانات الشركة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Stirling PDF](/ar/power-local-llm/stirling-pdf-review) — مجموعة أدوات PDF بنواة مفتوحة.",
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — تحويل المستندات إلى بيانات منظمة.",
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
    "heroImage": "/images/snapotter-review-hero-ko.webp",
    "title": "SnapOtter 리뷰: 로컬 AI를 갖춘 자체 호스팅 파일 도구",
    "seoTitle": "SnapOtter 리뷰: 로컬 AI 자체 호스팅 파일 도구",
    "intro": "SnapOtter는 이미지, PDF, 동영상, 오디오를 내 서버에서 변환·압축·편집하는 오픈소스 도구 모음입니다. 배경 제거, OCR, 받아쓰기처럼 일부 도구는 로컬에서 실행되는 AI 모델을 사용합니다. 이 리뷰는 설치 방법, 로컬 AI 도구, 외부로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "SnapOtter는 Docker로 실행하는 AGPL-3.0 파일 도구 모음입니다. PDF·이미지·동영상·오디오 도구와 OCR·배경 제거·받아쓰기용 로컬 AI를 갖췄습니다.",
    "twitterDescription": "SnapOtter 리뷰: 로컬 AI를 갖춘 자체 호스팅 PDF·이미지·동영상·오디오 도구. 출처는 확인했으며 직접 테스트는 하지 않았습니다.",
    "audience": "온라인 서비스 없이 파일을 변환·압축·받아쓰기하고 싶고 Docker를 쓸 수 있는 자체 호스팅 사용자와 홈랩 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "snapotter review",
    "targetKeywords": [
      "SnapOtter 리뷰",
      "SnapOtter Docker",
      "자체 호스팅 파일 변환기",
      "로컬 AI 배경 제거",
      "iLovePDF 대안 오픈소스"
    ],
    "current_models_mentioned": [
      "BiRefNet",
      "Real-ESRGAN",
      "GFPGAN",
      "LaMa",
      "faster-whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SnapOtter는 PDF, 이미지, 동영상, 오디오용 도구 200여 개를 갖춘 자체 호스팅 도구 모음이며, AI 도구는 내 컴퓨터에서 실행됩니다.** Docker 명령 한 줄로 설치하고, AI 모델은 따로 내려받으며, 익명 통계는 기본으로 켜져 있습니다. 이 리뷰는 웹사이트, 문서, 저장소를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "SnapOtter는 파일을 로컬에서 처리합니까?",
        "answer": "네. 프로젝트에 따르면 파일은 실행 중인 서버에 머물며, AI 모델은 한 번 내려받은 뒤 로컬에서 동작합니다.",
        "bullets": [
          "AGPL-3.0이며 무료이고, Enterprise 에디션은 별도 견적입니다.",
          "Docker로 Linux, macOS, Windows에서 실행되며 AI 도구는 CPU 또는 NVIDIA GPU를 사용합니다.",
          "익명 통계는 기본으로 켜져 있으며 끌 수 있습니다."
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
        "label": "SnapOtter 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-snapotter"
      },
      {
        "label": "로컬 AI 도구",
        "anchor": "local-ai-tools"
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
            "text": "SnapOtter는 PDF, 이미지, 동영상, 오디오를 내 서버에서 변환·압축·편집하는 오픈소스 도구 모음입니다."
          },
          {
            "type": "plain-terms",
            "text": "브라우저에서 열어 파일을 끌어다 놓고 도구를 고르면, 작업은 실행 중인 컴퓨터에서 이루어집니다."
          }
        ],
        "items": [
          "PDF·이미지·동영상·오디오 도구와 REST API, 일괄 처리, 파이프라인을 갖췄습니다.",
          "로컬 AI 도구로 배경 제거, 확대, OCR, 얼굴 흐림 처리, 받아쓰기가 있습니다.",
          "Docker 명령 한 줄로 설치하며, AI 모델은 켤 때 내려받습니다.",
          "2.4.0 버전은 2026년 12월 3일에 나왔으며 2.3.0 이하의 심각도 높은 보안 권고를 해결합니다.",
          "화면은 21개 언어로 제공되며 모바일 브라우저에서도 동작합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SnapOtter 받기",
        "content": [
          "**Docker Desktop을 설치하고 `docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest` 를 실행한 뒤 `http://localhost:1349` 에 접속해 `admin` / `admin` 으로 로그인합니다.** 처음 로그인하면 새 비밀번호를 설정하라고 안내합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[snapotter.com](https://snapotter.com/ko/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 SnapOtter](https://github.com/snapotter-hq/snapotter)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[시작 가이드](https://docs.snapotter.com/ko/guide/getting-started)"
          },
          {
            "항목": "로컬 AI 도구",
            "링크": "[AI 엔진 레퍼런스](https://docs.snapotter.com/ko/api/ai)"
          },
          {
            "항목": "라이브 데모",
            "링크": "[demo.snapotter.com](https://demo.snapotter.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[SnapOtter 개인정보 처리방침](https://snapotter.com/ko/privacy/)"
          }
        ],
        "note": "터미널과 Docker가 필요하며, 2026년 12월 22일 기준 독립 설치 프로그램은 확인되지 않았습니다. 최근 커밋에 데스크톱 앱이 언급되지만, 커밋 기록에 따르면 설치 프로그램이 공개될 때까지 다운로드는 숨겨져 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "SnapOtter"
        ],
        "rows": [
          {
            "항목": "버전",
            "SnapOtter": "2.4.0"
          },
          {
            "항목": "최근 업데이트",
            "SnapOtter": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "SnapOtter": "AGPL-3.0, 상용 라이선스 별도"
          },
          {
            "항목": "플랫폼",
            "SnapOtter": "Docker(Linux·macOS·Windows), Raspberry Pi 4/5(arm64)"
          },
          {
            "항목": "사양",
            "SnapOtter": "AI 없이 RAM 2GB, CPU에서 AI 도구는 4GB 이상"
          },
          {
            "항목": "GPU",
            "SnapOtter": "NVIDIA CUDA는 선택 사항이며 Intel·AMD GPU는 AI에 쓰이지 않음"
          },
          {
            "항목": "가격",
            "SnapOtter": "오픈소스 에디션 무료, Enterprise는 문의"
          },
          {
            "항목": "회사",
            "SnapOtter": "Chocolate Wafers General Trading Pte. Ltd., 싱가포르"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-snapotter",
        "title": "SnapOtter의 기능",
        "content": [
          "**SnapOtter는 수백 개의 파일 도구를 하나의 웹 화면과 API로 묶었습니다.** README는 200개 이상이라고 밝히며, 웹사이트는 현재 323개로 집계하고 이미지, 동영상, 오디오, PDF와 파일의 네 그룹으로 나뉩니다.",
          "대표적인 작업은 사진 줄이기, PDF 합치기, 스프레드시트를 CSV로 변환하기, 녹화를 GIF로 바꾸기, 음성 메모 받아쓰기입니다. 도구를 파이프라인으로 연결하거나 일괄 실행할 수 있습니다.",
          "웹사이트에 따르면 오픈소스 에디션에는 다중 사용자 역할과 OIDC 로그인이 포함됩니다. SAML SSO, SCIM, S3 호환 스토리지, 감사 로그 내보내기는 유료 Enterprise 에디션에 속합니다."
        ]
      },
      "details": {
        "id": "local-ai-tools",
        "title": "로컬 AI 도구와 모델",
        "content": [
          "**문서에 따르면 AI 도구는 내 서버에서 실행되며 외부 API 키가 필요 없습니다.** 모델 파일은 Docker 이미지에 들어 있지 않고, 관리자가 설정에서 번들별로 설치하며 내려받은 파일은 `/data/ai` 볼륨에 저장됩니다.",
          "배포 가이드에 따르면 모든 번들을 설치하는 데 디스크 약 20~25GB가 필요하며, 번들 하나는 훨씬 작습니다."
        ],
        "columns": [
          "도구",
          "문서에 적힌 모델"
        ],
        "rows": [
          {
            "도구": "배경 제거",
            "문서에 적힌 모델": "rembg(BiRefNet 또는 U2-Net)"
          },
          {
            "도구": "확대",
            "문서에 적힌 모델": "RealESRGAN"
          },
          {
            "도구": "얼굴 보정",
            "문서에 적힌 모델": "GFPGAN, CodeFormer"
          },
          {
            "도구": "개체 지우기",
            "문서에 적힌 모델": "LaMa, 고품질 모드는 Stable Diffusion 1.5"
          },
          {
            "도구": "OCR",
            "문서에 적힌 모델": "Tesseract(빠름), RapidOCR(균형, 최고)"
          },
          {
            "도구": "받아쓰기",
            "문서에 적힌 모델": "faster-whisper"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 파일은 SnapOtter를 실행하는 컴퓨터에 머물지만, 끄지 않으면 소프트웨어가 익명 통계를 전송합니다.** PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "통계는 모든 인스턴스에서 기본으로 켜져 있으며 첫 실행 시 묻지 않습니다. 도구 사용 현황, 소요 시간, 오류 코드, 익명 인스턴스 ID, 버전, 운영체제, GPU 유무를 PostHog로, 충돌 보고서를 Sentry로 보냅니다.",
          "문서에 따르면 파일 이름, 파일 내용, OCR 결과, 이미지 메타데이터는 수집하지 않습니다. 관리자는 Settings > System > Privacy에서 끌 수 있습니다.",
          "AI 모델 번들은 관리자가 도구를 켤 때 내려받으며, 문서에는 제한된 네트워크용 Hugging Face 미러 설정이 설명되어 있습니다.",
          "첫 로그인은 기본 계정 `admin` / `admin` 을 사용하므로 바로 바꾸십시오. 인스턴스가 내 네트워크 밖에서 접근 가능하다면 특히 그렇습니다.",
          "2.4.0 릴리스 노트는 2.3.0 이하에서 작업 ID만으로 일괄 처리·파이프라인 결과를 내려받을 수 있던 심각도 높은 보안 권고(GHSA-jh4x-x7c5-v6vh)를 설명합니다. 여러 사람이 인스턴스를 쓴다면 업데이트하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SnapOtter와 대안 비교",
        "content": [
          "다음 도구들은 같은 영역의 일부를 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "SnapOtter",
            "이럴 때 선택": "PDF·이미지·동영상·오디오와 로컬 AI 도구를 자체 호스팅 웹 앱 하나로 쓰고 싶을 때",
            "가격": "무료, Enterprise는 문의"
          },
          {
            "도구": "[Stirling PDF](/ko/power-local-llm/stirling-pdf-review)",
            "이럴 때 선택": "주로 PDF를 다루며 데스크톱 설치 프로그램을 원할 때",
            "가격": "무료 구간, 유료 플랜"
          },
          {
            "도구": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "이럴 때 선택": "이미지 확대만 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Faster Whisper](/ko/power-local-llm/faster-whisper-review)",
            "이럴 때 선택": "내 스크립트용 음성 인식만 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SnapOtter는 무료입니까?",
            "a": "웹사이트에 따르면 오픈소스 에디션은 AGPL-3.0으로 모든 도구를 제한 없이 무료로 쓸 수 있습니다. 상용 라이선스와 Enterprise 에디션은 별도 견적입니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "아니요. NVIDIA GPU가 없으면 AI 도구가 CPU로 동작하며, 문서에 따르면 Intel·AMD 내장 그래픽은 AI에 쓰이지 않습니다."
          },
          {
            "q": "인터넷 없이 쓸 수 있습니까?",
            "a": "문서에 따르면 모델은 처음 내려받은 뒤 인터넷 없이 로컬에서 동작하며, 웹사이트는 폐쇄망 배포를 지원한다고 밝힙니다."
          },
          {
            "q": "API가 있습니까?",
            "a": "네. OpenAPI 문서가 있는 REST API와 일괄 처리, 파이프라인을 제공합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "SnapOtter는 일상적인 파일 작업과 몇몇 로컬 AI 도구를 한곳에서 비공개로 처리하고 싶고 Docker가 익숙한 자체 호스팅 사용자에게 맞습니다.",
          "유의할 점은 AI 번들 용량이 크고, 통계는 끌 때까지 켜져 있으며, AI 가속은 NVIDIA GPU만 되고, 데스크톱 설치 프로그램은 아직 공개되지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/snapotter-hq/snapotter) — 기능, 라이선스, 설치 명령.",
          "[SnapOtter 웹사이트](https://snapotter.com/ko/) — 도구 그룹, 에디션, 플랫폼.",
          "[시작 가이드](https://docs.snapotter.com/ko/guide/getting-started) — 설치와 저사양 조언.",
          "[AI 엔진 레퍼런스](https://docs.snapotter.com/ko/api/ai) — 모델, 번들, 디스크와 RAM.",
          "[배포](https://docs.snapotter.com/ko/guide/deployment) — 하드웨어 등급과 플랫폼.",
          "[텔레메트리](https://docs.snapotter.com/ko/guide/telemetry) — 통계 전송 내용과 끄는 방법.",
          "[릴리스 2.4.0](https://github.com/snapotter-hq/snapotter/releases/tag/v2.4.0) — 버전, 날짜, 보안 안내.",
          "[개인정보 처리방침](https://snapotter.com/ko/privacy/)과 [약관](https://snapotter.com/ko/terms/) — 회사 정보."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Stirling PDF 리뷰](/ko/power-local-llm/stirling-pdf-review) — 오픈코어 PDF 도구 모음.",
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 문서를 구조화 데이터로 변환.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
