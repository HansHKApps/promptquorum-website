// AppFlowy Review: open-source docs, databases and projects workspace with local workspaces, cloud sync and a self-hosted edition
// Slug: appflowy-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, releases 0.15.0-0.16.0, API; Local AI blog and source code 2027-01-01), appflowy.com (home, pricing, download), the AppFlowy-Cloud licence files and the App Store listing. Privacy policy and terms pages returned no readable text. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.16.0 on 2026-12-23). HQ flag unset (no policy source read).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-en.webp",
    "title": "AppFlowy Review: Free Open-Source Workspace With Local AI",
    "seoTitle": "AppFlowy Review: Free, AGPL-3.0, Local AI via Ollama",
    "intro": "AppFlowy is an open-source workspace for documents, databases and projects, built with Flutter and Rust. It runs on macOS, Windows, Linux, iOS and Android, offers a free Personal plan and a self-hosted edition, and includes AI features. This review covers editions, AI and privacy limits.",
    "metaDescription": "AppFlowy is worth a try as an open-source Notion alternative: free Personal plan, local AI through Ollama on desktop, and a self-hosted edition.",
    "twitterDescription": "AppFlowy is worth a try as an open-source Notion alternative: free Personal plan, local AI through Ollama on desktop, and a self-hosted edition.",
    "audience": "People who want an open-source docs and project workspace on desktop and phone, who care where the data lives, and who want to know what the AI features need.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "appflowy review",
      "open source notion alternative",
      "self hosted workspace",
      "appflowy local ai ollama",
      "appflowy pricing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy is an open-source alternative to Notion whose AI can run on your own computer through Ollama, and the maker says this Local AI is free.** It covers documents, databases and projects on macOS, Windows, Linux, iOS and Android; the client is AGPL-3.0, with a free Personal plan and a separately licensed self-hosted edition.",
    "quickAnswerTop": {
      "en": {
        "question": "Can AppFlowy run AI on my own computer?",
        "answer": "Yes, in the desktop app: AppFlowy says its Local AI is free and runs through Ollama on macOS (M1 or later), Windows 10 or later and Linux. Cloud workspaces still sync through AppFlowy's servers, while the website says a self-hosted instance stays on your own infrastructure.",
        "bullets": [
          "AGPL-3.0 client; Personal plan $0, Pro $12 per member and month billed annually.",
          "Desktop apps for macOS, Windows and Linux, plus iOS and Android apps.",
          "Latest release read: 0.16.0, published on 23 December 2026."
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
        "label": "Get AppFlowy",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up AppFlowy",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "Local AI with Ollama",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy is an open-source workspace for documents, databases and projects, with a free plan and a self-hosted edition."
          },
          {
            "type": "plain-terms",
            "text": "You write pages, build databases and boards, and sync them across devices through AppFlowy Cloud or your own server. AI features such as meeting notes and search are part of the workspace."
          }
        ],
        "items": [
          "Client licence: AGPL-3.0; the paid self-hosted edition has its own licence agreement.",
          "Personal plan: free, 1 workspace owner, 100 MB storage, 7 days of version history.",
          "Pro plan: $12 per member and month billed annually, unlimited storage, 90 days of version history.",
          "The desktop app has Local AI through Ollama, which the maker announced as free in April 2025.",
          "Latest release read: 0.16.0, published on 23 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, source code, website and release notes, read up to 1 January 2027; not hands-on tested."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get AppFlowy",
        "content": [
          "**Download AppFlowy from the website or GitHub Releases, or install the iOS and Android apps from the stores.** The releases list a macOS disk image, a Windows installer, Linux AppImage, .deb and .rpm packages and an Android APK."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[appflowy.com](https://appflowy.com)"
          },
          {
            "Item": "Downloads (all platforms)",
            "Link": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "Item": "Releases",
            "Link": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "Item": "Self-hosting guide",
            "Link": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "Item": "Pricing",
            "Link": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "Self-hosting follows the guide linked above. The paid self-hosted edition is covered by a separate software licence agreement from APPFLOWY PTE. LTD., granted per server for one year."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up AppFlowy",
        "content": [
          "**Install the app first; Ollama is only needed for Local AI.**"
        ],
        "numberedItems": [
          "Download the app from the [download page](https://appflowy.com/download) or the app store on your phone.",
          "Use AppFlowy Cloud, or run your own server with the [self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production).",
          "For Local AI, install Ollama and run `ollama pull llama3.1` and `ollama pull nomic-embed-text`.",
          "Keep Ollama running; the default address is http://localhost:11434.",
          "Turn on Local AI in the desktop app settings."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "AppFlowy"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "AppFlowy": "0.16.0"
          },
          {
            "Attribute": "Released",
            "AppFlowy": "23 December 2026"
          },
          {
            "Attribute": "Last commit on main",
            "AppFlowy": "28 October 2026"
          },
          {
            "Attribute": "Licence",
            "AppFlowy": "AGPL-3.0 (client)"
          },
          {
            "Attribute": "Platform",
            "AppFlowy": "macOS, Windows, Linux, iOS, Android"
          },
          {
            "Attribute": "Price",
            "AppFlowy": "Free Personal; Pro $12 per member and month, billed annually"
          },
          {
            "Attribute": "Built with",
            "AppFlowy": "Flutter and Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "What AppFlowy Does",
        "content": [
          "**AppFlowy combines documents, databases and project views in one workspace.** The README calls it the open-source alternative to Notion and says it is built with Flutter and Rust.",
          "Pro adds unlimited members charged per member, timeline with dependencies, dashboards, custom team spaces, permission groups, unlimited forms and charts, and PDF export with subpages.",
          "Release 0.15.3 added Google Calendar-based meeting reminders on macOS and Windows and linked database views; release 0.15.0 added dashboards that combine views from several databases.",
          "Release 0.16.0 added a document outline, repeating database templates, offline Mermaid diagrams and transcription in Japanese, Korean, Mandarin and Cantonese."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Local AI with Ollama",
        "content": [
          "**AppFlowy can send its AI features to a model on your own computer through Ollama.** The [maker's announcement](https://appflowy.com/blog/appflowy_local_ai_ollama) lists AI chat and writing tools such as summarize, fix spelling and continue writing, on macOS (M1 or later), Windows 10 or later and Linux. In the [source code](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) the defaults are llama3.1 for chat and nomic-embed-text for embeddings."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "AI on Personal",
            "What the project says": "Limited trial for meeting notes, transcript and responses; AI search listed as Local AI",
            "Limit": "Trial limits not stated"
          },
          {
            "Item": "Local models",
            "What the project says": "Ollama on desktop; announced as free",
            "Limit": "Needs Ollama running and the models downloaded"
          },
          {
            "Item": "Self-hosting",
            "What the project says": "Guide on the website; separate licence for the paid edition",
            "Limit": "Licence per server, 1 year"
          },
          {
            "Item": "Personal plan",
            "What the project says": "100 MB storage, 7 MB uploads, 7 days of history",
            "Limit": "Pro lifts these limits"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Draft and polish:** ask AI in a document to continue a text, fix spelling or shorten it.",
          "**Catch up:** summarize a long page of notes.",
          "**Plan work:** keep tasks in a database and view them as a board or calendar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Where your data lives depends on the workspace type; the privacy policy page returned no text when fetched.**"
        ],
        "items": [
          "The website says a self-hosted instance runs on your own infrastructure and that the vendor has no access to it.",
          "Cloud workspaces sync through AppFlowy's servers; the release notes say creating new dashboard widget views in a local workspace needed a server connection.",
          "The pages read do not name the provider that handles AI requests on the cloud plans.",
          "The meeting reminders in 0.15.3 check a connected Google Calendar, which is an optional connection.",
          "The App Store lists APPFLOWY PTE. LTD as seller; no policy page naming a company country was read."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Local AI does not start.** Check that Ollama is running and both models are installed; some users report trouble even then ([user report](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)).",
          "**Old self-hosted server.** Desktop 0.16.0 [requires](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 or later.",
          "**Expecting Ollama on the phone.** This is still an [open feature request](https://github.com/AppFlowy-IO/AppFlowy/issues/8040).",
          "**Relying on sync without a copy.** An [open user report](https://github.com/AppFlowy-IO/AppFlowy/issues/8455) describes checklist items lost with cloud sync, so keep exports of important pages."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy vs. Alternatives",
        "content": [
          "These workspace tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "AppFlowy",
            "Pick it when": "You want an open-source docs and project workspace with a self-hosted option",
            "Price": "Free plan; Pro $12"
          },
          {
            "Tool": "[AFFiNE](/power-local-llm/affine-review)",
            "Pick it when": "You want docs, whiteboards and databases in a local-first workspace",
            "Price": "Free plan; paid tiers"
          },
          {
            "Tool": "[Logseq](/power-local-llm/logseq-review)",
            "Pick it when": "You prefer an outliner built around linked notes",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AppFlowy free?",
            "a": "The client is AGPL-3.0 and the Personal plan costs $0 with 100 MB storage. Pro costs $12 per member and month billed annually, or $16 billed monthly, according to the pricing page."
          },
          {
            "q": "Can I self-host AppFlowy?",
            "a": "Yes. The website offers a self-hosting guide. The paid self-hosted edition is covered by a separate licence agreement granted per server for one year."
          },
          {
            "q": "Does AppFlowy support local AI models?",
            "a": "Yes, in the desktop app through Ollama. AppFlowy announced Local AI as free in April 2025; it needs Ollama running and a chat and an embedding model downloaded. The defaults in the source code are llama3.1 and nomic-embed-text."
          },
          {
            "q": "Which platforms does AppFlowy run on?",
            "a": "macOS, Windows and Linux desktops, plus iOS and Android apps, according to the download page."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AppFlowy suits people who want an open-source docs and project workspace on desktop and phone, with a free plan and the option to self-host.",
          "The reservations: the privacy policy could not be read, local AI is a desktop feature, the free plan is small, and the self-hosted edition needs a paid licence."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README and licence.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versions 0.15.0 to 0.16.0.",
          "[Pricing](https://appflowy.com/pricing) — plans and limits.",
          "[Download](https://appflowy.com/download) — platforms and stores.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — self-hosting steps.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — paid self-hosted licence.",
          "[Local AI announcement](https://appflowy.com/blog/appflowy_local_ai_ollama) — Ollama integration, April 2025.",
          "[Local AI source code](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — default server address and models, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Knowledge Retrieval Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — notes and document tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "open-source Notion alternative with free local AI via Ollama",
      "fact": "AppFlowy says its Local AI, which runs through Ollama on desktop, is free for everyone.",
      "sourceUrl": "https://appflowy.com/blog/appflowy_local_ai_ollama",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-de.webp",
    "title": "AppFlowy Review: Kostenloser Open-Source-Workspace mit lokaler KI",
    "seoTitle": "AppFlowy Review: gratis, AGPL-3.0, lokale KI via Ollama",
    "intro": "AppFlowy ist ein quelloffener Arbeitsbereich für Dokumente, Datenbanken und Projekte, gebaut mit Flutter und Rust. Er läuft unter macOS, Windows, Linux, iOS und Android, bietet einen kostenlosen Personal-Plan und eine selbst gehostete Edition und enthält KI-Funktionen. Dieses Review behandelt Editionen, KI und Datenschutzgrenzen.",
    "metaDescription": "AppFlowy lohnt sich als quelloffene Notion-Alternative: kostenloser Personal-Plan, lokale KI über Ollama am Desktop und Selbsthosting-Edition.",
    "twitterDescription": "AppFlowy lohnt sich als quelloffene Notion-Alternative: kostenloser Personal-Plan, lokale KI über Ollama am Desktop und Selbsthosting-Edition.",
    "audience": "Menschen, die einen quelloffenen Arbeitsbereich für Dokumente und Projekte auf Desktop und Handy wollen, auf den Speicherort ihrer Daten achten und wissen möchten, was die KI-Funktionen brauchen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "appflowy test",
      "open source notion alternative",
      "selbst gehosteter arbeitsbereich",
      "appflowy lokale ki ollama",
      "appflowy preise"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy ist eine quelloffene Notion-Alternative, deren KI über Ollama auf Ihrem eigenen Rechner laufen kann, und laut Anbieter ist diese lokale KI kostenlos.** Sie deckt Dokumente, Datenbanken und Projekte unter macOS, Windows, Linux, iOS und Android ab; der Client steht unter AGPL-3.0, mit kostenlosem Personal-Plan und separat lizenzierter Selbsthosting-Edition.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann die KI von AppFlowy auf meinem Rechner laufen?",
        "answer": "Ja, in der Desktop-App: Laut AppFlowy ist Local AI kostenlos und läuft über Ollama unter macOS (M1 oder neuer), Windows 10 oder neuer und Linux. Cloud-Arbeitsbereiche werden weiterhin über die Server von AppFlowy synchronisiert, eine selbst gehostete Instanz bleibt laut Website auf Ihrer Infrastruktur.",
        "bullets": [
          "AGPL-3.0-Client; Personal-Plan 0 $, Pro 12 $ pro Mitglied und Monat bei jährlicher Zahlung.",
          "Desktop-Apps für macOS, Windows und Linux sowie Apps für iOS und Android.",
          "Gelesene aktuelle Version: 0.16.0, veröffentlicht am 23. Dezember 2026."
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
        "label": "AppFlowy holen",
        "anchor": "get-it"
      },
      {
        "label": "AppFlowy einrichten",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "Lokale KI mit Ollama",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy ist ein quelloffener Arbeitsbereich für Dokumente, Datenbanken und Projekte mit Gratisplan und selbst gehosteter Edition."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben Seiten, bauen Datenbanken und Boards und synchronisieren sie über AppFlowy Cloud oder Ihren eigenen Server. KI-Funktionen wie Meeting-Notizen und Suche gehören zum Arbeitsbereich."
          }
        ],
        "items": [
          "Client-Lizenz: AGPL-3.0; die kostenpflichtige selbst gehostete Edition hat eine eigene Lizenzvereinbarung.",
          "Personal-Plan: kostenlos, 1 Workspace-Inhaber, 100 MB Speicher, 7 Tage Versionsverlauf.",
          "Pro-Plan: 12 $ pro Mitglied und Monat bei jährlicher Zahlung, unbegrenzter Speicher, 90 Tage Versionsverlauf.",
          "Die Desktop-App bietet lokale KI über Ollama, vom Anbieter im April 2025 als kostenlos angekündigt.",
          "Gelesene aktuelle Version: 0.16.0, veröffentlicht am 23. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Quellcode, Website und Release-Notes, gelesen bis zum 1. Januar 2027; nicht praktisch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AppFlowy bekommen",
        "content": [
          "**Laden Sie AppFlowy von der Website oder von GitHub Releases herunter, oder installieren Sie die iOS- und Android-Apps aus den Stores.** Die Releases enthalten ein macOS-Disk-Image, einen Windows-Installer, Linux-Pakete als AppImage, .deb und .rpm sowie ein Android-APK."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[appflowy.com](https://appflowy.com)"
          },
          {
            "Angebot": "Downloads (alle Plattformen)",
            "Link": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "Angebot": "Releases",
            "Link": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "Angebot": "Anleitung zum Selbsthosting",
            "Link": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "Angebot": "Preise",
            "Link": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "Das Selbsthosting folgt der oben verlinkten Anleitung. Für die kostenpflichtige selbst gehostete Edition gilt eine eigene Softwarelizenzvereinbarung von APPFLOWY PTE. LTD., erteilt pro Server für ein Jahr."
      },
      "setup": {
        "id": "setup",
        "title": "AppFlowy einrichten",
        "content": [
          "**Zuerst die App installieren; Ollama brauchen Sie nur für die lokale KI.**"
        ],
        "numberedItems": [
          "App von der [Download-Seite](https://appflowy.com/download) oder aus dem App-Store des Handys laden.",
          "AppFlowy Cloud nutzen oder mit der [Selbsthosting-Anleitung](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) einen eigenen Server betreiben.",
          "Für lokale KI Ollama installieren und `ollama pull llama3.1` sowie `ollama pull nomic-embed-text` ausführen.",
          "Ollama laufen lassen; die Standardadresse ist http://localhost:11434.",
          "Local AI in den Einstellungen der Desktop-App einschalten."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "AppFlowy"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "AppFlowy": "0.16.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "AppFlowy": "23. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "AppFlowy": "28. Oktober 2026"
          },
          {
            "Merkmal": "Lizenz",
            "AppFlowy": "AGPL-3.0 (Client)"
          },
          {
            "Merkmal": "Plattform",
            "AppFlowy": "macOS, Windows, Linux, iOS, Android"
          },
          {
            "Merkmal": "Preis",
            "AppFlowy": "Personal kostenlos; Pro 12 $ pro Mitglied und Monat, jährlich"
          },
          {
            "Merkmal": "Gebaut mit",
            "AppFlowy": "Flutter und Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "Was AppFlowy kann",
        "content": [
          "**AppFlowy vereint Dokumente, Datenbanken und Projektansichten in einem Arbeitsbereich.** Die README nennt es die Open-Source-Alternative zu Notion und gibt Flutter und Rust als Basis an.",
          "Pro bringt unbegrenzte Mitglieder mit Abrechnung pro Mitglied, Zeitleiste mit Abhängigkeiten, Dashboards, eigene Team-Spaces, Berechtigungsgruppen, unbegrenzte Formulare und Diagramme sowie PDF-Export mit Unterseiten.",
          "Version 0.15.3 brachte Meeting-Erinnerungen über Google Kalender unter macOS und Windows sowie verknüpfte Datenbankansichten; Version 0.15.0 brachte Dashboards, die Ansichten mehrerer Datenbanken kombinieren.",
          "Version 0.16.0 brachte eine Dokumentgliederung, wiederkehrende Datenbankvorlagen, Offline-Mermaid-Diagramme und Transkription in Japanisch, Koreanisch, Mandarin und Kantonesisch."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Lokale KI mit Ollama",
        "content": [
          "**AppFlowy kann seine KI-Funktionen über Ollama an ein Modell auf Ihrem Rechner schicken.** Die [Ankündigung des Anbieters](https://appflowy.com/blog/appflowy_local_ai_ollama) nennt KI-Chat und Schreibhilfen wie Zusammenfassen, Rechtschreibkorrektur und Weiterschreiben, unter macOS (M1 oder neuer), Windows 10 oder neuer und Linux. Im [Quellcode](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) sind llama3.1 für den Chat und nomic-embed-text für Embeddings voreingestellt."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "KI im Personal-Plan",
            "Laut Projekt": "Begrenzte Testphase für Meeting-Notizen, Transkript und Antworten; KI-Suche als Local AI",
            "Grenze": "Testgrenzen nicht genannt"
          },
          {
            "Punkt": "Lokale Modelle",
            "Laut Projekt": "Ollama am Desktop; als kostenlos angekündigt",
            "Grenze": "Ollama muss laufen und die Modelle müssen geladen sein"
          },
          {
            "Punkt": "Selbsthosting",
            "Laut Projekt": "Anleitung auf der Website; eigene Lizenz für die bezahlte Edition",
            "Grenze": "Lizenz pro Server, 1 Jahr"
          },
          {
            "Punkt": "Personal-Plan",
            "Laut Projekt": "100 MB Speicher, 7 MB Uploads, 7 Tage Verlauf",
            "Grenze": "Pro hebt die Grenzen auf"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Entwerfen und feilen:** die KI im Dokument bitten, weiterzuschreiben, Rechtschreibung zu korrigieren oder zu kürzen.",
          "**Aufholen:** eine lange Notizseite zusammenfassen.",
          "**Planen:** Aufgaben in einer Datenbank führen und als Board oder Kalender ansehen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Wo Ihre Daten liegen, hängt von der Art des Arbeitsbereichs ab; die Seite mit der Datenschutzerklärung lieferte beim Abruf keinen Text.**"
        ],
        "items": [
          "Laut Website läuft eine selbst gehostete Instanz auf Ihrer eigenen Infrastruktur, und der Anbieter hat darauf keinen Zugriff.",
          "Cloud-Arbeitsbereiche werden über die Server von AppFlowy synchronisiert; laut Release-Notes brauchte das Anlegen neuer Dashboard-Widget-Ansichten in einem lokalen Arbeitsbereich eine Serververbindung.",
          "Die gelesenen Seiten nennen nicht den Anbieter, der KI-Anfragen in den Cloud-Plänen verarbeitet.",
          "Die Meeting-Erinnerungen in 0.15.3 prüfen einen verbundenen Google Kalender; diese Verbindung ist optional.",
          "Der App Store nennt APPFLOWY PTE. LTD als Verkäufer; eine Richtlinienseite mit dem Land des Unternehmens wurde nicht gelesen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Lokale KI startet nicht.** Prüfen Sie, ob Ollama läuft und beide Modelle installiert sind; manche Nutzer berichten auch dann von Problemen ([Nutzerbericht](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)).",
          "**Alter eigener Server.** Desktop 0.16.0 [setzt](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 oder neuer voraus.",
          "**Ollama am Handy erwarten.** Das ist noch ein [offener Funktionswunsch](https://github.com/AppFlowy-IO/AppFlowy/issues/8040).",
          "**Sich ohne Kopie auf die Synchronisierung verlassen.** Ein [offener Nutzerbericht](https://github.com/AppFlowy-IO/AppFlowy/issues/8455) beschreibt verlorene Checklisteneinträge bei der Cloud-Synchronisierung; exportieren Sie wichtige Seiten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy im Vergleich",
        "content": [
          "Diese Arbeitsbereich-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "AppFlowy",
            "Wählen, wenn": "Sie einen quelloffenen Arbeitsbereich für Dokumente und Projekte mit Selbsthosting-Option möchten",
            "Preis": "Gratisplan; Pro 12 $"
          },
          {
            "Tool": "[AFFiNE](/de/power-local-llm/affine-review)",
            "Wählen, wenn": "Sie Dokumente, Whiteboards und Datenbanken in einem Local-First-Arbeitsbereich möchten",
            "Preis": "Gratisplan; Bezahlstufen"
          },
          {
            "Tool": "[Logseq](/de/power-local-llm/logseq-review)",
            "Wählen, wenn": "Sie einen Outliner rund um verknüpfte Notizen bevorzugen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist AppFlowy kostenlos?",
            "a": "Der Client steht unter AGPL-3.0, und der Personal-Plan kostet 0 $ bei 100 MB Speicher. Pro kostet laut Preisseite 12 $ pro Mitglied und Monat bei jährlicher Zahlung oder 16 $ bei monatlicher Zahlung."
          },
          {
            "q": "Kann ich AppFlowy selbst hosten?",
            "a": "Ja. Die Website bietet eine Anleitung zum Selbsthosting. Für die kostenpflichtige selbst gehostete Edition gilt eine eigene Lizenzvereinbarung, erteilt pro Server für ein Jahr."
          },
          {
            "q": "Unterstützt AppFlowy lokale KI-Modelle?",
            "a": "Ja, in der Desktop-App über Ollama. AppFlowy hat Local AI im April 2025 als kostenlos angekündigt; Ollama muss laufen und ein Chat- sowie ein Embedding-Modell geladen sein. Im Quellcode sind llama3.1 und nomic-embed-text voreingestellt."
          },
          {
            "q": "Auf welchen Plattformen läuft AppFlowy?",
            "a": "Auf Desktops mit macOS, Windows und Linux sowie als Apps für iOS und Android, laut Download-Seite."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "AppFlowy eignet sich für Nutzer, die einen quelloffenen Arbeitsbereich für Dokumente und Projekte auf Desktop und Handy mit Gratisplan und Selbsthosting-Option wollen.",
          "Die Vorbehalte: Die Datenschutzerklärung ließ sich nicht lesen, lokale KI ist eine Desktop-Funktion, der Gratisplan ist klein, und die selbst gehostete Edition braucht eine bezahlte Lizenz."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README und Lizenz.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — Versionen 0.15.0 bis 0.16.0.",
          "[Pricing](https://appflowy.com/pricing) — Pläne und Grenzen.",
          "[Download](https://appflowy.com/download) — Plattformen und Stores.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — Schritte zum Selbsthosting.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — bezahlte selbst gehostete Lizenz.",
          "[Ankündigung Local AI](https://appflowy.com/blog/appflowy_local_ai_ollama) — Ollama-Anbindung, April 2025.",
          "[Quellcode Local AI](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — Standardadresse und Modelle, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Wissenssuche im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — Notiz- und Dokumentenwerkzeuge nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-es.webp",
    "title": "AppFlowy Review: espacio gratuito y de código abierto con IA local",
    "seoTitle": "AppFlowy Review: gratis, AGPL-3.0, IA con Ollama",
    "intro": "AppFlowy es un espacio de trabajo de código abierto para documentos, bases de datos y proyectos, creado con Flutter y Rust. Funciona en macOS, Windows, Linux, iOS y Android, ofrece un plan Personal gratuito y una edición autoalojada e incluye funciones de IA. Esta reseña cubre ediciones, IA y límites de privacidad.",
    "metaDescription": "AppFlowy merece una prueba como alternativa abierta a Notion: plan Personal gratis, IA local con Ollama en el escritorio y edición autoalojada.",
    "twitterDescription": "AppFlowy merece una prueba como alternativa abierta a Notion: plan Personal gratis, IA local con Ollama en el escritorio y edición autoalojada.",
    "audience": "Personas que quieren un espacio de documentos y proyectos de código abierto en escritorio y móvil, que se fijan en dónde están sus datos y quieren saber qué necesitan las funciones de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "reseña appflowy",
      "alternativa open source a notion",
      "espacio de trabajo autoalojado",
      "appflowy ia local ollama",
      "precios de appflowy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy es una alternativa de código abierto a Notion cuya IA puede funcionar en tu propio equipo mediante Ollama, y el creador dice que esta IA local es gratuita.** Cubre documentos, bases de datos y proyectos en macOS, Windows, Linux, iOS y Android; el cliente es AGPL-3.0, con un plan Personal gratuito y una edición autoalojada con licencia aparte.",
    "quickAnswerTop": {
      "es": {
        "question": "¿La IA de AppFlowy puede funcionar en mi equipo?",
        "answer": "Sí, en la app de escritorio: según AppFlowy, Local AI es gratuita y usa Ollama en macOS (M1 o posterior), Windows 10 o posterior y Linux. Los espacios en la nube siguen sincronizándose por los servidores de AppFlowy, mientras que una instancia autoalojada, según la web, se queda en tu infraestructura.",
        "bullets": [
          "Cliente AGPL-3.0; plan Personal a 0 $, Pro a 12 $ por miembro y mes con pago anual.",
          "Apps de escritorio para macOS, Windows y Linux, y apps para iOS y Android.",
          "Última versión leída: 0.16.0, publicada el 23 de diciembre de 2026."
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
        "label": "Obtener AppFlowy",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar AppFlowy",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "IA local con Ollama",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy es un espacio de trabajo de código abierto para documentos, bases de datos y proyectos, con plan gratis y edición autoalojada."
          },
          {
            "type": "plain-terms",
            "text": "Escribes páginas, creas bases de datos y tableros y los sincronizas con AppFlowy Cloud o con tu propio servidor. Funciones de IA como notas de reuniones y búsqueda forman parte del espacio de trabajo."
          }
        ],
        "items": [
          "Licencia del cliente: AGPL-3.0; la edición autoalojada de pago tiene su propio acuerdo de licencia.",
          "Plan Personal: gratis, 1 propietario del espacio, 100 MB de almacenamiento, 7 días de historial de versiones.",
          "Plan Pro: 12 $ por miembro y mes con pago anual, almacenamiento ilimitado, 90 días de historial.",
          "La app de escritorio tiene IA local con Ollama, que el creador anunció como gratuita en abril de 2025.",
          "Última versión leída: 0.16.0, publicada el 23 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, el código fuente, la web y las notas de versión, leídos hasta el 1 de enero de 2027; no probado en la práctica."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir AppFlowy",
        "content": [
          "**Descarga AppFlowy desde el sitio web o desde GitHub Releases, o instala las apps de iOS y Android desde las tiendas.** Las versiones incluyen una imagen de disco para macOS, un instalador para Windows, paquetes AppImage, .deb y .rpm para Linux y un APK de Android."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[appflowy.com](https://appflowy.com)"
          },
          {
            "Elemento": "Descargas (todas las plataformas)",
            "Enlace": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "Elemento": "Guía de autoalojamiento",
            "Enlace": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "El autoalojamiento sigue la guía enlazada arriba. La edición autoalojada de pago se rige por un acuerdo de licencia de software de APPFLOWY PTE. LTD., concedido por servidor durante un año."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar AppFlowy",
        "content": [
          "**Instala primero la app; Ollama solo hace falta para la IA local.**"
        ],
        "numberedItems": [
          "Descarga la app desde la [página de descarga](https://appflowy.com/download) o la tienda de tu móvil.",
          "Usa AppFlowy Cloud o monta tu servidor con la [guía de autoalojamiento](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production).",
          "Para la IA local, instala Ollama y ejecuta `ollama pull llama3.1` y `ollama pull nomic-embed-text`.",
          "Deja Ollama en marcha; la dirección por defecto es http://localhost:11434.",
          "Activa Local AI en los ajustes de la app de escritorio."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "AppFlowy"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "AppFlowy": "0.16.0"
          },
          {
            "Atributo": "Publicada",
            "AppFlowy": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "AppFlowy": "28 de octubre de 2026"
          },
          {
            "Atributo": "Licencia",
            "AppFlowy": "AGPL-3.0 (cliente)"
          },
          {
            "Atributo": "Plataforma",
            "AppFlowy": "macOS, Windows, Linux, iOS, Android"
          },
          {
            "Atributo": "Precio",
            "AppFlowy": "Personal gratis; Pro 12 $ por miembro y mes, anual"
          },
          {
            "Atributo": "Creado con",
            "AppFlowy": "Flutter y Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "Qué hace AppFlowy",
        "content": [
          "**AppFlowy reúne documentos, bases de datos y vistas de proyecto en un solo espacio de trabajo.** El README lo describe como la alternativa de código abierto a Notion y dice que está creado con Flutter y Rust.",
          "Pro añade miembros ilimitados con cobro por miembro, cronograma con dependencias, paneles, espacios de equipo personalizados, grupos de permisos, formularios y gráficos ilimitados y exportación a PDF con subpáginas.",
          "La versión 0.15.3 añadió recordatorios de reuniones con Google Calendar en macOS y Windows y vistas de bases de datos enlazadas; la 0.15.0 añadió paneles que combinan vistas de varias bases de datos.",
          "La versión 0.16.0 añadió un esquema del documento, plantillas repetitivas de bases de datos, diagramas Mermaid sin conexión y transcripción en japonés, coreano, mandarín y cantonés."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA local con Ollama",
        "content": [
          "**AppFlowy puede enviar sus funciones de IA a un modelo en tu equipo mediante Ollama.** El [anuncio del creador](https://appflowy.com/blog/appflowy_local_ai_ollama) cita el chat de IA y ayudas de escritura como resumir, corregir ortografía y continuar un texto, en macOS (M1 o posterior), Windows 10 o posterior y Linux. En el [código fuente](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) vienen por defecto llama3.1 para el chat y nomic-embed-text para embeddings."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "IA en Personal",
            "Según el proyecto": "Prueba limitada de notas de reuniones, transcripción y respuestas; búsqueda con IA como Local AI",
            "Límite": "Límites de la prueba no indicados"
          },
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Ollama en escritorio; anunciada como gratuita",
            "Límite": "Requiere Ollama en marcha y los modelos descargados"
          },
          {
            "Elemento": "Autoalojamiento",
            "Según el proyecto": "Guía en el sitio web; licencia aparte para la edición de pago",
            "Límite": "Licencia por servidor, 1 año"
          },
          {
            "Elemento": "Plan Personal",
            "Según el proyecto": "100 MB de almacenamiento, subidas de 7 MB, 7 días de historial",
            "Límite": "Pro elimina estos límites"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Redactar y pulir:** pide a la IA en un documento que continúe, corrija o acorte un texto.",
          "**Ponerse al día:** resume una página larga de notas.",
          "**Organizar:** lleva tareas en una base de datos y míralas como tablero o calendario."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Dónde quedan tus datos depende del tipo de espacio; la página de la política de privacidad no devolvió texto al consultarla.**"
        ],
        "items": [
          "Según el sitio web, una instancia autoalojada se ejecuta en tu propia infraestructura y el proveedor no tiene acceso a ella.",
          "Los espacios en la nube se sincronizan por los servidores de AppFlowy; según las notas de versión, crear nuevas vistas de widgets de paneles en un espacio local requería conexión con un servidor.",
          "Las páginas leídas no nombran al proveedor que procesa las solicitudes de IA en los planes en la nube.",
          "Los recordatorios de reuniones de la 0.15.3 consultan un Google Calendar conectado; esa conexión es opcional.",
          "La App Store indica a APPFLOWY PTE. LTD como vendedor; no se leyó ninguna página de política que nombre el país de la empresa."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**La IA local no arranca.** Comprueba que Ollama esté en marcha y que ambos modelos estén instalados; algunos usuarios informan de fallos incluso así ([informe](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)).",
          "**Servidor propio antiguo.** El escritorio 0.16.0 [exige](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 o posterior.",
          "**Esperar Ollama en el móvil.** Sigue siendo una [petición abierta](https://github.com/AppFlowy-IO/AppFlowy/issues/8040).",
          "**Fiarse de la sincronización sin copia.** Un [informe abierto](https://github.com/AppFlowy-IO/AppFlowy/issues/8455) describe elementos de listas perdidos con la sincronización en la nube: exporta las páginas importantes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy frente a alternativas",
        "content": [
          "Estas herramientas de espacio de trabajo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "AppFlowy",
            "Elígela cuando": "Quieres un espacio de documentos y proyectos de código abierto con opción de autoalojamiento",
            "Precio": "Plan gratis; Pro 12 $"
          },
          {
            "Herramienta": "[AFFiNE](/es/power-local-llm/affine-review)",
            "Elígela cuando": "Quieres documentos, pizarras y bases de datos en un espacio local-first",
            "Precio": "Plan gratis; planes de pago"
          },
          {
            "Herramienta": "[Logseq](/es/power-local-llm/logseq-review)",
            "Elígela cuando": "Prefieres un outliner basado en notas enlazadas",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AppFlowy es gratis?",
            "a": "El cliente es AGPL-3.0 y el plan Personal cuesta 0 $ con 100 MB de almacenamiento. Pro cuesta 12 $ por miembro y mes con pago anual, o 16 $ con pago mensual, según la página de precios."
          },
          {
            "q": "¿Puedo autoalojar AppFlowy?",
            "a": "Sí. El sitio web ofrece una guía de autoalojamiento. La edición autoalojada de pago se rige por un acuerdo de licencia aparte, concedido por servidor durante un año."
          },
          {
            "q": "¿AppFlowy admite modelos de IA locales?",
            "a": "Sí, en la app de escritorio mediante Ollama. AppFlowy anunció Local AI como gratuita en abril de 2025; necesita Ollama en marcha y un modelo de chat y otro de embeddings descargados. El código fuente trae por defecto llama3.1 y nomic-embed-text."
          },
          {
            "q": "¿En qué plataformas funciona AppFlowy?",
            "a": "En escritorios macOS, Windows y Linux, y en apps para iOS y Android, según la página de descargas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "AppFlowy encaja con quienes quieren un espacio de documentos y proyectos de código abierto en escritorio y móvil, con plan gratis y opción de autoalojar.",
          "Las reservas: no se pudo leer la política de privacidad, la IA local es una función de escritorio, el plan gratuito es pequeño y la edición autoalojada requiere licencia de pago."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README y licencia.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versiones 0.15.0 a 0.16.0.",
          "[Pricing](https://appflowy.com/pricing) — planes y límites.",
          "[Download](https://appflowy.com/download) — plataformas y tiendas.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — pasos de autoalojamiento.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — licencia autoalojada de pago.",
          "[Anuncio de Local AI](https://appflowy.com/blog/appflowy_local_ai_ollama) — integración con Ollama, abril de 2025.",
          "[Código de Local AI](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — dirección y modelos por defecto, leído el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Búsqueda de conocimiento con IA local, comparada](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — herramientas de notas y documentos lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-fr.webp",
    "title": "AppFlowy Review : espace open source gratuit avec IA locale",
    "seoTitle": "AppFlowy Review : gratuit, AGPL-3.0, IA via Ollama",
    "intro": "AppFlowy est un espace de travail open source pour documents, bases de données et projets, conçu avec Flutter et Rust. Il fonctionne sur macOS, Windows, Linux, iOS et Android, propose une offre Personal gratuite et une édition auto-hébergée, et inclut des fonctions d’IA. Cet avis couvre les éditions, l’IA et les limites de confidentialité.",
    "metaDescription": "AppFlowy vaut l’essai comme alternative open source à Notion : offre Personal gratuite, IA locale via Ollama sur ordinateur et édition auto-hébergée.",
    "twitterDescription": "AppFlowy vaut l’essai comme alternative open source à Notion : offre Personal gratuite, IA locale via Ollama sur ordinateur et édition auto-hébergée.",
    "audience": "Personnes qui veulent un espace de documents et de projets open source sur ordinateur et mobile, qui se soucient de l’emplacement de leurs données et veulent savoir ce que demandent les fonctions d’IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "test appflowy",
      "alternative open source à notion",
      "espace de travail auto-hébergé",
      "appflowy ia locale ollama",
      "tarifs appflowy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy est une alternative open source à Notion dont l’IA peut tourner sur votre ordinateur via Ollama, et l’éditeur présente cette IA locale comme gratuite.** Elle gère documents, bases de données et projets sous macOS, Windows, Linux, iOS et Android ; le client est sous AGPL-3.0, avec une offre Personal gratuite et une édition auto-hébergée sous licence séparée.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA d’AppFlowy peut-elle tourner sur mon ordinateur ?",
        "answer": "Oui, dans l’application de bureau : selon AppFlowy, Local AI est gratuite et passe par Ollama sous macOS (M1 ou plus récent), Windows 10 ou plus récent et Linux. Les espaces cloud restent synchronisés via les serveurs d’AppFlowy, tandis qu’une instance auto-hébergée reste, selon le site, sur votre infrastructure.",
        "bullets": [
          "Client AGPL-3.0 ; offre Personal à 0 $, Pro à 12 $ par membre et par mois en facturation annuelle.",
          "Applications de bureau pour macOS, Windows et Linux, plus applications iOS et Android.",
          "Dernière version lue : 0.16.0, publiée le 23 décembre 2026."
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
        "label": "Obtenir AppFlowy",
        "anchor": "get-it"
      },
      {
        "label": "Installer AppFlowy",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "IA locale avec Ollama",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy est un espace de travail open source pour documents, bases de données et projets, avec offre gratuite et édition auto-hébergée."
          },
          {
            "type": "plain-terms",
            "text": "Vous rédigez des pages, créez des bases de données et des tableaux, et les synchronisez via AppFlowy Cloud ou votre propre serveur. Des fonctions d’IA comme les notes de réunion et la recherche font partie de l’espace de travail."
          }
        ],
        "items": [
          "Licence du client : AGPL-3.0 ; l’édition auto-hébergée payante a son propre contrat de licence.",
          "Offre Personal : gratuite, 1 propriétaire d’espace, 100 Mo de stockage, 7 jours d’historique des versions.",
          "Offre Pro : 12 $ par membre et par mois en facturation annuelle, stockage illimité, 90 jours d’historique.",
          "L’application de bureau propose une IA locale via Ollama, annoncée gratuite par l’éditeur en avril 2025.",
          "Dernière version lue : 0.16.0, publiée le 23 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le dépôt, le code source, le site et les notes de version, lus jusqu’au 1er janvier 2027 ; non testé en pratique."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir AppFlowy",
        "content": [
          "**Téléchargez AppFlowy depuis le site ou GitHub Releases, ou installez les applications iOS et Android depuis les boutiques.** Les versions comprennent une image disque macOS, un installateur Windows, des paquets Linux AppImage, .deb et .rpm et un APK Android."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[appflowy.com](https://appflowy.com)"
          },
          {
            "Élément": "Téléchargements (toutes plateformes)",
            "Lien": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "Élément": "Versions",
            "Lien": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "Élément": "Guide d’auto-hébergement",
            "Lien": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "L’auto-hébergement suit le guide indiqué ci-dessus. L’édition auto-hébergée payante relève d’un contrat de licence logicielle d’APPFLOWY PTE. LTD., accordé par serveur pour un an."
      },
      "setup": {
        "id": "setup",
        "title": "Installer AppFlowy",
        "content": [
          "**Installez d’abord l’application ; Ollama ne sert qu’à l’IA locale.**"
        ],
        "numberedItems": [
          "Téléchargez l’application sur la [page de téléchargement](https://appflowy.com/download) ou dans la boutique de votre téléphone.",
          "Utilisez AppFlowy Cloud, ou votre propre serveur avec le [guide d’auto-hébergement](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production).",
          "Pour l’IA locale, installez Ollama puis lancez `ollama pull llama3.1` et `ollama pull nomic-embed-text`.",
          "Laissez Ollama tourner ; l’adresse par défaut est http://localhost:11434.",
          "Activez Local AI dans les réglages de l’application de bureau."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "AppFlowy"
        ],
        "rows": [
          {
            "Critère": "Version",
            "AppFlowy": "0.16.0"
          },
          {
            "Critère": "Publiée le",
            "AppFlowy": "23 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "AppFlowy": "28 octobre 2026"
          },
          {
            "Critère": "Licence",
            "AppFlowy": "AGPL-3.0 (client)"
          },
          {
            "Critère": "Plateforme",
            "AppFlowy": "macOS, Windows, Linux, iOS, Android"
          },
          {
            "Critère": "Prix",
            "AppFlowy": "Personal gratuit ; Pro 12 $ par membre et par mois, annuel"
          },
          {
            "Critère": "Conçu avec",
            "AppFlowy": "Flutter et Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "Ce que fait AppFlowy",
        "content": [
          "**AppFlowy réunit documents, bases de données et vues de projet dans un seul espace de travail.** Le README le présente comme l’alternative open source à Notion et indique qu’il est conçu avec Flutter et Rust.",
          "Pro ajoute des membres illimités facturés par membre, une chronologie avec dépendances, des tableaux de bord, des espaces d’équipe personnalisés, des groupes d’autorisations, des formulaires et graphiques illimités et l’export PDF avec sous-pages.",
          "La version 0.15.3 a ajouté des rappels de réunion via Google Agenda sous macOS et Windows et des vues de bases de données liées ; la 0.15.0 a ajouté des tableaux de bord combinant les vues de plusieurs bases de données.",
          "La version 0.16.0 a ajouté un plan de document, des modèles de base de données récurrents, des diagrammes Mermaid hors ligne et la transcription en japonais, coréen, mandarin et cantonais."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA locale avec Ollama",
        "content": [
          "**AppFlowy peut confier ses fonctions d’IA à un modèle sur votre ordinateur via Ollama.** L’[annonce de l’éditeur](https://appflowy.com/blog/appflowy_local_ai_ollama) cite le chat IA et des aides à l’écriture (résumer, corriger l’orthographe, poursuivre un texte) sous macOS (M1 ou plus récent), Windows 10 ou plus récent et Linux. Dans le [code source](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs), les modèles par défaut sont llama3.1 pour le chat et nomic-embed-text pour les embeddings."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "IA dans Personal",
            "Selon le projet": "Essai limité pour notes de réunion, transcription et réponses ; recherche IA nommée Local AI",
            "Limite": "Limites de l’essai non précisées"
          },
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama sur ordinateur ; annoncée gratuite",
            "Limite": "Ollama doit tourner et les modèles être téléchargés"
          },
          {
            "Élément": "Auto-hébergement",
            "Selon le projet": "Guide sur le site ; licence distincte pour l’édition payante",
            "Limite": "Licence par serveur, 1 an"
          },
          {
            "Élément": "Offre Personal",
            "Selon le projet": "100 Mo de stockage, envois de 7 Mo, 7 jours d’historique",
            "Limite": "Pro lève ces limites"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Rédiger et peaufiner :** demandez à l’IA, dans un document, de poursuivre, corriger ou raccourcir un texte.",
          "**Rattraper son retard :** résumez une longue page de notes.",
          "**Organiser :** suivez les tâches dans une base de données, en vue tableau ou calendrier."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’emplacement de vos données dépend du type d’espace ; la page de la politique de confidentialité ne renvoyait aucun texte lors de la lecture.**"
        ],
        "items": [
          "Selon le site, une instance auto-hébergée tourne sur votre propre infrastructure et l’éditeur n’y a pas accès.",
          "Les espaces cloud se synchronisent via les serveurs d’AppFlowy ; selon les notes de version, créer de nouvelles vues de widgets de tableau de bord dans un espace local exigeait une connexion au serveur.",
          "Les pages lues ne nomment pas le fournisseur qui traite les requêtes d’IA dans les offres cloud.",
          "Les rappels de réunion de la 0.15.3 consultent un Google Agenda connecté ; cette connexion est facultative.",
          "L’App Store indique APPFLOWY PTE. LTD comme vendeur ; aucune page de politique nommant le pays de l’entreprise n’a été lue."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**L’IA locale ne démarre pas.** Vérifiez qu’Ollama tourne et que les deux modèles sont installés ; des utilisateurs signalent des soucis même alors ([signalement](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)).",
          "**Serveur auto-hébergé ancien.** La version de bureau 0.16.0 [exige](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 ou plus.",
          "**Attendre Ollama sur le téléphone.** Cela reste une [demande ouverte](https://github.com/AppFlowy-IO/AppFlowy/issues/8040).",
          "**Se fier à la synchronisation sans copie.** Un [signalement ouvert](https://github.com/AppFlowy-IO/AppFlowy/issues/8455) décrit des éléments de liste perdus avec la synchronisation cloud : exportez les pages importantes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy face aux alternatives",
        "content": [
          "Ces outils d’espace de travail figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "AppFlowy",
            "À choisir si": "Vous voulez un espace de documents et de projets open source avec option d’auto-hébergement",
            "Prix": "Offre gratuite ; Pro 12 $"
          },
          {
            "Outil": "[AFFiNE](/fr/power-local-llm/affine-review)",
            "À choisir si": "Vous voulez documents, tableaux blancs et bases de données dans un espace local-first",
            "Prix": "Offre gratuite ; offres payantes"
          },
          {
            "Outil": "[Logseq](/fr/power-local-llm/logseq-review)",
            "À choisir si": "Vous préférez un outliner centré sur des notes liées",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AppFlowy est-il gratuit ?",
            "a": "Le client est sous AGPL-3.0 et l’offre Personal coûte 0 $ avec 100 Mo de stockage. Pro coûte 12 $ par membre et par mois en facturation annuelle, ou 16 $ en facturation mensuelle, selon la page des tarifs."
          },
          {
            "q": "Puis-je auto-héberger AppFlowy ?",
            "a": "Oui. Le site propose un guide d’auto-hébergement. L’édition auto-hébergée payante relève d’un contrat de licence distinct, accordé par serveur pour un an."
          },
          {
            "q": "AppFlowy prend-il en charge des modèles d’IA locaux ?",
            "a": "Oui, dans l’application de bureau via Ollama. AppFlowy a annoncé Local AI comme gratuite en avril 2025 ; il faut qu’Ollama tourne et qu’un modèle de chat et un modèle d’embedding soient téléchargés. Par défaut, le code source prévoit llama3.1 et nomic-embed-text."
          },
          {
            "q": "Sur quelles plateformes AppFlowy fonctionne-t-il ?",
            "a": "Sur ordinateurs macOS, Windows et Linux, ainsi qu’en applications iOS et Android, selon la page de téléchargement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AppFlowy convient à ceux qui veulent un espace de documents et de projets open source sur ordinateur et mobile, avec une offre gratuite et la possibilité de l’auto-héberger.",
          "Les réserves : la politique de confidentialité n’a pas pu être lue, l’IA locale est une fonction de bureau, l’offre gratuite est limitée et l’édition auto-hébergée exige une licence payante."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README et licence.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versions 0.15.0 à 0.16.0.",
          "[Pricing](https://appflowy.com/pricing) — offres et limites.",
          "[Download](https://appflowy.com/download) — plateformes et boutiques.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — étapes d’auto-hébergement.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — licence auto-hébergée payante.",
          "[Annonce Local AI](https://appflowy.com/blog/appflowy_local_ai_ollama) — intégration d’Ollama, avril 2025.",
          "[Code source de Local AI](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — adresse et modèles par défaut, lus le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Recherche de connaissances en IA locale : comparatif](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — outils de notes et de documents côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-ja.webp",
    "title": "AppFlowyレビュー：ローカルAI対応の無料オープンソース作業空間",
    "seoTitle": "AppFlowyレビュー：無料・OllamaでローカルAI",
    "intro": "AppFlowyは、ドキュメント・データベース・プロジェクトのためのオープンソースのワークスペースで、FlutterとRustで作られています。macOS、Windows、Linux、iOS、Androidで動作し、無料のPersonalプランとセルフホスト版があり、AI機能も備えます。このレビューでは、エディション、AI、プライバシー上の制約を扱います。",
    "metaDescription": "AppFlowyはNotionのオープンソース代替として試す価値あり。無料プラン、デスクトップでOllamaによるローカルAI、セルフホスト版。",
    "twitterDescription": "AppFlowyはNotionのオープンソース代替として試す価値あり。無料プラン、デスクトップでOllamaによるローカルAI、セルフホスト版。",
    "audience": "デスクトップとスマホで使えるオープンソースのドキュメント・プロジェクト用ワークスペースを探し、データの置き場所を気にし、AI機能に何が必要かを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "appflowy レビュー",
      "notion 代替 オープンソース",
      "セルフホスト ワークスペース",
      "appflowy ローカルAI ollama",
      "appflowy 料金"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowyは、OllamaでAIを自分のPC上で動かせるオープンソースのNotion代替で、開発元はこのローカルAIを無料としています。** macOS、Windows、Linux、iOS、Androidで文書、データベース、プロジェクトを扱えます。クライアントはAGPL-3.0で、無料のPersonalプランと別ライセンスのセルフホスト版があります。",
    "quickAnswerTop": {
      "ja": {
        "question": "AppFlowyのAIは自分のPCで動きますか？",
        "answer": "はい、デスクトップアプリで使えます。開発元によるとLocal AIは無料で、macOS（M1以降）、Windows 10以降、LinuxでOllamaを使います。クラウドのワークスペースはAppFlowyのサーバーで同期され、セルフホストは公式サイトによると自分の環境に置かれます。",
        "bullets": [
          "クライアントはAGPL-3.0。Personalは$0、Proはメンバー1人あたり月$12（年払い）。",
          "macOS・Windows・Linuxのデスクトップアプリと、iOS・Androidアプリ。",
          "確認した最新リリース：0.16.0（2026年12月23日公開）。"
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
        "label": "AppFlowyの入手",
        "anchor": "get-it"
      },
      {
        "label": "AppFlowyの導入手順",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "OllamaによるローカルAI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "AppFlowyは、ドキュメント・データベース・プロジェクトのためのオープンソースのワークスペースで、無料プランとセルフホスト版があります。"
          },
          {
            "type": "plain-terms",
            "text": "ページを書き、データベースやボードを作り、AppFlowy Cloudまたは自分のサーバーで同期します。会議メモや検索などのAI機能もワークスペースの一部です。"
          }
        ],
        "items": [
          "クライアントのライセンスはAGPL-3.0。有料のセルフホスト版には別のライセンス契約があります。",
          "Personalプラン：無料、ワークスペース所有者1人、ストレージ100 MB、バージョン履歴7日。",
          "Proプラン：メンバー1人あたり月$12（年払い）、ストレージ無制限、バージョン履歴90日。",
          "デスクトップアプリはOllamaによるローカルAIに対応し、開発元は2025年4月に無料と発表しました。",
          "確認した最新リリース：0.16.0（2026年12月23日公開）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ソースコード、公式サイト、リリースノート（2027年1月1日までに確認）に基づきます。実機テストはしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AppFlowyを入手する",
        "content": [
          "**公式サイトまたはGitHub ReleasesからAppFlowyをダウンロードするか、iOS・Androidアプリをストアからインストールします。**リリースにはmacOSのディスクイメージ、Windowsのインストーラー、LinuxのAppImage・.deb・.rpm、AndroidのAPKがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[appflowy.com](https://appflowy.com)"
          },
          {
            "項目": "ダウンロード（全プラットフォーム）",
            "リンク": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "項目": "リリース",
            "リンク": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "項目": "セルフホスト手順",
            "リンク": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "項目": "料金",
            "リンク": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "セルフホストは上記のガイドに従います。有料のセルフホスト版には、APPFLOWY PTE. LTD.のソフトウェアライセンス契約が適用され、サーバー単位で1年間付与されます。"
      },
      "setup": {
        "id": "setup",
        "title": "AppFlowyの導入手順",
        "content": [
          "**まずアプリを入れます。OllamaはローカルAIを使う場合だけ必要です。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://appflowy.com/download)かスマホのストアからアプリを入手します。",
          "AppFlowy Cloudを使うか、[セルフホストガイド](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)で自分のサーバーを立てます。",
          "ローカルAIにはOllamaを入れ、`ollama pull llama3.1`と`ollama pull nomic-embed-text`を実行します。",
          "Ollamaを起動したままにします。既定のアドレスは http://localhost:11434 です。",
          "デスクトップアプリの設定でLocal AIをオンにします。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "AppFlowy"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "AppFlowy": "0.16.0"
          },
          {
            "項目": "公開日",
            "AppFlowy": "2026年12月23日"
          },
          {
            "項目": "mainの最終コミット",
            "AppFlowy": "2026年10月28日"
          },
          {
            "項目": "ライセンス",
            "AppFlowy": "AGPL-3.0（クライアント）"
          },
          {
            "項目": "対応環境",
            "AppFlowy": "macOS・Windows・Linux・iOS・Android"
          },
          {
            "項目": "料金",
            "AppFlowy": "Personalは無料、Proは1人月$12（年払い）"
          },
          {
            "項目": "開発基盤",
            "AppFlowy": "FlutterとRust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "AppFlowyでできること",
        "content": [
          "**AppFlowyは、ドキュメント、データベース、プロジェクトビューを1つのワークスペースにまとめます。**READMEではNotionのオープンソース代替とされ、FlutterとRustで作られていると説明されています。",
          "Proでは、メンバー数無制限（メンバー単位の課金）、依存関係付きタイムライン、ダッシュボード、カスタムのチームスペース、権限グループ、無制限のフォームとチャート、サブページ付きPDFエクスポートが使えます。",
          "0.15.3ではmacOSとWindowsでGoogleカレンダーを使った会議リマインダーとリンクされたデータベースビューが追加され、0.15.0では複数のデータベースのビューを組み合わせるダッシュボードが追加されました。",
          "0.16.0では文書アウトライン、繰り返しデータベーステンプレート、オフラインのMermaid図、日本語・韓国語・北京語・広東語の文字起こしが追加されました。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "OllamaによるローカルAI",
        "content": [
          "**AppFlowyはOllamaを通じてAI機能を自分のPC上のモデルに向けられます。**[開発元の発表](https://appflowy.com/blog/appflowy_local_ai_ollama)では、AIチャットと要約、スペル修正、続きの執筆などが、macOS（M1以降）、Windows 10以降、Linuxで使えるとされています。[ソースコード](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs)の既定はチャットがllama3.1、埋め込みがnomic-embed-textです。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "PersonalのAI",
            "プロジェクトの説明": "会議メモ・文字起こし・回答は限定トライアル、AI検索はLocal AI",
            "制約": "トライアルの上限は不明"
          },
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "デスクトップでOllama。無料と発表",
            "制約": "Ollamaの起動とモデルの取得が必要"
          },
          {
            "項目": "セルフホスト",
            "プロジェクトの説明": "公式サイトにガイドあり、有料版は別ライセンス",
            "制約": "サーバー単位、1年"
          },
          {
            "項目": "Personalプラン",
            "プロジェクトの説明": "ストレージ100 MB、アップロード7 MB、履歴7日",
            "制約": "Proで上限が解除"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**下書きと推敲：**文書内でAIに続きを書かせる、誤字を直す、短くする。",
          "**読み返し：**長いメモのページを要約する。",
          "**予定管理：**タスクをデータベースに置き、ボードやカレンダーで見る。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**データの置き場所はワークスペースの種類で変わります。プライバシーポリシーのページは取得時に本文が表示されませんでした。**"
        ],
        "items": [
          "公式サイトによると、セルフホストのインスタンスは自分のインフラ上で動き、ベンダーはアクセスできません。",
          "クラウドのワークスペースはAppFlowyのサーバー経由で同期されます。リリースノートによると、ローカルのワークスペースでダッシュボードの新しいウィジェットビューを作るにはサーバー接続が必要でした。",
          "確認したページには、クラウドプランでAIリクエストを処理する事業者の名前がありません。",
          "0.15.3の会議リマインダーは連携済みのGoogleカレンダーを参照します。この連携は任意です。",
          "App Storeの販売元はAPPFLOWY PTE. LTDです。会社の所在国を示すポリシーページは読めていません。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**ローカルAIが起動しない。**Ollamaの起動と2つのモデルを確認します。それでも不具合があるという[利用者の報告](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)もあります。",
          "**古いセルフホストサーバー。**デスクトップ0.16.0には AppFlowy Cloud 0.23.0以降が[必要](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0)です。",
          "**スマホでOllamaを期待する。**まだ[未対応の要望](https://github.com/AppFlowy-IO/AppFlowy/issues/8040)です。",
          "**控えなしで同期に頼る。**クラウド同期でチェック項目が失われたという[未解決の利用者報告](https://github.com/AppFlowy-IO/AppFlowy/issues/8455)があります。重要なページは書き出して保管してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowyと他のツールの比較",
        "content": [
          "次のワークスペースツールもディレクトリに載っています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "AppFlowy",
            "こんなときに": "セルフホストも選べるオープンソースのドキュメント・プロジェクト用ワークスペースが欲しいとき",
            "価格": "無料プラン、Pro $12"
          },
          {
            "ツール": "[AFFiNE](/ja/power-local-llm/affine-review)",
            "こんなときに": "ローカルファーストのワークスペースで文書・ホワイトボード・データベースを使いたいとき",
            "価格": "無料プラン、有料プランあり"
          },
          {
            "ツール": "[Logseq](/ja/power-local-llm/logseq-review)",
            "こんなときに": "リンクしたノートを軸にしたアウトライナーが好みのとき",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AppFlowyは無料ですか？",
            "a": "クライアントはAGPL-3.0で、Personalプランは$0（ストレージ100 MB）です。料金ページによると、Proはメンバー1人あたり月$12（年払い）、月払いなら$16です。"
          },
          {
            "q": "AppFlowyはセルフホストできますか？",
            "a": "できます。公式サイトにセルフホストのガイドがあります。有料のセルフホスト版には別のライセンス契約が適用され、サーバー単位で1年間付与されます。"
          },
          {
            "q": "AppFlowyはローカルAIモデルに対応していますか？",
            "a": "はい、デスクトップアプリでOllama経由で使えます。開発元は2025年4月にLocal AIを無料と発表しました。Ollamaを起動し、チャット用と埋め込み用のモデルを取得する必要があります。ソースコードの既定はllama3.1とnomic-embed-textです。"
          },
          {
            "q": "AppFlowyはどのプラットフォームで動きますか？",
            "a": "ダウンロードページによると、macOS・Windows・Linuxのデスクトップと、iOS・Androidのアプリで動作します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "AppFlowyは、デスクトップとスマホで使えるオープンソースのドキュメント・プロジェクト用ワークスペースを、無料プランとセルフホストの選択肢つきで探している方に向いています。",
          "注意点：プライバシーポリシーを読めなかったこと、ローカルAIはデスクトップ向けの機能であること、無料プランが小さいこと、セルフホスト版に有料ライセンスが必要なことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — READMEとライセンス。",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — バージョン0.15.0〜0.16.0。",
          "[Pricing](https://appflowy.com/pricing) — プランと上限。",
          "[Download](https://appflowy.com/download) — 対応環境とストア。",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — セルフホストの手順。",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — 有料セルフホスト版のライセンス。",
          "[Local AIの発表](https://appflowy.com/blog/appflowy_local_ai_ollama) — Ollama連携、2025年4月。",
          "[Local AIのソースコード](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — 既定のアドレスとモデル、2027年1月1日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIのナレッジ検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — メモ・文書ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-zh.webp",
    "title": "AppFlowy 评测：支持本地 AI 的免费开源工作区",
    "seoTitle": "AppFlowy 评测：免费开源，Ollama 本地 AI",
    "intro": "AppFlowy 是面向文档、数据库和项目的开源工作区，基于 Flutter 和 Rust 构建。它支持 macOS、Windows、Linux、iOS 和 Android，提供免费的 Personal 方案和自托管版本，并包含 AI 功能。本评测涵盖版本、AI 以及隐私方面的限制。",
    "metaDescription": "AppFlowy 值得一试的开源 Notion 替代品：免费个人版、桌面端通过 Ollama 使用本地 AI，另有自托管版。",
    "twitterDescription": "AppFlowy 值得一试的开源 Notion 替代品：免费个人版、桌面端通过 Ollama 使用本地 AI，另有自托管版。",
    "audience": "想要在桌面和手机上使用开源文档与项目工作区、关心数据存放位置、并想了解 AI 功能需要什么的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "appflowy 评测",
      "开源 notion 替代",
      "自托管工作区",
      "appflowy 本地 ai ollama",
      "appflowy 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy 是开源的 Notion 替代品，其 AI 可通过 Ollama 在你自己的电脑上运行，开发方称这项本地 AI 免费。** 它在 macOS、Windows、Linux、iOS 和 Android 上管理文档、数据库和项目；客户端采用 AGPL-3.0，有免费个人版和单独授权的自托管版。",
    "quickAnswerTop": {
      "zh": {
        "question": "AppFlowy 的 AI 能在我的电脑上运行吗？",
        "answer": "可以，在桌面应用中。开发方称 Local AI 免费，在 macOS（M1 及以上）、Windows 10 及以上和 Linux 上通过 Ollama 运行。云端工作区仍通过 AppFlowy 服务器同步，而官网称自托管实例位于你自己的基础设施上。",
        "bullets": [
          "客户端为 AGPL-3.0；Personal 方案 $0，Pro 为每位成员每月 $12（按年付费）。",
          "提供 macOS、Windows、Linux 桌面应用，以及 iOS 和 Android 应用。",
          "已核对的最新版本：0.16.0，发布于 2026 年 12 月 23 日。"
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
        "label": "获取 AppFlowy",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 AppFlowy",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "用 Ollama 运行本地 AI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy 是面向文档、数据库和项目的开源工作区，提供免费方案和自托管版本。"
          },
          {
            "type": "plain-terms",
            "text": "你可以写页面、建数据库和看板，并通过 AppFlowy Cloud 或自己的服务器同步。会议笔记和搜索等 AI 功能属于工作区的一部分。"
          }
        ],
        "items": [
          "客户端许可：AGPL-3.0；付费自托管版本另有许可协议。",
          "Personal 方案：免费，1 位工作区所有者，100 MB 存储，7 天版本历史。",
          "Pro 方案：每位成员每月 $12（按年付费），存储不限，90 天版本历史。",
          "桌面应用支持通过 Ollama 使用本地 AI，开发方于 2025 年 4 月宣布免费。",
          "已核对的最新版本：0.16.0，发布于 2026 年 12 月 23 日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、源代码、官网和版本说明（阅读截至 2027 年 1 月 1 日）；未经实机测试。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 AppFlowy",
        "content": [
          "**可从官网或 GitHub Releases 下载 AppFlowy，也可从应用商店安装 iOS 和 Android 应用。**发布页提供 macOS 磁盘映像、Windows 安装程序、Linux 的 AppImage、.deb 和 .rpm 包，以及 Android APK。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[appflowy.com](https://appflowy.com)"
          },
          {
            "项目": "下载（全部平台）",
            "链接": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "项目": "发布版本",
            "链接": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "项目": "自托管指南",
            "链接": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "项目": "价格",
            "链接": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "自托管请按上方链接的指南操作。付费自托管版本适用 APPFLOWY PTE. LTD. 的软件许可协议，按服务器授权，期限一年。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 AppFlowy",
        "content": [
          "**先安装应用；只有本地 AI 才需要 Ollama。**"
        ],
        "numberedItems": [
          "从[下载页面](https://appflowy.com/download)或手机应用商店获取应用。",
          "使用 AppFlowy Cloud，或按[自托管指南](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)搭建自己的服务器。",
          "使用本地 AI 时安装 Ollama，执行 `ollama pull llama3.1` 和 `ollama pull nomic-embed-text`。",
          "保持 Ollama 运行；默认地址为 http://localhost:11434。",
          "在桌面应用设置中开启 Local AI。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "AppFlowy"
        ],
        "rows": [
          {
            "项目": "版本",
            "AppFlowy": "0.16.0"
          },
          {
            "项目": "发布日期",
            "AppFlowy": "2026 年 12 月 23 日"
          },
          {
            "项目": "main 最近提交",
            "AppFlowy": "2026 年 10 月 28 日"
          },
          {
            "项目": "许可",
            "AppFlowy": "AGPL-3.0（客户端）"
          },
          {
            "项目": "平台",
            "AppFlowy": "macOS、Windows、Linux、iOS、Android"
          },
          {
            "项目": "价格",
            "AppFlowy": "Personal 免费；Pro 每位成员每月 $12，按年付费"
          },
          {
            "项目": "技术栈",
            "AppFlowy": "Flutter 和 Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "AppFlowy 能做什么",
        "content": [
          "**AppFlowy 把文档、数据库和项目视图整合在同一个工作区里。**README 称它是 Notion 的开源替代，并说明其基于 Flutter 和 Rust 构建。",
          "Pro 增加不限成员数（按成员计费）、带依赖关系的时间线、仪表板、自定义团队空间、权限组、不限数量的表单和图表，以及包含子页面的 PDF 导出。",
          "0.15.3 在 macOS 和 Windows 上加入了基于 Google 日历的会议提醒和关联数据库视图；0.15.0 加入了可组合多个数据库视图的仪表板。",
          "0.16.0 版新增文档大纲、重复数据库模板、离线 Mermaid 图表，以及日语、韩语、普通话和粤语转写。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "用 Ollama 运行本地 AI",
        "content": [
          "**AppFlowy 可通过 Ollama 把 AI 功能交给你电脑上的模型。**[开发方公告](https://appflowy.com/blog/appflowy_local_ai_ollama)列出了 AI 聊天以及总结、修正拼写、续写等写作工具，支持 macOS（M1 及以上）、Windows 10 及以上和 Linux。[源代码](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs)中默认对话模型为 llama3.1，嵌入模型为 nomic-embed-text。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "Personal 的 AI",
            "项目方说明": "会议笔记、转写和回答为有限试用；AI 搜索标注为 Local AI",
            "限制": "试用额度未说明"
          },
          {
            "项目": "本地模型",
            "项目方说明": "桌面端用 Ollama；宣布免费",
            "限制": "需要 Ollama 运行并下载模型"
          },
          {
            "项目": "自托管",
            "项目方说明": "官网有指南；付费版另有许可",
            "限制": "按服务器授权，1 年"
          },
          {
            "项目": "Personal 方案",
            "项目方说明": "100 MB 存储、7 MB 上传、7 天历史",
            "限制": "Pro 解除这些限制"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**起草与润色：**在文档中让 AI 续写、纠错或缩短文字。",
          "**快速回顾：**总结一页很长的笔记。",
          "**安排工作：**把任务放进数据库，以看板或日历查看。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**数据存放位置取决于工作区类型；读取时隐私政策页面没有返回任何文字。**"
        ],
        "items": [
          "官网称，自托管实例运行在你自己的基础设施上，厂商无法访问。",
          "云端工作区通过 AppFlowy 的服务器同步；发布说明称，在本地工作区创建新的仪表板小组件视图需要连接服务器。",
          "已阅读的页面没有说明云端方案中由谁处理 AI 请求。",
          "0.15.3 的会议提醒会查看已连接的 Google 日历；该连接为可选。",
          "App Store 列出的卖家是 APPFLOWY PTE. LTD；未读到写明公司所在国家的政策页面。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**本地 AI 无法启动。**确认 Ollama 在运行且两个模型已安装；也有[用户报告](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)称即便如此仍有问题。",
          "**自托管服务器版本过旧。**桌面版 0.16.0 [要求](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 或更高版本。",
          "**以为手机上也能用 Ollama。**这仍是一项[未完成的功能请求](https://github.com/AppFlowy-IO/AppFlowy/issues/8040)。",
          "**只靠同步而不留副本。**一条[尚未解决的用户报告](https://github.com/AppFlowy-IO/AppFlowy/issues/8455)称云同步时清单项目丢失，重要页面请导出保存。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy 与其他工具对比",
        "content": [
          "以下工作区工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "AppFlowy",
            "适合选它的情况": "想要可自托管的开源文档与项目工作区",
            "价格": "免费版；Pro $12"
          },
          {
            "工具": "[AFFiNE](/zh/power-local-llm/affine-review)",
            "适合选它的情况": "想在本地优先的工作区里使用文档、白板和数据库",
            "价格": "免费版；另有付费档"
          },
          {
            "工具": "[Logseq](/zh/power-local-llm/logseq-review)",
            "适合选它的情况": "更喜欢以链接笔记为核心的大纲工具",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AppFlowy 免费吗？",
            "a": "客户端采用 AGPL-3.0，Personal 方案 $0，存储 100 MB。根据定价页，Pro 为每位成员每月 $12（按年付费），按月付费为 $16。"
          },
          {
            "q": "可以自托管 AppFlowy 吗？",
            "a": "可以。官网提供自托管指南。付费自托管版本适用单独的许可协议，按服务器授权，期限一年。"
          },
          {
            "q": "AppFlowy 支持本地 AI 模型吗？",
            "a": "支持，在桌面应用中通过 Ollama。开发方于 2025 年 4 月宣布 Local AI 免费；需要运行 Ollama 并下载对话模型和嵌入模型。源代码中的默认值是 llama3.1 和 nomic-embed-text。"
          },
          {
            "q": "AppFlowy 支持哪些平台？",
            "a": "根据下载页，支持 macOS、Windows 和 Linux 桌面，以及 iOS 和 Android 应用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "AppFlowy 适合想在桌面和手机上使用开源文档与项目工作区、并希望有免费版和自托管选项的人。",
          "需要注意：隐私政策无法读取；本地 AI 是桌面端功能；免费版额度小；自托管版需要付费许可。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README 和许可。",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — 0.15.0 至 0.16.0 版。",
          "[Pricing](https://appflowy.com/pricing) — 方案和限制。",
          "[Download](https://appflowy.com/download) — 平台和应用商店。",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — 自托管步骤。",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — 付费自托管许可。",
          "[Local AI 公告](https://appflowy.com/blog/appflowy_local_ai_ollama) — 集成 Ollama，2025 年 4 月。",
          "[Local AI 源代码](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — 默认地址和模型，2027 年 1 月 1 日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 知识检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 笔记与文档工具并排比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-pt.webp",
    "title": "AppFlowy Review: workspace open source grátis com IA local",
    "seoTitle": "AppFlowy Review: grátis, AGPL-3.0, IA via Ollama",
    "intro": "O AppFlowy é um espaço de trabalho de código aberto para documentos, bancos de dados e projetos, feito com Flutter e Rust. Roda em macOS, Windows, Linux, iOS e Android, oferece um plano Personal gratuito e uma edição autohospedada e inclui recursos de IA. Esta análise cobre edições, IA e limites de privacidade.",
    "metaDescription": "O AppFlowy vale o teste como alternativa open source ao Notion: plano Personal grátis, IA local via Ollama no desktop e edição auto-hospedada.",
    "twitterDescription": "O AppFlowy vale o teste como alternativa open source ao Notion: plano Personal grátis, IA local via Ollama no desktop e edição auto-hospedada.",
    "audience": "Pessoas que querem um espaço de documentos e projetos de código aberto no desktop e no celular, que se importam com onde ficam seus dados e querem saber o que os recursos de IA exigem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "análise appflowy",
      "alternativa open source ao notion",
      "espaço de trabalho autohospedado",
      "appflowy ia local ollama",
      "preços do appflowy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AppFlowy é uma alternativa open source ao Notion cuja IA pode rodar no seu próprio computador via Ollama, e o criador diz que essa IA local é gratuita.** Ele cobre documentos, bancos de dados e projetos em macOS, Windows, Linux, iOS e Android; o cliente é AGPL-3.0, com plano Personal gratuito e uma edição auto-hospedada licenciada à parte.",
    "quickAnswerTop": {
      "pt": {
        "question": "A IA do AppFlowy pode rodar no meu computador?",
        "answer": "Sim, no app de desktop: segundo o AppFlowy, o Local AI é gratuito e usa Ollama em macOS (M1 ou mais novo), Windows 10 ou mais novo e Linux. Os espaços na nuvem continuam sincronizando pelos servidores do AppFlowy, enquanto uma instância auto-hospedada fica, segundo o site, na sua infraestrutura.",
        "bullets": [
          "Cliente AGPL-3.0; plano Personal a US$ 0, Pro a US$ 12 por membro por mês com cobrança anual.",
          "Apps de desktop para macOS, Windows e Linux, mais apps para iOS e Android.",
          "Última versão lida: 0.16.0, publicada em 23 de dezembro de 2026."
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
        "label": "Obter o AppFlowy",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o AppFlowy",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "IA local com Ollama",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O AppFlowy é um espaço de trabalho de código aberto para documentos, bancos de dados e projetos, com plano grátis e edição autohospedada."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve páginas, cria bancos de dados e quadros e os sincroniza pelo AppFlowy Cloud ou pelo seu próprio servidor. Recursos de IA como notas de reunião e busca fazem parte do espaço de trabalho."
          }
        ],
        "items": [
          "Licença do cliente: AGPL-3.0; a edição autohospedada paga tem acordo de licença próprio.",
          "Plano Personal: grátis, 1 proprietário do espaço, 100 MB de armazenamento, 7 dias de histórico de versões.",
          "Plano Pro: US$ 12 por membro por mês com cobrança anual, armazenamento ilimitado, 90 dias de histórico.",
          "O app de desktop tem IA local via Ollama, anunciada como gratuita pelo criador em abril de 2025.",
          "Última versão lida: 0.16.0, publicada em 23 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, no código-fonte, no site e nas notas de versão, lidos até 1 de janeiro de 2027; não testado na prática."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o AppFlowy",
        "content": [
          "**Baixe o AppFlowy pelo site ou pelo GitHub Releases, ou instale os apps de iOS e Android pelas lojas.** As versões incluem uma imagem de disco para macOS, um instalador para Windows, pacotes AppImage, .deb e .rpm para Linux e um APK do Android."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[appflowy.com](https://appflowy.com)"
          },
          {
            "Item": "Downloads (todas as plataformas)",
            "Link": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "Item": "Versões",
            "Link": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "Item": "Guia de autohospedagem",
            "Link": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "Item": "Preços",
            "Link": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "A autohospedagem segue o guia linkado acima. A edição autohospedada paga é regida por um acordo de licença de software da APPFLOWY PTE. LTD., concedido por servidor por um ano."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o AppFlowy",
        "content": [
          "**Instale primeiro o app; o Ollama só é necessário para a IA local.**"
        ],
        "numberedItems": [
          "Baixe o app na [página de download](https://appflowy.com/download) ou na loja do celular.",
          "Use o AppFlowy Cloud ou rode seu servidor com o [guia de auto-hospedagem](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production).",
          "Para IA local, instale o Ollama e execute `ollama pull llama3.1` e `ollama pull nomic-embed-text`.",
          "Mantenha o Ollama ativo; o endereço padrão é http://localhost:11434.",
          "Ative o Local AI nas configurações do app de desktop."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "AppFlowy"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "AppFlowy": "0.16.0"
          },
          {
            "Atributo": "Publicada em",
            "AppFlowy": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "AppFlowy": "28 de outubro de 2026"
          },
          {
            "Atributo": "Licença",
            "AppFlowy": "AGPL-3.0 (cliente)"
          },
          {
            "Atributo": "Plataforma",
            "AppFlowy": "macOS, Windows, Linux, iOS, Android"
          },
          {
            "Atributo": "Preço",
            "AppFlowy": "Personal grátis; Pro US$ 12 por membro por mês, anual"
          },
          {
            "Atributo": "Feito com",
            "AppFlowy": "Flutter e Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "O que o AppFlowy faz",
        "content": [
          "**O AppFlowy reúne documentos, bancos de dados e visões de projeto em um só espaço de trabalho.** O README o descreve como a alternativa de código aberto ao Notion e diz que é feito com Flutter e Rust.",
          "O Pro adiciona membros ilimitados com cobrança por membro, linha do tempo com dependências, painéis, espaços de equipe personalizados, grupos de permissões, formulários e gráficos ilimitados e exportação em PDF com subpáginas.",
          "A versão 0.15.3 trouxe lembretes de reunião com o Google Agenda no macOS e no Windows e visões de bancos de dados vinculadas; a 0.15.0 trouxe painéis que combinam visões de vários bancos de dados.",
          "A versão 0.16.0 trouxe sumário do documento, modelos recorrentes de banco de dados, diagramas Mermaid offline e transcrição em japonês, coreano, mandarim e cantonês."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA local com Ollama",
        "content": [
          "**O AppFlowy pode enviar seus recursos de IA para um modelo no seu computador via Ollama.** O [anúncio do criador](https://appflowy.com/blog/appflowy_local_ai_ollama) cita chat de IA e ajudas de escrita como resumir, corrigir ortografia e continuar o texto, em macOS (M1 ou mais novo), Windows 10 ou mais novo e Linux. No [código-fonte](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) os padrões são llama3.1 para o chat e nomic-embed-text para embeddings."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "IA no Personal",
            "Segundo o projeto": "Teste limitado de notas de reunião, transcrição e respostas; busca com IA como Local AI",
            "Limite": "Limites do teste não informados"
          },
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Ollama no desktop; anunciada como gratuita",
            "Limite": "Precisa do Ollama ativo e dos modelos baixados"
          },
          {
            "Item": "Autohospedagem",
            "Segundo o projeto": "Guia no site; licença própria para a edição paga",
            "Limite": "Licença por servidor, 1 ano"
          },
          {
            "Item": "Plano Personal",
            "Segundo o projeto": "100 MB de armazenamento, uploads de 7 MB, 7 dias de histórico",
            "Limite": "O Pro remove esses limites"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Escrever e revisar:** peça à IA, num documento, para continuar, corrigir ou encurtar um texto.",
          "**Pôr em dia:** resuma uma página longa de notas.",
          "**Organizar:** controle tarefas num banco de dados e veja como quadro ou calendário."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Onde seus dados ficam depende do tipo de espaço; a página da política de privacidade não retornou texto na consulta.**"
        ],
        "items": [
          "Segundo o site, uma instância autohospedada roda na sua própria infraestrutura e o fornecedor não tem acesso a ela.",
          "Os espaços na nuvem sincronizam pelos servidores do AppFlowy; segundo as notas de versão, criar novas visões de widgets de painel em um espaço local exigia conexão com o servidor.",
          "As páginas lidas não citam o provedor que processa as solicitações de IA nos planos na nuvem.",
          "Os lembretes de reunião da 0.15.3 consultam um Google Agenda conectado; essa conexão é opcional.",
          "A App Store lista a APPFLOWY PTE. LTD como vendedora; nenhuma página de política que cite o país da empresa foi lida."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**A IA local não inicia.** Confira se o Ollama está ativo e os dois modelos instalados; há usuários relatando problemas mesmo assim ([relato](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)).",
          "**Servidor próprio antigo.** O desktop 0.16.0 [exige](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 ou mais novo.",
          "**Esperar Ollama no celular.** Ainda é um [pedido aberto](https://github.com/AppFlowy-IO/AppFlowy/issues/8040).",
          "**Confiar na sincronização sem cópia.** Um [relato aberto](https://github.com/AppFlowy-IO/AppFlowy/issues/8455) descreve itens de listas perdidos na sincronização em nuvem: exporte as páginas importantes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy x alternativas",
        "content": [
          "Estas ferramentas de espaço de trabalho também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "AppFlowy",
            "Escolha quando": "Você quer um espaço de documentos e projetos de código aberto com opção de autohospedagem",
            "Preço": "Plano grátis; Pro US$ 12"
          },
          {
            "Ferramenta": "[AFFiNE](/pt/power-local-llm/affine-review)",
            "Escolha quando": "Você quer documentos, quadros brancos e bancos de dados em um espaço local-first",
            "Preço": "Plano grátis; planos pagos"
          },
          {
            "Ferramenta": "[Logseq](/pt/power-local-llm/logseq-review)",
            "Escolha quando": "Você prefere um outliner baseado em notas vinculadas",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AppFlowy é grátis?",
            "a": "O cliente é AGPL-3.0 e o plano Personal custa US$ 0 com 100 MB de armazenamento. O Pro custa US$ 12 por membro por mês com cobrança anual, ou US$ 16 com cobrança mensal, segundo a página de preços."
          },
          {
            "q": "Posso autohospedar o AppFlowy?",
            "a": "Sim. O site oferece um guia de autohospedagem. A edição autohospedada paga é regida por um acordo de licença à parte, concedido por servidor por um ano."
          },
          {
            "q": "O AppFlowy aceita modelos de IA locais?",
            "a": "Sim, no app de desktop via Ollama. O AppFlowy anunciou o Local AI como gratuito em abril de 2025; é preciso o Ollama ativo e um modelo de chat e um de embeddings baixados. Os padrões no código-fonte são llama3.1 e nomic-embed-text."
          },
          {
            "q": "Em quais plataformas o AppFlowy roda?",
            "a": "Em desktops macOS, Windows e Linux, além de apps para iOS e Android, segundo a página de download."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O AppFlowy serve para quem quer um espaço de documentos e projetos de código aberto no desktop e no celular, com plano grátis e opção de autohospedar.",
          "As ressalvas: não foi possível ler a política de privacidade, a IA local é um recurso de desktop, o plano grátis é pequeno e a edição auto-hospedada exige licença paga."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README e licença.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versões 0.15.0 a 0.16.0.",
          "[Pricing](https://appflowy.com/pricing) — planos e limites.",
          "[Download](https://appflowy.com/download) — plataformas e lojas.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — etapas de autohospedagem.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — licença autohospedada paga.",
          "[Anúncio do Local AI](https://appflowy.com/blog/appflowy_local_ai_ollama) — integração com Ollama, abril de 2025.",
          "[Código do Local AI](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — endereço e modelos padrão, lido em 1 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Busca de conhecimento com IA local, comparada](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — ferramentas de notas e documentos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-ar.webp",
    "title": "مراجعة AppFlowy: مساحة عمل مجانية مفتوحة المصدر بذكاء محلي",
    "seoTitle": "مراجعة AppFlowy: مجاني وذكاء محلي عبر Ollama",
    "intro": "AppFlowy مساحة عمل مفتوحة المصدر للمستندات وقواعد البيانات والمشاريع، مبنية بـ Flutter وRust. تعمل على macOS وWindows وLinux وiOS وAndroid، وتقدم خطة Personal مجانية ونسخة مستضافة ذاتيًا، وتتضمن ميزات ذكاء اصطناعي. تتناول هذه المراجعة النسخ والذكاء الاصطناعي وحدود الخصوصية.",
    "metaDescription": "يستحق AppFlowy التجربة بديلاً مفتوح المصدر عن Notion: خطة Personal مجانية وذكاء محلي عبر Ollama على الحاسوب ونسخة ذاتية الاستضافة.",
    "twitterDescription": "يستحق AppFlowy التجربة بديلاً مفتوح المصدر عن Notion: خطة Personal مجانية وذكاء محلي عبر Ollama على الحاسوب ونسخة ذاتية الاستضافة.",
    "audience": "من يريد مساحة عمل مفتوحة المصدر للمستندات والمشاريع على الحاسوب والهاتف، ويهتم بمكان بياناته، ويريد معرفة ما تتطلبه ميزات الذكاء الاصطناعي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "مراجعة appflowy",
      "بديل notion مفتوح المصدر",
      "مساحة عمل مستضافة ذاتيًا",
      "appflowy ذكاء اصطناعي محلي ollama",
      "أسعار appflowy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy بديل مفتوح المصدر عن Notion يمكن تشغيل ذكائه الاصطناعي على حاسوبك عبر Ollama، ويقول مطوره إن هذا الذكاء المحلي مجاني.** يغطي المستندات وقواعد البيانات والمشاريع على macOS وWindows وLinux وiOS وAndroid؛ والعميل برخصة AGPL-3.0 مع خطة Personal مجانية ونسخة ذاتية الاستضافة برخصة منفصلة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل الذكاء الاصطناعي في AppFlowy على حاسوبي؟",
        "answer": "نعم في تطبيق سطح المكتب: يقول AppFlowy إن Local AI مجاني ويعمل عبر Ollama على macOS (بمعالج M1 أو أحدث) وWindows 10 أو أحدث وLinux. أما المساحات السحابية فتتزامن عبر خوادم AppFlowy، والنسخة ذاتية الاستضافة تبقى وفق الموقع على بنيتك.",
        "bullets": [
          "العميل بترخيص AGPL-3.0؛ خطة Personal بسعر 0 دولار، وPro بـ 12 دولارًا لكل عضو شهريًا بالدفع السنوي.",
          "تطبيقات سطح المكتب لـ macOS وWindows وLinux، وتطبيقات iOS وAndroid.",
          "آخر إصدار تمت قراءته: 0.16.0، نُشر في 23 ديسمبر 2026."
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
        "label": "الحصول على AppFlowy",
        "anchor": "get-it"
      },
      {
        "label": "إعداد AppFlowy",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "الذكاء المحلي عبر Ollama",
        "anchor": "ai-and-limits"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy مساحة عمل مفتوحة المصدر للمستندات وقواعد البيانات والمشاريع، مع خطة مجانية ونسخة مستضافة ذاتيًا."
          },
          {
            "type": "plain-terms",
            "text": "تكتب الصفحات وتبني قواعد البيانات واللوحات وتزامنها عبر AppFlowy Cloud أو خادمك الخاص. وتشكّل ميزات الذكاء الاصطناعي مثل ملاحظات الاجتماعات والبحث جزءًا من مساحة العمل."
          }
        ],
        "items": [
          "ترخيص العميل: AGPL-3.0؛ وللنسخة المدفوعة المستضافة ذاتيًا اتفاقية ترخيص خاصة.",
          "خطة Personal: مجانية، مالك مساحة عمل واحد، تخزين 100 MB، سجل إصدارات لمدة 7 أيام.",
          "خطة Pro: 12 دولارًا لكل عضو شهريًا بالدفع السنوي، تخزين غير محدود، سجل إصدارات لمدة 90 يومًا.",
          "يوفر تطبيق سطح المكتب ذكاءً محلياً عبر Ollama أعلن المطور مجانيته في أبريل 2025.",
          "آخر إصدار تمت قراءته: 0.16.0، نُشر في 23 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى المستودع والشيفرة والموقع وملاحظات الإصدارات المقروءة حتى 1 يناير 2027؛ دون تجربة عملية."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على AppFlowy",
        "content": [
          "**نزّل AppFlowy من الموقع أو من GitHub Releases، أو ثبّت تطبيقي iOS وAndroid من المتجرين.** تضم الإصدارات صورة قرص لنظام macOS ومثبّتًا لنظام Windows وحزم AppImage و.deb و.rpm لنظام Linux وملف APK لنظام Android."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[appflowy.com](https://appflowy.com)"
          },
          {
            "البند": "التنزيلات (كل المنصات)",
            "الرابط": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "البند": "دليل الاستضافة الذاتية",
            "الرابط": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "تتبع الاستضافة الذاتية الدليل المرتبط أعلاه. وتخضع النسخة المدفوعة المستضافة ذاتيًا لاتفاقية ترخيص برمجيات من APPFLOWY PTE. LTD.، تُمنح لكل خادم لمدة سنة."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد AppFlowy",
        "content": [
          "**ثبّت التطبيق أولاً؛ ولا تحتاج Ollama إلا للذكاء المحلي.**"
        ],
        "numberedItems": [
          "نزّل التطبيق من [صفحة التنزيل](https://appflowy.com/download) أو من متجر هاتفك.",
          "استخدم AppFlowy Cloud أو شغّل خادمك وفق [دليل الاستضافة الذاتية](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production).",
          "للذكاء المحلي ثبّت Ollama ونفّذ `ollama pull llama3.1` و`ollama pull nomic-embed-text`.",
          "أبقِ Ollama قيد التشغيل؛ العنوان الافتراضي http://localhost:11434.",
          "فعّل Local AI من إعدادات تطبيق سطح المكتب."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "AppFlowy"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "AppFlowy": "0.16.0"
          },
          {
            "البند": "تاريخ النشر",
            "AppFlowy": "23 ديسمبر 2026"
          },
          {
            "البند": "آخر commit على main",
            "AppFlowy": "28 أكتوبر 2026"
          },
          {
            "البند": "الترخيص",
            "AppFlowy": "AGPL-3.0 (العميل)"
          },
          {
            "البند": "المنصات",
            "AppFlowy": "macOS وWindows وLinux وiOS وAndroid"
          },
          {
            "البند": "السعر",
            "AppFlowy": "Personal مجانية؛ Pro بـ 12 دولارًا لكل عضو شهريًا، سنويًا"
          },
          {
            "البند": "مبني بـ",
            "AppFlowy": "Flutter وRust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "ما الذي يفعله AppFlowy",
        "content": [
          "**يجمع AppFlowy المستندات وقواعد البيانات وعروض المشاريع في مساحة عمل واحدة.** يصفه ملف README بأنه البديل مفتوح المصدر لـ Notion، ويذكر أنه مبني بـ Flutter وRust.",
          "تضيف Pro أعضاء غير محدودين بالمحاسبة لكل عضو، وجدولًا زمنيًا مع الاعتماديات، ولوحات معلومات، ومساحات فرق مخصصة، ومجموعات صلاحيات، ونماذج ومخططات غير محدودة، وتصدير PDF مع الصفحات الفرعية.",
          "أضاف الإصدار 0.15.3 تذكيرات اجتماعات عبر Google Calendar على macOS وWindows وعروض قواعد بيانات مرتبطة؛ وأضاف الإصدار 0.15.0 لوحات معلومات تجمع عروض عدة قواعد بيانات.",
          "أضاف الإصدار 0.16.0 مخططاً للمستند وقوالب قواعد بيانات متكررة ومخططات Mermaid دون اتصال وتفريغاً صوتياً باليابانية والكورية والماندرين والكانتونية."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء المحلي عبر Ollama",
        "content": [
          "**يستطيع AppFlowy توجيه ميزات الذكاء الاصطناعي إلى نموذج على حاسوبك عبر Ollama.** يذكر [إعلان المطور](https://appflowy.com/blog/appflowy_local_ai_ollama) محادثة الذكاء الاصطناعي وأدوات الكتابة مثل التلخيص وتصحيح الإملاء ومتابعة النص على macOS (M1 أو أحدث) وWindows 10 أو أحدث وLinux. وفي [الشيفرة](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) النموذجان الافتراضيان llama3.1 للمحادثة وnomic-embed-text للتضمين."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "الذكاء الاصطناعي في Personal",
            "ما يذكره المشروع": "تجربة محدودة لملاحظات الاجتماعات والنسخ والإجابات؛ البحث مسمّى Local AI",
            "الحد": "حدود التجربة غير مذكورة"
          },
          {
            "البند": "النماذج المحلية",
            "ما يذكره المشروع": "Ollama على سطح المكتب؛ أُعلن مجانياً",
            "الحد": "يلزم تشغيل Ollama وتنزيل النماذج"
          },
          {
            "البند": "الاستضافة الذاتية",
            "ما يذكره المشروع": "دليل على الموقع؛ ترخيص منفصل للنسخة المدفوعة",
            "الحد": "ترخيص لكل خادم، سنة"
          },
          {
            "البند": "خطة Personal",
            "ما يذكره المشروع": "تخزين 100 MB، رفع 7 MB، سجل 7 أيام",
            "الحد": "Pro يرفع هذه الحدود"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**الصياغة والتنقيح:** اطلب من الذكاء الاصطناعي في المستند متابعة النص أو تصحيحه أو اختصاره.",
          "**المراجعة السريعة:** لخّص صفحة ملاحظات طويلة.",
          "**تنظيم العمل:** ضع المهام في قاعدة بيانات واعرضها لوحةً أو تقويماً."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يعتمد مكان بياناتك على نوع المساحة؛ ولم تُظهر صفحة سياسة الخصوصية أي نص عند جلبها.**"
        ],
        "items": [
          "يذكر الموقع أن النسخة المستضافة ذاتيًا تعمل على بنيتك التحتية وأن المزوّد لا يصل إليها.",
          "تتزامن مساحات العمل السحابية عبر خوادم AppFlowy؛ وتذكر ملاحظات الإصدار أن إنشاء عروض عناصر جديدة للوحات المعلومات في مساحة محلية كان يتطلب اتصالًا بالخادم.",
          "الصفحات التي قُرئت لا تسمّي المزوّد الذي يعالج طلبات الذكاء الاصطناعي في الخطط السحابية.",
          "تفحص تذكيرات الاجتماعات في 0.15.3 حساب Google Calendar المتصل؛ وهذا الاتصال اختياري.",
          "يذكر App Store شركة APPFLOWY PTE. LTD كبائع؛ ولم تُقرأ صفحة سياسة تسمّي بلد الشركة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الذكاء المحلي لا يعمل.** تأكد من تشغيل Ollama وتثبيت النموذجين؛ ويوجد [بلاغ من مستخدم](https://github.com/AppFlowy-IO/AppFlowy/issues/8786) عن مشاكل حتى حينها.",
          "**خادم ذاتي قديم.** يتطلب إصدار سطح المكتب 0.16.0 [وجود](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0) AppFlowy Cloud 0.23.0 أو أحدث.",
          "**توقع Ollama على الهاتف.** ما زال هذا [طلب ميزة مفتوحاً](https://github.com/AppFlowy-IO/AppFlowy/issues/8040).",
          "**الاعتماد على المزامنة دون نسخة.** يصف [بلاغ مفتوح](https://github.com/AppFlowy-IO/AppFlowy/issues/8455) فقدان عناصر قوائم مع المزامنة السحابية، فصدّر الصفحات المهمة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy مقابل البدائل",
        "content": [
          "هذه الأدوات لمساحات العمل موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "AppFlowy",
            "اختَرها عندما": "تريد مساحة مستندات ومشاريع مفتوحة المصدر مع خيار الاستضافة الذاتية",
            "السعر": "خطة مجانية؛ Pro بـ 12 دولارًا"
          },
          {
            "الأداة": "[AFFiNE](/ar/power-local-llm/affine-review)",
            "اختَرها عندما": "تريد مستندات ولوحات بيضاء وقواعد بيانات في مساحة تعطي الأولوية للبيانات المحلية",
            "السعر": "خطة مجانية؛ خطط مدفوعة"
          },
          {
            "الأداة": "[Logseq](/ar/power-local-llm/logseq-review)",
            "اختَرها عندما": "تفضّل أداة مخططات تفصيلية قائمة على الملاحظات المرتبطة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل AppFlowy مجاني؟",
            "a": "العميل بترخيص AGPL-3.0، وخطة Personal بسعر 0 دولار مع تخزين 100 MB. وتبلغ تكلفة Pro 12 دولارًا لكل عضو شهريًا بالدفع السنوي، أو 16 دولارًا بالدفع الشهري، بحسب صفحة الأسعار."
          },
          {
            "q": "هل يمكنني استضافة AppFlowy ذاتيًا؟",
            "a": "نعم. يقدّم الموقع دليلًا للاستضافة الذاتية. وتخضع النسخة المدفوعة المستضافة ذاتيًا لاتفاقية ترخيص منفصلة تُمنح لكل خادم لمدة سنة."
          },
          {
            "q": "هل يدعم AppFlowy نماذج الذكاء الاصطناعي المحلية؟",
            "a": "نعم في تطبيق سطح المكتب عبر Ollama. أعلن AppFlowy مجانية Local AI في أبريل 2025، ويلزم تشغيل Ollama وتنزيل نموذج محادثة ونموذج تضمين. والافتراضيان في الشيفرة llama3.1 وnomic-embed-text."
          },
          {
            "q": "على أي منصات يعمل AppFlowy؟",
            "a": "على أجهزة سطح المكتب macOS وWindows وLinux، وكذلك تطبيقات iOS وAndroid، بحسب صفحة التنزيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب AppFlowy من يريد مساحة مستندات ومشاريع مفتوحة المصدر على الحاسوب والهاتف مع خطة مجانية وخيار الاستضافة الذاتية.",
          "التحفظات: تعذرت قراءة سياسة الخصوصية، والذكاء المحلي ميزة لسطح المكتب، والخطة المجانية صغيرة، والنسخة ذاتية الاستضافة تحتاج رخصة مدفوعة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README والترخيص.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — الإصدارات 0.15.0 إلى 0.16.0.",
          "[Pricing](https://appflowy.com/pricing) — الخطط والحدود.",
          "[Download](https://appflowy.com/download) — المنصات والمتاجر.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — خطوات الاستضافة الذاتية.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — ترخيص النسخة المدفوعة المستضافة ذاتيًا.",
          "[إعلان Local AI](https://appflowy.com/blog/appflowy_local_ai_ollama) — التكامل مع Ollama، أبريل 2025.",
          "[شيفرة Local AI](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — العنوان والنماذج الافتراضية، قُرئت في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات البحث في المعرفة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — أدوات الملاحظات والمستندات جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-ko.webp",
    "title": "AppFlowy 리뷰: 로컬 AI를 지원하는 무료 오픈소스 워크스페이스",
    "seoTitle": "AppFlowy 리뷰: 무료 오픈소스, Ollama 로컬 AI",
    "intro": "AppFlowy는 문서, 데이터베이스, 프로젝트를 위한 오픈소스 워크스페이스로 Flutter와 Rust로 만들었습니다. macOS, Windows, Linux, iOS, Android에서 실행되며 무료 Personal 플랜과 셀프 호스팅 버전, AI 기능을 제공합니다. 이 리뷰는 에디션, AI, 개인정보 관련 한계를 다룹니다.",
    "metaDescription": "AppFlowy는 써볼 만한 오픈소스 Notion 대안입니다. 무료 개인 플랜, 데스크톱의 Ollama 로컬 AI, 셀프 호스팅판.",
    "twitterDescription": "AppFlowy는 써볼 만한 오픈소스 Notion 대안입니다. 무료 개인 플랜, 데스크톱의 Ollama 로컬 AI, 셀프 호스팅판.",
    "audience": "데스크톱과 휴대폰에서 쓸 오픈소스 문서·프로젝트 워크스페이스를 찾고, 데이터 위치를 중요하게 여기며, AI 기능에 무엇이 필요한지 알고 싶은 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "appflowy review",
    "targetKeywords": [
      "appflowy 리뷰",
      "오픈소스 notion 대안",
      "셀프 호스팅 워크스페이스",
      "appflowy 로컬 ai ollama",
      "appflowy 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AppFlowy는 Ollama로 AI를 내 컴퓨터에서 돌릴 수 있는 오픈소스 Notion 대안이며, 개발사는 이 로컬 AI가 무료라고 밝힙니다.** macOS, Windows, Linux, iOS, Android에서 문서, 데이터베이스, 프로젝트를 다룹니다. 클라이언트는 AGPL-3.0이며 무료 Personal 플랜과 별도 라이선스의 셀프 호스팅판이 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AppFlowy의 AI를 내 컴퓨터에서 돌릴 수 있나요?",
        "answer": "네, 데스크톱 앱에서 가능합니다. 개발사에 따르면 Local AI는 무료이며 macOS(M1 이상), Windows 10 이상, Linux에서 Ollama로 동작합니다. 클라우드 워크스페이스는 AppFlowy 서버로 동기화되고, 셀프 호스팅 인스턴스는 사이트에 따르면 사용자 인프라에 남습니다.",
        "bullets": [
          "클라이언트는 AGPL-3.0, Personal 플랜은 $0, Pro는 멤버당 월 $12(연간 결제).",
          "macOS, Windows, Linux 데스크톱 앱과 iOS, Android 앱 제공.",
          "확인한 최신 릴리스: 0.16.0, 2026년 12월 23일 공개."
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
        "label": "AppFlowy 받기",
        "anchor": "get-it"
      },
      {
        "label": "AppFlowy 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-appflowy"
      },
      {
        "label": "Ollama로 쓰는 로컬 AI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "AppFlowy는 문서, 데이터베이스, 프로젝트를 위한 오픈소스 워크스페이스로, 무료 플랜과 셀프 호스팅 버전이 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "페이지를 작성하고 데이터베이스와 보드를 만든 뒤 AppFlowy Cloud나 직접 운영하는 서버로 동기화합니다. 회의 노트와 검색 같은 AI 기능도 워크스페이스에 포함됩니다."
          }
        ],
        "items": [
          "클라이언트 라이선스: AGPL-3.0, 유료 셀프 호스팅 버전에는 별도 라이선스 계약이 있습니다.",
          "Personal 플랜: 무료, 워크스페이스 소유자 1명, 저장 공간 100 MB, 버전 기록 7일.",
          "Pro 플랜: 멤버당 월 $12(연간 결제), 저장 공간 무제한, 버전 기록 90일.",
          "데스크톱 앱은 Ollama 로컬 AI를 지원하며 개발사는 2025년 4월 무료라고 발표했습니다.",
          "확인한 최신 릴리스: 0.16.0, 2026년 12월 23일 공개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 소스 코드, 웹사이트, 릴리스 노트(2027년 1월 1일까지 확인)에 근거하며 직접 테스트하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AppFlowy 받기",
        "content": [
          "**웹사이트나 GitHub Releases에서 AppFlowy를 내려받거나 스토어에서 iOS·Android 앱을 설치합니다.** 릴리스에는 macOS 디스크 이미지, Windows 설치 프로그램, Linux용 AppImage·.deb·.rpm 패키지, Android APK가 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[appflowy.com](https://appflowy.com)"
          },
          {
            "항목": "다운로드(전체 플랫폼)",
            "링크": "[AppFlowy download](https://appflowy.com/download)"
          },
          {
            "항목": "릴리스",
            "링크": "[AppFlowy releases](https://github.com/AppFlowy-IO/AppFlowy/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[AppFlowy on GitHub](https://github.com/AppFlowy-IO/AppFlowy)"
          },
          {
            "항목": "셀프 호스팅 안내",
            "링크": "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)"
          },
          {
            "항목": "가격",
            "링크": "[AppFlowy pricing](https://appflowy.com/pricing)"
          }
        ],
        "note": "셀프 호스팅은 위에 연결한 안내를 따릅니다. 유료 셀프 호스팅 버전에는 APPFLOWY PTE. LTD.의 소프트웨어 라이선스 계약이 적용되며 서버당 1년 기간으로 부여됩니다."
      },
      "setup": {
        "id": "setup",
        "title": "AppFlowy 설정 방법",
        "content": [
          "**먼저 앱을 설치합니다. Ollama는 로컬 AI에만 필요합니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://appflowy.com/download)나 휴대폰 스토어에서 앱을 받습니다.",
          "AppFlowy Cloud를 쓰거나 [셀프 호스팅 가이드](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production)로 직접 서버를 운영합니다.",
          "로컬 AI를 쓰려면 Ollama를 설치하고 `ollama pull llama3.1`과 `ollama pull nomic-embed-text`를 실행합니다.",
          "Ollama를 켜 둡니다. 기본 주소는 http://localhost:11434 입니다.",
          "데스크톱 앱 설정에서 Local AI를 켭니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "AppFlowy"
        ],
        "rows": [
          {
            "항목": "버전",
            "AppFlowy": "0.16.0"
          },
          {
            "항목": "공개일",
            "AppFlowy": "2026년 12월 23일"
          },
          {
            "항목": "main 마지막 커밋",
            "AppFlowy": "2026년 10월 28일"
          },
          {
            "항목": "라이선스",
            "AppFlowy": "AGPL-3.0(클라이언트)"
          },
          {
            "항목": "플랫폼",
            "AppFlowy": "macOS, Windows, Linux, iOS, Android"
          },
          {
            "항목": "가격",
            "AppFlowy": "Personal 무료, Pro 멤버당 월 $12(연간 결제)"
          },
          {
            "항목": "개발 기술",
            "AppFlowy": "Flutter와 Rust"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-appflowy",
        "title": "AppFlowy가 하는 일",
        "content": [
          "**AppFlowy는 문서, 데이터베이스, 프로젝트 보기를 하나의 워크스페이스에 모읍니다.** README는 Notion의 오픈소스 대안이라고 소개하며 Flutter와 Rust로 만들었다고 밝힙니다.",
          "Pro에서는 멤버 수 무제한(멤버당 과금), 의존 관계가 있는 타임라인, 대시보드, 맞춤 팀 공간, 권한 그룹, 무제한 양식과 차트, 하위 페이지를 포함한 PDF 내보내기를 쓸 수 있습니다.",
          "0.15.3은 macOS와 Windows에서 Google 캘린더 기반 회의 알림과 연결된 데이터베이스 보기를 추가했고, 0.15.0은 여러 데이터베이스의 보기를 합치는 대시보드를 추가했습니다.",
          "0.16.0에서 문서 개요, 반복 데이터베이스 템플릿, 오프라인 Mermaid 다이어그램, 일본어·한국어·표준 중국어·광둥어 전사가 추가되었습니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Ollama로 쓰는 로컬 AI",
        "content": [
          "**AppFlowy는 Ollama를 통해 AI 기능을 내 컴퓨터의 모델로 보낼 수 있습니다.**[개발사 발표](https://appflowy.com/blog/appflowy_local_ai_ollama)는 AI 채팅과 요약, 맞춤법 교정, 이어 쓰기 같은 글쓰기 도구를 macOS(M1 이상), Windows 10 이상, Linux에서 지원한다고 합니다. [소스 코드](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs)의 기본값은 채팅 llama3.1, 임베딩 nomic-embed-text입니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "Personal의 AI",
            "프로젝트 설명": "회의 노트·전사·답변은 제한된 체험, AI 검색은 Local AI",
            "한계": "체험 한도는 명시되지 않음"
          },
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "데스크톱에서 Ollama, 무료 발표",
            "한계": "Ollama 실행과 모델 다운로드 필요"
          },
          {
            "항목": "셀프 호스팅",
            "프로젝트 설명": "웹사이트에 안내, 유료 버전은 별도 라이선스",
            "한계": "서버당 라이선스, 1년"
          },
          {
            "항목": "Personal 플랜",
            "프로젝트 설명": "저장 공간 100 MB, 업로드 7 MB, 기록 7일",
            "한계": "Pro에서 한도 해제"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**작성과 다듬기:** 문서에서 AI에게 이어 쓰기, 교정, 줄이기를 요청합니다.",
          "**다시 보기:** 긴 메모 페이지를 요약합니다.",
          "**일정 관리:** 작업을 데이터베이스에 넣고 보드나 캘린더로 봅니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**데이터 위치는 워크스페이스 유형에 따라 다르며, 개인정보 처리방침 페이지는 가져올 때 본문이 나오지 않았습니다.**"
        ],
        "items": [
          "웹사이트에 따르면 셀프 호스팅 인스턴스는 직접 운영하는 인프라에서 실행되며 공급업체는 접근할 수 없습니다.",
          "클라우드 워크스페이스는 AppFlowy 서버를 거쳐 동기화되며, 릴리스 노트에 따르면 로컬 워크스페이스에서 새 대시보드 위젯 보기를 만들려면 서버 연결이 필요했습니다.",
          "확인한 페이지에는 클라우드 플랜에서 AI 요청을 처리하는 제공자 이름이 나와 있지 않습니다.",
          "0.15.3의 회의 알림은 연결된 Google 캘린더를 확인하며, 이 연결은 선택 사항입니다.",
          "App Store 판매자는 APPFLOWY PTE. LTD로 표시되며, 회사 소재 국가를 밝힌 정책 페이지는 읽지 못했습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**로컬 AI가 시작되지 않음.** Ollama 실행과 두 모델 설치를 확인하세요. 그래도 문제가 있다는 [사용자 보고](https://github.com/AppFlowy-IO/AppFlowy/issues/8786)도 있습니다.",
          "**오래된 셀프 호스팅 서버.** 데스크톱 0.16.0은 AppFlowy Cloud 0.23.0 이상이 [필요](https://github.com/AppFlowy-IO/AppFlowy/releases/tag/0.16.0)합니다.",
          "**휴대폰에서 Ollama를 기대함.** 아직 [미해결 기능 요청](https://github.com/AppFlowy-IO/AppFlowy/issues/8040)입니다.",
          "**사본 없이 동기화에 의존함.** 클라우드 동기화로 체크리스트 항목이 사라졌다는 [미해결 사용자 보고](https://github.com/AppFlowy-IO/AppFlowy/issues/8455)가 있으니 중요한 페이지는 내보내 두세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AppFlowy와 대안 비교",
        "content": [
          "디렉터리에는 다음 워크스페이스 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "AppFlowy",
            "이럴 때 선택": "셀프 호스팅 선택지가 있는 오픈소스 문서·프로젝트 워크스페이스를 원할 때",
            "가격": "무료 플랜, Pro $12"
          },
          {
            "도구": "[AFFiNE](/ko/power-local-llm/affine-review)",
            "이럴 때 선택": "로컬 우선 워크스페이스에서 문서, 화이트보드, 데이터베이스를 쓰고 싶을 때",
            "가격": "무료 플랜, 유료 플랜 있음"
          },
          {
            "도구": "[Logseq](/ko/power-local-llm/logseq-review)",
            "이럴 때 선택": "연결된 노트 중심의 아웃라이너를 선호할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AppFlowy는 무료인가요?",
            "a": "클라이언트는 AGPL-3.0이고 Personal 플랜은 $0에 저장 공간 100 MB입니다. 가격 페이지에 따르면 Pro는 멤버당 월 $12(연간 결제), 월간 결제는 $16입니다."
          },
          {
            "q": "AppFlowy를 셀프 호스팅할 수 있나요?",
            "a": "네. 웹사이트에 셀프 호스팅 안내가 있습니다. 유료 셀프 호스팅 버전에는 별도 라이선스 계약이 적용되며 서버당 1년 기간으로 부여됩니다."
          },
          {
            "q": "AppFlowy는 로컬 AI 모델을 지원하나요?",
            "a": "네, 데스크톱 앱에서 Ollama를 통해 지원합니다. 개발사는 2025년 4월 Local AI를 무료로 발표했습니다. Ollama를 실행하고 채팅 모델과 임베딩 모델을 받아야 합니다. 소스 코드 기본값은 llama3.1과 nomic-embed-text입니다."
          },
          {
            "q": "AppFlowy는 어떤 플랫폼에서 실행되나요?",
            "a": "다운로드 페이지에 따르면 macOS, Windows, Linux 데스크톱과 iOS, Android 앱에서 실행됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AppFlowy는 데스크톱과 휴대폰에서 쓸 오픈소스 문서·프로젝트 워크스페이스를 무료 플랜과 셀프 호스팅 선택지와 함께 원하는 사용자에게 맞습니다.",
          "주의점: 개인정보 처리방침을 읽을 수 없었고, 로컬 AI는 데스크톱 기능이며, 무료 플랜이 작고, 셀프 호스팅판은 유료 라이선스가 필요합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README와 라이선스.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — 0.15.0~0.16.0 버전.",
          "[Pricing](https://appflowy.com/pricing) — 플랜과 한도.",
          "[Download](https://appflowy.com/download) — 플랫폼과 스토어.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — 셀프 호스팅 절차.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — 유료 셀프 호스팅 라이선스.",
          "[Local AI 발표](https://appflowy.com/blog/appflowy_local_ai_ollama) — Ollama 연동, 2025년 4월.",
          "[Local AI 소스 코드](https://github.com/AppFlowy-IO/AppFlowy/blob/main/frontend/rust-lib/flowy-ai/src/local_ai/controller.rs) — 기본 주소와 모델, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 지식 검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 노트와 문서 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
