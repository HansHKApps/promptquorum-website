// Photonix Review: self-hosted photo manager with on-server ML classifiers and optional CLIP search
// Slug: photonix-review
// Facts read 2026-12-22 from photonix.org (home, docs installing and configuration, privacy policy, models.json), the GitHub repo and API (photonixapp/photonix: AGPL-3.0,
// README, docker-compose example, commit log) and Docker Hub tags. Not hands-on tested, no network capture. Not an LLM app (classifiers + CLIP).
// Stale-project warning is OFF (master updated 2026-12-21); last TAGGED release is v0.24.0 from 2021-11-18 and the review says so.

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
    "heroImage": "/images/photonix-review-hero-en.webp",
    "title": "Photonix Review: Self-Hosted Photo Manager with Local AI",
    "seoTitle": "Photonix Review: Self-Hosted Photo Manager With Local AI",
    "intro": "Photonix is an open-source photo manager you run on your own server. Its classifiers for faces, objects, style, colour and location, and an optional CLIP search model, run on that server. This review covers installation, memory needs, the unusual release state and what to compare.",
    "metaDescription": "Photonix is an AGPL-3.0 photo manager for Docker Compose; face, object and CLIP search models run on your server. Last tagged release: 2021.",
    "twitterDescription": "Photonix review: a self-hosted photo manager with local AI tagging and search. Sources checked, not hands-on tested.",
    "audience": "Self-hosters and homelab users who want to tag and search their photo collection without a cloud service and can run Docker Compose.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "photonix review",
      "photonix docker",
      "self hosted photo manager",
      "local ai photo tagging",
      "open source google photos alternative"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix is a self-hosted photo manager whose machine-learning classifiers run on your own server.** It installs with Docker Compose, and the mobile app links on its website did not work when checked. The last tagged release dates from 2021, while the code on GitHub is still updated. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Photonix analyse photos locally?",
        "answer": "Yes, according to the project: object detection runs entirely within Photonix so no images are shared externally, and semantic search uses a local CLIP model.",
        "bullets": [
          "AGPL-3.0 and free; no paid tier was found.",
          "Runs with Docker Compose on x86 and ARM, including Raspberry Pi; memory needs range from about 1 GB to more than 6 GB.",
          "The last tagged release is v0.24.0 from 2021; the main branch has commits from 21 December 2026."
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
        "label": "Get Photonix",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-photonix"
      },
      {
        "label": "Local AI and Memory",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix is an open-source photo manager that organises, tags and searches a photo library on your own server."
          },
          {
            "type": "plain-terms",
            "text": "You point it at a folder of photos, and it adds tags, faces and search on the machine that runs it."
          }
        ],
        "items": [
          "Classifiers cover faces, objects, style, colour, location and calendar events; semantic search uses a CLIP model.",
          "Installs with Docker Compose; the first admin user and library are created in the browser.",
          "Memory needs run from about 1 GB with no classifiers to more than 6 GB with the default layout, per the docs.",
          "The last tagged release, v0.24.0, dates from 18 November 2021; the README says the project is not feature complete for 1.0.",
          "The store links on the website did not resolve on 22 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Photonix",
        "content": [
          "**Install Docker and Docker Compose, download the example compose file, create a `data/photos` folder, run `docker compose up -d` and open `http://localhost:8888`.** A first-run guide in the browser creates the admin user and your first library."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[photonix.org](https://photonix.org/)"
          },
          {
            "Item": "Source code",
            "Link": "[Photonix on GitHub](https://github.com/photonixapp/photonix)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Install guide](https://photonix.org/docs/installing/)"
          },
          {
            "Item": "Configuration",
            "Link": "[Configuration reference](https://photonix.org/docs/configuration/)"
          },
          {
            "Item": "Live demo",
            "Link": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Photonix privacy policy](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "A terminal and Docker are required; no installer or hosted option was listed on 22 December 2026. Extra users and libraries are added with command-line commands, according to the docs."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Photonix"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Photonix": "v0.24.0, released 18 November 2021"
          },
          {
            "Attribute": "Last updated",
            "Photonix": "21 December 2026 (main branch)"
          },
          {
            "Attribute": "License",
            "Photonix": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "Photonix": "Docker on Linux (x86, ARM), Raspberry Pi; any browser"
          },
          {
            "Attribute": "Hardware",
            "Photonix": "About 1 GB without classifiers; more than 6 GB by default"
          },
          {
            "Attribute": "Mobile apps",
            "Photonix": "Store links on the website did not work"
          },
          {
            "Attribute": "Price",
            "Photonix": "Free; donations via Patreon and GitHub Sponsors"
          },
          {
            "Attribute": "Company",
            "Photonix": "Epix Studios Limited, United Kingdom"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "What Photonix Does",
        "content": [
          "**Photonix organises a photo library on your own server and adds tags, faces and search without a cloud service.** You point it at a folder, it imports the photos, and background analysis adds tags for objects, faces, style, colour, location and calendar events, according to the documentation.",
          "Libraries can be private or shared between users. The project also describes tracking the RAW, JPEG and edited versions of the same photo as one item.",
          "Extra users and libraries are still added on the command line. The README says the project is in development and not feature complete for a version 1.0."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "Local AI Analysis and Memory",
        "content": [
          "**The analysis models run inside the Photonix containers, and the project says no images are shared externally.** Each analysis type can be switched on or off in the interface; newly imported photos stay queued while a type is off.",
          "Semantic search, which uses a CLIP model, is off by default because it needs the largest model download, about 340 MB per the docs. The docs also say a 2026 move to ONNX Runtime made analysis far cheaper than the earlier TensorFlow stack.",
          "If analysis competes with serving photos, it can move into a separate `photonix-ml` container, even on another machine. These are the docs' own RAM figures for 20-megapixel sample photos:"
        ],
        "columns": [
          "Setup",
          "Recommended RAM"
        ],
        "rows": [
          {
            "Setup": "No classifiers",
            "Recommended RAM": "1 GB"
          },
          {
            "Setup": "LOW_MEMORY=1, object detection off",
            "Recommended RAM": "4 GB"
          },
          {
            "Setup": "LOW_MEMORY=1, all classifiers on",
            "Recommended RAM": "5 GB or more (little headroom)"
          },
          {
            "Setup": "Default layout",
            "Recommended RAM": "More than 6 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, Photonix keeps your photos and library data on the machine that runs it, but the server downloads model files and map data from outside.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The privacy policy says account, metadata and app data stay in a database on your own installation, and that the client apps contain no trackers or advertising code.",
          "When the server downloads machine-learning models or map tiles, those requests can be logged by the project or by the third parties that host the files, according to the privacy policy. The model list is public in [models.json](https://photonix.org/models.json).",
          "The example compose file pulls `photonixapp/photonix:latest`, which Docker Hub shows as last pushed on 18 November 2021, while the `edge` tag dates from 21 December 2026. The docs describe newer features such as CLIP search; PromptQuorum did not check which build contains which feature.",
          "The example compose file uses `password` as the database password; change it if the database is reachable from outside your network."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix vs. Alternatives",
        "content": [
          "These photo libraries cover the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Photonix",
            "Pick it when": "You want a small open-source photo library with local tags and CLIP search and accept a pre-1.0 project",
            "Price": "Free"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You want iPhone and Android apps with automatic photo backup",
            "Price": "Free"
          },
          {
            "Tool": "[PhotoPrism](/power-local-llm/photoprism-review)",
            "Pick it when": "You want a photo manager with a free Community edition and optional paid memberships",
            "Price": "Free edition, paid memberships"
          },
          {
            "Tool": "[LibrePhotos](/power-local-llm/librephotos-review)",
            "Pick it when": "You want an MIT-licensed library with face recognition and search",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Photonix free?",
            "a": "Yes. It is open source under AGPL-3.0, and no paid tier was found. The project asks for support through Patreon and GitHub Sponsors."
          },
          {
            "q": "Does it need a GPU?",
            "a": "The pages PromptQuorum read give RAM figures but no GPU requirement, and the example Docker Compose file is described as working on x86 and ARM, including Raspberry Pi."
          },
          {
            "q": "Is there a mobile app?",
            "a": "The website links to an App Store and a Google Play listing, but both links returned an error page on 22 December 2026. Photonix is used in a browser."
          },
          {
            "q": "Is it still maintained?",
            "a": "The main branch received commits on 21 December 2026, and the `edge` Docker image was updated the same day. The last tagged release, v0.24.0, dates from 18 November 2021, and the README says the project is not feature complete for version 1.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Photonix suits self-hosters who want a free, open-source photo library with local tagging and CLIP search, and who are happy to follow a project that is still pre-1.0.",
          "The reservations: no tagged release since 2021 while the compose file pulls the 2021 `latest` image, mobile app links that did not work, extra users added on the command line, and memory needs above 6 GB with the default layout."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README, license and example compose file.",
          "[Photonix website](https://photonix.org/) — features and demo.",
          "[Install guide](https://photonix.org/docs/installing/) — setup and memory table.",
          "[Configuration](https://photonix.org/docs/configuration/) — analysis types and environment variables.",
          "[Privacy policy](https://photonix.org/privacy-policy/) — data handling and company details.",
          "[Docker Hub tags](https://hub.docker.com/r/photonixapp/photonix/tags) — image dates.",
          "[Releases](https://github.com/photonixapp/photonix/releases) — last tagged release."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immich Review](/power-local-llm/immich-review) — self-hosted photo backup with phone apps.",
          "[PhotoPrism Review](/power-local-llm/photoprism-review) — a photo manager with built-in AI.",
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
    "heroImage": "/images/photonix-review-hero-de.webp",
    "title": "Photonix Test: Selbst gehosteter Fotomanager mit lokaler KI",
    "seoTitle": "Photonix Test: Selbst gehosteter Fotomanager, lokale KI",
    "intro": "Photonix ist ein Open-Source-Fotomanager, den Sie auf dem eigenen Server betreiben. Die Klassifikatoren für Gesichter, Objekte, Stil, Farbe und Ort sowie ein optionales CLIP-Suchmodell laufen auf diesem Server. Dieser Test behandelt Installation, Speicherbedarf, den ungewöhnlichen Release-Stand und Alternativen.",
    "metaDescription": "Photonix ist ein AGPL-3.0-Fotomanager für Docker Compose: Modelle für Gesichter, Objekte und CLIP-Suche laufen auf Ihrem Server. Letztes Release: 2021.",
    "twitterDescription": "Photonix im Test: selbst gehosteter Fotomanager mit lokaler KI zum Taggen und Suchen. Quellen geprüft, nicht selbst getestet.",
    "audience": "Selbsthoster und Homelab-Nutzer, die ihre Fotosammlung ohne Cloud-Dienst verschlagworten und durchsuchen wollen und Docker Compose nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "photonix test",
      "photonix docker",
      "selbst gehosteter fotomanager",
      "lokale ki fotos taggen",
      "google fotos alternative open source"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix ist ein selbst gehosteter Fotomanager, dessen Machine-Learning-Klassifikatoren auf Ihrem eigenen Server laufen.** Die Installation erfolgt mit Docker Compose; die auf der Website verlinkten Mobile-Apps ließen sich bei der Prüfung nicht öffnen. Das letzte getaggte Release stammt von 2021, der Code auf GitHub wird aber weiter gepflegt. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Analysiert Photonix Fotos lokal?",
        "answer": "Ja, laut Projekt: Die Objekterkennung läuft vollständig innerhalb von Photonix, sodass keine Bilder extern geteilt werden, und die semantische Suche nutzt ein lokales CLIP-Modell.",
        "bullets": [
          "AGPL-3.0 und kostenlos; ein Bezahltarif wurde nicht gefunden.",
          "Läuft mit Docker Compose auf x86 und ARM, auch auf dem Raspberry Pi; der Speicherbedarf reicht von etwa 1 GB bis über 6 GB.",
          "Das letzte getaggte Release ist v0.24.0 von 2021; der Hauptzweig wurde am 21. Dezember 2026 aktualisiert."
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
        "label": "Photonix holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-photonix"
      },
      {
        "label": "Lokale KI und Speicher",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix ist ein Open-Source-Fotomanager, der eine Fotosammlung auf dem eigenen Server ordnet, verschlagwortet und durchsuchbar macht."
          },
          {
            "type": "plain-terms",
            "text": "Sie verweisen es auf einen Fotoordner, und es ergänzt Tags, Gesichter und Suche auf dem Rechner, auf dem es läuft."
          }
        ],
        "items": [
          "Klassifikatoren für Gesichter, Objekte, Stil, Farbe, Ort und Kalenderereignisse; die semantische Suche nutzt ein CLIP-Modell.",
          "Installation mit Docker Compose; den ersten Admin-Nutzer und die erste Bibliothek legen Sie im Browser an.",
          "Der Speicherbedarf reicht laut Doku von etwa 1 GB ohne Klassifikatoren bis über 6 GB im Standardlayout.",
          "Das letzte getaggte Release v0.24.0 stammt vom 18. November 2021; laut README ist das Projekt für 1.0 noch nicht funktionsvollständig.",
          "Die Store-Links auf der Website funktionierten bei der Prüfung am 22. Dezember 2026 nicht."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Photonix herunterladen",
        "content": [
          "**Installieren Sie Docker und Docker Compose, laden Sie die Beispiel-Compose-Datei herunter, legen Sie einen Ordner `data/photos` an, führen Sie `docker compose up -d` aus und öffnen Sie `http://localhost:8888`.** Ein Einrichtungsassistent im Browser legt den Admin-Nutzer und Ihre erste Bibliothek an."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[photonix.org](https://photonix.org/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Photonix auf GitHub](https://github.com/photonixapp/photonix)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Installationsanleitung](https://photonix.org/docs/installing/)"
          },
          {
            "Angebot": "Konfiguration",
            "Link": "[Konfigurationsreferenz](https://photonix.org/docs/configuration/)"
          },
          {
            "Angebot": "Live-Demo",
            "Link": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Photonix](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "Terminal und Docker sind nötig; am 22. Dezember 2026 war weder ein Installer noch ein gehostetes Angebot aufgeführt. Weitere Nutzer und Bibliotheken legt man laut Doku per Kommandozeile an."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Photonix"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Photonix": "v0.24.0, veröffentlicht am 18. November 2021"
          },
          {
            "Merkmal": "Letztes Update",
            "Photonix": "21. Dezember 2026 (Hauptzweig)"
          },
          {
            "Merkmal": "Lizenz",
            "Photonix": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "Photonix": "Docker unter Linux (x86, ARM), Raspberry Pi; jeder Browser"
          },
          {
            "Merkmal": "Hardware",
            "Photonix": "Etwa 1 GB ohne Klassifikatoren; standardmäßig über 6 GB"
          },
          {
            "Merkmal": "Mobile Apps",
            "Photonix": "Store-Links auf der Website funktionierten nicht"
          },
          {
            "Merkmal": "Preis",
            "Photonix": "Kostenlos; Spenden über Patreon und GitHub Sponsors"
          },
          {
            "Merkmal": "Firma",
            "Photonix": "Epix Studios Limited, Vereinigtes Königreich"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "Was Photonix macht",
        "content": [
          "**Photonix ordnet eine Fotosammlung auf dem eigenen Server und ergänzt Tags, Gesichter und Suche ohne Cloud-Dienst.** Sie verweisen es auf einen Ordner, es importiert die Fotos, und eine Analyse im Hintergrund ergänzt laut Dokumentation Tags für Objekte, Gesichter, Stil, Farbe, Ort und Kalenderereignisse.",
          "Bibliotheken können privat oder zwischen Nutzern geteilt sein. Das Projekt beschreibt außerdem, dass RAW-, JPEG- und bearbeitete Versionen desselben Fotos als ein Eintrag verfolgt werden.",
          "Weitere Nutzer und Bibliotheken legt man weiterhin per Kommandozeile an. Laut README ist das Projekt in Entwicklung und für eine Version 1.0 noch nicht funktionsvollständig."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "Lokale KI-Analyse und Speicherbedarf",
        "content": [
          "**Die Analysemodelle laufen innerhalb der Photonix-Container, und laut Projekt werden keine Bilder extern geteilt.** Jede Analyseart lässt sich in der Oberfläche ein- oder ausschalten; neu importierte Fotos bleiben in der Warteschlange, solange eine Art aus ist.",
          "Die semantische Suche mit einem CLIP-Modell ist standardmäßig aus, weil sie den größten Modell-Download braucht, laut Doku etwa 340 MB. Außerdem heißt es in der Doku, ein Wechsel auf ONNX Runtime im Jahr 2026 habe die Analyse gegenüber dem früheren TensorFlow-Stack stark verbilligt.",
          "Konkurriert die Analyse mit dem Ausliefern der Fotos, kann sie in einen eigenen `photonix-ml`-Container ziehen, sogar auf einen anderen Rechner. Das sind die RAM-Angaben der Doku für 20-Megapixel-Beispielfotos:"
        ],
        "columns": [
          "Aufbau",
          "Empfohlener RAM"
        ],
        "rows": [
          {
            "Aufbau": "Keine Klassifikatoren",
            "Empfohlener RAM": "1 GB"
          },
          {
            "Aufbau": "LOW_MEMORY=1, Objekterkennung aus",
            "Empfohlener RAM": "4 GB"
          },
          {
            "Aufbau": "LOW_MEMORY=1, alle Klassifikatoren an",
            "Empfohlener RAM": "5 GB oder mehr (wenig Reserve)"
          },
          {
            "Aufbau": "Standardlayout",
            "Empfohlener RAM": "Mehr als 6 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Ihre Fotos und Bibliotheksdaten auf dem Rechner, auf dem Photonix läuft, doch der Server lädt Modelldateien und Kartendaten von außen.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Die Datenschutzerklärung sagt, dass Konto-, Metadaten und App-Daten in einer Datenbank auf Ihrer eigenen Installation bleiben und die Client-Apps weder Tracker noch Werbecode enthalten.",
          "Lädt der Server Machine-Learning-Modelle oder Kartenkacheln herunter, können diese Anfragen laut Datenschutzerklärung vom Projekt oder von den Dritten protokolliert werden, die die Dateien bereitstellen. Die Modellliste ist öffentlich in [models.json](https://photonix.org/models.json).",
          "Die Beispiel-Compose-Datei zieht `photonixapp/photonix:latest`, das laut Docker Hub zuletzt am 18. November 2021 gepusht wurde, während der Tag `edge` am 21. Dezember 2026 aktualisiert wurde. Die Doku beschreibt neuere Funktionen wie die CLIP-Suche; PromptQuorum hat nicht geprüft, welcher Build welche Funktion enthält.",
          "Die Beispiel-Compose-Datei nutzt `password` als Datenbankpasswort; ändern Sie es, wenn die Datenbank von außerhalb Ihres Netzwerks erreichbar ist."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix im Vergleich mit Alternativen",
        "content": [
          "Diese Fotobibliotheken decken dasselbe Feld ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Photonix",
            "Sinnvoll, wenn": "Sie wollen eine kleine Open-Source-Fotobibliothek mit lokalen Tags und CLIP-Suche und akzeptieren ein Projekt vor 1.0",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Immich](/de/power-local-llm/immich-review)",
            "Sinnvoll, wenn": "Sie wollen iPhone- und Android-Apps mit automatischer Fotosicherung",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[PhotoPrism](/de/power-local-llm/photoprism-review)",
            "Sinnvoll, wenn": "Sie wollen einen Fotomanager mit kostenloser Community-Edition und optionalen bezahlten Mitgliedschaften",
            "Preis": "Gratis-Edition, bezahlte Mitgliedschaften"
          },
          {
            "Werkzeug": "[LibrePhotos](/de/power-local-llm/librephotos-review)",
            "Sinnvoll, wenn": "Sie wollen eine MIT-lizenzierte Bibliothek mit Gesichtserkennung und Suche",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Photonix kostenlos?",
            "a": "Ja. Es ist Open Source unter AGPL-3.0, und ein Bezahltarif wurde nicht gefunden. Das Projekt bittet um Unterstützung über Patreon und GitHub Sponsors."
          },
          {
            "q": "Braucht es eine GPU?",
            "a": "Die von PromptQuorum gelesenen Seiten nennen RAM-Werte, aber keine GPU-Anforderung, und die Beispiel-Compose-Datei läuft laut Beschreibung auf x86 und ARM, auch auf dem Raspberry Pi."
          },
          {
            "q": "Gibt es eine mobile App?",
            "a": "Die Website verlinkt einen App-Store- und einen Google-Play-Eintrag, doch beide Links lieferten am 22. Dezember 2026 eine Fehlerseite. Photonix nutzt man im Browser."
          },
          {
            "q": "Wird es noch gepflegt?",
            "a": "Der Hauptzweig erhielt am 21. Dezember 2026 Commits, und das Docker-Image `edge` wurde am selben Tag aktualisiert. Das letzte getaggte Release v0.24.0 stammt vom 18. November 2021, und laut README ist das Projekt für Version 1.0 noch nicht funktionsvollständig."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Photonix passt zu Selbsthostern, die eine kostenlose Open-Source-Fotobibliothek mit lokalem Tagging und CLIP-Suche wollen und ein Projekt vor 1.0 mitverfolgen mögen.",
          "Die Vorbehalte: Seit 2021 gibt es kein getaggtes Release, während die Compose-Datei das `latest`-Image von 2021 zieht, die Mobile-App-Links funktionierten nicht, weitere Nutzer legt man per Kommandozeile an, und im Standardlayout braucht es über 6 GB RAM."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README, Lizenz und Beispiel-Compose-Datei.",
          "[Photonix-Website](https://photonix.org/) — Funktionen und Demo.",
          "[Installationsanleitung](https://photonix.org/docs/installing/) — Einrichtung und RAM-Tabelle.",
          "[Konfiguration](https://photonix.org/docs/configuration/) — Analysearten und Umgebungsvariablen.",
          "[Datenschutzerklärung](https://photonix.org/privacy-policy/) — Datenverarbeitung und Firmenangaben.",
          "[Docker-Hub-Tags](https://hub.docker.com/r/photonixapp/photonix/tags) — Image-Daten.",
          "[Releases](https://github.com/photonixapp/photonix/releases) — letztes getaggtes Release."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Immich Test](/de/power-local-llm/immich-review) — selbst gehostete Fotosicherung mit Handy-Apps.",
          "[PhotoPrism Test](/de/power-local-llm/photoprism-review) — ein Fotomanager mit eingebauter KI.",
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
    "heroImage": "/images/photonix-review-hero-es.webp",
    "title": "Reseña de Photonix: gestor de fotos autoalojado con IA local",
    "seoTitle": "Reseña de Photonix: fotos autoalojadas con IA local",
    "intro": "Photonix es un gestor de fotos de código abierto que ejecutas en tu propio servidor. Sus clasificadores de caras, objetos, estilo, color y lugar, y un modelo de búsqueda CLIP opcional, se ejecutan en ese servidor. Esta reseña cubre la instalación, la memoria necesaria, el estado poco habitual de sus versiones y con qué compararlo.",
    "metaDescription": "Photonix es un gestor de fotos AGPL-3.0 para Docker Compose: modelos de caras, objetos y búsqueda CLIP en tu servidor. Última versión etiquetada: 2021.",
    "twitterDescription": "Reseña de Photonix: gestor de fotos autoalojado con etiquetado y búsqueda con IA local. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que se autoalojan y usuarios de homelab que quieren etiquetar y buscar su colección de fotos sin un servicio en la nube y pueden usar Docker Compose.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "reseña photonix",
      "photonix docker",
      "gestor de fotos autoalojado",
      "etiquetar fotos con ia local",
      "alternativa open source a google fotos"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix es un gestor de fotos autoalojado cuyos clasificadores de aprendizaje automático se ejecutan en tu propio servidor.** Se instala con Docker Compose, y los enlaces a las apps móviles de su web no funcionaban al comprobarlos. La última versión etiquetada es de 2021, aunque el código en GitHub sigue actualizándose. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Photonix analiza las fotos en local?",
        "answer": "Sí, según el proyecto: la detección de objetos se ejecuta por completo dentro de Photonix, de modo que no se comparten imágenes con el exterior, y la búsqueda semántica usa un modelo CLIP local.",
        "bullets": [
          "AGPL-3.0 y gratuito; no se encontró ningún plan de pago.",
          "Funciona con Docker Compose en x86 y ARM, incluida Raspberry Pi; la memoria necesaria va de unos 1 GB a más de 6 GB.",
          "La última versión etiquetada es la v0.24.0 de 2021; la rama principal se actualizó el 21 de diciembre de 2026."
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
        "label": "Obtener Photonix",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-photonix"
      },
      {
        "label": "IA local y memoria",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix es un gestor de fotos de código abierto que organiza, etiqueta y permite buscar una colección de fotos en tu propio servidor."
          },
          {
            "type": "plain-terms",
            "text": "Le indicas una carpeta de fotos y añade etiquetas, caras y búsqueda en el equipo que lo ejecuta."
          }
        ],
        "items": [
          "Los clasificadores cubren caras, objetos, estilo, color, lugar y eventos del calendario; la búsqueda semántica usa un modelo CLIP.",
          "Se instala con Docker Compose; el primer usuario administrador y la biblioteca se crean en el navegador.",
          "Según la documentación, la memoria necesaria va de unos 1 GB sin clasificadores a más de 6 GB con la configuración por defecto.",
          "La última versión etiquetada, la v0.24.0, es del 18 de noviembre de 2021; el README dice que el proyecto aún no está completo para la 1.0.",
          "Los enlaces a las tiendas de la web no funcionaban al comprobarlos el 22 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Photonix",
        "content": [
          "**Instala Docker y Docker Compose, descarga el archivo compose de ejemplo, crea una carpeta `data/photos`, ejecuta `docker compose up -d` y abre `http://localhost:8888`.** Una guía de primer uso en el navegador crea el usuario administrador y tu primera biblioteca."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[photonix.org](https://photonix.org/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Photonix en GitHub](https://github.com/photonixapp/photonix)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Guía de instalación](https://photonix.org/docs/installing/)"
          },
          {
            "Elemento": "Configuración",
            "Enlace": "[Referencia de configuración](https://photonix.org/docs/configuration/)"
          },
          {
            "Elemento": "Demo en vivo",
            "Enlace": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Photonix](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "Hacen falta un terminal y Docker; el 22 de diciembre de 2026 no figuraba ningún instalador ni opción alojada. Los usuarios y bibliotecas adicionales se añaden por línea de comandos, según la documentación."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Photonix"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Photonix": "v0.24.0, publicada el 18 de noviembre de 2021"
          },
          {
            "Atributo": "Última actualización",
            "Photonix": "21 de diciembre de 2026 (rama principal)"
          },
          {
            "Atributo": "Licencia",
            "Photonix": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Photonix": "Docker en Linux (x86, ARM), Raspberry Pi; cualquier navegador"
          },
          {
            "Atributo": "Hardware",
            "Photonix": "Unos 1 GB sin clasificadores; más de 6 GB por defecto"
          },
          {
            "Atributo": "Apps móviles",
            "Photonix": "Los enlaces a las tiendas de la web no funcionaban"
          },
          {
            "Atributo": "Precio",
            "Photonix": "Gratis; donaciones por Patreon y GitHub Sponsors"
          },
          {
            "Atributo": "Empresa",
            "Photonix": "Epix Studios Limited, Reino Unido"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "Qué hace Photonix",
        "content": [
          "**Photonix organiza una colección de fotos en tu propio servidor y añade etiquetas, caras y búsqueda sin un servicio en la nube.** Le indicas una carpeta, importa las fotos y un análisis en segundo plano añade etiquetas de objetos, caras, estilo, color, lugar y eventos del calendario, según la documentación.",
          "Las bibliotecas pueden ser privadas o compartirse entre usuarios. El proyecto también describe que sigue como un solo elemento las versiones RAW, JPEG y editadas de la misma foto.",
          "Los usuarios y bibliotecas adicionales se siguen añadiendo por línea de comandos. El README dice que el proyecto está en desarrollo y aún no está completo para una versión 1.0."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "Análisis con IA local y memoria",
        "content": [
          "**Los modelos de análisis se ejecutan dentro de los contenedores de Photonix, y el proyecto dice que no se comparten imágenes con el exterior.** Cada tipo de análisis se puede activar o desactivar en la interfaz; las fotos recién importadas quedan en cola mientras un tipo está desactivado.",
          "La búsqueda semántica, que usa un modelo CLIP, viene desactivada por defecto porque requiere la descarga de modelo más grande, unos 340 MB según la documentación. La documentación también afirma que el cambio a ONNX Runtime en 2026 abarató mucho el análisis frente a la antigua pila de TensorFlow.",
          "Si el análisis compite con el servicio de las fotos, puede pasar a un contenedor `photonix-ml` aparte, incluso en otro equipo. Estas son las cifras de RAM de la propia documentación con fotos de muestra de 20 megapíxeles:"
        ],
        "columns": [
          "Configuración",
          "RAM recomendada"
        ],
        "rows": [
          {
            "Configuración": "Sin clasificadores",
            "RAM recomendada": "1 GB"
          },
          {
            "Configuración": "LOW_MEMORY=1, sin detección de objetos",
            "RAM recomendada": "4 GB"
          },
          {
            "Configuración": "LOW_MEMORY=1, todos los clasificadores",
            "RAM recomendada": "5 GB o más (poco margen)"
          },
          {
            "Configuración": "Configuración por defecto",
            "RAM recomendada": "Más de 6 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, Photonix guarda tus fotos y los datos de la biblioteca en el equipo que lo ejecuta, pero el servidor descarga archivos de modelos y datos de mapas desde el exterior.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política de privacidad dice que los datos de cuenta, los metadatos y los datos de la app permanecen en una base de datos de tu propia instalación, y que las apps cliente no contienen rastreadores ni código publicitario.",
          "Cuando el servidor descarga modelos de aprendizaje automático o teselas de mapa, esas peticiones pueden ser registradas por el proyecto o por los terceros que alojan los archivos, según la política de privacidad. La lista de modelos es pública en [models.json](https://photonix.org/models.json).",
          "El archivo compose de ejemplo descarga `photonixapp/photonix:latest`, que Docker Hub muestra como subida por última vez el 18 de noviembre de 2021, mientras que la etiqueta `edge` se actualizó el 21 de diciembre de 2026. La documentación describe funciones más nuevas, como la búsqueda CLIP; PromptQuorum no comprobó qué compilación incluye cada función.",
          "El archivo compose de ejemplo usa `password` como contraseña de la base de datos; cámbiala si la base de datos es accesible desde fuera de tu red."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix frente a alternativas",
        "content": [
          "Estas fototecas cubren el mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Photonix",
            "Elígela si": "Quieres una fototeca pequeña de código abierto con etiquetas locales y búsqueda CLIP y aceptas un proyecto previo a la 1.0",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Quieres apps para iPhone y Android con copia de seguridad automática de fotos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PhotoPrism](/es/power-local-llm/photoprism-review)",
            "Elígela si": "Quieres un gestor de fotos con edición Community gratuita y membresías de pago opcionales",
            "Precio": "Edición gratuita, membresías de pago"
          },
          {
            "Herramienta": "[LibrePhotos](/es/power-local-llm/librephotos-review)",
            "Elígela si": "Quieres una fototeca con licencia MIT, reconocimiento facial y búsqueda",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Photonix es gratuito?",
            "a": "Sí. Es de código abierto bajo AGPL-3.0 y no se encontró ningún plan de pago. El proyecto pide apoyo a través de Patreon y GitHub Sponsors."
          },
          {
            "q": "¿Necesita GPU?",
            "a": "Las páginas que leyó PromptQuorum dan cifras de RAM pero ningún requisito de GPU, y se describe que el archivo Docker Compose de ejemplo funciona en x86 y ARM, incluida Raspberry Pi."
          },
          {
            "q": "¿Hay app móvil?",
            "a": "La web enlaza una ficha de App Store y otra de Google Play, pero ambos enlaces devolvieron una página de error el 22 de diciembre de 2026. Photonix se usa en el navegador."
          },
          {
            "q": "¿Sigue en mantenimiento?",
            "a": "La rama principal recibió commits el 21 de diciembre de 2026 y la imagen Docker `edge` se actualizó el mismo día. La última versión etiquetada, la v0.24.0, es del 18 de noviembre de 2021, y el README dice que el proyecto aún no está completo para la versión 1.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Photonix encaja con quienes se autoalojan y quieren una fototeca gratuita de código abierto con etiquetado local y búsqueda CLIP, y no les importa seguir un proyecto previo a la 1.0.",
          "Las reservas: ninguna versión etiquetada desde 2021 mientras el archivo compose descarga la imagen `latest` de 2021, enlaces a apps móviles que no funcionaban, usuarios adicionales por línea de comandos y más de 6 GB de memoria con la configuración por defecto."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README, licencia y archivo compose de ejemplo.",
          "[Sitio de Photonix](https://photonix.org/) — funciones y demo.",
          "[Guía de instalación](https://photonix.org/docs/installing/) — instalación y tabla de memoria.",
          "[Configuración](https://photonix.org/docs/configuration/) — tipos de análisis y variables de entorno.",
          "[Política de privacidad](https://photonix.org/privacy-policy/) — tratamiento de datos y datos de la empresa.",
          "[Etiquetas de Docker Hub](https://hub.docker.com/r/photonixapp/photonix/tags) — fechas de las imágenes.",
          "[Versiones](https://github.com/photonixapp/photonix/releases) — última versión etiquetada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immich](/es/power-local-llm/immich-review) — copia de fotos autoalojada con apps móviles.",
          "[Reseña de PhotoPrism](/es/power-local-llm/photoprism-review) — un gestor de fotos con IA integrada.",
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
    "heroImage": "/images/photonix-review-hero-fr.webp",
    "title": "Photonix : gestionnaire de photos auto-hébergé avec IA locale",
    "seoTitle": "Photonix : photos auto-hébergées avec IA locale, avis",
    "intro": "Photonix est un gestionnaire de photos open source que vous exécutez sur votre propre serveur. Ses classifieurs de visages, d’objets, de style, de couleur et de lieu, ainsi qu’un modèle de recherche CLIP optionnel, tournent sur ce serveur. Cet avis couvre l’installation, la mémoire requise, l’état inhabituel des versions et les alternatives.",
    "metaDescription": "Photonix est un gestionnaire de photos AGPL-3.0 pour Docker Compose : modèles de visages, d’objets et CLIP sur votre serveur. Dernière version : 2021.",
    "twitterDescription": "Avis sur Photonix : gestionnaire de photos auto-hébergé avec étiquetage et recherche par IA locale. Sources vérifiées, non testé.",
    "audience": "Auto-hébergeurs et utilisateurs de homelab qui veulent étiqueter et rechercher leur photothèque sans service cloud et savent utiliser Docker Compose.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "avis photonix",
      "photonix docker",
      "gestionnaire de photos auto-hébergé",
      "étiquetage photos ia locale",
      "alternative open source à google photos"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix est un gestionnaire de photos auto-hébergé dont les classifieurs d’apprentissage automatique tournent sur votre propre serveur.** Il s’installe avec Docker Compose, et les liens vers les applications mobiles de son site ne fonctionnaient pas lors de la vérification. La dernière version étiquetée date de 2021, alors que le code sur GitHub continue d’être mis à jour. Cet avis s’appuie sur le site, la documentation et le dépôt, pas sur des tests pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Photonix analyse-t-il les photos en local ?",
        "answer": "Oui, selon le projet : la détection d’objets s’exécute entièrement dans Photonix, sans partager d’images à l’extérieur, et la recherche sémantique utilise un modèle CLIP local.",
        "bullets": [
          "AGPL-3.0 et gratuit ; aucune offre payante trouvée.",
          "Fonctionne avec Docker Compose sur x86 et ARM, dont le Raspberry Pi ; la mémoire requise va d’environ 1 Go à plus de 6 Go.",
          "La dernière version étiquetée est la v0.24.0 de 2021 ; la branche principale a été mise à jour le 21 décembre 2026."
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
        "label": "Obtenir Photonix",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-photonix"
      },
      {
        "label": "IA locale et mémoire",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix est un gestionnaire de photos open source qui organise, étiquette et rend consultable une photothèque sur votre propre serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui indiquez un dossier de photos, et il ajoute étiquettes, visages et recherche sur la machine qui l’exécute."
          }
        ],
        "items": [
          "Les classifieurs couvrent visages, objets, style, couleur, lieu et événements du calendrier ; la recherche sémantique utilise un modèle CLIP.",
          "S’installe avec Docker Compose ; le premier utilisateur administrateur et la bibliothèque se créent dans le navigateur.",
          "Selon la documentation, la mémoire requise va d’environ 1 Go sans classifieurs à plus de 6 Go avec la configuration par défaut.",
          "La dernière version étiquetée, la v0.24.0, date du 18 novembre 2021 ; le README indique que le projet n’est pas complet pour la 1.0.",
          "Les liens vers les magasins d’applications du site ne fonctionnaient pas lors de la vérification du 22 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Photonix",
        "content": [
          "**Installez Docker et Docker Compose, téléchargez le fichier compose d’exemple, créez un dossier `data/photos`, lancez `docker compose up -d` puis ouvrez `http://localhost:8888`.** Un assistant de premier démarrage dans le navigateur crée l’utilisateur administrateur et votre première bibliothèque."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[photonix.org](https://photonix.org/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Photonix sur GitHub](https://github.com/photonixapp/photonix)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Guide d’installation](https://photonix.org/docs/installing/)"
          },
          {
            "Élément": "Configuration",
            "Lien": "[Référence de configuration](https://photonix.org/docs/configuration/)"
          },
          {
            "Élément": "Démo en ligne",
            "Lien": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Photonix](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "Un terminal et Docker sont nécessaires ; aucun installeur ni offre hébergée n’était indiqué le 22 décembre 2026. Les utilisateurs et bibliothèques supplémentaires s’ajoutent en ligne de commande, selon la documentation."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Photonix"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Photonix": "v0.24.0, publiée le 18 novembre 2021"
          },
          {
            "Critère": "Dernière mise à jour",
            "Photonix": "21 décembre 2026 (branche principale)"
          },
          {
            "Critère": "Licence",
            "Photonix": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "Photonix": "Docker sous Linux (x86, ARM), Raspberry Pi ; tout navigateur"
          },
          {
            "Critère": "Matériel",
            "Photonix": "Environ 1 Go sans classifieurs ; plus de 6 Go par défaut"
          },
          {
            "Critère": "Applications mobiles",
            "Photonix": "Les liens vers les magasins du site ne fonctionnaient pas"
          },
          {
            "Critère": "Prix",
            "Photonix": "Gratuit ; dons via Patreon et GitHub Sponsors"
          },
          {
            "Critère": "Société",
            "Photonix": "Epix Studios Limited, Royaume-Uni"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "Ce que fait Photonix",
        "content": [
          "**Photonix organise une photothèque sur votre propre serveur et ajoute étiquettes, visages et recherche sans service cloud.** Vous lui indiquez un dossier, il importe les photos, et une analyse en arrière-plan ajoute des étiquettes pour les objets, visages, style, couleur, lieu et événements du calendrier, selon la documentation.",
          "Les bibliothèques peuvent être privées ou partagées entre utilisateurs. Le projet décrit aussi le suivi des versions RAW, JPEG et retouchées d’une même photo comme un seul élément.",
          "Les utilisateurs et bibliothèques supplémentaires s’ajoutent toujours en ligne de commande. Le README indique que le projet est en développement et pas encore complet pour une version 1.0."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "Analyse par IA locale et mémoire",
        "content": [
          "**Les modèles d’analyse tournent dans les conteneurs de Photonix, et le projet affirme qu’aucune image n’est partagée à l’extérieur.** Chaque type d’analyse peut être activé ou désactivé dans l’interface ; les photos importées restent en file d’attente tant qu’un type est désactivé.",
          "La recherche sémantique, qui utilise un modèle CLIP, est désactivée par défaut car elle exige le plus gros téléchargement de modèle, environ 340 Mo selon la documentation. La documentation indique aussi que le passage à ONNX Runtime en 2026 a rendu l’analyse bien moins coûteuse que l’ancienne pile TensorFlow.",
          "Si l’analyse entre en concurrence avec la diffusion des photos, elle peut passer dans un conteneur `photonix-ml` séparé, même sur une autre machine. Voici les chiffres de RAM de la documentation pour des photos de 20 mégapixels :"
        ],
        "columns": [
          "Configuration",
          "RAM recommandée"
        ],
        "rows": [
          {
            "Configuration": "Sans classifieurs",
            "RAM recommandée": "1 Go"
          },
          {
            "Configuration": "LOW_MEMORY=1, détection d’objets off",
            "RAM recommandée": "4 Go"
          },
          {
            "Configuration": "LOW_MEMORY=1, tous les classifieurs",
            "RAM recommandée": "5 Go ou plus (peu de marge)"
          },
          {
            "Configuration": "Configuration par défaut",
            "RAM recommandée": "Plus de 6 Go"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, Photonix conserve vos photos et les données de la bibliothèque sur la machine qui l’exécute, mais le serveur télécharge des fichiers de modèles et des données de carte depuis l’extérieur.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "La politique de confidentialité indique que les données de compte, les métadonnées et les données de l’application restent dans une base de données sur votre propre installation, et que les applications clientes ne contiennent ni traqueurs ni code publicitaire.",
          "Quand le serveur télécharge des modèles d’apprentissage automatique ou des tuiles de carte, ces requêtes peuvent être journalisées par le projet ou par les tiers qui hébergent les fichiers, selon la politique de confidentialité. La liste des modèles est publique dans [models.json](https://photonix.org/models.json).",
          "Le fichier compose d’exemple récupère `photonixapp/photonix:latest`, dernière poussée le 18 novembre 2021 d’après Docker Hub, alors que l’étiquette `edge` a été mise à jour le 21 décembre 2026. La documentation décrit des fonctions plus récentes comme la recherche CLIP ; PromptQuorum n’a pas vérifié quelle version contient quelle fonction.",
          "Le fichier compose d’exemple utilise `password` comme mot de passe de la base de données ; changez-le si la base est joignable depuis l’extérieur de votre réseau."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix face aux alternatives",
        "content": [
          "Ces photothèques couvrent le même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Photonix",
            "À choisir si": "Vous voulez une petite photothèque open source avec étiquettes locales et recherche CLIP et acceptez un projet antérieur à la 1.0",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous voulez des applications iPhone et Android avec sauvegarde automatique des photos",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PhotoPrism](/fr/power-local-llm/photoprism-review)",
            "À choisir si": "Vous voulez un gestionnaire de photos avec une édition Community gratuite et des abonnements payants optionnels",
            "Prix": "Édition gratuite, abonnements payants"
          },
          {
            "Outil": "[LibrePhotos](/fr/power-local-llm/librephotos-review)",
            "À choisir si": "Vous voulez une photothèque sous licence MIT avec reconnaissance faciale et recherche",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Photonix est-il gratuit ?",
            "a": "Oui. Il est open source sous AGPL-3.0 et aucune offre payante n’a été trouvée. Le projet demande un soutien via Patreon et GitHub Sponsors."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Les pages lues par PromptQuorum donnent des chiffres de RAM mais aucune exigence de GPU, et le fichier Docker Compose d’exemple est décrit comme fonctionnant sur x86 et ARM, dont le Raspberry Pi."
          },
          {
            "q": "Y a-t-il une application mobile ?",
            "a": "Le site renvoie vers une fiche App Store et une fiche Google Play, mais les deux liens ont renvoyé une page d’erreur le 22 décembre 2026. Photonix s’utilise dans le navigateur."
          },
          {
            "q": "Est-il toujours maintenu ?",
            "a": "La branche principale a reçu des commits le 21 décembre 2026 et l’image Docker `edge` a été mise à jour le même jour. La dernière version étiquetée, la v0.24.0, date du 18 novembre 2021, et le README indique que le projet n’est pas complet pour la version 1.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Photonix convient aux auto-hébergeurs qui veulent une photothèque open source gratuite avec étiquetage local et recherche CLIP, et qui acceptent de suivre un projet antérieur à la 1.0.",
          "Les réserves : aucune version étiquetée depuis 2021 alors que le fichier compose récupère l’image `latest` de 2021, des liens d’applications mobiles qui ne fonctionnaient pas, des utilisateurs supplémentaires en ligne de commande et plus de 6 Go de mémoire avec la configuration par défaut."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README, licence et fichier compose d’exemple.",
          "[Site de Photonix](https://photonix.org/) — fonctions et démo.",
          "[Guide d’installation](https://photonix.org/docs/installing/) — mise en place et tableau de mémoire.",
          "[Configuration](https://photonix.org/docs/configuration/) — types d’analyse et variables d’environnement.",
          "[Politique de confidentialité](https://photonix.org/privacy-policy/) — traitement des données et informations sur la société.",
          "[Étiquettes Docker Hub](https://hub.docker.com/r/photonixapp/photonix/tags) — dates des images.",
          "[Versions](https://github.com/photonixapp/photonix/releases) — dernière version étiquetée."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Immich](/fr/power-local-llm/immich-review) — sauvegarde de photos auto-hébergée avec applications mobiles.",
          "[Avis sur PhotoPrism](/fr/power-local-llm/photoprism-review) — un gestionnaire de photos avec IA intégrée.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/photonix-review-hero-ja.webp",
    "title": "Photonixレビュー：ローカルAI搭載のセルフホスト型写真管理",
    "seoTitle": "Photonixレビュー：ローカルAIのセルフホスト写真管理",
    "intro": "Photonixは、自分のサーバーで動かすオープンソースの写真管理ツールです。顔・物体・スタイル・色・場所の分類モデルと、任意のCLIP検索モデルが、そのサーバー上で動作します。このレビューでは、導入方法、必要なメモリ、リリース状況の特殊さ、比較対象を取り上げます。",
    "metaDescription": "PhotonixはDocker Compose向けのAGPL-3.0写真管理ツールで、顔・物体・CLIP検索のモデルが自分のサーバーで動きます。タグ付きの最新版は2021年です。",
    "twitterDescription": "Photonixレビュー：ローカルAIでタグ付けと検索ができるセルフホスト型写真管理。資料を確認したもので、実機検証はしていません。",
    "audience": "クラウドサービスを使わずに写真コレクションへタグ付けして検索したい、Docker Composeを扱えるセルフホスト派やホームラボ利用者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "Photonix レビュー",
      "Photonix Docker",
      "セルフホスト 写真管理",
      "ローカルAI 写真 タグ付け",
      "Google フォト 代替 オープンソース"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonixは、機械学習の分類モデルが自分のサーバー上で動くセルフホスト型の写真管理ツールです。** Docker Composeで導入でき、公式サイトにあるモバイルアプリへのリンクは確認時点で開けませんでした。タグ付きの最新リリースは2021年ですが、GitHub上のコードは更新が続いています。このレビューは公式サイト、ドキュメント、リポジトリに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Photonixは写真をローカルで解析しますか。",
        "answer": "はい。プロジェクトによると、物体検出はPhotonix内で完結して画像は外部に共有されず、セマンティック検索にはローカルのCLIPモデルを使います。",
        "bullets": [
          "AGPL-3.0で無料。有料プランは見つかりませんでした。",
          "Docker ComposeでRaspberry Piを含むx86とARMで動作し、必要なメモリは約1GBから6GB超までです。",
          "タグ付きの最新リリースは2021年のv0.24.0で、メインブランチは2026年12月21日に更新されています。"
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
        "label": "Photonixの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-photonix"
      },
      {
        "label": "ローカルAIとメモリ",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonixは、自分のサーバー上で写真コレクションを整理し、タグ付けして検索できるようにするオープンソースの写真管理ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "写真のフォルダを指定すると、動かしているマシン上でタグ、顔、検索が追加されます。"
          }
        ],
        "items": [
          "分類モデルは顔、物体、スタイル、色、場所、カレンダーのイベントに対応し、セマンティック検索にはCLIPモデルを使います。",
          "Docker Composeで導入し、最初の管理者ユーザーとライブラリはブラウザで作成します。",
          "ドキュメントによると、必要なメモリは分類なしで約1GB、既定のレイアウトで6GB超です。",
          "タグ付きの最新リリースv0.24.0は2021年11月18日のもので、READMEは1.0としてはまだ機能が揃っていないとしています。",
          "公式サイトのストアへのリンクは、2026年12月22日の確認時点で開けませんでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Photonixの入手方法",
        "content": [
          "**DockerとDocker Composeをインストールし、サンプルのcomposeファイルをダウンロードして `data/photos` フォルダを作り、`docker compose up -d` を実行して `http://localhost:8888` を開きます。** ブラウザ上の初回ガイドで管理者ユーザーと最初のライブラリを作成できます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[photonix.org](https://photonix.org/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのPhotonix](https://github.com/photonixapp/photonix)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[インストールガイド](https://photonix.org/docs/installing/)"
          },
          {
            "項目": "設定",
            "リンク": "[設定リファレンス](https://photonix.org/docs/configuration/)"
          },
          {
            "項目": "ライブデモ",
            "リンク": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Photonixのプライバシーポリシー](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "ターミナルとDockerが必要で、2026年12月22日時点でインストーラーやホスト型の提供は掲載されていませんでした。ユーザーやライブラリの追加は、ドキュメントによるとコマンドラインで行います。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Photonix"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Photonix": "v0.24.0（2021年11月18日公開）"
          },
          {
            "項目": "最終更新",
            "Photonix": "2026年12月21日（メインブランチ）"
          },
          {
            "項目": "ライセンス",
            "Photonix": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Photonix": "Docker（Linuxのx86・ARM）、Raspberry Pi、ブラウザ"
          },
          {
            "項目": "必要環境",
            "Photonix": "分類なしで約1GB、既定では6GB超"
          },
          {
            "項目": "モバイルアプリ",
            "Photonix": "公式サイトのストアリンクは開けず"
          },
          {
            "項目": "料金",
            "Photonix": "無料。PatreonとGitHub Sponsorsで寄付可"
          },
          {
            "項目": "運営会社",
            "Photonix": "Epix Studios Limited（英国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "Photonixでできること",
        "content": [
          "**Photonixは、自分のサーバー上で写真コレクションを整理し、クラウドサービスなしでタグ、顔、検索を追加します。** たとえば自宅のNASに溜まった家族写真のフォルダを指定すると、写真が取り込まれ、バックグラウンドの解析で物体、顔、スタイル、色、場所、カレンダーのイベントのタグが付きます（ドキュメントによる）。",
          "ライブラリは非公開にも、ユーザー間で共有にもできます。プロジェクトは、同じ写真のRAW、JPEG、編集済みバージョンを1つの項目として追跡する機能も説明しています。",
          "ユーザーやライブラリの追加は今もコマンドラインです。READMEによると、プロジェクトは開発中で、バージョン1.0としてはまだ機能が揃っていません。"
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "ローカルAI解析とメモリ",
        "content": [
          "**解析モデルはPhotonixのコンテナ内で動き、プロジェクトによると画像は外部に共有されません。** 解析の種類ごとに画面でオンとオフを切り替えられ、オフの間に取り込んだ写真は待ち行列に残ります。",
          "CLIPモデルを使うセマンティック検索は、最大のモデルダウンロード（ドキュメントによると約340MB）が必要なため、既定ではオフです。また、2026年のONNX Runtimeへの移行で、以前のTensorFlowベースの構成より解析がはるかに軽くなったとドキュメントは述べています。",
          "解析が写真の配信と競合する場合は、別マシンも含め、独立した `photonix-ml` コンテナへ移せます。次はドキュメント自身による、20メガピクセルのサンプル写真でのRAMの目安です。"
        ],
        "columns": [
          "構成",
          "推奨RAM"
        ],
        "rows": [
          {
            "構成": "分類モデルなし",
            "推奨RAM": "1GB"
          },
          {
            "構成": "LOW_MEMORY=1、物体検出オフ",
            "推奨RAM": "4GB"
          },
          {
            "構成": "LOW_MEMORY=1、全分類オン",
            "推奨RAM": "5GB以上（余裕は少ない）"
          },
          {
            "構成": "既定のレイアウト",
            "推奨RAM": "6GB超"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、Photonixは写真とライブラリのデータを動かしているマシンに留めますが、サーバーはモデルファイルや地図データを外部からダウンロードします。** PromptQuorumは通信内容を確認していません。"
        ],
        "items": [
          "プライバシーポリシーによると、アカウント、メタデータ、アプリのデータは自分の環境のデータベースに留まり、クライアントアプリにはトラッカーも広告コードも含まれません。",
          "サーバーが機械学習モデルや地図タイルをダウンロードするとき、そのリクエストはプロジェクトまたはファイルを提供する第三者に記録される可能性があると、プライバシーポリシーは述べています。モデル一覧は[models.json](https://photonix.org/models.json)で公開されています。",
          "サンプルのcomposeファイルは `photonixapp/photonix:latest` を取得しますが、Docker Hubでは最終プッシュが2021年11月18日で、`edge` タグは2026年12月21日に更新されています。ドキュメントはCLIP検索など新しい機能を説明しており、どのビルドにどの機能が含まれるかはPromptQuorumでは確認していません。",
          "サンプルのcomposeファイルはデータベースのパスワードに `password` を使っています。データベースに外部のネットワークから到達できる場合は変更してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonixと代替候補",
        "content": [
          "次の写真ライブラリは、同じ領域をカバーします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Photonix",
            "向いている場合": "ローカルのタグ付けとCLIP検索を備えた小さなオープンソースの写真ライブラリが欲しく、1.0前のプロジェクトを許容できる",
            "料金": "無料"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "向いている場合": "自動バックアップ付きのiPhone・Androidアプリが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[PhotoPrism](/ja/power-local-llm/photoprism-review)",
            "向いている場合": "無料のCommunity版と任意の有料メンバーシップがある写真管理ツールが欲しい",
            "料金": "無料版あり、有料メンバーシップあり"
          },
          {
            "ツール": "[LibrePhotos](/ja/power-local-llm/librephotos-review)",
            "向いている場合": "顔認識と検索を備えたMITライセンスのライブラリが欲しい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Photonixは無料ですか。",
            "a": "はい。AGPL-3.0のオープンソースで、有料プランは見つかりませんでした。プロジェクトはPatreonとGitHub Sponsorsでの支援を呼びかけています。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "PromptQuorumが読んだページにはRAMの数値はありますがGPUの要件はなく、サンプルのDocker ComposeファイルはRaspberry Piを含むx86とARMで動くと説明されています。"
          },
          {
            "q": "モバイルアプリはありますか。",
            "a": "公式サイトにはApp StoreとGoogle Playへのリンクがありますが、どちらも2026年12月22日にはエラーページが返りました。Photonixはブラウザで使います。"
          },
          {
            "q": "まだメンテナンスされていますか。",
            "a": "メインブランチには2026年12月21日にコミットがあり、Dockerイメージ `edge` も同じ日に更新されています。タグ付きの最新リリースv0.24.0は2021年11月18日のもので、READMEはバージョン1.0としてはまだ機能が揃っていないとしています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Photonixは、ローカルのタグ付けとCLIP検索を備えた無料のオープンソース写真ライブラリが欲しく、1.0前のプロジェクトの動きを見守れるセルフホスト派に向いています。",
          "注意点は、composeファイルが2021年の `latest` イメージを取得する一方で2021年以降タグ付きリリースがないこと、モバイルアプリのリンクが開けなかったこと、ユーザー追加がコマンドラインであること、既定のレイアウトでは6GB超のメモリが必要なことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README、ライセンス、サンプルのcomposeファイル。",
          "[Photonix公式サイト](https://photonix.org/) — 機能とデモ。",
          "[インストールガイド](https://photonix.org/docs/installing/) — 導入手順とメモリの表。",
          "[設定](https://photonix.org/docs/configuration/) — 解析の種類と環境変数。",
          "[プライバシーポリシー](https://photonix.org/privacy-policy/) — データの扱いと運営会社の情報。",
          "[Docker Hubのタグ](https://hub.docker.com/r/photonixapp/photonix/tags) — イメージの日付。",
          "[リリース](https://github.com/photonixapp/photonix/releases) — タグ付きの最新リリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immichレビュー](/ja/power-local-llm/immich-review) — スマートフォンアプリ付きのセルフホスト写真バックアップ。",
          "[PhotoPrismレビュー](/ja/power-local-llm/photoprism-review) — AI内蔵の写真管理ツール。",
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
    "heroImage": "/images/photonix-review-hero-zh.webp",
    "title": "Photonix 评测：带本地 AI 的自托管照片管理器",
    "seoTitle": "Photonix 评测：带本地 AI 的自托管照片管理器",
    "intro": "Photonix 是开源的照片管理器，可在你自己的服务器上运行。人脸、物体、风格、颜色和地点的分类模型，以及可选的 CLIP 搜索模型，都在该服务器上运行。本评测介绍安装方式、内存需求、不寻常的版本状态以及可比较的同类工具。",
    "metaDescription": "Photonix 是用 Docker Compose 运行的 AGPL-3.0 照片管理器：人脸、物体和 CLIP 搜索模型在你的服务器上运行。最近的带标签版本是 2021 年。",
    "twitterDescription": "Photonix 评测：可用本地 AI 打标签和搜索的自托管照片管理器。已核对公开资料，未做实机测试。",
    "audience": "希望不依赖云服务来给照片打标签并搜索，并且会用 Docker Compose 的自托管用户和家庭实验室玩家。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "Photonix 评测",
      "Photonix Docker",
      "自托管照片管理",
      "本地 AI 照片标签",
      "开源 Google 相册替代"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix 是自托管照片管理器，其机器学习分类模型在你自己的服务器上运行。** 它用 Docker Compose 安装，官网上的手机应用链接在检查时无法打开。最近的带标签版本发布于 2021 年，不过 GitHub 上的代码仍在更新。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Photonix 会在本地分析照片吗？",
        "answer": "会，据项目说明：物体检测完全在 Photonix 内部运行，不会向外部共享图片，语义搜索使用本地的 CLIP 模型。",
        "bullets": [
          "AGPL-3.0 且免费；未发现付费套餐。",
          "用 Docker Compose 在 x86 和 ARM（含树莓派）上运行；所需内存从约 1 GB 到超过 6 GB。",
          "最近的带标签版本是 2021 年的 v0.24.0；主分支于 2026年12月21日 更新。"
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
        "label": "获取 Photonix",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-photonix"
      },
      {
        "label": "本地 AI 与内存",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix 是开源照片管理器，可在你自己的服务器上整理、标记并搜索照片库。"
          },
          {
            "type": "plain-terms",
            "text": "指定一个照片文件夹，它就会在运行它的机器上添加标签、人脸和搜索功能。"
          }
        ],
        "items": [
          "分类模型涵盖人脸、物体、风格、颜色、地点和日历事件；语义搜索使用 CLIP 模型。",
          "用 Docker Compose 安装；首个管理员用户和照片库在浏览器中创建。",
          "据文档，所需内存从无分类模型时的约 1 GB 到默认布局下的 6 GB 以上。",
          "最近的带标签版本 v0.24.0 发布于 2021年11月18日；README 称项目距离 1.0 功能尚不完整。",
          "官网上的应用商店链接在 2026年12月22日 检查时无法打开。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Photonix",
        "content": [
          "**安装 Docker 和 Docker Compose，下载示例 compose 文件，创建 `data/photos` 文件夹，运行 `docker compose up -d`，然后打开 `http://localhost:8888`。** 浏览器中的首次使用向导会创建管理员用户和你的第一个照片库。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[photonix.org](https://photonix.org/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Photonix](https://github.com/photonixapp/photonix)"
          },
          {
            "项目": "快速入门",
            "链接": "[安装指南](https://photonix.org/docs/installing/)"
          },
          {
            "项目": "配置",
            "链接": "[配置参考](https://photonix.org/docs/configuration/)"
          },
          {
            "项目": "在线演示",
            "链接": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Photonix 隐私政策](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "需要终端和 Docker；2026年12月22日 时未列出安装程序或托管服务。据文档，添加更多用户和照片库需要用命令行。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Photonix"
        ],
        "rows": [
          {
            "项目": "版本",
            "Photonix": "v0.24.0，发布于 2021年11月18日"
          },
          {
            "项目": "最后更新",
            "Photonix": "2026年12月21日（主分支）"
          },
          {
            "项目": "许可证",
            "Photonix": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "Photonix": "Docker（Linux x86、ARM）、树莓派；任意浏览器"
          },
          {
            "项目": "硬件",
            "Photonix": "无分类模型约 1 GB；默认超过 6 GB"
          },
          {
            "项目": "手机应用",
            "Photonix": "官网的商店链接无法打开"
          },
          {
            "项目": "价格",
            "Photonix": "免费；可通过 Patreon 和 GitHub Sponsors 捐助"
          },
          {
            "项目": "公司",
            "Photonix": "Epix Studios Limited（英国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "Photonix 的功能",
        "content": [
          "**Photonix 在你自己的服务器上整理照片库，无需云服务即可添加标签、人脸和搜索。** 指定一个文件夹后，它会导入照片，并在后台分析，据文档为物体、人脸、风格、颜色、地点和日历事件添加标签。",
          "照片库可以是私人的，也可以在用户之间共享。项目还介绍了把同一张照片的 RAW、JPEG 和编辑版本作为一个条目来跟踪。",
          "添加更多用户和照片库目前仍需命令行。README 称项目仍在开发中，距离 1.0 版本功能尚不完整。"
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "本地 AI 分析与内存",
        "content": [
          "**分析模型在 Photonix 的容器内运行，据项目说明不会向外部共享图片。** 每种分析类型都可在界面中开关；某类型关闭期间新导入的照片仍会排队。",
          "使用 CLIP 模型的语义搜索默认关闭，因为它需要最大的模型下载，据文档约 340 MB。文档还称，2026 年迁移到 ONNX Runtime 后，分析比之前的 TensorFlow 方案轻量得多。",
          "如果分析与照片服务争抢资源，可以把它移到单独的 `photonix-ml` 容器，甚至放到另一台机器上。以下是文档自己给出的、处理 2000 万像素样张时的内存数据："
        ],
        "columns": [
          "配置",
          "建议内存"
        ],
        "rows": [
          {
            "配置": "无分类模型",
            "建议内存": "1 GB"
          },
          {
            "配置": "LOW_MEMORY=1，关闭物体检测",
            "建议内存": "4 GB"
          },
          {
            "配置": "LOW_MEMORY=1，开启全部分类",
            "建议内存": "5 GB 以上（余量很小）"
          },
          {
            "配置": "默认布局",
            "建议内存": "超过 6 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目说明，Photonix 会把你的照片和照片库数据保留在运行它的机器上，但服务器会从外部下载模型文件和地图数据。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "隐私政策称，账户、元数据和应用数据保存在你自己安装环境中的数据库里，客户端应用不含追踪器或广告代码。",
          "据隐私政策，服务器下载机器学习模型或地图瓦片时，这些请求可能被项目方或托管这些文件的第三方记录。模型列表公开在 [models.json](https://photonix.org/models.json)。",
          "示例 compose 文件拉取 `photonixapp/photonix:latest`，Docker Hub 显示其最后推送于 2021年11月18日，而 `edge` 标签更新于 2026年12月21日。文档介绍了 CLIP 搜索等较新的功能；PromptQuorum 没有核实哪个构建包含哪些功能。",
          "示例 compose 文件把数据库密码设为 `password`；如果数据库可从你的网络之外访问，请修改。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix 与同类工具对比",
        "content": [
          "这些照片库覆盖相同的领域。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Photonix",
            "适合场景": "想要带本地标签和 CLIP 搜索的小型开源照片库，并能接受 1.0 之前的项目",
            "价格": "免费"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合场景": "想要带照片自动备份的 iPhone 和 Android 应用",
            "价格": "免费"
          },
          {
            "工具": "[PhotoPrism](/zh/power-local-llm/photoprism-review)",
            "适合场景": "想要提供免费社区版和可选付费会员的照片管理器",
            "价格": "免费版，付费会员"
          },
          {
            "工具": "[LibrePhotos](/zh/power-local-llm/librephotos-review)",
            "适合场景": "想要带人脸识别和搜索的 MIT 许可照片库",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Photonix 免费吗？",
            "a": "免费。它是 AGPL-3.0 开源软件，未发现付费套餐。项目通过 Patreon 和 GitHub Sponsors 寻求支持。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "PromptQuorum 读到的页面给出了内存数据，但没有 GPU 要求；示例 Docker Compose 文件被描述为可在 x86 和 ARM（含树莓派）上运行。"
          },
          {
            "q": "有手机应用吗？",
            "a": "官网链接了 App Store 和 Google Play 页面，但两个链接在 2026年12月22日 都返回错误页。Photonix 通过浏览器使用。"
          },
          {
            "q": "还在维护吗？",
            "a": "主分支在 2026年12月21日 有提交，`edge` Docker 镜像同日更新。最近的带标签版本 v0.24.0 发布于 2021年11月18日，README 称项目距离 1.0 版本功能尚不完整。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Photonix 适合想要带本地标签和 CLIP 搜索的免费开源照片库、并愿意关注 1.0 之前项目的自托管用户。",
          "需要注意的是：自 2021 年起没有带标签的新版本，而 compose 文件拉取的是 2021 年的 `latest` 镜像；手机应用链接无法打开；添加用户要用命令行；默认布局需要超过 6 GB 内存。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README、许可证和示例 compose 文件。",
          "[Photonix 官网](https://photonix.org/) — 功能和演示。",
          "[安装指南](https://photonix.org/docs/installing/) — 安装步骤和内存表。",
          "[配置](https://photonix.org/docs/configuration/) — 分析类型和环境变量。",
          "[隐私政策](https://photonix.org/privacy-policy/) — 数据处理和公司信息。",
          "[Docker Hub 标签](https://hub.docker.com/r/photonixapp/photonix/tags) — 镜像日期。",
          "[发布页](https://github.com/photonixapp/photonix/releases) — 最近的带标签版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immich 评测](/zh/power-local-llm/immich-review) — 带手机应用的自托管照片备份。",
          "[PhotoPrism 评测](/zh/power-local-llm/photoprism-review) — 内置 AI 的照片管理器。",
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
    "heroImage": "/images/photonix-review-hero-pt.webp",
    "title": "Análise do Photonix: gerenciador de fotos com IA local",
    "seoTitle": "Análise do Photonix: fotos auto-hospedadas com IA local",
    "intro": "O Photonix é um gerenciador de fotos de código aberto que você roda no seu próprio servidor. Seus classificadores de rostos, objetos, estilo, cor e local, e um modelo de busca CLIP opcional, rodam nesse servidor. Esta análise cobre a instalação, a memória necessária, o estado incomum das versões e com o que compará-lo.",
    "metaDescription": "O Photonix é um gerenciador de fotos AGPL-3.0 para Docker Compose: modelos de rostos, objetos e busca CLIP no seu servidor. Última versão com tag: 2021.",
    "twitterDescription": "Análise do Photonix: gerenciador de fotos auto-hospedado com marcação e busca por IA local. Fontes conferidas, sem testes próprios.",
    "audience": "Quem se auto-hospeda e usuários de homelab que querem marcar e buscar sua coleção de fotos sem um serviço na nuvem e sabem usar o Docker Compose.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "análise photonix",
      "photonix docker",
      "gerenciador de fotos auto-hospedado",
      "marcar fotos com ia local",
      "alternativa open source ao google fotos"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Photonix é um gerenciador de fotos auto-hospedado cujos classificadores de aprendizado de máquina rodam no seu próprio servidor.** Ele é instalado com Docker Compose, e os links para os apps móveis no site não funcionavam na conferência. A última versão com tag é de 2021, embora o código no GitHub continue sendo atualizado. Esta análise se baseia no site, na documentação e no repositório, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Photonix analisa as fotos localmente?",
        "answer": "Sim, segundo o projeto: a detecção de objetos roda inteiramente dentro do Photonix, sem compartilhar imagens com o exterior, e a busca semântica usa um modelo CLIP local.",
        "bullets": [
          "AGPL-3.0 e gratuito; nenhum plano pago foi encontrado.",
          "Roda com Docker Compose em x86 e ARM, inclusive Raspberry Pi; a memória necessária vai de cerca de 1 GB a mais de 6 GB.",
          "A última versão com tag é a v0.24.0, de 2021; o branch principal foi atualizado em 21 de dezembro de 2026."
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
        "label": "Obter o Photonix",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-photonix"
      },
      {
        "label": "IA local e memória",
        "anchor": "local-ai-and-memory"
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
            "text": "O Photonix é um gerenciador de fotos de código aberto que organiza, marca e permite buscar uma coleção de fotos no seu próprio servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você aponta uma pasta de fotos e ele adiciona marcações, rostos e busca na máquina que o executa."
          }
        ],
        "items": [
          "Os classificadores cobrem rostos, objetos, estilo, cor, local e eventos do calendário; a busca semântica usa um modelo CLIP.",
          "Instala-se com Docker Compose; o primeiro usuário administrador e a biblioteca são criados no navegador.",
          "Segundo a documentação, a memória necessária vai de cerca de 1 GB sem classificadores a mais de 6 GB no layout padrão.",
          "A última versão com tag, a v0.24.0, é de 18 de novembro de 2021; o README diz que o projeto ainda não está completo para a 1.0.",
          "Os links das lojas de apps no site não funcionavam na conferência de 22 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Photonix",
        "content": [
          "**Instale o Docker e o Docker Compose, baixe o arquivo compose de exemplo, crie uma pasta `data/photos`, execute `docker compose up -d` e abra `http://localhost:8888`.** Um guia de primeiro uso no navegador cria o usuário administrador e sua primeira biblioteca."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[photonix.org](https://photonix.org/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Photonix no GitHub](https://github.com/photonixapp/photonix)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Guia de instalação](https://photonix.org/docs/installing/)"
          },
          {
            "Item": "Configuração",
            "Link": "[Referência de configuração](https://photonix.org/docs/configuration/)"
          },
          {
            "Item": "Demonstração ao vivo",
            "Link": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Photonix](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "São necessários um terminal e o Docker; em 22 de dezembro de 2026 não havia instalador nem opção hospedada listados. Usuários e bibliotecas adicionais são criados pela linha de comando, segundo a documentação."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Photonix"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Photonix": "v0.24.0, publicada em 18 de novembro de 2021"
          },
          {
            "Atributo": "Última atualização",
            "Photonix": "21 de dezembro de 2026 (branch principal)"
          },
          {
            "Atributo": "Licença",
            "Photonix": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Photonix": "Docker no Linux (x86, ARM), Raspberry Pi; qualquer navegador"
          },
          {
            "Atributo": "Hardware",
            "Photonix": "Cerca de 1 GB sem classificadores; mais de 6 GB por padrão"
          },
          {
            "Atributo": "Apps móveis",
            "Photonix": "Os links das lojas no site não funcionavam"
          },
          {
            "Atributo": "Preço",
            "Photonix": "Grátis; doações via Patreon e GitHub Sponsors"
          },
          {
            "Atributo": "Empresa",
            "Photonix": "Epix Studios Limited, Reino Unido"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "O que o Photonix faz",
        "content": [
          "**O Photonix organiza uma coleção de fotos no seu próprio servidor e adiciona marcações, rostos e busca sem um serviço na nuvem.** Você aponta uma pasta, ele importa as fotos e uma análise em segundo plano adiciona marcações de objetos, rostos, estilo, cor, local e eventos do calendário, segundo a documentação.",
          "As bibliotecas podem ser privadas ou compartilhadas entre usuários. O projeto também descreve o acompanhamento das versões RAW, JPEG e editadas da mesma foto como um único item.",
          "Usuários e bibliotecas adicionais ainda são criados pela linha de comando. O README diz que o projeto está em desenvolvimento e ainda não está completo para uma versão 1.0."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "Análise com IA local e memória",
        "content": [
          "**Os modelos de análise rodam dentro dos contêineres do Photonix, e o projeto diz que nenhuma imagem é compartilhada com o exterior.** Cada tipo de análise pode ser ligado ou desligado na interface; fotos recém-importadas ficam na fila enquanto um tipo está desligado.",
          "A busca semântica, que usa um modelo CLIP, vem desligada por padrão porque exige o maior download de modelo, cerca de 340 MB segundo a documentação. A documentação também diz que a migração para o ONNX Runtime em 2026 deixou a análise muito mais barata do que a antiga pilha TensorFlow.",
          "Se a análise competir com a entrega das fotos, ela pode ir para um contêiner `photonix-ml` separado, até em outra máquina. Estes são os números de RAM da própria documentação para fotos de exemplo de 20 megapixels:"
        ],
        "columns": [
          "Configuração",
          "RAM recomendada"
        ],
        "rows": [
          {
            "Configuração": "Sem classificadores",
            "RAM recomendada": "1 GB"
          },
          {
            "Configuração": "LOW_MEMORY=1, sem detecção de objetos",
            "RAM recomendada": "4 GB"
          },
          {
            "Configuração": "LOW_MEMORY=1, todos os classificadores",
            "RAM recomendada": "5 GB ou mais (pouca folga)"
          },
          {
            "Configuração": "Layout padrão",
            "RAM recomendada": "Mais de 6 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, o Photonix mantém suas fotos e os dados da biblioteca na máquina que o executa, mas o servidor baixa arquivos de modelos e dados de mapas de fora.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A política de privacidade diz que dados de conta, metadados e dados do app ficam em um banco de dados na sua própria instalação, e que os apps cliente não contêm rastreadores nem código de publicidade.",
          "Quando o servidor baixa modelos de aprendizado de máquina ou blocos de mapa, essas requisições podem ser registradas pelo projeto ou por terceiros que hospedam os arquivos, segundo a política de privacidade. A lista de modelos é pública em [models.json](https://photonix.org/models.json).",
          "O arquivo compose de exemplo baixa `photonixapp/photonix:latest`, que o Docker Hub mostra como enviado pela última vez em 18 de novembro de 2021, enquanto a tag `edge` foi atualizada em 21 de dezembro de 2026. A documentação descreve funções mais novas, como a busca CLIP; a PromptQuorum não verificou qual build contém qual função.",
          "O arquivo compose de exemplo usa `password` como senha do banco de dados; troque-a se o banco for acessível de fora da sua rede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix e alternativas",
        "content": [
          "Estas bibliotecas de fotos cobrem o mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Photonix",
            "Escolha se": "Você quer uma biblioteca de fotos pequena e de código aberto com marcações locais e busca CLIP e aceita um projeto anterior à 1.0",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você quer apps para iPhone e Android com backup automático de fotos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PhotoPrism](/pt/power-local-llm/photoprism-review)",
            "Escolha se": "Você quer um gerenciador de fotos com edição Community gratuita e assinaturas pagas opcionais",
            "Preço": "Edição grátis, assinaturas pagas"
          },
          {
            "Ferramenta": "[LibrePhotos](/pt/power-local-llm/librephotos-review)",
            "Escolha se": "Você quer uma biblioteca com licença MIT, reconhecimento facial e busca",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Photonix é gratuito?",
            "a": "Sim. É de código aberto sob a AGPL-3.0 e nenhum plano pago foi encontrado. O projeto pede apoio pelo Patreon e pelo GitHub Sponsors."
          },
          {
            "q": "Precisa de GPU?",
            "a": "As páginas lidas pela PromptQuorum trazem números de RAM, mas nenhum requisito de GPU, e o arquivo Docker Compose de exemplo é descrito como funcional em x86 e ARM, inclusive Raspberry Pi."
          },
          {
            "q": "Existe app móvel?",
            "a": "O site tem links para uma página da App Store e outra do Google Play, mas os dois links retornaram uma página de erro em 22 de dezembro de 2026. O Photonix é usado no navegador."
          },
          {
            "q": "Ainda recebe manutenção?",
            "a": "O branch principal recebeu commits em 21 de dezembro de 2026 e a imagem Docker `edge` foi atualizada no mesmo dia. A última versão com tag, a v0.24.0, é de 18 de novembro de 2021, e o README diz que o projeto ainda não está completo para a versão 1.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Photonix serve para quem se auto-hospeda e quer uma biblioteca de fotos gratuita e de código aberto com marcação local e busca CLIP, e não se importa de acompanhar um projeto anterior à 1.0.",
          "As ressalvas: nenhuma versão com tag desde 2021 enquanto o arquivo compose baixa a imagem `latest` de 2021, links de apps móveis que não funcionavam, usuários adicionais pela linha de comando e mais de 6 GB de memória no layout padrão."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README, licença e arquivo compose de exemplo.",
          "[Site do Photonix](https://photonix.org/) — funções e demonstração.",
          "[Guia de instalação](https://photonix.org/docs/installing/) — instalação e tabela de memória.",
          "[Configuração](https://photonix.org/docs/configuration/) — tipos de análise e variáveis de ambiente.",
          "[Política de privacidade](https://photonix.org/privacy-policy/) — tratamento de dados e dados da empresa.",
          "[Tags do Docker Hub](https://hub.docker.com/r/photonixapp/photonix/tags) — datas das imagens.",
          "[Versões](https://github.com/photonixapp/photonix/releases) — última versão com tag."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Immich](/pt/power-local-llm/immich-review) — backup de fotos auto-hospedado com apps para celular.",
          "[Análise do PhotoPrism](/pt/power-local-llm/photoprism-review) — um gerenciador de fotos com IA integrada.",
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
    "heroImage": "/images/photonix-review-hero-ar.webp",
    "title": "مراجعة Photonix: مدير صور ذاتي الاستضافة بذكاء اصطناعي محلي",
    "seoTitle": "مراجعة Photonix: مدير صور ذاتي الاستضافة بذكاء محلي",
    "intro": "Photonix مدير صور مفتوح المصدر تشغّله على خادمك الخاص. تعمل على هذا الخادم مصنِّفات الوجوه والأجسام والنمط واللون والموقع، ونموذج بحث CLIP اختياري. تتناول هذه المراجعة التثبيت واحتياج الذاكرة وحالة الإصدارات غير المعتادة وما يمكن مقارنته به.",
    "metaDescription": "Photonix مدير صور بترخيص AGPL-3.0 لـ Docker Compose: تعمل نماذج الوجوه والأجسام وبحث CLIP على خادمك الخاص. آخر إصدار موسوم يعود إلى عام 2021.",
    "twitterDescription": "مراجعة Photonix: مدير صور ذاتي الاستضافة بوسم وبحث بذكاء اصطناعي محلي. راجعنا المصادر ولم نجرّبه عمليًا.",
    "audience": "للمستضيفين الذاتيين ومستخدمي المختبرات المنزلية الذين يريدون وسم مجموعة صورهم والبحث فيها دون خدمة سحابية ويستطيعون استخدام Docker Compose.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "مراجعة photonix",
      "photonix docker",
      "مدير صور ذاتي الاستضافة",
      "وسم الصور بالذكاء الاصطناعي المحلي",
      "بديل مفتوح المصدر لصور جوجل"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix مدير صور ذاتي الاستضافة تعمل مصنِّفات التعلم الآلي فيه على خادمك الخاص.** يُثبَّت عبر Docker Compose، ولم تعمل روابط تطبيقات الهاتف على موقعه عند التحقق. آخر إصدار موسوم يعود إلى 2021، بينما لا يزال الكود على GitHub يُحدَّث. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحلّل Photonix الصور محليًا؟",
        "answer": "نعم، بحسب المشروع: يعمل اكتشاف الأجسام بالكامل داخل Photonix فلا تُشارَك الصور مع الخارج، ويستخدم البحث الدلالي نموذج CLIP محليًا.",
        "bullets": [
          "AGPL-3.0 ومجاني؛ ولم نجد خطة مدفوعة.",
          "يعمل عبر Docker Compose على x86 وARM بما فيها Raspberry Pi؛ وتتراوح الذاكرة المطلوبة بين نحو 1 GB وأكثر من 6 GB.",
          "آخر إصدار موسوم هو v0.24.0 من 2021؛ وحُدِّث الفرع الرئيسي في 21 ديسمبر 2026."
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
        "label": "الحصول على Photonix",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-photonix"
      },
      {
        "label": "الذكاء المحلي والذاكرة",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix مدير صور مفتوح المصدر ينظّم مكتبة الصور ويضع عليها وسومًا ويتيح البحث فيها على خادمك الخاص."
          },
          {
            "type": "plain-terms",
            "text": "تحدّد له مجلد صور فيضيف الوسوم والوجوه والبحث على الجهاز الذي يشغّله."
          }
        ],
        "items": [
          "تغطي المصنِّفات الوجوه والأجسام والنمط واللون والموقع وأحداث التقويم؛ ويستخدم البحث الدلالي نموذج CLIP.",
          "يُثبَّت عبر Docker Compose؛ ويُنشأ أول مستخدم مسؤول والمكتبة في المتصفح.",
          "بحسب التوثيق، تتراوح الذاكرة المطلوبة بين نحو 1 GB دون مصنِّفات وأكثر من 6 GB في التخطيط الافتراضي.",
          "آخر إصدار موسوم v0.24.0 يعود إلى 18 نوفمبر 2021؛ ويقول README إن المشروع غير مكتمل الميزات لإصدار 1.0.",
          "لم تعمل روابط المتاجر على الموقع عند التحقق في 22 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل على Photonix",
        "content": [
          "**ثبّت Docker وDocker Compose، ونزّل ملف compose التجريبي، وأنشئ مجلد `data/photos`، ثم شغّل `docker compose up -d` وافتح `http://localhost:8888`.** يُنشئ معالج التشغيل الأول في المتصفح المستخدم المسؤول ومكتبتك الأولى."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[photonix.org](https://photonix.org/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Photonix على GitHub](https://github.com/photonixapp/photonix)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[دليل التثبيت](https://photonix.org/docs/installing/)"
          },
          {
            "البند": "الإعدادات",
            "الرابط": "[مرجع الإعدادات](https://photonix.org/docs/configuration/)"
          },
          {
            "البند": "عرض مباشر",
            "الرابط": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Photonix](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "يلزم طرفية وDocker؛ ولم يُدرج مثبّت أو خيار مستضاف في 22 ديسمبر 2026. وتُضاف المستخدمون والمكتبات الإضافية بأوامر سطر الأوامر بحسب التوثيق."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Photonix"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Photonix": "v0.24.0، صدر في 18 نوفمبر 2021"
          },
          {
            "البند": "آخر تحديث",
            "Photonix": "21 ديسمبر 2026 (الفرع الرئيسي)"
          },
          {
            "البند": "الرخصة",
            "Photonix": "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "Photonix": "Docker على Linux (x86 وARM)، Raspberry Pi؛ أي متصفح"
          },
          {
            "البند": "العتاد",
            "Photonix": "نحو 1 GB دون مصنِّفات؛ أكثر من 6 GB افتراضيًا"
          },
          {
            "البند": "تطبيقات الهاتف",
            "Photonix": "لم تعمل روابط المتاجر على الموقع"
          },
          {
            "البند": "السعر",
            "Photonix": "مجاني؛ تبرعات عبر Patreon وGitHub Sponsors"
          },
          {
            "البند": "الشركة",
            "Photonix": "Epix Studios Limited، المملكة المتحدة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "ما يفعله Photonix",
        "content": [
          "**ينظّم Photonix مكتبة صور على خادمك الخاص ويضيف الوسوم والوجوه والبحث دون خدمة سحابية.** تحدّد له مجلدًا فيستورد الصور، ويضيف تحليل في الخلفية وسومًا للأجسام والوجوه والنمط واللون والموقع وأحداث التقويم بحسب التوثيق.",
          "يمكن أن تكون المكتبات خاصة أو مشتركة بين المستخدمين. ويصف المشروع أيضًا تتبّع نسخ RAW وJPEG والنسخ المعدّلة للصورة نفسها كعنصر واحد.",
          "ما تزال إضافة المستخدمين والمكتبات تتم بسطر الأوامر. ويقول README إن المشروع قيد التطوير وغير مكتمل الميزات لإصدار 1.0."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "التحليل بالذكاء المحلي والذاكرة",
        "content": [
          "**تعمل نماذج التحليل داخل حاويات Photonix، ويقول المشروع إن الصور لا تُشارَك مع الخارج.** يمكن تشغيل كل نوع تحليل أو إيقافه من الواجهة؛ وتبقى الصور المستوردة حديثًا في الطابور ما دام النوع متوقفًا.",
          "البحث الدلالي الذي يستخدم نموذج CLIP متوقف افتراضيًا لأنه يحتاج أكبر تنزيل نماذج، نحو 340 MB بحسب التوثيق. ويقول التوثيق أيضًا إن الانتقال إلى ONNX Runtime في 2026 جعل التحليل أرخص بكثير من حزمة TensorFlow السابقة.",
          "إذا زاحم التحليل تقديم الصور فيمكن نقله إلى حاوية `photonix-ml` منفصلة، حتى على جهاز آخر. وهذه أرقام الذاكرة من التوثيق نفسه لصور عيّنة بدقة 20 ميغابكسل:"
        ],
        "columns": [
          "الإعداد",
          "الذاكرة الموصى بها"
        ],
        "rows": [
          {
            "الإعداد": "دون مصنِّفات",
            "الذاكرة الموصى بها": "1 GB"
          },
          {
            "الإعداد": "LOW_MEMORY=1 مع إيقاف اكتشاف الأجسام",
            "الذاكرة الموصى بها": "4 GB"
          },
          {
            "الإعداد": "LOW_MEMORY=1 مع تشغيل كل المصنِّفات",
            "الذاكرة الموصى بها": "5 GB أو أكثر (هامش ضئيل)"
          },
          {
            "الإعداد": "التخطيط الافتراضي",
            "الذاكرة الموصى بها": "أكثر من 6 GB"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب المشروع، يُبقي Photonix صورك وبيانات المكتبة على الجهاز الذي يشغّله، لكن الخادم ينزّل ملفات النماذج وبيانات الخرائط من الخارج.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تقول سياسة الخصوصية إن بيانات الحساب والبيانات الوصفية وبيانات التطبيق تبقى في قاعدة بيانات على تثبيتك الخاص، وإن تطبيقات العميل لا تحوي متتبِّعات ولا شيفرة إعلانية.",
          "عندما ينزّل الخادم نماذج تعلم آلي أو بلاطات خرائط، قد يسجّل المشروع أو الأطراف الثالثة المستضيفة للملفات هذه الطلبات بحسب سياسة الخصوصية. وقائمة النماذج علنية في [models.json](https://photonix.org/models.json).",
          "يسحب ملف compose التجريبي الصورة `photonixapp/photonix:latest` التي يعرض Docker Hub أنها دُفعت آخر مرة في 18 نوفمبر 2021، بينما حُدِّث الوسم `edge` في 21 ديسمبر 2026. ويصف التوثيق ميزات أحدث مثل بحث CLIP؛ ولم تتحقق PromptQuorum من الإصدار الذي يحوي كل ميزة.",
          "يستخدم ملف compose التجريبي `password` ككلمة مرور لقاعدة البيانات؛ غيّرها إذا كانت القاعدة قابلة للوصول من خارج شبكتك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix مقابل البدائل",
        "content": [
          "تغطي مكتبات الصور هذه المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Photonix",
            "اخترها إذا": "تريد مكتبة صور صغيرة مفتوحة المصدر بوسوم محلية وبحث CLIP وتقبل مشروعًا قبل 1.0",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها إذا": "تريد تطبيقات iPhone وAndroid مع نسخ احتياطي تلقائي للصور",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PhotoPrism](/ar/power-local-llm/photoprism-review)",
            "اخترها إذا": "تريد مدير صور بإصدار Community مجاني وعضويات مدفوعة اختيارية",
            "السعر": "إصدار مجاني، عضويات مدفوعة"
          },
          {
            "الأداة": "[LibrePhotos](/ar/power-local-llm/librephotos-review)",
            "اخترها إذا": "تريد مكتبة بترخيص MIT مع التعرف على الوجوه والبحث",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Photonix مجاني؟",
            "a": "نعم. هو مفتوح المصدر بترخيص AGPL-3.0 ولم نجد خطة مدفوعة. ويطلب المشروع الدعم عبر Patreon وGitHub Sponsors."
          },
          {
            "q": "هل يحتاج إلى GPU؟",
            "a": "تعرض الصفحات التي قرأتها PromptQuorum أرقام الذاكرة دون اشتراط GPU، ويوصف ملف Docker Compose التجريبي بأنه يعمل على x86 وARM بما فيها Raspberry Pi."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "يربط الموقع بصفحتين في App Store وGoogle Play، لكن الرابطين أعادا صفحة خطأ في 22 ديسمبر 2026. ويُستخدم Photonix في المتصفح."
          },
          {
            "q": "هل لا يزال يُصان؟",
            "a": "تلقّى الفرع الرئيسي إيداعات في 21 ديسمبر 2026 وحُدِّثت صورة Docker `edge` في اليوم نفسه. وآخر إصدار موسوم v0.24.0 يعود إلى 18 نوفمبر 2021، ويقول README إن المشروع غير مكتمل الميزات لإصدار 1.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Photonix المستضيفين الذاتيين الذين يريدون مكتبة صور مجانية مفتوحة المصدر بوسم محلي وبحث CLIP ولا يمانعون متابعة مشروع قبل 1.0.",
          "التحفظات: لا إصدار موسوم منذ 2021 بينما يسحب ملف compose صورة `latest` من 2021، وروابط تطبيقات الهاتف التي لم تعمل، وإضافة المستخدمين بسطر الأوامر، واحتياج أكثر من 6 GB من الذاكرة في التخطيط الافتراضي."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README والترخيص وملف compose التجريبي.",
          "[موقع Photonix](https://photonix.org/) — الميزات والعرض التجريبي.",
          "[دليل التثبيت](https://photonix.org/docs/installing/) — الإعداد وجدول الذاكرة.",
          "[الإعدادات](https://photonix.org/docs/configuration/) — أنواع التحليل ومتغيرات البيئة.",
          "[سياسة الخصوصية](https://photonix.org/privacy-policy/) — معالجة البيانات وبيانات الشركة.",
          "[وسوم Docker Hub](https://hub.docker.com/r/photonixapp/photonix/tags) — تواريخ الصور.",
          "[الإصدارات](https://github.com/photonixapp/photonix/releases) — آخر إصدار موسوم."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immich](/ar/power-local-llm/immich-review) — نسخ احتياطي للصور ذاتي الاستضافة مع تطبيقات للهاتف.",
          "[مراجعة PhotoPrism](/ar/power-local-llm/photoprism-review) — مدير صور بذكاء اصطناعي مدمج.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/photonix-review-hero-ko.webp",
    "title": "Photonix 리뷰: 로컬 AI를 갖춘 셀프 호스팅 사진 관리",
    "seoTitle": "Photonix 리뷰: 로컬 AI 셀프 호스팅 사진 관리",
    "intro": "Photonix는 내 서버에서 실행하는 오픈소스 사진 관리 도구입니다. 얼굴, 사물, 스타일, 색상, 위치를 분류하는 모델과 선택형 CLIP 검색 모델이 그 서버에서 실행됩니다. 이 리뷰에서는 설치 방법, 필요한 메모리, 특이한 릴리스 상태, 비교 대상을 다룹니다.",
    "metaDescription": "Photonix는 Docker Compose용 AGPL-3.0 사진 관리 도구로, 얼굴·사물·CLIP 검색 모델이 내 서버에서 실행됩니다. 태그된 최신 릴리스는 2021년입니다.",
    "twitterDescription": "Photonix 리뷰: 로컬 AI로 태그를 달고 검색하는 셀프 호스팅 사진 관리 도구. 자료를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "클라우드 서비스 없이 사진 모음에 태그를 달고 검색하고 싶고 Docker Compose를 쓸 수 있는 셀프 호스팅 사용자와 홈랩 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "photonix review",
    "targetKeywords": [
      "Photonix 리뷰",
      "Photonix Docker",
      "셀프 호스팅 사진 관리",
      "로컬 AI 사진 태그",
      "구글 포토 대안 오픈소스"
    ],
    "current_models_mentioned": [
      "CLIP"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Photonix는 머신러닝 분류 모델이 내 서버에서 실행되는 셀프 호스팅 사진 관리 도구입니다.** Docker Compose로 설치하며, 공식 사이트의 모바일 앱 링크는 확인 시점에 열리지 않았습니다. 태그된 최신 릴리스는 2021년이지만 GitHub의 코드는 계속 업데이트되고 있습니다. 이 리뷰는 공식 사이트, 문서, 저장소를 바탕으로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Photonix는 사진을 로컬에서 분석하나요?",
        "answer": "네. 프로젝트에 따르면 사물 감지는 Photonix 안에서 완결되어 이미지가 외부로 공유되지 않으며, 시맨틱 검색에는 로컬 CLIP 모델을 사용합니다.",
        "bullets": [
          "AGPL-3.0이며 무료입니다. 유료 요금제는 찾지 못했습니다.",
          "Docker Compose로 Raspberry Pi를 포함한 x86과 ARM에서 실행되며, 필요한 메모리는 약 1GB에서 6GB 이상까지입니다.",
          "태그된 최신 릴리스는 2021년의 v0.24.0이고, 메인 브랜치는 2026년 12월 21일에 업데이트되었습니다."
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
        "label": "Photonix 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-photonix"
      },
      {
        "label": "로컬 AI와 메모리",
        "anchor": "local-ai-and-memory"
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
            "text": "Photonix는 내 서버에서 사진 모음을 정리하고 태그를 달고 검색할 수 있게 해 주는 오픈소스 사진 관리 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진 폴더를 지정하면 실행 중인 컴퓨터에서 태그, 얼굴, 검색 기능이 추가됩니다."
          }
        ],
        "items": [
          "분류 모델은 얼굴, 사물, 스타일, 색상, 위치, 달력 이벤트를 다루고, 시맨틱 검색에는 CLIP 모델을 사용합니다.",
          "Docker Compose로 설치하며, 첫 관리자 사용자와 라이브러리는 브라우저에서 만듭니다.",
          "문서에 따르면 필요한 메모리는 분류 모델이 없을 때 약 1GB, 기본 구성에서는 6GB 이상입니다.",
          "태그된 최신 릴리스 v0.24.0은 2021년 11월 18일에 나왔으며, README는 1.0 기준으로는 아직 기능이 완성되지 않았다고 밝힙니다.",
          "공식 사이트의 스토어 링크는 2026년 12월 22일 확인 시점에 열리지 않았습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Photonix 설치 방법",
        "content": [
          "**Docker와 Docker Compose를 설치하고, 예제 compose 파일을 내려받아 `data/photos` 폴더를 만든 뒤, `docker compose up -d`를 실행하고 `http://localhost:8888`을 엽니다.** 브라우저의 첫 실행 안내에서 관리자 사용자와 첫 라이브러리를 만들 수 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[photonix.org](https://photonix.org/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Photonix](https://github.com/photonixapp/photonix)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[설치 가이드](https://photonix.org/docs/installing/)"
          },
          {
            "항목": "설정",
            "링크": "[설정 레퍼런스](https://photonix.org/docs/configuration/)"
          },
          {
            "항목": "라이브 데모",
            "링크": "[demo.photonix.org](https://demo.photonix.org/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Photonix 개인정보 처리방침](https://photonix.org/privacy-policy/)"
          }
        ],
        "note": "터미널과 Docker가 필요하며, 2026년 12월 22일 기준으로 설치 프로그램이나 호스팅 옵션은 나와 있지 않았습니다. 사용자와 라이브러리 추가는 문서에 따르면 명령줄로 합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Photonix"
        ],
        "rows": [
          {
            "항목": "버전",
            "Photonix": "v0.24.0, 2021년 11월 18일 공개"
          },
          {
            "항목": "최근 업데이트",
            "Photonix": "2026년 12월 21일 (메인 브랜치)"
          },
          {
            "항목": "라이선스",
            "Photonix": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Photonix": "Docker(Linux x86·ARM), Raspberry Pi, 모든 브라우저"
          },
          {
            "항목": "하드웨어",
            "Photonix": "분류 모델 없이 약 1GB, 기본 구성은 6GB 이상"
          },
          {
            "항목": "모바일 앱",
            "Photonix": "공식 사이트의 스토어 링크가 열리지 않음"
          },
          {
            "항목": "가격",
            "Photonix": "무료, Patreon·GitHub Sponsors로 후원 가능"
          },
          {
            "항목": "회사",
            "Photonix": "Epix Studios Limited(영국)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-photonix",
        "title": "Photonix가 하는 일",
        "content": [
          "**Photonix는 내 서버에서 사진 모음을 정리하고, 클라우드 서비스 없이 태그, 얼굴, 검색 기능을 더해 줍니다.** 예를 들어 집 NAS에 쌓인 가족 사진 폴더를 지정하면 사진을 가져오고, 백그라운드 분석이 사물, 얼굴, 스타일, 색상, 위치, 달력 이벤트 태그를 붙입니다(문서 기준).",
          "라이브러리는 비공개로 두거나 사용자끼리 공유할 수 있습니다. 프로젝트는 같은 사진의 RAW, JPEG, 편집본을 하나의 항목으로 추적하는 기능도 설명합니다.",
          "사용자와 라이브러리 추가는 아직 명령줄로 합니다. README는 프로젝트가 개발 중이며 1.0 버전 기준으로는 기능이 완성되지 않았다고 밝힙니다."
        ]
      },
      "details": {
        "id": "local-ai-and-memory",
        "title": "로컬 AI 분석과 메모리",
        "content": [
          "**분석 모델은 Photonix 컨테이너 안에서 실행되며, 프로젝트에 따르면 이미지는 외부로 공유되지 않습니다.** 분석 종류별로 화면에서 켜고 끌 수 있고, 꺼 둔 동안 가져온 사진은 대기열에 남습니다.",
          "CLIP 모델을 쓰는 시맨틱 검색은 가장 큰 모델 다운로드(문서 기준 약 340MB)가 필요해 기본적으로 꺼져 있습니다. 문서는 또 2026년 ONNX Runtime 전환으로 이전 TensorFlow 기반보다 분석 부담이 크게 줄었다고 설명합니다.",
          "분석이 사진 제공과 자원을 다투면 별도의 `photonix-ml` 컨테이너로 옮길 수 있으며, 다른 컴퓨터에 두어도 됩니다. 다음은 20메가픽셀 샘플 사진 기준으로 문서가 직접 제시한 RAM 수치입니다."
        ],
        "columns": [
          "구성",
          "권장 RAM"
        ],
        "rows": [
          {
            "구성": "분류 모델 없음",
            "권장 RAM": "1GB"
          },
          {
            "구성": "LOW_MEMORY=1, 사물 감지 끔",
            "권장 RAM": "4GB"
          },
          {
            "구성": "LOW_MEMORY=1, 모든 분류 켬",
            "권장 RAM": "5GB 이상(여유 적음)"
          },
          {
            "구성": "기본 구성",
            "권장 RAM": "6GB 이상"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 Photonix는 사진과 라이브러리 데이터를 실행 중인 컴퓨터에 두지만, 서버는 모델 파일과 지도 데이터를 외부에서 내려받습니다.** PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "개인정보 처리방침에 따르면 계정, 메타데이터, 앱 데이터는 내 설치 환경의 데이터베이스에 남고, 클라이언트 앱에는 트래커나 광고 코드가 없습니다.",
          "개인정보 처리방침에 따르면 서버가 머신러닝 모델이나 지도 타일을 내려받을 때, 그 요청은 프로젝트나 파일을 호스팅하는 제3자가 기록할 수 있습니다. 모델 목록은 [models.json](https://photonix.org/models.json)에 공개되어 있습니다.",
          "예제 compose 파일은 `photonixapp/photonix:latest`를 가져오는데, Docker Hub에는 마지막 푸시가 2021년 11월 18일로 표시되고 `edge` 태그는 2026년 12월 21일에 업데이트되었습니다. 문서는 CLIP 검색 같은 더 새로운 기능을 설명하며, 어느 빌드에 어떤 기능이 들어 있는지는 PromptQuorum이 확인하지 않았습니다.",
          "예제 compose 파일은 데이터베이스 비밀번호로 `password`를 씁니다. 데이터베이스가 내 네트워크 밖에서 접근 가능하다면 바꾸십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Photonix와 대안 비교",
        "content": [
          "다음 사진 라이브러리는 같은 영역을 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Photonix",
            "이럴 때 선택": "로컬 태그와 CLIP 검색을 갖춘 작은 오픈소스 사진 라이브러리를 원하고, 1.0 이전 프로젝트를 감수할 수 있음",
            "가격": "무료"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "자동 사진 백업이 되는 iPhone·Android 앱을 원함",
            "가격": "무료"
          },
          {
            "도구": "[PhotoPrism](/ko/power-local-llm/photoprism-review)",
            "이럴 때 선택": "무료 Community 에디션과 선택형 유료 멤버십이 있는 사진 관리 도구를 원함",
            "가격": "무료 에디션, 유료 멤버십"
          },
          {
            "도구": "[LibrePhotos](/ko/power-local-llm/librephotos-review)",
            "이럴 때 선택": "얼굴 인식과 검색을 갖춘 MIT 라이선스 라이브러리를 원함",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Photonix는 무료인가요?",
            "a": "네. AGPL-3.0 오픈소스이며 유료 요금제는 찾지 못했습니다. 프로젝트는 Patreon과 GitHub Sponsors로 후원을 받습니다."
          },
          {
            "q": "GPU가 필요한가요?",
            "a": "PromptQuorum이 읽은 페이지에는 RAM 수치만 있고 GPU 요건은 없으며, 예제 Docker Compose 파일은 Raspberry Pi를 포함한 x86과 ARM에서 동작한다고 설명됩니다."
          },
          {
            "q": "모바일 앱이 있나요?",
            "a": "공식 사이트에 App Store와 Google Play 링크가 있지만, 두 링크 모두 2026년 12월 22일에 오류 페이지를 반환했습니다. Photonix는 브라우저에서 사용합니다."
          },
          {
            "q": "아직 유지보수되고 있나요?",
            "a": "메인 브랜치에는 2026년 12월 21일에 커밋이 있었고, `edge` Docker 이미지도 같은 날 업데이트되었습니다. 태그된 최신 릴리스 v0.24.0은 2021년 11월 18일에 나왔으며, README는 1.0 기준으로는 기능이 완성되지 않았다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Photonix는 로컬 태그와 CLIP 검색을 갖춘 무료 오픈소스 사진 라이브러리를 원하고, 1.0 이전 프로젝트의 변화를 지켜볼 수 있는 셀프 호스팅 사용자에게 맞습니다.",
          "유의할 점은 compose 파일이 2021년의 `latest` 이미지를 가져오는데 2021년 이후 태그된 릴리스가 없다는 것, 모바일 앱 링크가 열리지 않았다는 것, 사용자 추가를 명령줄로 해야 한다는 것, 기본 구성에서 6GB 이상의 메모리가 필요하다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/photonixapp/photonix) — README, 라이선스, 예제 compose 파일.",
          "[Photonix 공식 사이트](https://photonix.org/) — 기능과 데모.",
          "[설치 가이드](https://photonix.org/docs/installing/) — 설치 절차와 메모리 표.",
          "[설정](https://photonix.org/docs/configuration/) — 분석 종류와 환경 변수.",
          "[개인정보 처리방침](https://photonix.org/privacy-policy/) — 데이터 처리와 회사 정보.",
          "[Docker Hub 태그](https://hub.docker.com/r/photonixapp/photonix/tags) — 이미지 날짜.",
          "[릴리스](https://github.com/photonixapp/photonix/releases) — 태그된 최신 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immich 리뷰](/ko/power-local-llm/immich-review) — 모바일 앱이 있는 셀프 호스팅 사진 백업.",
          "[PhotoPrism 리뷰](/ko/power-local-llm/photoprism-review) — AI를 내장한 사진 관리 도구.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
