// Writeopia Review: open-source text editor and notes workspace with AI through a local model runner (Ollama-compatible), AGPL-3.0, desktop alpha builds
// Slug: writeopia-review
// Facts read 2026-12-24 from writeopia.io (client-rendered; home, plans, FAQ and privacy policy texts read from its published JavaScript bundle), docs.writeopia.io (AI getting-started, AI commands), the GitHub repository Writeopia/Writeopia (README, LICENSE, GitHub API, releases apps-alpha47 and sdk-0.14.0, commits, AI source files) and the Microsoft Store listing. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit on main 2026-12-23; latest tagged app release apps-alpha47 on 2025-11-09 is older and is stated in the text). HQ flag NL from the privacy policy address.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-en.webp",
    "title": "Writeopia Review: Open-Source Notes Editor and Its Local AI Setup",
    "seoTitle": "Writeopia Review: Open-Source Editor, AGPL-3.0, Local AI",
    "intro": "Writeopia is an open-source text editor and notes workspace for macOS, Windows and Linux. According to the maker, documents can stay on your device and the AI features can run through a local model runner such as Ollama. This review covers the AI setup, privacy statements and limits.",
    "metaDescription": "Writeopia is an AGPL-3.0 notes editor for macOS, Windows and Linux. Per the maker, its AI runs via a local runner such as Ollama. Sources checked.",
    "twitterDescription": "Writeopia review: open-source notes editor whose AI, per the maker, can run locally through Ollama. Sources checked, not hands-on tested.",
    "audience": "People who want an open-source editor on desktop, who care where documents and AI requests go, and who want to know what the maker says and what it does not say.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "writeopia review",
      "open source notion alternative",
      "writeopia local ai ollama",
      "offline notes editor with ai",
      "writeopia download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia is an open-source text editor and notes workspace with desktop builds for macOS, Windows and Linux.** The application is AGPL-3.0, and the maker says its AI features work offline through a local model runner such as Ollama. This review is based on the maker's site, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Writeopia keep my documents and AI on my own machine?",
        "answer": "According to the maker, yes: documents can be stored locally and the AI runs through an Ollama-compatible runner on your computer. The app's source code also contains a cloud AI provider for signed-in online workspaces, which the maker's pages do not describe, and PromptQuorum did not inspect network traffic.",
        "bullets": [
          "AGPL-3.0 application; free download in the open beta, according to the maker.",
          "Desktop builds for macOS, Windows and Linux, labelled alpha on GitHub.",
          "Latest tagged app release read: apps-alpha47, 9 November 2025; newest commit on main: 23 December 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Writeopia",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia is an open-source text editor and notes workspace whose AI features, according to the maker, can run locally through Ollama or another compatible runner."
          },
          {
            "type": "plain-terms",
            "text": "You write documents in the editor, keep them on your device or in a folder you choose, and ask a model to summarise or tag the text. The maker says the model runs in a runner you install separately, so Writeopia does not ship a model itself."
          }
        ],
        "items": [
          "Licence: AGPL-3.0 for the application; the README says the SDK is MIT.",
          "Price: the maker's plans section lists the individual beta as free; the source also contains an account subscription whose plans the maker does not publish.",
          "AI: the documentation says Writeopia works with any local runner that has an Ollama-compatible API, such as Ollama or llmman, and suggests gemma3:4b as a first model.",
          "AI generation is available in the desktop apps only, according to the documentation.",
          "Latest tagged app release read: apps-alpha47 (alpha), 9 November 2025; newest commit on main: 23 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Writeopia",
        "content": [
          "**Download Writeopia from the maker's website, from GitHub Releases or from the Microsoft Store.** The GitHub release lists a macOS disk image, a separate Intel Mac disk image, a Windows .msi installer and a Linux .deb package; the builds are labelled alpha."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[writeopia.io](https://writeopia.io)"
          },
          {
            "Item": "Releases",
            "Link": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "Item": "AI setup guide",
            "Link": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "Item": "Windows store",
            "Link": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "Item": "Web app",
            "Link": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "The Microsoft Store listing is named Writeopia Documents and shows the price Free. The local AI features need a runner such as Ollama, installed separately from the maker's AI setup guide."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Writeopia"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Writeopia": "apps-alpha47 (alpha)"
          },
          {
            "Attribute": "Released",
            "Writeopia": "9 November 2025"
          },
          {
            "Attribute": "Last commit on main",
            "Writeopia": "23 December 2026"
          },
          {
            "Attribute": "Licence",
            "Writeopia": "AGPL-3.0 (app); MIT (SDK, per README)"
          },
          {
            "Attribute": "Platform",
            "Writeopia": "macOS, Windows, Linux, web app"
          },
          {
            "Attribute": "Price",
            "Writeopia": "Free in open beta, per the maker"
          },
          {
            "Attribute": "Built with",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "Attribute": "Address in privacy policy",
            "Writeopia": "Gouda, Netherlands"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "What Writeopia Does",
        "content": [
          "**Writeopia is a text editor and notes workspace that keeps documents on your device and adds AI commands.** The README calls it a modern text editor that integrates AI while prioritising offline use and privacy, and the repository topics name it an alternative to Notion and Confluence.",
          "The documentation covers importing and exporting documents, generating slides from a document's titles, and syncing a workspace with a folder on your computer. The website says it uses public file formats, so exporting is possible.",
          "The maker also publishes the editor as an SDK for Kotlin developers under the MIT licence, according to the README. This review covers the application, not the SDK."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**According to the maker, Writeopia's AI runs through a local model runner that you install separately; the app does not ship a model.** The documentation names Ollama and llmman and says Writeopia supports any runner that exposes an Ollama-compatible API."
        ],
        "columns": [
          "Item",
          "What the maker says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Local runner",
            "What the maker says": "Ollama or llmman; any Ollama-compatible API",
            "Limit": "Install and start it separately"
          },
          {
            "Item": "First model",
            "What the maker says": "Docs suggest gemma3:4b to start",
            "Limit": "Larger models need more hardware"
          },
          {
            "Item": "AI commands",
            "What the maker says": "Summary, FAQ and tags; prompts on selected text",
            "Limit": "Desktop apps only, per the docs"
          },
          {
            "Item": "Cloud AI",
            "What the maker says": "Not described on the maker's pages",
            "Limit": "Present in the source code"
          },
          {
            "Item": "Planned",
            "What the maker says": "Automatic setup, AI slides, semantic search",
            "Limit": "Listed as future, not released"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The maker's privacy policy says you can choose not to send any information by using the private space, and that offline use will always be supported.** PromptQuorum read the policy on 24 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The privacy policy says the Android and iOS apps send crash reports through Google Firebase Crashlytics only while a connected workspace is selected, and nothing from the private space.",
          "It says the apps ask for permission before collecting usage data.",
          "The AI documentation says data remains private and is not sent to external servers when a local runner is used.",
          "The app's source code includes a cloud AI provider for signed-in online workspaces, and a code comment says phones and the web build offer only that provider. The maker's pages do not say where those requests are processed.",
          "The privacy policy lists a postal address in Gouda, Netherlands; the Microsoft Store names Writeopia Labs as publisher."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia vs. Alternatives",
        "content": [
          "These notes and workspace tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when"
        ],
        "rows": [
          {
            "Tool": "Writeopia",
            "Pick it when": "You want an open-source editor with AI through a local runner"
          },
          {
            "Tool": "[AppFlowy](/power-local-llm/appflowy-review)",
            "Pick it when": "You want a larger docs and database workspace with self-hosting"
          },
          {
            "Tool": "[AFFiNE](/power-local-llm/affine-review)",
            "Pick it when": "You want docs, whiteboards and databases in a local-first workspace"
          },
          {
            "Tool": "[QOwnNotes](/power-local-llm/qownnotes-review)",
            "Pick it when": "You prefer plain-text Markdown notes with Nextcloud sync"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Writeopia free?",
            "a": "According to the maker's plans section, the individual beta is free, and the Microsoft Store listing shows the price Free. The source code also contains an account subscription screen; PromptQuorum found no published plan prices, so check the maker's site before paying."
          },
          {
            "q": "Does Writeopia run AI locally?",
            "a": "According to the maker, yes: it connects to Ollama or another runner with an Ollama-compatible API on your computer, and the documentation says the data is not sent to external servers. The source code also contains a cloud provider for online workspaces, so check which provider is selected in the settings."
          },
          {
            "q": "Which platforms does Writeopia run on?",
            "a": "The maker's site lists Windows, Linux and Mac, and a web app exists at app.writeopia.io. The privacy policy also mentions Android and iOS apps; PromptQuorum did not verify store listings for them."
          },
          {
            "q": "Is Writeopia open source?",
            "a": "The application is AGPL-3.0, according to the LICENSE file in the repository. The README says the SDK is MIT."
          },
          {
            "q": "Is Writeopia ready for daily use?",
            "a": "The GitHub releases for the desktop app are named alpha and the site calls the programme an open beta, so expect changes. PromptQuorum did not test the app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Writeopia suits people who want an open-source editor on desktop whose AI features, according to the maker, run through a local runner such as Ollama, and who accept alpha-labelled builds.",
          "The reservations: the AI needs a separate runner and model, AI generation is desktop only per the documentation, the source also contains a cloud AI path that the maker's pages do not describe, the latest tagged desktop release is from November 2025, and subscription plans are not published."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README, licence and repository data.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 and its downloads.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — local runner setup.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — what the AI commands do.",
          "[Privacy policy](https://writeopia.io/privacy) — data, crash reports and address.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — price and publisher.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — local and cloud AI providers."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-de.webp",
    "title": "Writeopia Test: Open-Source-Notizeditor und seine lokale KI-Einrichtung",
    "seoTitle": "Writeopia Test: Open-Source-Editor, AGPL-3.0, lokale KI",
    "intro": "Writeopia ist ein quelloffener Texteditor und Notiz-Arbeitsbereich für macOS, Windows und Linux. Laut Hersteller können Dokumente auf Ihrem Gerät bleiben, und die KI-Funktionen laufen über einen lokalen Modell-Runner wie Ollama. Der Test behandelt die KI-Einrichtung, Datenschutzangaben und Grenzen.",
    "metaDescription": "Writeopia ist ein AGPL-3.0-Notizeditor für macOS, Windows und Linux. Laut Hersteller läuft die KI über einen lokalen Runner wie Ollama. Quellen geprüft.",
    "twitterDescription": "Writeopia im Test: quelloffener Notizeditor, dessen KI laut Hersteller lokal über Ollama laufen kann. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die einen quelloffenen Editor für den Desktop wollen, auf den Weg ihrer Dokumente und KI-Anfragen achten und wissen möchten, was der Hersteller sagt und was nicht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "writeopia test",
      "open source notion alternative",
      "writeopia lokale ki ollama",
      "offline notizeditor mit ki",
      "writeopia download"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia ist ein quelloffener Texteditor und Notiz-Arbeitsbereich mit Desktop-Builds für macOS, Windows und Linux.** Die Anwendung steht unter AGPL-3.0, und laut Hersteller arbeiten die KI-Funktionen offline über einen lokalen Modell-Runner wie Ollama. Der Test beruht auf Website, Dokumentation und Repository des Herstellers, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Dokumente und die KI bei Writeopia auf meinem Rechner?",
        "answer": "Laut Hersteller ja: Dokumente lassen sich lokal speichern, und die KI läuft über einen Ollama-kompatiblen Runner auf Ihrem Computer. Der Quellcode der App enthält außerdem einen Cloud-KI-Anbieter für angemeldete Online-Arbeitsbereiche, den die Seiten des Herstellers nicht beschreiben, und PromptQuorum hat den Datenverkehr nicht geprüft.",
        "bullets": [
          "AGPL-3.0-Anwendung; laut Hersteller kostenloser Download in der offenen Beta.",
          "Desktop-Builds für macOS, Windows und Linux, auf GitHub als Alpha gekennzeichnet.",
          "Gelesene aktuelle App-Version: apps-alpha47, 9. November 2025; neuester Commit auf main: 23. Dezember 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Writeopia holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia ist ein quelloffener Texteditor und Notiz-Arbeitsbereich, dessen KI-Funktionen laut Hersteller lokal über Ollama oder einen anderen kompatiblen Runner laufen können."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben Dokumente im Editor, halten sie auf Ihrem Gerät oder in einem Ordner Ihrer Wahl und lassen ein Modell den Text zusammenfassen oder mit Tags versehen. Laut Hersteller läuft das Modell in einem Runner, den Sie getrennt installieren; Writeopia liefert kein eigenes Modell mit."
          }
        ],
        "items": [
          "Lizenz: AGPL-3.0 für die Anwendung; laut README steht das SDK unter MIT.",
          "Preis: Der Tarifbereich des Herstellers führt die Beta für Einzelpersonen als kostenlos; der Quellcode enthält außerdem ein Konto-Abonnement, dessen Tarife der Hersteller nicht veröffentlicht.",
          "KI: Laut Dokumentation arbeitet Writeopia mit jedem lokalen Runner mit Ollama-kompatibler API, etwa Ollama oder llmman, und schlägt gemma3:4b als erstes Modell vor.",
          "KI-Generierung gibt es laut Dokumentation nur in den Desktop-Apps.",
          "Gelesene aktuelle App-Version: apps-alpha47 (Alpha), 9. November 2025; neuester Commit auf main: 23. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Writeopia bekommen",
        "content": [
          "**Laden Sie Writeopia von der Website des Herstellers, von GitHub Releases oder aus dem Microsoft Store herunter.** Das GitHub-Release enthält ein macOS-Disk-Image, ein separates Disk-Image für Intel-Macs, einen Windows-Installer (.msi) und ein Linux-Paket (.deb); die Builds sind als Alpha gekennzeichnet."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[writeopia.io](https://writeopia.io)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "Angebot": "Anleitung zur KI-Einrichtung",
            "Link": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "Angebot": "Windows-Store",
            "Link": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "Angebot": "Web-App",
            "Link": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "Der Eintrag im Microsoft Store heißt Writeopia Documents und zeigt den Preis Free. Die lokalen KI-Funktionen brauchen einen Runner wie Ollama, den Sie nach der KI-Anleitung des Herstellers getrennt installieren."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Writeopia"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Writeopia": "apps-alpha47 (Alpha)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Writeopia": "9. November 2025"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Writeopia": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Writeopia": "AGPL-3.0 (App); MIT (SDK, laut README)"
          },
          {
            "Merkmal": "Plattform",
            "Writeopia": "macOS, Windows, Linux, Web-App"
          },
          {
            "Merkmal": "Preis",
            "Writeopia": "Laut Hersteller kostenlos in der offenen Beta"
          },
          {
            "Merkmal": "Gebaut mit",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "Merkmal": "Adresse in der Datenschutzerklärung",
            "Writeopia": "Gouda, Niederlande"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "Was Writeopia kann",
        "content": [
          "**Writeopia ist ein Texteditor und Notiz-Arbeitsbereich, der Dokumente auf Ihrem Gerät hält und KI-Befehle ergänzt.** Die README nennt ihn einen modernen Texteditor, der KI einbindet und Offline-Nutzung und Datenschutz in den Vordergrund stellt; die Themen des Repositorys führen ihn als Alternative zu Notion und Confluence.",
          "Die Dokumentation beschreibt das Importieren und Exportieren von Dokumenten, das Erzeugen von Folien aus den Überschriften eines Dokuments und das Abgleichen eines Arbeitsbereichs mit einem Ordner auf Ihrem Computer. Laut Website nutzt er öffentliche Dateiformate, sodass ein Export möglich ist.",
          "Den Editor veröffentlicht der Hersteller laut README zusätzlich als SDK für Kotlin-Entwickler unter der MIT-Lizenz. Dieser Test behandelt die Anwendung, nicht das SDK."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Laut Hersteller läuft die KI von Writeopia über einen lokalen Modell-Runner, den Sie getrennt installieren; die App bringt kein Modell mit.** Die Dokumentation nennt Ollama und llmman und sagt, Writeopia unterstütze jeden Runner mit Ollama-kompatibler API."
        ],
        "columns": [
          "Punkt",
          "Laut Hersteller",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Lokaler Runner",
            "Laut Hersteller": "Ollama oder llmman; jede Ollama-kompatible API",
            "Grenze": "Getrennt installieren und starten"
          },
          {
            "Punkt": "Erstes Modell",
            "Laut Hersteller": "Doku schlägt gemma3:4b als Start vor",
            "Grenze": "Größere Modelle brauchen mehr Hardware"
          },
          {
            "Punkt": "KI-Befehle",
            "Laut Hersteller": "Zusammenfassung, FAQ, Tags; Prompts auf Auswahl",
            "Grenze": "Laut Doku nur Desktop-Apps"
          },
          {
            "Punkt": "Cloud-KI",
            "Laut Hersteller": "Auf den Herstellerseiten nicht beschrieben",
            "Grenze": "Im Quellcode vorhanden"
          },
          {
            "Punkt": "Geplant",
            "Laut Hersteller": "Automatische Einrichtung, KI-Folien, semantische Suche",
            "Grenze": "Als Zukunft gelistet, nicht veröffentlicht"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Datenschutzerklärung des Herstellers sagt, dass Sie durch den privaten Bereich festlegen können, keine Informationen zu senden, und dass die Offline-Nutzung immer unterstützt wird.** PromptQuorum hat die Erklärung am 24. Dezember 2026 gelesen und den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut Datenschutzerklärung senden die Android- und iOS-Apps Absturzberichte über Google Firebase Crashlytics nur, solange ein verbundener Arbeitsbereich gewählt ist, und nichts aus dem privaten Bereich.",
          "Sie sagt, dass die Apps vor dem Erheben von Nutzungsdaten um Erlaubnis fragen.",
          "Die KI-Dokumentation sagt, dass Daten privat bleiben und bei einem lokalen Runner nicht an externe Server gehen.",
          "Der Quellcode der App enthält einen Cloud-KI-Anbieter für angemeldete Online-Arbeitsbereiche, und ein Code-Kommentar sagt, dass Handys und die Web-Version nur diesen Anbieter bieten. Die Seiten des Herstellers sagen nicht, wo diese Anfragen verarbeitet werden.",
          "Die Datenschutzerklärung nennt eine Postadresse in Gouda, Niederlande; der Microsoft Store führt Writeopia Labs als Herausgeber."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia im Vergleich",
        "content": [
          "Diese Notiz- und Arbeitsbereich-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn"
        ],
        "rows": [
          {
            "Tool": "Writeopia",
            "Wählen, wenn": "Sie einen quelloffenen Editor mit KI über einen lokalen Runner möchten"
          },
          {
            "Tool": "[AppFlowy](/de/power-local-llm/appflowy-review)",
            "Wählen, wenn": "Sie einen größeren Dokumenten- und Datenbank-Arbeitsbereich mit Selbsthosting möchten"
          },
          {
            "Tool": "[AFFiNE](/de/power-local-llm/affine-review)",
            "Wählen, wenn": "Sie Dokumente, Whiteboards und Datenbanken in einem Local-First-Arbeitsbereich möchten"
          },
          {
            "Tool": "[QOwnNotes](/de/power-local-llm/qownnotes-review)",
            "Wählen, wenn": "Sie Markdown-Notizen als Klartext mit Nextcloud-Sync bevorzugen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Writeopia kostenlos?",
            "a": "Laut Tarifbereich des Herstellers ist die Beta für Einzelpersonen kostenlos, und der Eintrag im Microsoft Store zeigt den Preis Free. Der Quellcode enthält außerdem einen Bildschirm für ein Konto-Abonnement; PromptQuorum fand keine veröffentlichten Tarifpreise, prüfen Sie daher die Website des Herstellers, bevor Sie zahlen."
          },
          {
            "q": "Führt Writeopia KI lokal aus?",
            "a": "Laut Hersteller ja: Die App verbindet sich mit Ollama oder einem anderen Runner mit Ollama-kompatibler API auf Ihrem Computer, und die Dokumentation sagt, dass die Daten nicht an externe Server gehen. Der Quellcode enthält außerdem einen Cloud-Anbieter für Online-Arbeitsbereiche; prüfen Sie daher in den Einstellungen, welcher Anbieter gewählt ist."
          },
          {
            "q": "Auf welchen Plattformen läuft Writeopia?",
            "a": "Die Website des Herstellers nennt Windows, Linux und Mac, und unter app.writeopia.io gibt es eine Web-App. Die Datenschutzerklärung erwähnt auch Android- und iOS-Apps; PromptQuorum hat dafür keine Store-Einträge geprüft."
          },
          {
            "q": "Ist Writeopia quelloffen?",
            "a": "Die Anwendung steht laut LICENSE-Datei im Repository unter AGPL-3.0. Laut README steht das SDK unter MIT."
          },
          {
            "q": "Ist Writeopia für den Alltag bereit?",
            "a": "Die GitHub-Releases der Desktop-App heißen Alpha, und die Website nennt das Programm eine offene Beta; rechnen Sie also mit Änderungen. PromptQuorum hat die App nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Writeopia eignet sich für Menschen, die einen quelloffenen Desktop-Editor wollen, dessen KI-Funktionen laut Hersteller über einen lokalen Runner wie Ollama laufen, und die als Alpha gekennzeichnete Builds akzeptieren.",
          "Die Vorbehalte: Die KI braucht einen getrennten Runner und ein Modell, KI-Generierung gibt es laut Dokumentation nur auf dem Desktop, der Quellcode enthält zusätzlich einen Cloud-KI-Pfad, den die Herstellerseiten nicht beschreiben, die letzte getaggte Desktop-Version stammt vom November 2025, und Abonnement-Tarife sind nicht veröffentlicht."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README, Lizenz und Repository-Daten.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 und seine Downloads.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — Einrichtung des lokalen Runners.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — was die KI-Befehle tun.",
          "[Privacy policy](https://writeopia.io/privacy) — Daten, Absturzberichte und Adresse.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — Preis und Herausgeber.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — lokale und Cloud-KI-Anbieter."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-es.webp",
    "title": "Reseña de Writeopia: editor de notas de código abierto y su IA local",
    "seoTitle": "Reseña de Writeopia: editor abierto, AGPL-3.0, IA local",
    "intro": "Writeopia es un editor de texto y espacio de notas de código abierto para macOS, Windows y Linux. Según el desarrollador, los documentos pueden quedarse en tu dispositivo y las funciones de IA pueden funcionar con un ejecutor de modelos local como Ollama. Esta reseña cubre la configuración de la IA, las declaraciones de privacidad y los límites.",
    "metaDescription": "Writeopia es un editor de notas AGPL-3.0 para macOS, Windows y Linux. Según el desarrollador, su IA usa un ejecutor local como Ollama. Fuentes revisadas.",
    "twitterDescription": "Reseña de Writeopia: editor de notas de código abierto cuya IA, según el desarrollador, puede funcionar en local con Ollama. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas que quieren un editor de código abierto de escritorio, que se fijan en adónde van sus documentos y peticiones de IA, y que quieren saber qué dice el desarrollador y qué no dice.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "reseña writeopia",
      "alternativa open source a notion",
      "writeopia ia local ollama",
      "editor de notas offline con ia",
      "descargar writeopia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia es un editor de texto y espacio de notas de código abierto con versiones de escritorio para macOS, Windows y Linux.** La aplicación es AGPL-3.0, y el desarrollador afirma que sus funciones de IA trabajan sin conexión con un ejecutor de modelos local como Ollama. Esta reseña se basa en el sitio, la documentación y el repositorio del desarrollador, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Writeopia mantiene mis documentos y la IA en mi propio equipo?",
        "answer": "Según el desarrollador, sí: los documentos se pueden guardar en local y la IA funciona con un ejecutor compatible con Ollama en tu ordenador. El código fuente de la app también incluye un proveedor de IA en la nube para espacios de trabajo en línea con sesión iniciada, que las páginas del desarrollador no describen, y PromptQuorum no inspeccionó el tráfico de red.",
        "bullets": [
          "Aplicación AGPL-3.0; descarga gratuita en la beta abierta, según el desarrollador.",
          "Versiones de escritorio para macOS, Windows y Linux, marcadas como alpha en GitHub.",
          "Última versión etiquetada de la app leída: apps-alpha47, 9 de noviembre de 2025; último commit en main: 23 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Writeopia",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia es un editor de texto y espacio de notas de código abierto cuyas funciones de IA, según el desarrollador, pueden funcionar en local con Ollama u otro ejecutor compatible."
          },
          {
            "type": "plain-terms",
            "text": "Escribes documentos en el editor, los guardas en tu dispositivo o en una carpeta que elijas y pides a un modelo que resuma o etiquete el texto. El desarrollador dice que el modelo funciona en un ejecutor que instalas aparte, así que Writeopia no incluye un modelo propio."
          }
        ],
        "items": [
          "Licencia: AGPL-3.0 para la aplicación; el README dice que el SDK es MIT.",
          "Precio: la sección de planes del desarrollador presenta la beta individual como gratuita; el código fuente también contiene una suscripción de cuenta cuyos planes el desarrollador no publica.",
          "IA: la documentación dice que Writeopia funciona con cualquier ejecutor local con API compatible con Ollama, como Ollama o llmman, y sugiere gemma3:4b como primer modelo.",
          "La generación con IA solo está disponible en las apps de escritorio, según la documentación.",
          "Última versión etiquetada de la app leída: apps-alpha47 (alpha), 9 de noviembre de 2025; último commit en main: 23 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Writeopia",
        "content": [
          "**Descarga Writeopia desde el sitio del desarrollador, desde GitHub Releases o desde Microsoft Store.** La versión de GitHub incluye una imagen de disco de macOS, otra aparte para Mac con Intel, un instalador .msi para Windows y un paquete .deb para Linux; las compilaciones están marcadas como alpha."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[writeopia.io](https://writeopia.io)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "Elemento": "Guía de configuración de IA",
            "Enlace": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "Elemento": "Tienda de Windows",
            "Enlace": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "Elemento": "App web",
            "Enlace": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "La ficha de Microsoft Store se llama Writeopia Documents y muestra el precio Free. Las funciones de IA local necesitan un ejecutor como Ollama, que se instala aparte siguiendo la guía de IA del desarrollador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Writeopia"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Writeopia": "apps-alpha47 (alpha)"
          },
          {
            "Atributo": "Publicada",
            "Writeopia": "9 de noviembre de 2025"
          },
          {
            "Atributo": "Último commit en main",
            "Writeopia": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Writeopia": "AGPL-3.0 (app); MIT (SDK, según el README)"
          },
          {
            "Atributo": "Plataforma",
            "Writeopia": "macOS, Windows, Linux, app web"
          },
          {
            "Atributo": "Precio",
            "Writeopia": "Gratis en la beta abierta, según el desarrollador"
          },
          {
            "Atributo": "Creado con",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "Atributo": "Dirección en la política de privacidad",
            "Writeopia": "Gouda, Países Bajos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "Qué hace Writeopia",
        "content": [
          "**Writeopia es un editor de texto y espacio de notas que guarda los documentos en tu dispositivo y añade comandos de IA.** El README lo describe como un editor de texto moderno que integra IA y da prioridad al uso sin conexión y a la privacidad; los temas del repositorio lo presentan como alternativa a Notion y Confluence.",
          "La documentación cubre la importación y exportación de documentos, la generación de diapositivas a partir de los títulos de un documento y la sincronización de un espacio de trabajo con una carpeta de tu ordenador. Según el sitio web, usa formatos de archivo públicos, así que se puede exportar.",
          "El desarrollador también publica el editor como SDK para programadores de Kotlin con licencia MIT, según el README. Esta reseña cubre la aplicación, no el SDK."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Según el desarrollador, la IA de Writeopia funciona con un ejecutor de modelos local que instalas aparte; la app no incluye ningún modelo.** La documentación nombra Ollama y llmman y dice que Writeopia admite cualquier ejecutor con una API compatible con Ollama."
        ],
        "columns": [
          "Elemento",
          "Según el desarrollador",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Ejecutor local",
            "Según el desarrollador": "Ollama o llmman; cualquier API compatible",
            "Límite": "Se instala y arranca aparte"
          },
          {
            "Elemento": "Primer modelo",
            "Según el desarrollador": "La doc sugiere gemma3:4b para empezar",
            "Límite": "Los modelos grandes exigen más hardware"
          },
          {
            "Elemento": "Comandos de IA",
            "Según el desarrollador": "Resumen, FAQ y etiquetas; prompts sobre la selección",
            "Límite": "Solo apps de escritorio, según la doc"
          },
          {
            "Elemento": "IA en la nube",
            "Según el desarrollador": "No descrita en las páginas del desarrollador",
            "Límite": "Presente en el código fuente"
          },
          {
            "Elemento": "Previsto",
            "Según el desarrollador": "Configuración automática, diapositivas con IA, búsqueda semántica",
            "Límite": "Listado como futuro, sin publicar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La política de privacidad del desarrollador dice que puedes elegir no enviar ninguna información usando el espacio privado y que el uso sin conexión siempre estará disponible.** PromptQuorum leyó la política el 24 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política dice que las apps de Android e iOS envían informes de fallos mediante Google Firebase Crashlytics solo mientras hay un espacio de trabajo conectado seleccionado, y nada desde el espacio privado.",
          "Dice que las apps piden permiso antes de recopilar datos de uso.",
          "La documentación de IA dice que los datos siguen siendo privados y no se envían a servidores externos cuando se usa un ejecutor local.",
          "El código fuente de la app incluye un proveedor de IA en la nube para espacios de trabajo en línea con sesión iniciada, y un comentario del código dice que los móviles y la versión web solo ofrecen ese proveedor. Las páginas del desarrollador no indican dónde se procesan esas peticiones.",
          "La política de privacidad indica una dirección postal en Gouda, Países Bajos; Microsoft Store nombra a Writeopia Labs como editor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia frente a alternativas",
        "content": [
          "Estas herramientas de notas y espacio de trabajo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando"
        ],
        "rows": [
          {
            "Herramienta": "Writeopia",
            "Elígela cuando": "Quieres un editor de código abierto con IA mediante un ejecutor local"
          },
          {
            "Herramienta": "[AppFlowy](/es/power-local-llm/appflowy-review)",
            "Elígela cuando": "Quieres un espacio de documentos y bases de datos más grande con autoalojamiento"
          },
          {
            "Herramienta": "[AFFiNE](/es/power-local-llm/affine-review)",
            "Elígela cuando": "Quieres documentos, pizarras y bases de datos en un espacio local-first"
          },
          {
            "Herramienta": "[QOwnNotes](/es/power-local-llm/qownnotes-review)",
            "Elígela cuando": "Prefieres notas Markdown en texto plano con sincronización Nextcloud"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Writeopia es gratis?",
            "a": "Según la sección de planes del desarrollador, la beta individual es gratuita, y la ficha de Microsoft Store muestra el precio Free. El código fuente también contiene una pantalla de suscripción de cuenta; PromptQuorum no encontró precios de planes publicados, así que consulta el sitio del desarrollador antes de pagar."
          },
          {
            "q": "¿Writeopia ejecuta la IA en local?",
            "a": "Según el desarrollador, sí: se conecta a Ollama u otro ejecutor con API compatible con Ollama en tu ordenador, y la documentación dice que los datos no se envían a servidores externos. El código fuente también contiene un proveedor en la nube para espacios de trabajo en línea, así que comprueba en los ajustes qué proveedor está seleccionado."
          },
          {
            "q": "¿En qué plataformas funciona Writeopia?",
            "a": "El sitio del desarrollador cita Windows, Linux y Mac, y existe una app web en app.writeopia.io. La política de privacidad también menciona apps para Android e iOS; PromptQuorum no verificó sus fichas en las tiendas."
          },
          {
            "q": "¿Writeopia es de código abierto?",
            "a": "La aplicación es AGPL-3.0, según el archivo LICENSE del repositorio. El README dice que el SDK es MIT."
          },
          {
            "q": "¿Writeopia está listo para el uso diario?",
            "a": "Las versiones de la app de escritorio en GitHub se llaman alpha y el sitio habla de una beta abierta, así que espera cambios. PromptQuorum no probó la app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Writeopia encaja con quienes quieren un editor de escritorio de código abierto cuyas funciones de IA, según el desarrollador, funcionan con un ejecutor local como Ollama, y aceptan compilaciones marcadas como alpha.",
          "Las reservas: la IA necesita un ejecutor y un modelo aparte, la generación con IA es solo de escritorio según la documentación, el código fuente incluye además una vía de IA en la nube que las páginas del desarrollador no describen, la última versión etiquetada de escritorio es de noviembre de 2025 y los planes de suscripción no están publicados."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README, licencia y datos del repositorio.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 y sus descargas.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — configuración del ejecutor local.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — qué hacen los comandos de IA.",
          "[Privacy policy](https://writeopia.io/privacy) — datos, informes de fallos y dirección.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — precio y editor.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — proveedores de IA local y en la nube."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-fr.webp",
    "title": "Test de Writeopia : éditeur de notes open source et sa configuration d’IA locale",
    "seoTitle": "Test Writeopia : éditeur open source, AGPL-3.0, IA locale",
    "intro": "Writeopia est un éditeur de texte et un espace de notes open source pour macOS, Windows et Linux. Selon l’éditeur, les documents peuvent rester sur votre appareil et les fonctions d’IA peuvent passer par un lanceur de modèles local comme Ollama. Ce test couvre la configuration de l’IA, les déclarations sur la confidentialité et les limites.",
    "metaDescription": "Writeopia est un éditeur de notes AGPL-3.0 pour macOS, Windows et Linux. Selon l’éditeur, l’IA passe par un lanceur local comme Ollama. Sources vérifiées.",
    "twitterDescription": "Test de Writeopia : éditeur de notes open source dont l’IA peut, selon l’éditeur, tourner en local via Ollama. Sources vérifiées, pas de test pratique.",
    "audience": "Les personnes qui veulent un éditeur open source pour le bureau, qui se soucient de la destination de leurs documents et requêtes d’IA, et qui veulent savoir ce que dit l’éditeur et ce qu’il ne dit pas.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "test writeopia",
      "alternative open source à notion",
      "writeopia ia locale ollama",
      "éditeur de notes hors ligne avec ia",
      "télécharger writeopia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia est un éditeur de texte et un espace de notes open source, avec des versions de bureau pour macOS, Windows et Linux.** L’application est sous AGPL-3.0, et l’éditeur affirme que ses fonctions d’IA fonctionnent hors ligne via un lanceur de modèles local comme Ollama. Ce test repose sur le site, la documentation et le dépôt de l’éditeur, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Writeopia garde-t-il mes documents et l’IA sur ma propre machine ?",
        "answer": "Selon l’éditeur, oui : les documents peuvent être stockés en local et l’IA passe par un lanceur compatible Ollama sur votre ordinateur. Le code source de l’appli contient aussi un fournisseur d’IA cloud pour les espaces de travail en ligne avec compte connecté, que les pages de l’éditeur ne décrivent pas, et PromptQuorum n’a pas inspecté le trafic réseau.",
        "bullets": [
          "Application AGPL-3.0 ; téléchargement gratuit pendant la bêta ouverte, selon l’éditeur.",
          "Versions de bureau pour macOS, Windows et Linux, marquées alpha sur GitHub.",
          "Dernière version étiquetée de l’appli lue : apps-alpha47, 9 novembre 2025 ; dernier commit sur main : 23 décembre 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Writeopia",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia est un éditeur de texte et un espace de notes open source dont les fonctions d’IA peuvent, selon l’éditeur, tourner en local via Ollama ou un autre lanceur compatible."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez des documents dans l’éditeur, vous les gardez sur votre appareil ou dans un dossier de votre choix et vous demandez à un modèle de résumer ou d’étiqueter le texte. L’éditeur indique que le modèle tourne dans un lanceur que vous installez à part ; Writeopia ne fournit donc pas de modèle."
          }
        ],
        "items": [
          "Licence : AGPL-3.0 pour l’application ; le README indique que le SDK est sous MIT.",
          "Prix : la section des offres de l’éditeur présente la bêta individuelle comme gratuite ; le code source contient aussi un abonnement de compte dont l’éditeur ne publie pas les offres.",
          "IA : la documentation indique que Writeopia fonctionne avec tout lanceur local doté d’une API compatible Ollama, comme Ollama ou llmman, et propose gemma3:4b comme premier modèle.",
          "La génération par IA n’est disponible que dans les applis de bureau, selon la documentation.",
          "Dernière version étiquetée de l’appli lue : apps-alpha47 (alpha), 9 novembre 2025 ; dernier commit sur main : 23 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Writeopia",
        "content": [
          "**Téléchargez Writeopia depuis le site de l’éditeur, depuis GitHub Releases ou depuis le Microsoft Store.** La version GitHub propose une image disque macOS, une autre pour les Mac Intel, un installateur .msi pour Windows et un paquet .deb pour Linux ; les builds sont marqués alpha."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[writeopia.io](https://writeopia.io)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "Élément": "Guide de configuration de l’IA",
            "Lien": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "Élément": "Boutique Windows",
            "Lien": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "Élément": "Appli web",
            "Lien": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "La fiche du Microsoft Store s’appelle Writeopia Documents et affiche le prix Free. Les fonctions d’IA locale demandent un lanceur comme Ollama, installé à part d’après le guide d’IA de l’éditeur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Writeopia"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Writeopia": "apps-alpha47 (alpha)"
          },
          {
            "Critère": "Publiée le",
            "Writeopia": "9 novembre 2025"
          },
          {
            "Critère": "Dernier commit sur main",
            "Writeopia": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Writeopia": "AGPL-3.0 (appli) ; MIT (SDK, selon le README)"
          },
          {
            "Critère": "Plateforme",
            "Writeopia": "macOS, Windows, Linux, appli web"
          },
          {
            "Critère": "Prix",
            "Writeopia": "Gratuit en bêta ouverte, selon l’éditeur"
          },
          {
            "Critère": "Conçu avec",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "Critère": "Adresse dans la politique de confidentialité",
            "Writeopia": "Gouda, Pays-Bas"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "Ce que fait Writeopia",
        "content": [
          "**Writeopia est un éditeur de texte et un espace de notes qui garde les documents sur votre appareil et ajoute des commandes d’IA.** Le README le décrit comme un éditeur de texte moderne qui intègre l’IA en privilégiant l’usage hors ligne et la confidentialité ; les sujets du dépôt le présentent comme une alternative à Notion et à Confluence.",
          "La documentation couvre l’import et l’export de documents, la génération de diapositives à partir des titres d’un document et la synchronisation d’un espace de travail avec un dossier de votre ordinateur. Selon le site, il utilise des formats de fichiers publics, donc l’export est possible.",
          "Le projet est aussi publié comme SDK pour les développeurs Kotlin, sous licence MIT selon le README. Ce test porte sur l’application, pas sur le SDK."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Selon l’éditeur, l’IA de Writeopia passe par un lanceur de modèles local que vous installez à part ; l’appli ne fournit aucun modèle.** La documentation cite Ollama et llmman et indique que Writeopia prend en charge tout lanceur exposant une API compatible Ollama."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Lanceur local",
            "Selon l’éditeur": "Ollama ou llmman ; toute API compatible",
            "Limite": "À installer et lancer à part"
          },
          {
            "Élément": "Premier modèle",
            "Selon l’éditeur": "La doc propose gemma3:4b pour débuter",
            "Limite": "Les gros modèles demandent plus de matériel"
          },
          {
            "Élément": "Commandes d’IA",
            "Selon l’éditeur": "Résumé, FAQ, étiquettes ; prompts sur la sélection",
            "Limite": "Applis de bureau seulement, selon la doc"
          },
          {
            "Élément": "IA cloud",
            "Selon l’éditeur": "Non décrite sur les pages de l’éditeur",
            "Limite": "Présente dans le code source"
          },
          {
            "Élément": "Prévu",
            "Selon l’éditeur": "Configuration auto, diapos par IA, recherche sémantique",
            "Limite": "Listé comme futur, non publié"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La politique de confidentialité de l’éditeur indique que l’espace privé permet de n’envoyer aucune information et que l’usage hors ligne sera toujours pris en charge.** PromptQuorum a lu la politique le 24 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique indique que les applis Android et iOS envoient des rapports de plantage via Google Firebase Crashlytics uniquement tant qu’un espace de travail connecté est sélectionné, et rien depuis l’espace privé.",
          "Elle indique que les applis demandent l’autorisation avant de collecter des données d’usage.",
          "La documentation de l’IA indique que les données restent privées et ne sont pas envoyées à des serveurs externes quand un lanceur local est utilisé.",
          "Le code source de l’appli contient un fournisseur d’IA cloud pour les espaces de travail en ligne avec compte connecté, et un commentaire du code indique que les téléphones et la version web n’offrent que ce fournisseur. Les pages de l’éditeur ne disent pas où ces requêtes sont traitées.",
          "La politique de confidentialité indique une adresse postale à Gouda, aux Pays-Bas ; le Microsoft Store nomme Writeopia Labs comme éditeur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia face aux alternatives",
        "content": [
          "Ces outils de notes et d’espace de travail figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si"
        ],
        "rows": [
          {
            "Outil": "Writeopia",
            "À choisir si": "Vous voulez un éditeur open source avec une IA via un lanceur local"
          },
          {
            "Outil": "[AppFlowy](/fr/power-local-llm/appflowy-review)",
            "À choisir si": "Vous voulez un espace de documents et de bases de données plus vaste, avec auto-hébergement"
          },
          {
            "Outil": "[AFFiNE](/fr/power-local-llm/affine-review)",
            "À choisir si": "Vous voulez documents, tableaux blancs et bases de données dans un espace local-first"
          },
          {
            "Outil": "[QOwnNotes](/fr/power-local-llm/qownnotes-review)",
            "À choisir si": "Vous préférez des notes Markdown en texte brut avec synchronisation Nextcloud"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Writeopia est-il gratuit ?",
            "a": "Selon la section des offres de l’éditeur, la bêta individuelle est gratuite, et la fiche du Microsoft Store affiche le prix Free. Le code source contient aussi un écran d’abonnement de compte ; PromptQuorum n’a trouvé aucun prix d’offre publié, donc consultez le site de l’éditeur avant de payer."
          },
          {
            "q": "Writeopia exécute-t-il l’IA en local ?",
            "a": "Selon l’éditeur, oui : l’appli se connecte à Ollama ou à un autre lanceur avec API compatible Ollama sur votre ordinateur, et la documentation indique que les données ne sont pas envoyées à des serveurs externes. Le code source contient aussi un fournisseur cloud pour les espaces de travail en ligne ; vérifiez donc dans les réglages quel fournisseur est sélectionné."
          },
          {
            "q": "Sur quelles plateformes Writeopia fonctionne-t-il ?",
            "a": "Le site de l’éditeur cite Windows, Linux et Mac, et une appli web existe sur app.writeopia.io. La politique de confidentialité mentionne aussi des applis Android et iOS ; PromptQuorum n’a pas vérifié leurs fiches de boutique."
          },
          {
            "q": "Writeopia est-il open source ?",
            "a": "L’application est sous AGPL-3.0, selon le fichier LICENSE du dépôt. Le README indique que le SDK est sous MIT."
          },
          {
            "q": "Writeopia est-il prêt pour un usage quotidien ?",
            "a": "Les versions GitHub de l’appli de bureau sont nommées alpha et le site parle de bêta ouverte ; attendez-vous donc à des changements. PromptQuorum n’a pas testé l’appli."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Writeopia convient à ceux qui veulent un éditeur de bureau open source dont les fonctions d’IA passent, selon l’éditeur, par un lanceur local comme Ollama, et qui acceptent des builds marqués alpha.",
          "Les réserves : l’IA demande un lanceur et un modèle à part, la génération par IA est réservée au bureau selon la documentation, le code source contient en plus une voie d’IA cloud que les pages de l’éditeur ne décrivent pas, la dernière version de bureau étiquetée date de novembre 2025 et les offres d’abonnement ne sont pas publiées."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README, licence et données du dépôt.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 et ses téléchargements.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — configuration du lanceur local.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — ce que font les commandes d’IA.",
          "[Privacy policy](https://writeopia.io/privacy) — données, rapports de plantage et adresse.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — prix et éditeur.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — fournisseurs d’IA locale et cloud."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-ja.webp",
    "title": "Writeopia レビュー：オープンソースのノートエディタとローカルAIの設定",
    "seoTitle": "Writeopia レビュー：OSSノート＋ローカルAI",
    "intro": "Writeopia は macOS・Windows・Linux 向けのオープンソースのテキストエディタ兼ノート環境です。開発元によると、文書は端末内に置いたまま、AI 機能は Ollama などのローカルモデルランナー経由で動かせます。このレビューでは AI の設定、プライバシーに関する記述、制約を取り上げます。",
    "metaDescription": "Writeopia は macOS・Windows・Linux 向けの AGPL-3.0 ノートエディタ。開発元によると AI は Ollama などのローカルランナー経由で動作します。出典確認済み。",
    "twitterDescription": "Writeopia レビュー：開発元によると、AI を Ollama 経由でローカル実行できるオープンソースのノートエディタ。出典は確認済み、実機検証は未実施です。",
    "audience": "デスクトップ向けのオープンソースエディタを探していて、文書や AI へのリクエストの行き先を気にし、開発元が何を述べ、何を述べていないかを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "writeopia レビュー",
      "notion 代替 オープンソース",
      "writeopia ローカルAI ollama",
      "オフライン ノート AI エディタ",
      "writeopia ダウンロード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia は、macOS・Windows・Linux 向けのデスクトップビルドを備えたオープンソースのテキストエディタ兼ノート環境です。**アプリは AGPL-3.0 で、開発元は AI 機能が Ollama などのローカルモデルランナー経由でオフラインで動くと述べています。このレビューは開発元のサイト、ドキュメント、リポジトリに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Writeopia は文書と AI を自分のマシン内にとどめますか？",
        "answer": "開発元によると、はい。文書はローカルに保存でき、AI は自分のコンピューター上の Ollama 互換ランナー経由で動きます。ただしアプリのソースコードには、サインイン済みのオンラインワークスペース向けのクラウド AI プロバイダも含まれており、開発元のページでは説明されていません。PromptQuorum はネットワーク通信を検査していません。",
        "bullets": [
          "アプリは AGPL-3.0。開発元によると、オープンベータ中はダウンロード無料。",
          "macOS・Windows・Linux 向けデスクトップビルド。GitHub ではアルファ表記。",
          "確認した最新のタグ付きアプリリリース：apps-alpha47（2025年11月9日）。main の最新コミット：2026年12月23日。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Writeopia の入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia は、開発元によれば AI 機能を Ollama などの互換ランナー経由でローカル実行できる、オープンソースのテキストエディタ兼ノート環境です。"
          },
          {
            "type": "plain-terms",
            "text": "エディタで文書を書き、端末内または選んだフォルダに保存し、モデルに要約やタグ付けを頼みます。開発元によると、モデルは別途インストールするランナー上で動くため、Writeopia 自体にモデルは同梱されていません。"
          }
        ],
        "items": [
          "ライセンス：アプリは AGPL-3.0。README によると SDK は MIT。",
          "料金：開発元のプラン欄では個人向けベータは無料。ソースコードにはアカウントのサブスクリプション機能もあるが、開発元はそのプランを公開していない。",
          "AI：ドキュメントによると、Ollama や llmman など Ollama 互換 API を持つローカルランナーならどれでも使え、最初のモデルとして gemma3:4b を勧めている。",
          "ドキュメントによると、AI による生成はデスクトップアプリのみで使える。",
          "確認した最新のタグ付きアプリリリース：apps-alpha47（アルファ、2025年11月9日）。main の最新コミット：2026年12月23日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Writeopia を入手する",
        "content": [
          "**Writeopia は開発元のサイト、GitHub Releases、Microsoft Store から入手できます。**GitHub のリリースには、macOS ディスクイメージと Intel Mac 向けの別のディスクイメージ、Windows 用 .msi インストーラー、Linux 用 .deb パッケージが含まれます。ビルドはアルファ表記です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[writeopia.io](https://writeopia.io)"
          },
          {
            "項目": "リリース",
            "リンク": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "項目": "AI 設定ガイド",
            "リンク": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "項目": "Windows ストア",
            "リンク": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "項目": "Web アプリ",
            "リンク": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "Microsoft Store の掲載名は Writeopia Documents で、価格は Free と表示されています。ローカル AI 機能には Ollama などのランナーが必要で、開発元の AI 設定ガイドに沿って別途インストールします。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Writeopia"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Writeopia": "apps-alpha47（アルファ）"
          },
          {
            "項目": "公開日",
            "Writeopia": "2025年11月9日"
          },
          {
            "項目": "mainの最終コミット",
            "Writeopia": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "Writeopia": "AGPL-3.0（アプリ）、MIT（SDK、README）"
          },
          {
            "項目": "対応環境",
            "Writeopia": "macOS、Windows、Linux、Web アプリ"
          },
          {
            "項目": "料金",
            "Writeopia": "開発元によるとオープンベータ中は無料"
          },
          {
            "項目": "開発基盤",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "項目": "プライバシーポリシーの住所",
            "Writeopia": "オランダ、ハウダ"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "Writeopia でできること",
        "content": [
          "**Writeopia は、文書を端末内に保存し、AI コマンドを加えたテキストエディタ兼ノート環境です。**README は、オフライン利用とプライバシーを重視しつつ AI を組み込んだ最新のテキストエディタと説明しており、リポジトリのトピックでは Notion や Confluence の代替として挙げられています。",
          "ドキュメントでは、文書のインポートとエクスポート、文書の見出しからのスライド生成、ワークスペースとパソコン上のフォルダとの同期が説明されています。サイトによると公開形式のファイルを使うため、エクスポートが可能です。",
          "README によると、開発元は Kotlin 開発者向けの SDK としてもこのエディタを MIT ライセンスで公開しています。このレビューが扱うのはアプリで、SDK は対象外です。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**開発元によると、Writeopia の AI は別途インストールするローカルモデルランナー経由で動き、アプリ自体にモデルは含まれません。**ドキュメントは Ollama と llmman を挙げ、Ollama 互換 API を提供するランナーならどれでも使えるとしています。"
        ],
        "columns": [
          "項目",
          "開発元の説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "ローカルランナー",
            "開発元の説明": "Ollama か llmman。Ollama 互換 API なら可",
            "制約": "別途インストールして起動"
          },
          {
            "項目": "最初のモデル",
            "開発元の説明": "docs は gemma3:4b から始めることを提案",
            "制約": "大きいモデルほどハード要件が高い"
          },
          {
            "項目": "AI コマンド",
            "開発元の説明": "要約・FAQ・タグ。選択範囲へのプロンプト",
            "制約": "docs ではデスクトップアプリのみ"
          },
          {
            "項目": "クラウド AI",
            "開発元の説明": "開発元のページに説明なし",
            "制約": "ソースコードには存在"
          },
          {
            "項目": "予定",
            "開発元の説明": "自動設定、AI スライド、セマンティック検索",
            "制約": "今後の予定として記載、未公開"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**開発元のプライバシーポリシーは、プライベートスペースを使えば情報を一切送信しない選択ができ、オフライン利用は今後も常にサポートされると述べています。**PromptQuorum は2026年12月24日にポリシーを読みましたが、ネットワーク通信は検査していません。"
        ],
        "items": [
          "ポリシーによると、Android・iOS アプリは接続済みワークスペースを選択している間だけ Google Firebase Crashlytics 経由でクラッシュレポートを送信し、プライベートスペースからは何も送信しません。",
          "利用データを収集する前に、アプリが許可を求めるとしています。",
          "AI のドキュメントによると、ローカルランナーを使う場合、データは非公開のままで外部サーバーには送られません。",
          "アプリのソースコードには、サインイン済みのオンラインワークスペース向けのクラウド AI プロバイダが含まれ、コードのコメントでは、スマートフォンと Web 版にはこのプロバイダしかないとされています。開発元のページには、そのリクエストがどこで処理されるかの記載がありません。",
          "プライバシーポリシーにはオランダ、ハウダの住所が記載されており、Microsoft Store の発行元は Writeopia Labs です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia と他のツールの比較",
        "content": [
          "次のノート・ワークスペースツールもディレクトリに載っています。"
        ],
        "columns": [
          "ツール",
          "こんなときに"
        ],
        "rows": [
          {
            "ツール": "Writeopia",
            "こんなときに": "ローカルランナー経由の AI を備えたオープンソースエディタが欲しい"
          },
          {
            "ツール": "[AppFlowy](/ja/power-local-llm/appflowy-review)",
            "こんなときに": "セルフホストできる、より大きな文書・データベース環境が欲しい"
          },
          {
            "ツール": "[AFFiNE](/ja/power-local-llm/affine-review)",
            "こんなときに": "文書・ホワイトボード・データベースをローカルファーストで使いたい"
          },
          {
            "ツール": "[QOwnNotes](/ja/power-local-llm/qownnotes-review)",
            "こんなときに": "Nextcloud 同期付きのプレーンテキスト Markdown ノートが好み"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Writeopia は無料ですか？",
            "a": "開発元のプラン欄では個人向けベータは無料とされ、Microsoft Store の掲載でも価格は Free です。ソースコードにはアカウントのサブスクリプション画面もありますが、PromptQuorum は公開されたプラン価格を確認できませんでした。支払う前に開発元のサイトを確認してください。"
          },
          {
            "q": "Writeopia は AI をローカルで実行しますか？",
            "a": "開発元によると、はい。自分のコンピューター上の Ollama や、Ollama 互換 API を持つ別のランナーに接続し、ドキュメントではデータが外部サーバーに送られないとされています。ソースコードにはオンラインワークスペース向けのクラウドプロバイダも含まれるため、設定でどのプロバイダが選ばれているか確認してください。"
          },
          {
            "q": "Writeopia はどのプラットフォームで動きますか？",
            "a": "開発元のサイトは Windows、Linux、Mac を挙げており、app.writeopia.io に Web アプリがあります。プライバシーポリシーには Android・iOS アプリへの言及もありますが、PromptQuorum はストアの掲載を確認していません。"
          },
          {
            "q": "Writeopia はオープンソースですか？",
            "a": "リポジトリの LICENSE ファイルによると、アプリは AGPL-3.0 です。README によると SDK は MIT です。"
          },
          {
            "q": "Writeopia は日常使いできますか？",
            "a": "デスクトップアプリの GitHub リリースはアルファ表記で、サイトもオープンベータと説明しているため、変更が入る前提で考えてください。PromptQuorum はアプリを試していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Writeopia は、開発元によれば AI 機能が Ollama などのローカルランナー経由で動くオープンソースのデスクトップエディタを求め、アルファ表記のビルドを受け入れられる方に向いています。",
          "留意点：AI には別途ランナーとモデルが必要で、ドキュメントによると AI 生成はデスクトップのみです。ソースコードには開発元のページが説明しないクラウド AI の経路もあり、最新のタグ付きデスクトップリリースは2025年11月のもので、サブスクリプションのプランは公開されていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README、ライセンス、リポジトリ情報。",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 とダウンロード。",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — ローカルランナーの設定。",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — AI コマンドの内容。",
          "[Privacy policy](https://writeopia.io/privacy) — データ、クラッシュレポート、住所。",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — 価格と発行元。",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — ローカル AI とクラウド AI のプロバイダ。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-zh.webp",
    "title": "Writeopia 评测：开源笔记编辑器及其本地 AI 设置",
    "seoTitle": "Writeopia 评测：开源编辑器与本地 AI",
    "intro": "Writeopia 是面向 macOS、Windows 和 Linux 的开源文本编辑器与笔记工作区。据开发者介绍，文档可以保存在你的设备上，AI 功能可通过 Ollama 等本地模型运行器使用。本评测涵盖 AI 设置、隐私说明与限制。",
    "metaDescription": "Writeopia 是面向 macOS、Windows 和 Linux 的 AGPL-3.0 笔记编辑器。据开发者介绍，其 AI 通过 Ollama 等本地运行器工作。来源已核对。",
    "twitterDescription": "Writeopia 评测：开源笔记编辑器，据开发者介绍，其 AI 可通过 Ollama 在本地运行。来源已核对，未做实际上手测试。",
    "audience": "想要桌面端开源编辑器、关心文档和 AI 请求流向何处，并想了解开发者说了什么、没说什么的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "writeopia 评测",
      "开源 notion 替代",
      "writeopia 本地 ai ollama",
      "离线 ai 笔记编辑器",
      "writeopia 下载"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia 是开源文本编辑器与笔记工作区，提供 macOS、Windows 和 Linux 桌面版本。**应用采用 AGPL-3.0，开发者表示其 AI 功能可通过 Ollama 等本地模型运行器离线使用。本评测基于开发者的网站、文档和代码仓库，没有进行实际上手测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Writeopia 会把文档和 AI 都保留在我自己的电脑上吗？",
        "answer": "据开发者介绍，是的：文档可以本地保存，AI 通过你电脑上兼容 Ollama 的运行器工作。不过应用的源代码中还包含面向已登录在线工作区的云端 AI 提供方，开发者的页面没有说明这一点，PromptQuorum 也没有检查网络流量。",
        "bullets": [
          "应用采用 AGPL-3.0；据开发者介绍，开放测试期间可免费下载。",
          "提供 macOS、Windows 和 Linux 桌面版本，在 GitHub 上标注为 alpha。",
          "已查阅的最新带标签应用版本：apps-alpha47，2025年11月9日；main 最新提交：2026年12月23日。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Writeopia",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia 是开源文本编辑器与笔记工作区，据开发者介绍，其 AI 功能可通过 Ollama 或其他兼容运行器在本地运行。"
          },
          {
            "type": "plain-terms",
            "text": "你在编辑器中写文档，把它们保存在设备上或自选文件夹中，并让模型对文本做摘要或打标签。开发者表示模型运行在你另行安装的运行器中，因此 Writeopia 本身不附带模型。"
          }
        ],
        "items": [
          "许可：应用为 AGPL-3.0；README 称 SDK 为 MIT。",
          "价格：开发者的套餐栏目把个人版测试列为免费；源代码中还有账户订阅功能，但开发者未公布其套餐。",
          "AI：文档称 Writeopia 可配合任何带兼容 Ollama API 的本地运行器使用，如 Ollama 或 llmman，并建议先用 gemma3:4b。",
          "据文档，AI 生成仅在桌面应用中可用。",
          "已查阅的最新带标签应用版本：apps-alpha47（alpha），2025年11月9日；main 最新提交：2026年12月23日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Writeopia",
        "content": [
          "**可从开发者网站、GitHub Releases 或 Microsoft Store 下载 Writeopia。**GitHub 发布版包含macOS 磁盘映像和另一个面向 Intel Mac 的磁盘映像、Windows .msi 安装程序和 Linux .deb 包；这些构建标注为 alpha。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[writeopia.io](https://writeopia.io)"
          },
          {
            "项目": "发布版本",
            "链接": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "项目": "AI 设置指南",
            "链接": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "项目": "Windows 商店",
            "链接": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "项目": "网页应用",
            "链接": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "Microsoft Store 的条目名为 Writeopia Documents，价格显示为 Free。本地 AI 功能需要 Ollama 之类的运行器，须按开发者的 AI 设置指南另行安装。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Writeopia"
        ],
        "rows": [
          {
            "项目": "版本",
            "Writeopia": "apps-alpha47（alpha）"
          },
          {
            "项目": "发布日期",
            "Writeopia": "2025年11月9日"
          },
          {
            "项目": "main 最近提交",
            "Writeopia": "2026年12月23日"
          },
          {
            "项目": "许可",
            "Writeopia": "AGPL-3.0（应用）；MIT（SDK，据 README）"
          },
          {
            "项目": "平台",
            "Writeopia": "macOS、Windows、Linux、网页应用"
          },
          {
            "项目": "价格",
            "Writeopia": "据开发者称，开放测试期间免费"
          },
          {
            "项目": "技术栈",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "项目": "隐私政策中的地址",
            "Writeopia": "荷兰豪达"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "Writeopia 能做什么",
        "content": [
          "**Writeopia 是把文档保存在设备上并提供 AI 命令的文本编辑器与笔记工作区。**README 称它是一款重视离线使用和隐私、并集成 AI 的现代文本编辑器；仓库主题把它列为 Notion 和 Confluence 的替代品。",
          "文档涵盖文档的导入与导出、根据文档标题生成幻灯片，以及把工作区与电脑上的文件夹同步。网站称其使用公开文件格式，因此可以导出。",
          "据 README，开发者还把该编辑器作为面向 Kotlin 开发者的 SDK 以 MIT 许可发布。本评测针对应用，不含 SDK。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**据开发者介绍，Writeopia 的 AI 通过你另行安装的本地模型运行器工作；应用本身不附带模型。**文档提到 Ollama 和 llmman，并称 Writeopia 支持任何提供兼容 Ollama API 的运行器。"
        ],
        "columns": [
          "项目",
          "开发者的说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "本地运行器",
            "开发者的说明": "Ollama 或 llmman；任何兼容 API",
            "限制": "需另行安装并启动"
          },
          {
            "项目": "首个模型",
            "开发者的说明": "文档建议从 gemma3:4b 开始",
            "限制": "更大的模型需要更多硬件"
          },
          {
            "项目": "AI 命令",
            "开发者的说明": "摘要、FAQ、标签；对所选文本提问",
            "限制": "据文档仅限桌面应用"
          },
          {
            "项目": "云端 AI",
            "开发者的说明": "开发者页面未说明",
            "限制": "源代码中存在"
          },
          {
            "项目": "计划中",
            "开发者的说明": "自动配置、AI 幻灯片、语义搜索",
            "限制": "列为未来功能，尚未发布"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**开发者的隐私政策称，使用私有空间即可选择不发送任何信息，并且应用将始终支持完全离线使用。**PromptQuorum 于2026年12月24日阅读了该政策，没有检查网络流量。"
        ],
        "items": [
          "政策称，Android 和 iOS 应用仅在选中已连接的工作区时，才通过 Google Firebase Crashlytics 发送崩溃报告，私有空间不发送任何内容。",
          "政策称，应用在收集使用数据前会征求许可。",
          "AI 文档称，使用本地运行器时，数据保持私密，不会发送到外部服务器。",
          "应用源代码包含面向已登录在线工作区的云端 AI 提供方，代码注释称手机和网页版只提供这一种。开发者页面没有说明这些请求在哪里处理。",
          "隐私政策列出了荷兰豪达的邮寄地址；Microsoft Store 显示发布者为 Writeopia Labs。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia 与其他工具对比",
        "content": [
          "以下笔记与工作区工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况"
        ],
        "rows": [
          {
            "工具": "Writeopia",
            "适合选它的情况": "想要通过本地运行器使用 AI 的开源编辑器"
          },
          {
            "工具": "[AppFlowy](/zh/power-local-llm/appflowy-review)",
            "适合选它的情况": "想要可自托管、规模更大的文档与数据库工作区"
          },
          {
            "工具": "[AFFiNE](/zh/power-local-llm/affine-review)",
            "适合选它的情况": "想在本地优先的工作区中使用文档、白板和数据库"
          },
          {
            "工具": "[QOwnNotes](/zh/power-local-llm/qownnotes-review)",
            "适合选它的情况": "偏好带 Nextcloud 同步的纯文本 Markdown 笔记"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Writeopia 免费吗？",
            "a": "据开发者的套餐栏目，个人版测试免费，Microsoft Store 条目的价格也显示为 Free。源代码中还有账户订阅界面；PromptQuorum 没有找到公开的套餐价格，付款前请先查看开发者网站。"
          },
          {
            "q": "Writeopia 会在本地运行 AI 吗？",
            "a": "据开发者介绍，会：它连接你电脑上的 Ollama 或其他兼容 Ollama API 的运行器，文档称数据不会发送到外部服务器。源代码中还包含面向在线工作区的云端提供方，因此请在设置中确认所选的提供方。"
          },
          {
            "q": "Writeopia 支持哪些平台？",
            "a": "开发者网站列出 Windows、Linux 和 Mac，另在 app.writeopia.io 提供网页应用。隐私政策还提到 Android 和 iOS 应用；PromptQuorum 没有核实它们的商店页面。"
          },
          {
            "q": "Writeopia 是开源的吗？",
            "a": "据仓库中的 LICENSE 文件，应用采用 AGPL-3.0。README 称 SDK 为 MIT。"
          },
          {
            "q": "Writeopia 可以日常使用吗？",
            "a": "桌面应用在 GitHub 上的发布版标注为 alpha，网站称其为开放测试，因此请预期会有变动。PromptQuorum 没有测试该应用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Writeopia 适合想要桌面端开源编辑器、且认可其 AI 功能据开发者介绍通过 Ollama 等本地运行器工作、并能接受 alpha 标注版本的用户。",
          "需要留意：AI 需要另行安装运行器和模型；据文档，AI 生成仅限桌面；源代码中还有开发者页面未说明的云端 AI 路径；最新的带标签桌面版本发布于2025年11月；订阅套餐未公布。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README、许可与仓库数据。",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 及其下载。",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — 本地运行器设置。",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — AI 命令的作用。",
          "[Privacy policy](https://writeopia.io/privacy) — 数据、崩溃报告与地址。",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — 价格与发布者。",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — 本地与云端 AI 提供方。"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-pt.webp",
    "title": "Análise do Writeopia: editor de notas de código aberto e sua IA local",
    "seoTitle": "Análise do Writeopia: editor aberto, AGPL-3.0, IA local",
    "intro": "O Writeopia é um editor de texto e espaço de notas de código aberto para macOS, Windows e Linux. Segundo o desenvolvedor, os documentos podem ficar no seu dispositivo e os recursos de IA podem funcionar com um executor de modelos local, como o Ollama. Esta análise cobre a configuração da IA, as declarações de privacidade e os limites.",
    "metaDescription": "O Writeopia é um editor de notas AGPL-3.0 para macOS, Windows e Linux. Segundo o desenvolvedor, a IA usa um executor local como o Ollama. Fontes checadas.",
    "twitterDescription": "Análise do Writeopia: editor de notas de código aberto cuja IA, segundo o desenvolvedor, pode rodar localmente com o Ollama. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que querem um editor de código aberto para desktop, que se importam com o destino dos documentos e das requisições de IA e querem saber o que o desenvolvedor diz e o que não diz.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "análise writeopia",
      "alternativa open source ao notion",
      "writeopia ia local ollama",
      "editor de notas offline com ia",
      "baixar writeopia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Writeopia é um editor de texto e espaço de notas de código aberto, com versões desktop para macOS, Windows e Linux.** O aplicativo é AGPL-3.0, e o desenvolvedor afirma que os recursos de IA funcionam offline com um executor de modelos local, como o Ollama. Esta análise se baseia no site, na documentação e no repositório do desenvolvedor, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Writeopia mantém meus documentos e a IA no meu próprio computador?",
        "answer": "Segundo o desenvolvedor, sim: os documentos podem ser salvos localmente e a IA roda por um executor compatível com o Ollama no seu computador. O código-fonte do app também inclui um provedor de IA na nuvem para espaços de trabalho online com login, que as páginas do desenvolvedor não descrevem, e o PromptQuorum não inspecionou o tráfego de rede.",
        "bullets": [
          "Aplicativo AGPL-3.0; download gratuito no beta aberto, segundo o desenvolvedor.",
          "Versões desktop para macOS, Windows e Linux, marcadas como alpha no GitHub.",
          "Última versão etiquetada do app lida: apps-alpha47, 9 de novembro de 2025; último commit na main: 23 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Writeopia",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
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
            "text": "O Writeopia é um editor de texto e espaço de notas de código aberto cujos recursos de IA, segundo o desenvolvedor, podem rodar localmente com o Ollama ou outro executor compatível."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve documentos no editor, guarda-os no dispositivo ou em uma pasta à sua escolha e pede a um modelo que resuma ou etiquete o texto. O desenvolvedor diz que o modelo roda em um executor instalado à parte, então o Writeopia não traz um modelo próprio."
          }
        ],
        "items": [
          "Licença: AGPL-3.0 para o aplicativo; o README diz que o SDK é MIT.",
          "Preço: a seção de planos do desenvolvedor lista o beta individual como gratuito; o código-fonte também contém uma assinatura de conta cujos planos o desenvolvedor não publica.",
          "IA: a documentação diz que o Writeopia funciona com qualquer executor local com API compatível com o Ollama, como o Ollama ou o llmman, e sugere o gemma3:4b como primeiro modelo.",
          "A geração com IA só está disponível nos apps desktop, segundo a documentação.",
          "Última versão etiquetada do app lida: apps-alpha47 (alpha), 9 de novembro de 2025; último commit na main: 23 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Writeopia",
        "content": [
          "**Baixe o Writeopia no site do desenvolvedor, no GitHub Releases ou na Microsoft Store.** A versão do GitHub inclui uma imagem de disco do macOS, outra à parte para Macs Intel, um instalador .msi para Windows e um pacote .deb para Linux; os builds são marcados como alpha."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[writeopia.io](https://writeopia.io)"
          },
          {
            "Item": "Versões",
            "Link": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "Item": "Guia de configuração da IA",
            "Link": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "Item": "Loja do Windows",
            "Link": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "Item": "App web",
            "Link": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "A página da Microsoft Store se chama Writeopia Documents e mostra o preço Free. Os recursos de IA local precisam de um executor como o Ollama, instalado à parte conforme o guia de IA do desenvolvedor."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Writeopia"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Writeopia": "apps-alpha47 (alpha)"
          },
          {
            "Atributo": "Publicada em",
            "Writeopia": "9 de novembro de 2025"
          },
          {
            "Atributo": "Último commit na main",
            "Writeopia": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Writeopia": "AGPL-3.0 (app); MIT (SDK, segundo o README)"
          },
          {
            "Atributo": "Plataforma",
            "Writeopia": "macOS, Windows, Linux, app web"
          },
          {
            "Atributo": "Preço",
            "Writeopia": "Grátis no beta aberto, segundo o desenvolvedor"
          },
          {
            "Atributo": "Feito com",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "Atributo": "Endereço na política de privacidade",
            "Writeopia": "Gouda, Países Baixos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "O que o Writeopia faz",
        "content": [
          "**O Writeopia é um editor de texto e espaço de notas que guarda os documentos no seu dispositivo e acrescenta comandos de IA.** O README o descreve como um editor de texto moderno que integra IA priorizando o uso offline e a privacidade; os tópicos do repositório o apresentam como alternativa ao Notion e ao Confluence.",
          "A documentação cobre a importação e a exportação de documentos, a geração de slides a partir dos títulos de um documento e a sincronização de um espaço de trabalho com uma pasta do computador. Segundo o site, ele usa formatos de arquivo públicos, então é possível exportar.",
          "O desenvolvedor também publica o editor como SDK para desenvolvedores Kotlin sob a licença MIT, segundo o README. Esta análise cobre o aplicativo, não o SDK."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**Segundo o desenvolvedor, a IA do Writeopia roda por um executor de modelos local instalado à parte; o app não traz nenhum modelo.** A documentação cita o Ollama e o llmman e diz que o Writeopia aceita qualquer executor com API compatível com o Ollama."
        ],
        "columns": [
          "Item",
          "Segundo o desenvolvedor",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Executor local",
            "Segundo o desenvolvedor": "Ollama ou llmman; qualquer API compatível",
            "Limite": "Instalar e iniciar à parte"
          },
          {
            "Item": "Primeiro modelo",
            "Segundo o desenvolvedor": "A doc sugere o gemma3:4b para começar",
            "Limite": "Modelos maiores exigem mais hardware"
          },
          {
            "Item": "Comandos de IA",
            "Segundo o desenvolvedor": "Resumo, FAQ e tags; prompts sobre a seleção",
            "Limite": "Só apps desktop, segundo a doc"
          },
          {
            "Item": "IA na nuvem",
            "Segundo o desenvolvedor": "Não descrita nas páginas do desenvolvedor",
            "Limite": "Presente no código-fonte"
          },
          {
            "Item": "Planejado",
            "Segundo o desenvolvedor": "Configuração automática, slides com IA, busca semântica",
            "Limite": "Listado como futuro, não lançado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A política de privacidade do desenvolvedor diz que você pode optar por não enviar nenhuma informação usando o espaço privado e que o uso offline sempre será suportado.** O PromptQuorum leu a política em 24 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política diz que os apps Android e iOS enviam relatórios de falhas pelo Google Firebase Crashlytics apenas enquanto um espaço de trabalho conectado está selecionado, e nada a partir do espaço privado.",
          "Ela diz que os apps pedem permissão antes de coletar dados de uso.",
          "A documentação de IA diz que os dados permanecem privados e não são enviados a servidores externos quando se usa um executor local.",
          "O código-fonte do app inclui um provedor de IA na nuvem para espaços de trabalho online com login, e um comentário no código diz que celulares e a versão web oferecem apenas esse provedor. As páginas do desenvolvedor não dizem onde essas requisições são processadas.",
          "A política de privacidade traz um endereço postal em Gouda, Países Baixos; a Microsoft Store indica a Writeopia Labs como publicadora."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia x alternativas",
        "content": [
          "Estas ferramentas de notas e espaço de trabalho também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando"
        ],
        "rows": [
          {
            "Ferramenta": "Writeopia",
            "Escolha quando": "Você quer um editor de código aberto com IA por um executor local"
          },
          {
            "Ferramenta": "[AppFlowy](/pt/power-local-llm/appflowy-review)",
            "Escolha quando": "Você quer um espaço maior de documentos e bancos de dados com autohospedagem"
          },
          {
            "Ferramenta": "[AFFiNE](/pt/power-local-llm/affine-review)",
            "Escolha quando": "Você quer documentos, quadros brancos e bancos de dados em um espaço local-first"
          },
          {
            "Ferramenta": "[QOwnNotes](/pt/power-local-llm/qownnotes-review)",
            "Escolha quando": "Você prefere notas Markdown em texto simples com sincronização Nextcloud"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Writeopia é gratuito?",
            "a": "Segundo a seção de planos do desenvolvedor, o beta individual é gratuito, e a página da Microsoft Store mostra o preço Free. O código-fonte também contém uma tela de assinatura de conta; o PromptQuorum não encontrou preços de planos publicados, então confira o site do desenvolvedor antes de pagar."
          },
          {
            "q": "O Writeopia executa a IA localmente?",
            "a": "Segundo o desenvolvedor, sim: ele se conecta ao Ollama ou a outro executor com API compatível com o Ollama no seu computador, e a documentação diz que os dados não são enviados a servidores externos. O código-fonte também contém um provedor na nuvem para espaços de trabalho online, então confira nas configurações qual provedor está selecionado."
          },
          {
            "q": "Em quais plataformas o Writeopia roda?",
            "a": "O site do desenvolvedor cita Windows, Linux e Mac, e existe um app web em app.writeopia.io. A política de privacidade também menciona apps Android e iOS; o PromptQuorum não verificou as páginas deles nas lojas."
          },
          {
            "q": "O Writeopia é de código aberto?",
            "a": "O aplicativo é AGPL-3.0, segundo o arquivo LICENSE do repositório. O README diz que o SDK é MIT."
          },
          {
            "q": "O Writeopia está pronto para o uso diário?",
            "a": "As versões do app desktop no GitHub se chamam alpha e o site fala em beta aberto, então espere mudanças. O PromptQuorum não testou o app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Writeopia serve a quem quer um editor desktop de código aberto cujos recursos de IA, segundo o desenvolvedor, rodam por um executor local como o Ollama, e aceita builds marcados como alpha.",
          "As ressalvas: a IA precisa de um executor e de um modelo à parte, a geração com IA é só desktop segundo a documentação, o código-fonte inclui ainda um caminho de IA na nuvem que as páginas do desenvolvedor não descrevem, a última versão desktop etiquetada é de novembro de 2025 e os planos de assinatura não são publicados."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README, licença e dados do repositório.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 e seus downloads.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — configuração do executor local.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — o que os comandos de IA fazem.",
          "[Privacy policy](https://writeopia.io/privacy) — dados, relatórios de falhas e endereço.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — preço e publicadora.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — provedores de IA local e na nuvem."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-ar.webp",
    "title": "مراجعة Writeopia: محرّر ملاحظات مفتوح المصدر وإعداد الذكاء الاصطناعي المحلي فيه",
    "seoTitle": "مراجعة Writeopia: محرّر مفتوح المصدر وذكاء محلي",
    "intro": "Writeopia محرّر نصوص ومساحة ملاحظات مفتوحة المصدر لأنظمة macOS وWindows وLinux. بحسب المطوّر، يمكن أن تبقى المستندات على جهازك، وتعمل ميزات الذكاء الاصطناعي عبر مشغّل نماذج محلي مثل Ollama. تغطي هذه المراجعة إعداد الذكاء الاصطناعي وما يذكره المطوّر عن الخصوصية والحدود.",
    "metaDescription": "Writeopia محرّر ملاحظات AGPL-3.0 لأنظمة macOS وWindows وLinux. بحسب المطوّر يعمل ذكاؤه الاصطناعي عبر مشغّل محلي مثل Ollama. المصادر مراجَعة.",
    "twitterDescription": "مراجعة Writeopia: محرّر ملاحظات مفتوح المصدر يمكن لذكائه الاصطناعي، بحسب المطوّر، أن يعمل محليًا عبر Ollama. المصادر مراجَعة دون تجربة عملية.",
    "audience": "من يريد محرّرًا مفتوح المصدر لسطح المكتب، ويهتم بالوجهة التي تذهب إليها مستنداته وطلبات الذكاء الاصطناعي، ويريد معرفة ما يقوله المطوّر وما لا يقوله.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "مراجعة writeopia",
      "بديل notion مفتوح المصدر",
      "writeopia ذكاء اصطناعي محلي ollama",
      "محرر ملاحظات بدون إنترنت مع ذكاء اصطناعي",
      "تنزيل writeopia"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia محرّر نصوص ومساحة ملاحظات مفتوحة المصدر، وله إصدارات لسطح المكتب على macOS وWindows وLinux.** التطبيق مرخّص بـ AGPL-3.0، ويقول المطوّر إن ميزات الذكاء الاصطناعي تعمل دون اتصال عبر مشغّل نماذج محلي مثل Ollama. تعتمد المراجعة على موقع المطوّر ووثائقه ومستودعه، لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Writeopia مستنداتي والذكاء الاصطناعي على جهازي؟",
        "answer": "بحسب المطوّر، نعم: يمكن حفظ المستندات محليًا، ويعمل الذكاء الاصطناعي عبر مشغّل متوافق مع Ollama على حاسوبك. لكن الشيفرة المصدرية للتطبيق تتضمن أيضًا مزوّد ذكاء اصطناعي سحابيًا لمساحات العمل عبر الإنترنت للحسابات المسجَّلة، ولا تصفه صفحات المطوّر، ولم تفحص PromptQuorum حركة الشبكة.",
        "bullets": [
          "التطبيق بترخيص AGPL-3.0؛ التنزيل مجاني في النسخة التجريبية المفتوحة بحسب المطوّر.",
          "إصدارات لسطح المكتب على macOS وWindows وLinux، موسومة بـ alpha على GitHub.",
          "آخر إصدار موسوم للتطبيق جرت قراءته: apps-alpha47 بتاريخ 9 نوفمبر 2025؛ وآخر commit على main بتاريخ 23 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Writeopia",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia محرّر نصوص ومساحة ملاحظات مفتوحة المصدر، وبحسب المطوّر يمكن لميزات الذكاء الاصطناعي فيه أن تعمل محليًا عبر Ollama أو مشغّل متوافق آخر."
          },
          {
            "type": "plain-terms",
            "text": "تكتب المستندات في المحرّر وتحفظها على جهازك أو في مجلد تختاره، ثم تطلب من نموذج تلخيص النص أو وسمه. يقول المطوّر إن النموذج يعمل في مشغّل تثبّته على حدة، ولذلك لا يأتي Writeopia بنموذج خاص به."
          }
        ],
        "items": [
          "الترخيص: AGPL-3.0 للتطبيق؛ ويذكر README أن SDK بترخيص MIT.",
          "السعر: يعرض قسم الخطط لدى المطوّر النسخة التجريبية للأفراد مجانًا؛ وتتضمن الشيفرة أيضًا اشتراكًا للحساب لا ينشر المطوّر خططه.",
          "الذكاء الاصطناعي: تقول الوثائق إن Writeopia يعمل مع أي مشغّل محلي بواجهة API متوافقة مع Ollama، مثل Ollama أو llmman، وتقترح gemma3:4b نموذجًا أول.",
          "التوليد بالذكاء الاصطناعي متاح في تطبيقات سطح المكتب فقط بحسب الوثائق.",
          "آخر إصدار موسوم للتطبيق جرت قراءته: apps-alpha47 (alpha) بتاريخ 9 نوفمبر 2025؛ وآخر commit على main بتاريخ 23 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Writeopia",
        "content": [
          "**نزّل Writeopia من موقع المطوّر أو من GitHub Releases أو من Microsoft Store.** يضم إصدار GitHub صورة قرص لنظام macOS وأخرى منفصلة لأجهزة Mac بمعالج Intel، ومثبّت Windows بصيغة .msi، وحزمة Linux بصيغة .deb؛ والإصدارات موسومة بـ alpha."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[writeopia.io](https://writeopia.io)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "البند": "دليل إعداد الذكاء الاصطناعي",
            "الرابط": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "البند": "متجر Windows",
            "الرابط": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "البند": "تطبيق الويب",
            "الرابط": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "اسم الصفحة في Microsoft Store هو Writeopia Documents وتعرض السعر Free. تحتاج ميزات الذكاء الاصطناعي المحلي إلى مشغّل مثل Ollama يُثبَّت على حدة وفق دليل الذكاء الاصطناعي لدى المطوّر."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Writeopia"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Writeopia": "apps-alpha47 (alpha)"
          },
          {
            "البند": "تاريخ النشر",
            "Writeopia": "9 نوفمبر 2025"
          },
          {
            "البند": "آخر commit على main",
            "Writeopia": "23 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Writeopia": "AGPL-3.0 (التطبيق)؛ MIT (SDK بحسب README)"
          },
          {
            "البند": "المنصات",
            "Writeopia": "macOS وWindows وLinux وتطبيق ويب"
          },
          {
            "البند": "السعر",
            "Writeopia": "مجاني في النسخة التجريبية المفتوحة بحسب المطوّر"
          },
          {
            "البند": "مبني بـ",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "البند": "العنوان في سياسة الخصوصية",
            "Writeopia": "غاودا، هولندا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "ما الذي يفعله Writeopia",
        "content": [
          "**Writeopia محرّر نصوص ومساحة ملاحظات تُبقي المستندات على جهازك وتضيف أوامر ذكاء اصطناعي.** يصفه README بأنه محرّر نصوص حديث يدمج الذكاء الاصطناعي مع إعطاء الأولوية للاستخدام دون اتصال وللخصوصية، وتصنّفه مواضيع المستودع بديلًا لـ Notion وConfluence.",
          "تغطي الوثائق استيراد المستندات وتصديرها، وتوليد شرائح من عناوين المستند، ومزامنة مساحة العمل مع مجلد على حاسوبك. ويذكر الموقع أنه يستخدم صيغ ملفات عامة، ولذلك يمكن التصدير.",
          "ينشر المطوّر المحرّر أيضًا حزمةَ SDK لمطوّري Kotlin بترخيص MIT بحسب README. تتناول هذه المراجعة التطبيق لا الـ SDK."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**بحسب المطوّر، يعمل الذكاء الاصطناعي في Writeopia عبر مشغّل نماذج محلي تثبّته على حدة؛ ولا يتضمن التطبيق أي نموذج.** تذكر الوثائق Ollama وllmman وتقول إن Writeopia يدعم أي مشغّل يوفّر واجهة API متوافقة مع Ollama."
        ],
        "columns": [
          "البند",
          "ما يذكره المطوّر",
          "الحد"
        ],
        "rows": [
          {
            "البند": "المشغّل المحلي",
            "ما يذكره المطوّر": "Ollama أو llmman؛ أي واجهة متوافقة",
            "الحد": "يُثبَّت ويُشغَّل على حدة"
          },
          {
            "البند": "أول نموذج",
            "ما يذكره المطوّر": "تقترح الوثائق gemma3:4b للبدء",
            "الحد": "النماذج الأكبر تحتاج عتادًا أقوى"
          },
          {
            "البند": "أوامر الذكاء الاصطناعي",
            "ما يذكره المطوّر": "تلخيص وأسئلة شائعة ووسوم؛ وطلبات على النص المحدد",
            "الحد": "تطبيقات سطح المكتب فقط بحسب الوثائق"
          },
          {
            "البند": "الذكاء السحابي",
            "ما يذكره المطوّر": "غير موصوف في صفحات المطوّر",
            "الحد": "موجود في الشيفرة المصدرية"
          },
          {
            "البند": "المخطط",
            "ما يذكره المطوّر": "إعداد تلقائي وشرائح بالذكاء الاصطناعي وبحث دلالي",
            "الحد": "مدرج مستقبلًا ولم يصدر"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول سياسة الخصوصية لدى المطوّر إنك تستطيع اختيار عدم إرسال أي معلومات باستخدام المساحة الخاصة، وإن الاستخدام دون اتصال سيظل مدعومًا دائمًا.** قرأت PromptQuorum السياسة في 24 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة إن تطبيقي Android وiOS يرسلان تقارير الأعطال عبر Google Firebase Crashlytics فقط أثناء اختيار مساحة عمل متصلة، ولا يُرسَل شيء من المساحة الخاصة.",
          "وتقول إن التطبيقات تطلب الإذن قبل جمع بيانات الاستخدام.",
          "تقول وثائق الذكاء الاصطناعي إن البيانات تبقى خاصة ولا تُرسَل إلى خوادم خارجية عند استخدام مشغّل محلي.",
          "تتضمن الشيفرة المصدرية للتطبيق مزوّد ذكاء اصطناعي سحابيًا لمساحات العمل عبر الإنترنت للحسابات المسجَّلة، ويقول تعليق في الشيفرة إن الهواتف ونسخة الويب لا توفّران سواه. ولا تذكر صفحات المطوّر أين تُعالَج هذه الطلبات.",
          "تذكر سياسة الخصوصية عنوانًا بريديًا في غاودا بهولندا؛ ويذكر Microsoft Store أن الناشر هو Writeopia Labs."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia مقابل البدائل",
        "content": [
          "هذه الأدوات للملاحظات ومساحات العمل موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما"
        ],
        "rows": [
          {
            "الأداة": "Writeopia",
            "اختَرها عندما": "تريد محرّرًا مفتوح المصدر بذكاء اصطناعي عبر مشغّل محلي"
          },
          {
            "الأداة": "[AppFlowy](/ar/power-local-llm/appflowy-review)",
            "اختَرها عندما": "تريد مساحة مستندات وقواعد بيانات أكبر مع استضافة ذاتية"
          },
          {
            "الأداة": "[AFFiNE](/ar/power-local-llm/affine-review)",
            "اختَرها عندما": "تريد مستندات ولوحات بيضاء وقواعد بيانات في مساحة محلية أولًا"
          },
          {
            "الأداة": "[QOwnNotes](/ar/power-local-llm/qownnotes-review)",
            "اختَرها عندما": "تفضّل ملاحظات Markdown نصية بسيطة مع مزامنة Nextcloud"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Writeopia مجاني؟",
            "a": "بحسب قسم الخطط لدى المطوّر، النسخة التجريبية للأفراد مجانية، وتعرض صفحة Microsoft Store السعر Free. وتتضمن الشيفرة أيضًا شاشة اشتراك للحساب؛ ولم تجد PromptQuorum أسعار خطط منشورة، فراجع موقع المطوّر قبل الدفع."
          },
          {
            "q": "هل يشغّل Writeopia الذكاء الاصطناعي محليًا؟",
            "a": "بحسب المطوّر، نعم: يتصل بـ Ollama أو بمشغّل آخر بواجهة API متوافقة مع Ollama على حاسوبك، وتقول الوثائق إن البيانات لا تُرسَل إلى خوادم خارجية. وتتضمن الشيفرة أيضًا مزوّدًا سحابيًا لمساحات العمل عبر الإنترنت، فتحقق من الإعدادات لمعرفة المزوّد المحدد."
          },
          {
            "q": "على أي منصات يعمل Writeopia؟",
            "a": "يذكر موقع المطوّر أنظمة Windows وLinux وMac، ويوجد تطبيق ويب على app.writeopia.io. وتذكر سياسة الخصوصية أيضًا تطبيقي Android وiOS؛ ولم تتحقق PromptQuorum من صفحاتهما في المتاجر."
          },
          {
            "q": "هل Writeopia مفتوح المصدر؟",
            "a": "التطبيق بترخيص AGPL-3.0 بحسب ملف LICENSE في المستودع. ويذكر README أن SDK بترخيص MIT."
          },
          {
            "q": "هل Writeopia جاهز للاستخدام اليومي؟",
            "a": "إصدارات تطبيق سطح المكتب على GitHub موسومة بـ alpha، ويصف الموقع البرنامج بأنه نسخة تجريبية مفتوحة، فتوقّع تغييرات. لم تختبر PromptQuorum التطبيق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Writeopia من يريد محرّر سطح مكتب مفتوح المصدر تعمل ميزات الذكاء الاصطناعي فيه، بحسب المطوّر، عبر مشغّل محلي مثل Ollama، ويقبل إصدارات موسومة بـ alpha.",
          "التحفّظات: يحتاج الذكاء الاصطناعي إلى مشغّل ونموذج منفصلين، والتوليد بالذكاء الاصطناعي لسطح المكتب فقط بحسب الوثائق، وتتضمن الشيفرة مسار ذكاء اصطناعي سحابيًا لا تصفه صفحات المطوّر، وآخر إصدار موسوم لسطح المكتب يعود إلى نوفمبر 2025، وخطط الاشتراك غير منشورة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README والترخيص وبيانات المستودع.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47 وملفات تنزيله.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — إعداد المشغّل المحلي.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — ما تفعله أوامر الذكاء الاصطناعي.",
          "[Privacy policy](https://writeopia.io/privacy) — البيانات وتقارير الأعطال والعنوان.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — السعر والناشر.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — مزوّدو الذكاء الاصطناعي المحلي والسحابي."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeopia-review-hero-ko.webp",
    "title": "Writeopia 리뷰: 오픈소스 노트 편집기와 로컬 AI 설정",
    "seoTitle": "Writeopia 리뷰: 오픈소스 노트 편집기와 로컬 AI",
    "intro": "Writeopia는 macOS, Windows, Linux용 오픈소스 텍스트 편집기 겸 노트 워크스페이스입니다. 개발사에 따르면 문서는 기기에 보관할 수 있고, AI 기능은 Ollama 같은 로컬 모델 러너로 실행할 수 있습니다. 이 리뷰는 AI 설정, 개인정보 관련 설명, 한계를 다룹니다.",
    "metaDescription": "Writeopia는 macOS·Windows·Linux용 AGPL-3.0 노트 편집기입니다. 개발사에 따르면 AI는 Ollama 같은 로컬 러너로 실행됩니다. 출처 확인 완료.",
    "twitterDescription": "Writeopia 리뷰: 개발사에 따르면 AI를 Ollama로 로컬 실행할 수 있는 오픈소스 노트 편집기. 출처 확인 완료, 직접 테스트는 하지 않았습니다.",
    "audience": "데스크톱용 오픈소스 편집기를 찾고, 문서와 AI 요청이 어디로 가는지 신경 쓰며, 개발사가 무엇을 말하고 무엇을 말하지 않는지 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "writeopia review",
    "targetKeywords": [
      "writeopia 리뷰",
      "오픈소스 notion 대안",
      "writeopia 로컬 ai ollama",
      "오프라인 ai 노트 편집기",
      "writeopia 다운로드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Writeopia는 macOS, Windows, Linux용 데스크톱 빌드를 제공하는 오픈소스 텍스트 편집기 겸 노트 워크스페이스입니다.** 앱은 AGPL-3.0이며, 개발사는 AI 기능이 Ollama 같은 로컬 모델 러너를 통해 오프라인으로 동작한다고 밝힙니다. 이 리뷰는 개발사의 사이트, 문서, 저장소를 바탕으로 하며 직접 테스트한 것이 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Writeopia는 문서와 AI를 내 컴퓨터 안에 두나요?",
        "answer": "개발사에 따르면 그렇습니다. 문서는 로컬에 저장할 수 있고, AI는 내 컴퓨터의 Ollama 호환 러너로 실행됩니다. 다만 앱 소스 코드에는 로그인한 온라인 워크스페이스용 클라우드 AI 제공자도 들어 있으며 개발사 페이지에는 설명이 없습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다.",
        "bullets": [
          "앱은 AGPL-3.0이며, 개발사에 따르면 오픈 베타 기간에는 무료로 내려받을 수 있습니다.",
          "macOS, Windows, Linux용 데스크톱 빌드이며 GitHub에서는 알파로 표시됩니다.",
          "확인한 최신 태그 앱 릴리스: apps-alpha47(2025년 11월 9일), main 최신 커밋: 2026년 12월 23일."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Writeopia 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-writeopia"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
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
            "text": "Writeopia는 개발사에 따르면 AI 기능을 Ollama나 다른 호환 러너로 로컬에서 실행할 수 있는 오픈소스 텍스트 편집기 겸 노트 워크스페이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "편집기에서 문서를 쓰고, 기기나 직접 고른 폴더에 보관하며, 모델에게 텍스트 요약이나 태그 작성을 맡깁니다. 개발사에 따르면 모델은 따로 설치하는 러너에서 실행되므로 Writeopia에는 모델이 포함되어 있지 않습니다."
          }
        ],
        "items": [
          "라이선스: 앱은 AGPL-3.0이며, README에 따르면 SDK는 MIT입니다.",
          "가격: 개발사의 요금제 항목은 개인용 베타를 무료로 안내합니다. 소스 코드에는 계정 구독 기능도 있으나 개발사는 요금제를 공개하지 않습니다.",
          "AI: 문서에 따르면 Ollama나 llmman처럼 Ollama 호환 API를 제공하는 로컬 러너라면 모두 쓸 수 있으며, 첫 모델로 gemma3:4b를 권합니다.",
          "문서에 따르면 AI 생성은 데스크톱 앱에서만 쓸 수 있습니다.",
          "확인한 최신 태그 앱 릴리스: apps-alpha47(알파, 2025년 11월 9일), main 최신 커밋: 2026년 12월 23일."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Writeopia 받기",
        "content": [
          "**Writeopia는 개발사 웹사이트, GitHub Releases, Microsoft Store에서 받을 수 있습니다.** GitHub 릴리스에는 macOS 디스크 이미지와 Intel Mac용 별도 디스크 이미지, Windows .msi 설치 파일, Linux .deb 패키지가 있으며 빌드는 알파로 표시됩니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[writeopia.io](https://writeopia.io)"
          },
          {
            "항목": "릴리스",
            "링크": "[Writeopia releases](https://github.com/Writeopia/Writeopia/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Writeopia on GitHub](https://github.com/Writeopia/Writeopia)"
          },
          {
            "항목": "AI 설정 안내",
            "링크": "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai)"
          },
          {
            "항목": "Windows 스토어",
            "링크": "[Writeopia Documents](https://apps.microsoft.com/detail/9NW5WL8NRM4H)"
          },
          {
            "항목": "웹 앱",
            "링크": "[app.writeopia.io](https://app.writeopia.io)"
          }
        ],
        "note": "Microsoft Store 목록의 이름은 Writeopia Documents이며 가격은 Free로 표시됩니다. 로컬 AI 기능에는 Ollama 같은 러너가 필요하며, 개발사의 AI 설정 안내에 따라 따로 설치합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Writeopia"
        ],
        "rows": [
          {
            "항목": "버전",
            "Writeopia": "apps-alpha47(알파)"
          },
          {
            "항목": "공개일",
            "Writeopia": "2025년 11월 9일"
          },
          {
            "항목": "main 마지막 커밋",
            "Writeopia": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "Writeopia": "AGPL-3.0(앱), MIT(SDK, README 기준)"
          },
          {
            "항목": "플랫폼",
            "Writeopia": "macOS, Windows, Linux, 웹 앱"
          },
          {
            "항목": "가격",
            "Writeopia": "개발사에 따르면 오픈 베타 중 무료"
          },
          {
            "항목": "개발 기술",
            "Writeopia": "Kotlin Multiplatform"
          },
          {
            "항목": "개인정보처리방침의 주소",
            "Writeopia": "네덜란드 하우다"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-writeopia",
        "title": "Writeopia가 하는 일",
        "content": [
          "**Writeopia는 문서를 기기에 보관하고 AI 명령을 더한 텍스트 편집기 겸 노트 워크스페이스입니다.** README는 오프라인 사용과 개인정보 보호를 우선하면서 AI를 통합한 현대적인 텍스트 편집기라고 설명하며, 저장소 토픽은 Notion과 Confluence의 대안으로 분류합니다.",
          "문서에는 문서 가져오기와 내보내기, 문서 제목으로 슬라이드 만들기, 워크스페이스를 컴퓨터의 폴더와 동기화하는 방법이 나옵니다. 웹사이트에 따르면 공개 파일 형식을 쓰므로 내보내기가 가능합니다.",
          "README에 따르면 개발사는 이 편집기를 Kotlin 개발자용 SDK로도 MIT 라이선스로 공개합니다. 이 리뷰는 SDK가 아니라 앱을 다룹니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**개발사에 따르면 Writeopia의 AI는 따로 설치하는 로컬 모델 러너로 실행되며, 앱에는 모델이 포함되어 있지 않습니다.** 문서는 Ollama와 llmman을 언급하고, Ollama 호환 API를 제공하는 러너라면 모두 지원한다고 밝힙니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "로컬 러너",
            "프로젝트 설명": "Ollama 또는 llmman, 호환 API면 가능",
            "한계": "따로 설치하고 실행해야 함"
          },
          {
            "항목": "첫 모델",
            "프로젝트 설명": "문서는 gemma3:4b로 시작할 것을 권함",
            "한계": "큰 모델일수록 하드웨어 요구 증가"
          },
          {
            "항목": "AI 명령",
            "프로젝트 설명": "요약, FAQ, 태그, 선택 텍스트 프롬프트",
            "한계": "문서상 데스크톱 앱에서만"
          },
          {
            "항목": "클라우드 AI",
            "프로젝트 설명": "개발사 페이지에는 설명 없음",
            "한계": "소스 코드에는 존재"
          },
          {
            "항목": "계획",
            "프로젝트 설명": "자동 설정, AI 슬라이드, 시맨틱 검색",
            "한계": "향후 계획으로 표기, 미출시"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발사의 개인정보처리방침은 프라이빗 스페이스를 쓰면 어떤 정보도 보내지 않도록 선택할 수 있고, 오프라인 사용은 항상 지원한다고 밝힙니다.** PromptQuorum은 2026년 12월 24일에 이 방침을 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "방침에 따르면 Android와 iOS 앱은 연결된 워크스페이스를 선택한 동안에만 Google Firebase Crashlytics로 충돌 보고서를 보내며, 프라이빗 스페이스에서는 아무것도 보내지 않습니다.",
          "앱이 사용 데이터를 수집하기 전에 허락을 구한다고 합니다.",
          "AI 문서에 따르면 로컬 러너를 쓸 때 데이터는 비공개로 유지되며 외부 서버로 전송되지 않습니다.",
          "앱 소스 코드에는 로그인한 온라인 워크스페이스용 클라우드 AI 제공자가 있고, 코드 주석에는 휴대폰과 웹 빌드가 이 제공자만 제공한다고 적혀 있습니다. 개발사 페이지는 이 요청이 어디에서 처리되는지 밝히지 않습니다.",
          "개인정보처리방침에는 네덜란드 하우다의 우편 주소가 적혀 있으며, Microsoft Store의 게시자는 Writeopia Labs입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Writeopia와 대안 비교",
        "content": [
          "디렉터리에는 다음 노트·워크스페이스 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택"
        ],
        "rows": [
          {
            "도구": "Writeopia",
            "이럴 때 선택": "로컬 러너로 쓰는 AI가 있는 오픈소스 편집기를 원할 때"
          },
          {
            "도구": "[AppFlowy](/ko/power-local-llm/appflowy-review)",
            "이럴 때 선택": "셀프 호스팅 가능한 더 큰 문서·데이터베이스 워크스페이스를 원할 때"
          },
          {
            "도구": "[AFFiNE](/ko/power-local-llm/affine-review)",
            "이럴 때 선택": "문서, 화이트보드, 데이터베이스를 로컬 우선으로 쓰고 싶을 때"
          },
          {
            "도구": "[QOwnNotes](/ko/power-local-llm/qownnotes-review)",
            "이럴 때 선택": "Nextcloud 동기화가 되는 일반 텍스트 Markdown 노트를 선호할 때"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Writeopia는 무료인가요?",
            "a": "개발사의 요금제 항목에서 개인용 베타는 무료이며 Microsoft Store 목록의 가격도 Free입니다. 소스 코드에는 계정 구독 화면도 있지만 PromptQuorum은 공개된 요금제 가격을 찾지 못했으니, 결제 전에 개발사 사이트를 확인하세요."
          },
          {
            "q": "Writeopia는 AI를 로컬에서 실행하나요?",
            "a": "개발사에 따르면 그렇습니다. 내 컴퓨터의 Ollama나 Ollama 호환 API를 쓰는 다른 러너에 연결하며, 문서는 데이터가 외부 서버로 전송되지 않는다고 밝힙니다. 소스 코드에는 온라인 워크스페이스용 클라우드 제공자도 있으므로 설정에서 어떤 제공자가 선택되어 있는지 확인하세요."
          },
          {
            "q": "Writeopia는 어떤 플랫폼에서 실행되나요?",
            "a": "개발사 사이트는 Windows, Linux, Mac을 안내하며 app.writeopia.io에 웹 앱이 있습니다. 개인정보처리방침은 Android와 iOS 앱도 언급하지만 PromptQuorum은 스토어 목록을 확인하지 않았습니다."
          },
          {
            "q": "Writeopia는 오픈소스인가요?",
            "a": "저장소의 LICENSE 파일에 따르면 앱은 AGPL-3.0입니다. README에 따르면 SDK는 MIT입니다."
          },
          {
            "q": "Writeopia는 일상적으로 쓸 만한가요?",
            "a": "데스크톱 앱의 GitHub 릴리스는 알파로 표시되고 사이트도 오픈 베타라고 설명하므로 변경이 있을 수 있습니다. PromptQuorum은 앱을 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Writeopia는 개발사에 따르면 AI 기능이 Ollama 같은 로컬 러너로 동작하는 오픈소스 데스크톱 편집기를 원하고, 알파로 표시된 빌드를 받아들일 수 있는 분에게 맞습니다.",
          "유의할 점: AI에는 따로 러너와 모델이 필요하고, 문서상 AI 생성은 데스크톱에서만 가능하며, 소스 코드에는 개발사 페이지가 설명하지 않는 클라우드 AI 경로도 있습니다. 최신 태그 데스크톱 릴리스는 2025년 11월 것이고 구독 요금제는 공개되지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Writeopia/Writeopia) — README, 라이선스, 저장소 정보.",
          "[Releases](https://github.com/Writeopia/Writeopia/releases) — apps-alpha47과 다운로드.",
          "[Using AI in Writeopia](https://docs.writeopia.io/docs/application/getting-started/ai) — 로컬 러너 설정.",
          "[AI commands](https://docs.writeopia.io/docs/application/ai-commands) — AI 명령의 기능.",
          "[Privacy policy](https://writeopia.io/privacy) — 데이터, 충돌 보고서, 주소.",
          "[Microsoft Store listing](https://apps.microsoft.com/detail/9NW5WL8NRM4H) — 가격과 게시자.",
          "[AiClients.kt](https://github.com/Writeopia/Writeopia/blob/b02eb4647538b061b4f5020820979d3efbadd10d/application/core/ai/src/commonMain/kotlin/io/writeopia/ai/AiClients.kt) — 로컬 및 클라우드 AI 제공자."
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
  },
}
