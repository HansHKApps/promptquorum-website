// AppFlowy Review: open-source docs, databases and projects workspace with local workspaces, cloud sync and a self-hosted edition
// Slug: appflowy-review
// Facts read 2026-12-22 from the GitHub repository (README, LICENSE, releases 0.15.0-0.15.3, API), appflowy.com (home, pricing, download), the AppFlowy-Cloud licence files and the App Store listing. Privacy policy and terms pages returned no readable text. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.15.3 on 2026-12-11). HQ flag unset (no policy source read).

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
    "heroImage": "/images/appflowy-review-hero-en.webp",
    "title": "AppFlowy Review: Open-Source Notes and Projects Workspace with Optional Self-Hosting",
    "seoTitle": "AppFlowy Review: Open-Source Workspace, AGPL-3.0, Free Plan",
    "intro": "AppFlowy is an open-source workspace for documents, databases and projects, built with Flutter and Rust. It runs on macOS, Windows, Linux, iOS and Android, offers a free Personal plan and a self-hosted edition, and includes AI features. This review covers editions, AI and privacy limits.",
    "metaDescription": "AppFlowy is an AGPL-3.0 workspace for docs, databases and projects on desktop and mobile, with a free plan, Pro at $12 per member and a self-hosted edition. Sources checked.",
    "twitterDescription": "AppFlowy review: open-source Notion alternative with a free plan, a self-hosted edition and AI features. Sources checked, not hands-on tested.",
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
    "leadAnswerBlock": "**AppFlowy is an open-source workspace for documents, databases and projects that runs on macOS, Windows, Linux, iOS and Android.** The client is AGPL-3.0, a free Personal plan exists, and a self-hosted edition is sold under a separate licence. This review is based on the repository, the website and the release notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does AppFlowy keep my data on my own machine?",
        "answer": "Only partly. Cloud workspaces sync through AppFlowy's servers, while the website says a self-hosted instance stays on your own infrastructure. The release notes also mention local workspaces, but some features need a server connection.",
        "bullets": [
          "AGPL-3.0 client; Personal plan $0, Pro $12 per member and month billed annually.",
          "Desktop apps for macOS, Windows and Linux, plus iOS and Android apps.",
          "Latest release read: 0.15.3, published on 11 December 2026."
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
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-appflowy"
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
          "The release notes for 0.15.0 mention Ollama models; PromptQuorum found no setup guide for local models.",
          "Latest release read: 0.15.3, published on 11 December 2026."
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
            "AppFlowy": "0.15.3"
          },
          {
            "Attribute": "Released",
            "AppFlowy": "11 December 2026"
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
          "Release 0.15.3 added Google Calendar-based meeting reminders on macOS and Windows and linked database views; release 0.15.0 added dashboards that combine views from several databases."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**AppFlowy's AI features are part of the workspace plans, and the pages read do not describe how local models are set up.** The pricing page lists AI meeting notes, AI transcript and AI responses as a limited trial on Personal and names the AI search entry Local AI."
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
            "What the project says": "Release notes for 0.15.0 mention Ollama models and PDF image reading",
            "Limit": "No setup guide read"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Where your data lives depends on the workspace type, and PromptQuorum could not read the privacy policy.** The privacy and terms pages returned no text when fetched on 22 December 2026, and PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "The website says a self-hosted instance runs on your own infrastructure and that the vendor has no access to it.",
          "Cloud workspaces sync through AppFlowy's servers; the release notes say creating new dashboard widget views in a local workspace needed a server connection.",
          "The pages read do not name the provider that handles AI requests on the cloud plans.",
          "The meeting reminders in 0.15.3 check a connected Google Calendar, which is an optional connection.",
          "The App Store lists APPFLOWY PTE. LTD as seller; no policy page naming a company country was read."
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
            "a": "The release notes for 0.15.0 mention Ollama models and the pricing page lists Local AI for AI search on Personal. PromptQuorum found no setup guide, so check the documentation before relying on it."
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
          "The reservations: the privacy policy could not be read, the local AI setup is not documented in the pages read, the free plan is small, and the self-hosted edition needs a paid licence."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README and licence.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versions 0.15.0 to 0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — plans and limits.",
          "[Download](https://appflowy.com/download) — platforms and stores.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — self-hosting steps.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — paid self-hosted licence."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-de.webp",
    "title": "AppFlowy Test: Open-Source-Arbeitsbereich für Notizen und Projekte, auf Wunsch selbst gehostet",
    "seoTitle": "AppFlowy Test: Open-Source-Arbeitsbereich, AGPL-3.0, Gratisplan",
    "intro": "AppFlowy ist ein quelloffener Arbeitsbereich für Dokumente, Datenbanken und Projekte, gebaut mit Flutter und Rust. Er läuft unter macOS, Windows, Linux, iOS und Android, bietet einen kostenlosen Personal-Plan und eine selbst gehostete Edition und enthält KI-Funktionen. Der Test behandelt Editionen, KI und Datenschutzgrenzen.",
    "metaDescription": "AppFlowy ist ein AGPL-3.0-Arbeitsbereich für Dokumente, Datenbanken und Projekte auf Desktop und Handy, mit Gratisplan, Pro ab 12 $ pro Mitglied und selbst gehosteter Edition. Quellen geprüft.",
    "twitterDescription": "AppFlowy im Test: quelloffene Notion-Alternative mit Gratisplan, selbst gehosteter Edition und KI-Funktionen. Quellen geprüft, nicht praktisch getestet.",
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
    "leadAnswerBlock": "**AppFlowy ist ein quelloffener Arbeitsbereich für Dokumente, Datenbanken und Projekte, der unter macOS, Windows, Linux, iOS und Android läuft.** Der Client steht unter AGPL-3.0, es gibt einen kostenlosen Personal-Plan, und eine selbst gehostete Edition wird unter einer eigenen Lizenz verkauft. Der Test beruht auf Repository, Website und Release-Notes, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Daten bei AppFlowy auf meinem Rechner?",
        "answer": "Nur teilweise. Cloud-Arbeitsbereiche werden über die Server von AppFlowy synchronisiert, während eine selbst gehostete Instanz laut Website auf Ihrer eigenen Infrastruktur bleibt. Die Release-Notes erwähnen auch lokale Arbeitsbereiche, doch manche Funktionen brauchen eine Serververbindung.",
        "bullets": [
          "AGPL-3.0-Client; Personal-Plan 0 $, Pro 12 $ pro Mitglied und Monat bei jährlicher Zahlung.",
          "Desktop-Apps für macOS, Windows und Linux sowie Apps für iOS und Android.",
          "Gelesene aktuelle Version: 0.15.3, veröffentlicht am 11. Dezember 2026."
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
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-appflowy"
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
          "Die Release-Notes zu 0.15.0 erwähnen Ollama-Modelle; eine Anleitung für lokale Modelle hat PromptQuorum nicht gefunden.",
          "Gelesene aktuelle Version: 0.15.3, veröffentlicht am 11. Dezember 2026."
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
            "AppFlowy": "0.15.3"
          },
          {
            "Merkmal": "Veröffentlicht",
            "AppFlowy": "11. Dezember 2026"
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
          "Version 0.15.3 brachte Meeting-Erinnerungen über Google Kalender unter macOS und Windows sowie verknüpfte Datenbankansichten; Version 0.15.0 brachte Dashboards, die Ansichten mehrerer Datenbanken kombinieren."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Die KI-Funktionen von AppFlowy gehören zu den Workspace-Plänen, und die gelesenen Seiten beschreiben nicht, wie lokale Modelle eingerichtet werden.** Die Preisseite nennt KI-Meeting-Notizen, KI-Transkript und KI-Antworten als begrenzte Testphase im Personal-Plan und führt die KI-Suche als Local AI auf."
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
            "Laut Projekt": "Release-Notes zu 0.15.0 erwähnen Ollama-Modelle und PDF-Bildlesen",
            "Grenze": "Keine Anleitung gelesen"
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
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Wo Ihre Daten liegen, hängt vom Typ des Arbeitsbereichs ab, und PromptQuorum konnte die Datenschutzerklärung nicht lesen.** Die Seiten zu Datenschutz und Nutzungsbedingungen lieferten am 22. Dezember 2026 keinen Text, und PromptQuorum hat den Datenverkehr nicht geprüft."
        ],
        "items": [
          "Laut Website läuft eine selbst gehostete Instanz auf Ihrer eigenen Infrastruktur, und der Anbieter hat darauf keinen Zugriff.",
          "Cloud-Arbeitsbereiche werden über die Server von AppFlowy synchronisiert; laut Release-Notes brauchte das Anlegen neuer Dashboard-Widget-Ansichten in einem lokalen Arbeitsbereich eine Serververbindung.",
          "Die gelesenen Seiten nennen nicht den Anbieter, der KI-Anfragen in den Cloud-Plänen verarbeitet.",
          "Die Meeting-Erinnerungen in 0.15.3 prüfen einen verbundenen Google Kalender; diese Verbindung ist optional.",
          "Der App Store nennt APPFLOWY PTE. LTD als Verkäufer; eine Richtlinienseite mit dem Land des Unternehmens wurde nicht gelesen."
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
            "a": "Die Release-Notes zu 0.15.0 erwähnen Ollama-Modelle, und die Preisseite führt Local AI für die KI-Suche im Personal-Plan auf. PromptQuorum hat keine Anleitung gefunden; prüfen Sie die Dokumentation, bevor Sie sich darauf verlassen."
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
          "Die Vorbehalte: Die Datenschutzerklärung ließ sich nicht lesen, die Einrichtung lokaler KI ist in den gelesenen Seiten nicht dokumentiert, der Gratisplan ist klein, und die selbst gehostete Edition braucht eine bezahlte Lizenz."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README und Lizenz.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — Versionen 0.15.0 bis 0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — Pläne und Grenzen.",
          "[Download](https://appflowy.com/download) — Plattformen und Stores.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — Schritte zum Selbsthosting.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — bezahlte selbst gehostete Lizenz."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-es.webp",
    "title": "Reseña de AppFlowy: espacio de trabajo de código abierto para notas y proyectos, con autoalojamiento opcional",
    "seoTitle": "Reseña de AppFlowy: espacio de código abierto, AGPL-3.0, plan gratis",
    "intro": "AppFlowy es un espacio de trabajo de código abierto para documentos, bases de datos y proyectos, creado con Flutter y Rust. Funciona en macOS, Windows, Linux, iOS y Android, ofrece un plan Personal gratuito y una edición autoalojada e incluye funciones de IA. Esta reseña cubre ediciones, IA y límites de privacidad.",
    "metaDescription": "AppFlowy es un espacio AGPL-3.0 para documentos, bases de datos y proyectos en escritorio y móvil, con plan gratis, Pro a 12 $ por miembro y edición autoalojada. Fuentes revisadas.",
    "twitterDescription": "Reseña de AppFlowy: alternativa de código abierto a Notion con plan gratis, edición autoalojada y funciones de IA. Fuentes revisadas, sin prueba práctica.",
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
    "leadAnswerBlock": "**AppFlowy es un espacio de trabajo de código abierto para documentos, bases de datos y proyectos que funciona en macOS, Windows, Linux, iOS y Android.** El cliente es AGPL-3.0, existe un plan Personal gratuito y una edición autoalojada se vende con otra licencia. Esta reseña se basa en el repositorio, el sitio web y las notas de versión, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿AppFlowy guarda mis datos en mi propio equipo?",
        "answer": "Solo en parte. Los espacios en la nube se sincronizan por los servidores de AppFlowy, mientras que, según el sitio web, una instancia autoalojada queda en tu propia infraestructura. Las notas de versión también mencionan espacios locales, pero algunas funciones necesitan conexión con un servidor.",
        "bullets": [
          "Cliente AGPL-3.0; plan Personal a 0 $, Pro a 12 $ por miembro y mes con pago anual.",
          "Apps de escritorio para macOS, Windows y Linux, y apps para iOS y Android.",
          "Última versión leída: 0.15.3, publicada el 11 de diciembre de 2026."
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
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-appflowy"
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
          "Las notas de la versión 0.15.0 mencionan modelos de Ollama; PromptQuorum no encontró una guía para configurar modelos locales.",
          "Última versión leída: 0.15.3, publicada el 11 de diciembre de 2026."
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
            "AppFlowy": "0.15.3"
          },
          {
            "Atributo": "Publicada",
            "AppFlowy": "11 de diciembre de 2026"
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
          "La versión 0.15.3 añadió recordatorios de reuniones con Google Calendar en macOS y Windows y vistas de bases de datos enlazadas; la 0.15.0 añadió paneles que combinan vistas de varias bases de datos."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Las funciones de IA de AppFlowy forman parte de los planes del espacio de trabajo, y las páginas leídas no describen cómo se configuran los modelos locales.** La página de precios enumera notas de reuniones con IA, transcripción con IA y respuestas con IA como prueba limitada en Personal y nombra la búsqueda con IA como Local AI."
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
            "Según el proyecto": "Las notas de 0.15.0 mencionan modelos de Ollama y lectura de imágenes en PDF",
            "Límite": "Sin guía de configuración leída"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Dónde viven tus datos depende del tipo de espacio de trabajo, y PromptQuorum no pudo leer la política de privacidad.** Las páginas de privacidad y términos no devolvieron texto el 22 de diciembre de 2026, y PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "Según el sitio web, una instancia autoalojada se ejecuta en tu propia infraestructura y el proveedor no tiene acceso a ella.",
          "Los espacios en la nube se sincronizan por los servidores de AppFlowy; según las notas de versión, crear nuevas vistas de widgets de paneles en un espacio local requería conexión con un servidor.",
          "Las páginas leídas no nombran al proveedor que procesa las solicitudes de IA en los planes en la nube.",
          "Los recordatorios de reuniones de la 0.15.3 consultan un Google Calendar conectado; esa conexión es opcional.",
          "La App Store indica a APPFLOWY PTE. LTD como vendedor; no se leyó ninguna página de política que nombre el país de la empresa."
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
            "a": "Las notas de la versión 0.15.0 mencionan modelos de Ollama y la página de precios enumera Local AI para la búsqueda con IA en Personal. PromptQuorum no encontró una guía de configuración; consulta la documentación antes de depender de ello."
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
          "Las reservas: no se pudo leer la política de privacidad, la configuración de IA local no está documentada en las páginas leídas, el plan gratis es pequeño y la edición autoalojada requiere una licencia de pago."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README y licencia.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versiones 0.15.0 a 0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — planes y límites.",
          "[Download](https://appflowy.com/download) — plataformas y tiendas.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — pasos de autoalojamiento.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — licencia autoalojada de pago."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-fr.webp",
    "title": "Test d’AppFlowy : espace de travail open source pour notes et projets, avec auto-hébergement en option",
    "seoTitle": "Test d’AppFlowy : espace open source, AGPL-3.0, offre gratuite",
    "intro": "AppFlowy est un espace de travail open source pour documents, bases de données et projets, conçu avec Flutter et Rust. Il fonctionne sur macOS, Windows, Linux, iOS et Android, propose une offre Personal gratuite et une édition auto-hébergée, et inclut des fonctions d’IA. Ce test couvre les éditions, l’IA et les limites de confidentialité.",
    "metaDescription": "AppFlowy est un espace AGPL-3.0 pour documents, bases de données et projets sur ordinateur et mobile, avec offre gratuite, Pro à 12 $ par membre et édition auto-hébergée. Sources vérifiées.",
    "twitterDescription": "Test d’AppFlowy : alternative open source à Notion avec offre gratuite, édition auto-hébergée et fonctions d’IA. Sources vérifiées, sans test pratique.",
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
    "leadAnswerBlock": "**AppFlowy est un espace de travail open source pour documents, bases de données et projets qui fonctionne sur macOS, Windows, Linux, iOS et Android.** Le client est sous AGPL-3.0, une offre Personal gratuite existe et une édition auto-hébergée est vendue sous une licence distincte. Ce test repose sur le dépôt, le site web et les notes de version, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "AppFlowy garde-t-il mes données sur mon propre ordinateur ?",
        "answer": "En partie seulement. Les espaces cloud se synchronisent via les serveurs d’AppFlowy, alors qu’une instance auto-hébergée reste, selon le site, sur votre propre infrastructure. Les notes de version évoquent aussi des espaces locaux, mais certaines fonctions exigent une connexion à un serveur.",
        "bullets": [
          "Client AGPL-3.0 ; offre Personal à 0 $, Pro à 12 $ par membre et par mois en facturation annuelle.",
          "Applications de bureau pour macOS, Windows et Linux, plus applications iOS et Android.",
          "Dernière version lue : 0.15.3, publiée le 11 décembre 2026."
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
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-appflowy"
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
          "Les notes de la version 0.15.0 mentionnent des modèles Ollama ; PromptQuorum n’a trouvé aucun guide de configuration pour les modèles locaux.",
          "Dernière version lue : 0.15.3, publiée le 11 décembre 2026."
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
            "AppFlowy": "0.15.3"
          },
          {
            "Critère": "Publiée le",
            "AppFlowy": "11 décembre 2026"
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
          "La version 0.15.3 a ajouté des rappels de réunion via Google Agenda sous macOS et Windows et des vues de bases de données liées ; la 0.15.0 a ajouté des tableaux de bord combinant les vues de plusieurs bases de données."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Les fonctions d’IA d’AppFlowy font partie des offres de l’espace de travail, et les pages lues ne décrivent pas la configuration de modèles locaux.** La page des tarifs cite les notes de réunion IA, la transcription IA et les réponses IA comme essai limité dans Personal, et nomme la recherche IA Local AI."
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
            "Selon le projet": "Les notes de 0.15.0 mentionnent des modèles Ollama et la lecture d’images PDF",
            "Limite": "Aucun guide de configuration lu"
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
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’emplacement de vos données dépend du type d’espace de travail, et PromptQuorum n’a pas pu lire la politique de confidentialité.** Les pages de confidentialité et de conditions n’ont renvoyé aucun texte le 22 décembre 2026, et PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Selon le site, une instance auto-hébergée tourne sur votre propre infrastructure et l’éditeur n’y a pas accès.",
          "Les espaces cloud se synchronisent via les serveurs d’AppFlowy ; selon les notes de version, créer de nouvelles vues de widgets de tableau de bord dans un espace local exigeait une connexion au serveur.",
          "Les pages lues ne nomment pas le fournisseur qui traite les requêtes d’IA dans les offres cloud.",
          "Les rappels de réunion de la 0.15.3 consultent un Google Agenda connecté ; cette connexion est facultative.",
          "L’App Store indique APPFLOWY PTE. LTD comme vendeur ; aucune page de politique nommant le pays de l’entreprise n’a été lue."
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
            "a": "Les notes de la version 0.15.0 mentionnent des modèles Ollama et la page des tarifs cite Local AI pour la recherche IA dans Personal. PromptQuorum n’a trouvé aucun guide de configuration ; consultez la documentation avant de vous y fier."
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
          "Les réserves : la politique de confidentialité n’a pas pu être lue, la configuration de l’IA locale n’est pas documentée dans les pages lues, l’offre gratuite est réduite et l’édition auto-hébergée exige une licence payante."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README et licence.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versions 0.15.0 à 0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — offres et limites.",
          "[Download](https://appflowy.com/download) — plateformes et boutiques.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — étapes d’auto-hébergement.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — licence auto-hébergée payante."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-ja.webp",
    "title": "AppFlowyレビュー：オープンソースのメモ・プロジェクト用ワークスペース（セルフホスト対応）",
    "seoTitle": "AppFlowyレビュー：オープンソース、AGPL-3.0、無料プラン",
    "intro": "AppFlowyは、ドキュメント・データベース・プロジェクトのためのオープンソースのワークスペースで、FlutterとRustで作られています。macOS、Windows、Linux、iOS、Androidで動作し、無料のPersonalプランとセルフホスト版があり、AI機能も備えます。このレビューでは、エディション、AI、プライバシー上の制約を扱います。",
    "metaDescription": "AppFlowyはAGPL-3.0のワークスペースで、無料プラン、メンバー1人あたり$12のPro、セルフホスト版があります。出典を確認済みです。",
    "twitterDescription": "AppFlowyレビュー：無料プラン、セルフホスト版、AI機能を持つオープンソースのNotion代替。出典確認済み、実機テストなし。",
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
    "leadAnswerBlock": "**AppFlowyは、ドキュメント・データベース・プロジェクトのためのオープンソースのワークスペースで、macOS、Windows、Linux、iOS、Androidで動作します。**クライアントはAGPL-3.0で、無料のPersonalプランがあり、セルフホスト版は別ライセンスで販売されています。このレビューはリポジトリ、公式サイト、リリースノートに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "AppFlowyはデータを自分のPCに保存しますか？",
        "answer": "一部のみです。クラウドのワークスペースはAppFlowyのサーバー経由で同期されます。公式サイトによると、セルフホストのインスタンスは自分のインフラ上に置かれます。リリースノートにはローカルのワークスペースも出てきますが、サーバー接続が必要な機能もあります。",
        "bullets": [
          "クライアントはAGPL-3.0。Personalは$0、Proはメンバー1人あたり月$12（年払い）。",
          "macOS・Windows・Linuxのデスクトップアプリと、iOS・Androidアプリ。",
          "確認した最新リリース：0.15.3（2026年12月11日公開）。"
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
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-appflowy"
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
          "0.15.0のリリースノートにOllamaモデルの記載があります。ローカルモデルの設定ガイドはPromptQuorumでは見つかりませんでした。",
          "確認した最新リリース：0.15.3（2026年12月11日公開）。"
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
            "AppFlowy": "0.15.3"
          },
          {
            "項目": "公開日",
            "AppFlowy": "2026年12月11日"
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
          "0.15.3ではmacOSとWindowsでGoogleカレンダーを使った会議リマインダーとリンクされたデータベースビューが追加され、0.15.0では複数のデータベースのビューを組み合わせるダッシュボードが追加されました。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**AppFlowyのAI機能はワークスペースのプランに含まれますが、確認したページにはローカルモデルの設定方法が書かれていません。**料金ページでは、AI会議メモ・AI文字起こし・AI回答がPersonalでは限定トライアルとされ、AI検索はLocal AIと記載されています。"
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
            "プロジェクトの説明": "0.15.0のリリースノートにOllamaモデルとPDF画像読み取りの記載",
            "制約": "設定ガイドは未確認"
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
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**データの置き場所はワークスペースの種類によって決まりますが、PromptQuorumはプライバシーポリシーを読めませんでした。**プライバシーと利用規約のページは2026年12月22日の取得時に本文を返さず、PromptQuorumはネットワーク通信も検査していません。"
        ],
        "items": [
          "公式サイトによると、セルフホストのインスタンスは自分のインフラ上で動き、ベンダーはアクセスできません。",
          "クラウドのワークスペースはAppFlowyのサーバー経由で同期されます。リリースノートによると、ローカルのワークスペースでダッシュボードの新しいウィジェットビューを作るにはサーバー接続が必要でした。",
          "確認したページには、クラウドプランでAIリクエストを処理する事業者の名前がありません。",
          "0.15.3の会議リマインダーは連携済みのGoogleカレンダーを参照します。この連携は任意です。",
          "App Storeの販売元はAPPFLOWY PTE. LTDです。会社の所在国を示すポリシーページは読めていません。"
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
            "a": "0.15.0のリリースノートにOllamaモデルの記載があり、料金ページではPersonalのAI検索にLocal AIと記載されています。設定ガイドは見つからなかったため、利用前にドキュメントを確認してください。"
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
          "注意点：プライバシーポリシーを読めなかったこと、確認したページにローカルAIの設定が書かれていないこと、無料プランが小さいこと、セルフホスト版に有料ライセンスが必要なことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — READMEとライセンス。",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — バージョン0.15.0〜0.15.3。",
          "[Pricing](https://appflowy.com/pricing) — プランと上限。",
          "[Download](https://appflowy.com/download) — 対応環境とストア。",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — セルフホストの手順。",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — 有料セルフホスト版のライセンス。"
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-zh.webp",
    "title": "AppFlowy 评测：开源笔记与项目工作区，可选自托管",
    "seoTitle": "AppFlowy 评测：开源工作区，AGPL-3.0，有免费版",
    "intro": "AppFlowy 是面向文档、数据库和项目的开源工作区，基于 Flutter 和 Rust 构建。它支持 macOS、Windows、Linux、iOS 和 Android，提供免费的 Personal 方案和自托管版本，并包含 AI 功能。本评测涵盖版本、AI 以及隐私方面的限制。",
    "metaDescription": "AppFlowy 是 AGPL-3.0 工作区，覆盖桌面和手机，提供免费版、每位成员 $12 的 Pro 以及自托管版。已核对来源。",
    "twitterDescription": "AppFlowy 评测：有免费版、自托管版和 AI 功能的开源 Notion 替代品。已核对来源，未做实机测试。",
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
    "leadAnswerBlock": "**AppFlowy 是面向文档、数据库和项目的开源工作区，可在 macOS、Windows、Linux、iOS 和 Android 上运行。**客户端采用 AGPL-3.0，有免费的 Personal 方案，自托管版本则按单独的许可销售。本评测基于代码仓库、官网和发布说明，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "AppFlowy 会把数据保存在我自己的电脑上吗？",
        "answer": "只是部分如此。云端工作区通过 AppFlowy 的服务器同步，而官网称自托管实例保留在你自己的基础设施上。发布说明也提到本地工作区，但部分功能需要连接服务器。",
        "bullets": [
          "客户端为 AGPL-3.0；Personal 方案 $0，Pro 为每位成员每月 $12（按年付费）。",
          "提供 macOS、Windows、Linux 桌面应用，以及 iOS 和 Android 应用。",
          "已核对的最新版本：0.15.3，发布于 2026 年 12 月 11 日。"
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
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-appflowy"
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
          "0.15.0 的发布说明提到 Ollama 模型；PromptQuorum 未找到本地模型的设置指南。",
          "已核对的最新版本：0.15.3，发布于 2026 年 12 月 11 日。"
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
            "AppFlowy": "0.15.3"
          },
          {
            "项目": "发布日期",
            "AppFlowy": "2026 年 12 月 11 日"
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
          "0.15.3 在 macOS 和 Windows 上加入了基于 Google 日历的会议提醒和关联数据库视图；0.15.0 加入了可组合多个数据库视图的仪表板。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**AppFlowy 的 AI 功能包含在工作区方案中，已阅读的页面没有说明如何设置本地模型。**定价页将 AI 会议笔记、AI 转写和 AI 回答列为 Personal 的有限试用，并把 AI 搜索标注为 Local AI。"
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
            "项目方说明": "0.15.0 发布说明提到 Ollama 模型和 PDF 图像读取",
            "限制": "未读到设置指南"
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
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**数据存放在哪里取决于工作区类型，而 PromptQuorum 未能读取隐私政策。**隐私和条款页面在 2026 年 12 月 22 日抓取时没有返回文本，PromptQuorum 也没有检查网络流量。"
        ],
        "items": [
          "官网称，自托管实例运行在你自己的基础设施上，厂商无法访问。",
          "云端工作区通过 AppFlowy 的服务器同步；发布说明称，在本地工作区创建新的仪表板小组件视图需要连接服务器。",
          "已阅读的页面没有说明云端方案中由谁处理 AI 请求。",
          "0.15.3 的会议提醒会查看已连接的 Google 日历；该连接为可选。",
          "App Store 列出的卖家是 APPFLOWY PTE. LTD；未读到写明公司所在国家的政策页面。"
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
            "a": "0.15.0 的发布说明提到 Ollama 模型，定价页在 Personal 的 AI 搜索中标注了 Local AI。PromptQuorum 未找到设置指南，使用前请先查阅文档。"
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
          "需要注意：隐私政策未能读取，已阅读页面没有记录本地 AI 的设置，免费版额度较小，自托管版本需要付费许可。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README 和许可。",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — 版本 0.15.0 至 0.15.3。",
          "[Pricing](https://appflowy.com/pricing) — 方案和限制。",
          "[Download](https://appflowy.com/download) — 平台和应用商店。",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — 自托管步骤。",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — 付费自托管许可。"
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-pt.webp",
    "title": "Análise do AppFlowy: espaço de trabalho de código aberto para notas e projetos, com autohospedagem opcional",
    "seoTitle": "Análise do AppFlowy: espaço de código aberto, AGPL-3.0, plano grátis",
    "intro": "O AppFlowy é um espaço de trabalho de código aberto para documentos, bancos de dados e projetos, feito com Flutter e Rust. Roda em macOS, Windows, Linux, iOS e Android, oferece um plano Personal gratuito e uma edição autohospedada e inclui recursos de IA. Esta análise cobre edições, IA e limites de privacidade.",
    "metaDescription": "O AppFlowy é um espaço AGPL-3.0 para documentos, bancos de dados e projetos no desktop e no celular, com plano grátis, Pro a US$ 12 por membro e edição autohospedada. Fontes conferidas.",
    "twitterDescription": "Análise do AppFlowy: alternativa de código aberto ao Notion com plano grátis, edição autohospedada e recursos de IA. Fontes conferidas, sem teste prático.",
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
    "leadAnswerBlock": "**O AppFlowy é um espaço de trabalho de código aberto para documentos, bancos de dados e projetos que roda em macOS, Windows, Linux, iOS e Android.** O cliente é AGPL-3.0, existe um plano Personal gratuito e uma edição autohospedada é vendida sob outra licença. Esta análise se baseia no repositório, no site e nas notas de versão, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O AppFlowy mantém meus dados no meu próprio computador?",
        "answer": "Só em parte. Os espaços na nuvem sincronizam pelos servidores do AppFlowy, enquanto, segundo o site, uma instância autohospedada fica na sua própria infraestrutura. As notas de versão também citam espaços locais, mas alguns recursos exigem conexão com um servidor.",
        "bullets": [
          "Cliente AGPL-3.0; plano Personal a US$ 0, Pro a US$ 12 por membro por mês com cobrança anual.",
          "Apps de desktop para macOS, Windows e Linux, mais apps para iOS e Android.",
          "Última versão lida: 0.15.3, publicada em 11 de dezembro de 2026."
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
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-appflowy"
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
          "As notas da versão 0.15.0 citam modelos do Ollama; a PromptQuorum não encontrou um guia para configurar modelos locais.",
          "Última versão lida: 0.15.3, publicada em 11 de dezembro de 2026."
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
            "AppFlowy": "0.15.3"
          },
          {
            "Atributo": "Publicada em",
            "AppFlowy": "11 de dezembro de 2026"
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
          "A versão 0.15.3 trouxe lembretes de reunião com o Google Agenda no macOS e no Windows e visões de bancos de dados vinculadas; a 0.15.0 trouxe painéis que combinam visões de vários bancos de dados."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**Os recursos de IA do AppFlowy fazem parte dos planos do espaço de trabalho, e as páginas lidas não descrevem como configurar modelos locais.** A página de preços lista notas de reunião com IA, transcrição com IA e respostas com IA como teste limitado no Personal e chama a busca com IA de Local AI."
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
            "Segundo o projeto": "As notas da 0.15.0 citam modelos do Ollama e leitura de imagens em PDF",
            "Limite": "Nenhum guia de configuração lido"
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
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Onde seus dados ficam depende do tipo de espaço de trabalho, e a PromptQuorum não conseguiu ler a política de privacidade.** As páginas de privacidade e termos não retornaram texto em 22 de dezembro de 2026, e a PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "Segundo o site, uma instância autohospedada roda na sua própria infraestrutura e o fornecedor não tem acesso a ela.",
          "Os espaços na nuvem sincronizam pelos servidores do AppFlowy; segundo as notas de versão, criar novas visões de widgets de painel em um espaço local exigia conexão com o servidor.",
          "As páginas lidas não citam o provedor que processa as solicitações de IA nos planos na nuvem.",
          "Os lembretes de reunião da 0.15.3 consultam um Google Agenda conectado; essa conexão é opcional.",
          "A App Store lista a APPFLOWY PTE. LTD como vendedora; nenhuma página de política que cite o país da empresa foi lida."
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
            "a": "As notas da versão 0.15.0 citam modelos do Ollama e a página de preços lista Local AI para a busca com IA no Personal. A PromptQuorum não encontrou um guia de configuração; consulte a documentação antes de depender disso."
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
          "As ressalvas: a política de privacidade não pôde ser lida, a configuração de IA local não está documentada nas páginas lidas, o plano grátis é pequeno e a edição autohospedada exige uma licença paga."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README e licença.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — versões 0.15.0 a 0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — planos e limites.",
          "[Download](https://appflowy.com/download) — plataformas e lojas.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — etapas de autohospedagem.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — licença autohospedada paga."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-ar.webp",
    "title": "مراجعة AppFlowy: مساحة عمل مفتوحة المصدر للملاحظات والمشاريع مع استضافة ذاتية اختيارية",
    "seoTitle": "مراجعة AppFlowy: مساحة عمل مفتوحة المصدر، AGPL-3.0، خطة مجانية",
    "intro": "AppFlowy مساحة عمل مفتوحة المصدر للمستندات وقواعد البيانات والمشاريع، مبنية بـ Flutter وRust. تعمل على macOS وWindows وLinux وiOS وAndroid، وتقدم خطة Personal مجانية ونسخة مستضافة ذاتيًا، وتتضمن ميزات ذكاء اصطناعي. تتناول هذه المراجعة النسخ والذكاء الاصطناعي وحدود الخصوصية.",
    "metaDescription": "AppFlowy مساحة عمل بترخيص AGPL-3.0 للمستندات وقواعد البيانات والمشاريع على الحاسوب والهاتف، مع خطة مجانية وPro بـ 12 دولارًا لكل عضو ونسخة مستضافة ذاتيًا. تم التحقق من المصادر.",
    "twitterDescription": "مراجعة AppFlowy: بديل مفتوح المصدر لـ Notion مع خطة مجانية ونسخة مستضافة ذاتيًا وميزات ذكاء اصطناعي. تم التحقق من المصادر دون اختبار عملي.",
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
    "leadAnswerBlock": "**AppFlowy مساحة عمل مفتوحة المصدر للمستندات وقواعد البيانات والمشاريع، تعمل على macOS وWindows وLinux وiOS وAndroid.** العميل بترخيص AGPL-3.0، وتوجد خطة Personal مجانية، وتُباع النسخة المستضافة ذاتيًا بترخيص منفصل. تستند هذه المراجعة إلى المستودع والموقع وملاحظات الإصدار، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتفظ AppFlowy ببياناتي على حاسوبي؟",
        "answer": "جزئيًا فقط. تتزامن مساحات العمل السحابية عبر خوادم AppFlowy، بينما يذكر الموقع أن النسخة المستضافة ذاتيًا تبقى على بنيتك التحتية. وتذكر ملاحظات الإصدار مساحات عمل محلية أيضًا، لكن بعض الميزات تحتاج إلى اتصال بخادم.",
        "bullets": [
          "العميل بترخيص AGPL-3.0؛ خطة Personal بسعر 0 دولار، وPro بـ 12 دولارًا لكل عضو شهريًا بالدفع السنوي.",
          "تطبيقات سطح المكتب لـ macOS وWindows وLinux، وتطبيقات iOS وAndroid.",
          "آخر إصدار تمت قراءته: 0.15.3، نُشر في 11 ديسمبر 2026."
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
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-appflowy"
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
          "تذكر ملاحظات الإصدار 0.15.0 نماذج Ollama؛ ولم تجد PromptQuorum دليلًا لإعداد النماذج المحلية.",
          "آخر إصدار تمت قراءته: 0.15.3، نُشر في 11 ديسمبر 2026."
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
            "AppFlowy": "0.15.3"
          },
          {
            "البند": "تاريخ النشر",
            "AppFlowy": "11 ديسمبر 2026"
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
          "أضاف الإصدار 0.15.3 تذكيرات اجتماعات عبر Google Calendar على macOS وWindows وعروض قواعد بيانات مرتبطة؛ وأضاف الإصدار 0.15.0 لوحات معلومات تجمع عروض عدة قواعد بيانات."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**ميزات الذكاء الاصطناعي في AppFlowy جزء من خطط مساحة العمل، والصفحات التي قُرئت لا تصف كيفية إعداد النماذج المحلية.** تدرج صفحة الأسعار ملاحظات الاجتماعات والنسخ النصي والإجابات بالذكاء الاصطناعي كتجربة محدودة في Personal، وتسمّي البحث بالذكاء الاصطناعي Local AI."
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
            "ما يذكره المشروع": "ملاحظات 0.15.0 تذكر نماذج Ollama وقراءة صور PDF",
            "الحد": "لم يُقرأ دليل إعداد"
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
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يعتمد مكان بياناتك على نوع مساحة العمل، ولم تتمكن PromptQuorum من قراءة سياسة الخصوصية.** لم تعد صفحتا الخصوصية والشروط أي نص عند جلبهما في 22 ديسمبر 2026، ولم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يذكر الموقع أن النسخة المستضافة ذاتيًا تعمل على بنيتك التحتية وأن المزوّد لا يصل إليها.",
          "تتزامن مساحات العمل السحابية عبر خوادم AppFlowy؛ وتذكر ملاحظات الإصدار أن إنشاء عروض عناصر جديدة للوحات المعلومات في مساحة محلية كان يتطلب اتصالًا بالخادم.",
          "الصفحات التي قُرئت لا تسمّي المزوّد الذي يعالج طلبات الذكاء الاصطناعي في الخطط السحابية.",
          "تفحص تذكيرات الاجتماعات في 0.15.3 حساب Google Calendar المتصل؛ وهذا الاتصال اختياري.",
          "يذكر App Store شركة APPFLOWY PTE. LTD كبائع؛ ولم تُقرأ صفحة سياسة تسمّي بلد الشركة."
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
            "a": "تذكر ملاحظات الإصدار 0.15.0 نماذج Ollama، وتدرج صفحة الأسعار Local AI للبحث بالذكاء الاصطناعي في Personal. لم تجد PromptQuorum دليل إعداد، فراجع الوثائق قبل الاعتماد على ذلك."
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
          "التحفظات: تعذّرت قراءة سياسة الخصوصية، وإعداد الذكاء الاصطناعي المحلي غير موثّق في الصفحات التي قُرئت، والخطة المجانية صغيرة، والنسخة المستضافة ذاتيًا تتطلب ترخيصًا مدفوعًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README والترخيص.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — الإصدارات من 0.15.0 إلى 0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — الخطط والحدود.",
          "[Download](https://appflowy.com/download) — المنصات والمتاجر.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — خطوات الاستضافة الذاتية.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — ترخيص النسخة المدفوعة المستضافة ذاتيًا."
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
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/appflowy-review-hero-ko.webp",
    "title": "AppFlowy 리뷰: 셀프 호스팅을 선택할 수 있는 오픈소스 노트·프로젝트 워크스페이스",
    "seoTitle": "AppFlowy 리뷰: 오픈소스 워크스페이스, AGPL-3.0, 무료 플랜",
    "intro": "AppFlowy는 문서, 데이터베이스, 프로젝트를 위한 오픈소스 워크스페이스로 Flutter와 Rust로 만들었습니다. macOS, Windows, Linux, iOS, Android에서 실행되며 무료 Personal 플랜과 셀프 호스팅 버전, AI 기능을 제공합니다. 이 리뷰는 에디션, AI, 개인정보 관련 한계를 다룹니다.",
    "metaDescription": "AppFlowy는 AGPL-3.0 워크스페이스로, 무료 플랜과 멤버당 $12의 Pro, 셀프 호스팅 버전을 제공합니다. 출처를 확인했습니다.",
    "twitterDescription": "AppFlowy 리뷰: 무료 플랜, 셀프 호스팅 버전, AI 기능을 갖춘 오픈소스 Notion 대안. 출처 확인, 직접 테스트하지 않음.",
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
    "leadAnswerBlock": "**AppFlowy는 문서, 데이터베이스, 프로젝트를 위한 오픈소스 워크스페이스로, macOS, Windows, Linux, iOS, Android에서 실행됩니다.** 클라이언트는 AGPL-3.0이고 무료 Personal 플랜이 있으며, 셀프 호스팅 버전은 별도 라이선스로 판매됩니다. 이 리뷰는 저장소, 웹사이트, 릴리스 노트를 바탕으로 했으며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AppFlowy는 데이터를 내 컴퓨터에 보관하나요?",
        "answer": "일부만 그렇습니다. 클라우드 워크스페이스는 AppFlowy 서버를 거쳐 동기화되며, 웹사이트에 따르면 셀프 호스팅 인스턴스는 직접 운영하는 인프라에 남습니다. 릴리스 노트에는 로컬 워크스페이스도 나오지만 일부 기능은 서버 연결이 필요합니다.",
        "bullets": [
          "클라이언트는 AGPL-3.0, Personal 플랜은 $0, Pro는 멤버당 월 $12(연간 결제).",
          "macOS, Windows, Linux 데스크톱 앱과 iOS, Android 앱 제공.",
          "확인한 최신 릴리스: 0.15.3, 2026년 12월 11일 공개."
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
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-appflowy"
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
          "0.15.0 릴리스 노트에 Ollama 모델이 언급되지만, 로컬 모델 설정 안내는 PromptQuorum에서 찾지 못했습니다.",
          "확인한 최신 릴리스: 0.15.3, 2026년 12월 11일 공개."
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
            "AppFlowy": "0.15.3"
          },
          {
            "항목": "공개일",
            "AppFlowy": "2026년 12월 11일"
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
          "0.15.3은 macOS와 Windows에서 Google 캘린더 기반 회의 알림과 연결된 데이터베이스 보기를 추가했고, 0.15.0은 여러 데이터베이스의 보기를 합치는 대시보드를 추가했습니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**AppFlowy의 AI 기능은 워크스페이스 플랜에 포함되어 있으며, 확인한 페이지에는 로컬 모델 설정 방법이 나와 있지 않습니다.** 가격 페이지는 AI 회의 노트, AI 전사, AI 답변을 Personal의 제한된 체험으로 표시하고 AI 검색을 Local AI로 적고 있습니다."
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
            "프로젝트 설명": "0.15.0 릴리스 노트에 Ollama 모델과 PDF 이미지 읽기 언급",
            "한계": "설정 안내는 확인하지 못함"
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
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**데이터가 어디에 저장되는지는 워크스페이스 유형에 따라 다르며, PromptQuorum은 개인정보 처리방침을 읽지 못했습니다.** 개인정보와 이용약관 페이지는 2026년 12월 22일에 가져왔을 때 본문을 돌려주지 않았고, PromptQuorum은 네트워크 트래픽도 검사하지 않았습니다."
        ],
        "items": [
          "웹사이트에 따르면 셀프 호스팅 인스턴스는 직접 운영하는 인프라에서 실행되며 공급업체는 접근할 수 없습니다.",
          "클라우드 워크스페이스는 AppFlowy 서버를 거쳐 동기화되며, 릴리스 노트에 따르면 로컬 워크스페이스에서 새 대시보드 위젯 보기를 만들려면 서버 연결이 필요했습니다.",
          "확인한 페이지에는 클라우드 플랜에서 AI 요청을 처리하는 제공자 이름이 나와 있지 않습니다.",
          "0.15.3의 회의 알림은 연결된 Google 캘린더를 확인하며, 이 연결은 선택 사항입니다.",
          "App Store 판매자는 APPFLOWY PTE. LTD로 표시되며, 회사 소재 국가를 밝힌 정책 페이지는 읽지 못했습니다."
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
            "a": "0.15.0 릴리스 노트에 Ollama 모델이 언급되고, 가격 페이지는 Personal의 AI 검색에 Local AI를 표시합니다. 설정 안내를 찾지 못했으니 의존하기 전에 문서를 확인하십시오."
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
          "유의할 점은 개인정보 처리방침을 읽지 못했고, 확인한 페이지에 로컬 AI 설정이 문서화되어 있지 않으며, 무료 플랜이 작고, 셀프 호스팅 버전에는 유료 라이선스가 필요하다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/AppFlowy-IO/AppFlowy) — README와 라이선스.",
          "[Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) — 버전 0.15.0~0.15.3.",
          "[Pricing](https://appflowy.com/pricing) — 플랜과 한도.",
          "[Download](https://appflowy.com/download) — 플랫폼과 스토어.",
          "[Self-hosting guide](https://appflowy.com/docs/Step-by-step-Self-Hosting-Guide---From-Zero-to-Production) — 셀프 호스팅 절차.",
          "[AppFlowy-Cloud licence agreement](https://github.com/AppFlowy-IO/AppFlowy-Cloud/blob/main/SELF_HOST_LICENSE_AGREEMENT.md) — 유료 셀프 호스팅 라이선스."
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
