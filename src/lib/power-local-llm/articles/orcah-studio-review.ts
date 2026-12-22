// Orcah Studio Review (formerly Edit Mind): video knowledge base with natural-language search; paid native Mac app plus a free self-hosted Docker edition
// Slug: orcah-studio-review
// Facts read 2026-12-22 from the GitHub repository IliasHad/orcah-studio (README, LICENSE, releases 0.40.1, API), orcah.app (home, pricing, changelog, privacy policy, terms, about, MCP page). edit-mind.com redirects to orcah.app. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push to main 2026-11-18; release 0.40.1 on 2026-10-25; Mac app 0.2.9 on 2026-11-02).
// HQ flag MA from the governing-law clause of the terms (laws of Morocco, courts of Rabat); the privacy policy names no country.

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
    "heroImage": "/images/orcah-studio-review-hero-en.webp",
    "title": "Orcah Studio Review (formerly Edit Mind): Local Video Search for Mac and Docker",
    "seoTitle": "Orcah Studio Review: Local Video Search, AGPL-3.0 Docker Edition",
    "intro": "Orcah Studio, formerly called Edit Mind, indexes your video library and lets you search scenes in natural language. It comes as a paid native Mac app and as a free self-hosted Docker edition under AGPL-3.0. This review covers editions, local AI and privacy limits.",
    "metaDescription": "Orcah Studio (formerly Edit Mind) indexes video libraries for natural-language search: a $199 Mac app or a free AGPL-3.0 Docker edition. Sources checked, not hands-on tested.",
    "twitterDescription": "Orcah Studio review: local-first video search with a paid Mac app and a free Docker edition. Sources checked, not hands-on tested.",
    "audience": "Editors, archivists and home-lab users with large video libraries who want to find scenes by spoken words, faces or objects and want to know what runs on their own machine.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "orcah studio review",
      "edit mind video search",
      "local video indexing",
      "self-hosted video knowledge base",
      "orcah studio pricing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio, formerly Edit Mind, indexes a video library and lets you search it in natural language.** It is sold as a native Mac app for Apple Silicon and offered as a free self-hosted Docker edition under AGPL-3.0. This review is based on the repository, the website and the changelog, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Orcah Studio keep my footage on my own machine?",
        "answer": "According to the project, yes: the Mac app indexes and searches on the device and does not upload footage. In the Docker edition you choose a local Ollama model, the Google Gemini API or no AI at setup, and Gemini is a cloud service.",
        "bullets": [
          "Mac app $199 once, listed at $249 regular; Docker edition free under AGPL-3.0.",
          "Mac app needs an Apple Silicon Mac, 16 GB or more memory and macOS 14 or later.",
          "Latest GitHub release read: 0.40.1, published on 25 October 2026."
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
        "label": "Get Orcah Studio",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studio indexes your own video library and lets you search scenes by what was said, shown or heard, as a paid Mac app or a free Docker edition."
          },
          {
            "type": "plain-terms",
            "text": "You point it at a folder of videos, it transcribes and analyses them, and you search in plain language. The indexing and search run on your machine, and an optional agent and MCP server let other tools query the library."
          }
        ],
        "items": [
          "Docker edition: AGPL-3.0, free, self-hosted; the README says it is in active development and not yet production-ready.",
          "Mac app: $199 once (regular price $249) with one year of updates, then an optional $49 per year; activates on 2 Macs.",
          "Linux and Windows desktop versions are listed as a $149 pre-order shipping on 29 December 2026 for PCs with an NVIDIA GPU.",
          "According to the project, Mac indexing, search and the agent's language model run on the device after the models are downloaded.",
          "Latest GitHub release read: 0.40.1, published on 25 October 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Orcah Studio",
        "content": [
          "**Buy the Mac app on the website, or install the free Docker edition from GitHub.** The README offers a one-line installer script that asks for your video folder and whether to use a local Ollama model, Gemini or no AI, and needs Docker Desktop."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[orcah.app](https://orcah.app)"
          },
          {
            "Item": "Pricing",
            "Link": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "Item": "Source code (Docker edition)",
            "Link": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "Item": "Changelog (Mac app)",
            "Link": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "Item": "MCP server page",
            "Link": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "The Mac app is a separate product from the Docker edition: it runs without Docker and adds clip handoff to Final Cut Pro, DaVinci Resolve and Premiere Pro, according to the website. The project says the Docker edition will continue to be supported."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Orcah Studio"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Orcah Studio": "0.40.1 (GitHub release); Mac app 0.2.9"
          },
          {
            "Attribute": "Released",
            "Orcah Studio": "25 October 2026 (Mac app 2 November 2026)"
          },
          {
            "Attribute": "Last commit on main",
            "Orcah Studio": "18 November 2026"
          },
          {
            "Attribute": "Licence",
            "Orcah Studio": "AGPL-3.0 (Docker edition); Mac app sold as a paid licence"
          },
          {
            "Attribute": "Platform",
            "Orcah Studio": "macOS 14+ (Apple Silicon), Docker on Mac, Linux, Windows"
          },
          {
            "Attribute": "Price",
            "Orcah Studio": "Docker free; Mac app $199 once ($249 regular)"
          },
          {
            "Attribute": "Built with",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "What Orcah Studio Does",
        "content": [
          "**Orcah Studio turns a folder of videos into a searchable knowledge base.** According to the README, it transcribes speech, recognises faces, objects and on-screen text, analyses scenes and stores multi-model embeddings in a ChromaDB vector database.",
          "You search by spoken words, people, objects, colour or sound, and the results land on the matching scene rather than the file. The website lists transcripts with speakers, face labeling, visual and audio match, and an AI video agent.",
          "The Mac app sends clips to Final Cut Pro, DaVinci Resolve and Adobe Premiere Pro. The MCP server page lists more than 20 tools that let clients such as Claude, Claude Code, Cursor and ChatGPT Codex query the indexed library."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "Local AI and Limits",
        "content": [
          "**The Mac app runs its models on the device, while the Docker edition lets you choose local Ollama or the cloud Gemini API.** The site says the models download once, need about 20 GB of free space and then work offline."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Mac app AI",
            "What the project says": "Indexing, search and the agent's language model run on the Mac, offline after model download",
            "Limit": "16 GB+ memory; 8 GB and Intel Macs not supported"
          },
          {
            "Item": "Docker edition AI",
            "What the project says": "Setup offers local Ollama (README example: qwen2.5:7b-instruct), Gemini API or no AI",
            "Limit": "Gemini is a cloud service"
          },
          {
            "Item": "Memory tiers",
            "What the project says": "16 GB: full search with short captions; 32 GB+: full scene descriptions",
            "Limit": "Index depth depends on RAM"
          },
          {
            "Item": "Project status",
            "What the project says": "README: active development, not yet production-ready",
            "Limit": "Expect incomplete features"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Orcah Studio says your footage never leaves your Mac, and PromptQuorum did not verify this.** The privacy policy dated 15 October 2026 was read on 22 December 2026; PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "The policy says indexing, transcription, face detection, embeddings and search run locally, that footage is not uploaded and that no network is needed after the models are downloaded.",
          "The policy says the app collects nothing by default; telemetry is off unless you opt in and is limited to anonymous usage and diagnostic data.",
          "The website uses Google Analytics 4 and Twitter/X and Reddit advertising pixels with consent in the EU, UK and Switzerland; elsewhere the policy treats a visit as permission.",
          "The pages read do not say what data the Docker edition sends to the Gemini API when you choose it.",
          "Face detection and clustering process biometric data; if your footage shows other people, data protection rules may apply to you.",
          "The terms are governed by the laws of Morocco, with disputes handled by the courts of Rabat, except where mandatory consumer law gives you local courts."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio vs. Alternatives",
        "content": [
          "These photo and video library tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Orcah Studio",
            "Pick it when": "You want to search spoken words, faces and objects across a video library",
            "Price": "Docker free; Mac app $199"
          },
          {
            "Tool": "[Excire Foto](/power-local-llm/excire-foto-review)",
            "Pick it when": "You want AI search for photo libraries on Windows or Mac",
            "Price": "One-time purchase"
          },
          {
            "Tool": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Pick it when": "You want a self-hosted photo and video library with local AI labels",
            "Price": "Free edition; paid plans"
          },
          {
            "Tool": "[Home-Gallery](/power-local-llm/home-gallery-review)",
            "Pick it when": "You want a self-hosted photo and video web gallery",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Orcah Studio the same as Edit Mind?",
            "a": "Yes. The README says Orcah Studio was previously called Edit Mind, and edit-mind.com redirects to orcah.app. The repository and some package names still use the former name."
          },
          {
            "q": "Is Orcah Studio free?",
            "a": "The self-hosted Docker edition is free under AGPL-3.0. The Mac app costs $199 once, with a listed regular price of $249, one year of updates and an optional $49 per year after that, according to the pricing page. The page labels $199 as a Black Friday and Cyber Monday price that it said ended on 5 December, and it was still shown on 22 December."
          },
          {
            "q": "Can I use Orcah Studio with local models only?",
            "a": "According to the project, yes. The Mac app runs its models on the device, and the Docker setup offers a local Ollama option. Choosing Gemini in the Docker edition uses a cloud service."
          },
          {
            "q": "Which platforms does Orcah Studio run on?",
            "a": "The Mac app needs an Apple Silicon Mac with macOS 14 or later. The Docker edition runs wherever Docker runs. Linux and Windows desktop versions are listed as pre-orders shipping on 29 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Orcah Studio suits people with large video libraries who want to search by speech, faces and objects, with a free Docker edition and a paid native Mac app that the project says runs on the device.",
          "The reservations: the README calls the project not yet production-ready, the Mac app needs 16 GB or more memory, the Docker Gemini option is a cloud service, and PromptQuorum verified none of the privacy claims."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README and licence.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — release 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — Mac app and pre-order prices.",
          "[Privacy](https://orcah.app/privacy) — policy dated 15 October 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — governing law and contact.",
          "[Changelog](https://orcah.app/changelog) — Mac app releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Image, Video and Vision Tools Compared](/power-local-llm/local-llm-images-video-compared) — video and image tools side by side.",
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
    "heroImage": "/images/orcah-studio-review-hero-de.webp",
    "title": "Orcah Studio Test (früher Edit Mind): lokale Videosuche für Mac und Docker",
    "seoTitle": "Orcah Studio Test: lokale Videosuche, Docker-Edition AGPL-3.0",
    "intro": "Orcah Studio, früher unter dem Namen Edit Mind bekannt, indexiert Ihre Videobibliothek und ermöglicht die Suche nach Szenen in natürlicher Sprache. Es gibt eine kostenpflichtige native Mac-App und eine kostenlose selbst gehostete Docker-Edition unter AGPL-3.0. Der Test behandelt Editionen, lokale KI und Datenschutzgrenzen.",
    "metaDescription": "Orcah Studio (früher Edit Mind) indexiert Videobibliotheken für die Suche in natürlicher Sprache: Mac-App für 199 $ oder kostenlose AGPL-3.0-Docker-Edition. Quellen geprüft, nicht praktisch getestet.",
    "twitterDescription": "Orcah Studio im Test: lokale Videosuche mit kostenpflichtiger Mac-App und kostenloser Docker-Edition. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Cutter, Archivare und Home-Lab-Nutzer mit großen Videobibliotheken, die Szenen anhand gesprochener Worte, Gesichter oder Objekte finden wollen und wissen möchten, was auf dem eigenen Rechner läuft.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "orcah studio test",
      "edit mind videosuche",
      "lokale video-indizierung",
      "selbst gehostete video-wissensdatenbank",
      "orcah studio preis"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio, früher Edit Mind, indexiert eine Videobibliothek und macht sie in natürlicher Sprache durchsuchbar.** Es wird als native Mac-App für Apple Silicon verkauft und als kostenlose selbst gehostete Docker-Edition unter AGPL-3.0 angeboten. Der Test beruht auf Repository, Website und Changelog, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt mein Filmmaterial bei Orcah Studio auf meinem Rechner?",
        "answer": "Laut dem Projekt ja: Die Mac-App indiziert und durchsucht auf dem Gerät und lädt kein Material hoch. In der Docker-Edition wählen Sie bei der Einrichtung ein lokales Ollama-Modell, die Google-Gemini-API oder keine KI, und Gemini ist ein Cloud-Dienst.",
        "bullets": [
          "Mac-App einmalig 199 $ (Normalpreis 249 $); Docker-Edition kostenlos unter AGPL-3.0.",
          "Die Mac-App braucht einen Apple-Silicon-Mac, mindestens 16 GB Arbeitsspeicher und macOS 14 oder neuer.",
          "Gelesene aktuelle GitHub-Version: 0.40.1, veröffentlicht am 25. Oktober 2026."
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
        "label": "Orcah Studio holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es leistet",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studio indexiert Ihre eigene Videobibliothek und lässt Sie Szenen nach Gesprochenem, Sichtbarem oder Hörbarem suchen, als kostenpflichtige Mac-App oder kostenlose Docker-Edition."
          },
          {
            "type": "plain-terms",
            "text": "Sie zeigen auf einen Ordner mit Videos, die Software transkribiert und analysiert sie, und Sie suchen in normaler Sprache. Indexierung und Suche laufen auf Ihrem Rechner, ein optionaler Agent und ein MCP-Server lassen andere Werkzeuge die Bibliothek abfragen."
          }
        ],
        "items": [
          "Docker-Edition: AGPL-3.0, kostenlos, selbst gehostet; laut README in aktiver Entwicklung und noch nicht produktionsreif.",
          "Mac-App: einmalig 199 $ (Normalpreis 249 $) mit einem Jahr Updates, danach optional 49 $ pro Jahr; Aktivierung auf 2 Macs.",
          "Desktop-Versionen für Linux und Windows werden als Vorbestellung für 149 $ mit Auslieferung am 29. Dezember 2026 für PCs mit NVIDIA-GPU angeboten.",
          "Laut Projekt laufen Indexierung, Suche und das Sprachmodell des Agenten auf dem Mac, sobald die Modelle heruntergeladen sind.",
          "Gelesene aktuelle GitHub-Version: 0.40.1, veröffentlicht am 25. Oktober 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Orcah Studio beziehen",
        "content": [
          "**Kaufen Sie die Mac-App auf der Website oder installieren Sie die kostenlose Docker-Edition von GitHub.** Das README bietet ein Installationsskript in einer Zeile, das nach Ihrem Videoordner fragt und danach, ob ein lokales Ollama-Modell, Gemini oder keine KI genutzt werden soll; Docker Desktop wird vorausgesetzt."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[orcah.app](https://orcah.app)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "Angebot": "Quellcode (Docker-Edition)",
            "Link": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "Angebot": "Changelog (Mac-App)",
            "Link": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "Angebot": "Seite zum MCP-Server",
            "Link": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "Die Mac-App ist ein eigenes Produkt neben der Docker-Edition: Sie läuft ohne Docker und übergibt Clips laut Website an Final Cut Pro, DaVinci Resolve und Premiere Pro. Das Projekt sagt, dass die Docker-Edition weiter gepflegt wird."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Orcah Studio"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Orcah Studio": "0.40.1 (GitHub-Release); Mac-App 0.2.9"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Orcah Studio": "25. Oktober 2026 (Mac-App 2. November 2026)"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Orcah Studio": "18. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Orcah Studio": "AGPL-3.0 (Docker-Edition); Mac-App als kostenpflichtige Lizenz"
          },
          {
            "Merkmal": "Plattform",
            "Orcah Studio": "macOS 14+ (Apple Silicon), Docker unter Mac, Linux, Windows"
          },
          {
            "Merkmal": "Preis",
            "Orcah Studio": "Docker kostenlos; Mac-App einmalig 199 $ (Normalpreis 249 $)"
          },
          {
            "Merkmal": "Gebaut mit",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "Was Orcah Studio leistet",
        "content": [
          "**Orcah Studio macht aus einem Ordner voller Videos eine durchsuchbare Wissensdatenbank.** Laut README transkribiert es Sprache, erkennt Gesichter, Objekte und Text im Bild, analysiert Szenen und speichert Multi-Modell-Embeddings in der Vektordatenbank ChromaDB.",
          "Sie suchen nach gesprochenen Worten, Personen, Objekten, Farbe oder Klang, und die Treffer führen zur passenden Szene statt nur zur Datei. Die Website nennt Transkripte mit Sprechern, Gesichtsmarkierung, visuellen und akustischen Abgleich sowie einen KI-Videoagenten.",
          "Die Mac-App sendet Clips an Final Cut Pro, DaVinci Resolve und Adobe Premiere Pro. Die Seite zum MCP-Server nennt mehr als 20 Werkzeuge, mit denen Clients wie Claude, Claude Code, Cursor und ChatGPT Codex die indizierte Bibliothek abfragen."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "Lokale KI und Grenzen",
        "content": [
          "**Die Mac-App führt ihre Modelle auf dem Gerät aus, die Docker-Edition lässt Sie zwischen lokalem Ollama und der Cloud-API Gemini wählen.** Laut Website werden die Modelle einmal heruntergeladen, brauchen etwa 20 GB freien Speicher und arbeiten danach offline."
        ],
        "columns": [
          "Punkt",
          "Aussage des Projekts",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "KI der Mac-App",
            "Aussage des Projekts": "Indexierung, Suche und das Sprachmodell des Agenten laufen auf dem Mac, nach dem Modell-Download offline",
            "Grenze": "16 GB+ Speicher; 8 GB und Intel-Macs nicht unterstützt"
          },
          {
            "Punkt": "KI der Docker-Edition",
            "Aussage des Projekts": "Einrichtung bietet lokales Ollama (README-Beispiel: qwen2.5:7b-instruct), Gemini-API oder keine KI",
            "Grenze": "Gemini ist ein Cloud-Dienst"
          },
          {
            "Punkt": "Speicherstufen",
            "Aussage des Projekts": "16 GB: volle Suche mit kurzen Bildbeschreibungen; 32 GB+: vollständige Szenenbeschreibungen",
            "Grenze": "Indextiefe hängt vom RAM ab"
          },
          {
            "Punkt": "Projektstatus",
            "Aussage des Projekts": "README: aktive Entwicklung, noch nicht produktionsreif",
            "Grenze": "Unvollständige Funktionen möglich"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Orcah Studio sagt, dass Ihr Material den Mac nie verlässt, und PromptQuorum hat das nicht überprüft.** Die Datenschutzerklärung vom 15. Oktober 2026 wurde am 22. Dezember 2026 gelesen; PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Die Erklärung sagt, dass Indexierung, Transkription, Gesichtserkennung, Embeddings und Suche lokal laufen, Material nicht hochgeladen wird und nach dem Modell-Download keine Netzwerkverbindung nötig ist.",
          "Die Erklärung sagt, dass die App standardmäßig nichts erhebt; Telemetrie ist ausgeschaltet, solange Sie nicht zustimmen, und umfasst nur anonyme Nutzungs- und Diagnosedaten.",
          "Die Website nutzt Google Analytics 4 sowie Werbe-Pixel von Twitter/X und Reddit, in der EU, im Vereinigten Königreich und in der Schweiz mit Einwilligung; anderswo gilt laut Erklärung der Besuch als Erlaubnis.",
          "Die gelesenen Seiten sagen nicht, welche Daten die Docker-Edition an die Gemini-API sendet, wenn Sie sie wählen.",
          "Gesichtserkennung und -gruppierung verarbeiten biometrische Daten; zeigt Ihr Material andere Personen, können Datenschutzvorschriften für Sie gelten.",
          "Die Nutzungsbedingungen unterliegen dem Recht Marokkos, Streitigkeiten gehören vor die Gerichte in Rabat, außer wenn zwingendes Verbraucherrecht Ihnen Ihre heimischen Gerichte zusichert."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge für Foto- und Videobibliotheken stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Orcah Studio",
            "Wählen Sie es, wenn": "Sie gesprochene Worte, Gesichter und Objekte in einer Videobibliothek suchen wollen",
            "Preis": "Docker kostenlos; Mac-App 199 $"
          },
          {
            "Werkzeug": "[Excire Foto](/de/power-local-llm/excire-foto-review)",
            "Wählen Sie es, wenn": "Sie KI-Suche für Fotobibliotheken unter Windows oder Mac wollen",
            "Preis": "Einmalkauf"
          },
          {
            "Werkzeug": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Wählen Sie es, wenn": "Sie eine selbst gehostete Foto- und Videobibliothek mit lokalen KI-Labels wollen",
            "Preis": "Gratis-Edition; Bezahlpläne"
          },
          {
            "Werkzeug": "[Home-Gallery](/de/power-local-llm/home-gallery-review)",
            "Wählen Sie es, wenn": "Sie eine selbst gehostete Web-Galerie für Fotos und Videos wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Orcah Studio dasselbe wie Edit Mind?",
            "a": "Ja. Laut README hieß Orcah Studio früher Edit Mind, und edit-mind.com leitet auf orcah.app weiter. Repository und einige Paketnamen tragen noch den alten Namen."
          },
          {
            "q": "Ist Orcah Studio kostenlos?",
            "a": "Die selbst gehostete Docker-Edition ist unter AGPL-3.0 kostenlos. Laut Preisseite kostet die Mac-App einmalig 199 $ (genannter Normalpreis 249 $), mit einem Jahr Updates und danach optional 49 $ pro Jahr. Die Seite bezeichnet 199 $ als Black-Friday-und-Cyber-Monday-Preis, der laut Seite am 5. Dezember endete; am 22. Dezember wurde er weiterhin angezeigt."
          },
          {
            "q": "Kann ich Orcah Studio nur mit lokalen Modellen nutzen?",
            "a": "Laut Projekt ja. Die Mac-App führt ihre Modelle auf dem Gerät aus, und die Docker-Einrichtung bietet eine lokale Ollama-Option. Wer in der Docker-Edition Gemini wählt, nutzt einen Cloud-Dienst."
          },
          {
            "q": "Auf welchen Plattformen läuft Orcah Studio?",
            "a": "Die Mac-App braucht einen Apple-Silicon-Mac mit macOS 14 oder neuer. Die Docker-Edition läuft überall, wo Docker läuft. Desktop-Versionen für Linux und Windows werden als Vorbestellung mit Auslieferung am 29. Dezember 2026 angeboten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Orcah Studio eignet sich für Menschen mit großen Videobibliotheken, die nach Sprache, Gesichtern und Objekten suchen wollen, mit kostenloser Docker-Edition und einer kostenpflichtigen nativen Mac-App, die laut Projekt auf dem Gerät läuft.",
          "Die Vorbehalte: Das README nennt das Projekt noch nicht produktionsreif, die Mac-App braucht 16 GB oder mehr Speicher, die Gemini-Option der Docker-Edition ist ein Cloud-Dienst, und PromptQuorum hat keine der Datenschutzaussagen überprüft."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README und Lizenz.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — Release 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — Preise der Mac-App und der Vorbestellung.",
          "[Privacy](https://orcah.app/privacy) — Erklärung vom 15. Oktober 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — anwendbares Recht und Kontakt.",
          "[Changelog](https://orcah.app/changelog) — Releases der Mac-App."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Bild-, Video- und Vision-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Bild- und Videowerkzeuge nebeneinander.",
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
    "heroImage": "/images/orcah-studio-review-hero-es.webp",
    "title": "Reseña de Orcah Studio (antes Edit Mind): búsqueda local de vídeo para Mac y Docker",
    "seoTitle": "Reseña de Orcah Studio: búsqueda local de vídeo, edición Docker AGPL-3.0",
    "intro": "Orcah Studio, antes llamado Edit Mind, indexa tu biblioteca de vídeo y permite buscar escenas en lenguaje natural. Existe como app nativa de pago para Mac y como edición gratuita autoalojada con Docker bajo AGPL-3.0. La reseña cubre ediciones, IA local y límites de privacidad.",
    "metaDescription": "Orcah Studio (antes Edit Mind) indexa bibliotecas de vídeo para buscarlas en lenguaje natural: app para Mac por 199 $ o edición Docker gratuita AGPL-3.0. Fuentes revisadas, sin prueba práctica.",
    "twitterDescription": "Reseña de Orcah Studio: búsqueda de vídeo local con app de pago para Mac y edición Docker gratuita. Fuentes revisadas, sin prueba práctica.",
    "audience": "Editores, archivistas y usuarios de home lab con bibliotecas de vídeo grandes que quieren encontrar escenas por palabras habladas, caras u objetos y saber qué se ejecuta en su propio equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "reseña orcah studio",
      "edit mind búsqueda de vídeo",
      "indexación local de vídeo",
      "base de conocimiento de vídeo autoalojada",
      "precio orcah studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio, antes Edit Mind, indexa una biblioteca de vídeo y permite buscarla en lenguaje natural.** Se vende como app nativa para Mac con Apple Silicon y se ofrece como edición gratuita autoalojada con Docker bajo AGPL-3.0. La reseña se basa en el repositorio, el sitio web y el registro de cambios, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Orcah Studio mantiene mis grabaciones en mi propio equipo?",
        "answer": "Según el proyecto, sí: la app para Mac indexa y busca en el dispositivo y no sube las grabaciones. En la edición Docker eliges durante la configuración un modelo local de Ollama, la API de Google Gemini o ninguna IA, y Gemini es un servicio en la nube.",
        "bullets": [
          "App para Mac por 199 $ una sola vez (precio habitual 249 $); edición Docker gratuita bajo AGPL-3.0.",
          "La app para Mac requiere un Mac con Apple Silicon, 16 GB o más de memoria y macOS 14 o posterior.",
          "Última versión de GitHub leída: 0.40.1, publicada el 25 de octubre de 2026."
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
        "label": "Obtener Orcah Studio",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studio indexa tu propia biblioteca de vídeo y permite buscar escenas por lo dicho, lo visto o lo oído, como app de pago para Mac o edición Docker gratuita."
          },
          {
            "type": "plain-terms",
            "text": "Indicas una carpeta con vídeos, el programa los transcribe y analiza, y buscas en lenguaje normal. La indexación y la búsqueda se ejecutan en tu equipo, y un agente opcional y un servidor MCP permiten que otras herramientas consulten la biblioteca."
          }
        ],
        "items": [
          "Edición Docker: AGPL-3.0, gratuita, autoalojada; el README dice que está en desarrollo activo y aún no lista para producción.",
          "App para Mac: 199 $ una sola vez (precio habitual 249 $) con un año de actualizaciones y después 49 $ al año opcionales; se activa en 2 Mac.",
          "Las versiones de escritorio para Linux y Windows figuran como reserva de 149 $ con envío el 29 de diciembre de 2026 para PC con GPU NVIDIA.",
          "Según el proyecto, la indexación, la búsqueda y el modelo de lenguaje del agente se ejecutan en el Mac una vez descargados los modelos.",
          "Última versión de GitHub leída: 0.40.1, publicada el 25 de octubre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguir Orcah Studio",
        "content": [
          "**Compra la app para Mac en el sitio web o instala la edición Docker gratuita desde GitHub.** El README ofrece un script de instalación de una línea que pregunta por tu carpeta de vídeos y si usar un modelo local de Ollama, Gemini o ninguna IA; requiere Docker Desktop."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[orcah.app](https://orcah.app)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "Elemento": "Código fuente (edición Docker)",
            "Enlace": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "Elemento": "Registro de cambios (app para Mac)",
            "Enlace": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "Elemento": "Página del servidor MCP",
            "Enlace": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "La app para Mac es un producto distinto de la edición Docker: funciona sin Docker y, según el sitio, envía clips a Final Cut Pro, DaVinci Resolve y Premiere Pro. El proyecto dice que seguirá manteniendo la edición Docker."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Orcah Studio"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Orcah Studio": "0.40.1 (versión de GitHub); app para Mac 0.2.9"
          },
          {
            "Atributo": "Publicada",
            "Orcah Studio": "25 de octubre de 2026 (app para Mac 2 de noviembre de 2026)"
          },
          {
            "Atributo": "Último commit en main",
            "Orcah Studio": "18 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Orcah Studio": "AGPL-3.0 (edición Docker); app para Mac con licencia de pago"
          },
          {
            "Atributo": "Plataforma",
            "Orcah Studio": "macOS 14+ (Apple Silicon), Docker en Mac, Linux, Windows"
          },
          {
            "Atributo": "Precio",
            "Orcah Studio": "Docker gratis; app para Mac 199 $ una vez (249 $ habitual)"
          },
          {
            "Atributo": "Creado con",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "Qué hace Orcah Studio",
        "content": [
          "**Orcah Studio convierte una carpeta de vídeos en una base de conocimiento en la que se puede buscar.** Según el README, transcribe el habla, reconoce caras, objetos y texto en pantalla, analiza escenas y guarda embeddings multimodelo en la base de datos vectorial ChromaDB.",
          "Buscas por palabras habladas, personas, objetos, color o sonido, y los resultados llevan a la escena concreta y no solo al archivo. El sitio web menciona transcripciones con hablantes, etiquetado de caras, coincidencia visual y de audio, y un agente de vídeo con IA.",
          "La app para Mac envía clips a Final Cut Pro, DaVinci Resolve y Adobe Premiere Pro. La página del servidor MCP enumera más de 20 herramientas con las que clientes como Claude, Claude Code, Cursor y ChatGPT Codex consultan la biblioteca indexada."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "IA local y límites",
        "content": [
          "**La app para Mac ejecuta sus modelos en el dispositivo, mientras que la edición Docker permite elegir Ollama local o la API en la nube de Gemini.** El sitio indica que los modelos se descargan una vez, necesitan unos 20 GB libres y luego funcionan sin conexión."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "IA de la app para Mac",
            "Qué dice el proyecto": "La indexación, la búsqueda y el modelo de lenguaje del agente se ejecutan en el Mac, sin conexión tras descargar los modelos",
            "Límite": "16 GB+ de memoria; sin soporte para 8 GB ni Mac Intel"
          },
          {
            "Elemento": "IA de la edición Docker",
            "Qué dice el proyecto": "La configuración ofrece Ollama local (ejemplo del README: qwen2.5:7b-instruct), API de Gemini o ninguna IA",
            "Límite": "Gemini es un servicio en la nube"
          },
          {
            "Elemento": "Niveles de memoria",
            "Qué dice el proyecto": "16 GB: búsqueda completa con descripciones cortas; 32 GB+: descripciones completas de escenas",
            "Límite": "La profundidad del índice depende de la RAM"
          },
          {
            "Elemento": "Estado del proyecto",
            "Qué dice el proyecto": "README: desarrollo activo, aún no listo para producción",
            "Límite": "Posibles funciones incompletas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Orcah Studio afirma que tus grabaciones nunca salen del Mac, y PromptQuorum no lo verificó.** La política de privacidad con fecha del 15 de octubre de 2026 se leyó el 22 de diciembre de 2026; PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política dice que la indexación, la transcripción, la detección de caras, los embeddings y la búsqueda se ejecutan en local, que las grabaciones no se suben y que no hace falta red tras descargar los modelos.",
          "La política dice que la app no recopila nada por defecto; la telemetría está desactivada salvo que la aceptes y se limita a datos anónimos de uso y diagnóstico.",
          "El sitio web usa Google Analytics 4 y píxeles publicitarios de Twitter/X y Reddit con consentimiento en la UE, el Reino Unido y Suiza; en otras regiones la política considera la visita como permiso.",
          "Las páginas leídas no indican qué datos envía la edición Docker a la API de Gemini cuando la eliges.",
          "La detección y agrupación de caras trata datos biométricos; si tus grabaciones muestran a otras personas, pueden aplicarte normas de protección de datos.",
          "Los términos se rigen por las leyes de Marruecos y las disputas se resuelven en los tribunales de Rabat, salvo que la ley imperativa de consumo te permita acudir a los tribunales de tu país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio frente a alternativas",
        "content": [
          "Estas herramientas de bibliotecas de fotos y vídeo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Orcah Studio",
            "Elígela si": "Quieres buscar palabras habladas, caras y objetos en una biblioteca de vídeo",
            "Precio": "Docker gratis; app para Mac 199 $"
          },
          {
            "Herramienta": "[Excire Foto](/es/power-local-llm/excire-foto-review)",
            "Elígela si": "Quieres búsqueda con IA en bibliotecas de fotos en Windows o Mac",
            "Precio": "Compra única"
          },
          {
            "Herramienta": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Elígela si": "Quieres una biblioteca de fotos y vídeo autoalojada con etiquetas de IA locales",
            "Precio": "Edición gratuita; planes de pago"
          },
          {
            "Herramienta": "[Home-Gallery](/es/power-local-llm/home-gallery-review)",
            "Elígela si": "Quieres una galería web autoalojada de fotos y vídeos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Orcah Studio es lo mismo que Edit Mind?",
            "a": "Sí. El README dice que Orcah Studio se llamaba antes Edit Mind, y edit-mind.com redirige a orcah.app. El repositorio y algunos nombres de paquetes aún usan el nombre anterior."
          },
          {
            "q": "¿Orcah Studio es gratis?",
            "a": "La edición Docker autoalojada es gratuita bajo AGPL-3.0. Según la página de precios, la app para Mac cuesta 199 $ una sola vez (precio habitual indicado: 249 $), con un año de actualizaciones y después 49 $ al año opcionales. La página describe 199 $ como un precio de Black Friday y Cyber Monday que, según ella, terminaba el 5 de diciembre, y el 22 de diciembre seguía mostrándose."
          },
          {
            "q": "¿Puedo usar Orcah Studio solo con modelos locales?",
            "a": "Según el proyecto, sí. La app para Mac ejecuta sus modelos en el dispositivo y la configuración Docker ofrece una opción local de Ollama. Elegir Gemini en la edición Docker usa un servicio en la nube."
          },
          {
            "q": "¿En qué plataformas funciona Orcah Studio?",
            "a": "La app para Mac requiere un Mac con Apple Silicon y macOS 14 o posterior. La edición Docker funciona donde funcione Docker. Las versiones de escritorio para Linux y Windows figuran como reserva con envío el 29 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Orcah Studio sirve a quienes tienen bibliotecas de vídeo grandes y quieren buscar por habla, caras y objetos, con una edición Docker gratuita y una app nativa de pago para Mac que, según el proyecto, se ejecuta en el dispositivo.",
          "Las reservas: el README dice que el proyecto aún no está listo para producción, la app para Mac requiere 16 GB o más de memoria, la opción Gemini de la edición Docker es un servicio en la nube y PromptQuorum no verificó ninguna de las afirmaciones de privacidad."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README y licencia.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — versión 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — precios de la app para Mac y de la reserva.",
          "[Privacy](https://orcah.app/privacy) — política del 15 de octubre de 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — ley aplicable y contacto.",
          "[Changelog](https://orcah.app/changelog) — versiones de la app para Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas locales de imagen, vídeo y visión comparadas](/es/power-local-llm/local-llm-images-video-compared) — herramientas de imagen y vídeo una al lado de otra.",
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
    "heroImage": "/images/orcah-studio-review-hero-fr.webp",
    "title": "Test d’Orcah Studio (ex-Edit Mind) : recherche vidéo locale pour Mac et Docker",
    "seoTitle": "Test d’Orcah Studio : recherche vidéo locale, édition Docker AGPL-3.0",
    "intro": "Orcah Studio, anciennement Edit Mind, indexe votre vidéothèque et permet de rechercher des scènes en langage naturel. Il existe sous forme d’application Mac native payante et d’édition Docker auto-hébergée gratuite sous AGPL-3.0. Ce test couvre les éditions, l’IA locale et les limites de confidentialité.",
    "metaDescription": "Orcah Studio (ex-Edit Mind) indexe les vidéothèques pour une recherche en langage naturel : app Mac à 199 $ ou édition Docker gratuite AGPL-3.0. Sources vérifiées, non testé en pratique.",
    "twitterDescription": "Test d’Orcah Studio : recherche vidéo locale avec app Mac payante et édition Docker gratuite. Sources vérifiées, non testé en pratique.",
    "audience": "Monteurs, archivistes et utilisateurs de home lab dotés de grandes vidéothèques, qui veulent retrouver des scènes par les paroles, les visages ou les objets et savoir ce qui tourne sur leur propre machine.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "test orcah studio",
      "edit mind recherche vidéo",
      "indexation vidéo locale",
      "base de connaissances vidéo auto-hébergée",
      "prix orcah studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio, anciennement Edit Mind, indexe une vidéothèque et permet de l’interroger en langage naturel.** Il est vendu comme application Mac native pour Apple Silicon et proposé comme édition Docker auto-hébergée gratuite sous AGPL-3.0. Ce test s’appuie sur le dépôt, le site web et le journal des modifications, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Orcah Studio garde-t-il mes rushes sur ma propre machine ?",
        "answer": "Selon le projet, oui : l’app Mac indexe et recherche sur l’appareil et n’envoie pas les rushes. Dans l’édition Docker, vous choisissez à l’installation un modèle Ollama local, l’API Google Gemini ou aucune IA, et Gemini est un service cloud.",
        "bullets": [
          "App Mac à 199 $ en une fois (prix habituel 249 $) ; édition Docker gratuite sous AGPL-3.0.",
          "L’app Mac exige un Mac Apple Silicon, 16 Go de mémoire ou plus et macOS 14 ou plus récent.",
          "Dernière version GitHub lue : 0.40.1, publiée le 25 octobre 2026."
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
        "label": "Obtenir Orcah Studio",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studio indexe votre propre vidéothèque et vous laisse chercher des scènes d’après ce qui est dit, vu ou entendu, en app Mac payante ou en édition Docker gratuite."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez un dossier de vidéos, le logiciel les transcrit et les analyse, puis vous cherchez en langage courant. L’indexation et la recherche s’exécutent sur votre machine, et un agent facultatif ainsi qu’un serveur MCP permettent à d’autres outils d’interroger la bibliothèque."
          }
        ],
        "items": [
          "Édition Docker : AGPL-3.0, gratuite, auto-hébergée ; le README la dit en développement actif et pas encore prête pour la production.",
          "App Mac : 199 $ en une fois (prix habituel 249 $) avec un an de mises à jour, puis 49 $ par an en option ; activation sur 2 Mac.",
          "Les versions de bureau pour Linux et Windows sont proposées en précommande à 149 $, livraison le 29 décembre 2026, pour les PC avec GPU NVIDIA.",
          "Selon le projet, l’indexation, la recherche et le modèle de langage de l’agent s’exécutent sur le Mac une fois les modèles téléchargés.",
          "Dernière version GitHub lue : 0.40.1, publiée le 25 octobre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Orcah Studio",
        "content": [
          "**Achetez l’app Mac sur le site web ou installez l’édition Docker gratuite depuis GitHub.** Le README propose un script d’installation en une ligne qui demande votre dossier de vidéos et s’il faut utiliser un modèle Ollama local, Gemini ou aucune IA ; Docker Desktop est requis."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[orcah.app](https://orcah.app)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "Élément": "Code source (édition Docker)",
            "Lien": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "Élément": "Journal des modifications (app Mac)",
            "Lien": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "Élément": "Page du serveur MCP",
            "Lien": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "L’app Mac est un produit distinct de l’édition Docker : elle fonctionne sans Docker et, selon le site, envoie des plans vers Final Cut Pro, DaVinci Resolve et Premiere Pro. Le projet indique que l’édition Docker restera maintenue."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Orcah Studio"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Orcah Studio": "0.40.1 (version GitHub) ; app Mac 0.2.9"
          },
          {
            "Critère": "Publiée",
            "Orcah Studio": "25 octobre 2026 (app Mac 2 novembre 2026)"
          },
          {
            "Critère": "Dernier commit sur main",
            "Orcah Studio": "18 novembre 2026"
          },
          {
            "Critère": "Licence",
            "Orcah Studio": "AGPL-3.0 (édition Docker) ; app Mac sous licence payante"
          },
          {
            "Critère": "Plateforme",
            "Orcah Studio": "macOS 14+ (Apple Silicon), Docker sur Mac, Linux, Windows"
          },
          {
            "Critère": "Prix",
            "Orcah Studio": "Docker gratuit ; app Mac 199 $ une fois (249 $ habituel)"
          },
          {
            "Critère": "Conçu avec",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "Ce que fait Orcah Studio",
        "content": [
          "**Orcah Studio transforme un dossier de vidéos en base de connaissances interrogeable.** Selon le README, il transcrit la parole, reconnaît les visages, les objets et le texte à l’écran, analyse les scènes et stocke des embeddings multimodèles dans la base vectorielle ChromaDB.",
          "Vous cherchez par paroles, personnes, objets, couleur ou son, et les résultats mènent à la scène voulue et non seulement au fichier. Le site cite des transcriptions avec locuteurs, l’étiquetage des visages, la recherche par similarité visuelle et sonore, et un agent vidéo IA.",
          "L’app Mac envoie des plans vers Final Cut Pro, DaVinci Resolve et Adobe Premiere Pro. La page du serveur MCP liste plus de 20 outils permettant à des clients comme Claude, Claude Code, Cursor et ChatGPT Codex d’interroger la bibliothèque indexée."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "IA locale et limites",
        "content": [
          "**L’app Mac exécute ses modèles sur l’appareil, alors que l’édition Docker vous laisse choisir entre Ollama en local et l’API cloud Gemini.** Selon le site, les modèles se téléchargent une fois, demandent environ 20 Go d’espace libre, puis fonctionnent hors ligne."
        ],
        "columns": [
          "Élément",
          "Ce que dit le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "IA de l’app Mac",
            "Ce que dit le projet": "L’indexation, la recherche et le modèle de langage de l’agent s’exécutent sur le Mac, hors ligne après le téléchargement des modèles",
            "Limite": "16 Go+ de mémoire ; 8 Go et Mac Intel non pris en charge"
          },
          {
            "Élément": "IA de l’édition Docker",
            "Ce que dit le projet": "L’installation propose Ollama en local (exemple du README : qwen2.5:7b-instruct), l’API Gemini ou aucune IA",
            "Limite": "Gemini est un service cloud"
          },
          {
            "Élément": "Paliers de mémoire",
            "Ce que dit le projet": "16 Go : recherche complète avec légendes courtes ; 32 Go+ : descriptions complètes des scènes",
            "Limite": "La profondeur de l’index dépend de la RAM"
          },
          {
            "Élément": "État du projet",
            "Ce que dit le projet": "README : développement actif, pas encore prêt pour la production",
            "Limite": "Fonctions parfois incomplètes"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Orcah Studio affirme que vos rushes ne quittent jamais votre Mac, et PromptQuorum ne l’a pas vérifié.** La politique de confidentialité datée du 15 octobre 2026 a été lue le 22 décembre 2026 ; PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique indique que l’indexation, la transcription, la détection des visages, les embeddings et la recherche s’exécutent en local, que les rushes ne sont pas envoyés et qu’aucun réseau n’est nécessaire une fois les modèles téléchargés.",
          "La politique indique que l’app ne collecte rien par défaut ; la télémétrie est désactivée sauf si vous l’acceptez et se limite à des données d’usage et de diagnostic anonymes.",
          "Le site utilise Google Analytics 4 et des pixels publicitaires Twitter/X et Reddit avec consentement dans l’UE, au Royaume-Uni et en Suisse ; ailleurs, la politique considère la visite comme une autorisation.",
          "Les pages lues ne précisent pas quelles données l’édition Docker envoie à l’API Gemini quand vous la choisissez.",
          "La détection et le regroupement des visages traitent des données biométriques ; si vos rushes montrent d’autres personnes, des règles de protection des données peuvent s’appliquer à vous.",
          "Les conditions sont régies par le droit marocain et les litiges relèvent des tribunaux de Rabat, sauf si le droit impératif de la consommation vous permet de saisir les tribunaux de votre pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio face aux alternatives",
        "content": [
          "Ces outils de photothèque et de vidéothèque figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Orcah Studio",
            "À choisir si": "Vous voulez chercher paroles, visages et objets dans une vidéothèque",
            "Prix": "Docker gratuit ; app Mac 199 $"
          },
          {
            "Outil": "[Excire Foto](/fr/power-local-llm/excire-foto-review)",
            "À choisir si": "Vous voulez une recherche IA pour photothèques sous Windows ou Mac",
            "Prix": "Achat unique"
          },
          {
            "Outil": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "À choisir si": "Vous voulez une photothèque et vidéothèque auto-hébergée avec étiquettes IA locales",
            "Prix": "Édition gratuite ; offres payantes"
          },
          {
            "Outil": "[Home-Gallery](/fr/power-local-llm/home-gallery-review)",
            "À choisir si": "Vous voulez une galerie web auto-hébergée de photos et vidéos",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Orcah Studio est-il la même chose qu’Edit Mind ?",
            "a": "Oui. Le README indique qu’Orcah Studio s’appelait auparavant Edit Mind, et edit-mind.com redirige vers orcah.app. Le dépôt et certains noms de paquets utilisent encore l’ancien nom."
          },
          {
            "q": "Orcah Studio est-il gratuit ?",
            "a": "L’édition Docker auto-hébergée est gratuite sous AGPL-3.0. Selon la page des tarifs, l’app Mac coûte 199 $ en une fois (prix habituel affiché : 249 $), avec un an de mises à jour puis 49 $ par an en option. La page présente 199 $ comme un prix Black Friday et Cyber Monday qui, selon elle, se terminait le 5 décembre ; il était toujours affiché le 22 décembre."
          },
          {
            "q": "Puis-je utiliser Orcah Studio uniquement avec des modèles locaux ?",
            "a": "Selon le projet, oui. L’app Mac exécute ses modèles sur l’appareil et l’installation Docker propose une option Ollama locale. Choisir Gemini dans l’édition Docker fait appel à un service cloud."
          },
          {
            "q": "Sur quelles plateformes Orcah Studio fonctionne-t-il ?",
            "a": "L’app Mac exige un Mac Apple Silicon sous macOS 14 ou plus récent. L’édition Docker fonctionne partout où Docker tourne. Les versions de bureau pour Linux et Windows sont proposées en précommande, livraison le 29 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Orcah Studio convient aux personnes dotées de grandes vidéothèques qui veulent chercher par la parole, les visages et les objets, avec une édition Docker gratuite et une app Mac native payante qui, selon le projet, s’exécute sur l’appareil.",
          "Les réserves : le README dit le projet pas encore prêt pour la production, l’app Mac exige 16 Go de mémoire ou plus, l’option Gemini de l’édition Docker est un service cloud, et PromptQuorum n’a vérifié aucune des affirmations de confidentialité."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README et licence.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — version 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — prix de l’app Mac et de la précommande.",
          "[Privacy](https://orcah.app/privacy) — politique datée du 15 octobre 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — droit applicable et contact.",
          "[Changelog](https://orcah.app/changelog) — versions de l’app Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Outils locaux d’image, de vidéo et de vision comparés](/fr/power-local-llm/local-llm-images-video-compared) — outils d’image et de vidéo côte à côte.",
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
    "heroImage": "/images/orcah-studio-review-hero-ja.webp",
    "title": "Orcah Studioレビュー（旧Edit Mind）：Mac・Docker対応のローカル動画検索",
    "seoTitle": "Orcah Studioレビュー：ローカル動画検索、Docker版はAGPL-3.0",
    "intro": "Orcah Studio（旧称Edit Mind）は、動画ライブラリをインデックス化し、自然言語でシーンを検索できるツールです。有料のネイティブMacアプリと、AGPL-3.0の無料セルフホストDocker版があります。このレビューでは、エディション、ローカルAI、プライバシー上の制約を扱います。",
    "metaDescription": "Orcah Studio（旧Edit Mind）は動画ライブラリを自然言語で検索できます。Macアプリは$199、Docker版はAGPL-3.0で無料。出典確認済み、実機テストなし。",
    "twitterDescription": "Orcah Studioレビュー：有料のMacアプリと無料のDocker版を持つローカル動画検索。出典確認済み、実機テストなし。",
    "audience": "大量の動画ライブラリを持ち、話された言葉・顔・物体からシーンを探したい編集者、アーキビスト、ホームラボ利用者で、自分のマシンで何が動くのかを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "orcah studio レビュー",
      "edit mind 動画検索",
      "ローカル動画インデックス",
      "セルフホスト 動画ナレッジベース",
      "orcah studio 料金"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio（旧Edit Mind）は、動画ライブラリをインデックス化して自然言語で検索できるツールです。** Apple Silicon向けのネイティブMacアプリとして販売され、AGPL-3.0の無料セルフホストDocker版も提供されています。このレビューはリポジトリ、公式サイト、変更履歴に基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Orcah Studioは映像を自分のマシンに置いたままにしますか？",
        "answer": "プロジェクトによると、はい。Macアプリは端末上でインデックスと検索を行い、映像をアップロードしません。Docker版では、セットアップ時にローカルのOllamaモデル、Google Gemini API、AIなしから選び、Geminiはクラウドサービスです。",
        "bullets": [
          "Macアプリは買い切り$199（通常価格$249）、Docker版はAGPL-3.0で無料。",
          "MacアプリにはApple SiliconのMac、16 GB以上のメモリ、macOS 14以降が必要です。",
          "確認した最新のGitHubリリース：0.40.1（2026年10月25日公開）。"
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
        "label": "Orcah Studioの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studioは自分の動画ライブラリをインデックス化し、話された内容・映っているもの・聞こえる音からシーンを検索できます。有料のMacアプリと無料のDocker版があります。"
          },
          {
            "type": "plain-terms",
            "text": "動画フォルダを指定すると、文字起こしと解析が行われ、普通の言葉で検索できます。インデックスと検索は手元のマシンで動き、任意のエージェントとMCPサーバーにより他のツールからライブラリに問い合わせることもできます。"
          }
        ],
        "items": [
          "Docker版：AGPL-3.0、無料、セルフホスト。READMEによると開発中で、本番利用にはまだ対応していません。",
          "Macアプリ：買い切り$199（通常価格$249）、1年間のアップデート付き、その後は年$49（任意）。2台のMacで有効化できます。",
          "LinuxとWindows向けデスクトップ版は、NVIDIA GPU搭載PC向けに$149で予約受付中、2026年12月29日出荷予定と記載されています。",
          "プロジェクトによると、モデルのダウンロード後は、Macでのインデックス、検索、エージェントの言語モデルが端末上で動作します。",
          "確認した最新のGitHubリリース：0.40.1（2026年10月25日公開）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Orcah Studioを入手する",
        "content": [
          "**Macアプリは公式サイトで購入でき、無料のDocker版はGitHubからインストールできます。** READMEには、動画フォルダとローカルOllamaモデル・Gemini・AIなしのどれを使うかを尋ねる1行のインストールスクリプトがあり、Docker Desktopが必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[orcah.app](https://orcah.app)"
          },
          {
            "項目": "料金",
            "リンク": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "項目": "ソースコード（Docker版）",
            "リンク": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "項目": "リリース",
            "リンク": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "項目": "変更履歴（Macアプリ）",
            "リンク": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "項目": "MCPサーバーのページ",
            "リンク": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "MacアプリはDocker版とは別の製品で、Dockerなしで動作し、公式サイトによるとクリップをFinal Cut Pro、DaVinci Resolve、Premiere Proへ送れます。プロジェクトはDocker版のサポートを続けるとしています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Orcah Studio"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Orcah Studio": "0.40.1（GitHubリリース）、Macアプリ 0.2.9"
          },
          {
            "項目": "公開日",
            "Orcah Studio": "2026年10月25日（Macアプリ 2026年11月2日）"
          },
          {
            "項目": "mainの最終コミット",
            "Orcah Studio": "2026年11月18日"
          },
          {
            "項目": "ライセンス",
            "Orcah Studio": "AGPL-3.0（Docker版）、Macアプリは有料ライセンス"
          },
          {
            "項目": "プラットフォーム",
            "Orcah Studio": "macOS 14以降（Apple Silicon）、Mac・Linux・Windows上のDocker"
          },
          {
            "項目": "価格",
            "Orcah Studio": "Docker版は無料、Macアプリは買い切り$199（通常$249）"
          },
          {
            "項目": "開発技術",
            "Orcah Studio": "TypeScript、Python、ChromaDB、PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "Orcah Studioでできること",
        "content": [
          "**Orcah Studioは、動画フォルダを検索可能なナレッジベースに変えます。** READMEによると、音声の文字起こし、顔・物体・画面上の文字の認識、シーン解析を行い、マルチモデルの埋め込みをベクターDBのChromaDBに保存します。",
          "話された言葉、人物、物体、色、音で検索すると、ファイルではなく該当シーンに移動します。公式サイトには、話者付き文字起こし、顔ラベル付け、映像・音声によるマッチ、AI動画エージェントが挙げられています。",
          "MacアプリはクリップをFinal Cut Pro、DaVinci Resolve、Adobe Premiere Proへ送ります。MCPサーバーのページには20以上のツールが載っており、Claude、Claude Code、Cursor、ChatGPT Codexなどのクライアントがインデックス済みライブラリに問い合わせられます。"
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "ローカルAIと制約",
        "content": [
          "**Macアプリはモデルを端末上で動かし、Docker版ではローカルのOllamaとクラウドのGemini APIから選べます。** 公式サイトによると、モデルは一度ダウンロードし、約20 GBの空き容量が必要で、その後はオフラインで動作します。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "MacアプリのAI",
            "プロジェクトの説明": "インデックス、検索、エージェントの言語モデルはMac上で動作し、モデルのダウンロード後はオフライン",
            "制約": "16 GB以上のメモリ。8 GBとIntel Macは非対応"
          },
          {
            "項目": "Docker版のAI",
            "プロジェクトの説明": "セットアップでローカルOllama（READMEの例：qwen2.5:7b-instruct）、Gemini API、AIなしを選択",
            "制約": "Geminiはクラウドサービス"
          },
          {
            "項目": "メモリ段階",
            "プロジェクトの説明": "16 GB：短いキャプション付きの全検索、32 GB以上：シーンの詳細説明",
            "制約": "インデックスの深さはRAM次第"
          },
          {
            "項目": "プロジェクトの状況",
            "プロジェクトの説明": "README：開発中、本番利用にはまだ対応していない",
            "制約": "未完成の機能がある可能性"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**Orcah Studioは映像がMacの外に出ないとしていますが、PromptQuorumはこれを検証していません。** 2026年10月15日付のプライバシーポリシーを2026年12月22日に読みました。ネットワーク通信は調べていません。"
        ],
        "items": [
          "ポリシーによると、インデックス、文字起こし、顔検出、埋め込み、検索はローカルで動作し、映像はアップロードされず、モデルのダウンロード後はネットワーク接続が不要です。",
          "ポリシーによると、アプリは初期状態では何も収集せず、テレメトリーはオプトインしない限りオフで、匿名の利用状況と診断データに限られます。",
          "公式サイトはGoogle Analytics 4とTwitter/X・Reddit広告ピクセルを使い、EU・英国・スイスでは同意を得て読み込みます。それ以外の地域では、閲覧を許可とみなすとされています。",
          "Docker版でGeminiを選んだときにGemini APIへ送られるデータは、読んだページには記載がありません。",
          "顔の検出とクラスタリングは生体情報を扱います。映像に他の人が映っている場合、データ保護に関する規則が適用される可能性があります。",
          "利用規約はモロッコ法に準拠し、紛争はラバトの裁判所が扱います。ただし、強行的な消費者法で自国の裁判所を利用できる場合は除きます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studioと代替ツールの比較",
        "content": [
          "写真・動画ライブラリ向けの次のツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Orcah Studio",
            "こんなときに": "動画ライブラリで話された言葉・顔・物体を検索したいとき",
            "価格": "Docker版は無料、Macアプリ$199"
          },
          {
            "ツール": "[Excire Foto](/ja/power-local-llm/excire-foto-review)",
            "こんなときに": "WindowsやMacで写真ライブラリをAI検索したいとき",
            "価格": "買い切り"
          },
          {
            "ツール": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "こんなときに": "ローカルAIのラベル付きでセルフホストの写真・動画ライブラリがほしいとき",
            "価格": "無料版、有料プランあり"
          },
          {
            "ツール": "[Home-Gallery](/ja/power-local-llm/home-gallery-review)",
            "こんなときに": "セルフホストの写真・動画Webギャラリーがほしいとき",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Orcah StudioはEdit Mindと同じものですか？",
            "a": "はい。READMEによるとOrcah Studioは以前Edit Mindと呼ばれ、edit-mind.comはorcah.appへリダイレクトされます。リポジトリや一部のパッケージ名には旧名が残っています。"
          },
          {
            "q": "Orcah Studioは無料ですか？",
            "a": "セルフホストのDocker版はAGPL-3.0で無料です。料金ページによると、Macアプリは買い切り$199（表示された通常価格は$249）で、1年間のアップデートが付き、その後は年$49（任意）です。同ページは$199をブラックフライデー／サイバーマンデー価格として表示し、12月5日に終了すると記載していましたが、12月22日時点でも表示されていました。"
          },
          {
            "q": "Orcah Studioをローカルモデルだけで使えますか？",
            "a": "プロジェクトによると、使えます。Macアプリはモデルを端末上で動かし、DockerのセットアップにはローカルのOllamaの選択肢があります。Docker版でGeminiを選ぶとクラウドサービスを使います。"
          },
          {
            "q": "Orcah Studioはどのプラットフォームで動きますか？",
            "a": "MacアプリはmacOS 14以降のApple Silicon Macが必要です。Docker版はDockerが動く環境で動作します。LinuxとWindows向けデスクトップ版は、2026年12月29日出荷予定の予約として掲載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Orcah Studioは、大量の動画ライブラリを話された言葉・顔・物体で検索したい人に向いています。無料のDocker版と、プロジェクトによれば端末上で動く有料のネイティブMacアプリがあります。",
          "注意点：READMEは本番利用にまだ対応していないとしており、Macアプリは16 GB以上のメモリが必要で、Docker版のGeminiはクラウドサービスです。PromptQuorumはプライバシーに関する主張を一つも検証していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — READMEとライセンス。",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — リリース0.40.1。",
          "[Pricing](https://orcah.app/pricing) — Macアプリと予約の価格。",
          "[Privacy](https://orcah.app/privacy) — 2026年10月15日付のポリシー。",
          "[Terms](https://orcah.app/terms-and-conditions) — 準拠法と連絡先。",
          "[Changelog](https://orcah.app/changelog) — Macアプリのリリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル画像・動画・ビジョンツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールを並べて比較。",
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
    "heroImage": "/images/orcah-studio-review-hero-zh.webp",
    "title": "Orcah Studio 评测（原 Edit Mind）：适用于 Mac 和 Docker 的本地视频搜索",
    "seoTitle": "Orcah Studio 评测：本地视频搜索，Docker 版 AGPL-3.0",
    "intro": "Orcah Studio（原名 Edit Mind）会为视频库建立索引，并支持用自然语言搜索场景。它有付费的原生 Mac 应用，也有基于 AGPL-3.0 的免费自托管 Docker 版。本评测涵盖版本、本地 AI 和隐私方面的限制。",
    "metaDescription": "Orcah Studio（原 Edit Mind）为视频库建立索引，支持自然语言搜索：Mac 应用 $199，Docker 版 AGPL-3.0 免费。已核对来源，未做实际测试。",
    "twitterDescription": "Orcah Studio 评测：本地优先的视频搜索，提供付费 Mac 应用和免费 Docker 版。已核对来源，未做实际测试。",
    "audience": "拥有大型视频库的剪辑师、档案管理员和家庭实验室用户，想按说话内容、人脸或物体查找场景，并想了解哪些功能在自己的机器上运行。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "orcah studio 评测",
      "edit mind 视频搜索",
      "本地视频索引",
      "自托管视频知识库",
      "orcah studio 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio（原 Edit Mind）会为视频库建立索引，并支持用自然语言搜索。** 它以面向 Apple Silicon 的原生 Mac 应用形式销售，同时提供基于 AGPL-3.0 的免费自托管 Docker 版。本评测依据代码仓库、官网和更新日志，没有做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Orcah Studio 会把我的素材留在自己的机器上吗？",
        "answer": "据项目称，会：Mac 应用在设备上建立索引和搜索，不上传素材。Docker 版在设置时可选择本地 Ollama 模型、Google Gemini API 或不使用 AI，而 Gemini 是云服务。",
        "bullets": [
          "Mac 应用一次性 $199（常规价 $249）；Docker 版基于 AGPL-3.0，免费。",
          "Mac 应用需要 Apple Silicon Mac、16 GB 以上内存和 macOS 14 或更高版本。",
          "已读取的最新 GitHub 版本：0.40.1，发布于 2026 年 10 月 25 日。"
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
        "label": "获取 Orcah Studio",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studio 为你自己的视频库建立索引，可按说话内容、画面或声音搜索场景，提供付费 Mac 应用和免费 Docker 版。"
          },
          {
            "type": "plain-terms",
            "text": "你指定一个视频文件夹，它会转写并分析视频，然后你用日常语言搜索。索引和搜索在你的机器上运行，可选的智能体和 MCP 服务器让其他工具查询这个视频库。"
          }
        ],
        "items": [
          "Docker 版：AGPL-3.0，免费，自托管；README 称项目处于积极开发中，尚不能用于生产环境。",
          "Mac 应用：一次性 $199（常规价 $249），含一年更新，之后每年 $49（可选）；可在 2 台 Mac 上激活。",
          "Linux 和 Windows 桌面版列为 $149 预购，面向配备 NVIDIA GPU 的电脑，计划 2026 年 12 月 29 日发货。",
          "据项目称，下载模型后，Mac 上的索引、搜索和智能体的语言模型都在设备上运行。",
          "已读取的最新 GitHub 版本：0.40.1，发布于 2026 年 10 月 25 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Orcah Studio",
        "content": [
          "**可在官网购买 Mac 应用，或从 GitHub 安装免费的 Docker 版。** README 提供一行安装脚本，会询问视频文件夹，以及使用本地 Ollama 模型、Gemini 还是不使用 AI；需要 Docker Desktop。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[orcah.app](https://orcah.app)"
          },
          {
            "项目": "价格",
            "链接": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "项目": "源代码（Docker 版）",
            "链接": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "项目": "发布版本",
            "链接": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "项目": "更新日志（Mac 应用）",
            "链接": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "项目": "MCP 服务器页面",
            "链接": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "Mac 应用是独立于 Docker 版的产品：无需 Docker 即可运行，据官网称可把片段发送到 Final Cut Pro、DaVinci Resolve 和 Premiere Pro。项目表示会继续维护 Docker 版。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Orcah Studio"
        ],
        "rows": [
          {
            "项目": "版本",
            "Orcah Studio": "0.40.1（GitHub 发布）；Mac 应用 0.2.9"
          },
          {
            "项目": "发布日期",
            "Orcah Studio": "2026 年 10 月 25 日（Mac 应用 2026 年 11 月 2 日）"
          },
          {
            "项目": "main 最近提交",
            "Orcah Studio": "2026 年 11 月 18 日"
          },
          {
            "项目": "许可证",
            "Orcah Studio": "AGPL-3.0（Docker 版）；Mac 应用为付费许可"
          },
          {
            "项目": "平台",
            "Orcah Studio": "macOS 14+（Apple Silicon）；Mac、Linux、Windows 上的 Docker"
          },
          {
            "项目": "价格",
            "Orcah Studio": "Docker 版免费；Mac 应用一次性 $199（常规 $249）"
          },
          {
            "项目": "技术栈",
            "Orcah Studio": "TypeScript、Python、ChromaDB、PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "Orcah Studio 的功能",
        "content": [
          "**Orcah Studio 把一个视频文件夹变成可搜索的知识库。** 据 README，它会转写语音，识别人脸、物体和画面文字，分析场景，并把多模型嵌入存入向量数据库 ChromaDB。",
          "你可以按说话内容、人物、物体、颜色或声音搜索，结果直接定位到相应场景，而不只是文件。官网列出了带说话人的转写、人脸标注、画面与音频匹配以及 AI 视频智能体。",
          "Mac 应用可把片段发送到 Final Cut Pro、DaVinci Resolve 和 Adobe Premiere Pro。MCP 服务器页面列出 20 多个工具，Claude、Claude Code、Cursor 和 ChatGPT Codex 等客户端可用它们查询已建立索引的视频库。"
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "本地 AI 与限制",
        "content": [
          "**Mac 应用在设备上运行模型，Docker 版则可在本地 Ollama 和云端 Gemini API 之间选择。** 官网称模型只需下载一次，约需 20 GB 可用空间，之后可离线使用。"
        ],
        "columns": [
          "项目",
          "项目的说法",
          "限制"
        ],
        "rows": [
          {
            "项目": "Mac 应用的 AI",
            "项目的说法": "索引、搜索和智能体的语言模型在 Mac 上运行，模型下载后可离线",
            "限制": "16 GB 以上内存；不支持 8 GB 和 Intel Mac"
          },
          {
            "项目": "Docker 版的 AI",
            "项目的说法": "设置时可选本地 Ollama（README 示例：qwen2.5:7b-instruct）、Gemini API 或不使用 AI",
            "限制": "Gemini 是云服务"
          },
          {
            "项目": "内存档位",
            "项目的说法": "16 GB：完整搜索加简短描述；32 GB 以上：完整场景描述",
            "限制": "索引深度取决于内存"
          },
          {
            "项目": "项目状态",
            "项目的说法": "README：积极开发中，尚不能用于生产环境",
            "限制": "功能可能不完整"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Orcah Studio 称素材不会离开你的 Mac，PromptQuorum 未对此进行验证。** 2026 年 12 月 22 日阅读了日期为 2026 年 10 月 15 日的隐私政策；PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "政策称，索引、转写、人脸检测、嵌入和搜索都在本地运行，素材不会上传，模型下载后无需联网。",
          "政策称应用默认不收集任何数据；遥测默认关闭，需你主动选择开启，且仅限匿名的使用和诊断数据。",
          "官网在获得同意的前提下（欧盟、英国和瑞士）使用 Google Analytics 4 以及 Twitter/X 和 Reddit 广告像素；其他地区，政策把访问视为许可。",
          "所读页面没有说明选择 Gemini 时，Docker 版会向 Gemini API 发送哪些数据。",
          "人脸检测和聚类会处理生物识别数据；如果你的素材中有其他人，你可能需要遵守数据保护规定。",
          "服务条款适用摩洛哥法律，争议由拉巴特的法院处理，但强制性消费者法律允许你使用本国法院的情况除外。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio 与替代方案",
        "content": [
          "目录中还有这些照片和视频库工具。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "Orcah Studio",
            "适合在以下情况选择": "你想在视频库中搜索说话内容、人脸和物体",
            "价格": "Docker 版免费；Mac 应用 $199"
          },
          {
            "工具": "[Excire Foto](/zh/power-local-llm/excire-foto-review)",
            "适合在以下情况选择": "你想在 Windows 或 Mac 上对照片库做 AI 搜索",
            "价格": "一次性购买"
          },
          {
            "工具": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "适合在以下情况选择": "你想要带本地 AI 标签的自托管照片和视频库",
            "价格": "免费版；付费方案"
          },
          {
            "工具": "[Home-Gallery](/zh/power-local-llm/home-gallery-review)",
            "适合在以下情况选择": "你想要自托管的照片和视频网页图库",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Orcah Studio 就是 Edit Mind 吗？",
            "a": "是。README 说明 Orcah Studio 以前叫 Edit Mind，edit-mind.com 会跳转到 orcah.app。代码仓库和部分软件包名称仍使用旧名。"
          },
          {
            "q": "Orcah Studio 免费吗？",
            "a": "自托管的 Docker 版基于 AGPL-3.0，免费。据价格页面，Mac 应用一次性 $199（标注的常规价为 $249），含一年更新，之后每年 $49（可选）。该页面把 $199 标为黑色星期五和网络星期一价格，称其于 12 月 5 日结束，但 12 月 22 日仍在显示。"
          },
          {
            "q": "可以只用本地模型使用 Orcah Studio 吗？",
            "a": "据项目称可以。Mac 应用在设备上运行模型，Docker 设置提供本地 Ollama 选项。在 Docker 版中选择 Gemini 则会使用云服务。"
          },
          {
            "q": "Orcah Studio 支持哪些平台？",
            "a": "Mac 应用需要运行 macOS 14 或更高版本的 Apple Silicon Mac。Docker 版可在能运行 Docker 的环境中使用。Linux 和 Windows 桌面版列为预购，计划 2026 年 12 月 29 日发货。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Orcah Studio 适合拥有大型视频库、想按语音、人脸和物体搜索的人，提供免费的 Docker 版，以及据项目称在设备上运行的付费原生 Mac 应用。",
          "需要注意：README 称项目尚不能用于生产环境，Mac 应用需要 16 GB 以上内存，Docker 版的 Gemini 选项是云服务，PromptQuorum 没有验证任何隐私声明。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README 与许可证。",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — 版本 0.40.1。",
          "[Pricing](https://orcah.app/pricing) — Mac 应用和预购价格。",
          "[Privacy](https://orcah.app/privacy) — 日期为 2026 年 10 月 15 日的政策。",
          "[Terms](https://orcah.app/terms-and-conditions) — 适用法律与联系方式。",
          "[Changelog](https://orcah.app/changelog) — Mac 应用的发布记录。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地图像、视频与视觉工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像和视频工具并排比较。",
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
    "heroImage": "/images/orcah-studio-review-hero-pt.webp",
    "title": "Análise do Orcah Studio (antigo Edit Mind): busca local de vídeo para Mac e Docker",
    "seoTitle": "Análise do Orcah Studio: busca local de vídeo, edição Docker AGPL-3.0",
    "intro": "O Orcah Studio, antes chamado Edit Mind, indexa a sua biblioteca de vídeos e permite buscar cenas em linguagem natural. Ele existe como app nativo pago para Mac e como edição gratuita autohospedada em Docker sob AGPL-3.0. A análise cobre edições, IA local e limites de privacidade.",
    "metaDescription": "O Orcah Studio (antigo Edit Mind) indexa bibliotecas de vídeo para busca em linguagem natural: app para Mac por US$ 199 ou edição Docker gratuita AGPL-3.0. Fontes conferidas, sem teste prático.",
    "twitterDescription": "Análise do Orcah Studio: busca de vídeo local com app pago para Mac e edição Docker gratuita. Fontes conferidas, sem teste prático.",
    "audience": "Editores, arquivistas e usuários de home lab com grandes bibliotecas de vídeo que querem achar cenas por palavras faladas, rostos ou objetos e saber o que roda no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "análise orcah studio",
      "edit mind busca de vídeo",
      "indexação local de vídeo",
      "base de conhecimento de vídeo autohospedada",
      "preço orcah studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Orcah Studio, antes Edit Mind, indexa uma biblioteca de vídeos e permite buscá-la em linguagem natural.** Ele é vendido como app nativo para Mac com Apple Silicon e oferecido como edição gratuita autohospedada em Docker sob AGPL-3.0. A análise se baseia no repositório, no site e no registro de alterações, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Orcah Studio mantém as minhas gravações no meu próprio computador?",
        "answer": "Segundo o projeto, sim: o app para Mac indexa e busca no dispositivo e não envia as gravações. Na edição Docker, você escolhe na configuração um modelo local do Ollama, a API Google Gemini ou nenhuma IA, e o Gemini é um serviço na nuvem.",
        "bullets": [
          "App para Mac por US$ 199 uma vez (preço normal US$ 249); edição Docker gratuita sob AGPL-3.0.",
          "O app para Mac exige um Mac com Apple Silicon, 16 GB ou mais de memória e macOS 14 ou posterior.",
          "Última versão do GitHub lida: 0.40.1, publicada em 25 de outubro de 2026."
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
        "label": "Obter o Orcah Studio",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-orcah-studio"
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
            "text": "O Orcah Studio indexa a sua própria biblioteca de vídeos e permite buscar cenas pelo que foi dito, visto ou ouvido, como app pago para Mac ou edição Docker gratuita."
          },
          {
            "type": "plain-terms",
            "text": "Você aponta uma pasta de vídeos, o programa transcreve e analisa o conteúdo, e você busca em linguagem comum. A indexação e a busca rodam no seu computador, e um agente opcional e um servidor MCP permitem que outras ferramentas consultem a biblioteca."
          }
        ],
        "items": [
          "Edição Docker: AGPL-3.0, gratuita, autohospedada; o README diz que está em desenvolvimento ativo e ainda não pronta para produção.",
          "App para Mac: US$ 199 uma vez (preço normal US$ 249) com um ano de atualizações e depois US$ 49 por ano opcionais; ativa em 2 Macs.",
          "As versões de desktop para Linux e Windows aparecem como pré-venda de US$ 149 com envio em 29 de dezembro de 2026 para PCs com GPU NVIDIA.",
          "Segundo o projeto, a indexação, a busca e o modelo de linguagem do agente rodam no Mac depois que os modelos são baixados.",
          "Última versão do GitHub lida: 0.40.1, publicada em 25 de outubro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Orcah Studio",
        "content": [
          "**Compre o app para Mac no site ou instale a edição Docker gratuita pelo GitHub.** O README oferece um script de instalação de uma linha que pergunta pela sua pasta de vídeos e se deve usar um modelo local do Ollama, o Gemini ou nenhuma IA; é preciso ter o Docker Desktop."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[orcah.app](https://orcah.app)"
          },
          {
            "Item": "Preços",
            "Link": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "Item": "Código-fonte (edição Docker)",
            "Link": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "Item": "Versões",
            "Link": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "Item": "Registro de alterações (app para Mac)",
            "Link": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "Item": "Página do servidor MCP",
            "Link": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "O app para Mac é um produto separado da edição Docker: roda sem Docker e, segundo o site, envia clipes para o Final Cut Pro, o DaVinci Resolve e o Premiere Pro. O projeto diz que continuará mantendo a edição Docker."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Orcah Studio"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Orcah Studio": "0.40.1 (versão do GitHub); app para Mac 0.2.9"
          },
          {
            "Atributo": "Publicada",
            "Orcah Studio": "25 de outubro de 2026 (app para Mac 2 de novembro de 2026)"
          },
          {
            "Atributo": "Último commit na main",
            "Orcah Studio": "18 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Orcah Studio": "AGPL-3.0 (edição Docker); app para Mac com licença paga"
          },
          {
            "Atributo": "Plataforma",
            "Orcah Studio": "macOS 14+ (Apple Silicon), Docker em Mac, Linux, Windows"
          },
          {
            "Atributo": "Preço",
            "Orcah Studio": "Docker grátis; app para Mac US$ 199 uma vez (US$ 249 normal)"
          },
          {
            "Atributo": "Feito com",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "O que o Orcah Studio faz",
        "content": [
          "**O Orcah Studio transforma uma pasta de vídeos em uma base de conhecimento pesquisável.** Segundo o README, ele transcreve a fala, reconhece rostos, objetos e texto na tela, analisa cenas e guarda embeddings multimodelo no banco vetorial ChromaDB.",
          "Você busca por palavras faladas, pessoas, objetos, cor ou som, e os resultados levam à cena certa, não apenas ao arquivo. O site cita transcrições com falantes, marcação de rostos, correspondência visual e de áudio e um agente de vídeo com IA.",
          "O app para Mac envia clipes para o Final Cut Pro, o DaVinci Resolve e o Adobe Premiere Pro. A página do servidor MCP lista mais de 20 ferramentas com as quais clientes como Claude, Claude Code, Cursor e ChatGPT Codex consultam a biblioteca indexada."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "IA local e limites",
        "content": [
          "**O app para Mac executa seus modelos no dispositivo, enquanto a edição Docker permite escolher entre o Ollama local e a API de nuvem Gemini.** O site diz que os modelos são baixados uma vez, ocupam cerca de 20 GB livres e depois funcionam offline."
        ],
        "columns": [
          "Item",
          "O que o projeto diz",
          "Limite"
        ],
        "rows": [
          {
            "Item": "IA do app para Mac",
            "O que o projeto diz": "A indexação, a busca e o modelo de linguagem do agente rodam no Mac, offline após o download dos modelos",
            "Limite": "16 GB+ de memória; sem suporte a 8 GB e Macs Intel"
          },
          {
            "Item": "IA da edição Docker",
            "O que o projeto diz": "A configuração oferece Ollama local (exemplo do README: qwen2.5:7b-instruct), API Gemini ou nenhuma IA",
            "Limite": "O Gemini é um serviço na nuvem"
          },
          {
            "Item": "Faixas de memória",
            "O que o projeto diz": "16 GB: busca completa com legendas curtas; 32 GB+: descrições completas das cenas",
            "Limite": "A profundidade do índice depende da RAM"
          },
          {
            "Item": "Situação do projeto",
            "O que o projeto diz": "README: desenvolvimento ativo, ainda não pronto para produção",
            "Limite": "Podem faltar recursos"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Orcah Studio afirma que suas gravações nunca saem do Mac, e a PromptQuorum não verificou isso.** A política de privacidade datada de 15 de outubro de 2026 foi lida em 22 de dezembro de 2026; a PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política diz que a indexação, a transcrição, a detecção de rostos, os embeddings e a busca rodam localmente, que as gravações não são enviadas e que não é preciso rede depois de baixar os modelos.",
          "A política diz que o app não coleta nada por padrão; a telemetria fica desativada a menos que você aceite e se limita a dados anônimos de uso e diagnóstico.",
          "O site usa Google Analytics 4 e pixels de publicidade do Twitter/X e do Reddit com consentimento na UE, no Reino Unido e na Suíça; em outras regiões, a política trata a visita como permissão.",
          "As páginas lidas não dizem quais dados a edição Docker envia à API Gemini quando você a escolhe.",
          "A detecção e o agrupamento de rostos tratam dados biométricos; se as suas gravações mostram outras pessoas, regras de proteção de dados podem se aplicar a você.",
          "Os termos são regidos pelas leis do Marrocos, e as disputas ficam com os tribunais de Rabat, exceto quando a lei de consumo obrigatória lhe permite usar os tribunais do seu país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio frente às alternativas",
        "content": [
          "Estas ferramentas de bibliotecas de fotos e vídeos também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Orcah Studio",
            "Escolha se": "Você quer buscar palavras faladas, rostos e objetos em uma biblioteca de vídeos",
            "Preço": "Docker grátis; app para Mac US$ 199"
          },
          {
            "Ferramenta": "[Excire Foto](/pt/power-local-llm/excire-foto-review)",
            "Escolha se": "Você quer busca com IA em bibliotecas de fotos no Windows ou Mac",
            "Preço": "Compra única"
          },
          {
            "Ferramenta": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Escolha se": "Você quer uma biblioteca de fotos e vídeos autohospedada com rótulos de IA locais",
            "Preço": "Edição gratuita; planos pagos"
          },
          {
            "Ferramenta": "[Home-Gallery](/pt/power-local-llm/home-gallery-review)",
            "Escolha se": "Você quer uma galeria web autohospedada de fotos e vídeos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Orcah Studio é o mesmo que o Edit Mind?",
            "a": "Sim. O README diz que o Orcah Studio se chamava antes Edit Mind, e edit-mind.com redireciona para orcah.app. O repositório e alguns nomes de pacotes ainda usam o nome anterior."
          },
          {
            "q": "O Orcah Studio é grátis?",
            "a": "A edição Docker autohospedada é gratuita sob AGPL-3.0. Segundo a página de preços, o app para Mac custa US$ 199 uma vez (preço normal indicado: US$ 249), com um ano de atualizações e depois US$ 49 por ano opcionais. A página rotula US$ 199 como preço de Black Friday e Cyber Monday que, segundo ela, terminava em 5 de dezembro, e ele ainda aparecia em 22 de dezembro."
          },
          {
            "q": "Posso usar o Orcah Studio só com modelos locais?",
            "a": "Segundo o projeto, sim. O app para Mac executa seus modelos no dispositivo, e a configuração Docker oferece uma opção local do Ollama. Escolher o Gemini na edição Docker usa um serviço na nuvem."
          },
          {
            "q": "Em quais plataformas o Orcah Studio roda?",
            "a": "O app para Mac exige um Mac com Apple Silicon e macOS 14 ou posterior. A edição Docker roda onde o Docker rodar. As versões de desktop para Linux e Windows aparecem como pré-venda com envio em 29 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Orcah Studio serve para quem tem grandes bibliotecas de vídeo e quer buscar por fala, rostos e objetos, com uma edição Docker gratuita e um app nativo pago para Mac que, segundo o projeto, roda no dispositivo.",
          "As ressalvas: o README diz que o projeto ainda não está pronto para produção, o app para Mac exige 16 GB ou mais de memória, a opção Gemini da edição Docker é um serviço na nuvem e a PromptQuorum não verificou nenhuma das afirmações de privacidade."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README e licença.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — versão 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — preços do app para Mac e da pré-venda.",
          "[Privacy](https://orcah.app/privacy) — política de 15 de outubro de 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — lei aplicável e contato.",
          "[Changelog](https://orcah.app/changelog) — versões do app para Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Ferramentas locais de imagem, vídeo e visão comparadas](/pt/power-local-llm/local-llm-images-video-compared) — ferramentas de imagem e vídeo lado a lado.",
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
    "heroImage": "/images/orcah-studio-review-hero-ar.webp",
    "title": "مراجعة Orcah Studio (Edit Mind سابقًا): بحث محلي في الفيديو لنظامي ماك وDocker",
    "seoTitle": "مراجعة Orcah Studio: بحث محلي في الفيديو، نسخة Docker بترخيص AGPL-3.0",
    "intro": "Orcah Studio، المعروف سابقًا باسم Edit Mind، يفهرس مكتبة الفيديو لديك ويتيح البحث عن المشاهد بلغة طبيعية. يتوفر كتطبيق ماك أصلي مدفوع وكنسخة Docker مجانية مستضافة ذاتيًا بترخيص AGPL-3.0. تتناول هذه المراجعة النسخ والذكاء الاصطناعي المحلي وحدود الخصوصية.",
    "metaDescription": "Orcah Studio (Edit Mind سابقًا) يفهرس مكتبات الفيديو للبحث بلغة طبيعية: تطبيق ماك بـ 199 دولارًا أو نسخة Docker مجانية بترخيص AGPL-3.0. تم التحقق من المصادر دون اختبار عملي.",
    "twitterDescription": "مراجعة Orcah Studio: بحث محلي في الفيديو مع تطبيق ماك مدفوع ونسخة Docker مجانية. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "المونتيرون وأمناء الأرشيف ومستخدمو المختبرات المنزلية الذين لديهم مكتبات فيديو كبيرة ويريدون العثور على المشاهد بالكلام أو الوجوه أو الأشياء ومعرفة ما يعمل على أجهزتهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "مراجعة orcah studio",
      "edit mind بحث في الفيديو",
      "فهرسة الفيديو محليًا",
      "قاعدة معرفة فيديو مستضافة ذاتيًا",
      "سعر orcah studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio، المعروف سابقًا باسم Edit Mind، يفهرس مكتبة فيديو ويتيح البحث فيها بلغة طبيعية.** يُباع كتطبيق ماك أصلي لأجهزة Apple Silicon، ويُقدَّم أيضًا كنسخة Docker مجانية مستضافة ذاتيًا بترخيص AGPL-3.0. تستند هذه المراجعة إلى المستودع والموقع وسجل التغييرات، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Orcah Studio لقطاتي على جهازي؟",
        "answer": "بحسب المشروع، نعم: يفهرس تطبيق ماك ويبحث على الجهاز ولا يرفع اللقطات. في نسخة Docker تختار أثناء الإعداد نموذج Ollama محليًا أو واجهة Google Gemini أو بلا ذكاء اصطناعي، وGemini خدمة سحابية.",
        "bullets": [
          "تطبيق ماك بـ 199 دولارًا مرة واحدة (السعر المعتاد 249 دولارًا)؛ نسخة Docker مجانية بترخيص AGPL-3.0.",
          "يتطلب تطبيق ماك جهاز Mac بمعالج Apple Silicon وذاكرة 16 GB أو أكثر ونظام macOS 14 أو أحدث.",
          "آخر إصدار على GitHub تمت قراءته: 0.40.1، نُشر في 25 أكتوبر 2026."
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
        "label": "الحصول على Orcah Studio",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-orcah-studio"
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
            "text": "يفهرس Orcah Studio مكتبة الفيديو الخاصة بك ويتيح البحث عن المشاهد بحسب ما قيل أو ظهر أو سُمع، كتطبيق ماك مدفوع أو كنسخة Docker مجانية."
          },
          {
            "type": "plain-terms",
            "text": "تحدد مجلد فيديوهات فيقوم البرنامج بتفريغها وتحليلها، ثم تبحث بلغة عادية. تعمل الفهرسة والبحث على جهازك، ويتيح وكيل اختياري وخادم MCP لأدوات أخرى الاستعلام عن المكتبة."
          }
        ],
        "items": [
          "نسخة Docker: AGPL-3.0، مجانية، مستضافة ذاتيًا؛ يذكر README أنها قيد التطوير النشط وغير جاهزة بعد للإنتاج.",
          "تطبيق ماك: 199 دولارًا مرة واحدة (السعر المعتاد 249 دولارًا) مع سنة من التحديثات، ثم 49 دولارًا سنويًا اختياريًا؛ يُفعَّل على جهازي Mac.",
          "نسختا سطح المكتب لـ Linux وWindows مدرجتان كطلب مسبق بـ 149 دولارًا مع الشحن في 29 ديسمبر 2026 لأجهزة الكمبيوتر ذات بطاقة NVIDIA.",
          "بحسب المشروع، تعمل الفهرسة والبحث ونموذج اللغة الخاص بالوكيل على جهاز Mac بعد تنزيل النماذج.",
          "آخر إصدار على GitHub تمت قراءته: 0.40.1، نُشر في 25 أكتوبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Orcah Studio",
        "content": [
          "**اشترِ تطبيق ماك من الموقع أو ثبّت نسخة Docker المجانية من GitHub.** يقدم README سكربت تثبيت من سطر واحد يسأل عن مجلد الفيديو وعمّا إذا كنت تريد نموذج Ollama محليًا أو Gemini أو بلا ذكاء اصطناعي، ويتطلب Docker Desktop."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[orcah.app](https://orcah.app)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "البند": "الشيفرة المصدرية (نسخة Docker)",
            "الرابط": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "البند": "سجل التغييرات (تطبيق ماك)",
            "الرابط": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "البند": "صفحة خادم MCP",
            "الرابط": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "تطبيق ماك منتج منفصل عن نسخة Docker: يعمل دون Docker وبحسب الموقع يرسل المقاطع إلى Final Cut Pro وDaVinci Resolve وPremiere Pro. ويقول المشروع إنه سيواصل دعم نسخة Docker."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Orcah Studio"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Orcah Studio": "0.40.1 (إصدار GitHub)؛ تطبيق ماك 0.2.9"
          },
          {
            "البند": "تاريخ النشر",
            "Orcah Studio": "25 أكتوبر 2026 (تطبيق ماك 2 نوفمبر 2026)"
          },
          {
            "البند": "آخر إيداع على main",
            "Orcah Studio": "18 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Orcah Studio": "AGPL-3.0 (نسخة Docker)؛ تطبيق ماك بترخيص مدفوع"
          },
          {
            "البند": "المنصة",
            "Orcah Studio": "macOS 14+ (Apple Silicon)، وDocker على Mac وLinux وWindows"
          },
          {
            "البند": "السعر",
            "Orcah Studio": "Docker مجاني؛ تطبيق ماك 199 دولارًا مرة واحدة (249 دولارًا معتاد)"
          },
          {
            "البند": "مبني بـ",
            "Orcah Studio": "TypeScript وPython وChromaDB وPostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "ما الذي يفعله Orcah Studio",
        "content": [
          "**يحوّل Orcah Studio مجلد فيديوهات إلى قاعدة معرفة قابلة للبحث.** بحسب README، يفرّغ الكلام نصيًا ويتعرف على الوجوه والأشياء والنصوص على الشاشة ويحلل المشاهد ويخزن تمثيلات متعددة النماذج في قاعدة البيانات المتجهية ChromaDB.",
          "تبحث بالكلام المنطوق أو الأشخاص أو الأشياء أو اللون أو الصوت، فتقودك النتائج إلى المشهد المطلوب لا إلى الملف فقط. يذكر الموقع تفريغًا نصيًا مع تمييز المتحدثين ووسم الوجوه ومطابقة بصرية وصوتية ووكيل فيديو بالذكاء الاصطناعي.",
          "يرسل تطبيق ماك المقاطع إلى Final Cut Pro وDaVinci Resolve وAdobe Premiere Pro. وتسرد صفحة خادم MCP أكثر من 20 أداة تتيح لعملاء مثل Claude وClaude Code وCursor وChatGPT Codex الاستعلام عن المكتبة المفهرسة."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "الذكاء الاصطناعي المحلي والحدود",
        "content": [
          "**يشغّل تطبيق ماك نماذجه على الجهاز، أما نسخة Docker فتتيح الاختيار بين Ollama المحلي وواجهة Gemini السحابية.** يذكر الموقع أن النماذج تُنزَّل مرة واحدة وتحتاج نحو 20 GB من المساحة الحرة ثم تعمل دون اتصال."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "ذكاء تطبيق ماك",
            "ما يقوله المشروع": "تعمل الفهرسة والبحث ونموذج اللغة الخاص بالوكيل على Mac، ودون اتصال بعد تنزيل النماذج",
            "الحد": "ذاكرة 16 GB+؛ لا دعم لأجهزة 8 GB ولا لأجهزة Mac بمعالج Intel"
          },
          {
            "البند": "ذكاء نسخة Docker",
            "ما يقوله المشروع": "يتيح الإعداد Ollama محليًا (مثال README: qwen2.5:7b-instruct) أو واجهة Gemini أو بلا ذكاء اصطناعي",
            "الحد": "Gemini خدمة سحابية"
          },
          {
            "البند": "مستويات الذاكرة",
            "ما يقوله المشروع": "16 GB: بحث كامل مع وصف قصير؛ 32 GB+: وصف كامل للمشاهد",
            "الحد": "عمق الفهرس يعتمد على الذاكرة"
          },
          {
            "البند": "حالة المشروع",
            "ما يقوله المشروع": "README: تطوير نشط وغير جاهز بعد للإنتاج",
            "الحد": "قد تكون بعض الميزات ناقصة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يقول Orcah Studio إن لقطاتك لا تغادر جهاز Mac، ولم تتحقق PromptQuorum من ذلك.** قُرئت سياسة الخصوصية المؤرخة في 15 أكتوبر 2026 بتاريخ 22 ديسمبر 2026؛ ولم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول السياسة إن الفهرسة والتفريغ النصي وكشف الوجوه والتمثيلات والبحث تعمل محليًا، وإن اللقطات لا تُرفع، وإنه لا حاجة إلى شبكة بعد تنزيل النماذج.",
          "تقول السياسة إن التطبيق لا يجمع شيئًا افتراضيًا؛ فالقياس عن بُعد معطّل ما لم توافق عليه ويقتصر على بيانات استخدام وتشخيص مجهولة.",
          "يستخدم الموقع Google Analytics 4 وبكسلات إعلانات Twitter/X وReddit بموافقة في الاتحاد الأوروبي والمملكة المتحدة وسويسرا؛ وفي مناطق أخرى تعد السياسة الزيارة إذنًا.",
          "لا تذكر الصفحات المقروءة ما البيانات التي ترسلها نسخة Docker إلى واجهة Gemini عند اختيارها.",
          "يعالج كشف الوجوه وتجميعها بيانات بيومترية؛ وإذا كانت لقطاتك تُظهر أشخاصًا آخرين فقد تنطبق عليك قواعد حماية البيانات.",
          "تخضع الشروط لقوانين المغرب وتنظر في النزاعات محاكم الرباط، إلا إذا أتاح لك قانون المستهلك الإلزامي اللجوء إلى محاكم بلدك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio مقابل البدائل",
        "content": [
          "هذه الأدوات الخاصة بمكتبات الصور والفيديو موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Orcah Studio",
            "اخترها إذا": "كنت تريد البحث عن الكلام والوجوه والأشياء في مكتبة فيديو",
            "السعر": "Docker مجاني؛ تطبيق ماك 199 دولارًا"
          },
          {
            "الأداة": "[Excire Foto](/ar/power-local-llm/excire-foto-review)",
            "اخترها إذا": "كنت تريد بحثًا بالذكاء الاصطناعي في مكتبات الصور على Windows أو Mac",
            "السعر": "شراء لمرة واحدة"
          },
          {
            "الأداة": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "اخترها إذا": "كنت تريد مكتبة صور وفيديو مستضافة ذاتيًا مع وسوم ذكاء اصطناعي محلية",
            "السعر": "نسخة مجانية؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Home-Gallery](/ar/power-local-llm/home-gallery-review)",
            "اخترها إذا": "كنت تريد معرض ويب مستضافًا ذاتيًا للصور والفيديو",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Orcah Studio هو نفسه Edit Mind؟",
            "a": "نعم. يذكر README أن Orcah Studio كان يُسمى سابقًا Edit Mind، ويعيد edit-mind.com التوجيه إلى orcah.app. ما زال المستودع وبعض أسماء الحزم يستخدمان الاسم القديم."
          },
          {
            "q": "هل Orcah Studio مجاني؟",
            "a": "نسخة Docker المستضافة ذاتيًا مجانية بترخيص AGPL-3.0. بحسب صفحة الأسعار، يكلف تطبيق ماك 199 دولارًا مرة واحدة (السعر المعتاد المعلن 249 دولارًا) مع سنة من التحديثات ثم 49 دولارًا سنويًا اختياريًا. وتصف الصفحة مبلغ 199 دولارًا بأنه سعر الجمعة السوداء والاثنين السيبراني الذي ذكرت أنه ينتهي في 5 ديسمبر، وكان ما يزال معروضًا في 22 ديسمبر."
          },
          {
            "q": "هل أستطيع استخدام Orcah Studio مع النماذج المحلية فقط؟",
            "a": "بحسب المشروع، نعم. يشغّل تطبيق ماك نماذجه على الجهاز، ويقدم إعداد Docker خيار Ollama محليًا. أما اختيار Gemini في نسخة Docker فيعني استخدام خدمة سحابية."
          },
          {
            "q": "على أي منصات يعمل Orcah Studio؟",
            "a": "يتطلب تطبيق ماك جهاز Mac بمعالج Apple Silicon ونظام macOS 14 أو أحدث. وتعمل نسخة Docker حيثما يعمل Docker. ونسختا سطح المكتب لـ Linux وWindows مدرجتان كطلب مسبق مع الشحن في 29 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Orcah Studio من لديهم مكتبات فيديو كبيرة ويريدون البحث بالكلام والوجوه والأشياء، مع نسخة Docker مجانية وتطبيق ماك أصلي مدفوع يعمل بحسب المشروع على الجهاز.",
          "التحفظات: يصف README المشروع بأنه غير جاهز بعد للإنتاج، ويتطلب تطبيق ماك ذاكرة 16 GB أو أكثر، وخيار Gemini في نسخة Docker خدمة سحابية، ولم تتحقق PromptQuorum من أي من ادعاءات الخصوصية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README والترخيص.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — الإصدار 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — أسعار تطبيق ماك والطلب المسبق.",
          "[Privacy](https://orcah.app/privacy) — السياسة المؤرخة في 15 أكتوبر 2026.",
          "[Terms](https://orcah.app/terms-and-conditions) — القانون الواجب التطبيق وجهة الاتصال.",
          "[Changelog](https://orcah.app/changelog) — إصدارات تطبيق ماك."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصور والفيديو والرؤية المحلية](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الصور والفيديو جنبًا إلى جنب.",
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
    "heroImage": "/images/orcah-studio-review-hero-ko.webp",
    "title": "Orcah Studio 리뷰(구 Edit Mind): Mac과 Docker용 로컬 영상 검색",
    "seoTitle": "Orcah Studio 리뷰: 로컬 영상 검색, Docker 판 AGPL-3.0",
    "intro": "Orcah Studio(구 Edit Mind)는 영상 라이브러리를 색인하고 자연어로 장면을 검색하게 해 줍니다. 유료 네이티브 Mac 앱과 AGPL-3.0 무료 셀프 호스팅 Docker 판이 있습니다. 이 리뷰는 판, 로컬 AI, 개인정보 한계를 다룹니다.",
    "metaDescription": "Orcah Studio(구 Edit Mind)는 영상 라이브러리를 자연어로 검색합니다. Mac 앱 $199, Docker 판은 AGPL-3.0 무료. 출처 확인, 직접 테스트 안 함.",
    "twitterDescription": "Orcah Studio 리뷰: 유료 Mac 앱과 무료 Docker 판을 갖춘 로컬 우선 영상 검색. 출처 확인, 직접 테스트 안 함.",
    "audience": "대규모 영상 라이브러리를 가진 편집자, 아카이브 담당자, 홈랩 사용자로, 말한 내용·얼굴·사물로 장면을 찾고 자신의 기기에서 무엇이 실행되는지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "orcah studio review",
    "targetKeywords": [
      "orcah studio 리뷰",
      "edit mind 영상 검색",
      "로컬 영상 색인",
      "셀프 호스팅 영상 지식 베이스",
      "orcah studio 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orcah Studio(구 Edit Mind)는 영상 라이브러리를 색인하고 자연어로 검색하게 해 줍니다.** Apple Silicon용 네이티브 Mac 앱으로 판매되며, AGPL-3.0의 무료 셀프 호스팅 Docker 판도 제공됩니다. 이 리뷰는 저장소, 웹사이트, 변경 내역을 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Orcah Studio는 내 영상을 내 기기에만 두나요?",
        "answer": "프로젝트에 따르면 그렇습니다. Mac 앱은 기기에서 색인과 검색을 하고 영상을 업로드하지 않습니다. Docker 판은 설치 시 로컬 Ollama 모델, Google Gemini API, AI 없음 중에서 고르며, Gemini는 클라우드 서비스입니다.",
        "bullets": [
          "Mac 앱은 1회 $199(정가 $249), Docker 판은 AGPL-3.0 무료.",
          "Mac 앱에는 Apple Silicon Mac, 16 GB 이상 메모리, macOS 14 이상이 필요합니다.",
          "확인한 최신 GitHub 릴리스: 0.40.1, 2026년 10월 25일 공개."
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
        "label": "Orcah Studio 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-orcah-studio"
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
            "text": "Orcah Studio는 내 영상 라이브러리를 색인하고 말한 내용, 보이는 장면, 들리는 소리로 장면을 검색하게 해 주며, 유료 Mac 앱과 무료 Docker 판이 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "영상 폴더를 지정하면 전사와 분석이 이루어지고 일상 언어로 검색할 수 있습니다. 색인과 검색은 내 기기에서 실행되며, 선택형 에이전트와 MCP 서버로 다른 도구가 라이브러리를 조회할 수 있습니다."
          }
        ],
        "items": [
          "Docker 판: AGPL-3.0, 무료, 셀프 호스팅. README는 활발히 개발 중이며 아직 프로덕션용이 아니라고 밝힙니다.",
          "Mac 앱: 1회 $199(정가 $249), 1년 업데이트 포함, 이후 연 $49(선택). Mac 2대에서 활성화할 수 있습니다.",
          "Linux와 Windows 데스크톱 판은 NVIDIA GPU를 갖춘 PC용으로 $149 사전 주문이며 2026년 12월 29일 출시로 표시되어 있습니다.",
          "프로젝트에 따르면 모델을 내려받은 뒤에는 Mac에서 색인, 검색, 에이전트의 언어 모델이 기기에서 실행됩니다.",
          "확인한 최신 GitHub 릴리스: 0.40.1, 2026년 10월 25일 공개."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Orcah Studio 받기",
        "content": [
          "**웹사이트에서 Mac 앱을 구매하거나 GitHub에서 무료 Docker 판을 설치합니다.** README에는 영상 폴더와 로컬 Ollama 모델, Gemini, AI 없음 중 무엇을 쓸지 묻는 한 줄 설치 스크립트가 있으며 Docker Desktop이 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[orcah.app](https://orcah.app)"
          },
          {
            "항목": "가격",
            "링크": "[Orcah Studio pricing](https://orcah.app/pricing)"
          },
          {
            "항목": "소스 코드(Docker 판)",
            "링크": "[Orcah Studio on GitHub](https://github.com/IliasHad/orcah-studio)"
          },
          {
            "항목": "릴리스",
            "링크": "[Releases](https://github.com/IliasHad/orcah-studio/releases)"
          },
          {
            "항목": "변경 내역(Mac 앱)",
            "링크": "[Changelog](https://orcah.app/changelog)"
          },
          {
            "항목": "MCP 서버 페이지",
            "링크": "[MCP server](https://orcah.app/mcp)"
          }
        ],
        "note": "Mac 앱은 Docker 판과 별개의 제품으로, Docker 없이 실행되며 웹사이트에 따르면 클립을 Final Cut Pro, DaVinci Resolve, Premiere Pro로 보냅니다. 프로젝트는 Docker 판을 계속 지원하겠다고 밝힙니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Orcah Studio"
        ],
        "rows": [
          {
            "항목": "버전",
            "Orcah Studio": "0.40.1(GitHub 릴리스), Mac 앱 0.2.9"
          },
          {
            "항목": "공개일",
            "Orcah Studio": "2026년 10월 25일(Mac 앱 2026년 11월 2일)"
          },
          {
            "항목": "main 마지막 커밋",
            "Orcah Studio": "2026년 11월 18일"
          },
          {
            "항목": "라이선스",
            "Orcah Studio": "AGPL-3.0(Docker 판), Mac 앱은 유료 라이선스"
          },
          {
            "항목": "플랫폼",
            "Orcah Studio": "macOS 14+(Apple Silicon), Mac·Linux·Windows의 Docker"
          },
          {
            "항목": "가격",
            "Orcah Studio": "Docker 판 무료, Mac 앱 1회 $199(정가 $249)"
          },
          {
            "항목": "개발 기술",
            "Orcah Studio": "TypeScript, Python, ChromaDB, PostgreSQL"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-orcah-studio",
        "title": "Orcah Studio가 하는 일",
        "content": [
          "**Orcah Studio는 영상 폴더를 검색 가능한 지식 베이스로 바꿉니다.** README에 따르면 음성을 전사하고, 얼굴·사물·화면 속 글자를 인식하고, 장면을 분석하며, 멀티 모델 임베딩을 벡터 DB인 ChromaDB에 저장합니다.",
          "말한 내용, 인물, 사물, 색, 소리로 검색하면 파일이 아니라 해당 장면으로 이동합니다. 웹사이트는 화자별 전사, 얼굴 라벨링, 영상·오디오 매치, AI 영상 에이전트를 소개합니다.",
          "Mac 앱은 클립을 Final Cut Pro, DaVinci Resolve, Adobe Premiere Pro로 보냅니다. MCP 서버 페이지에는 20개 이상의 도구가 나와 있어 Claude, Claude Code, Cursor, ChatGPT Codex 같은 클라이언트가 색인된 라이브러리를 조회할 수 있습니다."
        ]
      },
      "details": {
        "id": "local-ai-and-limits",
        "title": "로컬 AI와 한계",
        "content": [
          "**Mac 앱은 모델을 기기에서 실행하고, Docker 판에서는 로컬 Ollama와 클라우드 Gemini API 중에서 고를 수 있습니다.** 웹사이트에 따르면 모델은 한 번 내려받고 약 20 GB의 여유 공간이 필요하며 이후에는 오프라인으로 동작합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "Mac 앱의 AI",
            "프로젝트 설명": "색인, 검색, 에이전트의 언어 모델이 Mac에서 실행되며 모델을 내려받은 뒤에는 오프라인",
            "한계": "메모리 16 GB 이상, 8 GB와 Intel Mac은 미지원"
          },
          {
            "항목": "Docker 판의 AI",
            "프로젝트 설명": "설치 시 로컬 Ollama(README 예: qwen2.5:7b-instruct), Gemini API, AI 없음 중 선택",
            "한계": "Gemini는 클라우드 서비스"
          },
          {
            "항목": "메모리 구간",
            "프로젝트 설명": "16 GB: 짧은 캡션을 갖춘 전체 검색, 32 GB 이상: 장면 전체 설명",
            "한계": "색인 깊이는 RAM에 따라 달라짐"
          },
          {
            "항목": "프로젝트 상태",
            "프로젝트 설명": "README: 활발히 개발 중, 아직 프로덕션용 아님",
            "한계": "미완성 기능이 있을 수 있음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Orcah Studio는 영상이 Mac 밖으로 나가지 않는다고 밝히며, PromptQuorum은 이를 검증하지 않았습니다.** 2026년 10월 15일자 개인정보 처리방침을 2026년 12월 22일에 읽었고, 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "방침에 따르면 색인, 전사, 얼굴 감지, 임베딩, 검색은 로컬에서 실행되고 영상은 업로드되지 않으며 모델을 내려받은 뒤에는 네트워크가 필요하지 않습니다.",
          "방침에 따르면 앱은 기본적으로 아무것도 수집하지 않으며, 원격 측정은 동의하지 않는 한 꺼져 있고 익명의 사용 및 진단 데이터로 한정됩니다.",
          "웹사이트는 EU, 영국, 스위스에서는 동의를 받아 Google Analytics 4와 Twitter/X, Reddit 광고 픽셀을 사용하며, 그 밖의 지역에서는 방문을 허락으로 간주한다고 방침에 적혀 있습니다.",
          "Docker 판에서 Gemini를 선택할 때 Gemini API로 어떤 데이터가 전송되는지는 확인한 페이지에 나와 있지 않습니다.",
          "얼굴 감지와 군집화는 생체 정보를 처리합니다. 영상에 다른 사람이 나온다면 데이터 보호 규정이 적용될 수 있습니다.",
          "약관은 모로코 법을 준거법으로 하며 분쟁은 라바트 법원이 다룹니다. 다만 강행적인 소비자법으로 본인 국가의 법원을 이용할 수 있는 경우는 예외입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Orcah Studio와 대안 비교",
        "content": [
          "디렉터리에는 다음 사진·영상 라이브러리 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Orcah Studio",
            "이럴 때 선택": "영상 라이브러리에서 말한 내용, 얼굴, 사물을 검색하고 싶을 때",
            "가격": "Docker 판 무료, Mac 앱 $199"
          },
          {
            "도구": "[Excire Foto](/ko/power-local-llm/excire-foto-review)",
            "이럴 때 선택": "Windows나 Mac에서 사진 라이브러리를 AI로 검색하고 싶을 때",
            "가격": "1회 구매"
          },
          {
            "도구": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "이럴 때 선택": "로컬 AI 라벨이 있는 셀프 호스팅 사진·영상 라이브러리를 원할 때",
            "가격": "무료 판, 유료 요금제"
          },
          {
            "도구": "[Home-Gallery](/ko/power-local-llm/home-gallery-review)",
            "이럴 때 선택": "셀프 호스팅 사진·영상 웹 갤러리를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Orcah Studio는 Edit Mind와 같은 것인가요?",
            "a": "네. README에 따르면 Orcah Studio는 예전에 Edit Mind라고 불렸고, edit-mind.com은 orcah.app으로 리디렉션됩니다. 저장소와 일부 패키지 이름에는 아직 예전 이름이 남아 있습니다."
          },
          {
            "q": "Orcah Studio는 무료인가요?",
            "a": "셀프 호스팅 Docker 판은 AGPL-3.0으로 무료입니다. 가격 페이지에 따르면 Mac 앱은 1회 $199(표시된 정가 $249)이며 1년 업데이트가 포함되고 이후 연 $49(선택)입니다. 해당 페이지는 $199를 블랙프라이데이·사이버먼데이 가격으로 표시하며 12월 5일에 종료된다고 적었지만, 12월 22일에도 계속 표시되었습니다."
          },
          {
            "q": "로컬 모델만으로 Orcah Studio를 쓸 수 있나요?",
            "a": "프로젝트에 따르면 가능합니다. Mac 앱은 모델을 기기에서 실행하고, Docker 설치에는 로컬 Ollama 옵션이 있습니다. Docker 판에서 Gemini를 고르면 클라우드 서비스를 사용합니다."
          },
          {
            "q": "Orcah Studio는 어떤 플랫폼에서 실행되나요?",
            "a": "Mac 앱에는 macOS 14 이상의 Apple Silicon Mac이 필요합니다. Docker 판은 Docker가 실행되는 곳이면 어디서든 동작합니다. Linux와 Windows 데스크톱 판은 2026년 12월 29일 출시 예정인 사전 주문으로 표시되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Orcah Studio는 대규모 영상 라이브러리를 음성, 얼굴, 사물로 검색하려는 사람에게 맞으며, 무료 Docker 판과 프로젝트에 따르면 기기에서 실행되는 유료 네이티브 Mac 앱을 제공합니다.",
          "유의할 점: README는 아직 프로덕션용이 아니라고 밝히고, Mac 앱은 16 GB 이상의 메모리가 필요하며, Docker 판의 Gemini 옵션은 클라우드 서비스이고, PromptQuorum은 개인정보 관련 주장을 하나도 검증하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/IliasHad/orcah-studio) — README와 라이선스.",
          "[Releases](https://github.com/IliasHad/orcah-studio/releases) — 릴리스 0.40.1.",
          "[Pricing](https://orcah.app/pricing) — Mac 앱과 사전 주문 가격.",
          "[Privacy](https://orcah.app/privacy) — 2026년 10월 15일자 방침.",
          "[Terms](https://orcah.app/terms-and-conditions) — 준거법과 연락처.",
          "[Changelog](https://orcah.app/changelog) — Mac 앱 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 이미지·영상·비전 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지와 영상 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
