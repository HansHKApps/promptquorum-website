// Nosia Review: open-source AI assistant for your own notes and documents (Dilolabs), Mac app + Docker installs
// Slug: nosia-review
// Facts read 2026-12-25: nosia.ai/en/ and nosia.ai/engagement/, github.com/dilolabs/nosia (README, docs/native-local.md, releases, commits), dilolabs.fr/about and /privacy. Not hands-on tested. No pictures (owner rule 2026-12-25).
// No dollar prices in text: no currency fallback note needed.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://nosia.ai/en/",
    "nugget": {
      "angle": "Mac setup downloads about 6.94 GB of models",
      "fact": "The website's English page says the first Mac setup needs internet and downloads about 6.94 GB for the two default models, and that the Mac needs Apple M1 or later and macOS 26.5.",
      "sourceUrl": "https://nosia.ai/en/",
      "readDate": "2026-12-25"
    },
    "title": "Nosia Review: Mac Setup Downloads About 6.94 GB of Models",
    "seoTitle": "Nosia: Mac Setup Downloads About 6.94 GB of Local Models",
    "intro": "[Nosia](https://nosia.ai/en/) is a free, MIT-licensed AI assistant that answers from your own notes and documents and shows the sources, according to its maker, Dilolabs. It has a Mac app that runs its AI on the Mac, plus Docker installs for Linux, Windows and teams. Per the website, the Mac setup downloads about 6.94 GB for two default models and needs Apple silicon with macOS 26.5 or later. This review rests on the website, the GitHub repository, the releases and the Dilolabs legal pages; PromptQuorum has not installed or tested Nosia.",
    "metaDescription": "Nosia is a free MIT assistant for your own notes and documents. Per its site, the Mac setup downloads about 6.94 GB and needs Apple silicon and macOS 26.5.",
    "twitterDescription": "Nosia review: free open-source local AI assistant for your documents. Its site says the Mac setup downloads about 6.94 GB of models. Sources read, not tested.",
    "audience": "Mac, Linux and Windows users and small teams who want to know what Nosia needs, and what its maker documents about privacy, before they install it.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "nosia review",
      "nosia ai mac",
      "local ai document assistant",
      "self-hosted rag docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia is a free, MIT-licensed assistant that answers from your own notes and documents; its Mac app runs the AI on the Mac, and Docker installs cover Linux, Windows and teams.** **Per its website, the Mac setup downloads about 6.94 GB of models and needs Apple silicon with macOS 26.5 or later.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does Nosia need on a Mac?",
        "answer": "Per its website, an Apple M1 chip or later, macOS 26.5 or later and about 16 GB of memory or more for the included AI. The first setup needs internet and downloads about 6.94 GB; Intel Macs are not supported.",
        "bullets": [
          "MIT licence; free to install, while hosted services and support are not necessarily free.",
          "Latest release read: v0.7.1, published on 2 December 2026; the website offers the v0.7.0 Mac download.",
          "Linux (Debian, Ubuntu) and Windows 10 or 11 use install scripts and Docker."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Nosia",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Nosia",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Nosia Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "Nosia is an assistant that answers questions from your own notes and documents and shows its sources."
          },
          {
            "type": "plain-terms",
            "text": "You install the Mac app or a Docker setup, import notes or documents, and ask questions; the website says relevant passages are retrieved before an answer is written."
          }
        ],
        "items": [
          "Free to install and MIT-licensed; hosted services and support are not necessarily free, per the website.",
          "The Mac app needs Apple silicon, macOS 26.5 or later and about 16 GB of memory for the included AI.",
          "First Mac setup downloads about 6.94 GB for two default models.",
          "Built by Dilolabs; nosia.ai links no privacy policy of its own."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Nosia",
        "content": "**Check the Mac requirements, the first-run download and the missing privacy page before you rely on Nosia for private documents.**",
        "items": [
          "Mac requirements: per the [website](https://nosia.ai/en/), Apple M1 or later, macOS 26.5 or later and about 16 GB of memory or more for the included AI; the app is not intended for Intel Macs.",
          "First run: setup needs internet and downloads about 6.94 GB for the two default models, per the website; it shows progress and lets you cancel.",
          "Linux and Windows: per the website and the [repository](https://github.com/dilolabs/nosia), Debian or Ubuntu, or Windows 10 or 11 with Docker Desktop, install through a script from get.nosia.ai; the website advises reading any script before running it.",
          "System prompts: per the website, macOS may ask for an administrator password, network access and Keychain access during setup.",
          "Privacy documents: nosia.ai links no privacy policy, and the policy on the maker's [site](https://dilolabs.fr/privacy) does not mention Nosia (read on 25 December 2026)."
        ],
        "note": "Read on 25 December 2026. Requirements and downloads can change."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Nosia",
        "content": [
          "**Download the Mac app from the website or the release page; use the install scripts for Linux and Windows.** The website offers the v0.7.0 Mac download."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://nosia.ai/en/)"
          },
          {
            "Item": "Mac download",
            "Link": "[Mac download](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/dilolabs/nosia)"
          },
          {
            "Item": "Release notes",
            "Link": "[Release notes](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "Item": "Maker legal notice",
            "Link": "[Maker legal notice](https://dilolabs.fr/about)"
          },
          {
            "Item": "Docker Hub",
            "Link": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "The latest GitHub release read was v0.7.1, which lists no downloadable files; the Mac download is attached to v0.7.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Nosia"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Nosia": "v0.7.1 (website Mac download: v0.7.0)"
          },
          {
            "Attribute": "Last updated",
            "Nosia": "2 December 2026 (release v0.7.1)"
          },
          {
            "Attribute": "Licence",
            "Nosia": "MIT"
          },
          {
            "Attribute": "Systems",
            "Nosia": "macOS (Apple silicon), Debian, Ubuntu, Windows 10 or 11"
          },
          {
            "Attribute": "Price",
            "Nosia": "Free to install; hosted services and support not necessarily free"
          },
          {
            "Attribute": "Engine",
            "Nosia": "Bundled models on the Mac; your own models on a server"
          },
          {
            "Attribute": "Maker",
            "Nosia": "Dilolabs, Rouen, France (per its legal notice)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Nosia Does",
        "content": [
          "**Nosia answers questions from your own notes and documents and shows the sources it used.** Per the website, relevant passages are retrieved before an answer is written; the Mac app imports documents such as PDFs and Markdown note folders.",
          "The README describes a self-hosted platform that also offers an OpenAI-compatible API, connections to tools through the Model Context Protocol, a shared Notes workspace and accounts that separate data."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Nosia is hybrid: the Mac workspace runs on the Mac, while servers and external connections depend on how you set them up.**"
        ],
        "columns": [
          "Setup",
          "What the project says"
        ],
        "rows": [
          {
            "Setup": "On this Mac",
            "What the project says": "AI runs on your computer; files stay there"
          },
          {
            "Setup": "Mac default models",
            "What the project says": "Olala for chat, BGE-M3 for search (website)"
          },
          {
            "Setup": "Server install",
            "What the project says": "Docker Compose on infrastructure you manage"
          },
          {
            "Setup": "Server default models",
            "What the project says": "IBM Granite 4.0 H Tiny plus Granite embeddings (README)"
          },
          {
            "Setup": "Other models",
            "What the project says": "Any model from Docker Hub AI via LLM_MODEL (README)"
          },
          {
            "Setup": "External connections",
            "What the project says": "Nosia Cloud, other servers, MCP tools: data flow varies"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**For the On this Mac workspace, the website says the AI runs on your computer and your conversations and documents are stored there.** We did not inspect network traffic to check this."
        ],
        "items": [
          "For Nosia Cloud, another server or external connections, the website says where data is processed depends on that workspace and its configuration.",
          "The website advises reviewing the permissions and data sent to each MCP tool connection.",
          "The website and README make no statement about telemetry or update checks, and nosia.ai links no privacy policy.",
          "The website warns that Nosia can make mistakes or misread a document and tells readers to check important information.",
          "The website says closing the window keeps Nosia running, and quitting stops its local services."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia vs. Alternatives",
        "content": [
          "These document-chat tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Nosia",
            "Pick it when": "You want a Mac app or Docker setup for notes and documents",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app with a built-in vector store",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Kotaemon](/power-local-llm/kotaemon-review)",
            "Pick it when": "You want a web UI with cited answers",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[PrivateGPT](/power-local-llm/privategpt-review)",
            "Pick it when": "You want a private RAG API on local model servers",
            "Price": "Free; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Nosia free?",
            "a": "Nosia is free to install and its code is open under the MIT licence. According to the website, hosted services and support are not necessarily free, and it lists no prices."
          },
          {
            "q": "Does Nosia work offline?",
            "a": "Setup needs internet to download about 6.94 GB of models. After that, the website says the On this Mac workspace runs the AI on your computer; it does not state offline use explicitly."
          },
          {
            "q": "Does Nosia run on Windows or Intel Macs?",
            "a": "Windows 10 or 11 works through Docker Desktop and an install script, per the website. The Mac app is not intended for Intel Macs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Nosia suits Apple silicon Mac users on macOS 26.5 or later with about 16 GB of memory, and teams comfortable with Docker, who want to ask questions of their own notes and documents.",
          "Answer quality and the maker's privacy statements were not tested here, and nosia.ai links no privacy policy of its own."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nosia website](https://nosia.ai/en/) — product description, requirements and install steps.",
          "[GitHub repository](https://github.com/dilolabs/nosia) — README, licence and install scripts.",
          "[Release v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — latest release and date.",
          "[Mac download v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — disk image offered by the website.",
          "[Native local runtime notes](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — how the Mac app runs the server image.",
          "[Dilolabs legal notice](https://dilolabs.fr/about) — maker, address and country.",
          "[Dilolabs privacy policy](https://dilolabs.fr/privacy) — policy of the maker's own site; it does not mention Nosia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AnythingLLM review](/power-local-llm/anythingllm-review) — desktop document chat.",
          "[Kotaemon review](/power-local-llm/kotaemon-review) — web UI with cited answers.",
          "[PrivateGPT review](/power-local-llm/privategpt-review) — private RAG API layer.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosia Review: Mac-Einrichtung lädt rund 6,94 GB Modelle",
    "seoTitle": "Nosia: Mac-Einrichtung lädt rund 6,94 GB lokale Modelle",
    "intro": "[Nosia](https://nosia.ai/en/) ist laut seinem Entwickler Dilolabs ein kostenloser KI-Assistent unter MIT-Lizenz, der aus Ihren eigenen Notizen und Dokumenten antwortet und die Quellen zeigt. Es gibt eine Mac-App, die die KI auf dem Mac ausführt, sowie Docker-Installationen für Linux, Windows und Teams. Laut Website lädt die Mac-Einrichtung rund 6,94 GB für zwei Standardmodelle und braucht Apple Silicon mit macOS 26.5 oder neuer. Grundlage sind Website, GitHub-Repository, Releases und die Rechtstexte von Dilolabs; PromptQuorum hat Nosia nicht installiert oder getestet.",
    "metaDescription": "Nosia ist ein freier MIT-Assistent für Ihre Notizen und Dokumente. Laut Website lädt die Mac-Einrichtung 6,94 GB; nötig: Apple Silicon, macOS 26.5.",
    "twitterDescription": "Nosia Review: kostenloser Open-Source-Assistent mit lokaler KI für Ihre Dokumente. Laut Website lädt die Mac-Einrichtung rund 6,94 GB Modelle. Quellen gelesen, nicht getestet.",
    "audience": "Nutzer von Mac, Linux und Windows sowie kleine Teams, die vor der Installation wissen wollen, was Nosia braucht und was der Entwickler zum Datenschutz dokumentiert.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "nosia review",
      "nosia ai mac",
      "lokaler ki dokumentenassistent",
      "selbst gehostetes rag docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia ist ein kostenloser Assistent unter MIT-Lizenz, der aus Ihren eigenen Notizen und Dokumenten antwortet; die Mac-App führt die KI auf dem Mac aus, Docker-Installationen decken Linux, Windows und Teams ab.** **Laut Website lädt die Mac-Einrichtung rund 6,94 GB Modelle und braucht Apple Silicon mit macOS 26.5 oder neuer.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was braucht Nosia auf einem Mac?",
        "answer": "Laut Website einen Apple-M1-Chip oder neuer, macOS 26.5 oder neuer und etwa 16 GB Arbeitsspeicher oder mehr für die enthaltene KI. Die erste Einrichtung braucht Internet und lädt rund 6,94 GB; Intel-Macs werden nicht unterstützt.",
        "bullets": [
          "MIT-Lizenz; kostenlos zu installieren, gehostete Dienste und Support sind nicht zwingend kostenlos.",
          "Zuletzt gelesene Version: v0.7.1 vom 2. Dezember 2026; die Website bietet den Mac-Download v0.7.0 an.",
          "Linux (Debian, Ubuntu) und Windows 10 oder 11 nutzen Installationsskripte und Docker."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Nosia installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Nosia bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Nosia macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "Nosia ist ein Assistent, der Fragen aus Ihren eigenen Notizen und Dokumenten beantwortet und seine Quellen zeigt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die Mac-App oder ein Docker-Setup, importieren Notizen oder Dokumente und stellen Fragen; laut Website werden passende Passagen abgerufen, bevor eine Antwort entsteht."
          }
        ],
        "items": [
          "Kostenlos zu installieren und unter MIT-Lizenz; gehostete Dienste und Support sind laut Website nicht zwingend kostenlos.",
          "Die Mac-App braucht Apple Silicon, macOS 26.5 oder neuer und etwa 16 GB Arbeitsspeicher für die enthaltene KI.",
          "Die erste Mac-Einrichtung lädt rund 6,94 GB für zwei Standardmodelle.",
          "Entwickelt von Dilolabs; nosia.ai verlinkt keine eigene Datenschutzerklärung."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Nosia installieren",
        "content": "**Prüfen Sie Mac-Anforderungen, Erst-Download und die fehlende Datenschutzseite, bevor Sie Nosia für private Dokumente einsetzen.**",
        "items": [
          "Mac-Anforderungen: Laut [Website](https://nosia.ai/en/) Apple M1 oder neuer, macOS 26.5 oder neuer und etwa 16 GB Arbeitsspeicher oder mehr für die enthaltene KI; die App ist nicht für Intel-Macs gedacht.",
          "Erster Start: Die Einrichtung braucht laut Website Internet und lädt rund 6,94 GB für die zwei Standardmodelle; sie zeigt den Fortschritt und lässt sich abbrechen.",
          "Linux und Windows: Laut Website und [Repository](https://github.com/dilolabs/nosia) wird unter Debian, Ubuntu oder Windows 10 und 11 mit Docker Desktop per Skript von get.nosia.ai installiert; die Website rät, jedes Skript vor dem Ausführen zu lesen.",
          "Systemabfragen: Laut Website kann macOS bei der Einrichtung nach Administratorpasswort, Netzwerkzugriff und Zugriff auf den Schlüsselbund fragen.",
          "Datenschutzdokumente: nosia.ai verlinkt keine Datenschutzerklärung, und die Erklärung auf der [Seite des Entwicklers](https://dilolabs.fr/privacy) erwähnt Nosia nicht (gelesen am 25. Dezember 2026)."
        ],
        "note": "Gelesen am 25. Dezember 2026. Anforderungen und Downloads können sich ändern."
      },
      "getIt": {
        "id": "get-it",
        "title": "Nosia bekommen",
        "content": [
          "**Laden Sie die Mac-App von der Website oder der Release-Seite; für Linux und Windows gibt es Installationsskripte.** Die Website bietet den Mac-Download v0.7.0 an."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://nosia.ai/en/)"
          },
          {
            "Eintrag": "Mac-Download",
            "Link": "[Mac-Download](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/dilolabs/nosia)"
          },
          {
            "Eintrag": "Versionshinweise",
            "Link": "[Versionshinweise](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "Eintrag": "Lizenz",
            "Link": "[Lizenz](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "Eintrag": "Impressum des Entwicklers",
            "Link": "[Impressum des Entwicklers](https://dilolabs.fr/about)"
          },
          {
            "Eintrag": "Docker Hub",
            "Link": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "Das zuletzt gelesene GitHub-Release v0.7.1 listet keine Download-Dateien; der Mac-Download hängt an v0.7.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Nosia"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Nosia": "v0.7.1 (Mac-Download der Website: v0.7.0)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Nosia": "2. Dezember 2026 (Release v0.7.1)"
          },
          {
            "Merkmal": "Lizenz",
            "Nosia": "MIT"
          },
          {
            "Merkmal": "Systeme",
            "Nosia": "macOS (Apple Silicon), Debian, Ubuntu, Windows 10 oder 11"
          },
          {
            "Merkmal": "Preis",
            "Nosia": "Kostenlos zu installieren; gehostete Dienste und Support nicht zwingend kostenlos"
          },
          {
            "Merkmal": "Engine",
            "Nosia": "Mitgelieferte Modelle auf dem Mac; eigene Modelle auf einem Server"
          },
          {
            "Merkmal": "Entwickler",
            "Nosia": "Dilolabs, Rouen, Frankreich (laut Impressum)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Nosia macht",
        "content": [
          "**Nosia beantwortet Fragen aus Ihren eigenen Notizen und Dokumenten und zeigt die genutzten Quellen.** Laut Website werden passende Passagen abgerufen, bevor eine Antwort entsteht; die Mac-App importiert Dokumente wie PDFs und Markdown-Notizordner.",
          "Das README beschreibt eine selbst gehostete Plattform, die zudem eine OpenAI-kompatible API, Verbindungen zu Werkzeugen über das Model Context Protocol, einen gemeinsamen Notizbereich und Konten zur Trennung der Daten bietet."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Nosia ist hybrid: Der Mac-Arbeitsbereich läuft auf dem Mac, Server und externe Verbindungen hängen von Ihrer Einrichtung ab.**"
        ],
        "columns": [
          "Setup",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Setup": "Auf diesem Mac",
            "Laut Projekt": "KI läuft auf Ihrem Computer; Dateien bleiben dort"
          },
          {
            "Setup": "Mac-Standardmodelle",
            "Laut Projekt": "Olala für Chat, BGE-M3 für Suche (Website)"
          },
          {
            "Setup": "Server-Installation",
            "Laut Projekt": "Docker Compose auf eigener Infrastruktur"
          },
          {
            "Setup": "Server-Standardmodelle",
            "Laut Projekt": "IBM Granite 4.0 H Tiny plus Granite-Embeddings (README)"
          },
          {
            "Setup": "Andere Modelle",
            "Laut Projekt": "Beliebiges Modell von Docker Hub AI per LLM_MODEL (README)"
          },
          {
            "Setup": "Externe Verbindungen",
            "Laut Projekt": "Nosia Cloud, andere Server, MCP-Werkzeuge: Datenfluss variiert"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Für den Arbeitsbereich „Auf diesem Mac“ sagt die Website, die KI laufe auf Ihrem Computer und Ihre Unterhaltungen und Dokumente würden dort gespeichert.** Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Bei Nosia Cloud, einem anderen Server oder externen Verbindungen hängt laut Website von diesem Arbeitsbereich und seiner Konfiguration ab, wo Daten verarbeitet werden.",
          "Die Website rät, die Berechtigungen und die gesendeten Daten jeder MCP-Werkzeugverbindung zu prüfen.",
          "Website und README treffen keine Aussage zu Telemetrie oder Update-Prüfungen, und nosia.ai verlinkt keine Datenschutzerklärung.",
          "Die Website warnt, dass Nosia Fehler machen oder ein Dokument falsch lesen kann, und rät, wichtige Angaben zu prüfen.",
          "Laut Website lässt das Schließen des Fensters Nosia weiterlaufen, das Beenden stoppt die lokalen Dienste."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia im Vergleich",
        "content": [
          "Diese Werkzeuge für Dokumenten-Chat stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Besser, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Nosia",
            "Besser, wenn": "Sie eine Mac-App oder ein Docker-Setup für Notizen und Dokumente wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Besser, wenn": "Sie eine Desktop-App mit eingebautem Vektorspeicher wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Kotaemon](/de/power-local-llm/kotaemon-review)",
            "Besser, wenn": "Sie eine Weboberfläche mit belegten Antworten wollen",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Werkzeug": "[PrivateGPT](/de/power-local-llm/privategpt-review)",
            "Besser, wenn": "Sie eine private RAG-API auf lokalen Modellservern wollen",
            "Preis": "Kostenlos; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Nosia kostenlos?",
            "a": "Nosia ist kostenlos zu installieren, der Code steht unter MIT-Lizenz. Laut Website sind gehostete Dienste und Support nicht zwingend kostenlos; Preise nennt sie nicht."
          },
          {
            "q": "Funktioniert Nosia offline?",
            "a": "Die Einrichtung braucht Internet für rund 6,94 GB Modelle. Danach führt laut Website der Arbeitsbereich „Auf diesem Mac“ die KI auf Ihrem Computer aus; die Offline-Nutzung nennt sie nicht ausdrücklich."
          },
          {
            "q": "Läuft Nosia unter Windows oder auf Intel-Macs?",
            "a": "Windows 10 oder 11 funktioniert laut Website über Docker Desktop und ein Installationsskript. Die Mac-App ist nicht für Intel-Macs gedacht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Nosia eignet sich für Nutzer von Macs mit Apple Silicon, macOS 26.5 oder neuer und etwa 16 GB Arbeitsspeicher sowie für Teams, die mit Docker zurechtkommen und Fragen an eigene Notizen und Dokumente stellen wollen.",
          "Antwortqualität und die Datenschutzaussagen des Entwicklers wurden hier nicht getestet, und nosia.ai verlinkt keine eigene Datenschutzerklärung."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Nosia](https://nosia.ai/en/) — Produktbeschreibung, Anforderungen und Installationsschritte.",
          "[GitHub-Repository](https://github.com/dilolabs/nosia) — README, Lizenz und Installationsskripte.",
          "[Release v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — aktuelles Release und Datum.",
          "[Mac-Download v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — von der Website angebotenes Disk-Image.",
          "[Hinweise zur lokalen Laufzeit](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — wie die Mac-App das Server-Image startet.",
          "[Impressum von Dilolabs](https://dilolabs.fr/about) — Entwickler, Adresse und Land.",
          "[Datenschutzerklärung von Dilolabs](https://dilolabs.fr/privacy) — Erklärung der Entwickler-Website; sie erwähnt Nosia nicht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AnythingLLM im Überblick](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat auf dem Desktop.",
          "[Kotaemon im Überblick](/de/power-local-llm/kotaemon-review) — Weboberfläche mit belegten Antworten.",
          "[PrivateGPT im Überblick](/de/power-local-llm/privategpt-review) — private RAG-API-Schicht.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosia: la configuración en Mac descarga unos 6,94 GB de modelos",
    "seoTitle": "Nosia: en Mac se descargan unos 6,94 GB de modelos locales",
    "intro": "[Nosia](https://nosia.ai/en/) es, según su desarrollador Dilolabs, un asistente de IA gratuito con licencia MIT que responde a partir de tus propias notas y documentos y muestra las fuentes. Tiene una app para Mac que ejecuta la IA en el Mac, además de instalaciones con Docker para Linux, Windows y equipos. Según el sitio web, la configuración en Mac descarga unos 6,94 GB para dos modelos predeterminados y requiere Apple silicon con macOS 26.5 o posterior. Esta reseña se basa en el sitio web, el repositorio de GitHub, las versiones y las páginas legales de Dilolabs; PromptQuorum no ha instalado ni probado Nosia.",
    "metaDescription": "Nosia es un asistente gratuito con licencia MIT para tus notas y documentos. Según su web, en Mac descarga 6,94 GB y requiere Apple silicon y macOS 26.5.",
    "twitterDescription": "Reseña de Nosia: asistente de código abierto gratuito con IA local para tus documentos. Su web indica unos 6,94 GB de modelos en Mac. Fuentes leídas, sin probar.",
    "audience": "Usuarios de Mac, Linux y Windows y equipos pequeños que quieren saber qué exige Nosia y qué documenta su desarrollador sobre privacidad antes de instalarlo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "reseña nosia",
      "nosia ai mac",
      "asistente de documentos con ia local",
      "rag autoalojado docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia es un asistente gratuito con licencia MIT que responde a partir de tus propias notas y documentos; su app para Mac ejecuta la IA en el Mac, y las instalaciones con Docker cubren Linux, Windows y equipos.** **Según su sitio web, la configuración en Mac descarga unos 6,94 GB de modelos y requiere Apple silicon con macOS 26.5 o posterior.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué necesita Nosia en un Mac?",
        "answer": "Según su sitio web, un chip Apple M1 o posterior, macOS 26.5 o posterior y unos 16 GB de memoria o más para la IA incluida. La primera configuración requiere internet y descarga unos 6,94 GB; los Mac con Intel no son compatibles.",
        "bullets": [
          "Licencia MIT; gratis de instalar, aunque los servicios alojados y el soporte no son necesariamente gratuitos.",
          "Última versión leída: v0.7.1, publicada el 2 de diciembre de 2026; el sitio ofrece la descarga para Mac v0.7.0.",
          "Linux (Debian, Ubuntu) y Windows 10 u 11 usan scripts de instalación y Docker."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Nosia",
        "anchor": "before-you-install"
      },
      {
        "label": "Cómo obtener Nosia",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Nosia",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "Nosia es un asistente que responde preguntas a partir de tus propias notas y documentos y muestra sus fuentes."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app para Mac o una configuración con Docker, importas notas o documentos y haces preguntas; según el sitio web, se recuperan los pasajes relevantes antes de redactar una respuesta."
          }
        ],
        "items": [
          "Gratis de instalar y con licencia MIT; según el sitio web, los servicios alojados y el soporte no son necesariamente gratuitos.",
          "La app para Mac requiere Apple silicon, macOS 26.5 o posterior y unos 16 GB de memoria para la IA incluida.",
          "La primera configuración en Mac descarga unos 6,94 GB para dos modelos predeterminados.",
          "Desarrollada por Dilolabs; nosia.ai no enlaza ninguna política de privacidad propia."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Nosia",
        "content": "**Revisa los requisitos en Mac, la descarga inicial y la falta de una página de privacidad antes de confiar documentos privados a Nosia.**",
        "items": [
          "Requisitos en Mac: según el [sitio web](https://nosia.ai/en/), Apple M1 o posterior, macOS 26.5 o posterior y unos 16 GB de memoria o más para la IA incluida; la app no está pensada para Mac con Intel.",
          "Primer arranque: según el sitio web, la configuración requiere internet y descarga unos 6,94 GB para los dos modelos predeterminados; muestra el progreso y permite cancelar.",
          "Linux y Windows: según el sitio web y el [repositorio](https://github.com/dilolabs/nosia), Debian, Ubuntu o Windows 10 y 11 con Docker Desktop se instalan con un script de get.nosia.ai; el sitio aconseja leer cualquier script antes de ejecutarlo.",
          "Avisos del sistema: según el sitio web, macOS puede pedir la contraseña de administrador, acceso a la red y acceso al llavero durante la configuración.",
          "Documentos de privacidad: nosia.ai no enlaza ninguna política de privacidad, y la del [sitio del desarrollador](https://dilolabs.fr/privacy) no menciona Nosia (leída el 25 de diciembre de 2026)."
        ],
        "note": "Leído el 25 de diciembre de 2026. Los requisitos y las descargas pueden cambiar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Nosia",
        "content": [
          "**Descarga la app para Mac desde el sitio web o la página de versiones; para Linux y Windows hay scripts de instalación.** El sitio ofrece la descarga para Mac v0.7.0."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://nosia.ai/en/)"
          },
          {
            "Elemento": "Descarga para Mac",
            "Enlace": "[Descarga para Mac](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/dilolabs/nosia)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Notas de versión](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "Elemento": "Aviso legal del desarrollador",
            "Enlace": "[Aviso legal del desarrollador](https://dilolabs.fr/about)"
          },
          {
            "Elemento": "Docker Hub",
            "Enlace": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "La última versión de GitHub leída, v0.7.1, no lista archivos descargables; la descarga para Mac está adjunta a v0.7.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Nosia"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Nosia": "v0.7.1 (descarga para Mac del sitio: v0.7.0)"
          },
          {
            "Atributo": "Última actualización",
            "Nosia": "2 de diciembre de 2026 (versión v0.7.1)"
          },
          {
            "Atributo": "Licencia",
            "Nosia": "MIT"
          },
          {
            "Atributo": "Sistemas",
            "Nosia": "macOS (Apple silicon), Debian, Ubuntu, Windows 10 u 11"
          },
          {
            "Atributo": "Precio",
            "Nosia": "Gratis de instalar; servicios alojados y soporte no necesariamente gratuitos"
          },
          {
            "Atributo": "Motor",
            "Nosia": "Modelos incluidos en el Mac; tus propios modelos en un servidor"
          },
          {
            "Atributo": "Desarrollador",
            "Nosia": "Dilolabs, Rouen, Francia (según su aviso legal)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Nosia",
        "content": [
          "**Nosia responde preguntas a partir de tus propias notas y documentos y muestra las fuentes que usó.** Según el sitio web, se recuperan los pasajes relevantes antes de redactar una respuesta; la app para Mac importa documentos como PDF y carpetas de notas en Markdown.",
          "El README describe una plataforma autoalojada que también ofrece una API compatible con OpenAI, conexiones con herramientas mediante el Model Context Protocol, un espacio de notas compartido y cuentas que separan los datos."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Nosia es híbrido: el espacio del Mac funciona en el Mac, mientras que los servidores y las conexiones externas dependen de tu configuración.**"
        ],
        "columns": [
          "Configuración",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Configuración": "En este Mac",
            "Según el proyecto": "La IA se ejecuta en tu equipo; los archivos se quedan allí"
          },
          {
            "Configuración": "Modelos de Mac por defecto",
            "Según el proyecto": "Olala para el chat, BGE-M3 para la búsqueda (sitio)"
          },
          {
            "Configuración": "Instalación en servidor",
            "Según el proyecto": "Docker Compose en tu propia infraestructura"
          },
          {
            "Configuración": "Modelos de servidor por defecto",
            "Según el proyecto": "IBM Granite 4.0 H Tiny y embeddings Granite (README)"
          },
          {
            "Configuración": "Otros modelos",
            "Según el proyecto": "Cualquier modelo de Docker Hub AI con LLM_MODEL (README)"
          },
          {
            "Configuración": "Conexiones externas",
            "Según el proyecto": "Nosia Cloud, otros servidores, herramientas MCP: el flujo varía"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**En el espacio «En este Mac», el sitio web dice que la IA se ejecuta en tu equipo, donde se guardan tus conversaciones y documentos.** No hemos inspeccionado el tráfico de red."
        ],
        "items": [
          "Con Nosia Cloud, otro servidor o conexiones externas, el sitio web dice que dónde se procesan los datos depende de ese espacio y de su configuración.",
          "El sitio web aconseja revisar los permisos y los datos enviados a cada conexión de herramientas MCP.",
          "El sitio web y el README no dicen nada sobre telemetría ni comprobación de actualizaciones, y nosia.ai no enlaza ninguna política de privacidad.",
          "El sitio web advierte de que Nosia puede equivocarse o malinterpretar un documento y aconseja comprobar la información importante.",
          "Según el sitio web, cerrar la ventana mantiene Nosia en marcha, y salir de la app detiene sus servicios locales."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia frente a alternativas",
        "content": [
          "Estas herramientas de chat con documentos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Nosia",
            "Elígela si": "Quieres una app para Mac o una instalación con Docker para notas y documentos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio con almacén vectorial integrado",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Kotaemon](/es/power-local-llm/kotaemon-review)",
            "Elígela si": "Quieres una interfaz web con respuestas citadas",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[PrivateGPT](/es/power-local-llm/privategpt-review)",
            "Elígela si": "Quieres una API RAG privada sobre servidores de modelos locales",
            "Precio": "Gratis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Nosia es gratis?",
            "a": "Nosia es gratis de instalar y su código tiene licencia MIT. Según el sitio web, los servicios alojados y el soporte no son necesariamente gratuitos, y no indica precios."
          },
          {
            "q": "¿Nosia funciona sin conexión?",
            "a": "La configuración requiere internet para descargar unos 6,94 GB de modelos. Después, según el sitio web, el espacio «En este Mac» ejecuta la IA en tu equipo; no menciona de forma explícita el uso sin conexión."
          },
          {
            "q": "¿Nosia funciona en Windows o en Mac con Intel?",
            "a": "Windows 10 u 11 funciona mediante Docker Desktop y un script de instalación, según el sitio web. La app para Mac no está pensada para Mac con Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Nosia encaja con usuarios de Mac con Apple silicon, macOS 26.5 o posterior y unos 16 GB de memoria, y con equipos cómodos con Docker, que quieren hacer preguntas a sus propias notas y documentos.",
          "La calidad de las respuestas y las afirmaciones de privacidad del desarrollador no se probaron aquí, y nosia.ai no enlaza ninguna política de privacidad propia."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Nosia](https://nosia.ai/en/) — descripción del producto, requisitos y pasos de instalación.",
          "[Repositorio de GitHub](https://github.com/dilolabs/nosia) — README, licencia y scripts de instalación.",
          "[Versión v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — última versión y fecha.",
          "[Descarga para Mac v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — imagen de disco que ofrece el sitio.",
          "[Notas del entorno local](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — cómo la app para Mac arranca la imagen del servidor.",
          "[Aviso legal de Dilolabs](https://dilolabs.fr/about) — desarrollador, dirección y país.",
          "[Política de privacidad de Dilolabs](https://dilolabs.fr/privacy) — política del sitio del desarrollador; no menciona Nosia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat con documentos en el escritorio.",
          "[Reseña de Kotaemon](/es/power-local-llm/kotaemon-review) — interfaz web con respuestas citadas.",
          "[Reseña de PrivateGPT](/es/power-local-llm/privategpt-review) — capa de API RAG privada.",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosia : la config Mac télécharge environ 6,94 Go de modèles",
    "seoTitle": "Nosia : la config Mac télécharge 6,94 Go de modèles locaux",
    "intro": "[Nosia](https://nosia.ai/) est, selon son développeur Dilolabs, un assistant IA gratuit sous licence MIT qui répond à partir de vos propres notes et documents et montre ses sources. Il existe une application Mac qui exécute l'IA sur le Mac, ainsi que des installations Docker pour Linux, Windows et les équipes. Selon le site, la configuration sur Mac télécharge environ 6,94 Go pour deux modèles par défaut et exige Apple silicon avec macOS 26.5 ou plus récent. Cet avis repose sur le site, le dépôt GitHub, les versions et les pages légales de Dilolabs ; PromptQuorum n'a ni installé ni testé Nosia.",
    "metaDescription": "Nosia est un assistant MIT gratuit pour vos notes et documents. Selon son site, la config Mac télécharge 6,94 Go ; Apple silicon et macOS 26.5.",
    "twitterDescription": "Avis Nosia : assistant open source gratuit avec IA locale pour vos documents. Son site indique 6,94 Go de modèles à télécharger sur Mac. Sources lues, non testé.",
    "audience": "Utilisateurs de Mac, Linux et Windows et petites équipes qui veulent savoir ce qu'exige Nosia et ce que son développeur documente sur la confidentialité avant de l'installer.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "avis nosia",
      "nosia ai mac",
      "assistant documents ia locale",
      "rag auto-hébergé docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia est un assistant gratuit sous licence MIT qui répond à partir de vos propres notes et documents ; son application Mac exécute l'IA sur le Mac, et des installations Docker couvrent Linux, Windows et les équipes.** **Selon son site, la configuration sur Mac télécharge environ 6,94 Go de modèles et exige Apple silicon avec macOS 26.5 ou plus récent.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que faut-il pour utiliser Nosia sur un Mac ?",
        "answer": "Selon son site, une puce Apple M1 ou plus récente, macOS 26.5 ou plus récent et environ 16 Go de mémoire ou plus pour l'IA incluse. La première configuration exige internet et télécharge environ 6,94 Go ; les Mac Intel ne sont pas pris en charge.",
        "bullets": [
          "Licence MIT ; gratuit à installer, tandis que les services hébergés et le support ne sont pas forcément gratuits.",
          "Dernière version lue : v0.7.1, publiée le 2 décembre 2026 ; le site propose le téléchargement Mac v0.7.0.",
          "Linux (Debian, Ubuntu) et Windows 10 ou 11 passent par des scripts d'installation et Docker."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Nosia",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Nosia",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Nosia",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
            "text": "Nosia est un assistant qui répond aux questions à partir de vos propres notes et documents et montre ses sources."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l'application Mac ou une configuration Docker, importez des notes ou des documents et posez vos questions ; selon le site, les passages pertinents sont retrouvés avant la rédaction d'une réponse."
          }
        ],
        "items": [
          "Gratuit à installer et sous licence MIT ; selon le site, les services hébergés et le support ne sont pas forcément gratuits.",
          "L'application Mac exige Apple silicon, macOS 26.5 ou plus récent et environ 16 Go de mémoire pour l'IA incluse.",
          "La première configuration sur Mac télécharge environ 6,94 Go pour deux modèles par défaut.",
          "Développé par Dilolabs ; nosia.ai ne renvoie à aucune politique de confidentialité propre."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Nosia",
        "content": "**Vérifiez les exigences sur Mac, le téléchargement initial et l'absence de page de confidentialité avant de confier des documents privés à Nosia.**",
        "items": [
          "Exigences sur Mac : selon le [site](https://nosia.ai/), Apple M1 ou plus récent, macOS 26.5 ou plus récent et environ 16 Go de mémoire ou plus pour l'IA incluse ; l'application n'est pas prévue pour les Mac Intel.",
          "Premier lancement : selon le site, la configuration exige internet et télécharge environ 6,94 Go pour les deux modèles par défaut ; elle affiche la progression et permet d'annuler.",
          "Linux et Windows : selon le site et le [dépôt](https://github.com/dilolabs/nosia), Debian, Ubuntu ou Windows 10 et 11 avec Docker Desktop s'installent par un script de get.nosia.ai ; le site conseille de lire tout script avant de l'exécuter.",
          "Demandes du système : selon le site, macOS peut demander un mot de passe administrateur, l'accès au réseau et l'accès au trousseau pendant la configuration.",
          "Documents de confidentialité : nosia.ai ne renvoie à aucune politique de confidentialité, et celle du [site du développeur](https://dilolabs.fr/privacy) ne mentionne pas Nosia (lu le 25 décembre 2026)."
        ],
        "note": "Lu le 25 décembre 2026. Les exigences et les téléchargements peuvent changer."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Nosia",
        "content": [
          "**Téléchargez l'application Mac depuis le site ou la page des versions ; des scripts d'installation existent pour Linux et Windows.** Le site propose le téléchargement Mac v0.7.0."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://nosia.ai/)"
          },
          {
            "Élément": "Téléchargement Mac",
            "Lien": "[Téléchargement Mac](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/dilolabs/nosia)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Notes de version](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "Élément": "Mentions légales du développeur",
            "Lien": "[Mentions légales du développeur](https://dilolabs.fr/about)"
          },
          {
            "Élément": "Docker Hub",
            "Lien": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "La dernière version GitHub lue, v0.7.1, ne liste aucun fichier à télécharger ; le téléchargement Mac est joint à v0.7.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Nosia"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Nosia": "v0.7.1 (téléchargement Mac du site : v0.7.0)"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Nosia": "2 décembre 2026 (version v0.7.1)"
          },
          {
            "Attribut": "Licence",
            "Nosia": "MIT"
          },
          {
            "Attribut": "Systèmes",
            "Nosia": "macOS (Apple silicon), Debian, Ubuntu, Windows 10 ou 11"
          },
          {
            "Attribut": "Prix",
            "Nosia": "Gratuit à installer ; services hébergés et support pas forcément gratuits"
          },
          {
            "Attribut": "Moteur",
            "Nosia": "Modèles fournis sur Mac ; vos propres modèles sur un serveur"
          },
          {
            "Attribut": "Développeur",
            "Nosia": "Dilolabs, Rouen, France (selon ses mentions légales)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Nosia",
        "content": [
          "**Nosia répond aux questions à partir de vos propres notes et documents et montre les sources utilisées.** Selon le site, les passages pertinents sont retrouvés avant la rédaction d'une réponse ; l'application Mac importe des documents comme des PDF et des dossiers de notes Markdown.",
          "Le README décrit une plateforme auto-hébergée qui propose aussi une API compatible OpenAI, des connexions à des outils via le Model Context Protocol, un espace de notes partagé et des comptes qui séparent les données."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Nosia est hybride : l'espace Mac fonctionne sur le Mac, tandis que les serveurs et les connexions externes dépendent de votre configuration.**"
        ],
        "columns": [
          "Configuration",
          "Selon le projet"
        ],
        "rows": [
          {
            "Configuration": "Sur ce Mac",
            "Selon le projet": "L'IA tourne sur votre ordinateur ; les fichiers y restent"
          },
          {
            "Configuration": "Modèles Mac par défaut",
            "Selon le projet": "Olala pour le chat, BGE-M3 pour la recherche (site)"
          },
          {
            "Configuration": "Installation serveur",
            "Selon le projet": "Docker Compose sur votre infrastructure"
          },
          {
            "Configuration": "Modèles serveur par défaut",
            "Selon le projet": "IBM Granite 4.0 H Tiny et embeddings Granite (README)"
          },
          {
            "Configuration": "Autres modèles",
            "Selon le projet": "Tout modèle de Docker Hub AI via LLM_MODEL (README)"
          },
          {
            "Configuration": "Connexions externes",
            "Selon le projet": "Nosia Cloud, autres serveurs, outils MCP : flux variable"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Pour l'espace « Sur ce Mac », le site indique que l'IA s'exécute sur votre ordinateur, où vos conversations et documents sont stockés.** Nous n'avons pas inspecté le trafic réseau."
        ],
        "items": [
          "Pour Nosia Cloud, un autre serveur ou des connexions externes, le site indique que le lieu de traitement des données dépend de cet espace et de sa configuration.",
          "Le site conseille de vérifier les autorisations et les données envoyées à chaque connexion d'outil MCP.",
          "Le site et le README ne disent rien sur la télémétrie ou la recherche de mises à jour, et nosia.ai ne renvoie à aucune politique de confidentialité.",
          "Le site avertit que Nosia peut se tromper ou mal lire un document et conseille de vérifier les informations importantes.",
          "Selon le site, fermer la fenêtre laisse Nosia actif, et quitter l'application arrête ses services locaux."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia face aux alternatives",
        "content": [
          "Ces outils de dialogue avec des documents figurent aussi dans l'annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Nosia",
            "À choisir si": "Vous voulez une application Mac ou une installation Docker pour notes et documents",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une application de bureau avec base vectorielle intégrée",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Kotaemon](/fr/power-local-llm/kotaemon-review)",
            "À choisir si": "Vous voulez une interface web avec réponses citées",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[PrivateGPT](/fr/power-local-llm/privategpt-review)",
            "À choisir si": "Vous voulez une API RAG privée sur des serveurs de modèles locaux",
            "Prix": "Gratuit ; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Nosia est-il gratuit ?",
            "a": "Nosia est gratuit à installer et son code est sous licence MIT. Selon le site, les services hébergés et le support ne sont pas forcément gratuits, et il n'indique aucun prix."
          },
          {
            "q": "Nosia fonctionne-t-il hors ligne ?",
            "a": "La configuration exige internet pour télécharger environ 6,94 Go de modèles. Ensuite, selon le site, l'espace « Sur ce Mac » exécute l'IA sur votre ordinateur ; il n'évoque pas explicitement l'usage hors ligne."
          },
          {
            "q": "Nosia fonctionne-t-il sous Windows ou sur un Mac Intel ?",
            "a": "Windows 10 ou 11 fonctionne via Docker Desktop et un script d'installation, selon le site. L'application Mac n'est pas prévue pour les Mac Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Nosia convient aux utilisateurs de Mac Apple silicon sous macOS 26.5 ou plus récent avec environ 16 Go de mémoire, et aux équipes à l'aise avec Docker, qui veulent interroger leurs propres notes et documents.",
          "La qualité des réponses et les déclarations de confidentialité du développeur n'ont pas été testées ici, et nosia.ai ne renvoie à aucune politique de confidentialité propre."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Nosia](https://nosia.ai/) — description du produit, exigences et étapes d'installation.",
          "[Dépôt GitHub](https://github.com/dilolabs/nosia) — README, licence et scripts d'installation.",
          "[Version v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — dernière version et date.",
          "[Téléchargement Mac v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — image disque proposée par le site.",
          "[Notes sur l'exécution locale](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — comment l'application Mac lance l'image serveur.",
          "[Mentions légales de Dilolabs](https://dilolabs.fr/about) — développeur, adresse et pays.",
          "[Politique de confidentialité de Dilolabs](https://dilolabs.fr/privacy) — politique du site du développeur ; elle ne mentionne pas Nosia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis AnythingLLM](/fr/power-local-llm/anythingllm-review) — dialogue avec des documents sur le bureau.",
          "[Avis Kotaemon](/fr/power-local-llm/kotaemon-review) — interface web avec réponses citées.",
          "[Avis PrivateGPT](/fr/power-local-llm/privategpt-review) — couche API RAG privée.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosiaレビュー：Mac初期設定で約6.94GBのモデルを取得",
    "seoTitle": "Nosia：Mac初期設定で約6.94GBのモデルを取得",
    "intro": "[Nosia](https://nosia.ai/en/)は、開発元のDilolabsによると、自分のノートや文書から回答し出典を示す、無料のMITライセンスのAIアシスタントです。AIをMac上で動かすMacアプリのほか、Linux・Windows・チーム向けのDockerによるインストールがあります。サイトによれば、Macの初期設定では2つの既定モデルとして約6.94GBを取得し、Apple siliconとmacOS 26.5以降が必要です。このレビューはWebサイト、GitHubリポジトリ、リリース、Dilolabsの法的情報ページに基づいており、PromptQuorumはNosiaをインストールもテストもしていません。",
    "metaDescription": "Nosiaは自分のノートや文書向けの無料MITアシスタント。サイトによればMacの初期設定で約6.94GBを取得し、Apple siliconとmacOS 26.5が必要です。",
    "twitterDescription": "Nosiaレビュー：文書向けの無料オープンソースのローカルAIアシスタント。サイトによればMacの初期設定で約6.94GBのモデルを取得。出典を確認、未テスト。",
    "audience": "インストール前に、Nosiaが何を必要とし、開発元がプライバシーについて何を文書化しているかを知りたいMac・Linux・Windowsのユーザーと小規模チーム向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "nosia レビュー",
      "nosia ai mac",
      "ローカルai 文書アシスタント",
      "セルフホスト rag docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosiaは、自分のノートや文書から回答する無料のMITライセンスのアシスタントで、MacアプリはAIをMac上で動かし、DockerによるインストールでLinux・Windows・チームにも対応します。** **サイトによれば、Macの初期設定で約6.94GBのモデルを取得し、Apple siliconとmacOS 26.5以降が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "MacでNosiaに必要なものは何ですか？",
        "answer": "サイトによれば、Apple M1以降のチップ、macOS 26.5以降、同梱AI用に約16GB以上のメモリです。初回設定にはインターネットが必要で約6.94GBを取得します。Intel Macには対応しません。",
        "bullets": [
          "MITライセンス。インストールは無料ですが、ホスト型サービスとサポートが無料とは限りません。",
          "確認した最新リリース：v0.7.1（2026年12月2日公開）。サイトが提供するMac版ダウンロードはv0.7.0です。",
          "Linux（Debian、Ubuntu）とWindows 10・11は、インストールスクリプトとDockerを使います。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Nosiaを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Nosiaの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Nosiaでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制約",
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
        "label": "総評",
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
            "text": "Nosiaは、自分のノートや文書から質問に答え、出典を示すアシスタントです。"
          },
          {
            "type": "plain-terms",
            "text": "MacアプリまたはDockerの構成を入れ、ノートや文書を取り込んで質問します。サイトによれば、回答を書く前に関連する箇所が検索されます。"
          }
        ],
        "items": [
          "インストールは無料でMITライセンス。サイトによれば、ホスト型サービスとサポートが無料とは限りません。",
          "Macアプリには、Apple silicon、macOS 26.5以降、同梱AI用に約16GBのメモリが必要です。",
          "Macの初回設定では、2つの既定モデルとして約6.94GBを取得します。",
          "開発元はDilolabs。nosia.aiには独自のプライバシーポリシーへのリンクがありません。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nosiaを入れる前に",
        "content": "**非公開の文書をNosiaに任せる前に、Macの要件、初回のダウンロード、プライバシーページがない点を確認してください。**",
        "items": [
          "Macの要件：[サイト](https://nosia.ai/en/)によれば、Apple M1以降、macOS 26.5以降、同梱AI用に約16GB以上のメモリ。アプリはIntel Macを想定していません。",
          "初回起動：サイトによれば、設定にはインターネットが必要で、2つの既定モデルとして約6.94GBを取得します。進行状況が表示され、キャンセルもできます。",
          "LinuxとWindows：サイトと[リポジトリ](https://github.com/dilolabs/nosia)によれば、Debian・Ubuntu、またはDocker Desktopを備えたWindows 10・11では、get.nosia.aiのスクリプトでインストールします。サイトは実行前にスクリプトを読むよう勧めています。",
          "システムの確認：サイトによれば、設定中にmacOSが管理者パスワード、ネットワークへのアクセス、キーチェーンへのアクセスを求めることがあります。",
          "プライバシー関連文書：nosia.aiにはプライバシーポリシーへのリンクがなく、[開発元のサイト](https://dilolabs.fr/privacy)のポリシーはNosiaに触れていません（2026年12月25日に確認）。"
        ],
        "note": "2026年12月25日に確認。要件やダウンロードは変わることがあります。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Nosiaの入手方法",
        "content": [
          "**Macアプリはサイトまたはリリースページからダウンロードし、LinuxとWindowsにはインストールスクリプトを使います。** サイトが提供するMac版ダウンロードはv0.7.0です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://nosia.ai/en/)"
          },
          {
            "項目": "Mac版ダウンロード",
            "リンク": "[Mac版ダウンロード](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/dilolabs/nosia)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[リリースノート](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "項目": "開発元の法的情報",
            "リンク": "[開発元の法的情報](https://dilolabs.fr/about)"
          },
          {
            "項目": "Docker Hub",
            "リンク": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "確認した最新のGitHubリリースv0.7.1にはダウンロード用ファイルがなく、Mac版ダウンロードはv0.7.0に添付されています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Nosia"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Nosia": "v0.7.1（サイトのMac版ダウンロードはv0.7.0）"
          },
          {
            "項目": "最終更新",
            "Nosia": "2026年12月2日（リリースv0.7.1）"
          },
          {
            "項目": "ライセンス",
            "Nosia": "MIT"
          },
          {
            "項目": "対応システム",
            "Nosia": "macOS（Apple silicon）、Debian、Ubuntu、Windows 10・11"
          },
          {
            "項目": "価格",
            "Nosia": "インストールは無料。ホスト型サービスとサポートは無料とは限らない"
          },
          {
            "項目": "エンジン",
            "Nosia": "Macでは同梱モデル、サーバーでは自分のモデル"
          },
          {
            "項目": "開発元",
            "Nosia": "Dilolabs（フランス・ルーアン、法的情報による）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Nosiaでできること",
        "content": [
          "**Nosiaは、自分のノートや文書から質問に答え、使った出典を示します。** サイトによれば、回答を書く前に関連する箇所が検索され、Macアプリは、PDFやMarkdownのノートフォルダなどを取り込めます。",
          "READMEは、OpenAI互換API、Model Context Protocolによるツール連携、共有のノート機能、データを分離するアカウントも備えたセルフホスト型のプラットフォームだと説明しています。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Nosiaはハイブリッドです。Macのワークスペースは手元のMacで動き、サーバーや外部接続は設定次第です。**"
        ],
        "columns": [
          "構成",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "構成": "このMac上",
            "プロジェクトの説明": "AIは手元のコンピューターで動き、ファイルもそこに残る"
          },
          {
            "構成": "Macの既定モデル",
            "プロジェクトの説明": "チャットはOlala、検索はBGE-M3（サイト）"
          },
          {
            "構成": "サーバー導入",
            "プロジェクトの説明": "自前のインフラでDocker Compose"
          },
          {
            "構成": "サーバーの既定モデル",
            "プロジェクトの説明": "IBM Granite 4.0 H TinyとGraniteの埋め込み（README）"
          },
          {
            "構成": "ほかのモデル",
            "プロジェクトの説明": "LLM_MODELでDocker Hub AIの任意のモデル（README）"
          },
          {
            "構成": "外部接続",
            "プロジェクトの説明": "Nosia Cloud、他のサーバー、MCPツール：データの流れは異なる"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**「このMac上」のワークスペースについて、サイトはAIが手元のコンピューターで動き、会話と文書もそこに保存されると述べています。** ネットワーク通信は確認していません。"
        ],
        "items": [
          "Nosia Cloud、別のサーバー、外部接続では、データの処理場所はそのワークスペースと設定次第だと、サイトは述べています。",
          "サイトは、MCPツール接続ごとに権限と送られるデータを確認するよう勧めています。",
          "サイトとREADMEはテレメトリーや更新確認について何も述べておらず、nosia.aiにはプライバシーポリシーへのリンクがありません。",
          "サイトは、Nosiaが間違えたり文書を誤読したりすることがあるため、重要な情報は確認するよう注意しています。",
          "サイトによれば、ウィンドウを閉じてもNosiaは動き続け、アプリを終了するとローカルのサービスが止まります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosiaと代替ツール",
        "content": [
          "次の文書チャットツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Nosia",
            "向いている場合": "ノートや文書向けにMacアプリまたはDocker構成がほしい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ベクトルストア内蔵のデスクトップアプリがよい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Kotaemon](/ja/power-local-llm/kotaemon-review)",
            "向いている場合": "出典付き回答のWeb画面がよい",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[PrivateGPT](/ja/power-local-llm/privategpt-review)",
            "向いている場合": "ローカルのモデルサーバー上のプライベートなRAG APIがよい",
            "価格": "無料、Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Nosiaは無料ですか？",
            "a": "Nosiaはインストールが無料で、コードはMITライセンスで公開されています。サイトによれば、ホスト型サービスとサポートが無料とは限らず、価格は示されていません。"
          },
          {
            "q": "Nosiaはオフラインで動きますか？",
            "a": "初期設定では約6.94GBのモデルを取得するためインターネットが必要です。その後は、サイトによれば「このMac上」のワークスペースでAIが手元のコンピューターで動きますが、オフライン利用は明記されていません。"
          },
          {
            "q": "NosiaはWindowsやIntel Macで動きますか？",
            "a": "サイトによれば、Windows 10・11ではDocker Desktopとインストールスクリプトで動きます。MacアプリはIntel Macを想定していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Apple siliconでmacOS 26.5以降、メモリ約16GBのMacユーザーや、Dockerに慣れたチームで、自分のノートや文書に質問したい人に向いています。",
          "回答の質と開発元のプライバシーに関する説明はここでは検証しておらず、nosia.aiには独自のプライバシーポリシーへのリンクがありません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Nosia公式サイト](https://nosia.ai/en/) — 製品説明、要件、インストール手順。",
          "[GitHubリポジトリ](https://github.com/dilolabs/nosia) — README、ライセンス、インストールスクリプト。",
          "[リリースv0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — 最新リリースと日付。",
          "[Mac版ダウンロードv0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — サイトが提供するディスクイメージ。",
          "[ネイティブ実行の説明](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — Macアプリがサーバーイメージを動かす仕組み。",
          "[Dilolabsの法的情報](https://dilolabs.fr/about) — 開発元、住所、国。",
          "[Dilolabsのプライバシーポリシー](https://dilolabs.fr/privacy) — 開発元サイトのポリシー。Nosiaには触れていません。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — デスクトップの文書チャット。",
          "[Kotaemonレビュー](/ja/power-local-llm/kotaemon-review) — 出典付き回答のWeb画面。",
          "[PrivateGPTレビュー](/ja/power-local-llm/privategpt-review) — プライベートなRAG APIレイヤー。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosia: a configuração no Mac baixa cerca de 6,94 GB de modelos",
    "seoTitle": "Nosia: no Mac são baixados cerca de 6,94 GB de modelos",
    "intro": "[Nosia](https://nosia.ai/en/) é, segundo seu desenvolvedor Dilolabs, um assistente de IA gratuito sob licença MIT que responde a partir das suas próprias anotações e documentos e mostra as fontes. Há um app para Mac que executa a IA no Mac, além de instalações com Docker para Linux, Windows e equipes. Segundo o site, a configuração no Mac baixa cerca de 6,94 GB para dois modelos padrão e exige Apple silicon com macOS 26.5 ou posterior. Esta análise se baseia no site, no repositório do GitHub, nas versões e nas páginas legais da Dilolabs; o PromptQuorum não instalou nem testou o Nosia.",
    "metaDescription": "Nosia é um assistente gratuito sob licença MIT para suas anotações e documentos. Segundo o site, no Mac baixa 6,94 GB; exige Apple silicon e macOS 26.5.",
    "twitterDescription": "Análise do Nosia: assistente de código aberto gratuito com IA local para seus documentos. O site indica cerca de 6,94 GB de modelos no Mac. Fontes lidas, sem teste.",
    "audience": "Usuários de Mac, Linux e Windows e equipes pequenas que querem saber o que o Nosia exige e o que o desenvolvedor documenta sobre privacidade antes de instalar.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "análise nosia",
      "nosia ai mac",
      "assistente de documentos com ia local",
      "rag auto-hospedado docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Nosia é um assistente gratuito sob licença MIT que responde a partir das suas próprias anotações e documentos; o app para Mac executa a IA no Mac, e instalações com Docker cobrem Linux, Windows e equipes.** **Segundo o site, a configuração no Mac baixa cerca de 6,94 GB de modelos e exige Apple silicon com macOS 26.5 ou posterior.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Nosia exige em um Mac?",
        "answer": "Segundo o site, um chip Apple M1 ou posterior, macOS 26.5 ou posterior e cerca de 16 GB de memória ou mais para a IA incluída. A primeira configuração exige internet e baixa cerca de 6,94 GB; Macs com Intel não são compatíveis.",
        "bullets": [
          "Licença MIT; gratuito para instalar, mas serviços hospedados e suporte não são necessariamente gratuitos.",
          "Última versão lida: v0.7.1, publicada em 2 de dezembro de 2026; o site oferece o download para Mac v0.7.0.",
          "Linux (Debian, Ubuntu) e Windows 10 ou 11 usam scripts de instalação e Docker."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Nosia",
        "anchor": "before-you-install"
      },
      {
        "label": "Como obter o Nosia",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Nosia faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
            "text": "O Nosia é um assistente que responde perguntas a partir das suas próprias anotações e documentos e mostra suas fontes."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app para Mac ou uma configuração com Docker, importa anotações ou documentos e faz perguntas; segundo o site, os trechos relevantes são recuperados antes de uma resposta ser redigida."
          }
        ],
        "items": [
          "Gratuito para instalar e sob licença MIT; segundo o site, serviços hospedados e suporte não são necessariamente gratuitos.",
          "O app para Mac exige Apple silicon, macOS 26.5 ou posterior e cerca de 16 GB de memória para a IA incluída.",
          "A primeira configuração no Mac baixa cerca de 6,94 GB para dois modelos padrão.",
          "Desenvolvido pela Dilolabs; o nosia.ai não linka uma política de privacidade própria."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Nosia",
        "content": "**Confira os requisitos no Mac, o download inicial e a ausência de página de privacidade antes de confiar documentos privados ao Nosia.**",
        "items": [
          "Requisitos no Mac: segundo o [site](https://nosia.ai/en/), Apple M1 ou posterior, macOS 26.5 ou posterior e cerca de 16 GB de memória ou mais para a IA incluída; o app não é voltado a Macs com Intel.",
          "Primeira execução: segundo o site, a configuração exige internet e baixa cerca de 6,94 GB para os dois modelos padrão; ela mostra o progresso e permite cancelar.",
          "Linux e Windows: segundo o site e o [repositório](https://github.com/dilolabs/nosia), Debian, Ubuntu ou Windows 10 e 11 com Docker Desktop se instalam por um script de get.nosia.ai; o site aconselha ler qualquer script antes de executá-lo.",
          "Avisos do sistema: segundo o site, o macOS pode pedir senha de administrador, acesso à rede e acesso ao Chaveiro durante a configuração.",
          "Documentos de privacidade: o nosia.ai não linka nenhuma política de privacidade, e a do [site do desenvolvedor](https://dilolabs.fr/privacy) não menciona o Nosia (lida em 25 de dezembro de 2026)."
        ],
        "note": "Lido em 25 de dezembro de 2026. Requisitos e downloads podem mudar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Nosia",
        "content": [
          "**Baixe o app para Mac pelo site ou pela página de versões; para Linux e Windows há scripts de instalação.** O site oferece o download para Mac v0.7.0."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://nosia.ai/en/)"
          },
          {
            "Item": "Download para Mac",
            "Link": "[Download para Mac](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/dilolabs/nosia)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Notas de versão](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "Item": "Aviso legal do desenvolvedor",
            "Link": "[Aviso legal do desenvolvedor](https://dilolabs.fr/about)"
          },
          {
            "Item": "Docker Hub",
            "Link": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "A última versão do GitHub lida, v0.7.1, não lista arquivos para baixar; o download para Mac está anexado à v0.7.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Nosia"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Nosia": "v0.7.1 (download para Mac do site: v0.7.0)"
          },
          {
            "Atributo": "Última atualização",
            "Nosia": "2 de dezembro de 2026 (versão v0.7.1)"
          },
          {
            "Atributo": "Licença",
            "Nosia": "MIT"
          },
          {
            "Atributo": "Sistemas",
            "Nosia": "macOS (Apple silicon), Debian, Ubuntu, Windows 10 ou 11"
          },
          {
            "Atributo": "Preço",
            "Nosia": "Gratuito para instalar; serviços hospedados e suporte não necessariamente gratuitos"
          },
          {
            "Atributo": "Mecanismo",
            "Nosia": "Modelos incluídos no Mac; seus próprios modelos em um servidor"
          },
          {
            "Atributo": "Desenvolvedor",
            "Nosia": "Dilolabs, Rouen, França (segundo seu aviso legal)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Nosia faz",
        "content": [
          "**O Nosia responde perguntas a partir das suas próprias anotações e documentos e mostra as fontes usadas.** Segundo o site, os trechos relevantes são recuperados antes de uma resposta ser redigida; o app para Mac importa documentos como PDFs e pastas de anotações em Markdown.",
          "O README descreve uma plataforma auto-hospedada que também oferece uma API compatível com a OpenAI, conexões com ferramentas pelo Model Context Protocol, um espaço de anotações compartilhado e contas que separam os dados."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Nosia é híbrido: o espaço do Mac roda no Mac, enquanto servidores e conexões externas dependem da sua configuração.**"
        ],
        "columns": [
          "Configuração",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Configuração": "Neste Mac",
            "Segundo o projeto": "A IA roda no seu computador; os arquivos ficam nele"
          },
          {
            "Configuração": "Modelos padrão no Mac",
            "Segundo o projeto": "Olala para o chat, BGE-M3 para a busca (site)"
          },
          {
            "Configuração": "Instalação em servidor",
            "Segundo o projeto": "Docker Compose na sua infraestrutura"
          },
          {
            "Configuração": "Modelos padrão no servidor",
            "Segundo o projeto": "IBM Granite 4.0 H Tiny e embeddings Granite (README)"
          },
          {
            "Configuração": "Outros modelos",
            "Segundo o projeto": "Qualquer modelo do Docker Hub AI via LLM_MODEL (README)"
          },
          {
            "Configuração": "Conexões externas",
            "Segundo o projeto": "Nosia Cloud, outros servidores, ferramentas MCP: o fluxo varia"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**No espaço «Neste Mac», o site diz que a IA roda no seu computador, onde suas conversas e documentos ficam armazenados.** Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "Com o Nosia Cloud, outro servidor ou conexões externas, o site diz que o local de processamento dos dados depende desse espaço e da sua configuração.",
          "O site aconselha revisar as permissões e os dados enviados a cada conexão de ferramenta MCP.",
          "O site e o README não dizem nada sobre telemetria ou verificação de atualizações, e o nosia.ai não linka nenhuma política de privacidade.",
          "O site avisa que o Nosia pode errar ou interpretar mal um documento e aconselha conferir informações importantes.",
          "Segundo o site, fechar a janela mantém o Nosia em execução, e sair do app encerra seus serviços locais."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia e alternativas",
        "content": [
          "Estas ferramentas de chat com documentos também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Nosia",
            "Escolha se": "Você quer um app para Mac ou uma instalação com Docker para anotações e documentos",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "Você quer um app de desktop com armazenamento vetorial integrado",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Kotaemon](/pt/power-local-llm/kotaemon-review)",
            "Escolha se": "Você quer uma interface web com respostas citadas",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[PrivateGPT](/pt/power-local-llm/privategpt-review)",
            "Escolha se": "Você quer uma API RAG privada sobre servidores de modelos locais",
            "Preço": "Grátis; Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Nosia é gratuito?",
            "a": "O Nosia é gratuito para instalar e seu código tem licença MIT. Segundo o site, serviços hospedados e suporte não são necessariamente gratuitos, e ele não informa preços."
          },
          {
            "q": "O Nosia funciona offline?",
            "a": "A configuração exige internet para baixar cerca de 6,94 GB de modelos. Depois, segundo o site, o espaço «Neste Mac» executa a IA no seu computador; ele não menciona explicitamente o uso offline."
          },
          {
            "q": "O Nosia roda no Windows ou em Macs com Intel?",
            "a": "O Windows 10 ou 11 funciona por meio do Docker Desktop e de um script de instalação, segundo o site. O app para Mac não é voltado a Macs com Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Nosia atende usuários de Mac com Apple silicon, macOS 26.5 ou posterior e cerca de 16 GB de memória, e equipes à vontade com Docker, que querem fazer perguntas às suas próprias anotações e documentos.",
          "A qualidade das respostas e as afirmações de privacidade do desenvolvedor não foram testadas aqui, e o nosia.ai não linka uma política de privacidade própria."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Nosia](https://nosia.ai/en/) — descrição do produto, requisitos e etapas de instalação.",
          "[Repositório no GitHub](https://github.com/dilolabs/nosia) — README, licença e scripts de instalação.",
          "[Versão v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — última versão e data.",
          "[Download para Mac v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — imagem de disco oferecida pelo site.",
          "[Notas do ambiente local](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — como o app para Mac inicia a imagem do servidor.",
          "[Aviso legal da Dilolabs](https://dilolabs.fr/about) — desenvolvedor, endereço e país.",
          "[Política de privacidade da Dilolabs](https://dilolabs.fr/privacy) — política do site do desenvolvedor; não menciona o Nosia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat com documentos no desktop.",
          "[Análise do Kotaemon](/pt/power-local-llm/kotaemon-review) — interface web com respostas citadas.",
          "[Análise do PrivateGPT](/pt/power-local-llm/privategpt-review) — camada de API RAG privada.",
          "[Diretório de aplicativos de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة Nosia: إعداد Mac ينزّل نحو 6.94 جيجابايت من النماذج",
    "seoTitle": "مراجعة Nosia: إعداد Mac ينزّل نحو 6.94 جيجابايت من النماذج",
    "intro": "يُعدّ [Nosia](https://nosia.ai/en/) مساعد ذكاء اصطناعي مجانياً بترخيص MIT، بحسب مطوّره Dilolabs، يجيب انطلاقاً من ملاحظاتك ومستنداتك ويعرض المصادر. وله تطبيق لنظام Mac يشغّل الذكاء الاصطناعي على الجهاز نفسه، إضافة إلى تثبيتات عبر Docker لأنظمة Linux وWindows والفرق. وبحسب الموقع، ينزّل إعداد Mac نحو 6.94 جيجابايت لنموذجين افتراضيين ويتطلب شريحة Apple مع macOS 26.5 أو أحدث. تستند هذه المراجعة إلى الموقع ومستودع GitHub والإصدارات والصفحات القانونية لدى Dilolabs؛ ولم تثبّت PromptQuorum المساعد ولم تختبره.",
    "metaDescription": "Nosia مساعد مجاني بترخيص MIT لملاحظاتك ومستنداتك. بحسب موقعه ينزّل إعداد Mac نحو 6.94 جيجابايت ويتطلب شريحة Apple ونظام macOS 26.5.",
    "twitterDescription": "مراجعة Nosia: مساعد مجاني مفتوح المصدر بذكاء اصطناعي محلي لمستنداتك. يذكر موقعه نحو 6.94 جيجابايت من النماذج في إعداد Mac. المصادر مقروءة دون اختبار.",
    "audience": "مستخدمو Mac وLinux وWindows والفرق الصغيرة الذين يريدون معرفة ما يتطلبه Nosia وما يوثّقه المطوّر عن الخصوصية قبل التثبيت.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "مراجعة nosia",
      "nosia ai mac",
      "مساعد مستندات بالذكاء الاصطناعي المحلي",
      "rag مستضاف ذاتياً docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia مساعد مجاني بترخيص MIT يجيب انطلاقاً من ملاحظاتك ومستنداتك؛ ويشغّل تطبيقه على Mac الذكاء الاصطناعي على الجهاز نفسه، فيما تغطي تثبيتات Docker أنظمة Linux وWindows والفرق.** **بحسب موقعه، ينزّل إعداد Mac نحو 6.94 جيجابايت من النماذج ويتطلب شريحة Apple مع macOS 26.5 أو أحدث.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يتطلبه Nosia على Mac؟",
        "answer": "بحسب موقعه، شريحة Apple M1 أو أحدث، ونظام macOS 26.5 أو أحدث، ونحو 16 جيجابايت من الذاكرة أو أكثر للذكاء الاصطناعي المضمّن. يحتاج الإعداد الأول إلى الإنترنت وينزّل نحو 6.94 جيجابايت؛ ولا تُدعم أجهزة Mac بمعالج Intel.",
        "bullets": [
          "ترخيص MIT؛ التثبيت مجاني، أما الخدمات المستضافة والدعم فليست مجانية بالضرورة.",
          "آخر إصدار قُرئ: v0.7.1 المنشور في 2 ديسمبر 2026؛ ويقدّم الموقع تنزيل Mac بالإصدار v0.7.0.",
          "يستخدم Linux (Debian وUbuntu) وWindows 10 أو 11 سكربتات تثبيت وDocker."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Nosia",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Nosia",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله Nosia",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
            "text": "Nosia مساعد يجيب عن الأسئلة انطلاقاً من ملاحظاتك ومستنداتك ويعرض مصادره."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيق Mac أو إعداد Docker، وتستورد ملاحظات أو مستندات ثم تطرح أسئلتك؛ وبحسب الموقع تُسترجع المقاطع ذات الصلة قبل كتابة الإجابة."
          }
        ],
        "items": [
          "التثبيت مجاني وبترخيص MIT؛ وبحسب الموقع ليست الخدمات المستضافة والدعم مجانية بالضرورة.",
          "يتطلب تطبيق Mac شريحة Apple ونظام macOS 26.5 أو أحدث ونحو 16 جيجابايت من الذاكرة للذكاء الاصطناعي المضمّن.",
          "ينزّل أول إعداد على Mac نحو 6.94 جيجابايت لنموذجين افتراضيين.",
          "من تطوير Dilolabs؛ ولا يربط nosia.ai بسياسة خصوصية خاصة به."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Nosia",
        "content": "**تحقّق من متطلبات Mac والتنزيل الأول وغياب صفحة الخصوصية قبل أن تعهد بمستندات خاصة إلى Nosia.**",
        "items": [
          "متطلبات Mac: بحسب [الموقع](https://nosia.ai/en/) شريحة Apple M1 أو أحدث، وmacOS 26.5 أو أحدث، ونحو 16 جيجابايت من الذاكرة أو أكثر للذكاء الاصطناعي المضمّن؛ والتطبيق غير مخصص لأجهزة Mac بمعالج Intel.",
          "التشغيل الأول: بحسب الموقع يحتاج الإعداد إلى الإنترنت وينزّل نحو 6.94 جيجابايت للنموذجين الافتراضيين؛ ويعرض التقدّم ويتيح الإلغاء.",
          "Linux وWindows: بحسب الموقع و[المستودع](https://github.com/dilolabs/nosia) يُثبَّت Debian أو Ubuntu أو Windows 10 و11 مع Docker Desktop عبر سكربت من get.nosia.ai؛ وينصح الموقع بقراءة أي سكربت قبل تشغيله.",
          "طلبات النظام: بحسب الموقع قد يطلب macOS كلمة مرور المسؤول والوصول إلى الشبكة والوصول إلى سلسلة المفاتيح أثناء الإعداد.",
          "وثائق الخصوصية: لا يربط nosia.ai بأي سياسة خصوصية، ولا تذكر السياسة على [موقع المطوّر](https://dilolabs.fr/privacy) Nosia (قُرئت في 25 ديسمبر 2026)."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. قد تتغير المتطلبات والتنزيلات."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Nosia",
        "content": [
          "**نزّل تطبيق Mac من الموقع أو من صفحة الإصدارات؛ وتتوفر سكربتات تثبيت لأنظمة Linux وWindows.** ويقدّم الموقع تنزيل Mac بالإصدار v0.7.0."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[الموقع](https://nosia.ai/en/)"
          },
          {
            "البند": "تنزيل Mac",
            "الرابط": "[تنزيل Mac](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/dilolabs/nosia)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[ملاحظات الإصدار](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "البند": "الإشعار القانوني للمطوّر",
            "الرابط": "[الإشعار القانوني للمطوّر](https://dilolabs.fr/about)"
          },
          {
            "البند": "Docker Hub",
            "الرابط": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "آخر إصدار على GitHub قُرئ هو v0.7.1 ولا يسرد ملفات للتنزيل؛ وتنزيل Mac مرفق بالإصدار v0.7.0."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Nosia"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Nosia": "v0.7.1 (تنزيل Mac في الموقع: v0.7.0)"
          },
          {
            "السمة": "آخر تحديث",
            "Nosia": "2 ديسمبر 2026 (الإصدار v0.7.1)"
          },
          {
            "السمة": "الترخيص",
            "Nosia": "MIT"
          },
          {
            "السمة": "الأنظمة",
            "Nosia": "macOS (شريحة Apple)، Debian، Ubuntu، Windows 10 أو 11"
          },
          {
            "السمة": "السعر",
            "Nosia": "التثبيت مجاني؛ الخدمات المستضافة والدعم ليست مجانية بالضرورة"
          },
          {
            "السمة": "المحرك",
            "Nosia": "نماذج مضمّنة على Mac؛ ونماذجك الخاصة على الخادم"
          },
          {
            "السمة": "المطوّر",
            "Nosia": "Dilolabs، روان، فرنسا (بحسب إشعارها القانوني)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Nosia",
        "content": [
          "**يجيب Nosia عن الأسئلة انطلاقاً من ملاحظاتك ومستنداتك ويعرض المصادر التي استخدمها.** بحسب الموقع تُسترجع المقاطع ذات الصلة قبل كتابة الإجابة؛ ويستورد تطبيق Mac مستندات مثل ملفات PDF ومجلدات ملاحظات Markdown.",
          "يصف ملف README منصة مستضافة ذاتياً تقدّم أيضاً واجهة برمجية متوافقة مع OpenAI، واتصالاً بالأدوات عبر Model Context Protocol، ومساحة ملاحظات مشتركة، وحسابات تفصل البيانات."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Nosia هجين: تعمل مساحة Mac على الجهاز نفسه، أما الخوادم والاتصالات الخارجية فتعتمد على إعدادك.**"
        ],
        "columns": [
          "الإعداد",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "الإعداد": "على هذا Mac",
            "ما يقوله المشروع": "يعمل الذكاء الاصطناعي على حاسوبك وتبقى الملفات فيه"
          },
          {
            "الإعداد": "النماذج الافتراضية على Mac",
            "ما يقوله المشروع": "Olala للدردشة وBGE-M3 للبحث (الموقع)"
          },
          {
            "الإعداد": "التثبيت على خادم",
            "ما يقوله المشروع": "Docker Compose على بنيتك التحتية"
          },
          {
            "الإعداد": "النماذج الافتراضية على الخادم",
            "ما يقوله المشروع": "IBM Granite 4.0 H Tiny وتضمينات Granite (README)"
          },
          {
            "الإعداد": "نماذج أخرى",
            "ما يقوله المشروع": "أي نموذج من Docker Hub AI عبر LLM_MODEL (README)"
          },
          {
            "الإعداد": "اتصالات خارجية",
            "ما يقوله المشروع": "Nosia Cloud وخوادم أخرى وأدوات MCP: يختلف مسار البيانات"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**في مساحة «على هذا Mac» يقول الموقع إن الذكاء الاصطناعي يعمل على حاسوبك وإن محادثاتك ومستنداتك تُخزَّن فيه.** لم نفحص حركة الشبكة."
        ],
        "items": [
          "مع Nosia Cloud أو خادم آخر أو اتصالات خارجية، يقول الموقع إن مكان معالجة البيانات يعتمد على تلك المساحة وإعدادها.",
          "ينصح الموقع بمراجعة الأذونات والبيانات المرسلة إلى كل اتصال بأداة MCP.",
          "لا يذكر الموقع ولا ملف README شيئاً عن القياس عن بُعد أو فحص التحديثات، ولا يربط nosia.ai بسياسة خصوصية.",
          "يحذّر الموقع من أن Nosia قد يخطئ أو يسيء قراءة مستند، وينصح بالتحقق من المعلومات المهمة.",
          "بحسب الموقع، يُبقي إغلاق النافذة Nosia قيد التشغيل، ويوقف الخروج من التطبيق خدماته المحلية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia والبدائل",
        "content": [
          "أدوات الدردشة مع المستندات التالية موجودة أيضاً في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Nosia",
            "اخترها عندما": "تريد تطبيق Mac أو إعداد Docker للملاحظات والمستندات",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب بمخزن متجهات مدمج",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Kotaemon](/ar/power-local-llm/kotaemon-review)",
            "اخترها عندما": "تريد واجهة ويب بإجابات مع اقتباسات",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[PrivateGPT](/ar/power-local-llm/privategpt-review)",
            "اخترها عندما": "تريد واجهة RAG خاصة فوق خوادم نماذج محلية",
            "السعر": "مجاني؛ Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Nosia مجاني؟",
            "a": "تثبيت Nosia مجاني وشيفرته مفتوحة بترخيص MIT. وبحسب الموقع ليست الخدمات المستضافة والدعم مجانية بالضرورة، ولا يذكر أسعاراً."
          },
          {
            "q": "هل يعمل Nosia دون اتصال؟",
            "a": "يحتاج الإعداد إلى الإنترنت لتنزيل نحو 6.94 جيجابايت من النماذج. وبعد ذلك، بحسب الموقع، تشغّل مساحة «على هذا Mac» الذكاء الاصطناعي على حاسوبك؛ ولا يذكر الاستخدام دون اتصال صراحةً."
          },
          {
            "q": "هل يعمل Nosia على Windows أو على Mac بمعالج Intel؟",
            "a": "يعمل على Windows 10 أو 11 عبر Docker Desktop وسكربت تثبيت بحسب الموقع. أما تطبيق Mac فغير مخصص لأجهزة Mac بمعالج Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Nosia مستخدمي Mac بشريحة Apple ونظام macOS 26.5 أو أحدث ونحو 16 جيجابايت من الذاكرة، والفرق المرتاحة مع Docker التي تريد طرح أسئلة على ملاحظاتها ومستنداتها.",
          "لم تُختبر هنا جودة الإجابات ولا أقوال المطوّر عن الخصوصية، ولا يربط nosia.ai بسياسة خصوصية خاصة به."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Nosia](https://nosia.ai/en/) — وصف المنتج والمتطلبات وخطوات التثبيت.",
          "[مستودع GitHub](https://github.com/dilolabs/nosia) — README والترخيص وسكربتات التثبيت.",
          "[الإصدار v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — آخر إصدار وتاريخه.",
          "[تنزيل Mac v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — صورة القرص التي يقدّمها الموقع.",
          "[ملاحظات التشغيل المحلي](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — كيف يشغّل تطبيق Mac صورة الخادم.",
          "[الإشعار القانوني لدى Dilolabs](https://dilolabs.fr/about) — المطوّر والعنوان والبلد.",
          "[سياسة خصوصية Dilolabs](https://dilolabs.fr/privacy) — سياسة موقع المطوّر؛ ولا تذكر Nosia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — دردشة مع المستندات على سطح المكتب.",
          "[مراجعة Kotaemon](/ar/power-local-llm/kotaemon-review) — واجهة ويب بإجابات مع اقتباسات.",
          "[مراجعة PrivateGPT](/ar/power-local-llm/privategpt-review) — طبقة واجهة RAG خاصة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosia 评测：Mac 首次设置需下载约 6.94 GB 模型",
    "seoTitle": "Nosia：Mac 首次设置需下载约 6.94 GB 模型",
    "intro": "[Nosia](https://nosia.ai/en/) 据其开发者 Dilolabs 介绍，是一款免费的 MIT 许可 AI 助手，可根据你自己的笔记和文档作答并显示来源。它提供在 Mac 上运行 AI 的 Mac 应用，以及面向 Linux、Windows 和团队的 Docker 安装。据官网，Mac 首次设置会为两个默认模型下载约 6.94 GB，并要求 Apple 芯片和 macOS 26.5 或更高版本。本评测依据官网、GitHub 仓库、发布版本和 Dilolabs 的法律页面；PromptQuorum 未安装或测试过 Nosia。",
    "metaDescription": "Nosia 是免费的 MIT 许可助手，面向你自己的笔记和文档。据官网，Mac 首次设置需下载约 6.94 GB，并要求 Apple 芯片与 macOS 26.5。",
    "twitterDescription": "Nosia 评测：面向你文档的免费开源本地 AI 助手。官网称 Mac 首次设置需下载约 6.94 GB 模型。已读来源，未实测。",
    "audience": "想在安装前了解 Nosia 有哪些要求、开发者就隐私记录了什么的 Mac、Linux 和 Windows 用户及小型团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "nosia 评测",
      "nosia ai mac",
      "本地 ai 文档助手",
      "自托管 rag docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia 是一款免费的 MIT 许可助手，可根据你自己的笔记和文档作答；其 Mac 应用在 Mac 上运行 AI，Docker 安装则覆盖 Linux、Windows 和团队。** **据官网，Mac 首次设置会下载约 6.94 GB 模型，并要求 Apple 芯片和 macOS 26.5 或更高版本。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Nosia 在 Mac 上需要什么？",
        "answer": "据官网，需要 Apple M1 或更新的芯片、macOS 26.5 或更高版本，以及运行内置 AI 约 16 GB 或更多内存。首次设置需要联网并下载约 6.94 GB；不支持 Intel 芯片的 Mac。",
        "bullets": [
          "MIT 许可；安装免费，但托管服务和支持不一定免费。",
          "已读最新版本：v0.7.1，发布于 2026 年 12 月 2 日；官网提供的 Mac 下载为 v0.7.0。",
          "Linux（Debian、Ubuntu）和 Windows 10 或 11 使用安装脚本和 Docker。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Nosia 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Nosia",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Nosia 的功能",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "Nosia 是一款根据你自己的笔记和文档回答问题并显示来源的助手。"
          },
          {
            "type": "plain-terms",
            "text": "你安装 Mac 应用或 Docker 方案，导入笔记或文档后提问；据官网，系统会先检索相关段落，再生成回答。"
          }
        ],
        "items": [
          "安装免费且为 MIT 许可；据官网，托管服务和支持不一定免费。",
          "Mac 应用需要 Apple 芯片、macOS 26.5 或更高版本，以及运行内置 AI 约 16 GB 内存。",
          "Mac 首次设置会为两个默认模型下载约 6.94 GB。",
          "由 Dilolabs 开发；nosia.ai 没有链接自己的隐私政策。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Nosia 之前",
        "content": "**在把私密文档交给 Nosia 之前，请先确认 Mac 要求、首次下载，以及缺少隐私页面这一点。**",
        "items": [
          "Mac 要求：据[官网](https://nosia.ai/en/)，需要 Apple M1 或更新的芯片、macOS 26.5 或更高版本，以及运行内置 AI 约 16 GB 或更多内存；该应用不面向 Intel Mac。",
          "首次运行：据官网，设置需要联网，并为两个默认模型下载约 6.94 GB；它会显示进度并允许取消。",
          "Linux 和 Windows：据官网和[仓库](https://github.com/dilolabs/nosia)，Debian、Ubuntu 或装有 Docker Desktop 的 Windows 10、11 通过 get.nosia.ai 的脚本安装；官网建议先阅读脚本再运行。",
          "系统提示：据官网，设置期间 macOS 可能要求输入管理员密码，并请求网络访问和钥匙串访问。",
          "隐私文件：nosia.ai 没有链接隐私政策，而[开发者网站](https://dilolabs.fr/privacy)上的政策没有提到 Nosia（阅读于 2026 年 12 月 25 日）。"
        ],
        "note": "阅读于 2026 年 12 月 25 日。要求和下载内容可能变化。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Nosia",
        "content": [
          "**Mac 应用可从官网或发布页下载；Linux 和 Windows 使用安装脚本。** 官网提供的 Mac 下载为 v0.7.0。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://nosia.ai/en/)"
          },
          {
            "项目": "Mac 下载",
            "链接": "[Mac 下载](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/dilolabs/nosia)"
          },
          {
            "项目": "发布说明",
            "链接": "[发布说明](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "项目": "开发者法律声明",
            "链接": "[开发者法律声明](https://dilolabs.fr/about)"
          },
          {
            "项目": "Docker Hub",
            "链接": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "已读的最新 GitHub 发布 v0.7.1 未列出可下载文件；Mac 下载附在 v0.7.0 上。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Nosia"
        ],
        "rows": [
          {
            "属性": "版本",
            "Nosia": "v0.7.1（官网 Mac 下载：v0.7.0）"
          },
          {
            "属性": "最后更新",
            "Nosia": "2026 年 12 月 2 日（发布 v0.7.1）"
          },
          {
            "属性": "许可证",
            "Nosia": "MIT"
          },
          {
            "属性": "系统",
            "Nosia": "macOS（Apple 芯片）、Debian、Ubuntu、Windows 10 或 11"
          },
          {
            "属性": "价格",
            "Nosia": "安装免费；托管服务和支持不一定免费"
          },
          {
            "属性": "引擎",
            "Nosia": "Mac 上为内置模型；服务器上为你自己的模型"
          },
          {
            "属性": "开发者",
            "Nosia": "Dilolabs，法国鲁昂（据其法律声明）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Nosia 的功能",
        "content": [
          "**Nosia 根据你自己的笔记和文档回答问题，并显示所用来源。** 据官网，系统会先检索相关段落再生成回答；Mac 应用可导入 PDF 和 Markdown 笔记文件夹等文档。",
          "README 称它是一个自托管平台，还提供兼容 OpenAI 的 API、通过 Model Context Protocol 连接工具、共享笔记空间，以及隔离数据的账户。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Nosia 是混合式的：Mac 工作区在 Mac 上运行，服务器和外部连接则取决于你的配置。**"
        ],
        "columns": [
          "方案",
          "项目方说明"
        ],
        "rows": [
          {
            "方案": "在这台 Mac 上",
            "项目方说明": "AI 在你的电脑上运行；文件也留在那里"
          },
          {
            "方案": "Mac 默认模型",
            "项目方说明": "聊天用 Olala，检索用 BGE-M3（官网）"
          },
          {
            "方案": "服务器安装",
            "项目方说明": "在你自己的基础设施上用 Docker Compose"
          },
          {
            "方案": "服务器默认模型",
            "项目方说明": "IBM Granite 4.0 H Tiny 加 Granite 嵌入模型（README）"
          },
          {
            "方案": "其他模型",
            "项目方说明": "通过 LLM_MODEL 使用 Docker Hub AI 的任意模型（README）"
          },
          {
            "方案": "外部连接",
            "项目方说明": "Nosia Cloud、其他服务器、MCP 工具：数据流向各异"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**对于“在这台 Mac 上”工作区，官网称 AI 在你的电脑上运行，你的对话和文档也存储在那里。** 我们没有检查网络流量。"
        ],
        "items": [
          "使用 Nosia Cloud、其他服务器或外部连接时，官网称数据在哪里处理取决于该工作区及其配置。",
          "官网建议检查每个 MCP 工具连接的权限和所发送的数据。",
          "官网和 README 都没有说明遥测或更新检查，nosia.ai 也没有链接隐私政策。",
          "官网提醒 Nosia 可能出错或误读文档，并建议核对重要信息。",
          "据官网，关闭窗口时 Nosia 仍在运行，退出应用才会停止其本地服务。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia 与替代方案",
        "content": [
          "以下文档对话工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Nosia",
            "适合场景": "想要用于笔记和文档的 Mac 应用或 Docker 方案",
            "价格": "免费；MIT"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想要内置向量存储的桌面应用",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Kotaemon](/zh/power-local-llm/kotaemon-review)",
            "适合场景": "想要带引用回答的网页界面",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[PrivateGPT](/zh/power-local-llm/privategpt-review)",
            "适合场景": "想要建立在本地模型服务器上的私有 RAG API",
            "价格": "免费；Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Nosia 免费吗？",
            "a": "Nosia 安装免费，代码以 MIT 许可开放。据官网，托管服务和支持不一定免费，且未列出价格。"
          },
          {
            "q": "Nosia 能离线使用吗？",
            "a": "首次设置需要联网下载约 6.94 GB 模型。此后，据官网，“在这台 Mac 上”工作区在你的电脑上运行 AI；官网没有明确说明离线使用。"
          },
          {
            "q": "Nosia 能在 Windows 或 Intel Mac 上运行吗？",
            "a": "据官网，Windows 10 或 11 可通过 Docker Desktop 和安装脚本运行。Mac 应用不面向 Intel Mac。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Nosia 适合使用 Apple 芯片、macOS 26.5 或更高版本、约 16 GB 内存的 Mac 用户，以及熟悉 Docker、想向自己的笔记和文档提问的团队。",
          "回答质量和开发者关于隐私的说法，本文均未测试，且 nosia.ai 没有链接自己的隐私政策。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Nosia 官网](https://nosia.ai/en/) — 产品介绍、要求和安装步骤。",
          "[GitHub 仓库](https://github.com/dilolabs/nosia) — README、许可证和安装脚本。",
          "[发布 v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — 最新发布版本和日期。",
          "[Mac 下载 v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — 官网提供的磁盘映像。",
          "[本地原生运行说明](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — Mac 应用如何启动服务器镜像。",
          "[Dilolabs 法律声明](https://dilolabs.fr/about) — 开发者、地址和国家。",
          "[Dilolabs 隐私政策](https://dilolabs.fr/privacy) — 开发者网站的政策；其中没有提到 Nosia。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AnythingLLM 评测](/zh/power-local-llm/anythingllm-review) — 桌面端文档对话。",
          "[Kotaemon 评测](/zh/power-local-llm/kotaemon-review) — 带引用回答的网页界面。",
          "[PrivateGPT 评测](/zh/power-local-llm/privategpt-review) — 私有 RAG API 层。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nosia 리뷰: Mac 초기 설정에서 약 6.94GB 모델 내려받기",
    "seoTitle": "Nosia: Mac 초기 설정에 약 6.94GB 모델 다운로드",
    "intro": "[Nosia](https://nosia.ai/en/)는 개발사 Dilolabs에 따르면 내 노트와 문서를 바탕으로 답하고 출처를 보여 주는 무료 MIT 라이선스 AI 어시스턴트입니다. AI를 Mac에서 실행하는 Mac 앱과 Linux·Windows·팀용 Docker 설치가 있습니다. 웹사이트에 따르면 Mac 초기 설정은 기본 모델 두 개를 위해 약 6.94GB를 내려받으며 Apple 실리콘과 macOS 26.5 이상이 필요합니다. 이 리뷰는 웹사이트, GitHub 저장소, 릴리스, Dilolabs의 법적 고지 페이지를 바탕으로 하며 PromptQuorum은 Nosia를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Nosia는 내 노트와 문서를 위한 무료 MIT 어시스턴트입니다. 사이트에 따르면 Mac 초기 설정에 약 6.94GB를 내려받고 Apple 실리콘과 macOS 26.5가 필요합니다.",
    "twitterDescription": "Nosia 리뷰: 내 문서를 위한 무료 오픈소스 로컬 AI 어시스턴트. 사이트는 Mac 초기 설정에서 약 6.94GB 모델을 내려받는다고 안내합니다. 출처 확인, 미테스트.",
    "audience": "설치 전에 Nosia가 무엇을 요구하고 개발사가 개인정보에 대해 무엇을 문서화했는지 알고 싶은 Mac·Linux·Windows 사용자와 소규모 팀을 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nosia review",
    "targetKeywords": [
      "nosia 리뷰",
      "nosia ai mac",
      "로컬 ai 문서 어시스턴트",
      "셀프 호스팅 rag docker",
      "nosia dilolabs"
    ],
    "current_models_mentioned": [
      "IBM Granite 4.0",
      "BGE-M3"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Nosia는 내 노트와 문서를 바탕으로 답하는 무료 MIT 라이선스 어시스턴트로, Mac 앱은 AI를 Mac에서 실행하고 Docker 설치는 Linux·Windows·팀을 지원합니다.** **사이트에 따르면 Mac 초기 설정은 약 6.94GB의 모델을 내려받으며 Apple 실리콘과 macOS 26.5 이상이 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Mac에서 Nosia를 쓰려면 무엇이 필요한가요?",
        "answer": "사이트에 따르면 Apple M1 이상 칩, macOS 26.5 이상, 내장 AI를 위한 약 16GB 이상의 메모리가 필요합니다. 첫 설정에는 인터넷이 필요하고 약 6.94GB를 내려받으며, Intel Mac은 지원하지 않습니다.",
        "bullets": [
          "MIT 라이선스. 설치는 무료이지만 호스팅 서비스와 지원은 반드시 무료는 아닙니다.",
          "확인한 최신 릴리스: v0.7.1(2026년 12월 2일 공개). 사이트가 제공하는 Mac 다운로드는 v0.7.0입니다.",
          "Linux(Debian, Ubuntu)와 Windows 10·11은 설치 스크립트와 Docker를 사용합니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Nosia 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Nosia 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Nosia가 하는 일",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nosia는 내 노트와 문서를 바탕으로 질문에 답하고 출처를 보여 주는 어시스턴트입니다."
          },
          {
            "type": "plain-terms",
            "text": "Mac 앱이나 Docker 구성을 설치하고 노트나 문서를 가져와 질문합니다. 사이트에 따르면 답을 쓰기 전에 관련 구절을 찾아 옵니다."
          }
        ],
        "items": [
          "설치는 무료이며 MIT 라이선스입니다. 사이트에 따르면 호스팅 서비스와 지원은 반드시 무료는 아닙니다.",
          "Mac 앱에는 Apple 실리콘, macOS 26.5 이상, 내장 AI를 위한 약 16GB 메모리가 필요합니다.",
          "Mac 첫 설정에서는 기본 모델 두 개를 위해 약 6.94GB를 내려받습니다.",
          "개발사는 Dilolabs이며, nosia.ai에는 자체 개인정보 처리방침 링크가 없습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nosia 설치 전에",
        "content": "**비공개 문서를 Nosia에 맡기기 전에 Mac 요구 사항, 첫 다운로드, 개인정보 페이지가 없다는 점을 확인하세요.**",
        "items": [
          "Mac 요구 사항: [사이트](https://nosia.ai/en/)에 따르면 Apple M1 이상, macOS 26.5 이상, 내장 AI를 위한 약 16GB 이상의 메모리가 필요하며, 앱은 Intel Mac을 염두에 두지 않았습니다.",
          "첫 실행: 사이트에 따르면 설정에는 인터넷이 필요하고 기본 모델 두 개를 위해 약 6.94GB를 내려받습니다. 진행 상황이 표시되며 취소할 수 있습니다.",
          "Linux와 Windows: 사이트와 [저장소](https://github.com/dilolabs/nosia)에 따르면 Debian, Ubuntu 또는 Docker Desktop이 있는 Windows 10·11은 get.nosia.ai의 스크립트로 설치합니다. 사이트는 실행 전에 스크립트를 읽어 보라고 권합니다.",
          "시스템 요청: 사이트에 따르면 설정 중 macOS가 관리자 암호, 네트워크 접근, 키체인 접근을 요청할 수 있습니다.",
          "개인정보 문서: nosia.ai에는 개인정보 처리방침 링크가 없고, [개발사 사이트](https://dilolabs.fr/privacy)의 방침은 Nosia를 언급하지 않습니다(2026년 12월 25일 확인)."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 요구 사항과 다운로드는 바뀔 수 있습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "Nosia 받기",
        "content": [
          "**Mac 앱은 사이트나 릴리스 페이지에서 내려받고, Linux와 Windows는 설치 스크립트를 사용합니다.** 사이트가 제공하는 Mac 다운로드는 v0.7.0입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://nosia.ai/en/)"
          },
          {
            "항목": "Mac 다운로드",
            "링크": "[Mac 다운로드](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/dilolabs/nosia)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[릴리스 노트](https://github.com/dilolabs/nosia/releases/tag/v0.7.1)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/dilolabs/nosia/blob/main/LICENSE)"
          },
          {
            "항목": "개발사 법적 고지",
            "링크": "[개발사 법적 고지](https://dilolabs.fr/about)"
          },
          {
            "항목": "Docker Hub",
            "링크": "[Docker Hub](https://hub.docker.com/r/dilolabs/nosia)"
          }
        ],
        "note": "확인한 최신 GitHub 릴리스 v0.7.1에는 내려받을 파일이 없고, Mac 다운로드는 v0.7.0에 첨부되어 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Nosia"
        ],
        "rows": [
          {
            "항목": "버전",
            "Nosia": "v0.7.1(사이트의 Mac 다운로드: v0.7.0)"
          },
          {
            "항목": "마지막 업데이트",
            "Nosia": "2026년 12월 2일(릴리스 v0.7.1)"
          },
          {
            "항목": "라이선스",
            "Nosia": "MIT"
          },
          {
            "항목": "시스템",
            "Nosia": "macOS(Apple 실리콘), Debian, Ubuntu, Windows 10·11"
          },
          {
            "항목": "가격",
            "Nosia": "설치는 무료, 호스팅 서비스와 지원은 반드시 무료는 아님"
          },
          {
            "항목": "엔진",
            "Nosia": "Mac에서는 내장 모델, 서버에서는 직접 고른 모델"
          },
          {
            "항목": "개발사",
            "Nosia": "Dilolabs, 프랑스 루앙(법적 고지 기준)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Nosia가 하는 일",
        "content": [
          "**Nosia는 내 노트와 문서를 바탕으로 질문에 답하고 사용한 출처를 보여 줍니다.** 사이트에 따르면 답을 쓰기 전에 관련 구절을 찾아 오며, Mac 앱은 PDF와 Markdown 노트 폴더 같은 문서를 가져옵니다.",
          "README는 OpenAI 호환 API, Model Context Protocol을 통한 도구 연결, 공유 노트 공간, 데이터를 분리하는 계정까지 갖춘 셀프 호스팅 플랫폼이라고 설명합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Nosia는 하이브리드입니다. Mac 작업 공간은 Mac에서 실행되고, 서버와 외부 연결은 설정에 따라 달라집니다.**"
        ],
        "columns": [
          "구성",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "구성": "이 Mac에서",
            "프로젝트 설명": "AI는 내 컴퓨터에서 실행되고 파일도 그곳에 남음"
          },
          {
            "구성": "Mac 기본 모델",
            "프로젝트 설명": "채팅은 Olala, 검색은 BGE-M3(사이트)"
          },
          {
            "구성": "서버 설치",
            "프로젝트 설명": "직접 운영하는 인프라에서 Docker Compose"
          },
          {
            "구성": "서버 기본 모델",
            "프로젝트 설명": "IBM Granite 4.0 H Tiny와 Granite 임베딩(README)"
          },
          {
            "구성": "다른 모델",
            "프로젝트 설명": "LLM_MODEL로 Docker Hub AI의 모든 모델(README)"
          },
          {
            "구성": "외부 연결",
            "프로젝트 설명": "Nosia Cloud, 다른 서버, MCP 도구: 데이터 흐름은 다름"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**\"이 Mac에서\" 작업 공간에 대해 사이트는 AI가 내 컴퓨터에서 실행되고 대화와 문서도 그곳에 저장된다고 밝힙니다.** 네트워크 트래픽은 확인하지 않았습니다."
        ],
        "items": [
          "Nosia Cloud, 다른 서버, 외부 연결을 쓰면 데이터가 어디서 처리되는지는 해당 작업 공간과 설정에 달려 있다고 사이트는 밝힙니다.",
          "사이트는 MCP 도구 연결마다 권한과 전송되는 데이터를 검토하라고 권합니다.",
          "사이트와 README는 텔레메트리나 업데이트 확인에 대해 아무 말도 하지 않으며, nosia.ai에는 개인정보 처리방침 링크가 없습니다.",
          "사이트는 Nosia가 실수하거나 문서를 잘못 읽을 수 있으므로 중요한 정보는 확인하라고 경고합니다.",
          "사이트에 따르면 창을 닫아도 Nosia는 계속 실행되고, 앱을 종료하면 로컬 서비스가 멈춥니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nosia와 대안",
        "content": [
          "다음 문서 채팅 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Nosia",
            "이럴 때 선택": "노트와 문서를 위한 Mac 앱이나 Docker 구성이 필요할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "벡터 저장소가 내장된 데스크톱 앱을 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Kotaemon](/ko/power-local-llm/kotaemon-review)",
            "이럴 때 선택": "출처가 붙은 답변을 주는 웹 화면을 원할 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[PrivateGPT](/ko/power-local-llm/privategpt-review)",
            "이럴 때 선택": "로컬 모델 서버 위의 비공개 RAG API를 원할 때",
            "가격": "무료, Apache-2.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Nosia는 무료인가요?",
            "a": "Nosia는 설치가 무료이고 코드는 MIT 라이선스로 공개되어 있습니다. 사이트에 따르면 호스팅 서비스와 지원은 반드시 무료는 아니며 가격은 밝히지 않습니다."
          },
          {
            "q": "Nosia는 오프라인에서 동작하나요?",
            "a": "초기 설정에는 약 6.94GB의 모델을 내려받기 위해 인터넷이 필요합니다. 그 후에는 사이트에 따르면 \"이 Mac에서\" 작업 공간이 AI를 내 컴퓨터에서 실행하지만, 오프라인 사용을 명시하지는 않습니다."
          },
          {
            "q": "Nosia는 Windows나 Intel Mac에서 동작하나요?",
            "a": "사이트에 따르면 Windows 10·11은 Docker Desktop과 설치 스크립트로 동작합니다. Mac 앱은 Intel Mac을 염두에 두지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Apple 실리콘에 macOS 26.5 이상, 메모리 약 16GB인 Mac 사용자와, Docker에 익숙하고 자기 노트와 문서에 질문하려는 팀에 맞습니다.",
          "답변 품질과 개발사의 개인정보 관련 설명은 여기서 테스트하지 않았으며, nosia.ai에는 자체 개인정보 처리방침 링크가 없습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Nosia 웹사이트](https://nosia.ai/en/) — 제품 설명, 요구 사항, 설치 단계.",
          "[GitHub 저장소](https://github.com/dilolabs/nosia) — README, 라이선스, 설치 스크립트.",
          "[릴리스 v0.7.1](https://github.com/dilolabs/nosia/releases/tag/v0.7.1) — 최신 릴리스와 날짜.",
          "[Mac 다운로드 v0.7.0](https://github.com/dilolabs/nosia/releases/download/v0.7.0/Nosia-Native-arm64.dmg) — 사이트가 제공하는 디스크 이미지.",
          "[네이티브 로컬 실행 설명](https://github.com/dilolabs/nosia/blob/main/docs/native-local.md) — Mac 앱이 서버 이미지를 실행하는 방식.",
          "[Dilolabs 법적 고지](https://dilolabs.fr/about) — 개발사, 주소, 국가.",
          "[Dilolabs 개인정보 처리방침](https://dilolabs.fr/privacy) — 개발사 사이트의 방침으로, Nosia는 언급하지 않습니다."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 데스크톱 문서 채팅.",
          "[Kotaemon 리뷰](/ko/power-local-llm/kotaemon-review) — 출처가 붙은 답변의 웹 화면.",
          "[PrivateGPT 리뷰](/ko/power-local-llm/privategpt-review) — 비공개 RAG API 계층.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
