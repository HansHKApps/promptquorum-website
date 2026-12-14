// Locul review (Ertiqah LLC), desktop app for scheduled AI bots with a memory built from notes; Mac and Windows
// Slug: locul-review
// Facts read 2026-12-14: locul.ai (home, pricing, download, about, release notes, downloads.json), locul.ai/privacy (dated 2026-12-14), /terms (2026-11-04), help.locul.ai articles.
// Where the homepage ("Nothing goes to our servers") and the privacy policy differ, the policy is followed and attributed. Not hands-on tested, no network capture.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-en.webp",
    "title": "Locul Review: Scheduled AI Bots on Mac and Windows",
    "seoTitle": "Locul Review: Price, Local Models and Data Privacy",
    "intro": "Locul is a desktop app for Mac and Windows from Ertiqah LLC that runs AI bots on a schedule and builds a searchable memory from your notes. It can use a Claude, ChatGPT or Grok plan you already have, a hosted model, or a model on your own computer. This review covers what the company documents, what reaches its servers and what stays unverified.",
    "metaDescription": "Locul runs scheduled AI bots on Mac and Windows with cloud or local models. Free plan, paid sync from $12 a month, and what its privacy policy says.",
    "twitterDescription": "Review of Locul: scheduled AI bots, memory from your notes, local or cloud models. Based on public sources, not hands-on tested.",
    "audience": "Mac and Windows users who want recurring AI jobs and a shared memory across AI tools, and want to know what goes to the cloud.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul review",
      "locul app",
      "locul ai",
      "scheduled ai agents desktop",
      "ai memory app mac",
      "local ai bots windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Locul is a desktop app for Mac and Windows in which AI bots run recurring jobs and share a memory built from your notes.** It is a hybrid tool: the bots can run on cloud AI or on a local model, and by the company’s own privacy policy, a signed-in user’s data reaches its servers unless the settings are changed. This review covers version 1.0.100 of 14 December 2026 and was not hands-on tested.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Locul worth trying if you care about keeping data local?",
        "answer": "It is worth a free try if you want scheduled bots and can set it up deliberately. For local use, change both the storage setting and the AI model; the defaults described by the company use its cloud.",
        "bullets": [
          "Choose Local-only under Cloud and local so memories are not backed up.",
          "Pick your own server, such as Ollama or LM Studio, as the model.",
          "Check the usage-count switch under Privacy and storage."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get the App",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-the-app"
      },
      {
        "label": "Price",
        "anchor": "pricing"
      },
      {
        "label": "Local and Cloud Data",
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
            "text": "Locul schedules AI bots on your Mac or PC and gives them, and other AI apps, a memory built from your notes."
          },
          {
            "type": "plain-terms",
            "text": "You give a bot a repeating job; it prepares drafts and, per the company, waits for your approval."
          }
        ],
        "items": [
          "Price: free for individuals; paid cloud and team plans start at $12 a month.",
          "Models: a Claude, ChatGPT or Grok subscription, a provider key, or a local model server.",
          "Local is a setting, not the default: managed AI and memory backup can send data to Locul.",
          "Code: closed source, owned by Ertiqah LLC of Delaware, USA.",
          "Platforms: Mac (Apple Silicon and Intel) and 64-bit Windows.",
          "Account: an email or Google sign-in is needed, also on the free plan."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get the App",
        "content": [
          "**Locul is an installer download for Mac and Windows; the company says there is no phone, tablet or Linux version today.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "macOS, Apple Silicon",
            "Link": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "Item": "macOS, Intel",
            "Link": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "Item": "Windows 10/11, 64-bit",
            "Link": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "Item": "Website",
            "Link": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "Files of version 1.0.100. The company says Windows may show a \"Windows protected your PC\" warning because the app is new."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Locul"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Locul": "1.0.100"
          },
          {
            "Attribute": "Last updated",
            "Locul": "14 December 2026 (release notes)"
          },
          {
            "Attribute": "Where it runs",
            "Locul": "Desktop app; models in the cloud or local"
          },
          {
            "Attribute": "Works with local models",
            "Locul": "Yes: Ollama, LM Studio, llama.cpp, vLLM, Jan"
          },
          {
            "Attribute": "Memory",
            "Locul": "From notes and chats; readable by other AI apps over MCP"
          },
          {
            "Attribute": "Actions",
            "Locul": "Bots draft, then wait for approval, per the company"
          },
          {
            "Attribute": "Voice",
            "Locul": "Dictation, processed by Deepgram"
          },
          {
            "Attribute": "License",
            "Locul": "Proprietary"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "What It Is",
        "content": [
          "**Locul combines two things: bots that do repeating jobs on a timetable, and a memory that those bots and your other AI apps can read.** A bot has its own folder, notes and routine, such as every weekday at 8. The company says routines keep running when the window is closed and that nothing is posted or sent without approval.",
          "The memory is built from notes and files you point Locul at, and from what you tell a bot. Claude Desktop, Claude Code, Codex, Cursor and others can connect to it through MCP. There is also a marketplace of ready-made bots.",
          "Local models need tool support, and the help pages say chat-only models are left out of the list. PromptQuorum did not install the app, so it rates neither the quality of the bots nor their speed."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Price",
        "content": [
          "**The app is free for individuals with up to 1,000 memories stored on the computer.** Personal Cloud, with 10,000 memories, sync and web access for AI apps, costs $12 a month or $99 a year. Team costs $199 a month or $1,990 a year for 5 seats, each further seat $39 a month, with a 14-day trial that needs a card.",
          "Prices are in US dollars and exclude VAT. A Claude, ChatGPT or Grok subscription, or a provider’s API use, is billed separately by that company."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Local and Cloud Data",
        "content": [
          "**The homepage says \"Nothing goes to our servers\"; the privacy policy of 14 December 2026 is more limited.** It says your note files stay on the computer, but lists these transfers:"
        ],
        "items": [
          "Managed AI, the default when you are signed in and have not chosen another option: note text goes to Locul’s servers and on to models reached through OpenRouter, and is deleted after processing, normally within about two hours.",
          "Cloud backup, on by default when signed in: memory texts, note titles and locations are stored in your account until you switch to Local-only.",
          "Bots on Claude, ChatGPT or Grok: that provider processes the chat.",
          "Device details and usage events are sent when signed in, whether or not backup is on; daily bot counts can be switched off.",
          "With Local-only storage and a local model, the policy says nothing from your notes leaves the computer. PromptQuorum did not check this."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "content": [
          "Three other directory tools that also work from your own notes or files are the natural comparison."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price and license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Locul",
            "Platforms": "Mac, Windows",
            "Price and license": "Free and paid plans, closed source",
            "Key difference": "Scheduled bots and a marketplace"
          },
          {
            "App": "[Rowboat](/power-local-llm/rowboat-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, web",
            "Price and license": "Free, Apache-2.0",
            "Key difference": "Open source; notes graph in Markdown"
          },
          {
            "App": "[Sentient OS](/power-local-llm/sentient-os-review)",
            "Platforms": "Mac",
            "Price and license": "Free, AGPL-3.0",
            "Key difference": "Built-in on-device model"
          },
          {
            "App": "[Khoj](/power-local-llm/khoj-ai-second-brain-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price and license": "Free, AGPL 3.0",
            "Key difference": "Self-hostable document chat"
          }
        ],
        "note": "Third-party features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Can I use Locul without a Claude or ChatGPT subscription?",
            "a": "Yes. The help pages describe using your own model server or a hosted open-model provider with your own key."
          },
          {
            "q": "Is there a Linux or phone version?",
            "a": "Not today, according to the company. The download page invites Linux users to ask to be told when one is ready."
          },
          {
            "q": "Can web AI apps read the Locul memory?",
            "a": "Only through Locul’s cloud, which the pricing page puts in the paid plans. Apps on the same computer connect directly."
          },
          {
            "q": "Are my notes used for AI training?",
            "a": "The privacy policy says Locul does not train models on notes or memories. A provider you connect yourself has its own terms."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Locul looks useful if you want recurring AI jobs with approval steps and already pay for Claude, ChatGPT or Grok. The free plan is enough to find out.",
          "The reservations: the code is closed, local use depends on settings you must change, the homepage wording is broader than the privacy policy, and nothing here was tested. If open source matters more, look at the alternatives."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): features, platforms, version and prices.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): data handling, ownership and company address.",
          "[Release notes](https://locul.ai/release-notes/): version and release date.",
          "[Locul Help Center](https://help.locul.ai/): local models, storage settings and sign-in."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Rowboat](/power-local-llm/rowboat-review): an open-source AI coworker with a Markdown memory.",
          "[Sentient OS](/power-local-llm/sentient-os-review): a Mac assistant with a built-in model.",
          "[Khoj](/power-local-llm/khoj-ai-second-brain-review): a self-hostable second brain.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-de.webp",
    "title": "Locul im Überblick: Geplante KI-Bots für Mac und Windows",
    "seoTitle": "Locul Rezension: Preis, lokale Modelle und Datenschutz",
    "intro": "Locul ist eine Desktop-App für Mac und Windows von Ertiqah LLC, die KI-Bots nach Zeitplan ausführt und aus Ihren Notizen ein durchsuchbares Gedächtnis aufbaut. Sie kann ein vorhandenes Claude-, ChatGPT- oder Grok-Abo, ein gehostetes Modell oder ein Modell auf Ihrem Rechner nutzen. Diese Rezension zeigt, was der Anbieter dokumentiert, was seine Server erreicht und was ungeprüft bleibt.",
    "metaDescription": "Locul führt geplante KI-Bots auf Mac und Windows mit Cloud- oder lokalen Modellen aus. Gratisplan, Sync ab 12 $ im Monat und die Datenschutzerklärung.",
    "twitterDescription": "Rezension zu Locul: geplante KI-Bots, Gedächtnis aus Notizen, lokale oder Cloud-Modelle. Öffentliche Quellen, nicht selbst getestet.",
    "audience": "Mac- und Windows-Nutzer, die wiederkehrende KI-Aufgaben und ein gemeinsames Gedächtnis wünschen und wissen wollen, was in die Cloud geht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul test",
      "locul app",
      "locul ki",
      "geplante ki agenten desktop",
      "ki gedächtnis app mac",
      "lokale ki bots windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Locul ist eine Desktop-App für Mac und Windows, in der KI-Bots wiederkehrende Aufgaben erledigen und ein aus Ihren Notizen erstelltes Gedächtnis teilen.** Es ist ein Hybrid-Werkzeug: Die Bots können mit Cloud-KI oder einem lokalen Modell laufen, und laut der eigenen Datenschutzerklärung erreichen Daten angemeldeter Nutzer die Server des Anbieters, sofern die Einstellungen nicht geändert werden. Die Rezension behandelt Version 1.0.100 vom 14. Dezember 2026; die App wurde nicht selbst getestet.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Locul, wenn Ihnen lokale Daten wichtig sind?",
        "answer": "Ein Gratisversuch lohnt sich, wenn Sie geplante Bots möchten und bewusst konfigurieren. Für den lokalen Betrieb ändern Sie Speicherort und KI-Modell; die vom Anbieter beschriebenen Voreinstellungen nutzen seine Cloud.",
        "bullets": [
          "Wählen Sie unter Cloud and local die Option Local-only, damit keine Erinnerungen gesichert werden.",
          "Stellen Sie als Modell einen eigenen Server ein, etwa Ollama oder LM Studio.",
          "Prüfen Sie den Schalter für Nutzungszahlen unter Privacy and storage."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "App laden",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App ist",
        "anchor": "what-is-the-app"
      },
      {
        "label": "Preis",
        "anchor": "pricing"
      },
      {
        "label": "Lokale und Cloud-Daten",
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
            "text": "Locul plant KI-Bots auf Ihrem Mac oder PC und gibt ihnen und anderen KI-Apps ein Gedächtnis aus Ihren Notizen."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben einem Bot eine wiederkehrende Aufgabe; er bereitet Entwürfe vor und wartet laut Anbieter auf Ihre Freigabe."
          }
        ],
        "items": [
          "Preis: kostenlos für Einzelpersonen; bezahlte Cloud- und Teampläne ab 12 $ im Monat.",
          "Modelle: Claude-, ChatGPT- oder Grok-Abo, eigener API-Schlüssel oder lokaler Modellserver.",
          "Lokal ist eine Einstellung, nicht die Voreinstellung: Verwaltete KI und Backup können Daten an Locul senden.",
          "Code: Closed Source, im Eigentum von Ertiqah LLC aus Delaware, USA.",
          "Plattformen: Mac (Apple Silicon und Intel) und 64-Bit-Windows.",
          "Konto: Anmeldung per E-Mail oder Google ist auch im Gratisplan nötig."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "App laden",
        "content": [
          "**Locul wird als Installationsdatei für Mac und Windows geladen; laut Anbieter gibt es derzeit keine Version für Handy, Tablet oder Linux.**"
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "macOS, Apple Silicon",
            "Link": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "Eintrag": "macOS, Intel",
            "Link": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "Eintrag": "Windows 10/11, 64 Bit",
            "Link": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "Eintrag": "Website",
            "Link": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "Dateien der Version 1.0.100. Laut Anbieter kann Windows „Windows protected your PC“ anzeigen, weil die App neu ist."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Locul"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Locul": "1.0.100"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Locul": "14. Dezember 2026 (Versionshinweise)"
          },
          {
            "Merkmal": "Wo es läuft",
            "Locul": "Desktop-App; Modelle in der Cloud oder lokal"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Locul": "Ja: Ollama, LM Studio, llama.cpp, vLLM, Jan"
          },
          {
            "Merkmal": "Gedächtnis",
            "Locul": "Aus Notizen und Chats; per MCP für andere KI-Apps lesbar"
          },
          {
            "Merkmal": "Aktionen",
            "Locul": "Bots entwerfen und warten laut Anbieter auf Freigabe"
          },
          {
            "Merkmal": "Sprache",
            "Locul": "Diktat, verarbeitet von Deepgram"
          },
          {
            "Merkmal": "Lizenz",
            "Locul": "Proprietär"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "Was die App ist",
        "content": [
          "**Locul verbindet zwei Dinge: Bots, die wiederkehrende Aufgaben nach Zeitplan erledigen, und ein Gedächtnis, das diese Bots und Ihre anderen KI-Apps lesen können.** Jeder Bot hat einen eigenen Ordner, Notizen und eine Routine, etwa werktags um 8 Uhr. Laut Anbieter laufen Routinen auch bei geschlossenem Fenster, und ohne Freigabe wird nichts veröffentlicht oder gesendet.",
          "Das Gedächtnis entsteht aus Notizen und Dateien, auf die Sie Locul verweisen, und aus dem, was Sie einem Bot sagen. Claude Desktop, Claude Code, Codex, Cursor und weitere lassen sich per MCP verbinden. Außerdem gibt es einen Marktplatz für fertige Bots.",
          "Lokale Modelle müssen Werkzeuge nutzen können; reine Chat-Modelle erscheinen laut Hilfeseiten nicht in der Liste. PromptQuorum hat die App nicht installiert und bewertet daher weder Qualität noch Tempo der Bots."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis",
        "content": [
          "**Die App ist für Einzelpersonen mit bis zu 1.000 lokal gespeicherten Erinnerungen kostenlos.** Personal Cloud mit 10.000 Erinnerungen, Sync und Web-Zugriff für KI-Apps kostet 12 $ im Monat oder 99 $ im Jahr. Team kostet 199 $ im Monat oder 1.990 $ im Jahr für 5 Plätze, jeder weitere Platz 39 $ im Monat, mit 14-tägiger Testphase gegen Kartenangabe.",
          "Die Preise gelten in US-Dollar ohne Mehrwertsteuer. Ein Claude-, ChatGPT- oder Grok-Abo oder die API-Nutzung rechnet der jeweilige Anbieter separat ab."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Lokale und Cloud-Daten",
        "content": [
          "**Die Startseite sagt „Nothing goes to our servers“; die Datenschutzerklärung vom 14. Dezember 2026 schränkt das ein.** Ihre Notizdateien bleiben demnach auf dem Rechner, sie nennt aber diese Übertragungen:"
        ],
        "items": [
          "Verwaltete KI, voreingestellt, wenn Sie angemeldet sind und nichts anderes gewählt haben: Notiztext geht an die Server von Locul und weiter an Modelle über OpenRouter und wird nach der Verarbeitung gelöscht, normalerweise nach etwa zwei Stunden.",
          "Cloud-Backup, bei Anmeldung voreingestellt: Erinnerungstexte, Notiztitel und Speicherorte liegen in Ihrem Konto, bis Sie auf Local-only wechseln.",
          "Bots mit Claude, ChatGPT oder Grok: Dieser Anbieter verarbeitet den Chat.",
          "Gerätedaten und Nutzungsereignisse werden bei Anmeldung auch ohne Backup gesendet; tägliche Bot-Zahlen sind abschaltbar.",
          "Mit Local-only und lokalem Modell verlässt laut Erklärung nichts aus Ihren Notizen den Rechner. PromptQuorum hat das nicht geprüft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen",
        "content": [
          "Naheliegend ist der Vergleich mit drei Werkzeugen aus dem Verzeichnis, die ebenfalls mit eigenen Notizen oder Dateien arbeiten."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preis und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "Locul",
            "Plattformen": "Mac, Windows",
            "Preis und Lizenz": "Gratis und Bezahlpläne, Closed Source",
            "Wichtigster Unterschied": "Geplante Bots und Marktplatz"
          },
          {
            "App": "[Rowboat](/de/power-local-llm/rowboat-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Web",
            "Preis und Lizenz": "Gratis, Apache-2.0",
            "Wichtigster Unterschied": "Open Source; Notizgraph in Markdown"
          },
          {
            "App": "[Sentient OS](/de/power-local-llm/sentient-os-review)",
            "Plattformen": "Mac",
            "Preis und Lizenz": "Gratis, AGPL-3.0",
            "Wichtigster Unterschied": "Eingebautes On-Device-Modell"
          },
          {
            "App": "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis und Lizenz": "Gratis, AGPL 3.0",
            "Wichtigster Unterschied": "Selbst hostbarer Dokumentenchat"
          }
        ],
        "note": "Funktionen und Preise Dritter ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Geht Locul ohne Claude- oder ChatGPT-Abo?",
            "a": "Ja. Die Hilfeseiten beschreiben die Nutzung eines eigenen Modellservers oder eines Open-Model-Anbieters mit eigenem Schlüssel."
          },
          {
            "q": "Gibt es eine Linux- oder Handy-Version?",
            "a": "Laut Anbieter derzeit nicht. Auf der Download-Seite können Linux-Nutzer um Benachrichtigung bitten."
          },
          {
            "q": "Können KI-Apps im Web das Locul-Gedächtnis lesen?",
            "a": "Nur über die Cloud von Locul, die laut Preisseite zu den Bezahlplänen gehört. Apps auf demselben Rechner verbinden sich direkt."
          },
          {
            "q": "Werden meine Notizen zum KI-Training genutzt?",
            "a": "Laut Datenschutzerklärung trainiert Locul keine Modelle mit Notizen oder Erinnerungen. Für selbst verbundene Anbieter gelten deren Bedingungen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Locul wirkt nützlich, wenn Sie wiederkehrende KI-Aufgaben mit Freigabeschritten möchten und bereits für Claude, ChatGPT oder Grok zahlen. Zum Ausprobieren reicht der Gratisplan.",
          "Die Vorbehalte: Der Code ist nicht offen, lokaler Betrieb erfordert geänderte Einstellungen, die Startseite formuliert weiter als die Datenschutzerklärung, und nichts wurde getestet. Ist Open Source wichtiger, sehen Sie sich die Alternativen an."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): Funktionen, Plattformen, Version und Preise.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): Datenverarbeitung, Eigentümer und Firmenanschrift.",
          "[Release notes](https://locul.ai/release-notes/): Version und Veröffentlichungsdatum.",
          "[Locul Help Center](https://help.locul.ai/): lokale Modelle, Speichereinstellungen und Anmeldung."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Rowboat](/de/power-local-llm/rowboat-review): ein quelloffener KI-Kollege mit Markdown-Gedächtnis.",
          "[Sentient OS](/de/power-local-llm/sentient-os-review): ein Mac-Assistent mit eingebautem Modell.",
          "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review): ein selbst hostbares Zweitgehirn.",
          "[Local AI Software Directory](/de/directory): weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-es.webp",
    "title": "Reseña de Locul: bots de IA programados en Mac y Windows",
    "seoTitle": "Reseña de Locul: precio, modelos locales y privacidad",
    "intro": "Locul es una app de escritorio para Mac y Windows de Ertiqah LLC que ejecuta bots de IA según un horario y crea una memoria consultable a partir de tus notas. Puede usar tu plan de Claude, ChatGPT o Grok, un modelo alojado o un modelo en tu ordenador. Esta reseña recoge lo que documenta la empresa, qué llega a sus servidores y qué queda sin verificar.",
    "metaDescription": "Locul ejecuta bots de IA programados en Mac y Windows con modelos en la nube o locales. Plan gratis, sync desde $12 al mes y su política de privacidad.",
    "twitterDescription": "Reseña de Locul: bots de IA programados, memoria a partir de notas, modelos locales o en la nube. Fuentes públicas, sin prueba práctica.",
    "audience": "Usuarios de Mac y Windows que quieren tareas de IA recurrentes y una memoria común, y saber qué va a la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul reseña",
      "locul app",
      "locul ia",
      "agentes de ia programados",
      "app de memoria ia mac",
      "bots de ia local windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Locul es una app de escritorio para Mac y Windows en la que bots de IA hacen tareas recurrentes y comparten una memoria creada a partir de tus notas.** Es una herramienta híbrida: los bots pueden usar IA en la nube o un modelo local y, según su propia política de privacidad, los datos de un usuario con sesión iniciada llegan a sus servidores salvo que cambies los ajustes. La reseña cubre la versión 1.0.100 del 14 de diciembre de 2026; no hicimos prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena Locul si quieres mantener tus datos en local?",
        "answer": "Merece una prueba gratuita si quieres bots programados y lo configuras con cuidado. Para usarlo en local, cambia el almacenamiento y el modelo; los valores predeterminados que describe la empresa usan su nube.",
        "bullets": [
          "Elige Local-only en Cloud and local para que no se copien las memorias.",
          "Selecciona como modelo un servidor propio, como Ollama o LM Studio.",
          "Revisa el interruptor de recuentos de uso en Privacy and storage."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir la app",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-the-app"
      },
      {
        "label": "Precio",
        "anchor": "pricing"
      },
      {
        "label": "Datos locales y en la nube",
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
            "text": "Locul programa bots de IA en tu Mac o PC y les da, a ellos y a otras apps de IA, una memoria creada con tus notas."
          },
          {
            "type": "plain-terms",
            "text": "Le encargas a un bot una tarea repetida; prepara borradores y, según la empresa, espera tu aprobación."
          }
        ],
        "items": [
          "Precio: gratis para particulares; los planes de pago en la nube y de equipo empiezan en $12 al mes.",
          "Modelos: suscripción de Claude, ChatGPT o Grok, clave de un proveedor o servidor de modelos local.",
          "Lo local es un ajuste, no lo predeterminado: la IA gestionada y la copia pueden enviar datos a Locul.",
          "Código: cerrado, propiedad de Ertiqah LLC, de Delaware (EE. UU.).",
          "Plataformas: Mac (Apple Silicon e Intel) y Windows de 64 bits.",
          "Cuenta: hay que entrar con correo o Google, también en el plan gratis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir la app",
        "content": [
          "**Locul se descarga como instalador para Mac y Windows; la empresa dice que hoy no hay versión para móvil, tableta ni Linux.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "macOS, Apple Silicon",
            "Enlace": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "Elemento": "macOS, Intel",
            "Enlace": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "Elemento": "Windows 10/11, 64 bits",
            "Enlace": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "Elemento": "Sitio web",
            "Enlace": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "Archivos de la versión 1.0.100. La empresa advierte que Windows puede mostrar «Windows protected your PC» porque la app es nueva."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Locul"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Locul": "1.0.100"
          },
          {
            "Característica": "Última actualización",
            "Locul": "14 de diciembre de 2026 (notas de versión)"
          },
          {
            "Característica": "Dónde se ejecuta",
            "Locul": "App de escritorio; modelos en la nube o locales"
          },
          {
            "Característica": "Modelos locales",
            "Locul": "Sí: Ollama, LM Studio, llama.cpp, vLLM, Jan"
          },
          {
            "Característica": "Memoria",
            "Locul": "De notas y chats; legible por otras apps de IA vía MCP"
          },
          {
            "Característica": "Acciones",
            "Locul": "Los bots redactan y esperan aprobación, según la empresa"
          },
          {
            "Característica": "Voz",
            "Locul": "Dictado, procesado por Deepgram"
          },
          {
            "Característica": "Licencia",
            "Locul": "Propietaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "Qué es",
        "content": [
          "**Locul une dos cosas: bots que hacen tareas repetidas según un horario y una memoria que esos bots y tus otras apps de IA pueden leer.** Cada bot tiene su carpeta, sus notas y su rutina, por ejemplo cada día laborable a las 8. La empresa dice que las rutinas siguen con la ventana cerrada y que nada se publica ni se envía sin aprobación.",
          "La memoria se crea con las notas y archivos que indiques y con lo que le cuentas a un bot. Claude Desktop, Claude Code, Codex, Cursor y otros pueden conectarse mediante MCP. También hay un mercado de bots ya preparados.",
          "Los modelos locales necesitan admitir herramientas; según la ayuda, los de solo chat no aparecen en la lista. PromptQuorum no instaló la app, así que no valora ni la calidad ni la velocidad de los bots."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio",
        "content": [
          "**La app es gratis para particulares con hasta 1.000 memorias guardadas en el ordenador.** Personal Cloud, con 10.000 memorias, sincronización y acceso web para apps de IA, cuesta $12 al mes o $99 al año. Team cuesta $199 al mes o $1,990 al año por 5 puestos, cada puesto extra $39 al mes, con una prueba de 14 días que pide tarjeta.",
          "Los precios son en dólares estadounidenses y sin IVA. La suscripción de Claude, ChatGPT o Grok, o el uso de una API, lo cobra aparte cada proveedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos locales y en la nube",
        "content": [
          "**La portada dice «Nothing goes to our servers»; la política de privacidad del 14 de diciembre de 2026 es más limitada.** Indica que tus archivos de notas se quedan en el ordenador, pero enumera estas transferencias:"
        ],
        "items": [
          "IA gestionada, la opción por defecto si has iniciado sesión y no has elegido otra: el texto de las notas va a los servidores de Locul y a modelos accedidos por OpenRouter, y se borra tras procesarlo, normalmente en unas dos horas.",
          "Copia en la nube, activa por defecto con la sesión iniciada: los textos de las memorias, los títulos y la ubicación de las notas quedan en tu cuenta hasta que pases a Local-only.",
          "Bots con Claude, ChatGPT o Grok: ese proveedor procesa el chat.",
          "Con sesión iniciada se envían datos del equipo y eventos de uso, haya copia o no; los recuentos diarios de bots se pueden desactivar.",
          "Con Local-only y un modelo local, la política dice que nada de tus notas sale del ordenador. PromptQuorum no lo comprobó."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "content": [
          "La comparación natural son tres herramientas del directorio que también trabajan con tus notas o archivos."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Precio y licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "Locul",
            "Plataformas": "Mac, Windows",
            "Precio y licencia": "Plan gratis y de pago, código cerrado",
            "Diferencia principal": "Bots programados y mercado de bots"
          },
          {
            "App": "[Rowboat](/es/power-local-llm/rowboat-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, web",
            "Precio y licencia": "Gratis, Apache-2.0",
            "Diferencia principal": "Código abierto; grafo de notas en Markdown"
          },
          {
            "App": "[Sentient OS](/es/power-local-llm/sentient-os-review)",
            "Plataformas": "Mac",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia principal": "Modelo integrado en el dispositivo"
          },
          {
            "App": "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio y licencia": "Gratis, AGPL 3.0",
            "Diferencia principal": "Chat de documentos autoalojable"
          }
        ],
        "note": "Las funciones y precios de terceros cambian; revisa cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar Locul sin suscripción de Claude o ChatGPT?",
            "a": "Sí. La ayuda describe el uso de un servidor de modelos propio o de un proveedor de modelos abiertos con tu clave."
          },
          {
            "q": "¿Hay versión para Linux o móvil?",
            "a": "Hoy no, según la empresa. La página de descarga invita a los usuarios de Linux a pedir aviso."
          },
          {
            "q": "¿Pueden las apps de IA web leer la memoria de Locul?",
            "a": "Solo a través de la nube de Locul, que la página de precios sitúa en los planes de pago. Las apps del mismo ordenador se conectan directamente."
          },
          {
            "q": "¿Se usan mis notas para entrenar IA?",
            "a": "La política de privacidad dice que Locul no entrena modelos con notas ni memorias. Un proveedor que conectes tiene sus propias condiciones."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Locul parece útil si quieres tareas de IA recurrentes con aprobación y ya pagas Claude, ChatGPT o Grok. El plan gratis basta para comprobarlo.",
          "Las reservas: el código es cerrado, el uso local exige cambiar ajustes, la portada promete más que la política de privacidad y nada se ha probado. Si prefieres código abierto, mira las alternativas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): funciones, plataformas, versión y precios.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): tratamiento de datos, titularidad y dirección.",
          "[Release notes](https://locul.ai/release-notes/): versión y fecha de publicación.",
          "[Locul Help Center](https://help.locul.ai/): modelos locales, ajustes de almacenamiento e inicio de sesión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Rowboat](/es/power-local-llm/rowboat-review): un compañero de IA de código abierto con memoria en Markdown.",
          "[Sentient OS](/es/power-local-llm/sentient-os-review): un asistente para Mac con modelo integrado.",
          "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review): un segundo cerebro autoalojable.",
          "[Local AI Software Directory](/es/directory): más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-fr.webp",
    "title": "Avis sur Locul : des bots IA planifiés sur Mac et Windows",
    "seoTitle": "Avis Locul : prix, modèles locaux et confidentialité",
    "intro": "Locul est une application de bureau pour Mac et Windows, éditée par Ertiqah LLC, qui exécute des bots IA selon un planning et construit une mémoire consultable à partir de vos notes. Elle utilise au choix votre abonnement Claude, ChatGPT ou Grok, un modèle hébergé ou un modèle sur votre ordinateur. Voici ce que l’éditeur documente, ce qui atteint ses serveurs et ce qui reste non vérifié.",
    "metaDescription": "Locul lance des bots IA planifiés sur Mac et Windows, en cloud ou en local. Offre gratuite, synchro dès 12 $ par mois et politique de confidentialité.",
    "twitterDescription": "Avis sur Locul : bots IA planifiés, mémoire issue de vos notes, modèles locaux ou cloud. Sources publiques, sans test pratique.",
    "audience": "Utilisateurs de Mac et Windows qui veulent des tâches IA récurrentes et une mémoire commune, et savoir ce qui part dans le cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul avis",
      "application locul",
      "locul ia",
      "agents ia planifiés",
      "application mémoire ia mac",
      "bots ia locaux windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Locul est une application de bureau pour Mac et Windows où des bots IA effectuent des tâches récurrentes et partagent une mémoire tirée de vos notes.** C’est un outil hybride : les bots tournent avec une IA cloud ou un modèle local et, selon sa propre politique de confidentialité, les données d’un utilisateur connecté atteignent ses serveurs tant que les réglages ne sont pas modifiés. Cet avis porte sur la version 1.0.100 du 14 décembre 2026, sans test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Locul vaut-il un essai si vous tenez à garder vos données en local ?",
        "answer": "Oui, un essai gratuit se justifie si vous voulez des bots planifiés et le configurez avec soin. Pour un usage local, changez le stockage et le modèle : les réglages par défaut décrits par l’éditeur utilisent son cloud.",
        "bullets": [
          "Choisissez Local-only dans Cloud and local pour ne pas sauvegarder les souvenirs.",
          "Sélectionnez comme modèle votre propre serveur, par exemple Ollama ou LM Studio.",
          "Vérifiez l’option des statistiques d’usage dans Privacy and storage."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que c’est",
        "anchor": "what-is-the-app"
      },
      {
        "label": "Prix",
        "anchor": "pricing"
      },
      {
        "label": "Données locales et cloud",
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
            "text": "Locul planifie des bots IA sur votre Mac ou PC et leur donne, ainsi qu’à d’autres applications IA, une mémoire tirée de vos notes."
          },
          {
            "type": "plain-terms",
            "text": "Vous confiez à un bot une tâche répétitive ; il prépare des brouillons et, selon l’éditeur, attend votre accord."
          }
        ],
        "items": [
          "Prix : gratuit pour les particuliers ; offres cloud et équipe payantes dès 12 $ par mois.",
          "Modèles : abonnement Claude, ChatGPT ou Grok, clé d’un fournisseur ou serveur de modèles local.",
          "Le local est un réglage, pas le défaut : l’IA gérée et la sauvegarde peuvent envoyer des données à Locul.",
          "Code : propriétaire, détenu par Ertiqah LLC (Delaware, États-Unis).",
          "Plateformes : Mac (Apple Silicon et Intel) et Windows 64 bits.",
          "Compte : connexion par e-mail ou Google obligatoire, même en gratuit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": [
          "**Locul s’installe sur Mac et Windows via un programme à télécharger ; l’éditeur indique qu’il n’existe à ce jour ni version mobile, ni tablette, ni Linux.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "macOS, Apple Silicon",
            "Lien": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "Élément": "macOS, Intel",
            "Lien": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "Élément": "Windows 10/11, 64 bits",
            "Lien": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "Élément": "Site web",
            "Lien": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "Fichiers de la version 1.0.100. L’éditeur précise que Windows peut afficher « Windows protected your PC » parce que l’application est récente."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Caractéristique",
          "Locul"
        ],
        "rows": [
          {
            "Caractéristique": "Version",
            "Locul": "1.0.100"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            "Locul": "14 décembre 2026 (notes de version)"
          },
          {
            "Caractéristique": "Exécution",
            "Locul": "Application de bureau ; modèles cloud ou locaux"
          },
          {
            "Caractéristique": "Modèles locaux",
            "Locul": "Oui : Ollama, LM Studio, llama.cpp, vLLM, Jan"
          },
          {
            "Caractéristique": "Mémoire",
            "Locul": "Notes et discussions ; lisible par d’autres applis IA via MCP"
          },
          {
            "Caractéristique": "Actions",
            "Locul": "Les bots rédigent puis attendent un accord, selon l’éditeur"
          },
          {
            "Caractéristique": "Voix",
            "Locul": "Dictée, traitée par Deepgram"
          },
          {
            "Caractéristique": "Licence",
            "Locul": "Propriétaire"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "Ce que c’est",
        "content": [
          "**Locul réunit deux choses : des bots qui accomplissent des tâches répétitives selon un planning, et une mémoire que ces bots et vos autres applications IA peuvent lire.** Chaque bot a son dossier, ses notes et sa routine, par exemple chaque jour ouvré à 8 h. L’éditeur indique que les routines continuent fenêtre fermée et que rien n’est publié ni envoyé sans accord.",
          "La mémoire se construit à partir des notes et fichiers désignés et de ce que vous dites à un bot. Claude Desktop, Claude Code, Codex, Cursor et d’autres s’y connectent par MCP. Une place de marché propose aussi des bots prêts à l’emploi.",
          "Les modèles locaux doivent gérer les outils ; selon l’aide, les modèles de discussion seule n’apparaissent pas dans la liste. PromptQuorum n’a pas installé l’application et ne juge ni la qualité ni la vitesse des bots."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix",
        "content": [
          "**L’application est gratuite pour les particuliers jusqu’à 1 000 souvenirs stockés sur l’ordinateur.** Personal Cloud, avec 10 000 souvenirs, synchronisation et accès web pour les applications IA, coûte 12 $ par mois ou 99 $ par an. Team coûte 199 $ par mois ou 1 990 $ par an pour 5 postes, puis 39 $ par mois et par poste supplémentaire, avec un essai de 14 jours qui exige une carte.",
          "Les prix sont en dollars américains, hors TVA. L’abonnement Claude, ChatGPT ou Grok, ou l’usage d’une API, est facturé à part par le fournisseur."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données locales et cloud",
        "content": [
          "**La page d’accueil affirme « Nothing goes to our servers » ; la politique de confidentialité du 14 décembre 2026 est plus restrictive.** Vos fichiers de notes restent sur l’ordinateur, mais elle énumère ces transferts :"
        ],
        "items": [
          "IA gérée, choix par défaut si vous êtes connecté sans autre réglage : le texte des notes part vers les serveurs de Locul puis vers des modèles via OpenRouter, et est supprimé après traitement, normalement en deux heures environ.",
          "Sauvegarde cloud, activée par défaut une fois connecté : textes des souvenirs, titres et emplacements des notes sont conservés dans votre compte jusqu’au passage en Local-only.",
          "Bots sur Claude, ChatGPT ou Grok : ce fournisseur traite la discussion.",
          "Une fois connecté, des informations sur l’appareil et des événements d’usage sont envoyés, avec ou sans sauvegarde ; les compteurs quotidiens de bots sont désactivables.",
          "Avec Local-only et un modèle local, la politique indique que rien de vos notes ne quitte l’ordinateur. PromptQuorum ne l’a pas vérifié."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "content": [
          "La comparaison naturelle porte sur trois outils de l’annuaire qui travaillent aussi à partir de vos notes ou fichiers."
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Prix et licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "Locul",
            "Plateformes": "Mac, Windows",
            "Prix et licence": "Gratuit et payant, code fermé",
            "Différence principale": "Bots planifiés et place de marché"
          },
          {
            "Application": "[Rowboat](/fr/power-local-llm/rowboat-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, web",
            "Prix et licence": "Gratuit, Apache-2.0",
            "Différence principale": "Open source ; graphe de notes en Markdown"
          },
          {
            "Application": "[Sentient OS](/fr/power-local-llm/sentient-os-review)",
            "Plateformes": "Mac",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Modèle intégré sur l’appareil"
          },
          {
            "Application": "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix et licence": "Gratuit, AGPL 3.0",
            "Différence principale": "Discussion documentaire auto-hébergeable"
          }
        ],
        "note": "Les fonctions et prix des tiers évoluent ; vérifiez chaque projet avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Peut-on utiliser Locul sans abonnement Claude ou ChatGPT ?",
            "a": "Oui. L’aide décrit l’usage de votre propre serveur de modèles ou d’un fournisseur de modèles ouverts avec votre clé."
          },
          {
            "q": "Existe-t-il une version Linux ou mobile ?",
            "a": "Pas à ce jour, selon l’éditeur. La page de téléchargement invite les utilisateurs Linux à demander à être prévenus."
          },
          {
            "q": "Les applications IA web peuvent-elles lire la mémoire Locul ?",
            "a": "Uniquement via le cloud de Locul, réservé par la page tarifs aux offres payantes. Les applications du même ordinateur se connectent directement."
          },
          {
            "q": "Mes notes servent-elles à entraîner une IA ?",
            "a": "La politique de confidentialité indique que Locul n’entraîne pas de modèles avec les notes ou souvenirs. Un fournisseur connecté par vos soins applique ses propres conditions."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Locul paraît utile si vous voulez des tâches IA récurrentes avec validation et payez déjà Claude, ChatGPT ou Grok. L’offre gratuite suffit pour s’en assurer.",
          "Les réserves : code fermé, usage local soumis à des réglages à changer, page d’accueil plus affirmative que la politique de confidentialité, aucun test réalisé. Si l’open source prime, regardez les alternatives."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): fonctions, plateformes, version et prix.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): traitement des données, propriété et adresse de la société.",
          "[Release notes](https://locul.ai/release-notes/): version et date de publication.",
          "[Locul Help Center](https://help.locul.ai/): modèles locaux, réglages de stockage et connexion."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Rowboat](/fr/power-local-llm/rowboat-review): un collègue IA open source à mémoire Markdown.",
          "[Sentient OS](/fr/power-local-llm/sentient-os-review): un assistant Mac avec modèle intégré.",
          "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review): un second cerveau auto-hébergeable.",
          "[Local AI Software Directory](/fr/directory): d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-ja.webp",
    "title": "Loculレビュー：Mac・Windowsで定期実行するAIボット",
    "seoTitle": "Loculレビュー：料金、ローカルモデル対応、データの扱い",
    "intro": "Loculは、Ertiqah LLCが提供するMac・Windows向けのデスクトップアプリです。AIボットをスケジュール実行し、メモから検索できる記憶を作ります。手持ちのClaude・ChatGPT・Grokのプラン、ホスト型モデル、自分のPC上のモデルを利用できます。このレビューでは、公開情報、サーバーに届くデータ、未確認の点を整理します。",
    "metaDescription": "LoculはMacとWindowsでAIボットを定期実行し、クラウドとローカルのモデルに対応します。無料プラン、月$12からの同期、プライバシーポリシーの内容を解説します。",
    "twitterDescription": "Loculのレビュー。定期実行AIボット、メモからの記憶、ローカル／クラウドモデル。公開情報に基づき、実機テストはしていません。",
    "audience": "繰り返しのAI作業と共通の記憶がほしく、何がクラウドに送られるかを知りたいMac・Windowsユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul レビュー",
      "locul アプリ",
      "locul ai",
      "AIエージェント 定期実行",
      "AI 記憶 アプリ mac",
      "ローカルAI ボット windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Loculは、AIボットが定型作業をこなし、メモから作った記憶を共有するMac・Windows向けデスクトップアプリです。** クラウドAIとローカルモデルの両方を使うハイブリッド型で、同社のプライバシーポリシーによれば、設定を変えない限りサインイン中のデータは同社サーバーに届きます。対象は2026年12月14日のバージョン1.0.100で、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "データをローカルに置きたい人にLoculは向いていますか？",
        "answer": "定期実行ボットがほしく、設定を自分で調整できるなら無料で試す価値があります。ローカル利用には保存先とモデルの両方の変更が必要です。同社が説明する初期設定はクラウドを使います。",
        "bullets": [
          "Cloud and localでLocal-onlyを選び、記憶がバックアップされないようにします。",
          "モデルにはOllamaやLM Studioなど自分のサーバーを指定します。",
          "Privacy and storageで利用回数の送信スイッチを確認します。"
        ],
        "updatedDate": "2026-12-14"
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
        "label": "早見表",
        "anchor": "at-a-glance"
      },
      {
        "label": "どんなアプリか",
        "anchor": "what-is-the-app"
      },
      {
        "label": "料金",
        "anchor": "pricing"
      },
      {
        "label": "ローカルとクラウドのデータ",
        "anchor": "privacy"
      },
      {
        "label": "代替アプリ",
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
            "text": "LoculはMacやPCでAIボットを定期実行し、ボットや他のAIアプリにメモ由来の記憶を提供します。"
          },
          {
            "type": "plain-terms",
            "text": "繰り返し作業をボットに任せると下書きを用意し、同社によれば承認を待ちます。"
          }
        ],
        "items": [
          "料金：個人は無料。有料のクラウド・チームプランは月$12から。",
          "モデル：Claude・ChatGPT・Grokの契約、各社のAPIキー、ローカルのモデルサーバー。",
          "ローカルは初期値ではなく設定項目：マネージドAIとバックアップでLoculにデータが送られる場合があります。",
          "コード：非公開。米国デラウェア州のErtiqah LLCが所有。",
          "対応：Mac（Apple SiliconとIntel）と64ビットWindows。",
          "アカウント：無料プランでもメールかGoogleでのサインインが必要。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**LoculはMac・Windows用のインストーラーで入手します。同社によると、現時点でスマートフォン・タブレット・Linux版はありません。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "macOS（Apple Silicon）",
            "リンク": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "項目": "macOS（Intel）",
            "リンク": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "項目": "Windows 10/11（64ビット）",
            "リンク": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "項目": "公式サイト",
            "リンク": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "バージョン1.0.100のファイルです。同社は、新しいアプリのためWindowsで「Windows protected your PC」と表示される場合があると説明しています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "早見表",
        "columns": [
          "項目",
          "Locul"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Locul": "1.0.100"
          },
          {
            "項目": "最終更新",
            "Locul": "2026年12月14日（リリースノート）"
          },
          {
            "項目": "動作環境",
            "Locul": "デスクトップアプリ。モデルはクラウドかローカル"
          },
          {
            "項目": "ローカルモデル",
            "Locul": "対応：Ollama、LM Studio、llama.cpp、vLLM、Jan"
          },
          {
            "項目": "記憶",
            "Locul": "メモと会話から作成。MCPで他のAIアプリも参照可"
          },
          {
            "項目": "操作",
            "Locul": "同社によれば、下書き後に承認待ち"
          },
          {
            "項目": "音声",
            "Locul": "音声入力（Deepgramで処理）"
          },
          {
            "項目": "ライセンス",
            "Locul": "プロプライエタリ"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "どんなアプリか",
        "content": [
          "**Loculは、定型作業を時間どおりに行うボットと、それらや他のAIアプリが読める記憶の2つを組み合わせています。** ボットごとに専用フォルダー、メモ、平日8時などのルーティンがあります。同社は、ウィンドウを閉じてもルーティンは動き、承認なしに投稿や送信はしないとしています。",
          "記憶は、指定したメモやファイルと、ボットに伝えた内容から作られます。Claude Desktop、Claude Code、Codex、CursorなどがMCPで接続できます。完成済みボットのマーケットプレイスもあります。",
          "ローカルモデルはツール利用への対応が必要で、ヘルプによるとチャット専用モデルは一覧に出ません。PromptQuorumはアプリを導入していないため、ボットの品質や速度は評価しません。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "料金",
        "content": [
          "**個人向けは無料で、記憶はPC上に最大1,000件保存できます。** 記憶10,000件、同期、Web版AIアプリからのアクセスが付くPersonal Cloudは月$12または年$99です。Teamは5席で月$199または年$1,990、追加は1席月$39で、14日間の試用にはカード登録が必要です。",
          "価格は米ドル表示で付加価値税は別です。Claude・ChatGPT・Grokの契約料やAPI利用料は各社から別途請求されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ローカルとクラウドのデータ",
        "content": [
          "**公式サイトのトップには「Nothing goes to our servers」とありますが、2026年12月14日付のプライバシーポリシーの説明はより限定的です。** ノートのファイルはPCに残るとしつつ、次の送信を挙げています。"
        ],
        "items": [
          "マネージドAI（サインインして他を選んでいない場合の初期値）：メモの本文がLoculのサーバーと、OpenRouter経由のモデルに送られ、処理後に削除されます（通常約2時間以内）。",
          "クラウドバックアップ（サインイン時は初期状態でオン）：Local-onlyに切り替えるまで、記憶の本文、ノート名、場所がアカウントに保存されます。",
          "Claude・ChatGPT・Grokを使うボット：会話は各社が処理します。",
          "サインイン中は、バックアップの有無にかかわらず端末情報と利用イベントが送られます。ボットの日次件数は停止できます。",
          "Local-onlyとローカルモデルなら、メモの内容はPC外に出ないとポリシーは述べています。PromptQuorumは未確認です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "content": [
          "自分のメモやファイルを活用する、ディレクトリ掲載の3つのツールが比較対象です。"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "料金とライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Locul",
            "対応OS": "Mac、Windows",
            "料金とライセンス": "無料と有料プラン、非公開",
            "主な違い": "定期実行ボットとマーケットプレイス"
          },
          {
            "アプリ": "[Rowboat](/ja/power-local-llm/rowboat-review)",
            "対応OS": "Mac、Windows、Linux、iPhone、Web",
            "料金とライセンス": "無料、Apache-2.0",
            "主な違い": "オープンソース。Markdownのナレッジグラフ"
          },
          {
            "アプリ": "[Sentient OS](/ja/power-local-llm/sentient-os-review)",
            "対応OS": "Mac",
            "料金とライセンス": "無料、AGPL-3.0",
            "主な違い": "内蔵オンデバイスモデル"
          },
          {
            "アプリ": "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)",
            "対応OS": "Mac、Windows、Linux、Web",
            "料金とライセンス": "無料、AGPL 3.0",
            "主な違い": "セルフホスト可能な文書チャット"
          }
        ],
        "note": "他社の機能や価格は変わります。決める前に各プロジェクトをご確認ください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ClaudeやChatGPTの契約なしで使えますか？",
            "a": "使えます。ヘルプには、自分のモデルサーバーや、自分のキーを使うオープンモデル事業者の利用方法があります。"
          },
          {
            "q": "Linux版やスマホ版はありますか？",
            "a": "同社によると現時点ではありません。ダウンロードページではLinux版の通知を依頼できます。"
          },
          {
            "q": "Web版のAIアプリはLoculの記憶を読めますか？",
            "a": "Loculのクラウド経由のみで、料金ページでは有料プランの機能です。同じPC上のアプリは直接接続します。"
          },
          {
            "q": "メモはAIの学習に使われますか？",
            "a": "プライバシーポリシーは、メモや記憶でモデルを学習しないとしています。自分で接続した事業者には各社の条件が適用されます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "承認手順付きの定型AI作業がほしく、すでにClaude・ChatGPT・Grokを契約しているなら便利そうです。確認には無料プランで十分です。",
          "留意点は、コードが非公開であること、ローカル利用には設定変更が必要なこと、トップページの表現がポリシーより広いこと、実機未検証であることです。オープンソース重視なら代替アプリをご覧ください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): 機能、対応OS、バージョン、料金。",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): データの扱い、所有者、会社所在地。",
          "[Release notes](https://locul.ai/release-notes/): バージョンと公開日。",
          "[Locul Help Center](https://help.locul.ai/): ローカルモデル、保存設定、サインイン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Rowboat](/ja/power-local-llm/rowboat-review): Markdownの記憶を持つオープンソースのAI同僚。",
          "[Sentient OS](/ja/power-local-llm/sentient-os-review): 内蔵モデルを持つMac向けアシスタント。",
          "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review): セルフホストできる第二の脳。",
          "[Local AI Software Directory](/ja/directory): その他のローカルAIツール。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-pt.webp",
    "title": "Análise do Locul: bots de IA agendados no Mac e Windows",
    "seoTitle": "Análise do Locul: preço, modelos locais e privacidade",
    "intro": "O Locul é um app de desktop para Mac e Windows, da Ertiqah LLC, que executa bots de IA em horários programados e cria uma memória pesquisável a partir das suas notas. Ele usa seu plano do Claude, ChatGPT ou Grok, um modelo hospedado ou um modelo no seu computador. Esta análise mostra o que a empresa documenta, o que chega aos servidores dela e o que segue sem verificação.",
    "metaDescription": "O Locul roda bots de IA agendados no Mac e Windows, com modelos na nuvem ou locais. Plano grátis, sync a partir de US$ 12 por mês e privacidade.",
    "twitterDescription": "Análise do Locul: bots de IA agendados, memória a partir de notas, modelos locais ou na nuvem. Fontes públicas, sem teste prático.",
    "audience": "Usuários de Mac e Windows que querem tarefas recorrentes de IA e uma memória compartilhada, e saber o que vai para a nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul análise",
      "app locul",
      "locul ia",
      "agentes de ia agendados",
      "app de memória ia mac",
      "bots de ia local windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O Locul é um app de desktop para Mac e Windows em que bots de IA fazem tarefas recorrentes e compartilham uma memória criada a partir das suas notas.** É uma ferramenta híbrida: os bots usam IA na nuvem ou um modelo local e, pela própria política de privacidade, os dados de quem está conectado chegam aos servidores da empresa se os ajustes não forem alterados. A análise cobre a versão 1.0.100, de 14 de dezembro de 2026, sem teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena testar o Locul se você quer manter os dados no computador?",
        "answer": "Vale um teste gratuito se você quer bots agendados e vai configurar com atenção. Para uso local, mude o armazenamento e o modelo; os padrões descritos pela empresa usam a nuvem dela.",
        "bullets": [
          "Escolha Local-only em Cloud and local para não fazer backup das memórias.",
          "Defina como modelo um servidor próprio, como Ollama ou LM Studio.",
          "Confira a opção de contagem de uso em Privacy and storage."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o app",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-the-app"
      },
      {
        "label": "Preço",
        "anchor": "pricing"
      },
      {
        "label": "Dados locais e na nuvem",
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
            "text": "O Locul agenda bots de IA no seu Mac ou PC e dá a eles, e a outros apps de IA, uma memória feita das suas notas."
          },
          {
            "type": "plain-terms",
            "text": "Você passa uma tarefa repetitiva a um bot; ele prepara rascunhos e, segundo a empresa, espera sua aprovação."
          }
        ],
        "items": [
          "Preço: grátis para pessoas físicas; planos pagos de nuvem e equipe a partir de US$ 12 por mês.",
          "Modelos: assinatura do Claude, ChatGPT ou Grok, chave de um provedor ou servidor local de modelos.",
          "Local é um ajuste, não o padrão: a IA gerenciada e o backup podem enviar dados ao Locul.",
          "Código: fechado, da Ertiqah LLC, de Delaware (EUA).",
          "Plataformas: Mac (Apple Silicon e Intel) e Windows 64 bits.",
          "Conta: é preciso entrar com e-mail ou Google, mesmo no plano grátis."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o app",
        "content": [
          "**O Locul é baixado como instalador para Mac e Windows; a empresa diz que hoje não há versão para celular, tablet ou Linux.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "macOS, Apple Silicon",
            "Link": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "Item": "macOS, Intel",
            "Link": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "Item": "Windows 10/11, 64 bits",
            "Link": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "Item": "Site",
            "Link": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "Arquivos da versão 1.0.100. Segundo a empresa, o Windows pode exibir “Windows protected your PC” porque o app é novo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Característica",
          "Locul"
        ],
        "rows": [
          {
            "Característica": "Versão",
            "Locul": "1.0.100"
          },
          {
            "Característica": "Última atualização",
            "Locul": "14 de dezembro de 2026 (notas de versão)"
          },
          {
            "Característica": "Onde roda",
            "Locul": "App de desktop; modelos na nuvem ou locais"
          },
          {
            "Característica": "Modelos locais",
            "Locul": "Sim: Ollama, LM Studio, llama.cpp, vLLM, Jan"
          },
          {
            "Característica": "Memória",
            "Locul": "De notas e conversas; lida por outros apps de IA via MCP"
          },
          {
            "Característica": "Ações",
            "Locul": "Os bots redigem e esperam aprovação, segundo a empresa"
          },
          {
            "Característica": "Voz",
            "Locul": "Ditado, processado pela Deepgram"
          },
          {
            "Característica": "Licença",
            "Locul": "Proprietária"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "O que é",
        "content": [
          "**O Locul junta duas coisas: bots que fazem tarefas repetitivas em horários definidos e uma memória que esses bots e seus outros apps de IA podem ler.** Cada bot tem pasta, notas e rotina próprias, como todo dia útil às 8h. A empresa diz que as rotinas continuam com a janela fechada e que nada é publicado ou enviado sem aprovação.",
          "A memória é criada com as notas e os arquivos que você indicar e com o que você conta a um bot. Claude Desktop, Claude Code, Codex, Cursor e outros podem se conectar por MCP. Há também um marketplace de bots prontos.",
          "Modelos locais precisam oferecer suporte a ferramentas; segundo a ajuda, os apenas de conversa não aparecem na lista. A PromptQuorum não instalou o app e não avalia a qualidade nem a velocidade dos bots."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço",
        "content": [
          "**O app é grátis para pessoas físicas com até 1.000 memórias guardadas no computador.** O Personal Cloud, com 10.000 memórias, sincronização e acesso web para apps de IA, custa US$ 12 por mês ou US$ 99 por ano. O Team custa US$ 199 por mês ou US$ 1.990 por ano para 5 lugares, e cada lugar extra US$ 39 por mês, com teste de 14 dias que exige cartão.",
          "Os preços são em dólar e não incluem impostos (VAT). A assinatura do Claude, ChatGPT ou Grok, ou o uso de API, é cobrada à parte pelo provedor."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados locais e na nuvem",
        "content": [
          "**A página inicial diz “Nothing goes to our servers”; a política de privacidade de 14 de dezembro de 2026 é mais restrita.** Seus arquivos de notas ficam no computador, mas ela lista estas transferências:"
        ],
        "items": [
          "IA gerenciada, padrão quando você está conectado e não escolheu outra opção: o texto das notas vai para os servidores do Locul e para modelos acessados via OpenRouter, e é apagado após o processamento, normalmente em cerca de duas horas.",
          "Backup na nuvem, ativo por padrão com a conta conectada: textos das memórias, títulos e locais das notas ficam na sua conta até você mudar para Local-only.",
          "Bots com Claude, ChatGPT ou Grok: o provedor processa a conversa.",
          "Com a conta conectada, dados do aparelho e eventos de uso são enviados com ou sem backup; a contagem diária de bots pode ser desligada.",
          "Com Local-only e um modelo local, a política diz que nada das suas notas sai do computador. A PromptQuorum não verificou isso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "content": [
          "A comparação natural é com três ferramentas do diretório que também trabalham com suas notas ou arquivos."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Preço e licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "Locul",
            "Plataformas": "Mac, Windows",
            "Preço e licença": "Grátis e pago, código fechado",
            "Principal diferença": "Bots agendados e marketplace"
          },
          {
            "App": "[Rowboat](/pt/power-local-llm/rowboat-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, web",
            "Preço e licença": "Grátis, Apache-2.0",
            "Principal diferença": "Código aberto; grafo de notas em Markdown"
          },
          {
            "App": "[Sentient OS](/pt/power-local-llm/sentient-os-review)",
            "Plataformas": "Mac",
            "Preço e licença": "Grátis, AGPL-3.0",
            "Principal diferença": "Modelo integrado no dispositivo"
          },
          {
            "App": "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço e licença": "Grátis, AGPL 3.0",
            "Principal diferença": "Chat de documentos auto-hospedável"
          }
        ],
        "note": "Recursos e preços de terceiros mudam; confira cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para usar o Locul sem assinatura do Claude ou ChatGPT?",
            "a": "Sim. A ajuda descreve o uso de um servidor próprio de modelos ou de um provedor de modelos abertos com a sua chave."
          },
          {
            "q": "Existe versão para Linux ou celular?",
            "a": "Hoje não, segundo a empresa. A página de download convida usuários de Linux a pedir aviso."
          },
          {
            "q": "Apps de IA na web conseguem ler a memória do Locul?",
            "a": "Só pela nuvem do Locul, que a página de preços coloca nos planos pagos. Apps no mesmo computador se conectam direto."
          },
          {
            "q": "Minhas notas são usadas para treinar IA?",
            "a": "A política de privacidade diz que o Locul não treina modelos com notas ou memórias. Um provedor que você conectar tem termos próprios."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Locul parece útil se você quer tarefas recorrentes de IA com aprovação e já paga Claude, ChatGPT ou Grok. O plano grátis basta para conferir.",
          "As ressalvas: código fechado, uso local depende de ajustes que você precisa mudar, a página inicial promete mais que a política de privacidade e nada foi testado. Se código aberto pesa mais, veja as alternativas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): recursos, plataformas, versão e preços.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): tratamento de dados, propriedade e endereço da empresa.",
          "[Release notes](https://locul.ai/release-notes/): versão e data de lançamento.",
          "[Locul Help Center](https://help.locul.ai/): modelos locais, ajustes de armazenamento e login."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Rowboat](/pt/power-local-llm/rowboat-review): um colega de IA de código aberto com memória em Markdown.",
          "[Sentient OS](/pt/power-local-llm/sentient-os-review): um assistente para Mac com modelo integrado.",
          "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review): um segundo cérebro auto-hospedável.",
          "[Local AI Software Directory](/pt/directory): mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-ar.webp",
    "title": "مراجعة Locul: روبوتات ذكاء اصطناعي مجدولة على Mac وWindows",
    "seoTitle": "مراجعة Locul: السعر والنماذج المحلية وخصوصية البيانات",
    "intro": "‏Locul تطبيق مكتبي لنظامي Mac وWindows من شركة Ertiqah LLC، يشغّل روبوتات ذكاء اصطناعي وفق جدول ويبني من ملاحظاتك ذاكرة قابلة للبحث. يمكنه استخدام اشتراكك في Claude أو ChatGPT أو Grok، أو نموذج مستضاف، أو نموذج على حاسوبك. تعرض هذه المراجعة ما توثقه الشركة، وما يصل إلى خوادمها، وما لم يُتحقق منه.",
    "metaDescription": "يشغّل Locul روبوتات ذكاء اصطناعي مجدولة على Mac وWindows بنماذج سحابية أو محلية. خطة مجانية ومزامنة من 12 دولارًا شهريًا، وما تقوله سياسة الخصوصية.",
    "twitterDescription": "مراجعة Locul: روبوتات مجدولة وذاكرة من ملاحظاتك ونماذج محلية أو سحابية. تعتمد على مصادر عامة دون تجربة عملية.",
    "audience": "مستخدمو Mac وWindows الذين يريدون مهام ذكاء اصطناعي متكررة وذاكرة مشتركة، ومعرفة ما يُرسل إلى السحابة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "مراجعة locul",
      "تطبيق locul",
      "locul ai",
      "وكلاء ذكاء اصطناعي مجدولون",
      "تطبيق ذاكرة ذكاء اصطناعي mac",
      "روبوتات ذكاء اصطناعي محلية windows"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**‏Locul تطبيق مكتبي لنظامي Mac وWindows تنفّذ فيه روبوتات ذكاء اصطناعي مهامّ متكررة وتتشارك ذاكرة مبنية من ملاحظاتك.** وهو أداة هجينة: تعمل الروبوتات بذكاء اصطناعي سحابي أو بنموذج محلي، ووفق سياسة خصوصية الشركة نفسها تصل بيانات المستخدم المسجّل دخوله إلى خوادمها ما لم تُغيَّر الإعدادات. تغطي المراجعة الإصدار 1.0.100 بتاريخ 14 ديسمبر 2026 دون تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Locul التجربة إذا كنت تريد إبقاء بياناتك محلية؟",
        "answer": "يستحق تجربة مجانية إن أردت روبوتات مجدولة وكنت ستضبطه بعناية. للاستخدام المحلي غيّر مكان التخزين والنموذج معًا؛ فالإعدادات الافتراضية التي تصفها الشركة تستخدم سحابتها.",
        "bullets": [
          "اختر Local-only ضمن Cloud and local حتى لا تُنسخ الذكريات احتياطيًا.",
          "اختر خادمك الخاص نموذجًا، مثل Ollama أو LM Studio.",
          "راجع مفتاح إحصاءات الاستخدام ضمن Privacy and storage."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "احصل على التطبيق",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو التطبيق",
        "anchor": "what-is-the-app"
      },
      {
        "label": "السعر",
        "anchor": "pricing"
      },
      {
        "label": "البيانات المحلية والسحابية",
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
            "text": "يجدول Locul روبوتات ذكاء اصطناعي على جهازك ويمنحها، هي وتطبيقات أخرى، ذاكرة مبنية من ملاحظاتك."
          },
          {
            "type": "plain-terms",
            "text": "تسند إلى الروبوت مهمة متكررة فيجهّز مسودات، وتقول الشركة إنه ينتظر موافقتك."
          }
        ],
        "items": [
          "السعر: مجاني للأفراد؛ وتبدأ خطط السحابة والفِرق المدفوعة من 12 دولارًا شهريًا.",
          "النماذج: اشتراك Claude أو ChatGPT أو Grok، أو مفتاح مزوّد، أو خادم نماذج محلي.",
          "المحلي إعداد وليس الوضع الافتراضي: قد يرسل الذكاء الاصطناعي المُدار والنسخ الاحتياطي بيانات إلى Locul.",
          "الشيفرة: مغلقة المصدر وملك Ertiqah LLC في ديلاوير بالولايات المتحدة.",
          "المنصات: Mac (‏Apple Silicon وIntel) وWindows بنواة 64 بت.",
          "الحساب: يلزم تسجيل الدخول بالبريد أو Google حتى في الخطة المجانية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "احصل على التطبيق",
        "content": [
          "**يُنزَّل Locul كملف تثبيت لنظامي Mac وWindows؛ وتقول الشركة إنه لا توجد حاليًا نسخة للهاتف أو الجهاز اللوحي أو Linux.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "macOS، ‏Apple Silicon",
            "الرابط": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "العنصر": "macOS، ‏Intel",
            "الرابط": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "العنصر": "Windows 10/11 ‏64 بت",
            "الرابط": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "العنصر": "الموقع",
            "الرابط": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "ملفات الإصدار 1.0.100. وتقول الشركة إن Windows قد يعرض رسالة \"Windows protected your PC\" لأن التطبيق جديد."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Locul"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Locul": "1.0.100"
          },
          {
            "الخاصية": "آخر تحديث",
            "Locul": "14 ديسمبر 2026 (ملاحظات الإصدار)"
          },
          {
            "الخاصية": "مكان التشغيل",
            "Locul": "تطبيق مكتبي؛ النماذج سحابية أو محلية"
          },
          {
            "الخاصية": "النماذج المحلية",
            "Locul": "نعم: Ollama وLM Studio وllama.cpp وvLLM وJan"
          },
          {
            "الخاصية": "الذاكرة",
            "Locul": "من الملاحظات والمحادثات؛ تقرؤها تطبيقات أخرى عبر MCP"
          },
          {
            "الخاصية": "الإجراءات",
            "Locul": "تُعدّ الروبوتات مسودات وتنتظر الموافقة، وفق الشركة"
          },
          {
            "الخاصية": "الصوت",
            "Locul": "إملاء صوتي تعالجه Deepgram"
          },
          {
            "الخاصية": "الترخيص",
            "Locul": "احتكاري"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "ما هو التطبيق",
        "content": [
          "**يجمع Locul بين أمرين: روبوتات تنفّذ مهام متكررة وفق مواعيد، وذاكرة تقرؤها هذه الروبوتات وتطبيقات الذكاء الاصطناعي الأخرى لديك.** لكل روبوت مجلده وملاحظاته وروتينه، مثل كل يوم عمل في الثامنة. وتقول الشركة إن الروتين يستمر والنافذة مغلقة، وإنه لا يُنشر أو يُرسل شيء دون موافقة.",
          "تُبنى الذاكرة من الملاحظات والملفات التي تحددها ومما تخبر به الروبوت. ويمكن لـClaude Desktop وClaude Code وCodex وCursor وغيرها الاتصال بها عبر MCP. ويوجد كذلك سوق لروبوتات جاهزة.",
          "يجب أن تدعم النماذج المحلية استخدام الأدوات، وتقول صفحات المساعدة إن نماذج المحادثة فقط لا تظهر في القائمة. لم تثبّت PromptQuorum التطبيق، لذا لا تقيّم جودة الروبوتات أو سرعتها."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر",
        "content": [
          "**التطبيق مجاني للأفراد حتى 1,000 ذكرى محفوظة على الحاسوب.** أما Personal Cloud، بعشرة آلاف ذكرى ومزامنة ووصول تطبيقات الويب، فبسعر 12 دولارًا شهريًا أو 99 دولارًا سنويًا. وTeam بسعر 199 دولارًا شهريًا أو 1,990 دولارًا سنويًا لخمسة مقاعد، وكل مقعد إضافي 39 دولارًا شهريًا، مع تجربة 14 يومًا تتطلب بطاقة.",
          "الأسعار بالدولار الأمريكي دون ضريبة القيمة المضافة. ويُحاسب المزوّد بشكل منفصل على اشتراك Claude أو ChatGPT أو Grok أو استخدام واجهته البرمجية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات المحلية والسحابية",
        "content": [
          "**تقول الصفحة الرئيسية \"Nothing goes to our servers\"، لكن سياسة الخصوصية المؤرخة 14 ديسمبر 2026 أضيق من ذلك.** فهي تذكر أن ملفات ملاحظاتك تبقى على الحاسوب، لكنها تعدّد عمليات النقل التالية:"
        ],
        "items": [
          "الذكاء الاصطناعي المُدار، وهو الافتراضي عند تسجيل الدخول دون اختيار غيره: يُرسل نص الملاحظات إلى خوادم Locul ثم إلى نماذج عبر OpenRouter، ويُحذف بعد المعالجة، عادة خلال نحو ساعتين.",
          "النسخ السحابي، مفعّل افتراضيًا عند تسجيل الدخول: تُحفظ نصوص الذكريات وعناوين الملاحظات ومواقعها في حسابك حتى تنتقل إلى Local-only.",
          "الروبوتات العاملة على Claude أو ChatGPT أو Grok: يعالج ذلك المزوّد المحادثة.",
          "عند تسجيل الدخول تُرسل بيانات الجهاز وأحداث الاستخدام سواء فُعّل النسخ أم لا؛ ويمكن إيقاف الأعداد اليومية للروبوتات.",
          "مع Local-only ونموذج محلي تقول السياسة إن شيئًا من ملاحظاتك لا يغادر الحاسوب. لم تتحقق PromptQuorum من ذلك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "content": [
          "المقارنة الطبيعية هي مع ثلاث أدوات من الدليل تعمل أيضًا على ملاحظاتك أو ملفاتك."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر والترخيص",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "Locul",
            "المنصات": "Mac وWindows",
            "السعر والترخيص": "مجانية ومدفوعة، مغلقة المصدر",
            "الفرق الأبرز": "روبوتات مجدولة وسوق للروبوتات"
          },
          {
            "التطبيق": "[Rowboat](/ar/power-local-llm/rowboat-review)",
            "المنصات": "Mac وWindows وLinux وiPhone والويب",
            "السعر والترخيص": "مجاني، Apache-2.0",
            "الفرق الأبرز": "مفتوح المصدر؛ رسم معرفي بصيغة Markdown"
          },
          {
            "التطبيق": "[Sentient OS](/ar/power-local-llm/sentient-os-review)",
            "المنصات": "Mac",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الأبرز": "نموذج مدمج على الجهاز"
          },
          {
            "التطبيق": "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "السعر والترخيص": "مجاني، AGPL 3.0",
            "الفرق الأبرز": "محادثة مستندات قابلة للاستضافة الذاتية"
          }
        ],
        "note": "تتغير مزايا الأطراف الأخرى وأسعارها؛ تحقق من كل مشروع قبل أن تقرر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن استخدام Locul دون اشتراك Claude أو ChatGPT؟",
            "a": "نعم. تصف صفحات المساعدة استخدام خادم نماذج خاص بك أو مزوّد نماذج مفتوحة بمفتاحك."
          },
          {
            "q": "هل توجد نسخة لـLinux أو للهاتف؟",
            "a": "ليس حاليًا وفق الشركة. وتدعو صفحة التنزيل مستخدمي Linux إلى طلب إشعارهم."
          },
          {
            "q": "هل تقرأ تطبيقات الويب ذاكرة Locul؟",
            "a": "عبر سحابة Locul فقط، وتضعها صفحة الأسعار ضمن الخطط المدفوعة. أما تطبيقات الحاسوب نفسه فتتصل مباشرة."
          },
          {
            "q": "هل تُستخدم ملاحظاتي لتدريب الذكاء الاصطناعي؟",
            "a": "تقول سياسة الخصوصية إن Locul لا يدرّب النماذج على الملاحظات أو الذكريات. وللمزوّد الذي تربطه بنفسك شروطه الخاصة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو Locul مفيدًا إن أردت مهام متكررة بخطوة موافقة وكنت تدفع أصلًا لـClaude أو ChatGPT أو Grok. والخطة المجانية تكفي للتأكد.",
          "التحفظات: الشيفرة مغلقة، والاستخدام المحلي يتطلب تغيير الإعدادات، وصياغة الصفحة الرئيسية أوسع من سياسة الخصوصية، ولم يُختبر شيء هنا. إن كان المصدر المفتوح أهم لك فانظر البدائل."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): المزايا والمنصات والإصدار والأسعار.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): معالجة البيانات والملكية وعنوان الشركة.",
          "[Release notes](https://locul.ai/release-notes/): رقم الإصدار وتاريخه.",
          "[Locul Help Center](https://help.locul.ai/): النماذج المحلية وإعدادات التخزين وتسجيل الدخول."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Rowboat](/ar/power-local-llm/rowboat-review): زميل ذكاء اصطناعي مفتوح المصدر بذاكرة Markdown.",
          "[Sentient OS](/ar/power-local-llm/sentient-os-review): مساعد لنظام Mac بنموذج مدمج.",
          "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review): دماغ ثانٍ قابل للاستضافة الذاتية.",
          "[Local AI Software Directory](/ar/directory): المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-zh.webp",
    "title": "Locul 评测：在 Mac 和 Windows 上定时运行 AI 机器人",
    "seoTitle": "Locul 评测：价格、本地模型支持与数据隐私政策全解读",
    "intro": "Locul 是 Ertiqah LLC 推出的 Mac 和 Windows 桌面应用，可按计划运行 AI 机器人，并用你的笔记建立可检索的记忆。它可以使用你已有的 Claude、ChatGPT 或 Grok 订阅、托管模型，或你电脑上的模型。本评测梳理公司公开说明、哪些数据会到达其服务器，以及尚未核实之处。",
    "metaDescription": "Locul 在 Mac 和 Windows 上定时运行 AI 机器人，支持云端或本地模型。提供免费方案，云同步每月 $12 起。本文说明其隐私政策实际写了什么，以及适合哪些用户。",
    "twitterDescription": "Locul 评测：定时 AI 机器人、基于笔记的记忆、本地或云端模型。依据公开资料，未实机测试。",
    "audience": "想让 AI 定期处理任务、共享记忆，并想弄清哪些数据上云的 Mac 和 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul 评测",
      "locul 应用",
      "locul ai",
      "定时 AI 代理",
      "mac AI 记忆应用",
      "windows 本地 AI 机器人"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Locul 是一款 Mac 和 Windows 桌面应用，AI 机器人在其中完成重复任务，并共享由你的笔记生成的记忆。** 它属于混合型工具：机器人可用云端 AI 或本地模型运行；按其隐私政策，已登录用户若不修改设置，数据会到达公司服务器。本文针对 2026 年 12 月 14 日的 1.0.100 版，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "如果你希望数据留在本地，Locul 值得试吗？",
        "answer": "想要定时机器人并愿意认真设置的话，值得免费试用。要本地使用，需同时更改存储位置和模型；公司描述的默认设置使用其云端。",
        "bullets": [
          "在 Cloud and local 中选择 Local-only，避免记忆被备份。",
          "将模型设为自己的服务器，例如 Ollama 或 LM Studio。",
          "在 Privacy and storage 中检查使用次数上报开关。"
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取应用",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "它是什么",
        "anchor": "what-is-the-app"
      },
      {
        "label": "价格",
        "anchor": "pricing"
      },
      {
        "label": "本地与云端数据",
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
            "text": "Locul 在你的 Mac 或 PC 上定时运行 AI 机器人，并用你的笔记为它们和其他 AI 应用提供记忆。"
          },
          {
            "type": "plain-terms",
            "text": "你把重复的工作交给机器人，它准备草稿；公司称它会等你批准。"
          }
        ],
        "items": [
          "价格：个人免费；付费云端和团队方案每月 $12 起。",
          "模型：Claude、ChatGPT 或 Grok 订阅、服务商密钥，或本地模型服务器。",
          "本地是需要手动设置的选项，并非默认：托管 AI 和备份可能把数据发送给 Locul。",
          "代码：闭源，归美国特拉华州的 Ertiqah LLC 所有。",
          "平台：Mac（Apple Silicon 与 Intel）和 64 位 Windows。",
          "账户：免费方案同样需要用邮箱或 Google 登录。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取应用",
        "content": [
          "**Locul 通过 Mac 和 Windows 安装包下载；公司称目前没有手机、平板或 Linux 版本。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "macOS（Apple Silicon）",
            "链接": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "项目": "macOS（Intel）",
            "链接": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "项目": "Windows 10/11（64 位）",
            "链接": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "项目": "官网",
            "链接": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "以上为 1.0.100 版文件。公司称由于应用较新，Windows 可能显示“Windows protected your PC”提示。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Locul"
        ],
        "rows": [
          {
            "属性": "版本",
            "Locul": "1.0.100"
          },
          {
            "属性": "最近更新",
            "Locul": "2026年12月14日（更新日志）"
          },
          {
            "属性": "运行位置",
            "Locul": "桌面应用；模型在云端或本地"
          },
          {
            "属性": "本地模型",
            "Locul": "支持：Ollama、LM Studio、llama.cpp、vLLM、Jan"
          },
          {
            "属性": "记忆",
            "Locul": "来自笔记和对话；其他 AI 应用可经 MCP 读取"
          },
          {
            "属性": "操作",
            "Locul": "公司称机器人起草后等待批准"
          },
          {
            "属性": "语音",
            "Locul": "语音输入，由 Deepgram 处理"
          },
          {
            "属性": "许可证",
            "Locul": "专有软件"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "它是什么",
        "content": [
          "**Locul 把两件事结合在一起：按时间表执行重复任务的机器人，以及这些机器人和你其他 AI 应用都能读取的记忆。** 每个机器人有自己的文件夹、笔记和例行任务，例如每个工作日 8 点。公司称窗口关闭后任务仍会运行，未经批准不会发布或发送任何内容。",
          "记忆来自你指定的笔记和文件，以及你告诉机器人的内容。Claude Desktop、Claude Code、Codex、Cursor 等可通过 MCP 连接。另有现成机器人的市场。",
          "本地模型需要支持工具调用，帮助页面称仅能聊天的模型不会出现在列表中。PromptQuorum 未安装该应用，因此不评价机器人的质量和速度。"
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "价格",
        "content": [
          "**个人使用免费，最多可在本机保存 1,000 条记忆。** Personal Cloud 提供 10,000 条记忆、同步和网页端 AI 访问，每月 $12 或每年 $99。Team 含 5 个席位，每月 $199 或每年 $1,990，超出部分每席每月 $39，14 天试用需绑定银行卡。",
          "价格以美元计，不含增值税。Claude、ChatGPT、Grok 订阅或 API 用量由各服务商另行收费。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "本地与云端数据",
        "content": [
          "**官网首页写着“Nothing goes to our servers”，但 2026 年 12 月 14 日的隐私政策说法更有限。** 政策称笔记文件留在电脑上，同时列出以下传输："
        ],
        "items": [
          "托管 AI（已登录且未另选时的默认项）：笔记文本发送到 Locul 服务器，再经 OpenRouter 交给模型处理，处理后删除，通常约两小时内。",
          "云备份（登录后默认开启）：在切换到 Local-only 之前，记忆文本、笔记标题和位置会保存在你的账户中。",
          "使用 Claude、ChatGPT 或 Grok 的机器人：对话由相应服务商处理。",
          "登录状态下，无论是否备份，都会发送设备信息和使用事件；机器人每日计数可以关闭。",
          "政策称，使用 Local-only 加本地模型时，笔记内容不会离开电脑。PromptQuorum 未核实。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "content": [
          "目录中另外三款同样基于个人笔记或文件的工具适合对比。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格与许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Locul",
            "平台": "Mac、Windows",
            "价格与许可证": "免费及付费方案，闭源",
            "主要区别": "定时机器人与机器人市场"
          },
          {
            "应用": "[Rowboat](/zh/power-local-llm/rowboat-review)",
            "平台": "Mac、Windows、Linux、iPhone、网页",
            "价格与许可证": "免费，Apache-2.0",
            "主要区别": "开源；Markdown 知识图谱"
          },
          {
            "应用": "[Sentient OS](/zh/power-local-llm/sentient-os-review)",
            "平台": "Mac",
            "价格与许可证": "免费，AGPL-3.0",
            "主要区别": "内置端侧模型"
          },
          {
            "应用": "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格与许可证": "免费，AGPL 3.0",
            "主要区别": "可自托管的文档对话"
          }
        ],
        "note": "第三方功能和价格会变化，决定前请核实各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "没有 Claude 或 ChatGPT 订阅能用吗？",
            "a": "可以。帮助页面介绍了使用自己的模型服务器，或用自己的密钥连接开放模型服务商。"
          },
          {
            "q": "有 Linux 版或手机版吗？",
            "a": "公司称目前没有。下载页面邀请 Linux 用户登记，以便发布时收到通知。"
          },
          {
            "q": "网页版 AI 应用能读取 Locul 的记忆吗？",
            "a": "只能通过 Locul 云端，价格页将其列入付费方案。同一台电脑上的应用可直接连接。"
          },
          {
            "q": "我的笔记会用于训练 AI 吗？",
            "a": "隐私政策称 Locul 不用笔记或记忆训练模型。你自行连接的服务商适用其自身条款。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想要带审批环节的定期 AI 任务，并已订阅 Claude、ChatGPT 或 Grok，Locul 看起来实用。免费方案足以判断。",
          "需要注意：代码闭源；本地使用要改设置；首页措辞比隐私政策宽泛；本文未做任何测试。若更看重开源，请看替代方案。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): 功能、平台、版本和价格。",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): 数据处理、所有者和公司地址。",
          "[Release notes](https://locul.ai/release-notes/): 版本号与发布日期。",
          "[Locul Help Center](https://help.locul.ai/): 本地模型、存储设置与登录。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Rowboat](/zh/power-local-llm/rowboat-review): 以 Markdown 存储记忆的开源 AI 同事。",
          "[Sentient OS](/zh/power-local-llm/sentient-os-review): 内置模型的 Mac 助手。",
          "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review): 可自托管的“第二大脑”。",
          "[Local AI Software Directory](/zh/directory): 更多本地 AI 工具。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-14",
    "dateModified": "2026-12-14",
    "next_refresh_due": "2027-06-14",
    "theme": "Overview & Reference",
    "heroImage": "/images/locul-review-hero-ko.webp",
    "title": "Locul 리뷰: Mac·Windows에서 예약 실행하는 AI 봇",
    "seoTitle": "Locul 리뷰: 가격, 로컬 모델, 데이터 개인정보",
    "intro": "Locul은 Ertiqah LLC가 만든 Mac·Windows용 데스크톱 앱으로, AI 봇을 일정에 따라 실행하고 노트로부터 검색 가능한 메모리를 만듭니다. 기존 Claude·ChatGPT·Grok 구독, 호스팅 모델, 내 컴퓨터의 모델을 사용할 수 있습니다. 이 리뷰는 회사가 문서화한 내용, 서버에 전달되는 데이터, 확인되지 않은 점을 정리합니다.",
    "metaDescription": "Locul은 Mac과 Windows에서 AI 봇을 예약 실행하며 클라우드와 로컬 모델을 지원합니다. 무료 요금제, 월 $12부터의 동기화, 개인정보 처리방침을 정리했습니다.",
    "twitterDescription": "Locul 리뷰: 예약 AI 봇, 노트 기반 메모리, 로컬 또는 클라우드 모델. 공개 자료 기반이며 직접 테스트하지 않았습니다.",
    "audience": "반복 AI 작업과 공유 메모리를 원하고, 무엇이 클라우드로 가는지 알고 싶은 Mac·Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Locul review",
    "targetKeywords": [
      "locul 리뷰",
      "locul 앱",
      "locul ai",
      "예약 AI 에이전트",
      "mac AI 메모리 앱",
      "windows 로컬 AI 봇"
    ],
    "current_models_mentioned": [
      "Claude",
      "ChatGPT",
      "Grok"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Locul은 AI 봇이 반복 작업을 수행하고 노트로 만든 메모리를 공유하는 Mac·Windows용 데스크톱 앱입니다.** 클라우드 AI와 로컬 모델을 모두 쓰는 하이브리드 도구이며, 회사의 개인정보 처리방침에 따르면 설정을 바꾸지 않으면 로그인한 사용자의 데이터가 회사 서버에 전달됩니다. 2026년 12월 14일 버전 1.0.100 기준이며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "데이터를 로컬에 두고 싶다면 Locul을 써 볼 만합니까?",
        "answer": "예약 봇이 필요하고 설정을 꼼꼼히 할 수 있다면 무료로 써 볼 만합니다. 로컬로 쓰려면 저장 위치와 모델을 모두 바꿔야 합니다. 회사가 설명하는 기본값은 자사 클라우드를 사용합니다.",
        "bullets": [
          "Cloud and local에서 Local-only를 선택해 메모리가 백업되지 않게 합니다.",
          "모델로 Ollama나 LM Studio 같은 자체 서버를 지정합니다.",
          "Privacy and storage에서 사용 횟수 전송 스위치를 확인합니다."
        ],
        "updatedDate": "2026-12-14"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "앱 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "어떤 앱인가",
        "anchor": "what-is-the-app"
      },
      {
        "label": "가격",
        "anchor": "pricing"
      },
      {
        "label": "로컬 및 클라우드 데이터",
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
            "text": "Locul은 Mac이나 PC에서 AI 봇을 예약 실행하고, 봇과 다른 AI 앱에 노트 기반 메모리를 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "반복 작업을 맡기면 봇이 초안을 준비하며, 회사에 따르면 승인을 기다립니다."
          }
        ],
        "items": [
          "가격: 개인은 무료이며 유료 클라우드·팀 요금제는 월 $12부터입니다.",
          "모델: Claude·ChatGPT·Grok 구독, 공급자 키, 또는 로컬 모델 서버.",
          "로컬은 기본값이 아니라 설정입니다: 관리형 AI와 백업이 Locul로 데이터를 보낼 수 있습니다.",
          "코드: 비공개이며 미국 델라웨어의 Ertiqah LLC 소유입니다.",
          "지원 환경: Mac(Apple Silicon·Intel)과 64비트 Windows.",
          "계정: 무료 요금제에서도 이메일 또는 Google 로그인이 필요합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "앱 받기",
        "content": [
          "**Locul은 Mac·Windows용 설치 파일로 내려받습니다. 회사에 따르면 현재 휴대폰, 태블릿, Linux 버전은 없습니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "macOS, Apple Silicon",
            "링크": "[Locul_1.0.100_aarch64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_aarch64.dmg)"
          },
          {
            "항목": "macOS, Intel",
            "링크": "[Locul_1.0.100_x64.dmg](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64.dmg)"
          },
          {
            "항목": "Windows 10/11, 64비트",
            "링크": "[Locul_1.0.100_x64-setup.exe](https://downloads.locul.ai/releases/1.0.100/Locul_1.0.100_x64-setup.exe)"
          },
          {
            "항목": "웹사이트",
            "링크": "[locul.ai](https://locul.ai/download/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[locul.ai/privacy](https://locul.ai/privacy/)"
          }
        ],
        "note": "버전 1.0.100 파일입니다. 회사는 새 앱이라 Windows에서 \"Windows protected your PC\" 경고가 뜰 수 있다고 설명합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Locul"
        ],
        "rows": [
          {
            "항목": "버전",
            "Locul": "1.0.100"
          },
          {
            "항목": "최근 업데이트",
            "Locul": "2026년 12월 14일(릴리스 노트)"
          },
          {
            "항목": "실행 위치",
            "Locul": "데스크톱 앱, 모델은 클라우드 또는 로컬"
          },
          {
            "항목": "로컬 모델",
            "Locul": "지원: Ollama, LM Studio, llama.cpp, vLLM, Jan"
          },
          {
            "항목": "메모리",
            "Locul": "노트와 대화에서 생성, MCP로 다른 AI 앱이 읽음"
          },
          {
            "항목": "작업",
            "Locul": "회사에 따르면 초안 작성 후 승인 대기"
          },
          {
            "항목": "음성",
            "Locul": "받아쓰기(Deepgram 처리)"
          },
          {
            "항목": "라이선스",
            "Locul": "독점"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-the-app",
        "title": "어떤 앱인가",
        "content": [
          "**Locul은 일정에 따라 반복 작업을 하는 봇과, 그 봇과 다른 AI 앱이 읽을 수 있는 메모리를 결합합니다.** 봇마다 전용 폴더, 노트, 평일 8시 같은 루틴이 있습니다. 회사는 창을 닫아도 루틴이 실행되며 승인 없이는 게시하거나 전송하지 않는다고 설명합니다.",
          "메모리는 지정한 노트와 파일, 그리고 봇에게 알려 준 내용으로 만들어집니다. Claude Desktop, Claude Code, Codex, Cursor 등이 MCP로 연결할 수 있습니다. 완성된 봇을 제공하는 마켓플레이스도 있습니다.",
          "로컬 모델은 도구 사용을 지원해야 하며, 도움말에 따르면 채팅 전용 모델은 목록에 나오지 않습니다. PromptQuorum은 앱을 설치하지 않았으므로 봇의 품질과 속도를 평가하지 않습니다."
        ]
      },
      "pricing": {
        "id": "pricing",
        "title": "가격",
        "content": [
          "**개인은 컴퓨터에 저장하는 메모리 1,000개까지 무료입니다.** 메모리 10,000개, 동기화, 웹 AI 앱 접근이 포함된 Personal Cloud는 월 $12 또는 연 $99입니다. Team은 5석 기준 월 $199 또는 연 $1,990이며 추가 좌석은 월 $39, 14일 체험에는 카드 등록이 필요합니다.",
          "가격은 미국 달러 기준이며 부가가치세는 별도입니다. Claude·ChatGPT·Grok 구독료나 API 사용료는 각 공급자가 따로 청구합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "로컬 및 클라우드 데이터",
        "content": [
          "**홈페이지에는 \"Nothing goes to our servers\"라고 되어 있지만, 2026년 12월 14일자 개인정보 처리방침의 설명은 더 제한적입니다.** 노트 파일은 컴퓨터에 남는다고 하면서 다음 전송을 명시합니다."
        ],
        "items": [
          "관리형 AI(로그인 상태에서 다른 선택이 없으면 기본값): 노트 텍스트가 Locul 서버를 거쳐 OpenRouter를 통한 모델로 전송되며, 처리 후 보통 약 2시간 내에 삭제됩니다.",
          "클라우드 백업(로그인 시 기본 사용): Local-only로 바꾸기 전까지 메모리 텍스트, 노트 제목과 위치가 계정에 저장됩니다.",
          "Claude·ChatGPT·Grok을 쓰는 봇: 해당 공급자가 대화를 처리합니다.",
          "로그인 상태에서는 백업 여부와 관계없이 기기 정보와 사용 이벤트가 전송되며, 일일 봇 횟수는 끌 수 있습니다.",
          "Local-only와 로컬 모델을 쓰면 노트 내용이 컴퓨터를 벗어나지 않는다고 방침은 설명합니다. PromptQuorum은 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "content": [
          "자신의 노트나 파일을 활용하는 디렉터리의 다른 도구 세 가지와 비교할 만합니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Locul",
            "플랫폼": "Mac, Windows",
            "가격과 라이선스": "무료 및 유료, 비공개 소스",
            "주요 차이": "예약 봇과 마켓플레이스"
          },
          {
            "앱": "[Rowboat](/ko/power-local-llm/rowboat-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, 웹",
            "가격과 라이선스": "무료, Apache-2.0",
            "주요 차이": "오픈소스, Markdown 지식 그래프"
          },
          {
            "앱": "[Sentient OS](/ko/power-local-llm/sentient-os-review)",
            "플랫폼": "Mac",
            "가격과 라이선스": "무료, AGPL-3.0",
            "주요 차이": "내장 온디바이스 모델"
          },
          {
            "앱": "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격과 라이선스": "무료, AGPL 3.0",
            "주요 차이": "자체 호스팅 문서 채팅"
          }
        ],
        "note": "타사 기능과 가격은 바뀔 수 있으니 결정 전에 각 프로젝트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Claude나 ChatGPT 구독 없이 쓸 수 있습니까?",
            "a": "가능합니다. 도움말에는 자체 모델 서버나 본인 키를 쓰는 오픈 모델 공급자 사용법이 있습니다."
          },
          {
            "q": "Linux나 휴대폰 버전이 있습니까?",
            "a": "회사에 따르면 현재는 없습니다. 다운로드 페이지에서 Linux 출시 알림을 요청할 수 있습니다."
          },
          {
            "q": "웹 AI 앱이 Locul 메모리를 읽을 수 있습니까?",
            "a": "Locul 클라우드를 통해서만 가능하며 가격 페이지에서는 유료 요금제 기능입니다. 같은 컴퓨터의 앱은 직접 연결합니다."
          },
          {
            "q": "내 노트가 AI 학습에 사용됩니까?",
            "a": "개인정보 처리방침은 노트나 메모리로 모델을 학습하지 않는다고 밝힙니다. 직접 연결한 공급자에는 해당 약관이 적용됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "승인 단계가 있는 반복 AI 작업이 필요하고 이미 Claude, ChatGPT, Grok을 구독 중이라면 유용해 보입니다. 무료 요금제로 확인할 수 있습니다.",
          "유의점은 비공개 소스, 로컬 사용에 필요한 설정 변경, 처리방침보다 넓게 표현된 홈페이지 문구, 그리고 직접 테스트하지 않았다는 점입니다. 오픈소스가 중요하다면 대안을 살펴보십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[locul.ai](https://locul.ai/), [Download](https://locul.ai/download/), [Pricing](https://locul.ai/pricing/): 기능, 지원 환경, 버전, 가격.",
          "[Privacy policy](https://locul.ai/privacy/), [Terms](https://locul.ai/terms/), [About](https://locul.ai/about/): 데이터 처리, 소유자, 회사 주소.",
          "[Release notes](https://locul.ai/release-notes/): 버전과 출시일.",
          "[Locul Help Center](https://help.locul.ai/): 로컬 모델, 저장 설정, 로그인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Rowboat](/ko/power-local-llm/rowboat-review): Markdown 메모리를 갖춘 오픈소스 AI 동료.",
          "[Sentient OS](/ko/power-local-llm/sentient-os-review): 내장 모델을 갖춘 Mac 어시스턴트.",
          "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review): 자체 호스팅 가능한 세컨드 브레인.",
          "[Local AI Software Directory](/ko/directory): 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
